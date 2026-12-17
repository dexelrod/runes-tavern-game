// Hedda. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello hedda_h_first
? sittings<2
welcoming: You want to talk to me? Good. Most people only want the bar. Take that stool, it’s the steady one. ¦ רוצים לדבר דווקא איתי? יופי. רוב האנשים באים רק בשביל הבר. הכיסא הזה יציב.
@hello hedda_h_any
neutral: Go on. I can dry cups and listen at the same time. ¦ אני מקשיבה. אפשר לנגב כוסות ולהקשיב באותו זמן.
@hello hedda_h_any2
skeptical: You look like you want to ask me something. ¦ נראה לי שיש לך שאלה בשבילי.
@hello hedda_h_usual w=2 rest=5
? favourite
welcoming: {drink}, isn’t it? Sit down, I’ve got a minute. ¦ {drink}, נכון? יש מקום, ויש לי רגע פנוי.
@hello hedda_h_away w=3
? away
amused: There you are. I was starting to think you’d found a better tavern. ¦ הנה, חזרת. כבר חשבתי שמצאת פונדק טוב יותר.
@hello hedda_h_cup w=4 rest=10
? away name
welcoming: I kept your cup, {you}. ¦ שמרתי לך את הכוס, {you}.
- You keep everyone’s cup. ¦ את שומרת את הכוסות של כולם.
  amused: Not on the good shelf. ¦ לא על המדף הטוב.
- Thank you. ¦ תודה.
  neutral: It’s a cup. Sit down before I get sentimental. ¦ זאת כוס. כדאי לשבת לפני שאני נהיית רגשנית.
@hello hedda_h_kind w=4 word
? after:bramm_s2 said:beat=kind
amused: Whatever you said to Bramm, it worked. ¦ לא יודעת מה אמרת לבראם, אבל זה עבד.
- How can you tell? ¦ איך יודעים?
  laughing: He’s only demanded three rematches today. ¦ היום הוא דרש רק שלושה משחקים חוזרים.
- It was nothing. ¦ זה היה כלום.
  skeptical: He’s repeated it to everybody but me. It wasn’t nothing. ¦ הוא חזר על זה באוזני כולם חוץ ממני. זה לא היה כלום.
@hello hedda_h_chair w=4 word
? after:hedda_tobb said:chair=offer
welcoming: You offered to mend Bramm’s chair. He told me, very annoyed, and then he came back and told me again. ¦ הצעת לבראם לתקן לו את הכיסא. הוא סיפר לי את זה, עצבני מאוד, ואז חזר וסיפר לי שוב.
concerned: Everyone offers him a new one. Nobody ever offered to mend that one. ¦ כולם מציעים לו כיסא חדש. אף אחד עוד לא הציע לתקן את הישן.
@hello hedda_h_helmet w=4 word
? after:hunter_push_back
neutral: He mentioned you. ¦ הוא הזכיר אותך.
- The Bounty Hunter? ¦ צייד הראשים?
  welcoming: Not by name. That’s how I knew it mattered. “Somebody said sorry to me,” he said, and then he ordered a second one. ¦ בלי שם. ככה הבנתי שזה חשוב לו. ״מישהו ביקש ממני סליחה,״ הוא אמר, ואז הזמין עוד כוס.
- What did he say? ¦ ומה הוא אמר?
  amused: “Somebody said sorry to me.” That’s a long speech, for him. ¦ ״מישהו ביקש ממני סליחה.״ אצלו זה נאום ארוך.
