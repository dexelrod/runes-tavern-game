// The settings sheet: one page of the house ledger. Pick a whole evening at the top, or turn to a
// page and change one thing. Markup only; app.js owns the state and the handlers.
import { PRESETS, presetOf } from '../platform/preferences.js';
import { formOf, toYou } from '../identity/address.js';

// [key, label, note] in English and Hebrew. A row under `more` sits behind "Advanced settings".
const PAGES=Object.freeze([
  {id:'audio',tab:['Audio','שמע'],title:['Audio and dialogue','שמע ודיאלוג'],rows:[
    ['music',['Music','מוזיקה'],null,'musicVolume'],
    ['sound',['Sound effects','אפקטים קוליים'],null,'sfxVolume'],
    ['ambience',['Tavern ambience','אווירת פונדק'],null,'ambienceVolume'],
    ['voice',['Character voices','קולות הדמויות'],null,'voiceVolume'],
    ['dialogue',['Written dialogue','דיאלוג כתוב'],['Shows lines that have no recording. With voices off, it shows them all.','מציג שורות שאין להן הקלטה. כשהקולות כבויים, מציג את כולן.']],
    ['captions',['Captions for voices','כתוביות לקולות']],
    ['banter',['Banter between characters','שיחות בין הדמויות']]
  ],more:[]},
  {id:'tavern',tab:['Tavern','הפונדק'],title:['The Living Tavern','הפונדק החי'],rows:[
    ['memory',['Character memory','זיכרון הדמויות'],['The regulars remember your evenings. Turning it off erases nothing.',{neutral:'הקבועים זוכרים את הערבים שלכם. כיבוי לא מוחק כלום.',masculine:'הקבועים זוכרים את הערבים שלך. כיבוי לא מוחק כלום.',feminine:'הקבועים זוכרים את הערבים שלך. כיבוי לא מוחק כלום.'}]],
    ['relationships',['Relationships and rivalries','יחסים ויריבויות'],['Streaks, grudges and gossip.','רצפים, חשבונות פתוחים ורכילות.']],
    ['adaptive',['Adaptive opponents',{neutral:'יריבים שלומדים אתכם',masculine:'יריבים שלומדים אותך',feminine:'יריבים שלומדים אותך'}],['Some learn your habits. Nobody sees your cards.',{neutral:'חלקם לומדים את ההרגלים שלכם. אף אחד לא רואה את הקלפים.',masculine:'חלקם לומדים את ההרגלים שלך. אף אחד לא רואה את הקלפים שלך.',feminine:'חלקם לומדים את ההרגלים שלך. אף אחד לא רואה את הקלפים שלך.'}]],
    ['keepsakes',['Keepsakes','מזכרות'],['Small things the regulars leave with you.',{neutral:'דברים קטנים שהקבועים משאירים אצלכם.',masculine:'דברים קטנים שהקבועים משאירים אצלך.',feminine:'דברים קטנים שהקבועים משאירים אצלך.'}]],
    ['reactions',['Dramatic reactions','תגובות דרמטיות'],['Big moments get an answer from the room.','החדר מגיב לרגעים הגדולים.']]
  ],more:['guests','pick']},
  {id:'visuals',tab:['Visuals','תצוגה'],title:['Visuals and accessibility','תצוגה ונגישות'],rows:[
    ['reducedMotion',['Reduced motion','צמצום תנועה']],
    ['highContrastCards',['High contrast cards','ניגודיות גבוהה בקלפים']],
    ['haptics',['Vibration','רטט']]
  ],more:[
    ['cardMotion',['Card animations','תנועת הקלפים']],
    ['characterMotion',['Character animations','תנועת הדמויות'],['Expressions and gestures, including Kesh’s tells.','הבעות ומחוות, כולל הרמזים של קש.']],
    ['lighting',['Dynamic lighting','תאורה דינמית'],['Moving firelight, and a room that darkens as the match goes on.','אור אש חי, וחדר שמחשיך ככל שהמשחק מתקדם.']]
  ]},
  {id:'play',tab:['Gameplay','משחק'],title:['Gameplay','משחק'],rows:[
    ['tableLessons',['Explain cards as they come up','הסבר על קלפים תוך כדי משחק']],
    ['playableHints',['Highlight playable cards','הדגשת קלפים שאפשר לשחק']],
    ['luckyDraw',['Lucky draw in Duels','משיכת מזל בדו־קרב'],['A drawn card that fits is played at once. Starts with your next Duel.','קלף שנמשך ומתאים משוחק מיד. החל מהדו־קרב הבא.']],
    ['confirmLeave',['Ask before abandoning a match','לשאול לפני שנוטשים משחק'],['Only when a new match would replace an unfinished one.','רק כשמשחק חדש יחליף משחק שלא הסתיים.']]
  ],more:[
    ['brisk',['Brisk opponents','יריבים זריזים'],['The same decisions, less waiting.','אותן החלטות, פחות המתנה.']],
    ['hideTableMessages',['Hide table messages','הסתרת הודעות שולחן']]
  ]}
]);
export const SETTINGS_PAGES=PAGES.map(page=>page.id);
const PRESET_COPY=Object.freeze({
  immersive:[['Immersive','מלאה'],['The whole tavern: they talk, they remember, and they learn how you play.',{neutral:'כל הפונדק: הם מדברים, זוכרים ולומדים איך אתם משחקים.',masculine:'כל הפונדק: הם מדברים, זוכרים ולומדים איך אתה משחק.',feminine:'כל הפונדק: הם מדברים, זוכרים ולומדים איך את משחקת.'}]],
  classic:[['Classic','קלאסית'],['The characters and the cards. Every evening starts fresh.','הדמויות והקלפים. כל ערב מתחיל מחדש.']],
  minimal:[['Minimal','מינימלית'],['Just the cards. Quick turns, no talk, no show.','רק הקלפים. תורות מהירים, בלי דיבורים ובלי הצגות.']]
});

