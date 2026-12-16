// Hedda. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello hedda_h_first
? sittings<2
welcoming: You want to talk? To me? Pull up the good stool. The right one. ¦ רוצים לדבר? איתי? לקחת את הכיסא הטוב. הימני.
@hello hedda_h_any
neutral: Go on. I can dry cups and listen. It’s most of the job. ¦ קדימה. אני יודעת לנגב כוסות ולהקשיב. זה רוב העבודה.
@hello hedda_h_any2
skeptical: You’ve got a question on your face. It’s in the way of the cups. ¦ יש לכם שאלה על הפנים. היא מסתירה את הכוסות.
@hello hedda_h_usual w=2 rest=5
? favourite
welcoming: {drink}, and something to lean on. I know. Talk. ¦ {drink}, ומשהו להישען עליו. אני יודעת. לדבר.
@hello hedda_h_away w=3
? away
amused: Look at that. I’d only just let someone else use your cup. ¦ תראו מה זה. רק עכשיו נתתי למישהו אחר להשתמש בכוס שלכם.
@hello hedda_h_end w=3 rest=12
? heard:hedda_s6
laughing: Sit. I’ve got one card in my apron and I’m not telling you which. ¦ לשבת. יש לי קלף אחד בסינר, ואני לא מגלה איזה.

@topic hedda_about
> How did you end up with a tavern? ¦ איך הגעת לפונדק הזה?
amused: I came in to ask a question, and there was a hole in the roof and a man sitting under it. ¦ נכנסתי לשאול שאלה, והיה חור בגג ואיש אחד שישב מתחתיו.
neutral: Nobody else was going to fix it. So I bought it. Then it rained. ¦ אף אחד אחר לא התכוון לתקן. אז קניתי. ואז ירד גשם.
- What was the question? ¦ מה הייתה השאלה? =question:asked
  skeptical: You’re quick. It wasn’t about the price of ale. ¦ מהירים אתם. היא לא הייתה על מחיר הבירה.
- Was the man Edrin? ¦ האיש הזה היה אדרין?
  laughing: With the rain going straight in his mug. He said it was “filling up nicely”. ¦ עם הגשם ישר לתוך הכוס. הוא אמר שהיא ״מתמלאת יפה״.
* She came in to ask a question. There was a hole in the roof and a man sitting under it. ¦ היא נכנסה לשאול שאלה. היה חור בגג, ואיש אחד ישב מתחתיו.

@topic hedda_cards
? heard:hedda_about
> Why do you never play? ¦ למה את אף פעם לא משחקת?
neutral: I wash them, I count them, I put them to bed. Somebody has to be on the cards’ side. ¦ אני מנקה אותם, סופרת אותם, משכיבה אותם לישון. מישהו צריך להיות בצד של הקלפים.
- That’s not a reason. ¦ זאת לא סיבה. =play:pushed
  concerned: No. It isn’t. They’re old, and the paint’s thin, and I can’t get more. There. ¦ לא. באמת לא. הם ישנים, הצבע דק, ואי אפשר להשיג חדשים. זהו.
- Are you any good? ¦ את שחקנית טובה?
  laughing: I’m TERRIBLE. My aunt gave up on me when I was seven. ¦ אני נוראית. דודה שלי ויתרה עליי כשהייתי בת שבע.
* She never plays. The deck is old, the paint is thin, and there is no more of it. ¦ היא אף פעם לא משחקת. החפיסה ישנה, הצבע דק, ואין מאיפה להביא עוד.

