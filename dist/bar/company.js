// What the regulars make of being bought a drink. Taste and temper decide, never a
// score: nobody can be bought, and nobody keeps a tally you could fill. Words only.
//
// [id, face, English, Hebrew, condition(c), specificity]. Same shape and same rules as
// living/lines.js: a line is offered only when its condition is literally true, and
// Hebrew never guesses the player's gender.
import { PEOPLE, blankPerson, person } from '../living/memory.js';
import { DRY } from './catalog.js';
import { fillLine } from '../living/names.js';

// love: pleased. mind: might pass, might take it and say so. never: always passes, politely or not.
export const TASTES=Object.freeze({
  bramm:{love:['house-ale','frostland-mead'],mind:['moonwater','blackberry-cordial'],never:['herbal-infusion']},
  edrin:{love:['spiced-cider'],mind:[],never:[]},
  ragna:{love:['frostland-mead'],mind:['moonwater'],never:['herbal-infusion','blackberry-cordial']},
  kesh:{love:['herbal-infusion'],mind:['spiced-cider'],never:['house-ale','frostland-mead','crimson-reserve']},
  veyra:{love:['moonwater','hearthbrew'],mind:['house-ale'],never:['frostland-mead']},
  gorvan:{love:['crimson-reserve'],mind:['house-ale'],never:['herbal-infusion','moonwater']},
  bounty_hunter:{love:['hearthbrew'],mind:['blackberry-cordial'],never:['house-ale','frostland-mead','crimson-reserve','spiced-cider']},
  aila:{love:['spiced-cider']},ron:{love:['blackberry-cordial']},bran:{love:['house-ale']},sela:{love:['herbal-infusion']},roderic:{love:['crimson-reserve']},lio:{love:['spiced-cider']},mograth:{love:['frostland-mead']},harrow:{love:['hearthbrew']},rusk:{love:['moonwater']}
});
const any=()=>true,is=(...ids)=>c=>ids.includes(c.item),love=c=>c.how==='love',beat=c=>c.youWon&&c.duel,lostTo=c=>c.theyWon;
const both=(...tests)=>c=>tests.every(test=>test(c));
export const DRINK_LINES=Object.freeze({
  bramm:{
    yes:[
      ['b_you','25_victory_to_tavern','To {you}! And thanks for the drink!','לחיי {you}! תודה על המשקה!',c=>c.you,1],
      ['b_free','12_mock_generous','If you’re buying, I’m drinking.','אם מזמינים אותי, אני שותה.',any,1],
      ['b_look','25_victory_to_tavern','For me? You remembered! I mean, thanks.','בשבילי? זכרת! כלומר, תודה.',love,2],
      ['b_changes','34_drinking_relaxed','Thanks. I’m still going to beat you.','תודה. אני עדיין אנצח אותך.',love,2],
      ['b_wine','33_muttering','If anyone asks, it’s wine.','אם מישהו שואל, זה יין.',is('blackberry-cordial'),3],
      ['b_water','06_mocking_disbelief','This is water. You paid for water?','זה מים. שילמת על מים?',is('moonwater'),3],
      ['b_reserve','01_default_smug','The good stuff! What did I do to deserve this?','הדבר הטוב! מה עשיתי שמגיע לי?',is('crimson-reserve'),3],
      ['b_pity','15_defensive_excuse','Is this a pity drink? …I’ll take it anyway.','זה מתוך רחמים? …אני לוקח בכל זאת.',beat,4],
      ['b_losers','23_gloating','I win and you buy the drinks? I love this tavern.','גם ניצחתי וגם מזמינים אותי? אני מת על הפונדק הזה.',lostTo,4],
      ['b_twice','28_good_game_almost_sincere','Another one? People will think you like me.','עוד אחד? אנשים עוד יחשבו שאנחנו חברים.',c=>c.before===1,4],
      ['b_round','25_victory_to_tavern','A round for everyone! Now that’s how you do it!','סיבוב לכולם! ככה עושים את זה!',c=>c.round,5]],
    no:[
      ['b_leaves','06_mocking_disbelief','Herbal tea? Do I look ill?','תה צמחים? אני נראה חולה?',is('herbal-infusion'),2],
      ['b_notthat','08_dismissive_lucky','Not that one. People are watching.','לא את זה. אנשים מסתכלים.',any,1],
      ['b_hands','13_dont_say_anything','I’ve still got one. Ask me in a bit.','עוד יש לי. אולי עוד מעט.',c=>c.full,5],
      ['b_truth','36_mug_stops_midair','No more tonight. I get sentimental.','מספיק להערב. אני נהיה רגשן.',c=>c.enough,6]],
    back:['b_back','12_mock_generous','Here, this one’s on me. Don’t tell Ragna I paid.','הנה, זה עליי. רק שראגנה לא תדע ששילמתי.']},
  edrin:{
    yes:[
      ['e_you','drinking','Thank you, {you}. That’s very kind.','תודה, {you}. זה יפה מצידך מאוד.',c=>c.you,1],
      ['e_ordered','casual_acceptance','Did I order this? No? Then thank you.','אני הזמנתי את זה? לא? אז תודה.',any,1],
      ['e_mine','looking_for_drink','Thank you. I’ll try not to lose this one.','תודה. אשתדל לא לאבד אותו.',any,1],
      ['e_cider','drinking','Cider! You remembered. That’s my favourite.','סיידר! זכרת. זה המשקה שאני הכי אוהב.',love,3],
      ['e_awake','mildly_impressed','That smells good. It’ll keep me up, but I don’t mind.','זה מריח טוב. זה ישאיר אותי ער, אבל לא נורא.',is('hearthbrew'),3],
      ['e_lake','idle_distracted','Cold and clear. It reminds me of the lake. Thank you.','קר וצלול. זה מזכיר לי את האגם. תודה.',is('moonwater'),3],
      ['e_proper','approving','You win, and then you buy the drinks? Somebody brought you up well.','גם ניצחת וגם הזמנת? קיבלת חינוך טוב.',beat,4],
      ['e_sorry','apologetic','I beat you, and you’re buying? Are you sure? Thank you.','אני ניצחתי, ואני גם מקבל משקה? בטוח? תודה.',lostTo,4],
      ['e_somebody','match_win_content','You bought me one of these before, didn’t you? I remember.','כבר הזמנת אותי פעם לכזה, נכון? אני זוכר.',c=>c.before>=1,4],
      ['e_which','mug_in_wrong_hand_search','One for everybody. Now, which is mine?','אחד לכל אחד. אז איזה מהם שלי?',c=>c.round,5]],
    no:[
      ['e_find','looking_for_drink','I’ve got one already, thank you. It’s here somewhere.','כבר יש לי, תודה. הוא כאן איפשהו.',c=>c.full,5],
      ['e_lost3','apologetic','Better not, thank you. I’ve had enough for tonight.','עדיף שלא, תודה. מספיק לי להערב.',c=>c.enough,6],
      ['e_no','idle_distracted','Not just now, thank you. Maybe later.','לא עכשיו, תודה. אולי אחר כך.',any,1]],
    back:['e_back','apologetic','I bought you a drink. I very nearly drank it myself.','קניתי לך משקה. כמעט שתיתי אותו בעצמי.']},
  ragna:{
    yes:[
      ['r_you','match_loss_respect','{you}! You know how to pour!','{you}! זאת מזיגה כמו שצריך!',c=>c.you,1],
      ['r_wet','calm_after_outburst','Thank you! I needed that.','תודה! הייתי צריכה את זה.',any,1],
      ['r_mead','match_loss_energized','Mead! Now we can talk.','יין דבש! עכשיו אפשר לדבר.',love,3],
      ['r_mother','enjoying_challenge','My mother’s was stronger. This is still very good.','של אמא שלי היה חזק יותר. גם זה טוב מאוד.',love,3],
      ['r_honest','default_focused','Ale. You can’t go wrong with ale.','בירה. עם בירה אי אפשר לטעות.',is('house-ale'),2],
      ['r_fancy','enjoying_challenge','That’s the expensive one! I’d better drink it slowly.','זה היקר! כדאי שאשתה לאט.',is('crimson-reserve'),3],
      ['r_snow','calm_after_outburst','Very clean. At home we’d just melt some snow.','נקי מאוד. אצלנו פשוט היו ממיסים שלג.',is('moonwater'),3],
      ['r_rematch','match_loss_respect','You beat me, and you’re buying? Now I want a rematch.','גם ניצחת אותי וגם הזמנת? עכשיו אני רוצה משחק חוזר.',beat,4],
      ['r_should','match_loss_energized','I won. I should be buying. Next time, it’s my round.','אני ניצחתי. אני אמורה להזמין. בפעם הבאה הסיבוב שלי.',lostTo,4],
      ['r_debt','match_loss_respect','Another one? I’ll pay you back. I always do.','עוד אחד? אני אחזיר לך. אני תמיד מחזירה.',c=>c.before>=1,4],
      ['r_louder','yelling_at_tavern','A round for everyone! That’s how you make friends!','סיבוב לכולם! ככה קונים חברים!',c=>c.round,5]],
    no:[
      ['r_ill','judging_wager','Herbal tea? I’m not ill!','תה צמחים? אני לא חולה!',is('herbal-infusion'),2],
      ['r_sweet','impatient_focus','Too sweet for me. Bramm likes it, though. He’ll deny it.','מתוק לי מדי. אבל בראם אוהב את זה. הוא יכחיש.',is('blackberry-cordial'),2],
      ['r_no','match_loss_respect','Not now, thanks. Maybe after a game.','לא עכשיו, תודה. אולי אחרי משחק.',any,1],
      ['r_one','focus_self','I’ve still got one, thanks.','עוד יש לי, תודה.',c=>c.full,5],
      ['r_remember','finish_strong','No more for me. I want to be able to see the cards.','מספיק לי. אני רוצה עוד לראות את הקלפים.',c=>c.enough,6]],
    back:['r_back','enjoying_challenge','This one’s on me. I owed you.','זה עליי. הייתי חייבת לך.']},
  kesh:{
    yes:[
      ['k_you','dry_amusement','Thank you, {you}. That was kind.','תודה, {you}. יפה מצידך.',c=>c.you,1],
      ['k_hold','drinking','Thank you. It is good to be handed something that is not a Curse.','תודה. נעים לקבל משהו שהוא לא קללה.',any,1],
      ['k_noticed','match_loss_knowing_smile','You remembered what I like. Few people do.','זכרת מה אני אוהב. מעטים זוכרים.',love,3],
      ['k_warm','intro_quiet_signs','Something warm. Exactly right. Thank you.','משהו חם. בדיוק מה שהייתי צריך. תודה.',is('herbal-infusion','hearthbrew'),2],
      ['k_fly','close_observation','It tastes of cold nights. Thank you.','יש לזה טעם של לילות קרים. תודה.',is('moonwater'),3],
      ['k_pours','interesting_choice','You win, and then you buy the drinks? I should lose more often.','גם לנצח וגם להזמין? כדאי לי להפסיד יותר.',beat,4],
      ['k_kind','player_good_move_approval','You lost, and you are buying me a drink. That says a lot about you.','הפסדת, ובכל זאת הזמנת אותי לשתות. לא כל אחד היה עושה את זה.',lostTo,4],
      ['k_road','dry_amusement','The second time now. I will have to return it one day.','כבר פעם שנייה. יום אחד אצטרך להחזיר.',c=>c.before===1,4],
      ['k_table','watching_fire','A drink for the whole table. The room feels warmer already.','משקה לכל השולחן. כבר נעים יותר כאן.',c=>c.round,5]],
    no:[
      ['k_sleep','dry_annoyance','Ale puts me to sleep. With my people, that can last a week.','בירה מרדימה אותי. אצל בני עמי זה יכול להימשך שבוע.',is('house-ale','frostland-mead','crimson-reserve'),2],
      ['k_no','reconsidering_omen','Not this one, thank you. But it was kind to offer.','לא את זה, תודה. אבל יפה שהצעת.',any,1],
      ['k_one','dry_amusement','I still have some, thank you.','עוד יש לי, תודה.',c=>c.full,5],
      ['k_cups','dry_annoyance','No more for me tonight, thank you.','מספיק לי להערב, תודה.',c=>c.enough,6]],
    back:['k_back','match_loss_knowing_smile','You once bought me a drink. This one is for you.','פעם הזמנת אותי לשתות. זה בשבילך.']},
  veyra:{
    yes:[
      ['v_you','amused','Thank you, {you}. That’s kind of you.','תודה, {you}. יפה מצידך.',c=>c.you,1],
      ['v_smell','silent_doubt','Thank you. Excuse me if I smell it first. It’s a habit.','תודה. סליחה שאני מריחה קודם. זה הרגל.',any,1],
      ['v_moon','intro_intrigued','Moonwater! I’ve wondered for years where it comes from. Thank you.','מי ירח! כבר שנים אני תוהה מאיפה הם מגיעים. תודה.',is('moonwater'),3],
      ['v_pages','friendly_smile','You’ve saved my evening. I’ve still got work to do.','הצלת לי את הערב. יש לי עוד עבודה.',is('hearthbrew'),3],
      ['v_brown','amused','Ale. I’ll try it. Thank you.','בירה. אני אנסה. תודה.',is('house-ale'),3],
      ['v_guilt','curious','You beat me and then bought me a drink. I accept the apology.','קודם ניצחת אותי ואז הזמנת אותי. ההתנצלות מתקבלת.',beat,4],
      ['v_bribe','banter_dry','I beat you, and you’re still buying? You’re a better loser than I am.','ניצחתי, ובכל זאת הזמנת אותי? אני לא יודעת להפסיד ככה.',lostTo,4],
      ['v_column','observing','The second one now. I’m starting to feel spoiled.','כבר השני. אני מתחילה להתפנק.',c=>c.before===1,4],
      ['v_barrel','banter_explaining','A drink for everyone. What’s the occasion?','משקה לכולם. מה חוגגים?',c=>c.round,5]],
    no:[
      ['v_notes','banter_correction','Not while I’m working, thank you. I’ll fall asleep.','לא כשאני עובדת, תודה. אני ארדם.',is('house-ale','frostland-mead'),2],
      ['v_no','silent_thinking','Not that one, thank you. It doesn’t agree with me.','לא את זה, תודה. זה לא עושה לי טוב.',any,1],
      ['v_study','observing','I haven’t finished this one yet, thank you.','עוד לא גמרתי את הקודם, תודה.',c=>c.full,5],
      ['v_hand','amused','No, thank you. I’d like to remember tonight.','לא, תודה. אני רוצה לזכור את הערב.',c=>c.enough,6]],
    back:['v_back','friendly_smile','This is for you. You bought me one, and I hadn’t forgotten.','זה בשבילך. הזמנת אותי פעם, ולא שכחתי.']},
  gorvan:{
    yes:[
      ['g_you','pleasant','Your health, {you}. And thank you.','לבריאות, {you}. ותודה.',c=>c.you,1],
      ['g_hold','pleasant','How thoughtful. Thank you.','כמה מתחשב. תודה.',any,1],
      ['g_laid','reminiscing','The Reserve. You are spoiling me. Thank you.','יין הארגמן. זה פינוק של ממש. תודה.',is('crimson-reserve'),3],
      ['g_same','sincere_nod','The Reserve again. You remembered.','שוב יין הארגמן. זכרת.',both(is('crimson-reserve'),c=>c.same),6],
      ['g_rustic','dry_amusement','Ale. I do not often have it. Thank you.','בירה. אני לא שותה את זה הרבה. תודה.',is('house-ale'),3],
      ['g_served','impressed','You beat me, and then you buy me a drink. I cannot complain.','קודם ניצחת אותי ואז הזמנת אותי לשתות. אין לי על מה להתלונן.',beat,4],
      ['g_grace','approval','You lost, and you bought me a drink. That is very gracious.','הפסדת, והזמנת אותי לשתות. זה אצילי מאוד.',lostTo,4],
      ['g_custom','pleasant','Another? You are very kind. The next one is mine.','עוד אחד? יפה מאוד מצידך. הבא עליי.',c=>c.before>=1,4],
      ['g_included','sincere_nod','A round. It is pleasant to be included.','סיבוב לכולם. נעים להיות חלק מזה.',c=>c.round,5]],
    no:[
      ['g_tea','sympathetic','You are kind, but tea does nothing for me any more.','יפה מצידך, אבל תה כבר לא עושה לי כלום.',is('herbal-infusion'),2],
      ['g_moon','retreat','Thank you, no. I never acquired the taste.','תודה, לא. אף פעם לא התרגלתי לטעם.',is('moonwater'),2],
      ['g_no','sympathetic','Thank you, but not this one.','תודה, אבל לא את זה.',any,1],
      ['g_hurry','dry_amusement','I still have some, thank you. I drink slowly.','עוד יש לי, תודה. אני שותה לאט.',c=>c.full,5],
      ['g_upright','formal','You are generous, but I have had enough. Thank you.','זה נדיב, אבל מספיק לי. תודה.',c=>c.enough,6]],
    back:['g_back','sincere_nod','Allow me. You bought me a drink once, and I enjoyed it.','הפעם עליי. פעם הזמנת אותי לשתות, ונהניתי.']},
  bounty_hunter:{
    yes:[
      ['h_you','approval','Thanks, {you}. Good of you.','תודה, {you}. יפה מצידך.',c=>c.you,1],
      ['h_there','hand_glance','Thanks. Put it there.','תודה. אפשר לשים את זה פה.',any,1],
      ['h_black','approval','Hearthbrew. That’s what I usually have. Thanks.','זה מה שאני שותה בדרך כלל. תודה.',love,3],
      ['h_tell','rare_amusement','I like this one. Don’t tell the others.','את זה אני אוהב. רק שהאחרים לא ידעו.',is('blackberry-cordial'),3],
      ['h_odd','doubtful','You won and you’re buying? Thanks.','גם ניצחת וגם הזמנת? תודה.',beat,4],
      ['h_fair','approval','I won, and you’re buying. Thanks. Next one’s mine.','ניצחתי, ובכל זאת הזמנת. תודה. הבא עליי.',lostTo,4],
      ['h_want','fixed_stare','That’s the second drink. You don’t have to keep doing that. Thanks.','זה כבר השני. לא חייבים כל פעם. תודה.',c=>c.before===1,4],
      ['h_work','attention','A round for everyone. They’ll like you for that.','סיבוב לכולם. ככה יאהבו אותך פה.',c=>c.round,5]],
    no:[
      ['h_working','dismissal','Not that. I’ve got work tomorrow.','לא את זה. יש לי עבודה מחר.',is('house-ale','frostland-mead','crimson-reserve','spiced-cider'),2],
      ['h_no','dismissal','Not that one. Thanks.','לא את זה. תודה.',any,1],
      ['h_stranger','fixed_stare','We don’t know each other yet. Maybe another time.','אנחנו עוד לא מכירים. אולי בפעם אחרת.',c=>c.stranger,4],
      ['h_have','hand_glance','I’ve still got one. Thanks.','עוד יש לי. תודה.',c=>c.full,5],
      ['h_enough','firm_stop','I’ve had enough. Thanks.','מספיק לי. תודה.',c=>c.enough,6]],
    back:['h_back','approval','This one’s paid for. I owed you.','זה כבר שולם. הייתי חייב לך.']},
  // The quieter regulars: a word of thanks each, and one for the drink they would have ordered themselves.
  aila:{yes:[['a_yes','','Cheers! I’m still going to try and beat you.','לחיים! אני עדיין הולכת לנסות לנצח אותך.',any,1],['a_love','','Cider! Thank you. It tastes like autumn at home.','סיידר! תודה. יש לזה טעם של סתיו בבית.',love,2]]},
  ron:{yes:[['o_yes','','Thank you! That’s going in a song.','תודה! זה ייכנס לשיר.',any,1],['o_love','','My favourite! My throat needed that.','המשקה האהוב עליי! הגרון שלי היה צריך את זה.',love,2]]},
  bran:{yes:[['n_yes','','Thanks. That was decent of you.','תודה. יפה מצידך.',any,1],['n_love','','Ale. Now that’s a proper drink. Thanks.','בירה. זה כבר משקה כמו שצריך. תודה.',love,2]]},
  sela:{yes:[['s_yes','','That is kind. Thank you.','זה נחמד. תודה.',any,1],['s_love','','Herbal. How did you know? Thank you.','חליטת צמחים. איך ידעת? תודה.',love,2]]},
  roderic:{yes:[['d_yes','','A free drink! I won’t ask why.','משקה בחינם! אני לא אשאל למה.',any,1],['d_love','','The Reserve! I could get used to you.','יין הארגמן! לחברה כזאת אפשר להתרגל.',love,2]]},
  lio:{yes:[['l_yes','','Thank you! I’ll get the next one. Probably.','תודה! הבא עליי. כנראה.',any,1],['l_love','','Cider! You’re a friend. I’ve always said so.','סיידר! זאת חברות אמיתית.',love,2]]},
  mograth:{yes:[['m_yes','','Thank you. Small cup, but good.','תודה. כוס קטנה, אבל טובה.',any,1],['m_love','','Mead! Thank you! This is the best one!','יין דבש! תודה! זה הכי טוב!',love,2]]},
  harrow:{yes:[['w_yes','','That’s kind of you. Cheers.','יפה מצידך. לחיים.',any,1],['w_love','','Hearthbrew. That’ll keep an old man awake. Thank you.','זה ישאיר ער גם זקן כמוני. תודה.',love,2]]},
  rusk:{yes:[['u_yes','','A gift? What do you want for it? …Nothing? Thank you, then.','מתנה? מה המחיר? …בחינם? אז תודה.',any,1],['u_love','','Moonwater! I know what this costs. Thank you.','מי ירח! אני יודע כמה זה עולה. תודה.',love,2]]}
});
const PLAIN_NO=Object.freeze([['p_full','','I’m still on this one. Thank you.','עוד לא סיימתי את זה. תודה.',c=>c.full,5],['p_enough','','That’s my limit. Ask me tomorrow.','זה הגבול שלי. תשאלו מחר.',c=>c.enough,6],['p_no','','Not for me, thanks.','לא בשבילי, תודה.',any,1]]);
export const linesOf=id=>{const set=DRINK_LINES[id];return set?{yes:set.yes,no:set.no||PLAIN_NO,back:set.back||null}:{yes:[],no:PLAIN_NO,back:null};};
// How often someone who owes you a drink gets round to it, on an evening you walk up to the bar.
const RETURNS=Object.freeze({ragna:.5,gorvan:.4,kesh:.3,veyra:.3,edrin:.3,bounty_hunter:.25,bramm:.15});
const RETURN_DRINK=Object.freeze({ragna:'frostland-mead',gorvan:'crimson-reserve',kesh:'herbal-infusion',veyra:'hearthbrew',edrin:'spiced-cider',bounty_hunter:'hearthbrew',bramm:'house-ale'});

