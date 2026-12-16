// Gorvan. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello gorvan_h_first
? !met
pleasant: Good evening. Please, sit. No, I have eaten. That was a joke. I am told I should say when. ¦ ערב טוב. בבקשה, לשבת. לא, כבר אכלתי. זאת הייתה בדיחה. אמרו לי שכדאי לציין.
@hello gorvan_h_any
pleasant: Ah. I was wondering when you would come by. ¦ אה. תהיתי מתי תגיעו.
@hello gorvan_h_any2
attentive: You came to talk. How very civilised. Most people only want to beat me at something. ¦ באתם לדבר. כמה תרבותי. רוב האנשים רק רוצים לנצח אותי במשהו.
@hello gorvan_h_name w=2 rest=8
? name
sincere_nod: {you}. I had hoped it was your step on the stairs. ¦ {you}. קיוויתי שאלה הצעדים שלכם במדרגות.
@hello gorvan_h_late w=2
? late
reminiscing: The small hours. They are only small if one sleeps. ¦ השעות הקטנות. הן קטנות רק למי שישן.
@hello gorvan_h_won w=2
? won
impressed: My conqueror. I say it warmly. The last one had no conversation. ¦ מי שניצח אותי. אני אומר את זה בחום. עם המנצח הקודם לא היה על מה לדבר.
@hello gorvan_h_away w=3
? away
attentive: You have been away. I kept your place in the conversation. We were about here. ¦ לא הייתם כאן. שמרתי לכם את המקום בשיחה. היינו בערך פה.
@hello gorvan_h_end w=3 rest=12
? heard:gorvan_s6
sincere_nod: Good evening. Nobody has called me “Lord” all week. I believe I have you to thank. ¦ ערב טוב. כל השבוע אף אחד לא קרא לי ״לורד״. נדמה לי שזה בזכותכם.

@topic gorvan_about
> Were you always a vampire? ¦ תמיד היית ערפד?
neutral: No. Though some days I struggle to remember what came before. ¦ לא. אם כי יש ימים שקשה לי להיזכר מה היה לפני כן.
- Does it hurt? ¦ זה כואב?
  dry_amusement: Only the conversation about it. ¦ רק השיחה על זה.
- How old are you? ¦ בן כמה אתה?
  reminiscing: Four hundred, or a little over. After the second century one stops holding parties. ¦ ארבע מאות ומשהו. אחרי המאה השנייה מפסיקים לחגוג.
- Do you miss the sun? ¦ השמש חסרה לך?
  sympathetic: I miss complaining about it. Everyone else has the weather. I have had to take up cards. ¦ חסר לי להתלונן עליה. לכולם יש מזג אוויר. לי נשארו הקלפים.
* Four hundred years old, or a little over. He was not always a vampire. ¦ בן ארבע מאות ומשהו. הוא לא תמיד היה ערפד.

@topic gorvan_title
? heard:gorvan_about
> Why don’t you like being called “Lord”? ¦ למה לא נוח לך שקוראים לך ״לורד״?
title_tired: Because it is a word people say just before they do something foolish on your behalf. ¦ כי זאת מילה שאנשים אומרים רגע לפני שהם עושים בשמך משהו טיפשי.
- What did they do? ¦ מה הם עשו? =lord:asked
  silent_down: As I asked. That was the trouble. ¦ מה שביקשתי. זאת הייתה הבעיה.
- Just Gorvan, then. ¦ אז פשוט גורבן. =lord:kind
  sincere_nod: You see how little it costs? And yet I have waited decades for it. ¦ רואים כמה מעט זה עולה? ובכל זאת חיכיתי לזה עשרות שנים.
- It suits you, though. ¦ אבל זה מתאים לך. =lord:tease
  title_resigned: So does black. One would still like to be asked. ¦ גם שחור מתאים לי. ועדיין נחמד כששואלים.