@hello hedda_h_mouthful w=4 word
? after:hedda_s6 said:last_drink=leave
concerned: There was a mouthful left in Edrin’s mug, and I nearly washed it up. He told me what it was, and whose idea. ¦ נשארה לגימה בכוס של אדרין, וכמעט שטפתי אותה. הוא סיפר לי מה זה, ושזה רעיון שלך.
welcoming: It’s on the good shelf now. She’d have liked you[, {you}]. ¦ עכשיו היא על המדף הטוב. גם היא הייתה מחבבת אותך[, {you}].
@hello hedda_h_rematch w=4 once
? beat:bramm here:bramm
amused: Bramm asked about you. ¦ בראם התעניין בך.
bramm/16_rules_lawyer: I asked if I was still owed a rematch. It’s a different thing. ¦ שאלתי אם עוד מגיע לי משחק חוזר. זה לא אותו דבר.
skeptical: He asked twice. ¦ הוא שאל פעמיים.
@hello hedda_h_noname w=3 once
? regular name !named
amused: They haven’t come up with a nickname for you yet. ¦ עוד לא המציאו לך פה כינוי.
- I’ve already got a name. ¦ כבר יש לי שם.
  laughing: That’s never stopped this room, {you}. ¦ זה אף פעם לא עצר את החבורה הזאת, {you}.
- What’s taking so long? ¦ מה לוקח להם כל כך הרבה זמן?
  skeptical: Bramm made a list. I’ve asked him not to read it out. ¦ בראם הכין רשימה. ביקשתי שלא יקריא אותה.
@hello hedda_h_end w=3 rest=12
? heard:hedda_s6
amused: Sit down. I’m in a good mood, so make the most of it. ¦ יש מקום. אני במצב רוח טוב, אז כדאי לנצל.

@topic hedda_about
> How did you end up with a tavern? ¦ איך הגעת לפונדק הזה?
amused: I came in to ask a question. The place had burned, there was a hole in the roof, and one man was still sitting in it. ¦ נכנסתי לשאול שאלה. המקום היה שרוף, היה חור בגג, ואיש אחד עוד ישב בפנים.
neutral: Somebody had to fix the roof. So I bought it. I only meant to stay a year. ¦ מישהו היה צריך לתקן את הגג. אז קניתי. התכוונתי להישאר שנה.
- What was the question? ¦ מה הייתה השאלה? =question:asked
  skeptical: I was looking for someone. It’s a longer story than you’ve got drink for. ¦ חיפשתי מישהי. זה סיפור ארוך מדי לכוס אחת.
- Was the man Edrin? ¦ האיש הזה היה אדרין?
  laughing: Yes. It was raining into his mug. He said it was filling up nicely. ¦ כן. הגשם ירד לו ישר לתוך הכוס. הוא אמר שהיא מתמלאת יפה.
* She came in to ask a question, and bought a burned tavern with one man still sitting in it. ¦ היא נכנסה לשאול שאלה, וקנתה פונדק שרוף שאיש אחד עוד ישב בו.

@topic hedda_cards
? heard:hedda_about
> Why do you never play? ¦ למה את אף פעם לא משחקת?
neutral: I run the place. Somebody has to stay out of it. ¦ אני מנהלת את המקום. מישהו צריך להישאר מהצד.
- That’s not a reason. ¦ זאת לא סיבה. =play:pushed
  concerned: No. The cards are old, and the paint’s coming off, and there aren’t any more. I don’t want to be the one who ruins them. ¦ לא. הקלפים ישנים, הצבע מתקלף, ואין מאיפה להביא חדשים. אני לא רוצה להיות זאת שתהרוס אותם.
- Were you any good? ¦ היית טובה בזה?
  amused: No. My aunt tried to teach me. She was very patient for about a week. ¦ לא. דודה שלי ניסתה ללמד אותי. היא הייתה סבלנית מאוד, בערך שבוע.
* She never plays. The deck is old, and she is afraid of wearing it out. ¦ היא אף פעם לא משחקת. החפיסה ישנה, והיא חוששת לשחוק אותה.

