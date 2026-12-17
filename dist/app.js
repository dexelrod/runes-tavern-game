import { ACTIONS, crossbowAwaitsPickup, currentPlayer, getLegalCards, luckyDrawCard, topCard } from './game-engine/engine.js';
import { COLORS, TYPES } from './game-engine/cards.js';
import { VOICED_GUEST_KEYS, createDuelSession, createQuickSession, createTavernMatch, finishRound, restoreSession, standings, startNextRound } from './game-engine/match.js';
import { LocalGameTransport } from './platform/transport.js';
import { clearMatch as clearSavedMatch, feedback, hapticsSupported, loadMatch, loadSettings, saveMatch, saveSettings, tapFeedback } from './platform/storage.js';
import { applyPreset, effective, resetPreferences } from './platform/preferences.js';
import { SETTINGS_PAGES, settingsBody } from './ui/settings.js';
import { audioSystem } from './platform/audio.js';
import { chooseBotAction, chooseColor, lastBotDecision } from './game-ai/bot.js';
import { cardHTML, cardLabel, sigilHTML } from './ui/card.js';
import { runeSVG } from './ui/runes.js';
import { calculateHandLayout } from './ui/hand-layout.js';
import { keyHTML, keyLabel, keyNumber, keySpot, looksLikeComputer, spaceHTML, typing } from './ui/keys.js';
import { DUEL_OPPONENTS, duelSpriteStyle, getDuelOpponent, localizeDuelOpponent } from './duel/opponents.js';
import { AUTHORED_CHARACTERS, VOICED_OPPONENTS, authoredCharacter, resolveCharacterVoice } from './duel/characters.js';
import { debugMarkEdrinVoiceMissing, edrinEventFor } from './duel/edrin.js';
import { RAGNA_DOUBLE_LINES, debugMarkRagnaVoiceMissing, ragnaEventFor } from './duel/ragna.js';
import { debugMarkKeshVoiceMissing, keshDebugMissingVoices, keshDecisionIsMajor, keshEventFor, keshExpressionURL, keshTellFor, keshUnrecorded } from './duel/kesh.js';
import { allTavernVoices, createTavernDirector, recommendTavernCompany } from './duel/tavern-director.js';
import { eveningStory, storyLine, tableLead } from './game-engine/story.js';
import { PEOPLE, blankMemory, forgetLiving, loadLiving, rememberLine, rememberMatch, rememberPage, rememberWalkout, saveLiving } from './living/memory.js';
import { DRY, cheapest, itemOf } from './bar/catalog.js';
import { POT, accept, buy, clearTable, drinkUp, favouriteOf, loadPurse, noteHeard, payOut, priceOf, savePurse, tonight } from './bar/purse.js';
import { offer, rememberDrink, rememberReturn, returnsFavour } from './bar/company.js';
import { KEEPER, houseGift, keeperSays } from './bar/innkeeper.js';
import { headOf } from './bar/heads.js';
import { barHTML, glassHTML } from './ui/bar.js';
import { nextHand, observe, openTrack, summarise } from './living/observer.js';
import { createLivingDirector, homeGuest, homeLine, readOf } from './living/director.js';
import { bondWords, bookOf } from './living/book.js';
import { cleanName, freshName, inLine, slateLine, traitsOf } from './living/names.js';
import { CHANCE as LOOK_CHANCE, remarks, seen as seenAs } from './living/looks.js';
import { aboutProgress, codeBefore, gatherProgress, moveIn, readCode, writeCode } from './platform/progress.js';
import { importBody, progressPage } from './ui/progress.js';
import { AVATARS, avatarOf, avatarURL, cleanAvatar } from './identity/avatars.js';
import { addressed, cleanAddress, formOf, setAddress, toYou } from './identity/address.js';
import { PLACE_PAGES, belongingsHTML, faceCaption, faceCardHTML, homePlaceHTML, placeBody, signBody, yourPageHTML } from './ui/place.js';
import { farewell, greeting, hear, keep, quiet, sitDown, slipEntry, slipReplies, talkContext, tell, toldNotes, topicsFor, wordsOf } from './talk/engine.js';
import { REPUTATIONS, knownNames, nameInUse } from './talk/reputation.js';
import { slipTalkHTML, talkHTML, whoIsInHTML } from './ui/talk.js';
import { KEEPSAKES } from './living/lines.js';
import { nextLesson } from './ui/lessons.js';
import { drawEvening, shareEvening } from './ui/share-card.js';
import { duelEventFor } from './duel/authored-pack.js';
import { debugMarkVeyraVoiceMissing, veyraDebugMissingVoices, VEYRA_ENGLISH_ONLY } from './duel/veyra.js';
import { debugMarkGorvanVoiceMissing } from './duel/gorvan.js';
import { debugMarkBountyHunterVoiceMissing } from './duel/bounty-hunter.js';

const root=document.querySelector('#app');
// iOS home-screen web apps can leave the document scrolled (after rotation, the
// keyboard or a focus change), sliding the whole game up under the clock with a
// black band below. The page is position:fixed in CSS; if anything still moves it,
// put it straight back.
function pinPage(){if(scrollX||scrollY)scrollTo(0,0);if(document.scrollingElement&&(document.scrollingElement.scrollTop||document.scrollingElement.scrollLeft)){document.scrollingElement.scrollTop=0;document.scrollingElement.scrollLeft=0;}}
for(const type of ['scroll','resize','orientationchange','pageshow'])addEventListener(type,()=>{pinPage();setTimeout(pinPage,300);},{passive:true});
window.visualViewport?.addEventListener('resize',pinPage,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(pinPage,60);});
const APP_VERSION=new URL(import.meta.url).searchParams.get('v')||'dev';
// Player-facing order of the four colours: Burgundy, Forest, Gold, Slate.
const DISPLAY_COLORS=Object.freeze(['red','green','yellow','blue']);
// The four inks live in styles.css (:root, and .hc-cards for High Card Contrast).
const colorHex={red:'var(--red)',blue:'var(--blue)',green:'var(--green)',yellow:'var(--yellow)'};
let settings=loadSettings();setAddress(settings.addressForm);
let session=null,state=null,transport=null,view='home',sheet=null,hint='',selected=null;
// ── The Living Tavern (v121) ────────────────────────────────────────────────
// `tavernMemory` is everything the regulars remember (living/memory.js). The match in
// progress carries its own notes in session.living, so a reload loses nothing.
const livingStore=loadLiving(localStorage,{records:settings.duelRecords});
let tavernMemory=livingStore.memory,livingDirector=null,livingMoment=null,humanTurnSince=0,mood=null,moodTimer=null,forgetAsked=false;
const saveTavern=()=>{if(!livingStore.readOnly)saveLiving(tavernMemory);};
// What is really on right now: the player's switches, what each one depends on, and what the device asks for.
const calmQuery=matchMedia('(prefers-reduced-motion: reduce)'),contrastQuery=matchMedia('(prefers-contrast: more)');
for(const query of [calmQuery,contrastQuery])query.addEventListener?.('change',()=>{if(!motionLocked)render();});
const prefs=()=>effective(settings,{osMotion:calmQuery.matches,osContrast:contrastQuery.matches});
// With Character memory off the regulars look in a blank book. The real one stays on the shelf, untouched.
let closedBook=blankMemory();
const recall=()=>prefs().memory?tavernMemory:closedBook;
const livingVoice=()=>prefs().text; // these lines exist as words only
const personIds=match=>(match?.roster||[]).filter(p=>p.id!=='p0').map(p=>p.duelOpponentId||p.nameKey).filter(Boolean);
// The purse (bar/purse.js). Storage is the truth: each change starts from what is written there now,
// and counts only once the new state is written. Anything else leaves every coin where it was.
const purseStore=loadPurse(localStorage,{duels:Object.values(settings.duelRecords||{}).reduce((sum,record)=>sum+(record?.won||0),0),taverns:livingStore.memory.tavern.won});
let purse=purseStore.purse,bar=null;
if(purseStore.fresh)savePurse(purse);
function settle(change){
  if(purseStore.readOnly)return {ok:false,why:'unsaved'};
  const stored=loadPurse(localStorage),result=change(stored.fresh||stored.readOnly?purse:stored.purse);
  if(!result.ok){purse=result.purse;return result;}
  if(stored.readOnly||!savePurse(result.purse))return {ok:false,why:'unsaved'};
  purse=result.purse;return result;
}
// A hand is over: the glasses go down, and at the end of a match your points are coins.
function settleHand(){
  settle(now=>({ok:true,purse:drinkUp(now,personIds(session))}));if(session.phase!=='matchFinished')return;
  const won=session.championId==='p0',points=session.mode==='quick'?0:session.scores?.p0||0,pot=won?POT[session.mode]||0:0,paid=settle(now=>payOut(now,{id:`${session.mode}:${session.seed}`,coins:points+pot}));
  if(paid.ok)session.takings=points+pot;
  if(session.mode!=='quick'){const ranks=standings(session),margin=Math.abs((ranks[0]?.score||0)-(ranks[1]?.score||0)),rival=session.roster.find(p=>p.id===session.championId);
    settle(now=>({ok:true,purse:{...now,company:{ids:personIds(session),at:Date.now(),mode:session.mode,won,champion:won?'':rival?.duelOpponentId||rival?.nameKey||'',margin}}}));}
}
// Leaving an unfinished match for a new one: the company notices.
function clearMatch(){
  const saved=session&&view==='game'?session:loadMatch();
  if(saved&&['duel','tavern'].includes(saved.mode)&&saved.phase!=='matchFinished'&&((saved.results?.length||0)>0||(saved.game?.turn||0)>8)&&prefs().memory&&rememberWalkout(tavernMemory,{id:`${saved.mode}:${saved.seed}`,people:personIds(saved),at:Date.now()}))saveTavern();
  clearSavedMatch();
}
const isPaused=()=>view==='game'&&(Boolean(sheet)||document.hidden);
const isEnglish=()=>settings.language==='en';
const direction=()=>isEnglish()?'ltr':'rtl';
const colorNames={he:{red:'בורדו',blue:'צפחה',green:'יער',yellow:'זהב'},en:{red:'Burgundy',blue:'Slate',green:'Forest',yellow:'Gold'}};
const archetypeNames={he:{hunter:'הציידת',bard:'הפייטן',mercenary:'שכיר החרב',wanderer:'הנודד',scholar:'המלומד',mysterious:'הסוחר',traveler:'הנוסע'},en:{hunter:'The Hunter',bard:'The Bard',mercenary:'The Mercenary',wanderer:'The Wanderer',scholar:'The Scholar',mysterious:'The Trader',traveler:'The Traveler'}};
const playerNames={you:'You',ragna:'Ragna',edrin:'Edrin',veyra:'Veyra',gorvan:'Gorvan',bounty_hunter:'The\u00a0Bounty Hunter',ויירה:'Veyra',גורבן:'Gorvan','צייד הראשים':'The\u00a0Bounty Hunter',aila:'Aila',ron:'Ron',bran:'Bran',sela:'Sela',kesh:'Kesh',roderic:'Roderic',lio:'Lio',mograth:'Mograth',harrow:'Harrow',rusk:'Rusk',bramm:'Bramm',adren:'Adren',myra:'Myra',toren:'Toren',leva:'Leva',sig:'Sig',alva:'Alva',hal:'Hal',runa:'Runa',derik:'Derik',lucien:'Lucien',inigo:'Inigo',lydia:'Lydia',viren:'Viren',soren:'Soren',waylin:'Waylin',אתם:'You',איילה:'Aila',רון:'Ron',בראן:'Bran',אדרן:'Adren',מירא:'Myra',טורן:'Toren',ליבה:'Leva',סיג:'Sig',אלבה:'Alva',האל:'Hal',רונה:'Runa',דריק:'Derik',לוסיאן:'Lucien',איניגו:'Inigo',לידיה:'Lydia',וירן:'Viren',סורן:'Soren',ויילין:'Waylin'};
function colorName(color){return colorNames[settings.language]?.[color]||colorNames.he[color]||'';}
function colorRuneHTML(color,className='color-rune'){return runeSVG(color,className);}

function displayName(player){if(!player)return'';if(player.id==='p0')return isEnglish()?'You':toYou('אתם','אתה','את');if(!isEnglish())return player.name;const key=player.nameKey||player.duelOpponentId;return key?(playerNames[key]||localizeDuelOpponent(getDuelOpponent(key),'en')?.name||player.name):(playerNames[player.name]||player.name);}
// On a score sheet you are listed by name, if you gave one. Where it will not fit, you are "You".
const sheetName=player=>player?.id==='p0'&&settings.playerName||displayName(player);
const sheetFit=player=>player?.id==='p0'&&settings.playerName?` data-fit="${settings.playerName}|${displayName(player)}"`:nameFitAttr(playerKey(player));
function displayOpponent(opponent){return localizeDuelOpponent(opponent,settings.language);}
// v114: a name too long for its plate steps down to a shorter form instead of being cut off:
// "The Bounty Hunter" → "Bounty Hunter" → "Hunter" (Hebrew: "צייד הראשים" → "הצייד"). The full
// name stays wherever it fits; fitNames() picks the longest form that fits after every render
// and on resize. Screen readers always hear the full name (the seat's aria-label carries it).
const NAME_FORMS=Object.freeze({bounty_hunter:Object.freeze({en:Object.freeze(['The\u00a0Bounty Hunter','Bounty Hunter','Hunter']),he:Object.freeze(['צייד הראשים','הצייד'])})});
function nameFitAttr(key){const forms=NAME_FORMS[key]?.[isEnglish()?'en':'he'];return forms?` data-fit="${forms.join('|')}"`:'';}
const playerKey=player=>player?.id==='p0'?null:player?.nameKey||player?.duelOpponentId||null;
function fitNames(scope=root){
  for(const node of scope.querySelectorAll('[data-fit]')){
    const forms=node.dataset.fit.split('|');
    for(let i=0;i<forms.length;i++){if(node.textContent!==forms[i])node.textContent=forms[i];if(i===forms.length-1||node.scrollWidth<=node.clientWidth+1){node.classList.toggle('name-fit-short',i>0);break;}}
  }
}
function cardOptions(options={}){return {...options,language:settings.language};}
let botTimer=null,eventTimer=null,quipTimer=null,roundEndTimer=null,duelReactionTimer=null,duelIdleTimer=null,deckAudioTimer=null,characterSlowTimer=null,musicRestoreTimer=null,eventBanner=null,quip=null,duelReaction='idle',lastDuelReactionAt=0,lastLogLength=0,lastCounts={},lastHands={},lastQuipAt=0,takiRun=0,lastRenderedTopId=null,sessionEpoch=0,roundResultVisible=false,landingCards=new Map(),propRattled=new Set(),screenReaderLine='',captionLine='',characterCaptionLine='',characterCaptionLocale='en',blockAiUntil=0,motionLocked=false,pendingAction=null,deckSettling=false,characterController=null,characterExpression='01_default_smug',characterPreviousExpression='01_default_smug',characterExpressionTimer=null,characterSwapTimer=null,characterSequenceTimers=[],characterControllerFor=null,edrinConsideredTurn=null,pendingBotTurn=null;
const dialogueHe={
  hunter:{skip:['דילגו עליי. ברור.','ודווקא היה לי מהלך טוב.','טוב, אני אחכה.'],penalty:['זה הרבה קלפים.','זה יצא משליטה.','זה נהיה רציני.'],reverse:['חוזרים אחורה.','זה משנה את הסדר.'],last:['נשאר קלף אחד. זהירות.','זה עוד לא נגמר.'],king:['מלך. תזמון טוב.','טוב. זה משנה דברים.']},
  bard:{skip:['נו, באמת!','בדיוק עמדתי לעשות משהו חכם.'],penalty:['איי. זה המון.','זה הולך לכאוב.'],reverse:['ועוד פעם הכול מתהפך.','שינוי בתוכניות.'],last:['עכשיו זה נהיה מעניין.','קלף אחד! שמישהו יעשה משהו!'],king:['עם מלך לא מתווכחים.','בחירה אמיצה.']},
  mercenary:{skip:['אני אזכור את זה.','זה היה התור שלי.'],penalty:['איזו מכה.','מישהו עוד ירצה לנקום.'],reverse:['אז חוזרים אחורה.','אפשר להחליט על כיוון?'],last:['קלף אחד. אף אחד לא עוצר את זה?','זה לא טוב.'],king:['הלך מלך.','מלך. ברור.']},
  mysterious:{skip:['בסדר. אני יכול לחכות.','זה נרשם לחובה.'],penalty:['זה יוצא ביוקר.','מישהו ישלם על זה.'],reverse:['כיוון הפוך. בסדר.','עכשיו זה הולך הפוך.'],last:['קלף אחד. כדאי לשים לב.','זה כמעט סגור.'],king:['זה לא קלף זול.','מעניין.']},
  scholar:{skip:['חבל. היה לי רעיון.','זה מותר. לצערי.'],penalty:['זה מצטבר מהר.','זה מספר לא קטן.'],reverse:['תכננתי על הכיוון השני.','לא ציפיתי לזה.'],last:['נשאר רק קלף אחד.','כל כך קרוב.'],king:['רגע שנבחר היטב.','זה פותר את העניין.']}
};
const dialogueEn={
  hunter:{skip:['Skipped. Of course.','I had a good card, too.','I’ll wait, then.'],penalty:['That’s a lot of cards.','That got out of hand.','It’s getting serious.'],reverse:['Back the other way.','That changes the order.'],last:['One card left. Careful.','It isn’t over yet.'],king:['A King. Good timing.','Well. That changes things.']},
  bard:{skip:['Oh, come on!','I was just about to do something clever.'],penalty:['Ouch. That’s a lot.','That’s going to hurt.'],reverse:['And round we go again.','Change of plans.'],last:['Now it’s getting interesting.','One card left! Somebody do something!'],king:['You can’t argue with a King.','Bold choice.']},
  mercenary:{skip:['I’ll remember that.','That was my turn.'],penalty:['That’s a nasty one.','Somebody’s going to want revenge.'],reverse:['Back the other way, then.','Make up your minds.'],last:['One card left. Is nobody stopping this?','That’s not good.'],king:['There goes a King.','A King. Figures.']},
  mysterious:{skip:['Fine. I can wait.','You’ll owe me for that.'],penalty:['That’s an expensive one.','Somebody’s paying for that.'],reverse:['Other direction. Fine.','Now it goes the other way.'],last:['One card. Keep an eye on that.','That’s nearly settled.'],king:['Those don’t come cheap.','Interesting.']},
  scholar:{skip:['A pity. I had an idea.','That is allowed. Unfortunately.'],penalty:['Those do add up.','That is quite a number.'],reverse:['I had planned for the other direction.','I did not expect that.'],last:['Only one card left.','So close.'],king:['A well-chosen moment.','That solves that.']}
};
const tavernBanterHe=['יפה.','לא רע.','באמת?','כמובן.','ידעתי.','נו באמת.','זה היה אישי.','טעות.','בחירה מפוקפקת.','זה היה מזל.','עוד לא סיימתי.','זה היה הכרחי?','הגיע הזמן לעוד משקה.','הקלפים האלה לא אוהבים אותי.','מרשים. מעצבן, אבל מרשים.','רק רגע.','יש לי תוכנית.','דווקא הייתה לי תוכנית.','בדיוק לפי התוכנית.'];
const tavernBanterEn=['Nicely done.','Not bad.','Really?','Of course.','I knew it.','Come on.','That was personal.','A mistake.','Questionable choice.','That was lucky.','I’m not done.','Was that necessary?','Time for another drink.','These cards don’t like me.','Impressive. Annoying, but impressive.','Give me a moment.','I’ve got a plan.','I did have a plan.','Exactly as planned.'];

function persist(){if(session){if(isAuthoredDuel()&&characterController)session.characterPersonality=characterController.snapshot();if(tavernGuests)session.tavernDirector=tavernGuests.director.snapshot();if(livingDirector&&session.living)session.living.director=livingDirector.snapshot();saveMatch(session);}}
function currentDuelOpponent(){return displayOpponent(getDuelOpponent(session?.opponentId||settings.duelOpponent));}
// One framework for every authored duel character (Bramm, Edrin): the pack in
// duel/characters.js says what differs; staging, bubbles and voice are shared.
const authoredPack=()=>session?.mode==='duel'?authoredCharacter(session.opponentId):null;
const isAuthoredDuel=()=>!!authoredPack();
const isBrammDuel=()=>authoredPack()?.id==='bramm';
const isEdrinDuel=()=>authoredPack()?.id==='edrin';
const isRagnaDuel=()=>authoredPack()?.id==='ragna';
const isKeshDuel=()=>authoredPack()?.id==='kesh';
// Data-driven packs (Veyra, Gorvan): one generic Duel dispatch, no per-character branch.
const isGenericDuel=()=>!!authoredPack()?.generic;
const isVeyraDuel=()=>authoredPack()?.id==='veyra';
const isGorvanDuel=()=>authoredPack()?.id==='gorvan';
// Voiced guests at a Tavern table (duel/tavern-director.js): their seats and faces,
// and ONE table-wide director deciding whether anybody speaks. Null when no guest sits.
let tavernGuests=null,tavernIdleTimer=null;
// v105: the ordinary regulars' table chatter after a plain card (was 0.1).
const TABLE_BANTER_CHANCE=.18;
// v105: when a Shield skips you, a seal slams down over your hand for a moment ("Blocked").
// Re-renders rebuild the DOM, so the animation is resumed from its start time, not restarted.
const SHIELD_BLOCK_MS=1700;
let shieldBlock=null,shieldBlockTimer=null;
function startShieldBlock(by){clearTimeout(shieldBlockTimer);shieldBlock={by:by||null,at:performance.now()};const epoch=sessionEpoch;shieldBlockTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;shieldBlock=null;if(view==='game'&&!motionLocked)render();},motionReduced()?1200:SHIELD_BLOCK_MS);}
function shieldBlockHTML(){
  if(!shieldBlock)return'';const elapsed=performance.now()-shieldBlock.at;if(elapsed>SHIELD_BLOCK_MS+50)return'';
  const en=isEnglish(),by=state.players.find(p=>p.id===shieldBlock.by),name=by&&by.id!=='p0'?displayName(by):'';
  const title=en?'Blocked':toYou('נחסמתם','נחסמת'),sub=name?(en?`${name}’s Shield`:`המגן של ${name}`):(en?'Shield':'מגן');
  return `<div class="shield-block" aria-hidden="true"><span class="shield-block-seal"></span><span class="shield-block-label"><b>${title}</b><small>${sub}</small></span></div>`;
}
// How long a written line stays up: time to notice it, then time to read it.
const readingTime=text=>Math.max(2100,1100+text.length*58);
function livingWords(reaction){const locale=settings.language==='he'?'he':'en',caption=reaction.captions[locale];return {...reaction,locale,caption,voice:null,duration:readingTime(caption)};}
const livingReaction=line=>({id:`living_${line.id}`,category:'living',voice:null,caption:line.captions.en,captions:line.captions,expression:line.face,priority:'HIGH',duration:readingTime(line.captions.en)});
// One floor for everybody: these words wait for the recorded voices, and the voices wait for them.
const floorTaken=()=>!!audioSystem.voiceSource||!!characterSpeaking||!!tavernGuests&&(tavernGuests.speaking||Date.now()<(tavernGuests.quietUntil||0)||!!tavernGuests.seats[quip?.player]);
function sayLiving(lines){
  if(!lines?.length||!livingVoice()||view!=='game'||isPaused())return false;
  saveTavern();
  if(tavernGuests){if(guestsMuted())return false;return performGuestLines(lines.map(line=>({seat:guestSeatOf(line.guest),guest:line.guest,voice:null,reaction:livingReaction(line),...(line.pause?{pause:line.pause}:{})})),{hush:4000});}
  const line=lines[0];
  if(isAuthoredDuel()){performCharacterReaction(livingReaction(line));return true;}
  const caption=line.captions[settings.language==='he'?'he':'en'];setDuelReaction(['pleased','annoyed','surprised','drink'].includes(line.face)?line.face:'pleased');showQuip('p1',caption,true);clearTimeout(quipTimer);const epoch=sessionEpoch;quipTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;quip=null;render();},readingTime(caption));return true;
}
const companyIds=()=>session?.mode==='duel'?[session.opponentId]:tavernGuests?Object.values(tavernGuests.seats).map(seat=>seat.id):[];
function livingGreet(){
  if(!livingDirector||!livingVoice()||floorTaken())return false;
  // An immediate rematch needs no second welcome most of the time.
  const last=session.mode==='duel'?recall().people[session.opponentId]?.lastAt||0:0;if(Date.now()-last<240000&&!livingDirector.hasNews(companyIds())&&Math.random()<.6)return false;
  return sayLiving(livingDirector.greet(companyIds()));
}
// Across a Duel table the recorded introduction always comes first; what they remember of you follows it.
function greetWhenQuiet(deadline=activeNow()+9000){
  const epoch=sessionEpoch;characterSequenceTimers.push(setTimeout(()=>{if(epoch!==sessionEpoch||session?.phase!=='round'||activeNow()>deadline)return;if(isPaused()||floorTaken()||motionLocked)greetWhenQuiet(deadline);else livingGreet();},motionReduced()?250:700));
}
function livingScene(){
  if(!livingDirector||!tavernGuests||!livingVoice()||!prefs().banter||guestsMuted()||isPaused()||session.phase!=='round'||floorTaken()||state.players.some(p=>p.hand.length<=2))return false;
  return sayLiving(livingDirector.scene(companyIds()));
}
// The strongest thing that just happened: the room answers, and perhaps somebody does.
function stageMoment(){
  const event=livingMoment;livingMoment=null;if(!event||!livingDirector||!prefs().reactions)return false;
  if(event.w>=3&&prefs().lighting)setMood('flare');
  if(!livingVoice())return false;
  const seats=session.mode==='duel'?{p1:session.opponentId}:tavernGuests?Object.fromEntries(Object.entries(tavernGuests.seats).map(([seat,guest])=>[seat,guest.id])):{};
  return sayLiving(livingDirector.moment(event,seats,{quietTable:!floorTaken()}));
}
const MOOD_MS=2600;
function setMood(kind){mood={kind,at:performance.now()};clearTimeout(moodTimer);const epoch=sessionEpoch;moodTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;mood=null;if(view==='game'&&!motionLocked)render();},MOOD_MS);}
// The match is over: it is written down once, before anyone speaks, and the slip gets its parting word.
function closeEvening(){
  if(session.phase!=='matchFinished'||!session.living||session.living.closing)return;
  try{
    const on=prefs(),summary=summarise(session,session.living.track,{memory:recall()});if(!summary)return;
    const change=on.memory?rememberMatch(tavernMemory,summary,{keepsakes:on.keepsakes}):{keepsakes:[]};
    // Without relationships nobody mentions a first win or a streak: tonight is all there is to talk about.
    const told=on.relationships?summary:{...summary,pages:summary.pages.filter(page=>!['first_win','streak_broken','streak_ended'].includes(page.k))};
    const parting=livingDirector&&on.text?livingDirector.parting(companyIds(),told,{champion:summary.champion}):null;
    // Something to say back, to whoever beat you or whom you beat.
    const replies=parting&&(summary.won||summary.champion===parting.guest)?slipReplies(recall(),parting.guest,summary.won):null;if(replies)rememberLine(recall(),replies);
    session.living.closing={parting,keepsakes:change.keepsakes,...(replies?{replies,picked:null}:{})};saveTavern();
  }catch(error){console.error('The evening could not be written down',error);session.living.closing={parting:null,keepsakes:[]};}
}
const personName=id=>displayOpponent(getDuelOpponent(id)).name.replace('\u00a0',' ');
function partingHTML(){
  const closing=session.living?.closing;if(!closing)return'';const en=isEnglish(),he=!en,parts=[];
  // Answering is folded away behind one word, so the way to the next match never moves.
  if(closing.parting&&prefs().text){
    const k=he?'he':'en',entry=slipEntry(closing.replies),picked=closing.picked??null,name=personName(closing.parting.guest);
    parts.push(slipTalkHTML({en,name,line:closing.parting.captions[k],replies:entry?.replies.map(one=>he?addressed(one.say.he):one.say.en)||[],open:!!entry&&answering&&picked===null,picked,answer:picked===null?'':he?addressed(entry.replies[picked].beats[0].he):entry.replies[picked].beats[0].en}));
  }
  for(const id of prefs().keepsakes?closing.keepsakes||[]:[])parts.push(`<p class="keepsake-note"><img src="./assets/props/${KEEPSAKES[id].art}" alt=""><span><b>${KEEPSAKES[id].name[he?'he':'en']}</b>${he?addressed(KEEPSAKES[id].why.he):KEEPSAKES[id].why.en}</span></p>`);
  return parts.length?`<div class="closing-words">${parts.join('')}</div>`:'';
}
// v119: learning at the table. `lessonShown` is the slip on the table now; acting on it files it away.
let lessonShown=null;
function lessonHTML(){
  lessonShown=settings.tableLessons&&!hint&&!sheet&&!roundCall&&session?.phase==='round'?nextLesson(state,{taught:settings.lessonsTaught,language:settings.language,colour:colorName}):null;
  return lessonShown?`<div class="table-lesson" role="note" aria-live="polite">${lessonShown.text}</div>`:'';
}
function fileLesson(action){
  // A loaded Crossbow keeps its slip until it is fired.
  if(!lessonShown||action.playerId!=='p0'||(lessonShown.id==='loaded'&&action.type===ACTIONS.PLAY))return;
  settings.lessonsTaught=[...new Set([...(settings.lessonsTaught||[]),lessonShown.id])];lessonShown=null;saveSettings(settings);
}
// v119: the last hand of a match is called across the table, with the score that is at stake.
const ROUND_CALL_MS=2800;
let roundCall=null,roundCallTimer=null;
const isLastRound=()=>session?.mode!=='quick'&&(session?.suddenDeath||session?.round===session?.totalRounds);
function callLastRound(){
  clearTimeout(roundCallTimer);roundCall=null;if(!isLastRound()||!prefs().reactions)return;
  roundCall={at:performance.now()};blockAiUntil=Math.max(blockAiUntil,Date.now()+2300);const epoch=sessionEpoch;
  roundCallTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;roundCall=null;if(view==='game'&&!motionLocked)render();},ROUND_CALL_MS);
}
function roundCallHTML(){
  if(!roundCall||view!=='game')return'';const elapsed=performance.now()-roundCall.at;if(elapsed>ROUND_CALL_MS)return'';
  const en=isEnglish(),lead=tableLead(session),leader=session.roster.find(p=>p.id===lead.playerId);
  const title=session.suddenDeath?(en?'One deciding hand':'יד מכרעת'):(en?'Last round':'סיבוב אחרון');
  const sub=lead.tied?(en?'Level at the top':'שוויון בצמרת'):lead.playerId==='p0'?(en?`You lead by ${lead.margin}`:`אתם מובילים ב־${lead.margin}`):(en?`${displayName(leader)} leads by ${lead.margin}`:`${displayName(leader)} ${isFeminine(leader)?'מובילה':'מוביל'} ב־${lead.margin}`);
  return `<div class="round-call" style="--rc-t:${-Math.round(elapsed)}ms" role="status"><b>${title}</b><span>${sub}</span></div>`;
}
const isVoicedGuest=player=>!!player&&VOICED_GUEST_KEYS.includes(player.nameKey);
const guestSeatOf=id=>tavernGuests?Object.keys(tavernGuests.seats).find(seat=>tavernGuests.seats[seat].id===id)||null:null;
const guestsMuted=()=>{const on=prefs();return settings.tavernGuestMode==='off'||!on.voice&&!on.text;};
// How one line reaches the player: heard, read, both, or only seen on a face. A recording plays when voices
// are on (with its words if captions are); without one, the words are shown when written dialogue is on.
function staged(line){
  const on=prefs(),heard=!!line.voice&&on.voice;
  return {...line,voice:heard?line.voice:null,shown:heard?on.captions:on.text&&!!line.caption,duration:heard||!line.caption?line.duration:Math.max(line.duration||0,readingTime(line.caption))};
}