// Why a switch cannot be used just now, or null.
function blockedBy(key,settings,on,os){
  const no=(en,he,shown=false)=>({note:[en,he],shown});
  if(['relationships','adaptive','keepsakes'].includes(key)&&!on.memory)return no('Needs Character memory','דורש את זיכרון הדמויות');
  if(key==='captions'&&!on.voice)return no('Needs Character voices','דורש את קולות הדמויות');
  if(key==='banter'&&settings.tavernGuestMode==='off')return no('Needs voiced characters at the Tavern','דורש דמויות מדברות במשחק הפונדק');
  if(key==='banter'&&!on.voice&&!on.text)return no('Needs voices or written dialogue','דורש קולות או דיאלוג כתוב');
  if(key==='tavernPickGuests'&&settings.tavernGuestMode==='off')return no('Needs voiced characters at the Tavern','דורש דמויות מדברות במשחק הפונדק');
  if(key==='cardMotion'&&on.calm)return no('Off while motion is reduced','כבוי כל עוד התנועה מצומצמת');
  if(key==='reducedMotion'&&os.motion)return no('Your device asks for this',toYou('המכשיר שלכם מבקש את זה','המכשיר שלך מבקש את זה'),true);
  if(key==='highContrastCards'&&os.contrast)return no('Your device asks for this',toYou('המכשיר שלכם מבקש את זה','המכשיר שלך מבקש את זה'),true);
  return null;
}