@topic hedda_tobb story
? heard:bramm_s2
> Was Bramm always the champion here? ¦ בראם תמיד היה האלוף כאן?
laughing: BRAMM? He carried my barrels. He lost every night for two years. I used to let him off the mug. ¦ בראם?! הוא סחב לי חביות. שנתיים הוא הפסיד כל ערב. הייתי מוותרת לו על הכוס.
neutral: Tobb was champion. Little cooper, filthy mouth. He took Bramm on like you’d take on a stray. Died six years back, at the end of winter. ¦ האלוף היה טוֹבּ. חבתן קטן, פה מלוכלך. הוא אימץ את בראם כמו שמאמצים כלב רחוב. מת לפני שש שנים, בסוף החורף.
concerned: Bramm sat in that wobbly chair a week. Then he got up and started shouting, and he hasn’t stopped. I’ve never asked him to. ¦ בראם ישב שבוע בכיסא המתנדנד. אחר כך קם והתחיל לצעוק, ומאז לא הפסיק. אף פעם לא ביקשתי ממנו.
- Should I not mention it? ¦ עדיף לא להזכיר את זה?
  welcoming: Mention it. Just don’t be gentle. He can’t stand gentle. ¦ דווקא להזכיר. רק לא בעדינות. הוא לא סובל עדינות.
- So the chair was Tobb’s. ¦ אז הכיסא היה של טוֹבּ.
  neutral: I’ve been handed the price of a new one nine times. By people who meant well. I put it in the roof. ¦ כבר תשע פעמים הציעו לי כסף לכיסא חדש. אנשים עם כוונות טובות. השקעתי את זה בגג.
* Before Bramm the champion was Tobb, who took him on like a stray. ¦ לפני בראם האלוף היה טוֹבּ. הוא אימץ אותו כמו כלב רחוב.

@topic hedda_horn story
? after:ragna_s4
> What about the horn on the third shelf? ¦ מה הסיפור של הקרן במדף השלישי?
skeptical: She’s told you, has she? Three winters I’ve been trying to give that thing away. ¦ היא סיפרה לכם, אה? שלושה חורפים אני מנסה להיפטר מהדבר הזה.
neutral: Tall lad brought it in. Asked for a pair of boots. I told him it was worth a hundred pairs. He said, “Boots will do. Is it always this loud in here?” ¦ בחור גבוה הביא אותה. ביקש זוג מגפיים. אמרתי לו שהיא שווה מאה זוגות. הוא אמר: ״מספיק לי זוג אחד. תמיד כל כך רועש פה?״
welcoming: Then he said, “If my sister comes for it, is she eating?” Not “ask her if”. Just that. Then he went. ¦ ואז הוא אמר: ״אם אחותי תבוא לחפש אותה, היא אוכלת?״ לא ״תשאלי אותה אם״. רק זה. והלך.
- Why didn’t you tell Ragna? ¦ למה לא סיפרת לראגנה?
  concerned: She came in swinging. Then it was a month. Then it was a year. You know how a thing gets heavier the longer you hold it? You tell her. ¦ היא נכנסה בצעקות. אחר כך עבר חודש. אחר כך שנה. מכירים את זה שדבר נהיה כבד יותר ככל שמחזיקים אותו? ספרו לה אתם.
- You could play her for it. ¦ את יכולה לשחק איתה עליה.
  laughing: I’d lose on purpose, and she’d KNOW, and then I’d have no tables left. ¦ הייתי מפסידה בכוונה, והיא הייתה יודעת, ולא היו נשארים לי שולחנות.
* Torvi swapped the horn for a pair of boots and asked if it was always this loud in here. ¦ טורבי החליף את הקרן בזוג מגפיים, ושאל אם תמיד כל כך רועש פה.

@topic hedda_s3 story
? heard:gorvan_s3 heard:hedda_cards
> Your aunt is on the King card. ¦ דודה שלך מצוירת על קלף המלך.
neutral: Her crown is. She wouldn’t paint her face. She said the crown did all the work anyway. ¦ הכתר שלה. את הפנים היא לא הסכימה לצייר. היא אמרה שהכתר עושה את כל העבודה בלאו הכי.
amused: Maren. Queen of a very small wall. She taught me “snap” and how to swear in four houses. ¦ מארן. מלכה של חומה קטנה מאוד. היא לימדה אותי לשחק מלחמה, ולקלל בארבעה בתים.
- You came here looking for her. ¦ באת לכאן לחפש אותה. =aunt:asked
  concerned: That was the question. Edrin said, “She’ll be back in a moment.” He was so sure. I thought: I’ll wait with him, then. Till the rain stops. ¦ זאת הייתה השאלה. אדרין אמר: ״היא תכף חוזרת.״ הוא היה כל כך בטוח. חשבתי: אז אני אחכה איתו. עד שהגשם ייפסק.
