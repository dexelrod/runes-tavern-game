import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CATALOG, DRY, cheapest, glassState, itemOf } from '../dist/bar/catalog.js';
import { MAX_COINS, OPENING_COINS, POT, accept, blankPurse, buy, cleanPurse, clearTable, drinkUp, loadPurse, openingPurse, payOut, priceOf, savePurse, PURSE_KEY, PURSE_BACKUP } from '../dist/bar/purse.js';
import { DRINK_LINES, TASTES, linesOf, offer, rememberDrink, rememberReturn, returnsFavour } from '../dist/bar/company.js';
import { KEEPER, KEEPER_LINES, houseGift, keeperSays } from '../dist/bar/innkeeper.js';
import { barHTML } from '../dist/ui/bar.js';
import { PEOPLE, blankMemory, cleanMemory } from '../dist/living/memory.js';
import { AUTHORED_CHARACTERS } from '../dist/duel/characters.js';
import { pageSentence } from '../dist/living/book.js';
const dist=path=>new URL(`../dist/${path.replace(/^\.\//,'')}`,import.meta.url),read=path=>readFileSync(dist(path),'utf8');
const store=(initial={})=>({data:{...initial},getItem(k){return this.data[k]??null;},setItem(k,v){this.data[k]=String(v);},removeItem(k){delete this.data[k];}});
const rich=(coins=100)=>({...blankPurse(),coins});

