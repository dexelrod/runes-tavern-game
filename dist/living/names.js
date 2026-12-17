// The name you gave at the door, and what people make of it.
//
// A name is optional and only ever written: the recordings cannot say it. `cleanName` is the
// one gate it passes through (typed, loaded or brought in by a progress code). What comes out
// holds letters, digits and a little punctuation, so it is safe to set into the page as it is.
import { DUEL_OPPONENTS, localizeDuelOpponent } from '../duel/opponents.js';
import { addressed } from '../identity/address.js';

export const NAME_LIMIT=16;
export function cleanName(value){
  if(typeof value!=='string')return'';
  const plain=value.slice(0,200).normalize('NFC').replace(/['`´‘]/g,'’').replace(/[\s_]+/g,' ').replace(/[^\p{L}\p{M}\p{N} ’.\-־׳״]/gu,'').replace(/(\p{M}{3})\p{M}+/gu,'$1').replace(/ +/g,' ').replace(/^[^\p{L}\p{N}]+/u,'');
  const name=[...plain].slice(0,NAME_LIMIT).join('').trim();return /[\p{L}\p{N}]/u.test(name)?name:'';
}
// A Latin name in a Hebrew line (or the reverse) is isolated, so the punctuation around it stays put.
export const inLine=(name,language)=>name&&/[\u0590-\u08ff]/.test(name)!==(language==='he')?`\u2068${name}\u2069`:name;
// Every written line passes here on its way out, so this is where the Hebrew takes the form you asked for.
export const fillLine=(text,values,language)=>(language==='he'?addressed(text):text).replace(/\{(\w+)\}/g,(_,key)=>{const value=values[key]??'';return ['you','old'].includes(key)?inLine(value,language):value&&typeof value==='object'?value[language]??'':value;});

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
    ['bramm_n_self','29_defeated_disbelief','“{you}”? I’m Bramm. We can’t both be Bramm. We’ll have to play for it.','״{you}״? אני בראם. לא יכולים להיות שניים. נצטרך לשחק על זה.',self('bramm'),12],
    ['bramm_n_regular','06_mocking_disbelief','{you}? Like {other}? This is going to get confusing.','{you}? כמו {other}? זה עוד יבלבל אותי.',regular('bramm'),11],
    ['bramm_n_grand','16_rules_lawyer','“{you}”. Nobody told me there’d be a title.','״{you}״. אף אחד לא אמר לי שיש פה תארים.',is('grand'),10],
    ['bramm_n_throwaway','06_mocking_disbelief','“{you}”? Come on. What’s your real name?','״{you}״? נו, באמת. מה השם האמיתי?',is('throwaway'),10],
    ['bramm_n_drink','34_drinking_relaxed','“{you}”? Great. Now I’m thirsty.','״{you}״? נהדר. עכשיו אני צמא.',is('drink'),10],
    ['bramm_n_numbered','16_rules_lawyer','“{you}”. How many of you are there?','״{you}״. כמה כאלה יש?',is('numbered'),9],
    ['bramm_n_short','05_impatient','“{you}”? That’s it? Well, it’s quick to shout.','״{you}״? זה הכול? טוב, לפחות קל לצעוק את זה.',is('short'),9],
    ['bramm_n_long','05_impatient','“{you}”. I’m not shouting all that across the room.','״{you}״. את כל זה אני לא צועק מצד לצד.',is('long'),9],
    ['bramm_n_known','15_defensive_excuse','{you}? All this time, and I never asked. I’m Bramm. You knew that.','{you}? כל הזמן הזה, ולא שאלתי. אני בראם. את זה כבר ידעת.',known,8],
    ['bramm_n_new','02_intro_boast','{you}! Good. I like to know who I’m about to beat.','{you}! יופי. אני אוהב לדעת את מי אני עומד לנצח.',first,7],
    ['bramm_n_new2','04_smug_challenge','{you}, is it? Bramm. House champion.','{you}, אה? בראם. אלוף הבית.',first,7],
    ['bramm_n_back','07_belly_laugh','{you}! Good. I never got used to {old}.','{you}! יופי. אל {old} אף פעם לא התרגלתי.',back,14],
    ['bramm_n_many','05_impatient','Another name? I’m running out of room to remember them.','עוד שם? כבר אין לי איפה לזכור את כולם.',many,13],
    ['bramm_n_re','16_rules_lawyer','It was {old} last time, and now it’s {you}? Fine. I’ll tell the others.','פעם קודמת זה היה {old}, ועכשיו {you}? בסדר. אעדכן את כולם.',renamed,7],
    ['bramm_n_re2','33_muttering','{you}. All right. I’d only just learned {old}.','{you}. טוב. בדיוק למדתי {old}.',renamed,7],
    ['bramm_n_gone','22_fake_calm_after_panic','No name now? Then I’ll just have to point.','עכשיו בלי שם? אז אצטרך פשוט להצביע.',gone,7]
  ],
  edrin:[
    ['edrin_n_self','surprised','{you}? That’s my name too. That’ll make it easier to remember.','{you}? זה גם השם שלי. ככה יהיה לי קל יותר לזכור.',self('edrin'),12],
    ['edrin_n_regular','edrin_one_card_confused','{you}? We’ve got {other} here as well. I’ll get it wrong at least once. Sorry in advance.','{you}? יש לנו כאן גם {other}. אני בטוח אתבלבל פעם אחת. סליחה מראש.',regular('edrin'),11],
    ['edrin_n_grand','oh_dear','“{you}”? I hope I don’t have to stand up.','״{you}״? אני מקווה שלא צריך לקום.',is('grand'),10],
    ['edrin_n_throwaway','sympathetic','“{you}”. Well, tell me the real one when you feel like it.','״{you}״. טוב, את השם האמיתי אפשר לספר לי כשמתחשק.',is('throwaway'),10],
    ['edrin_n_drink','looking_for_drink','“{you}”? Yes, please.','״{you}״? כן, בבקשה.',is('drink'),10],
    ['edrin_n_numbered','idle_distracted','“{you}”. There’s a number to remember as well? I’ll do my best.','״{you}״. צריך לזכור גם מספר? אשתדל.',is('numbered'),9],
    ['edrin_n_short','approving','{you}. Short. Good, I can manage that.','{you}. קצר. יופי, עם זה אני אסתדר.',is('short'),9],
    ['edrin_n_long','draw_sigh','“{you}”. I’ll learn the first half today and the rest next time.','״{you}״. היום אלמד את ההתחלה, ואת השאר בפעם הבאה.',is('long'),9],
    ['edrin_n_known','apologetic','{you}! I was sure I’d asked you before. I’m sorry.','{you}! הייתי בטוח שכבר שאלתי. סליחה.',known,8],
    ['edrin_n_new','casual_acceptance','{you}. I’ll try hard to remember that. Remind me if I don’t.','{you}. אשתדל מאוד לזכור. אם לא, אפשר להזכיר לי.',first,7],
    ['edrin_n_new2','approving','{you}. That’s a good name. I’m Edrin.','{you}. שם יפה. אני אדרין.',first,7],
    ['edrin_n_back','round_win_surprised','{you}! Good, that’s the one I remember.','{you}! יופי, את השם הזה אני זוכר.',back,14],
    ['edrin_n_many','mildly_impressed','Another one? You’re not making this easy for me.','עוד אחד? לא מקלים עליי פה.',many,13],
    ['edrin_n_re','match_loss_confused','{you}? And I’d finally got {old} to stick.','{you}? ודווקא הצלחתי סוף סוף לזכור {old}.',renamed,7],
    ['edrin_n_re2','idle_distracted','It isn’t {old} any more? Good. I thought I’d got it wrong.','זה כבר לא {old}? יופי. חשבתי שאני התבלבלתי.',renamed,7],
    ['edrin_n_gone','edrin_one_card_confused','I had a name for you, I’m sure of it. Never mind. Hello.','אני בטוח שהיה לי שם בשבילך. לא משנה. שלום.',gone,7]
  ],
  ragna:[
    ['ragna_n_self','match_loss_energized','“{you}”? So am I! Finally, someone with a good name.','״{you}״? גם אני! סוף סוף עוד שם טוב בשולחן.',self('ragna'),12],
    ['ragna_n_regular','enjoying_challenge','{you}? Like {other}? When I shout, you’ll both turn round.','{you}? כמו {other}? כשאצעק, שניכם תסתובבו.',regular('ragna'),11],
    ['ragna_n_grand','enjoying_challenge','“{you}”! That’s a lot to live up to. Let’s see.','״{you}״! שם כזה מחייב. נראה.',is('grand'),10],
    ['ragna_n_throwaway','enjoying_challenge','“{you}”? Fine, keep it a secret. I’ll get it out of you.','״{you}״? טוב, שיישאר סוד. אני עוד אגלה.',is('throwaway'),10],
    ['ragna_n_drink','match_loss_energized','“{you}”! I like you already.','״{you}״! זה כבר מוצא חן בעיניי.',is('drink'),10],
    ['ragna_n_numbered','judging_wager','“{you}”. With a number? Were there others?','״{you}״. עם מספר? היו עוד?',is('numbered'),9],
    ['ragna_n_short','impressed_good_move','{you}. Short and strong. Easy to shout.','{you}. קצר וחזק. קל לצעוק.',is('short'),9],
    ['ragna_n_long','impatient_focus','“{you}”. At home somebody would have shortened that by now.','״{you}״. אצלנו בבית כבר היו מקצרים את זה.',is('long'),9],
    ['ragna_n_known','round_loss_respect','{you}. All these games, and I never asked your name. I should have.','{you}. כל כך הרבה משחקים, ואף פעם לא שאלתי לשמך. הייתי צריכה.',known,8],
    ['ragna_n_new','match_loss_energized','{you}! Good name. I’m Ragna.','{you}! שם טוב. אני ראגנה.',first,7],
    ['ragna_n_new2','wager_improved','{you}. Good. I like to know who I’m playing.','{you}. טוב. אני אוהבת לדעת מי משחק מולי.',first,7],
    ['ragna_n_back','more_like_it','{you}! There it is. I never got used to {old}.','{you}! הנה זה. אל {old} אף פעם לא התרגלתי.',back,14],
    ['ragna_n_many','noise_fury','Pick one! I can’t keep up!','רק אחד! אני לא עומדת בקצב!',many,13],
    ['ragna_n_re','judging_wager','{you}? What was wrong with {old}?','{you}? מה היה רע ב־{old}?',renamed,7],
    ['ragna_n_re2','match_loss_respect','{you} now? All right. I liked {old}, but I’ll manage.','עכשיו {you}? בסדר. אהבתי את {old}, אבל אסתדר.',renamed,7],
    ['ragna_n_gone','dont_make_it_easy','No name? Then what am I supposed to shout?','בלי שם? אז מה אני אמורה לצעוק?',gone,7]
  ],
  kesh:[
    ['kesh_n_self','genuine_surprise','{you}. That is my name too. In my people’s camps we would both answer.','{you}. זה גם השם שלי. במחנה שלנו שנינו היינו עונים.',self('kesh'),12],
    ['kesh_n_regular','close_observation','{you}. We already have one {other} here. I will try to look at the right person.','{you}. כבר יש לנו כאן {other}. אשתדל להסתכל על הנכון מביניכם.',regular('kesh'),11],
    ['kesh_n_grand','dry_amusement','“{you}”. A large name. My people would shorten it by the second day.','״{you}״. שם גדול. אצל בני עמי היו מקצרים אותו ביום השני.',is('grand'),10],
    ['kesh_n_throwaway','dry_amusement','“{you}”. You would rather not say. That is all right.','״{you}״. אפשר גם לא להגיד את השם האמיתי. זה בסדר.',is('throwaway'),10],
    ['kesh_n_drink','dry_annoyance','“{you}”. I will try not to order you by mistake.','״{you}״. אשתדל לא להזמין אותך בטעות.',is('drink'),10],
    ['kesh_n_numbered','turning_rune','“{you}”. There is a number in it. I expect there is a story too.','״{you}״. יש בו מספר. בטח יש גם סיפור.',is('numbered'),9],
    ['kesh_n_short','player_good_move_approval','{you}. Short. Easy to call across a valley.','{you}. קצר. קל לקרוא אותו מצד לצד של עמק.',is('short'),9],
    ['kesh_n_long','watching_fire','“{you}”. A long name. Give me an evening to learn it.','״{you}״. שם ארוך. אצטרך ערב כדי ללמוד אותו.',is('long'),9],
    ['kesh_n_known','match_loss_knowing_smile','{you}. We have played for a while. It is good to know your name at last.','{you}. אנחנו משחקים כבר זמן מה. טוב סוף סוף לדעת את השם.',known,8],
    ['kesh_n_new','intro_quiet_signs','{you}. Thank you for telling me. I am Kesh.','{you}. תודה שסיפרת לי. אני קֶשׁ.',first,7],
    ['kesh_n_new2','omen_reading','{you}. I will remember it.','{you}. אזכור את זה.',first,7],
    ['kesh_n_back','expected_result','{you} again, and not {old}. Welcome back.','שוב {you}, ולא {old}. טוב לשמוע.',back,14],
    ['kesh_n_many','dry_amusement','Another name. I do not mind. I only need a moment to learn each one.','עוד שם. לא אכפת לי. אני רק צריך רגע ללמוד כל אחד.',many,13],
    ['kesh_n_re','reconsidering_omen','You were {old} before. People change. I will use the new one.','קודם היה כאן {old}. אנשים משתנים. אשתמש בשם החדש.',renamed,7],
    ['kesh_n_re2','intro_studying_table','{you}, not {old}. I will get used to it.','{you}, לא {old}. אתרגל.',renamed,7],
    ['kesh_n_gone','watching_fire','No name now? As you like. I know your face.','בלי שם עכשיו? בסדר. את הפנים אני מכיר.',gone,7]
  ],
  veyra:[
    ['veyra_n_self','banter_incredulous','“{you}”? That’s my name. What are the chances?','״{you}״? זה השם שלי. מה הסיכוי?',self('veyra'),12],
    ['veyra_n_regular','curious','{you}? The same as {other}? Any relation?','{you}? כמו {other}? יש קשר משפחתי?',regular('veyra'),11],
    ['veyra_n_grand','king_skeptical','“{you}”. I don’t trust titles much. I’ll make an exception.','״{you}״. אני לא כל כך סומכת על תארים. הפעם אעשה חריגה.',is('grand'),10],
    ['veyra_n_throwaway','silent_doubt','“{you}”. That’s not your name. It’s all right, I’m careful with mine too.','״{you}״. זה לא השם האמיתי. זה בסדר, גם אני נזהרת עם שלי.',is('throwaway'),10],
    ['veyra_n_drink','amused','“{you}”. Hedda’s going to have trouble with your orders.','״{you}״. להֶדָה יהיה קשה עם ההזמנות שלך.',is('drink'),10],
    ['veyra_n_numbered','observing','“{you}”. I have to ask. What does the number mean?','״{you}״. אני חייבת לשאול. מה המספר אומר?',is('numbered'),9],
    ['veyra_n_short','approving','{you}. Short and clear. I like that.','{you}. קצר וברור. אני אוהבת את זה.',is('short'),9],
    ['veyra_n_long','frustrated','“{you}”. I may have to ask you to spell that.','״{you}״. אולי אצטרך שנעבור על זה אות אות.',is('long'),9],
    ['veyra_n_known','banter_correction','{you}. I should have asked long ago. I’m sorry.','{you}. הייתי צריכה לשאול מזמן. סליחה.',known,8],
    ['veyra_n_new','friendly_smile','{you}. I won’t forget it. I’m Veyra.','{you}. אני לא אשכח. אני ויירה.',first,7],
    ['veyra_n_new2','intro_intrigued','{you}. Thank you. Names matter to me.','{you}. תודה. שמות חשובים לי.',first,7],
    ['veyra_n_back','amused','{you} again. I’m glad. I never quite believed in {old}.','שוב {you}. אני שמחה. אל {old} אף פעם לא ממש התרגלתי.',back,14],
    ['veyra_n_many','banter_incredulous','Another one? Is somebody after you? I’m only half joking.','עוד שם? מתחבאים ממישהו? אני צוחקת. בערך.',many,13],
    ['veyra_n_re','curious','{old} is {you} now? All right. I’ll make sure I get it right.','{old} זה עכשיו {you}? בסדר. אקפיד לא להתבלבל.',renamed,7],
    ['veyra_n_re2','banter_dry','{you}, not {old}. I’ve got it.','{you}, לא {old}. הבנתי.',renamed,7],
    ['veyra_n_gone','silent_thinking','No name? I remember {old}, if you ever want it back.','בלי שם? אני זוכרת את {old}, אם יום אחד זה יחסר.',gone,7]
  ],
  gorvan:[
    ['gorvan_n_self','title_tired','“{you}”? Then we share a name. I have never met another.','״{you}״? אז יש לנו שם משותף. אף פעם לא פגשתי עוד אחד.',self('gorvan'),12],
    ['gorvan_n_regular','dry_amusement','{you}. Like our {other}. I shall try not to confuse you.','{you}. כמו {other} שלנו. אשתדל לא לבלבל ביניכם.',regular('gorvan'),11],
    ['gorvan_n_grand','formal','“{you}”. I gave up my own title. You are welcome to keep yours.','״{you}״. על התואר שלי ויתרתי. שלך יכול להישאר.',is('grand'),10],
    ['gorvan_n_throwaway','title_patient','“{you}”. You would rather not say. I understand. I have done the same.','״{you}״. אפשר גם לא לומר. אני מבין. גם אני עשיתי את זה פעם.',is('throwaway'),10],
    ['gorvan_n_drink','pleasant','“{you}”. How refreshing. …Forgive me. I could not resist.','״{you}״. כמה מרענן. …סליחה. לא התאפקתי.',is('drink'),10],
    ['gorvan_n_numbered','reminiscing','“{you}”. With a number, like a king.','״{you}״. עם מספר, כמו מלך.',is('numbered'),9],
    ['gorvan_n_short','approval','{you}. Short, and easy to remember. Thank you.','{you}. קצר וקל לזכור. תודה.',is('short'),9],
    ['gorvan_n_long','impressed','{you}. A long name. I have the time to learn it.','{you}. שם ארוך. יש לי זמן ללמוד אותו.',is('long'),9],
    ['gorvan_n_known','sincere_nod','{you}. I ought to have asked you long ago. Forgive me.','{you}. הייתי צריך לשאול מזמן. סליחה.',known,8],
    ['gorvan_n_new','sincere_nod','{you}. A pleasure. I am Gorvan. No title, please.','{you}. נעים מאוד. אני גורבן. בלי תארים, בבקשה.',first,7],
    ['gorvan_n_new2','pleasant','{you}. Thank you for telling me. I shall remember it.','{you}. תודה שסיפרת לי. אני אזכור.',first,7],
    ['gorvan_n_back','certainty','{you}, once more. I must admit I preferred it.','שוב {you}. אני מודה שהעדפתי את השם הזה.',back,14],
    ['gorvan_n_many','title_resigned','Another name? I shall do my best to keep up.','עוד שם? אשתדל לעמוד בקצב.',many,13],
    ['gorvan_n_re','curious','{you}, now. Very well. I shall leave {old} behind.','עכשיו {you}. טוב ויפה. נשאיר את {old} מאחור.',renamed,7],
    ['gorvan_n_re2','title_patient','You were {old}. I have changed names myself. It is quickly done.','קודם זה היה {old}. גם אני החלפתי פעם שם. מתרגלים מהר.',renamed,7],
    ['gorvan_n_gone','sympathetic','No name this evening? That is quite all right. You are welcome all the same.','הערב בלי שם? זה בסדר גמור. גם ככה טוב שבאת.',gone,7]
  ],
  bounty_hunter:[
    ['hunter_n_self','fixed_stare','“{you}”. That’s what they call me. It isn’t a name, though.','״{you}״. ככה קוראים לי. אבל זה לא שם.',self('bounty_hunter'),12],
    ['hunter_n_regular','doubtful','{you}. We’ve already got {other}. I’ll manage.','{you}. כבר יש לנו {other}. אני אסתדר.',regular('bounty_hunter'),11],
    ['hunter_n_grand','rare_amusement','“{you}”. Is that a title? Doesn’t matter here.','״{you}״. זה תואר? כאן זה לא משנה.',is('grand'),10],
    ['hunter_n_throwaway','fixed_stare','“{you}”. That’s not your name. It’s all right. I don’t use mine either.','״{you}״. זה לא השם האמיתי. זה בסדר. גם אני לא משתמש בשלי.',is('throwaway'),10],
    ['hunter_n_drink','hand_glance','“{you}”. Like the drink?','״{you}״. כמו המשקה?',is('drink'),10],
    ['hunter_n_numbered','card_inspect','“{you}”. What’s the number for?','״{you}״. בשביל מה המספר?',is('numbered'),9],
    ['hunter_n_short','approval','{you}. Short. I like that.','{you}. קצר. טוב.',is('short'),9],
    ['hunter_n_long','resigned','“{you}”. I’ll need to hear that again.','״{you}״. אצטרך לשמוע את זה שוב.',is('long'),9],
    ['hunter_n_known','neutral','{you}. I could have asked around. I thought I’d wait for you to tell me.','{you}. יכולתי לברר. העדפתי לשמוע את זה ממך.',known,8],
    ['hunter_n_new','attention','{you}. Good to meet you.','{you}. נעים להכיר.',first,7],
    ['hunter_n_new2','neutral','{you}. I don’t give mine. It’s nothing against you.','{you}. את השם שלי אני לא מגלה. זה לא נגדך.',first,7],
    ['hunter_n_back','rare_amusement','{you} again. I preferred it to {old}.','שוב {you}. העדפתי את זה על {old}.',back,14],
    ['hunter_n_many','rare_amusement','Another name. Are you in trouble?','עוד שם. הסתבכת במשהו?',many,13],
    ['hunter_n_re','fixed_stare','You used to be {old}. I won’t ask.','קודם זה היה {old}. אני לא אשאל.',renamed,7],
    ['hunter_n_re2','doubtful','{you}, not {old}. Got it.','{you}, לא {old}. הבנתי.',renamed,7],
    ['hunter_n_gone','approval','No name. That works for me too.','בלי שם. גם אני ככה.',gone,7]
  ],
  ron:[['ron_n_new','pleased','{you}! Good name. I could rhyme something with that.','{you}! שם טוב. אפשר לכתוב על זה שיר.',first,7],['ron_n_re','surprised','Not {old} any more? I’ll have to rewrite a verse.','כבר לא {old}? אצטרך לשכתב בית שלם.',renamed,7]],
  aila:[['aila_n_new','idle','{you}. I’ll remember that. I’m Aila.','{you}. אזכור. אני איילה.',first,7],['aila_n_re','idle','{you} now? All right. I’d got used to {old}.','עכשיו {you}? בסדר. כבר התרגלתי אל {old}.',renamed,7]],
  bran:[['bran_n_new','pleased','{you}. Good. I’m Bran. Let’s play.','{you}. טוב. אני בראן. שנתחיל?',first,7],['bran_n_re','annoyed','New name? Same game, {you}. Let’s go.','שם חדש? אותו משחק, {you}. שנתחיל?',renamed,7]],
  sela:[['sela_n_new','idle','{you}. Thank you. I am Sela.','{you}. תודה. אני סֶלָה.',first,7],['sela_n_re','annoyed','{you}, and no longer {old}. I shall remember.','{you}, וכבר לא {old}. אזכור.',renamed,7]],
  roderic:[['roderic_n_new','pleased','{you}? I’m Roderic. Keep an eye on your purse. Not because of me.','{you}? אני רודריק. כדאי לשמור על הארנק. לא בגללי.',first,7],['roderic_n_re','annoyed','From {old} to {you}. Debts?','מ־{old} ל־{you}. חובות?',renamed,7]],
  lio:[['lio_n_new','pleased','{you}! Lio. I’ve a feeling we’ll get on.','{you}! ליאו. יש לי הרגשה שנסתדר.',first,7],['lio_n_re','surprised','You changed it from {old}? I should try that. Some people are looking for me.','זה כבר לא {old}? כדאי שגם אנסה. יש אנשים שמחפשים אותי.',renamed,7]],
  mograth:[['mograth_n_new','pleased','{you}. Good name. Mograth.','{you}. שם טוב. מוגרת׳.',first,7],['mograth_n_re','surprised','Not {old}? But I learned {old}!','לא {old}? אבל כבר למדתי {old}!',renamed,7]],
  harrow:[['harrow_n_new','idle','{you}. Good to meet you. I’m Harrow.','{you}. נעים להכיר. אני הארו.',first,7],['harrow_n_re','idle','{you}, not {old}. I’ll try to remember that.','{you}, לא {old}. אשתדל לזכור.',renamed,7]],
  rusk:[['rusk_n_new','idle','{you}. Rusk. If you ever need something, ask me.','{you}. ראסק. אם חסר משהו, אפשר לשאול אותי.',first,7],['rusk_n_re','annoyed','{you}, is it? {old} had good credit here. I’ll move it across.','{you}, אה? על השם {old} היה פה אשראי. אעביר אותו.',renamed,7]]
});

