// Carrying your progress as a line of text. Markup only; app.js owns the state and the handlers.
// Names arrive here already cleaned (living/names.js), and so do portraits and forms of address.
import { ADDRESS_LABELS, formOf, toYou } from '../identity/address.js';
import { faceCardHTML } from './place.js';

const count=(n,en,one,many,oneHe,manyHe)=>en?(n===1?`1 ${one}`:`<bdi>${n}</bdi> ${many}`):(n===1?oneHe:`<bdi>${n}</bdi> ${manyHe}`);
// The face, then "Dana · 34 matches · 85 coins", and how Hebrew speaks to them.
export function aboutHTML(about,en){
  const facts=[`<b>${about.name?`<bdi>${about.name}</bdi>`:en?'No name':'בלי שם'}</b>`,about.matches?count(about.matches,en,'match','matches','משחק אחד','משחקים'):en?'No matches yet':'עוד בלי משחקים',
    ...(about.wins?[count(about.wins,en,'win','wins','ניצחון אחד','ניצחונות')]:[]),count(about.coins,en,'coin','coins','מטבע אחד','מטבעות'),...(about.keepsakes?[count(about.keepsakes,en,'keepsake','keepsakes','מזכרת אחת','מזכרות')]:[])].join(' · ');
  const label=ADDRESS_LABELS[about.address]||ADDRESS_LABELS.neutral;
  return `<span class="about-place">${faceCardHTML(about.avatar,{className:'is-small',language:en?'en':'he',label:true})}<span>${facts}<small>${en?`In Hebrew: ${label.en.toLowerCase()}`:label.he}</small></span></span>`;
}

// The page in your place at the tavern.
export function progressPage({en,about,code,copied,locked,undo}){
  if(locked)return `<p class="sheet-lede">${en?'This browser’s progress was saved by a newer version of RUNES. Reload the page, then try again.':`ההתקדמות בדפדפן הזה נשמרה בגרסה חדשה יותר של RUNES. ${toYou('טענו את הדף מחדש ונסו שוב.','טען את הדף מחדש ונסה שוב.','טעני את הדף מחדש ונסי שוב.')}`}</p>`;
  return `<div class="progress-about">${aboutHTML(about,en)}</div>
    <p class="progress-note">${en?'This code holds your name and portrait, the book, your coins and your records. Anyone who has it can use it. Settings and a match in progress stay on this device.':toYou('הקוד הזה מכיל את השם והדיוקן, הספר, המטבעות והתוצאות שלכם. כל מי שמחזיק בו יכול להשתמש בו. ההגדרות ומשחק שעוד לא הסתיים נשארים במכשיר הזה.','הקוד הזה מכיל את השם והדיוקן, הספר, המטבעות והתוצאות שלך. כל מי שמחזיק בו יכול להשתמש בו. ההגדרות ומשחק שעוד לא הסתיים נשארים במכשיר הזה.')}</p>
    <textarea class="ink-input code-box" data-code readonly rows="3" dir="ltr" spellcheck="false" aria-label="${en?'Your progress code':toYou('קוד ההתקדמות שלכם','קוד ההתקדמות שלך')}">${code}</textarea>
    <div class="progress-actions"><button class="primary-button" data-copy-code ${code?'':'disabled'} aria-live="polite">${copied==='yes'?(en?'Copied':'הועתק'):copied==='no'?(en?'Select it and copy':toYou('סמנו והעתיקו','סמן והעתק','סמני והעתיקי')):(en?'Copy code':'להעתיק את הקוד')}</button>
    <button class="secondary-button" data-open-import>${en?'I have a code':'יש לי קוד'}</button>${undo?`<button class="text-button forget-link" data-undo-code>${en?'Bring back what was here before':'להחזיר את מה שהיה כאן קודם'}</button>`:''}</div>`;
}

