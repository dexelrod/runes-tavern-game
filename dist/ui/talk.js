// Sitting with somebody: their face above, their words on the paper, and what you might say
// underneath. Markup only; app.js owns the state, and talk/engine.js decides what there is to say.
import { COMMON } from '../talk/engine.js';
import { toYou } from '../identity/address.js';

// `view`: {language, name, face, rest, text, said, more, replies:[text], topics:[text], canDrink, canPlay, hedda, voiced}
export function talkHTML(view){
  const en=view.language!=='he',k=en?'en':'he',line=(attribute,text)=>`<li><button class="say" ${attribute}>${text}</button></li>`;
  const back=en?`Leave ${view.name}`:`להיפרד מ${view.name}`;
  const choices=view.more?`<div class="talk-more"><button class="secondary-button" data-talk-on>${en?'Go on':'הלאה'}</button></div>`
    :view.replies.length?`<ul class="say-list" aria-label="${en?'What do you say?':toYou('מה תגידו?','מה תגיד?','מה תגידי?')}">${view.replies.map((text,index)=>line(`data-reply="${index}"`,text)).join('')}</ul>`
    :view.ended?`<div class="talk-more"><button class="primary-button" data-leave-talk>${en?'Get up':'לקום'}</button></div>`
    :`<ul class="say-list" aria-label="${en?'What do you want to talk about?':'על מה לדבר?'}">${view.topics.map((text,index)=>line(`data-topic="${index}"`,text)).join('')}</ul>
      <div class="talk-also"><button class="text-button" data-sit-quiet>${COMMON.quiet[k]}</button>${view.canDrink?`<button class="text-button" data-talk-drink>${COMMON.drink[k]}</button>`:''}${view.canPlay?`<button class="text-button" data-talk-play>${COMMON.play[k]}</button>`:''}<button class="text-button" data-say-bye>${COMMON.bye[k]}</button></div>`;
  return `<section class="bar-layer talk-layer talk-${view.who}">
    <div class="bar-room" aria-hidden="true"></div>
    <header class="bar-head"><button class="icon-button back-button" data-leave-talk aria-label="${back}"><span aria-hidden="true">${en?'‹':'›'}</span></button><h1>${view.name}</h1></header>
    <div class="bar-scene" ${view.more?'data-talk-on':''}><div class="bar-keeper talk-face"><img src="${view.face}" alt="" draggable="false" onerror="this.onerror=null;this.src='${view.rest}'"></div></div>
    <div class="order-slip"><div class="order-body"><div class="talk-words" ${view.more?'data-talk-on':''}>${view.said?`<p class="you-said">${view.you||''}<span>${view.said}</span></p>`:''}<p class="they-said" role="status"><b>${view.speaker||view.name}</b> <span>${view.text}</span></p></div>${choices}</div></div>
  </section>`;
}
// "Or talk to someone", on the bar's empty slip.
export const whoIsInHTML=({people,hedda,language})=>{const en=language!=='he';return `<div class="who-is-in"><p>${people.length?(en?'Or sit with someone.':'או לשבת עם מישהו.'):(en?'Or sit a while.':'או לשבת רגע.')}</p>${people.length?`<div class="order-for">${people.map(one=>`<button class="order-who" data-talk-to="${one.id}">${one.cameo}<span>${one.short}</span></button>`).join('')}</div>`:''}<button class="secondary-button" data-talk-to="hedda">${en?`Talk to ${hedda}`:`לדבר עם ${hedda}`}</button></div>`;};
// Their last word on the final slip, what you might say to it, and what that gets you.
export function slipTalkHTML({en,name,line,replies,open,picked,answer}){
  if(picked!==null)return `<p class="parting slip-answer" role="status"><small>${replies[picked]}</small><q>${answer}</q><cite>${name}</cite></p>`;
  return `<p class="parting"><q>${line}</q><cite>${name}${replies.length&&!open?` <button class="text-button answer-link" data-slip-answer>${en?'Answer':'לענות'}</button>`:''}</cite></p>${open?`<div class="slip-say">${replies.map((text,index)=>`<button class="say" data-slip-say="${index}">${text}</button>`).join('')}</div>`:''}`;
}
