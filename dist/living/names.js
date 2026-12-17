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
// Words in [square brackets] belong to your name: without one they are simply not said.
const withName=(text,you)=>text.replace(/\[([^\]]*)\]/g,you?'$1':'');
export const fillLine=(text,values,language)=>withName(language==='he'?addressed(text):text,values.you).replace(/\{(\w+)\}/g,(_,key)=>{const value=values[key]??'';return ['you','old'].includes(key)?inLine(value,language):value&&typeof value==='object'?value[language]??'':value;});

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
    ['bramm_n_numbered','16_rules_lawyer','“{you}”. How many of you are there?','״{you}״. כמה כאלה יש?',is('numbered'),9],
    ['bramm_n_short','05_impatient','“{you}”? That’s it? Well, it’s quick to shout.','״{you}״? זה הכול? טוב, לפחות קל לצעוק את זה.',is('short'),9],
    ['bramm_n_long','05_impatient','“{you}”. I’m not shouting all that across the room.','״{you}״. את כל זה אני לא צועק מצד לצד.',is('long'),9],
    ['bramm_n_known','15_defensive_excuse','{you}? All this time, and I never asked. I’m Bramm. You knew that.','{you}? כל הזמן הזה, ולא שאלתי. אני בראם. את זה כבר ידעת.',known,8],
    ['bramm_n_new','02_intro_boast','{you}! Good. I like to know who I’m about to beat.','{you}! יופי. אני אוהב לדעת את מי אני עומד לנצח.',first,7],
    ['bramm_n_new2','04_smug_challenge','{you}, is it? Bramm. House champion.','{you}, אה? בראם. אלוף הבית.',first,7],
    ['bramm_n_back','07_belly_laugh','{you}! Good. I never got used to {old}.','{you}! יופי. אל {old} אף פעם לא התרגלתי.',back,14],
    ['bramm_n_many','05_impatient','Another name? I’m running out of room to remember them.','עוד שם? כבר אין לי איפה לזכור את כולם.',many,13],
    ['bramm_n_re','16_rules_lawyer','It was {old} last time, and now it’s {you}? Fine. I’ll tell the others.','פעם קודמת זה היה {old}, ועכשיו {you}? בסדר. אעדכן את כולם.',renamed,7],
    ['bramm_n_gone','22_fake_calm_after_panic','No name now? Then I’ll just have to point.','עכשיו בלי שם? אז אצטרך פשוט להצביע.',gone,7]
  ],
  edrin:[
    ['edrin_n_self','surprised','{you}? That’s my name too. That’ll make it easier to remember.','{you}? זה גם השם שלי. ככה יהיה לי קל יותר לזכור.',self('edrin'),12],
    ['edrin_n_drink','looking_for_drink','“{you}”? Yes, please.','״{you}״? כן, בבקשה.',is('drink'),10],
    ['edrin_n_long','draw_sigh','“{you}”. I’ll learn the first half today and the rest next time.','״{you}״. היום אלמד את ההתחלה, ואת השאר בפעם הבאה.',is('long'),9],
    ['edrin_n_known','apologetic','{you}! I was sure I’d asked you before. I’m sorry.','{you}! הייתי בטוח שכבר שאלתי. סליחה.',known,8],
    ['edrin_n_new','casual_acceptance','{you}. I’ll try hard to remember that. Remind me if I don’t.','{you}. אשתדל מאוד לזכור. אם לא, אפשר להזכיר לי.',first,7],
    ['edrin_n_back','round_win_surprised','{you}! Good, that’s the one I remember.','{you}! יופי, את השם הזה אני זוכר.',back,14],
    ['edrin_n_re2','idle_distracted','It isn’t {old} any more? Good. I thought I’d got it wrong.','זה כבר לא {old}? יופי. חשבתי שאני התבלבלתי.',renamed,7],
    ['edrin_n_gone','edrin_one_card_confused','I had a name for you, I’m sure of it. Never mind. Hello.','אני בטוח שהיה לי שם בשבילך. לא משנה. שלום.',gone,7]
  ],
  ragna:[
    ['ragna_n_self','match_loss_energized','“{you}”? So am I! Finally, someone with a good name.','״{you}״? גם אני! סוף סוף עוד שם טוב בשולחן.',self('ragna'),12],
    ['ragna_n_regular','enjoying_challenge','{you}? Like {other}? When I shout, you’ll both turn round.','{you}? כמו {other}? כשאצעק, שניכם תסתובבו.',regular('ragna'),11],
    ['ragna_n_throwaway','enjoying_challenge','“{you}”? Fine, keep it a secret. I’ll get it out of you.','״{you}״? טוב, שיישאר סוד. אני עוד אגלה.',is('throwaway'),10],
    ['ragna_n_numbered','judging_wager','“{you}”. With a number? Were there others?','״{you}״. עם מספר? היו עוד?',is('numbered'),9],
    ['ragna_n_known','round_loss_respect','{you}. All these games, and I never asked your name. I should have.','{you}. כל כך הרבה משחקים, ואף פעם לא שאלתי לשמך. הייתי צריכה.',known,8],
    ['ragna_n_new','match_loss_energized','{you}! Good name. I’m Ragna.','{you}! שם טוב. אני ראגנה.',first,7],
    ['ragna_n_many','noise_fury','Pick one! I can’t keep up!','רק אחד! אני לא עומדת בקצב!',many,13],
    ['ragna_n_re','judging_wager','{you}? What was wrong with {old}?','{you}? מה היה רע ב־{old}?',renamed,7]
  ],
  kesh:[
    ['kesh_n_self','genuine_surprise','{you}. That is my name too. In my people’s camps we would both answer.','{you}. זה גם השם שלי. במחנה שלנו שנינו היינו עונים.',self('kesh'),12],
    ['kesh_n_new','intro_quiet_signs','{you}. Thank you for telling me. I am Kesh.','{you}. תודה שסיפרת לי. אני קֶשׁ.',first,7],
    ['kesh_n_back','expected_result','{you} again, and not {old}. Welcome back.','שוב {you}, ולא {old}. טוב לשמוע.',back,14],
    ['kesh_n_re','reconsidering_omen','You were {old} before. People change. I will use the new one.','קודם היה כאן {old}. אנשים משתנים. אשתמש בשם החדש.',renamed,7]
  ],
  veyra:[
    ['veyra_n_self','banter_incredulous','“{you}”? That’s my name. What are the chances?','״{you}״? זה השם שלי. מה הסיכוי?',self('veyra'),12],
    ['veyra_n_new','friendly_smile','{you}. I won’t forget it. I’m Veyra.','{you}. אני לא אשכח. אני ויירה.',first,7],
    ['veyra_n_many','banter_incredulous','Another one? Is somebody after you? I’m only half joking.','עוד שם? מתחבאים ממישהו? אני צוחקת. בערך.',many,13],
    ['veyra_n_re','curious','{old} is {you} now? All right. I’ll make sure I get it right.','{old} זה עכשיו {you}? בסדר. אקפיד לא להתבלבל.',renamed,7]
  ],
  gorvan:[
    ['gorvan_n_self','title_tired','“{you}”? Then we share a name. I have never met another.','״{you}״? אז יש לנו שם משותף. אף פעם לא פגשתי עוד אחד.',self('gorvan'),12],
    ['gorvan_n_regular','dry_amusement','{you}. Like our {other}. I shall try not to confuse you.','{you}. כמו {other} שלנו. אשתדל לא לבלבל ביניכם.',regular('gorvan'),11],
    ['gorvan_n_grand','formal','“{you}”. I gave up my own title. You are welcome to keep yours.','״{you}״. על התואר שלי ויתרתי. שלך יכול להישאר.',is('grand'),10],
    ['gorvan_n_drink','pleasant','“{you}”. How refreshing. …Forgive me. I could not resist.','״{you}״. כמה מרענן. …סליחה. לא התאפקתי.',is('drink'),10],
    ['gorvan_n_known','sincere_nod','{you}. I ought to have asked you long ago. Forgive me.','{you}. הייתי צריך לשאול מזמן. סליחה.',known,8],
    ['gorvan_n_new','sincere_nod','{you}. A pleasure. I am Gorvan. No title, please.','{you}. נעים מאוד. אני גורבן. בלי תארים, בבקשה.',first,7],
    ['gorvan_n_re','curious','{you}, now. Very well. I shall leave {old} behind.','עכשיו {you}. טוב ויפה. נשאיר את {old} מאחור.',renamed,7],
    ['gorvan_n_gone','sympathetic','No name this evening? That is quite all right. You are welcome all the same.','הערב בלי שם? זה בסדר גמור. גם ככה טוב שבאת.',gone,7]
  ],
  bounty_hunter:[
    ['hunter_n_self','fixed_stare','“{you}”. That’s what they call me. It isn’t a name, though.','״{you}״. ככה קוראים לי. אבל זה לא שם.',self('bounty_hunter'),12],
    ['hunter_n_throwaway','fixed_stare','“{you}”. That’s not your name. It’s all right. I don’t use mine either.','״{you}״. זה לא השם האמיתי. זה בסדר. גם אני לא משתמש בשלי.',is('throwaway'),10],
    ['hunter_n_known','neutral','I could have asked around. I thought I’d wait for you to tell me.','יכולתי לברר. העדפתי לשמוע את זה ממך.',known,8],
    ['hunter_n_new','attention','Good to meet you. I don’t give mine. It’s nothing against you.','נעים להכיר. את השם שלי אני לא מגלה. זה לא נגדך.',first,7],
    ['hunter_n_re','fixed_stare','You used to be {old}. I won’t ask.','קודם זה היה {old}. אני לא אשאל.',renamed,7],
    ['hunter_n_gone','approval','No name. That works for me too.','בלי שם. גם אני ככה.',gone,7]
  ],
  ron:[['ron_n_new','pleased','{you}! Good name. I could rhyme something with that.','{you}! שם טוב. אפשר לכתוב על זה שיר.',first,7]],
  aila:[['aila_n_new','idle','{you}. I’ll remember that. I’m Aila.','{you}. אזכור. אני איילה.',first,7]],
  bran:[['bran_n_new','pleased','{you}. Good. I’m Bran. Let’s play.','{you}. טוב. אני בראן. שנתחיל?',first,7]],
  sela:[['sela_n_new','idle','{you}. Thank you. I am Sela.','{you}. תודה. אני סֶלָה.',first,7]],
  roderic:[['roderic_n_new','pleased','{you}? I’m Roderic. Keep an eye on your purse. Not because of me.','{you}? אני רודריק. כדאי לשמור על הארנק. לא בגללי.',first,7]],
  lio:[['lio_n_new','pleased','{you}! Lio. I’ve a feeling we’ll get on.','{you}! ליאו. יש לי הרגשה שנסתדר.',first,7]],
  mograth:[['mograth_n_new','pleased','{you}. Good name. Mograth.','{you}. שם טוב. מוגרת׳.',first,7]],
  harrow:[['harrow_n_new','idle','{you}. Good to meet you. I’m Harrow.','{you}. נעים להכיר. אני הארו.',first,7]],
  rusk:[['rusk_n_new','idle','{you}. Rusk. If you ever need something, ask me.','{you}. ראסק. אם חסר משהו, אפשר לשאול אותי.',first,7]]
});

