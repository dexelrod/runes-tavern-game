import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PREFERENCE_DEFAULTS, PRESETS, PRESET_KEYS, applyPreset, carryOver, effective, presetOf, resetPreferences } from '../dist/platform/preferences.js';
import { SETTINGS_PAGES, settingsBody } from '../dist/ui/settings.js';
import { hapticsSupported } from '../dist/platform/storage.js';
import { blankMemory, rememberMatch, loadLiving } from '../dist/living/memory.js';
import { contextFor, createLivingDirector, homeLine } from '../dist/living/director.js';
import { bookOf } from '../dist/living/book.js';
import { createTavernDirector } from '../dist/duel/tavern-director.js';
const app=readFileSync(new URL('../dist/app.js',import.meta.url),'utf8');
const base=PREFERENCE_DEFAULTS,store=(initial={})=>({data:{...initial},getItem(k){return this.data[k]??null;},setItem(k,v){this.data[k]=String(v);},removeItem(k){delete this.data[k];}});
const load=async stored=>{globalThis.localStorage=store(stored?{'taki-pocket-settings':JSON.stringify(stored)}:{});const {loadSettings}=await import('../dist/platform/storage.js');const out=loadSettings();delete globalThis.localStorage;return out;};
const row=(html,key)=>html.slice(html.indexOf(`id="setting-${key}"`)-120,html.indexOf('</button>',html.indexOf(`id="setting-${key}"`))+9);
const page=(settings,name,extra={})=>settingsBody({settings:{language:'en',...settings},on:effective(settings,{osMotion:extra.os?.motion,osContrast:extra.os?.contrast}),page:name,advanced:true,...extra});

test('a new player gets the immersive tavern, with comfort settings off and Lucky draw on',async()=>{
  const s=await load();assert.equal(presetOf(s).id,'immersive');assert.equal(s.luckyDraw,true);assert.equal(s.reducedMotion,false);assert.equal(s.highContrastCards,false);assert.equal(s.confirmLeave,true);
});
test('an existing player keeps what they had: Lucky draw, volumes, silence, captions, records',async()=>{
  const old={settingsRevision:110,language:'he',dialogue:true,sound:true,captions:false,luckyDraw:false,musicVolume:.4,tableLessons:false,duelRecords:{bramm:{played:3,won:1}}};
  let s=await load(old);assert.equal(s.luckyDraw,false);assert.equal(s.captions,false);assert.equal(s.dialogue,true);assert.equal(s.voice,true);assert.equal(s.musicVolume,.4);assert.equal(s.tableLessons,false);assert.deepEqual(s.duelRecords,old.duelRecords);assert.equal(s.memory,true);
  s=await load({...old,luckyDraw:true});assert.equal(s.luckyDraw,true);
  s=await load({...old,luckyDraw:undefined});assert.equal(s.luckyDraw,false,'never switched on for somebody mid-career');
  s=await load({...old,dialogue:false});assert.deepEqual([s.voice,s.dialogue],[false,false],'silence stays silence');
  s=await load({...old,sound:false});assert.deepEqual([s.voice,s.dialogue],[false,true],'game sounds off used to silence the voices too');
  // Once carried over, nothing is decided for the player again.
  s=await load({...s,voice:true,sound:false,luckyDraw:true});assert.deepEqual([s.voice,s.luckyDraw],[true,true]);
});
test('damaged values fall back one by one',()=>{const s=carryOver({settingsRevision:122},{...base,memory:'yes',sfxVolume:'loud',musicVolume:7});assert.equal(s.memory,true);assert.equal(s.sfxVolume,.9);assert.equal(s.musicVolume,1);});

