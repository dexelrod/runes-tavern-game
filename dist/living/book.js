// The tavern keeps a book. This turns the memory into what is written there: a page
// about each regular, the evenings people still talk about, and what they have
// noticed about how you play. Text only; app.js lays it on the parchment.
import { bondOf, habitsOf, isVoicedPerson } from './memory.js';
import { BOND_WORDS, KEEPSAKES, PLAIN_BOND } from './lines.js';
import { addressed } from '../identity/address.js';

const FEMALE=new Set(['aila','ron','bran','sela','ragna','veyra']);
const join=(names,he)=>names.length<2?names[0]||'':he?`${names.slice(0,-1).join(', ')} ו${names.at(-1)}`:`${names.slice(0,-1).join(', ')} and ${names.at(-1)}`;

export function bondWords(id,person,language='en'){const bond=bondOf(person);if(bond==='stranger')return null;const words=(BOND_WORDS[id]||PLAIN_BOND)[bond];return (language==='he'?addressed(words?.he):words?.en)||null;}

// One remembered moment, as one sentence. `name(id)` is the person's name in the player's language.
export function pageSentence(page,{language='en',name}){
  const he=language==='he',ids=page.who,names=ids.map(name),who=names.length?join(names,he):(he?'זר מהאולם':'a stranger'),w=names[0]||who,f=FEMALE.has(ids[0])&&ids.length===1,n=page.n,v=(m,x)=>f?x:m;
  const S=he?{
    round:`הזמנת סיבוב לכל השולחן. ${who} הרימו כוס.`,
    round_one:`הזמנת את ${who} לשתות, וישבתם ביחד.`,
    stood_you:`${w} ${v('הזמין','הזמינה')} אותך לשתות, בלי לעשות מזה עניין.`,
    first_win:`הניצחון הראשון מול ${w}.`,
    streak_broken:`אחרי ${n} הפסדים ברצף, ${w} ${v('הפסיד','הפסידה')} לך.`,
    streak_ended:`ניצחת את ${w} ${n} פעמים ברצף. הערב זה נגמר.`,
    decider_won:`שוויון אחרי חמישה סיבובים מול ${who}. היד המכרעת הייתה שלך.`,
    decider_lost:`שוויון אחרי חמישה סיבובים. היד המכרעת הלכה אל ${who}.`,
    comeback_won:`פיגור של ${n} לפני היד האחרונה, וניצחון על ${who}.`,
    comeback_lost:`${w} ${v('חזר','חזרה')} מפיגור של ${n} ביד האחרונה.`,
    clean_sweep:`ניצחת את ${who} בכל הסיבובים.`,
    close_won:n===1?`נקודה אחת הפרידה בינך לבין ${who}. לטובתך.`:`${n} נקודות הפרידו בינך לבין ${who}. לטובתך.`,
    close_lost:n===1?`נקודה אחת. ${w} עדיין ${v('מזכיר','מזכירה')} את זה.`:`${n} נקודות. ${w} עדיין ${v('מזכיר','מזכירה')} את זה.`,
    first_title:`האליפות הראשונה שלך בפונדק.`,
    you_haul:`${w} ${v('לקח','לקחה')} ${n} קלפים מקללה אחת שלך.`,
    haul_you:`${n} קלפים מקללה אחת. ${w} ${v('נהנה','נהנתה')} מזה.`,
    you_returned:`${w} ${v('שלח','שלחה')} קללה. היא חזרה עם ${n} קלפים.`,
    returned_you:`שלחת קללה, והיא חזרה. ${n} קלפים, באדיבות ${w}.`,
    you_sweep:`קשת אחת, ${n} קלפים. השולחן השתתק.`,
    you_denied:`ל${w} נשאר קלף אחד. עד הקללה שלך.`,
    denied_you:`קלף אחד מהסוף, ואז הקללה של ${w}.`,
    you_crowned:`מלך אחד מחק קללה של ${n}.`,
    crowned_you:`שלחת קללה של ${n}. מישהו ענה במלך.`,
    you_escape:`מ־${n} קלפים ביד עד כמעט אפס.`,
    you_buried:`היו לך ${n} קלפים ביד. ניצחת באותה היד.`,
    you_grudge:`שלוש קללות באותו ערב, כולן אל ${w}.`
  }:{
    round:`You bought the table a round. ${who} drank to it.`,
    round_one:`You bought ${who} a drink, and had one too.`,
    stood_you:`${w} bought you a drink and made nothing of it.`,
    first_win:`Your first win against ${w}.`,
    streak_broken:`After ${n} losses in a row, you beat ${w}.`,
    streak_ended:`You had beaten ${w} ${n} times running. That ended tonight.`,
    decider_won:`Level after five rounds with ${who}. The deciding hand was yours.`,
    decider_lost:`Level after five rounds. The deciding hand went to ${who}.`,
    comeback_won:`${n} behind going into the last hand, and you beat ${who}.`,
    comeback_lost:`${w} came back from ${n} behind in the last hand.`,
    clean_sweep:`Every round was yours. ${who} had nothing to count.`,
    close_won:`${n===1?'One point':`${n} points`} between you and ${who}. Yours.`,
    close_lost:`${n===1?'One point':`${n} points`}. ${w} still mentions it.`,
    first_title:`The first evening they called you Tavern Champion.`,
    you_haul:`${w} took ${n} cards from a single Curse of yours.`,
    haul_you:`${n} cards from a single Curse. ${w} enjoyed that.`,
    you_returned:`${w} sent a Curse round. It came back with ${n} cards.`,
    returned_you:`A Curse you sent came home. ${n} cards, courtesy of ${w}.`,
    you_sweep:`One Crossbow, ${n} cards. The table went quiet.`,
    you_denied:`${w} had one card left. Then came your Curse.`,
    denied_you:`One card from the end, and then ${w}’s Curse.`,
    you_crowned:`One King wiped out a Curse of ${n}.`,
    crowned_you:`You sent a Curse of ${n}. Somebody answered with a King.`,
    you_escape:`From ${n} cards in hand to almost none.`,
    you_buried:`You were holding ${n} cards. You won that hand.`,
    you_grudge:`Three Curses in one evening, all for ${w}.`
  };
  return S[page.k]||null;
}