test('the shelf: eight drinks, with and without alcohol, each with its own art, words and a fair price',()=>{
  assert.equal(CATALOG.length,8);assert.equal(new Set(CATALOG.map(d=>d.id)).size,8);assert.ok(CATALOG.filter(d=>d.strong).length>=3&&CATALOG.filter(d=>!d.strong).length>=3);
  const sw=read('sw.js');
  for(const d of CATALOG){assert.equal(d.kind,'drink');assert.ok(Number.isInteger(d.price)&&d.price>0);for(const k of ['name','note']){assert.match(d[k].en,/[a-z]/);assert.match(d[k].he,/[א-ת]/);assert.ok(d[k].en.length<70);}
    for(const path of Object.values(d.art))assert.ok(existsSync(dist(path)),path);assert.ok(sw.includes(`'${d.id}'`),'works offline');}
  assert.ok(cheapest<=3,'a poor evening still buys something');assert.ok(priceOf('crimson-reserve',4)>=60,'a round of the best is an occasion');
  assert.deepEqual([0,1,2,3,4,9].map(glassState),['full','partial','partial','partial','empty','empty']);
  assert.ok(!/bar\//.test(read('game-engine/engine.js')+read('game-engine/match.js')+read('game-ai/bot.js')),'no drink reaches the rules');
});
test('paying: exact price, once per order, never into debt',()=>{
  const start=rich(20),one=buy(start,{id:'a',item:'house-ale',to:['you']});assert.ok(one.ok);assert.equal(one.purse.coins,16);assert.equal(start.coins,20,'the old state is not touched');assert.equal(one.purse.table.you.item,'house-ale');
  const again=buy(one.purse,{id:'a',item:'house-ale',to:['you']});assert.deepEqual([again.ok,again.why,again.purse.coins],[false,'repeated',16]);
  const round=buy(one.purse,{id:'b',item:'house-ale',to:['you','kesh','bramm','kesh'],round:true});assert.equal(round.total,12,'nobody is counted twice');assert.equal(round.purse.coins,4);assert.equal(round.purse.rounds,1);
  const short=buy(round.purse,{id:'c',item:'crimson-reserve',to:['you']});assert.deepEqual([short.ok,short.why,short.short,short.purse.coins],[false,'short',14,4]);
  assert.equal(buy(rich(4),{id:'d',item:'house-ale',to:['you']}).purse.coins,0,'the last coin can be spent');
  for(const bad of [{id:'e',item:'gold',to:['you']},{id:'e',item:'house-ale',to:[]},{id:'e',item:'house-ale',to:['stranger']},{id:'',item:'house-ale',to:['you']},{id:'e',item:'house-ale'}])assert.equal(buy(rich(),bad).why,'invalid');
  assert.equal(buy(rich(),{id:'f',item:'house-ale',to:['you'],price:-50,total:0}).purse.coins,96,'a price is the catalogue’s, whatever the caller says');
});
test('winnings: points are coins, a match pays once, and a purse has a bottom and a top',()=>{
  const paid=payOut(rich(5),{id:'duel:1',coins:14+POT.duel});assert.equal(paid.purse.coins,24);assert.equal(payOut(paid.purse,{id:'duel:1',coins:19}).ok,false);assert.equal(payOut(rich(MAX_COINS-1),{id:'x',coins:50}).purse.coins,MAX_COINS);
  assert.equal(payOut(rich(5),{id:'y',coins:-9}).purse.coins,5);assert.equal(payOut(rich(5),{id:'z',coins:NaN}).purse.coins,5);
});
test('storage: opening purse, round trip, damage, newer versions and a full disk',()=>{
  assert.equal(openingPurse().coins,OPENING_COINS);assert.ok(openingPurse({duels:400,taverns:300}).coins<=OPENING_COINS+60);
  const s=store(),first=loadPurse(s,{duels:3});assert.ok(first.fresh);assert.equal(first.purse.coins,OPENING_COINS+6);savePurse(first.purse,s);assert.equal(loadPurse(s,{duels:99}).purse.coins,OPENING_COINS+6,'the opening is paid once');
  const bought=buy(first.purse,{id:'a',item:'moonwater',to:['you','veyra'],at:5}).purse;assert.equal(bought.coins,first.purse.coins-22>=0?first.purse.coins-22:first.purse.coins);
  const full=buy(rich(50),{id:'a',item:'moonwater',to:['you','veyra'],at:5}).purse;savePurse(full,s);assert.deepEqual(loadPurse(s).purse,cleanPurse(full));
  s.data[PURSE_KEY]='{broken';assert.equal(loadPurse(s).purse.coins,OPENING_COINS+6,'falls back to the last good copy');assert.ok(s.data[PURSE_BACKUP]);
  s.data[PURSE_KEY]=JSON.stringify({v:9,coins:77,new:true});const later=loadPurse(s);assert.ok(later.readOnly);assert.equal(later.purse.coins,77);
  assert.equal(savePurse(full,{getItem(){return null;},setItem(){throw Error('full');}}),false);
  const odd=cleanPurse({v:1,coins:-5,table:{you:{item:'poison'},guests:{bramm:{item:'house-ale',sips:99,at:1,count:50},ghost:{item:'house-ale'}}},ledger:[{},{id:'ok',n:1e12}]});assert.equal(odd.coins,0);assert.equal(odd.table.you,null);assert.deepEqual(Object.keys(odd.table.guests),['bramm']);assert.equal(odd.table.guests.bramm.sips,DRY);
  assert.equal(cleanPurse({v:1,coins:'12'}),null);
});
test('glasses go down a hand at a time, only for people who are there, and are cleared for a new match',()=>{
  const at=1e12;let p=buy(rich(),{id:'a',item:'house-ale',to:['you','bramm','edrin'],at}).purse;for(let i=0;i<4;i++)p=drinkUp(p,['bramm']);
  assert.equal(glassState(p.table.you.sips),'empty');assert.equal(p.table.guests.bramm.sips,4);assert.equal(p.table.guests.edrin.sips,0);
  const next=clearTable(p,['bramm','edrin'],at+1);assert.equal(next.table.you,null);assert.deepEqual(Object.keys(next.table.guests),['edrin']);assert.deepEqual(clearTable(p,['bramm'],at).table.guests,{});
  assert.deepEqual(clearTable(buy(rich(),{id:'a',item:'house-ale',to:['you'],at}).purse,[],at+11*3600000).table.you,null,'yesterday’s cup is not waiting in the morning');
});

const everyLine=Object.entries(DRINK_LINES).flatMap(([id,set])=>[...set.yes,...(set.no||[]),...(set.back?[[...set.back,()=>true,1]]:[])].map(line=>({id,line})));
test('words: unique ids, real faces, both languages, and Hebrew that never genders the player',()=>{
  const ids=[...everyLine.map(x=>x.line[0]),...Object.values(KEEPER_LINES).flat().map(line=>line[0])];assert.equal(new Set(ids).size,ids.length);
  for(const {id,line} of everyLine){const [key,face,en,he,when]=line;if(AUTHORED_CHARACTERS[id])assert.ok(AUTHORED_CHARACTERS[id].expressions.includes(face),`${key}: ${face}`);assert.match(en,/\w/);assert.match(he,/[א-ת]/);assert.ok(en.length<=95&&he.length<=95,key);assert.equal(typeof when,'function');}
  for(const line of Object.values(KEEPER_LINES).flat()){assert.ok(KEEPER.faces.includes(line[1]),line[0]);assert.match(line[3],/[א-ת{]/);assert.ok(existsSync(dist(KEEPER.art(line[1]))));}
  const he=[...everyLine.map(x=>x.line[3]),...Object.values(KEEPER_LINES).flat().map(line=>line[3]),...CATALOG.map(d=>d.note.he)].join(' ');assert.doesNotMatch(he,/(^|\s)(אתה|את)(?= (מנצח|משלם|שותה|רוצה|יודע|מזמינה?|נותנת?))|\sשלך(\s|\.|,)/);
  for(const id of PEOPLE){assert.ok(TASTES[id],id);for(const list of Object.values(TASTES[id]))for(const item of list)assert.ok(itemOf(item),item);assert.ok(linesOf(id).yes.length>=2);}
});
test('taste and temper: everyone loves something, the voiced ones refuse something, and a full cup is a full cup',()=>{
  const m=blankMemory(),last={people:PEOPLE,won:false,champion:'',mode:'tavern'};
  for(const id of PEOPLE){for(const item of TASTES[id].love)assert.equal(offer(m,id,item,{last}).took,true,`${id} ${item}`);for(const item of TASTES[id].never||[]){const no=offer(m,id,item,{last});assert.equal(no.took,false);assert.ok(no.line);}
    for(const d of CATALOG)for(const r of [0,.3,.99])for(const round of [true,false])assert.ok(offer(m,id,d.id,{last,round,random:()=>r}).line,`${id} has words for ${d.id}`);
    assert.equal(offer(m,id,TASTES[id].love[0],{last,glass:{sips:0,count:1}}).took,false);assert.equal(offer(m,id,TASTES[id].love[0],{last,glass:{sips:4,count:3}}).took,false);assert.equal(offer(m,id,TASTES[id].love[0],{last,glass:{sips:4,count:1}}).took,true);}
  assert.equal(offer(m,'bounty_hunter','hearthbrew').took,false,'he does not know you');assert.equal(offer(m,'bounty_hunter','hearthbrew',{round:true}).took,true);
  assert.ok(Object.keys(AUTHORED_CHARACTERS).filter(id=>(TASTES[id].never||[]).length).length>=6);
});
test('lines follow what really happened',()=>{
  const m=blankMemory(),duel=(won,champion)=>({mode:'duel',won,champion,people:['bramm']}),said=(options,item='house-ale')=>offer(m,'bramm',item,{random:()=>0,...options}).line.id;
  assert.equal(said({last:duel(true,'')}),'b_pity');assert.equal(said({last:duel(false,'bramm')}),'b_losers');assert.equal(said({round:true,last:duel(false,'bramm')}),'b_round');
  rememberDrink(m,'bramm',{item:'house-ale',took:true,at:1});assert.equal(said({}),'b_twice');rememberDrink(m,'bramm',{item:'house-ale',took:true,at:2});assert.notEqual(said({}),'b_twice','twice means twice');
  rememberDrink(m,'gorvan',{item:'crimson-reserve',took:true,at:1});assert.equal(offer(m,'gorvan','crimson-reserve').line.id,'g_same');
});
test('memory: a kindness is remembered and may come back once, and it never moves where you stand',()=>{
  const m=blankMemory(),now=1e12;rememberDrink(m,'ragna',{item:'frostland-mead',took:true,at:now});rememberDrink(m,'ragna',{item:'herbal-infusion',took:false,at:now});
  assert.deepEqual(m.people.ragna.drinks,{n:1,no:1,last:{item:'frostland-mead',at:now},owes:true});assert.equal(m.people.ragna.met,0);assert.equal(m.people.ragna.streak,0);
  assert.deepEqual(cleanMemory(JSON.parse(JSON.stringify(m))).people.ragna.drinks,m.people.ragna.drinks);assert.equal('drinks' in cleanMemory({...m,people:{edrin:{met:1}}}).people.edrin,false,'older books stay as they were');
  assert.equal(returnsFavour(m,['ragna'],{now:now+60000,random:()=>0}),null,'not five minutes later');const back=returnsFavour(m,['edrin','ragna'],{now:now+9e7,random:()=>0});assert.equal(back.id,'ragna');assert.ok(itemOf(back.item));
  rememberReturn(m,'ragna');assert.equal(returnsFavour(m,['ragna'],{now:now+9e8,random:()=>0}),null,'even');
  const free=accept(rich(0),{id:'t',item:back.item,by:'ragna'});assert.equal(free.purse.coins,0);assert.equal(free.purse.table.you.by,'ragna');
  for(const language of ['en','he'])for(const k of ['round','round_one','stood_you'])assert.ok(pageSentence({k,who:['ragna'],n:0},{language,name:id=>id}).includes('ragna'));
});
test('Hedda: knows who you are only if the book is open, and is generous without being a dispenser',()=>{
  const c={first:false,evenings:0,titles:0,rounds:0,last:null,name:'',waiting:false,days:0,hour:18,coins:20,company:[]};
  assert.equal(keeperSays('enter',{...c,first:true,evenings:9}).id,'hedda_first_known');assert.equal(keeperSays('enter',{...c,first:true}).id,'hedda_first');
  const beat=keeperSays('enter',{...c,last:{won:true,mode:'duel',margin:9},name:'Bramm'});assert.match(beat.captions.en,/Bramm/);assert.doesNotMatch(keeperSays('short',{...c,short:1}).captions.he,/[{}]|1/);
  for(const kind of Object.keys(KEEPER_LINES))assert.ok(keeperSays(kind,{...c,short:3}),kind);
  assert.equal(houseGift(rich(99),{cheapest}).why,'first');const known=(coins,matches=1,giftAt=0)=>({...rich(coins),keeper:{visits:2,lastAt:1,giftAt,matches}});
  assert.equal(houseGift(known(1),{cheapest}).why,'broke');assert.equal(houseGift(known(1,1,1),{cheapest}),null,'play a match first');assert.equal(houseGift(known(50,9),{cheapest,random:()=>.9}),null);assert.equal(houseGift(known(50,9),{cheapest,random:()=>0}).why,'whim');
  const after=accept(known(1),{id:'g',item:'hearthbrew'}).purse;assert.equal(houseGift(after,{cheapest}),null);
});
test('the order slip says who, how much and what it replaces, in both languages',()=>{
  const view={language:'en',coins:20,item:'house-ale',to:'round',company:[{id:'bramm',short:'Bramm',cameo:''},{id:'kesh',short:'Kesh',cameo:''}],keeper:{face:'neutral',text:'Hm.'},yours:{item:'moonwater',sips:1},note:''};
  const en=barHTML(view),he=barHTML({...view,language:'he',keeper:{face:'neutral',text:'הממ.'},company:[]});assert.match(en,/Pay 12 coins/);assert.match(en,/Takes the place of your Moonwater/);assert.match(barHTML({...view,coins:11}),/aria-disabled="true">1 coin short/);
  assert.doesNotMatch(he.replace(/<[^>]+>/g,' '),/[A-Za-z]{2}/);assert.doesNotMatch(en.replace(/<[^>]+>/g,' '),/[א-ת]/);assert.doesNotMatch(en,/sale|offer ends|only today|limited|best value/i);
  assert.match(barHTML({...view,item:null,result:{item:'house-ale',paid:8,took:1,yours:true,outcomes:[{took:true,name:'Bramm',text:'Ha.',cameo:''},{took:false,name:'Kesh',text:'',cameo:''}]}}),/8 coins paid. You weren’t charged for the rest/);
});
test('offline from the first visit: every regular has a face at the bar, and a missing expression falls back to it',()=>{
  const sw=read('sw.js');for(const pack of Object.values(AUTHORED_CHARACTERS))assert.ok(sw.includes(pack.expressionURL(pack.defaultExpression).replace(/^.*(?=assets\/)/,'')),pack.id);assert.match(read('ui/bar.js'),/onerror=/);
});
