import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ABOUT_YOU } from '../dist/living/about-you.js';
import { FIRST_LOOKS, LOOK_SCENES, NEW_LOOKS, PER_FACE, SPACING, remarks, seen } from '../dist/living/looks.js';
import { NAMED_GREETINGS, NAMED_MOMENTS, NAMED_PARTINGS, NAMED_SCENES, NAMING, fillLine } from '../dist/living/names.js';
import { contextFor, createLivingDirector } from '../dist/living/director.js';
import { bondOf, blankMemory, blankPerson, cleanMemory, rememberMatch } from '../dist/living/memory.js';
import { AUTHORED_CHARACTERS, VOICED_OPPONENTS } from '../dist/duel/characters.js';
import { SCRIPTS, entryOf } from '../dist/talk/script.js';
import { greeting, hear, keep, sitDown, talkContext, wordsOf } from '../dist/talk/engine.js';
import { DRINK_LINES } from '../dist/bar/company.js';
import { KEEPER, KEEPER_LINES, keeperSays } from '../dist/bar/innkeeper.js';
import { addressed, setAddress } from '../dist/identity/address.js';
import { AVATARS, LINEAGES } from '../dist/identity/avatars.js';
import { blankPurse } from '../dist/bar/purse.js';
import { gatherProgress, readCode, writeCode } from '../dist/platform/progress.js';
import { ADDRESSES_WRONGLY } from './hebrew-address.js';
const DAY=86400000,NOW=new Date(2026,11,17,20).getTime(),read=name=>readFileSync(new URL(`../dist/${name}`,import.meta.url),'utf8');
const seeded=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const entries=Object.values(SCRIPTS).flat(),kept=new Map();for(const entry of entries)for(const reply of entry.replies)if(reply.keep)kept.set(reply.keep.join('='),entry.id);
// A tavern where everybody knows you as Dana, and nothing else has happened.
const room=(change=()=>{})=>{const memory=blankMemory();for(const id of VOICED_OPPONENTS)memory.people[id]={...blankPerson(),met:8,sat:8,lastAt:NOW-DAY,calls:'Dana'};memory.evenings=20;memory.talks=9;change(memory);return memory;};
const won=(memory,id,last={})=>{Object.assign(memory.people[id],{played:4,won:2,last:{at:NOW-DAY,mode:'duel',won:true,theirs:false,margin:9,kind:'margin',...last}});};
const director=(memory,extra={})=>createLivingDirector({memory,name:()=>'Dana',random:()=>0,now:()=>NOW,clock:()=>1e9,...extra});
// Everything that could be behind one of these conversations, and the one thing that should be.
const STATE={
  s_a_run:m=>{m.people.bramm.streak=3;},s_a_light:m=>won(m,'bramm'),s_a_twice:m=>won(m,'edrin'),s_a_pattern:m=>['bramm','edrin','kesh'].forEach(id=>won(m,id)),s_a_returns:m=>{m.habits.faced=8;m.habits.answered=6;},
  s_a_ask:m=>won(m,'bramm',{won:false,theirs:true}),s_a_even:m=>{Object.assign(m.people.bramm,{played:6,won:3});},s_a_comeback:m=>{m.pages.push({k:'comeback_won',at:1,mode:'duel',who:['kesh'],n:4,w:5});},s_a_witness:m=>won(m,'bramm',{margin:2}),
  s_a_rounds:m=>{m.people.kesh.drinks={n:6,no:0,last:null,owes:false};},s_a_glasses:m=>{m.people.gorvan.drinks={n:3,no:0,last:null,owes:false};},
  s_a_listens:m=>{m.told={hunter_s3:1,hedda_rep_ear:1,bramm_about:1,edrin_about:1,ragna_about:1,kesh_about:1,veyra_about:1,gorvan_about:1,hunter_about:1,hedda_about:1,bramm_s2:1};},
  s_a_problem:m=>{Object.assign(m.people.bramm,{played:4,won:4,streak:3});m.told.hedda_rep_problem=1;},s_a_didnt_ask:m=>{m.people.bramm.lastAt=NOW-9*DAY;},s_a_our_friend:m=>{won(m,'gorvan',{margin:30});won(m,'veyra',{margin:5});},
  s_w_seat:m=>{m.told.bramm_s6=1;},s_w_under_table:m=>{m.told.kesh_s5=1;},s_w_question:m=>{m.said.ask='me';m.told.veyra_s6=1;},s_w_angry:m=>{m.said.left='angry';m.told.kesh_left_back=1;}
};
const SAID={s_w_next_time:'beat=kind',s_w_earned:'beat=proud',s_w_luck:'beat=modest',s_w_chair:'chair=offer',s_w_means_it:'manners=means',s_w_explains:'home=loud',s_w_everything:'river=all',s_w_known:'river=kind',s_w_horn:'horn=won',s_w_teacher:'learned=ragna',s_w_stone:'stone=plain',s_w_stay:'spring=stay',s_w_go:'spring=go',s_w_no_plan:'plan=none',s_w_just_gorvan:'lord=kind',s_w_title:'lord=tease',s_w_door:'door=noticed',s_w_helmet:'helmet=left',s_w_mouthful:'last_drink=leave',s_w_empty_mug:'last_drink=finish'};
for(const [id,pair] of Object.entries(SAID))STATE[id]=m=>{const [key,value]=pair.split('=');m.said[key]=value;};
const fits=(item,memory,extra={})=>{const c=contextFor(memory,item.cast[0],{now:NOW,name:'Dana',...extra});return !!item.when(c)&&(!item.also||!!item.also(c));};

