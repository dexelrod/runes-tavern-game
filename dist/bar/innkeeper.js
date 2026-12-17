// Hedda. She owns the tavern, the cards and the last word, and she has never played a
// hand. Dry, quick, kinder than she lets on; she notices everything and makes a fuss of
// nothing. She says one thing when you come up, one thing when you order, and something
// else if you ask her. She never explains the game and never sends you anywhere.
import { fillLine } from '../living/names.js';
const any=()=>true,FACE=Object.freeze(['neutral','welcoming','amused','concerned','skeptical','laughing']);
export const KEEPER=Object.freeze({id:'hedda',name:Object.freeze({en:'Hedda',he:'הֶדָה'}),title:Object.freeze({en:'Keeps the tavern','he':'בעלת הפונדק'}),faces:FACE,art:face=>`./assets/bar/keeper/${FACE.includes(face)?face:'neutral'}.webp`});
// [id, face, English, Hebrew, condition(c), specificity]. {you} is the player's name, {old} the one before
// it, {other} a regular who shares it; {name} is whoever you last played.
const given=c=>c.fresh==='new'||c.fresh==='renamed',is=trait=>c=>given(c)&&c.traits?.[trait],known=c=>!!c.you&&!c.fresh;
export const KEEPER_LINES=Object.freeze({
  enter:[
    // Your name, the first time she hears it.
    ['hedda_n_self','laughing','{you}? We’ve got the same name. You can have the late shift.','{you}? יש לנו אותו שם. משמרת הלילה שלך.',c=>given(c)&&c.traits.folk==='hedda',15],
    ['hedda_n_regular','skeptical','{you}? I’ll have to be careful not to mix up your bill with {other}’s.','{you}? אצטרך להיזהר שלא לבלבל בין החשבון שלך לחשבון של {other}.',c=>given(c)&&c.traits.folk&&c.traits.folk!=='hedda',14],
    ['hedda_n_grand','amused','“{you}”? Very nice. The ale costs the same.','״{you}״? יפה מאוד. הבירה עולה אותו דבר.',is('grand'),13],
    ['hedda_n_throwaway','skeptical','“{you}”. If you say so. I’ll put it on the bill.','״{you}״. אם זה השם, זה השם. ככה ארשום בחשבון.',is('throwaway'),13],
    ['hedda_n_drink','laughing','“{you}”? That’s going to make ordering difficult.','״{you}״? זה הולך לסבך את ההזמנות.',is('drink'),13],
    ['hedda_n_re','concerned','{you}, is it? I’ll move {old}’s bill across.','{you}, אה? אעביר לשם את החשבון של {old}.',c=>c.fresh==='renamed',12],
    ['hedda_n_re2','skeptical','It was {old} last time. {you} now? All right, I’ll change it.','בפעם הקודמת זה היה {old}. עכשיו {you}? בסדר, אני מעדכנת.',c=>c.fresh==='renamed',12],
    ['hedda_n_new','welcoming','{you}. Good. Now I know who I’m pouring for.','{you}. יופי. עכשיו אני יודעת למי אני מוזגת.',c=>c.fresh==='new',12],
    ['hedda_n_new2','amused','{you}. Welcome. The others will want to know, so expect questions.','{you}. נעים מאוד. כולם ירצו לדעת, אז צפויות שאלות.',c=>c.fresh==='new',12],
    ['hedda_n_gone','neutral','No name now? That’s fine. I know what you drink.','עכשיו בלי שם? אין בעיה. אני מזהה לפי הפנים.',c=>c.fresh==='gone',12],
    // Carried in by a progress code since she last saw you.
    ['hedda_moved_purse','concerned','All your coins arrived. I counted them twice, to be sure.','כל המטבעות שלך הגיעו. ספרתי פעמיים, ליתר ביטחון.',c=>c.moved&&c.coins>=10,10],
    ['hedda_moved','welcoming','You’ve moved, and everything came with you. Good. Sit down.','עברת, והכול הגיע איתך. יופי. יש מקום.',c=>c.moved,10],
    ['hedda_ask_name','amused','I don’t think I know your name. You can tell me, if you like.','נדמה לי שאני לא יודעת איך קוראים לך. אפשר לספר לי, אם רוצים.',c=>c.nameless&&!c.first&&!c.last,4],
    ['hedda_y_shout','laughing','{you}! I hear you won. Somebody’s already told me twice.','{you}! שמעתי שניצחת. כבר סיפרו לי פעמיים.',c=>known(c)&&c.last?.won,6],
    ['hedda_y_rough','concerned','I heard, {you}. I won’t ask. Sit down, I’ll find you something.','שמעתי, {you}. אני לא אשאל. יש מקום, נמצא לך משהו טוב.',c=>known(c)&&c.last&&!c.last.won,6],
    ['hedda_y_cup','welcoming','I kept your cup, {you}. On the good shelf.','שמרתי לך את הכוס, {you}. על המדף הטוב.',c=>known(c)&&c.days>=7,6],
    ['hedda_y_rematch','amused','Bramm wants his rematch, {you}. He asked me not to say so.','בראם רוצה משחק חוזר, {you}. הוא ביקש שלא אגיד.',c=>known(c)&&c.rematch,2],
    ['hedda_y_elbows','welcoming','Evening, {you}. I kept your place at the bar.','ערב טוב, {you}. שמרתי לך את המקום בבר.',known,1],
    ['hedda_first_known','welcoming','I wondered when you’d come over. I’m Hedda. The first one’s on me.','תהיתי מתי ניפגש גם בבר. אני הֶדָה. הראשון עליי.',c=>c.first&&c.evenings>0,9],
    ['hedda_first','welcoming','Welcome. I’m Hedda, this is my place. The first drink’s on me.','טוב שבאת. אני הֶדָה, וזה הפונדק שלי. המשקה הראשון עליי.',c=>c.first,8],
    ['hedda_champion','laughing','Champion! I could hear the shouting from the cellar.','אליפות! שמעתי את הצעקות עד המרתף.',c=>c.last?.won&&c.last.mode==='tavern',6],
    ['hedda_beat','amused','You beat {name}? I’ll be hearing about that all week.','ניצחת את {name}? אני עוד אשמע על זה כל השבוע.',c=>c.last?.won&&c.last.mode==='duel',6],
    ['hedda_rough','concerned','That didn’t go your way. Sit down, have something warm.','הפעם זה לא הלך. יש מקום, משהו חם יעזור.',c=>c.last&&!c.last.won,6],
    ['hedda_close','amused','That was close! I nearly overfilled a cup watching.','זה היה צמוד! כמעט גלשה לי כוס מרוב שהסתכלתי.',c=>c.last&&c.last.margin<=3,7],
    ['hedda_waiting','skeptical','They’re waiting for you at the table. Take your time, they’ll manage.','מחכים לך בשולחן. אין מה למהר, הם יסתדרו.',c=>c.waiting,5],
    ['hedda_away','welcoming','It’s been a while. I’m glad you’re back.','עבר הרבה זמן. אני שמחה שחזרת.',c=>c.days>=7,5],
    ['hedda_late','skeptical','It’s late. Last drinks soon. Not yet, though.','כבר מאוחר. עוד מעט סוגרים. עוד לא.',c=>c.hour>=23||c.hour<4,3],
    ['hedda_rich','skeptical','That’s a heavy purse. Don’t show it to Ragna, she’ll want to play for it.','ארנק כבד. עדיף שראגנה לא תראה, היא תרצה לשחק עליו.',c=>c.coins>=150,3],
    ['hedda_titles','amused','You’ve won a few of those Tavern Matches now. Bramm has stopped mentioning it.','כבר ניצחת בכמה משחקי פונדק. בראם הפסיק להזכיר את זה.',c=>c.titles>=3,2],
    ['hedda_rounds','welcoming','Here’s the one who buys rounds. You’ve made some friends that way.','הנה מי שמזמין לכולם. ככה קנית פה כמה חברים.',c=>c.rounds>=2,2],
    ['hedda_what','neutral','What can I get you?','מה למזוג?',any,1],
    ['hedda_fresh','neutral','The ale’s fresh today, if you’re wondering.','הבירה טרייה היום, אם מתלבטים.',any,1],
    ['hedda_stool','amused','Not the left stool. Bramm’s had a go at fixing it.','לא על הכיסא השמאלי. בראם ניסה לתקן אותו.',any,1],
    ['hedda_sit','welcoming','Evening. Sit anywhere.','ערב טוב. אפשר לשבת איפה שרוצים.',any,1]],
  // If you ask her: mostly what somebody in tonight's company drinks.
  ask:[
    ['hedda_a_edrin','amused','Edrin asked me your name again, {you}. He really does want to remember it.','אדרין שוב שאל אותי איך קוראים לך, {you}. הוא באמת רוצה לזכור.',c=>known(c)&&c.evenings<8,2],
    ['hedda_a_sign','neutral','You’re one of the regulars now, {you}. I hope you know that.','זה כבר קצת גם הפונדק שלך, {you}.',known,2],
    ['hedda_t_bramm','amused','Bramm says he isn’t thirsty. Bring him an ale anyway.','בראם אומר שהוא לא צמא. כדאי להביא לו בירה בכל זאת.',c=>c.company.includes('bramm'),2],
    ['hedda_t_edrin','welcoming','Edrin likes the cider. He’ll never ask for it.','אדרין אוהב סיידר. הוא אף פעם לא יבקש.',c=>c.company.includes('edrin'),2],
    ['hedda_t_ragna','amused','Mead, for Ragna. It reminds her of home.','לראגנה, יין דבש. זה מזכיר לה את הבית.',c=>c.company.includes('ragna'),2],
    ['hedda_t_kesh','concerned','Herbal for Kesh. Anything stronger and he falls asleep in my kitchen.','לקֶשׁ, חליטת צמחים. מכל דבר חזק יותר הוא נרדם לי במטבח.',c=>c.company.includes('kesh'),2],
    ['hedda_t_veyra','skeptical','Veyra likes the Moonwater. Or Hearthbrew, if she’s working late.','ויירה אוהבת מי ירח. או משהו שחור, אם היא עובדת עד מאוחר.',c=>c.company.includes('veyra'),2],
    ['hedda_t_gorvan','neutral','The Reserve is Gorvan’s favourite. It isn’t cheap, I’ll warn you.','יין הארגמן הוא האהוב על גורבן. הוא לא זול, שיהיה ברור.',c=>c.company.includes('gorvan'),2],
    ['hedda_t_hunter','skeptical','The Bounty Hunter drinks Hearthbrew. He won’t say much, but he’ll be pleased.','צייד הראשים שותה שחור. הוא לא יגיד הרבה, אבל הוא ישמח.',c=>c.company.includes('bounty_hunter'),2],
    ['hedda_play','skeptical','Me? No, I don’t play. I like watching, though.','אני? לא, אני לא משחקת. אבל אני אוהבת להסתכל.',any,1],
    ['hedda_roof','amused','I’ve had this place twenty-seven years. The roof still leaks.','המקום הזה שלי כבר עשרים ושבע שנה. הגג עדיין דולף.',any,1],
    ['hedda_crown','neutral','The crown on the King card was my aunt’s. She couldn’t stand it.','הכתר שעל קלף המלך היה של דודה שלי. היא לא סבלה אותו.',any,1]],
  you:[
    ['hedda_y_you','welcoming','The usual for {you}. I could have guessed.','הרגיל בשביל {you}. הייתי מנחשת לבד.',c=>known(c)&&!!c.item&&c.usual===c.item,3],
    ['hedda_y_tea','concerned','Careful, it’s hot.','זהירות, זה חם.',c=>c.item==='herbal-infusion',2],
    ['hedda_y_ale','neutral','There you go. Full to the top.','הנה. מלא עד הסוף.',c=>c.item==='house-ale',2],
    ['hedda_y_brew','skeptical','That’s a strong one. I hope you weren’t planning to sleep.','זה חזק. אני מקווה שלא היו תוכניות לישון.',c=>c.item==='hearthbrew',2],
    ['hedda_y_cider','amused','Everyone asks what’s in it. I’m not telling.','כולם שואלים מה יש בפנים. אני לא מגלה.',c=>c.item==='spiced-cider',2],
    ['hedda_y_cordial','amused','Good choice. Bramm likes that one too, but he won’t admit it.','בחירה טובה. גם בראם אוהב את זה, אבל הוא לא יודה.',c=>c.item==='blackberry-cordial',2],
    ['hedda_y_mead','amused','That’s stronger than it tastes. Take it slowly.','זה חזק יותר ממה שמרגישים. כדאי לשתות לאט.',c=>c.item==='frostland-mead',2],
    ['hedda_y_moon','welcoming','Good and cold. Straight from the well.','קר כמו שצריך. ישר מהבאר.',c=>c.item==='moonwater',2],
    ['hedda_y_reserve','welcoming','The Reserve! Give me a moment, I keep it locked up.','יין הארגמן! רק רגע, הוא אצלי במנעול.',c=>c.item==='crimson-reserve',2],
    ['hedda_y_there','neutral','There you go.','בבקשה.',any,1]],
  round:[['hedda_r_you','laughing','This round’s on {you}! Say thank you, everyone!','הסיבוב הזה על חשבון {you}! כולם להגיד תודה!',known,1],['hedda_r_tray','laughing','A round for everyone! Mind the tray.','סיבוב לכולם! זהירות, מגש.',any,1],['hedda_r_reserve','laughing','The Reserve? For everyone? Are you sure? …All right!','יין הארגמן? לכולם? בטוח? …טוב!',c=>c.item==='crimson-reserve',3],['hedda_r_quiet','amused','That was kind. They don’t get a round very often.','זה היה יפה. לא כל ערב מזמינים אותם.',any,1]],
  treat:[['hedda_g_ill','welcoming','I’ll take it over to them.','אני כבר לוקחת את זה לשולחן.',any,1],['hedda_g_taste','amused','Good choice. That’s a favourite.','בחירה טובה. זה משקה אהוב שם.',c=>c.how==='love',3]],
  refused:[['hedda_x_back','amused','No harm in asking. Here are your coins.','לא נורא לשאול. הנה המטבעות שלך.',any,1],['hedda_x_keep','neutral','Not tonight, then. Here, take your coins back.','אז לא הערב. הנה המטבעות בחזרה.',any,1]],
  short:[['hedda_s_count','skeptical','You’re {shortEn} short. Something else, maybe?','{shortHe}. אולי משהו אחר?',any,1]],
  gift:[['hedda_f_broke','concerned','Put your purse away. This one’s on the house.','לא צריך לשלם. הפעם על חשבון הבית.',c=>c.broke,3],['hedda_f_show','laughing','I enjoyed watching that win. This one’s on the house.','נהניתי לראות את הניצחון הזה. הפעם על חשבון הבית.',c=>c.last?.won,2],['hedda_f_just','welcoming','This one’s on me. No reason.','זה עליי. סתם ככה.',any,1]]
});
export function keeperSays(kind,context,{heard=[],random=Math.random}={}){
  const fits=(KEEPER_LINES[kind]||[]).filter(entry=>entry[4](context));if(!fits.length)return null;
  const fresh=fits.filter(entry=>!heard.includes(entry[0])),from=fresh.length?fresh:fits,top=Math.max(...from.map(entry=>entry[5])),pool=from.filter(entry=>entry[5]===top),[id,face,en,he]=pool[Math.floor(random()*pool.length)];
  if(context.short)context={...context,shortEn:context.short===1?'one coin':`${context.short} coins`,shortHe:context.short===1?'חסר מטבע אחד':`חסרים ${context.short} מטבעות`};
  return {id,face,captions:{en:fillLine(en,context,'en'),he:fillLine(he,context,'he')}};
}
// On the house: your first time at the bar, when you cannot afford the cheapest cup, or now and
// then for no reason she would admit to. Never twice without a match in between.
export function houseGift(purse,{cheapest,won=false,random=Math.random}={}){
  if(purse.table.you&&purse.table.you.sips<3)return null;const since=purse.keeper.matches-purse.keeper.giftAt;
  if(!purse.keeper.visits)return {item:'house-ale',why:'first'};if(since<1)return null;
  if(purse.coins<cheapest)return {item:'hearthbrew',why:'broke'};
  return since>=3&&random()<(won?.25:.08)?{item:won?'spiced-cider':'house-ale',why:'whim'}:null;
}
