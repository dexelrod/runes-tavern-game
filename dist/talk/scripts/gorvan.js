// Gorvan. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello gorvan_h_first
? !met
pleasant: Good evening. I do not believe we have met. I am Gorvan. Please, sit. ¦ ערב טוב. נדמה לי שעוד לא נפגשנו. אני גורבן. בבקשה, יש כאן מקום.
@hello gorvan_h_any
pleasant: Good evening. I was hoping for some company. ¦ ערב טוב. קיוויתי לקצת חברה.
@hello gorvan_h_any2
attentive: No cards tonight? Good. I should enjoy a conversation. ¦ הערב בלי קלפים? טוב. אשמח לשיחה.
@hello gorvan_h_name w=2 rest=8
? name
sincere_nod: Good evening, {you}. I am glad it is you. ¦ ערב טוב, {you}. טוב שבאת.
@hello gorvan_h_late w=2
? late
reminiscing: It is late. I keep these hours by necessity. What is your excuse? ¦ מאוחר. אני ער בשעות האלה מחוסר ברירה. ומה התירוץ שלך?
@hello gorvan_h_won w=2
? won
impressed: You beat me last time. I have quite forgiven you. ¦ ניצחת אותי בפעם הקודמת. כבר סלחתי לגמרי.
@hello gorvan_h_away w=3
? away
attentive: You have been away. I hope it was for something pleasant. ¦ לא היית כאן זמן מה. אני מקווה שמסיבה נעימה.
@hello gorvan_h_manners w=4 word
? after:bramm_gorvan said:manners=means
impressed: Bramm thanked me last night. For saying that he played well. I understand you had told him I meant it. ¦ בראם הודה לי אתמול. על זה שאמרתי לו ששיחק יפה. הבנתי ששמע ממך שאני מתכוון לזה.
- Do you? ¦ ואתה מתכוון?
  certainty: Every time. It had not occurred to me that he might wonder. ¦ בכל פעם. לא עלה בדעתי שהוא תוהה.
- What did you do? ¦ ומה עשית?
  dry_amusement: I said “not at all”, and very nearly dropped a perfectly good glass. ¦ אמרתי ״אין על מה״, וכמעט הפלתי כוס מצוינת.
@hello gorvan_h_linnet w=5 once
? after:veyra_s6 heard:gorvan_linnet
sincere_nod: There is something I would like you to hear from me[, {you}]. Veyra laughed yesterday. Aloud. I had told her that her sister once threw a shoe at my horse. ¦ יש משהו שהייתי רוצה לספר לך בעצמי[, {you}]. ויירה צחקה אתמול. בקול. סיפרתי לה שאחותה זרקה פעם נעל על הסוס שלי.
- Did she hit it? ¦ והיא פגעה?
  reminiscing: She missed by a good deal. The horse was offended regardless. ¦ היא החטיאה בגדול. הסוס נעלב בכל זאת.
- I’m glad you told her. ¦ טוב שסיפרת לה.
  attentive: So am I. I had carried it for twenty years without knowing it was worth anything. ¦ גם אני שמח. עשרים שנה זכרתי את זה, ולא ידעתי שזה שווה משהו.
@hello gorvan_h_end w=3 rest=12
? heard:gorvan_s6
sincere_nod: Good evening. Nobody has called me “Lord” all week. I suspect I have you to thank. ¦ ערב טוב. כל השבוע אף אחד לא קרא לי ״לורד״. אני חושד שזה בזכותך.

@topic gorvan_about
> Were you always a vampire? ¦ תמיד היית ערפד?
neutral: No. Though I remember very little of what came before. ¦ לא. אם כי אני זוכר מעט מאוד ממה שהיה קודם.
- Does it hurt? ¦ זה כואב?
  dry_amusement: No. One gets used to it. People’s faces, when they find out, take longer. ¦ לא. מתרגלים. להבעה של אנשים כשהם מגלים קשה יותר להתרגל.
- How old are you? ¦ בן כמה אתה?
  reminiscing: A little over four hundred. I stopped celebrating some time ago. ¦ קצת יותר מארבע מאות. הפסקתי לחגוג לפני זמן מה.
- Do you miss the sun? ¦ השמש חסרה לך?
  sympathetic: In spring, yes. The rest of the year I manage. ¦ באביב, כן. בשאר השנה אני מסתדר.