@topic hedda_tobb story
? heard:bramm_s2
> Was Bramm always the champion here? ¦ בראם תמיד היה האלוף כאן?
neutral: Bramm? No. He carried my barrels. He lost at cards every night for two years. ¦ בראם? לא. הוא סחב לי חביות. במשך שנתיים הוא הפסיד בקלפים כל ערב.
neutral: The champion was Tobb, a little cooper with a filthy mouth. He taught Bramm everything. He died six years ago, at the end of winter. ¦ האלוף היה טוֹבּ, חבתן קטן עם פה מלוכלך. הוא לימד את בראם הכול. הוא מת לפני שש שנים, בסוף החורף.
concerned: Bramm sat in that wobbly chair for a week and didn’t say a word. Then he started shouting again. I was so relieved I’ve never asked him to stop. ¦ בראם ישב שבוע בכיסא המתנדנד ולא אמר מילה. ואז הוא חזר לצעוק. כל כך הוקל לי שאף פעם לא ביקשתי ממנו להפסיק.
- Should I not mention it? ¦ עדיף לא להזכיר את זה?
  welcoming: You can mention it. Just don’t tiptoe. He hates that. ¦ אפשר להזכיר. רק בלי ללכת על ביצים. הוא שונא את זה.
- So the chair was Tobb’s. ¦ אז הכיסא היה של טוֹבּ.
  neutral: It was. People keep offering me money for a new one. I thank them and leave it where it is. ¦ כן. כל הזמן מציעים לי כסף לכיסא חדש. אני אומרת תודה ומשאירה אותו במקום.
* Before Bramm, the champion was Tobb, who taught him everything. ¦ לפני בראם האלוף היה טוֹבּ, שלימד אותו הכול.

@topic hedda_horn story
? after:ragna_s4
> What about the horn on the third shelf? ¦ מה הסיפור של הקרן במדף השלישי?
skeptical: She told you? I’ve been trying to give it back to her for three winters. ¦ היא סיפרה לך? כבר שלושה חורפים אני מנסה להחזיר לה אותה.
neutral: A tall lad brought it in and asked for a pair of boots. I told him it was worth a hundred pairs. He said, “One will do. Is it always this loud in here?” ¦ בחור גבוה הביא אותה וביקש זוג מגפיים. אמרתי לו שהיא שווה מאה זוגות. הוא אמר: ״מספיק לי אחד. תמיד כל כך רועש פה?״
welcoming: Then, at the door, he asked: “If my sister comes looking for it, is she eating?” And he left. ¦ ואז, כבר בדלת, הוא שאל: ״אם אחותי תבוא לחפש אותה, היא אוכלת?״ והלך.
- Why didn’t you tell Ragna? ¦ למה לא סיפרת לראגנה?
  concerned: She was so angry when she first came in. I thought I’d wait a day. Then it was a month, and then a year. It gets harder. Maybe it would be easier coming from you. ¦ היא נכנסה לפה כל כך כועסת. חשבתי לחכות יום. אחר כך עבר חודש, ואחר כך שנה. זה נהיה קשה יותר. אולי ממך יהיה לה קל יותר לשמוע.
- You could play her for it. ¦ אפשר לשחק איתה על הקרן.
  neutral: I don’t play. And if I lost on purpose, she’d know. ¦ אני לא משחקת. ואם הייתי מפסידה בכוונה, היא הייתה יודעת.
* Torvi swapped the horn for a pair of boots and asked if it was always this loud in here. ¦ טורבי החליף את הקרן בזוג מגפיים, ושאל אם תמיד כל כך רועש פה.

@topic hedda_s3 story
? heard:gorvan_s3 heard:hedda_cards
> Your aunt is on the King card. ¦ דודה שלך מצוירת על קלף המלך.
neutral: Her crown is. She wouldn’t paint her own face. She said people only ever looked at the crown anyway. ¦ הכתר שלה. את הפנים היא לא הסכימה לצייר. היא אמרה שגם ככה כולם מסתכלים רק על הכתר.
amused: Her name was Maren. To everyone else she was a queen. To me she was the aunt who taught me to swear. ¦ קראו לה מארן. בשביל כולם היא הייתה מלכה. בשבילי היא הייתה הדודה שלימדה אותי לקלל.
- You came here looking for her. ¦ באת לכאן לחפש אותה. =aunt:asked
  concerned: I did. Edrin told me she’d be back any moment, and he was so sure of it. So I said I’d wait with him. That was twenty-seven years ago. ¦ נכון. אדרין אמר לי שהיא תחזור בכל רגע, והוא היה כל כך בטוח. אז אמרתי שאחכה איתו. זה היה לפני עשרים ושבע שנה.