test('what they say about you: two voices, two languages, real faces, short enough to read across a table',()=>{
  assert.equal(new Set(ABOUT_YOU.map(s=>s.id)).size,ABOUT_YOU.length);assert.ok(ABOUT_YOU.length>=35);
  for(const s of [...ABOUT_YOU,...LOOK_SCENES]){assert.equal(s.cast.length,2);assert.deepEqual([...new Set(s.lines.map(l=>l[0]))].sort(),[...s.cast].sort(),s.id);assert.ok(s.lines.length<=5);
    for(const [who,face,en,he] of s.lines){assert.ok(AUTHORED_CHARACTERS[who].expressions.includes(face),`${s.id} ${face}`);assert.ok(en.length<=100&&he.length<=100,`${s.id} ${en}`);assert.ok(/[א-ת]/.test(he)&&!/[a-z]{2}/i.test(he.replace(/\{\w+\}/g,'')),he);assert.deepEqual(en.match(/\{\w+\}/g),he.match(/\{\w+\}/g),`${s.id}: ${en}`);}}
});
test('each stands on something that happened, and on nothing else',()=>{
  const plain=room();for(const s of ABOUT_YOU){assert.equal(fits(s,plain),false,`${s.id} with no history`);assert.ok(STATE[s.id],`${s.id}: no proof written`);assert.equal(fits(s,room(STATE[s.id])),true,s.id);}
  for(const pair of Object.values(SAID))assert.ok(kept.has(pair),`nobody can answer ${pair}`);
  for(const s of ABOUT_YOU.filter(s=>s.once))assert.equal(fits(s,room(STATE[s.id]),{relationships:false}),false,`${s.id}: no gossip with relationships off`);
});
test('nothing told in confidence goes round the room',()=>{
  const secret=/Maren|Tobb|contract|the gate|letter|Linnet|nineteen|queen/i;for(const s of ABOUT_YOU)for(const line of s.lines)assert.doesNotMatch(line[2],secret,s.id);
  for(const pair of ['maren=keep','tobb=secret','letter=truth','it=you','contract=what'])assert.ok(!Object.values(SAID).includes(pair));
});
test('an answer gets round once; one conversation about you a match; only people who know your name use it',()=>{
  const memory=room(m=>{m.said.beat='kind';m.said.chair='offer';won(m,'bramm');}),night=()=>director(memory);
  const first=night().scene(['bramm','edrin']);assert.match(first[0].id,/^s_w_next_time/);assert.ok(first.some(l=>l.captions.en.includes('Dana')));assert.ok('s_w_next_time' in memory.told);
  memory.evenings+=50;const again=night().scene(['bramm','edrin']);assert.doesNotMatch(again[0].id,/^s_w_/);
  const tonight=director(room(m=>{m.said.beat='kind';m.said.chair='offer';won(m,'bramm');}));assert.match(tonight.scene(['bramm','edrin','ragna'])[0].id,/^s_[aw]_/);const second=tonight.scene(['bramm','edrin','ragna']);assert.ok(!second||!/^s_[aw]_/.test(second[0].id),'the rest of the evening is about something else');
  const stranger=room(m=>{m.said.beat='kind';delete m.people.edrin.calls;});assert.match(director(stranger).scene(['bramm','edrin'])[0].id,/^s_w_next_time/,'Edrin never says the name there');
  const unknown=room(m=>{m.said.beat='kind';delete m.people.bramm.calls;});const said=director(unknown).scene(['bramm','edrin']);assert.ok(!said||!/^s_w_/.test(said[0].id));
});
test('an answer is kept under a name of its own: nobody’s choice can overwrite somebody else’s',()=>{
  const owner=new Map();for(const entry of entries)for(const reply of entry.replies)if(reply.keep){const key=reply.keep[0];assert.ok(!owner.has(key)||owner.get(key)===entry.who,`${key}: ${owner.get(key)} and ${entry.who}`);owner.set(key,entry.who);}
  assert.ok(owner.size<=110,'they all fit in the memory');
});
test('a hello that carries something is said once, needs its proof, and can be answered',()=>{
  const special=entries.filter(e=>e.tags.once||e.tags.word);assert.ok(special.length>=20);for(const e of special){assert.equal(e.kind,'hello');assert.ok(e.when.length,e.id);if(e.tags.word)assert.ok(e.when.some(w=>/^(after|said):/.test(w)),e.id);}
  const memory=room(m=>{m.said.beat='kind';m.told.bramm_s2=1;}),sit=(facts={})=>{sitDown(memory,'edrin',{now:NOW});return greeting(talkContext(memory,'edrin',{now:NOW,name:'Dana',...facts}),()=>0);};
  assert.notEqual(sit({relationships:false}).id,'edrin_h_kindness');const e=sit();assert.equal(e.id,'edrin_h_kindness');hear(memory,e);for(let i=0;i<30;i++){const next=sit();assert.notEqual(next.id,'edrin_h_kindness');hear(memory,next);}
});
test('somebody at the next stool may put a word in, if they are really there',()=>{
  const memory=room(m=>won(m,'bramm'));sitDown(memory,'hedda',{now:NOW});const hello=company=>greeting(talkContext({...memory,told:{hedda_h_first:1}},'hedda',{now:NOW,name:'Dana',company}),()=>0).id;
  assert.equal(hello(['bramm']),'hedda_h_rematch');assert.notEqual(hello(['kesh']),'hedda_h_rematch');const beat=entryOf('hedda_h_rematch').beats[1];assert.equal(beat.who,'bramm');assert.equal(wordsOf(beat,{}).who,'bramm');
  for(const e of entries)for(const b of [...e.beats,...e.tail,...e.replies.flatMap(r=>r.beats)])if(b.who)assert.ok(b.who==='hedda'||e.when.includes(`here:${b.who}`),e.id);
});
test('Hedda knows your name once she has heard it, and notices when you have been away',()=>{
  const memory=room(),c=facts=>talkContext(memory,'hedda',{now:NOW,name:'Dana',...facts});assert.equal(c({heddaKnows:true}).you,'Dana');assert.equal(c({heddaKnows:false}).you,'');memory.told.hedda_h_first=1;memory.talks=40;
  assert.equal(greeting(c({heddaKnows:true,heddaDays:9}),()=>0).id,'hedda_h_cup');assert.notEqual(greeting(c({heddaKnows:true}),()=>0).id,'hedda_h_cup');
  const at={first:false,evenings:30,last:null,hour:20,company:[],coins:40,traits:{},you:'Dana',fresh:null,days:0};assert.equal(keeperSays('enter',{...at,days:9}).id,'hedda_y_cup');assert.equal(keeperSays('you',{...at,item:'house-ale',usual:'house-ale'}).id,'hedda_y_usual'.replace('usual','you'));assert.notEqual(keeperSays('you',{...at,item:'house-ale',usual:null},{random:()=>0}).id,'hedda_y_you');
});
test('with no name, nothing is missing: the words that belong to it are simply not said',()=>{
  assert.equal(fillLine('Thank you[, {you}].',{you:''},'en'),'Thank you.');assert.equal(fillLine('Thank you[, {you}].',{you:'Dana'},'en'),'Thank you, Dana.');assert.equal(fillLine('[{you}. ]Listen first.',{},'en'),'Listen first.');
  for(const e of entries)for(const b of [...e.beats,...e.tail,...e.replies.flatMap(r=>r.beats)])for(const text of [b.en,b.he])if(text.replace(/\[[^\]]*\]/g,'').includes('{you}'))assert.ok(e.when.includes('name'),`${e.id}: ${text}`);
  for(const form of ['masculine','feminine','neutral']){setAddress(form);for(const e of entries.filter(e=>!e.when.includes('name')))for(const b of e.beats)assert.doesNotMatch(wordsOf(b,{you:''},{drink:{en:'x',he:'x'},rival:{en:'x',he:'x'}}).he,/[[\]{}]|, ?[.?]/,e.id);}setAddress('neutral');
});
test('a name is not a decoration: nobody just adds it to a stock phrase',()=>{
  const stock=/^(?:\{n\}[.,!?]? ?)?(?:hello|good (?:game|evening|night)|well (?:done|played)|thanks?(?: you)?|not (?:yet|just yet)|you win|beautifully done|your health)[^.!?]{0,12},? \{you\}[.!?]$/i;
  const flat=[NAMING,NAMED_GREETINGS,NAMED_MOMENTS,NAMED_PARTINGS].flatMap(g=>Object.values(g).flat()).concat(Object.values(KEEPER_LINES).flat(),Object.values(DRINK_LINES).flatMap(d=>[...d.yes,...d.no||[]]));
  for(const [id,,en] of flat)assert.doesNotMatch(en,stock,`${id}: ${en}`);
  assert.ok([...NAMED_MOMENTS.bramm,...NAMED_MOMENTS.ragna].every(l=>!/, \{you\}/.test(l[2])));
  const hunter=[...NAMING.bounty_hunter.filter(l=>!/_self|_regular|_throwaway|_re$/.test(l[0])),...(NAMED_GREETINGS.bounty_hunter||[])].filter(l=>l[2].includes('{you}'));assert.deepEqual(hunter.map(l=>l[0]),['hunter_y_asking'],'the Bounty Hunter hardly ever says it');
});
test('a new name is news twice in the whole tavern, then simply known',()=>{
  const memory=room(m=>{for(const p of Object.values(m.people))p.calls='Noa';}),heard=[];for(const id of VOICED_OPPONENTS){const said=director(memory).greet([id]);if(said?.some(l=>/_n_/.test(l.id)))heard.push(id);assert.equal(memory.people[id].calls,'Dana');}assert.equal(heard.length,2);
});