@topic gorvan_before story
? after:gorvan_about cards:1
> You mentioned a life before you were a vampire… ¦ הזכרת חיים לפני שהיית ערפד…
reminiscing: I kept bees. No. That was someone else. ¦ גידלתי דבורים. לא. זה היה מישהו אחר.
curious: I remember a kitchen. A blue door. A woman telling me I had let the cold in. ¦ אני זוכר מטבח. דלת כחולה. אישה אומרת לי שהכנסתי את הקור.
- Your mother? ¦ אמא שלך?
  sympathetic: I have always hoped so. ¦ תמיד קיוויתי שכן.
- You still shut the door behind you. ¦ אתה עדיין סוגר אחריך את הדלת.
  impressed: …So I do. Every night. Thank you. I had not noticed I was still obeying her. ¦ …נכון. כל ערב. תודה. לא שמתי לב שאני עדיין מקשיב לה.
* He remembers a kitchen, a blue door, and being told he had let the cold in. He still shuts doors. ¦ הוא זוכר מטבח, דלת כחולה, ושאמרו לו שהכניס את הקור. הוא עדיין סוגר דלתות.

@topic gorvan_s3 story
? after:gorvan_title cards:1
> You’ve said you were in sieges. ¦ אמרת שהיית במצורים.
formal: One, chiefly. Corrin. Three winters under the same wall. Four houses, and one crown between them. They call it the Quarrel now, as though someone had broken a plate. ¦ אחד, בעיקר. קוֹרִין. שלושה חורפים מול אותה חומה. ארבעה בתים וכתר אחד. היום קוראים לזה ״המריבה״, כאילו מישהו שבר צלחת.
reminiscing: There was a queen inside, and I was outside. We were both dreadfully bored. So she sent me a card. ¦ בפנים הייתה מלכה, ואני הייתי בחוץ. שנינו השתעממנו נורא. אז היא שלחה לי קלף.
- A card? ¦ קלף?
  pleasant: Tied to an arrow. A red four. I sent back a red nine. It took us eleven weeks to finish the first hand. ¦ קשור לחץ. ארבע אדום. החזרתי לה תשע אדום. לקח לנו אחד־עשר שבועות לגמור את היד הראשונה.
- You played cards with the enemy? ¦ שיחקת קלפים עם האויב?
  dry_amusement: With the only other person awake. One learns to be less particular about “enemy”. ¦ עם האדם היחיד שהיה ער חוץ ממני. לומדים להקפיד פחות על המילה ״אויב״.
* At the siege of Corrin, he and the queen inside played cards over the wall, one move a day, tied to an arrow. ¦ במצור על קורין הוא והמלכה שבפנים שיחקו קלפים מעל החומה, מהלך אחד ביום, קשור לחץ.

@topic gorvan_s4 story
? after:gorvan_s3
> Who won? ¦ מי ניצח?
curious: The siege, or the cards? ¦ במצור או בקלפים?
- The cards. ¦ בקלפים.
  impressed: She did. She invented a rule. “A King cancels everything.” I wrote back that it was absurd. She wrote back, “Yes. Watch.” ¦ היא. היא המציאה חוק. ״מלך מבטל הכול.״ כתבתי לה שזה מגוחך. היא כתבה לי: ״כן. תראה.״
- The siege. ¦ במצור.
  silent_down: Nobody. One morning the gate was open and she had gone. With no one to fight over, they were all home by the weekend. ¦ אף אחד. בוקר אחד השער היה פתוח והיא כבר לא הייתה שם. לא נשאר על מי לריב, וכולם היו בבית עד סוף השבוע.
~
reminiscing: I was the only man on that hill who laughed. I have never liked a card so much. ¦ הייתי היחיד על הגבעה ההיא שצחק. אף פעם לא אהבתי קלף כל כך.
* The rule that a King cancels everything was hers. Then she did it: took off the crown, and the war stopped. ¦ החוק שמלך מבטל הכול היה שלה. ואז היא עשתה את זה: הורידה את הכתר, והמלחמה נעצרה.

