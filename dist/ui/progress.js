// Signing the book, and carrying your progress as a line of text. Markup only; app.js owns
// the state and the handlers. Names arrive here already cleaned (living/names.js).
import { NAME_LIMIT, inLine } from '../living/names.js';

const count=(n,en,one,many,oneHe,manyHe)=>en?(n===1?`1 ${one}`:`<bdi>${n}</bdi> ${many}`):(n===1?oneHe:`<bdi>${n}</bdi> ${manyHe}`);
// "Dana · 34 matches · 85 coins"
export function aboutHTML(about,en){
  return [`<b>${about.name?`<bdi>${about.name}</bdi>`:en?'No name':'בלי שם'}</b>`,about.matches?count(about.matches,en,'match','matches','משחק אחד','משחקים'):en?'No matches yet':'עוד בלי משחקים',
    ...(about.wins?[count(about.wins,en,'win','wins','ניצחון אחד','ניצחונות')]:[]),count(about.coins,en,'coin','coins','מטבע אחד','מטבעות'),...(about.keepsakes?[count(about.keepsakes,en,'keepsake','keepsakes','מזכרת אחת','מזכרות')]:[])].join(' · ');
}

// The name. `done` is what the house has to say once it is written down.
export function nameBody({en,name,done,silent}){
  if(done)return `<p class="signature"><bdi>${name||(en?'Nobody in particular':'אף אחד מיוחד')}</bdi></p><p class="sheet-lede sign-word" role="status">${done}</p><div class="sheet-actions"><button class="primary-button" data-close-sheet>${en?'Done':'סיום'}</button></div>`;
  return `<form data-name-form><p class="sheet-lede" id="name-note">${silent?(en?'Written dialogue is off in Settings, so nobody will say it for now.':'הדיאלוג הכתוב כבוי בהגדרות, ולכן בינתיים אף אחד לא יגיד את זה.'):(en?'The regulars use it when they talk to you in writing. Recorded voices can’t.':'הקבועים ישתמשו בו בדיאלוג הכתוב. הקולות המוקלטים לא יכולים.')}</p>
    <input class="ink-input sign-input" name="name" type="text" maxlength="${NAME_LIMIT}" value="${name}" dir="auto" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="${en?'Your name':'השם שלכם'}" aria-describedby="name-note">
    <div class="sheet-actions"><button class="primary-button" type="submit">${en?'Sign the book':'לחתום בספר'}</button>${name?`<button class="text-button" type="button" data-nameless>${en?'Go without a name':'להישאר בלי שם'}</button>`:''}</div></form>`;
}

// The page in Settings.
export function progressPage({en,about,code,copied,locked,undo,fromGame}){
  if(locked)return `<p class="sheet-lede">${en?'This browser’s progress was saved by a newer version of RUNES. Reload the page, then try again.':'ההתקדמות בדפדפן הזה נשמרה בגרסה חדשה יותר של RUNES. טענו את הדף מחדש ונסו שוב.'}</p>`;
  return `<p class="progress-about">${aboutHTML(about,en)}</p>
    <p class="progress-note">${en?'This code holds your name, the book, your coins and your records. Anyone who has it can use it. Settings and a match in progress stay on this device.':'הקוד הזה מכיל את השם, הספר, המטבעות והתוצאות שלכם. כל מי שמחזיק בו יכול להשתמש בו. ההגדרות ומשחק שעוד לא הסתיים נשארים במכשיר הזה.'}</p>
    <textarea class="ink-input code-box" data-code readonly rows="3" dir="ltr" spellcheck="false" aria-label="${en?'Your progress code':'קוד ההתקדמות שלכם'}">${code}</textarea>
    <div class="progress-actions"><button class="primary-button" data-copy-code ${code?'':'disabled'} aria-live="polite">${copied==='yes'?(en?'Copied':'הועתק'):copied==='no'?(en?'Select it and copy':'סמנו והעתיקו'):(en?'Copy code':'להעתיק את הקוד')}</button>
    ${fromGame?`<p class="progress-note">${en?'To use a code from somewhere else, leave the table first.':'כדי להשתמש בקוד ממקום אחר, צריך קודם לקום מהשולחן.'}</p>`:`<button class="secondary-button" data-open-import>${en?'I have a code':'יש לי קוד'}</button>${undo?`<button class="text-button forget-link" data-undo-code>${en?'Bring back what was here before':'להחזיר את מה שהיה כאן קודם'}</button>`:''}`}</div>`;
}

