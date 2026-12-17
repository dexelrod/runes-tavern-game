// What the tavern remembers. One small, versioned record in this browser, read by
// everything else in dist/living (greetings, reactions, the book, the opponents'
// read of you). It holds facts about finished matches and public play only: never
// a hidden hand, and nothing about the person behind the screen but the name they chose to give.
import { VOICED_OPPONENTS } from '../duel/characters.js';
import { DUEL_OPPONENTS } from '../duel/opponents.js';
import { cleanName } from './names.js';

export const LIVING_KEY='taki-pocket-living',LIVING_BACKUP='taki-pocket-living-prev',LIVING_VERSION=1;
export const PEOPLE=Object.freeze(DUEL_OPPONENTS.map(item=>item.id));
export const isVoicedPerson=id=>VOICED_OPPONENTS.includes(id);
const LIMITS={pages:60,marks:8,lines:420,recent:5,told:500,said:120};
const COLOURS=['red','blue','green','yellow'];

const KEY=/^[a-z]\w{0,39}$|^\d{1,16}$/;
const num=(value,min=0,max=1e9)=>Number.isFinite(value)?Math.min(max,Math.max(min,value)):min;
const int=(value,min=0,max=1e9)=>Math.round(num(value,min,max));
const when=value=>int(value,0,8.64e15); // a moment in time, in milliseconds
const text=(value,limit=40)=>typeof value==='string'?value.slice(0,limit):'';
const list=value=>Array.isArray(value)?value:[];
const object=value=>value&&typeof value==='object'&&!Array.isArray(value)?value:{};

// Drinks you have stood them (bar/company.js). Absent until the first one.
function cleanDrinks(value){const raw=object(value),last=object(raw.last);return raw.n||raw.no?{n:int(raw.n),no:int(raw.no),last:last.at?{item:text(last.item,40),at:when(last.at)}:null,owes:!!raw.owes&&!!last.at}:null;}
export const blankPerson=()=>({met:0,played:0,won:0,streak:0,bestRun:0,worstRun:0,sat:0,titles:0,walkouts:0,lastAt:0,last:null,marks:[]});
const blankHabits=()=>({turns:0,pace:0,colours:{red:0,blue:0,green:0,yellow:0},faced:0,answered:0,runs:0,longRuns:0,kings:0,lateKings:0,blows:0,lateBlows:0});
export const blankMemory=()=>({v:LIVING_VERSION,evenings:0,hands:0,handsWon:0,tavern:{played:0,won:0},duels:{played:0,won:0},quick:{played:0,won:0},since:0,lastAt:0,nights:[],people:{},pairs:{},habits:blankHabits(),pages:[],keepsakes:[],lines:{},bests:{haul:0,sweep:0,escape:0,run:0},lastId:'',arrivedAt:0,copiedAt:0,aways:0,talks:0,told:{},said:{},lastTalk:null,event:null});

