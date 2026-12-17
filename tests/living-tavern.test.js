import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LIVING_BACKUP, LIVING_KEY, adoptRecords, blankMemory, blankPerson, bondOf, cleanMemory, habitsOf, loadLiving, rememberMatch, rememberWalkout, saveLiving } from '../dist/living/memory.js';
import { nextHand, observe, openTrack, summarise } from '../dist/living/observer.js';
import { PACE, contextFor, createLivingDirector, homeGuest, homeLine, readOf } from '../dist/living/director.js';
import { BOND_WORDS, GREETINGS, HOME_LINES, KEEPSAKES, MOMENTS, PARTINGS, SCENES } from '../dist/living/lines.js';
import { bookOf, pageSentence } from '../dist/living/book.js';
import { AUTHORED_CHARACTERS, VOICED_OPPONENTS } from '../dist/duel/characters.js';
import { getDuelOpponent } from '../dist/duel/opponents.js';
import { ACTIONS, applyAction, createInitialState, currentPlayer, getLegalCards } from '../dist/game-engine/engine.js';
import { TYPES, makeCard } from '../dist/game-engine/cards.js';
import { createDuelSession, createTavernMatch, finishRound, restoreSession, serializeSession, startNextRound } from '../dist/game-engine/match.js';
import { chooseBotAction } from '../dist/game-ai/bot.js';
import { SHOWMAN_PROFILE, chooseVeteranAction, lastBlowBy, veteranColour } from '../dist/game-ai/veteran.js';
import { ADDRESSES_WRONGLY } from './hebrew-address.js';

const seeded=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const DAY=86400000,NOW=Date.UTC(2026,11,15,18);
class Store{constructor(){this.map=new Map();}getItem(k){return this.map.has(k)?this.map.get(k):null;}setItem(k,v){this.map.set(k,String(v));}removeItem(k){this.map.delete(k);}}
function play(memory,kind,opts,at,hooks={}){
  let match=kind==='duel'?createDuelSession({seed:opts.seed,opponent:getDuelOpponent(opts.id)}):createTavernMatch({seed:opts.seed}),track=openTrack(match.game);hooks.start?.(match);
  while(match.phase!=='matchFinished'){if(match.phase==='betweenRounds'){match=startNextRound(match);track=nextHand(track,match.game);hooks.hand?.(match);}
    while(match.game.phase==='playing'){const before=match.game;match.game=applyAction(before,chooseBotAction(before));const seen=observe(track,before,match.game,{thinkMs:3000});track=seen.track;hooks.move?.(match,seen.moments);}
    match=finishRound(match);}
  const summary=summarise(match,track,{at,memory}),change=rememberMatch(memory,summary);hooks.end?.(match,summary,change);return {match,summary,track};
}

