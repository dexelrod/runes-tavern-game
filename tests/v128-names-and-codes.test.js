import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { NAME_LIMIT, NAMED_GREETINGS, NAMED_HOME, NAMED_MOMENTS, NAMED_PARTINGS, NAMED_SCENES, NAMING, cleanName, fillLine, freshName, inLine, learnName, slateLine, traitsOf } from '../dist/living/names.js';
import { GREETINGS, HOME_LINES, MOMENTS, PARTINGS, SCENES } from '../dist/living/lines.js';
import { LIVING_KEY, PEOPLE, blankMemory, blankPerson, cleanMemory, loadLiving, rememberMatch } from '../dist/living/memory.js';
import { createLivingDirector, homeLine } from '../dist/living/director.js';
import { AUTHORED_CHARACTERS, VOICED_OPPONENTS } from '../dist/duel/characters.js';
import { KEEPER_LINES, keeperSays } from '../dist/bar/innkeeper.js';
import { offer } from '../dist/bar/company.js';
import { PURSE_KEY, blankPurse, cleanPurse, loadPurse } from '../dist/bar/purse.js';
import { BEFORE_KEY, MATCH_KEY, SETTINGS_KEY, aboutProgress, cleanProgress, codeBefore, gatherProgress, moveIn, readCode, writeCode } from '../dist/platform/progress.js';
import { importBody, progressPage } from '../dist/ui/progress.js';
import { signBody } from '../dist/ui/place.js';
const DAY=86400000,NOW=Date.UTC(2026,11,16,18);
class Store{constructor(limit=Infinity){this.map=new Map();this.limit=limit;}getItem(k){return this.map.has(k)?this.map.get(k):null;}setItem(k,v){const size=[...this.map].reduce((n,[key,x])=>n+(key===k?0:x.length),0)+String(v).length;if(size>this.limit)throw new Error('QuotaExceeded');this.map.set(k,String(v));}removeItem(k){this.map.delete(k);}}
const met=(extra={})=>({...blankPerson(),met:1,played:1,lastAt:NOW-DAY,last:{at:NOW-DAY,mode:'duel',won:false,theirs:true,margin:9,kind:'margin'},...extra});
const director=(memory,name,extra={})=>createLivingDirector({memory,name:()=>name,random:()=>0,now:()=>NOW,...extra});
import { ADDRESSES_WRONGLY } from './hebrew-address.js';

