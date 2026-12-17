import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { AVATARS, LINEAGES, PRESENTATIONS, avatarOf, avatarURL, avatarWords, cleanAvatar, SEALED } from '../dist/identity/avatars.js';
import { ADDRESS_FORMS, ADDRESS_LABELS, addressForm, addressed, cleanAddress, formOf, setAddress, toYou } from '../dist/identity/address.js';
import { LINES } from '../dist/identity/address-lines.js';
import { PLACE_PAGES, belongingsHTML, faceCardHTML, faceGridHTML, homePlaceHTML, placeBody, signBody, yourPageHTML } from '../dist/ui/place.js';
import { importBody, progressPage } from '../dist/ui/progress.js';
import { barHTML } from '../dist/ui/bar.js';
import { SETTINGS_PAGES, settingsBody } from '../dist/ui/settings.js';
import { RECORDED } from './recorded-captions.js';
import { effective, resetPreferences } from '../dist/platform/preferences.js';
import { loadSettings, saveSettings } from '../dist/platform/storage.js';
import { aboutProgress, gatherProgress, moveIn, readCode, writeCode } from '../dist/platform/progress.js';
import { blankMemory } from '../dist/living/memory.js';
import { blankPurse } from '../dist/bar/purse.js';
import { fillLine } from '../dist/living/names.js';

const dist=name=>new URL(`../dist/${name}`,import.meta.url),read=name=>readFileSync(dist(name),'utf8');
const each=run=>{try{for(const form of ADDRESS_FORMS){setAddress(form);run(form);}}finally{setAddress('neutral');}};
class Store{constructor(){this.map=new Map();}getItem(k){return this.map.has(k)?this.map.get(k):null;}setItem(k,v){this.map.set(k,String(v));}removeItem(k){this.map.delete(k);}}
const withStorage=(saved,run)=>{const real=globalThis.localStorage,store=new Store();if(saved!==undefined)store.setItem('taki-pocket-settings',typeof saved==='string'?saved:JSON.stringify(saved));Object.defineProperty(globalThis,'localStorage',{value:store,configurable:true,writable:true});try{return run(store);}finally{Object.defineProperty(globalThis,'localStorage',{value:real,configurable:true,writable:true});}};

