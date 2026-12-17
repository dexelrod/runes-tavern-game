// The Bounty Hunter. No name, and nobody ever describes his face. Format: talk/script.js; truth: WORLD_BIBLE.md.
export default `
@hello hunter_h_first
? !met
fixed_stare: I don’t know you. That’s usually a good sign. Sit, if you want. ¦ אנחנו לא מכירים. בדרך כלל זה סימן טוב. אפשר לשבת.
@hello hunter_h_any
neutral: No cards? That’s fine. I don’t mind a quiet evening. ¦ בלי קלפים? בסדר. ערב שקט מתאים לי.
@hello hunter_h_any2
attention: Evening. That chair’s free. ¦ ערב טוב. הכיסא הזה פנוי.
@hello hunter_h_won w=2
? won
approval: You beat me last time. It was a good game. I don’t say that often. ¦ ניצחת אותי בפעם הקודמת. היה משחק טוב. אני לא אומר את זה הרבה.
@hello hunter_h_late w=2
? late
neutral: It’s late. I sleep badly, so I come here. ¦ מאוחר. אני ישן רע, אז אני בא לכאן.
@hello hunter_h_away w=3
? away
hand_glance: You were gone a while. Good to see you in one piece. ¦ לא היית כאן הרבה זמן. טוב שהכול בסדר.
@hello hunter_h_left w=4 rest=8
? walkout
neutral: You left. ¦ הלכת.
- I came back. ¦ חזרתי.
  approval: Good. ¦ טוב.
- Something came up. ¦ קרה משהו.
  attention: I thought so. You don’t have to say what. ¦ חשבתי ככה. לא חייבים לספר מה.
@hello hunter_h_edrin w=4 once
? after:hunter_s5 said:it=edrin
hand_glance: I thanked Edrin. You were right, he was never going to say anything. ¦ הודיתי לאדרין. צדקת, הוא לא היה מספר אף פעם.
approval: He said he couldn’t think what for. Then he moved his mug, so I’d have room to sit. ¦ הוא אמר שהוא לא יודע על מה. ואז הוא הזיז את הכוס שלו, כדי שיהיה לי מקום לשבת.
- What did you talk about? ¦ ועל מה דיברתם?
  rare_amusement: Ducks. ¦ ברווזים.
- I’m glad. ¦ זה משמח אותי.
  neutral: Yes. Me too. ¦ כן. גם אותי.
@hello hunter_h_end w=3 rest=12
? heard:hunter_s6
rare_amusement: Evening. Still looking for him. Still no luck. ¦ ערב טוב. עוד מחפש אותו. עדיין אין מזל.

@topic hunter_about
> What’s the work like? ¦ איך העבודה?
neutral: Waiting, mostly. Usually in the rain. Then it’s all over in a minute. ¦ בעיקר לחכות. בדרך כלל בגשם. ואז הכול נגמר תוך דקה.
- Do you like it? ¦ אתה נהנה ממנה?
  doubtful: I like it when it’s over and nobody got hurt. ¦ אני אוהב כשזה נגמר ואף אחד לא נפגע.
- Who was the hardest to find? ¦ את מי היה הכי קשה למצוא? =hardest:asked
  fixed_stare: One I’m still looking for. It’s a long story. ¦ אחד שאני עוד מחפש. זה סיפור ארוך.
- Are you ever off duty? ¦ אתה אף פעם לא בתפקיד?
  approval: This is it. A chair, a fire, nobody I have to follow. ¦ עכשיו. כיסא, אש, ואף אחד שצריך לעקוב אחריו.
* Mostly he waits in the rain. He likes it best when nobody gets hurt. ¦ רוב הזמן הוא מחכה בגשם. הוא הכי אוהב כשאף אחד לא נפגע.

@topic hunter_helmet
? heard:hunter_about
> Why don’t you take the helmet off? ¦ למה הקסדה תמיד עליך?
neutral: It’s cold in here. ¦ קר פה.
- Really? ¦ באמת?
  dismissal: No. But it’s what I tell people. ¦ לא. אבל זה מה שאני אומר לאנשים.
- All right. ¦ בסדר. =helmet:left
  attention: That’s it? People usually keep asking. Thanks. ¦ זהו? בדרך כלל ממשיכים לשאול. תודה.
- What are you hiding? ¦ מה יש לך להסתיר? =helmet:pushed
  firm_stop: That’s my business. ¦ זה העניין שלי.

@topic hunter_s3 story
? after:hunter_helmet cards:1
> You’ve carried that paper a long time. ¦ אתה סוחב את הנייר הזה המון זמן.
hand_glance: Eleven years now. ¦ כבר אחת־עשרה שנה.
card_inspect: “Whoever opened the gate at Corrin. Alive.” The price is good. Nobody has ever collected it. ¦ ״מי שפתח את השער בקורין. בחיים.״ המחיר טוב. אף אחד עוד לא גבה אותו.
- Eleven years for one contract? ¦ אחת־עשרה שנה על חוזה אחד?
  neutral: While I’ve got it, nobody else can take it. ¦ כל עוד הוא אצלי, אף אחד אחר לא יכול לקחת אותו.
- What did he do? ¦ מה הוא עשה? =gate:asked
  fixed_stare: He opened a gate. Somebody important had wanted it shut. ¦ הוא פתח שער. מישהו חשוב רצה שהוא יישאר סגור.
- Are you close to finding him? ¦ אתה קרוב למצוא אותו?
  rare_amusement: Closer than I’d like. ¦ קרוב יותר ממה שהייתי רוצה.
* For eleven years he has carried one contract: whoever opened the gate at Corrin. While he has it, nobody else can take it. ¦ אחת־עשרה שנה הוא סוחב חוזה אחד: מי שפתח את השער בקורין. כל עוד הוא אצלו, אף אחד אחר לא יכול לקחת אותו.

@topic hunter_s4 story
? after:hunter_s3 heard:gorvan_s4
> The war ended because of that gate. ¦ המלחמה נגמרה בגלל השער הזה.
neutral: That’s what people say. ¦ ככה אומרים.
fixed_stare: He still had orders to keep it shut. People lost everything in that war, and some of them wanted someone to blame. ¦ עדיין הייתה לו פקודה להשאיר אותו סגור. אנשים איבדו הכול במלחמה ההיא, וחלקם רצו שיהיה את מי להאשים.
- Then he did the right thing. ¦ אז הוא עשה את הדבר הנכון. =gate:right
  attention: Maybe. I’d like to think so. ¦ אולי. הייתי רוצה להאמין בזה.
- Why would he open it? ¦ למה שיפתח אותו? =gate:why
  resigned: She asked him to. She said please. ¦ היא ביקשה ממנו. היא אמרה ״בבקשה״.
~
doubtful: Three years on that wall, and it was the first time anyone had asked him for something instead of ordering him. ¦ שלוש שנים על החומה, וזאת הייתה הפעם הראשונה שמישהו ביקש ממנו משהו ולא פקד עליו.
* The guard was told to keep the gate shut. “She said please.” ¦ לשומר אמרו להשאיר את השער סגור. ״היא אמרה ׳בבקשה׳.״

@topic hunter_s5 story
? after:hunter_s4 heard:edrin_hunter
> Edrin says you hold a lantern well. ¦ אדרין אומר שאתה יודע להחזיק פנס.
attention: Did he say that? ¦ הוא אמר את זה?
resigned: I wondered if he remembered me. ¦ תהיתי אם הוא זוכר אותי.
- It was you. ¦ זה היית אתה. =it:you
  neutral: Yes. I was nineteen. I opened the gate, and I held the light so she could see the steps. ¦ כן. הייתי בן תשע־עשרה. פתחתי את השער, והחזקתי את האור כדי שהיא תראה את המדרגות.
- He isn’t going to tell anyone. ¦ הוא לא יספר לאף אחד. =it:edrin
  doubtful: No. He’s had years to, and he never has. I should thank him. ¦ לא. היו לו שנים לספר, והוא לא סיפר. אני צריך להודות לו.
* He was nineteen. He opened the gate, and held the light so she could see the steps. ¦ הוא היה בן תשע־עשרה. הוא פתח את השער, והחזיק את האור כדי שהיא תראה את המדרגות.

@topic hunter_s6 story
? after:hunter_s5
> What happens to the contract now? ¦ ומה יהיה עם החוזה?
fixed_stare: [{you}. ]Listen first. ¦ [{you}. ]קודם כדאי לשמוע.
card_inspect: It’s still good. You could hand me in and leave here rich. ¦ הוא עדיין בתוקף. אפשר להסגיר אותי ולצאת מכאן עם הרבה כסף.
- What contract? ¦ איזה חוזה? =contract:what
  rare_amusement: …Thank you. ¦ …תודה.
- Why tell me? ¦ למה לספר לי? =contract:why
  neutral: I got tired of nobody knowing. And you listen. ¦ נמאס לי שאף אחד לא יודע. ואיתך אפשר לדבר.
- Why not burn it? ¦ למה לא לשרוף אותו? =contract:burn
  doubtful: Then they’d write a new one and give it to somebody who’d look. ¦ אז יכתבו חדש, וייתנו אותו למישהו שבאמת יחפש.
~
approval: It’s safer with me. It’s the only job I never want to finish. ¦ אצלי הוא בטוח. זאת העבודה היחידה שאני לא רוצה לגמור.
* The man he has been hunting for eleven years is himself. It’s the one job he never wants to finish. ¦ האיש שהוא מחפש כבר אחת־עשרה שנה הוא הוא עצמו. זאת העבודה היחידה שהוא לא רוצה לגמור.

@topic hunter_after story
? after:hunter_s6
> Any luck finding him? ¦ יש חדש בחיפושים?
rare_amusement: No. I hear he’s doing better these days, though. ¦ לא. אבל שמעתי שבזמן האחרון הוא מרגיש יותר טוב.

@topic hunter_bramm
> What do you think of Bramm? ¦ מה אתה חושב על בראם?
neutral: Loud, but honest. I’ve never once wondered what he’s thinking. ¦ רועש, אבל ישר. אף פעם לא הייתי צריך לנחש מה הוא חושב.
@topic hunter_gorvan
> Do you trust Gorvan? ¦ אתה סומך על גורבן?
doubtful: He knows something about me. He’s known for years, and he’s never used it. ¦ הוא יודע עליי משהו. כבר שנים. הוא אף פעם לא ניצל את זה.
approval: So yes. I do. ¦ אז כן. אני סומך עליו.
@topic hunter_hedda
> And Hedda? ¦ והֶדָה?
attention: She always gives me the seat where I can see both doors. I never asked for it. ¦ היא תמיד שומרת לי את המקום שרואים ממנו את שתי הדלתות. אף פעם לא ביקשתי.

@topic hunter_push_back
? after:hunter_helmet said:helmet=pushed
> I’m sorry I pushed you about the helmet. ¦ סליחה שלחצתי בעניין הקסדה.
neutral: You’re the first one who’s ever apologised for it. We’re fine. ¦ אף אחד עוד לא התנצל על זה. הכול בסדר.

@match hunter_m_won
? won
approval: You played that well. I didn’t see it coming. ¦ שיחקת טוב. לא ראיתי את זה בא.
- You’re hard to read. ¦ קשה לקרוא אותך.
  hand_glance: It’s the helmet. ¦ זאת הקסדה.
  rare_amusement: It doesn’t seem to have helped much. ¦ היא לא עזרה לי הרבה.
- I got lucky. ¦ היה לי מזל.
  doubtful: Maybe. I’ll know after the next one. ¦ אולי. אחרי המשחק הבא אדע.
@match hunter_m_lost
? lost
neutral: You played well. I’ve had easier nights. ¦ שיחקת טוב. היו לי ערבים קלים יותר.
- Any advice? ¦ יש לך עצה?
  approval: Don’t spend your Kings early. I learned that the hard way. ¦ לא לבזבז מלכים מוקדם. למדתי את זה בדרך הקשה.
- You don’t say much when you play. ¦ אתה לא מדבר הרבה כשאתה משחק.
  fixed_stare: No. I like it that way. You can talk if you want to. ¦ לא. ככה נוח לי. לי זה לא מפריע כשמדברים.

@quiet hunter_q1
neutral: This is good. ¦ טוב ככה.
@quiet hunter_q2
approval: I like it here when it’s quiet. ¦ אני אוהב את המקום הזה כשהוא שקט.
@quiet hunter_q3
attention: Something’s burning in the kitchen. Hedda knows. ¦ משהו נשרף במטבח. הֶדָה יודעת.
@bye hunter_b1
dismissal: Goodnight. Keep to the lit side of the street. ¦ לילה טוב. כדאי ללכת בצד המואר של הרחוב.
@bye hunter_b2
neutral: See you around. Thanks for sitting with me. ¦ נתראה. תודה על החברה.

@rep cursebringer
card_inspect: I heard what they call you. I’ve had some of your Curses. It’s fair. ¦ שמעתי איך קוראים לך. קיבלתי כמה קללות ממך. זה הוגן.
@rep unbroken
doubtful: “The Unbroken.” It’ll end one day. Don’t let it bother you. ¦ ״בלי סדק״. יום אחד זה ייגמר. לא להתרגש מזה.
@rep generous
hand_glance: You’ve bought a lot of people drinks in here. They talk about it. Nicely. ¦ הזמנת פה הרבה אנשים לשתות. מדברים על זה. לטובה.
@rep wanderer
approval: The Wanderer. You come and go as you please. I envy that. ¦ ״רוח דרכים״. באים והולכים מתי שרוצים. אני מקנא.
@rep problem
rare_amusement: Bramm asked what I’d charge to make you lose. I told him to keep his money. ¦ בראם שאל כמה אני לוקח כדי שיהיה לך הפסד. אמרתי לו לשמור על הכסף.
@rep patient
approval: The Patient One. Patience is most of my job. It’s a good thing to have. ¦ ״סבלנות של אבן״. זה רוב העבודה שלי. טוב שיש לך.
@rep cork
resigned: You’re hard to keep down. I respect that. ¦ קשה להשאיר אותך למטה. אני מכבד את זה.
@rep ear
fixed_stare: People tell you things. I can see why. I’ve said more to you than I planned to. ¦ אנשים מספרים לך דברים. אני מבין למה. גם אני אמרתי לך יותר ממה שתכננתי.

@slip hunter_sw1 won
- Good game? ¦ משחק טוב?
  approval: Yes. You earned it. ¦ כן. הגיע לך.
- Was that a smile? ¦ זה היה חיוך?
  fixed_stare: You can’t prove it. ¦ אי אפשר להוכיח.
- Rematch? ¦ משחק חוזר?
  neutral: Yes. Now, if you like. ¦ כן. אפשר גם עכשיו.
@slip hunter_sw2 won
- Are you going to arrest me? ¦ אתה הולך לעצור אותי?
  rare_amusement: Not for that. It was a fair win. ¦ לא על זה. זה היה ניצחון הוגן.
- Nothing personal. ¦ שום דבר אישי.
  hand_glance: That’s usually what I say. ¦ בדרך כלל אני אומר את זה.
- Can I buy you a drink? ¦ אפשר להזמין אותך למשקה?
  approval: Yes. Thanks. Nothing with fruit in it. ¦ כן. תודה. משהו בלי פירות.
@slip hunter_sl1 lost
- You never look worried. ¦ אף פעם לא רואים שאתה מודאג.
  rare_amusement: I was. The helmet helps. ¦ הייתי. הקסדה עוזרת.
- Well played. ¦ שיחקת טוב.
  approval: You too. I mean it. ¦ גם המשחק שלך היה טוב. באמת.
- How do you stay so calm? ¦ איך אתה נשאר כל כך רגוע?
  neutral: Practice. And it’s only cards. ¦ ניסיון. וזה רק קלפים.
`;