@topic gorvan_s5 story
? after:gorvan_s4
> Is that why you come here? ¦ בגלל זה אתה בא לכאן?
attentive: Look at the backs of the cards when the light is low. There are lines. Roads, rivers. She painted them on war maps. ¦ כדאי להסתכל על גב הקלפים כשהאור חלש. יש שם קווים. דרכים, נהרות. היא ציירה אותם על מפות מלחמה.
sincere_nod: This is her deck. I had not seen it in many years when I walked in. I asked the keeper if I might play. She said, “Wipe your feet.” ¦ זאת החפיסה שלה. כשנכנסתי לכאן לא ראיתי אותה כבר שנים רבות. שאלתי את בעלת הפונדק אם מותר לי לשחק. היא אמרה: ״תנגב את הרגליים.״
- Does Hedda know who you are? ¦ הֶדָה יודעת מי אתה? =hedda:asked
  dry_amusement: She charges me double for the Reserve. I believe she knows. ¦ היא גובה ממני כפול על יין הארגמן. אני מניח שהיא יודעת.
- You loved her. ¦ אהבת אותה. =maren:loved
  silent_down: I never saw her face. I knew her handwriting. …I have thought about your word for some time, and I have not found a better one. ¦ אף פעם לא ראיתי את הפנים שלה. הכרתי את כתב היד. …חשבתי על המילה שלכם לא מעט, ולא מצאתי אחת טובה יותר.
* The tavern’s deck is Queen Maren’s, painted on the backs of war maps. ¦ החפיסה של הפונדק היא של המלכה מארן. היא ציירה אותה על הגב של מפות מלחמה.

@topic gorvan_s6 story
? after:gorvan_s5
> What did she call you, in the letters? ¦ איך היא קראה לך במכתבים?
silent_down: Nine thousand men called me “Lord”. I can still hear how it sounded, going away from me, up a hill. ¦ תשעת אלפים איש קראו לי ״לורד״. אני עדיין שומע איך זה נשמע, מתרחק ממני, במעלה גבעה.
sincere_nod: Her letters began “Gorvan,”. With a comma. As though I were someone she was about to ask to pass the salt. ¦ המכתבים שלה התחילו ב״גורבן,״. עם פסיק. כאילו היא עומדת לבקש ממני להעביר את המלח.
- Gorvan, pass the salt. ¦ גורבן, תעביר את המלח. =salt:asked
  impressed: …With the greatest pleasure. ¦ …בעונג רב.
- I’ll tell the others. ¦ אגיד לאחרים. =salt:tell
  title_patient: Please do not. Let them find their own way to it. It took her an entire winter. ¦ עדיף שלא. שימצאו את הדרך לזה לבד. לה לקח חורף שלם.
* “Her letters began ‘Gorvan,’. With a comma. As though she were about to ask me to pass the salt.” ¦ ״המכתבים שלה התחילו ב׳גורבן,׳. עם פסיק. כאילו היא עומדת לבקש ממני להעביר את המלח.״

@topic gorvan_after story
? after:gorvan_s6
> Do you still play her rule? ¦ אתה עדיין משחק לפי החוק שלה?
pleasant: Every time I put down a King, I hear someone being very pleased with herself. ¦ בכל פעם שאני מניח מלך, אני שומע מישהי מאוד מרוצה מעצמה.

@topic gorvan_linnet story
? after:veyra_s5
> Do you remember a village called Underhay? ¦ אתה זוכר כפר בשם אנדרהיי?
reminiscing: With the bridge. Yes. I passed through, some twenty years ago, and watered the horses. ¦ עם הגשר. כן. עברתי שם לפני איזה עשרים שנה, והשקיתי את הסוסים.
curious: Two girls on the wall. The little one was writing down my horses. The elder was trying to whistle, and could not. Linnet. She told me her name as though it were a dare. ¦ שתי ילדות על החומה. הקטנה רשמה את הסוסים שלי. הגדולה ניסתה לשרוק ולא הצליחה. לינט. היא אמרה לי את השם שלה כאילו היא מאתגרת אותי.
- The little one was Veyra. ¦ הקטנה הייתה ויירה.
  silent_down: …The one with the pencil. Of course she was. ¦ …זאת עם העיפרון. ברור שזאת היא.
  attentive: Does she not know? Then why are you still sitting here? ¦ היא לא יודעת? אז למה אתם עוד יושבים כאן?