- What happened to the crown? ¦ מה קרה לכתר? =crown:asked
  laughing: Where d’you think Moonwater comes from? Same well. She dropped it in on her way past. I charge extra. ¦ מאיפה לדעתכם מגיעים מי הירח? מאותה הבאר. היא זרקה אותו פנימה בדרך. אני גובה על זה תוספת.
* Queen Maren was her aunt. The crown is at the bottom of the well the Moonwater comes from. ¦ המלכה מארן הייתה דודה שלה. הכתר בתחתית הבאר שממנה שואבים את מי הירח.

@topic hedda_letter story
? after:hedda_s3 heard:edrin_s3
> Does Edrin know she isn’t coming back? ¦ אדרין יודע שהיא לא תחזור?
concerned: Come round this side. Dry something. ¦ לבוא לצד הזה של הדלפק. לנגב משהו.
neutral: I had a letter. Nineteen years ago. She kept an inn, up north, and bees. She died in her own bed with flour on her hands. ¦ קיבלתי מכתב. לפני תשע־עשרה שנה. הייתה לה אכסניה בצפון, וכוורות. היא מתה במיטה שלה, עם קמח על הידיים.
concerned: I was going to tell him that evening. He’d saved her a biscuit. ¦ התכוונתי לספר לו באותו ערב. הוא שמר לה ביסקוויט.
- You’ve carried that for nineteen years. ¦ את סוחבת את זה תשע־עשרה שנה. =letter:kind
  skeptical: It’s a small letter. …Mind that one, it’s chipped. ¦ זה מכתב קטן. …להיזהר עם הכוס הזאת, היא סדוקה.
- He deserves to know. ¦ מגיע לו לדעת. =letter:truth
  concerned: He does. He deserves a lot of things. I keep his drink coming, and I don’t look at the door. That’s what I’ve got. ¦ נכון. מגיעים לו הרבה דברים. אני דואגת שיהיה לו משקה, ולא מסתכלת על הדלת. זה מה שיש לי.
* Nineteen years ago a letter came. Maren kept an inn and bees in the north, and died in her own bed. Hedda never told Edrin. ¦ לפני תשע־עשרה שנה הגיע מכתב. למארן הייתה אכסניה וכוורות בצפון, והיא מתה במיטה שלה. הֶדָה לא סיפרה לאדרין.

@topic hedda_s5_told story slot=hedda_s5
? after:edrin_s5 said:maren=tell
> Hedda. Edrin knows. ¦ הֶדָה. אדרין יודע.
concerned: Knows what. ¦ יודע מה.
neutral: …How long? ¦ …כמה זמן?
- Years. Since the honey stopped. ¦ שנים. מאז שהדבש הפסיק להגיע.
  laughing: The HONEY. I told him the bees were on strike! He said, “Good for them!” ¦ הדבש! אמרתי לו שהדבורים שובתות! הוא אמר: ״כל הכבוד להן!״
- He didn’t want you to worry. ¦ הוא לא רצה שתדאגי.
  concerned: That man. That silly, kind… Give me that cloth. No, the dry one. ¦ האיש הזה. האיש הטיפש והטוב… לתת לי את המטלית. לא, את היבשה.
~
welcoming: Nineteen years we’ve both been tiptoeing round the same chair. ¦ תשע־עשרה שנה שנינו הולכים על קצות האצבעות מסביב לאותו כיסא.
* You told her. They had both been tiptoeing round the same chair. ¦ סיפרתם לה. שניהם הלכו על קצות האצבעות מסביב לאותו כיסא.