/* ───────────── Using it ─────────────
   Only people who have been told (or everyone, with Character memory off): `c.you` is empty otherwise. */
const you=c=>!!c.you,duelWon=c=>you(c)&&!!c.last?.won&&c.last.mode==='duel',duelLost=c=>you(c)&&!!c.last?.theirs&&c.last.mode==='duel',away=c=>you(c)&&c.days>=7,late=c=>you(c)&&(c.hour>=23||c.hour<4);
const moved=c=>c.moved,copied=c=>c.copied;
export const NAMED_GREETINGS=Object.freeze({
  bramm:[
    ['bramm_y_here','25_victory_to_tavern','{you}! I was just talking about you. Don’t ask.','{you}! בדיוק הזכרתי אותך. לא לשאול.',you,2],
    ['bramm_y_cook','27_smug_unbeaten','{you}! I told the cook I’d beat you tonight. No pressure on me, then.','{you}! אמרתי לטבח שהערב אני מנצח אותך. אז בלי לחץ עליי.',you,2],
    ['bramm_y_won','33_muttering','{you}. I keep hearing about how you beat me. Mostly from Ragna.','{you}. אני שומע שוב ושוב איך ניצחת אותי. בעיקר מראגנה.',duelWon,2],
    ['bramm_y_song','23_gloating','{you}! Last time was a good one. For me, I mean.','{you}! הפעם הקודמת הייתה מצוינת. בשבילי, כלומר.',duelLost,2],
    ['bramm_y_away','07_belly_laugh','{you}! I was starting to think you’d retired.','{you}! כבר חשבתי שפרשת.',away,3],
    ['bramm_moved','05_impatient','You carried your whole story in on a scrap of paper? Nobody lose that.','הבאת את כל הסיפור שלך על פיסת נייר? שרק לא תלך לאיבוד.',moved,6],
    ['bramm_copied','16_rules_lawyer','You’ve written it all down? Including the games I won?','רשמת הכול? גם את המשחקים שאני ניצחתי?',copied,5]
  ],
  edrin:[
    ['edrin_y_dont','casual_acceptance','Evening. Don’t tell me, I know this one. …{you}.','ערב טוב. רגע, את זה אני יודע. …{you}.',you,2],
    ['edrin_y_sleeve','mildly_impressed','{you}! I remembered. I’m quite pleased with myself.','{you}! זכרתי. אני די גאה בעצמי.',you,2],
    ['edrin_y_won','idle_distracted','Hello, {you}. You beat me last time. I remember that much.','שלום, {you}. ניצחת אותי בפעם הקודמת. את זה אני זוכר.',duelWon,2],
    ['edrin_y_away','approving','{you}! I wondered how you were getting on.','{you}! חשבתי לעצמי מה שלומך.',away,4],
    ['edrin_moved','surprised','You’ve come a long way, I hear. You look just the same.','שמעתי שהגעת מרחוק. לא השתנית בכלל.',moved,6],
    ['edrin_copied','casual_acceptance','I hear you wrote it all down. That’s sensible. I should do that.','שמעתי שרשמת הכול. זה נבון. גם אני צריך.',copied,5]
  ],
  ragna:[
    ['ragna_y_sit','enjoying_challenge','{you}! Sit, I’ve been waiting for you!','{you}! יש מקום, חיכיתי לך!',you,2],
    ['ragna_y_wager','wager_improved','{you}! Good. Now it’s worth raising the stakes.','{you}! יופי. עכשיו שווה להעלות את ההימור.',you,2],
    ['ragna_y_won','enjoying_challenge','{you}. You beat me last time. I’d like that back.','{you}. ניצחת אותי בפעם הקודמת. הגיע הזמן שאחזיר.',duelWon,2],
    ['ragna_y_lost','match_loss_energized','{you}! You came back. I hoped you would.','{you}! חזרת. קיוויתי שזה יקרה.',duelLost,2],
    ['ragna_y_away','impatient_focus','{you}! Where have you been? Sit, tell me everything.','{you}! איפה היית? יש מקום, אני רוצה לשמוע הכול.',away,3],
    ['ragna_moved','enjoying_challenge','You brought everything with you! Good. Now we can carry on.','הבאת איתך הכול! יופי. אפשר להמשיך.',moved,6],
    ['ragna_copied','match_loss_respect','You wrote all our games down? Good. Don’t lose that.','רשמת את כל המשחקים שלנו? טוב. רק לא לאבד.',copied,5]
  ],
  kesh:[
    ['kesh_y_door','intro_quiet_signs','{you}. I hoped it was you. Sit.','{you}. קיוויתי שזה מי שחשבתי. יש כאן מקום.',you,2],
    ['kesh_y_restless','default_observant','Sit, {you}. The fire is good tonight.','יש מקום, {you}. האש טובה הערב.',you,2],
    ['kesh_y_won','reconsidering_omen','{you}. I still remember our last game. You deserved it.','{you}. אני עוד זוכר את המשחק האחרון שלנו. הגיע לך.',duelWon,2],
    ['kesh_y_late','watching_fire','Still awake, {you}? Good. So am I.','עוד לא הלכת לישון, {you}? טוב. גם אני לא.',late,3],
    ['kesh_y_away','expected_result','{you}. I wondered when I would see you again.','{you}. תהיתי מתי ניפגש שוב.',away,4],
    ['kesh_moved','genuine_surprise','You came by a new road, but I know you. Sit.','הגעת מדרך חדשה, אבל אני מכיר אותך. יש כאן מקום.',moved,6],
    ['kesh_copied','close_observation','You wrote it all down, in case you lose your way. That is wise.','רשמת הכול, למקרה שהולכים לאיבוד. זה חכם.',copied,5]
  ],
  veyra:[
    ['veyra_y_fresh','friendly_smile','{you}! Good. I could use a break.','{you}! יופי. אני צריכה הפסקה.',you,2],
    ['veyra_y_books','observing','Hello, {you}. I was just thinking I needed a game.','שלום, {you}. בדיוק חשבתי שמתחשק לי לשחק.',you,2],
    ['veyra_y_won','curious','{you}. You won last time, and I’ve been annoyed ever since. Sit.','{you}. ניצחת בפעם הקודמת, ומאז אני עצבנית. יש מקום.',duelWon,2],
    ['veyra_y_lost','amused','{you}. I won last time. I’d like to know it wasn’t luck.','{you}. ניצחתי בפעם הקודמת. מעניין אותי אם זה היה מזל.',duelLost,2],
    ['veyra_moved','intro_intrigued','So the code worked. Good. I worry about things getting lost.','אז הקוד עבד. יופי. אני תמיד דואגת שמשהו ילך לאיבוד.',moved,6],
    ['veyra_copied','banter_explaining','You made a copy. Very sensible. Keep it somewhere safe.','עשית עותק. חכם מאוד. כדאי לשמור אותו במקום בטוח.',copied,5]
  ],
  gorvan:[
    ['gorvan_y_answer','pleasant','{you}. How good to see you.','{you}. כמה טוב לראות אותך.',you,2],
    ['gorvan_y_call','formal','Good evening, {you}. Just Gorvan, please.','ערב טוב, {you}. פשוט גורבן, בבקשה.',you,2],
    ['gorvan_y_won','sincere_nod','Good evening, {you}. I have been looking forward to a rematch.','ערב טוב, {you}. חיכיתי למשחק חוזר.',duelWon,2],
    ['gorvan_y_late','reminiscing','{you}, at this hour? I am pleased, though I ought to send you home.','{you}, בשעה כזאת? אני שמח, אף שהייתי צריך לשלוח אותך הביתה.',late,3],
    ['gorvan_y_away','attentive','{you}. We have missed you here.','{you}. הרגשנו כאן בחסרונך.',away,4],
    ['gorvan_moved','impressed','You have moved, and you brought us with you. I am touched.','עברת, ולקחת אותנו איתך. אני נרגש.',moved,6],
    ['gorvan_copied','sincere_nod','You have written us all down. I have lost enough letters to approve.','רשמת את כולנו. איבדתי בחיי מספיק מכתבים כדי להבין למה.',copied,5]
  ],
  bounty_hunter:[
    ['hunter_y_sit','attention','{you}. You came. Good.','{you}. טוב שבאת.',you,2],
    ['hunter_y_asked','neutral','Evening, {you}. I was hoping for a game.','ערב טוב, {you}. קיוויתי למשחק.',you,2],
    ['hunter_y_won','approval','{you}. You beat me last time. I haven’t forgotten.','{you}. ניצחת אותי בפעם הקודמת. לא שכחתי.',duelWon,2],
    ['hunter_y_streak','fixed_stare','{you}. Playing you is getting expensive.','{you}. לשחק מולך נהיה יקר.',c=>you(c)&&c.p.streak>=3,4],
    ['hunter_moved','fixed_stare','New place. I recognised you anyway.','מקום חדש. זיהיתי אותך בכל זאת.',moved,6],
    ['hunter_copied','card_inspect','You made a copy. Keep it somewhere safe.','עשית עותק. כדאי לשמור אותו במקום בטוח.',copied,5]
  ],
  ron:[['ron_y','pleased','{you}! Good, the evening’s getting better. Sit.','{you}! יופי, הערב משתפר. יש מקום.',you,2]],
  aila:[['aila_y','idle','{you}. Good to see you.','{you}. טוב לראות אותך.',you,2]],
  bran:[['bran_y','pleased','{you}. Ready? I am.','{you}. מתחילים? אני מוכנה.',you,2]],
  sela:[['sela_y','idle','{you}. I had hoped you would come.','{you}. קיוויתי שניפגש הערב.',you,2]],
  roderic:[['roderic_y','pleased','{you}! Got any money tonight?','{you}! יש כסף הערב?',you,2]],
  lio:[['lio_y','surprised','{you}! Sit, sit! I feel lucky tonight.','{you}! יש מקום! אני מרגיש שהערב יש לי מזל.',you,2]],
  mograth:[['mograth_y','pleased','{you}! Good! Sit down!','{you}! מצוין! יש מקום!',you,2]],
  harrow:[['harrow_y','idle','Evening, {you}. Shall we?','ערב טוב, {you}. נתחיל?',you,2]],
  rusk:[['rusk_y','idle','{you}. Always a pleasure. Usually a profit.','{you}. תמיד תענוג. בדרך כלל גם רווח.',you,2]]
});
const at=(...kinds)=>c=>you(c)&&kinds.includes(c.k);
export const NAMED_MOMENTS=Object.freeze({
  bramm:[
    ['bramm_ym_haul','23_gloating','{n} for {you}! Somebody help with the carrying!','{n} בשביל {you}! שמישהו יעזור לסחוב!',at('i_haul'),2],
    ['bramm_ym_hauled','29_defeated_disbelief','{n}, {you}? I thought we were friends!','{n}, {you}? חשבתי שאנחנו חברים!',at('you_haul'),2],
    ['bramm_ym_returned','32_angry_at_spectators','{you} sent it back! Is that even allowed?','{you}, החזרת לי את זה! זה בכלל מותר?',at('you_returned'),3],
    ['bramm_ym_sweep','06_mocking_disbelief','Somebody take that Crossbow away from {you}!','שמישהו ייקח ל־{you} את הקשת!',at('saw_sweep'),2],
    ['bramm_ym_denied','11_showing_off','Not so fast, {you}.','לאט לאט, {you}.',at('i_denied'),2],
    ['bramm_ym_caught','29_defeated_disbelief','One card left! {you}, I had one card left!','קלף אחד! {you}, נשאר לי קלף אחד!',at('you_denied'),2]
  ],
  edrin:[
    ['edrin_ym_haul','apologetic','{n}. I’m sorry, {you}. I really am.','{n}. סליחה, {you}. באמת.',at('i_haul'),2],
    ['edrin_ym_hauled','oh_dear','{n}, {you}? I’ve only got two hands.','{n}, {you}? יש לי רק שתי ידיים.',at('you_haul'),2],
    ['edrin_ym_sweep','surprised','{you}, leave some for the rest of us.','{you}, אפשר להשאיר משהו גם לאחרים.',at('saw_sweep'),2],
    ['edrin_ym_caught','round_loss_distracted','Ah, {you}. I was rather enjoying having one card.','אה, {you}. דווקא היה לי נחמד עם קלף אחד.',at('you_denied'),2],
    ['edrin_ym_escape','mildly_impressed','{you}, weren’t you losing a moment ago?','{you}, לפני רגע לא היית בדרך להפסיד?',at('saw_escape'),2]
  ],
  ragna:[
    ['ragna_ym_haul','enjoying_challenge','{n}, {you}! You’ll manage!','{n}, {you}! זה לא נורא!',at('i_haul'),2],
    ['ragna_ym_hauled','enjoying_challenge','{n}! {you}! What did I do to you?','{n}! {you}! מה עשיתי לך?',at('you_haul'),2],
    ['ragna_ym_returned','match_loss_energized','{you} hits back! I love it!','{you}, איזו מכה בחזרה! אני מתה על זה!',at('you_returned'),3],
    ['ragna_ym_sweep','impressed_good_move','{you}! Save some for next round!','{you}! להשאיר משהו לסיבוב הבא!',at('saw_sweep'),2],
    ['ragna_ym_denied','dont_make_it_easy','Not yet, {you}. We’re not finished.','עוד לא, {you}. עוד לא גמרנו.',at('i_denied'),2],
    ['ragna_ym_escape','match_loss_respect','{you}! I’d already counted that as a win!','{you}! כבר ספרתי את זה כניצחון שלי!',at('saw_escape'),2]
  ],
  kesh:[
    ['kesh_ym_haul','curse_observation','{n} for {you}. I am sorry. A little.','{n} בשביל {you}. סליחה. קצת.',at('i_haul'),2],
    ['kesh_ym_hauled','plans_disrupted','{n}, {you}? I thought we were getting along.','{n}, {you}? חשבתי שאנחנו מסתדרים.',at('you_haul'),2],
    ['kesh_ym_returned','genuine_surprise','Sent straight back. Well done, {you}.','ישר בחזרה אליי. יפה, {you}.',at('you_returned'),3],
    ['kesh_ym_sweep','interesting_choice','That was beautiful, {you}. Costly for me, but beautiful.','זה היה יפה, {you}. יקר לי, אבל יפה.',at('saw_sweep'),2],
    ['kesh_ym_escape','omen_realization','{you}, a moment ago you could hardly hold them all.','{you}, לפני רגע בקושי היה לך מקום ביד.',at('saw_escape'),2]
  ],
  veyra:[
    ['veyra_ym_haul','stop_pleased','{n}. It isn’t personal, {you}. It’s just good play.','{n}. זה לא אישי, {you}. זה פשוט מהלך טוב.',at('i_haul'),2],
    ['veyra_ym_hauled','banter_incredulous','{n}, {you}? I can’t even hold that many.','{n}, {you}? אני בכלל לא מצליחה להחזיק כל כך הרבה.',at('you_haul'),2],
    ['veyra_ym_returned','surprised','{you}! I was sure that would work.','{you}! הייתי בטוחה שזה יעבוד.',at('you_returned'),3],
    ['veyra_ym_caught','frustrated','{you}! I was one card away.','{you}! הייתי קלף אחד מהסוף.',at('you_denied'),2],
    ['veyra_ym_escape','approving','{you}, that should have been impossible. I’m impressed.','{you}, זה היה אמור להיות בלתי אפשרי. אני מתרשמת.',at('saw_escape'),2]
  ],
  gorvan:[
    ['gorvan_ym_haul','sympathetic','{n}. It was nothing personal, {you}.','{n}. זה לא היה אישי, {you}.',at('i_haul'),2],
    ['gorvan_ym_hauled','impressed','{n}, {you}? I thought we were on good terms.','{n}, {you}? חשבתי שאנחנו ביחסים טובים.',at('you_haul'),2],
    ['gorvan_ym_sweep','approval','Beautifully done, {you}.','עשוי להפליא, {you}.',at('saw_sweep'),2],
    ['gorvan_ym_denied','firm_stop','Not just yet, {you}. Do stay.','עוד לא, {you}. הערב עוד צעיר.',at('i_denied'),2],
    ['gorvan_ym_caught','retreat','{you}. I was one card away.','{you}. הייתי במרחק קלף אחד.',at('you_denied'),2]
  ],
  bounty_hunter:[
    ['hunter_ym_haul','neutral','{n}. Nothing personal, {you}.','{n}. שום דבר אישי, {you}.',at('i_haul'),2],
    ['hunter_ym_hauled','resigned','{n}. I’ll remember that, {you}.','{n}. אני אזכור את זה, {you}.',at('you_haul'),2],
    ['hunter_ym_denied','firm_stop','Not yet, {you}.','עוד לא, {you}.',at('i_denied'),2],
    ['hunter_ym_caught','fixed_stare','One card left, {you}. One.','נשאר לי קלף אחד, {you}. אחד.',at('you_denied'),2],
    ['hunter_ym_escape','approval','{you}. I had you. I was sure of it.','{you}. הייתי בטוח שתפסתי אותך.',at('saw_escape'),2]
  ]
});
const beaten=c=>you(c)&&c.won,theirs=c=>you(c)&&c.theirs;
export const NAMED_PARTINGS=Object.freeze({
  bramm:[['bramm_yp_lost','33_muttering','{you} won. I’ve said it. Please don’t make me say it again.','{you}, ניצחת. אמרתי את זה. רק לא להכריח אותי להגיד שוב.',beaten,1],['bramm_yp_won','24_big_victory','I won! Good game, {you}. Really.','ניצחתי! משחק טוב, {you}. באמת.',theirs,1]],
  edrin:[['edrin_yp_lost','match_loss_content','Well done, {you}. I enjoyed that.','כל הכבוד, {you}. נהניתי.',beaten,1],['edrin_yp_won','match_win_surprised','I won? Sorry, {you}. You’ll get me next time.','ניצחתי? סליחה, {you}. בפעם הבאה זה יהיה הפוך.',theirs,1]],
  ragna:[['ragna_yp_lost','match_loss_respect','Well done, {you}! I’ll get you next time.','כל הכבוד, {you}! בפעם הבאה אנצח אותך.',beaten,1],['ragna_yp_won','match_win_good_fight','Good game, {you}. You made me sweat.','משחק טוב, {you}. הזעתי שם.',theirs,1]],
  kesh:[['kesh_yp_lost','match_loss','It was your night, {you}. I enjoyed it.','זה היה הערב שלך, {you}. נהניתי.',beaten,1],['kesh_yp_won','match_win','Good night, {you}. You made me work for it.','לילה טוב, {you}. לא היה לי קל.',theirs,1]],
  veyra:[['veyra_yp_lost','match_loss','You win, {you}. I’ll work out how eventually.','הניצחון שלך, {you}. בסוף עוד אבין איך.',beaten,1],['veyra_yp_won','friendly_smile','Thank you, {you}. I like playing you, even when you lose. Especially then.','תודה, {you}. אני אוהבת לשחק מולך. במיוחד כשאני מנצחת.',theirs,1]],
  gorvan:[['gorvan_yp_lost','sincere_nod','Good night, {you}. You played very well.','לילה טוב, {you}. שיחקת מצוין.',beaten,1],['gorvan_yp_won','pleasant','Good night, {you}. I hope you will give me another game.','לילה טוב, {you}. אני מקווה שנשחק שוב.',theirs,1]],
  bounty_hunter:[['hunter_yp_lost','approval','Well played, {you}.','שיחקת טוב, {you}.',beaten,1],['hunter_yp_won','neutral','Good game, {you}. Get some sleep.','משחק טוב, {you}. כדאי לנוח.',theirs,1]]
});
// [English, Hebrew, condition, specificity], as in HOME_LINES.
export const NAMED_HOME=Object.freeze({
  bramm:[['Bramm has told everyone he’ll beat {you} tonight.','בראם סיפר לכולם שהערב הוא מנצח את {you}.',you,2]],
  edrin:[['Edrin is telling Hedda that he remembered your name: {you}.','אדרין מספר להֶדָה שהוא זכר את השם שלך: {you}.',you,2]],
  ragna:[['Ragna has saved you a seat. “{you}! Over here!”','ראגנה שמרה לך מקום. ״{you}! לכאן!״',you,2]],
  kesh:[['Kesh has set out two cups. One is for {you}.','קֶשׁ הניח שתי כוסות. אחת בשביל {you}.',you,2]],
  veyra:[['Veyra has written “{you}” in her notebook, so she won’t forget.','ויירה כתבה ״{you}״ במחברת, כדי לא לשכוח.',you,2]],
  gorvan:[['Gorvan stands up. “Good evening, {you}.”','גורבן קם. ״ערב טוב, {you}.״',you,2]],
  bounty_hunter:[['The Bounty Hunter looks up. “Evening, {you}.”','צייד הראשים מרים מבט. ״ערב טוב, {you}.״',you,2]]
});
// The first of the cast is the one who knows the name.
export const NAMED_SCENES=Object.freeze([
  {id:'s_n_who',cast:['bramm','edrin'],when:c=>you(c)&&c.of('edrin').met>=1,lines:[['edrin','idle_distracted','Remind me, who’s that over there?','תזכיר לי, מי זה שיושב שם?'],['bramm','05_impatient','That’s {you}. You’ve played together.','זה {you}. כבר שיחקתם ביחד.',500],['edrin','mildly_impressed','{you}, of course. I knew the face.','{you}, כמובן. את הפנים זיהיתי.',900]]},
  {id:'s_n_gently',cast:['gorvan','ragna'],when:you,lines:[['gorvan','attentive','You need not shout, Ragna. {you} is sitting right there.','לא צריך לצעוק, ראגנה. {you} ממש כאן לידך.'],['ragna','yelling_at_tavern','{you}! Am I shouting?','{you}! אני צועקת?',600],['gorvan','title_resigned','A little.','קצת.',1000]]},
  {id:'s_n_poster',cast:['veyra','bounty_hunter'],when:you,lines:[['veyra','curious','You haven’t got a poster for {you}, have you?','אין לך במקרה כרזה על {you}, נכון?'],['bounty_hunter','neutral','No.','לא.',900],['veyra','banter_dry','Good. I’d feel bad.','טוב. לא היה לי נעים.',700],['bounty_hunter','hand_glance','I haven’t got one for you either.','גם עלייך אין לי.',900]]},
  {id:'s_n_stone',cast:['kesh','bramm'],when:you,lines:[['bramm','05_impatient','So, what do you make of {you}?','אז מה אתה חושב על {you}?'],['kesh','turning_rune','Good company. Better at cards than you would like.','חברה טובה. ויודעים לשחק שם יותר טוב ממה שהיית רוצה.',900],['bramm','11_showing_off','I didn’t ask about the cards.','לא שאלתי על הקלפים.',500],['kesh','dry_amusement','You were going to.','עמדת לשאול.',900]]},
  {id:'s_n_everyone',cast:['edrin','veyra'],when:you,lines:[['edrin','approving','I’ve been practising everyone’s names. Bramm, Ragna, {you}…','התאמנתי על השמות של כולם. בראם, ראגנה, {you}…'],['veyra','silent_doubt','And mine?','ושלי?',900],['edrin','surprised','Veyra. I’d never forget yours.','ויירה. את שלך לא הייתי שוכח.',800]]},
  {id:'s_n_bet',cast:['ragna','bramm'],when:you,lines:[['ragna','commanding_start','Ten gold on {you}!','עשרה מטבעות זהב על {you}!'],['bramm','29_defeated_disbelief','You’re betting against me?','את מהמרת נגדי?',500],['ragna','judging_wager','It’s nothing personal. I like winning.','זה לא אישי. אני אוהבת לנצח.',700]]},
  {id:'s_n_another',cast:['gorvan','edrin'],when:you,lines:[['gorvan','reminiscing','I once knew another {you}. It was a long time ago.','הכרתי פעם עוד {you}. זה היה מזמן.'],['edrin','casual_acceptance','How long ago?','כמה מזמן?',800],['gorvan','dry_amusement','Two hundred years, perhaps.','מאתיים שנה, אולי.',1000],['edrin','oh_dear','Goodness. And I thought I’d been here a while.','בחיי. ואני חשבתי שאני פה הרבה זמן.',1100]]},
  {id:'s_n_whisper',cast:['kesh','ragna'],when:you,lines:[['ragna','impatient_focus','You say “{you}” very quietly, Kesh.','אתה אומר ״{you}״ ממש בשקט, קֶשׁ.'],['kesh','close_observation','I say everything quietly.','אני אומר הכול בשקט.',800],['ragna','eyes_on_table','That’s true. I only notice because I don’t.','נכון. אני שמה לב רק כי אני לא.',900]]},
  {id:'s_n_whoami',cast:['edrin','bounty_hunter'],when:you,lines:[['edrin','looking_for_drink','That’s {you}, isn’t it? I want to be sure before I say hello.','זה {you}, נכון? אני רוצה להיות בטוח לפני שאני אומר שלום.'],['bounty_hunter','neutral','That’s right.','נכון.',900],['edrin','match_win_content','Good. Hello, {you}.','יופי. שלום, {you}.',800]]},
  {id:'s_n_today',cast:['veyra','bramm'],when:c=>you(c)&&(c.p.renames||0)>=2,lines:[['bramm','16_rules_lawyer','I’ve lost track. What’s the name this time?','כבר איבדתי את זה. מה השם הפעם?'],['veyra','observing','{you}. Try to keep up.','{you}. תשתדל לעמוד בקצב.',700],['bramm','33_muttering','I’d only just learned the last one.','בדיוק למדתי את הקודם.',700]]}
]);

