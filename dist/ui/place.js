// Your place at the tavern: the card with your face on it, signing the book, and the pages about you.
// Markup only; app.js owns the state and the handlers. Names arrive here already cleaned.
import { AVATARS, PRESENTATIONS, SEALED, avatarOf, avatarURL, avatarWords } from '../identity/avatars.js';
import { ADDRESS_FORMS, ADDRESS_LABELS, toYou } from '../identity/address.js';
import { NAME_LIMIT } from '../living/names.js';

// Your portrait, as a card. It is silent for screen readers unless `label` is set: most of the time it
// stands next to your name. A picture that cannot load becomes the sealed card.
export function faceCardHTML(id,{className='',language='en',label=false,lazy=false}={}){
  const known=!!avatarOf(id);
  return `<span class="face-card ${known?'':'is-sealed'} ${className}"${label?` role="img" aria-label="${avatarWords(id,language)}"`:' aria-hidden="true"'}><img src="${avatarURL(id)}" alt="" draggable="false" decoding="async"${lazy?' loading="lazy"':''}${known?` onerror="this.onerror=null;this.src='${SEALED}';this.parentNode.classList.add('is-sealed')"`:''}></span>`;
}

/* ───────────── On the home screen ───────────── */
// `open` is false until you have signed anything. `line` is the one thing said under your name.
export function homePlaceHTML({en,open,name,avatar,line}){
  const title=open?(name?`<bdi>${name}</bdi>`:en?'You':toYou('אתם','אתה','את')):en?'Sign the book':'לחתום בספר',under=open?line:en?'Your place is waiting.':toYou('המקום שלכם מחכה.','המקום שלך מחכה.');
  return `<button class="place-door ${open?'is-signed':''}" ${open?'data-open-place="you"':'data-open-sign'}><span class="place-object" aria-hidden="true"><i class="closed-book"></i>${faceCardHTML(avatar)}<img class="place-quill" src="./assets/props/personal/inkpot-quill.webp" alt="" draggable="false"></span><span class="place-copy"><strong>${title}</strong><small>${under}</small></span></button>`;
}

/* ───────────── Signing the book ───────────── */
// What each form sounds like, so nobody has to guess what it means. Ragna, as it happens.
const HEARD=Object.freeze({masculine:'״שב, חיכיתי לך!״',feminine:'״שבי, חיכיתי לך!״',neutral:'״יש מקום, חיכיתי לך!״'});
const formsHTML=(form,attribute)=>`<div class="form-choice" role="radiogroup" aria-labelledby="form-title">${ADDRESS_FORMS.map(id=>`<button type="button" role="radio" ${attribute}="${id}" aria-checked="${form===id}" tabindex="${form===id?0:-1}" class="${form===id?'on':''}"><b>${ADDRESS_LABELS[id].he}</b><span>${HEARD[id]}</span></button>`).join('')}</div>`;

// The faces on one page of the box. The sealed card is on every page: nobody has to pick a face.
export function faceGridHTML({tab,avatar,language}){
  const shown=AVATARS.filter(item=>item.presentation===tab),chosen=shown.some(item=>item.id===avatar)||!avatar?avatar:null,first=chosen===null?shown[0].id:chosen;
  const card=id=>`<button type="button" role="radio" class="face-pick ${id===avatar?'on':''}" data-face="${id}" aria-checked="${id===avatar}" tabindex="${id===first?0:-1}" aria-label="${avatarWords(id,language)}">${faceCardHTML(id,{lazy:true})}</button>`;
  return `${shown.map(item=>card(item.id)).join('')}${card('')}`;
}
export const faceCaption=(avatar,language)=>{const item=avatarOf(avatar);return item?item.words[language==='he'?'he':'en']:language==='he'?'קלף חתום, בלי פנים':'A sealed card, and no face';};

// `steps` are the ones this signing goes through; with one step it is an edit, not a ceremony.
export function signBody({en,step,steps,draft,done,silent}){
  const language=en?'en':'he',at=steps.indexOf(step),solo=steps.length===1,last=at===steps.length-1;
  const trail=solo||done!==null?'':`<p class="sign-trail" aria-label="${en?`Step ${at+1} of ${steps.length}`:`שלב ${at+1} מתוך ${steps.length}`}">${steps.map((id,i)=>`<i class="${i<at?'done':i===at?'now':''}"></i>`).join('')}</p>`;
  const back=at>0?`<button class="text-button" type="button" data-sign-back>${en?'Back':'חזרה'}</button>`:'';
  if(done!==null)return `<div class="signed-card">${faceCardHTML(draft.avatar)}</div><p class="signature"><bdi>${draft.name||(en?'Nobody in particular':'אף אחד מיוחד')}</bdi></p><p class="sheet-lede sign-word" role="status">${done}</p><div class="sheet-actions"><button class="primary-button" data-close-sheet>${en?'Done':'סיום'}</button></div>`;
  if(step==='name')return `${trail}<form data-name-form><p class="sheet-lede" id="name-note">${silent?(en?'Written dialogue is off in Settings, so nobody will say it for now.':'הדיאלוג הכתוב כבוי בהגדרות, ולכן בינתיים אף אחד לא יגיד את זה.'):(en?'The regulars use it when they talk to you in writing. Recorded voices can’t.':'הקבועים ישתמשו בו בדיאלוג הכתוב. הקולות המוקלטים לא יכולים.')}</p>
    <input class="ink-input sign-input" name="name" type="text" maxlength="${NAME_LIMIT}" value="${draft.name}" dir="auto" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="${last?'done':'next'}" aria-label="${en?'Your name':toYou('השם שלכם','השם שלך')}" aria-describedby="name-note">
    <div class="sheet-actions"><button class="primary-button" type="submit">${solo?(en?'Sign the book':'לחתום בספר'):(en?'Next':'הלאה')}</button>${draft.name||!solo?`<button class="text-button" type="button" data-nameless>${en?'Go without a name':'להישאר בלי שם'}</button>`:''}</div></form>`;
  if(step==='face')return `${trail}<div class="ink-tabs face-tabs" role="tablist" aria-label="${en?'Portraits':'דיוקנאות'}">${Object.entries(PRESENTATIONS).map(([id,words])=>`<button type="button" role="tab" data-face-tab="${id}" aria-selected="${draft.tab===id}" aria-controls="face-grid" tabindex="${draft.tab===id?0:-1}" class="${draft.tab===id?'on':''}">${words[language]}</button>`).join('')}</div>
    <div class="face-grid" id="face-grid" role="radiogroup" aria-label="${en?'Which face is yours?':toYou('איזה דיוקן שלכם?','איזה דיוקן שלך?')}">${faceGridHTML({tab:draft.tab,avatar:draft.avatar,language})}</div>
    <div class="sheet-actions face-actions"><p class="face-caption" data-face-caption>${faceCaption(draft.avatar,language)}</p><button class="primary-button" data-sign-next>${solo?(en?'Put it on my page':'לשים בעמוד שלי'):last?(en?'Sign the book':'לחתום בספר'):(en?'Next':'הלאה')}</button>${back}</div>`;
  return `${trail}<p class="sheet-lede">${en?'In Hebrew, the writing has to choose. Recorded voices stay as they are.':'ככה ייכתב כל מה שאומרים לך כאן. הקולות המוקלטים נשארים כמו שהם.'}</p>${formsHTML(draft.form,'data-draft-form')}<div class="sheet-actions"><button class="primary-button" data-sign-next>${en?'Sign the book':'לחתום בספר'}</button>${back}</div>`;
}