@topic hedda_s5_kept story slot=hedda_s5
? after:edrin_s5 !said:maren=tell
> How has Edrin been lately? ¦ מה שלום אדרין בזמן האחרון?
skeptical: Funny you ask. I said “mind the draught, in case she comes”, and he said, “Who, dear?” And then he patted my hand. ¦ מצחיק ששאלתם. אמרתי לו ״תיזהר מהרוח, למקרה שהיא תבוא״, והוא אמר: ״מי, יקירתי?״ ואז טפח לי על היד.
concerned: He knows, doesn’t he? No. Don’t tell me. I can see you not telling me. ¦ הוא יודע, נכון? לא. לא לספר לי. אני רואה איך אתם לא מספרים לי.
- I promised. ¦ הבטחתי.
  welcoming: Good. Keep it. I’d think less of you. …Oh, that silly, kind man. ¦ טוב. אז לקיים. …אוי, האיש הטיפש והטוב הזה.
- … ¦ …
  laughing: That’s the loudest nothing I ever heard. ¦ זה השקט הכי רועש ששמעתי בחיים.
* You kept his secret, and she worked it out from how hard you were keeping it. ¦ שמרתם את הסוד שלו, והיא הבינה לבד, מרוב שהתאמצתם לשמור.

@topic hedda_s6 story
? after:hedda_s5
> Have you two talked? ¦ דיברתם?
welcoming: We had a drink. Both of us. To the bottom. He told me about a duck. ¦ שתינו כוס. שנינו. עד הסוף. הוא סיפר לי על ברווז.
amused: Then he put the deck in front of me and said, “She’d be furious you never played.” ¦ ואז הוא שם לפניי את החפיסה ואמר: ״היא הייתה רותחת על זה שאף פעם לא שיחקת.״
- Did you play? ¦ ושיחקת? =hand:asked
  laughing: One hand. I lost. I lost so badly that Bramm came over to WATCH. ¦ יד אחת. הפסדתי. הפסדתי כל כך גרוע שבראם בא להסתכל.
- And the paint? ¦ ומה עם הצבע? =paint:asked
  neutral: Came off a bit on my thumb. Gold. I’ve not washed it yet. ¦ ירד קצת על האגודל שלי. זהב. עוד לא שטפתי.
* She played one hand. She lost so badly that Bramm came over to watch. ¦ היא שיחקה יד אחת. היא הפסידה כל כך גרוע שבראם בא להסתכל.

@topic hedda_after story
? after:hedda_s6
> Will you play again? ¦ תשחקי שוב?
skeptical: With you? I own the tavern. I can’t be seen losing it. …Ask me when it’s raining. ¦ איתכם? הפונדק שלי. אסור שיראו אותי מפסידה אותו. …לשאול אותי כשיירד גשם.

@topic hedda_gorvan
? cards:0 heard:gorvan_about
> Is it true Gorvan pays in old coins? ¦ נכון שגורבן משלם במטבעות ישנים?
amused: Some king with a beard. I had one looked at. It’s worth more than the cellar. I put it back in his change, and he put it back on the bar. We’ve been doing that for years. ¦ איזה מלך עם זקן. נתתי לבדוק אחד. הוא שווה יותר מהמרתף. החזרתי לו אותו בעודף, והוא החזיר אותו לדלפק. ככה כבר שנים.
@topic hedda_hunter
? heard:hunter_about
> What do you know about the Bounty Hunter? ¦ מה את יודעת על צייד הראשים?
neutral: He takes it black, he tips, and he sits where he can see both doors. I don’t want to know more. If I knew more, I’d have to have an opinion. ¦ שותה שחור, משאיר טיפ, ויושב איפה שרואים את שתי הדלתות. אני לא רוצה לדעת יותר. אם אדע יותר, אצטרך שתהיה לי דעה.
@topic hedda_veyra
? heard:veyra_about
> Does Veyra ever pay? ¦ ויירה משלמת אי פעם?
laughing: In facts! Last week it was “your third candle is inferior”. I’ve a whole drawer of them. ¦ בעובדות! בשבוע שעבר זה היה ״הנר השלישי שלך נחות״. יש לי כבר מגירה מלאה.