test('a name comes out safe to show, whatever goes in',()=>{
  for(const [raw,clean] of [['Dana','Dana'],['  Dana   B. ','Dana B.'],['דנה','דנה'],["O'Neil",'O’Neil'],['ג׳ורג׳','ג׳ורג׳'],['José-Luis','José-Luis'],['李雷','李雷'],['🔥Dana🔥','Dana'],['...','' ],['',''],[null,''],[42,''],['{you}','you'],['a|b','ab']])assert.equal(cleanName(raw),clean,String(raw));
  for(const bad of ['<img src=x onerror=alert(1)>','"><script>','&lt;b&gt;','`${1}`','a‮b','x\u0000y']){assert.doesNotMatch(cleanName(bad),/[<>&"`$\u0000-\u001f‪-‮]/);}
  assert.ok([...cleanName('א'.repeat(90))].length<=NAME_LIMIT);assert.ok(cleanName(`a${'́'.repeat(80)}b`).length<=8,'no towers of accents');assert.equal(cleanName(cleanName("  O'Neil  the 3rd of ")),cleanName("  O'Neil  the 3rd of "));
});
test('a name in the other script is isolated, and nothing is left unfilled',()=>{
  assert.equal(inLine('Dana','en'),'Dana');assert.equal(inLine('Dana','he'),'⁨Dana⁩');assert.equal(inLine('דנה','en'),'⁨דנה⁩');assert.equal(fillLine('{you} {other} {n}',{you:'Dana',other:{en:'Ron',he:'רון'},n:4},'en'),'Dana Ron 4');
});
test('names are read for what they are',()=>{
  const t=name=>traitsOf(cleanName(name));
  assert.equal(t('bramm').folk,'bramm');assert.equal(t('בראם').folk,'bramm');assert.equal(t('קש').folk,'kesh');assert.equal(t('Bounty Hunter').folk,'bounty_hunter');assert.equal(t('Hedda').folk,'hedda');assert.equal(t('הדה').folk,'hedda');assert.equal(t('Ron').folk,'ron');
  assert.ok(t('King Dana').grand);assert.ok(t('המלך').grand);for(const x of ['test','Player 1','aaaa','123','nobody','Guest42','שחקן','no one'])assert.ok(t(x).throwaway,x);for(const x of ['Dana','Testa','Guy','Annie','דנה','Me Li'])assert.ok(!t(x).throwaway,x);
  assert.ok(t('Dana99').numbered);assert.ok(t('Jo').short);assert.ok(t('Maximiliana J').long);assert.ok(t('Mead').drink);assert.deepEqual(Object.values(t('Dana')).filter(Boolean),[]);
});

const flat=group=>Object.entries(group).flatMap(([who,items])=>items.map(([id,face,en,he,when,weight])=>({who,id,face,en,he,when,weight})));
const lines=[NAMING,NAMED_GREETINGS,NAMED_MOMENTS,NAMED_PARTINGS].flatMap(flat),spoken=NAMED_SCENES.flatMap(scene=>scene.lines.map(([who,face,en,he],i)=>({who,id:`${scene.id}_${i}`,face,en,he,scene:true}))),home=Object.entries(NAMED_HOME).flatMap(([who,items])=>items.map(([en,he],i)=>({who,id:`home_${who}_${i}`,en,he}))),all=[...lines,...spoken,...home];
test('every line about a name: both languages, real faces, room on a phone, no guessed gender',()=>{
  assert.ok(all.length>=270,`${all.length}`);const older=[GREETINGS,MOMENTS,PARTINGS].flatMap(flat).map(l=>l.id).concat(SCENES.flatMap(s=>s.lines.map((_,i)=>`${s.id}_${i}`)));assert.equal(new Set([...older,...all.map(l=>l.id)]).size,older.length+all.length);
  for(const l of all){
    assert.ok(/\w/.test(l.en)&&!/[א-ת]/.test(l.en),l.id);assert.ok(/[א-ת]/.test(l.he)&&!/[a-z]{2}/i.test(l.he.replace(/\{\w+\}/g,'')),l.id);assert.ok(l.en.length<=100&&l.he.length<=100,`${l.id} ${l.en.length} ${l.he.length}`);
    assert.deepEqual([...new Set(l.en.match(/\{\w+\}/g)||[])].sort(),[...new Set(l.he.match(/\{\w+\}/g)||[])].sort(),l.id);
    if(AUTHORED_CHARACTERS[l.who]&&l.face)assert.ok(AUTHORED_CHARACTERS[l.who].expressions.includes(l.face),`${l.id}: ${l.face}`);else if(!l.id.startsWith('home'))assert.ok(['idle','pleased','annoyed','surprised','drink'].includes(l.face),l.id);
    if(!l.scene)assert.doesNotMatch(l.he,ADDRESSES_WRONGLY,l.id);
  }
  for(const id of VOICED_OPPONENTS){assert.ok(NAMING[id].length>=16);assert.ok(NAMED_GREETINGS[id].length>=6);assert.ok(NAMED_MOMENTS[id].length>=5);assert.ok(NAMED_PARTINGS[id].length>=2);}
  for(const id of PEOPLE)assert.ok(NAMING[id]&&NAMED_GREETINGS[id],id);
});
test('whatever you call yourself, everyone has an answer to it, and it is finished',()=>{
  const names=['Dana','דנה','Bramm','Ragna','Hedda','Ron','King','test','Ale','Dana99','Jo','Maximiliana J','Edrin'];
  for(const id of PEOPLE)for(const you of names)for(const random of [()=>0,()=>.99])for(const person of [null,met(),met({met:5,played:5}),met({calls:'Noa'}),met({calls:'Noa',before:you}),met({calls:'Noa',renames:4})]){
    const memory=blankMemory();if(person)memory.people[id]=structuredClone(person);const said=director(memory,you,{random}).greet([id]);
    assert.ok(said,`${id} ${you}`);assert.equal(said.length,1);assert.equal(memory.people[id].calls,you);for(const words of Object.values(said[0].captions))assert.doesNotMatch(words,/[{}]|undefined|null|\[object/,words);
  }
  for(const id of VOICED_OPPONENTS){const memory=blankMemory();memory.people[id]=met({calls:'Noa'});const said=director(memory,'').greet([id]);assert.match(said[0].id,/_n_gone/);assert.equal(memory.people[id].calls,undefined);assert.equal(memory.people[id].before,'Noa');}
});
test('the most particular thing about a name is what gets said',()=>{
  const say=(id,you,person=met())=>{const memory=blankMemory();memory.people[id]=person;return director(memory,you).greet([id])[0].id;};
  assert.equal(say('bramm','Bramm'),'bramm_n_self');assert.equal(say('bramm','Edrin'),'bramm_n_regular');assert.equal(say('gorvan','Queen Dana'),'gorvan_n_grand');assert.equal(say('veyra','asdf'),'veyra_n_throwaway');assert.equal(say('edrin','Mead'),'edrin_n_drink');
  assert.equal(say('kesh','Dana',met({met:9,played:9})),'kesh_n_known');assert.equal(say('ragna','Dana',met({calls:'Noa',before:'Dana'})),'ragna_n_back');assert.equal(say('bounty_hunter','Dana',met({calls:'Noa',renames:2})),'hunter_n_many');
  const p={};learnName(p,'A1');assert.deepEqual(p,{calls:'A1'});assert.equal(freshName(p,'A1'),null);learnName(p,'B2');learnName(p,'B2');assert.deepEqual(p,{calls:'B2',before:'A1',renames:1});learnName(p,'');assert.deepEqual(p,{before:'B2',renames:1});
});
test('only those who were told use your name; with no name nothing changes',()=>{
  const memory=blankMemory();memory.people.bramm=met();memory.people.edrin=met();memory.people.ragna=met();
  const first=director(memory,'Dana').greet(['bramm','edrin','ragna']);assert.equal(first.length,2,'two of them answer, not a chorus');const knows=first.map(l=>l.guest),other=['bramm','edrin','ragna'].find(id=>!knows.includes(id));
  assert.equal(memory.people[other].calls,undefined);assert.equal(director(memory,'Dana').hasNews([other]),true);assert.equal(director(memory,'Dana').hasNews(knows),false);
  const event={actor:'p0',victim:'p1',k:'haul',n:6,w:3},heard=(id,you)=>{const seen=new Set();for(let r=0;r<1;r+=.04){const said=director(structuredClone(memory),you,{random:()=>r}).moment(event,{p1:id});if(said)seen.add(said[0].captions.en.includes('Dana'));}return seen;};
  assert.ok(heard(knows[0],'Dana').has(true));assert.ok(!heard(other,'Dana').has(true),'nobody overhears by magic');assert.ok(!heard(knows[0],'').has(true));
  const blank=blankMemory();blank.people.bramm=met();for(let r=0;r<1;r+=.05){const said=director(structuredClone(blank),'',{random:()=>r}).greet(['bramm'],{force:true});assert.doesNotMatch(said[0].id,/_n_|_y_/);}
});
test('with Character memory off nobody is introduced, and your name is simply known',()=>{
  const memory=blankMemory(),d=director(memory,'Dana',{remembers:()=>false});assert.equal(d.hasNews(['bramm']),false);assert.equal(d.greet(['bramm'],{force:true}),null);
  const seen=[];for(let r=0;r<1;r+=.04)seen.push(director(blankMemory(),'Dana',{remembers:()=>false,random:()=>r}).moment({actor:'p0',victim:'p1',k:'haul',n:6,w:3},{p1:'bramm'})?.[0].captions.en);assert.ok(seen.some(x=>x?.includes('Dana')));
});
test('conversations, the home screen, the bar and the book all use it',()=>{
  for(const scene of NAMED_SCENES){const memory=blankMemory();for(const id of scene.cast)memory.people[id]=met({calls:'Dana',renames:2});const said=director(memory,'Dana').scene(scene.cast,{force:scene.id});assert.equal(said.length,scene.lines.length,scene.id);assert.ok(said.some(l=>l.captions.he.includes('Dana')),scene.id);assert.ok(said.every(l=>!/[{}]/.test(l.captions.en+l.captions.he)));}
  const memory=blankMemory();memory.people.kesh=met({calls:'Dana',last:null});let found=false;for(let d=0;d<4;d++)found||=homeLine(memory,'kesh','en',{now:NOW+d*DAY,name:'Dana'}).includes('Dana');assert.ok(found);assert.doesNotMatch(homeLine(memory,'kesh','en',{now:NOW,name:'Noa'}),/Noa|Dana|\{/);
  const base={first:false,evenings:3,last:null,hour:20,company:['bramm'],coins:40,traits:traitsOf('Dana'),you:'Dana',old:'Noa'};
  for(const [fresh,id] of [['new',/hedda_n_new/],['renamed',/hedda_n_re/],['gone',/hedda_n_gone/],[null,/hedda_(y_|what|fresh|stool|sit)/]])assert.match(keeperSays('enter',{...base,fresh}).id,id);
  assert.equal(keeperSays('enter',{...base,fresh:'new',you:'Edrin',traits:traitsOf('Edrin'),other:traitsOf('Edrin').other}).id,'hedda_n_regular');assert.match(keeperSays('enter',{...base,fresh:null,moved:true}).id,/hedda_moved/);
  for(const group of Object.values(KEEPER_LINES))for(const line of group)assert.deepEqual([...new Set(line[2].match(/\{(you|old|other)\}/g)||[])].sort(),[...new Set(line[3].match(/\{(you|old|other)\}/g)||[])].sort(),line[0]);
  const words=[];for(let r=0;r<1;r+=.1)words.push(offer(blankMemory(),'bramm','spiced-cider',{you:'Dana',random:()=>r}).line?.captions.en);assert.ok(words.some(x=>x?.includes('Dana')));
  for(const name of ['Dana','Hedda','King','test','Jo','Ale',''])for(const language of ['en','he'])assert.ok(slateLine(name,'',language));
});
test('what they call you is kept, cleaned, and gone with the book',()=>{
  const memory=blankMemory();memory.people.bramm=met({calls:'Dana',before:'<b>Noa',renames:500});const clean=cleanMemory(JSON.parse(JSON.stringify(memory)));assert.equal(clean.people.bramm.calls,'Dana');assert.equal(clean.people.bramm.before,'bNoa');assert.equal(clean.people.bramm.renames,99);
  assert.equal(cleanPurse({...blankPurse(),keeper:{visits:1,calls:'<i>Dana'}}).keeper.calls,'iDana');
});

/* ───────────── The code ───────────── */
const summary=i=>({id:`d:${i}`,mode:i%2?'duel':'tavern',people:i%2?[PEOPLE[i%PEOPLE.length]]:['bramm','kesh','veyra'],at:NOW-DAY*(90-i),won:i%3===0,champion:i%3?'kesh':'p0',margin:9,kind:'plain',kinds:['comeback'],pages:[{k:'close_won',who:['kesh'],n:3,w:2}],marks:[{who:'kesh',k:'i_haul',n:6}],habits:{turns:30,time:100001,colours:{red:3}},blows:[{by:'kesh',on:'bramm'}],hour:20,bests:{haul:6}});
const tavern=(matches=80)=>{const memory=blankMemory();for(let i=0;i<matches;i++){rememberMatch(memory,summary(i));memory.lines[`line_${i}`]=memory.evenings;}memory.people.kesh.calls='דנה';return {memory,purse:{...blankPurse(),coins:212,rounds:3,ledger:[{id:'duel:1',at:NOW,k:'win',n:4}],keeper:{visits:4,lastAt:NOW,giftAt:2,matches:30,calls:'דנה'}},settings:{language:'he',musicVolume:.3,playerName:'דנה',duelRecords:{kesh:{played:9,won:4}},heardBanter:['edrin_ragna_drink'],charactersMet:{kesh:true},lessonsTaught:['curse'],gorvanTitleStep:2}};};
test('there and back: a long history survives, in a line short enough to send',async()=>{
  const here=tavern(),code=await writeCode(gatherProgress({...here,at:NOW}));assert.match(code,/^RUNES1\.[A-Za-z0-9_-]+$/);assert.ok(code.length<6000,`${code.length} characters`);
  const {ok,progress}=await readCode(code);assert.ok(ok);assert.equal(progress.name,'דנה');assert.equal(progress.purse.coins,212);assert.equal(progress.memory.evenings,80);assert.deepEqual(progress.memory.people.kesh.calls,'דנה');assert.deepEqual(progress.memory.pages,cleanMemory(here.memory).pages);assert.deepEqual(progress.records,here.settings.duelRecords);
  assert.deepEqual(aboutProgress(progress),aboutProgress({name:'דנה',memory:here.memory,purse:here.purse}));
  assert.equal(await writeCode(gatherProgress({...here,at:NOW})),code,'the same tavern writes the same line');
});
test('a code survives the journey through a messenger',async()=>{
  const code=await writeCode(gatherProgress({...tavern(6),at:NOW}));
  for(const sent of [`  ${code}\n`,`My code: ${code}`,`“${code}”`,`${code} see you there`,code.match(/.{1,60}/g).join('\n'),code.match(/.{1,40}/g).join('​'),`> ${code.slice(0,200)}\r\n${code.slice(200)}`])assert.ok((await readCode(sent)).ok,JSON.stringify(sent.slice(0,40)));
});
test('anything wrong with it is named, and nothing unsound gets through',async()=>{
  const code=await writeCode(gatherProgress({...tavern(6),at:NOW})),why=async text=>(await readCode(text)).why;
  assert.equal(await why(''),'empty');assert.equal(await why('  \n'),'empty');assert.equal(await why(null),'empty');assert.equal(await why('hello'),'none');assert.equal(await why(code.slice(0,-1)),'cut');assert.equal(await why(code.slice(0,90)),'cut');assert.equal(await why(code.replace(/^RUNES1/,'RUNES9')),'newer');assert.equal(await why('RUNES1.'),'cut');
  for(let i=8;i<code.length;i+=37){const changed=code.slice(0,i)+(code[i]==='A'?'B':'A')+code.slice(i+1);assert.equal(await why(changed),'cut',`character ${i}`);}
  // Correctly sealed, and still not to be trusted.
  for(const junk of [null,7,[],{},{v:1},{v:1,memory:{v:1},purse:{v:1}},{v:1,memory:blankMemory()}])assert.equal((await readCode(await writeCode(junk))).ok,false);
  assert.equal(await why(await writeCode({v:1,memory:{...blankMemory(),v:99},purse:blankPurse()})),'newer');
  const bomb=await writeCode({v:1,memory:blankMemory(),purse:blankPurse(),pad:'0'.repeat(5e6)});assert.equal(await why(bomb),'cut','a small line cannot unpack into a huge one');
  const evil=(await readCode(await writeCode({v:1,name:'<img onerror=x>',memory:{...blankMemory(),evenings:1e99,people:{bramm:{met:1,calls:'"><script>'},__proto__x:{met:1}}},purse:{...blankPurse(),coins:1e12},records:{bramm:{played:2,won:50},ghost:{played:1}},heard:['ok','<b>',5],met:['kesh','x'],taught:'no',settings:{language:'xx'}}))).progress;
  assert.doesNotMatch(JSON.stringify(evil),/[<>]/);assert.ok(evil.purse.coins<=999999);assert.deepEqual(evil.records,{bramm:{played:2,won:2}});assert.deepEqual([evil.heard,evil.met,evil.taught],[['ok'],['kesh'],[]]);assert.equal(evil.settings,undefined);
});
test('a browser without compression still writes and reads a code',async()=>{
  const real=globalThis.CompressionStream;let code;try{globalThis.CompressionStream=undefined;code=await writeCode(gatherProgress({...tavern(6),at:NOW}));}finally{globalThis.CompressionStream=real;}assert.match(code,/^RUNES1\.p/);assert.ok((await readCode(code)).ok);
  const unpack=globalThis.DecompressionStream,packed=await writeCode(gatherProgress({...tavern(6),at:NOW}));try{globalThis.DecompressionStream=undefined;assert.equal((await readCode(packed)).why,'old');}finally{globalThis.DecompressionStream=unpack;}
});
test('moving in replaces the progress, leaves the device’s settings, and can be taken back',async()=>{
  const store=new Store(),mine=tavern(4),theirs=tavern(30);mine.settings={...mine.settings,playerName:'Noa',language:'en',musicVolume:.9};
  store.setItem(LIVING_KEY,JSON.stringify(mine.memory));store.setItem(PURSE_KEY,JSON.stringify(mine.purse));store.setItem(SETTINGS_KEY,JSON.stringify(mine.settings));store.setItem(MATCH_KEY,'{"mode":"duel"}');
  const before=await writeCode(gatherProgress({...mine,at:NOW})),{progress}=await readCode(await writeCode(gatherProgress({...theirs,at:NOW}))),done=moveIn(progress,{settings:mine.settings,before,at:NOW,storage:store});
  assert.ok(done.ok);assert.equal(loadLiving(store).memory.evenings,30);assert.equal(loadPurse(store).purse.coins,212);assert.equal(store.getItem(MATCH_KEY),null);const s=JSON.parse(store.getItem(SETTINGS_KEY));assert.deepEqual([s.playerName,s.language,s.musicVolume],['דנה','en',.9]);
  const back=await readCode(codeBefore(store));assert.ok(back.ok);assert.ok(moveIn(back.progress,{settings:done.settings,storage:store}).ok);assert.equal(loadLiving(store).memory.evenings,4);assert.equal(JSON.parse(store.getItem(SETTINGS_KEY)).playerName,'Noa');
});
test('if it cannot all be written, everything stays exactly as it was',async()=>{
  const {progress}=await readCode(await writeCode(gatherProgress({...tavern(80),at:NOW})));const mine=tavern(2),raw={[LIVING_KEY]:JSON.stringify(mine.memory),[PURSE_KEY]:JSON.stringify(mine.purse),[SETTINGS_KEY]:JSON.stringify(mine.settings),[MATCH_KEY]:'{"mode":"duel"}'};
  const size=Object.values(raw).join('').length,store=new Store(size+4000);for(const [k,v] of Object.entries(raw))store.setItem(k,v);
  assert.equal(moveIn(progress,{settings:mine.settings,before:'RUNES1.x',storage:store}).ok,false);for(const [k,v] of Object.entries(raw))assert.equal(store.getItem(k),v,k);assert.equal(store.getItem(BEFORE_KEY),null);
});
test('they notice you arriving by code, and a copy being made, once each',()=>{
  for(const id of VOICED_OPPONENTS){const memory=blankMemory();memory.people[id]=met();memory.arrivedAt=NOW-1000;assert.match(director(memory,'').greet([id],{force:true})[0].id,/_moved$/);assert.doesNotMatch(director(memory,'').greet([id],{force:true})?.[0].id||'',/_moved$/);memory.people[id].lastAt=NOW;memory.lines={};assert.doesNotMatch(director(memory,'').greet([id],{force:true})[0].id,/_moved$/);
    const copy=blankMemory();copy.people[id]=met();copy.copiedAt=NOW-1000;assert.match(director(copy,'').greet([id],{force:true})[0].id,/_copied$/);}
});
test('the sheets say everything in both languages, and what is pasted stays text',()=>{
  const about=aboutProgress({name:'Dana',memory:tavern(5).memory,purse:tavern(5).purse});
  for(const en of [true,false])for(const html of [...['','דנה'].map(name=>signBody({en,step:'name',steps:['name'],draft:{name},done:null,silent:!!name})),progressPage({en,about:{...about,name:''},code:'',undo:true}),progressPage({en,about,code:'',copied:'no'}),progressPage({en,locked:true}),...['empty','none','cut','newer','old','unsaved'].map(why=>importBody({en,input:'',why})),importBody({en,input:'',found:about,here:about,waiting:true})]){assert.doesNotMatch(html,/undefined|null|NaN/);if(!en)assert.doesNotMatch(html.replace(/<[^>]+>/g,'').replace(/RUNES1?|Dana/g,''),/[A-Za-z]{2}/);}
  assert.doesNotMatch(importBody({en:true,input:'</textarea><script>x</script>',why:'none'}),/<script>/);
  const sw=readFileSync(new URL('../dist/sw.js',import.meta.url),'utf8');for(const file of ['./living/names.js','./platform/progress.js','./ui/progress.js'])assert.ok(sw.includes(file),file);
});