export function habitSentences(memory,{language='en',colourName=key=>key}={}){
  const he=language==='he',h=habitsOf(memory),out=[];
  if(h.favourite)out.push(he?`כשהבחירה שלך, זה בדרך כלל ${colourName(h.favourite)}.`:`When the choice is yours, it’s usually ${colourName(h.favourite)}.`);
  if(h.hoardsKings)out.push(he?'המלכים שלך נשמרים בדרך כלל לסוף.':'You keep your Kings for the end.');
  if(h.returns)out.push(he?'כששולחים לך קללה, היא בדרך כלל חוזרת.':'A Curse sent to you usually comes back.');
  if(h.strikesLate)out.push(he?'הקללות שלך נשמרות למי שכמעט סיים.':'You save your Curses for whoever is nearly out.');
  if(h.sweeper)out.push(he?'קשת אצלך מרוקנת צבע שלם.':'In your hands a Crossbow empties a colour.');
  if(h.slow)out.push(he?'התורות שלך ארוכים. השולחן מחכה.':'You take your time. The table waits.');
  if(h.quick)out.push(he?'התורות שלך מהירים. אף אחד לא מספיק לשתות.':'You play fast. Nobody gets to finish a drink.');
  return out.slice(0,3);
}

export function bookOf(memory,{language='en',name,colourName,order=[],relationships=true,keepsakes=true}={}){
  const he=language==='he',people=Object.entries(memory.people).filter(([,p])=>p.played+p.sat>0).sort(([a,p],[b,q])=>(isVoicedPerson(b)-isVoicedPerson(a))||(q.played+q.sat)-(p.played+p.sat)||order.indexOf(a)-order.indexOf(b))
    .map(([id,p])=>({id,name:name(id),words:relationships?bondWords(id,p,language):null,won:p.won,lost:p.played-p.won,played:p.played,sat:p.sat,titles:p.titles,keepsake:keepsakes&&memory.keepsakes.some(item=>item.id===id)?id:null}));
  // The most telling evenings, newest first; no kind of story is told more than twice.
  const told={},chosen=[...memory.pages].map((page,index)=>({page,index})).sort((a,b)=>b.page.w-a.page.w||b.index-a.index).filter(({page})=>(told[page.k]=(told[page.k]||0)+1)<=2).slice(0,8).sort((a,b)=>b.index-a.index);
  const pages=chosen.map(({page})=>({at:page.at,text:pageSentence(page,{language,name})})).filter(item=>item.text);
  const debts=Object.entries(relationships?memory.pairs:{}).map(([key,pair])=>{const [a,b]=key.split('+'),[by,on]=pair.blows[a]>pair.blows[b]?[a,b]:[b,a],gap=Math.abs(pair.blows[a]-pair.blows[b]);return {by,on,gap};}).filter(item=>item.gap>=2).sort((a,b)=>b.gap-a.gap).slice(0,2)
    .map(({by,on})=>he?`ל${name(on)} יש חשבון פתוח עם ${name(by)}.`:`${name(on)} has a score to settle with ${name(by)}.`);
  const b=memory.bests,bests=[];
  if(b.sweep>=3)bests.push(he?`הקשת הארוכה ביותר שלך: ${b.sweep} קלפים`:`Your longest Crossbow: ${b.sweep} cards`);
  if(b.haul)bests.push(he?`הקללה הכבדה ביותר שספגת: ${b.haul}`:`The heaviest Curse you took: ${b.haul}`);
  if(b.escape)bests.push(he?`היד הגדולה ביותר שיצאת ממנה: ${b.escape} קלפים`:`The biggest hand you got out of: ${b.escape} cards`);
  return {evenings:memory.evenings,since:memory.since,tavern:{...memory.tavern},duels:{...memory.duels},quick:{...memory.quick},hands:memory.hands,handsWon:memory.handsWon,people,pages,habits:habitSentences(memory,{language,colourName}),debts,bests,
    keepsakes:(keepsakes?memory.keepsakes:[]).map(item=>({id:item.id,at:item.at,art:KEEPSAKES[item.id].art,name:KEEPSAKES[item.id].name[he?'he':'en'],why:he?addressed(KEEPSAKES[item.id].why.he):KEEPSAKES[item.id].why.en}))};
}