/* ───────────── Your face ───────────── */
test('remarks on a face: real faces, both languages, nothing about you that a picture cannot show',()=>{
  const all=[...Object.entries(FIRST_LOOKS).flatMap(([kind,by])=>Object.entries(by).map(([who,line])=>({kind,who,line}))),...Object.entries(NEW_LOOKS).map(([who,line])=>({who,line}))];
  for(const {kind,who,line:[id,face,en,he]} of all){if(kind)assert.ok(LINEAGES[kind]);assert.ok((who==='hedda'?KEEPER.faces:AUTHORED_CHARACTERS[who].expressions).includes(face),id);assert.ok(en.length<=100&&he.length<=100);assert.doesNotMatch(he,ADDRESSES_WRONGLY);assert.doesNotMatch(en,/smil|frown|grin|pretty|old|young|skin|\{you\}/i);assert.match(id,/^look_[a-z_]+$/);}
  assert.equal(FIRST_LOOKS.human,undefined,'most faces are just faces');
  const count={};for(const {who,kind} of all)if(kind)count[who]=(count[who]||0)+1;for(const n of Object.values(count))assert.ok(n<=2);
});
test('two people notice, some evenings apart, and then it is over; whatever you change it to, it stays rare',()=>{
  for(const seed of [3,71,905]){const random=seeded(seed),memory=room(),heard=[];let face=AVATARS.find(a=>a.lineage==='vampire');
    for(let night=0;night<300;night++){if(night===200)face=AVATARS.find(a=>a.lineage==='orc');const ids=[...VOICED_OPPONENTS].sort(()=>random()-.5).slice(0,3),d=director(memory,{random,face:()=>({id:face.id,kind:face.lineage})});
      for(const l of [...(d.greet(ids)||[]),...(d.scene(ids)||[]),...(d.scene(ids)||[])])if(/^look_/.test(l.id))heard.push({night,id:l.id.replace(/_\d$/,'')});memory.evenings++;}
    const said=[...new Set(heard.map(h=>h.id))],direct=heard.filter(h=>!/_x_/.test(h.id));assert.equal(new Set(direct.map(h=>h.id)).size,direct.length,'never twice');
    assert.ok(said.filter(id=>/^look_vampire/.test(id)).length<=PER_FACE);assert.ok(direct.length<=PER_FACE+1+1,`${direct.map(h=>h.id)}`);direct.forEach((h,i)=>assert.ok(!i||h.night-direct[i-1].night>=SPACING-1));assert.ok(said.length>=2,'and it does happen');}
});
test('a face changes nothing but what was said about it',()=>{
  const memory=room(),before=structuredClone(memory);seen(memory,{id:'avatar_neutral_orc_01',kind:'orc'},'look_orc_bramm');const {told,said,...rest}=memory,{told:t,said:s,...was}=before;assert.deepEqual(rest,was);for(const id of VOICED_OPPONENTS)assert.equal(bondOf(memory.people[id]),bondOf(before.people[id]));
  assert.deepEqual(remarks(room(),null),{});assert.deepEqual(Object.keys(remarks(room(),{id:'avatar_neutral_human_01',kind:'human'})),[]);
  assert.equal(director(room(),{remembers:()=>false,face:()=>({id:'avatar_neutral_orc_01',kind:'orc'})}).greet(['bramm'],{force:true})?.[0].id.startsWith('look_')||false,false);
  for(const file of ['game-engine/engine.js','game-engine/match.js','game-ai/bot.js','game-ai/veteran.js','talk/engine.js','talk/reputation.js','bar/company.js','living/memory.js'])assert.doesNotMatch(read(file),/looks\.js|faceSeen/,file);
});