- What happened to the crown? ¦ מה קרה לכתר? =crown:asked
  amused: It’s at the bottom of the well. She dropped it in on her way past. That’s where the Moonwater comes from, if you ever wondered. ¦ הוא בתחתית הבאר. היא זרקה אותו פנימה בדרך. משם מגיעים מי הירח, אם זה מעניין אותך.
* Queen Maren was her aunt. The crown is at the bottom of the well the Moonwater comes from. ¦ המלכה מארן הייתה דודה שלה. הכתר בתחתית הבאר שממנה שואבים את מי הירח.

@topic hedda_letter story
? after:hedda_s3 heard:edrin_s3
> Does Edrin know she isn’t coming back? ¦ אדרין יודע שהיא לא תחזור?
concerned: Come round this side for a minute[, {you}]. I don’t want him to hear. ¦ אפשר לבוא רגע לצד הזה של הדלפק[, {you}]? אני לא רוצה שהוא ישמע.
neutral: I had a letter, nineteen years ago. She’d kept an inn up north, and bees. She died in her own bed. They said she was happy. ¦ קיבלתי מכתב, לפני תשע־עשרה שנה. הייתה לה אכסניה בצפון, וכוורות. היא מתה במיטה שלה. כתבו לי שהיא הייתה מאושרת.
concerned: I was going to tell him that evening. Then I saw he’d saved her a biscuit, and I couldn’t. ¦ התכוונתי לספר לו באותו ערב. ואז ראיתי שהוא שמר לה ביסקוויט, ולא הייתי מסוגלת.
- You’ve carried that for nineteen years. ¦ את סוחבת את זה תשע־עשרה שנה. =letter:kind
  skeptical: You get used to it. …No, you don’t, really. ¦ מתרגלים. …האמת שלא.
- He deserves to know. ¦ מגיע לו לדעת. =letter:truth
  concerned: I know he does. I tell myself he’s happier this way. I’m not sure which of us I’m protecting. ¦ אני יודעת. אני אומרת לעצמי שככה טוב לו יותר. אני לא בטוחה על מי מאיתנו אני שומרת.
* Nineteen years ago a letter came. Maren kept an inn and bees in the north, and died in her own bed. Hedda never told Edrin. ¦ לפני תשע־עשרה שנה הגיע מכתב. למארן הייתה אכסניה וכוורות בצפון, והיא מתה במיטה שלה. הֶדָה לא סיפרה לאדרין.

@topic hedda_s5_told story slot=hedda_s5
? after:edrin_s5 said:maren=tell
> Hedda. Edrin knows. ¦ הֶדָה. אדרין יודע.
concerned: Knows what? ¦ יודע מה?
neutral: Oh. …How long? ¦ אה. …כמה זמן?
- Years. Since the honey stopped. ¦ שנים. מאז שהדבש הפסיק להגיע.
  concerned: The honey. I told him the bees had had a bad year. He said, “Poor things.” He knew. He knew the whole time. ¦ הדבש. אמרתי לו שלדבורים הייתה שנה רעה. הוא אמר: ״מסכנות.״ הוא ידע. הוא ידע כל הזמן.
- He didn’t want you to worry. ¦ הוא לא רצה שתדאגי.
  concerned: No. He wouldn’t. That kind, silly man. ¦ לא. ברור שלא. איש טוב וטיפש שכמותו.