- Nobody else remembers her. ¦ חוץ ממך אף אחד לא זוכר אותה.
  silent_narrow: Nobody? That is not forgetting. That was bought. …Tell Veyra. Now, if you would be so kind. ¦ אף אחד? זאת לא שכחה. מישהו קנה את זה. …ספרו לוויירה. עכשיו, אם לא קשה לכם.
* He remembers two girls on a wall in Underhay. The elder was Linnet. She couldn’t whistle. ¦ הוא זוכר שתי ילדות על חומה באנדרהיי. הגדולה הייתה לינט. היא לא ידעה לשרוק.

@topic gorvan_bramm
> What do you think of Bramm? ¦ מה אתה חושב על בראם?
pleasant: He shouts at me every evening and has never once been afraid of me. I am extremely fond of him. ¦ הוא צועק עליי כל ערב, ומעולם לא פחד ממני. אני מחבב אותו מאוד.
@topic gorvan_hunter
> Does the Bounty Hunter worry you? ¦ צייד הראשים מדאיג אותך?
certainty: I have seen him before. A long way off, at the bottom of a hill, holding a light. ¦ כבר ראיתי אותו. מרחוק, למרגלות גבעה, מחזיק אור.
- When was that? ¦ מתי זה היה? =light:asked
  retreat: It is his light. You must ask him. ¦ זה האור שלו. את זה צריך לשאול אותו.
@topic gorvan_edrin
> You’re patient with Edrin. ¦ יש לך סבלנות לאדרין.
sympathetic: He is waiting for someone. I am in a position to appreciate the scale of it. ¦ הוא מחכה למישהי. אני יודע להעריך את היקף המשימה.

@match gorvan_m_won
? won
sincere_nod: Our last match. I have replayed it. There was a hand where you were kinder to me than you needed to be. ¦ המשחק האחרון שלנו. שיחקתי אותו שוב בראש. באחת הידיים הייתם נחמדים אליי יותר מהנדרש.
- It wasn’t kindness. ¦ זאת לא הייתה נחמדות.
  impressed: No? Then it was a mistake, and I shall treasure it. ¦ לא? אז זאת הייתה טעות, ואני אנצור אותה.
- You noticed. ¦ שמת לב.
  pleasant: One notices kindness. There is a shortage. ¦ לנחמדות שמים לב. יש בה מחסור.
@match gorvan_m_lost
? lost
pleasant: You made me work for it. It has been some time since I sat forward in a chair. ¦ גרמתם לי להתאמץ. עבר זמן מאז שישבתי בקצה הכיסא.
- What should I have done? ¦ מה היה כדאי לעשות?
  certainty: Waited. It is nearly always “waited”. I appreciate that it is easier for me. ¦ לחכות. התשובה היא כמעט תמיד ״לחכות״. אני מבין שלי זה קל יותר.
- I’ll beat you before I’m old. ¦ אני עוד אנצח אותך לפני הזקנה.
  dry_amusement: I look forward to it. Do hurry. I mean that affectionately. ¦ אני מחכה לזה. כדאי למהר. אני אומר את זה בחיבה.

@quiet gorvan_q1
pleasant: Silence, and nobody is afraid in it. You have no idea how rare that is. ¦ שקט, ואף אחד לא מפחד בו. אין לכם מושג כמה זה נדיר.
@quiet gorvan_q2
reminiscing: That moth has been at the same candle since spring. I have grown attached. ¦ העש הזה מסתובב סביב אותו הנר מאז האביב. נקשרתי אליו.
@quiet gorvan_q3
attentive: Do not mind me. I was listening to the room. It has eleven hearts in it tonight, and one of them is Bramm’s. ¦ לא לשים לב אליי. הקשבתי לחדר. יש בו הערב אחד־עשר לבבות, ואחד מהם של בראם.
@bye gorvan_b1
pleasant: Good night. Do mind the step. It is older than it looks. I sympathise. ¦ לילה טוב. להיזהר מהמדרגה. היא זקנה יותר ממה שנראה. אני מזדהה.
@bye gorvan_b2
formal: Another evening, then. I have several. ¦ אז בערב אחר. יש לי כמה כאלה.