/* ───────────── The moment you sign ───────────── */
const slate=(test,en,he)=>Object.freeze({test,en,he});
const SLATE=Object.freeze([
  slate((t,fresh)=>fresh==='gone','No name. They’ll manage.','בלי שם. הם יסתדרו.'),
  slate(t=>t.folk==='hedda','Hedda laughs. “Then you can do the washing up.”','הֶדָה צוחקת. ״אז הכלים היום שלך.״'),
  slate(t=>t.folk,'There’s already one of those in here.','כבר יש כאן אחד כזה.'),
  slate(t=>t.throwaway,'Hedda raises an eyebrow, and writes it down.','הֶדָה מרימה גבה, ורושמת.'),
  slate(t=>t.grand,'Nobody here bows, but they’ll use it.','אף אחד כאן לא משתחווה, אבל ישתמשו בזה.'),
  slate(t=>t.drink,'Edrin has already tried to order one.','אדרין כבר ניסה להזמין אחד כזה.'),
  slate(t=>t.long,'Hedda has to write it very small.','הֶדָה צריכה לכתוב את זה ממש קטן.'),
  slate(t=>t.short,'Short. Hedda approves.','קצר. הֶדָה מרוצה.'),
  slate((t,fresh)=>fresh==='renamed','They had only just learned the last one.','הם בדיוק למדו את הקודם.'),
  slate(()=>true,'Hedda writes it on the slate. The others will hear soon enough.','הֶדָה רושמת את זה על הלוח. עד הערב כולם ידעו.')
]);
export function slateLine(name,before,language){const traits=traitsOf(name),fresh=!name?'gone':before?'renamed':'new';return SLATE.find(item=>item.test(traits,fresh))[language==='he'?'he':'en'];}