@match hedda_m_won
? won:any
amused: I heard. Everybody heard. {rival} stood at the bar and forgot to order anything. ¦ שמעתי. כולם שמעו. {rival} בדלפק, ובלי להזמין כלום. מרוב מחשבות.
@match hedda_m_lost
? lost:any
welcoming: First I got {rival}’s version. Then I got the one where you nearly had it. I liked that better. ¦ קודם שמעתי את הגרסה של {rival}. אחר כך שמעתי גם את הגרסה שבה כמעט ניצחתם. היא מצאה חן בעיניי יותר.

@quiet hedda_q1
neutral: Here. Hold this. …No reason. People like holding a warm cup. ¦ הנה. להחזיק את זה. …סתם. אנשים אוהבים להחזיק כוס חמה.
@quiet hedda_q2
amused: Listen to them. If I put it on a sign nobody would come. ¦ תקשיבו להם. אם הייתי כותבת את זה על שלט, אף אחד לא היה בא.
@quiet hedda_q3
welcoming: You’re all right, you know. You put the stool back. ¦ אתם בסדר, אתם יודעים. אתם מחזירים את הכיסא למקום.
@bye hedda_b1
neutral: Go on, then. Coat. It’s cold. ¦ אז ללכת. מעיל. קר בחוץ.
@bye hedda_b2
welcoming: Door sticks. Shoulder, not hand. ¦ הדלת נתקעת. עם הכתף, לא עם היד.

@rep cursebringer
amused: You know what they’ve started calling you? The Cursebringer. Edrin wanted to know if it comes with a hat. ¦ יודעים איך התחילו לקרוא לכם? קללה מהלכת. אדרין שאל אם זה בא עם כובע.
@rep unbroken
skeptical: They’re calling you the Unbroken. Don’t let it near the crockery. ¦ קוראים לכם ״בלי סדק״. עם הכלים שלי זה לא היה מחזיק מעמד.
@rep generous
welcoming: You’ve got a name now. The Generous. Somebody said it and three people lifted their cups. Your cups. ¦ יש לכם כבר כינוי. ״הסיבוב עליי״. מישהו אמר אותו, ושלושה אנשים הרימו כוס. כוסות שלכם.
@rep wanderer
neutral: They call you the Wanderer. I said no, a wanderer doesn’t know which cup is theirs. ¦ קוראים לכם ״רוח דרכים״. אמרתי שלא, רוח לא יודעת איזו כוס שלה.
@rep problem
laughing: Oh, you’ve got a name. “Bramm’s Problem.” It was Ragna. She’s so proud. ¦ אה, יש לכם כינוי. ״הבעיה של בראם״. זאת ראגנה. היא כל כך גאה.
@rep patient
amused: They call you the Patient One. I’ve had candles give up before you did. ¦ קוראים לכם ״סבלנות של אבן״. היו לי נרות שוויתרו לפניכם.
@rep cork
laughing: The Cork! That’s Edrin’s. Because you keep coming up. I told him it’s a compliment. He said, “Is it?” ¦ ״הפקק״! זה של אדרין. כי אתם תמיד צפים בחזרה. אמרתי לו שזאת מחמאה. הוא אמר: ״באמת?״
@rep ear
welcoming: Know what they say about you? “The Good Ear.” There’s people here who talk to nobody, and they talk to you. ¦ יודעים מה אומרים עליכם? ״אוזן טובה״. יש פה אנשים שלא מדברים עם אף אחד, ואיתכם הם מדברים.
`;
