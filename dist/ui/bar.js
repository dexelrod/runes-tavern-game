// The bar, as a place: Hedda behind the counter, the cups standing on it, and one slip
// of parchment for the order. Markup only; app.js owns the state and the handlers.
import { CATALOG, itemOf, glassState, cheapest } from '../bar/catalog.js';
import { KEEPER } from '../bar/innkeeper.js';
import { toYou } from '../identity/address.js';

const coinHTML=n=>`<span class="coin-sum"><i aria-hidden="true"></i><bdi>${n}</bdi></span>`;
export const glassHTML=(glass,className)=>{const item=itemOf(glass?.item);return item?`<img class="table-drink ${className}" src="${item.art[glassState(glass.sips)]}" alt="" draggable="false">`:'';};

// `view`: {language, words, coins, item, to, company:[{id,name,face,glass}], keeper:{face,text}, offer, result, note, from, yours}
export function barHTML(view){
  const he=view.language==='he',k=he?'he':'en',en=!he,item=itemOf(view.item),company=view.company,round=view.to==='round';
  const coins=n=>en?`${n} ${n===1?'coin':'coins'}`:n===1?'מטבע אחד':`${n} מטבעות`;
  const cups=CATALOG.map(drink=>`<button class="bar-cup cup-${drink.id} ${drink.id===view.item?'is-chosen':''}" data-drink="${drink.id}" aria-pressed="${drink.id===view.item}" aria-label="${drink.name[k]}, ${coins(drink.price)}"><img src="${drink.art.full}" alt="" draggable="false"></button>`).join('');
  const guest=view.guest?`<div class="bar-guest"><img src="${view.guest.face}" alt="" draggable="false" onerror="this.onerror=null;this.src='${view.guest.rest}'"></div>`:'';
  const back=view.back?view.back:view.from==='game'?(en?'Back to the table':'חזרה לשולחן'):(en?'Leave the bar':'לצאת מהבר');
  const leave=kind=>`<button class="${kind}" data-leave-bar>${back}</button>`;
  let slip;
  if(view.offer){const drink=itemOf(view.offer.item);
    slip=`<div class="order-offer"><img class="order-cup" src="${drink.art.shelf}" alt=""><div><h2>${drink.name[k]}</h2><p>${view.offer.by==='house'?(en?'On the house.':'על חשבון הבית.'):(en?`From ${view.offer.name}.`:`מאת ${view.offer.name}.`)}</p>${view.offer.line?`<p class="order-quote"><q>${view.offer.line}</q></p>`:''}</div></div><div class="order-actions"><button class="primary-button" data-take-offer>${en?'Take it':'לקחת'}</button><button class="text-button" data-decline-offer>${en?'Not now, thank you':'לא עכשיו, תודה'}</button></div>`;
  }else if(view.result){const {outcomes,paid,took}=view.result,drink=itemOf(view.result.item);
    const rows=outcomes.map(one=>`<li class="${one.took?'':'passed'}">${one.cameo}<span><b>${one.name}</b>${one.text?`<q>${one.text}</q>`:`<small>${one.took?(en?'Takes it.':'המשקה התקבל.'):(en?'Passes.':'לא הפעם.')}</small>`}</span></li>`).join('');
    const note=view.result.gift?'':paid?(outcomes.length&&took<outcomes.length?(en?`${coins(paid)} paid. You weren’t charged for the rest.`:`שולמו ${coins(paid)}. על השאר לא ${toYou('חויבתם','חויבת')}.`):(en?`${coins(paid)} paid.`:`שולמו ${coins(paid)}.`)):(en?'You weren’t charged.':toYou('לא חויבתם.','לא חויבת.'));
    slip=`<div class="order-done">${rows?`<ul class="order-people">${rows}</ul>`:`<div class="order-offer"><img class="order-cup" src="${drink.art.shelf}" alt=""><div><h2>${drink.name[k]}</h2><p>${en?'It’s waiting beside your cards.':toYou('מחכה לכם ליד הקלפים.','מחכה לך ליד הקלפים.')}</p></div></div>`}</div><div class="order-actions"><p class="order-note" role="status">${note}</p>${leave('primary-button')}<button class="text-button" data-order-more>${en?'Order something else':'להזמין עוד משהו'}</button></div>`;
  }else if(item){
    const people=round?company.length+1:1,total=item.price*people,short=total-view.coins;
    const who=(id,label,face)=>`<button class="order-who ${view.to===id?'is-chosen':''}" role="radio" aria-checked="${view.to===id}" data-for="${id}">${face}<span>${label}</span></button>`;
    const faces=company.map(p=>who(p.id,p.short,p.cameo)).join('');
    const everyone=company.length?who('round',company.length===1?(en?'Us both':'שנינו'):(en?'Everyone':'כולם'),`<i class="order-face is-round"><img src="${item.art.full}" alt=""></i>`):'';
    const warn=short>0?'':view.to==='you'||round?(view.yours&&glassState(view.yours.sips)!=='empty'?(en?`Takes the place of your ${itemOf(view.yours.item).name.en}.`:`יבוא במקום ${itemOf(view.yours.item).name.he} ${toYou('שלפניכם','שלפניך','שלפנייך')}.`):''):'';
    slip=`<div class="order-drink"><img class="order-cup" src="${item.art.shelf}" alt=""><div><h2>${item.name[k]} ${coinHTML(item.price)}</h2><p>${item.note[k]}</p>${item.strong?'':`<small>${en?'No alcohol':'ללא אלכוהול'}</small>`}</div></div>
      <div class="order-for" role="radiogroup" aria-label="${en?'Who is it for?':'למי זה?'}">${who('you',en?'Me':'לי',`<i class="order-face is-you"><img src="./assets/bar/drink-coaster.webp" alt=""></i>`)}${faces}${everyone}</div>
      ${view.note||warn?`<p class="order-note" role="status">${view.note||warn}</p>`:''}<div class="order-actions"><button class="primary-button" data-pay ${short>0?'aria-disabled="true"':''}>${short>0?(en?`${coins(short)} short`:short===1?'חסר מטבע אחד':`חסרים ${coins(short)}`):(en?`Pay ${coins(total)}`:`לשלם ${coins(total)}`)}</button></div>`;
  }else slip=`<p class="order-empty">${view.coins<cheapest?(en?'Not enough for a cup tonight. Whatever you win at the table comes here with you.':toYou('הערב אין מספיק אפילו לכוס. מה שתרוויחו בשולחן יגיע לכאן איתכם.','הערב אין לך מספיק אפילו לכוס. מה שתרוויח בשולחן יגיע לכאן איתך.','הערב אין לך מספיק אפילו לכוס. מה שתרוויחי בשולחן יגיע לכאן איתך.')):(en?'Take your pick from the counter.':toYou('בחרו משהו מהדלפק.','בחר משהו מהדלפק.','בחרי משהו מהדלפק.'))}</p>${view.note?`<p class="order-note" role="status">${view.note}</p>`:''}${view.whoIsIn||''}<div class="order-actions">${view.nameless?`<button class="secondary-button" data-sign-step="name">${en?`Tell ${KEEPER.name.en} your name`:`לספר ל${KEEPER.name.he} איך קוראים ${toYou('לכם','לך')}`}</button>`:''}${leave('secondary-button')}</div>`;
  return `<section class="bar-layer ${view.guest?'has-guest':''}">
    <div class="bar-room" aria-hidden="true"></div>
    <header class="bar-head"><button class="icon-button back-button" data-leave-bar aria-label="${back}"><span aria-hidden="true">${en?'‹':'›'}</span></button><h1>${en?'The bar':'הבר'}</h1><span class="bar-purse" role="status" aria-label="${en?`Your purse: ${coins(view.coins)}`:`בארנק ${toYou('שלכם','שלך')}: ${coins(view.coins)}`}"><img src="./assets/bar/leather-coin-pouch.webp" alt=""><bdi>${view.coins}</bdi></span></header>
    <div class="bar-scene"><button class="bar-keeper" data-ask-keeper aria-label="${en?`Ask ${KEEPER.name.en}`:`לשאול את ${KEEPER.name.he}`}"><img src="${KEEPER.art(view.keeper.face)}" alt="" draggable="false"></button>${guest}
      ${view.keeper.text?`<p class="bar-speech" role="status"><b>${KEEPER.name[k]}</b>${view.keeper.text}</p>`:''}</div>
    <div class="bar-counter" role="group" aria-label="${en?'On the counter':'על הדלפק'}">${cups}</div>
    <div class="order-slip"><div class="order-body">${slip}</div></div>
  </section>`;
}
