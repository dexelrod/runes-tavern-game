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
      ['b_you','25_victory_to_tavern','To {you}! And who’s paying? {you}!','לחיי {you}! ומי משלם? {you}!',c=>c.you,1],
      ['b_free','12_mock_generous','Free? I’ll drink anything that’s free.','בחינם? בחינם אני שותה הכול.',any,1],
      ['b_look','25_victory_to_tavern','For me? Everyone, look! THEY’RE paying!','בשבילי? כולם, תראו! הם משלמים!',love,2],
      ['b_changes','34_drinking_relaxed','This changes nothing between us. …Is there more?','זה לא משנה כלום בינינו. …יש עוד?',love,2],
      ['b_wine','33_muttering','If anyone asks, it’s wine.','אם מישהו שואל, זה יין.',is('blackberry-cordial'),3],
      ['b_water','06_mocking_disbelief','This is WATER. You paid for WATER.','זה מים. שילמתם על מים.',is('moonwater'),3],
      ['b_reserve','01_default_smug','The good stuff. Finally, somebody who understands who I am.','הדבר הטוב. סוף סוף מישהו שמבין מי אני.',is('crimson-reserve'),3],
      ['b_pity','15_defensive_excuse','A pity drink? I don’t take pity. I’ll take the drink.','שתייה מתוך רחמים? רחמים אני לא מקבל. את המשקה כן.',beat,4],
      ['b_losers','23_gloating','The loser pays. I LOVE this tavern.','המפסידים משלמים. אני מת על הפונדק הזה.',lostTo,4],
      ['b_twice','28_good_game_almost_sincere','Again? People will start to think you like me.','שוב? אנשים עוד יחשבו שאתם מחבבים אותי.',c=>c.before===1,4],
      ['b_round','25_victory_to_tavern','A ROUND! I always said they were decent. Who said I didn’t?','סיבוב לכולם! תמיד אמרתי שהם בסדר. מי אמר שלא?',c=>c.round,5]],
    no:[
      ['b_leaves','06_mocking_disbelief','Leaves? In a cup? What did I ever do to you?','עלים? בכוס? מה כבר עשיתי לכם?',is('herbal-infusion'),2],
      ['b_notthat','08_dismissive_lucky','Not that. I’ve got a name to think of.','לא את זה. יש לי שם לשמור עליו.',any,1],
      ['b_hands','13_dont_say_anything','I’ve two hands, and one’s for the cards. Later.','יש לי שתי ידיים, ואחת מהן לקלפים. אחר כך.',c=>c.full,5],
      ['b_truth','36_mug_stops_midair','No more. One more and I start telling the truth.','מספיק. עוד אחת ואני מתחיל להגיד את האמת.',c=>c.enough,6]],
    back:['b_back','12_mock_generous','Here. On me. Fine, on the house. I told Hedda it was for a bet.','קחו. עליי. טוב, על חשבון הבית. אמרתי להֶדָה שזה בשביל הימור.']},
  edrin:{
    yes:[
      ['e_you','drinking','Thank you, {you}. I’ll remember the drink, at least.','תודה, {you}. לפחות את המשקה אזכור.',c=>c.you,1],
      ['e_ordered','casual_acceptance','Did I order this? I must have. Good choice.','הזמנתי את זה? כנראה. בחירה טובה.',any,1],
      ['e_mine','looking_for_drink','Ah, there’s my drink. No? Well. It is now.','אה, הנה המשקה שלי. לא? טוב. עכשיו כן.',any,1],
      ['e_cider','drinking','Cider. I was just thinking about… yes. Cider.','סיידר. בדיוק חשבתי על… כן. סיידר.',love,3],
      ['e_awake','mildly_impressed','Will this keep me awake? I’d made other plans.','זה ישאיר אותי ער? היו לי תוכניות אחרות.',is('hearthbrew'),3],
      ['e_lake','idle_distracted','Cold. Like the lake when I was a boy. …What lake?','קר. כמו האגם כשהייתי ילד. …איזה אגם?',is('moonwater'),3],
      ['e_proper','approving','You win and then you pay? Somebody raised you properly.','גם מנצחים וגם משלמים? מישהו חינך אתכם טוב.',beat,4],
      ['e_sorry','apologetic','I beat you and you’re buying? That seems backwards. Thank you.','אני ניצחתי ואתם משלמים? נראה לי שזה הפוך. תודה.',lostTo,4],
      ['e_somebody','match_win_content','Somebody bought me one of these before. Lovely person. You’d get on.','מישהו כבר הזמין אותי פעם. אדם נהדר. הייתם מסתדרים.',c=>c.before>=1,4],
      ['e_which','mug_in_wrong_hand_search','Everybody has one? Then which is mine?','לכולם יש? אז איזה מהם שלי?',c=>c.round,5]],
    no:[
      ['e_find','looking_for_drink','I have one already. Somewhere. Let me find that first.','יש לי כבר אחד. איפשהו. קודם אמצא אותו.',c=>c.full,5],
      ['e_lost3','apologetic','Better not. I’ve lost three tonight. Cups, not games.','עדיף שלא. הערב כבר איבדתי שלושה. ספלים, לא משחקים.',c=>c.enough,6],
      ['e_no','idle_distracted','Not just now. I’m in the middle of something. I think.','לא עכשיו. אני באמצע משהו. נדמה לי.',any,1]],
    back:['e_back','apologetic','I bought you a drink. Then I drank it. This is the second one.','קניתי לכם משקה. ואז שתיתי אותו. זה השני.']},
  ragna:{
    yes:[
      ['r_you','match_loss_respect','{you}! You pour like a northerner!','{you}! אתם מוזגים כמו אצלנו בצפון!',c=>c.you,1],
      ['r_wet','calm_after_outburst','It’s wet. It’ll do.','רטוב. מספיק לי.',any,1],
      ['r_mead','match_loss_energized','MEAD! Now we can talk!','יין דבש! עכשיו אפשר לדבר!',love,3],
      ['r_mother','enjoying_challenge','My mother’s was stronger. Don’t tell Hedda.','של אמא שלי היה חזק יותר. לא לספר להֶדָה.',love,3],
      ['r_honest','default_focused','Honest drink. Good.','משקה ישר. טוב.',is('house-ale'),2],
      ['r_fancy','judging_wager','Fancy cup. I’ll be careful with the cup.','גביע מפואר. אני אשמור על הגביע.',is('crimson-reserve'),3],
      ['r_snow','dont_distract_me','At home we call this snow. Nobody charges for it.','אצלנו קוראים לזה שלג. אף אחד לא גובה עליו כסף.',is('moonwater'),3],
      ['r_rematch','match_loss_respect','You beat me AND you’re buying? I like you. Rematch.','גם ניצחתם וגם משלמים? אתם מוצאים חן בעיניי. משחק חוזר.',beat,4],
      ['r_should','match_win_rematch','I won. I should be the one paying. …Next time.','אני ניצחתי. אני אמורה לשלם. …בפעם הבאה.',lostTo,4],
      ['r_debt','judging_wager','Again? I’m keeping count. I pay what I owe.','שוב? אני סופרת. אני מחזירה חובות.',c=>c.before>=1,4],
      ['r_louder','yelling_at_tavern','A round! LOUDER! They can’t hear you at the back!','סיבוב לכולם! חזק יותר! מאחורה לא שמעו!',c=>c.round,5]],
    no:[
      ['r_ill','judging_wager','I’m not ill.','אני לא חולה.',is('herbal-infusion'),2],
      ['r_sweet','impatient_focus','That’s for children. Give it to Bramm.','זה לילדים. תנו את זה לבראם.',is('blackberry-cordial'),2],
      ['r_no','dont_distract_me','Not now. I’m winning something in my head.','לא עכשיו. אני מנצחת במשהו בראש.',any,1],
      ['r_one','focus_self','One fight at a time. I’m not done with this one.','קרב אחד בכל פעם. עוד לא גמרתי עם זה.',c=>c.full,5],
      ['r_remember','finish_strong','Enough. I want to remember beating you.','מספיק. אני רוצה לזכור איך ניצחתי אתכם.',c=>c.enough,6]],
    back:['r_back','round_win_more_gold','Drink. I owed you one. Now we’re even.','לשתות. הייתי חייבת לכם. עכשיו אנחנו תיקו.']},
  kesh:{
    yes:[
      ['k_you','dry_amusement','{you}. You give without asking. The road likes that.','{you}. אתם נותנים בלי לבקש. הדרך אוהבת את זה.',c=>c.you,1],
      ['k_hold','drinking','Thank you. It is good to be handed something that is not a Curse.','תודה. נעים לקבל משהו שהוא לא קללה.',any,1],
      ['k_noticed','match_loss_knowing_smile','You noticed the cup. Few do.','שמתם לב לכוס. מעטים שמים לב.',love,3],
      ['k_warm','intro_quiet_signs','The stone said something warm was coming. I had hoped for the fire.','האבן אמרה שמשהו חם בדרך. קיוויתי לאש.',is('herbal-infusion','hearthbrew'),2],
      ['k_fly','close_observation','The moon is in it. Also a fly.','הירח בפנים. וגם זבוב.',is('moonwater'),3],
      ['k_pours','interesting_choice','The winner pours. I had not read that one.','מי שניצח גם מוזג. את זה לא קראתי.',beat,4],
      ['k_kind','player_good_move_approval','You lose kindly. It is rarer than winning.','אתם יודעים להפסיד יפה. זה נדיר יותר מלנצח.',lostTo,4],
      ['k_road','dry_amusement','Twice now. That is no longer chance.','כבר פעם שנייה. זה כבר לא מקרה.',c=>c.before===1,4],
      ['k_table','watching_fire','A full table. The fire likes that.','שולחן מלא. האש אוהבת את זה.',c=>c.round,5]],
    no:[
      ['k_sleep','dry_annoyance','That puts my people to sleep for a week.','זה מרדים את בני עמי לשבוע.',is('house-ale','frostland-mead','crimson-reserve'),2],
      ['k_no','reconsidering_omen','Not this one. But I saw you offer.','לא את זה. אבל ראיתי שהצעתם.',any,1],
      ['k_one','dry_amusement','One cup at a time. The signs are very clear on this.','כוס אחת בכל פעם. הסימנים ברורים מאוד בעניין הזה.',c=>c.full,5],
      ['k_cups','dry_annoyance','No more. I would start reading the cups.','לא עוד. אתחיל לקרוא בכוסות.',c=>c.enough,6]],
    back:['k_back','match_loss_knowing_smile','The signs said you were thirsty. So did your face.','הסימנים אמרו שאתם צמאים. גם הפנים שלכם.']},
  veyra:{
    yes:[
      ['v_you','amused','Thank you, {you}. I’ll file it under “kindness, unexplained”.','תודה, {you}. אתייק את זה תחת ״טוב לב, לא מוסבר״.',c=>c.you,1],
      ['v_smell','silent_doubt','Thank you. I’ll smell it first. It isn’t personal.','תודה. קודם אריח את זה. זה לא אישי.',any,1],
      ['v_moon','intro_intrigued','Moonwater? Nobody drink any yet. I have questions.','מי ירח? שאף אחד לא ישתה עדיין. יש לי שאלות.',is('moonwater'),3],
      ['v_pages','friendly_smile','Finally. I’ve eleven pages to finish tonight.','סוף סוף. יש לי אחד־עשר עמודים לסיים הלילה.',is('hearthbrew'),3],
      ['v_brown','amused','It’s… brown. Thank you.','זה… חום. תודה.',is('house-ale'),3],
      ['v_guilt','curious','You win, and then you buy drinks. Is that strategy or guilt?','קודם מנצחים ואז מזמינים. זו אסטרטגיה או רגשות אשם?',beat,4],
      ['v_bribe','banter_dry','If this is a bribe, I’ve already won.','אם זה שוחד, כבר ניצחתי.',lostTo,4],
      ['v_column','observing','That’s twice. I’ve given it its own column.','זאת הפעם השנייה. פתחתי לזה טור נפרד.',c=>c.before===1,4],
      ['v_barrel','banter_explaining','One cup each, same barrel. That’s practically an experiment.','כוס לכל אחד, מאותה חבית. זה כמעט ניסוי.',c=>c.round,5]],
    no:[
      ['v_notes','banter_correction','Not while I’m taking notes. Last time I couldn’t read them.','לא כשאני רושמת. בפעם הקודמת לא הצלחתי לקרוא את זה.',is('house-ale','frostland-mead'),2],
      ['v_no','silent_thinking','Not that one. I know what’s in it.','לא את זה. אני יודעת מה יש בפנים.',any,1],
      ['v_study','observing','I’m still studying this one.','אני עדיין חוקרת את הקודם.',c=>c.full,5],
      ['v_hand','amused','No, thank you. My handwriting is bad enough already.','לא, תודה. כתב היד שלי כבר גרוע מספיק.',c=>c.enough,6]],
    back:['v_back','friendly_smile','This is for you. It’s safe. I checked twice.','זה בשבילכם. זה בטוח. בדקתי פעמיים.']},
  gorvan:{
    yes:[
      ['g_you','pleasant','Your health, {you}. I have no use for mine.','לבריאותכם, {you}. לי אין מה לעשות עם שלי.',c=>c.you,1],
      ['g_hold','pleasant','How thoughtful. I shall hold it while you drink yours.','כמה מתחשב. אחזיק את הכוס בזמן שתשתו את שלכם.',any,1],
      ['g_laid','reminiscing','The Reserve. I was here when they laid it down.','יין הארגמן. הייתי כאן כשטמנו את החבית.',is('crimson-reserve'),3],
      ['g_same','sincere_nod','You remembered. People so rarely do.','זכרתם. זה קורה לעתים כל כך נדירות.',both(is('crimson-reserve'),c=>c.same),6],
      ['g_rustic','dry_amusement','Ale. How… rustic. Thank you.','בירה. כמה… כפרי. תודה.',is('house-ale'),3],
      ['g_served','impressed','Defeated, and then served. This house is improving.','להפסיד, ואז לקבל משקה. הבית הזה משתפר.',beat,4],
      ['g_grace','approval','You lose with grace, and with refreshments.','אתם מפסידים באצילות, ועם כיבוד.',lostTo,4],
      ['g_custom','pleasant','This is becoming a custom. I am fond of customs.','זה הופך למנהג. אני מחבב מנהגים.',c=>c.before>=1,4],
      ['g_included','sincere_nod','A round. It has been some time since I was included in one.','סיבוב לכולם. מזמן לא כללו אותי באחד כזה.',c=>c.round,5]],
    no:[
      ['g_tea','sympathetic','You are kind. I have not taken tea since the old king.','נחמד מצדכם. לא שתיתי תה מאז המלך הקודם.',is('herbal-infusion'),2],
      ['g_moon','retreat','Thank you, no. I see quite enough of the moon.','תודה, לא. את הירח אני רואה מספיק.',is('moonwater'),2],
      ['g_no','sympathetic','You will forgive me. Not this one.','תסלחו לי. לא את זה.',any,1],
      ['g_hurry','dry_amusement','I am in no hurry to finish this. I am in no hurry at all.','אני לא ממהר לסיים את הכוס. אני לא ממהר בכלל.',c=>c.full,5],
      ['g_upright','formal','You are generous. But one of us should remain upright.','אתם נדיבים. אבל מישהו כאן צריך להישאר זקוף.',c=>c.enough,6]],
    back:['g_back','sincere_nod','Allow me. You were thoughtful, on another evening.','הפעם עליי. הייתם מתחשבים, בערב אחר.']},
  bounty_hunter:{
    yes:[
      ['h_you','approval','{you}. …Thanks.','{you}. …תודה.',c=>c.you,1],
      ['h_there','hand_glance','Put it there. Where I can see it.','לשים את זה שם. איפה שאני רואה.',any,1],
      ['h_black','approval','Black. Good.','שחור. טוב.',love,3],
      ['h_tell','rare_amusement','…Tell nobody.','…לא לספר לאף אחד.',is('blackberry-cordial'),3],
      ['h_odd','doubtful','You won. You’re paying. Odd.','ניצחתם. אתם משלמים. מוזר.',beat,4],
      ['h_fair','approval','Fair.','הוגן.',lostTo,4],
      ['h_want','fixed_stare','Twice. What do you want?','פעמיים. מה אתם רוצים?',c=>c.before===1,4],
      ['h_work','attention','Now everyone’s looking at their cup. Nice work.','עכשיו כולם מסתכלים על הכוס. עבודה יפה.',c=>c.round,5]],
    no:[
      ['h_working','dismissal','Working.','אני בעבודה.',is('house-ale','frostland-mead','crimson-reserve','spiced-cider'),2],
      ['h_no','dismissal','No.','לא.',any,1],
      ['h_stranger','fixed_stare','I don’t know you.','אני לא מכיר אתכם.',c=>c.stranger,4],
      ['h_have','hand_glance','Have one.','יש לי.',c=>c.full,5],
      ['h_enough','firm_stop','That’s enough.','זה מספיק.',c=>c.enough,6]],
    back:['h_back','approval','It’s paid for.','זה כבר שולם.']},
  // The quieter regulars: a word of thanks each, and one for the drink they would have ordered themselves.
  aila:{yes:[['a_yes','','Cheers. I’m still going to beat you.','לחיים. אני עדיין הולכת לנצח אתכם.',any,1],['a_love','','Tastes like the orchard road. Thank you.','טעם של הדרך ליד המטע. תודה.',love,2]]},
  ron:{yes:[['o_yes','','I’ll put you in a song. A small part.','אכניס אתכם לשיר. תפקיד קטן.',any,1],['o_love','','My voice thanks you. The room might not.','הקול שלי מודה לכם. האולם אולי פחות.',love,2]]},
  bran:{yes:[['n_yes','','Fine. You’re off my list.','טוב. ירדתם מהרשימה שלי.',any,1],['n_love','','Now that’s a peace offering.','זאת כבר הצעת שלום.',love,2]]},
  sela:{yes:[['s_yes','','I did foresee a drink. Not this one.','חזיתי שיגיע משקה. לא את זה.',any,1],['s_love','','Mint, sage, and something illegal. Lovely.','נענע, מרווה ומשהו לא חוקי. נהדר.',love,2]]},
  roderic:{yes:[['d_yes','','Free. My favourite vintage.','בחינם. השתייה האהובה עליי.',any,1],['d_love','','You’ve got taste and I’ve got no shame. Pour.','לכם יש טעם ולי אין בושה. למזוג.',love,2]]},
  lio:{yes:[['l_yes','','Accepted. No refunds.','מקבל. אין החזרות.',any,1],['l_love','','Good choice. What did it cost? No, don’t say.','בחירה טובה. כמה זה עלה? לא, לא להגיד.',love,2]]},
  mograth:{yes:[['m_yes','','Small cup. Good cup.','כוס קטנה. כוס טובה.',any,1],['m_love','','Horn. Finally. Cups are for small hands.','קרן. סוף סוף. כוסות זה לידיים קטנות.',love,2]]},
  harrow:{yes:[['w_yes','','Kind of you. The dead never buy.','יפה מצדכם. המתים אף פעם לא מזמינים.',any,1],['w_love','','This’ll see me through to dawn. Something has to.','זה יחזיק אותי עד הזריחה. משהו חייב.',love,2]]},
  rusk:{yes:[['u_yes','','A gift? There’s always a catch. …No? Cheers.','מתנה? תמיד יש מלכוד. …לא? לחיים.',any,1],['u_love','','I know what this sells for up north. I’ll drink it anyway.','אני יודע בכמה זה נמכר בצפון. אשתה בכל זאת.',love,2]]}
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