function pick(entries,context,heard,random){
  const fits=entries.filter(entry=>entry[4](context));if(!fits.length)return null;
  // What you have not heard lately first; then the most particular thing that is true.
  const fresh=fits.filter(entry=>!heard.includes(entry[0])),from=fresh.length?fresh:fits,top=Math.max(...from.map(entry=>entry[5])),pool=from.filter(entry=>entry[5]===top),[id,face,en,he]=pool[Math.floor(random()*pool.length)];
  return {id,face,captions:{en:fillLine(en,context,'en'),he:fillLine(he,context,'he')}};
}
// One person, one offered drink → {id, took, how, line}. `last` is the match you just played together, if any.
export function offer(memory,id,item,{glass=null,last=null,round=false,heard=[],you='',random=Math.random}={}){
  const taste=TASTES[id]||{},p=memory.people[id]||blankPerson(),drinks=p.drinks||{n:0},full=!!glass&&glass.sips<DRY-1,enough=!!glass&&glass.count>=3&&!full;
  const stranger=!p.met&&!p.played&&!last,here=!!last?.people?.includes(id);
  const how=(taste.love||[]).includes(item)?'love':(taste.never||[]).includes(item)?'never':(taste.mind||[]).includes(item)?'mind':'fine';
  const took=!full&&!enough&&how!=='never'&&!(how==='mind'&&random()<(round?.2:.45))&&!(id==='bounty_hunter'&&stranger&&!round);
  const context={you,item,how,round,full,enough,stranger,before:drinks.n||0,same:drinks.last?.item===item,duel:last?.mode==='duel',youWon:here&&!!last.won,theyWon:here&&last.champion===id};
  return {id,took,how,line:pick(linesOf(id)[took?'yes':'no'],context,heard,random)};
}
// Somebody you once bought a drink for, on another evening, has got one in for you. Once per kindness.
export function returnsFavour(memory,company,{now=Date.now(),random=Math.random}={}){
  for(const id of company){const p=memory.people[id],drinks=p?.drinks;if(!drinks?.owes||!RETURNS[id]||now-drinks.last.at<4*3600000)continue;
    if(random()<RETURNS[id]){const [line,face,en,he]=linesOf(id).back;return {id,item:RETURN_DRINK[id],line:{id:line,face,captions:{en,he}}};}}
  return null;
}
// What is worth remembering: that you offered, whether they took it, and who still means to buy one back.
export function rememberDrink(memory,id,{item,took,at=Date.now()}){
  if(!PEOPLE.includes(id))return;const p=person(memory,id),old=p.drinks||{n:0,no:0};
  p.drinks={n:old.n+(took?1:0),no:(old.no||0)+(took?0:1),last:took?{item,at}:old.last||null,owes:took||!!old.owes};
}
export function rememberReturn(memory,id){const p=memory.people[id];if(p?.drinks)p.drinks={...p.drinks,owes:false};}