* Four hundred years old, or a little over. He was not always a vampire. ¦ בן ארבע מאות ומשהו. הוא לא תמיד היה ערפד.

@topic gorvan_title
? heard:gorvan_about
> Why don’t you like being called “Lord”? ¦ למה לא נוח לך שקוראים לך ״לורד״?
title_tired: People once did terrible things because a lord told them to. I was the lord. ¦ פעם אנשים עשו דברים נוראים כי לורד אמר להם. אני הייתי הלורד.
- Do you regret it? ¦ יש בך חרטה על זה? =lord:asked
  silent_down: Yes. Most days. ¦ כן. ברוב הימים.
- Just Gorvan, then. ¦ אז פשוט גורבן. =lord:kind
  sincere_nod: Thank you. It is a small thing, but I notice it every time. ¦ תודה. זה דבר קטן, אבל אני שם לב אליו בכל פעם.
- It suits you, though. ¦ אבל זה מתאים לך. =lord:tease
  title_resigned: Perhaps. I would still rather be Gorvan. ¦ אולי. אני עדיין מעדיף להיות גורבן.

@topic gorvan_before story
? after:gorvan_about cards:1
> You mentioned a life before you were a vampire… ¦ הזכרת חיים לפני שהיית ערפד…
reminiscing: Very little of it is left. Four hundred years is a long time to carry anything. ¦ נשאר ממנו מעט מאוד. ארבע מאות שנה הן הרבה זמן לזכור משהו.
curious: I remember a kitchen with a blue door, and a woman telling me I had let the cold in. ¦ אני זוכר מטבח עם דלת כחולה, ואישה שאומרת לי שהכנסתי את הקור.
- Your mother? ¦ אמא שלך?
  sympathetic: I have always hoped so. I cannot be certain. ¦ תמיד קיוויתי שכן. אני לא יכול להיות בטוח.
- You still shut the door behind you. ¦ אתה עדיין סוגר אחריך את הדלת. =door:noticed
  impressed: …So I do. Every night. I had not noticed. Thank you. ¦ …נכון. כל ערב. לא שמתי לב. תודה.
* He remembers a kitchen, a blue door, and being told he had let the cold in. He still shuts doors. ¦ הוא זוכר מטבח, דלת כחולה, ושאמרו לו שהכניס את הקור. הוא עדיין סוגר דלתות.

@topic gorvan_s3 story
? after:gorvan_title cards:1
> You’ve said you were in sieges. ¦ אמרת שהיית במצורים.
formal: One, chiefly. Corrin. Three winters outside the same wall, while four houses fought over one crown. They call it the Quarrel now. It was a good deal worse than that. ¦ אחד, בעיקר. קוֹרִין. שלושה חורפים מול אותה חומה, בזמן שארבעה בתים נלחמו על כתר אחד. היום קוראים לזה ״המריבה״. זה היה גרוע בהרבה.
reminiscing: There was a queen inside the walls, and I was outside them. We were both lonely, I think. One day she sent me a card. ¦ בתוך החומה הייתה מלכה, ואני הייתי מחוצה לה. נדמה לי ששנינו היינו בודדים. יום אחד היא שלחה לי קלף.
- A card? ¦ קלף?
  pleasant: Tied to an arrow. A red four. I sent back a red nine. The first hand took us eleven weeks. ¦ קשור לחץ. ארבע אדום. החזרתי לה תשע אדום. היד הראשונה נמשכה אחד־עשר שבועות.
- You played cards with the enemy? ¦ שיחקת קלפים עם האויב?
  dry_amusement: I did. By the second winter I knew her better than anyone in my own camp. ¦ כן. בחורף השני כבר הכרתי אותה טוב יותר מכל אדם במחנה שלי.
* At the siege of Corrin, he and the queen inside played cards over the wall, one move a day, tied to an arrow. ¦ במצור על קורין הוא והמלכה שבפנים שיחקו קלפים מעל החומה, מהלך אחד ביום, קשור לחץ.