test('presets: each is recognised, a single change is Custom, and comfort, volume and language are never touched',()=>{
  for(const id of Object.keys(PRESETS)){
    const mine={...base,language:'he',musicVolume:.5,reducedMotion:true,highContrastCards:true,haptics:false,playableHints:false,confirmLeave:false,duelRecords:{kesh:{played:1,won:1}}},s=applyPreset(mine,id);
    assert.equal(presetOf(s).id,id);for(const key of Object.keys(mine))if(!PRESET_KEYS.includes(key))assert.deepEqual(s[key],mine[key],key);
    for(const key of PRESET_KEYS){const changed=presetOf({...s,[key]:!s[key]});assert.equal(changed.id,'custom',`${id}/${key}`);assert.equal(changed.changes,1);}
  }
  const classic=effective({...base,...PRESETS.classic});assert.deepEqual([classic.voice,classic.text,classic.banter,classic.memory,classic.relationships,classic.adaptive,classic.keepsakes],[true,true,true,false,false,false,false]);
  const minimal=effective({...base,...PRESETS.minimal});assert.deepEqual([minimal.voice,minimal.text,minimal.reactions,minimal.cards,minimal.faces,minimal.lighting,minimal.brisk],[false,false,false,false,false,false,true]);
});
test('dependencies: a parent switches its children off without forgetting what they were',()=>{
  const off={...base,memory:false},on=effective(off);assert.deepEqual([on.relationships,on.adaptive,on.keepsakes],[false,false,false]);assert.equal(off.relationships,true);assert.equal(effective({...off,memory:true}).adaptive,true);
  assert.equal(effective({...base,voice:false}).captions,false);assert.equal(effective({...base,voice:false}).text,true,'no voices still leaves written dialogue');
  assert.equal(effective({...base,dialogue:false}).voice,true);assert.equal(effective({...base,dialogue:false}).captions,true,'captions do not need written dialogue');
  assert.equal(effective({...base,voiceVolume:0}).voice,false,'a voice at zero is read, not lost');
  assert.equal(effective({...base,voice:false,dialogue:false}).banter,false);assert.equal(effective({...base,tavernGuestMode:'off'}).banter,false);
});
test('the device’s accessibility wishes count without being written into the settings',()=>{
  const on=effective(base,{osMotion:true,osContrast:true});assert.ok(on.calm&&on.contrast&&!on.cards);assert.equal(base.reducedMotion,false);
  const html=page(base,'visuals',{os:{motion:true,contrast:true}});assert.match(row(html,'reducedMotion'),/Your device asks for this[\s\S]*aria-checked="true" disabled/);assert.match(row(html,'cardMotion'),/Off while motion is reduced[\s\S]*disabled/);
});
test('reset puts preferences back and leaves history and language alone',()=>{
  const history={language:'he',duelRecords:{bramm:{played:9,won:4}},heardBanter:['x'],charactersMet:{kesh:true},lessonsTaught:['a'],tavernPicks:['kesh']},s=resetPreferences({...base,...PRESETS.minimal,reducedMotion:true,musicVolume:0,...history});
  assert.equal(presetOf(s).id,'immersive');for(const [key,value] of Object.entries(PREFERENCE_DEFAULTS))assert.equal(s[key],value,key);for(const [key,value] of Object.entries(history))assert.deepEqual(s[key],value,key);
});

test('every setting has one row, in both languages, and something in the game reads it',()=>{
  const all=language=>SETTINGS_PAGES.map(name=>page({...base,language},name)).join('');const en=all('en'),he=all('he');
  for(const key of Object.keys(base).filter(key=>typeof base[key]==='boolean'))for(const html of [en,he])assert.equal(html.split(`data-toggle="${key}"`).length,2,key);
  for(const key of Object.keys(base).filter(key=>key.endsWith('Volume')))assert.equal(en.split(`data-volume="${key}"`).length,2,key);
  assert.doesNotMatch(en.replaceAll('עברית',''),/[א-ת]/);assert.doesNotMatch(he.replace(/<[^>]+>/g,'').replace(/English|RUNES v/g,''),/[A-Za-z]{2}/);
  for(const key of ['banter','memory','relationships','adaptive','keepsakes','reactions','cards','faces','lighting','brisk','text','voice','captions','calm','contrast'])assert.ok(app.includes(`prefs().${key}`)||app.includes(`on.${key}`),key);
  assert.doesNotMatch(app,/settings\.(dialogue|captions|memory|relationships|adaptive|keepsakes|lighting)\b/,'dependent switches are only read through prefs()');
});
test('a blocked switch says why, and vibration appears only where there is a motor',()=>{
  const html=page({...base,memory:false},'tavern');for(const key of ['relationships','adaptive','keepsakes'])assert.match(row(html,key),/Needs Character memory[\s\S]*aria-checked="false" disabled/);
  assert.doesNotMatch(page(base,'visuals',{haptics:false}),/haptics/);
  assert.equal(hapticsSupported({userAgent:'Mac',vibrate(){},maxTouchPoints:0}),false);assert.equal(hapticsSupported({userAgent:'Android',vibrate(){},maxTouchPoints:5}),true);assert.equal(hapticsSupported({userAgent:'iPhone'}),true);
});

