import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EVENTS, SCRIPTS, TALKERS, entryOf, parseScript } from '../dist/talk/script.js';
import { farewell, greeting, hear, holds, keep, newsOf, quiet, sitDown, slipEntry, slipReplies, talkContext, toldNotes, topicsFor, wordsOf } from '../dist/talk/engine.js';
import { REPUTATIONS, REPUTATION_GREETINGS, earnedNames, knownNames, nameInUse } from '../dist/talk/reputation.js';
import { blankMemory, blankPerson, cleanMemory, rememberMatch } from '../dist/living/memory.js';
import { createLivingDirector } from '../dist/living/director.js';
import { AUTHORED_CHARACTERS, VOICED_OPPONENTS } from '../dist/duel/characters.js';
import { KEEPER } from '../dist/bar/innkeeper.js';
import { blankPurse, buy, cleanPurse, favouriteOf } from '../dist/bar/purse.js';
import { cleanProgress, gatherProgress, readCode, writeCode } from '../dist/platform/progress.js';
const DAY=86400000,NOW=new Date(2026,11,17,20).getTime();
const seeded=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const facesOf=who=>who==='hedda'?KEEPER.faces:AUTHORED_CHARACTERS[who].expressions,all=TALKERS.flatMap(who=>SCRIPTS[who]),beatsOf=entry=>[...entry.beats,...entry.tail,...entry.replies.flatMap(reply=>reply.beats)];
const match=(id,{won=true,mode='duel',at=NOW,who=['bramm'],champion,margin=9,pages=[]}={})=>({id,mode,people:who,at,won,champion:champion??(won?null:who[0]),margin,kind:'margin',kinds:[],pages,habits:{},blows:[]});
import { ADDRESSES_WRONGLY } from './hebrew-address.js';

test('every line of every conversation: two languages, a real face, room on a phone',()=>{
  const ids=[...all.map(e=>e.id),...EVENTS.map(e=>e.id)];assert.equal(new Set(ids).size,ids.length);let lines=0;
  const check=(text,id,limit)=>{lines++;assert.ok(/\w|…/.test(text.en)&&!/[א-ת]/.test(text.en),`${id}: ${text.en}`);assert.ok(/[א-ת]|^…$|^\{you\}\.$/.test(text.he)&&!/[a-z]{2}/i.test(text.he.replace(/\{\w+\}/g,'')),`${id}: ${text.he}`);assert.ok(text.en.length<=limit&&text.he.length<=limit,`${id} ${text.en.length}/${text.he.length}`);assert.deepEqual((text.en.match(/\{\w+\}/g)||[]).sort(),(text.he.match(/\{\w+\}/g)||[]).sort(),id);};
  for(const entry of all){for(const beat of beatsOf(entry)){check(beat,entry.id,200);assert.ok(facesOf(beat.who||entry.who).includes(beat.face),`${entry.id}: ${beat.face}`);}for(const reply of entry.replies){check(reply.say,entry.id,52);assert.ok(reply.beats.length,`${entry.id}: an answer nobody reacts to`);}if(entry.ask)check(entry.ask,entry.id,52);if(entry.note)check(entry.note,entry.id,170);
    assert.ok(entry.beats.length||entry.kind==='slip',entry.id);assert.equal(!!entry.ask,entry.kind==='topic',entry.id);if(entry.replies.length)assert.ok(entry.replies.length>=1&&entry.replies.length<=3,entry.id);}
  for(const event of EVENTS){assert.equal(event.cast.length,2);assert.deepEqual(Object.keys(event.takes).sort(),['hedda','truth',...event.cast].sort());for(const [by,beat] of Object.entries(event.takes)){check(beat,event.id,200);assert.ok(facesOf(by==='truth'?'hedda':by).includes(beat.face),`${event.id} ${by}`);}}
  assert.ok(lines>=950,`${lines}`);
  for(const who of VOICED_OPPONENTS){for(const [kind,n] of [['hello',6],['topic',10],['match',2],['quiet',3],['bye',2],['rep',8],['slip',3]])assert.ok(SCRIPTS[who].filter(e=>e.kind===kind).length>=n,`${who} ${kind}`);assert.ok(SCRIPTS[who].filter(e=>e.tags.story).length>=4);}
});
test('Hebrew never guesses who is holding the phone',()=>{
  // What is said to the player; the player's own words may say "you" to a character.
  for(const entry of all)for(const beat of beatsOf(entry))assert.doesNotMatch(beat.he.replace(/״[^״]*״/g,''),ADDRESSES_WRONGLY,`${entry.id}: ${beat.he}`);
  for(const entry of all)for(const text of [entry.ask,...entry.replies.map(r=>r.say)].filter(Boolean))assert.doesNotMatch(text.he,/(^|\s)אני (רוצה|חושב|חושבת|יודע|יודעת|מצטער|מצטערת|צריך|צריכה|מבין|מבינה)(\s|[.,!?]|$)/,`${entry.id}: ${text.he}`);
});
test('every condition and every remembered answer refers to something that exists',()=>{
  const c=talkContext(blankMemory(),'bramm',{now:NOW}),ids=new Set([...all.flatMap(e=>[e.id,e.tags.slot]),...TALKERS.flatMap(w=>Object.keys(REPUTATIONS).map(r=>`${w}_rep_${r}`))]),kept=new Set(all.flatMap(e=>e.replies.map(r=>r.keep?.join('='))));
  for(const entry of all)for(const test of entry.when){assert.doesNotThrow(()=>holds(test,c),test);const [name,arg]=test.replace(/^!/,'').split(/:(.*)/);if(['heard','after'].includes(name))assert.ok(ids.has(arg),`${entry.id}: ${arg}`);if(name==='said')assert.ok(kept.has(arg),`${entry.id}: ${arg}`);}
  assert.throws(()=>holds('wonn',c));assert.throws(()=>parseScript('@topic a\n> no translation','x'));assert.throws(()=>parseScript('@topic a\nnonsense','x'));
  for(const who of TALKERS)assert.deepEqual(SCRIPTS[who].filter(e=>e.kind==='rep').map(e=>e.name).sort(),Object.keys(REPUTATIONS).sort(),who);
});