@topic gorvan_s4 story
? after:gorvan_s3
> Who won? ¦ מי ניצח?
curious: The siege, or the cards? ¦ במצור או בקלפים?
- The cards. ¦ בקלפים.
  impressed: She did. She made up a rule: “A King cancels everything.” I wrote that it was absurd. She wrote back, “Yes. Watch.” ¦ היא. היא המציאה חוק: ״מלך מבטל הכול.״ כתבתי לה שזה מגוחך. היא ענתה: ״כן. תראה.״
- The siege. ¦ במצור.
  silent_down: Nobody. One morning the gate stood open and she had gone. There was nothing left to fight over. Within a week they had all gone home. ¦ אף אחד. בוקר אחד השער עמד פתוח והיא איננה. לא נשאר על מה להילחם. תוך שבוע כולם חזרו הביתה.
~
reminiscing: She had cancelled everything. It took me a moment to see it, and then I laughed. I was the only one. ¦ היא ביטלה הכול. לקח לי רגע להבין, ואז צחקתי. הייתי היחיד.
* The rule that a King cancels everything was hers. Then she did it: took off the crown, and the war stopped. ¦ החוק שמלך מבטל הכול היה שלה. ואז היא עשתה את זה: הורידה את הכתר, והמלחמה נעצרה.

@topic gorvan_s5 story
? after:gorvan_s4
> Is that why you come here? ¦ בגלל זה אתה בא לכאן?
attentive: In part. Look at the backs of the cards when the light is low. You can see roads and rivers. She painted them on old war maps. ¦ בין השאר. כדאי להסתכל על גב הקלפים כשהאור חלש. רואים שם דרכים ונהרות. היא ציירה אותם על מפות מלחמה ישנות.
sincere_nod: This is her deck. I had not seen it for years when I walked in here. I asked the keeper if I might play. She said, “Wipe your feet.” ¦ זאת החפיסה שלה. כשנכנסתי לכאן לא ראיתי אותה כבר שנים. שאלתי את בעלת הפונדק אם מותר לי לשחק. היא אמרה: ״תנגב את הרגליים.״
- Does Hedda know who you are? ¦ הֶדָה יודעת מי אתה? =hedda:asked
  dry_amusement: She charges me double for the Reserve. I have always assumed so. ¦ היא גובה ממני כפול על יין הארגמן. תמיד הנחתי שכן.
- You loved her. ¦ אהבת אותה. =letters:loved
  silent_down: I never saw her face. I only knew her handwriting. …But yes. I think that is the right word. ¦ אף פעם לא ראיתי את הפנים שלה. הכרתי רק את כתב היד. …אבל כן. נדמה לי שזאת המילה הנכונה.
* The tavern’s deck is Queen Maren’s, painted on the backs of war maps. ¦ החפיסה של הפונדק היא של המלכה מארן. היא ציירה אותה על הגב של מפות מלחמה.

@topic gorvan_s6 story
? after:gorvan_s5
> What did she call you, in the letters? ¦ איך היא קראה לך במכתבים?
silent_down: Nine thousand men called me “Lord”. Many of them did not come home. I hear them whenever somebody says it. ¦ תשעת אלפים איש קראו לי ״לורד״. רבים מהם לא חזרו הביתה. אני שומע אותם בכל פעם שמישהו אומר את זה.
sincere_nod: Her letters simply began “Gorvan,”. As though I were a person she knew. ¦ המכתבים שלה התחילו פשוט ב״גורבן,״. כאילו אני אדם שהיא מכירה.
- Good evening, Gorvan. ¦ ערב טוב, גורבן. =salt:asked
  impressed: …Good evening[, {you}]. Thank you. That was kind. ¦ …ערב טוב[, {you}]. תודה. זה היה יפה.
- I’ll tell the others. ¦ אגיד לאחרים. =salt:tell
  title_patient: Please do not. I would rather they came to it themselves. ¦ עדיף שלא. אני מעדיף שיגיעו לזה לבד.
* Nine thousand men called him “Lord”. Her letters simply began “Gorvan,”. ¦ תשעת אלפים איש קראו לו ״לורד״. המכתבים שלה התחילו פשוט ב״גורבן,״.

@topic gorvan_after story
? after:gorvan_s6
> Do you think of her when you play a King? ¦ אתה חושב עליה כשאתה משחק מלך?
pleasant: Every time. She would have been unbearably pleased about it. ¦ בכל פעם. היא הייתה מרוצה מזה עד בלתי נסבל.