@rep cursebringer
dry_amusement: I have known three people with that name. You are the first I would lend an umbrella. ¦ הכרתי כבר שלושה עם השם הזה. אתם הראשונים שהייתי משאיל להם מטרייה.
@rep unbroken
sympathetic: I knew a wall called that. Do be careful. It attracts people with ladders. ¦ הכרתי פעם חומה שקראו לה ככה. להיזהר. זה מושך אנשים עם סולמות.
@rep generous
sincere_nod: A good name. The great ones I served were never called that. Not once. ¦ שם טוב. לגדולים ששירתתי אף פעם לא קראו ככה. אפילו לא פעם אחת.
@rep wanderer
reminiscing: You go, and you return. From where I sit, it looks like breathing. ¦ אתם הולכים וחוזרים. מהמקום שלי זה נראה כמו נשימה.
@rep problem
dry_amusement: He asked me how one defeats you. I suggested dinner. He is considering it. ¦ הוא שאל אותי איך מנצחים אתכם. הצעתי ארוחת ערב. הוא שוקל את זה.
@rep patient
impressed: From me, I hope you understand, that is not a small compliment. ¦ אני מקווה שאתם מבינים: ממני, זאת לא מחמאה קטנה.
@rep cork
pleasant: I have been called many things for failing to stay down. Yours is much friendlier. ¦ גם לי קראו בכל מיני שמות כי לא נשארתי למטה. השם שלכם הרבה יותר חברותי.
@rep ear
attentive: One tells you something small, and finds one has told you something large. It is a little like being robbed, by someone charming. ¦ מספרים לכם משהו קטן, ומגלים שסיפרנו לכם משהו גדול. זה קצת כמו להישדד, על ידי מישהו מקסים.

@slip gorvan_sw1 won
- Thank you for the game, Gorvan. ¦ תודה על המשחק, גורבן.
  sincere_nod: Just so. With the comma and everything. ¦ בדיוק ככה. כולל הפסיק.
- Not bad for a mortal? ¦ לא רע בשביל בני תמותה, מה?
  dry_amusement: Remarkable. You have only had the one lifetime to practise. ¦ יוצא מן הכלל. היה לכם רק גלגול אחד להתאמן.
- Were you letting me win? ¦ נתת לי לנצח?
  certainty: I have manners. I do not have THAT much time. ¦ יש לי נימוסים. אבל לא עד כדי כך הרבה זמן.
@slip gorvan_sw2 won
- Good night, my lord. ¦ לילה טוב, אדוני הלורד.
  title_firm: You were doing so well. ¦ כל כך טוב הלך לכם עד עכשיו.
- Can I get you a glass of something? ¦ להביא לך כוס של משהו?
  pleasant: The Reserve, if the evening allows. It remembers me. ¦ יין הארגמן, אם הערב מרשה. הוא זוכר אותי.
- I’ll remember this one. ¦ את זה אני אזכור.
  sincere_nod: Good. That makes two of us, and I shall go on longer. ¦ טוב. אז אנחנו שניים, ואני אמשיך אחריכם.
@slip gorvan_sl1 lost
- You could have been quicker. ¦ יכולת לעשות את זה מהר יותר.
  dry_amusement: I could. But you were enjoying the middle. ¦ יכולתי. אבל נהניתם מהאמצע.
- Well played. ¦ שיחקת יפה.
  approval: And well lost. It is much the harder of the two. ¦ ואתם הפסדתם יפה. זה הרבה יותר קשה.
- Next time. ¦ בפעם הבאה.
  certainty: I have every confidence there will be one. ¦ אין לי ספק שתהיה כזאת.
`;