~
welcoming: Nineteen years, and we were both keeping the same secret from each other. ¦ תשע־עשרה שנה, ושנינו שמרנו את אותו סוד אחד מהשנייה.
* You told her. She and Edrin had been keeping the same secret from each other. ¦ סיפרת לה. היא ואדרין שמרו את אותו סוד זה מזו.

@topic hedda_s5_kept story slot=hedda_s5
? after:edrin_s5 !said:maren=tell
> How has Edrin been lately? ¦ מה שלום אדרין בזמן האחרון?
skeptical: It’s funny you ask. I said to him, “We’ll keep her seat by the fire, then,” and he just patted my hand. He didn’t say anything. ¦ מצחיק ששאלת. אמרתי לו, ״אז נשמור לה את המקום ליד האש,״ והוא רק טפח לי על היד. הוא לא אמר כלום.
concerned: He knows, doesn’t he? No, don’t answer. I can see it on your face. ¦ הוא יודע, נכון? לא, לא לענות. כבר הבנתי לבד.
- I promised. ¦ הבטחתי.
  welcoming: Then keep your promise. I’d rather you did. …All these years. ¦ אז צריך לקיים. אני מעדיפה ככה. …כל השנים האלה.
- … ¦ …
  concerned: All right. You didn’t tell me anything. …All these years. ¦ בסדר. לא אמרת לי כלום. …כל השנים האלה.
* You kept his secret. She worked it out by herself. ¦ שמרת את הסוד שלו. היא הבינה לבד.

@topic hedda_s6 story
? after:hedda_s5
> Have you two talked? ¦ דיברתם?
welcoming: We had a drink, the two of us, and we finished it. He told me about the crossing. There was a duck. ¦ שתינו כוס, שנינו, עד הסוף. הוא סיפר לי על ההפלגה. היה שם ברווז.
amused: Then he put the deck in front of me and said, “She’d be annoyed that you never played.” ¦ ואז הוא שם לפניי את החפיסה ואמר: ״היא הייתה מתרגזת על זה שאף פעם לא שיחקת.״
- Did you play? ¦ ושיחקת? =hand:asked
  laughing: One hand. I lost, badly. Bramm came over to watch, and he was very nice about it. It was awful. ¦ יד אחת. הפסדתי, ובגדול. בראם בא להסתכל, והוא היה נחמד מאוד. זה היה נורא.
- And the paint? ¦ ומה עם הצבע? =paint:asked
  neutral: A bit of the gold came off on my thumb. I thought I’d mind. I didn’t. ¦ קצת מהזהב ירד לי על האגודל. חשבתי שזה יפריע לי. זה לא הפריע.
* She played one hand and lost. Bramm was very nice about it. ¦ היא שיחקה יד אחת והפסידה. בראם היה נחמד מאוד.

@topic hedda_after story
? after:hedda_s6
> Will you play again? ¦ יש סיכוי שתשחקי שוב?
skeptical: With you? Maybe. On a night when nobody’s here to see it. ¦ מולך? אולי. בערב שבו אף אחד לא יהיה פה לראות.

@topic hedda_gorvan
? cards:0 heard:gorvan_about
> Is it true Gorvan pays in old coins? ¦ נכון שגורבן משלם במטבעות ישנים?
amused: It is. One of them is worth more than my cellar. I put it back in his change, and he leaves it on the bar again. It’s been going on for years. ¦ נכון. אחד מהם שווה יותר מכל המרתף. החזרתי לו אותו בעודף, והוא השאיר אותו שוב על הדלפק. ככה כבר שנים.
@topic hedda_hunter
? heard:hunter_about
> What do you know about the Bounty Hunter? ¦ מה את יודעת על צייד הראשים?
neutral: He drinks his Hearthbrew black, he tips well, and he’s never caused trouble. I don’t ask about the rest. ¦ הוא שותה שחור, משאיר טיפ יפה, ואף פעם לא עשה צרות. על השאר אני לא שואלת.
@topic hedda_veyra
? heard:veyra_about
> Does Veyra ever pay? ¦ ויירה משלמת אי פעם?
laughing: When she remembers. Last week she paid me twice, because she’d been reading. I put it towards next week. ¦ כשהיא זוכרת. בשבוע שעבר היא שילמה פעמיים, כי היא קראה תוך כדי. רשמתי לה לשבוע הבא.