function cleanLast(value){const last=object(value);return last.at?{at:when(last.at),mode:last.mode==='tavern'?'tavern':'duel',won:!!last.won,theirs:!!last.theirs,margin:int(last.margin,0,999),kind:text(last.kind,20)}:null;}
function cleanPerson(value){
  const raw=object(value),person=blankPerson();
  for(const key of ['met','played','won','bestRun','worstRun','sat','titles','walkouts'])person[key]=int(raw[key]);person.lastAt=when(raw.lastAt);
  person.streak=int(raw.streak,-9999,9999);person.won=Math.min(person.won,person.played);
  person.last=cleanLast(raw.last);const drinks=cleanDrinks(raw.drinks);if(drinks)person.drinks=drinks;
  // The name they know you by, and the one before it (living/names.js). Absent until they are told.
  for(const key of ['calls','before']){const name=cleanName(raw[key]);if(name)person[key]=name;}if(int(raw.renames,0,99))person.renames=int(raw.renames,0,99);
  person.marks=list(raw.marks).map(object).filter(mark=>text(mark.k)).map(mark=>({k:text(mark.k,24),n:int(mark.n,0,99),m:int(mark.m)})).slice(-LIMITS.marks);
  return person;
}
// Whatever is found in storage becomes a valid memory or nothing at all. Unknown
// people and fields are dropped, numbers are bounded, lists are capped.
export function cleanMemory(value){
  const raw=object(value);if(!Number.isInteger(raw.v)||raw.v<1||raw.v>LIVING_VERSION)return null;
  const memory=blankMemory();
  for(const key of ['evenings','hands','handsWon'])memory[key]=int(raw[key]);for(const key of ['since','lastAt','arrivedAt','copiedAt'])memory[key]=when(raw[key]);
  for(const mode of ['tavern','duels','quick']){const played=int(object(raw[mode]).played);memory[mode]={played,won:Math.min(played,int(object(raw[mode]).won))};}
  memory.nights=list(raw.nights).map(day=>text(day,10)).filter(Boolean).slice(-LIMITS.recent);
  for(const id of PEOPLE)if(object(raw.people)[id])memory.people[id]=cleanPerson(raw.people[id]);
  for(const [key,pair] of Object.entries(object(raw.pairs))){const [a,b]=key.split('+');if(!isVoicedPerson(a)||!isVoicedPerson(b))continue;const item=object(pair);memory.pairs[key]={nights:int(item.nights),blows:{[a]:int(object(item.blows)[a]),[b]:int(object(item.blows)[b])},last:text(item.last,16)||null};}
  const habits=object(raw.habits);for(const key of Object.keys(memory.habits))if(key!=='colours')memory.habits[key]=num(habits[key]);
  for(const colour of COLOURS)memory.habits.colours[colour]=num(object(habits.colours)[colour]);
  memory.pages=list(raw.pages).map(object).filter(page=>text(page.k)&&page.at).map(page=>({k:text(page.k,24),at:when(page.at),mode:['tavern','duel','quick'].includes(page.mode)?page.mode:'duel',who:list(page.who).filter(id=>PEOPLE.includes(id)).slice(0,3),n:int(page.n,0,999),w:int(page.w,0,9)})).slice(-LIMITS.pages);
  memory.keepsakes=[...new Set(list(raw.keepsakes).map(object).filter(item=>isVoicedPerson(item.id)).map(item=>item.id))].map(id=>({id,at:when(list(raw.keepsakes).find(item=>item?.id===id).at)}));
  for(const [id,at] of Object.entries(object(raw.lines)).slice(-LIMITS.lines))memory.lines[text(id,48)]=int(at);
  for(const key of Object.keys(memory.bests))memory.bests[key]=int(object(raw.bests)[key],0,999);
  // Conversations (talk/engine.js). Ids are kept even if this version does not know them, so nothing told is lost.
  for(const key of ['aways','talks'])memory[key]=int(raw[key]);
  for(const [id,at] of Object.entries(object(raw.told)).slice(-LIMITS.told))if(KEY.test(id))memory.told[id]=int(at);
  for(const [key,value] of Object.entries(object(raw.said)).slice(-LIMITS.said))if(KEY.test(key)&&KEY.test(value))memory.said[key]=String(value);
  const talk=object(raw.lastTalk);if(KEY.test(talk.who)&&talk.at)memory.lastTalk={who:talk.who,at:when(talk.at),evenings:int(talk.evenings)};
  const event=object(raw.event);if(Number.isFinite(event.day))memory.event={day:int(event.day),id:KEY.test(event.id)?event.id:''};
  memory.lastId=text(raw.lastId,60);
  return memory;
}

// Duel records kept by earlier versions are real history: the regulars know you from
// them, though not what happened in any one game.
export function adoptRecords(memory,records={}){
  for(const id of PEOPLE){const old=object(object(records)[id]),played=int(old.played),won=Math.min(played,int(old.won));if(!played)continue;
    const person=memory.people[id]||(memory.people[id]=blankPerson());
    if(played>person.played){memory.duels.played+=played-person.played;memory.duels.won+=Math.max(0,won-person.won);memory.evenings+=played-person.played;person.played=played;person.won=Math.max(person.won,won);person.met=Math.max(person.met,played);}}
  return memory;
}

// → {memory, readOnly}. A record written by a newer version is left untouched in
// storage (readOnly); a damaged one falls back to the previous good copy, and the
// damaged text is kept aside rather than destroyed.
export function loadLiving(storage=globalThis.localStorage,{records={}}={}){
  const parse=key=>{try{const raw=storage.getItem(key);return raw?JSON.parse(raw):null;}catch{return undefined;}};
  const found=parse(LIVING_KEY);
  if(found&&Number.isInteger(found.v)&&found.v>LIVING_VERSION)return {memory:adoptRecords(blankMemory(),records),readOnly:true};
  let memory=found?cleanMemory(found):null;
  if(!memory&&found!==null){try{const raw=storage.getItem(LIVING_KEY);if(raw)storage.setItem(`${LIVING_KEY}-damaged`,raw);}catch{/* storage full: nothing more to do */}const previous=parse(LIVING_BACKUP);memory=previous?cleanMemory(previous):null;}
  // Old Duel records open a new book. An existing one is never topped up: matches played while it was closed stay out of it.
  return {memory:memory||adoptRecords(blankMemory(),records),readOnly:false};
}
// Two copies: the last good record is set aside before it is replaced. Never throws.
export function saveLiving(memory,storage=globalThis.localStorage){
  let next;try{next=JSON.stringify(memory);}catch{return false;}
  try{const current=storage.getItem(LIVING_KEY);if(current&&current!==next&&cleanMemory(JSON.parse(current)))storage.setItem(LIVING_BACKUP,current);}catch{/* a damaged current copy is never promoted to backup */}
  try{storage.setItem(LIVING_KEY,next);return true;}catch{return false;}
}
export function forgetLiving(storage=globalThis.localStorage){for(const key of [LIVING_KEY,LIVING_BACKUP,`${LIVING_KEY}-damaged`])try{storage.removeItem(key);}catch{/* private mode */}return blankMemory();}

