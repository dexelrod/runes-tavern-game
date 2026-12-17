// Learning at the table: the first time something comes up on your own turn, a
// slip of paper explains that one thing, in one line, while you can act on it.
// Each lesson is shown for one turn and never again. Public table state only.
import { TYPES } from '../game-engine/cards.js';
import { formOf, toYou } from '../identity/address.js';
import { crossbowAwaitsPickup, currentPlayer, getLegalCards, topCard } from '../game-engine/engine.js';

const CARD_LESSONS=Object.freeze({
  [TYPES.STOP]:{en:'Your Shield makes the next player miss a turn.',he:{neutral:'המגן שלכם גורם לשחקן הבא להפסיד תור.',masculine:'המגן שלך גורם לשחקן הבא להפסיד תור.',feminine:'המגן שלך גורם לשחקן הבא להפסיד תור.'},duelEn:'Your Shield blocks your opponent, so you play again.',duelHe:{neutral:'המגן חוסם את היריב, ואתם משחקים שוב.',masculine:'המגן חוסם את היריב, ואתה משחק שוב.',feminine:'המגן חוסם את היריב, ואת משחקת שוב.'}},
  [TYPES.PLUS2]:{en:'Your Curse makes the next player draw 2, unless they answer with a Curse or a King.',he:'הקללה מחייבת את השחקן הבא למשוך 2, אלא אם יענה בקללה או במלך.'},
  [TYPES.REVERSE]:{en:'Turnabout reverses the order of play.',he:'שינוי כיוון הופך את סדר המשחק.',duelEn:'Turnabout changes nothing between two players. It is simply a card to lose.',duelHe:'בין שני שחקנים שינוי כיוון לא משנה דבר. הוא פשוט עוד קלף להיפטר ממנו.'},
  [TYPES.PLUS]:{en:'Quickstep lets you play one more card. It can’t be your last.',he:'צעד זריז מאפשר לשחק קלף נוסף. הוא לא יכול להיות האחרון.'},
  [TYPES.TAKI]:{en:'The Crossbow lets you play every card of its colour in one turn.',he:'הקשת מאפשרת לשחק את כל הקלפים בצבע שלה בתור אחד.'},
  [TYPES.SUPER_TAKI]:{en:'The Runed Crossbow takes the colour on the table, then lets you play every card of it.',he:'הקשת הרונית מקבלת את הצבע שעל השולחן ומאפשרת לשחק את כל הקלפים בצבע הזה.'},
  [TYPES.CHANGE_COLOR]:{en:'A Rune goes on anything. You name the next colour.',he:{neutral:'רונה מתאימה לכל קלף. אתם בוחרים את הצבע הבא.',masculine:'רונה מתאימה לכל קלף. אתה בוחר את הצבע הבא.',feminine:'רונה מתאימה לכל קלף. את בוחרת את הצבע הבא.'}},
  [TYPES.KING]:{en:'The King goes on anything, cancels a Curse, and lets you play any card after it.',he:'המלך מתאים לכל קלף, מבטל קללה ומאפשר לשחק אחריו כל קלף.'}
});
const CARD_ORDER=[TYPES.STOP,TYPES.PLUS2,TYPES.TAKI,TYPES.PLUS,TYPES.CHANGE_COLOR,TYPES.REVERSE,TYPES.KING,TYPES.SUPER_TAKI];
export const LESSON_IDS=Object.freeze(['match','draw','curse','loaded','open','again','pardon',...CARD_ORDER.map(type=>`card-${type}`)]);