// The rune-stone tell is decided together with his real decision, before he plays.
// `keshTellPending`: he consulted the stone before his last move and the table has
// not answered yet. `keshPenaltyOnHuman`: the player faced a Curse when they acted.
let keshPlan=null,keshTellPending=false,keshPenaltyOnHuman=false;
const keshTellMemory={turnsSince:99,thisRound:0,toldThisRound:false};
function resetKeshTellMemory(round=false){keshPlan=null;keshTellPending=false;keshPenaltyOnHuman=false;keshTellMemory.thisRound=0;keshTellMemory.toldThisRound=false;if(!round)keshTellMemory.turnsSince=99;}
const keshSeatId=()=>isKeshDuel()?'p1':guestSeatOf('kesh');
const gorvanSeatId=()=>isGorvanDuel()?'p1':guestSeatOf('gorvan');
// Whether a Curse was waiting when the last update began (a King that follows breaks it).
let tablePenaltyBefore=false,penaltyOnHumanBefore=false;
// Gorvan's sound accents: when each last played, so none ever repeats or stacks.
const gorvanSfx={curseAt:-Infinity,accentHand:-1,pulseAt:-Infinity,pulsed:new Set(),entranceAt:-Infinity,tavernEntrance:false};
// Ragna owns a mistake only when her own planner knowingly took a second-best card.
let ragnaSlip=false,ragnaStakesRaised=false;
// Gameplay time only: paused sheets and a hidden tab never count as "quiet".
let activeClockTotal=0,activeClockSince=null;
const activeNow=()=>activeClockTotal+(activeClockSince===null?0:performance.now()-activeClockSince);
function runActiveClock(on){if(on&&activeClockSince===null)activeClockSince=performance.now();else if(!on&&activeClockSince!==null){activeClockTotal+=performance.now()-activeClockSince;activeClockSince=null;}}
let characterSpeaking=null;
function clearCharacterTimers(){clearTimeout(characterExpressionTimer);clearTimeout(characterSwapTimer);clearTimeout(characterSlowTimer);for(const timer of characterSequenceTimers)clearTimeout(timer);characterSequenceTimers=[];characterCaptionLine='';characterSpeaking=null;}
function restingExpression(pack=authoredPack()){return characterController?.defaultExpression()||pack?.defaultExpression||'01_default_smug';}
function setCharacterExpression(expression,duration=0){const pack=authoredPack();if(!pack)return;if(!pack.expressions.includes(expression))expression=restingExpression(pack);characterPreviousExpression=characterExpression;characterExpression=expression;clearTimeout(characterExpressionTimer);clearTimeout(characterSwapTimer);render();characterSwapTimer=setTimeout(()=>{characterPreviousExpression=characterExpression;root.querySelector('.character-art-stage.character-table')?.classList.remove('is-changing');},motionReduced()?0:150);if(duration>0){const epoch=sessionEpoch;characterExpressionTimer=setTimeout(()=>{if(epoch!==sessionEpoch||!characterController||characterSpeaking)return;characterPreviousExpression=characterExpression;characterExpression=restingExpression();characterCaptionLine='';render();},motionReduced()?Math.min(duration,900):duration);}}
// Shared performance order: localized transcript → mapped expression → voice →
// bubble → hold through the line → hide bubble → settle back to baseline.
function performCharacterReaction(reaction,{voiceDelay=0}={}){
  const pack=authoredPack();if(!reaction||!pack)return null;
  // A result line owns the stage: nothing lesser replaces its face or bubble, and
  // a gameplay line still waiting on its lead beat is dropped once the hand is over.
  if(reaction.priority!=='CRITICAL'&&(characterSpeaking?.priority==='CRITICAL'||session?.phase!=='round'))return null;
  const localized=staged(reaction.category==='living'?livingWords(reaction):pack.resolveReaction(reaction,settings.language));
  // Nothing to hear and nothing to read: the face still answers, then rests (a result keeps its face).
  if(!localized.voice&&!localized.shown){setCharacterExpression(localized.expression,localized.category==='result'?0:1700);return localized;}
  setCharacterExpression(localized.expression);characterCaptionLine=localized.shown?localized.caption:'';characterCaptionLocale=localized.locale;characterSpeaking=localized.caption||localized.voice?{priority:localized.priority,id:localized.id}:null;const speaking=characterSpeaking;render();
  // A result line is a moment: the character leans in over the table rail for a beat.
  if(localized.category==='result'&&!motionReduced()&&prefs().faces){const stage=root.querySelector('.character-art-stage.character-table');if(stage)stage.animate([{transform:'none'},{transform:'translateY(-1.8%) scale(1.008)',offset:.35},{transform:'translateY(-1.8%) scale(1.008)',offset:.7},{transform:'none'}],{duration:2400,easing:'ease-in-out'});}
  const epoch=sessionEpoch,finish=()=>{if(epoch!==sessionEpoch)return;const timer=setTimeout(()=>{if(epoch!==sessionEpoch)return;
    // Another line (a result) has taken the stage since: it owns the face and the bubble now.
    if(speaking&&characterSpeaking!==speaking)return;characterSpeaking=null;if(!pack.holdsExpression(characterController)){characterPreviousExpression=characterExpression;characterExpression=restingExpression(pack);}characterCaptionLine='';render();},motionReduced()?180:650);characterSequenceTimers.push(timer);if(localized.followUp)scheduleFollowUp(localized.followUp,epoch);},play=()=>{if(epoch!==sessionEpoch||!isAuthoredDuel())return;if(localized.voice){void speakCharacterVoice(localized,{locked:localized.category==='result',onEnded:finish}).then(node=>{if(!node){if(prefs().text&&characterSpeaking===speaking){characterCaptionLine=localized.caption||'';render();}const timer=setTimeout(finish,localized.duration||2400);characterSequenceTimers.push(timer);}});}else{const timer=setTimeout(finish,localized.duration||1800);characterSequenceTimers.push(timer);}render();};
  if(voiceDelay){const timer=setTimeout(play,motionReduced()?80:voiceDelay);characterSequenceTimers.push(timer);}else play();
  return localized;
}
// The one in-game voice path for every authored character, at a Duel or a Tavern
// table: Web Audio game sound, never a media element (no Now Playing, no takeover).
function speakCharacterVoice(localized,{locked=false,onEnded=null}={}){audioSystem.setSettings(settings);return audioSystem.playVoice(localized.voice,{locale:localized.locale,priority:localized.priority,locked,onEnded});}
// A two-beat authored gag (Ragna: "QUIET! THERE'S A GAME ON!" … "Thank you.") is one
// performance, not two triggers: the callback skips cooldowns but never talks over anyone.
function scheduleFollowUp(followUp,epoch){const timer=setTimeout(()=>{if(epoch!==sessionEpoch||view!=='game'||isPaused()||session?.phase!=='round'||characterSpeaking||audioSystem.voiceSource||!characterController)return;const next=characterController.force(followUp.id);if(next)performCharacterReaction(next);},(motionReduced()?200:650)+(followUp.delay||0));characterSequenceTimers.push(timer);}
const VOICE_RANK=Object.freeze({LOW:1,MEDIUM:2,HIGH:3,CRITICAL:4});
function runCharacter(trigger,context={},force=false){
  const pack=authoredPack();if(view!=='game'||isPaused()||!pack||!characterController)return null;
  const busyRank=Math.max(audioSystem.voiceSource?audioSystem.voicePriority:0,characterSpeaking?VOICE_RANK[characterSpeaking.priority]||1:0);
  const visual=characterController.observe(trigger,context);
  // A face may react silently, but never over a line that is still being spoken.
  if(visual&&!characterSpeaking)setCharacterExpression(visual.expression,visual.duration);
  const reaction=characterController.react(trigger,{...context,locale:settings.language,busyRank},force);if(!reaction)return visual;
  settings.characterRecentVoices={...(settings.characterRecentVoices||{}),[pack.id]:characterController.snapshot().recentVoices};if(pack.id==='bramm')settings.brammRecentVoices=settings.characterRecentVoices.bramm;saveSettings(settings);
  // A result never cuts a line off mid-word: it waits for the voice to finish (a moment at most).
  if(reaction.category==='result'&&audioSystem.voiceSource&&audioSystem.voicePriority<VOICE_RANK.CRITICAL){const epoch=sessionEpoch,started=performance.now(),wait=()=>{if(epoch!==sessionEpoch)return;if(audioSystem.voiceSource&&performance.now()-started<2600){const timer=setTimeout(wait,120);characterSequenceTimers.push(timer);return;}performCharacterReaction(reaction);};wait();return reaction;}
  const lead=pack.lead(trigger,reaction);
  if(lead?.delay){if(lead.expression&&(!characterSpeaking||reaction.priority==='CRITICAL'))setCharacterExpression(lead.expression,lead.hold||0);const epoch=sessionEpoch,timer=setTimeout(()=>{if(epoch===sessionEpoch)performCharacterReaction(reaction);},motionReduced()?120:lead.delay);characterSequenceTimers.push(timer);return reaction;}
  return performCharacterReaction(reaction,{voiceDelay:lead?.voiceDelay||0});
}
function characterArtHTML(opponent,{context='table'}={}){const pack=authoredCharacter(opponent?.id);if(!pack)return `<i class="duel-sprite sheet-${opponent?.sheet||'a'}" style="${duelSpriteStyle(opponent,context==='table'&&prefs().faces?duelReaction:'idle')}"></i>`;if(context==='table'&&root.querySelector(`.character-art-stage.character-table[data-character="${pack.id}"]`))return '<span data-character-stage-placeholder></span>';const expression=context==='table'&&prefs().faces&&pack.expressions.includes(characterExpression)?characterExpression:pack.defaultExpression;return `<span class="character-art-stage character-${context} character-${pack.id}" data-character="${pack.id}"><img class="character-art character-art-current" src="${pack.expressionURL(expression)}" alt="" draggable="false" onerror="this.onerror=null;this.src='${pack.expressionURL(pack.defaultExpression)}'"></span>`;}
function syncCharacterStage(stage){const pack=authoredPack();if(!stage||!pack)return;const current=stage.querySelector('.character-art-current'),currentURL=pack.expressionURL(prefs().faces&&pack.expressions.includes(characterExpression)?characterExpression:pack.defaultExpression);
  // Only a new face fades in. The stage is re-inserted on every render, so an always-on animation would replay (and dim the figure) every turn.
  if(current&&current.src!==currentURL){current.src=currentURL;if(!motionReduced())current.animate([{opacity:.75},{opacity:1}],{duration:200,easing:'ease-out'});}stage.classList.remove('is-changing');}