@topic gorvan_linnet story
? after:veyra_s5
> Do you remember a village called Underhay? ¦ אתה זוכר כפר בשם אנדרהיי?
reminiscing: With the bridge. Yes. I stopped there some twenty years ago, to water the horses. ¦ עם הגשר. כן. עצרתי שם לפני כעשרים שנה, כדי להשקות את הסוסים.
curious: There were two girls on the wall. The little one was writing things down. The elder was trying to whistle, and could not. She told me her name. Linnet. ¦ ישבו שם שתי ילדות על החומה. הקטנה רשמה דברים. הגדולה ניסתה לשרוק ולא הצליחה. היא אמרה לי את שמה. לינט.
- The little one was Veyra. ¦ הקטנה הייתה ויירה.
  silent_down: …Yes. I see it now. I have sat beside her all this time. ¦ …כן. עכשיו אני רואה את זה. כל הזמן הזה ישבתי לידה.
  attentive: Does she not know? Then please, go and tell her. ¦ היא לא יודעת? אז בבקשה, כדאי ללכת לספר לה.
- Nobody else remembers her. ¦ חוץ ממך אף אחד לא זוכר אותה.
  silent_narrow: Nobody at all? Then someone saw to it. …Please tell Veyra. She should not have to wait any longer. ¦ אף אחד? אז מישהו דאג לזה. …בבקשה, שוויירה תדע. היא לא צריכה לחכות עוד.
* He remembers two girls on a wall in Underhay. The elder was Linnet. She couldn’t whistle. ¦ הוא זוכר שתי ילדות על חומה באנדרהיי. הגדולה הייתה לינט. היא לא ידעה לשרוק.

@topic gorvan_bramm
> What do you think of Bramm? ¦ מה אתה חושב על בראם?
pleasant: He shouts at me most evenings, and he has never once been afraid of me. I am very fond of him. ¦ הוא צועק עליי כמעט כל ערב, ומעולם לא פחד ממני. אני מחבב אותו מאוד.
@topic gorvan_hunter
> Does the Bounty Hunter worry you? ¦ צייד הראשים מדאיג אותך?
certainty: No. I saw him once, many years ago, from the top of a hill. I have thought well of him ever since. ¦ לא. ראיתי אותו פעם, לפני שנים רבות, מראש גבעה. מאז אני מעריך אותו.
- What was he doing? ¦ מה הוא עשה שם? =light:asked
  retreat: That is for him to tell you. ¦ את זה הוא צריך לספר.
@topic gorvan_edrin
> You sit with Edrin a lot. ¦ אתה יושב הרבה עם אדרין.
sympathetic: He is good company. And he never asks me what it is like, which is rarer than you would think. ¦ הוא חברה טובה. והוא אף פעם לא שואל אותי איך זה, וזה נדיר יותר ממה שנדמה.

@match gorvan_m_won
? won
sincere_nod: You beat me last time, and it was well done. I was rather hoping to win that one. ¦ ניצחת אותי בפעם הקודמת, וכהלכה. דווקא קיוויתי לנצח בו.
- You’ll have another chance. ¦ תהיה לך עוד הזדמנות.
  impressed: I shall take it. Thank you for not being smug about it. ¦ ואנצל אותה. תודה שלא התרברבת.
- It was closer than it felt. ¦ זה היה קרוב יותר ממה שזה הרגיש.
  pleasant: You are being polite. I recognise the technique. ¦ זה מתוך נימוס. אני מזהה את השיטה.
@match gorvan_m_lost
? lost
pleasant: You made me work for it. I had not expected to enjoy it so much. ¦ לא היה לי קל מולך. לא ציפיתי ליהנות מזה כל כך.
- Any advice? ¦ יש לך עצה?
  certainty: Be patient with your Kings. It is the mistake I make most often myself. ¦ להיות סבלניים עם המלכים. זאת הטעות שגם אני עושה הכי הרבה.
- I’ll beat you next time. ¦ בפעם הבאה אנצח אותך.
  dry_amusement: I hope so. It would do me good. ¦ אני מקווה. זה יעשה לי טוב.