/* ───────────── The pages ───────────── */
export const PLACE_PAGES=Object.freeze(['you','book','things','carry']);
export const PAGE_NAMES=Object.freeze({you:{en:'Your page',he:'העמוד שלי'},book:{en:'The chronicle',he:'דברי הימים'},things:{en:'Belongings',he:'חפצים'},carry:{en:'Progress',he:'התקדמות'}});
export const PAGE_TITLES=Object.freeze({book:{en:'The tavern’s book',he:'ספר הפונדק'},things:{en:'Left with you',he:['השאירו אצלכם','השאירו אצלך']},carry:{en:'Carry your progress',he:'לקחת את ההתקדמות למכשיר אחר'}});
export const titleOf=(page,en)=>{const words=PAGE_TITLES[page]?.[en?'en':'he'];return Array.isArray(words)?toYou(...words):words||'';};

// `facts` are sentences app.js has already checked against the record.
export function yourPageHTML({en,name,avatar,form,known,facts}){
  return `<section class="leaf your-leaf" aria-label="${en?'Your page':toYou('העמוד שלכם','העמוד שלך')}"><button class="your-portrait" data-sign-step="face" aria-label="${en?'Change your portrait':'להחליף דיוקן'}. ${avatarWords(avatar,en?'en':'he')}">${faceCardHTML(avatar)}</button>
    <h3 class="your-name"><bdi>${name||(en?'You':toYou('אתם','אתה','את'))}</bdi></h3>${known?`<p class="your-known">${known}</p>`:''}
    <ul class="your-facts">${facts.map(fact=>`<li>${fact}</li>`).join('')}</ul>
    <div class="your-edits"><button class="text-button" data-sign-step="name">${name?(en?'Change your name':'לשנות את השם'):(en?'Sign your name':'לחתום את השם')}</button><button class="text-button" data-sign-step="face">${avatar?(en?'Change your portrait':'להחליף דיוקן'):(en?'Choose a portrait':'לבחור דיוקן')}</button></div>
    <div class="your-form"><p id="form-title">${en?'When the tavern speaks Hebrew to you':toYou('איך לפנות אליכם?','איך לפנות אליך?','איך לפנות אלייך?')}</p>${formsHTML(form,'data-form')}</div></section>`;
}
export function belongingsHTML({en,items,off}){
  return `${off?`<p class="book-closed">${en?'Keepsakes are put away in Settings. They are all still here.':'המזכרות כבויות בהגדרות. כולן עדיין כאן.'}</p>`:''}${items.length
    ?`<ul class="belongings">${items.map(item=>`<li><img src="./assets/props/${item.art}" alt=""><b>${item.name}</b><span>${item.why}</span><small>${item.when}</small></li>`).join('')}</ul>`
    :`<p class="sheet-lede">${en?'Nothing yet. After some evenings, people leave things behind.':'עוד אין כלום. אחרי ערבים מסוימים אנשים משאירים דברים.'}</p>`}`;
}
export function placeBody({en,page,wide,yours,leaf}){
  const pages=wide?PLACE_PAGES.slice(1):PLACE_PAGES;
  const ribbons=`<div class="ribbons" role="tablist" aria-label="${en?'Pages':'עמודים'}">${pages.map(id=>`<button role="tab" id="ribbon-${id}" data-place-page="${id}" aria-selected="${id===page}" aria-controls="place-leaf" tabindex="${id===page?0:-1}" class="${id===page?'on':''}">${PAGE_NAMES[id][en?'en':'he']}</button>`).join('')}</div>`;
  const right=page==='you'?yours:`<section class="leaf"><h3 class="leaf-title">${titleOf(page,en)}</h3>${leaf}</section>`;
  return `${ribbons}<div class="folio ${wide?'is-open':''}">${wide?yours:''}<div id="place-leaf" role="tabpanel" aria-labelledby="ribbon-${page}">${right}</div></div>`;
}
