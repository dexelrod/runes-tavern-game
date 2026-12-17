// Sitting with somebody: their face above, everything the two of you have said on the paper, and what you
// might say next along the bottom. Markup only; app.js owns the state, and talk/engine.js decides what there is to say.
import { COMMON } from '../talk/engine.js';
import { toYou } from '../identity/address.js';
import { keyHTML, keyLabel, spaceHTML } from './keys.js';

// `log` is what came before the present line: {said} is yours, {name,text} is theirs.
// `view`: {language, log, name, face, rest, text, said, more, replies:[text], topics:[text], canDrink, canPlay, hedda, voiced}
export function talkHTML(view){
  const en=view.language!=='he',k=en?'en':'he',space=spaceHTML(en?'en':'he');
  let count=0;const numbered=()=>{count++;return {key:`data-key="${count}"`,sign:keyHTML(keyLabel(count))};};
  const line=(attribute,text)=>{const {key,sign}=numbered();return `<li><button class="say" ${attribute} ${key}>${sign}<span>${text}</span></button></li>`;},also=(attribute,text)=>{const {key,sign}=numbered();return `<button class="text-button" ${attribute} ${key}>${sign}<span>${text}</span></button>`;};
  const back=en?`Leave ${view.name}`:`להיפרד מ${view.name}`;
  const choices=view.more?`<div class="talk-more"><button class="secondary-button" data-talk-on data-key="space">${en?'Go on':'הלאה'}${space}</button></div>`
    :view.replies.length?`<ul class="say-list" aria-label="${en?'What do you say?':toYou('מה תגידו?','מה תגיד?','מה תגידי?')}">${view.replies.map((text,index)=>line(`data-reply="${index}"`,text)).join('')}</ul>`
    :view.ended?`<div class="talk-more"><button class="primary-button" data-leave-talk data-key="space">${en?'Get up':'לקום'}${space}</button></div>`
    :`<ul class="say-list" aria-label="${en?'What do you want to talk about?':'על מה לדבר?'}">${view.topics.map((text,index)=>line(`data-topic="${index}"`,text)).join('')}</ul>
      <div class="talk-also">${also('data-sit-quiet',COMMON.quiet[k])}${view.canDrink?also('data-talk-drink',COMMON.drink[k]):''}${view.canPlay?also('data-talk-play',COMMON.play[k]):''}${also('data-say-bye',COMMON.bye[k])}</div>`;
  // A name is written once, and again only when somebody else has spoken in between.
  const speaking=view.speaker||view.name;let before='';
  const past=(view.log||[]).map(one=>{if(one.said){before='';return `<p class="you-said">${one.said}</p>`;}const name=one.name===before?'':`<b>${one.name}</b> `;before=one.name;return `<p class="they-said">${name}<span>${one.text}</span></p>`;}).join('');
  return `<section class="bar-layer talk-layer talk-${view.who}">
    <div class="bar-room" aria-hidden="true"></div>
    <header class="bar-head"><button class="icon-button back-button" data-leave-talk aria-label="${back}"><span aria-hidden="true">${en?'‹':'›'}</span></button><h1>${view.name}</h1></header>
    <div class="bar-scene" ${view.more?'data-talk-on':''}><div class="bar-keeper talk-face"><img src="${view.face}" alt="" draggable="false" onerror="this.onerror=null;this.src='${view.rest}'"></div></div>
    <div class="order-slip"><div class="order-body"><div class="talk-log" role="log" tabindex="0" aria-label="${en?'What has been said':'מה נאמר עד עכשיו'}" ${view.more?'data-talk-on':''}>${past}<div class="talk-now">${view.said?`<p class="you-said">${view.you||''}<span>${view.said}</span></p>`:''}<p class="they-said">${speaking===before&&!view.said?'':`<b>${speaking}</b> `}<span>${view.text}</span></p></div></div><div class="talk-choices">${choices}</div></div></div>
  </section>`;
}
// "Or talk to someone", on the bar's empty slip.
export const whoIsInHTML=({people,hedda,language})=>{const en=language!=='he';return `<div class="who-is-in"><p>${people.length?(en?'Or sit with someone.':'או לשבת עם מישהו.'):(en?'Or sit a while.':'או לשבת רגע.')}</p>${people.length?`<div class="order-for">${people.map(one=>`<button class="order-who" data-talk-to="${one.id}">${one.cameo}<span>${one.short}</span></button>`).join('')}</div>`:''}<button class="secondary-button" data-talk-to="hedda">${en?`Talk to ${hedda}`:`לדבר עם ${hedda}`}</button></div>`;};
// Their last word on the final slip, what you might say to it, and what that gets you.
export function slipTalkHTML({en,name,line,replies,open,picked,answer}){
  if(picked!==null)return `<p class="parting slip-answer" role="status"><small>${replies[picked]}</small><q>${answer}</q><cite>${name}</cite></p>`;
  return `<p class="parting"><q>${line}</q><cite>${name}${replies.length&&!open?` <button class="text-button answer-link" data-slip-answer>${en?'Answer':'לענות'}</button>`:''}</cite></p>${open?`<div class="slip-say">${replies.map((text,index)=>`<button class="say" data-slip-say="${index}" data-key="${index+1}">${keyHTML(keyLabel(index+1))}<span>${text}</span></button>`).join('')}</div>`:''}`;
}