test('the memory survives a save, damage, a full disk and a newer version',()=>{
  const store=new Store(),memory=blankMemory();play(memory,'duel',{seed:3,id:'bramm'},NOW);
  assert.ok(saveLiving(memory,store));assert.deepEqual(loadLiving(store).memory,JSON.parse(JSON.stringify(memory)));
  assert.equal(loadLiving(store).memory.lastAt,NOW,'dates are kept exactly');
  play(memory,'duel',{seed:4,id:'edrin'},NOW+DAY);saveLiving(memory,store);assert.ok(store.getItem(LIVING_BACKUP),'the previous good copy is kept');
  store.setItem(LIVING_KEY,'{"v":1,"people":');const recovered=loadLiving(store);assert.equal(recovered.memory.evenings,1,'falls back to the previous copy');assert.ok(store.getItem(`${LIVING_KEY}-damaged`));
  saveLiving(recovered.memory,store);assert.equal(cleanMemory(JSON.parse(store.getItem(LIVING_BACKUP))).evenings,1,'a damaged copy never becomes the backup');
  const future=JSON.stringify({v:99,secret:1});store.setItem(LIVING_KEY,future);assert.equal(loadLiving(store).readOnly,true);assert.equal(store.getItem(LIVING_KEY),future);
  assert.equal(saveLiving(memory,{getItem:()=>null,setItem(){throw new Error('QuotaExceeded');},removeItem(){}}),false,'a full disk is survived');
  assert.doesNotThrow(()=>loadLiving({getItem(){throw new Error('denied');},setItem(){},removeItem(){}}));
});
test('anything at all in storage becomes a valid memory or none',()=>{
  for(const junk of [null,7,'x',[],{},{v:1},{v:1,people:{bramm:{played:-4,won:99,streak:'a',marks:[{}]},nobody:{met:1}},pages:[{k:'x'.repeat(900),at:1}],pairs:{'bramm+x':{}},habits:{colours:null},lines:5,keepsakes:[{id:'ron'}]}]){
    const clean=cleanMemory(junk);if(!clean)continue;assert.equal(clean.people.nobody,undefined);assert.ok((clean.people.bramm?.won||0)<=(clean.people.bramm?.played||0));assert.deepEqual(clean.keepsakes,[]);assert.doesNotThrow(()=>bookOf(clean,{name:id=>id,colourName:c=>c}));assert.doesNotThrow(()=>contextFor(clean,'bramm'));}
});
test('records from earlier versions are adopted once, and never counted twice',()=>{
  const memory=adoptRecords(blankMemory(),{bramm:{played:6,won:2},ghost:{played:3}});assert.equal(memory.people.bramm.played,6);assert.equal(memory.evenings,6);
  adoptRecords(memory,{bramm:{played:6,won:2}});assert.equal(memory.evenings,6);assert.equal(bondOf(memory.people.bramm),'rival');
});
test('a match is written down exactly once, and a saved match from v120 still loads',()=>{
  const memory=blankMemory(),{summary}=play(memory,'tavern',{seed:12},NOW);assert.equal(memory.evenings,1);assert.equal(rememberMatch(memory,summary).repeated,true);assert.equal(memory.evenings,1);
  const old=createDuelSession({seed:5,opponent:getDuelOpponent('kesh')});assert.equal(old.living,undefined);assert.ok(restoreSession(serializeSession(old)));
  const carried={...old,living:{track:openTrack(old.game),director:{said:['a']}}};assert.deepEqual(restoreSession(serializeSession(carried)).living.director.said,['a'],'the evening so far survives a reload');
});
test('bonds come from what happened, not from how much you played',()=>{
  assert.equal(bondOf(null),'stranger');assert.equal(bondOf({...blankPerson(),played:3,won:3,streak:3}),'trouble');assert.equal(bondOf({...blankPerson(),played:40,won:20,streak:-3}),'prey');assert.equal(bondOf({...blankPerson(),played:40,won:20,streak:1}),'rival');assert.equal(bondOf({...blankPerson(),sat:6}),'company');
});
test('leaving mid-match is noticed once, and only by the people who were there',()=>{
  const memory=blankMemory();assert.equal(rememberWalkout(memory,{id:'duel:1',people:['ragna'],at:NOW}),true);assert.equal(rememberWalkout(memory,{id:'duel:1',people:['ragna'],at:NOW}),false);
  assert.equal(contextFor(memory,'ragna').walkout,true);assert.equal(contextFor(memory,'bramm').walkout,false);
  play(memory,'duel',{seed:8,id:'ragna'},NOW+DAY);assert.equal(contextFor(memory,'ragna').walkout,false,'after the next full match it is forgiven');
});