/* ───────────── Portraits ───────────── */
test('all 41 portraits are there once, with a file, a kind and a description in both languages',()=>{
  assert.equal(AVATARS.length,41);assert.equal(new Set(AVATARS.map(a=>a.id)).size,41);assert.equal(new Set(AVATARS.map(a=>a.source)).size,41);
  for(const a of AVATARS){
    assert.match(a.id,/^avatar_(masculine|feminine|neutral)_[a-z]+_\d\d$/);assert.ok(PRESENTATIONS[a.presentation]&&LINEAGES[a.lineage],a.id);assert.equal(a.id,`avatar_${a.presentation}_${a.lineage}_${a.id.slice(-2)}`);
    assert.ok(a.words.en&&a.words.he&&!/[א-ת]/.test(a.words.en)&&/[א-ת]/.test(a.words.he),a.id);
    const url=dist(avatarURL(a.id).slice(2)),bytes=readFileSync(url);assert.equal(bytes.toString('latin1',8,12),'WEBP',a.id);assert.ok(statSync(url).size<120000,`${a.id} stays light`);
    // VP8X: alpha flag, and the one size every crop relies on.
    assert.equal(bytes.toString('latin1',12,16),'VP8X',a.id);assert.ok(bytes[20]&0x10,`${a.id} is transparent`);assert.deepEqual([1+bytes.readUIntLE(24,3),1+bytes.readUIntLE(27,3)],[600,750],a.id);
  }
  for(const k of ['en','he'])assert.equal(new Set(AVATARS.map(a=>avatarWords(a.id,k))).size,41,`${k}: no two sound the same`);
  assert.deepEqual(readdirSync(dist('assets/portraits/')).sort(),AVATARS.map(a=>a.file).sort(),'no strays, none missing');
});
test('ids are for ever: these are in people’s saves',()=>{
  const count={};for(const a of AVATARS)(count[a.presentation]??={})[a.lineage]=(count[a.presentation][a.lineage]||0)+1;
  assert.deepEqual(count,{masculine:{human:3,orc:3,elf:4,vampire:1,masked:1,armored:1,scaled:1},feminine:{human:4,orc:3,elf:3,vampire:1,masked:1,armored:1,scaled:1},neutral:{human:3,orc:3,elf:3,vampire:1,masked:1,armored:1,scaled:1}});
  assert.ok(avatarOf('avatar_feminine_human_04')&&avatarOf('avatar_masculine_elf_04'),'the two that came later');
});
test('every page of the box shows its own portraits and the sealed card, each with words and one way in by keyboard',()=>{
  for(const tab of Object.keys(PRESENTATIONS))for(const language of ['en','he'])for(const avatar of ['','avatar_neutral_orc_02','avatar_masculine_human_01']){
    const html=faceGridHTML({tab,avatar,language}),ids=[...html.matchAll(/data-face="([^"]*)"/g)].map(m=>m[1]);assert.deepEqual(ids,[...AVATARS.filter(a=>a.presentation===tab).map(a=>a.id),'']);
    assert.equal((html.match(/tabindex="0"/g)||[]).length,1);assert.equal((html.match(/aria-checked="true"/g)||[]).length,ids.includes(avatar)?1:0);assert.equal((html.match(/role="radio"[^>]*aria-label="[^"]{5,}"/g)||[]).length,ids.length);
  }
});
test('a face nobody knows is the sealed card, never a broken picture',()=>{
  for(const junk of ['avatar_masculine_dragon_99','',null,7,{},'../../x','__proto__','constructor']){assert.equal(cleanAvatar(junk),'');assert.equal(avatarURL(junk),SEALED);assert.match(faceCardHTML(junk),/is-sealed/);}
  assert.ok(existsSync(dist(SEALED.slice(2))));assert.match(faceCardHTML('avatar_neutral_elf_01'),/aria-hidden="true"/,'silent unless asked');assert.match(faceCardHTML('avatar_neutral_elf_01',{label:true}),/role="img" aria-label="Elf\. /);assert.match(faceCardHTML('avatar_neutral_elf_01'),/onerror=/);
});

/* ───────────── Saves ───────────── */
test('a v131 save keeps everything and gains a blank page',()=>{
  const old={language:'he',playerName:'דנה',musicVolume:.3,settingsRevision:122,duelRecords:{kesh:{played:9,won:4}},heardBanter:['x'],tableLessons:false};
  withStorage(old,()=>{const s=loadSettings();assert.deepEqual([s.playerName,s.avatarId,s.addressForm,s.bookSigned,s.musicVolume],['דנה','','neutral',false,.3]);assert.deepEqual(s.duelRecords,old.duelRecords);});
  withStorage({...old,playerName:undefined},()=>assert.equal(loadSettings().playerName,''));withStorage(undefined,()=>assert.deepEqual([loadSettings().avatarId,loadSettings().addressForm],['','neutral']));
});
test('damaged identity is cleaned; a sound one comes back as it was; a reset leaves it alone',()=>{
  withStorage({avatarId:'<img>',addressForm:'plural',bookSigned:'yes'},()=>{const s=loadSettings();assert.deepEqual([s.avatarId,s.addressForm,s.bookSigned],['','neutral',false]);});withStorage('{broken',()=>assert.equal(loadSettings().avatarId,''));
  withStorage({},()=>{const me={playerName:'Dana',avatarId:'avatar_masculine_orc_03',addressForm:'feminine',bookSigned:true};saveSettings({...loadSettings(),...me});const s=resetPreferences(loadSettings());for(const [k,v] of Object.entries(me))assert.equal(s[k],v,k);});
});
test('any portrait goes with any form, there and back through a code',async()=>{
  for(const a of AVATARS)for(const form of ADDRESS_FORMS){const p=gatherProgress({memory:blankMemory(),purse:blankPurse(),settings:{playerName:'Dana',avatarId:a.id,addressForm:form},at:1});assert.deepEqual([p.avatar,p.address],[a.id,form]);}
  const settings={playerName:'Dana',avatarId:'avatar_masculine_armored_01',addressForm:'feminine'},code=await writeCode(gatherProgress({memory:blankMemory(),purse:blankPurse(),settings,at:1}));assert.match(code,/^RUNES1\./);
  const {ok,progress}=await readCode(code);assert.ok(ok);const store=new Store(),done=moveIn(progress,{settings:{language:'en',avatarId:'avatar_neutral_elf_02',addressForm:'masculine'},storage:store});
  assert.ok(done.ok);const kept=JSON.parse(store.getItem('taki-pocket-settings'));assert.deepEqual([kept.avatarId,kept.addressForm,kept.playerName,kept.language],['avatar_masculine_armored_01','feminine','Dana','en']);
  const about=aboutProgress({...progress});for(const en of [true,false])assert.match(importBody({en,input:'',found:about,here:about}),/avatar_masculine_armored_01\.webp/);
});
test('codes from before portraits, and from after them, both open',async()=>{
  const old={...gatherProgress({memory:blankMemory(),purse:blankPurse(),settings:{playerName:'Dana'},at:1})};delete old.avatar;delete old.address;
  const a=await readCode(await writeCode(old));assert.ok(a.ok);assert.deepEqual([a.progress.name,a.progress.avatar,a.progress.address],['Dana','','neutral']);
  const b=await readCode(await writeCode({...old,avatar:'avatar_feminine_giant_07',address:{x:1}}));assert.ok(b.ok);assert.deepEqual([b.progress.avatar,b.progress.address],['','neutral']);
});

/* ───────────── Hebrew ───────────── */
const marks=text=>(text.match(/\{\w+\}/g)||[]).sort().join(),SLASHED=/[א-ת]\/[א-ת]|\([א-ת]{1,2}\)/;
const sources=['living/lines.js','living/names.js','living/about-you.js','living/looks.js','bar/company.js','bar/innkeeper.js','talk/reputation.js',...readdirSync(dist('talk/scripts/')).map(f=>`talk/scripts/${f}`)].map(read).join('\n');
test('every second wording belongs to a line that exists, and keeps its placeholders',()=>{
  assert.ok(LINES.length>150);assert.equal(new Set(LINES.map(l=>l[0])).size,LINES.length,'one entry per line');
  for(const line of LINES){const [neutral,masculine,feminine]=line;assert.equal(line.length,3);assert.ok(sources.includes(neutral),`not in the game any more: ${neutral}`);
    for(const words of [masculine,feminine]){assert.ok(words.trim());assert.notEqual(words,neutral);assert.equal(marks(words),marks(neutral),neutral);assert.doesNotMatch(words,SLASHED);assert.ok(words.length<=neutral.length+24,`too long for its bubble: ${words}`);}}
});
// The plural is the neutral voice of the interface. Nobody who chose a form should meet it.
const PLURAL=/(?:^|[\s״׳־>(])[וש]?(?:אתם|אתכם|לכם|שלכם|עליכם|אליכם|איתכם|אצלכם|בשבילכם|מולכם|ניצחתם|לקחתם|משכתם|שיחקתם|שחקו|משכו|הקישו|נסו|בחרו|העתיקו)(?=[\s.,!?:״׳<—]|$)/;
test('each form speaks to one kind of person; whatever is missing falls back to neutral',()=>{
  assert.equal(addressForm(),'neutral');for(const bad of ['plural','',null,undefined,3])assert.equal(cleanAddress(bad),'neutral');
  for(const form of ADDRESS_FORMS){assert.equal(formOf({neutral:'x'},form),'x');assert.equal(formOf('same',form),'same');assert.ok(ADDRESS_LABELS[form].he);}assert.equal(formOf(undefined),'');
  each(form=>{assert.equal(toYou('א','ב','ג'),{neutral:'א',masculine:'ב',feminine:'ג'}[form]);assert.equal(toYou('א','ב'),form==='neutral'?'א':'ב');assert.equal(addressed('שורה שאין לה ניסוח אחר'),'שורה שאין לה ניסוח אחר');});
  const said={};each(form=>{said[form]=fillLine('{you}! יש מקום, חיכיתי לך!',{you:'דנה'},'he');});assert.deepEqual(said,{masculine:'דנה! שב, חיכיתי לך!',feminine:'דנה! שבי, חיכיתי לך!',neutral:'דנה! יש מקום, חיכיתי לך!'});
  each(()=>assert.equal(fillLine('Sit, {you}.',{you:'Dana'},'en'),'Sit, Dana.'));
});
const screens=()=>{
  const en=false,about={name:'',avatar:'',address:'neutral',matches:3,wins:1,coins:4,keepsakes:0},draft={name:'',avatar:'',tab:'neutral',form:'neutral'},base=loadSettingsHe();
  return [homePlaceHTML({en,open:false}),homePlaceHTML({en,open:true,name:'',avatar:'',line:'x'}),yourPageHTML({en,name:'',avatar:'',form:'neutral',known:'',facts:[]}),belongingsHTML({en,items:[],off:true}),...PLACE_PAGES.map(page=>placeBody({en,page,wide:false,yours:'',leaf:''})),
    ...['name','face','form'].map(step=>signBody({en,step,steps:['name','face','form'],draft,done:null})),progressPage({en,about,code:'',copied:'no',undo:true}),progressPage({en,locked:true}),...['empty','none','cut','newer','old','unsaved'].map(why=>importBody({en,input:'',why})),importBody({en,input:'',found:about,here:about,waiting:true}),importBody({en,done:{name:'',avatar:''}}),
    ...SETTINGS_PAGES.map(page=>settingsBody({settings:base,on:effective(base,{}),os:{motion:true,contrast:true},page,advanced:true,resetAsked:true})),
    barHTML({language:'he',coins:0,item:null,to:'you',from:'home',company:[],keeper:{face:'neutral',text:''},nameless:true,note:''})];
};
const loadSettingsHe=()=>withStorage({language:'he'},()=>loadSettings());
test('the screens never fall back to the plural once you have chosen, and never use slashes',()=>{
  each(form=>{for(const html of screens()){const text=html.replace(/<textarea[\s\S]*?<\/textarea>/g,'').replace(/<[^>]*aria-label="([^"]*)"[^>]*>/g,' $1 ').replace(/<[^>]+>/g,' ');assert.doesNotMatch(text,/undefined|null|NaN|\[object/);assert.doesNotMatch(text,SLASHED);if(form!=='neutral')assert.doesNotMatch(text,PLURAL,text.match(PLURAL)?.[0]);}});
});
test('in the code, every plural stands in the neutral place of a choice',()=>{
  const arg='(?:\'[^\']*\'|`(?:[^`$]|\\$\\{[^}]*\\})*`)',choice=new RegExp(`toYou\\(${arg}(?:,${arg}){1,2}\\)|neutral:${arg}|\\bhe\\(${arg}(?:,${arg}){1,2}\\)|\\['השאירו אצלכם','השאירו אצלך'\\]`,'g');
  for(const file of ['app.js','ui/bar.js','ui/talk.js','ui/lessons.js','ui/settings.js','ui/progress.js','ui/place.js','living/book.js']){const left=read(file).replace(/^\s*\/\/.*$/gm,'').replace(choice,"''"),found=left.match(new RegExp(`.{0,40}${PLURAL.source}.{0,40}`));assert.equal(found?.[0],undefined,`${file}: ${found?.[0]}`);}
});
test('what is recorded is never rewritten',()=>{assert.ok(RECORDED.size>200);for(const [neutral] of LINES)assert.ok(!RECORDED.has(neutral),neutral);});

/* ───────────── The house ───────────── */
test('one door to each thing: Settings no longer edits who you are or carries progress',()=>{
  assert.ok(!SETTINGS_PAGES.includes('progress'));const base=loadSettingsHe(),page=fromGame=>settingsBody({settings:{...base,playerName:'דנה'},on:effective(base,{}),page:'tavern',fromGame});
  assert.doesNotMatch(page(false),/דנה|data-copy-code/);assert.match(page(false),/data-open-place="you"/);assert.doesNotMatch(page(true),/data-open-place/,'not in the middle of a match');
  const app=read('app.js');assert.doesNotMatch(app,/data-open="book"|data-open-name/);assert.doesNotMatch(app,/at-table/,'no portrait on the table during play');
  assert.match(app,/marked=last\?session\.championId:result\.winnerId/,'the last slip marks the champion, not whoever took the last hand');
});
test('one small file may look at your face; the cards, the opponents, the memory and the stories know nothing of it',()=>{
  for(const file of ['living/director.js','living/lines.js','living/memory.js','talk/engine.js','talk/script.js','bar/company.js','bar/innkeeper.js','game-engine/engine.js','game-engine/match.js','game-ai/bot.js','game-ai/veteran.js','duel/tavern-director.js'])assert.doesNotMatch(read(file),/avatar|identity\/|addressForm/i,file);
});
test('offline: the code ships with the game, the portraits keep a shelf of their own',()=>{
  const sw=read('sw.js');for(const file of ['identity/address.js','identity/address-lines.js','identity/avatars.js','ui/place.js'])assert.ok(sw.includes(`./${file}`),file);
  assert.match(sw,/const FACES = 'runes-portraits-\d+'/);assert.match(sw,/!\[CACHE, FACES\]\.includes\(key\)/,'a new version does not throw them away');
});
