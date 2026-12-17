// Deciding what can be talked about. Pure: memory and facts in, choices out. Nothing is random
// except which of several equal greetings is used, and nothing said about the player is guessed:
// a line about you stands behind a condition read from the memory.
//
// The memory keeps very little: `talks` (how many times you have sat down with somebody), `told`
// (what you have been told, and at which of those), `said` (a few answers of yours that mattered)
// and `event` (today's piece of news).
import { contextFor } from '../living/director.js';
import { fillLine } from '../living/names.js';
import { EVENTS, SCRIPTS, entryOf } from './script.js';
import { REPUTATIONS, earnedNames, nameInUse } from './reputation.js';

const C=(en,he)=>Object.freeze({en,he});
export const COMMON=Object.freeze({
  match:C('About our last match…','לגבי המשחק האחרון שלנו…'),heddaMatch:C('Did you hear about my last match?','שמעת על המשחק האחרון שלי?'),
  rep:C('Have you heard what they call me?','שמעת איך קוראים לי כאן?'),heddaRep:C('What do people say about me?','מה אומרים עליי כאן?'),
  news:C('What did I miss?','מה פספסתי?'),side:C('What happened with you and {other}?','מה קרה בינך לבין {other}?'),truth:C('So what really happened?','אז מה באמת קרה?'),
  quiet:C('Just sit a while','סתם לשבת רגע'),drink:C('Buy a drink','להזמין לשתות'),play:C('Let’s play','לשחק'),bye:C('Goodbye','להתראות')
});
const DAY=86400000,SAME_SITTING=20*60000,ROOM=4;
const dayOf=at=>Math.floor((at-new Date(at).getTimezoneOffset()*60000)/DAY);

export function talkContext(memory,who,facts={}){
  // Hedda keeps no score of matches: she knows your name once she has heard it at the bar, and counts your absence from her bar.
  const now=facts.now||Date.now(),c={...contextFor(memory,who,facts),...(who==='hedda'?{you:facts.heddaKnows===false?'':facts.name||'',meetings:memory.evenings,days:facts.heddaDays||0}:{})};
  // Hedda is nobody's opponent: for her, "our match" is the last one anybody had with you.
  const latest=Object.entries(memory.people).filter(([,p])=>p.last).sort(([,a],[,b])=>b.last.at-a.last.at)[0];
  return {...c,who,memory,now,company:facts.company||[],coins:facts.coins||0,favourite:facts.favourite||null,latest:latest?{id:latest[0],...latest[1].last}:null};
}
const duel=(last,key)=>!!last&&last.mode==='duel'&&!!last[key];
const TESTS=Object.freeze({
  met:c=>c.p.met>0||c.p.played>0||c.p.sat>0, name:c=>!!c.you, late:c=>c.hour>=23||c.hour<4, away:c=>c.meetings>0&&c.days>=7,
  won:(c,any)=>duel(any?c.latest:c.last,'won'), lost:(c,any)=>duel(any?c.latest:c.last,'theirs'), close:c=>c.last?.mode==='duel'&&c.last.margin<=3,
  beaten:c=>c.p.won>0, drink:c=>(c.p.drinks?.n||0)>0, favourite:c=>!!c.favourite,
  cards:(c,n)=>c.meetings>=+n, heard:(c,id)=>id in c.memory.told, after:(c,id)=>id in c.memory.told&&c.memory.told[id]<c.memory.talks,
  // About the others, and about how long you have been coming here.
  here:(c,id)=>id==='hedda'||c.company.includes(id), beat:(c,id)=>duel(c.of(id).last,'won'), regular:c=>c.memory.evenings>=12, named:c=>earnedNames(c.memory).length>0,
  moved:c=>!!c.moved||c.who==='hedda'&&c.memory.arrivedAt>c.memory.lastAt, walkout:c=>c.walkout,
  said:(c,pair)=>{const [key,value]=pair.split('=');return c.memory.said[key]===value;}
});
export function holds(test,c){
  if(test[0]==='!')return !holds(test.slice(1),c);if(test==='sittings<2')return !Object.keys(c.memory.told).some(id=>id.startsWith(`${c.who}_`));
  const at=test.indexOf(':'),name=at<0?test:test.slice(0,at);if(!TESTS[name])throw new Error(`Unknown condition ${test}`);return !!TESTS[name](c,at<0?undefined:test.slice(at+1));
}
export const open=(entry,c)=>entry.when.every(test=>holds(test,c));
const of=(who,kind)=>SCRIPTS[who].filter(entry=>entry.kind===kind);
const isTold=(c,id)=>id in c.memory.told;

// Sitting down with somebody. Going straight back to the same person is the same conversation.
export function sitDown(memory,who,{now=Date.now()}={}){
  const last=memory.lastTalk;if(!(last&&last.who===who&&now-last.at<SAME_SITTING&&last.evenings===memory.evenings))memory.talks++;
  memory.lastTalk={who,at:now,evenings:memory.evenings};return memory.talks;
}
export function tell(memory,id,slot){for(const key of [id,slot].filter(Boolean)){delete memory.told[key];memory.told[key]=memory.talks;}}
export function keep(memory,reply){if(reply?.keep){const [key,value]=reply.keep;delete memory.said[key];memory.said[key]=value;}}