const known=()=>{const m=blankMemory();for(let i=0;i<4;i++)rememberMatch(m,summary(i));return m;};
const summary=i=>({id:`d:${i}`,mode:'duel',people:['kesh'],at:Date.now()-86400000*(5-i),won:true,champion:'p0',theirs:false,margin:9,kind:'plain',kinds:[],pages:[],habits:{},blows:[],hour:20,rounds:5,scores:{}});
test('character memory: an open director reads the live book, a closed one reads nothing and the book is untouched',()=>{
  const book=blankMemory();book.people.kesh={...(known().people.kesh||{})};book.evenings=4;const copy=JSON.stringify(book);let open=true;const blank=blankMemory();
  const make=()=>createLivingDirector({memory:()=>open?book:blank,random:()=>0});
  open=false;assert.equal(make().greet(['kesh'],{force:true}),null,'nobody greets a stranger as a regular');assert.equal(JSON.stringify(book),copy);
  open=true;assert.ok(make().greet(['kesh'],{force:true}),'and everything is back when it is opened again');
  assert.equal(homeLine(blank,'kesh'),null);
});
test('relationships off: no streak, bond, debt or gossip to act on',()=>{
  const m=known();m.people.kesh.streak=4;m.pairs={'bramm|kesh':{blows:{bramm:3,kesh:0},last:'bramm',nights:5}};
  const on=contextFor(m,'kesh'),off=contextFor(m,'kesh',{relationships:false});assert.equal(on.p.streak,4);assert.equal(off.p.streak,0);assert.equal(off.bond,'none');assert.ok(!off.owes('bramm','kesh'));assert.ok(!off.nights('bramm','kesh'));assert.equal(off.p.met,on.p.met,'what happened is still known');assert.equal(m.people.kesh.streak,4);
  const book=bookOf(m,{name:id=>id,relationships:false,keepsakes:false});assert.ok(book.people.every(p=>!p.words));assert.equal(book.debts.length,0);assert.equal(book.keepsakes.length,0);
});
test('old Duel records open a new book once; they never top up one that was closed for a while',()=>{
  const records={bramm:{played:6,won:2}},fresh=loadLiving(store(),{records});assert.equal(fresh.memory.people.bramm?.played,6);
  const kept=blankMemory(),s=store({'taki-pocket-living':JSON.stringify(kept)}),again=loadLiving(s,{records});assert.ok(!again.memory.people.bramm?.played);
});
test('banter off: single lines stay, exchanges between characters stop',()=>{
  const run=banter=>{let clock=1e6,talks=0,lines=0;const d=createTavernDirector({seats:{p1:'bramm',p2:'ragna',p3:'kesh'},random:()=>0,now:()=>clock,banter:()=>banter});for(let i=0;i<80;i++){clock+=30000;if(i%8===0)d.beginRound();for(const [type,c] of [['idle',{current:'p0'}],['stall',{current:'p0'}],['good_move',{actor:'p0',victim:'p1'}]]){const plan=d.event(type,c);if(plan.banter)talks++;if(plan.lines.length)lines++;}}return {talks,lines};};
  assert.ok(run(true).talks>0);const off=run(false);assert.equal(off.talks,0);assert.ok(off.lines>0);
});
test('leaving an unfinished match is asked about once, on every way into a new one',()=>{
  assert.equal(app.split('requestStart(').length-1,8,'its definition, then Duel, random Duel, Tavern, Quick, the two picker doors and a Duel out of a conversation');
  assert.match(app,/settings\.confirmLeave&&unfinishedMatch\(\)/);
});