const escapeHTML=text=>text.replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);
const he=(neutral,masculine,feminine=masculine)=>Object.freeze({neutral,masculine,feminine});
const WRONG=Object.freeze({
  empty:['Paste a code first.','קודם צריך להדביק קוד.'],
  none:['There’s no RUNES code in that. It starts with RUNES1.','אין כאן קוד של RUNES. הוא מתחיל ב־RUNES1.'],
  cut:['Part of this code is missing or changed. Copy the whole thing again.',he('חלק מהקוד חסר או השתנה. העתיקו שוב את כולו.','חלק מהקוד חסר או השתנה. העתק שוב את כולו.','חלק מהקוד חסר או השתנה. העתיקי שוב את כולו.')],
  newer:['This code is from a newer version of RUNES. Reload the page, then try again.',he('הקוד הזה מגרסה חדשה יותר של RUNES. טענו את הדף מחדש ונסו שוב.','הקוד הזה מגרסה חדשה יותר של RUNES. טען את הדף מחדש ונסה שוב.','הקוד הזה מגרסה חדשה יותר של RUNES. טעני את הדף מחדש ונסי שוב.')],
  old:['This browser is too old to open the code. Update it, then try again.',he('הדפדפן הזה ישן מכדי לפתוח את הקוד. עדכנו אותו ונסו שוב.','הדפדפן הזה ישן מכדי לפתוח את הקוד. עדכן אותו ונסה שוב.','הדפדפן הזה ישן מכדי לפתוח את הקוד. עדכני אותו ונסי שוב.')],
  unsaved:['This browser couldn’t save it, so nothing was changed.','הדפדפן לא הצליח לשמור, ולכן דבר לא השתנה.']
});
const wrongHTML=(why,en)=>why?`<p class="progress-wrong" role="alert">${formOf(WRONG[why][en?0:1])}</p>`:'';
export function importBody({en,input,why,found,here,done,waiting,undoing}){
  if(done)return `<div class="signed-card">${faceCardHTML(done.avatar)}</div><p class="signature"><bdi>${done.name||(en?'Welcome':toYou('ברוכים הבאים','ברוך הבא','ברוכה הבאה'))}</bdi></p><p class="sheet-lede sign-word" role="status">${en?'It’s all here: the book, the coins, the grudges.':'הכול כאן: הספר, המטבעות והחשבונות הפתוחים.'}</p><div class="sheet-actions"><button class="primary-button" data-close-sheet>${en?'Come in':'להיכנס'}</button></div>`;
  if(found)return `<dl class="progress-swap"><dt>${undoing?(en?'Coming back':'חוזר'):(en?'In the code':'בקוד')}</dt><dd>${aboutHTML(found,en)}</dd><dt>${en?'Here now, to be replaced':'נמצא כאן עכשיו ויוחלף'}</dt><dd>${aboutHTML(here,en)}</dd></dl>
    <p class="progress-note">${waiting?(en?'Your unfinished match will be given up. ':`המשחק ${toYou('שלא סיימתם','שלא סיימת')} יבוטל. `):''}${en?'You can bring back what is here now from the same page, until you use another code.':`אפשר להחזיר את מה שנמצא כאן עכשיו מאותו עמוד, עד ${toYou('שתשתמשו','שתשתמש','שתשתמשי')} בקוד נוסף.`}</p>${wrongHTML(why,en)}
    <div class="sheet-actions"><button class="primary-button" data-move-in>${en?'Replace it':'להחליף'}</button><button class="text-button" data-close-sheet>${en?'Keep what’s here':'להשאיר את מה שכאן'}</button></div>`;
  return `<p class="sheet-lede" id="code-note">${en?'Paste the code you copied on the other device. You’ll see what’s in it before anything changes.':toYou('הדביקו את הקוד שהעתקתם במכשיר האחר. תראו מה יש בו לפני שמשהו משתנה.','הדבק את הקוד שהעתקת במכשיר האחר. תראה מה יש בו לפני שמשהו משתנה.','הדביקי את הקוד שהעתקת במכשיר האחר. תראי מה יש בו לפני שמשהו משתנה.')}</p>
    <textarea class="ink-input code-box" data-code-in rows="4" dir="ltr" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="${en?'Progress code':'קוד התקדמות'}" aria-describedby="code-note" placeholder="RUNES1.…">${escapeHTML(input)}</textarea>
    ${wrongHTML(why,en)}
    <div class="sheet-actions"><button class="primary-button" data-check-code>${en?'Open the code':'לפתוח את הקוד'}</button></div>`;
}