const table=(hands,{players=3,...extra}={})=>{const s=createInitialState({playerCount:players,seed:5});hands.forEach((hand,i)=>{s.players[i].hand=hand;});s.discardPile=[makeCard(TYPES.NUMBER,'red',6,'s0-red-6')];s.effectiveTopIndex=0;s.activeColor='red';s.currentPlayerIndex=0;return Object.assign(s,extra);};
const n=(c,v,i='a')=>makeCard(TYPES.NUMBER,c,v,`s0-${c}-${v}-${i}`),curse=(c,i)=>makeCard(TYPES.PLUS2,c,null,`s${i}-${c}-plus2`);
test('the observer names moments from public events, with the right people in them',()=>{
  let state=table([[curse('red',0),n('red',1),n('red',3)],[curse('red',1),n('blue',1),n('blue',4)],[curse('blue',0),n('green',1),n('green',4)]]),track=openTrack(state);const seen=[];
  const move=action=>{const next=applyAction(state,action),r=observe(track,state,next);track=r.track;state=next;seen.push(...r.moments);};
  move({type:ACTIONS.PLAY,playerId:'p0',cardId:'s0-red-plus2'});move({type:ACTIONS.PLAY,playerId:'p1',cardId:'s1-red-plus2'});move({type:ACTIONS.PLAY,playerId:'p2',cardId:'s0-blue-plus2'});move({type:ACTIONS.DRAW,playerId:'p0'});
  assert.deepEqual(seen.map(m=>[m.k,m.actor,m.victim,m.n]),[['returned','p2','p0',6]]);assert.equal(track.seen.faced,1);assert.equal(track.seen.answered,0);
});
test('the memory never contains a hand, a deck or a card you did not play',()=>{
  const memory=blankMemory(),{track}=play(memory,'tavern',{seed:21},NOW);assert.doesNotMatch(JSON.stringify(memory)+JSON.stringify(track),/s[01]-(red|blue|green|yellow)-|"hand":\[|drawPile/);
});

const everyLine=[...[GREETINGS,MOMENTS,PARTINGS].flatMap(group=>Object.entries(group).flatMap(([who,items])=>items.map(([id,face,en,he])=>({who,id,face,en,he})))),...SCENES.flatMap(scene=>scene.lines.map(([who,face,en,he],i)=>({who,id:`${scene.id}_${i}`,face,en,he}))),...Object.entries(HOME_LINES).flatMap(([who,items])=>items.map(([en,he],i)=>({who,id:`home_${who}_${i}`,en,he})))];
test('every line exists in both languages, with a real face, short enough for a phone',()=>{
  assert.ok(everyLine.length>=320);assert.equal(new Set(everyLine.map(l=>l.id)).size,everyLine.length);
  for(const l of everyLine){assert.ok(l.en&&!/[א-ת]/.test(l.en),l.id);assert.ok(/[א-ת]/.test(l.he),l.id);assert.ok(l.en.length<=110&&l.he.length<=110,`${l.id} ${l.en.length}`);
    if(l.face&&AUTHORED_CHARACTERS[l.who])assert.ok(AUTHORED_CHARACTERS[l.who].expressions.includes(l.face),`${l.id}: ${l.face}`);
    assert.deepEqual((l.en.match(/\{\w+\}/g)||[]).sort(),(l.he.match(/\{\w+\}/g)||[]).sort(),l.id);}
  // Hebrew never guesses who is holding the phone.
  for(const l of everyLine)if(!l.id.startsWith('s_'))assert.doesNotMatch(l.he,ADDRESSES_WRONGLY,l.id);
  for(const id of VOICED_OPPONENTS){assert.ok(GREETINGS[id].length>=12);assert.ok(MOMENTS[id].length>=9);assert.ok(PARTINGS[id].length>=6);assert.deepEqual(Object.keys(BOND_WORDS[id]).sort(),['company','known','met','prey','rival','trouble']);assert.ok(KEEPSAKES[id]);}
});
test('sixty evenings: nobody repeats themselves, floods the table, or says something unfinished',()=>{
  const memory=blankMemory(),random=seeded(77),cast=VOICED_OPPONENTS,when=new Map();let clock=0,spoken=0,silent=0,greetings=0;const distinct=new Set();
  for(let night=0;night<60;night++){
    const at=NOW+night*DAY*.7,kind=night%3?'duel':'tavern';let director=null,seats={},ids=[],mine=0;const tonight=new Set();
    const hear=lines=>{if(!lines)return;const key=lines[0].id.replace(/_\d$/,'');assert.ok(!tonight.has(key),`${key} twice in a match`);tonight.add(key);if(when.has(key))assert.ok(night-when.get(key)>=2,`${key} again after ${night-when.get(key)}`);when.set(key,night);distinct.add(key);mine++;for(const line of lines)for(const words of Object.values(line.captions)){assert.ok(!/[{}]|undefined|null/.test(words),words);}};
    play(memory,kind,{seed:900+night*7,id:cast[(night*2)%7]},at,{
      start:match=>{seats=Object.fromEntries(match.roster.slice(1).map(p=>[p.id,p.duelOpponentId||p.nameKey]));ids=Object.values(seats);director=createLivingDirector({memory,random,now:()=>at,clock:()=>clock,colourName:c=>c});const hello=director.greet(ids);if(hello)greetings++;hear(hello);},
      hand:()=>{director.beginHand();clock+=20000;if(ids.length>1)hear(director.scene(ids));},
      move:(match,moments)=>{clock+=3000;for(const m of moments.toSorted((a,b)=>b.w-a.w).slice(0,1))hear(director.moment(m,seats));},
      end:(match,summary)=>{const last=director.parting(ids,summary,{champion:summary.champion});if(last){assert.ok(last.captions.en&&last.captions.he);assert.ok(ids.includes(last.guest));}}});
    assert.ok(mine<=1+PACE.perMatch+PACE.scenesPerMatch);spoken+=mine;if(!mine)silent++;
  }
  assert.ok(distinct.size>=70,`${distinct.size} different things said`);assert.ok(spoken/60>=1.2&&spoken/60<=6,`${spoken/60} a match`);assert.ok(greetings>=35,'people who know you usually say so');assert.ok(memory.pages.length<=60&&JSON.stringify(memory).length<40000,'the record stays small');
});
test('lines are only offered when they are true',()=>{
  const memory=blankMemory(),random=()=>0;for(const hour of [12,23,2])assert.equal(createLivingDirector({memory,random,now:()=>new Date(2026,11,15,hour).getTime()}).greet(VOICED_OPPONENTS),null,'a stranger gets the ordinary welcome, at any hour');
  memory.people.bramm={...blankPerson(),met:1,played:1,won:0,streak:-1,lastAt:NOW-DAY,last:{at:NOW-DAY,mode:'duel',won:false,theirs:true,margin:9,kind:'margin'}};
  const said=createLivingDirector({memory,random,now:()=>NOW}).greet(['bramm'])[0];assert.equal(said.id,'bramm_back');
  memory.people.edrin={...blankPerson(),met:1,played:1,lastAt:NOW-DAY,last:{at:NOW-DAY,mode:'duel',won:false,theirs:true,margin:4,kind:'close'}};
  assert.equal(createLivingDirector({memory,random,now:()=>NOW}).greet(['bramm'])[0].id,'bramm_edrin','word gets around');
  const c=contextFor(memory,'bramm',{now:NOW+30*DAY});assert.equal(c.beatenBy('edrin'),false,'old gossip is dropped');
});
test('home: the same line all day, in the right language, and nothing for strangers',()=>{
  const memory=blankMemory();assert.equal(homeLine(memory,'kesh','en'),null);play(memory,'duel',{seed:2,id:'kesh'},NOW);const line=homeLine(memory,'kesh','en',{now:NOW+3600000});assert.ok(line);assert.equal(homeLine(memory,'kesh','en',{now:NOW+3600000}),line);assert.match(homeLine(memory,'kesh','he',{now:NOW}),/[א-ת]/);assert.ok(VOICED_OPPONENTS.includes(homeGuest(memory,VOICED_OPPONENTS)));
});
test('the book reads well in both languages for every kind of page',()=>{
  const kinds=readFileSync(new URL('../dist/living/book.js',import.meta.url),'utf8').split('export function habitSentences')[0].match(/^    (\w+):/gm).map(x=>x.trim().slice(0,-1));
  for(const k of new Set(kinds))for(const language of ['en','he'])for(const who of [[],['ragna'],['bramm','kesh','veyra']])for(const count of [1,6]){const s=pageSentence({k,who,n:count},{language,name:id=>language==='he'?'ראגנה':id});assert.ok(s&&!/undefined|null|NaN/.test(s),`${k} ${s}`);if(language==='he')assert.doesNotMatch(s,/[a-z]/i);}
  const memory=blankMemory();for(let i=0;i<14;i++)play(memory,i%2?'duel':'tavern',{seed:60+i,id:VOICED_OPPONENTS[i%7]},NOW+i*DAY);const book=bookOf(memory,{language:'en',name:id=>id,colourName:c=>c});assert.ok(book.people.length>=5&&book.pages.length>=2&&book.pages.length<=8);assert.ok(book.pages.every(p=>p.text));
});

test('habits need evidence, and the opponents’ read of you is fair: habits only, never this hand',()=>{
  const memory=blankMemory();assert.deepEqual(Object.values(habitsOf(memory)).filter(Boolean),[]);
  memory.habits={...memory.habits,colours:{red:1,blue:0,green:7,yellow:1},faced:10,answered:7,turns:60,pace:3000};memory.people.veyra={...blankPerson(),met:3,played:3};memory.people.bramm={...blankPerson(),met:9,played:9};
  assert.deepEqual(readOf(memory,'veyra'),{favourite:'green',returns:true});assert.equal(readOf(memory,'bramm'),null,'Bramm never learns');assert.equal(readOf(memory,'edrin'),null,'someone who has not met you knows nothing');
  const hand=[n('green',1),n('blue',1)],state=table([[n('red',1)],hand],{players:2});state.currentPlayerIndex=1;const me=state.players[1];
  assert.equal(veteranColour(hand,state,{...me,hand}),veteranColour(hand,state,{...me,hand,read:{}}));assert.equal(veteranColour(hand,state,{...me,hand,read:{favourite:'green'}}),'blue');
  // Changing what you hold changes nothing about the choice.
  for(const read of [undefined,{favourite:'green',returns:true}]){const s=table([[n('red',1),n('red',3)],[curse('red',0),n('red',4),n('blue',5)]],{players:2});s.currentPlayerIndex=1;s.players[1].read=read;const t=structuredClone(s);t.players[0].hand=[curse('blue',1),makeCard(TYPES.KING,undefined,null,'k')];assert.deepEqual(chooseVeteranAction(s,{random:()=>.5,profile:SHOWMAN_PROFILE}),chooseVeteranAction(t,{random:()=>.5,profile:SHOWMAN_PROFILE}));}
});
test('grudges come from the public log, and the characters really play differently',()=>{
  const log=[{type:'play',playerId:'p2',cardId:'x'},{type:'plus2',playerId:'p2',amount:2},{type:'drawPenalty',playerId:'p1',amount:2}];assert.equal(lastBlowBy({log},'p1'),'p2');assert.equal(lastBlowBy({log},'p2'),null);
  const strike={bramm:0,gorvan:0},plain={edrin:0,bramm:0},chances={bramm:0,gorvan:0,edrin:0};
  for(const id of Object.keys(chances))for(let seed=1;seed<=70;seed++){let g=createTavernMatch({seed,guests:[id]}).game,guard=0;const me=g.players.find(p=>p.nameKey===id).id;for(const p of g.players)if(p.id!==me){p.nameKey='x';p.archetype='scholar';}
    while(g.phase==='playing'&&guard++<700){const mine=currentPlayer(g).id===me,legal=mine?getLegalCards(g,me):[],action=chooseBotAction(g);
      if(mine&&action.type===ACTIONS.PLAY&&!g.taki?.open&&!g.activePenalty&&Math.min(...g.players.filter(p=>p.id!==me).map(p=>p.hand.length))>3&&legal.some(c=>['plus2','stop'].includes(c.type))&&legal.some(c=>c.type==='number')){chances[id]++;const card=legal.find(c=>c.id===action.cardId);if(['plus2','stop'].includes(card.type)&&id in strike)strike[id]++;if(card.type==='number'&&id in plain)plain[id]++;}
      g=applyAction(g,action);}}
  assert.ok(strike.bramm/chances.bramm>.6,'Bramm cannot resist');assert.ok(strike.gorvan/chances.gorvan<.3,'Gorvan finds it rude');assert.ok(plain.edrin/chances.edrin>.6,'Edrin plays the plain card');
});