export const person=(memory,id)=>memory.people[id]||(memory.people[id]=blankPerson());
export const pairKey=(a,b)=>[a,b].sort().join('+');
const dayOf=at=>{const d=new Date(at);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};

// Where you stand with someone, read from what happened between you. There is no
// score to raise: win three in a row and you are trouble; lose three and you are dinner.
export function bondOf(value){
  const p=value||blankPerson(),meetings=p.played+p.sat;
  if(!meetings)return 'stranger';
  if(p.streak<=-3)return 'prey';if(p.streak>=3)return 'trouble';
  const share=p.played?p.won/p.played:.5;
  if(p.played>=4)return share<.3?'prey':share>.7?'trouble':'rival';
  if(meetings>=5)return 'company';
  return meetings>=2?'known':'met';
}
// What anyone at the table could have noticed about how you play. Null until seen often enough.
export function habitsOf(memory){
  const h=memory.habits,named=COLOURS.reduce((sum,colour)=>sum+h.colours[colour],0),top=COLOURS.toSorted((a,b)=>h.colours[b]-h.colours[a])[0];
  return {
    favourite:named>=5&&h.colours[top]/named>=.45?top:null,
    slow:h.turns>=25&&h.pace>=9000,quick:h.turns>=25&&h.pace>0&&h.pace<=2600,
    returns:h.faced>=6&&h.answered/h.faced>=.5,takes:h.faced>=8&&h.answered/h.faced<=.15,
    sweeper:h.runs>=6&&h.longRuns/h.runs>=.4,
    hoardsKings:h.kings>=3&&h.lateKings/h.kings>=.6,
    strikesLate:h.blows>=10&&h.lateBlows/h.blows>=.45
  };
}
// Old habits fade: past a few hundred observations the counts are halved, so the read stays current.
function fade(habits){
  if(habits.turns>400)habits.turns/=2;
  const named=COLOURS.reduce((sum,c)=>sum+habits.colours[c],0);if(named>24)for(const c of COLOURS)habits.colours[c]/=2;
  for(const [whole,part] of [['faced','answered'],['runs','longRuns'],['kings','lateKings'],['blows','lateBlows']])if(habits[whole]>40){habits[whole]/=2;habits[part]/=2;}
}
export function learnHabits(memory,seen={}){
  const h=memory.habits,turns=seen.turns||0;
  if(turns){const pace=seen.time/turns;h.pace=h.turns?h.pace+(pace-h.pace)*Math.min(.5,turns/(h.turns+turns)):pace;h.turns+=turns;}
  for(const colour of COLOURS)h.colours[colour]+=seen.colours?.[colour]||0;
  for(const key of ['faced','answered','runs','longRuns','kings','lateKings','blows','lateBlows'])h[key]+=seen[key]||0;
  fade(h);
}

// The deed behind each keepsake. One thing that happened, never a number to grind.
const KEEPSAKE_DEEDS=Object.freeze({
  bramm:(p,c)=>c.won&&c.mode==='duel'&&p.won>=2,
  edrin:p=>p.played+p.sat>=4,
  ragna:(p,c)=>c.margin<=3&&p.played+p.sat>=2,
  kesh:(p,c)=>c.won&&c.kinds.includes('comeback'),
  veyra:(p,c)=>c.kinds.includes('returned')||c.kinds.includes('haul'),
  gorvan:(p,c)=>c.late||c.kinds.includes('marathon'),
  bounty_hunter:(p,c)=>c.won&&p.lostBefore
});