// What to teach on this turn, or null. `taught` lists the ids already seen;
// `colour(key)` names a colour in the player's language.
export function nextLesson(state,{taught=[],language='en',colour=key=>key}={}){
  if(!state||state.phase!=='playing'||state.awaitingColor||currentPlayer(state)?.id!=='p0')return null;
  const en=language!=='he',seen=new Set(taught),lesson=(id,enText,heText)=>seen.has(id)?null:{id,text:en?enText:formOf(heText)};
  const legal=getLegalCards(state,'p0'),duel=state.players.length===2;
  // Something is being asked of you right now: that always comes first, and
  // nothing unrelated is taught over it.
  if(state.activePenalty){
    const n=state.activePenalty.amount;
    return lesson('curse',legal.length?`You’re cursed. Pass it on with a Curse, cancel it with a King, or tap the deck and draw ${n}.`:`You’re cursed, and only a Curse or a King can answer. Tap the deck and draw ${n}.`,
      legal.length?`קיללו ${toYou('אתכם','אותך')}. אפשר להעביר הלאה עם קללה, לבטל עם מלך, או להקיש על החפיסה ולמשוך ${n}.`:toYou(`קיללו אתכם, ורק קללה או מלך יכולים לענות. הקישו על החפיסה ומשכו ${n}.`,`קיללו אותך, ורק קללה או מלך יכולים לענות. הקש על החפיסה ומשוך ${n}.`,`קיללו אותך, ורק קללה או מלך יכולים לענות. הקישי על החפיסה ומשכי ${n}.`));
  }
  if(state.taki?.open){
    const c=colour(state.taki.color);
    return crossbowAwaitsPickup(state)
      ?lesson('open',`The Crossbow was left loaded for you. Play all your ${c} cards, or draw.`,toYou(`השאירו לכם קשת דרוכה. שחקו את כל קלפי ה${c}, או משכו קלף.`,`השאירו לך קשת דרוכה. שחק את כל קלפי ה${c}, או משוך קלף.`,`השאירו לך קשת דרוכה. שחקי את כל קלפי ה${c}, או משכי קלף.`))
      :lesson('loaded',`Keep playing ${c} cards, then press Fire to end your turn.`,toYou(`המשיכו לשחק קלפי ${c}, ואז לחצו על ״לירות״ כדי לסיים את התור.`,`המשך לשחק קלפי ${c}, ואז לחץ על ״לירות״ כדי לסיים את התור.`,`המשיכי לשחק קלפי ${c}, ואז לחצי על ״לירות״ כדי לסיים את התור.`));
  }
  if(state.freePlay)return lesson('pardon','The King clears the table. Play any card you like.',toYou('המלך מנקה את השולחן. שחקו כל קלף שתרצו.','המלך מנקה את השולחן. שחק כל קלף שתרצה.','המלך מנקה את השולחן. שחקי כל קלף שתרצי.'));
  if(state.mustPlayAgain)return lesson('again','Quickstep: play one more card now, or draw if nothing fits.',toYou('צעד זריז: שחקו עכשיו קלף נוסף, או משכו אם שום דבר לא מתאים.','צעד זריז: שחק עכשיו קלף נוסף, או משוך אם שום דבר לא מתאים.','צעד זריז: שחקי עכשיו קלף נוסף, או משכי אם שום דבר לא מתאים.'));
  if(!legal.length&&state.luckyDraw)return lesson('draw','Nothing fits. Tap the deck to draw. If the card fits, it’s played at once.',`שום קלף לא מתאים. ${toYou('הקישו','הקש','הקישי')} על החפיסה כדי למשוך. אם הקלף מתאים, הוא משוחק מיד.`);
  if(!legal.length)return lesson('draw','Nothing fits. Tap the deck to draw a card and end your turn.',`שום קלף לא מתאים. ${toYou('הקישו','הקש','הקישי')} על החפיסה כדי למשוך קלף ולסיים את התור.`);
  const top=topCard(state),c=colour(state.activeColor||top.color);
  if(!seen.has('match'))return lesson('match',top.type===TYPES.NUMBER?`Play a ${c} card or any ${top.value}. The bright cards fit. First to empty their hand wins.`:`Play a ${c} card or a matching symbol. The bright cards fit. First to empty their hand wins.`,
    top.type===TYPES.NUMBER?`${toYou('שחקו','שחק','שחקי')} קלף ${c} או כל ${top.value}. הקלפים המוארים מתאימים. מי שמרוקן את היד ראשון מנצח.`:`${toYou('שחקו','שחק','שחקי')} קלף ${c} או סמל זהה. הקלפים המוארים מתאימים. מי שמרוקן את היד ראשון מנצח.`);
  for(const type of CARD_ORDER)if(!seen.has(`card-${type}`)&&legal.some(card=>card.type===type)){const t=CARD_LESSONS[type];return lesson(`card-${type}`,duel&&t.duelEn||t.en,duel&&t.duelHe||t.he);}
  return null;
}
