// The name you gave at the door, and what people make of it.
//
// A name is optional and only ever written: the recordings cannot say it. `cleanName` is the
// one gate it passes through (typed, loaded or brought in by a progress code). What comes out
// holds letters, digits and a little punctuation, so it is safe to set into the page as it is.
import { DUEL_OPPONENTS, localizeDuelOpponent } from '../duel/opponents.js';

export const NAME_LIMIT=16;
export function cleanName(value){
  if(typeof value!=='string')return'';
  const plain=value.slice(0,200).normalize('NFC').replace(/['`´‘]/g,'’').replace(/[\s_]+/g,' ').replace(/[^\p{L}\p{M}\p{N} ’.\-־׳״]/gu,'').replace(/(\p{M}{3})\p{M}+/gu,'$1').replace(/ +/g,' ').replace(/^[^\p{L}\p{N}]+/u,'');
  const name=[...plain].slice(0,NAME_LIMIT).join('').trim();return /[\p{L}\p{N}]/u.test(name)?name:'';
}
// A Latin name in a Hebrew line (or the reverse) is isolated, so the punctuation around it stays put.
export const inLine=(name,language)=>name&&/[\u0590-\u08ff]/.test(name)!==(language==='he')?`\u2068${name}\u2069`:name;
export const fillLine=(text,values,language)=>text.replace(/\{(\w+)\}/g,(_,key)=>{const value=values[key]??'';return ['you','old'].includes(key)?inLine(value,language):value&&typeof value==='object'?value[language]??'':value;});

/* ───────────── What kind of name is it? ───────────── */
const fold=name=>name.toLowerCase().replace(/[\u0591-\u05c7]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const FOLK=new Map([['hedda','hedda'],['הדה','hedda'],['bounty hunter','bounty_hunter'],['the hunter','bounty_hunter'],['הצייד','bounty_hunter']]);
const FOLK_NAMES={hedda:{en:'Hedda',he:'הֶדָה'}};
// Every regular counts, Ron and Lio too: sharing a name with one of them is half the fun.
for(const item of DUEL_OPPONENTS){const en=localizeDuelOpponent(item,'en').name.replace('\u00a0',' ');FOLK_NAMES[item.id]={en,he:item.name.replace('\u00a0',' ')};for(const name of [en,item.name])FOLK.set(fold(name.replace('\u00a0',' ')),item.id);}
const words=list=>new Set(list.split(' '));
const GRAND=words('king queen lord lady sir dame prince princess emperor empress duke duchess baron count boss champion champ god goddess captain chief legend almighty מלך מלכה המלך המלכה לורד ליידי אדון נסיך נסיכה הנסיך הנסיכה קיסר קיסרית דוכס דוכסית ברון רוזן בוס הבוס אלוף אלופה האלוף האלופה אלוהים אלילה קפטן אגדה');
const THROWAWAY=words('test testing tester asdf qwerty qwer player nobody anonymous anon guest user username name noname me you none nothing unknown stranger abc xyz idk whatever בדיקה טסט שחקן שחקנית אנונימי אנונימית אורח אורחת אני שם כלום סתם משתמש');
const DRINKS=words('ale beer mead wine cider whisky whiskey vodka rum gin coffee tea milk brandy בירה יין סיידר ויסקי וודקה רום קפה תה חלב ערק');
export function traitsOf(name){
  const plain=fold(name),parts=plain.split(' '),letters=[...plain.replace(/ /g,'')],folk=FOLK.get(plain)||null;
  return {
    folk,other:folk&&FOLK_NAMES[folk],
    grand:!folk&&parts.some(word=>GRAND.has(word)),
    throwaway:!folk&&(parts.every((word,i)=>THROWAWAY.has(word.replace(/\d+$/,''))||i&&/^\d+$/.test(word))||['no one','no name','אף אחד','בלי שם'].includes(plain)||letters.length>2&&new Set(letters).size===1||/^\d+$/.test(plain)),
    drink:!folk&&parts.some(word=>DRINKS.has(word)),
    numbered:/\p{L}/u.test(plain)&&/\d/.test(plain),
    short:letters.length<=2,long:letters.length>=12
  };
}

/* ───────────── Who knows you as what ─────────────
   Each person keeps the last name they were given (`calls`), the one before it and how often
   it changed. `fresh` is the news they have not reacted to yet. */
export const freshName=(p,name)=>name===(p.calls||'')?null:!p.calls?'new':name?'renamed':'gone';
export function learnName(p,name){
  const fresh=freshName(p,name);if(!fresh)return;
  if(fresh!=='new')p.before=p.calls;if(fresh==='renamed')p.renames=(p.renames||0)+1;
  if(name)p.calls=name;else delete p.calls;
}

/* ───────────── Hearing it ─────────────
   [id, face, English, Hebrew, condition(c), specificity]. The shape and the rules are those of
   lines.js. {you} is your name, {old} the one before it, {other} the regular who shares it. */
const given=c=>c.fresh==='new'||c.fresh==='renamed',first=c=>c.fresh==='new',renamed=c=>c.fresh==='renamed',gone=c=>c.fresh==='gone';
const self=id=>c=>given(c)&&c.name.folk===id,regular=id=>c=>given(c)&&c.name.folk&&c.name.folk!==id&&{other:c.name.other};
const is=trait=>c=>given(c)&&c.name[trait],known=c=>first(c)&&c.meetings>=3,back=c=>renamed(c)&&c.p.before===c.you,many=c=>renamed(c)&&(c.p.renames||0)>=2;
export const NAMING=Object.freeze({
  bramm:[
    ['bramm_n_self','29_defeated_disbelief','“{you}”?! I’M Bramm! Ask anyone! Ask the CHAIR!','״{you}״?! אני בראם! תשאלו כל אחד! תשאלו את הכיסא!',self('bramm'),12],
    ['bramm_n_regular','06_mocking_disbelief','{you}? Like {other}? We had plenty already.','{you}? כמו {other}? כבר היה לנו מספיק.',regular('bramm'),11],
    ['bramm_n_grand','32_angry_at_spectators','“{you}”. And who crowned you? I didn’t crown you.','״{you}״. ומי הכתיר אתכם? אני לא הכתרתי.',is('grand'),10],
    ['bramm_n_throwaway','06_mocking_disbelief','“{you}”? That’s not a name, that’s a shrug.','״{you}״? זה לא שם, זאת משיכת כתפיים.',is('throwaway'),10],
    ['bramm_n_drink','34_drinking_relaxed','“{you}”? Now I’m thirsty. That’s cheating.','״{you}״? עכשיו אני צמא. זאת רמאות.',is('drink'),10],
    ['bramm_n_numbered','16_rules_lawyer','“{you}”. What happened to the ones before?','״{you}״. ומה קרה לקודמים?',is('numbered'),9],
    ['bramm_n_short','05_impatient','“{you}”? That’s it? Did they charge you by the letter?','״{you}״? זה הכול? שילמתם לפי אות?',is('short'),9],
    ['bramm_n_long','05_impatient','“{you}”. By the time I’ve shouted that, you’ve won.','״{you}״. עד שאני מסיים לצעוק את זה, כבר ניצחתם.',is('long'),9],
    ['bramm_n_known','15_defensive_excuse','{you}? All this time you had a NAME? Did everyone know?','{you}? כל הזמן הזה היה לכם שם? כולם ידעו?',known,8],
    ['bramm_n_new','02_intro_boast','{you}! Remember it, everyone. It’s who I’m about to beat.','{you}! כולם לזכור. זה השם שאני עומד לנצח.',first,7],
    ['bramm_n_new2','04_smug_challenge','{you}, is it? Bramm. You’ve heard of me. Don’t say you haven’t.','{you}, אה? בראם. שמעתם עליי. לא להגיד שלא.',first,7],
    ['bramm_n_back','07_belly_laugh','{you}! You’re back! I never liked {old}.','{you}! חזרתם! את {old} אף פעם לא אהבתי.',back,14],
    ['bramm_n_many','32_angry_at_spectators','ANOTHER name? How am I supposed to boast about beating you?','עוד שם?! איך אני אמור להתרברב שניצחתי אתכם?',many,13],
    ['bramm_n_re','16_rules_lawyer','Last time it was {old}. Now it’s {you}? So who do I collect from?','פעם קודמת זה היה {old}. עכשיו {you}? אז ממי אני גובה?',renamed,7],
    ['bramm_n_re2','33_muttering','{you}. Fine. But I’ve already carved {old} into the table.','{you}. בסדר. אבל כבר חרטתי {old} על השולחן.',renamed,7],
    ['bramm_n_gone','22_fake_calm_after_panic','No name now? Fine. I’ll say I beat a mysterious stranger.','עכשיו בלי שם? בסדר. אגיד שניצחתי זרים מסתוריים.',gone,7]
  ],
  edrin:[
    ['edrin_n_self','surprised','{you}? Funny. I know an Edrin. Nice fellow. Always thirsty.','{you}? מצחיק. אני מכיר אדרין. איש נחמד. תמיד צמא.',self('edrin'),12],
    ['edrin_n_regular','edrin_one_card_confused','{you}? But {other} is… no. Different one. Hello.','{you}? אבל {other}… לא. מישהו אחר. שלום.',regular('edrin'),11],
    ['edrin_n_grand','oh_dear','“{you}”? Oh dear. Should I have stood up?','״{you}״? אוי ואבוי. הייתי צריך לקום?',is('grand'),10],
    ['edrin_n_throwaway','sympathetic','“{you}”. Forgotten it, have you? Happens to me on Thursdays.','״{you}״. שכחתם, אה? לי זה קורה בימי חמישי.',is('throwaway'),10],
    ['edrin_n_drink','looking_for_drink','“{you}”? Yes, please.','״{you}״? כן, בבקשה.',is('drink'),10],
    ['edrin_n_numbered','idle_distracted','“{you}”. I lost count somewhere in the middle.','״{you}״. איבדתי את הספירה באמצע.',is('numbered'),9],
    ['edrin_n_short','approving','{you}. Short. Good. I might keep hold of that one.','{you}. קצר. טוב. את זה אולי אצליח לזכור.',is('short'),9],
    ['edrin_n_long','draw_sigh','“{you}”. I’ll learn the first half today and the rest next time.','״{you}״. היום אלמד את ההתחלה, ואת השאר בפעם הבאה.',is('long'),9],
    ['edrin_n_known','apologetic','{you}! I was sure I’d asked. I’ve been calling you “the good chair”.','{you}! הייתי בטוח ששאלתי. עד היום קראתי לכם ״הכיסא הטוב״.',known,8],
    ['edrin_n_new','casual_acceptance','{you}. {you}. There, it’s in. Don’t make me laugh or it’ll fall out.','{you}. {you}. זהו, נכנס. לא להצחיק אותי, שלא ייפול.',first,7],
    ['edrin_n_new2','approving','{you}. That’s nice. Somebody thought about that.','{you}. יפה. מישהו חשב על זה.',first,7],
    ['edrin_n_back','round_win_surprised','{you}! I KNEW it was {you}. I only said {old} to be polite.','{you}! ידעתי שזה {you}. אמרתי {old} רק מתוך נימוס.',back,14],
    ['edrin_n_many','mildly_impressed','Another one? I’ll wait until you’ve finished and learn the last.','עוד אחד? אחכה שתסיימו ואלמד את האחרון.',many,13],
    ['edrin_n_re','match_loss_confused','{you}? I was so proud of remembering {old}.','{you}? הייתי כל כך גאה שזכרתי {old}.',renamed,7],
    ['edrin_n_re2','idle_distracted','So it isn’t {old} any more? Oh, good. I thought that was me.','אז זה כבר לא {old}? יופי. חשבתי שזה אני.',renamed,7],
    ['edrin_n_gone','edrin_one_card_confused','I had your name here a moment ago. Did you take it back?','השם שלכם היה אצלי לפני רגע. לקחתם אותו בחזרה?',gone,7]
  ],
  ragna:[
    ['ragna_n_self','commanding_start','“{you}”? There’s one Ragna at this table. Tonight we find out which.','״{you}״? יש רק ראגנה אחת בשולחן הזה. הערב נגלה מי.',self('ragna'),12],
    ['ragna_n_regular','judging_wager','{you}? Like {other}? Good. I was in the mood for that.','{you}? כמו {other}? טוב. בדיוק הייתי במצב רוח לזה.',regular('ragna'),11],
    ['ragna_n_grand','enjoying_challenge','“{you}”! HA! I love a title. They make such a noise coming off.','״{you}״! הא! אני אוהבת תארים. הם עושים רעש נהדר כשהם נופלים.',is('grand'),10],
    ['ragna_n_throwaway','forced_draw_angry','“{you}”? Afraid to sign your own defeat?','״{you}״? מפחדים לחתום על ההפסד?',is('throwaway'),10],
    ['ragna_n_drink','match_loss_energized','“{you}”! I’ve emptied a hundred of those!','״{you}״! כבר רוקנתי מאה כאלה!',is('drink'),10],
    ['ragna_n_numbered','judging_wager','“{you}”. A number? Are you a warrior or a barrel?','״{you}״. מספר? אתם לוחמים או חבית?',is('numbered'),9],
    ['ragna_n_short','impressed_good_move','{you}. Good. I can shout that with my mouth full.','{you}. טוב. את זה אפשר לצעוק עם פה מלא.',is('short'),9],
    ['ragna_n_long','impatient_focus','“{you}”. At home we’d have cut that in half by breakfast.','״{you}״. אצלנו היו חותכים את זה לחצי עוד לפני הבוקר.',is('long'),9],
    ['ragna_n_known','round_loss_respect','{you}. I’ve fought you all this time and never asked. That’s on me.','{you}. כל הזמן הזה נלחמתי מולכם ולא שאלתי. זה עליי.',known,8],
    ['ragna_n_new','commanding_start','{you}! Say it louder! …Good. Now I know what to yell.','{you}! חזק יותר! …טוב. עכשיו אני יודעת מה לצעוק.',first,7],
    ['ragna_n_new2','wager_improved','{you}. A name on the table. Now there’s something worth winning.','{you}. שם על השולחן. עכשיו יש על מה לשחק.',first,7],
    ['ragna_n_back','more_like_it','{you}! THERE it is! {old} was a terrible thing to shout.','{you}! הנה זה! את {old} היה נורא לצעוק.',back,14],
    ['ragna_n_many','noise_fury','Pick ONE! My throat can’t keep learning these!','לבחור אחד! הגרון שלי לא עומד בקצב!',many,13],
    ['ragna_n_re','judging_wager','{you}? Why, did {old} owe somebody money?','{you}? למה, ל־{old} היו חובות?',renamed,7],
    ['ragna_n_re2','keep_up','{you} now? I liked shouting {old}. This had better be good.','עכשיו {you}? אהבתי לצעוק {old}. כדאי שזה יהיה שווה.',renamed,7],
    ['ragna_n_gone','dont_make_it_easy','You took your name off the table? Put it back. I was winning it.','הורדתם את השם מהשולחן? להחזיר. עמדתי לזכות בו.',gone,7]
  ],
  kesh:[
    ['kesh_n_self','genuine_surprise','{you}. The stone said I would meet myself. I expected a mirror.','{you}. האבן אמרה שאפגוש את עצמי. ציפיתי למראה.',self('kesh'),12],
    ['kesh_n_regular','close_observation','{you}. And {other}. Two names alike, one roof. The roof will notice.','{you}. וגם {other}. שני שמות זהים, גג אחד. הגג ישים לב.',regular('kesh'),11],
    ['kesh_n_grand','dry_amusement','“{you}”. The wind does not kneel. I have checked.','״{you}״. הרוח לא כורעת ברך. בדקתי.',is('grand'),10],
    ['kesh_n_throwaway','dry_amusement','“{you}”. A closed door is also an answer.','״{you}״. גם דלת סגורה היא תשובה.',is('throwaway'),10],
    ['kesh_n_drink','dry_annoyance','“{you}”. I will sit a little further away.','״{you}״. אני אשב קצת יותר רחוק.',is('drink'),10],
    ['kesh_n_numbered','turning_rune','“{you}”. Someone was counting. Toward what?','״{you}״. מישהו ספר. לקראת מה?',is('numbered'),9],
    ['kesh_n_short','player_good_move_approval','{you}. A small name travels far. It weighs nothing.','{you}. שם קטן מגיע רחוק. הוא לא שוקל כלום.',is('short'),9],
    ['kesh_n_long','watching_fire','“{you}”. The fire burned down a little while you said it.','״{you}״. האש דעכה קצת בזמן שאמרתם את זה.',is('long'),9],
    ['kesh_n_known','match_loss_knowing_smile','{you}. I have known the footsteps for some time. Now the name.','{you}. את הצעדים אני מכיר כבר מזמן. עכשיו גם את השם.',known,8],
    ['kesh_n_new','intro_quiet_signs','{you}. I will say it once to the fire, so it knows who is cold.','{you}. אגיד את זה פעם אחת לאש, שתדע למי קר.',first,7],
    ['kesh_n_new2','omen_reading','{you}. The stone went warm. Or I have been holding it too long.','{you}. האבן התחממה. או שהחזקתי אותה יותר מדי זמן.',first,7],
    ['kesh_n_back','expected_result','{you}. Not {old}. The river bends, and passes the same tree.','{you}. לא {old}. הנהר מתפתל, ועובר שוב ליד אותו העץ.',back,14],
    ['kesh_n_many','dry_amusement','Another name. The stone has asked me to write them down.','עוד שם. האבן ביקשה שאתחיל לרשום.',many,13],
    ['kesh_n_re','reconsidering_omen','You were {old}. The snake also leaves its skin by the road.','קראו לכם {old}. גם הנחש משאיר את העור בצד הדרך.',renamed,7],
    ['kesh_n_re2','intro_studying_table','{you}. And {old}? …Still on the road, then. We will leave a chair.','{you}. ומה עם {old}? …אז עדיין בדרך. נשאיר כיסא.',renamed,7],
    ['kesh_n_gone','watching_fire','You have put your name down. It is lighter to walk that way.','הנחתם את השם. ככה קל יותר ללכת.',gone,7]
  ],
  veyra:[
    ['veyra_n_self','banter_incredulous','“{you}”? There’s a test for that. You won’t like the test.','״{you}״? יש לזה מבחן. הוא לא ימצא חן בעיניכם.',self('veyra'),12],
    ['veyra_n_regular','curious','{you}? Any relation to {other}? No? I’ll need that in writing.','{you}? יש קשר אל {other}? לא? אצטרך את זה בכתב.',regular('veyra'),11],
    ['veyra_n_grand','king_skeptical','“{you}”. I’ll be keeping the quotation marks.','״{you}״. את המירכאות אני משאירה.',is('grand'),10],
    ['veyra_n_throwaway','silent_doubt','“{you}”. That’s an alias. I don’t mind the alias. I mind the effort.','״{you}״. זה שם בדוי. הבדוי לא מפריע לי. העצלנות כן.',is('throwaway'),10],
    ['veyra_n_drink','amused','“{you}”. I tried to analyse some once. It evaporated.','״{you}״. פעם ניסיתי לנתח קצת מזה. הוא התאדה.',is('drink'),10],
    ['veyra_n_numbered','observing','“{you}”. So you’re one of a series. Where do they keep the others?','״{you}״. אז אתם חלק מסדרה. איפה שומרים את השאר?',is('numbered'),9],
    ['veyra_n_short','approving','{you}. Fits in the margin. Thank you.','{you}. נכנס בשוליים. תודה.',is('short'),9],
    ['veyra_n_long','frustrated','“{you}”. I’ll need a wider column.','״{you}״. אצטרך עמודה רחבה יותר.',is('long'),9],
    ['veyra_n_known','banter_correction','{you}. I had you down as “subject, good chair”. I’ll correct every page.','{you}. עד עכשיו רשמתי ״הכיסא הטוב, לא ידוע״. אתקן בכל הדפים.',known,8],
    ['veyra_n_new','friendly_smile','{you}. How is it spelled? No, don’t tell me. I like to find out.','{you}. איך כותבים את זה? לא, לא להגיד. אני אוהבת לגלות.',first,7],
    ['veyra_n_new2','intro_intrigued','{you}. Be careful who you give that to. I’m careful. It’s fine.','{you}. כדאי להיזהר למי נותנים שם. אני זהירה. זה בסדר.',first,7],
    ['veyra_n_back','amused','{you} again. So {old} was the control group.','שוב {you}. אז {old} היה קבוצת הביקורת.',back,14],
    ['veyra_n_many','banter_incredulous','Another one. People hiding from a Curse do that. Are you?','עוד שם. ככה עושים אנשים שמתחבאים מקללה. אתם מתחבאים?',many,13],
    ['veyra_n_re','curious','{old} has turned into {you}. I’d like to know what you did to it.','{old} הפך להיות {you}. מעניין אותי מה עשיתם לו.',renamed,7],
    ['veyra_n_re2','banter_dry','{you}. I’ve crossed out {old}. Neatly. With a ruler.','{you}. מחקתי את {old}. בזהירות. עם סרגל.',renamed,7],
    ['veyra_n_gone','silent_thinking','The name is gone, but the page still has a dent where I wrote {old}.','השם איננו, אבל בדף נשאר שקע במקום שבו כתבתי {old}.',gone,7]
  ],
  gorvan:[
    ['gorvan_n_self','title_tired','“{you}”. …I see. And which of us is the Lord?','״{you}״. …הבנתי. ומי מאיתנו הלורד?',self('gorvan'),12],
    ['gorvan_n_regular','dry_amusement','{you}. We know {other} already. I find one lasts quite a while.','{you}. אנחנו כבר מכירים {other}. מניסיוני, זה מספיק להרבה זמן.',regular('gorvan'),11],
    ['gorvan_n_grand','formal','“{you}”. I have buried several. Forgive me. I attended the burials.','״{you}״. קברתי כמה כאלה. סליחה. נכחתי בהלוויות.',is('grand'),10],
    ['gorvan_n_throwaway','title_patient','“{you}”. You prefer not to say. I too have travelled under poor names.','״{you}״. אתם מעדיפים לא לומר. גם אני נסעתי פעם תחת שמות עלובים.',is('throwaway'),10],
    ['gorvan_n_drink','pleasant','“{you}”. How refreshing. …Forgive me. I waited years to say that.','״{you}״. כמה מרענן. …סליחה. חיכיתי שנים להגיד את זה.',is('drink'),10],
    ['gorvan_n_numbered','reminiscing','“{you}”. Numbered, like a king. Or a wine.','״{you}״. עם מספר, כמו מלך. או יין.',is('numbered'),9],
    ['gorvan_n_short','approval','{you}. Brief. Names were longer when we had the winters for them.','{you}. קצר. השמות היו ארוכים יותר כשהיו לנו חורפים מתאימים.',is('short'),9],
    ['gorvan_n_long','impressed','{you}. At last, a name with some architecture.','{you}. סוף סוף שם עם קצת אדריכלות.',is('long'),9],
    ['gorvan_n_known','sincere_nod','{you}. I ought to have asked long ago. “Long ago” is my speciality.','{you}. הייתי צריך לשאול מזמן. ״מזמן״ זה דווקא התחום שלי.',known,8],
    ['gorvan_n_new','sincere_nod','{you}. I shall remember it. I should warn you how long that is.','{you}. אני אזכור. כדאי שתדעו כמה זמן זה נמשך.',first,7],
    ['gorvan_n_new2','pleasant','{you}. I danced with someone of that name. The century escapes me.','{you}. רקדתי פעם עם מישהי בשם הזה. המאה פרחה מזיכרוני.',first,7],
    ['gorvan_n_back','certainty','{you}, once more. Sooner or later everything comes back into fashion.','שוב {you}. במוקדם או במאוחר הכול חוזר לאופנה.',back,14],
    ['gorvan_n_many','title_resigned','Another name. And they say that “Lord” is a lot to remember.','עוד שם. ואומרים שקשה לזכור ״לורד״.',many,13],
    ['gorvan_n_re','curious','{you}, now. I went by {old} myself, one spring.','עכשיו {you}. גם לי קראו {old}, באביב אחד.',renamed,7],
    ['gorvan_n_re2','title_patient','You were {old}. One outgrows them. I am on my ninth.','קראו לכם {old}. משמות גדלים. אני כבר בתשיעי.',renamed,7],
    ['gorvan_n_gone','sympathetic','No name this evening? Quite all right. I shall think {old} and say nothing.','הערב בלי שם? זה בסדר גמור. אחשוב {old} ולא אגיד כלום.',gone,7]
  ],
  bounty_hunter:[
    ['hunter_n_self','fixed_stare','“{you}”. That’s a job. Not a name.','״{you}״. זה מקצוע. לא שם.',self('bounty_hunter'),12],
    ['hunter_n_regular','doubtful','{you}. I know {other}. That’s not you.','{you}. אני מכיר {other}. זה לא אתם.',regular('bounty_hunter'),11],
    ['hunter_n_grand','rare_amusement','“{you}”. I’ve brought in two.','״{you}״. כבר תפסתי שניים כאלה.',is('grand'),10],
    ['hunter_n_throwaway','fixed_stare','“{you}”. That’s what they all write.','״{you}״. ככה כולם כותבים.',is('throwaway'),10],
    ['hunter_n_drink','hand_glance','“{you}”. That’s a drink.','״{you}״. זה משקה.',is('drink'),10],
    ['hunter_n_numbered','card_inspect','“{you}”. Cell number?','״{you}״. מספר התא?',is('numbered'),9],
    ['hunter_n_short','approval','{you}. Good. Less ink.','{you}. טוב. חוסך דיו.',is('short'),9],
    ['hunter_n_long','resigned','“{you}”. Won’t fit on the poster.','״{you}״. לא ייכנס בכרזה.',is('long'),9],
    ['hunter_n_known','neutral','{you}. I knew. I was waiting for you to say it.','{you}. ידעתי. חיכיתי שתגידו.',known,8],
    ['hunter_n_new','attention','{you}. …No. Not on my list.','{you}. …לא. לא ברשימה שלי.',first,7],
    ['hunter_n_new2','neutral','{you}. Fine. I don’t give mine.','{you}. בסדר. את שלי אני לא מגלה.',first,7],
    ['hunter_n_back','rare_amusement','{you}. So {old} didn’t hold.','{you}. אז הכיסוי של {old} נשרף.',back,14],
    ['hunter_n_many','rare_amusement','Another name. You’d be expensive to find.','עוד שם. למצוא אתכם יעלה ביוקר.',many,13],
    ['hunter_n_re','fixed_stare','You were {old}. I notice things like that.','קראו לכם {old}. אני שם לב לדברים כאלה.',renamed,7],
    ['hunter_n_re2','doubtful','{you}. Same chair. Same hands. Not {old}. Sure.','{you}. אותו כיסא. אותן ידיים. לא {old}. בטח.',renamed,7],
    ['hunter_n_gone','approval','No name. Smart.','בלי שם. חכם.',gone,7]
  ],
  ron:[['ron_n_new','pleased','{you}! What rhymes with {you}? Don’t help me.','{you}! מה מתחרז עם {you}? לא לעזור לי.',first,7],['ron_n_re','surprised','Not {old}? I’ve got a whole verse about {old}!','לא {old}? יש לי בית שלם על {old}!',renamed,7]],
  aila:[['aila_n_new','idle','{you}. I’ll know it if I hear it in the woods.','{you}. אזהה את זה אם אשמע את זה ביער.',first,7],['aila_n_re','idle','{you}? The tracks still say {old}.','{you}? העקבות עדיין אומרות {old}.',renamed,7]],
  bran:[['bran_n_new','pleased','{you}. I’ll make sure it’s spelled right on the bill.','{you}. אדאג שזה יהיה כתוב נכון בחשבון.',first,7],['bran_n_re','annoyed','New name, same debts, {you}.','שם חדש, אותם חובות, {you}.',renamed,7]],
  sela:[['sela_n_new','idle','{you}. Noted, dated, and filed under “persistent”.','{you}. נרשם, עם תאריך, תחת ״עקשנות״.',first,7],['sela_n_re','annoyed','{old} is now {you}. I shall have to redo the index.','{old} זה עכשיו {you}. אצטרך לסדר את המפתח מחדש.',renamed,7]],
  roderic:[['roderic_n_new','pleased','{you}? Never heard it. Nobody will, after tonight.','{you}? לא שמעתי. אחרי הערב גם אף אחד לא ישמע.',first,7],['roderic_n_re','annoyed','{old}, {you}. Either way, you’re in my light.','{old}, {you}. כך או כך, אתם מסתירים לי את האור.',renamed,7]],
  lio:[['lio_n_new','pleased','{you}! Sounds lucky. Lend it to me for one hand.','{you}! נשמע כמו שם עם מזל. תשאילו לי אותו ליד אחת.',first,7],['lio_n_re','surprised','You changed it? How much did you get for {old}?','החלפתם? כמה קיבלתם על {old}?',renamed,7]],
  mograth:[['mograth_n_new','pleased','{you}. Strange sound. I like it.','{you}. צליל מוזר. מוצא חן בעיניי.',first,7],['mograth_n_re','surprised','Where is {old}? Who hit {old}?','איפה {old}? מי הרביץ ל־{old}?',renamed,7]],
  harrow:[['harrow_n_new','idle','{you}. I’ve carved worse.','{you}. כבר חרטתי גרועים מזה.',first,7],['harrow_n_re','idle','{you} now. Names change. The cards don’t care.','עכשיו {you}. שמות מתחלפים. לקלפים לא אכפת.',renamed,7]],
  rusk:[['rusk_n_new','idle','{you}. What’s that worth? …Only asking.','{you}. כמה זה שווה? …סתם שואל.',first,7],['rusk_n_re','annoyed','{old} had good credit here. {you} starts from nothing.','על השם {old} היה כאן אשראי. {you} זה להתחיל מאפס.',renamed,7]]
});

/* ───────────── Using it ─────────────
   Only people who have been told (or everyone, with Character memory off): `c.you` is empty otherwise. */
const you=c=>!!c.you,duelWon=c=>you(c)&&!!c.last?.won&&c.last.mode==='duel',duelLost=c=>you(c)&&!!c.last?.theirs&&c.last.mode==='duel',away=c=>you(c)&&c.days>=7,late=c=>you(c)&&(c.hour>=23||c.hour<4);
const moved=c=>c.moved,copied=c=>c.copied;
export const NAMED_GREETINGS=Object.freeze({
  bramm:[
    ['bramm_y_here','25_victory_to_tavern','{you}’s here! Nobody repeat what I said about them!','{you} כאן! שאף אחד לא יחזור על מה שאמרתי!',you,2],
    ['bramm_y_cook','27_smug_unbeaten','I told the cook I’d beat {you} tonight. He said “who?” Make an effort.','אמרתי לטבח שהערב אני מנצח את {you}. הוא שאל ״את מי?״. תשתדלו.',you,2],
    ['bramm_y_won','33_muttering','{you}, {you}, {you}. It’s all I’ve heard since you won.','{you}, {you}, {you}. מאז שניצחתם זה כל מה שאני שומע.',duelWon,2],
    ['bramm_y_song','23_gloating','I’ve written a song. It’s called “{you} Lost”. It’s one verse.','כתבתי שיר. קוראים לו ״{you} בהפסד״. יש בו בית אחד.',duelLost,2],
    ['bramm_y_away','07_belly_laugh','{you}! I was about to sell your chair!','{you}! כמעט מכרתי לכם את הכיסא!',away,3],
    ['bramm_moved','06_mocking_disbelief','You came in on a scrap of PAPER? I walked here. Uphill.','הגעתם על פיסת נייר? אני באתי ברגל. בעלייה.',moved,6],
    ['bramm_copied','16_rules_lawyer','You wrote us all down? Did you put in the part where I win?','רשמתם את כולנו? הכנסתם גם את החלק שבו אני מנצח?',copied,5]
  ],
  edrin:[
    ['edrin_y_dont','casual_acceptance','Evening… don’t tell me. Don’t tell me. …{you}.','ערב טוב… לא להגיד. לא להגיד. …{you}.',you,2],
    ['edrin_y_sleeve','mildly_impressed','{you}! See? I wrote it on my sleeve. This isn’t my shirt.','{you}! רואים? כתבתי את זה על השרוול. זאת לא החולצה שלי.',you,2],
    ['edrin_y_won','idle_distracted','Somebody called {you} beat me. Do you know them?','מישהו בשם {you} ניצח אותי. אתם מכירים?',duelWon,2],
    ['edrin_y_away','approving','{you}. I’ve been saying it now and then, so I wouldn’t lose it.','{you}. אמרתי את זה מדי פעם, כדי לא לאבד.',away,4],
    ['edrin_moved','surprised','You look the same, but the window’s moved. Is that you or me?','אתם נראים אותו דבר, אבל החלון זז. זה אתם או אני?',moved,6],
    ['edrin_copied','casual_acceptance','I hear somebody wrote us all down. Did they put my drink in?','שמעתי שמישהו רשם את כולנו. הכניסו גם את המשקה שלי?',copied,5]
  ],
  ragna:[
    ['ragna_y_sit','commanding_start','{you}! Sit! I’ve started being angry without you!','{you}! לשבת! כבר התחלתי לכעוס בלעדיכם!',you,2],
    ['ragna_y_wager','wager_improved','I put your name on tonight’s wager, {you}. With a knife.','כתבתי את השם שלכם על ההימור של הערב, {you}. עם סכין.',you,2],
    ['ragna_y_won','enjoying_challenge','{you}. I said it in my sleep. Not kindly.','{you}. אמרתי את זה מתוך שינה. לא בחיבה.',duelWon,2],
    ['ragna_y_lost','match_win_rematch','Up, {you}. Fall once, that’s luck. Come back, that’s character.','קדימה, {you}. ליפול זה מזל רע. לחזור זה אופי.',duelLost,2],
    ['ragna_y_away','impatient_focus','{you}! I’ve been shouting for you! The cook kept answering!','{you}! צעקתי לכם! הטבח כל הזמן ענה!',away,3],
    ['ragna_moved','commanding_start','You carried the whole tavern here on your back. Good. Now sit.','סחבתם לכאן את כל הפונדק על הגב. טוב. עכשיו לשבת.',moved,6],
    ['ragna_copied','judging_wager','You wrote our fights down and put them in your pocket. Don’t lose them.','רשמתם את הקרבות שלנו ושמתם בכיס. לא לאבד.',copied,5]
  ],
  kesh:[
    ['kesh_y_door','intro_quiet_signs','{you}. The door said it before you did. It creaks that way.','{you}. הדלת אמרה את זה לפניכם. ככה היא חורקת.',you,2],
    ['kesh_y_restless','default_observant','Sit, {you}. The cards have been restless.','לשבת, {you}. הקלפים חסרי מנוחה הערב.',you,2],
    ['kesh_y_won','reconsidering_omen','I asked the stone about {you}. It rolled under the bed.','שאלתי את האבן על {you}. היא התגלגלה מתחת למיטה.',duelWon,2],
    ['kesh_y_late','watching_fire','At this hour only the fire and {you} keep their word.','בשעה כזאת רק האש ו־{you} עומדים במילה שלהם.',late,3],
    ['kesh_y_away','expected_result','{you}. Your name kept its place by the fire.','{you}. השם שלכם שמר על המקום ליד האש.',away,4],
    ['kesh_moved','genuine_surprise','A new road, the same footsteps. I did not know a road could be folded.','דרך חדשה, אותם צעדים. לא ידעתי שאפשר לקפל דרך.',moved,6],
    ['kesh_copied','close_observation','You wrote the road down in small letters. Most only walk it.','רשמתם את הדרך באותיות קטנות. רוב האנשים רק הולכים בה.',copied,5]
  ],
  veyra:[
    ['veyra_y_fresh','friendly_smile','{you}. Good. I’ve a fresh page and no patience.','{you}. טוב. יש לי דף חדש ואפס סבלנות.',you,2],
    ['veyra_y_books','observing','I looked up “{you}” in three books. Nothing. That’s suspicious.','חיפשתי ״{you}״ בשלושה ספרים. כלום. זה חשוד.',you,2],
    ['veyra_y_won','curious','{you}. You have a chapter now. It ends badly for me.','{you}. כבר יש לכם פרק. הסוף שלו לא טוב בשבילי.',duelWon,2],
    ['veyra_y_lost','amused','{you}, play exactly as you did last time. For consistency.','{you}, לשחק בדיוק כמו בפעם הקודמת. לשם העקביות.',duelLost,2],
    ['veyra_moved','intro_intrigued','You arrived as a line of letters. I read it. It’s you, mostly.','הגעתם בתור שורה של אותיות. קראתי אותה. זה אתם, בערך.',moved,6],
    ['veyra_copied','banter_explaining','You turned us into a cipher. I’d have picked a crueller one. Nicely done.','הפכתם אותנו לצופן. אני הייתי בוחרת אחד אכזרי יותר. אבל יפה.',copied,5]
  ],
  gorvan:[
    ['gorvan_y_answer','pleasant','{you}. What a pleasure, to say a name and have someone answer.','{you}. איזה עונג להגיד שם, ושמישהו יענה.',you,2],
    ['gorvan_y_call','formal','Good evening, {you}. You may call me Gorvan. Others must ask.','ערב טוב, {you}. אתם רשאים לקרוא לי גורבן. האחרים צריכים לבקש.',you,2],
    ['gorvan_y_won','sincere_nod','I mentioned {you} in a letter. I expect a reply within the century.','הזכרתי את {you} במכתב. אני מצפה לתשובה עוד במאה הזאת.',duelWon,2],
    ['gorvan_y_late','reminiscing','{you}, at this hour. You keep better time than my family.','{you}, בשעה כזאת. אתם דייקנים יותר מהמשפחה שלי.',late,3],
    ['gorvan_y_away','attentive','{you}. I kept your name in use while you were away. They need airing.','{you}. השתמשתי בשם שלכם כשלא הייתם. שמות צריך לאוורר.',away,4],
    ['gorvan_moved','impressed','You moved house and brought everyone. I only ever managed the furniture.','עברתם דירה והבאתם את כולם. אני הצלחתי להעביר רק רהיטים.',moved,6],
    ['gorvan_copied','sincere_nod','You had our evenings written down. That is how one lasts. I should know.','דאגתם שהערבים שלנו יירשמו. ככה מחזיקים מעמד. אני יודע.',copied,5]
  ],
  bounty_hunter:[
    ['hunter_y_sit','attention','{you}. Sit.','{you}. לשבת.',you,2],
    ['hunter_y_asked','neutral','{you}. Someone asked for you. I said I hadn’t seen you.','{you}. מישהו שאל עליכם. אמרתי שלא ראיתי.',you,2],
    ['hunter_y_won','approval','{you}. I don’t write many names down. I wrote that one.','{you}. אני לא רושם הרבה שמות. את זה רשמתי.',duelWon,2],
    ['hunter_y_streak','fixed_stare','{you}. That name costs me money.','{you}. השם הזה עולה לי כסף.',c=>you(c)&&c.p.streak>=3,4],
    ['hunter_moved','fixed_stare','New place. Same you. I’d have found you anyway.','מקום חדש. אותם אתם. הייתי מוצא אתכם בכל מקרה.',moved,6],
    ['hunter_copied','card_inspect','You made a copy. Keep it somewhere I wouldn’t look.','עשיתם העתק. לשמור במקום שלא הייתי מחפש בו.',copied,5]
  ],
  ron:[['ron_y','pleased','{you}, my muse! My rent! Sit down!','{you}, המוזה שלי! שכר הדירה שלי! לשבת!',you,2]],
  aila:[['aila_y','idle','{you}. I heard you from the gate.','{you}. שמעתי אתכם כבר מהשער.',you,2]],
  bran:[['bran_y','pleased','{you}. I brought the good dice. Wrong game. Never mind.','{you}. הבאתי את הקוביות הטובות. משחק אחר. לא משנה.',you,2]],
  sela:[['sela_y','idle','{you}. You are three minutes early. I approve.','{you}. הקדמתם בשלוש דקות. אני מרוצה.',you,2]],
  roderic:[['roderic_y','pleased','{you}. Still standing? We’ll fix that.','{you}. עוד עומדים על הרגליים? נטפל בזה.',you,2]],
  lio:[['lio_y','surprised','{you}! Quick, before the people I owe find the table!','{you}! מהר, לפני שהאנשים שאני חייב להם ימצאו את השולחן!',you,2]],
  mograth:[['mograth_y','pleased','{you}! Good! Sit! The chair is strong today.','{you}! טוב! לשבת! הכיסא חזק היום.',you,2]],
  harrow:[['harrow_y','idle','{you}. Still alive. So am I. Deal.','{you}. עוד בחיים. גם אני. לחלק.',you,2]],
  rusk:[['rusk_y','idle','{you}. I kept your account open.','{you}. השארתי לכם את החשבון פתוח.',you,2]]
});
const at=(...kinds)=>c=>you(c)&&kinds.includes(c.k);
export const NAMED_MOMENTS=Object.freeze({
  bramm:[
    ['bramm_ym_haul','23_gloating','{n} for {you}! Somebody help them carry it!','{n} בשביל {you}! שמישהו יעזור לסחוב!',at('i_haul'),2],
    ['bramm_ym_hauled','29_defeated_disbelief','{you}! {n}?! I thought we were FRIENDS!','{you}! {n}?! חשבתי שאנחנו חברים!',at('you_haul'),2],
    ['bramm_ym_returned','32_angry_at_spectators','{you} sent it BACK! Is that allowed? Who allowed that?!','{you}, החזרתם את זה! מותר? מי הרשה?!',at('you_returned'),3],
    ['bramm_ym_sweep','06_mocking_disbelief','Somebody take that Crossbow away from {you}!','שמישהו ייקח ל־{you} את הקשת!',at('saw_sweep'),2],
    ['bramm_ym_denied','11_showing_off','Going somewhere, {you}?','ממהרים לאנשהו, {you}?',at('i_denied'),2],
    ['bramm_ym_caught','29_defeated_disbelief','One card! {you}, I had ONE CARD!','קלף אחד! {you}, היה לי קלף אחד!',at('you_denied'),2]
  ],
  edrin:[
    ['edrin_ym_haul','apologetic','{n}. Sorry, {you}. I thought that was somebody else’s pile.','{n}. סליחה, {you}. חשבתי שהערמה של מישהו אחר.',at('i_haul'),2],
    ['edrin_ym_hauled','oh_dear','{n}, {you}? I’ve only two hands. One’s for the mug.','{n}, {you}? יש לי רק שתי ידיים. אחת לספל.',at('you_haul'),2],
    ['edrin_ym_sweep','surprised','{you}, leave some for the rest of us.','{you}, תשאירו משהו גם לאחרים.',at('saw_sweep'),2],
    ['edrin_ym_caught','round_loss_distracted','Ah. {you}. I’d got quite attached to having one card.','אה. {you}. כבר נקשרתי לקלף האחד הזה.',at('you_denied'),2],
    ['edrin_ym_escape','mildly_impressed','{you}, weren’t you losing? I only looked down for one sip.','{you}, לא הייתם בדרך להפסיד? לקחתי רק לגימה אחת.',at('saw_escape'),2]
  ],
  ragna:[
    ['ragna_ym_haul','yelling_at_tavern','{n}! Carry it, {you}! It makes you strong!','{n}! לסחוב, {you}! זה מחזק!',at('i_haul'),2],
    ['ragna_ym_hauled','enjoying_challenge','{n}! {you}! THAT’S how you say hello!','{n}! {you}! ככה אומרים שלום!',at('you_haul'),2],
    ['ragna_ym_returned','match_loss_energized','HA! {you} hits back! Everyone, watch and learn!','הא! {you}, זאת מכה! כולם להסתכל וללמוד!',at('you_returned'),3],
    ['ragna_ym_sweep','impressed_good_move','{you}! Leave that colour some dignity!','{you}! תשאירו לצבע הזה קצת כבוד!',at('saw_sweep'),2],
    ['ragna_ym_denied','dont_make_it_easy','Sit back down, {you}. We’re not finished.','לשבת בחזרה, {you}. עוד לא גמרנו.',at('i_denied'),2],
    ['ragna_ym_escape','match_loss_respect','{you}! I was choosing a song for your funeral!','{you}! כבר בחרתי שיר להלוויה שלכם!',at('saw_escape'),2]
  ],
  kesh:[
    ['kesh_ym_haul','curse_observation','{n} for {you}. The snow does not choose the roof.','{n} בשביל {you}. השלג לא בוחר על איזה גג לרדת.',at('i_haul'),2],
    ['kesh_ym_hauled','plans_disrupted','{n}. A heavy hand, {you}, for such a quiet chair.','{n}. יד כבדה, {you}, לכיסא כל כך שקט.',at('you_haul'),2],
    ['kesh_ym_returned','genuine_surprise','You turned the wind around, {you}. I felt my hood move.','הפכתם את הרוח, {you}. הרגשתי את הברדס זז.',at('you_returned'),3],
    ['kesh_ym_sweep','interesting_choice','The colour follows {you}. All the way to the last card.','הצבע הולך אחרי {you}. עד הקלף האחרון.',at('saw_sweep'),2],
    ['kesh_ym_escape','omen_realization','A moment ago {you} was a small light. And now…','לפני רגע {you} היה רק אור קטן. ועכשיו…',at('saw_escape'),2]
  ],
  veyra:[
    ['veyra_ym_haul','stop_pleased','{n}. Don’t take it personally, {you}. It’s research.','{n}. לא לקחת אישית, {you}. זה מחקר.',at('i_haul'),2],
    ['veyra_ym_hauled','banter_incredulous','{n}, {you}? I need one of these hands for writing.','{n}, {you}? אני צריכה יד אחת לכתיבה.',at('you_haul'),2],
    ['veyra_ym_returned','surprised','{you}! Where did you learn that? Which book?','{you}! איפה למדתם את זה? באיזה ספר?',at('you_returned'),3],
    ['veyra_ym_caught','frustrated','{you}. I’d already written “I won”. In ink.','{you}. כבר כתבתי ״ניצחתי״. בדיו.',at('you_denied'),2],
    ['veyra_ym_escape','approving','{you}, that should be impossible. Do it again. I’ll bring witnesses.','{you}, זה אמור להיות בלתי אפשרי. עוד פעם. אביא עדים.',at('saw_escape'),2]
  ],
  gorvan:[
    ['gorvan_ym_haul','sympathetic','{n}. It was nothing personal, {you}. It was slightly personal.','{n}. זה לא היה אישי, {you}. זה היה קצת אישי.',at('i_haul'),2],
    ['gorvan_ym_hauled','impressed','{n}. {you}, the last person to do that to me had an army.','{n}. {you}, למי שעשה לי את זה לאחרונה היה צבא.',at('you_haul'),2],
    ['gorvan_ym_sweep','approval','Spotless, {you}. I have had staff who could not manage that.','נקי להפליא, {you}. היו לי משרתים שלא הצליחו ככה.',at('saw_sweep'),2],
    ['gorvan_ym_denied','firm_stop','Not just yet, {you}. The night is young. So are you.','עוד לא, {you}. הלילה צעיר. גם אתם.',at('i_denied'),2],
    ['gorvan_ym_caught','retreat','{you}. I was one card from being insufferable.','{you}. הייתי במרחק קלף אחד מלהיות בלתי נסבל.',at('you_denied'),2]
  ],
  bounty_hunter:[
    ['hunter_ym_haul','neutral','{n}. Stay put, {you}.','{n}. לא לזוז, {you}.',at('i_haul'),2],
    ['hunter_ym_hauled','resigned','{n}. I’ll remember that, {you}.','{n}. אני אזכור את זה, {you}.',at('you_haul'),2],
    ['hunter_ym_denied','firm_stop','{you}. Don’t run.','{you}. לא לברוח.',at('i_denied'),2],
    ['hunter_ym_caught','fixed_stare','Good shot, {you}.','פגיעה יפה, {you}.',at('you_denied'),2],
    ['hunter_ym_escape','approval','{you}. Slippery.','{you}. חמקמקים.',at('saw_escape'),2]
  ]
});
const beaten=c=>you(c)&&c.won,theirs=c=>you(c)&&c.theirs;
export const NAMED_PARTINGS=Object.freeze({
  bramm:[['bramm_yp_lost','33_muttering','{you} won. There, I said it. Nobody heard? Good.','הניצחון של {you}. הנה, אמרתי. אף אחד לא שמע? יופי.',beaten,1],['bramm_yp_won','24_big_victory','Write it down! BRAMM: the winner! {you}: also there!','שמישהו ירשום! בראם: המנצח! {you}: גם כן היו שם!',theirs,1]],
  edrin:[['edrin_yp_lost','match_loss_content','Well done, {you}. That is right, isn’t it? {you}. Yes.','כל הכבוד, {you}. זה נכון, לא? {you}. כן.',beaten,1],['edrin_yp_won','match_win_surprised','I won? Nobody tell {you}. …Ah.','ניצחתי? לא לספר ל־{you}. …אה.',theirs,1]],
  ragna:[['ragna_yp_lost','match_loss_respect','{you}! I’ll name my next bruise after you!','{you}! החבורה הבאה שלי תיקרא על שמכם!',beaten,1],['ragna_yp_won','match_win_good_fight','Head up, {you}. You lost to ME.','להרים את הראש, {you}. הפסדתם לי.',theirs,1]],
  kesh:[['kesh_yp_lost','match_loss','Tonight the fire says {you}. I will not argue with it.','הלילה האש אומרת {you}. אני לא אתווכח איתה.',beaten,1],['kesh_yp_won','match_win','Go gently, {you}. By morning the cards forget.','ללכת בנחת, {you}. עד הבוקר הקלפים שוכחים.',theirs,1]],
  veyra:[['veyra_yp_lost','match_loss','“Winner: {you}.” That’s all I wrote. I pressed rather hard.','״ניצחון: {you}״. זה כל מה שכתבתי. לחצתי די חזק על העט.',beaten,1],['veyra_yp_won','friendly_smile','Thank you, {you}. You’re my favourite footnote.','תודה, {you}. אתם הערת השוליים האהובה עליי.',theirs,1]],
  gorvan:[['gorvan_yp_lost','sincere_nod','Good night, {you}. I shall tell this one for a century, and improve it.','לילה טוב, {you}. אספר על זה מאה שנה, ואשפר בדרך.',beaten,1],['gorvan_yp_won','pleasant','Good night, {you}. Do lose to me again. You have lovely manners.','לילה טוב, {you}. אשמח שתפסידו לי שוב. יש לכם נימוסים נהדרים.',theirs,1]],
  bounty_hunter:[['hunter_yp_lost','approval','{you}. Paid in full.','{you}. שולם במלואו.',beaten,1],['hunter_yp_won','neutral','Go home, {you}.','הביתה, {you}.',theirs,1]]
});
// [English, Hebrew, condition, specificity], as in HOME_LINES.
export const NAMED_HOME=Object.freeze({
  bramm:[['Bramm is practising the words “{you} loses”. Loudly.','בראם מתאמן על המילים ״{you} בהפסד״. בקול.',you,2]],
  edrin:[['Edrin has “{you}” written on his hand. It’s washing off.','לאדרין כתוב ״{you}״ על היד. זה כבר יורד.',you,2]],
  ragna:[['Ragna shouted “{you}!” at a coat. She wasn’t far off.','ראגנה צעקה ״{you}!״ על מעיל. היא הייתה קרובה.',you,2]],
  kesh:[['Kesh has set out two cups. One is for {you}.','קֶשׁ הניח שתי כוסות. אחת בשביל {you}.',you,2]],
  veyra:[['Veyra has underlined “{you}” twice.','ויירה העבירה שני קווים מתחת ל־״{you}״.',you,2]],
  gorvan:[['Gorvan stands. “Ah. {you}.”','גורבן קם. ״אה. {you}.״',you,2]],
  bounty_hunter:[['The Bounty Hunter says “{you}” without turning round.','צייד הראשים אומר ״{you}״ בלי להסתובב.',you,2]]
});
// The first of the cast is the one who knows the name.
export const NAMED_SCENES=Object.freeze([
  {id:'s_n_who',cast:['bramm','edrin'],when:c=>you(c)&&c.of('edrin').met>=1,lines:[['edrin','idle_distracted','Who’s that sitting over there?','מי זה שיושב שם?'],['bramm','05_impatient','That’s {you}! You’ve PLAYED {you}!','זה {you}! כבר שיחקת מול {you}!',500],['edrin','mildly_impressed','Have I? How did I do?','באמת? איך הלך לי?',900]]},
  {id:'s_n_gently',cast:['gorvan','ragna'],when:you,lines:[['gorvan','attentive','A name should be spoken gently. Like so: {you}.','שם צריך להגיד בעדינות. ככה: {you}.'],['ragna','yelling_at_tavern','{you}!!! LIKE THAT?','{you}!!! ככה?',600],['gorvan','title_resigned','…The gentle part was the difficult part.','…החלק של העדינות היה החלק הקשה.',1000]]},
  {id:'s_n_poster',cast:['veyra','bounty_hunter'],when:you,lines:[['veyra','curious','Is there a “{you}” on any of your posters?','יש לך כרזה עם השם ״{you}״?'],['bounty_hunter','neutral','No.','לא.',900],['veyra','banter_dry','You checked, though.','אבל בדקת.',700],['bounty_hunter','hand_glance','I checked you too.','גם אותך בדקתי.',900]]},
  {id:'s_n_stone',cast:['kesh','bramm'],when:you,lines:[['bramm','06_mocking_disbelief','So what does your stone say about {you}?','אז מה האבן שלך אומרת על {you}?'],['kesh','turning_rune','To sit further away.','שכדאי לשבת רחוק יותר.',900],['bramm','11_showing_off','From {you}? Ha!','מ־{you}? הא!',500],['kesh','dry_amusement','From you.','ממך.',900]]},
  {id:'s_n_everyone',cast:['edrin','veyra'],when:you,lines:[['edrin','approving','I’ve learned everyone’s name. Bramm. Ragna. {you}. And… you.','למדתי את כל השמות. בראם. ראגנה. {you}. ו… את.'],['veyra','silent_doubt','Veyra.','ויירה.',900],['edrin','surprised','No, that’s not it.','לא, זה לא זה.',800]]},
  {id:'s_n_bet',cast:['ragna','bramm'],when:you,lines:[['ragna','commanding_start','Ten gold on {you}!','עשרה מטבעות זהב על {you}!'],['bramm','29_defeated_disbelief','You’re betting AGAINST me?','את מהמרת נגדי?',500],['ragna','judging_wager','I’m betting on what I’ve seen.','אני מהמרת על מה שראיתי.',700]]},
  {id:'s_n_another',cast:['gorvan','edrin'],when:you,lines:[['gorvan','reminiscing','I knew another {you}. Two hundred years ago.','הכרתי פעם עוד {you}. לפני מאתיים שנה.'],['edrin','casual_acceptance','Any good at cards?','וזה ידע לשחק קלפים?',800],['gorvan','dry_amusement','We are at the same table, are we not?','אנחנו יושבים באותו השולחן, לא?',1000],['edrin','oh_dear','…Oh.','…אה.',1100]]},
  {id:'s_n_whisper',cast:['kesh','ragna'],when:you,lines:[['ragna','impatient_focus','Why do you whisper “{you}” like that?','למה אתה לוחש ״{you}״ ככה?'],['kesh','close_observation','So the cards do not hear.','כדי שהקלפים לא ישמעו.',800],['ragna','eyes_on_table','…They can HEAR?','…הם שומעים?!',900]]},
  {id:'s_n_whoami',cast:['edrin','bounty_hunter'],when:you,lines:[['edrin','looking_for_drink','It’s {you}, isn’t it? Or am I {you}?','זה {you}, נכון? או שאני {you}?'],['bounty_hunter','neutral','You’re Edrin.','אתה אדרין.',900],['edrin','match_win_content','That’s a relief.','איזו הקלה.',800]]},
  {id:'s_n_today',cast:['veyra','bramm'],when:c=>you(c)&&(c.p.renames||0)>=2,lines:[['bramm','16_rules_lawyer','I’ve lost track. What are we calling this one?','כבר איבדתי את זה. איך קוראים להם היום?'],['veyra','observing','{you}. Today.','{you}. היום.',700],['bramm','33_muttering','I’ll just shout “OI”.','אני פשוט אצעק ״היי״.',700]]}
]);

/* ───────────── The moment you sign ───────────── */
const slate=(test,en,he)=>Object.freeze({test,en,he});
const SLATE=Object.freeze([
  slate((t,fresh)=>fresh==='gone','A stranger again. They’ll start guessing.','שוב זרים. עכשיו הם יתחילו לנחש.'),
  slate(t=>t.folk==='hedda','Hedda looks up. “Then you can do the washing.”','הֶדָה מרימה מבט. ״אז אתם שוטפים כלים.״'),
  slate(t=>t.folk,'There’s already one of those in here. This should be good.','כבר יש כאן אחד כזה. זה הולך להיות מעניין.'),
  slate(t=>t.throwaway,'If you say so. Hedda writes it down with one eyebrow.','אם אתם אומרים. הֶדָה רושמת את זה עם גבה אחת למעלה.'),
  slate(t=>t.grand,'Nobody here bows. They might nod.','אף אחד כאן לא משתחווה. אולי יהנהנו.'),
  slate(t=>t.drink,'Edrin has already tried to order it.','אדרין כבר ניסה להזמין את זה.'),
  slate(t=>t.long,'Hedda had to turn the page sideways.','הֶדָה נאלצה לסובב את הדף.'),
  slate(t=>t.short,'Hedda waits for the rest of it. That was all of it.','הֶדָה מחכה להמשך. זה היה הכול.'),
  slate((t,fresh)=>fresh==='renamed','They had only just got used to the last one.','הם בדיוק התרגלו לקודם.'),
  slate(()=>true,'Word will get round. It always does.','השמועה תעבור. היא תמיד עוברת.')
]);
export function slateLine(name,before,language){const traits=traitsOf(name),fresh=!name?'gone':before?'renamed':'new';return SLATE.find(item=>item.test(traits,fresh))[language==='he'?'he':'en'];}