/* ───────────── Using it ─────────────
   Only people who have been told (or everyone, with Character memory off): `c.you` is empty otherwise. */
const you=c=>!!c.you,duelWon=c=>you(c)&&!!c.last?.won&&c.last.mode==='duel',duelLost=c=>you(c)&&!!c.last?.theirs&&c.last.mode==='duel',away=c=>you(c)&&c.days>=7,late=c=>you(c)&&(c.hour>=23||c.hour<4);
// Edrin works at your name for his first few evenings with you. After that he has it, and it is no longer a joke.
const early=c=>you(c)&&c.meetings<6,settled=c=>you(c)&&c.meetings>=6;
const moved=c=>c.moved,copied=c=>c.copied;
export const NAMED_GREETINGS=Object.freeze({
  bramm:[
    ['bramm_y_here','25_victory_to_tavern','{you}! I was just talking about you. Don’t ask.','{you}! בדיוק הזכרתי אותך. לא לשאול.',you,2],
    ['bramm_y_cook','27_smug_unbeaten','{you}! I told the cook I’d beat you tonight. No pressure on me, then.','{you}! אמרתי לטבח שהערב אני מנצח אותך. אז בלי לחץ עליי.',you,2],
    ['bramm_moved','05_impatient','You carried your whole story in on a scrap of paper? Nobody lose that.','הבאת את כל הסיפור שלך על פיסת נייר? שרק לא תלך לאיבוד.',moved,6],
    ['bramm_copied','16_rules_lawyer','You’ve written it all down? Including the games I won?','רשמת הכול? גם את המשחקים שאני ניצחתי?',copied,5]
  ],
  edrin:[
    ['edrin_y_dont','casual_acceptance','Evening. Don’t tell me, I know this one. …{you}.','ערב טוב. רגע, את זה אני יודע. …{you}.',early,2],
    ['edrin_y_sleeve','mildly_impressed','{you}! I remembered. I’m quite pleased with myself.','{you}! זכרתי. אני די גאה בעצמי.',early,2],
    ['edrin_y_settled','approving','Evening, {you}. Sit down.','ערב טוב, {you}. יש מקום.',settled,2],
    ['edrin_y_away','approving','{you}! I wondered how you were getting on.','{you}! חשבתי לעצמי מה שלומך.',away,4],
    ['edrin_moved','surprised','You’ve come a long way, I hear. You look just the same.','שמעתי שהגעת מרחוק. לא השתנית בכלל.',moved,6],
    ['edrin_copied','casual_acceptance','I hear you wrote it all down. That’s sensible. I should do that.','שמעתי שרשמת הכול. זה נבון. גם אני צריך.',copied,5]
  ],
  ragna:[
    ['ragna_y_sit','enjoying_challenge','{you}! Sit, I’ve been waiting for you!','{you}! יש מקום, חיכיתי לך!',you,2],
    ['ragna_y_away','impatient_focus','{you}! Where have you been? Sit, tell me everything.','{you}! איפה היית? יש מקום, אני רוצה לשמוע הכול.',away,3],
    ['ragna_moved','enjoying_challenge','You brought everything with you! Good. Now we can carry on.','הבאת איתך הכול! יופי. אפשר להמשיך.',moved,6],
    ['ragna_copied','match_loss_respect','You wrote all our games down? Good. Don’t lose that.','רשמת את כל המשחקים שלנו? טוב. רק לא לאבד.',copied,5]
  ],
  kesh:[
    ['kesh_y_glad','match_loss_knowing_smile','I am glad you came back, {you}.','אני שמח שחזרת, {you}.',away,5],
    ['kesh_moved','genuine_surprise','You came by a new road, but I know you. Sit.','הגעת מדרך חדשה, אבל אני מכיר אותך. יש כאן מקום.',moved,6],
    ['kesh_copied','close_observation','You wrote it all down, in case you lose your way. That is wise.','רשמת הכול, למקרה שהולכים לאיבוד. זה חכם.',copied,5]
  ],
  veyra:[
    ['veyra_y_wrong','friendly_smile','I used to study you a little. Now I’m just glad you’re here, {you}.','פעם קצת חקרתי אותך. עכשיו אני פשוט שמחה שבאת, {you}.',c=>you(c)&&c.told('veyra_s4'),4],
    ['veyra_moved','intro_intrigued','So the code worked. Good. I worry about things getting lost.','אז הקוד עבד. יופי. אני תמיד דואגת שמשהו ילך לאיבוד.',moved,6],
    ['veyra_copied','banter_explaining','You made a copy. Very sensible. Keep it somewhere safe.','עשית עותק. חכם מאוד. כדאי לשמור אותו במקום בטוח.',copied,5]
  ],
  gorvan:[
    ['gorvan_y_call','formal','Good evening, {you}. Just Gorvan, please.','ערב טוב, {you}. פשוט גורבן, בבקשה.',you,2],
    ['gorvan_y_late','reminiscing','{you}, at this hour? I am pleased, though I ought to send you home.','{you}, בשעה כזאת? אני שמח, אף שהייתי צריך לשלוח אותך הביתה.',late,3],
    ['gorvan_moved','impressed','You have moved, and you brought us with you. I am touched.','עברת, ולקחת אותנו איתך. אני נרגש.',moved,6],
    ['gorvan_copied','sincere_nod','You have written us all down. I have lost enough letters to approve.','רשמת את כולנו. איבדתי בחיי מספיק מכתבים כדי להבין למה.',copied,5]
  ],
  bounty_hunter:[
    // He has said it to you once, when it mattered (talk/scripts/bounty_hunter.js). Before that he never does.
    ['hunter_y_asking','attention','{you}. Good. I’d started asking.','{you}. טוב. כבר התחלתי לשאול.',c=>away(c)&&c.told('hunter_s6'),5],
    ['hunter_moved','fixed_stare','New place. I recognised you anyway.','מקום חדש. זיהיתי אותך בכל זאת.',moved,6],
    ['hunter_copied','card_inspect','You made a copy. Keep it somewhere safe.','עשית עותק. כדאי לשמור אותו במקום בטוח.',copied,5]
  ],
  roderic:[['roderic_y','pleased','{you}! Got any money tonight?','{you}! יש כסף הערב?',you,2]],
  rusk:[['rusk_y','idle','{you}. Always a pleasure. Usually a profit.','{you}. תמיד תענוג. בדרך כלל גם רווח.',you,2]]
});
const at=(...kinds)=>c=>you(c)&&kinds.includes(c.k);
export const NAMED_MOMENTS=Object.freeze({
  bramm:[
    ['bramm_ym_haul','23_gloating','{n} for {you}! Somebody help with the carrying!','{n} בשביל {you}! שמישהו יעזור לסחוב!',at('i_haul'),2],
    ['bramm_ym_returned','32_angry_at_spectators','It came straight back from {you}! Is that even allowed?','היא חזרה ישר מ־{you}! זה בכלל מותר?',at('you_returned'),3],
    ['bramm_ym_sweep','06_mocking_disbelief','Somebody take that Crossbow away from {you}!','שמישהו ייקח ל־{you} את הקשת!',at('saw_sweep'),2]
  ],
  edrin:[
  ],
  ragna:[
    ['ragna_ym_hauled','enjoying_challenge','{n}! {you}! What did I do to you?','{n}! {you}! מה עשיתי לך?',at('you_haul'),2],
    ['ragna_ym_returned','match_loss_energized','Did everyone see what {you} just did to me? I love it!','כולם ראו מה חטפתי עכשיו מ־{you}? אני מתה על זה!',at('you_returned'),3]
  ],
  kesh:[
  ],
  veyra:[
  ],
  gorvan:[
  ],
  bounty_hunter:[
  ]
});
const beaten=c=>you(c)&&c.won,theirs=c=>you(c)&&c.theirs;
export const NAMED_PARTINGS=Object.freeze({
  bramm:[['bramm_yp_lost','33_muttering','{you} won. I’ve said it. Please don’t make me say it again.','{you}, ניצחת. אמרתי את זה. רק לא להכריח אותי להגיד שוב.',beaten,1],['bramm_yp_won','24_big_victory','Somebody write this down! Bramm one, {you} nothing! Tonight, I mean.','שמישהו ירשום! בראם אחת, {you} אפס! הערב, כלומר.',c=>theirs(c)&&c.duel,1]],
  bounty_hunter:[['hunter_yp_lit','dismissal','{you}. Keep to the lit side of the street tonight.','{you}. הערב כדאי ללכת בצד המואר של הרחוב.',c=>late(c)&&c.told('hunter_s6'),3]]
});
// [English, Hebrew, condition, specificity], as in HOME_LINES.
export const NAMED_HOME=Object.freeze({
  bramm:[['Bramm has told everyone he’ll beat {you} tonight.','בראם סיפר לכולם שהערב הוא מנצח את {you}.',you,2]],
  edrin:[['Edrin is telling Hedda that he remembered your name: {you}.','אדרין מספר להֶדָה שהוא זכר את השם שלך: {you}.',early,2]],
  ragna:[['Ragna has saved you a seat. “{you}! Over here!”','ראגנה שמרה לך מקום. ״{you}! לכאן!״',you,2]],
  kesh:[['Kesh has set out two cups. One is for {you}.','קֶשׁ הניח שתי כוסות. אחת בשביל {you}.',you,2]],
  veyra:[['Veyra asked Hedda if {you} was coming tonight. Twice.','ויירה שאלה את הֶדָה אם {you} בדרך הערב. פעמיים.',you,2]]
});
// The first of the cast is the one who knows the name.
export const NAMED_SCENES=Object.freeze([
  {id:'s_n_who',cast:['bramm','edrin'],when:c=>you(c)&&c.of('edrin').met>=1&&c.of('edrin').met<6,lines:[['edrin','idle_distracted','Remind me, who’s that over there?','תזכיר לי, מי זה שיושב שם?'],['bramm','05_impatient','That’s {you}. You’ve played together.','זה {you}. כבר שיחקתם ביחד.',500],['edrin','mildly_impressed','{you}, of course. I knew the face.','{you}, כמובן. את הפנים זיהיתי.',900]]},
  {id:'s_n_gently',cast:['gorvan','ragna'],when:you,lines:[['gorvan','attentive','You need not shout, Ragna. {you} is sitting right there.','לא צריך לצעוק, ראגנה. {you} ממש כאן לידך.'],['ragna','yelling_at_tavern','{you}! Am I shouting?','{you}! אני צועקת?',600],['gorvan','title_resigned','A little.','קצת.',1000]]},
  {id:'s_n_poster',cast:['veyra','bounty_hunter'],when:you,lines:[['veyra','curious','You haven’t got a poster for {you}, have you?','אין לך במקרה כרזה על {you}, נכון?'],['bounty_hunter','neutral','No.','לא.',900],['veyra','banter_dry','Good. I’d feel bad.','טוב. לא היה לי נעים.',700],['bounty_hunter','hand_glance','I haven’t got one for you either.','גם עלייך אין לי.',900]]},
  {id:'s_n_stone',cast:['kesh','bramm'],when:you,lines:[['bramm','05_impatient','So, what do you make of {you}?','אז מה אתה חושב על {you}?'],['kesh','turning_rune','Good company. Better at cards than you would like.','חברה טובה. ויודעים לשחק שם יותר טוב ממה שהיית רוצה.',900],['bramm','11_showing_off','I didn’t ask about the cards.','לא שאלתי על הקלפים.',500],['kesh','dry_amusement','You were going to.','עמדת לשאול.',900]]},
  {id:'s_n_everyone',cast:['edrin','veyra'],when:you,lines:[['edrin','approving','I’ve been practising everyone’s names. Bramm, Ragna, {you}…','התאמנתי על השמות של כולם. בראם, ראגנה, {you}…'],['veyra','silent_doubt','And mine?','ושלי?',900],['edrin','surprised','Veyra. I’d never forget yours.','ויירה. את שלך לא הייתי שוכח.',800]]},
  {id:'s_n_bet',cast:['ragna','bramm'],when:you,lines:[['ragna','commanding_start','Ten gold on {you}!','עשרה מטבעות זהב על {you}!'],['bramm','29_defeated_disbelief','You’re betting against me?','את מהמרת נגדי?',500],['ragna','judging_wager','It’s nothing personal. I like winning.','זה לא אישי. אני אוהבת לנצח.',700]]},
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