function scheduleDuelIdle(){clearTimeout(duelIdleTimer);if(view!=='game'||isPaused()||session?.mode!=='duel'||session.phase!=='round')return;const opponent=currentDuelOpponent(),epoch=sessionEpoch;duelIdleTimer=setTimeout(()=>{if(epoch!==sessionEpoch||view!=='game'||isPaused()||session?.mode!=='duel'||session.phase!=='round'||eventBanner)return scheduleDuelIdle();const pack=authoredPack();if(pack){const cards=state.players.map(p=>p.hand.length),ahead=cards[1]<=cards[0],concerned=cards[0]===1,quiet=state.phase==='playing'&&!concerned&&!motionLocked&&!audioSystem.voiceSource&&!characterCaptionLine&&!characterSpeaking;let spoke=false;if(quiet)for(const [trigger,context] of pack.idleTriggers({ahead})){if(runCharacter(trigger,{...context,playerOnOneCard:concerned})?.voice||characterSpeaking){spoke=true;break;}}if(!spoke&&!characterSpeaking){const beat=pack.idleFallback(characterController,{ahead,concerned});if(beat)setCharacterExpression(beat.expression,motionReduced()?Math.min(1400,beat.duration):beat.duration);}}else setDuelReaction('drink',opponent.dialoguePools.drink.at(Math.floor(Math.random()*opponent.dialoguePools.drink.length)),true);scheduleDuelIdle();},opponent.idleFrequency+Math.random()*9000);}
function setDuelReaction(kind,text=null,force=false){if(session?.mode!=='duel'||isAuthoredDuel())return;const opponent=currentDuelOpponent(),weight=opponent.reactionWeights[kind]??1;if(!force&&(Date.now()-lastDuelReactionAt<4200||Math.random()>weight))return;lastDuelReactionAt=Date.now();duelReaction=kind;clearTimeout(duelReactionTimer);if(text)showQuip('p1',text,force);render();const epoch=sessionEpoch;duelReactionTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;duelReaction='idle';render();scheduleDuelIdle();},motionReduced()?350:1100+Math.random()*1200);}
function duelLine(kind){const pool=currentDuelOpponent().dialoguePools[kind]||[];return pool[Math.floor(Math.random()*pool.length)];}
function recordDuelResult(){if(session?.mode!=='duel'||session.phase!=='matchFinished'||session.recorded)return;const id=session.opponentId,record=settings.duelRecords?.[id]||{played:0,won:0};settings.duelRecords={...(settings.duelRecords||{}),[id]:{played:record.played+1,won:record.won+(session.championId==='p0'?1:0)}};session.recorded=true;saveSettings(settings);}
// What the regulars noticed about you leaves the table the moment Adaptive opponents is switched off.
function forgetReads(){for(const p of [...(session?.roster||[]),...(session?.game?.players||[]),...(state?.players||[])])delete p.read;}
function setSession(next){
  sessionEpoch++;answering=false;clearTimeout(eventTimer);clearTimeout(quipTimer);clearTimeout(roundEndTimer);clearTimeout(duelReactionTimer);clearTimeout(duelIdleTimer);clearCharacterTimers();audioSystem.stopVoice();
  quip=null;duelReaction='idle';captionLine='';roundResultVisible=next.phase!=='round';closedBook=blankMemory();session=next;if(!prefs().adaptive)forgetReads();state=session.game;ragnaSlip=false;
  const pack=authoredPack();
  setupTavernGuests();keshPlan=null;keshTellPending=false;livingMoment=null;mood=null;
  session.living={...(session.living||{}),track:session.living?.track||openTrack(state)};
  livingDirector=session.mode==='quick'?null:createLivingDirector({memory:recall,name:()=>settings.playerName,face:faceSeen,remembers:()=>prefs().memory,relationships:()=>prefs().relationships,clock:activeNow,colourName:colorName,initial:session.living.director||null});humanTurnSince=activeNow();
  if(pack){if(!characterController||characterControllerFor!==pack.id){characterController=pack.createController({initial:next.characterPersonality||next.brammPersonality||null,settings,now:pack.activeClock?activeNow:undefined});characterControllerFor=pack.id;}characterExpression=characterController.defaultExpression();characterPreviousExpression=characterExpression;}else{characterController=null;characterControllerFor=null;characterExpression='01_default_smug';characterPreviousExpression=characterExpression;}
  transport?.disconnect();transport=new LocalGameTransport(state);lastLogLength=state.log.length;lastCounts=Object.fromEntries(state.players.map(p=>[p.id,p.hand.length]));lastHands=Object.fromEntries(state.players.map(p=>[p.id,p.hand.map(card=>card.id)]));lastRenderedTopId=null;landingCards.clear();propRattled.clear();eventBanner=null;shieldBlock=null;clearTimeout(shieldBlockTimer);
  transport.subscribeToState((nextState,action)=>{
    const before=state;state=nextState;session.game=nextState;
    if(action.type!=='init')try{const seen=observe(session.living.track,before,nextState,{thinkMs:activeNow()-humanTurnSince});session.living.track=seen.track;livingMoment=seen.moments.toSorted((a,b)=>b.w-a.w)[0]||null;humanTurnSince=activeNow();}catch(error){livingMoment=null;console.error('The tavern missed a moment',error);}
    try{onState(action);}catch(error){console.error('Non-blocking game presentation error',error);screenReaderLine='';captionLine='';}
    if(nextState.phase==='finished'&&session.phase==='round'){
      session=finishRound(session);closeEvening();settleHand();const opponentWon=session.results.at(-1)?.winnerId==='p1',finalDuel=session.mode==='duel'&&session.phase==='matchFinished';
      // An authored character speaks exactly one result line, chosen from the real match state:
      // round win / round loss while the match continues, match win / match loss at the end.
      if(isBrammDuel()&&finalDuel){
        const humanScore=session.scores?.p0||0,brammScore=session.scores?.p1||0,spread=Math.abs(brammScore-humanScore),snapshot=characterController.snapshot();
        if(opponentWon)runCharacter('win',{close:spread<=3,crushing:spread>=12,wasBehind:snapshot.flags.bramm_was_previously_behind,survivedOneCard:snapshot.flags.bramm_survived_one_card_scare},true);
        else runCharacter('match_loss',{},true);
      }else if(isBrammDuel())runCharacter(opponentWon?'round_win':'round_loss',{},true);
      else if(isEdrinDuel())runCharacter(finalDuel?(opponentWon?'match_win':'match_loss'):(opponentWon?'round_win':'round_loss'),{},true);
      else if(isRagnaDuel()){
        // Ragna: the match result replaces the round result, never both. "That's it?" leans on easy wins.
        const points=session.results.at(-1)?.points||0,spread=Math.abs((session.scores?.p1||0)-(session.scores?.p0||0));
        runCharacter(finalDuel?(opponentWon?'match_win':'match_loss'):(opponentWon?'round_win':'round_loss'),finalDuel?{close:spread<=6}:{easy:opponentWon&&points>=8,close:!opponentWon&&points<=2},true);
      }
      else if(isKeshDuel()){
        // Kesh: one result line, round or match, never both. "I misread that one." is earned by a hand where he consulted the stone.
        const points=session.results.at(-1)?.points||0,spread=Math.abs((session.scores?.p1||0)-(session.scores?.p0||0));
        runCharacter(finalDuel?(opponentWon?'match_win':'match_loss'):(opponentWon?'round_win':'round_loss'),{close:finalDuel?spread<=6:points<=3,told:keshTellMemory.toldThisRound},true);
      }
      else if(isGenericDuel()){
        // Veyra, Gorvan: at most one result line, round or match, never both, from the real match state.
        // v111: a pack may let a round result pass with only its result face (Veyra); a match result always speaks.
        const points=session.results.at(-1)?.points||0,spread=Math.abs((session.scores?.p1||0)-(session.scores?.p0||0)),lead=(session.scores?.p1||0)>(session.scores?.p0||0);
        const trigger=finalDuel?(opponentWon?'match_win':'match_loss'):(opponentWon?'round_win':'round_loss'),pack=authoredPack();
        if(resultSpeaks(pack,trigger))runCharacter(trigger,{close:finalDuel?spread<=6:points<=3,lead},true);
        else{characterController.setState('result');setCharacterExpression(pack.resultFaces?.[trigger]||restingExpression(pack));}
      }
      else if(session.mode==='duel'){setDuelReaction(opponentWon?'pleased':'annoyed',duelLine(opponentWon?'pleased':'annoyed'),true);}
      else if(session.mode==='tavern'&&tavernGuests){const result=session.results.at(-1);tavernEvent(session.phase==='matchFinished'?'match_end':'round_end',session.phase==='matchFinished'?{champion:session.championId}:{winner:result?.winnerId});}
      roundResultVisible=false;const epoch=sessionEpoch,authoredBeat=isAuthoredDuel()&&finalDuel?authoredPack().finalResultBeat:0;
      audioSystem.duckMusic(.08,240);
      roundEndTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;revealRoundResult();},motionReduced()?(authoredBeat?900:120):(authoredBeat||1050));
    }
    noteKeshTable();persist();render();scheduleGame();
  });scheduleDuelIdle();
}
let coinsAnimatedFor=-1;
// Your winnings go into the purse once the fanfare, or the lack of one, is over.
function revealRoundResult(){roundResultVisible=true;if(session.phase==='matchFinished'&&session.takings>0){hushBar();barCue('barPurseFill',session.championId==='p0'||session.mode==='quick'?2300:1700);}recordDuelResult();feedback('round',settings);persist();render();}
function startNextHand(){
  feedback('shuffle',settings);deckSettling=true;if(isAuthoredDuel())characterController?.beginRound();resetKeshTellMemory(true);gorvanSfx.pulsed.clear();
  const upcoming=startNextRound(session);if(upcoming.living)upcoming.living.track=nextHand(upcoming.living.track,upcoming.game);livingDirector?.beginHand();persist();upcoming.living={...upcoming.living,director:livingDirector?.snapshot()||null};setSession(upcoming);blockAiUntil=Date.now()+1300;callLastRound();if(tavernGuests){tavernGuests.director.beginRound();for(const seat of Object.keys(tavernGuests.seats))setGuestFace(seat,null);
    // v109: a new hand is a natural moment for a word or a longer conversation (the game does not wait for it).
    const epoch=sessionEpoch,timer=setTimeout(()=>{if(epoch===sessionEpoch&&!isPaused()&&!livingScene())tavernEvent('round_start',{});},motionReduced()?400:1500);characterSequenceTimers.push(timer);}
  if(session.mode==='duel')setDuelReaction('drink',duelLine('drink'),true);
  if(settings.music)audioSystem.startMusic({newRound:true});
  const cup=purse.table.you;if(tonight(cup)&&cup.sips>0&&cup.sips<DRY){hushBar();barCue('barSip',3200);}
  render();beginDeckArrival();scheduleGame();
}
// Coins physically slide from every losing seat to the winner's pile, once per result.
function animateCoinsToWinner(){
  const result=session?.results.at(-1);if(!result||coinsAnimatedFor===session.results.length)return;coinsAnimatedFor=session.results.length;
  if(session.mode==='quick'||cardsRest()||!result.points)return;
  const target=[...root.querySelectorAll(`[data-score-anchor="${result.winnerId}"]`)].find(node=>node.offsetParent);if(!target)return;
  const to=target.getBoundingClientRect(),epoch=sessionEpoch;
  const sources=session.roster.filter(p=>p.id!==result.winnerId).map(p=>p.id==='p0'?root.querySelector('.hand-frame'):root.querySelector(`.seat[data-player-id="${p.id}"] .seat-plate`)).filter(Boolean);
  sources.forEach((source,seatIndex)=>{const from=source.getBoundingClientRect();for(let i=0;i<3;i++){const coin=document.createElement('i');coin.className='flying-coin';coin.setAttribute('aria-hidden','true');const sx=from.left+from.width/2+(i-1)*8,sy=from.top+from.height/2;Object.assign(coin.style,{left:`${sx}px`,top:`${sy}px`});document.body.append(coin);const dx=to.left+to.width/2-sx,dy=to.top+to.height/2-sy;coin.animate([{transform:'translate(-50%,-50%) scale(.9)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.12},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.8)`,opacity:1}],{duration:620,delay:seatIndex*110+i*70,easing:'cubic-bezier(.35,.05,.25,1)',fill:'both'}).finished.catch(()=>{}).finally(()=>coin.remove());}});
  const timer=setTimeout(()=>{if(epoch===sessionEpoch)feedback('coin',settings);},620+sources.length*110);characterSequenceTimers.push(timer);
}
function beginDeckArrival(){
  audioSystem.setSettings(settings);audioSystem.play('shuffle');clearTimeout(deckAudioTimer);
  deckAudioTimer=setTimeout(()=>{audioSystem.play('deckPutDown');deckSettling=false;root.querySelector('[data-draw-anchor]')?.classList.remove('deck-settling');},1050);
}
// Expressions decode before a character sits down, but a slow or failed asset never
// holds the table hostage: after a few seconds the match starts anyway and any
// missing face falls back to the character's default.
const preloadWithin=(promise,ms=5000)=>Promise.race([promise.catch(()=>null),new Promise(resolve=>setTimeout(resolve,ms))]);
// Voices warm in the background: the introductions first (the first line must never hitch), then
// the rest a few at a time, so a phone is not asked to fetch and decode fifty files at once.
async function warmVoices(names){const language=settings.language,first=names.filter(name=>/_intro_|_title_0/.test(name)),rest=names.filter(name=>!first.includes(name));await audioSystem.preloadVoice(language,first);for(let i=0;i<rest.length;i+=6){if(settings.language!==language)return;await audioSystem.preloadVoice(language,rest.slice(i,i+6));}}
async function startSession(mode='tavern',saved=null,{guests=null}={}){
  characterController=null;tavernGuests=null;resetKeshTellMemory();clearCharacterTimers();
  const fresh=()=>mode==='tavern'?createTavernMatch({seed:Date.now(),guestMode:settings.tavernGuestMode,guests}):mode==='duel'?createDuelSession({seed:Date.now(),opponent:getDuelOpponent(settings.duelOpponent),luckyDraw:settings.luckyDraw}):createQuickSession({playerCount:settings.playerCount,seed:Date.now()});
  let next;try{next=saved?restoreSession(saved):fresh();}catch{clearMatch();next=fresh();}
  // Regulars who know you bring what they have noticed to the table: two small leanings, fixed for the match.
  if(!saved&&next.roster&&prefs().adaptive)for(const group of [next.roster,next.game.players])for(const p of group){const read=p.id==='p0'?null:readOf(tavernMemory,p.duelOpponentId||p.nameKey);if(read)p.read=read;}
  // Expressions decode before the character sits down; voices warm in the background.
  if(next.mode==='duel'&&authoredCharacter(next.opponentId))await preloadWithin(authoredCharacter(next.opponentId).preload());
  // Voiced Tavern guests: faces decode before they sit down; their Tavern lines warm in the background.
  const tavernGuestIds=next.mode==='tavern'?[...new Set((next.roster||next.game?.players||[]).filter(isVoicedGuest).map(p=>p.nameKey))]:[];
  if(tavernGuestIds.length)await preloadWithin(Promise.all(tavernGuestIds.map(id=>AUTHORED_CHARACTERS[id].preload())));
  if(!saved)settle(now=>({ok:true,purse:clearTable(now,next.mode==='quick'?Object.keys(now.table.guests):personIds(next))}));
  setSession(next);if(!saved)blockAiUntil=Date.now()+1300;bar=null;
  view='game';sheet=null;eventBanner=null;audioSystem.setSettings(settings);if(settings.ambience)audioSystem.startAmbience();if(settings.music)audioSystem.startMusic({newRound:true});deckSettling=!saved;render();if(!saved)beginDeckArrival();runActiveClock(true);if(tavernGuestIds.length){void warmVoices(tavernGuestIds.flatMap(allTavernVoices));if(!saved){const epoch=sessionEpoch,timer=setTimeout(()=>{if(epoch===sessionEpoch&&!livingGreet())tavernEvent('intro',{});},motionReduced()?500:1900);characterSequenceTimers.push(timer);
  // Gorvan at a Tavern table: his presence cue once an app session, never at every table.
  if(tavernGuestIds.includes('gorvan')&&!gorvanSfx.tavernEntrance){gorvanSfx.tavernEntrance=true;audioSystem.play('gorvanEntrance',{delay:motionReduced()?150:1150,volume:.8});}}scheduleTavernIdle();}const pack=authoredPack();if(pack){void warmVoices(Object.keys(pack.voiceLibrary));
// Every new match against Bramm opens with his voiced introduction. Edrin says one
// line the first time you meet him; after that he may just glance up, or not.
if(!saved){const epoch=sessionEpoch,firstEncounter=!settings.charactersMet?.[pack.id];
  // Gorvan: one restrained presence cue as he sits down (not on a restore, not again on a quick rematch);
  // and on a later meeting, now and then, he corrects the house's "Lord" — a little more tiredly each time.
  const sting=pack.id==='gorvan'&&performance.now()-gorvanSfx.entranceAt>480000,titleStep=pack.id==='gorvan'&&!firstEncounter&&prefs().memory&&(settings.gorvanTitleStep||0)<4&&Math.random()<.35?(settings.gorvanTitleStep||0)+1:0;
  if(sting){gorvanSfx.entranceAt=performance.now();audioSystem.play('gorvanEntrance',{delay:motionReduced()?150:1100});}
  const timer=setTimeout(()=>{if(epoch!==sessionEpoch)return;if(isBrammDuel())runCharacter('intro',{},true);else{const spoken=runCharacter('intro',{firstEncounter,titleStep,raised:isRagnaDuel()&&ragnaStakesRaised},true);ragnaStakesRaised=false;settings.charactersMet={...(settings.charactersMet||{}),[pack.id]:true};if(titleStep&&String(spoken?.id||'').startsWith('title_'))settings.gorvanTitleStep=titleStep;saveSettings(settings);}greetWhenQuiet();},motionReduced()?350:pack.introDelay+(sting?900:0));characterSequenceTimers.push(timer);}}
  else if(next.mode==='duel'&&!saved){const epoch=sessionEpoch;characterSequenceTimers.push(setTimeout(()=>{if(epoch===sessionEpoch)livingGreet();},motionReduced()?400:1500));}
  scheduleGame();scheduleDuelIdle();
}
function commitAction(action){fileLesson(action);const beforeTurn=state?.turn,beforeTop=state?topCard(state)?.id:null;if(action.type===ACTIONS.DRAW&&action.playerId==='p0')blockAiUntil=Date.now()+500;try{transport.submitAction(action);selected=null;}catch(error){const advanced=!!state&&(state.turn!==beforeTurn||topCard(state)?.id!==beforeTop);console.error('Game action or update failed',error);hint=advanced?'':(isEnglish()?'You cannot play that card now':'אי אפשר לשחק את הקלף הזה עכשיו');if(!advanced)feedback('invalid',settings);render();if(advanced)scheduleGame();else setTimeout(()=>{hint='';render();},850);}}
function submit(action){
  if(motionLocked)return;
  let lucky=null;try{lucky=luckyDrawCard(state,action);}catch{/* an illegal move is reported by commitAction */}
  if((![ACTIONS.PLAY,ACTIONS.DRAW].includes(action.type)&&!lucky)||state?.phase!=='playing'){commitAction(action);return;}
  motionLocked=true;
  const pending={action,committed:false};pendingAction=pending;
  // Your own draw is committed first so the card can travel to the exact slot it will occupy in your sorted hand.
  (lucky?animateLuckyDraw(lucky):action.type===ACTIONS.DRAW&&action.playerId==='p0'?prepareHumanDraw():animateCardMovement(action)).catch(error=>console.error('Card movement animation failed',error)).finally(()=>{if(pending.committed)return;pending.committed=true;pendingAction=null;motionLocked=false;commitAction(action);});
}
function flushPendingAction(){document.querySelectorAll('.lucky-draw').forEach(node=>node.remove());if(!pendingAction||pendingAction.committed)return;const pending=pendingAction;pending.committed=true;pendingAction=null;motionLocked=false;commitAction(pending.action);}
function cardMotionProxy(card,mode){
  const proxy=document.createElement('div');proxy.className=`travelling-card ${mode}`;proxy.setAttribute('aria-hidden','true');
  // Face-down travel contains no hidden front at all. Some mobile WebKit
  // builds briefly paint a backface during compositing, which exposed and
  // clipped the bot's card even with backface-visibility enabled.
  const front=['front','flip'].includes(mode)?`<div class="travelling-front">${card?cardHTML(card,cardOptions({activeColor:card.type===TYPES.CHANGE_COLOR?null:state.activeColor})):''}</div>`:'';
  proxy.innerHTML=`<div class="travelling-inner"><div class="travelling-back"><span>${sigilHTML()}</span></div>${front}</div>`;
  document.body.append(proxy);return proxy;
}
const motionReduced=()=>prefs().calm,cardsRest=()=>!prefs().cards;
function handAnchor(playerId){
  return root.querySelector(`[data-player-id="${playerId}"] [data-hand-anchor] i:last-child`)||root.querySelector(`[data-player-id="${playerId}"] [data-hand-anchor]`);
}
// Card movement is a card sliding over wood: it leaves quickly, keeps its
// momentum, and drags to a stop on the pile with a small, final turn. No arcs,
// no overshoot.
function animateOneCard({source,destination,card,mode,duration,delay=0,index=0,trajectory='play'}){
  if(cardsRest()||!source||!destination)return new Promise(resolve=>setTimeout(resolve,90+delay));
  const from=source.getBoundingClientRect(),to=destination.getBoundingClientRect();
  const startW=Math.max(24,Math.min(150,from.width||52)),startH=startW*1.4,endW=Math.max(20,Math.min(150,to.width||52)),endH=endW*1.4;
  const sx=from.left+from.width/2-startW/2,sy=from.top+from.height/2-startH/2,ex=to.left+to.width/2-endW/2,ey=to.top+to.height/2-endH/2;
  const dx=ex-sx,dy=ey-sy,ratio=endW/startW,side=index%2?1:-1;
  const proxy=cardMotionProxy(card,mode);Object.assign(proxy.style,{left:`${sx}px`,top:`${sy}px`,width:`${startW}px`,height:`${startH}px`});proxy.style.setProperty('--proxy-w',`${startW}px`);proxy.style.setProperty('--flip-ms',`${duration}ms`);
  const settleTurn=trajectory==='draw'?0:(Math.random()*2-1)*1.6;
  const frames=trajectory==='draw'
    ?[{transform:`translate(0,0) rotate(${side*1.5}deg) scale(1)`},{transform:`translate(${dx*.9}px,${dy*.9}px) rotate(${side*.6}deg) scale(${1+(ratio-1)*.9})`,offset:.72},{transform:`translate(${dx}px,${dy}px) rotate(0deg) scale(${ratio})`}]
    :[{transform:'translate(0,0) rotate(0deg) scale(1)'},{transform:`translate(${dx*.93}px,${dy*.93}px) rotate(${settleTurn*1.8}deg) scale(${(1+(ratio-1)*.93)*1.02})`,offset:.7},{transform:`translate(${dx}px,${dy}px) rotate(${settleTurn}deg) scale(${ratio})`}];
  return new Promise(resolve=>{setTimeout(()=>{const animation=proxy.animate(frames,{duration,easing:'cubic-bezier(.22,.7,.28,1)',fill:'forwards'});animation.finished.catch(()=>{}).finally(()=>{proxy.remove();resolve();});},delay);});
}
async function animateCardMovement(action){
  const player=state.players.find(item=>item.id===action.playerId);if(!player)return;
  const draw=action.type===ACTIONS.DRAW,card=draw?null:player.hand.find(item=>item.id===action.cardId);// draws here are opponents' (yours: prepareHumanDraw)
  const source=draw?root.querySelector('[data-draw-anchor]'):(action.playerId==='p0'?root.querySelector(`.hand [data-card-id="${action.cardId}"]`):handAnchor(action.playerId)),destination=draw?handAnchor(action.playerId):root.querySelector('[data-discard-anchor]');
  // Opponent cards turn face-up during travel and reach the discard face-up.
  // pile after landing. This avoids mobile 3D clipping and face flashes.
  const mode=draw?'back':action.playerId!=='p0'?'flip':'front';
  const count=draw?Math.min(state.activePenalty?.amount||1,8):1,duration=cardsRest()?90:draw?380:action.playerId==='p0'?340:480;
  audioSystem.setSettings(settings);
  if(draw)await reshuffleIfEmpty(source);
  if(draw){(count>1?audioSystem.play('drawMultiple',{delay:70}):audioSystem.playCardDraw({delay:70}));source?.classList.add('drawing');destination?.classList.add('receiving-card');}
  else{
    const calmStyle=session.mode==='duel'&&action.playerId==='p1'&&['quiet','measured'].includes(currentDuelOpponent().cardPlayStyle);
    const soft=!!state.taki?.open||calmStyle||(action.playerId!=='p0'&&String(card?.id||'').split('').reduce((sum,char)=>sum+char.charCodeAt(0),0)%3===0);
    audioSystem.playCardPlacement({soft,delay:duration-20});
  }
  if(!draw)source?.classList.add('motion-source');
  await Promise.all(Array.from({length:count},(_,index)=>animateOneCard({source,destination,card,mode,duration,delay:index*90,index,trajectory:draw?'draw':'play'})));
  if(draw){source?.classList.remove('drawing');destination?.classList.remove('receiving-card');}
  if(!draw)source?.classList.remove('motion-source');
}
// An empty deck is gathered and squared from the discard before anyone can draw from it.
async function reshuffleIfEmpty(deck){
  if(state.drawPile.length||state.discardPile.length<=1)return;
  deck?.classList.add('deck-settling');audioSystem.play('shuffle');
  await new Promise(resolve=>setTimeout(resolve,1050));
  deck?.classList.remove('deck-settling');audioSystem.play('deckPutDown');
}
// Lucky draw: the card leaves the deck, turns over above the piles, is held up for the table to see, and is
// put down hard. Whoever drew it, the moment is the same. Reduced motion: the words and the sound, no flight.
const LUCKY_MS=780;
async function animateLuckyDraw(card){
  const epoch=sessionEpoch,deck=root.querySelector('[data-draw-anchor]'),pile=root.querySelector('[data-discard-anchor]');
  audioSystem.setSettings(settings);await reshuffleIfEmpty(deck);if(epoch!==sessionEpoch||view!=='game'||!deck||!pile)return;
  const reduce=cardsRest(),d=deck.getBoundingClientRect(),p=pile.getBoundingClientRect(),w=d.width,h=w*1.4,turn=LUCKY_MS*.34;
  audioSystem.playCardDraw({delay:0});audioSystem.play('luckySwell',{delay:Math.max(0,turn-125)});audioSystem.play('luckyChime',{delay:turn});
  const cx=(d.left+d.width/2+p.left+p.width/2)/2,cy=(d.top+d.height/2+p.top+p.height/2)/2,stage=document.createElement('div');
  stage.className=`lucky-draw ${reduce?'still':''}`;stage.dir=direction();stage.setAttribute('aria-hidden','true');
  Object.assign(stage.style,{left:`${cx}px`,top:`${cy}px`});stage.style.setProperty('--lucky',colorHex[card.color]||'var(--brass-hi)');stage.style.setProperty('--w',`${w}px`);stage.style.setProperty('--lucky-ms',`${LUCKY_MS}ms`);
  stage.innerHTML=`<i class="lucky-rays"></i><i class="lucky-ring"></i><div class="lucky-card"><div class="lucky-turn"><div class="travelling-back"><span>${sigilHTML()}</span></div><div class="lucky-front">${cardHTML(card,cardOptions({highlight:false}))}<i class="lucky-glint"></i></div></div></div><b class="lucky-word">${isEnglish()?'Lucky draw':'משיכת מזל'}</b>`;
  root.querySelector('.table-lesson')?.remove();document.body.append(stage);
  if(reduce){audioSystem.playCardPlacement({soft:false,delay:360});await new Promise(resolve=>setTimeout(resolve,480));stage.remove();return;}
  audioSystem.playCardPlacement({soft:false,delay:LUCKY_MS*.87});
  const carrier=stage.querySelector('.lucky-card'),inner=stage.querySelector('.lucky-turn'),back=stage.querySelector('.travelling-back'),front=stage.querySelector('.lucky-front'),timing={duration:LUCKY_MS,fill:'both'};
  const at=(r,dy=0)=>`translate(${r.left+r.width/2-cx}px,${r.top+r.height/2-cy+dy}px)`;
  const flight=carrier.animate([
    {transform:`${at(d)} rotate(-2.5deg) scale(1)`,easing:'cubic-bezier(.2,.7,.25,1)'},
    {transform:`translate(0,${-h*.2}px) rotate(1.5deg) scale(1.34)`,offset:.36,easing:'linear'},
    {transform:`translate(0,${-h*.23}px) rotate(.5deg) scale(1.38)`,offset:.74,easing:'cubic-bezier(.6,0,.9,.5)'},
    {transform:`${at(p)} rotate(-1.2deg) scale(.97)`,offset:.9,easing:'ease-out'},
    {transform:`${at(p)} rotate(-.6deg) scale(1)`}],timing);
  // A 2D squeeze for the turn (no 3D backface), like every other card that turns over here.
  inner.animate([{transform:'scaleX(1)'},{transform:'scaleX(1)',offset:.16},{transform:'scaleX(.02)',offset:.28},{transform:'scaleX(1)',offset:.4},{transform:'scaleX(1)'}],timing);
  back.animate([{opacity:1},{opacity:1,offset:.28},{opacity:0,offset:.28},{opacity:0}],timing);front.animate([{opacity:0},{opacity:0,offset:.28},{opacity:1,offset:.28},{opacity:1}],timing);
  await flight.finished.catch(()=>{});requestAnimationFrame(()=>stage.remove());
}
async function prepareHumanDraw(){
  audioSystem.setSettings(settings);await reshuffleIfEmpty(root.querySelector('[data-draw-anchor]'));
  ((state.activePenalty?.amount||1)>1?audioSystem.play('drawMultiple',{delay:70}):audioSystem.playCardDraw({delay:70}));
}
// Deck → drawn card → your hand. The hand has already opened the card's sorted slot (FLIP in layoutHand);
// a proxy leaves the deck face-down, turns face-up on the way, and settles exactly into that slot, at its tilt
// and lighting, before the real card takes its place. Several cards (a Curse) follow one another.
function flyLandingCards(){
  if(view!=='game'||!landingCards.size)return;
  const deck=root.querySelector('[data-draw-anchor] .card'),reduce=cardsRest()||!deck;let index=0,last=0;
  for(const [id,entry] of landingCards){
    if(entry.launched)continue;
    const target=root.querySelector(`.hand [data-card-id="${id}"]`),card=state.players[0].hand.find(item=>item.id===id);
    if(!target||!card){landingCards.delete(id);continue;}
    entry.launched=true;
    const land=()=>{if(landingCards.get(id)!==entry)return;landingCards.delete(id);root.querySelector(`.hand [data-card-id="${id}"]`)?.classList.remove('landing');};
    if(reduce){land();target.animate([{opacity:0},{opacity:1}],{duration:180,easing:'ease-out'});continue;}
    const delay=index++*110;last=delay+FLIGHT_MS;flyToHand(deck,target,card,delay).then(land);
  }
  if(last)blockAiUntil=Math.max(blockAiUntil,Date.now()+last+120);
}
const FLIGHT_MS=460;
function flyToHand(deck,target,card,delay){
  const t=target.getBoundingClientRect(),d=deck.getBoundingClientRect(),w=target.offsetWidth,h=target.offsetHeight;
  // A slot scrolled out of view in a long hand: the card tucks in at the hand's edge instead of sailing off-screen.
  const f=root.querySelector('.hand-frame')?.getBoundingClientRect(),cx=t.left+t.width/2,edge=f?Math.min(Math.max(cx,f.left+w*.35),f.right-w*.35):cx,tuck=Math.abs(edge-cx)>2;
  const left=edge-w/2,top=t.top+t.height/2-h/2,dx=d.left+d.width/2-(left+w/2),dy=d.top+d.height/2-(top+h/2),from=deck.offsetWidth/w;
  const tilt=parseFloat(target.style.getPropertyValue('--tilt'))||0,lit=getComputedStyle(target).filter;
  const proxy=document.createElement('div');proxy.className='travelling-card reveal';proxy.setAttribute('aria-hidden','true');
  proxy.innerHTML=`<div class="travelling-inner"><div class="travelling-back"><span>${sigilHTML()}</span></div><div class="travelling-front">${cardHTML(card,cardOptions({highlight:false}))}</div></div>`;
  Object.assign(proxy.style,{left:`${left}px`,top:`${top}px`,width:`${w}px`,height:`${h}px`,visibility:'hidden'});proxy.style.setProperty('--proxy-w',`${w}px`);
  document.body.append(proxy);
  const inner=proxy.querySelector('.travelling-inner'),front=proxy.querySelector('.travelling-front'),timing={duration:FLIGHT_MS,delay,fill:'both'};
  // Leaves the deck at the deck's angle, rises a touch as it turns over, and drags to a stop in the slot.
  const flight=proxy.animate([
    {transform:`translate(${dx}px,${dy}px) rotate(-2.5deg) scale(${from})`,filter:'none'},
    {transform:`translate(${dx*.45}px,${dy*.45-h*.08}px) rotate(${tilt*.5-1}deg) scale(${(from+1)/2*1.05})`,filter:'none',opacity:1,offset:.45},
    {transform:`rotate(${tilt}deg)`,filter:lit==='none'?'none':lit,opacity:tuck?0:1}
  ],{...timing,easing:'cubic-bezier(.3,.6,.25,1)'});
  // The turn is a 2D squeeze (no 3D backface), so no WebKit build can flash or clip it.
  inner.animate([{transform:'scaleX(1)'},{transform:'scaleX(1)',offset:.22},{transform:'scaleX(.02)',offset:.46},{transform:'scaleX(1)',offset:.7}],timing);
  front.animate([{opacity:0},{opacity:0,offset:.46},{opacity:1,offset:.46},{opacity:1}],timing);
  proxy.style.visibility='';
  return flight.finished.catch(()=>{}).then(()=>{requestAnimationFrame(()=>proxy.remove());});
}
function showEvent(kind,playerId=null,amount=null,cardId=null){clearTimeout(eventTimer);eventBanner={kind,playerId,targetId:playerId,amount,cardId,at:performance.now()};const epoch=sessionEpoch;eventTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;eventBanner=null;captionLine='';if(view==='game'&&!motionLocked)render();},motionReduced()?300:1100);}
const FEMININE_HE=[['אני צריך','אני צריכה'],['אני חושב','אני חושבת'],['אני מחזיר','אני מחזירה']];
function voicedLine(playerId,text){if(!text||isEnglish()||!isFeminine(state?.players?.find(p=>p.id===playerId)))return text;return FEMININE_HE.reduce((line,[m,f])=>line.replace(m,f),text);}
function showQuip(player,text,force=false){text=voicedLine(player,text);if(!player||!prefs().text||!text||(!force&&Date.now()-lastQuipAt<(tavernGuests?16000:7800)))return;
  // With voiced guests at the table the ordinary regulars' text quips come half as often: the table stays readable.
  // A voiced guest owns the moment: no generic quip cuts across their line or bubble.
  if(tavernGuests&&(audioSystem.voiceSource||tavernGuests.speaking||tavernGuests.seats[quip?.player]))return;lastQuipAt=Date.now();clearTimeout(quipTimer);quip={player,text};quipTimer=setTimeout(()=>{quip=null;render();},Math.min(2800,1500+text.length*42));}
function botLine(playerId,trigger){const player=state.players.find(p=>p.id===playerId);if(isVoicedGuest(player))return null;const pool=(isEnglish()?dialogueEn:dialogueHe)[player?.archetype]?.[trigger]||[];return pool[Math.floor(Math.random()*pool.length)];}
// Game-event haptics use the full vibration pattern where the browser has one (Android).
// iPhone haptics come only from the player's own taps (tapFeedback), the one moment iOS allows.
function eventFeedback(kind){if(typeof navigator.vibrate==='function')feedback(kind,settings);}
function cardCountLabel(count){return isEnglish()?(count===0?'No cards':count===1?'1 card':`${count} cards`):(count===0?'אין קלפים':count===1?'קלף אחד':`${count} קלפים`);}
function cardCountHTML(count){return isEnglish()?(count===0?'No cards':count===1?'<bdi>1</bdi> card':`<bdi>${count}</bdi> cards`):(count===0?'אין קלפים':count===1?'קלף אחד':`<bdi>${count}</bdi> קלפים`);}
function announce(entries){
  if(entries.some(x=>x.lucky)){const line=announce(entries.filter(x=>x.type!=='draw').map(({lucky,...x})=>x));return `${isEnglish()?'Lucky draw':'משיכת מזל'} · ${line}`;}
  const names=Object.fromEntries(state.players.map(p=>[p.id,displayName(p)])),player=id=>state.players.find(p=>p.id===id);
  const stop=entries.find(x=>x.type==='stop'),penalty=entries.find(x=>x.type==='drawPenalty'),draw=entries.find(x=>x.type==='draw'),stack=entries.find(x=>x.type==='plus2'),play=entries.findLast?.(x=>x.type==='play'),win=entries.find(x=>x.type==='win'),color=entries.find(x=>x.type==='color');
  if(isEnglish()){
    if(win)return win.playerId==='p0'?'You won the hand':`${names[win.playerId]} won the hand`;
    if(stop)return stop.skipped==='p0'?'Your turn was skipped':`${names[stop.skipped]} is skipped`;
    if(penalty)return penalty.playerId==='p0'?`You take ${penalty.amount}`:`${names[penalty.playerId]} takes ${penalty.amount}`;
    if(draw)return draw.playerId==='p0'?'You drew a card':`${names[draw.playerId]} drew a card`;
    if(entries.some(x=>x.type==='reverse'))return'Direction reversed';
    const curseHold=entries.find(x=>x.type==='curseHold');if(curseHold)return curseHold.playerId==='p0'?`Not won yet — ${names[curseHold.nextId]} can return the Curse`:`${names[curseHold.playerId]} is out — unless the Curse comes back`;
    const leftOpen=entries.find(x=>x.type==='crossbowLeftOpen');if(leftOpen)return leftOpen.nextId==='p0'?'The Crossbow is open for you':`The Crossbow is open for ${names[leftOpen.nextId]}`;
    if(entries.some(x=>x.type==='takiOpened'))return'Crossbow loaded';
    if(entries.some(x=>x.type==='takiClosed'))return'Crossbow fired';
    if(entries.some(x=>x.type==='playAgain'))return currentPlayer(state).id==='p0'?'Play again':`${displayName(currentPlayer(state))} plays again`;
    if(color)return`Colour is now ${colorName(color.color)}`;
    if(stack)return`The Curse grows: +${stack.amount}`;
    if(play){const card=state.discardPile.find(c=>c.id===play.cardId),label=card?(card.type===TYPES.NUMBER?`${colorName(card.color)} ${card.value}`:cardLabel(card,'en')):'a card';return play.playerId==='p0'?`You played ${label}`:`${names[play.playerId]} played ${label}`;}
    return'';
  }
  const verb=(id,m,f)=>isFeminine(player(id))?f:m;
  if(win)return win.playerId==='p0'?toYou('ניצחתם ביד','ניצחת ביד'):`${names[win.playerId]} ${verb(win.playerId,'ניצח','ניצחה')} ביד`;
  if(stop)return stop.skipped==='p0'?toYou('התור שלכם דולג','התור שלך דולג'):`התור של ${names[stop.skipped]} דולג`;
  if(penalty)return penalty.playerId==='p0'?toYou(`לקחתם ${penalty.amount} קלפים`,`לקחת ${penalty.amount} קלפים`):`${names[penalty.playerId]} ${verb(penalty.playerId,'לקח','לקחה')} ${penalty.amount} קלפים`;
  if(draw)return draw.playerId==='p0'?toYou('משכתם קלף','משכת קלף'):`${names[draw.playerId]} ${verb(draw.playerId,'משך','משכה')} קלף`;
  if(entries.some(x=>x.type==='reverse'))return'כיוון המשחק התהפך';
  const curseHold=entries.find(x=>x.type==='curseHold');if(curseHold)return curseHold.playerId==='p0'?`${toYou('עוד לא ניצחתם','עוד לא ניצחת')} — ל${names[curseHold.nextId]} יש קללה להחזיר`:`ל${names[curseHold.playerId]} נגמרו הקלפים — אלא אם הקללה תחזור`;
  const leftOpen=entries.find(x=>x.type==='crossbowLeftOpen');if(leftOpen)return leftOpen.nextId==='p0'?toYou('הקשת נשארה פתוחה בשבילכם','הקשת נשארה פתוחה בשבילך'):`הקשת נשארה פתוחה ל${names[leftOpen.nextId]}`;
  if(entries.some(x=>x.type==='takiOpened'))return'הקשת דרוכה';
  if(entries.some(x=>x.type==='takiClosed'))return'הקשת נורתה';
  if(entries.some(x=>x.type==='playAgain')){const id=currentPlayer(state).id;return id==='p0'?toYou('שחקו שוב','שחק שוב','שחקי שוב'):`${names[id]} ${verb(id,'משחק','משחקת')} שוב`;}
  if(color)return`הצבע עכשיו ${colorName(color.color)}`;
  if(stack)return`הקללה עלתה ל־+${stack.amount}`;
  if(play){const card=state.discardPile.find(c=>c.id===play.cardId),label=card?(card.type===TYPES.NUMBER?`${card.value} ${colorName(card.color)}`:cardLabel(card,'he')):'קלף';return play.playerId==='p0'?`${toYou('שיחקתם','שיחקת')} ${label}`:`${names[play.playerId]} ${verb(play.playerId,'שיחק','שיחקה')} ${label}`;}
  return'';
}
const CHARACTER_GENDER={ragna:'f',edrin:'m',veyra:'f',gorvan:'m',bounty_hunter:'m',aila:'f',sela:'f',ron:'f',bran:'f',kesh:'m',roderic:'m',lio:'m',mograth:'m',harrow:'m',rusk:'m',bramm:'m'};
function isFeminine(player){if(!player)return false;const known=player.gender||CHARACTER_GENDER[player.nameKey||player.duelOpponentId];if(known)return known==='f';return(['hunter','scholar'].includes(player.archetype)||['איילה','לידיה','סֶלָה','מירא','ליבה','אלבה','רונה'].includes(player.name));}
function winnerLine(player,unit='round'){if(!player)return'';const hand=unit==='hand';if(isEnglish())return player.id==='p0'?(hand?'You won the hand':'You won the round'):`${displayName(player)} won the ${hand?'hand':'round'}`;if(player.id==='p0')return hand?toYou('ניצחתם ביד','ניצחת ביד'):toYou('ניצחתם בסיבוב','ניצחת בסיבוב');return`${player.name} ${isFeminine(player)?'ניצחה':'ניצח'} ${hand?'ביד':'בסיבוב'}`;}
function onState(action){
  const previousCounts={...lastCounts};
  const entries=state.log.slice(lastLogLength);lastLogLength=state.log.length;
  const latest=entries.at(-1),stop=entries.find(e=>e.type==='stop'),reverse=entries.find(e=>e.type==='reverse'),again=entries.find(e=>e.type==='playAgain'),penalty=entries.find(e=>e.type==='drawPenalty'),color=entries.find(e=>e.type==='color'),closed=entries.find(e=>e.type==='takiClosed'),opened=entries.find(e=>e.type==='takiOpened'),lucky=entries.some(e=>e.lucky),draw=lucky?null:entries.find(e=>e.type==='draw'); // a lucky draw is told, heard and answered as the play it became
  const played=entries.findLast?.(e=>e.type==='play');const playedCard=played?state.discardPile.find(c=>c.id===played.cardId):null;
  // A card that joins your hand keeps its sorted slot empty until it has travelled there from the deck (flyLandingCards).
  for(const player of state.players){const old=new Set(lastHands[player.id]||[]);if(player.id==='p0')for(const card of player.hand)if(!old.has(card.id))landingCards.set(card.id,{launched:false});lastHands[player.id]=player.hand.map(card=>card.id);lastCounts[player.id]=player.hand.length;}
  if(reverse&&state.players.length>2)ringTurnAt=performance.now();
  screenReaderLine=announce(entries);captionLine=screenReaderLine;
  const stack=entries.find(e=>e.type==='plus2');
  if(stop&&stop.skipped==='p0')startShieldBlock(played?.playerId);
  if(stop)showEvent('stop',stop.skipped,null,played?.cardId);else if(closed&&opened)showEvent('takiCycle',opened.playerId,null,played?.cardId);else if(closed)showEvent('takiClose',closed.playerId,null,played?.cardId);else if(opened)showEvent('takiOpen',opened.playerId,null,played?.cardId);else if(penalty)showEvent('penalty',penalty.playerId,penalty.amount);else if(draw)showEvent('draw',draw.playerId,draw.amount||1);else if(reverse)showEvent('reverse',played?.playerId,null,played?.cardId);else if(again)showEvent('plus',played?.playerId,null,played?.cardId);else if(stack)showEvent('plus2',stack.playerId,stack.amount,played?.cardId);else if(color)showEvent('color',color.playerId,null,played?.cardId);else if(playedCard?.type===TYPES.KING)showEvent('king',played.playerId,null,played.cardId);else if(played)showEvent('play',played.playerId,null,played.cardId);
  audioSystem.setSettings(settings);
  const effectDelay=played?45:0;
  if(closed&&opened){audioSystem.play('takiOpen',{delay:effectDelay});audioSystem.play('takiClose',{delay:effectDelay+250});}
  else if(closed)audioSystem.play('takiClose',{delay:effectDelay});
  else if(opened)audioSystem.play('takiOpen',{delay:effectDelay});
  if(stop)audioSystem.play('stopSkip',{delay:effectDelay});
  if(reverse)audioSystem.play('reverse',{delay:effectDelay});
  if(stack)audioSystem.play('plusCard',{delay:effectDelay});
  if(again)audioSystem.play('quickstepPlay',{delay:effectDelay});
  if(playedCard?.type===TYPES.KING)audioSystem.play('kingPlay',{delay:effectDelay});
  if(color)audioSystem.play('colorChange');
  const playedBy=played&&state.players.find(player=>player.id===played.playerId);
  if(playedBy?.hand.length===1)audioSystem.play('lastCard',{delay:(stop||reverse||stack||opened||closed)?230:90});
  clearTimeout(musicRestoreTimer);
  const oneCardTension=state.phase==='playing'&&state.players.some(player=>player.hand.length===1);
  if(oneCardTension)audioSystem.duckMusic(.42,420);
  else if((penalty?.amount||stack?.amount||0)>=4){audioSystem.duckMusic(.42,180);musicRestoreTimer=setTimeout(()=>audioSystem.duckMusic(1,620),900);}
  else audioSystem.duckMusic(1,620);
  const winnerId=entries.find(entry=>entry.type==='win')?.playerId||(state.phase==='finished'?state.winnerId:null);
  if(winnerId)audioSystem.play(winnerId==='p0'?'winHand':'loseHand',{delay:(stop||reverse||stack||opened||closed)?280:90});
  if(closed||opened)eventFeedback('takiOpen',settings);else if(stop)eventFeedback('stop',settings);else if(reverse)eventFeedback('reverse',settings);else if(stack||penalty)eventFeedback('penalty',settings);else if(playedCard?.type===TYPES.KING)eventFeedback('king',settings);else if(again)eventFeedback('plus',settings);else if(draw||action.type===ACTIONS.DRAW)eventFeedback('draw',settings);else if(color)eventFeedback('color',settings);else if(entries.length)eventFeedback('play',settings);
  if(penalty?.amount>=6){propRattled.add(penalty.playerId);const epoch=sessionEpoch;setTimeout(()=>{if(epoch!==sessionEpoch)return;propRattled.delete(penalty.playerId);root.querySelector(`[data-player-id="${penalty.playerId}"]`)?.classList.remove('rattled');},520);}
  if(state.taki?.open)takiRun++;const crossbowRun=takiRun;
  // Voiced Tavern guests speak only their own allowlisted lines, and only one voice owns a moment.
  gorvanAccents({played,playedCard,stack,stop,previousCounts,effectDelay});
  const livingSpoke=state.phase!=='finished'&&stageMoment();
  const keshSpoke=tavernGuests&&state.phase!=='finished'?tavernObserve({played,playedCard,stop,stack,penalty,draw,reverse,closed,crossbowRun,previousCounts})||livingSpoke:false;
  if(closed){if(takiRun>=3&&!isAuthoredDuel()&&!keshSpoke){const watcher=state.players.find(p=>p.kind==='ai'&&p.id!==closed.playerId&&!isVoicedGuest(p));showQuip(watcher?.id,botLine(watcher?.id,'penalty'));}takiRun=0;}
  // Generic table banter never plays over an authored character.
  if(!isAuthoredDuel()&&!keshSpoke){
    if(stop)showQuip(stop.skipped,botLine(stop.skipped,'skip'));
    else if(penalty&&penalty.amount>=4)showQuip(penalty.playerId,botLine(penalty.playerId,'penalty'));
    else if(reverse){const speaker=state.players.find(p=>p.kind==='ai'&&!isVoicedGuest(p));showQuip(speaker?.id,botLine(speaker?.id,'reverse'));}
    else if(playedCard?.type===TYPES.KING){const speaker=state.players.find(p=>p.kind==='ai'&&p.id!==played.playerId&&!isVoicedGuest(p));showQuip(speaker?.id,botLine(speaker?.id,'king'));}
    else if(played){const one=state.players.find(p=>p.hand.length===1&&p.id===played.playerId),speaker=state.players.find(p=>p.kind==='ai'&&p.id!==played.playerId&&!isVoicedGuest(p));if(one)showQuip(speaker?.id,botLine(speaker?.id,'last'),true);else if(Math.random()<TABLE_BANTER_CHANCE){const banter=isEnglish()?tavernBanterEn:tavernBanterHe;showQuip(speaker?.id,banter[Math.floor(Math.random()*banter.length)]);}}
  }
  if(session.mode==='duel'){
    const humanMove=played?.playerId==='p0',opponentMove=played?.playerId==='p1';
    if(isBrammDuel()&&state.phase!=='finished'){
      const humanCount=state.players[0].hand.length,brammCount=state.players[1].hand.length,oldHuman=previousCounts.p0??humanCount;
      if(humanCount<brammCount)characterController.setFlag('bramm_was_previously_behind');else if(brammCount<humanCount)characterController.setFlag('bramm_was_previously_ahead');
      if(oldHuman>1&&humanCount===1){
        runCharacter('player_one_card',{brammCards:brammCount},true);const epoch=sessionEpoch;
        for(const wait of [9500]){const timer=setTimeout(()=>{if(epoch===sessionEpoch&&state?.phase==='playing'&&state.players[0]?.hand.length===1)runCharacter('one_card_persist');},motionReduced()?Math.min(wait,1800):wait);characterSequenceTimers.push(timer);}
      }else if(oldHuman===1&&humanCount>1){const relief=characterController.oneCardRecovered();if(relief)performCharacterReaction(relief);}
      else if((penalty?.playerId==='p1'&&penalty.amount>=4)||stop?.skipped==='p1')runCharacter('setback');
      else if((draw?.playerId==='p1'||penalty?.playerId==='p1')&&humanCount===1)runCharacter('one_card_persist');
      else if((draw?.playerId==='p1'||penalty?.playerId==='p1'))runCharacter('bramm_draw',{amount:(draw||penalty)?.amount||1});
      else if(draw?.playerId==='p0'||penalty?.playerId==='p0')runCharacter('player_draw',{amount:(draw||penalty)?.amount||1});
      else if(humanMove&&(reverse||opened||stack||stop||playedCard?.type===TYPES.KING))runCharacter('player_good_move');
      else if(opponentMove&&(reverse||opened||stack||stop||playedCard?.type===TYPES.KING||brammCount===1))runCharacter('bramm_good_move');
      else if(humanMove)runCharacter('player_neutral_move');
    }else if(isEdrinDuel()&&state.phase!=='finished'){
      // Edrin: one trigger per table update. His face carries most of it; the
      // controller decides (rarely) whether he also says something.
      const humanCount=state.players[0].hand.length,edrinCount=state.players[1].hand.length,oldHuman=previousCounts.p0??humanCount,oldEdrin=previousCounts.p1??edrinCount;
      if(oldHuman===1&&humanCount>1){const settle=characterController.oneCardRecovered();if(settle&&!characterSpeaking)setCharacterExpression(settle.expression,settle.duration);}
      const event=edrinEventFor({played,playedCard,stop,stack,penalty,draw,closed,crossbowRun,humanCount,edrinCount,oldHuman,oldEdrin});
      if(event)runCharacter(event[0],{...event[1],playerOnOneCard:humanCount===1,ownTurn:currentPlayer(state).id==='p1',playerStillToPlay:currentPlayer(state).id==='p0'});
    }else if(isRagnaDuel()&&state.phase!=='finished'){
      // Ragna: one trigger per table update; her face does most of the work.
      const humanCount=state.players[0].hand.length,ragnaCount=state.players[1].hand.length,oldHuman=previousCounts.p0??humanCount,oldRagna=previousCounts.p1??ragnaCount;
      if(oldHuman===1&&humanCount>1){const settle=characterController.oneCardRecovered();if(settle&&!characterSpeaking)setCharacterExpression(settle.expression,settle.duration);}
      const shown=characterExpression,before=characterController.snapshot().state;characterController.observeTable({humanCount,ragnaCount});const after=characterController.snapshot().state;
      const slipBefore=ragnaSlip;if(draw?.playerId==='p1'||penalty?.playerId==='p1')ragnaSlip=false;
      const event=ragnaEventFor({played,playedCard,stop,stack,penalty,draw,closed,crossbowRun,humanCount,ragnaCount,oldHuman,oldRagna,slipBefore});
      if(event)runCharacter(event[0],{...event[1],playerOnOneCard:humanCount===1,ownTurn:currentPlayer(state).id==='p1',playerStillToPlay:currentPlayer(state).id==='p0'});
      if(after==='close'&&before==='default'&&characterExpression===shown&&!characterSpeaking)runCharacter('close_game');
      if(after!==before&&characterExpression===shown&&!characterSpeaking)setCharacterExpression(restingExpression());
    }else if(isKeshDuel()&&state.phase!=='finished'){
      // Kesh: one trigger per table update. He notices nearly everything and says very little.
      const humanCount=state.players[0].hand.length,keshCount=state.players[1].hand.length,oldHuman=previousCounts.p0??humanCount,oldKesh=previousCounts.p1??keshCount;
      if(oldHuman===1&&humanCount>1){const settle=characterController.oneCardRecovered();if(settle&&!characterSpeaking)setCharacterExpression(settle.expression,settle.duration);}
      const shown=characterExpression,before=characterController.snapshot().state;characterController.observeTable({humanCount,keshCount});const after=characterController.snapshot().state;
      // The table's answer to a move he had checked the stone for.
      const answered=keshTellPending&&(played?.playerId==='p0'||draw?.playerId==='p0'||!!penalty||stop?.skipped==='p1');
      const event=keshEventFor({played,playedCard,stop,stack,penalty,draw,closed,reverse,color,crossbowRun,humanCount,keshCount,oldHuman,oldKesh,tellPending:answered,cursedBefore:keshPenaltyOnHuman});
      if(answered)keshTellPending=false;
      if(played?.playerId==='p1'&&keshPlan?.told&&!keshPlan.consumed){keshPlan.consumed=true;keshTellPending=true;}
      if(event)runCharacter(event[0],{...event[1],keshCount,playerOnOneCard:humanCount===1,ownTurn:currentPlayer(state).id==='p1',playerStillToPlay:currentPlayer(state).id==='p0'});
      if(after==='attentive'&&before==='default'&&characterExpression===shown&&!characterSpeaking)runCharacter('close_game');
      if(after!==before&&characterExpression===shown&&!characterSpeaking)setCharacterExpression(restingExpression());
    }else if(isGenericDuel()&&state.phase!=='finished'){
      genericDuelUpdate({played,playedCard,stop,stack,penalty,draw,closed,opened,reverse,again,crossbowRun,previousCounts});
    }else if(isAuthoredDuel());
    else if((penalty?.playerId==='p1'&&penalty.amount>=4)||stop?.skipped==='p1')setDuelReaction('annoyed',duelLine('annoyed'));
    else if(humanMove&&(reverse||opened||playedCard?.type===TYPES.KING||state.players[0].hand.length===1))setDuelReaction('surprised',duelLine('surprised'));
    else if(opponentMove&&(stack||opened||playedCard?.type===TYPES.KING||state.players[1].hand.length===1))setDuelReaction('pleased',duelLine('pleased'));
  }
}
function noteKeshTable(){tablePenaltyBefore=!!state?.activePenalty&&state.phase==='playing';penaltyOnHumanBefore=tablePenaltyBefore&&currentPlayer(state).id==='p0';if(keshSeatId())keshPenaltyOnHuman=penaltyOnHumanBefore;if(tavernGuests){tavernGuests.penaltyBefore=!!state?.activePenalty&&state.phase==='playing';if(!state?.activePenalty)tavernGuests.curseBy=null;}}
function delay(){
  const active=currentPlayer(state),legal=getLegalCards(state,active.id),base=settings.difficulty==='quick'?520:settings.difficulty==='thoughtful'?1100:680;
  const obvious=legal.length===1,important=legal.some(card=>[TYPES.PLUS2,TYPES.KING,TYPES.SUPER_TAKI].includes(card.type))||active.hand.length<=2;
  const situational=obvious?-220:legal.length>=4?160:0,hesitation=important&&Math.random()<.46?260+Math.random()*320:0,jitter=(Math.random()-.5)*220;
  // Brisk opponents decide the same way, only without the thinking time.
  return prefs().brisk?Math.max(160,(base+situational+jitter)*.45):Math.max(260,base+situational+hesitation+jitter);
}
function runBotTurn(playerId,epoch,scheduledTurn){
  pendingBotTurn=null;
  if(epoch!==sessionEpoch||isPaused()||!state||session.phase!=='round'||state.phase==='finished')return;
  const current=currentPlayer(state);if(current.id!==playerId||current.kind!=='ai'||state.turn!==scheduledTurn)return;
  try{const plan=keshPlan&&keshPlan.playerId===playerId&&keshPlan.turn===scheduledTurn&&keshPlan.state===state?keshPlan:null,action=plan?plan.action:chooseBotAction(state);if(plan?.tell&&plan.shown)plan.told=true;if(isRagnaDuel()&&playerId==='p1'&&action.type===ACTIONS.PLAY&&lastBotDecision.playerId===playerId)ragnaSlip=lastBotDecision.slip;if(tavernGuests?.seats[playerId]&&action.type===ACTIONS.PLAY&&lastBotDecision.playerId===playerId)tavernGuests.slip[playerId]=lastBotDecision.slip;submit(action);}
  catch(error){console.error('AI turn action failed',error);if(currentPlayer(state).id===playerId&&state.phase==='playing'){try{submit({type:ACTIONS.DRAW,playerId});}catch(fallbackError){console.error('AI fallback draw failed',fallbackError);}}if(state.phase!=='finished'&&currentPlayer(state).kind==='ai'){try{render();}catch(renderError){console.error('AI recovery render failed',renderError);}scheduleGame();}}
}
// v110 rule: when the player stalls on their turn (5 s without playing), the guests always start an exchange
// they have not had yet this match, if one fits. Once a turn; a voice in progress just delays it a moment.
const TAVERN_STALL_MS=5000;let tavernStallTimer=null;
function armTavernStall(epoch,turn,delay=TAVERN_STALL_MS){
  clearTimeout(tavernStallTimer);
  tavernStallTimer=setTimeout(()=>{
    if(epoch!==sessionEpoch||!tavernGuests||isPaused()||state?.turn!==turn||currentPlayer(state)?.id!=='p0'||state.phase!=='playing')return;
    if(motionLocked||tavernGuests.speaking||audioSystem.voiceSource){armTavernStall(epoch,turn,900);return;}
    if(!livingScene())tavernEvent('stall',{current:'p0'});
  },delay);
}
function scheduleGame(){
  clearTimeout(botTimer);clearTimeout(characterSlowTimer);clearTimeout(tavernStallTimer);
  if(isPaused()||!state||session.phase!=='round'||state.phase==='finished')return;
  const active=currentPlayer(state);
  if(active.kind==='human'&&tavernGuests){const epoch=sessionEpoch,turn=state.turn;characterSlowTimer=setTimeout(()=>{if(epoch===sessionEpoch&&state?.turn===turn&&currentPlayer(state)?.id==='p0'&&!motionLocked)tavernEvent('slow',{current:'p0'});},12000);armTavernStall(epoch,turn);return;}
  if(active.kind==='human'){const pack=authoredPack();if(pack?.slowPlayerAfter){const epoch=sessionEpoch,turn=state.turn;characterSlowTimer=setTimeout(()=>{if(epoch===sessionEpoch&&state?.turn===turn&&currentPlayer(state)?.id==='p0'&&!motionLocked)runCharacter('slow_player',{playerOnOneCard:state.players[0].hand.length===1});},pack.slowPlayerAfter);}return;}
  const playerId=active.id,epoch=sessionEpoch,scheduledTurn=state.turn;
  // Edrin's eyes sharpen only for decisions that matter, and only now and then.
  if(isEdrinDuel()&&playerId==='p1'&&edrinConsideredTurn!==scheduledTurn){edrinConsideredTurn=scheduledTurn;const legal=getLegalCards(state,playerId),human=state.players[0].hand.length,mine=active.hand.length,weighty=legal.some(card=>[TYPES.PLUS2,TYPES.KING,TYPES.STOP,TYPES.SUPER_TAKI,TYPES.CHANGE_COLOR].includes(card.type));if(!state.taki?.open&&legal.length>=2&&(human<=2||(mine<=3&&weighty)))runCharacter('edrin_considering');}
  pendingBotTurn={playerId,epoch,scheduledTurn};
  const kesh=playerId===keshSeatId()?planKeshTurn(playerId,scheduledTurn):null;let wait=Math.max(kesh?kesh.wait:delay(),blockAiUntil-Date.now());
  if(kesh)stageKeshTell(kesh,epoch,wait);
  // Now and then Edrin, at a Tavern table, is simply not paying attention: a long turn the table may remark on.
  // Gorvan, too, is in no hurry: now and then he takes his time over a card (no faster, no slower to decide).
  // Kesh (v106) now and then sits over his stone a while (Ragna: "Is the stone playing for you?").
  // v109: rarer and shorter (owner: Edrin and Kesh felt far too slow) — was .07/.06/.05 and +2.8 s.
  const dawdle={edrin:.035,gorvan:.03,kesh:.025}[tavernGuests?.seats[playerId]?.id]||0;
  if(dawdle&&!prefs().brisk&&tavernGuests.dawdled!==scheduledTurn&&Math.random()<dawdle){tavernGuests.dawdled=scheduledTurn;wait+=1300;const timer=setTimeout(()=>{if(epoch===sessionEpoch&&state?.turn===scheduledTurn&&!isPaused())tavernEvent('slow',{current:playerId});},900);characterSequenceTimers.push(timer);}
  botTimer=setTimeout(()=>runBotTurn(playerId,epoch,scheduledTurn),wait);
}

// ── Kesh: a reading rhythm and the rune-stone tell ─────────────────────────────
// His decision is made once per turn (the same fair planner either way); the
// tell and the pause come from that real decision. Some turns are quick, some
// get a pause, a few get the stone. Never a glow, never a guaranteed warning.
function planKeshTurn(playerId,turn){
  if(keshPlan&&keshPlan.playerId===playerId&&keshPlan.turn===turn&&keshPlan.state===state)return keshPlan;
  const me=currentPlayer(state),legal=getLegalCards(state,playerId),action=chooseBotAction(state),card=action.type===ACTIONS.PLAY?me.hand.find(c=>c.id===action.cardId):null;
  const others=state.players.filter(p=>p.id!==playerId).map(p=>p.hand.length),nearest=Math.min(...others),humanCount=state.players[0].hand.length;
  const free=!state.taki?.open&&!state.awaitingColor&&action.type===ACTIONS.PLAY;
  const major=free&&keshDecisionIsMajor({cardType:card?.type,humanCount:session.mode==='duel'?humanCount:nearest,keshCount:me.hand.length,nextCount:nearest,penalty:state.activePenalty?.amount||0});
  const tell=free?keshTellFor({major,choices:legal.length,turnsSinceTell:keshTellMemory.turnsSince,tellsThisRound:keshTellMemory.thisRound}):null;
  keshTellMemory.turnsSince++;if(tell){keshTellMemory.turnsSince=0;keshTellMemory.thisRound++;keshTellMemory.toldThisRound=true;}
  const r=Math.random(),quick=action.type!==ACTIONS.PLAY||legal.length<=1||!!state.taki?.open||!!state.awaitingColor;
  // Ordinary and forced turns keep the table's usual pace; only weighty decisions get his longer look.
  // v109: Kesh still pauses over a weighty card, but no longer for long (was 1.25–2.15 s, capped 2.4 s).
  let wait=quick?440+r*200:major?820+r*480:560+r*260;
  if(settings.difficulty==='quick')wait*=.75;
  if(prefs().brisk)wait*=.5;
  if(tell)wait=Math.max(wait,tell.lead+420);
  keshPlan={playerId,turn,state,action,tell,major,wait:Math.min(1500,wait),shown:false,told:false,consumed:false};
  return keshPlan;
}
function stageKeshTell(plan,epoch,wait){
  if(!plan.tell||plan.shown)return;
  const show=()=>{
    if(epoch!==sessionEpoch||isPaused()||state?.turn!==plan.turn||plan.state!==state)return;plan.shown=true;const tell=plan.tell,phase=tell.after==='omen_reading'?'reading':tell.after==='omen_realization'?'realization':'touch';
    // Touch → the card → (sometimes) reading or the small "of course" → calm again.
    keshFace(tell.touch,tell.lead+620);if(tell.speak&&phase==='touch')keshOmenLine('touch');
    if(tell.after){const timer=setTimeout(()=>{if(epoch!==sessionEpoch||isPaused())return;if(keshFaceIs(tell.touch)||keshFaceIs(null))keshFace(tell.after,1500);if(tell.speak&&phase!=='touch')keshOmenLine(phase);},tell.lead+560);characterSequenceTimers.push(timer);}
  };
  const timer=setTimeout(show,Math.max(0,wait-plan.tell.lead));characterSequenceTimers.push(timer);
}
// One face for Kesh wherever he sits: the duel stage, or his seat at a Tavern table.
function keshFace(expression,duration){if(isKeshDuel()){if(!characterSpeaking)setCharacterExpression(expression,duration);}else{const seat=guestSeatOf('kesh');if(seat&&!tavernGuests.speaking)setGuestFace(seat,expression,duration);}}
function keshFaceIs(expression){const seat=guestSeatOf('kesh'),current=isKeshDuel()?characterExpression:tavernGuests?.seats[seat]?.face,rest=isKeshDuel()?restingExpression():AUTHORED_CHARACTERS.kesh.defaultExpression;return expression===null?current===rest:current===expression;}
function keshOmenLine(phase){if(isKeshDuel())runCharacter('omen',{phase});else if(guestSeatOf('kesh'))tavernEvent('omen',{actor:guestSeatOf('kesh'),phase});}
// ── Veyra and Gorvan at the Duel table: the generic authored dispatch ──────────
// One trigger per table update from the shared classifier (duel/authored-pack.js),
// read from the character's side.
function genericDuelUpdate({played,playedCard,stop,stack,penalty,draw,closed,opened=null,reverse,again=null,crossbowRun,previousCounts}){
  const humanCount=state.players[0].hand.length,ownCount=state.players[1].hand.length,oldHuman=previousCounts.p0??humanCount,oldOwn=previousCounts.p1??ownCount;
  if(oldHuman===1&&humanCount>1){const settle=characterController.oneCardRecovered();if(settle&&!characterSpeaking)setCharacterExpression(settle.expression,settle.duration);}
  const shown=characterExpression,before=characterController.snapshot().state;characterController.observeTable({humanCount,ownCount});const after=characterController.snapshot().state;
  const shared=duelEventFor({played,playedCard,stop,stack,penalty,draw,closed,reverse,crossbowRun,humanCount,ownCount,oldHuman,oldOwn,cursedBefore:penaltyOnHumanBefore});
  // A pack may name a few moments more precisely (the Bounty Hunter: his own Curse, Crossbow, King).
  const pack=authoredPack(),event=pack?.refineEvent?pack.refineEvent(shared,{played,playedCard,stack,opened,closed,crossbowRun,again,humanCount,cursedBefore:tablePenaltyBefore}):shared;
  const context={playerOnOneCard:humanCount===1,ownTurn:currentPlayer(state).id==='p1',playerStillToPlay:currentPlayer(state).id==='p0'};
  if(event)runCharacter(event[0],{...event[1],...context});
  if(after==='attentive'&&before==='default'&&characterExpression===shown&&!characterSpeaking)runCharacter('close_game');
  if(after!==before&&characterExpression===shown&&!characterSpeaking)setCharacterExpression(restingExpression());
}
// v111: whether a generic pack's result line plays. A pack may give a round result a
// chance below one (rarer after each one said this match); a match result always speaks.
function resultSpeaks(pack,trigger){
  const chance=pack?.resultVoiceChance?.(trigger)??1;if(chance>=1)return true;
  const usage=characterController?.snapshot().usage||{},pool=pack.reactions.filter(item=>item.trigger===trigger),said=pool.reduce((sum,item)=>sum+(usage[item.voice]||0),0);
  // Never the same round line twice in a match: once the pool is spent, the face says it.
  return said<pool.length&&Math.random()<chance*.6**said;
}
// Gorvan's accents: presentation, under SFX, well below the card sounds. His own Curse
// is a touch colder; one weighty King or Shield a hand gets a restrained accent; in a
// Duel, one low pulse when either hand reaches its last card. Never stacked.
function gorvanAccents({played,playedCard,stack,stop,previousCounts,effectDelay}){
  const seat=gorvanSeatId();if(!seat||!state)return;
  const mine=played?.playerId===seat,now=performance.now(),nearest=Math.min(...state.players.filter(p=>p.id!==seat).map(p=>p.hand.length));
  audioSystem.setSettings(settings);
  if(mine&&stack&&playedCard?.type===TYPES.PLUS2){if(now-gorvanSfx.curseAt>3500){gorvanSfx.curseAt=now;audioSystem.play('gorvanCurse',{delay:effectDelay+150});}return;}
  if(mine&&gorvanSfx.accentHand!==session.results.length&&((playedCard?.type===TYPES.KING&&(tablePenaltyBefore||nearest<=2))||(playedCard?.type===TYPES.STOP&&stop&&nearest<=2))){gorvanSfx.accentHand=session.results.length;audioSystem.play('gorvanAccent',{delay:effectDelay+220});return;}
  // A crowded Tavern table has enough going on: the pulse is a Duel-only cue.
  if(session.mode!=='duel'||state.phase!=='playing')return;
  for(const id of ['p0','p1']){const count=state.players.find(p=>p.id===id)?.hand.length;if(count===1&&(previousCounts[id]??count)>1&&!gorvanSfx.pulsed.has(id)&&now-gorvanSfx.pulseAt>9000){gorvanSfx.pulsed.add(id);gorvanSfx.pulseAt=now;audioSystem.play('gorvanPulse',{delay:480});break;}}
}
// ── Voiced guests at a Tavern table ────────────────────────────────────────────
// Bramm, Edrin, Ragna or Kesh sometimes happens to be playing. Their faces are their
// seat portraits; ONE director (duel/tavern-director.js) decides whether anyone
// speaks. Lines play one at a time through the shared voice path; a banter's second
// line waits for the first to finish. Most moments stay silent.
function setupTavernGuests(){
  clearTimeout(tavernIdleTimer);
  const guests=session.mode==='tavern'?state.players.filter(isVoicedGuest):[];
  if(!guests.length){if(tavernGuests)for(const seat of Object.values(tavernGuests.seats))clearTimeout(seat.timer);tavernGuests=null;return;}
  const key=`${session.seed}:${guests.map(p=>`${p.id}=${p.nameKey}`).join(',')}`;
  if(tavernGuests?.key===key){tavernGuests.speaking=false;return;}
  const seats=Object.fromEntries(guests.map(p=>[p.id,p.nameKey]));
  tavernGuests={key,director:createTavernDirector({seats,now:activeNow,locale:()=>settings.language,captions:()=>prefs().text,banter:()=>prefs().banter,heard:prefs().memory?settings.heardBanter||[]:[],initial:session.tavernDirector||null}),seats:Object.fromEntries(guests.map(p=>[p.id,{id:p.nameKey,face:AUTHORED_CHARACTERS[p.nameKey].defaultExpression,timer:null}])),speaking:false,slip:{},curseBy:null,penaltyBefore:false,dawdled:null};
}
// v113: where a guest with authored looks (the Bounty Hunter) sits relative to someone else:
// the opponents sit left to right in SEAT_LAYOUTS order; the player is straight ahead.
function seatColumn(seatId){const opponents=state?.players.slice(1,6)||[],layout=SEAT_LAYOUTS[opponents.length]||SEAT_LAYOUTS[5],index=opponents.findIndex(p=>p.id===seatId);return index<0?null:({w:0,nw:1,n:2,ne:3,e:4})[layout[index]]??2;}
// The face for "look at <target>" (a seat id, a guest id, or 'player'), from the real seating — never mirrored art.
function lookFace(seatId,target){
  const pack=AUTHORED_CHARACTERS[tavernGuests?.seats[seatId]?.id];if(!pack?.looks)return null;
  const toward=target&&target!=='player'&&!/^p\d$/.test(target)?guestSeatOf(target):target;
  if(!toward||toward==='player'||toward==='p0')return pack.looks.ahead;
  const from=seatColumn(seatId),to=seatColumn(toward);if(from===null||to===null||to===from)return pack.looks.ahead;
  return to<from?pack.looks.left:pack.looks.right;
}
function setGuestFace(seatId,expression,duration=1700,toward=null){
  const seat=tavernGuests?.seats[seatId];if(!seat)return;const pack=AUTHORED_CHARACTERS[seat.id],rest=pack.defaultExpression;
  if(expression==='@look')expression=lookFace(seatId,toward);
  clearTimeout(seat.timer);seat.face=expression&&pack.expressions.includes(expression)?expression:rest;render();
  // duration 0 holds the face (a result) until the next hand.
  if(expression&&duration>0){const epoch=sessionEpoch;seat.timer=setTimeout(()=>{if(epoch!==sessionEpoch||tavernGuests?.seats[seatId]!==seat)return;seat.face=rest;render();},motionReduced()?Math.min(duration,900):duration);}
}
function tavernEvent(type,context={}){
  if(!tavernGuests||view!=='game'||isPaused())return false;
  const plan=tavernGuests.director.event(type,{round:session?.round||1,minCards:state?Math.min(...state.players.map(p=>p.hand.length)):9,...context,busy:tavernGuests.speaking||!!audioSystem.voiceSource||Date.now()<(tavernGuests.quietUntil||0),muted:guestsMuted()});
  for(const face of plan.faces)if(!(tavernGuests.speaking&&(tavernGuests.speakingSeat===face.seat||tavernGuests.reacting?.has(face.seat))))setGuestFace(face.seat,face.expression,face.duration,face.toward);
  if(plan.lines.length&&performGuestLines(plan.lines,{result:type==='round_end'||type==='match_end',after:plan.after||[],hush:plan.hush||0})){if(plan.banter)rememberBanter(plan.banter);persist();return true;}
  return false;
}
// A dedicated banter recording, in the player's language (no take in that language: words only).
function resolveBanterLine(reaction){const locale=settings.language==='he'?'he':'en',voice=resolveCharacterVoice(reaction.voice,locale);return {...reaction,locale,caption:reaction.captions?.[locale]||'',voice:voice?reaction.voice:null};}
// A running joke needs to remember earlier evenings ("We are not doing this again.").
function rememberBanter(id){if(!prefs().memory)return;const heard=new Set(settings.heardBanter||[]);if(heard.has(id))return;heard.add(id);settings.heardBanter=[...heard];saveSettings(settings);}
// Lines play one at a time; a banter holds the table's one voice until its last line ends.
// A `silent` line (an English-only exchange in Hebrew) shows its authored words without a voice.
// v115: a line's `react` makes listeners pull a face as it plays (held until they speak; eased back after the
// exchange). `hush`: after the last line the table stays quiet that long.
function performGuestLines(lines,{result=false,after=[],hush=0}={}){
  const guests=tavernGuests,epoch=sessionEpoch;if(!guests)return false;
  const said=lines.map(line=>{const pack=AUTHORED_CHARACTERS[line.guest],words=line.reaction.category==='living'?livingWords(line.reaction):line.reaction.category==='banter'?resolveBanterLine(line.reaction):pack.resolveReaction(line.reaction,settings.language);return staged(line.silent?{...words,voice:null}:words);});
  // An exchange the player could only half follow (a line with no recording, written dialogue off) is not started.
  if(said.some(line=>!line.voice&&!line.shown))return false;
  guests.speaking=true;guests.reacting=new Map();lastQuipAt=Date.now();
  const step=index=>{
    if(epoch!==sessionEpoch||tavernGuests!==guests)return;
    // v107: once an exchange about the player ends, a listener may glance at them (silent face, then back).
    if(index>=lines.length){guests.speaking=false;guests.speakingSeat=null;if(hush)guests.quietUntil=Date.now()+hush;if(!result)for(const [seat,face] of guests.reacting)setGuestFace(seat,face,1500);guests.reacting.clear();if(!result)for(const seat of new Set(lines.map(item=>item.seat)))if(AUTHORED_CHARACTERS[guests.seats[seat]?.id]?.looks)setGuestFace(seat,null);for(const look of after)if(look.seat)setGuestFace(look.seat,look.expression,look.duration);return;}
    const line=lines[index],pack=AUTHORED_CHARACTERS[line.guest],localized=said[index];
    // v113: a speaker with authored looks turns toward whoever the line is addressed to, from the
    // real seating; a listener with looks (in this exchange) turns toward the speaker.
    guests.speakingSeat=line.seat;setGuestFace(line.seat,(pack.looks&&localized.look&&lookFace(line.seat,localized.look))||localized.expression,0);
    if(lines.length>1)for(const other of new Set(lines.map(item=>item.seat)))if(other!==line.seat&&AUTHORED_CHARACTERS[tavernGuests.seats[other]?.id]?.looks)setGuestFace(other,'@look',0,line.seat);
    guests.reacting.delete(line.seat);
    for(const react of line.react||[]){if(react.seat===line.seat)continue;const show=()=>{if(epoch!==sessionEpoch||tavernGuests!==guests||!guests.speaking||guests.speakingSeat===react.seat)return;guests.reacting.set(react.seat,react.expression);setGuestFace(react.seat,react.expression,0);};if(react.delay>0&&!motionReduced())characterSequenceTimers.push(setTimeout(show,react.delay));else show();}
    // v109: inside an exchange the next speaker comes in quickly (120 ms after a line, was 450).
    let done=false;const finish=()=>{if(done||epoch!==sessionEpoch)return;done=true;const beat=lines[index+1]?120:450;const timer=setTimeout(()=>{if(epoch!==sessionEpoch||tavernGuests!==guests)return;if(quip?.player===line.seat){quip=null;}if(!result&&!lines[index+1]?.react?.some(r=>r.seat===line.seat&&!r.delay))setGuestFace(line.seat,null);render();const next=lines[index+1];const gap=setTimeout(()=>step(index+1),next?(motionReduced()?200:next.pause??350):0);characterSequenceTimers.push(gap);},motionReduced()?120:beat);characterSequenceTimers.push(timer);};
    const bubble=()=>{if(epoch!==sessionEpoch||tavernGuests!==guests)return;clearTimeout(quipTimer);quip={player:line.seat,text:localized.caption,lang:localized.locale,guest:true};lastQuipAt=Date.now();render();};
    // A voice that cannot play still reaches the table as words, unless written dialogue is off.
    if(localized.voice)void speakCharacterVoice(localized,{locked:result,onEnded:finish}).then(node=>{if(!node){if(!localized.shown&&prefs().text)bubble();const timer=setTimeout(finish,localized.duration||2400);characterSequenceTimers.push(timer);}});
    else{const timer=setTimeout(finish,localized.duration||2400);characterSequenceTimers.push(timer);}
    if(localized.shown)bubble();
    lastQuipAt=Date.now();
  };
  step(0);return true;
}
// v108 chatter: every 16–24 s of play the table gets a chance to talk about nothing in particular — not only in a lull.
// A card in flight does not cancel the chance: it waits a moment for the voice to be free, then tries.
const TAVERN_CHATTER_MS=[16000,8000];
function scheduleTavernIdle(delay=null){
  clearTimeout(tavernIdleTimer);if(!tavernGuests||view!=='game'||isPaused()||session?.phase!=='round')return;const epoch=sessionEpoch;
  tavernIdleTimer=setTimeout(()=>{if(epoch!==sessionEpoch)return;
    const free=state?.phase==='playing'&&!audioSystem.voiceSource&&!tavernGuests?.speaking&&!(quip&&tavernGuests.seats[quip.player]);
    if(state?.phase==='playing'&&!free){scheduleTavernIdle(1200+Math.random()*1300);return;}
    if(free&&!livingScene())tavernEvent('idle',{current:currentPlayer(state).id});scheduleTavernIdle();},delay??TAVERN_CHATTER_MS[0]+Math.random()*TAVERN_CHATTER_MS[1]);
}
// Turn one table update into at most one table event, with who did it and to whom.
function tavernObserve({played,playedCard,stop,stack,penalty,draw,reverse,closed,crossbowRun,previousCounts}){
  const guests=tavernGuests;if(!guests)return false;
  const counts=Object.fromEntries(state.players.map(p=>[p.id,p.hand.length])),kesh=guestSeatOf('kesh');let spoke=false;const say=(type,context)=>{spoke=tavernEvent(type,context)||spoke;};
  if(stack&&played)guests.curseBy=played.playerId;
  // Kesh's tell: the table answered a move he had checked the stone for.
  const answered=keshTellPending&&kesh&&((played&&played.playerId!==kesh)||(draw&&draw.playerId!==kesh)||!!penalty||stop?.skipped===kesh);
  if(answered){keshTellPending=false;if(penalty?.playerId===kesh||stop?.skipped===kesh)say('omen_failed',{actor:kesh});}
  if(played?.playerId===kesh&&keshPlan?.told&&!keshPlan.consumed){keshPlan.consumed=true;keshTellPending=true;}
  const reached=Object.keys(counts).find(id=>counts[id]===1&&(previousCounts[id]??counts[id])>1);
  if(reached)say('one_card',{actor:reached});
  else if(penalty){say('penalty',{victim:penalty.playerId,amount:penalty.amount||2,source:guests.curseBy,victimCount:counts[penalty.playerId]});delete guests.slip[penalty.playerId];guests.curseBy=null;}
  else if(stop){const victim=stop.skipped,shielder=guests.seats[played?.playerId]?.id;if(guests.seats[victim]||shielder==='veyra'||shielder==='gorvan'||shielder==='bounty_hunter')say('skip',{actor:played?.playerId,victim});else say((counts[victim]??9)<=2?'good_move':'move',{actor:played?.playerId,victim});}
  else if(playedCard?.type===TYPES.KING){const broke=guests.penaltyBefore;say('king',{actor:played.playerId,victim:broke?guests.curseBy:null});if(broke)guests.curseBy=null;}
  else if(reverse)say('reverse',{actor:played?.playerId});
  else if(draw){say('draw',{actor:draw.playerId,slip:!!guests.slip[draw.playerId]});delete guests.slip[draw.playerId];}
  else if(played){const next=state.phase==='playing'?currentPlayer(state).id:null,big=(stack?.amount||0)>=4||(closed&&crossbowRun>=3)||(!!stack&&(counts[next]??9)<=2);say(big?'good_move':'move',{actor:played.playerId,victim:stack?next:null});}
  return spoke;
}

/* ------------------------------------------------------------------ */
/* Screens. Every screen is: world scene (environment + table) + one   */
/* viewport layer. Layout lives in styles.css; markup stays semantic.  */
/* ------------------------------------------------------------------ */
function readSavedSession(){const saved=loadMatch();if(!saved)return null;try{const restored=restoreSession(saved);return restored.mode==='quick'&&restored.game?.players?.length>6?null:restored;}catch{return null;}}
function recordText(record){const won=record?.won||0,lost=Math.max(0,(record?.played||0)-won);return {won,lost};}
function homeHTML(){
  const en=isEnglish(),savedSession=readSavedSession(),resumable=savedSession&&savedSession.phase!=='matchFinished';
  const savedOpponent=savedSession?.mode==='duel'?displayOpponent(getDuelOpponent(savedSession.opponentId||settings.duelOpponent)):null;
  const featured=displayOpponent(getDuelOpponent(featuredDuelOpponent())),featuredRecord=recordText(settings.duelRecords?.[featured.id]),on=prefs(),known=homeLine(recall(),featured.id,settings.language,{relationships:on.relationships,name:settings.playerName});
  const t=en?{
    resumeKicker:'Your seat is kept',resume:{duel:'Continue the Duel',tavern:'Continue the Tavern Match',quick:'Continue Quick Play'},
    quick:'Quick Play',quickSub:'One hand with strangers',tavern:'Tavern Match',tavernSub:tavernPickOn()?'Five rounds · you choose the company':'Five rounds with the regulars',
    duel:'Duel',duelSub:known||DUEL_HOME_LINES.en[featured.id],record:`You <bdi>${featuredRecord.won}</bdi> · ${featured.name} <bdi>${featuredRecord.lost}</bdi>`,rules:'House rules',settings:'Settings'
  }:{
    resumeKicker:toYou('המקום שלכם שמור','המקום שלך שמור'),resume:{duel:'להמשיך בדו־קרב',tavern:'להמשיך במשחק הפונדק',quick:'להמשיך במשחק המהיר'},
    quick:'משחק מהיר',quickSub:'יד אחת עם זרים',tavern:'משחק פונדק',tavernSub:tavernPickOn()?toYou('חמישה סיבובים · אתם בוחרים את החברה','חמישה סיבובים · אתה בוחר את החברה','חמישה סיבובים · את בוחרת את החברה'):'חמישה סיבובים מול הקבועים',
    duel:'דו־קרב',duelSub:known||formOf(DUEL_HOME_LINES.he[featured.id]),record:`${toYou('אתם','אתה','את')} <bdi>${featuredRecord.won}</bdi> · ${featured.name} <bdi>${featuredRecord.lost}</bdi>`,rules:'חוקי הבית',settings:'הגדרות'
  };
  const resumeMeta=!resumable?'':savedSession.mode==='duel'
    ?(en?`${savedOpponent.name} is waiting · Round <bdi>${savedSession.round}</bdi> of <bdi>${savedSession.totalRounds}</bdi>`:`${savedOpponent.name} מחכה · סיבוב <bdi>${savedSession.round}</bdi> מתוך <bdi>${savedSession.totalRounds}</bdi>`)
    :savedSession.mode==='tavern'
      ?(en?`The regulars are waiting · Round <bdi>${savedSession.round}</bdi> of <bdi>${savedSession.totalRounds}</bdi>`:`הקבועים מחכים · סיבוב <bdi>${savedSession.round}</bdi> מתוך <bdi>${savedSession.totalRounds}</bdi>`)
      :(en?`One hand · <bdi>${savedSession.game?.players?.length||settings.playerCount}</bdi> players`:`יד אחת · <bdi>${savedSession.game?.players?.length||settings.playerCount}</bdi> שחקנים`);
  // A game in progress is not a fourth way to play: it is your seat, kept on a slip of paper above the three.
  const resume=resumable?`<button class="resume-seat" data-resume><span class="resume-cards">${cardBackStackHTML('object-cards object-cards-resume',3)}</span><span class="resume-copy"><small class="choice-kicker">${t.resumeKicker}</small><strong>${t.resume[savedSession.mode]||t.resume.quick}</strong><small>${resumeMeta}</small></span></button>`:'';
  return `<main class="app-shell screen-home ${resumable?'has-resume':''} ${motionReduced()?'reduced-motion':''}" dir="${direction()}">${worldSceneHTML('home')}<section class="home-layer">
    <h1 class="home-title"><span class="tavern-sign"><img class="sign-board" src="./assets/brand/tavern-sign.webp" alt="" draggable="false"><img class="primary-runes-logo" src="./assets/brand/runes-wordmark.svg" alt="${en?'RUNES':'RUNES — רונות'}" draggable="false"></span></h1>
    <nav class="home-choices" aria-label="${en?'Ways to play':'דרכי משחק'}">${resume}
      <button class="home-choice duel-choice" data-duel><span class="choice-object duel-cameo"><span class="portrait-card">${characterArtHTML(featured,{context:'cameo'})}</span></span><span class="choice-copy"><strong>${t.duel}</strong><small>${t.duelSub}</small><em class="choice-record">${t.record}</em></span></button>
      <button class="home-choice tavern-choice" data-tavern><span class="choice-object"><img class="object-coins" src="./assets/props/gambling/stacked-coins.webp" alt="" draggable="false"></span><span class="choice-copy"><strong>${t.tavern}</strong><small>${t.tavernSub}</small></span></button>
      <button class="home-choice quick-choice" data-open="quick"><span class="choice-object">${cardBackStackHTML('object-cards',3)}</span><span class="choice-copy"><strong>${t.quick}</strong><small>${t.quickSub}</small></span></button>
    </nav>
    ${on.keepsakes&&tavernMemory.keepsakes.length?`<button class="keepsake-row" data-open-place="book" aria-label="${en?'Things the regulars left with you. Open the tavern’s book.':toYou('דברים שהקבועים השאירו אצלכם. לפתוח את ספר הפונדק.','דברים שהקבועים השאירו אצלך. לפתוח את ספר הפונדק.')}">${tavernMemory.keepsakes.map(item=>`<img class="keepsake keepsake-${item.id}" src="./assets/props/${KEEPSAKES[item.id].art}" alt="" draggable="false">`).join('')}</button>`:''}
    <div class="home-doors">${homePlaceHTML({en,open:placeOpen(),...onCards(),line:placeLine()})}
    <button class="bar-door" data-open-bar aria-label="${en?`The bar. ${purse.coins} coins in your purse`:`הבר. ${purse.coins} מטבעות בארנק`}"><img src="./assets/bar/table/house-ale-full.webp" alt="" draggable="false"><strong>${en?'The bar':'הבר'}</strong><span class="coin-sum"><i aria-hidden="true"></i><bdi>${purse.coins}</bdi></span></button></div>
    <div class="home-tools">${tavernMemory.evenings||tavernMemory.talks?`<button class="tool-button" data-open-place="book">${en?'The book':'ספר הפונדק'}</button><i aria-hidden="true">·</i>`:''}<button class="tool-button" data-open="rules">${t.rules}</button><i aria-hidden="true">·</i><button class="tool-button" data-open="settings">${t.settings}</button></div>
  </section>${sheetHTML()}</main>`;
}
// The duel table: the four voiced regulars, one at a time, sitting across from
// you. Swipe (or use the arrows/keys) to see the others; which one is waiting
// first changes every visit. The other nine regulars are a random draw.
const DUEL_KICKERS=Object.freeze({
  en:{bramm:'The house champion',edrin:'Thirty years at this table',ragna:'Wants more gold on the table',kesh:'Reads the table by its signs',veyra:'Knows a proper curse when she sees one',gorvan:'The house insists on “Lord”',bounty_hunter:'Has time to kill'},
  he:{bramm:'אלוף הבית',edrin:'שלושים שנה ליד השולחן הזה',ragna:'רוצה יותר זהב על השולחן',kesh:'קורא את השולחן לפי הסימנים',veyra:'מזהה קללה אמיתית כשהיא רואה אחת',gorvan:'הבית מתעקש על ״לורד״',bounty_hunter:'יש לו זמן להרוג'}
});
const DUEL_HOME_LINES=Object.freeze({
  en:{bramm:'Bramm waits. “Still unbeaten.”',edrin:'Edrin has saved you a seat.',ragna:'Ragna waits. “Sit straight.”',kesh:'Kesh waits. “The signs are quiet tonight.”',veyra:'Veyra waits. “Oh. This will be interesting.”',gorvan:'Gorvan, the Vampire Lord, waits. “Shall we?”',bounty_hunter:'The Bounty Hunter waits. “Hello.”'},
  he:{bramm:'בראם מחכה. ״עדיין בלתי־מנוצח.״',edrin:{neutral:'אדרין שמר לכם מקום.',masculine:'אדרין שמר לך מקום.',feminine:'אדרין שמר לך מקום.'},ragna:{neutral:'ראגנה מחכה. ״לשבת ישר.״',masculine:'ראגנה מחכה. ״שב ישר.״',feminine:'ראגנה מחכה. ״שבי ישר.״'},kesh:'קֶשׁ מחכה. ״הסימנים שקטים הלילה.״',veyra:'ויירה מחכה. ״או. זה הולך להיות מעניין.״',gorvan:'גורבן, לורד הערפדים, מחכה. ״שנתחיל?״',bounty_hunter:'צייד הראשים מחכה. ״שלום.״'}
});
let duelIndex=VOICED_OPPONENTS.indexOf(homeGuest(recall(),VOICED_OPPONENTS,{relationships:prefs().relationships}));
const featuredDuelOpponent=()=>VOICED_OPPONENTS[duelIndex]||VOICED_OPPONENTS[0];
function rerollDuelFeature(){duelIndex=VOICED_OPPONENTS.indexOf(homeGuest(recall(),VOICED_OPPONENTS,{relationships:prefs().relationships}));}
function duelRecordHTML(opponent){const en=isEnglish(),{won,lost}=recordText(settings.duelRecords?.[opponent.id]);return `<span class="chalk-record" aria-label="${en?`${won} wins, ${lost} losses`:`${won} ניצחונות, ${lost} הפסדים`}"><bdi>${won}</bdi><i>–</i><bdi>${lost}</bdi></span>`;}
function duelSitLabel(opponent){return isEnglish()?`Sit down with ${opponent.name}`:`לשבת מול ${opponent.name}`;}
// The house title on a plate. Beat Bramm once and his changes for good.
function epithetOf(opponent){if(opponent.id==='bramm'&&prefs().relationships&&tavernMemory.people.bramm?.won)return isEnglish()?'Formerly Unbeaten':'לשעבר הבלתי־מנוצח';return opponent.descriptor.split(' · ')[0];}
function duelSelectHTML(){
  const en=isEnglish(),cast=VOICED_OPPONENTS.map(id=>displayOpponent(getDuelOpponent(id))),current=cast[duelIndex]||cast[0];
  const slide=(opponent,index)=>{const attitude=opponent.descriptor.split(' · ')[1],title=epithetOf(opponent);return `<article class="duel-slide opponent-${opponent.id}" data-slide="${index}" aria-roledescription="${en?'slide':'שקופית'}" aria-label="${opponent.name}" ${index===duelIndex?'':'aria-hidden="true" inert'}>
      <div class="duel-slide-art">${characterArtHTML(opponent,{context:'select'})}</div>
      <div class="duel-plate"><small class="champion-kicker">${(prefs().relationships&&tavernMemory.people[opponent.id]&&bondWords(opponent.id,tavernMemory.people[opponent.id],settings.language))||DUEL_KICKERS[en?'en':'he'][opponent.id]||''}</small><b>${opponent.name}</b><span class="duel-plate-title">${title}${attitude?`<span class="duel-plate-attitude"> · <em>${attitude}</em></span>`:''}</span>${duelRecordHTML(opponent)}</div>
    </article>`;};
  const dots=cast.map((opponent,index)=>`<button class="duel-dot ${index===duelIndex?'is-current':''}" data-duel-go="${index}" aria-label="${opponent.name}" ${index===duelIndex?'aria-current="true"':''}></button>`).join('');
  return `<main class="app-shell screen-select screen-duel ${motionReduced()?'reduced-motion':''}" dir="${direction()}">${worldSceneHTML('select')}<section class="duel-layer">
    <header class="select-head"><button class="icon-button back-button" data-home aria-label="${en?'Back':'חזרה'}"><span aria-hidden="true">${en?'‹':'›'}</span></button><div><small>${en?'The regulars have kept a seat':toYou('הקבועים שמרו לכם מקום','הקבועים שמרו לך מקום')}</small><h1>${en?'Who sits across from you?':toYou('מי יישב מולכם?','מי יישב מולך?')}</h1></div></header>
    <div class="duel-carousel" data-carousel role="region" aria-roledescription="${en?'carousel':'קרוסלה'}" aria-label="${en?'Opponents':'יריבים'}">
      <div class="duel-track" style="--index:${duelIndex}">${cast.map(slide).join('')}</div>
      <button class="duel-arrow duel-prev" data-duel-step="-1" aria-label="${en?'Previous opponent':'היריב הקודם'}"><span aria-hidden="true">‹</span></button>
      <button class="duel-arrow duel-next" data-duel-step="1" aria-label="${en?'Next opponent':'היריב הבא'}"><span aria-hidden="true">›</span></button>
    </div>
    <div class="duel-controls">
      <div class="duel-dots" role="group" aria-label="${en?'Choose an opponent':'בחירת יריב'}">${dots}</div>
      <button class="primary-button duel-sit" data-opponent="${current.id}">${duelSitLabel(current)}</button>
      <div class="duel-other"><button class="random-regular" data-random-opponent><img src="./assets/props/gambling/dice-pair.webp" alt="" draggable="false"><span>${en?'Or a random regular':'או יריב אקראי מהקבועים'}</span></button>${prefs().text?`<button class="random-regular just-talk" data-just-talk>${en?'Just talk':'רק לדבר'}</button>`:''}</div>
      <p class="select-note">${en?'Five rounds, one opponent. Every card left in a losing hand is a point.':'חמישה סיבובים מול יריב אחד. כל קלף שנשאר ביד המפסידה שווה נקודה.'}</p>
    </div>
  </section>${sheetHTML()}</main>`;
}
function bindDuelCarousel(){
  const carousel=root.querySelector('[data-carousel]');if(!carousel)return;
  const track=carousel.querySelector('.duel-track'),count=VOICED_OPPONENTS.length,sign=direction()==='rtl'?1:-1;
  const sync=(dx=0,animate=true)=>{
    track.classList.toggle('dragging',!animate);track.style.setProperty('--index',duelIndex);track.style.setProperty('--drag',`${dx}px`);
    track.querySelectorAll('.duel-slide').forEach((node,index)=>{const on=index===duelIndex;node.toggleAttribute('inert',!on);if(on)node.removeAttribute('aria-hidden');else node.setAttribute('aria-hidden','true');});
    root.querySelectorAll('[data-duel-go]').forEach((dot,index)=>{dot.classList.toggle('is-current',index===duelIndex);if(index===duelIndex)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
    const opponent=displayOpponent(getDuelOpponent(VOICED_OPPONENTS[duelIndex])),sit=root.querySelector('.duel-sit');if(sit){sit.dataset.opponent=opponent.id;sit.textContent=duelSitLabel(opponent);}
  };
  const go=index=>{duelIndex=(index+count)%count;sync();void authoredCharacter(VOICED_OPPONENTS[duelIndex])?.preload();};
  root.querySelectorAll('[data-duel-step]').forEach(button=>button.onclick=()=>{tapFeedback('play',settings);go(duelIndex+Number(button.dataset.duelStep));});
  root.querySelectorAll('[data-duel-go]').forEach(button=>button.onclick=()=>go(Number(button.dataset.duelGo)));
  let startX=0,startY=0,dx=0,dragging=false,pointer=null,startTime=0;
  carousel.onpointerdown=event=>{if(event.target.closest('button'))return;pointer=event.pointerId;startX=event.clientX;startY=event.clientY;dx=0;dragging=false;startTime=event.timeStamp;};
  carousel.onpointermove=event=>{if(event.pointerId!==pointer)return;const mx=event.clientX-startX,my=event.clientY-startY;if(!dragging){if(Math.abs(mx)<8||Math.abs(mx)<Math.abs(my))return;dragging=true;carousel.setPointerCapture?.(event.pointerId);}dx=mx;sync(dx,false);};
  const end=event=>{if(event.pointerId!==pointer)return;pointer=null;if(!dragging){return;}dragging=false;const width=carousel.clientWidth||1,fast=Math.abs(dx)/Math.max(1,event.timeStamp-startTime)>.45;
    // Finger left in LTR (right in RTL) brings the next opponent in.
    if(Math.abs(dx)>width*.18||(fast&&Math.abs(dx)>24))go(duelIndex+(dx*sign>0?1:-1));else sync();};
  carousel.onpointerup=end;carousel.onpointercancel=end;
  sync();
}
function startDuelWith(id,button){if(root.querySelector('[data-opponent].loading,[data-random-opponent].loading,[data-abandon].loading'))return;settings.duelOpponent=id;saveSettings(settings);clearMatch();button?.classList.add('loading');button?.setAttribute('aria-busy','true');return startSession('duel').catch(error=>{console.error('Unable to prepare duel assets',error);button?.classList.remove('loading');button?.setAttribute('aria-busy','false');});}
// ── Tavern Match: choosing the company (v114) ─────────────────────────────────
// Settings → "Choose your Tavern opponents" (off by default). When it is on, every new Tavern Match
// starts here: the player seats three of the voiced cast. Once one or two are chosen, the guests
// who would talk most with them are lit like a seat by the candles (recommendTavernCompany counts
// the real banter exchanges). "Or let the evening decide" keeps the usual roll for the company.
let tavernPicks=[];
const tavernPickOn=()=>!!settings.tavernPickGuests&&settings.tavernGuestMode!=='off';
function openTavernPick(){
  tavernPicks=(settings.tavernPicks||[]).filter(id=>VOICED_GUEST_KEYS.includes(id)).slice(0,3);
  view='tavernSelect';sheet=null;render();
}
const pickName=id=>displayOpponent(getDuelOpponent(id)).name.replace(/\u00a0/g,' ');
function joinNames(names){const en=isEnglish();if(names.length<2)return names[0]||'';return en?`${names.slice(0,-1).join(', ')} and ${names.at(-1)}`:`${names.slice(0,-1).join(', ')} ו${names.at(-1)}`;}
const TALK_ICON='<svg viewBox="0 0 16 14" aria-hidden="true"><path d="M2.2 1.5h11.6c.7 0 1.2.5 1.2 1.2v6.1c0 .7-.5 1.2-1.2 1.2H7.4L4 12.6V10H2.2C1.5 10 1 9.5 1 8.8V2.7c0-.7.5-1.2 1.2-1.2z"/></svg>';
function tavernSelectHTML(){
  const en=isEnglish(),picks=tavernPicks,full=picks.length>=3,advice=recommendTavernCompany(picks,VOICED_GUEST_KEYS);
  const picked=picks.map(pickName),need=3-picks.length;
  const hint=!picks.length?(en?'Pick three. Once you choose, the lit seats are the best company.':`${toYou('בחרו','בחר','בחרי')} שלושה. אחרי הבחירה הראשונה, המקומות המוארים הם החברה הטובה ביותר.`)
    :full?(advice.table?(en?`${advice.table} conversations can happen at this table.`:`${advice.table} שיחות יכולות לקרות סביב השולחן הזה.`):(en?'A quiet table tonight.':'שולחן שקט הלילה.'))
    :(en?`The lit seats have the most to say to ${joinNames(picked)}.`:`למקומות המוארים יש הכי הרבה מה לומר ל${joinNames(picked)}.`);
  const tile=id=>{
    const opponent=displayOpponent(getDuelOpponent(id)),index=picks.indexOf(id),on=index>=0,lit=advice.suggested.includes(id),talk=on||full?0:advice.talk[id]||0;
    const title=opponent.descriptor.split(' · ')[0],name=opponent.name;
    const talkLabel=en?`${talk} ${talk===1?'conversation':'conversations'} with ${joinNames(picked)}`:`${talk===1?'שיחה אחת':`${talk} שיחות`} עם ${joinNames(picked)}`;
    const label=`${name.replace(/\u00a0/g,' ')}, ${title}${lit?(en?' — good company':' — חברה טובה'):''}`;
    return `<button class="pick-tile opponent-${id} ${on?'is-picked':''} ${lit?'is-lit':''} ${full&&!on?'is-resting':''}" data-pick="${id}" aria-pressed="${on}" aria-label="${label}">
      <span class="pick-portrait"><img src="${AUTHORED_CHARACTERS[id].expressionURL(AUTHORED_CHARACTERS[id].defaultExpression)}" alt="" draggable="false">${on?`<i class="pick-seal" aria-hidden="true">${index+1}</i>`:''}</span>
      <span class="pick-plate"><b${nameFitAttr(id)}>${name}</b><small>${title}</small></span>
      ${talk&&picks.length?`<span class="pick-talk" title="${talkLabel}" aria-label="${talkLabel}">${TALK_ICON}<bdi>${talk}</bdi></span>`:''}
    </button>`;};
  const sit=full?(en?'Sit down at the table':'לשבת לשולחן'):(en?`Choose ${['','one','two','three'][need]} more`:`לבחור עוד ${['','אחד','שניים','שלושה'][need]}`);
  return `<main class="app-shell screen-select screen-tavern-pick ${motionReduced()?'reduced-motion':''}" dir="${direction()}">${worldSceneHTML('select')}<section class="pick-layer">
    <header class="select-head"><button class="icon-button back-button" data-home aria-label="${en?'Back':'חזרה'}"><span aria-hidden="true">${en?'‹':'›'}</span></button><div><small>${en?'Tavern Match · five rounds':'משחק פונדק · חמישה סיבובים'}</small><h1>${en?'Who joins you tonight?':toYou('מי יצטרף אליכם הערב?','מי יצטרף אליך הערב?','מי יצטרף אלייך הערב?')}</h1></div></header>
    <p class="pick-hint" role="status" aria-live="polite">${hint}</p>
    <div class="pick-grid ${advice.suggested.length?'has-advice':''}" role="group" aria-label="${en?'Choose three opponents':'בחירת שלושה יריבים'}">${VOICED_GUEST_KEYS.map(tile).join('')}</div>
    <div class="pick-controls">
      <button class="primary-button pick-sit" data-pick-sit ${full?'':'disabled aria-disabled="true"'}>${sit}</button>
      <button class="random-regular" data-pick-random><img src="./assets/props/gambling/dice-pair.webp" alt="" draggable="false"><span>${en?'Or let the evening decide':'או שהערב יחליט'}</span></button>
    </div>
  </section>${sheetHTML()}</main>`;
}
function bindTavernPick(){
  if(view!=='tavernSelect')return;
  root.querySelectorAll('[data-pick]').forEach(button=>button.onclick=()=>{
    const id=button.dataset.pick,index=tavernPicks.indexOf(id);tapFeedback('play',settings);
    if(index>=0)tavernPicks.splice(index,1);
    // A full table swaps out the most recent choice rather than refusing the tap.
    else{if(tavernPicks.length>=3)tavernPicks.pop();tavernPicks.push(id);void AUTHORED_CHARACTERS[id]?.preload();}
    render();requestAnimationFrame(()=>root.querySelector(`[data-pick="${id}"]`)?.focus({preventScroll:true}));
  });
  const begin=(guests,button)=>{if(root.querySelector('.pick-controls .loading,[data-abandon].loading'))return;button?.classList.add('loading');button?.setAttribute('aria-busy','true');clearMatch();
    startSession('tavern',null,{guests}).catch(error=>{console.error('Unable to prepare the Tavern table',error);button?.classList.remove('loading');button?.setAttribute('aria-busy','false');});};
  root.querySelector('[data-pick-sit]')?.addEventListener('click',event=>{if(tavernPicks.length<3)return;settings.tavernPicks=[...tavernPicks];saveSettings(settings);requestStart(button=>begin([...tavernPicks],button),event.currentTarget);});
  root.querySelector('[data-pick-random]')?.addEventListener('click',event=>requestStart(button=>begin(null,button),event.currentTarget));
}
// ── The bar ───────────────────────────────────────────────────────────────────
// One visit. Whoever you are playing with, or just played with, is there too; otherwise it is
// whoever happens to be leaning on the counter. Hedda speaks in words only, like all of it.
const barLine=line=>line&&prefs().text?line.captions[isEnglish()?'en':'he']:'';
const barFace=(id,face)=>{const pack=AUTHORED_CHARACTERS[id];return pack?pack.expressionURL(prefs().faces&&pack.expressions.includes(face)?face:pack.defaultExpression):`./assets/characters/table/${id}-seated.webp`;};
const barCameo=(id,face)=>{const [x,y,z]=headOf(id,prefs().faces?face:'');return `<span class="order-face" style="--x:${x};--y:${y};--z:${z}"><img src="${barFace(id,face)}" alt="" onerror="this.onerror=null;this.src='${barFace(id)}'"></span>`;};
const heard=(...lines)=>settle(now=>({ok:true,purse:noteHeard(now,lines.filter(Boolean).map(line=>line.id))}));
const newOrder=()=>`buy:${Date.now()}:${Math.random().toString(36).slice(2,8)}`;
// What this person calls you: nothing, until they have been told.
const nameFor=id=>!prefs().memory||tavernMemory.people[id]?.calls===settings.playerName?settings.playerName:'';
function barCompany(saved){
  if(saved&&saved.mode!=='quick')return personIds(saved);
  if(purse.company.ids.length&&Date.now()-purse.company.at<6*3600000)return purse.company.ids;
  const ids=[],pool=[...VOICED_OPPONENTS];while(ids.length<3&&pool.length)ids.push(...pool.splice(pool.indexOf(homeGuest(recall(),pool,{relationships:prefs().relationships})),1));return ids;
}
function keeperContext(extra={}){
  const on=prefs(),name=settings.playerName,first=!purse.keeper.visits,fresh=on.memory&&!first?freshName(purse.keeper,name):null,traits=traitsOf(name),night=purse.company,last=night.mode&&Date.now()-night.at<2*3600000&&bar?.from!=='table'?night:null;
  return {first,fresh,traits,you:name,old:purse.keeper.calls||'',other:traits.other,nameless:!name,moved:on.memory&&!first&&tavernMemory.arrivedAt>purse.keeper.lastAt,evenings:on.memory?tavernMemory.evenings:0,titles:on.memory?tavernMemory.tavern.won:0,rounds:on.memory?purse.rounds:0,last,name:last?personName(last.ids[0]):'',waiting:bar?.from==='table',days:on.memory&&purse.keeper.lastAt?Math.floor((Date.now()-purse.keeper.lastAt)/86400000):0,hour:new Date().getHours(),coins:purse.coins,company:bar?.company||[],usual:favouriteOf(purse),rematch:on.memory&&on.relationships&&tavernMemory.people.bramm?.last?.mode==='duel'&&tavernMemory.people.bramm.last.won,...extra};
}
// Once in a while Hedda is the one who notices your face (living/looks.js).
function keeperNotices(){
  if(!prefs().memory||!purse.keeper.visits||Math.random()>LOOK_CHANCE)return null;const memory=recall(),face=faceSeen(),line=remarks(memory,face).hedda;if(!line||keeperContext().fresh)return null;
  seenAs(memory,face,line[0]);rememberLine(memory,line[0]);saveTavern();return bar.keeper={id:line[0],face:line[1],captions:{en:line[2],he:addressed(line[3])}};
}
function keeperTurn(kind,extra){const line=keeperSays(kind,keeperContext(extra),{heard:purse.heard});if(line){bar.keeper=line;heard(line);if(/^hedda_n_/.test(line.id))hearKeeperName();}return line;}
// Hedda has said your name back to you (or noticed it is gone): from now on she knows.
function hearKeeperName(){settle(now=>{const {calls,...keeper}=now.keeper;return {ok:true,purse:{...now,keeper:settings.playerName?{...keeper,calls:settings.playerName}:keeper}};});}
// What the bar sounds like. Coins first, then the pour, then the cup in front of you; leaving cuts it short.
let barCues=[];
const hushBar=()=>{audioSystem.cancel(barCues);barCues=[];};
const barCue=(name,delay=0)=>{const cue=audioSystem.play(name,{delay});if(delay)barCues.push(cue);};
function serveSound(item,{paid=false,round=false,back=false}={}){
  hushBar();let at=0;if(paid){barCue('barPay');at=520;}if(back){barCue('barCoinsBack',at);if(!paid)return;at+=900;}
  barCue(item.sound.pour,at);barCue(round?'barRound':item.sound.cup,at+1420);
}
function openBar(){
  audioSystem.stopVoice();
  hushBar();
  const inGame=view==='game';
  if(inGame){flushPendingAction();persist();sessionEpoch++;pauseGameTimers({leaving:true});clearTimeout(deckAudioTimer);}
  const saved=inGame?session:readSavedSession(),unfinished=saved&&saved.phase!=='matchFinished';
  bar={away:prefs().memory&&purse.keeper.lastAt?Math.floor((Date.now()-purse.keeper.lastAt)/86400000):0,from:inGame?(unfinished?'table':'slip'):'home',company:barCompany(inGame||unfinished?saved:null),item:null,to:'you',order:newOrder(),offer:null,result:null,guest:null,note:'',keeper:null};
  const gift=houseGift(purse,{cheapest,won:bar.from==='slip'&&purse.company.won}),favour=gift||(purse.table.you&&purse.table.you.sips<3)?null:returnsFavour(recall(),bar.company);
  if(gift){if(gift.why==='first')keeperTurn('enter');else keeperTurn('gift',{broke:gift.why==='broke'});bar.offer={id:newOrder(),item:gift.item,by:'house'};}
  else{if(!keeperNotices())keeperTurn('enter');if(favour){bar.offer={id:newOrder(),item:favour.item,by:favour.id,line:favour.line};bar.guest={id:favour.id,face:favour.line.face};heard(favour.line);}}
  settle(now=>({ok:true,purse:{...now,keeper:{...now.keeper,visits:now.keeper.visits+1,lastAt:Date.now()}}}));
  view='bar';sheet=null;selected=null;audioSystem.setSettings(settings);audioSystem.loadBar();barCue('barEnter');if(settings.ambience)audioSystem.startAmbience({place:'bar'});render();
}
function barScreenHTML(){
  const glass=tonight(purse.table.you)?purse.table.you:null;
  return `<main class="app-shell screen-bar ${motionReduced()?'reduced-motion':''}" dir="${direction()}">${barHTML({language:settings.language,coins:purse.coins,item:bar.item,to:bar.to,from:bar.from==='home'?'home':'game',note:bar.note,yours:glass,back:bar.talk?(isEnglish()?`Back to ${anyName(bar.talk.who)}`:`חזרה אל ${anyName(bar.talk.who)}`):'',whoIsIn:prefs().text&&!bar.talk?whoIsInHTML({language:settings.language,hedda:anyName('hedda'),people:bar.from==='table'?[]:VOICED_OPPONENTS.map(id=>({id,short:(NAME_FORMS[id]?.[isEnglish()?'en':'he']||[personName(id)]).at(-1),cameo:barCameo(id)}))}):'',nameless:!settings.playerName&&prefs().text,
    company:bar.company.map(id=>({id,name:personName(id),short:(NAME_FORMS[id]?.[isEnglish()?'en':'he']||[personName(id)]).at(-1),cameo:barCameo(id)})),
    keeper:{face:prefs().faces?bar.keeper?.face||'neutral':'neutral',text:barLine(bar.keeper)},guest:bar.guest?{face:barFace(bar.guest.id,bar.guest.face),rest:barFace(bar.guest.id)}:null,
    offer:bar.offer&&{...bar.offer,name:bar.offer.by==='house'?'':personName(bar.offer.by),line:barLine(bar.offer.line)},
    result:bar.result&&{...bar.result,outcomes:bar.result.outcomes.map(one=>({...one,name:personName(one.id),cameo:barCameo(one.id,one.line?.face),text:barLine(one.line)}))}})}${sheetHTML()}</main>`;
}
// Pay: decide who takes it, charge exactly for those cups in one transaction, then tell everybody.
function payForOrder(){
  const item=itemOf(bar.item);if(!item||bar.result||bar.offer)return;
  const round=bar.to==='round',asked=bar.to==='you'?[]:round?bar.company:[bar.to],yours=round||bar.to==='you',quoted=priceOf(item.id,asked.length+(yours?1:0));
  if(quoted>purse.coins){barCue('barPurseEmpty');keeperTurn('short',{short:quoted-purse.coins});render();return;}
  const night=purse.company,last=bar.from!=='table'&&night.mode&&tonight(night)?{mode:night.mode,won:night.won,champion:night.champion,people:night.ids}:null;
  const outcomes=asked.map(id=>offer(recall(),id,item.id,{glass:tonight(purse.table.guests[id])?purse.table.guests[id]:null,last,round,heard:purse.heard,you:nameFor(id)})),takers=outcomes.filter(one=>one.took).map(one=>one.id),to=[...(yours?['you']:[]),...takers];
  let paid=0;
  if(to.length){
    const done=settle(now=>buy(now,{id:bar.order,item:item.id,to,round:round&&takers.length>0}));
    if(!done.ok){bar.note=done.why==='short'?(isEnglish()?'Your purse is lighter than it was. You weren’t charged.':toYou('בארנק נשאר פחות משהיה. לא חויבתם.','בארנק נשאר פחות משהיה. לא חויבת.')):done.why==='repeated'?'':(isEnglish()?'Hedda couldn’t write it down, so you weren’t charged.':toYou('הֶדָה לא הצליחה לרשום את זה, ולכן לא חויבתם.','הֶדָה לא הצליחה לרשום את זה, ולכן לא חויבת.'));render();return;}
    paid=done.total;feedback('coin',settings);
  }
  if(prefs().memory&&outcomes.length){
    const at=Date.now();for(const one of outcomes)rememberDrink(tavernMemory,one.id,{item:item.id,took:one.took,at});
    // The first round you ever bought, and any round of the Reserve, is something people tell.
    if(round&&takers.length&&(purse.rounds===1||item.id==='crimson-reserve'))rememberPage(tavernMemory,{k:takers.length>1?'round':'round_one',who:takers,at,w:item.id==='crimson-reserve'?3:2});
    saveTavern();
  }
  serveSound(item,{paid:paid>0,round:round&&takers.length>0,back:takers.length<asked.length});
  heard(...outcomes.map(one=>one.line));keeperTurn(!takers.length&&!yours?'refused':round?'round':yours?'you':'treat',{item:item.id,how:outcomes[0]?.how});
  const speaker=outcomes.filter(one=>AUTHORED_CHARACTERS[one.id]).toSorted((a,b)=>b.took-a.took)[0];bar.guest=speaker?{id:speaker.id,face:speaker.line?.face}:null;
  bar.result={item:item.id,outcomes,paid,took:takers.length,yours};render();focusBar('[data-leave-bar].primary-button');
}
function focusBar(selector){requestAnimationFrame(()=>root.querySelector(selector)?.focus({preventScroll:true}));}
function leaveBar(button){
  if(button?.classList.contains('loading'))return;hushBar();
  if(bar.talk){const {who,from,log}=bar.talk;bar.talk=null;openTalk(who,from,{back:true,log});return;}
  if(bar.from!=='home'){button?.classList.add('loading');audioSystem.stopAmbience();const saved=loadMatch();if(saved){startSession(saved.mode,saved);return;}}
  audioSystem.stopAmbience();audioSystem.stopMusic(true);bar=null;view='home';render();focusBar('.bar-door');
}
// ── Conversations ─────────────────────────────────────────────────────────────
// `talk` is the one you are in: who, where you came from, what is on the paper now, what they have
// still to say (`queue`), what you may answer, and what comes after that whatever you answer (`tail`).
let talk=null,answering=false;
const anyName=id=>id==='hedda'?KEEPER.name[isEnglish()?'en':'he']:personName(id),anyNames=id=>id==='hedda'?KEEPER.name:{en:localizeDuelOpponent(getDuelOpponent(id),'en').name.replace('\u00a0',' '),he:getDuelOpponent(id).name.replace('\u00a0',' ')};
const talkFacts=()=>{const on=prefs(),liked=itemOf(favouriteOf(purse));return {name:settings.playerName,remembers:on.memory,relationships:on.relationships,colourName:colorName,coins:purse.coins,favourite:liked?.name||null,heddaKnows:!on.memory||(purse.keeper.calls||'')===settings.playerName,company:bar?.company||[],heddaDays:bar?.away||0};};
// A recorded word as you sit down, now and then, heard before anything is read. Never over the writing.
const TALK_VOICES=Object.freeze({bramm:'bramm_idle_02',edrin:'edrin_idle_01',ragna:'ragna_good_move_03',kesh:'kesh_omen_01',veyra:'veyra_intro_02',gorvan:'gorvan_idle_02',bounty_hunter:'bounty_hunter_intro_01'}),greetedAloud=new Set();
function openTalk(who,from,{back=false,log=[]}={}){
  hushBar();const memory=recall();sitDown(memory,who);void AUTHORED_CHARACTERS[who]?.preload();
  talk={who,from,log,queue:[],beat:null,said:'',replies:[],tail:[],topics:[],values:{},ended:false,voice:null};
  const c=talkContext(memory,who,talkFacts()),first=back?quiet(c):greeting(c);talk.values={rival:c.latest?anyNames(c.latest.id):''};
  view='talk';sheet=null;selected=null;audioSystem.setSettings(settings);if(settings.ambience)audioSystem.startAmbience({place:'bar'});
  begin(first);const name=TALK_VOICES[who],voice=!back&&prefs().voice&&!greetedAloud.has(who)&&resolveCharacterVoice(name,settings.language);
  if(voice){
    greetedAloud.add(who);talk.queue=[talk.beat,...talk.queue];talk.beat={face:first.beats[0].face,en:voice.caption,he:voice.caption};talk.voice=name;const mine=talk;
    // When it has been said the written line follows by itself; a tap gets there sooner.
    const on=()=>{if(talk===mine&&mine.voice===name)nextBeat();};
    void speakCharacterVoice({voice:name,locale:settings.language,priority:'HIGH'},{onEnded:()=>setTimeout(on,350)}).then(node=>{if(!node)on();});
  }
  render();
}
// Put an entry on the paper. Told is told from the first line, so leaving halfway does not repeat it.
function begin(entry,said=''){
  turnPage();  const memory=recall();hear(memory,entry);Object.assign(talk,{queue:[...entry.beats],said,replies:entry.replies,tail:entry.tail,values:{...talk.values,...(entry.values||{})}});
  talk.beat=talk.queue.shift();refreshTopics();saveTavern();
}
// What is on the paper now moves up into what has been said. The whole sitting stays there to be read again.
function turnPage(){
  if(!talk.beat)return;const beat=wordsOf(talk.beat,talkContext(recall(),talk.who,talkFacts()),talk.values);
  if(talk.said)talk.log.push({said:talk.said});talk.log.push({name:anyName(talk.beat.who||talk.who),text:beat[isEnglish()?'en':'he']});talk.said='';
}
// The newest words are in view, from their first line if they are longer than the paper.
function scrollTalk({still=false}={}){
  const log=root.querySelector('.talk-log'),now=log?.querySelector('.talk-now');if(!now)return;
  const end=log.scrollHeight-log.clientHeight,top=Math.max(0,Math.min(end,now.offsetTop-6)),calm=still||motionReduced(),shade=()=>{log.classList.toggle('is-scrolled',log.scrollTop>4);if(talk)talk.scroll=log.scrollTop;};
  log.scrollTop=Math.min(talk?.scroll||0,end);log.onscroll=shade;log.scrollTo({top:now.offsetHeight>log.clientHeight?top:end,behavior:calm?'auto':'smooth'});shade();
}
function refreshTopics(){talk.topics=topicsFor(talkContext(recall(),talk.who,talkFacts()),{nameOf:anyNames});}
function nextBeat(){if(talk.voice){talk.voice=null;audioSystem.stopVoice();}if(talk.queue.length){turnPage();talk.beat=talk.queue.shift();}render();focusTalk();}
const focusTalk=()=>focusBar('.talk-more button,.say-list .say');
function talkScreenHTML(){
  const k=isEnglish()?'en':'he',c=talkContext(recall(),talk.who,talkFacts()),values={...talk.values},beat=wordsOf(talk.beat,c,values),more=talk.queue.length>0,known=VOICED_OPPONENTS.includes(talk.who),speaker=talk.beat.who||talk.who;
  const face=prefs().faces?talk.beat.face:'',art=speaker==='hedda'?KEEPER.art(face||'neutral'):barFace(speaker,face),say=(text,extra={})=>wordsOf(text,c,{...values,...extra})[k];
  return `<main class="app-shell screen-bar screen-talk ${motionReduced()?'reduced-motion':''}" dir="${direction()}">${talkHTML({language:settings.language,log:talk.log,who:talk.who,name:anyName(talk.who),face:art,rest:speaker==='hedda'?KEEPER.art('neutral'):barFace(speaker),speaker:anyName(speaker),text:beat[k],said:talk.said,you:settings.avatarId?faceCardHTML(settings.avatarId,{className:'is-small is-tiny'}):'',more,replies:more?[]:talk.replies.map(one=>say(one.say)),topics:talk.topics.map(entry=>say(entry.ask,entry.values)),ended:talk.ended,canDrink:bar?.from!=='table',canPlay:known})}${sheetHTML()}</main>`;
}
function leaveTalk(){
  const from=talk?.from;talk=null;audioSystem.stopVoice();
  if(from==='bar'&&bar){Object.assign(bar,{item:null,result:null,guest:null,note:'',to:'you',order:newOrder()});view='bar';render();focusBar('.who-is-in button');return;}
  audioSystem.stopAmbience();bar=null;view=from==='select'?'duelSelect':'home';render();
}
function bindTalk(){
  root.querySelectorAll('[data-talk-to]').forEach(b=>b.onclick=()=>{tapFeedback('play',settings);openTalk(b.dataset.talkTo,'bar');});
  root.querySelector('[data-just-talk]')?.addEventListener('click',()=>{bar=null;openTalk(featuredDuelOpponent(),'select');});
  root.querySelectorAll('[data-slip-say]').forEach(b=>b.onclick=()=>{
    const closing=session?.living?.closing,entry=slipEntry(closing?.replies);if(!entry||closing.picked!==null)return;closing.picked=+b.dataset.slipSay;answering=false;const beat=entry.replies[closing.picked].beats[0];keep(recall(),entry.replies[closing.picked]);persist();
    // Whoever it was said to pulls the face that goes with it.
    if(isAuthoredDuel())setCharacterExpression(beat.face);else{const seat=guestSeatOf(entry.who);if(seat)setGuestFace(seat,beat.face,0);}
    render();});
  root.querySelector('[data-slip-answer]')?.addEventListener('click',()=>{answering=true;render();focusBar('.slip-say .say');});
  if(view!=='talk')return;
  scrollTalk();const spoken=b=>b.querySelector('span:not(.key)').textContent;
  root.querySelectorAll('[data-leave-talk]').forEach(b=>b.onclick=leaveTalk);
  root.querySelectorAll('[data-talk-on]').forEach(b=>b.onclick=nextBeat);
  root.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{const entry=talk.topics[+b.dataset.topic];tapFeedback('play',settings);begin(entry,spoken(b));render();focusTalk();});
  root.querySelectorAll('[data-reply]').forEach(b=>b.onclick=()=>{const reply=talk.replies[+b.dataset.reply];tapFeedback('play',settings);turnPage();keep(recall(),reply);talk.queue=[...reply.beats,...talk.tail];talk.replies=[];talk.tail=[];talk.said=spoken(b);talk.beat=talk.queue.shift();refreshTopics();saveTavern();render();focusTalk();});
  root.querySelector('[data-sit-quiet]')?.addEventListener('click',()=>{begin(quiet(talkContext(recall(),talk.who,talkFacts())));render();focusTalk();});
  root.querySelector('[data-say-bye]')?.addEventListener('click',event=>{begin(farewell(talkContext(recall(),talk.who,talkFacts())),spoken(event.currentTarget));talk.ended=true;render();focusTalk();});
  root.querySelector('[data-talk-play]')?.addEventListener('click',event=>{const who=talk.who;requestStart(button=>startDuelWith(who,button),event.currentTarget);});
  root.querySelector('[data-talk-drink]')?.addEventListener('click',()=>{
    turnPage();const {who,from,log}=talk;talk=null;if(from!=='bar'||!bar)openBar();
    if(who!=='hedda'&&!bar.company.includes(who))bar.company=[who,...bar.company].slice(0,3);
    Object.assign(bar,{talk:{who,from,log},to:who==='hedda'?'you':who,item:null,result:null,guest:null,note:'',order:newOrder()});view='bar';render();focusBar('.bar-cup');});
}
function bindBar(){
  root.querySelectorAll('[data-open-bar]').forEach(b=>b.onclick=openBar);if(view!=='bar')return;
  root.querySelectorAll('[data-leave-bar]').forEach(b=>b.onclick=()=>leaveBar(b));
  root.querySelectorAll('[data-drink]').forEach(b=>b.onclick=()=>{if(bar.offer)return;tapFeedback('play',settings);barCue('barSelect');const id=b.dataset.drink;Object.assign(bar,{item:id,result:null,note:'',order:newOrder()});if(bar.guest)bar.guest=null;render();focusBar(`[data-drink="${id}"]`);});
  root.querySelectorAll('[data-for]').forEach(b=>{b.onclick=()=>{const id=b.dataset.for;Object.assign(bar,{to:id,note:'',order:newOrder()});render();focusBar(`[data-for="${id}"]`);};
    b.onkeydown=event=>{const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:1,ArrowUp:-1}[event.key];if(!step)return;event.preventDefault();const all=[...root.querySelectorAll('[data-for]')],turn=!isEnglish()&&event.key.length>9?-step:step;all[(all.indexOf(b)+turn+all.length)%all.length].click();};});
  root.querySelector('[data-pay]')?.addEventListener('click',payForOrder);
  root.querySelector('[data-order-more]')?.addEventListener('click',()=>{Object.assign(bar,{item:null,result:null,guest:null,note:'',order:newOrder()});render();focusBar('.bar-cup');});
  root.querySelector('[data-ask-keeper]')?.addEventListener('click',()=>{keeperTurn('ask');render();focusBar('[data-ask-keeper]');});
  root.querySelector('[data-take-offer]')?.addEventListener('click',()=>{
    const gift=bar.offer,done=settle(now=>accept(now,gift));bar.offer=null;
    if(!done.ok)bar.note=isEnglish()?'Hedda couldn’t write it down. Try again in a moment.':toYou('הֶדָה לא הצליחה לרשום את זה. נסו שוב עוד רגע.','הֶדָה לא הצליחה לרשום את זה. נסה שוב עוד רגע.','הֶדָה לא הצליחה לרשום את זה. נסי שוב עוד רגע.');
    else{if(gift.by!=='house'&&prefs().memory){rememberReturn(tavernMemory,gift.by);rememberPage(tavernMemory,{k:'stood_you',who:[gift.by],at:Date.now()});saveTavern();}bar.result={item:gift.item,outcomes:[],paid:0,took:0,yours:true,gift:true};feedback('precise',settings);serveSound(itemOf(gift.item));}
    render();focusBar('[data-order-more]');});
  root.querySelector('[data-decline-offer]')?.addEventListener('click',()=>{const gift=bar.offer;if(gift.by==='house')settle(now=>({ok:true,purse:{...now,keeper:{...now.keeper,giftAt:now.keeper.matches}}}));bar.offer=null;bar.guest=null;render();focusBar('.bar-cup');});
}
function tableEngravingHTML(){return `<svg class="table-engraving" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true"><g><path d="M162 323C185 169 330 91 505 91c177 0 319 77 339 231"/><path d="M842 345C811 491 671 548 501 548c-171 0-310-57-341-204"/></g><g class="engraving-marks"><path d="m149 324 28-29 28 29-28 29zM823 324l28-29 28 29-28 29z"/><path d="m487 91 16-20 16 20-16 20zM487 548l16-20 16 20-16 20z"/></g></svg>`;}
function cardBackStackHTML(className,count=2){const back=cardHTML(null,cardOptions({hidden:true,small:true})).replace(/ aria-label="[^"]+"/,'');return `<span class="${className}" aria-hidden="true">${back.repeat(count)}</span>`;}
// Living tavern: flickering light sources, rising embers and drifting dust over the painted room.
// Positions are in % of tavern-environment-v37.jpg; .life-art reproduces the background's cover crop.
const TAVERN_LIGHT_KINDS=Object.freeze({
  candle:{c:'#ffbe6e80',e:'#ff964626',t:[2.2,3.8]},far:{c:'#ffb4644d',e:'#ff8c3c14',t:[2.2,3.8]},lantern:{c:'#ffc47a70',e:'#ff964624',t:[2.6,4]},
  'fire-halo':{c:'#ff7a2a48',e:'#ff6a201a',t:[3.2,4.4]},'fire-wall':{c:'#ff8c3c2c',e:'#ff78280e',t:[2.4,3.2]},
  'fire-core':{c:'#ffd08c8c',e:'#ff823230',t:[1.4,2.1],r:.62,k:'life-flame'},'fire-floor':{c:'#ff823238',e:'#ff6e1e10',t:[2.6,3.4],r:3.2}
});
const TAVERN_LIGHTS=Object.freeze([
  ['fire-halo',89.5,33,34],['fire-wall',87,22,20],['fire-core',90.5,38,8],['fire-floor',87,62,32],
  ['candle',6.6,32.4,5],['candle',7.8,30.8,4.5],['lantern',16.9,16.5,7.5],
  ['candle',38.7,2.2,4],['candle',45.4,1.2,4],['candle',51.3,2.2,4],['candle',50,4.2,3],
  ['far',31.4,22,3],['far',40.7,33.2,3.4],['far',54.8,27.8,2.6],['far',63.5,35,2.8],['far',73,25.3,2.4],['far',77,32.6,2.6]
]);
function tavernLifeHTML(){
  let seed=7;const rnd=(a,b)=>{seed=(seed*16807)%2147483647;return a+(b-a)*((seed-1)/2147483646);},f=n=>n.toFixed(2);
  const lights=TAVERN_LIGHTS.map(([kind,x,y,s])=>{const k=TAVERN_LIGHT_KINDS[kind],d=rnd(...k.t);return `<i style="--x:${x}%;--y:${y}%;--s:${s}%;--c:${k.c};--e:${k.e};${k.r?`--r:${k.r};`:''}${k.k?`--k:${k.k};`:''}--d:${f(d)}s;--o:${f(-rnd(0,d))}s"></i>`;}).join('');
  let embers='';for(let i=0;i<16;i++){const d=rnd(2.6,4.6);embers+=`<i class="l-ember" style="--x:${f(rnd(88.4,92.6))}%;--y:${f(rnd(39.5,43))}%;--s:.3%;--c:#fff0c0;--e:#ffa040;--k:life-ember;--dx:${f(rnd(-2.2,1.6))}cqw;--d:${f(d)}s;--o:${f(-rnd(0,d*1.6))}s"></i>`;}
  const moteZones=[[3,14,18,38],[3,14,18,38],[22,58,6,34],[22,58,6,34],[22,58,6,34],[30,52,4,28],[60,80,20,36],[60,80,20,36]];
  const motes=moteZones.map(([x1,x2,y1,y2])=>{const d=rnd(16,28);return `<i class="l-mote" style="--x:${f(rnd(x1,x2))}%;--y:${f(rnd(y1,y2))}%;--s:.2%;--c:#ffe2b0;--e:#ffe2b040;--k:life-mote;--dx:${f(rnd(-3,3))}cqw;--dy:${f(rnd(-4,2))}cqh;--a:${f(rnd(.25,.5))};--d:${f(d)}s;--o:${f(-rnd(0,d))}s"></i>`;}).join('');
  return `<div class="tavern-life"><div class="life-art">${lights}${embers}${motes}</div></div>`;
}
let tavernLifeMarkup='';
// Old marks in the table wood. Each evening's table gets one of a few layouts so the
// texture never reads as a repeating tile. x/y are % of the visible table, s in vmin.
const TABLE_MARK_LAYOUTS=Object.freeze([
  [['mug-ring',14,20,17,.75,-12],['scratches',82,60,19,.5,8],['ale-stain',72,10,30,.45,40]],
  [['mug-ring',86,28,15,.7,30],['ale-stain',9,58,34,.42,-20],['scratches',63,8,14,.4,80]],
  [['scratches',17,72,21,.5,-25],['mug-ring',78,48,16,.7,70],['ale-stain',24,14,24,.38,15]],
  [['ale-stain',88,66,30,.42,110],['scratches',40,9,17,.45,5],['mug-ring',8,34,16,.72,-40]]
]);
function tableMarksHTML(context){
  const layout=context==='home'?[['mug-ring',89,56,15,.6,20],['ale-stain',10,26,26,.36,0],['scratches',14,82,20,.42,-15]]:TABLE_MARK_LAYOUTS[context==='select'?1:Math.abs(session?.seed||0)%TABLE_MARK_LAYOUTS.length];
  return `<div class="table-marks">${layout.map(([m,x,y,size,o,r])=>`<i style="--m:url('./assets/table/mark-${m}.webp');--x:${x}%;--y:${y}%;--s:${size}vmin;--o:${o};--r:${r}deg"></i>`).join('')}</div>`;
}
function worldSceneHTML(context='game'){
  const life=context==='home'||context==='select'?(tavernLifeMarkup||=tavernLifeHTML()):'';
  return `<div class="scene-world scene-${context}" aria-hidden="true"><div class="tavern-environment"></div>${life}<div class="table-body"><div class="table-surface"></div>${tableMarksHTML(context)}${context==='home'?tableEngravingHTML():''}</div><div class="scene-lighting"><i class="fire-glow"></i><i class="candle-glow"></i><i class="table-light"></i></div></div>`;
}
const propAssets=Object.freeze({
  ceramicCup:'drinks/ceramic-cup.webp',darkBottle:'drinks/dark-glass-bottle.webp',medievalFlask:'drinks/medieval-flask.webp',pewterGoblet:'drinks/pewter-goblet.webp',pewterTankard:'drinks/pewter-tankard.webp',woodenTankard:'drinks/wooden-tankard.webp',
  bettingToken:'gambling/carved-betting-token.webp',dice:'gambling/dice-pair.webp',bread:'food/bread-chunk.webp',cheese:'food/cheese-wedge.webp',nuts:'food/nuts-group.webp',
  key:'personal/iron-key.webp',pipe:'personal/smoking-pipe.webp',ring:'personal/worn-metal-ring.webp',rune:'mystical/carved-rune-token.webp',amulet:'mystical/small-amulet.webp',map:'bonus/map-scrap.webp',
  purse:'personal/coin-purse.webp',arrowhead:'personal/arrowhead-herbs.webp',flute:'personal/wooden-flute.webp',whetstone:'personal/whetstone.webp',inkpot:'personal/inkpot-quill.webp',horn:'drinks/drinking-horn.webp'
});
// Each regular keeps the same things in front of them every evening, so an empty seat still says who sits there.
// Kesh keeps only his clay cup on the table: his rune stone stays in his hand. Edrin has no drink (he keeps looking for it).
// Veyra keeps a dark bottle by her; Gorvan has "the usual".
const SEAT_SIGNATURES=Object.freeze({
  aila:['woodenTankard','arrowhead'],ron:['ceramicCup','flute'],bran:['pewterTankard','whetstone'],sela:['pewterGoblet','inkpot'],kesh:['ceramicCup'],bramm:['bread'],ragna:['pewterTankard'],edrin:[],veyra:['darkBottle'],gorvan:['pewterGoblet'],bounty_hunter:[],
  roderic:['pewterTankard','dice'],lio:['ceramicCup','purse'],mograth:['horn','bread'],harrow:['woodenTankard','pipe'],rusk:['medievalFlask','map']
});
// Two objects per seat at most: one drink (the signature) and one personal item.
const seatPropStories=Object.freeze({
  bard:[['ceramicCup','nuts'],['ceramicCup','pipe']],
  hunter:[['woodenTankard','bread'],['woodenTankard','key']],
  mercenary:[['pewterTankard','dice'],['pewterTankard','bettingToken']],
  scholar:[['pewterGoblet','ring'],['pewterGoblet','key']],
  mysterious:[['medievalFlask','rune'],['medievalFlask','amulet']],
  wanderer:[['darkBottle','cheese'],['darkBottle','map']]
});
function propsHTML(player){const archetype=player.archetype||'wanderer',variants=seatPropStories[archetype]||seatPropStories.wanderer,identity=[...`${player.id}:${archetype}`].reduce((sum,char)=>sum+char.charCodeAt(0),0),items=SEAT_SIGNATURES[player.nameKey]||variants[Math.abs((session?.seed||0)+identity)%variants.length];return `<span class="seat-props" aria-hidden="true">${items.map((item,index)=>`<img class="seat-object prop-${index+1}" src="./assets/props/${propAssets[item]}" alt="" draggable="false">`).join('')}</span>`;}
let lastPenaltyShown=0,slipShownFor=-1;
function freshQuip(){if(!quip||quip.rendered)return'';quip.rendered=true;return'enter';}
const TAVERN_FIGURES=new Set(['aila','ron','bran','sela','kesh','roderic','lio','mograth','harrow','rusk']),TAVERN_SPRITES=new Set();
// Score as coins: one coin per four points (min one), stacked four high, at most
// three stacks. The exact number always sits beside the pile.
function coinStacks(score){if(score<=0)return[];const coins=Math.min(12,1+Math.floor(score/4)),stacks=[];for(let left=coins;left>0;left-=4)stacks.push(Math.min(4,left));return stacks;}
function coinPileHTML(score,extra=''){return `<span class="coin-pile ${extra}" aria-hidden="true">${coinStacks(score).map((height,index)=>`<i style="--coins:${height};--stack:${index}"></i>`).join('')}</span>`;}
function seatScoreHTML(player){
  if(!['tavern','duel'].includes(session.mode))return'';
  const score=session.scores?.[player.id]||0,latest=session.results.at(-1),scored=roundResultVisible&&session.phase!=='round'&&latest?.winnerId===player.id&&slipShownFor!==session.results.length;
  return `<span class="seat-score ${scored?'scored':''} ${score?'':'empty'}" data-score-anchor="${player.id}" aria-label="${isEnglish()?`${score} points`:`${score} נקודות`}">${coinPileHTML(score)}<bdi>${score}</bdi></span>`;
}
function revealedHandHTML(player){if(session.phase==='round'||!roundResultVisible||!player.hand.length)return'';const shown=player.hand.slice(0,compactLayout()?4:7),more=player.hand.length-shown.length;return `<span class="revealed-hand" aria-hidden="true">${shown.map((card,index)=>cardHTML(card,cardOptions({small:true,legal:false,highlight:false,index}))).join('')}${more>0?`<b class="revealed-more">+<bdi>${more}</bdi></b>`:''}</span>`;}
function seatFigureHTML(player){
  if(session.mode==='duel')return `<div class="seat-figure duel-figure">${characterArtHTML(currentDuelOpponent(),{context:'table'})}<i class="contact-shadow"></i></div>`;
  // A voiced guest's seat is their live expression art (the same poses as their Duel), so faces — and Kesh's stone tell — work at the Tavern too.
  if(session.mode==='tavern'&&isVoicedGuest(player)){const pack=AUTHORED_CHARACTERS[player.nameKey],face=prefs().faces&&tavernGuests?.seats[player.id]?.face||pack.defaultExpression;return `<div class="seat-figure guest-figure guest-${pack.id}"><img src="${pack.expressionURL(face)}" alt="" draggable="false" onerror="this.onerror=null;this.src='${pack.expressionURL(pack.defaultExpression)}'"></div>`;}
  if(session.mode==='tavern'&&TAVERN_FIGURES.has(player.nameKey))return `<div class="seat-figure"><img src="./assets/characters/table/${player.nameKey}-seated.webp" alt="" draggable="false"></div>`;
  if(session.mode==='tavern'&&TAVERN_SPRITES.has(player.nameKey))return `<div class="seat-figure sprite-figure"><i class="duel-sprite sheet-b" style="${duelSpriteStyle(getDuelOpponent(player.nameKey),'idle')}"></i></div>`;
  return'';
}
const SEAT_LAYOUTS=Object.freeze({1:['n'],2:['nw','ne'],3:['w','n','e'],4:['w','nw','ne','e'],5:['w','nw','n','ne','e']});
function seatHTML(player,position){
  const en=isEnglish(),name=displayName(player),active=state.phase==='playing'&&currentPlayer(state).id===player.id,count=player.hand.length;
  const stopped=eventBanner?.kind==='stop'&&eventBanner.targetId===player.id,winning=session.phase!=='round'&&session.results.at(-1)?.winnerId===player.id;
  const fanCount=Math.min(12,count),backs=Array.from({length:fanCount},(_,i)=>`<i style="--offset:${(i-(fanCount-1)/2).toFixed(1)}"></i>`).join('');
  const duelOpponent=session.mode==='duel'?currentDuelOpponent():null,epithet=duelOpponent?epithetOf(duelOpponent):'';
  const house=session.mode!=='quick'&&player.house?`<i class="house-pin ${player.house}">${colorRuneHTML(player.house,'house-rune')}</i>`:'';
  const speech=duelOpponent&&authoredCharacter(duelOpponent.id)
    ?(characterCaptionLine?`<div class="speech character-speech" lang="${characterCaptionLocale}" dir="${characterCaptionLocale==='he'?'rtl':'ltr'}" role="status" aria-live="polite">${characterCaptionLine}</div>`:'')
    :(quip?.player===player.id?`<div class="speech ${freshQuip()} ${quip.guest?'guest-speech':''}" role="status" ${quip.lang?`lang="${quip.lang}" dir="${quip.lang==='he'?'rtl':'ltr'}"`:''}>${quip.text}</div>`:'');
  const label=active?(en?`${name}'s turn, ${cardCountLabel(count)}`:`התור של ${name}, ${cardCountLabel(count)}`):`${name}, ${cardCountLabel(count)}`;
  return `<div class="seat seat-${position} ${guestGlass(player)?'has-drink':''} ${seatFigureHTML(player)?'has-figure':''} ${duelOpponent?`duel-seat opponent-${duelOpponent.id}`:''} ${active?'active':''} ${count===1&&state.phase==='playing'?'last-card':''} ${stopped?'sealed':''} ${propRattled.has(player.id)?'rattled':''} ${winning?'winner-seat':''}" data-player-id="${player.id}" data-seat="${position}" role="group" aria-label="${label}">
    ${seatFigureHTML(player)}
    <div class="seat-plate">${house}<span class="seat-name"><b${nameFitAttr(playerKey(player))}>${name}</b>${epithet?`<small>${epithet}</small>`:''}</span><span class="seat-count" title="${cardCountLabel(count)}"><i class="mini-back" aria-hidden="true"></i><bdi>${count}</bdi></span></div>
    ${seatScoreHTML(player)}
    <div class="seat-fan" data-hand-anchor aria-hidden="true">${backs}</div>
    ${revealedHandHTML(player)}
    ${propsHTML(player)}${glassHTML(guestGlass(player),'theirs')}
    ${stopped?`<span class="stop-seal" style="animation-delay:${-Math.round(performance.now()-(eventBanner.at||performance.now()))}ms" aria-hidden="true"></span>`:''}${speech}
  </div>`;
}
const guestGlass=player=>session.mode==='quick'?null:purse.table.guests[player.duelOpponentId||player.nameKey];
function seatsHTML(players){const layout=SEAT_LAYOUTS[players.length]||SEAT_LAYOUTS[5];return players.map((player,index)=>seatHTML(player,layout[index]||'n')).join('');}
function playerPlaceHTML(player){
  const scored=['tavern','duel'].includes(session.mode);
  return `<div class="player-place" aria-hidden="true">${scored?seatScoreHTML(player):''}</div>`;
}
function headScoreHTML(){
  if(!['tavern','duel'].includes(session.mode))return'';
  const score=session.scores?.p0||0;
  return `<span class="head-score ${score?'':'zero'}" aria-label="${isEnglish()?`Your score: ${score}`:toYou(`הניקוד שלכם: ${score}`,`הניקוד שלך: ${score}`)}">${coinPileHTML(score,'tiny')}<bdi>${score}</bdi></span>`;
}
function statusHTML(){
  const en=isEnglish();if(!state.activePenalty){lastPenaltyShown=0;return'';}
  const enter=state.activePenalty.amount!==lastPenaltyShown?'enter':'';lastPenaltyShown=state.activePenalty.amount;
  return `<span class="penalty-token ${enter}" role="status" aria-label="${en?`Curse: draw ${state.activePenalty.amount}`:`קללה: למשוך ${state.activePenalty.amount}`}"><bdi>+${state.activePenalty.amount}</bdi></span>`;
}
function crossbowHTML(){
  if(!state.taki?.open)return'';
  const en=isEnglish(),human=state.taki.ownerId==='p0'&&currentPlayer(state).id==='p0',owner=state.players.find(p=>p.id===state.taki.ownerId),color=colorName(state.taki.color);
  const pickup=crossbowAwaitsPickup(state);
  const sub=pickup?(human?(en?`Play all your ${color} cards — or draw`:`אפשר לשים את כל קלפי ה${color} — או למשוך`):(en?`Left open for ${displayName(owner)}`:`נשארה פתוחה ל${displayName(owner)}`))
    :human?(en?`Keep playing ${color} cards`:`אפשר להמשיך עם קלפי ${color}`):(en?`${displayName(owner)} keeps playing ${color}`:`${displayName(owner)} ${isFeminine(owner)?'ממשיכה':'ממשיך'} עם ${color}`);
  const title=pickup?(en?'Crossbow left open':'הקשת נשארה פתוחה'):(en?'Crossbow loaded':'קשת דרוכה');
  return `<div class="crossbow-panel ${human?'yours':''} ${state.taki.color}" style="--taki-color:${colorHex[state.taki.color]}" role="status">${colorRuneHTML(state.taki.color,'crossbow-rune')}<span><b>${title}</b><small>${sub}</small></span>${human&&!pickup?`<button class="fire-button" data-close-taki>${en?'Fire':'לירות'}${spaceHTML(settings.language)}</button>`:''}</div>`;
}
function actionStripText(){
  const en=isEnglish(),active=currentPlayer(state),humanTurn=active.id==='p0'&&state.phase==='playing';
  if(state.phase!=='playing'||state.awaitingColor)return'';
  if(state.activePenalty&&humanTurn)return en?`Draw ${state.activePenalty.amount} — or answer with a Curse or King`:`למשוך ${state.activePenalty.amount} — או לענות בקללה או במלך`;
  if(state.freePlay&&humanTurn)return en?'Free play — any card':'מהלך חופשי — כל קלף';
  if(state.mustPlayAgain&&humanTurn)return state.players[0].hand.length?(en?'Play again — or draw':toYou('שחקו שוב — או משכו','שחק שוב — או משוך','שחקי שוב — או משכי')):(en?'Quickstep cannot finish a hand — draw':toYou('צעד זריז לא יכול לסיים יד — משכו','צעד זריז לא יכול לסיים יד — משוך קלף','צעד זריז לא יכול לסיים יד — משכי קלף'));
  if(eventBanner?.kind==='stop'){const target=state.players.find(p=>p.id===eventBanner.targetId);return eventBanner.targetId==='p0'?(en?'Your turn was skipped':toYou('התור שלכם דולג','התור שלך דולג')):(en?`${displayName(target)} is skipped`:`התור של ${displayName(target)} דולג`);}
  if(eventBanner?.kind==='reverse')return en?'Direction reversed':'כיוון המשחק התהפך';
  if(eventBanner?.kind==='color'&&state.activeColor)return en?`Colour is now ${colorName(state.activeColor)}`:`הצבע עכשיו ${colorName(state.activeColor)}`;
  if(humanTurn&&(!state.taki?.open||crossbowAwaitsPickup(state))&&!getLegalCards(state,'p0').length)return en?'Nothing matches — draw a card':toYou('אין קלף מתאים — משכו קלף','אין קלף מתאים — משוך קלף','אין קלף מתאים — משכי קלף');
  const last=state.players.slice(1).find(player=>player.hand.length===1);
  if(last)return en?`${displayName(last)} is down to the last card`:`ל${displayName(last)} נשאר קלף אחרון`;
  return'';
}
let choiceShown=false;
function choiceHTML(){if(state.awaitingColor?.playerId!=='p0'){choiceShown=false;return'';}const en=isEnglish(),enter=choiceShown?'':'enter';choiceShown=true;return `<div class="color-choice ${enter}" role="dialog" aria-modal="true" aria-label="${en?'Choose a colour':'בחירת צבע'}"><div class="gem-ring"><span class="gem-title">${en?'Name the colour':toYou('בחרו צבע','בחר צבע','בחרי צבע')}</span><div class="gems">${DISPLAY_COLORS.map((c,n)=>`<button class="gem ${c}" data-color="${c}" data-key="${n+1}" style="--n:${n}"><i>${colorRuneHTML(c,'gem-rune')}</i><span>${colorName(c)}${keyHTML(keyLabel(n+1))}</span></button>`).join('')}</div></div></div>`;}
function captionHTML(){return !settings.hideTableMessages&&captionLine?`<div class="table-caption" role="status">${captionLine}</div>`:'';}
function roundMarkerHTML(){
  if(session.mode==='quick')return'';
  const en=isEnglish();
  const notches=`<span class="round-notches" aria-hidden="true">${Array.from({length:session.totalRounds},(_,i)=>`<i class="${i+1<session.round||session.suddenDeath?'done':i+1===session.round?'now':''}"></i>`).join('')}</span>`;
  if(!session.suddenDeath&&session.round===session.totalRounds)return `<div class="round-marker">${notches}<span>${en?'Last round':'סיבוב אחרון'}</span></div>`;
  if(session.suddenDeath)return `<div class="round-marker">${notches}<span>${en?'Tied · one deciding hand':'שוויון · יד מכרעת'}</span></div>`;
  return `<div class="round-marker">${notches}<span>${en?`Round <bdi>${session.round}</bdi> of <bdi>${session.totalRounds}</bdi>`:`סיבוב <bdi>${session.round}</bdi> מתוך <bdi>${session.totalRounds}</bdi>`}</span></div>`;
}
const SUIT_ORDER=Object.freeze({red:0,green:1,yellow:2,blue:3,wild:4});
const TYPE_ORDER=Object.freeze({number:0,stop:1,reverse:2,plus:3,plus2:4,taki:5,changeColor:6,superTaki:7,king:8});
// The hand is shown grouped by colour, then number, then action cards, so the
// player can scan it like a real fanned hand. Engine order is untouched.
function sortedHand(hand){return hand.map((card,order)=>({card,order})).sort((a,b)=>(SUIT_ORDER[a.card.color]??5)-(SUIT_ORDER[b.card.color]??5)||(TYPE_ORDER[a.card.type]??9)-(TYPE_ORDER[b.card.type]??9)||(a.card.value??0)-(b.card.value??0)||a.order-b.order).map(item=>item.card);}
// The order of play is carved into the table around the piles and inlaid with worn brass: two arcs that
// chase each other clockwise (or, mirrored, counter-clockwise). Two players have no direction, so no ring.
const RING_ARCS='<path class="ring-route" d="M40.2 97.9A168 104 0 0 1 345.5 78"/><path class="ring-head" d="M359.1 92.6 333.3 83.9 347.5 80.2 352.3 66.2Z"/><path class="ring-route" d="M359.8 162.1A168 104 0 0 1 54.5 182"/><path class="ring-head" d="M40.9 167.4 66.7 176.1 52.5 179.8 47.7 193.8Z"/>';
let ringTurnAt=-1e9;
function directionRingHTML(){
  if(state.players.length<3)return'';
  const lit=performance.now()-ringTurnAt<1700;
  return `<svg class="direction-ring ${state.direction<0?'counter':''} ${lit?'lit':''}" viewBox="0 0 400 260" aria-hidden="true"><g class="ring-groove">${RING_ARCS}</g><g class="ring-inlay">${RING_ARCS}</g><g class="ring-glint"><path pathLength="100" d="M40.2 97.9A168 104 0 0 1 345.5 78"/><path pathLength="100" d="M359.8 162.1A168 104 0 0 1 54.5 182"/></g></svg>`;
}
// When a Turnabout reverses play, the ring turns over to its new direction and a glint runs along the
// grooves the new way round. Re-renders resume the same animation where it was, so it always completes.
function animateDirectionRing(){
  const ring=root.querySelector('.direction-ring'),elapsed=performance.now()-ringTurnAt;if(!ring||elapsed>1400||cardsRest())return;
  const now=ring.classList.contains('counter')?-1:1;
  ring.animate([{scale:`${-now} 1`},{scale:`${now*.02} 1.05`,offset:.45},{scale:`${now} 1`}],{duration:620,easing:'cubic-bezier(.45,0,.25,1)'}).currentTime=elapsed;
  ring.querySelectorAll('.ring-glint path').forEach(path=>{path.animate([{strokeDashoffset:14,opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{strokeDashoffset:-100,opacity:0}],{duration:820,delay:420,easing:'cubic-bezier(.4,0,.3,1)'}).currentTime=elapsed;});
  if(elapsed<1700){const epoch=sessionEpoch;setTimeout(()=>{if(epoch===sessionEpoch&&view==='game'&&!motionLocked)root.querySelector('.direction-ring.lit')?.classList.remove('lit');},1700-elapsed);}
}
function gameHTML(){
  const en=isEnglish(),human=state.players[0],active=currentPlayer(state),opponents=state.players.slice(1,6);
  const isHumanTurn=session.phase==='round'&&state.phase==='playing'&&active.id===human.id&&!state.awaitingColor,legal=new Set(isHumanTurn?getLegalCards(state,human.id).map(c=>c.id):[]),top=topCard(state);
  const under=state.discardPile.slice(-4,-1),fresh=top.id!==lastRenderedTopId;lastRenderedTopId=top.id;
  const shown=sortedHand(human.hand);
  const handCards=shown.map((card,i)=>cardHTML(card,cardOptions({legal:isHumanTurn&&legal.has(card.id),highlight:settings.playableHints,selected:selected===card.id,landing:landingCards.has(card.id),index:i,total:shown.length}))).join('');
  const drawSuggested=isHumanTurn&&(!state.taki?.open||crossbowAwaitsPickup(state))&&legal.size===0;
  const resolvedTopColor=top.type===TYPES.CHANGE_COLOR&&state.awaitingColor?null:state.activeColor,showActiveColor=top.color==='wild'||top.type===TYPES.CHANGE_COLOR||top.type===TYPES.SUPER_TAKI||state.activeColor!==top.color;
  const figures=session.mode==='duel'||(session.mode==='tavern'&&opponents.some(p=>TAVERN_FIGURES.has(p.nameKey)||TAVERN_SPRITES.has(p.nameKey)||isVoicedGuest(p)));
  // Play-by-play notes ("Bramm takes 2", "Nothing matches — draw a card") are optional; on by default they stay hidden.
  const strip=settings.hideTableMessages?'':actionStripText();
  const arrows=directionRingHTML();
  const shellClass=['app-shell','screen-game',`mode-${session.mode}`,`seats-${opponents.length}`,figures?'with-figures':'',isAuthoredDuel()?`character-duel ${authoredPack().id}-duel`:'',session.suddenDeath?'sudden-death':'',session.mode==='quick'?'':`hour-${session.suddenDeath?6:Math.min(5,session.round)}`,state.taki?.open?'crossbow-armed':'',state.phase==='playing'&&state.players.some(p=>p.hand.length===1)?'one-card-tension':'',session.phase!=='round'?'round-complete':'',session.phase!=='round'&&roundResultVisible?'round-over':'',mood?`mood-${mood.kind}`:'',motionReduced()?'reduced-motion':''].filter(Boolean).join(' ');
  return `<main class="${shellClass}" dir="${direction()}" style="${mood?`--mood-t:${-Math.round(performance.now()-mood.at)}ms;`:''}--active:${colorHex[state.activeColor]||'#b78b45'};--taki-color:${colorHex[state.taki?.color]||'#b0832f'}">${worldSceneHTML(session.mode==='duel'?'duel':'game')}<section class="game ${isHumanTurn?'human-turn':'waiting'}">
    <header class="game-head"><button class="icon-button rune-menu" data-open="pause" aria-label="${en?'Pause and menu':'השהיה ותפריט'}"><i></i><i></i><i></i></button>${roundMarkerHTML()}${headScoreHTML()}</header>
    <div class="board" data-speed-bots>
      <div class="seats">${seatsHTML(opponents)}</div>
      <div class="center"><div class="piles">${arrows}
        <button class="pile draw-pile ${drawSuggested?'draw-suggested':''} ${deckSettling?'deck-settling':''}" data-draw data-draw-anchor aria-label="${en?`Draw a card. ${state.drawPile.length} left in the deck`:`למשוך קלף. ${state.drawPile.length} קלפים בחפיסה`}" style="--deck-depth:${Math.min(6,Math.ceil(state.drawPile.length/16))}"><span class="deck-body">${cardHTML(null,cardOptions({hidden:true}))}</span><span class="deck-count"><i class="mini-back" aria-hidden="true"></i><bdi>${state.drawPile.length}</bdi></span>${isHumanTurn&&!(state.taki?.open&&!crossbowAwaitsPickup(state))?spaceHTML(settings.language):''}</button>
        <div class="pile discard ${fresh?'fresh':''}" data-discard-anchor style="--pile-turn:${((state.discardPile.length%7)-3)*.7}deg" role="img" aria-label="${en?`Top card: ${cardLabel(top,'en')||top.value}. Colour: ${colorName(state.activeColor)||'any'}`:`הקלף העליון: ${cardLabel(top,'he')||top.value}. צבע: ${colorName(state.activeColor)||'חופשי'}`}"><div class="discard-under">${under.map((card,i)=>`<span class="under under-${i}">${cardHTML(card,cardOptions())}</span>`).join('')}</div>${cardHTML(top,cardOptions({activeColor:resolvedTopColor}))}${showActiveColor&&state.activeColor?`<span class="active-stone ${state.activeColor}" title="${colorName(state.activeColor)}">${colorRuneHTML(state.activeColor,'active-color-rune')}</span>`:''}${statusHTML()}</div>
      </div></div>
      <div class="table-notes">${crossbowHTML()}${strip?`<div class="action-strip" role="status" aria-live="polite">${strip}</div>`:''}${captionHTML()}</div>
      <span class="sr-only" aria-live="polite" aria-atomic="true">${screenReaderLine}</span>
    </div>
    <footer class="hand-area ${isHumanTurn?'your-turn':''} ${shieldBlock?'shield-blocked':''}"${shieldBlock?` style="--sb-t:${-Math.round(performance.now()-shieldBlock.at)}ms"`:''}>
      ${playerPlaceHTML(human)}${glassHTML(purse.table.you,'yours')}
      ${shieldBlockHTML()}
      ${lessonHTML()}
      ${hint?`<div class="turn-whisper" role="status">${hint}</div>`:''}
      ${quip?.player==='p0'?`<div class="human-quip">${quip.text}</div>`:''}
      <div class="hand-frame"><span class="hand-overflow hand-overflow-start" aria-hidden="true"></span><div class="hand ${state.taki?.open?'taki-active':''} ${settings.playableHints?'hints':''}" data-hand-anchor role="group" aria-label="${en?`Your hand, ${cardCountLabel(shown.length)}`:toYou(`היד שלכם, ${cardCountLabel(shown.length)}`,`היד שלך, ${cardCountLabel(shown.length)}`)}">${handCards}<div class="hand-keys" aria-hidden="true"></div></div><span class="hand-overflow hand-overflow-end" aria-hidden="true"></span></div>
    </footer>
    ${roundCallHTML()}${resultStageHTML()}
  </section>${choiceHTML()}${sheetHTML()}</main>`;
}
/* Round results stay on the table: seats reveal their hands, coins move to
   the winner's seat, and one small tally slip in the middle carries the
   numbers and the continue control. */
// The slip lies over the table below the seats (the open hands stay visible) and may cover your own hand, which is idle between rounds.
function resultStageHTML(){const slip=summaryHTML();return slip?`<div class="result-stage">${slip}</div>`:'';}
function summaryHTML(){
  if(!session||session.phase==='round'||!roundResultVisible)return'';
  const slipEnter=slipShownFor!==session.results.length?'enter':'';slipShownFor=session.results.length;
  const en=isEnglish(),result=session.results.at(-1),winner=session.roster?.find(p=>p.id===result?.winnerId)||state.players.find(p=>p.id===result?.winnerId);
  if(session.mode==='quick'){
    return `<div class="result-slip ${slipEnter} quick-slip" role="dialog" aria-labelledby="result-title"><small>${en?'Hand over':'סוף היד'}</small><h2 id="result-title">${winnerLine(winner,'hand')}</h2>${takingsHTML()}<div class="result-actions"><button class="primary-button" data-quick>${en?'Deal again':'יד נוספת'}</button><button class="text-button" data-home>${en?'Leave the table':'לצאת מהשולחן'}</button></div></div>`;
  }
  // Between rounds the mark is for whoever took the hand. On the last slip it is for the champion, and your own line carries your portrait.
  const last=session.phase==='matchFinished',marked=last?session.championId:result.winnerId,faced=p=>last&&p.id==='p0'&&!!settings.avatarId;
  const scoreRows=standings(session).map(p=>`<li class="${p.id===marked?'won':''} ${faced(p)?'has-face':''}"><span>${faced(p)?faceCardHTML(settings.avatarId,{className:'is-small on-line'}):''}${sheetName(p)}</span><b><bdi>${p.score}</bdi></b></li>`).join('');
  if(session.phase==='matchFinished'){
    const champion=session.roster.find(p=>p.id===session.championId);
    const title=session.mode==='duel'
      ?(session.championId==='p0'?(en?'You won the Duel':toYou('ניצחתם בדו־קרב','ניצחת בדו־קרב')):(en?`${displayName(champion)} won the Duel`:`${displayName(champion)} ${isFeminine(champion)?'ניצחה':'ניצח'} בדו־קרב`))
      :(session.championId==='p0'?(en?'You’re the Tavern Champion!':toYou('אתם אלופי הפונדק!','אתה אלוף הפונדק!','את אלופת הפונדק!')):(en?`${displayName(champion)} takes the Tavern`:`${displayName(champion)} ${isFeminine(champion)?'אלופת':'אלוף'} הפונדק`));
    const actions=session.mode==='duel'
      ?`<button class="primary-button" data-rematch>${en?'Rematch':'דו־קרב חוזר'}</button><button class="secondary-button" data-choose-opponent>${en?'Another opponent':'יריב אחר'}</button><button class="text-button" data-home>${en?'Leave the table':'לצאת מהשולחן'}</button>`
      :`<button class="primary-button" data-tavern>${en?'Another evening':'ערב נוסף'}</button><button class="text-button" data-home>${en?'Leave the table':'לצאת מהשולחן'}</button>`;
    const story=eveningStory(session),share=`<button class="secondary-button" data-share-evening aria-label="${session.mode==='duel'?(en?'Share the Duel':'לשתף את הדו־קרב'):(en?'Share the evening':'לשתף את הערב')}">${en?'Share':'לשתף'}</button>`;
    const hands=story?`<ol class="evening-rounds" aria-label="${en?'Who won each round':'מי ניצח בכל סיבוב'}">${story.rounds.map(hand=>{const who=session.roster.find(p=>p.id===hand.winnerId);return `<li class="${hand.winnerId===session.championId?'won':''}"><b${sheetFit(who)}>${sheetName(who)}</b><bdi>+${hand.points}</bdi></li>`;}).join('')}</ol>`:'';
    return `<div class="result-slip ${slipEnter} final-slip ${session.championId==='p0'?'you-won':''}" role="dialog" aria-labelledby="result-title"><small>${session.mode==='duel'?(en?'Final score':'תוצאה סופית'):(en?'End of the evening':'סוף הערב')}</small><h2 id="result-title">${title}</h2>${story?`<p class="evening-story">${storyLine(story,settings.language)}</p>`:''}${partingHTML()}<ol class="standings">${scoreRows}</ol>${hands}${takingsHTML()}<div class="result-actions">${actions.replace('<button class="text-button"',`${share}<button class="text-button"`)}</div></div>`;
  }
  const losers=session.roster.filter(p=>p.id!==result.winnerId);
  const breakdown=losers.map(p=>`<span><small${sheetFit(p)}>${sheetName(p)}</small><bdi>${result.remaining[p.id]}</bdi></span>`).join('<i aria-hidden="true">+</i>');
  const nextLabel=session.suddenDeath?(en?'Play the deciding hand':'ליד המכרעת'):(en?'Next round':'לסיבוב הבא');
  const kicker=result.suddenDeath?(en?'Deciding hand':'יד מכרעת'):(en?`Round <bdi>${result.round}</bdi> of <bdi>${session.totalRounds}</bdi>`:`סיבוב <bdi>${result.round}</bdi> מתוך <bdi>${session.totalRounds}</bdi>`);
  return `<div class="result-slip ${slipEnter} round-slip" role="dialog" aria-labelledby="result-title"><small>${kicker}</small><h2 id="result-title">${winnerLine(winner)}</h2><div class="tally"><div class="tally-sum">${breakdown}</div><strong class="tally-total"><bdi>+${result.points}</bdi></strong></div>${session.suddenDeath?`<p class="tie-note">${en?'Tied at the top — one more hand decides it.':'שוויון בראש הטבלה — יד אחת נוספת תכריע.'}</p>`:''}<ol class="standings compact">${scoreRows}</ol><div class="result-actions"><button class="primary-button" data-next>${nextLabel}</button><button class="text-button" data-home>${en?'Save and leave':'לשמור ולצאת'}</button></div></div>`;
}
// What you carry away, and the way to the bar with it.
function takingsHTML(){const en=isEnglish(),n=session.takings||0,pot=n&&session.mode!=='quick'&&session.championId==='p0'?(en?', with the pot':', כולל הקופה'):'';return `<button class="takings" data-open-bar><img src="./assets/bar/leather-coin-pouch.webp" alt=""><span>${n?(en?`<bdi>${n}</bdi> ${n===1?'coin':'coins'}${pot}`:n===1?`מטבע אחד${pot}`:`<bdi>${n}</bdi> מטבעות${pot}`):(en?'No winnings tonight':'הערב בלי זכיות')}</span><b>${en?'To the bar':'לבר'}</b></button>`;}
// The finished match as a picture: the faces are the ones sitting there right now.
let sharing=false;
async function shareTonight(button){
  const story=eveningStory(session);if(!story||sharing)return;sharing=true;button.setAttribute('aria-busy','true');
  const en=isEnglish(),epoch=sessionEpoch,shortName=player=>NAME_FORMS[playerKey(player)]?.[en?'en':'he'].at(-1)||sheetName(player);
  const figures=[...root.querySelectorAll('.seats .seat-figure img')].map(image=>({src:image.currentSrc||image.src,seat:image.closest('.seat-figure').getBoundingClientRect(),art:image.getBoundingClientRect()}));
  const address=location.host+location.pathname.replace(/(index\.html)?$/,'').replace(/\/$/,''),line=storyLine(story,settings.language),title=root.querySelector('#result-title')?.textContent||'RUNES';
  let outcome='failed';
  try{
    const blob=await drawEvening({rtl:!en,kicker:`${session.mode==='duel'?(en?'A Duel at the tavern':'דו־קרב בפונדק'):(en?'An evening at the tavern':'ערב בפונדק')} · ${new Date().toLocaleDateString(en?'en-GB':'he-IL',{day:'numeric',month:'long',year:'numeric'})}`,title,line,address,figures,you:settings.avatarId?avatarURL(settings.avatarId):'',
      rows:standings(session).map(p=>({name:sheetName(p),score:p.score,won:p.id===session.championId,you:p.id==='p0'})),
      rounds:story.rounds.map(hand=>({name:shortName(session.roster.find(p=>p.id===hand.winnerId)),points:hand.points,won:hand.winnerId===session.championId}))});
    if(blob)outcome=await shareEvening(blob,{title:'RUNES',text:`${title} ${line}`,url:`${location.origin}${location.pathname}`});
  }catch(error){console.warn('Sharing the evening failed',error);}
  sharing=false;if(epoch!==sessionEpoch||!button.isConnected)return;button.removeAttribute('aria-busy');
  if(outcome==='saved')button.textContent=en?'Picture saved':'התמונה נשמרה';else if(outcome==='failed')button.textContent=en?'Couldn’t make the picture':'לא הצלחנו ליצור את התמונה';
}
/* ------------------------------ Sheets ------------------------------ */
let lastSheetShown=null;
function sheetFrame(kind,titleId,title,body,{closeLabel}){const enter=lastSheetShown!==kind?'enter':'';lastSheetShown=kind;return `<div class="sheet-wrap ${kind}-wrap ${enter}" data-sheet-backdrop><article class="tavern-sheet ${kind}-sheet" role="dialog" aria-modal="true" aria-labelledby="${titleId}"><header class="sheet-head"><h2 id="${titleId}">${title}</h2><button class="sheet-close" data-close-sheet aria-label="${closeLabel}"><span aria-hidden="true">×</span></button></header>${body}</article></div>`;}
function miniTableHTML(n){return `<span class="mini-table" aria-hidden="true">${Array.from({length:n},(_,i)=>{const a=Math.PI/2+i*2*Math.PI/n,x=(50+44*Math.cos(a)).toFixed(1),y=(50+40*Math.sin(a)).toFixed(1),r=((a*180/Math.PI)-90).toFixed(0);return `<i class="${i?'':'you'}" style="--x:${x};--y:${y};--r:${r}deg"></i>`;}).join('')}</span>`;}
function quickSheetHTML(){
  const en=isEnglish();
  const body=`<p class="sheet-lede" id="players-label">${en?'One hand, no score, strangers from the common room. How crowded is the table?':'יד אחת, בלי ניקוד, זרים מהאולם המשותף. כמה צפוף השולחן?'}</p><div class="table-choice player-count" role="radiogroup" aria-labelledby="players-label">${[2,3,4,6].map(n=>`<button role="radio" data-players="${n}" aria-checked="${settings.playerCount===n}" aria-label="${en?`${n} players`:`${n} שחקנים`}" class="${settings.playerCount===n?'on':''}">${miniTableHTML(n)}<bdi>${n}</bdi></button>`).join('')}</div><div class="sheet-actions"><button class="primary-button" data-quick>${en?'Deal the cards':'לחלק קלפים'}</button></div>`;
  return sheetFrame('quick','quick-title',en?'Quick Play':'משחק מהיר',body,{closeLabel:en?'Close':'לסגור'});
}
function pauseHTML(){
  const en=isEnglish();
  const body=`<div class="pause-actions"><button class="primary-button" data-close-sheet>${en?'Back to the table':'חזרה לשולחן'}</button><div class="pause-links"><button class="secondary-button" data-pause-nav="rules">${en?'House rules':'חוקי הבית'}</button><i aria-hidden="true">·</i><button class="secondary-button" data-pause-nav="settings">${en?'Settings':'הגדרות'}</button></div><button class="secondary-button" data-open-bar>${en?'Go to the bar':'לגשת לבר'}</button><button class="text-button" data-home>${en?'Save and leave the table':'לשמור ולקום מהשולחן'}</button></div>`;
  return sheetFrame('pause','pause-title',en?'The table waits':'השולחן ממתין',body,{closeLabel:en?'Return to the table':'חזרה לשולחן'});
}
// Your page, in sentences, each one read from the record: what they call you, since when, how often, what you drink.
// What anybody in the room can see of you. Only living/looks.js asks.
const faceSeen=()=>{const portrait=avatarOf(settings.avatarId);return portrait?{id:portrait.id,kind:portrait.lineage}:null;};
const onCards=()=>({name:settings.playerName,avatar:settings.avatarId});
function knownAs(){
  const en=isEnglish(),k=en?'en':'he',names=knownNames(tavernMemory),now=nameInUse(tavernMemory);if(!names.length)return'';
  const current=now||names.at(-1),others=names.filter(id=>id!==current).map(id=>REPUTATIONS[id][k]);
  return `${now?(en?`Known around here as <b>${REPUTATIONS[current].en}</b>`:`${toYou('הכינוי כאן:','מוכר כאן בתור','מוכרת כאן בתור')} <b>${REPUTATIONS[current].he}</b>`):(en?`They used to call you <b>${REPUTATIONS[current].en}</b>`:`פעם קראו ${toYou('לכם','לך')} כאן <b>${REPUTATIONS[current].he}</b>`)}${others.length?(en?`, and ${joinNames(others)}`:`, וגם ${joinNames(others)}`):''}`;
}
function yourFacts(){
  const en=isEnglish(),m=tavernMemory,n=x=>`<bdi>${x}</bdi>`,drink=itemOf(favouriteOf(purse)),won=m.tavern.won;
  return [
    m.since?(en?`First sat down on ${new Date(m.since).toLocaleDateString('en-GB',{day:'numeric',month:'long'})}`:`ערב ראשון כאן: ${new Date(m.since).toLocaleDateString('he-IL',{day:'numeric',month:'long'})}`):'',
    m.evenings?(en?(m.evenings===1?'One match so far':`${n(m.evenings)} matches so far`):(m.evenings===1?'משחק אחד עד עכשיו':`${n(m.evenings)} משחקים עד עכשיו`)):(en?'No matches yet':'עוד בלי משחקים'),
    won?(en?`Tavern Champion ${won===1?'once':won===2?'twice':`${n(won)} times`}`:`${toYou('אליפות הפונדק:','אלוף הפונדק','אלופת הפונדק')} ${won===1?'פעם אחת':won===2?'פעמיים':`${n(won)} פעמים`}`):'',
    drink?(en?`Usually orders the ${drink.name.en}`:`${toYou('המשקה הקבוע:','בדרך כלל מזמין','בדרך כלל מזמינה')} ${drink.name.he}`):'',
    en?`${purse.coins===1?'One coin':`${n(purse.coins)} coins`} in your purse`:`${purse.coins===1?'מטבע אחד':`${n(purse.coins)} מטבעות`} בארנק`
  ].filter(Boolean);
}
// The one line under your name at home. A page with no portrait says so, quietly, until it is signed.
const placeOpen=()=>!!(settings.bookSigned||settings.playerName||settings.avatarId);
function placeLine(){
  const en=isEnglish(),m=tavernMemory,on=prefs();
  if(!settings.bookSigned&&!settings.avatarId)return en?'Your page has no portrait yet':'עוד אין דיוקן בעמוד';
  const rep=on.relationships?nameInUse(m):null,count=m.evenings?(en?(m.evenings===1?'One match':`<bdi>${m.evenings}</bdi> matches`):(m.evenings===1?'משחק אחד':`<bdi>${m.evenings}</bdi> משחקים`)):'';
  return [rep&&REPUTATIONS[rep][en?'en':'he'],count].filter(Boolean).map((part,i,all)=>`<span>${part}${i<all.length-1?'<i> ·</i>':''}</span>`).join(' ')||(en?'A new face':'פנים חדשות');
}
const toldHTML=()=>toldNotes(tavernMemory,isEnglish()?'en':'he').map(({who,notes})=>`<details class="book-told"><summary>${anyName(who)} <small><bdi>${notes.length}</bdi></small></summary><ul class="book-lines">${notes.map(note=>`<li>${note}</li>`).join('')}</ul></details>`).join('');
// Someone who has not heard that you changed your name is still using the old one.
function callsYou(id){const calls=tavernMemory.people[id]?.calls,en=isEnglish();return calls&&calls!==settings.playerName&&prefs().memory?(en?`still calls you ${inLine(calls,'en')}`:`עדיין קורא ${toYou('לכם','לך')} ${inLine(calls,'he')}`):'';}
// The tavern's book (living/book.js): who knows you, what is still being told, how you play. It is the
// chronicle in your place at the tavern; what it used to say about you alone is on your page.
function chronicleHTML(){
  const en=isEnglish(),on=prefs(),book=bookOf(tavernMemory,{language:settings.language,name:personName,colourName:colorName,order:VOICED_OPPONENTS,relationships:on.relationships,keepsakes:on.keepsakes}),date=(at,options)=>new Date(at).toLocaleDateString(en?'en-GB':'he-IL',options),num=n=>`<bdi>${n}</bdi>`;
  const lede=!book.evenings?(en?'No matches yet. What happens here will be written down.':'עוד בלי משחקים. מה שיקרה כאן ייכתב.'):'';
  const folk=book.people.map(p=>{const opponent=getDuelOpponent(p.id),pack=authoredCharacter(p.id),keep=p.keepsake&&KEEPSAKES[p.keepsake];
    const facts=[p.played?(en?`Duels ${num(p.won)}–${num(p.lost)}`:`דו־קרבות ${num(p.won)}–${num(p.lost)}`):'',p.sat?(en?`${p.sat===1?'one evening':`${num(p.sat)} evenings`} at the Tavern`:`${p.sat===1?'ערב אחד':`${num(p.sat)} ערבים`} בפונדק`):'',callsYou(p.id)].filter(Boolean).join(' · ');
    return `<li><span class="book-face portrait-card">${pack?`<span class="character-art-stage character-cameo character-${p.id}"><img class="character-art" src="${pack.expressionURL(pack.defaultExpression)}" alt="" loading="lazy"></span>`:characterArtHTML(opponent,{context:'cameo'})}</span><span class="book-person"><b>${p.name}</b>${p.words?`<em>${p.words}</em>`:''}<small>${facts}</small></span>${keep?`<img class="book-keepsake" src="./assets/props/${keep.art}" alt="${keep.name[en?'en':'he']}" title="${keep.name[en?'en':'he']}">`:''}</li>`;}).join('');
  const section=(title,inner)=>inner?`<section class="book-section"><h3>${title}</h3>${inner}</section>`:'',lines=items=>items.length?`<ul class="book-lines">${items.map(item=>`<li>${item}</li>`).join('')}</ul>`:'';
  return `${lede?`<p class="sheet-lede">${lede}</p>`:''}${on.memory?'':`<p class="book-closed">${en?'Character memory is off, so nobody is writing. Everything here is kept.':'זיכרון הדמויות כבוי, ולכן אף אחד לא כותב. כל מה שכאן נשמר.'}</p>`}${folk?`<ul class="book-people">${folk}</ul>`:''}${section(en?'Still being told':'עוד מספרים על זה',book.pages.length?`<ul class="book-pages">${book.pages.map(page=>`<li><time>${date(page.at,{day:'numeric',month:'short'})}</time><span>${page.text}</span></li>`).join('')}</ul>`:'')}${section(en?'What they’ve told you':toYou('דברים שסיפרו לכם','דברים שסיפרו לך'),toldHTML())}${section(en?'What they’ve noticed about you':'דברים ששמו לב אליהם',lines(book.habits))}${section(en?'Between the regulars':'בין הקבועים',lines(book.debts))}${book.bests.length?`<p class="book-bests">${book.bests.join(' · ')}</p>`:''}<div class="sheet-actions">${forgetAsked?`<p class="forget-ask">${en?'Nobody here will remember you. Sure?':toYou('אף אחד כאן לא יזכור אתכם. בטוח?','אף אחד כאן לא יזכור אותך. אתה בטוח?','אף אחד כאן לא יזכור אותך. את בטוחה?')} <button class="text-button" data-forget="yes">${en?'Forget everything':'לשכוח הכול'}</button> <button class="text-button" data-forget="no">${en?'Keep it':'להשאיר'}</button></p>`:`<button class="text-button forget-link" data-forget="ask">${en?'Start a new book':'להתחיל ספר חדש'}</button>`}</div>`;
}
function rulesHTML(){
  const luckyTable=view==='game'&&!!state?.luckyDraw,en=isEnglish(),cards=en?[
    ['shield.svg','Shield','The next player loses their turn. In a Duel, you play again.'],
    ['curse-plus-2.svg','Curse','Takes the place of the Two. The next player draws 2 — unless they answer with a Curse (the penalty grows) or a King (it’s cancelled). It can be your last card: you win once the Curse stops, unless it comes all the way back to you.'],
    ['turnabout.svg','Turnabout','Reverses the order of play. No effect in a Duel.'],
    ['quickstep.svg','Quickstep','Play one more card. It can’t be your last card.'],
    ['crossbow.svg','Crossbow','Loads its colour: keep playing cards of that colour, then Fire. Only the last action card counts. Fired with nothing after it, it stays loaded for the next player.'],
    ['runed-crossbow.svg','Runed Crossbow','A Crossbow in the current colour. Played on a fresh table, you choose the colour.'],
    ['rune.svg','Rune','Play it on anything and choose the colour.'],
    ['king.svg','King','Cancels everything — even a Curse — and gives you a free play of any card.']
  ]:[
    ['shield.svg','מגן','השחקן הבא מפסיד את התור. בדו־קרב משחקים שוב.'],
    ['curse-plus-2.svg','קללה','תופסת את מקומו של ה־2. השחקן הבא לוקח 2 קלפים — אלא אם הוא עונה בקללה (והעונש גדל) או במלך (שמבטל אותו). היא יכולה להיות הקלף האחרון: מנצחים כשהקללה נעצרת, אלא אם היא חוזרת עד '+toYou('אליכם','אליך','אלייך')+'.'],
    ['turnabout.svg','שינוי כיוון','הופך את סדר המשחק. בדו־קרב אין לו השפעה.'],
    ['quickstep.svg','צעד זריז','משחקים קלף נוסף. הוא לא יכול להיות הקלף האחרון.'],
    ['crossbow.svg','קשת','דורכת את הצבע שלה: ממשיכים לשחק קלפים בצבע הזה ואז יורים. רק קלף הפעולה האחרון פועל. קשת שנורתה בלי קלף אחריה נשארת דרוכה לשחקן הבא.'],
    ['runed-crossbow.svg','קשת רונית','קשת בצבע הפעיל. על שולחן חופשי בוחרים את הצבע.'],
    ['rune.svg','רונה','אפשר לשחק אותה על כל קלף ולבחור צבע.'],
    ['king.svg','מלך','מבטל הכול — גם קללה — ומעניק מהלך חופשי עם כל קלף.']
  ];
  const ruleColors={'shield.svg':'blue','curse-plus-2.svg':'red','turnabout.svg':'green','quickstep.svg':'yellow','crossbow.svg':'red'},ruleTypes={'shield.svg':'stop','curse-plus-2.svg':'plus2','turnabout.svg':'reverse','quickstep.svg':'plus','crossbow.svg':'taki','runed-crossbow.svg':'superTaki','rune.svg':'changeColor','king.svg':'king'};
  const ruleCard=asset=>cardHTML({id:`rule-${asset}`,type:ruleTypes[asset],color:ruleColors[asset]||'wild',value:null},cardOptions({highlight:false})).replace(/^<button/,'<span').replace(/<\/button>$/,'</span>').replace(/ aria-label="[^"]*"/,' aria-hidden="true"');
  const body=`<p class="sheet-lede">${en?`Match the colour, number or symbol. ${luckyTable?'Lucky draw is on: a drawn card that fits is played at once.':'A drawn card waits for your next turn.'} Empty your hand to win.`:`${toYou('התאימו','התאם','התאימי')} צבע, מספר או סמל. ${luckyTable?'משיכת מזל פועלת: קלף שנמשך ומתאים משוחק מיד.':'קלף שנמשך מחכה לתור הבא.'} מי שמרוקן את היד ראשון — מנצח.`}</p><div class="rule-colours" aria-label="${en?'The four colours':'ארבעת הצבעים'}">${DISPLAY_COLORS.map(c=>`<span class="rule-colour ${c}"><i>${colorRuneHTML(c,'rule-rune')}</i><b>${colorName(c)}</b></span>`).join('')}</div><div class="rule-grid">${cards.map(([asset,name,line])=>`<section class="rule-card">${ruleCard(asset)}<div><h3>${name}</h3><p>${line}</p></div></section>`).join('')}</div><section class="rule-scoring"><h3>${en?'Matches and scoring':'מבנה המשחק וניקוד'}</h3><p>${en?'Tavern Match and Duel last five rounds. The winner of each hand scores one point for every card left in the losing hands. A tie after round five is settled by one deciding hand. Quick Play is a single unscored hand for 2, 3, 4 or 6 players.':'משחק פונדק ודו־קרב נמשכים חמישה סיבובים. מנצח היד מקבל נקודה על כל קלף שנשאר בידיים המפסידות. שוויון אחרי הסיבוב החמישי מוכרע ביד אחת נוספת. משחק מהיר הוא יד אחת ללא ניקוד, ל־2, 3, 4 או 6 שחקנים.'}</p></section><div class="sheet-actions"><button class="primary-button" data-close-sheet>${view==='game'?(en?'Back to the table':'חזרה לשולחן'):(en?'Got it':'הבנתי')}</button></div>`;
  return sheetFrame('rules','rules-title',en?'House Rules':'חוקי הבית',body,{closeLabel:en?'Close rules':'לסגור את החוקים'});
}
function sheetHTML(){
  if(!sheet){lastSheetShown=null;return'';}
  if(sheet==='pause')return pauseHTML();
  if(sheet==='rules')return rulesHTML();
  if(sheet==='quick')return quickSheetHTML();
  if(sheet==='place')return placeHTML();
  if(sheet==='abandon')return abandonHTML();
  if(sheet==='sign')return signHTML();
  if(sheet==='import')return importHTML();
  return settingsHTML();
}
let settingsPage=SETTINGS_PAGES[0],advancedOpen=false,resetAsked=false;
function settingsHTML(){
  const en=isEnglish();
  return sheetFrame('settings','settings-title',en?'Settings':'הגדרות',settingsBody({settings,on:prefs(),os:{motion:calmQuery.matches,contrast:contrastQuery.matches},haptics:hapticsSupported(),page:settingsPage,advanced:advancedOpen,resetAsked,fromGame:view==='game',version:APP_VERSION}),{closeLabel:en?'Close settings':'לסגור את ההגדרות'});
}
// ── Your place at the tavern ────────────────────────────────────────────────
// PLAYER_IDENTITY.md. One sheet for the pages about you (`placePage`), one for signing the book (`sign`).
// They open over whatever was open (`cameFrom`) and go back to it. Both belong to the house, not the table:
// nothing here opens during a match.
const wideFolio=matchMedia('(min-width:900px) and (min-height:540px)');
wideFolio.addEventListener?.('change',()=>{if(sheet==='place')render();});
let cameFrom=null,placePage='you',sign=null;
const hereNow=()=>({name:settings.playerName,avatar:settings.avatarId,address:settings.addressForm,memory:tavernMemory,purse});
function openOver(next,field){cameFrom=sheet;sheet=next;render();focusSheetField(field);}
function focusSheetField(field){const input=root.querySelector(field);input?.focus({preventScroll:true});if(input?.matches('.sign-input'))input.select();}
function openPlace(page='you'){placePage=PLACE_PAGES.includes(page)?page:'you';forgetAsked=false;carry.copied='';cameFrom=null;sheet='place';render();requestAnimationFrame(()=>root.querySelector('.place-sheet .ribbons .on')?.focus({preventScroll:true}));}
function placeHTML(){
  const en=isEnglish(),wide=wideFolio.matches,page=wide&&placePage==='you'?'book':placePage,on=prefs();
  const yours=yourPageHTML({en,...onCards(),form:settings.addressForm,known:knownAs(),facts:yourFacts()});
  const leaf=page==='book'?chronicleHTML():page==='things'?belongingsHTML({en,off:!on.keepsakes,items:bookOf(tavernMemory,{language:settings.language,name:personName}).keepsakes.map(item=>({...item,when:item.at?new Date(item.at).toLocaleDateString(en?'en-GB':'he-IL',{day:'numeric',month:'long'}):''}))})
    :page==='carry'?progressPage({en,about:aboutProgress(hereNow()),code:carry.code,copied:carry.copied,locked:carryLocked(),undo:!!codeBefore()}):'';
  return sheetFrame('place','place-title',en?'Your place at the tavern':toYou('המקום שלכם בפונדק','המקום שלך בפונדק'),placeBody({en,page,wide,yours,leaf}),{closeLabel:en?'Close':'לסגור'});
}
// Signing: every step is written down as you leave it, so stopping halfway loses nothing. English has only
// one form, so the Hebrew question is asked only where Hebrew is read; your page has it in both languages.
function openSign(step=''){
  const steps=step?[step]:['name','face',...(isEnglish()?[]:['form'])],avatar=settings.avatarId;
  sign={steps,step:steps[0],done:null,word:'',touched:false,draft:{name:settings.playerName,avatar,tab:avatarOf(avatar)?.presentation||'masculine',form:settings.addressForm}};
  openOver('sign',steps[0]==='name'?'.sign-input':'.face-pick[tabindex="0"]');
}
function signHTML(){
  const en=isEnglish(),title=sign.done!==null?(en?'Signed':'חתום'):{name:en?'What do they call you?':toYou('איך קוראים לכם?','איך קוראים לך?'),face:en?'Which face is yours?':toYou('איזה דיוקן שלכם?','איזה דיוקן שלך?'),form:en?'How should the tavern address you?':toYou('איך לפנות אליכם?','איך לפנות אליך?','איך לפנות אלייך?')}[sign.step];
  return sheetFrame('sign','form-title',title,signBody({en,...sign,silent:!prefs().text}),{closeLabel:en?'Close':'לסגור'});
}
function nextSign(){
  const at=sign.steps.indexOf(sign.step),next=sign.steps[at+1];
  if(next){
    sign.step=next;
    // The portrait may suggest a form, to somebody who has never chosen one. It is only a suggestion: they still sign it.
    if(next==='form'&&!settings.bookSigned&&!sign.touched)sign.draft.form=settings.addressForm!=='neutral'?settings.addressForm:avatarOf(sign.draft.avatar)?.presentation||'neutral';
    render();requestAnimationFrame(()=>focusSheetField('.form-choice .on,.face-pick[tabindex="0"]'));return;
  }
  // An edit goes straight back to the page. A name, or a whole signing, ends with a word from the house.
  if(sign.steps.length===1&&sign.step!=='name'){closeSheet();return;}
  sign.done=sign.word||(isEnglish()?'Hedda turns the book around and reads it. “Good. Now sit down.”':toYou('הֶדָה מסובבת את הספר וקוראת. ״יופי. עכשיו לשולחן.״','הֶדָה מסובבת את הספר וקוראת. ״יופי. עכשיו שב.״','הֶדָה מסובבת את הספר וקוראת. ״יופי. עכשיו שבי.״'));
  tapFeedback('precise',settings);render();focusSheet();
}
function signStep(){
  if(sign.step==='face')changeIdentity({avatarId:cleanAvatar(sign.draft.avatar)});
  if(sign.step==='form')changeIdentity({addressForm:cleanAddress(sign.draft.form)});
  if(sign.steps.length>1&&sign.step===sign.steps.at(-1))changeIdentity({bookSigned:true});
  nextSign();
}
function signName(value){
  const before=settings.playerName,name=cleanName(value);sign.draft.name=name;
  if(name===before&&sign.steps.length===1){closeSheet();return;}
  if(name!==before){sign.word=slateLine(name,before,settings.language);changeIdentity({playerName:name});}
  nextSign();
}
// Who you are is kept beside the preferences and is not one of them: a reset never touches it.
function changeIdentity(change){settings={...settings,...change};setAddress(settings.addressForm);saveSettings(settings);}
// Choosing a face moves nothing on the page: only the marks change.
function pickFace(id,{focus=false}={}){
  sign.draft.avatar=id;tapFeedback('play',settings);
  root.querySelectorAll('[data-face]').forEach(node=>{const on=node.dataset.face===id;node.classList.toggle('on',on);node.setAttribute('aria-checked',on);node.tabIndex=on?0:-1;if(on&&focus)node.focus();});
  root.querySelector('[data-face-caption]')?.replaceChildren(faceCaption(id,settings.language));
}
// Once somebody opens the box of portraits, the rest are fetched quietly, so all of them are there offline.
let facesKept=false;
function keepFaces(){
  if(facesKept||navigator.connection?.saveData)return;facesKept=true;const waiting=AVATARS.map(item=>avatarURL(item.id));
  const next=()=>{const url=waiting.shift();if(url)fetch(url).then(answer=>answer.blob()).then(next,()=>{facesKept=false;});};setTimeout(next,1200);
}
// Arrow keys walk through a group of choices; in Hebrew, left is onwards.
function bindArrows(nodes,choose){
  nodes.forEach((node,index)=>node.addEventListener('keydown',event=>{
    const onward=isEnglish()?1:-1,step={ArrowRight:onward,ArrowLeft:-onward,ArrowDown:1,ArrowUp:-1}[event.key];if(!step)return;
    event.preventDefault();choose(nodes[(index+step+nodes.length)%nodes.length]);}));
}
function bindPlace(){
  root.querySelectorAll('[data-open-place]').forEach(b=>b.onclick=()=>openPlace(b.dataset.openPlace));
  root.querySelectorAll('[data-open-sign]').forEach(b=>b.onclick=()=>openSign());
  root.querySelectorAll('[data-sign-step]').forEach(b=>b.onclick=()=>openSign(b.dataset.signStep));
  const ribbons=[...root.querySelectorAll('[data-place-page]')],turn=b=>{placePage=b.dataset.placePage;forgetAsked=false;carry.copied='';render();const open=root.querySelector('.place-sheet');if(open)open.scrollTop=0;root.querySelector(`[data-place-page="${placePage}"]`)?.focus({preventScroll:true});};
  ribbons.forEach(b=>b.onclick=()=>turn(b));bindArrows(ribbons,turn);
  const forms=[...root.querySelectorAll('[data-form]')],address=b=>{changeIdentity({addressForm:cleanAddress(b.dataset.form),bookSigned:true});render();root.querySelector(`[data-form="${settings.addressForm}"]`)?.focus({preventScroll:true});};
  forms.forEach(b=>b.onclick=()=>address(b));bindArrows(forms,address);
  if(sheet!=='sign')return;
  const drafts=[...root.querySelectorAll('[data-draft-form]')],draft=b=>{sign.draft.form=b.dataset.draftForm;sign.touched=true;render();root.querySelector(`[data-draft-form="${sign.draft.form}"]`)?.focus({preventScroll:true});};
  drafts.forEach(b=>b.onclick=()=>draft(b));bindArrows(drafts,draft);
  const tabs=[...root.querySelectorAll('[data-face-tab]')],openTab=b=>{sign.draft.tab=b.dataset.faceTab;render();const open=root.querySelector('.sign-sheet');if(open)open.scrollTop=0;root.querySelector(`[data-face-tab="${sign.draft.tab}"]`)?.focus({preventScroll:true});};
  tabs.forEach(b=>b.onclick=()=>openTab(b));bindArrows(tabs,openTab);
  const faces=[...root.querySelectorAll('[data-face]')];faces.forEach(b=>b.onclick=()=>pickFace(b.dataset.face));bindArrows(faces,b=>pickFace(b.dataset.face,{focus:true}));if(faces.length)keepFaces();
  root.querySelector('[data-sign-next]')?.addEventListener('click',signStep);
  root.querySelector('[data-sign-back]')?.addEventListener('click',()=>{sign.step=sign.steps[sign.steps.indexOf(sign.step)-1];render();focusSheet();});
  root.querySelector('[data-name-form]')?.addEventListener('submit',event=>{event.preventDefault();signName(event.currentTarget.elements.name.value);});
  root.querySelector('[data-nameless]')?.addEventListener('click',()=>signName(''));
}
// ── Progress as a code ───────────────────────────────────────────────────────
// `carry` is the code made here, and the one being read. `found` is what was in it, shown before anything changes.
const blankCarry=()=>({code:'',copied:'',input:'',why:'',found:null,done:null,undoing:false});
let carry=blankCarry(),carryRun=0;
const carryLocked=()=>livingStore.readOnly||purseStore.readOnly;
async function refreshCode(){
  if(carryLocked())return;const run=++carryRun,code=await writeCode(gatherProgress({memory:tavernMemory,purse,settings}));
  if(run!==carryRun||sheet!=='place')return;carry.code=code;
  // Filled in place: nothing under the player's finger moves.
  const box=root.querySelector('[data-code]'),button=root.querySelector('[data-copy-code]');if(box)box.value=code;if(button)button.disabled=false;
}
async function copyCode(button){
  const box=root.querySelector('[data-code]');if(!carry.code||!box)return;let copied=false;
  try{await navigator.clipboard.writeText(carry.code);copied=true;}catch{box.focus({preventScroll:true});box.select();try{copied=document.execCommand('copy');}catch{/* the player can still copy what is selected */}}
  if(copied){carry.copied='yes';if(prefs().memory){tavernMemory.copiedAt=Date.now();saveTavern();}}else carry.copied='no';
  if(button.isConnected)button.textContent=copied?(isEnglish()?'Copied':'הועתק'):(isEnglish()?'Select it and copy':toYou('סמנו והעתיקו','סמן והעתק','סמני והעתיקי'));
}
function importHTML(){const en=isEnglish();return sheetFrame('import','import-title',carry.done?(en?'You’re in':toYou('הגעתם','הגעת')):carry.undoing?(en?'Bring it back':'להחזיר'):(en?'Use a code':'שימוש בקוד'),importBody({en,...carry,found:carry.found&&aboutProgress(carry.found),here:aboutProgress(hereNow()),waiting:!carry.done&&!!unfinishedMatch()}),{closeLabel:en?'Close':'לסגור'});}
async function checkCode(text,{undoing=false}={}){
  const run=++carryRun,read=await readCode(text);if(run!==carryRun||!(sheet==='import'||undoing&&sheet==='place'))return;
  if(undoing){cameFrom='place';sheet='import';carry.undoing=true;}
  carry.why=read.ok?'':read.why;carry.found=read.ok?read.progress:null;render();focusSheet();
}
async function moveInNow(button){
  if(!carry.found||carryLocked()||button.disabled)return;button.disabled=true;
  // What is here now becomes the code that can bring it back.
  const before=await writeCode(gatherProgress({memory:tavernMemory,purse,settings})),done=sheet==='import'&&carry.found?moveIn(carry.found,{settings,before}):null;if(!done)return;
  if(!done.ok){carry.why='unsaved';render();return;}
  settings=done.settings;setAddress(settings.addressForm);tavernMemory=done.memory;purse=done.purse;closedBook=blankMemory();
  // The old match belongs to the old tavern: nothing may write it down again.
  sessionEpoch++;transport?.disconnect();transport=null;session=null;state=null;tavernGuests=null;livingDirector=null;bar=null;
  carry={...blankCarry(),done:onCards()};cameFrom=null;rerollDuelFeature();tapFeedback('coin',settings);render();focusSheet();
}
// Every change of settings goes through here, whatever made it (a switch, a preset, a reset), so each
// takes effect at once and everywhere. Nothing here may touch the book, the records or a saved match.
function changeSettings(next,focus=''){
  const before=prefs(),old=settings;settings=next;saveSettings(settings);audioSystem.setSettings(settings);const on=prefs();
  if(settings.music!==old.music){if(settings.music)audioSystem.startMusic();else audioSystem.stopMusic();}
  if(settings.ambience!==old.ambience){if(settings.ambience)audioSystem.startAmbience({place:view==='bar'?'bar':'room'});else audioSystem.stopAmbience();}
  // Closing the book: write down what is in it first, and start the blank one clean.
  if(before.memory!==on.memory){closedBook=blankMemory();livingMoment=null;saveTavern();}
  if(before.adaptive&&!on.adaptive){forgetReads();if(session&&view==='game')persist();}
  if(before.relationships!==on.relationships||before.memory!==on.memory)rerollDuelFeature();
  if(!on.reactions){clearTimeout(roundCallTimer);roundCall=null;livingMoment=null;}
  if(!on.lighting||!on.reactions)mood=null;
  render();if(focus)requestAnimationFrame(()=>root.querySelector(focus)?.focus({preventScroll:true}));
}
// Starting something new gives up an unfinished match. Ask first, unless the player would rather not be asked.
let wantedStart=null;
const unfinishedMatch=()=>{const saved=readSavedSession();return saved&&saved.phase!=='matchFinished'&&!(saved.mode==='quick'&&saved.phase!=='round')?saved:null;};
function requestStart(begin,button=null){if(settings.confirmLeave&&unfinishedMatch()){wantedStart=begin;sheet='abandon';render();focusSheet();return;}begin(button);}
function abandonHTML(){
  const en=isEnglish(),saved=unfinishedMatch(),rival=saved?.mode==='duel'?displayOpponent(getDuelOpponent(saved.opponentId)).name:'';
  const what=!saved?'':saved.mode==='duel'?(en?`A Duel with ${rival} is waiting`:`דו־קרב מול ${rival} מחכה ${toYou('לכם','לך')}`):saved.mode==='tavern'?(en?'A Tavern Match is waiting':toYou('משחק פונדק מחכה לכם','משחק פונדק מחכה לך')):(en?'A quick hand is waiting':toYou('יד במשחק מהיר מחכה לכם','יד במשחק מהיר מחכה לך'));
  const where=saved&&saved.mode!=='quick'?(en?`, round <bdi>${saved.round}</bdi> of <bdi>${saved.totalRounds}</bdi>`:`, סיבוב <bdi>${saved.round}</bdi> מתוך <bdi>${saved.totalRounds}</bdi>`):'';
  const body=`<p class="sheet-lede">${saved?`${what}${where}. `:''}${en?'A new match takes its place.':'משחק חדש יבוא במקומו.'}</p><div class="sheet-actions"><button class="primary-button" data-resume>${en?'Go back to it':'לחזור אליו'}</button><button class="secondary-button" data-abandon>${en?'Give it up and start the new one':'לוותר עליו ולהתחיל חדש'}</button></div>`;
  return sheetFrame('abandon','abandon-title',en?'You’re still in a match':toYou('אתם עדיין באמצע משחק','אתה עדיין באמצע משחק','את עדיין באמצע משחק'),body,{closeLabel:en?'Never mind':'לא משנה'});
}

let handScrollLeft=0,previousHandRects=new Map(),lastRenderedView=null;
const handFrame=()=>root.querySelector('.hand-frame');
function captureHandLayout(){const frame=handFrame(),hand=root.querySelector('.hand');if(!frame||!hand)return;handScrollLeft=frame.scrollLeft;previousHandRects=new Map([...hand.querySelectorAll(':scope > .card')].map(card=>[card.dataset.cardId,{rect:card.getBoundingClientRect(),tilt:parseFloat(card.style.getPropertyValue('--tilt'))||0}]));}
function render(){
  captureHandLayout();
  const characterStage=root.querySelector('.character-art-stage.character-table');
  document.documentElement.lang=settings.language;document.documentElement.dir=direction();document.documentElement.classList.toggle('hc-cards',prefs().contrast);
  const on=prefs(),page=document.documentElement.classList;page.toggle('reduced-motion',on.calm);page.toggle('still-cards',!on.cards);page.toggle('still-faces',!on.faces);page.toggle('steady-light',!on.lighting);
  document.querySelector('meta[name="description"]')?.setAttribute('content',isEnglish()?'RUNES — a card game around a tavern table: Quick Play, a five-round Tavern Match, and Duels with the regulars.':'רונות — משחק קלפים סביב שולחן פונדק: משחק מהיר, משחק פונדק בן חמישה סיבובים ודו־קרב מול הקבועים.');
  const openSheet=root.querySelector('.tavern-sheet'),sheetScroll=openSheet?{kind:openSheet.className,top:openSheet.scrollTop}:null;
  root.innerHTML=view==='home'?homeHTML():view==='duelSelect'?duelSelectHTML():view==='tavernSelect'?tavernSelectHTML():view==='bar'?barScreenHTML():view==='talk'?talkScreenHTML():gameHTML();
  // Changing screens is a change of light, not a page load: the new view comes up out of the dark.
  if(view!==lastRenderedView){root.firstElementChild?.classList.add('screen-enter');lastRenderedView=view;}
  // Re-rendering while a sheet is open (a toggle, a language switch) keeps its scroll position.
  const reopened=root.querySelector('.tavern-sheet');if(sheetScroll&&reopened&&reopened.className===sheetScroll.kind)reopened.scrollTop=sheetScroll.top;
  const placeholder=root.querySelector('[data-character-stage-placeholder]');if(characterStage&&placeholder){placeholder.replaceWith(characterStage);syncCharacterStage(characterStage);}
  bind();fitNames();
}
function pauseGameTimers({leaving=false}={}){if(leaving)hushBar();clearTimeout(tavernIdleTimer);clearTimeout(tavernStallTimer);if(tavernGuests)tavernGuests.speaking=false;clearTimeout(botTimer);clearTimeout(characterSlowTimer);clearTimeout(duelIdleTimer);clearTimeout(duelReactionTimer);clearTimeout(eventTimer);clearTimeout(quipTimer);clearTimeout(roundEndTimer);clearCharacterTimers();audioSystem.stopVoice({restoreMusic:!leaving});runActiveClock(false);}
function resumeGameTimers(){
  if(eventBanner)eventTimer=setTimeout(()=>{eventBanner=null;captionLine='';render();},motionReduced()?200:900);
  if(quip)quipTimer=setTimeout(()=>{quip=null;render();},1800);
  if(session?.phase!=='round'&&!roundResultVisible)roundEndTimer=setTimeout(revealRoundResult,motionReduced()?80:700);
  runActiveClock(true);scheduleGame();scheduleDuelIdle();scheduleTavernIdle();
}
function goHome(){rerollDuelFeature();flushPendingAction();persist();sessionEpoch++;pauseGameTimers({leaving:true});clearTimeout(deckAudioTimer);audioSystem.stopAmbience();audioSystem.stopMusic(true);view='home';sheet=null;selected=null;render();}
function compactLayout(){return matchMedia('(max-width:599px), (max-height:500px)').matches;}
function updateHandOverflow(){
  const frame=handFrame();if(!frame)return;
  const max=Math.max(0,frame.scrollWidth-frame.clientWidth),browse=frame.classList.contains('browsing')&&max>2;
  root.querySelector('.hand-overflow-start')?.classList.toggle('visible',browse&&frame.scrollLeft>4);
  root.querySelector('.hand-overflow-end')?.classList.toggle('visible',browse&&frame.scrollLeft<max-4);
}
function layoutHand(){
  const frame=handFrame(),hand=root.querySelector('.hand');if(!frame||!hand)return;
  const cards=[...hand.querySelectorAll(':scope > .card')],count=cards.length;
  hand.dataset.cardCount=String(count);if(!count){updateHandOverflow();return;}
  const compact=compactLayout(),cardWidth=cards[0].offsetWidth||96,frameStyle=getComputedStyle(frame),inner=frame.clientWidth-parseFloat(frameStyle.paddingLeft)-parseFloat(frameStyle.paddingRight),available=Math.max(cardWidth,inner-(compact?0:cardWidth*.3));
  const {browse,overlap,tilt,rise}=calculateHandLayout({count,cardWidth,available,compact});
  hand.dataset.layout=browse?'browse':'fan';frame.classList.toggle('browsing',browse);
  cards.forEach((card,index)=>{const offset=index-(count-1)/2;card.style.setProperty('--overlap',`${overlap.toFixed(1)}px`);card.style.setProperty('--tilt',`${(offset*tilt).toFixed(2)}deg`);card.style.setProperty('--rise',`${(Math.abs(offset)**1.6*rise).toFixed(1)}px`);});
  const row=hand.querySelector('.hand-keys');
  if(row)row.innerHTML=cards.map((card,index)=>{const offset=index-(count-1)/2,{x,y}=keySpot({index,width:cardWidth,step:cardWidth+overlap,tilt:offset*tilt,rise:Math.abs(offset)**1.6*rise,last:index===count-1});return `<span style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px">${keyHTML(keyLabel(index+1),card.classList.contains('legal')?'':'is-quiet')}</span>`;}).join('');
  if(browse){
    frame.scrollLeft=Math.min(handScrollLeft,Math.max(0,frame.scrollWidth-frame.clientWidth));
    // Keep a newly drawn card in view instead of letting it land off-screen.
    const arrived=hand.querySelector('.card.landing');
    if(arrived){const a=arrived.getBoundingClientRect(),f=frame.getBoundingClientRect();if(a.left<f.left||a.right>f.right)frame.scrollLeft+=a.left<f.left?a.left-f.left-12:a.right-f.right+12;}
  }
  frame.onscroll=updateHandOverflow;updateHandOverflow();
  // Cards slide to their new places (making room for an arriving card, closing a gap) instead of jumping.
  if(!cardsRest())cards.forEach(card=>{const before=previousHandRects.get(card.dataset.cardId);if(!before)return;const after=card.getBoundingClientRect(),dx=before.rect.left+before.rect.width/2-after.left-after.width/2,dy=before.rect.top+before.rect.height/2-after.top-after.height/2,turn=before.tilt-(parseFloat(card.style.getPropertyValue('--tilt'))||0);if(Math.abs(dx)>1.5||Math.abs(dy)>1.5||Math.abs(turn)>.2)card.animate([{translate:`${dx}px ${dy}px`,rotate:`${turn}deg`},{translate:'0 0',rotate:'0deg'}],{duration:320,easing:'cubic-bezier(.25,.7,.3,1)'});});
  previousHandRects.clear();
}
function focusSheet(){requestAnimationFrame(()=>root.querySelector('.tavern-sheet .primary-button,.sheet-close')?.focus({preventScroll:true}));}
function rejectReason(card){
  const en=isEnglish();
  if(session?.phase!=='round'||state?.phase!=='playing')return en?'The hand is over':'היד הסתיימה';
  if(currentPlayer(state).id!=='p0')return en?'Wait for your turn':toYou('חכו לתור שלכם','חכה לתור שלך','חכי לתור שלך');
  if(state.activePenalty)return en?'Only a Curse or a King answers a Curse':'רק קללה או מלך עונים לקללה';
  if(state.taki?.open)return en?`The Crossbow takes only ${colorName(state.taki.color)}`:`הקשת דרוכה ל${colorName(state.taki.color)} בלבד`;
  const top=topCard(state),wanted=top.type===TYPES.NUMBER?String(top.value):cardLabel(top,settings.language),color=colorName(state.activeColor);
  if(!color)return en?'That card doesn’t match':'הקלף הזה לא מתאים';
  return en?`Needs ${color} or ${wanted}`:`צריך ${color} או ${wanted}`;
}
function bind(){
  root.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{sheet=b.dataset.open;if(sheet==='pause')pauseGameTimers();render();focusSheet();});
  root.querySelectorAll('[data-forget]').forEach(b=>b.onclick=()=>{const answer=b.dataset.forget;forgetAsked=answer==='ask';
    // A new book: the memory goes, and with it the duel tallies it was partly built from.
    if(answer==='yes'){tavernMemory=forgetLiving();settings.duelRecords={};settings.charactersMet={};settings.heardBanter=[];saveSettings(settings);clearSavedMatch();sheet=null;rerollDuelFeature();}
    render();if(sheet==='place')requestAnimationFrame(()=>root.querySelector(answer==='ask'?'[data-forget="no"]':'[data-forget="ask"]')?.focus({preventScroll:true}));});
  root.querySelectorAll('[data-close-sheet]').forEach(b=>b.onclick=closeSheet);
  root.querySelectorAll('[data-pause-nav]').forEach(b=>b.onclick=()=>{sheet=b.dataset.pauseNav;render();focusSheet();});
  root.querySelector('[data-sheet-backdrop]')?.addEventListener('click',event=>{if(event.target===event.currentTarget)closeSheet();});
  root.querySelectorAll('[data-guest-mode]').forEach(b=>b.onclick=()=>changeSettings({...settings,tavernGuestMode:b.dataset.guestMode},'[data-guest-mode]'));
  root.querySelectorAll('[data-language]').forEach(b=>b.onclick=()=>{const language=b.dataset.language;settings.language=language;hint='';screenReaderLine='';captionLine='';saveSettings(settings);if(isAuthoredDuel())void audioSystem.preloadVoice(language,Object.keys(authoredPack().voiceLibrary));render();requestAnimationFrame(()=>root.querySelector(`[data-language="${language}"]`)?.focus({preventScroll:true}));});
  root.querySelectorAll('[data-toggle]').forEach(b=>b.onclick=()=>{
    const key=b.dataset.toggle,value=!settings[key];changeSettings({...settings,[key]:value,...(key==='tableLessons'&&value?{lessonsTaught:[]}:{})},`[data-toggle="${key}"]`);
    if(key==='sound'&&value)audioSystem.play('cardPlaySoft');
    if(key==='haptics'&&value)feedback('precise',settings);
  });
  root.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>changeSettings(applyPreset(settings,b.dataset.preset),`[data-preset="${b.dataset.preset}"]`));
  root.querySelectorAll('[data-settings-page]').forEach(b=>{
    const turn=id=>{settingsPage=id;carry.copied='';render();requestAnimationFrame(()=>root.querySelector(`[data-settings-page="${id}"]`)?.focus({preventScroll:true}));};
    b.onclick=()=>turn(b.dataset.settingsPage);
    b.onkeydown=event=>{const step={ArrowRight:1,ArrowLeft:-1}[event.key];if(!step)return;event.preventDefault();turn(SETTINGS_PAGES.at((SETTINGS_PAGES.indexOf(settingsPage)+step*(isEnglish()?1:-1)+SETTINGS_PAGES.length)%SETTINGS_PAGES.length));};
  });
  bindPlace();
  root.querySelector('[data-code]')?.addEventListener('focus',event=>event.currentTarget.select());
  root.querySelector('[data-copy-code]')?.addEventListener('click',event=>void copyCode(event.currentTarget));
  root.querySelector('[data-open-import]')?.addEventListener('click',()=>{carry=blankCarry();openOver('import','[data-code-in]');});
  root.querySelector('[data-undo-code]')?.addEventListener('click',()=>void checkCode(codeBefore(),{undoing:true}));
  root.querySelector('[data-code-in]')?.addEventListener('input',event=>{carry.input=event.currentTarget.value;});
  root.querySelector('[data-check-code]')?.addEventListener('click',()=>void checkCode(carry.input));
  root.querySelector('[data-move-in]')?.addEventListener('click',event=>void moveInNow(event.currentTarget));
  if(root.querySelector('[data-code]'))void refreshCode();
  root.querySelector('[data-advanced]')?.addEventListener('click',()=>{advancedOpen=!advancedOpen;render();requestAnimationFrame(()=>root.querySelector('[data-advanced]')?.focus({preventScroll:true}));});
  root.querySelectorAll('[data-reset]').forEach(b=>b.onclick=()=>{const answer=b.dataset.reset;resetAsked=answer==='ask';const focus=resetAsked?'[data-reset="no"]':'[data-reset="ask"]';if(answer==='yes')changeSettings(resetPreferences(settings),focus);else{render();requestAnimationFrame(()=>root.querySelector(focus)?.focus());}});
  root.querySelectorAll('[data-volume]').forEach(input=>{
    const apply=()=>{settings[input.dataset.volume]=Number(input.value)/100;input.style.setProperty('--value',`${input.value}%`);input.setAttribute('aria-valuetext',`${input.value}%`);input.closest('.audio-row')?.querySelector('output bdi')?.replaceChildren(`${input.value}%`);saveSettings(settings);audioSystem.setSettings(settings);if(input.dataset.channel==='ambience'&&settings.ambience)audioSystem.startAmbience({place:view==='bar'?'bar':'room'});if(input.dataset.channel==='music'&&settings.music)audioSystem.startMusic();};
    input.oninput=apply;
    input.onchange=()=>{apply();if(input.dataset.channel==='voice')render();if(input.dataset.channel==='sound'&&settings.sound)audioSystem.play('cardPlaySoft');};
  });
  root.querySelectorAll('[data-players]').forEach(b=>b.onclick=()=>{settings.playerCount=+b.dataset.players;saveSettings(settings);render();root.querySelector(`[data-players="${b.dataset.players}"]`)?.focus({preventScroll:true});});
  root.querySelector('[data-duel]')?.addEventListener('click',()=>{view='duelSelect';sheet=null;render();void authoredCharacter(featuredDuelOpponent())?.preload();});
  root.querySelectorAll('[data-opponent]').forEach(b=>b.onclick=()=>requestStart(button=>startDuelWith(b.dataset.opponent,button),b));
  // A random regular: one of the ten unvoiced opponents, never the same twice running.
  root.querySelector('[data-random-opponent]')?.addEventListener('click',event=>{const pool=DUEL_OPPONENTS.filter(item=>!AUTHORED_CHARACTERS[item.id]).map(item=>item.id),fresh=pool.filter(id=>id!==settings.lastRandomOpponent),id=fresh[Math.floor(Math.random()*fresh.length)];requestStart(button=>{settings.lastRandomOpponent=id;startDuelWith(id,button);},event.currentTarget);});
  bindDuelCarousel();
  root.querySelector('[data-tavern]')?.addEventListener('click',()=>{
    // With "Choose your Tavern opponents" on, every new evening starts at the picker; a saved match is only
    // cleared once the player actually sits down.
    if(tavernPickOn()){if(view==='game'){clearMatch();goHome();}openTavernPick();return;}
    requestStart(()=>{clearMatch();startSession('tavern');});});
  bindTavernPick();bindBar();bindTalk();
  root.querySelector('[data-quick]')?.addEventListener('click',()=>requestStart(()=>{clearMatch();startSession('quick');}));
  root.querySelector('[data-abandon]')?.addEventListener('click',event=>{const begin=wantedStart;if(!begin||event.currentTarget.classList.contains('loading'))return;wantedStart=null;begin(event.currentTarget);});
  root.querySelectorAll('[data-resume]').forEach(b=>b.onclick=event=>{const button=event.currentTarget;if(button.classList.contains('loading'))return;button.classList.add('loading');button.setAttribute('aria-busy','true');const saved=loadMatch();startSession(saved?.mode||'tavern',saved);});
  root.querySelector('[data-share-evening]')?.addEventListener('click',event=>void shareTonight(event.currentTarget));
  root.querySelector('[data-next]')?.addEventListener('click',startNextHand);
  root.querySelector('[data-rematch]')?.addEventListener('click',()=>{ragnaStakesRaised=isRagnaDuel()&&RAGNA_DOUBLE_LINES.includes(characterController?.snapshot().history.at(-1)?.voice);clearMatch();startSession('duel');});
  root.querySelector('[data-choose-opponent]')?.addEventListener('click',()=>{clearMatch();goHome();view='duelSelect';render();});
  root.querySelectorAll('[data-home]').forEach(b=>b.onclick=goHome);
  root.querySelector('[data-draw]')?.addEventListener('click',()=>{if(state?.phase==='playing'&&currentPlayer(state).id==='p0'&&(!state.taki?.open||crossbowAwaitsPickup(state))){tapFeedback('draw',settings);submit({type:ACTIONS.DRAW,playerId:'p0'});}else if(state?.taki?.open&&currentPlayer(state).id==='p0'){hint=isEnglish()?'Fire the Crossbow to end your turn':'כדי לסיים את התור — לירות בקשת';render();setTimeout(()=>{hint='';render();},1400);}});
  root.querySelector('[data-close-taki]')?.addEventListener('click',()=>{tapFeedback('takiOpen',settings);submit({type:ACTIONS.END_TURN,playerId:'p0'});});
  root.querySelector('[data-speed-bots]')?.addEventListener('pointerdown',event=>{if(!pendingBotTurn||event.target.closest('button,.card,[role="dialog"]'))return;clearTimeout(botTimer);const pending=pendingBotTurn;runBotTurn(pending.playerId,pending.epoch,pending.scheduledTurn);});
  root.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{tapFeedback('color',settings);submit({type:ACTIONS.CHOOSE_COLOR,playerId:'p0',color:b.dataset.color});});
  bindHand();
  const firstGem=root.querySelector('.color-choice .gem');if(firstGem&&!root.contains(document.activeElement)||firstGem&&document.activeElement===document.body)firstGem.focus({preventScroll:true});
  layoutHand();flyLandingCards();animateDirectionRing();
  if(view==='game'&&roundResultVisible&&session?.phase!=='round'){animateCoinsToWinner();const slip=root.querySelector('.result-slip.enter .primary-button');if(slip&&!sheet)slip.focus({preventScroll:true});}
}
function bindHand(){
  let hintTimer=0;
  const rejectCard=card=>{hint=rejectReason(state.players[0].hand.find(c=>c.id===card.dataset.cardId));feedback('invalid',settings);render();clearTimeout(hintTimer);hintTimer=setTimeout(()=>{hint='';render();},1300);};
  root.querySelectorAll('.hand .card').forEach(card=>{
    const legal=card.classList.contains('legal'),play=()=>{if(legal&&!motionLocked){tapFeedback('play',settings);submit({type:ACTIONS.PLAY,playerId:'p0',cardId:card.dataset.cardId});}};
    let startX=0,startY=0,lastY=0,lastTime=0,velocity=0,dragging=false,suppressClick=false;
    card.onclick=e=>{if(suppressClick){suppressClick=false;e.preventDefault();return;}if(!legal){rejectCard(card);return;}play();};
    card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}};
    if(!legal)return;
    // Cards allow native horizontal panning (touch-action:pan-x) so the hand
    // scrolls under the finger; only a deliberate upward drag lifts a card.
    card.onpointerdown=e=>{startX=e.clientX;startY=lastY=e.clientY;lastTime=e.timeStamp;velocity=0;dragging=false;suppressClick=false;};
    card.onpointermove=e=>{
      if(e.buttons===0&&e.pointerType==='mouse')return;
      const dx=e.clientX-startX,dy=e.clientY-startY;
      if(!dragging){if(dy>-12||Math.abs(dx)>Math.abs(dy))return;dragging=true;card.setPointerCapture?.(e.pointerId);card.classList.add('dragging');}
      velocity=(lastY-e.clientY)/Math.max(1,e.timeStamp-lastTime);lastY=e.clientY;lastTime=e.timeStamp;
      card.style.setProperty('--drag',`${Math.min(0,dy)}px`);
    };
    const finish=(e,cancelled)=>{
      if(!dragging)return;dragging=false;suppressClick=true;card.classList.remove('dragging');card.style.removeProperty('--drag');
      if(card.hasPointerCapture?.(e.pointerId))card.releasePointerCapture(e.pointerId);
      const dy=e.clientY-startY;if(!cancelled&&(dy<-60||(dy<-24&&velocity>.35)))play();
    };
    card.onpointerup=e=>finish(e,false);
    card.onpointercancel=e=>finish(e,true);
  });
}
// Signing and using a code lie over another sheet (or the bar): closing them goes back to it.
function closeOver(){
  const back=cameFrom,from=sheet,step=sign?.step;if(from==='sign'&&sign.word&&view==='bar')keeperTurn('enter');cameFrom=null;sign=null;carryRun++;carry=blankCarry();sheet=back;render();
  requestAnimationFrame(()=>root.querySelector(from==='import'?'[data-open-import],.place-door':`[data-sign-step="${step}"],.place-door`)?.focus({preventScroll:true}));
}
function closeSheet(){if(['sign','import'].includes(sheet)){closeOver();return;}const opener=sheet;forgetAsked=false;resetAsked=false;wantedStart=null;sheet=view==='game'&&['rules','settings'].includes(opener)?'pause':null;if(view==='home'){audioSystem.stopAmbience();audioSystem.stopMusic();}render();if(opener==='pause')resumeGameTimers();requestAnimationFrame(()=>root.querySelector(opener==='place'?'.place-door':`[data-open="${opener}"]`)?.focus({preventScroll:true}));}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGameTimers();else if(view==='game'&&!sheet)resumeGameTimers();});
// ── Keys (ui/keys.js says which). Everything here ends in a click on something you can see, so a key can never do
// what a finger could not.
const page=document.documentElement;if(looksLikeComputer(query=>matchMedia(query)))page.classList.add('has-keys');
let handCursor=-1;
function pressKey(event){
  if(event.defaultPrevented||event.repeat||!event.code||typing(event.target))return;
  if(!page.classList.contains('has-keys')){page.classList.add('has-keys');layoutHand();}
  if(sheet||event.ctrlKey||event.metaKey||event.altKey)return;
  const colours=root.querySelector('.color-choice'),slip=root.querySelector('.result-slip'),scope=colours||slip||root.querySelector('.talk-layer')||root.querySelector('.hand-area'),press=node=>{if(!node)return;event.preventDefault();node.click();};
  if(event.key==='Escape'){if(!colours)press(root.querySelector(view==='game'?'[data-open="pause"]':'.back-button'));return;}
  const hand=view==='game'&&!colours&&!slip?[...root.querySelectorAll('.hand > .card')]:[],step={ArrowRight:1,ArrowLeft:-1}[event.key];
  if(step&&hand.length){event.preventDefault();const held=hand.indexOf(document.activeElement),from=held>=0?held:handCursor;handCursor=from<0?(step>0?0:hand.length-1):Math.max(0,Math.min(hand.length-1,from+step));hand[handCursor].focus();return;}
  const number=keyNumber(event);
  if(number){if(hand.length)handCursor=Math.min(number,hand.length)-1;press(hand.length?hand[number-1]:scope?.querySelector(`[data-key="${number}"]`));return;}
  // A button that holds the focus already answers to Space.
  if(event.code!=='Space'||document.activeElement?.closest?.('button,a,summary,input'))return;
  press(slip?slip.querySelector('.primary-button'):view==='talk'?scope?.querySelector('[data-key="space"]'):hand.length?root.querySelector('[data-close-taki]')||root.querySelector('[data-draw]'):null);
}
document.addEventListener('keydown',pressKey);
document.addEventListener('keydown',event=>{if(!sheet||event.defaultPrevented)return;if(event.key==='Escape'){event.preventDefault();closeSheet();return;}if(event.key!=='Tab')return;const dialog=root.querySelector('[role="dialog"]');if(!dialog)return;const focusable=[...dialog.querySelectorAll('button:not([disabled]),input:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])')];if(!focusable.length)return;const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});