export function settingsBody({settings,on,os={},haptics=true,page='audio',advanced=false,resetAsked=false,fromGame=false,version=''}){
  const en=settings.language!=='he',say=pair=>pair?formOf(pair[en?0:1]):'',state=value=>value?(en?'On':'פועל'):(en?'Off':'כבוי');
  const lever=(key,value,attribute,disabled=false)=>`<button class="switch ${value?'on':''}" role="switch" ${attribute} aria-labelledby="setting-${key}" aria-checked="${!!value}" ${disabled?'disabled':''}><i aria-hidden="true"></i><span class="switch-state">${state(value)}</span></button>`;
  const row=([key,label,note,volume])=>{
    if(key==='haptics'&&!haptics)return'';
    const blocked=blockedBy(key,settings,on,os),value=blocked?blocked.shown:settings[key],words=blocked?.note||note;
    if(volume){const level=Math.round((settings[volume]??0)*100);return `<div class="setting-row audio-row ${value?'':'muted'}"><span class="setting-label" id="setting-${key}">${say(label)}</span><div class="audio-controls"><input id="volume-${volume}" type="range" min="0" max="100" step="5" value="${level}" style="--value:${level}%" data-volume="${volume}" data-channel="${key}" aria-labelledby="setting-${key}" aria-valuetext="${level}%"><output for="volume-${volume}"><bdi>${level}%</bdi></output>${lever(key,value,`data-toggle="${key}"`)}</div></div>`;}
    const beta=key==='luckyDraw'?` <em class="beta-mark">${en?'Beta':'בטא'}</em>`:'';
    return `<div class="setting-row toggle-row ${blocked?'is-disabled':''}"><span class="setting-label ${words?'stacked':''}" id="setting-${key}">${words?`<span>${say(label)}${beta}</span><small class="setting-note">${say(words)}</small>`:say(label)}</span>${lever(key,value,`data-toggle="${key}"`,!!blocked)}</div>`;
  };
  const guestsOn=settings.tavernGuestMode!=='off',special={
    // On, every Tavern Match seats three voiced characters; off, the quieter regulars play.
    guests:`<div class="setting-row toggle-row guest-mode-row"><span class="setting-label" id="setting-guest-mode">${en?'Voiced characters at the Tavern':'דמויות מדברות במשחק הפונדק'}</span>${lever('guest-mode',guestsOn,`data-guest-mode="${guestsOn?'off':'often'}"`)}</div>`,
    pick:row(['tavernPickGuests',['Choose your Tavern opponents','בחירת יריבים למשחק הפונדק']])
  };
  const open=PAGES.find(item=>item.id===page)||PAGES[0],chosen=presetOf(settings),custom=chosen.id==='custom',nearest=say(PRESET_COPY[chosen.nearest][0]);
  const summary=custom
    ?(en?`<b>Custom.</b> Closest to ${nearest}, with ${chosen.changes===1?'one change':`<bdi>${chosen.changes}</bdi> changes`}.`:`<b>מותאמת אישית.</b> הכי קרובה ל${nearest}, עם ${chosen.changes===1?'שינוי אחד':`<bdi>${chosen.changes}</bdi> שינויים`}.`)
    :say(PRESET_COPY[chosen.id][1]);
  const language=(code,name)=>`<button role="radio" data-language="${code}" aria-checked="${settings.language===code}" class="${settings.language===code?'on':''}" lang="${code}">${name}</button>`;
  return `<div class="setting-row language-row"><span class="setting-label" id="setting-language">${en?'Language':'שפה'}</span><div class="ink-choice" role="radiogroup" aria-labelledby="setting-language">${language('he','עברית')}<i aria-hidden="true">·</i>${language('en','English')}</div></div>
    <section class="preset-choice" aria-labelledby="setting-preset"><h3 id="setting-preset">${en?'The experience':'החוויה'}</h3><div class="presets" role="group" aria-labelledby="setting-preset" aria-describedby="preset-summary">${Object.keys(PRESETS).map(id=>`<button data-preset="${id}" aria-pressed="${chosen.id===id}" class="${chosen.id===id?'on':''}">${say(PRESET_COPY[id][0])}</button>`).join('')}</div><p id="preset-summary" class="preset-summary" role="status">${summary}</p></section>
    <div class="ink-tabs" role="tablist" aria-label="${en?'Settings pages':'עמודי ההגדרות'}">${PAGES.map(item=>`<button role="tab" id="tab-${item.id}" data-settings-page="${item.id}" aria-selected="${item===open}" aria-controls="settings-page" tabindex="${item===open?0:-1}" class="${item===open?'on':''}">${say(item.tab)}</button>`).join('')}</div>
    <section class="settings-page" id="settings-page" role="tabpanel" aria-label="${say(open.title)}">${open.rows.map(row).join('')}${open.more.length?`<button class="text-button advanced-link" data-advanced aria-expanded="${advanced}">${en?'Advanced settings':'הגדרות מתקדמות'}</button>${advanced?`<div class="advanced-rows">${open.more.map(item=>typeof item==='string'?special[item]:row(item)).join('')}</div>`:''}`:''}${open.id==='tavern'&&!fromGame?`<p class="setting-note place-pointer">${en?'Your name, portrait and progress are on':'השם, הדיוקן וההתקדמות נמצאים'} <button class="text-button" data-open-place="you">${en?'your own page':toYou('בעמוד שלכם','בעמוד שלך')}</button></p>`:''}</section>
    <div class="sheet-actions"><button class="primary-button" data-close-sheet>${fromGame?(en?'Back to the pause menu':'חזרה לתפריט'):(en?'Done':'סיום')}</button>${resetAsked
      ?`<p class="forget-ask">${en?'Put every setting back to how it came? Your page, your records, the book and your language stay.':'להחזיר את כל ההגדרות למצב ההתחלתי? העמוד האישי, התוצאות, הספר והשפה נשארים.'} <button class="text-button" data-reset="yes">${en?'Reset settings':'לאפס'}</button> <button class="text-button" data-reset="no">${en?'Keep mine':'להשאיר'}</button></p>`
      :`<button class="text-button forget-link" data-reset="ask">${en?'Reset to defaults':'איפוס להגדרות ברירת המחדל'}</button>`}</div><p class="build-mark">RUNES v${version}</p>`;
}
