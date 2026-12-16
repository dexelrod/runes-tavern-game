// The Bounty Hunter. No name, and nobody ever describes his face. Format: talk/script.js; truth: WORLD_BIBLE.md.
export default `
@hello hunter_h_first
? !met
fixed_stare: You’re not on a list. Sit. ¦ אתם לא ברשימה. לשבת.
@hello hunter_h_any
neutral: No cards? …Fine. ¦ בלי קלפים? …בסדר.
@hello hunter_h_any2
attention: You walked past twice first. ¦ קודם עברתם פה פעמיים.
@hello hunter_h_won w=2
? won
approval: You. Good game. I don’t say it often. I counted. ¦ אתם. משחק טוב. אני לא אומר את זה הרבה. ספרתי.
@hello hunter_h_late w=2
? late
neutral: Late. Nobody asks questions late. Usually. ¦ מאוחר. בשעה כזאת אף אחד לא שואל שאלות. בדרך כלל.
@hello hunter_h_away w=3
? away
hand_glance: Good. I was about to take the job. ¦ טוב. כמעט לקחתי את העבודה.
@hello hunter_h_end w=3 rest=12
? heard:hunter_s6
rare_amusement: Still looking for him. No luck. ¦ עוד מחפש אותו. אין מזל.

@topic hunter_about
> What’s the work like? ¦ איך העבודה?
neutral: Standing. Rain. Then about a minute of work. ¦ לעמוד. גשם. ואז דקה של עבודה, בערך.
- Do you like it? ¦ אתה נהנה ממנה?
  doubtful: I like when it’s over and nobody’s dead. ¦ אני נהנה כשזה נגמר ואף אחד לא מת.
- Who was the hardest to find? ¦ את מי היה הכי קשה למצוא? =hardest:asked
  fixed_stare: …Still working on that one. ¦ …על ההוא אני עוד עובד.
- Are you ever off duty? ¦ אתה אף פעם לא בתפקיד?
  approval: Now. This is it. You’re in it. ¦ עכשיו. זה זה. אתם באמצע.
* Mostly standing in the rain. He likes it best when nobody’s dead. ¦ רוב הזמן הוא עומד בגשם. הוא מעדיף כשאף אחד לא מת.

@topic hunter_helmet
? heard:hunter_about
> Why don’t you take the helmet off? ¦ למה הקסדה תמיד עליך?
neutral: Draughts. ¦ רוח פרצים.
- Really? ¦ באמת?
  dismissal: No. ¦ לא.
- All right. ¦ בסדר. =helmet:left
  attention: …That’s it? People usually push. ¦ …זהו? אנשים בדרך כלל לוחצים.
- What are you hiding? ¦ מה יש לך להסתיר? =helmet:pushed
  firm_stop: A face. Same as you. You’re just worse at it. ¦ פנים. כמו כולם. אתם פשוט פחות טובים בזה.

@topic hunter_s3 story
? after:hunter_helmet cards:1
> You’ve carried that paper a long time. ¦ אתה סוחב את הנייר הזה המון זמן.
hand_glance: Eleven years. ¦ אחת־עשרה שנה.
card_inspect: “Whoever opened the gate at Corrin. Alive.” Good price. Nobody’s collected. ¦ ״מי שפתח את השער בקורין. בחיים.״ מחיר טוב. אף אחד לא גבה.
- Eleven years for one contract? ¦ אחת־עשרה שנה על חוזה אחד?
  neutral: If I’ve got it, nobody else has. ¦ כל עוד הוא אצלי, הוא לא אצל אף אחד אחר.
- What did he do? ¦ מה הוא עשה? =gate:asked
  fixed_stare: Opened a gate. ¦ פתח שער.
- Have you got a lead? ¦ יש לך כיוון?
  rare_amusement: He’s careful. ¦ הוא זהיר.
* For eleven years he has carried one contract: whoever opened the gate at Corrin. “If I’ve got it, nobody else has.” ¦ אחת־עשרה שנה הוא סוחב חוזה אחד: מי שפתח את השער בקורין. ״כל עוד הוא אצלי, הוא לא אצל אף אחד אחר.״

@topic hunter_s4 story
? after:hunter_s3 heard:gorvan_s4
> The war ended because of that gate. ¦ המלחמה נגמרה בגלל השער הזה.
neutral: So they say. ¦ ככה אומרים.
fixed_stare: Doesn’t matter. He was told to keep it shut. ¦ לא משנה. אמרו לו להשאיר אותו סגור.
- Then he did the right thing. ¦ אז הוא עשה את הדבר הנכון. =gate:right
  attention: … …Maybe. ¦ … …אולי.
- Why would he open it? ¦ למה שיפתח אותו? =gate:why
  resigned: She said please. ¦ היא אמרה ״בבקשה״.
~
doubtful: Four hundred men on that wall. Three years. Nobody’d said please. ¦ ארבע מאות איש על החומה. שלוש שנים. אף אחד לא אמר ״בבקשה״.
* The guard was told to keep the gate shut. “She said please.” ¦ לשומר אמרו להשאיר את השער סגור. ״היא אמרה ׳בבקשה׳.״

@topic hunter_s5 story
? after:hunter_s4 heard:edrin_hunter
> Edrin says you hold a lantern well. ¦ אדרין אומר שאתה יודע להחזיק פנס.
attention: …Edrin. ¦ …אדרין.
resigned: Took him long enough. ¦ לקח לו מספיק זמן.
- It was you. ¦ זה היית אתה. =it:you
  neutral: Nineteen. New boots. I held the light so she’d see the steps. ¦ בן תשע־עשרה. מגפיים חדשים. החזקתי את האור כדי שהיא תראה את המדרגות.
- He isn’t going to tell anyone. ¦ הוא לא יספר לאף אחד. =it:edrin
  doubtful: He told you. …No. He told you I hold a lantern. He’s better at this than I am. ¦ הוא סיפר לכם. …לא. הוא סיפר שאני יודע להחזיק פנס. הוא טוב בזה יותר ממני.
* He was nineteen. He held the light so she’d see the steps. ¦ הוא היה בן תשע־עשרה. הוא החזיק את האור כדי שהיא תראה את המדרגות.

@topic hunter_s6 story
? after:hunter_s5
> What happens to the contract now? ¦ ומה יהיה עם החוזה?
card_inspect: Still good. Somebody’d pay. You could walk out of here rich. ¦ עדיין בתוקף. מישהו ישלם. אתם יכולים לצאת מכאן עשירים.
- What contract? ¦ איזה חוזה? =contract:what
  rare_amusement: …Right. ¦ …נכון.
- Why tell me? ¦ למה לספר לי? =contract:why
  neutral: You left the helmet alone. Or you came back after you didn’t. Either’s rare. ¦ עזבתם את הקסדה. או שלא, וחזרתם בכל זאת. שניהם נדירים.
- Burn it. ¦ תשרוף אותו. =contract:burn
  doubtful: Then they’d print another, and give it to somebody good. ¦ אז ידפיסו חדש, וייתנו אותו למישהו טוב.
~
approval: It’s the only job I never want to finish. ¦ זאת העבודה היחידה שאני לא רוצה לגמור.
* The man he has been hunting for eleven years is himself. It’s the one job he never wants to finish. ¦ האיש שהוא רודף אחריו כבר אחת־עשרה שנה הוא הוא עצמו. זאת העבודה היחידה שהוא לא רוצה לגמור.

@topic hunter_after story
? after:hunter_s6
> Find him yet? ¦ מצאת אותו?
rare_amusement: Saw him this morning. In a bucket. Lost him when I moved. ¦ ראיתי אותו הבוקר. בדלי. ברח לי כשזזתי.

@topic hunter_bramm
> What do you think of Bramm? ¦ מה אתה חושב על בראם?
neutral: Loud. Honest. I’ve never had to look for him. ¦ רועש. ישר. אף פעם לא הייתי צריך לחפש אותו.
@topic hunter_gorvan
> Do you trust Gorvan? ¦ אתה סומך על גורבן?
doubtful: He knows something about me. He’s known for years. Says nothing. Passes the bread. ¦ הוא יודע עליי משהו. כבר שנים. לא אומר כלום. מעביר לחם.
approval: So. Yes. ¦ אז כן.
@topic hunter_hedda
> And Hedda? ¦ והֶדָה?
attention: She puts me where I can see both doors. Never asked. She just did it. ¦ היא מושיבה אותי איפה שרואים את שתי הדלתות. לא ביקשתי. היא פשוט עשתה את זה.

@topic hunter_push_back
? after:hunter_helmet said:helmet=pushed
> I pushed you about the helmet. ¦ לחצתי עליך בעניין הקסדה.
neutral: You did. You also came back and said so. Second part’s the one I remember. ¦ נכון. וגם חזרתם ואמרתם את זה. את החלק השני אני זוכר.

@match hunter_m_won
? won
approval: You knew what I’d do. How? ¦ ידעתם מה אני עומד לעשות. איך?
- You went still. ¦ קפאת במקום.
  hand_glance: …I’m always still. ¦ …אני תמיד קפוא.
  rare_amusement: Stiller. Alright. ¦ יותר מהרגיל. בסדר.
- Guessed. ¦ ניחוש.
  doubtful: Don’t tell people that. ¦ עדיף לא לספר את זה לאנשים.
@match hunter_m_lost
? lost
neutral: You look at the door when your hand’s bad. ¦ אתם מסתכלים על הדלת כשהקלפים גרועים.
- I’ll work on it. ¦ אני אעבוד על זה.
  approval: Good. Look at the fire. Everyone looks at the fire. ¦ טוב. להסתכל על האש. כולם מסתכלים על האש.
- You were watching me? ¦ הסתכלת עליי?
  fixed_stare: I watch everyone. You were more interesting. ¦ אני מסתכל על כולם. אתם הייתם יותר מעניינים.

@quiet hunter_q1
neutral: … …Good. ¦ … …טוב.
@quiet hunter_q2
approval: Quiet. I like quiet. ¦ שקט. אני אוהב שקט.
@quiet hunter_q3
attention: Cook’s burning something. Not our problem. ¦ לטבח נשרף משהו. לא בעיה שלנו.
@bye hunter_b1
dismissal: Left side of the street. ¦ בצד שמאל של הרחוב.
@bye hunter_b2
neutral: I’ll be around. ¦ אני אהיה בסביבה.

@rep cursebringer
card_inspect: Heard. Wouldn’t fit on a poster with the crime as well. ¦ שמעתי. לא ייכנס בכרזה יחד עם הפשע.
@rep unbroken
doubtful: I’ve brought in two called that. ¦ כבר תפסתי שניים עם כינוי כזה.
@rep generous
hand_glance: Careful. People remember a face that pays. ¦ להיזהר. אנשים זוכרים פנים שמשלמות.
@rep wanderer
approval: Hard to find. Best thing anyone can be. ¦ קשה למצוא אתכם. אין מחמאה גדולה מזאת.
@rep problem
rare_amusement: He asked what I’d charge. I said I don’t take jobs I enjoy watching. ¦ הוא שאל כמה אני לוקח. אמרתי שאני לא לוקח עבודות שכיף לי לראות.
@rep patient
approval: That’s the job. That’s all of it. ¦ זאת העבודה. זה הכול.
@rep cork
resigned: I’ve chased people like you. Through rivers. ¦ רדפתי אחרי אנשים כמוכם. בנהרות.
@rep ear
fixed_stare: I know. I’ve been careful. …Not careful enough. ¦ אני יודע. נזהרתי. …לא מספיק.

@slip hunter_sw1 won
- Fair? ¦ הוגן?
  approval: Fair. ¦ הוגן.
- You nearly smiled. ¦ כמעט חייכת.
  fixed_stare: You can’t know that. ¦ אין לכם איך לדעת.
- Rematch? ¦ משחק חוזר?
  neutral: Sit. ¦ לשבת.
@slip hunter_sw2 won
- Going to put me on a list? ¦ להכניס אותי לרשימה?
  rare_amusement: Short one. ¦ רשימה קצרה.
- Nothing personal. ¦ שום דבר אישי.
  hand_glance: That’s my line. ¦ זה משפט שלי.
- Buy you something black? ¦ להזמין אותך למשהו שחור?
  approval: …Yeah. ¦ …כן.
@slip hunter_sl1 lost
- You never blinked. ¦ לא מצמצת אפילו פעם אחת.
  rare_amusement: You’ll never know. ¦ את זה לא תדעו.
- Good hunting. ¦ צַיִד מוצלח.
  approval: Good running. ¦ בריחה מוצלחת.
- Teach me the quiet thing. ¦ תלמד אותי את עניין השקט.
  neutral: … …Like that. ¦ … …ככה.
`;