if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
function registerWebMCP(){const context=document.modelContext;if(!context?.registerTool)return;try{void Promise.resolve(context.registerTool({name:'read_game_state',title:'Read RUNES game',description:'Read the current RUNES match status.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true,untrustedContentHint:false},execute(){return session?{mode:session.mode,phase:session.phase,round:session.round,totalRounds:session.totalRounds,suddenDeath:session.suddenDeath,scores:session.scores,currentPlayer:currentPlayer(state).name,activeColor:state.activeColor,humanCardCount:state.players[0].hand.length,opponents:state.players.slice(1).map(p=>({name:p.name,cardCount:p.hand.length}))}:{phase:'home'};}})).catch(()=>{});}catch{}}
// Read-only snapshot for automated playtests and support; it exposes no controls.
window.RunesQA=Object.freeze({purse:()=>structuredClone(purse),memory:()=>structuredClone(tavernMemory),living:()=>session?.living?structuredClone({...session.living,director:livingDirector?.snapshot()||null}):null,snapshot:()=>({view,sheet,motionLocked,pendingAction:!!pendingAction,pendingBotTurn:!!pendingBotTurn,roundResultVisible,selected,hint,sessionPhase:session?.phase||null,turn:state?.turn??null,current:state?currentPlayer(state).id:null,blockAiUntil:Math.max(0,blockAiUntil-Date.now()),voice:audioSystem.voiceName||null,voiceInterruptions:audioSystem.voiceInterruptions||0,guests:tavernGuests?Object.fromEntries(Object.entries(tavernGuests.seats).map(([seat,item])=>[seat,item.id])):null,guestFaces:tavernGuests?Object.fromEntries(Object.entries(tavernGuests.seats).map(([seat,item])=>[seat,item.face])):null,guestSpeaking:!!tavernGuests?.speaking,characterExpression:isAuthoredDuel()?characterExpression:null,characterCaption:characterCaptionLine||null,quip:quip?{player:quip.player,text:quip.text,guest:!!quip.guest}:null})});
// Developer hooks (console only). Each acts only while that character is at the table.
function characterDebug(id,extra={}){
  const pack=AUTHORED_CHARACTERS[id],active=()=>authoredPack()?.id===id&&characterController;
  return Object.freeze({
    states:()=>active()?characterController.snapshot():null,
    forceState:value=>{if(!active())return null;characterController.setState(value);setCharacterExpression(characterController.defaultExpression());return characterController.snapshot();},
    trigger:value=>{if(!active())return null;const found=pack.reactions.find(item=>item.id===value||item.voice===value);return found?performCharacterReaction(characterController.force(found.id)):null;},
    expression:value=>{if(!active()||!pack.expressions.includes(value))return false;setCharacterExpression(value);return true;},
    simulateOneCard:()=>active()?runCharacter('player_one_card',{},true):null,
    simulateRoundWin:()=>active()?runCharacter('round_win',{},true):null,
    simulateRoundLoss:()=>active()?runCharacter('round_loss',{},true):null,
    simulateLoss:()=>active()?runCharacter('match_loss',{},true):null,
    simulateIdle:()=>active()?runCharacter('idle_quiet'):null,
    reactions:pack.reactions,
    expressions:pack.expressions,
    ...extra
  });
}
window.BrammDebug=characterDebug('bramm',{simulateWin:()=>isBrammDuel()?runCharacter('win',{close:true,survivedOneCard:true},true):null});
window.EdrinDebug=characterDebug('edrin',{
  simulateWin:()=>isEdrinDuel()?runCharacter('match_win',{},true):null,
  simulateEdrinOneCard:()=>isEdrinDuel()?runCharacter('edrin_one_card',{},true):null,
  simulateBrutal:()=>isEdrinDuel()?runCharacter('brutal_move',{},true):null,
  // Walk the expression set one at a time (default 1.6 s each) to check anchoring.
  previewExpressions:(ms=1600)=>{if(!isEdrinDuel())return null;AUTHORED_CHARACTERS.edrin.expressions.forEach((name,index)=>{const timer=setTimeout(()=>setCharacterExpression(name),index*ms);characterSequenceTimers.push(timer);});return AUTHORED_CHARACTERS.edrin.expressions.length;},
  history:()=>isEdrinDuel()?characterController.snapshot().history:null,
  cooldown:()=>isEdrinDuel()?characterController.cooldown():null,
  setLanguage:language=>{settings.language=language==='he'?'he':'en';saveSettings(settings);if(isEdrinDuel())void audioSystem.preloadVoice(settings.language,Object.keys(AUTHORED_CHARACTERS.edrin.voiceLibrary));render();return settings.language;},
  // Point a voice at a file that does not exist to check the silent fallback.
  markVoiceMissing:(voice,missing=true)=>debugMarkEdrinVoiceMissing(voice,missing)
});
window.RagnaDebug=characterDebug('ragna',{
  simulateWin:()=>isRagnaDuel()?runCharacter('match_win',{close:true},true):null,
  simulateEasyRoundWin:()=>isRagnaDuel()?runCharacter('round_win',{easy:true},true):null,
  simulateRagnaOneCard:()=>isRagnaDuel()?runCharacter('ragna_one_card',{},true):null,
  simulatePlayerDraw:()=>isRagnaDuel()?runCharacter('player_draw',{amount:4,longer:true},true):null,
  simulateRagnaDraw:(forced=true)=>isRagnaDuel()?runCharacter('ragna_draw',{amount:forced?2:1,forced},true):null,
  simulateSelfMistake:()=>isRagnaDuel()?runCharacter('self_mistake',{drew:true},true):null,
  simulateSlowPlayer:()=>isRagnaDuel()?runCharacter('slow_player',{},true):null,
  simulateNoise:()=>{if(!isRagnaDuel())return null;const r=characterController.force('noise_01');return performCharacterReaction(r);},
  // The deliberate two-beat gag: 04, a beat of tavern silence, then 05.
  simulateTavernGag:()=>{if(!isRagnaDuel())return null;const r=characterController.force('idle_04');return performCharacterReaction({...r,followUp:{id:'idle_05',delay:900}});},
  previewExpressions:(ms=1600)=>{if(!isRagnaDuel())return null;AUTHORED_CHARACTERS.ragna.expressions.forEach((name,index)=>{const timer=setTimeout(()=>setCharacterExpression(name),index*ms);characterSequenceTimers.push(timer);});return AUTHORED_CHARACTERS.ragna.expressions.length;},
  history:()=>isRagnaDuel()?characterController.snapshot().history:null,
  cooldown:()=>isRagnaDuel()?characterController.cooldown():null,
  setLanguage:language=>{settings.language=language==='he'?'he':'en';saveSettings(settings);if(isRagnaDuel())void audioSystem.preloadVoice(settings.language,Object.keys(AUTHORED_CHARACTERS.ragna.voiceLibrary));render();return settings.language;},
  markVoiceMissing:(voice,missing=true)=>debugMarkRagnaVoiceMissing(voice,missing)
});
// Kesh: QA can force every line (in either language), every face, the stone tell and
// each game situation, and read back the scheduler and any missing asset.
window.KeshDebug=characterDebug('kesh',{
  simulateWin:()=>isKeshDuel()?runCharacter('match_win',{close:true},true):null,
  simulateKeshOneCard:()=>isKeshDuel()?runCharacter('kesh_one_card',{},true):null,
  simulatePlayerOneCard:()=>isKeshDuel()?runCharacter('player_one_card',{},true):null,
  simulateCurse:(amount=2)=>isKeshDuel()?runCharacter('curse',{amount,haul:amount>=4},true):null,
  simulateSkip:()=>isKeshDuel()?runCharacter('skip',{},true):null,
  simulateReverse:()=>isKeshDuel()?runCharacter('reverse',{},true):null,
  simulateKing:(broke=false)=>isKeshDuel()?runCharacter('king',{broke},true):null,
  simulateOmenFailure:()=>isKeshDuel()?runCharacter('omen_failed',{told:true},true):null,
  simulateSetback:(haul=false)=>isKeshDuel()?runCharacter('setback',{haul},true):null,
  simulatePlayerDraw:()=>isKeshDuel()?runCharacter('player_draw',{amount:4,haul:true},true):null,
  simulateKeshDraw:(forced=true)=>isKeshDuel()?runCharacter('kesh_draw',{amount:forced?2:1,forced},true):null,
  simulatePlayerGoodMove:(big=true)=>isKeshDuel()?runCharacter('player_good_move',{big},true):null,
  simulateKeshGoodMove:()=>isKeshDuel()?runCharacter('kesh_good_move',{keshCount:3},true):null,
  simulateSlowPlayer:()=>isKeshDuel()?runCharacter('slow_player',{},true):null,
  // The silent stone beat as it plays before a weighty card. after: null | 'omen_reading' | 'omen_realization'.
  simulateRuneTell:({speak=false,after=null}={})=>{if(!keshSeatId()||!state)return null;const plan={playerId:keshSeatId(),turn:state.turn,state,tell:{touch:'omen_touch',after,lead:620,speak},shown:false};stageKeshTell(plan,sessionEpoch,620);return plan.tell;},
  previewExpressions:(ms=1600)=>{if(!isKeshDuel())return null;AUTHORED_CHARACTERS.kesh.expressions.forEach((name,index)=>{const timer=setTimeout(()=>setCharacterExpression(name),index*ms);characterSequenceTimers.push(timer);});return AUTHORED_CHARACTERS.kesh.expressions.length;},
  history:()=>isKeshDuel()?characterController.snapshot().history:tavernGuests?.director.snapshot().log.filter(item=>item.guest==='kesh')||null,
  cooldown:()=>isKeshDuel()?characterController.cooldown():tavernGuests?.director.cooldown()||null,
  locale:()=>settings.language,
  setLanguage:language=>{settings.language=language==='he'?'he':'en';saveSettings(settings);if(keshSeatId())void audioSystem.preloadVoice(settings.language,Object.keys(AUTHORED_CHARACTERS.kesh.voiceLibrary));render();return settings.language;},
  // Play one line in a given language, then restore the player's language.
  triggerIn:(id,language='he')=>{if(!isKeshDuel())return null;const previous=settings.language;settings.language=language==='he'?'he':'en';const found=AUTHORED_CHARACTERS.kesh.reactions.find(item=>item.id===id||item.voice===id);const result=found?performCharacterReaction(characterController.force(found.id)):null;settings.language=previous;return result;},
  markVoiceMissing:(voice,missing=true)=>debugMarkKeshVoiceMissing(voice,missing),
  // Every expression and every voice file for the active language, checked over the network.
  missingAssets:async()=>{const pack=AUTHORED_CHARACTERS.kesh,locale=settings.language,urls=[...pack.expressions.map(name=>[`expression:${name}`,keshExpressionURL(name)]),...Object.keys(pack.voiceLibrary).map(voice=>[`voice:${voice}:${locale}`,pack.resolveVoice(voice,locale)?.src]).filter(([,url])=>url)];const missing=[];await Promise.all(urls.map(async([label,url])=>{try{const response=await fetch(url,{method:'HEAD',cache:'no-store'});if(!response.ok)missing.push(label);}catch{missing.push(label);}}));return {locale,checked:urls.length,missing:missing.sort(),unrecorded:keshUnrecorded(),forcedMissing:keshDebugMissingVoices()};},
  plan:()=>keshPlan?{turn:keshPlan.turn,major:keshPlan.major,wait:Math.round(keshPlan.wait),tell:keshPlan.tell,shown:keshPlan.shown}:null,
  tellMemory:()=>({...keshTellMemory,pending:keshTellPending})
});
// Veyra and Gorvan share one set of console hooks (they share one data-driven pack shape).
function packDebug(id,markMissing){
  const pack=AUTHORED_CHARACTERS[id],active=()=>authoredPack()?.id===id&&characterController,seat=()=>active()?'p1':guestSeatOf(id);
  return {
    simulateWin:()=>active()?runCharacter('match_win',{close:true},true):null,
    simulatePlayerOneCard:()=>active()?runCharacter('player_one_card',{},true):null,
    simulateOwnOneCard:()=>active()?runCharacter('own_one_card',{},true):null,
    simulateCurseTaken:(amount=2)=>active()?runCharacter('curse_taken',{amount},true):null,
    simulateCurseLanded:(amount=2)=>active()?runCharacter('curse_landed',{amount,haul:amount>=4},true):null,
    simulateStopTaken:()=>active()?runCharacter('stop_taken',{},true):null,
    simulateStopGiven:(urgent=true)=>active()?runCharacter('stop_given',{urgent},true):null,
    simulateKing:(broke=false)=>active()?runCharacter('king',{own:false,broke},true):null,
    simulatePlayerDraw:(haul=true)=>active()?runCharacter('player_draw',{amount:haul?4:1,haul},true):null,
    simulateOwnDraw:(forced=true)=>active()?runCharacter('own_draw',{amount:forced?2:1,forced},true):null,
    simulatePlayerGoodMove:(big=true)=>active()?runCharacter('player_good_move',{big,hurt:big},true):null,
    simulateOwnGoodMove:()=>active()?runCharacter('own_good_move',{ownCount:3},true):null,
    simulateSlowPlayer:()=>active()?runCharacter('slow_player',{},true):null,
    previewExpressions:(ms=1600)=>{if(!active())return null;pack.expressions.forEach((name,index)=>{const timer=setTimeout(()=>setCharacterExpression(name),index*ms);characterSequenceTimers.push(timer);});return pack.expressions.length;},
    history:()=>active()?characterController.snapshot().history:tavernGuests?.director.snapshot().log.filter(item=>item.guest===id)||null,
    cooldown:()=>active()?characterController.cooldown():tavernGuests?.director.cooldown()||null,
    seat,locale:()=>settings.language,
    setLanguage:language=>{settings.language=language==='he'?'he':'en';saveSettings(settings);if(seat())void audioSystem.preloadVoice(settings.language,Object.keys(pack.voiceLibrary));render();return settings.language;},
    // Play one line in a given language, then restore the player's language.
    triggerIn:(lineId,language='he')=>{if(!active())return null;const previous=settings.language;settings.language=language==='he'?'he':'en';const found=pack.reactions.find(item=>item.id===lineId||item.voice===lineId);const result=found&&pack.resolveVoice(found.voice,settings.language)!==null?performCharacterReaction(characterController.force(found.id)):null;settings.language=previous;return result;},
    markVoiceMissing:(voice,missing=true)=>markMissing(voice,missing),
    // Every expression and every voice file for the active language, checked over the network.
    missingAssets:async()=>{const locale=settings.language,urls=[...pack.expressions.map(name=>[`expression:${name}`,pack.expressionURL(name)]),...Object.keys(pack.voiceLibrary).map(voice=>[`voice:${voice}:${locale}`,pack.resolveVoice(voice,locale)?.src]).filter(([,url])=>url)];const missing=[];await Promise.all(urls.map(async([label,url])=>{try{const response=await fetch(url,{method:'HEAD',cache:'no-store'});if(!response.ok)missing.push(label);}catch{missing.push(label);}}));return {locale,checked:urls.length,missing:missing.sort(),excluded:Object.keys(pack.voiceLibrary).filter(voice=>!pack.resolveVoice(voice,locale))};}
  };
}
// Veyra: every line in either language and every face. (v111: no omen book.)
window.VeyraDebug=characterDebug('veyra',{
  ...packDebug('veyra',debugMarkVeyraVoiceMissing),
  englishOnly:VEYRA_ENGLISH_ONLY,
  missingFallbacks:veyraDebugMissingVoices
});
// Gorvan: his lines (English voice; Hebrew bubbles), faces, title progression and sound accents.
window.GorvanDebug=characterDebug('gorvan',{
  ...packDebug('gorvan',debugMarkGorvanVoiceMissing),
  // The intro as a later meeting would play it, at a given step of the title joke (1–4).
  simulateTitle:(step=1)=>isGorvanDuel()?runCharacter('intro',{titleStep:Math.max(1,Math.min(4,step))},true):null,
  titleStep:()=>settings.gorvanTitleStep||0,
  sfx:name=>{const key={entrance:'gorvanEntrance',pulse:'gorvanPulse',accent:'gorvanAccent',curse:'gorvanCurse'}[name];if(!key)return null;audioSystem.setSettings(settings);return audioSystem.play(key);},
  sfxMemory:()=>({...gorvanSfx,pulsed:[...gorvanSfx.pulsed]})
});
// The Bounty Hunter: every line (English voice; Hebrew bubbles), every body-language state,
// the cards he has lines for, and the seat-aware look toward a speaker at a Tavern table.
window.BountyHunterDebug=characterDebug('bounty_hunter',{
  ...packDebug('bounty_hunter',debugMarkBountyHunterVoiceMissing),
  simulateOwnCurse:(amount=2)=>authoredPack()?.id==='bounty_hunter'?runCharacter('own_curse',{amount,urgent:true},true):null,
  simulateCrossbow:()=>authoredPack()?.id==='bounty_hunter'?runCharacter('own_crossbow',{},true):null,
  simulateRunedCrossbow:()=>authoredPack()?.id==='bounty_hunter'?runCharacter('own_runed_crossbow',{run:3},true):null,
  simulateOwnKing:(broke=false)=>authoredPack()?.id==='bounty_hunter'?runCharacter('own_king',{broke},true):null,
  look:target=>{const seat=guestSeatOf('bounty_hunter');if(!seat)return null;setGuestFace(seat,'@look',2400,target);return tavernGuests.seats[seat].face;},
  topics:()=>tavernGuests?.director.topics()||null
});
// Voiced Tavern guests (console). startWith(['bramm','ragna']) seats chosen guests at a fresh
// Tavern Match; say/banter/face force a line, an exchange or a face; event(type,context)
// replays a table event through the director exactly as play would.
window.TavernDebug=Object.freeze({
  startWith:(ids=[])=>{clearMatch();return startSession('tavern',null,{guests:ids.slice(0,3)});},
  guests:()=>tavernGuests?Object.fromEntries(Object.entries(tavernGuests.seats).map(([seat,item])=>[seat,{id:item.id,face:item.face}])):null,
  state:()=>tavernGuests?{...tavernGuests.director.snapshot(),speaking:tavernGuests.speaking,muted:guestsMuted(),locale:settings.language}:null,
  cooldown:()=>tavernGuests?.director.cooldown()||null,
  event:(type,context={})=>tavernEvent(type,context),
  say:voice=>{if(!tavernGuests)return null;const plan=tavernGuests.director.force(voice);if(plan)performGuestLines(plan.lines);return plan?.lines.map(line=>line.voice)||null;},
  banter:id=>{if(!tavernGuests)return null;const plan=tavernGuests.director.forceBanter(id);if(plan)performGuestLines(plan.lines,{hush:plan.hush||0});return plan?.lines.map(line=>line.voice)||null;},
  face:(seat,expression,ms=2400)=>{if(!tavernGuests?.seats[seat])return false;setGuestFace(seat,expression,ms);return tavernGuests.seats[seat].face;},
  setLanguage:language=>{settings.language=language==='he'?'he':'en';saveSettings(settings);if(tavernGuests)void audioSystem.preloadVoice(settings.language,[...new Set(Object.values(tavernGuests.seats).map(item=>item.id))].flatMap(allTavernVoices));render();return settings.language;},
  // Every face and every allowlisted Tavern voice of the seated guests, for the active language.
  missingAssets:async()=>{if(!tavernGuests)return null;const locale=settings.language,ids=[...new Set(Object.values(tavernGuests.seats).map(item=>item.id))],urls=ids.flatMap(id=>{const pack=AUTHORED_CHARACTERS[id];return [...pack.expressions.map(name=>[`${id}:face:${name}`,pack.expressionURL(name)]),...allTavernVoices(id).map(voice=>[`${id}:voice:${voice}:${locale}`,pack.resolveVoice(voice,locale)?.src]).filter(([,url])=>url)];});const missing=[];await Promise.all(urls.map(async([label,url])=>{try{const response=await fetch(url,{method:'HEAD',cache:'no-store'});if(!response.ok)missing.push(label);}catch{missing.push(label);}}));return {locale,checked:urls.length,missing:missing.sort()};}
});
root.addEventListener('pointerdown',()=>audioSystem.prime(),{once:true,capture:true});
const suspendAudio=()=>audioSystem.stopAll();
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){suspendAudio();return;}
  if(['bar','talk'].includes(view)&&settings.ambience)audioSystem.startAmbience({place:'bar'});
  if(view==='game'){if(settings.ambience)audioSystem.startAmbience();if(settings.music)audioSystem.startMusic();}
});
window.addEventListener('pagehide',()=>{flushPendingAction();persist();suspendAudio();});
let handLayoutFrame=0;
window.addEventListener('resize',()=>{cancelAnimationFrame(handLayoutFrame);handLayoutFrame=requestAnimationFrame(()=>{layoutHand();fitNames();if(view==='talk')scrollTalk({still:true});});},{passive:true});
// Names are fitted with the real typeface: measure again once the web fonts have arrived.
document.fonts?.ready?.then(()=>fitNames());
// Warm the card-face artwork so masked SVGs never paint blank on first use.
for(const name of ['number-1','number-3','number-4','number-5','number-6','number-7','number-8','number-9','shield','curse-plus-2','turnabout','quickstep','crossbow','runed-crossbow','rune','king']){const image=new Image();image.decoding='async';image.src=`./assets/cards/${name}.svg`;}
registerWebMCP();render();