// Write one finished match into the memory. `summary` comes from story.js/observer.js.
// Returns what changed, for the staging: new pages, bonds that moved, keepsakes left.
export function rememberMatch(memory,summary,{keepsakes:giving=true}={}){
  if(!summary?.id||summary.id===memory.lastId)return {pages:[],bonds:{},keepsakes:[],repeated:true};
  memory.lastId=summary.id;const at=summary.at,night=dayOf(at);
  if(memory.lastAt&&at-memory.lastAt>=14*86400000)memory.aways++;
  memory.since||=at;memory.lastAt=at;memory.evenings++;if(!memory.nights.includes(night))memory.nights=[...memory.nights,night].slice(-LIMITS.recent);
  const book=memory[summary.mode==='duel'?'duels':summary.mode];book.played++;if(summary.won)book.won++;
  memory.hands+=summary.hands||0;memory.handsWon+=summary.handsWon||0;learnHabits(memory,summary.habits);
  const bonds={},keepsakes=[],pages=[];
  const marksFor=id=>(summary.marks||[]).filter(mark=>mark.who===id);
  for(const id of summary.people||[]){
    const p=person(memory,id),before=bondOf(p),lostBefore=p.played>p.won||!!(p.last&&p.last.theirs);
    p.met++;p.lastAt=at;
    if(summary.mode==='duel'){p.played++;if(summary.won){p.won++;p.streak=p.streak>0?p.streak+1:1;p.bestRun=Math.max(p.bestRun,p.streak);}else{p.streak=p.streak<0?p.streak-1:-1;p.worstRun=Math.max(p.worstRun,-p.streak);}}
    else{p.sat++;if(summary.champion===id)p.titles++;}
    p.last={at,mode:summary.mode,won:!!summary.won,theirs:summary.mode==='duel'?!summary.won:summary.champion===id,margin:summary.margin||0,kind:summary.kind||''};
    for(const mark of marksFor(id))p.marks=[...p.marks.filter(item=>item.k!==mark.k),{k:mark.k,n:mark.n||0,m:p.met}].slice(-LIMITS.marks);
    const after=bondOf(p);if(after!==before)bonds[id]={before,after};
    if(giving&&KEEPSAKE_DEEDS[id]&&!memory.keepsakes.some(item=>item.id===id)&&KEEPSAKE_DEEDS[id]({...p,lostBefore},summary)){memory.keepsakes.push({id,at});keepsakes.push(id);}
  }
  if(summary.mode==='tavern'){
    const guests=(summary.people||[]).filter(isVoicedPerson);
    for(let i=0;i<guests.length;i++)for(let j=i+1;j<guests.length;j++){const key=pairKey(guests[i],guests[j]),pair=memory.pairs[key]||(memory.pairs[key]={nights:0,blows:{[guests[i]]:0,[guests[j]]:0},last:null});pair.nights++;
      for(const blow of summary.blows||[])if([blow.by,blow.on].every(id=>key.split('+').includes(id))){pair.blows[blow.by]+=1;pair.last=blow.by;}}
  }
  for(const page of summary.pages||[]){const entry={k:page.k,at,mode:summary.mode,who:(page.who||[]).slice(0,3),n:page.n||0,w:page.w||1};pages.push(entry);}
  for(const [key,value] of Object.entries(summary.bests||{}))memory.bests[key]=Math.max(memory.bests[key]||0,value);
  // Full book: the least remarkable old page makes room, never the newest.
  memory.pages.push(...pages);while(memory.pages.length>LIMITS.pages){const old=memory.pages.slice(0,-10),low=Math.min(...old.map(page=>page.w));memory.pages.splice(old.findIndex(page=>page.w===low),1);}
  return {pages,bonds,keepsakes};
}
// You got up in the middle of a match. They noticed; nobody makes a scene.
export function rememberWalkout(memory,{id,people=[],at}){if(!id||memory.lastId===id)return false;memory.lastId=id;for(const who of people)if(PEOPLE.includes(who)){const p=person(memory,who);p.walkouts++;p.marks=[...p.marks.filter(mark=>mark.k!=='walkout'),{k:'walkout',n:p.walkouts,m:p.met+1}].slice(-LIMITS.marks);}memory.lastAt=at||memory.lastAt;return true;}
// An evening worth a page that did not happen at cards.
export function rememberPage(memory,{k,who=[],at,w=2,n=0}){memory.pages.push({k,at,mode:'tavern',who:who.slice(0,3),n,w});while(memory.pages.length>LIMITS.pages){const old=memory.pages.slice(0,-10),low=Math.min(...old.map(page=>page.w));memory.pages.splice(old.findIndex(page=>page.w===low),1);}}
export function rememberLine(memory,id){delete memory.lines[id];memory.lines[id]=memory.evenings+1;const ids=Object.keys(memory.lines);if(ids.length>LIMITS.lines)for(const old of ids.slice(0,ids.length-LIMITS.lines))delete memory.lines[old];}
