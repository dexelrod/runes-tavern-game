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
    ['hedda_n_self','laughing','{you}? Wonderful. Then you’re on the late shift.','{you}? נהדר. אז אתם על משמרת הלילה.',c=>given(c)&&c.traits.folk==='hedda',15],
    ['hedda_n_regular','skeptical','{you}? Now I’ll be mixing up your bill with {other}’s.','{you}? עכשיו אני אתבלבל בין החשבון שלכם לחשבון של {other}.',c=>given(c)&&c.traits.folk&&c.traits.folk!=='hedda',14],
    ['hedda_n_grand','amused','“{you}”. The ale costs the same.','״{you}״. הבירה עולה אותו דבר.',is('grand'),13],
    ['hedda_n_throwaway','skeptical','“{you}”. I’ve had bills signed worse. Not paid, but signed.','״{you}״. כבר חתמו לי על חשבונות בשמות גרועים מזה. לא שילמו, אבל חתמו.',is('throwaway'),13],
    ['hedda_n_drink','laughing','“{you}”? One, or a round of them?','״{you}״? אחד, או סיבוב לכולם?',is('drink'),13],
    ['hedda_n_re','concerned','{you}, is it? I’ll move {old}’s bill across. Nice try.','{you}, אה? אעביר את החשבון של {old}. ניסיון יפה.',c=>c.fresh==='renamed',12],
    ['hedda_n_re2','skeptical','The slate said {old}. Now it says {you}. The slate doesn’t ask.','על הלוח היה כתוב {old}. עכשיו כתוב {you}. הלוח לא שואל.',c=>c.fresh==='renamed',12],
    ['hedda_n_new','welcoming','{you}. There, it’s on the slate. Don’t give me a reason to wipe it.','{you}. הנה, זה על הלוח. לא לתת לי סיבה למחוק.',c=>c.fresh==='new',12],
    ['hedda_n_new2','amused','{you}. Bramm had a bet on what it was. He lost.','{you}. בראם התערב על השם שלכם. הוא הפסיד.',c=>c.fresh==='new',12],
    ['hedda_n_gone','neutral','I wiped your name off the slate. The ring from your cup stays.','מחקתי את השם מהלוח. העיגול של הכוס נשאר.',c=>c.fresh==='gone',12],
    // Carried in by a progress code since she last saw you.
    ['hedda_moved_purse','concerned','Every coin arrived. I counted twice, because Edrin was helping.','כל המטבעות הגיעו. ספרתי פעמיים, כי אדרין עזר.',c=>c.moved&&c.coins>=10,10],
    ['hedda_moved','laughing','A whole tavern on one line of paper. And you’ll want it ironed, I suppose.','פונדק שלם בשורה אחת על נייר. ובטח תרצו גם שאגהץ אותו.',c=>c.moved,10],
    ['hedda_ask_name','amused','What do they call you? I can’t keep shouting “the one with the cards”.','איך קוראים לכם? אי אפשר להמשיך לצעוק ״אלה עם הקלפים״.',c=>c.nameless&&!c.first&&!c.last,4],
    ['hedda_y_shout','laughing','{you}! They’re chanting it in there. Out of tune.','{you}! הם שרים את זה שם בפנים. מזייפים.',c=>known(c)&&c.last?.won,6],
    ['hedda_y_rough','concerned','Sit, {you}. I’ve seen worse hands. I’ve washed worse hands.','לשבת, {you}. ראיתי ידיים גרועות יותר. גם שטפתי כאלה.',c=>known(c)&&c.last&&!c.last.won,6],
    ['hedda_y_elbows','welcoming','Evening, {you}. I was keeping your end of the counter dry.','ערב טוב, {you}. שמרתי לכם על הקצה היבש של הדלפק.',known,1],
    ['hedda_y_good','neutral','{you}. Tell me something good. Or order.','{you}. לספר לי משהו טוב. או להזמין.',known,1],
    ['hedda_first_known','welcoming','So you do know where the bar is. I’m Hedda. First one’s on me.','אז אתם כן יודעים איפה הבר. אני הֶדָה. הראשון עליי.',c=>c.first&&c.evenings>0,9],
    ['hedda_first','welcoming','I’m Hedda. I pour, they play, you pay. Not the first one.','אני הֶדָה. אני מוזגת, הם משחקים, אתם משלמים. חוץ מהפעם הראשונה.',c=>c.first,8],
    ['hedda_champion','laughing','I heard the shouting from the cellar. Champion, is it?','שמעתי את הצעקות עד המרתף. אלופים, אה?',c=>c.last?.won&&c.last.mode==='tavern',6],
    ['hedda_beat','amused','You beat {name}? I’ll be hearing about it all week.','ניצחתם את {name}? אני עוד אשמע על זה כל השבוע.',c=>c.last?.won&&c.last.mode==='duel',6],
    ['hedda_rough','concerned','Rough one. Sit. The cups don’t keep score.','לא פשוט. לשבת. הכוסות לא סופרות נקודות.',c=>c.last&&!c.last.won,6],
    ['hedda_close','amused','I stopped pouring for that last hand. I never stop pouring.','הפסקתי למזוג ביד האחרונה. אני אף פעם לא מפסיקה למזוג.',c=>c.last&&c.last.margin<=3,7],
    ['hedda_waiting','skeptical','They’re keeping your cards for you. And looking at them.','הם שומרים לכם על הקלפים. וגם מציצים.',c=>c.waiting,5],
    ['hedda_away','welcoming','I thought the road had kept you.','חשבתי שהדרך לקחה אתכם.',c=>c.days>=7,5],
    ['hedda_late','skeptical','It’s late. I’m not judging. I’m counting candles.','מאוחר. אני לא שופטת. אני סופרת נרות.',c=>c.hour>=23||c.hour<4,3],
    ['hedda_rich','skeptical','Carry that purse on the inside. Ragna can hear it.','את הארנק הזה עדיף לשים קרוב ללב. ראגנה שומעת אותו.',c=>c.coins>=150,3],
    ['hedda_titles','amused','Champion again and again. I’ve stopped acting surprised.','שוב ושוב אלופים. כבר הפסקתי להעמיד פנים שאני מופתעת.',c=>c.titles>=3,2],
    ['hedda_rounds','welcoming','The one who buys rounds. The chairs turn round when you come in.','אלה שמזמינים לכולם. כשאתם נכנסים, הכיסאות מסתובבים.',c=>c.rounds>=2,2],
    ['hedda_what','neutral','What’ll it be?','מה למזוג?',any,1],
    ['hedda_fresh','neutral','The ale’s fresh. The company less so.','הבירה טרייה. החברה פחות.',any,1],
    ['hedda_stool','amused','Mind the left stool. Bramm fixed it.','להיזהר מהכיסא השמאלי. בראם תיקן אותו.',any,1],
    ['hedda_sit','welcoming','Elbows on the counter, coins beside them.','מרפקים על הדלפק, מטבעות לידם.',any,1]],
  // If you ask her: mostly what somebody in tonight's company drinks.
  ask:[
    ['hedda_a_edrin','amused','Edrin asked me your name, {you}. Then he asked me his.','אדרין שאל אותי איך קוראים לכם, {you}. אחר כך שאל איך קוראים לו.',known,2],
    ['hedda_a_sign','neutral','“{you}’s”. It would look well on a sign. Not on mine.','״אצל {you}״. זה היה נראה טוב על שלט. לא על השלט שלי.',known,2],
    ['hedda_t_bramm','amused','Bramm says he isn’t thirsty. He’s lying. Ale.','בראם אומר שהוא לא צמא. הוא משקר. בירה.',c=>c.company.includes('bramm'),2],
    ['hedda_t_edrin','welcoming','Cider for Edrin. He’ll tell you he ordered it.','סיידר לאדרין. הוא יגיד שהוא הזמין.',c=>c.company.includes('edrin'),2],
    ['hedda_t_ragna','laughing','Mead for Ragna. Then stand back.','יין דבש לראגנה. ואז לזוז אחורה.',c=>c.company.includes('ragna'),2],
    ['hedda_t_kesh','concerned','Kesh takes the herbs. Anything stronger and he sleeps in my kitchen.','קֶשׁ שותה צמחים. כל דבר חזק יותר, והוא ישן לי במטבח.',c=>c.company.includes('kesh'),2],
    ['hedda_t_veyra','skeptical','Veyra will want the Moonwater. She won’t drink it. She’ll interview it.','ויירה תרצה מי ירח. היא לא תשתה אותם. היא תחקור אותם.',c=>c.company.includes('veyra'),2],
    ['hedda_t_gorvan','neutral','The Reserve is Gorvan’s. He pays in coins nobody mints any more.','יין הארגמן של גורבן. הוא משלם במטבעות שכבר לא טובעים.',c=>c.company.includes('gorvan'),2],
    ['hedda_t_hunter','skeptical','The Bounty Hunter takes it black. Don’t watch him do it.','צייד הראשים שותה שחור. לא להסתכל עליו כשהוא שותה.',c=>c.company.includes('bounty_hunter'),2],
    ['hedda_play','skeptical','Me, play? I own the cards. I’ve seen what they do to people.','אני, לשחק? הקלפים שלי. ראיתי מה הם עושים לאנשים.',any,1],
    ['hedda_roof','amused','I bought this place for the roof. Then it rained.','קניתי את המקום בגלל הגג. ואז ירד גשם.',any,1],
    ['hedda_crown','neutral','The crown on the King card? That’s my aunt. She hated it.','הכתר שעל קלף המלך? זה של דודה שלי. היא שנאה אותו.',any,1]],
  you:[
    ['hedda_y_you','welcoming','There you are, {you}.','הנה, {you}.',known,2],
    ['hedda_y_tea','concerned','Drink it while it’s hot. It gets honest when it cools.','לשתות כשזה חם. כשזה מתקרר, מרגישים את הטעם.',c=>c.item==='herbal-infusion',2],
    ['hedda_y_ale','neutral','There. It was full when I let go of it.','הנה. כשעזבתי את הספל, הוא היה מלא.',c=>c.item==='house-ale',2],
    ['hedda_y_brew','skeptical','You weren’t planning to sleep, were you?','לא תכננתם לישון, נכון?',c=>c.item==='hearthbrew',2],
    ['hedda_y_cider','amused','It’s not cinnamon. Everyone says cinnamon.','זה לא קינמון. כולם אומרים קינמון.',c=>c.item==='spiced-cider',2],
    ['hedda_y_cordial','amused','I never saw you order it.','לא ראיתי אתכם מזמינים את זה.',c=>c.item==='blackberry-cordial',2],
    ['hedda_y_mead','laughing','Sit down before you finish that. It’s easier.','כדאי לשבת לפני שמסיימים את זה. ככה קל יותר.',c=>c.item==='frostland-mead',2],
    ['hedda_y_moon','welcoming','Clear night, full bucket. You’re in luck.','לילה בהיר, דלי מלא. יש לכם מזל.',c=>c.item==='moonwater',2],
    ['hedda_y_reserve','welcoming','I’ll get the good key.','אני הולכת להביא את המפתח הטוב.',c=>c.item==='crimson-reserve',2],
    ['hedda_y_there','neutral','There you go.','בבקשה.',any,1]],
  round:[['hedda_r_you','laughing','On {you}! Say thank you, the lot of you!','על חשבון {you}! כולם להגיד תודה!',known,1],['hedda_r_tray','laughing','A round! Mind the tray.','סיבוב לכולם! זהירות, מגש.',any,1],['hedda_r_reserve','laughing','The Reserve. For all of them. I’ll need the ladder.','יין הארגמן. לכולם. אני צריכה את הסולם.',c=>c.item==='crimson-reserve',3],['hedda_r_quiet','amused','Listen to that. They’re being nice to each other.','תקשיבו. הם נחמדים אחד לשני.',any,1]],
  treat:[['hedda_g_ill','welcoming','I’ll take it over.','אני אקח את זה אליהם.',any,1],['hedda_g_taste','amused','Good choice. You’ve been watching.','בחירה טובה. אתם שמים לב לאנשים.',c=>c.how==='love',3]],
  refused:[['hedda_x_you','amused','They said no, {you}. Their loss, your coins.','הם אמרו לא, {you}. ההפסד שלהם, המטבעות שלכם.',known,1],['hedda_x_back','amused','No harm in asking. Your coins.','לא נורא לשאול. המטבעות שלכם.',any,1],['hedda_x_keep','neutral','More for the shelf. Here, take these back.','אז זה חוזר למדף. הנה, קחו את הכסף בחזרה.',any,1]],
  short:[['hedda_s_count','skeptical','You’re {shortEn} short. I count for a living.','{shortHe}. אני סופרת למחייתי.',any,1]],
  gift:[['hedda_f_broke','concerned','That purse made no sound at all. This one’s on the house.','הארנק הזה לא השמיע שום צליל. הפעם על חשבון הבית.',c=>c.broke,3],['hedda_f_show','laughing','I enjoyed that. On the house. Don’t tell Bramm.','נהניתי מזה. על חשבון הבית. לא לספר לבראם.',c=>c.last?.won,2],['hedda_f_just','welcoming','This one’s poured already. Might as well be yours.','את זה כבר מזגתי. שיהיה שלכם.',any,1]]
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