// A player who only talks and drinks, or who plays as well, choosing at random for many evenings.
function live({evenings=40,plays=true,seed=5,start=blankMemory()}={}){
  const memory=start,random=seeded(seed),log=[];let now=NOW;
  for(let night=0;night<evenings;night++){
    now+=DAY*.8;
    if(plays&&night%2)rememberMatch(memory,match(`m${night}`,{won:random()<.5,who:[VOICED_OPPONENTS[Math.floor(random()*7)]],at:now}));
    for(let visit=0;visit<3;visit++){
      const who=TALKERS[Math.floor(random()*8)];now+=60000*25;if(who!=='hedda'&&random()<.4){const p=memory.people[who]||(memory.people[who]=blankPerson());p.drinks={n:(p.drinks?.n||0)+1,no:0,last:{item:'house-ale',at:now},owes:false};}
      sitDown(memory,who,{now});const facts={now,name:'Dana',company:['bramm','ragna'],favourite:{en:'House Ale',he:'בירת הבית'}},context=()=>talkContext(memory,who,facts),rival={rival:{en:'Ragna',he:'ראגנה'}};
      const say=entry=>{hear(memory,entry);const reply=entry.replies.length?entry.replies[Math.floor(random()*entry.replies.length)]:null;keep(memory,reply);for(const beat of [...entry.beats,...(reply?reply.beats:[]),...entry.tail]){const words=wordsOf(beat,context(),{...rival,...(entry.values||{})});assert.doesNotMatch(words.en+words.he,/[{}]|undefined|null|\[object/,entry.id);}log.push({night,who,id:entry.id,kind:entry.kind});};
      say(greeting(context(),random));
      for(let i=0;i<5;i++){const topics=topicsFor(context());assert.ok(topics.length<=4);if(!topics.length){say(quiet(context(),random));break;}for(const t of topics)assert.ok(t.ask.en&&t.ask.he);say(topics[Math.floor(random()*topics.length)]);}
      say(farewell(context(),random));}
  }
  return {memory,log,now};
}
test('a hundred evenings of talk: nobody runs dry, nobody repeats a story, and it all stays small',()=>{
  for(const seed of [5,77,1234]){const {memory,log}=live({evenings:100,seed}),topics=log.filter(l=>l.kind==='topic').map(l=>l.id);assert.equal(new Set(topics).size,topics.length,'no topic twice');
    for(const who of TALKERS){const hellos=log.filter(l=>l.who===who&&l.kind==='hello').map(l=>l.id);hellos.forEach((id,i)=>assert.ok(!i||hellos[i-1]!==id,`${who} greets the same way twice running: ${id}`));}
    for(const who of TALKERS)assert.ok(`${who==='bounty_hunter'?'hunter':who}_s6` in memory.told||who==='bramm'&&!memory.people.bramm?.won,`${who}: the story reaches its end`);
    assert.ok(JSON.stringify(memory).length<30000);assert.deepEqual(cleanMemory(JSON.parse(JSON.stringify(memory))),JSON.parse(JSON.stringify(memory)),'survives being saved');}
});
test('nobody needs to grind: the stories open to people who mostly talk, and the first evening has plenty',()=>{
  // Only three matches in all.
  const memory=blankMemory();for(const [i,id] of ['bramm','ragna','edrin','veyra','kesh','gorvan','bounty_hunter'].entries())rememberMatch(memory,match(`a${i}`,{who:[id],at:NOW-DAY*(9-i)}));
  const {memory:after}=live({evenings:60,plays:false,start:memory});const ends=TALKERS.filter(who=>`${who==='bounty_hunter'?'hunter':who}_s6` in after.told);assert.ok(ends.length>=6,ends.join());
  // Somebody who has never played a hand.
  const fresh=blankMemory();for(const who of TALKERS){sitDown(fresh,who,{now:NOW});const c=talkContext(fresh,who,{now:NOW});assert.match(greeting(c,()=>0).id,/_h_first$/);assert.ok(topicsFor(c).length>=2,who);for(const t of topicsFor(c))assert.notEqual(t.kind,'match');}
  const alone=live({evenings:30,plays:false}).memory;assert.ok(Object.keys(alone.told).filter(id=>/_about$/.test(id)).length===8);assert.ok(['edrin_s4','gorvan_about','hedda_about','hedda_cards'].filter(id=>id in alone.told).length>=2,'there is a world to find without a single card');
});
test('a story step waits for another conversation, not for a clock',()=>{
  const memory=blankMemory();sitDown(memory,'edrin',{now:NOW});hear(memory,entryOf('edrin_about'));const asks=who=>topicsFor(talkContext(memory,who,{now:NOW})).map(t=>t.id);
  assert.ok(!asks('edrin').includes('edrin_s2'));sitDown(memory,'edrin',{now:NOW+60000});assert.ok(!asks('edrin').includes('edrin_s2'),'straight back is the same conversation');
  sitDown(memory,'hedda',{now:NOW+120000});sitDown(memory,'edrin',{now:NOW+180000});assert.ok(asks('edrin').includes('edrin_s2'),'having been elsewhere is enough');
});
test('what you answered is remembered, and changes what can be said later',()=>{
  const run=value=>{const memory=blankMemory();sitDown(memory,'edrin',{now:NOW});for(const id of ['edrin_s5','hedda_s3'])hear(memory,entryOf(id));keep(memory,{keep:['maren',value]});sitDown(memory,'hedda',{now:NOW+DAY});return topicsFor(talkContext(memory,'hedda',{now:NOW+DAY})).map(t=>t.id).filter(id=>/s5/.test(id));};
  assert.deepEqual(run('tell'),['hedda_s5_told']);assert.deepEqual(run('keep'),['hedda_s5_kept']);
  const memory=blankMemory();sitDown(memory,'hedda',{now:NOW});hear(memory,entryOf('hedda_s5_kept'));assert.ok('hedda_s5' in memory.told,'either way the story goes on');
});
test('nobody remembers a match that did not happen, and each match is raised once',()=>{
  const memory=blankMemory(),about=who=>topicsFor(talkContext(memory,who,{now:NOW})).filter(t=>t.kind==='match');
  for(const who of TALKERS){sitDown(memory,who,{now:NOW});assert.equal(about(who).length,0,who);}
  rememberMatch(memory,match('a',{won:false,who:['kesh']}));sitDown(memory,'kesh',{now:NOW});assert.equal(about('kesh')[0].id,'kesh_m_lost');assert.equal(about('hedda')[0].id,'hedda_m_lost');assert.equal(about('ragna').length,0);hear(memory,about('kesh')[0]);assert.equal(about('kesh').length,0);
  rememberMatch(memory,match('b',{won:true,who:['kesh'],at:NOW+1}));assert.equal(about('kesh')[0].id,'kesh_m_won');
  // Lines that claim something about the player stand behind a condition.
  for(const entry of all)for(const beat of beatsOf(entry))if(/\byou (beat|won|lost)\b/i.test(beat.en)&&['hello','topic'].includes(entry.kind)&&!/Last match|lost a|lost over/.test(beat.en))assert.ok(entry.when.length,`${entry.id}: ${beat.en}`);
});
test('news: one thing a day, the same all day, told by whoever was there, and never about the player',()=>{
  const memory=blankMemory(),seen=new Set();
  for(let day=0;day<EVENTS.length;day++){const now=NOW+day*DAY,event=newsOf(memory,now);assert.ok(event);assert.equal(newsOf(memory,now+3600000).id,event.id);assert.ok(!seen.has(event.id));seen.add(event.id);
    const [a,b]=event.cast,ask=who=>{sitDown(memory,who,{now});return topicsFor(talkContext(memory,who,{now})).find(t=>t.kind==='event');};
    assert.equal(ask(a),undefined,'you have to have heard there was something');const first=ask('hedda');assert.equal(first.id,`hedda_${event.id}`);hear(memory,first);assert.equal(ask('hedda'),undefined);for(const who of [a,b])hear(memory,ask(who));const truth=ask('hedda');assert.equal(truth.id,`truth_${event.id}`);hear(memory,truth);assert.equal(ask('hedda'),undefined);}
  assert.equal(newsOf(memory,NOW+50*DAY),null,'then it is quiet');
  for(const event of EVENTS)for(const beat of Object.values(event.takes))assert.doesNotMatch(beat.en,/\{you\}|you (beat|won|lost|played)/i);
});
test('names the tavern has for you come from what you did; Hedda tells you first',()=>{
  const memory=blankMemory();assert.deepEqual(earnedNames(memory),[]);
  memory.people.bramm={...blankPerson(),met:4,played:4,won:4,streak:4};assert.deepEqual(earnedNames(memory),['problem','unbroken']);
  memory.people.kesh={...blankPerson(),drinks:{n:6,no:0,last:null,owes:false}};assert.ok(earnedNames(memory).includes('generous'));
  memory.pages=['you_haul','you_returned','you_denied'].map(k=>({k,at:1,mode:'duel',who:[],n:6,w:3}));assert.ok(earnedNames(memory).includes('cursebringer'));memory.aways=2;assert.ok(earnedNames(memory).includes('wanderer'));
  assert.equal(nameInUse(memory),null);sitDown(memory,'ragna',{now:NOW});assert.ok(!topicsFor(talkContext(memory,'ragna',{now:NOW})).some(t=>t.kind==='rep'));
  sitDown(memory,'hedda',{now:NOW});memory.told={hedda_h_any:1};const told=topicsFor(talkContext(memory,'hedda',{now:NOW})).find(t=>t.kind==='rep');assert.equal(told.id,'hedda_rep_problem');hear(memory,told);assert.equal(nameInUse(memory),'problem');
  const rep=topicsFor(talkContext(memory,'ragna',{now:NOW})).find(t=>t.kind==='rep');assert.equal(rep.id,'ragna_rep_problem');
  for(const who of VOICED_OPPONENTS){if(who!=='bramm')memory.people[who]={...blankPerson(),met:1,lastAt:NOW-DAY};const said=createLivingDirector({memory,random:()=>0,now:()=>NOW}).greet([who],{force:true});assert.ok(said);const line=REPUTATION_GREETINGS[who][0];assert.ok(line[2].includes('{rep}')&&line[3].includes('{rep}')&&facesOf(who).includes(line[1]));}
  memory.people.bramm.won=0;memory.people.bramm.streak=-1;assert.equal(nameInUse(memory),null,'no longer true, no longer said');assert.deepEqual(knownNames(memory),['problem'],'the book remembers');
  assert.ok(!topicsFor(talkContext(memory,'hedda',{now:NOW,relationships:false})).some(t=>t.kind==='rep'));
});
test('after a match: three things to say back, not every time, never the wrong way round',()=>{
  const memory=blankMemory();for(const who of VOICED_OPPONENTS){const won=slipReplies(memory,who,true),lost=slipReplies(memory,who,false);assert.ok(slipEntry(won).tags.won&&slipEntry(lost).tags.lost);for(const id of [won,lost]){assert.equal(slipEntry(id).replies.length,3);assert.ok(slipEntry(id).replies.every(r=>r.beats.length===1));}}
  memory.lines[slipReplies(memory,'bramm',true)]=0;const second=slipReplies(memory,'bramm',true);assert.ok(second);memory.lines[second]=0;assert.equal(slipReplies(memory,'bramm',true),null);memory.evenings=4;assert.ok(slipReplies(memory,'bramm',true));assert.equal(slipReplies(memory,'ron',true),null);assert.equal(slipEntry('bramm_about'),null);
});
test('the book keeps what you were told, under whoever told it',()=>{
  const memory=blankMemory();assert.deepEqual(toldNotes(memory),[]);sitDown(memory,'kesh',{now:NOW});hear(memory,entryOf('kesh_about'));assert.deepEqual(toldNotes(memory).map(n=>n.who),['kesh']);assert.match(toldNotes(memory,'he')[0].notes[0],/[א-ת]/);
  let purse={...blankPurse(),coins:100};for(let i=0;i<3;i++){assert.equal(favouriteOf(purse),null);purse=buy(purse,{id:`b${i}`,item:'house-ale',to:['you']}).purse;}assert.equal(favouriteOf(purse),'house-ale');purse=buy(purse,{id:'g',item:'spiced-cider',to:['bramm']}).purse;assert.deepEqual(purse.mine,{'house-ale':3},'what you buy for others is not your taste');assert.deepEqual(cleanPurse({...purse,mine:{poison:9,'house-ale':3}}).mine,{'house-ale':3});
});
test('saves and codes: old ones still open, new ones carry the conversations',async()=>{
  const old=blankMemory();for(const key of ['aways','talks','told','said','lastTalk','event'])delete old[key];const opened=cleanMemory(old);assert.deepEqual([opened.talks,opened.told,opened.said,opened.lastTalk],[0,{},{},null]);assert.doesNotThrow(()=>topicsFor(talkContext(opened,'hedda',{now:NOW})));
  // A code written by v128, before any of this existed.
  const v128={v:1,at:NOW,name:'Dana',memory:{...old,evenings:3},purse:{v:1,coins:40,ledger:[],table:{you:null,guests:{}},rounds:0,keeper:{visits:1,lastAt:1,giftAt:0,matches:1},company:{},heard:[]},records:{},heard:[],met:[],taught:[],title:0};
  const read=await readCode(await writeCode(v128));assert.ok(read.ok);assert.equal(read.progress.memory.evenings,3);assert.deepEqual(read.progress.memory.told,{});assert.deepEqual(read.progress.purse.mine,{});
  const {memory}=live({evenings:100}),code=await writeCode(gatherProgress({memory,purse:{...blankPurse(),mine:{'house-ale':4}},settings:{playerName:'Dana'},at:NOW})),back=(await readCode(code)).progress;assert.ok(code.length<9000,`${code.length}`);assert.deepEqual(back.memory.told,memory.told);assert.deepEqual(back.memory.said,memory.said);assert.deepEqual(back.purse.mine,{'house-ale':4});
  const evil=cleanProgress({...v128,memory:{...blankMemory(),talks:-4,told:{'<img>':1,ok_id:'x',__proto__:3},said:{'a b':'c',beat:'<b>'},lastTalk:{who:'<i>',at:5},event:{day:'x'}}});assert.deepEqual(evil.memory.said,{});assert.deepEqual(evil.memory.told,{ok_id:0});assert.equal(evil.memory.lastTalk,null);assert.doesNotMatch(JSON.stringify(evil),/[<>]/);
});
test('the whole tavern works offline, and the cards know nothing of it',()=>{
  const read=name=>readFileSync(new URL(`../dist/${name}`,import.meta.url),'utf8'),sw=read('sw.js');
  for(const file of ['talk/script.js','talk/engine.js','talk/reputation.js','ui/talk.js',...TALKERS.map(who=>`talk/scripts/${who}.js`),'talk/scripts/rumours.js'])assert.ok(sw.includes(`./${file}`),file);
  for(const file of ['game-engine/engine.js','game-engine/match.js','game-ai/bot.js','game-ai/veteran.js'])assert.doesNotMatch(read(file),/talk\//,file);
  for(const file of ['talk/script.js','talk/engine.js','talk/reputation.js'])assert.doesNotMatch(read(file),/fetch\(|XMLHttp|WebSocket/);
});

test('nobody shouts in a quiet conversation: Ragna’s four shouting portraits stay at the table',()=>{
  const shouts=['dont_distract_me','noise_fury','yelling_at_tavern','sit_down'];for(const entry of SCRIPTS.ragna)for(const beat of beatsOf(entry))assert.ok(!shouts.includes(beat.face),`${entry.id}: ${beat.en}`);
});