@quiet gorvan_q1
pleasant: It is good to sit with someone and not have to entertain them. ¦ נעים לשבת עם מישהו בלי שצריך לבדר אותו.
@quiet gorvan_q2
reminiscing: That moth has been at the same candle all evening. I am beginning to worry about it. ¦ העש הזה מסתובב סביב אותו נר כל הערב. אני מתחיל לדאוג לו.
@quiet gorvan_q3
attentive: I like this hour. Everyone has stopped trying to impress each other. ¦ אני אוהב את השעה הזאת. כולם כבר הפסיקו לנסות להרשים.
@bye gorvan_b1
pleasant: Good night. Mind the step, it is loose. ¦ לילה טוב. להיזהר מהמדרגה, היא רופפת.
@bye gorvan_b2
formal: Until another evening, then. I enjoyed this. ¦ אז עד ערב אחר. נהניתי.

@rep cursebringer
dry_amusement: The Cursebringer. I have had worse names, and earned them. I would not worry. ¦ ״קללה מהלכת״. לי קראו בשמות גרועים מזה, ובצדק. אין סיבה לדאוג.
@rep unbroken
sympathetic: “The Unbroken.” Enjoy it. And do not mind too much when it ends. ¦ ״בלי סדק״. כדאי ליהנות מזה. ולא להצטער יותר מדי כשזה ייגמר.
@rep generous
sincere_nod: The Generous. I served several great men. Nobody ever called them that. ¦ ״הסיבוב עליי״. שירתתי כמה אנשים גדולים. אף אחד לא אמר עליהם דבר כזה.
@rep wanderer
reminiscing: The Wanderer. I used to travel a great deal. It is pleasant to have somewhere to come back to. ¦ ״רוח דרכים״. פעם גם אני נסעתי הרבה. טוב שיש לאן לחזור.
@rep problem
dry_amusement: “Bramm’s Problem.” He asked me how to beat you. I suggested practice. He was very offended. ¦ ״הבעיה של בראם״. הוא שאל אותי איך מנצחים אותך. הצעתי להתאמן. הוא נעלב מאוד.
@rep patient
impressed: The Patient One. I have known generals who never learned that. ¦ ״סבלנות של אבן״. הכרתי גנרלים שלא למדו את זה אף פעם.
@rep cork
pleasant: The Cork. I have often counted you out too early. It is embarrassing. ¦ ״הפקק״. כבר ספדתי לסיכויים שלך יותר מפעם אחת. זה מביך.
@rep ear
attentive: The Good Ear. I have told you things I had not said aloud in years. I do not regret it. ¦ ״אוזן טובה״. סיפרתי לך דברים שלא אמרתי בקול כבר שנים. אני לא מתחרט.

@slip gorvan_sw1 won
- Thank you for the game, Gorvan. ¦ תודה על המשחק, גורבן.
  sincere_nod: Thank you. And thank you for calling me Gorvan. ¦ תודה. ותודה שקראת לי גורבן.
- Not bad, was it? ¦ לא רע, נכון?
  dry_amusement: Not bad at all. I should like to see it again, from the other side. ¦ בכלל לא רע. אשמח לראות את זה שוב, מהצד השני.
- Were you letting me win? ¦ נתת לי לנצח?
  certainty: No. I am polite, but I am not that polite. ¦ לא. אני מנומס, אבל לא עד כדי כך.
@slip gorvan_sw2 won
- Good night, my lord. ¦ לילה טוב, אדוני הלורד.
  title_firm: You won, so I shall let that pass. Gorvan, please. ¦ ניצחת, אז הפעם אעבור על זה בשתיקה. גורבן, בבקשה.
- Can I get you a glass of something? ¦ להביא לך כוס של משהו?
  pleasant: A glass of the Reserve, if you are offering. Thank you. ¦ כוס יין הארגמן, אם זאת הצעה. תודה.
- I’ll remember this one. ¦ את המשחק הזה לא אשכח.
  sincere_nod: So will I. It was a good evening. ¦ גם אני אזכור. זה היה ערב טוב.
@slip gorvan_sl1 lost
- I thought I had you. ¦ חשבתי שזה כבר אצלי.
  dry_amusement: So did I, for a while. ¦ גם אני, לרגע.
- Well played. ¦ שיחקת יפה.
  approval: Thank you. You made it difficult. ¦ תודה. לא היה קל מולך.
- Next time. ¦ בפעם הבאה.
  certainty: I look forward to it. ¦ אני כבר מחכה.
`;
