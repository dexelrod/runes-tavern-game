// What the tavern calls you. A name is read from what you have really done, and there is nothing
// to fill up: no counter is shown and nobody sets out to earn one. Hedda is the first to tell you
// (talk/scripts/hedda.js); until she has, nobody uses it.
import { bondOf, habitsOf } from '../living/memory.js';
const N=(en,he)=>Object.freeze({en,he});
export const REPUTATIONS=Object.freeze({
  problem:N('Bramm’s Problem','הבעיה של בראם'),unbroken:N('The Unbroken','בלי סדק'),cursebringer:N('The Cursebringer','קללה מהלכת'),generous:N('The Generous','הסיבוב עליי'),
  cork:N('The Cork','הפקק'),patient:N('The Patient One','סבלנות של אבן'),wanderer:N('The Wanderer','רוח דרכים'),ear:N('The Good Ear','אוזן טובה')
});
const EARNED=Object.freeze({
  problem:m=>{const p=m.people.bramm;return !!p&&p.won>=3&&(bondOf(p)==='trouble'||p.won>=p.played-p.won+3);},
  unbroken:m=>Object.values(m.people).some(p=>p.streak>=4),
  // Curses people still talk about: a huge one, one sent home, one that took the last card away, three for the same person.
  cursebringer:m=>m.pages.filter(page=>['you_haul','you_returned','you_denied','you_grudge'].includes(page.k)).length>=3,
  generous:m=>Object.values(m.people).reduce((sum,p)=>sum+(p.drinks?.n||0),0)>=6,
  cork:m=>m.pages.filter(page=>['comeback_won','you_escape','you_buried','streak_broken'].includes(page.k)).length>=3,
  patient:m=>{const h=habitsOf(m);return h.returns&&(h.hoardsKings||h.slow);},
  wanderer:m=>m.aways>=2,
  ear:m=>Object.keys(m.told).filter(id=>/_s\d|_about$/.test(id)).length>=10
});
export const earnedNames=memory=>Object.keys(EARNED).filter(id=>EARNED[id](memory));
// The names you have been told about, newest last.
export const knownNames=memory=>Object.keys(memory.told).filter(id=>id.startsWith('hedda_rep_')).map(id=>id.slice(10)).filter(id=>REPUTATIONS[id]);
// The one in use: told, and still true.
export const nameInUse=memory=>knownNames(memory).filter(id=>EARNED[id](memory)).at(-1)||null;

// Said across the table, once they have a name for you. Same shape as living/lines.js.
const named=c=>c.rep&&{rep:REPUTATIONS[c.rep]};
export const REPUTATION_GREETINGS=Object.freeze({
  bramm:[['bramm_r_hello','33_muttering','“{rep}.” That’s what they’re calling you. I had nothing to do with it.','״{rep}״. ככה קוראים לך עכשיו. לי אין קשר לזה.',named,3]],
  edrin:[['edrin_r_hello','idle_distracted','They’re calling you “{rep}” now. I think I’ve got that right.','קוראים לך עכשיו ״{rep}״. נדמה לי שזכרתי נכון.',named,3]],
  ragna:[['ragna_r_hello','commanding_start','“{rep}”! That’s what they’re calling you. I want to see if it’s true.','״{rep}״! ככה קוראים לך. אני רוצה לראות אם זה נכון.',named,3]],
  kesh:[['kesh_r_hello','close_observation','They call you “{rep}” now. A name you did not choose often says something true.','קוראים לך עכשיו ״{rep}״. בשם שאחרים נותנים יש בדרך כלל משהו נכון.',named,3]],
  veyra:[['veyra_r_hello','curious','They call you “{rep}” now. I’d like to see if it’s deserved.','קוראים לך עכשיו ״{rep}״. מעניין אותי אם זה מוצדק.',named,3]],
  gorvan:[['gorvan_r_hello','dry_amusement','I hear they call you “{rep}” now. I hope you like it. One rarely gets to choose.','שמעתי שקוראים לך עכשיו ״{rep}״. אני מקווה שזה מוצא חן. בדרך כלל לא שואלים אותנו.',named,3]],
  bounty_hunter:[['hunter_r_hello','fixed_stare','They call you “{rep}” now. There are worse things to be called.','קוראים לך עכשיו ״{rep}״. יש כינויים גרועים מזה.',named,3]]
});