// One of several: the weightiest that fits, and one you have not had lately.
function pick(entries,c,random){
  // The one they used last is never used twice running, however well it fits.
  entries=entries.filter(entry=>!((entry.tags.once||entry.tags.word)&&isTold(c,entry.id))&&!(entry.tags.word&&c.bond==='none'));
  const last=entries.filter(entry=>isTold(c,entry.id)).sort((a,b)=>c.memory.told[b.id]-c.memory.told[a.id])[0],open_=entries.filter(entry=>open(entry,c)),fits=open_.length>1?open_.filter(entry=>entry!==last):open_,rested=fits.filter(entry=>!isTold(c,entry.id)||c.memory.talks-c.memory.told[entry.id]>=+(entry.tags.rest||5));
  const pool=rested.length?rested:fits;if(!pool.length)return null;
  // Nothing fresh: the one heard longest ago.
  if(!rested.length)return pool.toSorted((a,b)=>c.memory.told[a.id]-c.memory.told[b.id])[0];
  const top=Math.max(...pool.map(entry=>+(entry.tags.w||1))),best=pool.filter(entry=>+(entry.tags.w||1)===top);return best[Math.floor(random()*best.length)];
}
export const greeting=(c,random=Math.random)=>{const first=of(c.who,'hello')[0];return open(first,c)&&!isTold(c,first.id)?first:pick(of(c.who,'hello').slice(1),c,random);};
export const quiet=(c,random=Math.random)=>pick(of(c.who,'quiet'),c,random);
export const farewell=(c,random=Math.random)=>pick(of(c.who,'bye'),c,random);

// Today's news: the same all day, another tomorrow, until everything has been told.
export function newsOf(memory,now=Date.now()){
  const day=dayOf(now);if(memory.event?.day!==day){
    const fresh=EVENTS.filter(event=>!(`hedda_${event.id}` in memory.told)&&!event.cast.some(id=>`${id}_${event.id}` in memory.told));
    memory.event={day,id:fresh.length?fresh[(day*7)%fresh.length].id:''};
  }
  return EVENTS.find(event=>event.id===memory.event.id)||null;
}
const take=(event,by,who,ask,values)=>({who,kind:'event',id:`${by==='truth'?'truth':who}_${event.id}`,ask,beats:[event.takes[by]],replies:[],tail:[],tags:{},values});

// What there is to talk about now: at most four things, and the story is never buried.
export function topicsFor(c,{nameOf=id=>C(id,id)}={}){
  const {who,memory}=c,out=[],slots=new Set();
  const topics=of(who,'topic').filter(entry=>!isTold(c,entry.id)&&open(entry,c)).filter(entry=>{const slot=entry.tags.slot;if(!slot)return true;if(slots.has(slot)||isTold(c,slot))return false;slots.add(slot);return true;});
  const story=topics.filter(entry=>entry.tags.story),other=topics.filter(entry=>!entry.tags.story);
  // Something just happened: that comes first.
  const played=who==='hedda'?c.latest?.at:c.last?.at,match=played&&memory.said[`talked_${who}`]!==String(played)?pick(of(who,'match'),c,()=>0):null;
  if(match)out.push({...match,ask:who==='hedda'?COMMON.heddaMatch:COMMON.match,played});
  const event=newsOf(memory,c.now);
  if(event){
    const heard=id=>isTold(c,`${id}_${event.id}`),[a,b]=event.cast;
    if(who==='hedda'&&!heard('hedda'))out.push(take(event,'hedda',who,COMMON.news));
    else if(who==='hedda'&&heard(a)&&heard(b)&&!isTold(c,`truth_${event.id}`))out.push(take(event,'truth',who,COMMON.truth));
    else if(event.cast.includes(who)&&!heard(who)&&['hedda',a,b].some(heard))out.push(take(event,who,who,COMMON.side,{other:nameOf(who===a?b:a)}));
  }
  const rep=c.bond==='none'?null:who==='hedda'?earnedNames(memory).find(id=>!isTold(c,`hedda_rep_${id}`)):nameInUse(memory);
  const about=rep&&of(who,'rep').find(entry=>entry.name===rep&&!isTold(c,entry.id));if(about)out.push({...about,ask:who==='hedda'?COMMON.heddaRep:COMMON.rep});
  return [...story.slice(0,2),...out,...other].slice(0,ROOM);
}
// Having said it: it is remembered as told, and what the match was is not asked about twice.
export function hear(memory,entry){
  tell(memory,entry.id,entry.tags?.slot);if(entry.played){const key=`talked_${entry.who}`;delete memory.said[key];memory.said[key]=String(entry.played);}
}
export const wordsOf=(beat,c,values={})=>{const all={you:c?.you,other:c?.name?.other,drink:c?.favourite,rival:values.rival,...values};return {...(beat.who?{who:beat.who}:{}),face:beat.face,en:fillLine(beat.en,all,'en'),he:fillLine(beat.he,all,'he')};};

/* ───────────── After a match ───────────── */
// Three things you might say to whoever had the last word. Not after every match, and not the same three.
export function slipReplies(memory,who,won){
  if(!SCRIPTS[who])return null;const fits=of(who,'slip').filter(entry=>!!entry.tags.won===won),rested=fits.filter(entry=>!(entry.id in memory.lines)||memory.evenings-memory.lines[entry.id]>=4);
  return rested.toSorted((a,b)=>(memory.lines[a.id]??-1)-(memory.lines[b.id]??-1))[0]?.id||null;
}
export const slipEntry=id=>{const entry=entryOf(id);return entry?.kind==='slip'?entry:null;};

/* ───────────── For the book ───────────── */
// What they have told you, person by person, in the order you heard it.
export function toldNotes(memory,language='en'){
  return Object.keys(SCRIPTS).map(who=>({who,notes:SCRIPTS[who].filter(entry=>entry.note&&entry.id in memory.told).sort((a,b)=>memory.told[a.id]-memory.told[b.id]).map(entry=>entry.note[language])})).filter(item=>item.notes.length);
}
export { REPUTATIONS };