/* ───────────── Saves, codes, offline ───────────── */
test('older saves open and pick up from what they hold; a code carries what got round and the face they know',async()=>{
  const old=room(m=>{m.said={beat:'kind',maren:'loved',left:'asked'};});const opened=cleanMemory(JSON.parse(JSON.stringify(old)));assert.deepEqual(opened,old);assert.equal(fits(ABOUT_YOU.find(s=>s.id==='s_w_next_time'),opened),true,'an answer given before this version can still get round');
  const memory=room(m=>{seen(m,{id:'avatar_neutral_orc_01',kind:'orc'},'look_orc_bramm');m.told.s_w_next_time=4;m.said.stone='plain';});
  const {ok,progress}=await readCode(await writeCode(gatherProgress({memory,purse:blankPurse(),settings:{playerName:'Dana'},at:NOW})));assert.ok(ok);assert.deepEqual(progress.memory.told,memory.told);assert.deepEqual(progress.memory.said,memory.said);
});
test('it all ships with the game, and the new portraits replace the ones already fetched',()=>{const sw=read('sw.js');for(const file of ['living/about-you.js','living/looks.js'])assert.ok(sw.includes(`./${file}`));assert.match(sw,/runes-portraits-2/);});
test('Hedda keeps her worried face for her story: nothing that happens at the counter is a tragedy, least of all a lost game',()=>{
  for(const [id,face] of Object.values(KEEPER_LINES).flat())assert.notEqual(face,'concerned',id);
});