const escapeHTML=text=>text.replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);
const WRONG=Object.freeze({
  empty:['Paste a code first.','קודם צריך להדביק קוד.'],
  none:['There’s no RUNES code in that. It starts with RUNES1.','אין כאן קוד של RUNES. הוא מתחיל ב־RUNES1.'],
  cut:['Part of this code is missing or changed. Copy the whole thing again.','חלק מהקוד חסר או השתנה. העתיקו שוב את כולו.'],
  newer:['This code is from a newer version of RUNES. Reload the page, then try again.','הקוד הזה מגרסה חדשה יותר של RUNES. טענו את הדף מחדש ונסו שוב.'],
  old:['This browser is too old to open the code. Update it, then try again.','הדפדפן הזה ישן מכדי לפתוח את הקוד. עדכנו אותו ונסו שוב.'],
  unsaved:['This browser couldn’t save it, so nothing was changed.','הדפדפן לא הצליח לשמור, ולכן דבר לא השתנה.']
});
export function importBody({en,input,why,found,here,done,waiting,undoing}){
  if(done)return `<p class="signature"><bdi>${done.name||(en?'Welcome':'ברוכים הבאים')}</bdi></p><p class="sheet-lede sign-word" role="status">${en?'It’s all here: the book, the coins, the grudges.':'הכול כאן: הספר, המטבעות והחשבונות הפתוחים.'}</p><div class="sheet-actions"><button class="primary-button" data-close-sheet>${en?'Come in':'להיכנס'}</button></div>`;
  if(found)return `<dl class="progress-swap"><dt>${undoing?(en?'Coming back':'חוזר'):(en?'In the code':'בקוד')}</dt><dd>${aboutHTML(found,en)}</dd><dt>${en?'Here now, to be replaced':'נמצא כאן עכשיו ויוחלף'}</dt><dd>${aboutHTML(here,en)}</dd></dl>
    <p class="progress-note">${waiting?(en?'Your unfinished match will be given up. ':'המשחק שלא סיימתם יבוטל. '):''}${en?'You can bring back what is here now from Settings, until you use another code.':'אפשר להחזיר את מה שנמצא כאן עכשיו דרך ההגדרות, עד שתשתמשו בקוד נוסף.'}</p>${why?`<p class="progress-wrong" role="alert">${WRONG[why][en?0:1]}</p>`:''}
    <div class="sheet-actions"><button class="primary-button" data-move-in>${en?'Replace it':'להחליף'}</button><button class="text-button" data-close-sheet>${en?'Keep what’s here':'להשאיר את מה שכאן'}</button></div>`;
  return `<p class="sheet-lede" id="code-note">${en?'Paste the code you copied on the other device. You’ll see what’s in it before anything changes.':'הדביקו את הקוד שהעתקתם במכשיר האחר. תראו מה יש בו לפני שמשהו משתנה.'}</p>
    <textarea class="ink-input code-box" data-code-in rows="4" dir="ltr" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="${en?'Progress code':'קוד התקדמות'}" aria-describedby="code-note" placeholder="RUNES1.…">${escapeHTML(input)}</textarea>
    ${why?`<p class="progress-wrong" role="alert">${WRONG[why][en?0:1]}</p>`:''}
    <div class="sheet-actions"><button class="primary-button" data-check-code>${en?'Open the code':'לפתוח את הקוד'}</button></div>`;
}
// The row in Settings that shows the name and opens the book to sign it.
export const nameRow=(name,en)=>`<div class="setting-row"><span class="setting-label stacked"><span>${en?'Your name':'השם שלכם'}</span><small class="setting-note">${name?inLine(name,en?'en':'he'):(en?'The regulars don’t know it yet.':'הקבועים עוד לא יודעים אותו.')}</small></span><button class="secondary-button" data-open-name>${name?(en?'Change':'לשנות'):(en?'Tell them':'לספר להם')}</button></div>`;