@match hedda_m_won
? won:any
amused: I heard you won. I heard it from {rival}, too, only it took longer and there were reasons. ¦ שמעתי שניצחת. גם מהצד של {rival} שמעתי, רק שזה לקח יותר זמן והיו בזה תירוצים.
@match hedda_m_lost
? lost:any
welcoming: I heard. {rival} told me. It’s one game. You’ll have others. ¦ שמעתי על זה, על הניצחון של {rival}. זה משחק אחד. יהיו עוד.

@quiet hedda_q1
neutral: Stay as long as you like. I’ve got cups to do. ¦ אפשר להישאר כמה שרוצים. יש לי כוסות לנגב.
@quiet hedda_q2
amused: Listen to them. They complain about each other all day, and every night they sit at the same table. ¦ איזה רעש הם עושים. כל היום מתלוננים זה על זה, וכל ערב יושבים באותו שולחן.
@quiet hedda_q3
welcoming: It’s nice to have somebody at the bar who isn’t in a hurry. ¦ נעים כשיושב בבר מישהו שלא ממהר.
@bye hedda_b1
neutral: Off you go, then. Put your coat on, it’s cold. ¦ טוב, להתראות. לא לשכוח מעיל, קר בחוץ.
@bye hedda_b2
welcoming: Goodnight. The door sticks, so give it a push. ¦ לילה טוב. הדלת נתקעת, צריך לדחוף.

@rep cursebringer
amused: They’ve started calling you the Cursebringer. Edrin thinks it sounds unfriendly. I told him you’d probably like it. ¦ התחילו לקרוא לך ״קללה מהלכת״. אדרין חושב שזה לא נחמד. אמרתי לו שזה דווקא בטח יצחיק אותך.
@rep unbroken
skeptical: They’re calling you the Unbroken. Ragna wants to be the one who ends it. ¦ קוראים לך ״בלי סדק״. ראגנה רוצה להיות זאת ששוברת את הרצף.
@rep generous
welcoming: You’ve got a nickname. “The Generous.” You’ve earned it, and I’ve got the bills to prove it. ¦ יש לך כינוי. ״הסיבוב עליי״. הוא מגיע לך, ויש לי חשבונות שמוכיחים את זה.
@rep wanderer
neutral: They call you the Wanderer. You go away and you come back. I said that makes you a regular like any other. ¦ קוראים לך ״רוח דרכים״. הולכים, ובסוף חוזרים. אמרתי להם שזה בדיוק מה שעושים אורחים קבועים.
@rep problem
laughing: You’ve got a nickname. “Bramm’s Problem.” Ragna came up with it. He pretends he hasn’t heard. ¦ יש לך כינוי. ״הבעיה של בראם״. ראגנה המציאה אותו. הוא מעמיד פנים שלא שמע.
@rep patient
amused: They call you the Patient One. It’s meant kindly. Mostly. Bramm finds it hard to wait. ¦ קוראים לך ״סבלנות של אבן״. זה נאמר לטובה. בעיקר. לבראם קשה לחכות.
@rep cork
amused: The Cork. That was Edrin’s idea, because you keep coming back up. He was worried you’d be offended. ¦ ״הפקק״. זה רעיון של אדרין, כי שום הפסד לא משאיר אותך למטה. הוא חשש שזה יעליב.
@rep ear
welcoming: They call you “the Good Ear”. Some of the people in here don’t talk to anyone, and they talk to you. ¦ קוראים לך ״אוזן טובה״. יש פה אנשים שלא מדברים עם אף אחד, ואיתך הם מדברים.
`;
