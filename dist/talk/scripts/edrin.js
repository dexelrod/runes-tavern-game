// Edrin. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello edrin_h_first
? !met
casual_acceptance: Hello. Sit anywhere you like. Not that one, I’m keeping it for someone. I’m Edrin. ¦ שלום. אפשר לשבת איפה שרוצים. לא שם, את המקום הזה אני שומר למישהי. אני אדרין.
@hello edrin_h_any
looking_for_drink: Hello again. Pull up a chair. I’ve nowhere to be. ¦ שלום שוב. יש כאן כיסא. אני לא ממהר לשום מקום.
@hello edrin_h_any2
approving: Ah, company. Good. I’d run out of things to think about. ¦ אה, חברה. יופי. כבר נגמר לי על מה לחשוב.
@hello edrin_h_late w=2
? late
idle_distracted: Still here? Me too. I like it when the room goes quiet. ¦ עוד לא הלכת? גם אני לא. אני אוהב כשהמקום נהיה שקט.
@hello edrin_h_won w=2
? won
mildly_impressed: You beat me last time, didn’t you? It was a good game. I enjoyed it. ¦ ניצחת אותי בפעם הקודמת, נכון? זה היה משחק טוב. נהניתי.
@hello edrin_h_away w=3
? away
match_win_content: There you are. I’m glad you came back. Not everyone does. ¦ הנה, חזרת. אני שמח. לא כולם חוזרים.
@hello edrin_h_name w=2 rest=8
? after:edrin_s3 name
approving: Evening, {you}. Sit down. ¦ ערב טוב, {you}. יש מקום.
@hello edrin_h_kindness w=4 word
? after:bramm_s2 said:beat=kind
idle_distracted: Bramm asked me if people are kind to him because they feel sorry for him. He meant you. ¦ בראם שאל אותי אם נחמדים אליו כי מרחמים עליו. זה היה בגלל מה שאמרת לו.
casual_acceptance: I said I thought you were just being kind. He had to sit down. ¦ אמרתי שנדמה לי שזה סתם מתוך טוב לב. הוא היה צריך לשבת.
- What did he say? ¦ ומה הוא אמר?
  match_win_content: Nothing. Then he bought me a cider. I think I gave the right answer. ¦ כלום. ואז הוא קנה לי סיידר. נדמה לי שעניתי נכון.
- I was being kind. ¦ זה באמת היה מטוב לב.
  approving: I know. It shows. ¦ אני יודע. רואים.
@hello edrin_h_weather w=4 once
? beat:bramm here:bramm cards:1
mildly_impressed: Sit down. Bramm was just telling me why he lost to you. ¦ יש מקום. בראם בדיוק הסביר לי למה הוא הפסיד לך.
bramm/15_defensive_excuse: I hadn’t finished! ¦ עוד לא גמרתי!
casual_acceptance: No. He’d got as far as the weather. ¦ נכון. הוא הגיע עד מזג האוויר.
@hello edrin_h_moved w=5 once
? moved
surprised: You brought the whole tavern with you, I hear. ¦ שמעתי שהבאת איתך את כל הפונדק.
- In a way. ¦ אפשר להגיד.
  match_win_content: Good. I was worried we’d have to introduce ourselves again[, {you}]. ¦ יופי. חששתי שנצטרך להכיר מחדש[, {you}].
- It was heavy. ¦ הוא היה כבד.
  approving: That’ll be Bramm. ¦ זה בטח בראם.
@hello edrin_h_remembers w=5 once
? after:edrin_s6 name
match_win_content: {you}. ¦ {you}.
- You remembered. ¦ זכרת.
  sympathetic: Of course. I forget where I put things. I don’t forget people. ¦ ברור. אני שוכח איפה שמתי דברים. אנשים אני לא שוכח.
- Good evening, Edrin. ¦ ערב טוב, אדרין.
  approving: Good evening. That’s all. I just wanted to say it. ¦ ערב טוב. זהו. רק רציתי להגיד את זה.
@hello edrin_h_end w=3 rest=12
? heard:edrin_s6
drinking: I finished a drink this morning. The whole thing. It was very nice. ¦ גמרתי היום משקה. את כולו. היה טעים מאוד.

@topic edrin_about
> How long have you been coming here? ¦ כמה זמן אתה כבר בא לכאן?
casual_acceptance: A long time. Thirty years, at this table. ¦ הרבה זמן. שלושים שנה, בשולחן הזה.
idle_distracted: The tavern’s younger than I am. They built it round me. ¦ הפונדק צעיר ממני. בנו אותו מסביבי.
- Why so long? ¦ למה כל כך הרבה זמן? =why:asked
  looking_for_drink: I haven’t finished my drink yet. That’s what I usually say, anyway. ¦ עוד לא גמרתי את המשקה. זה מה שאני עונה בדרך כלל.
- What did you do before? ¦ מה עשית לפני כן?
  match_win_content: I ran a ferry. Back and forth across a lake, all day. You meet everybody that way. ¦ הפעלתי מעבורת. הלוך ושוב על האגם, כל היום. ככה פוגשים את כולם.
- They built it round you? ¦ בנו אותו מסביבך?
  mildly_impressed: The old one burned down. Hedda bought what was left, and I was still sitting in it. She never asked me to move. ¦ הישן נשרף. הֶדָה קנתה את מה שנשאר, ואני עדיין ישבתי שם. היא אף פעם לא ביקשה שאזוז.
* Thirty years at one table. The tavern was rebuilt around him. ¦ שלושים שנה ליד אותו שולחן. את הפונדק בנו מחדש מסביבו.

@topic edrin_s2 story
? after:edrin_about
> Tell me about the boat. ¦ מה הסיפור של הסירה?
match_win_content: A ferry, on the Long Water. It was a lovely lake. It’s a field now. ¦ מעבורת, על המים הארוכים. זה היה אגם נהדר. היום זה שדה.
approving: I went back once to look. There were cows grazing where I used to row. ¦ פעם חזרתי לראות. היו שם פרות, בדיוק במקום שבו הייתי חותר.
- Do you miss it? ¦ אתה מתגעגע?
  idle_distracted: I miss how quiet it was at night. You’d hear the oars and nothing else. ¦ אני מתגעגע לשקט בלילה. לשמוע רק את המשוטים ושום דבר אחר.
- Who was your last passenger? ¦ מי היה הנוסע האחרון? =last:asked
  edrin_one_card_notice: That’s a good question. Ask me another time, would you? I’d like to tell it properly. ¦ שאלה טובה. נדבר על זה בפעם אחרת, טוב? אני רוצה לספר את זה כמו שצריך.
* He ran a ferry on the Long Water, a lake that is now a field. ¦ הוא הפעיל מעבורת על המים הארוכים, אגם שהיום הוא שדה.

@topic edrin_s3 story
? after:edrin_s2
> Why do you keep losing your drink? ¦ למה המשקה שלך כל הזמן נעלם?
apologetic: Do I? ¦ באמת?
edrin_one_card_notice: Most people make a joke of it. Nobody asks. ¦ רוב האנשים מתבדחים על זה. אף אחד לא שואל.
casual_acceptance: A woman asked me to keep her seat. “I’ll be back before you finish your drink,” she said. So I don’t finish it. ¦ אישה אחת ביקשה שאשמור לה מקום. ״אני אחזור לפני שתגמור את המשקה,״ היא אמרה. אז אני לא גומר אותו.
- So you lose it on purpose. ¦ אז אתה מאבד אותו בכוונה. =wait:kind
  match_loss_content: I put it down and look the other way. After a while you get good at it. ¦ אני מניח אותו ומסתכל לצד השני. אחרי כמה זמן נהיים טובים בזה.
- Edrin, it’s been thirty years. ¦ אדרין, עברו שלושים שנה. =wait:true
  drinking: I know. I can count. I’m just not in a hurry. ¦ אני יודע. אני יודע לספור. אני פשוט לא ממהר.
* A woman he ferried asked him to keep her seat: “I’ll be back before you finish your drink.” He never has. ¦ אישה שהסיע בסירה ביקשה שישמור לה מקום: ״אני אחזור לפני שתגמור את המשקה.״ הוא אף פעם לא גמר.

@topic edrin_s4 story
? after:edrin_s3 heard:gorvan_s3
> Was she a queen? ¦ היא הייתה מלכה?
surprised: I didn’t know it then. She had sensible shoes and no crown. ¦ אז לא ידעתי. היו לה נעליים נוחות ולא היה לה כתר.
idle_distracted: She had a box of cards. She taught me the game on the way across, and I was enjoying it so much I steered into a duck. ¦ הייתה לה קופסת קלפים. היא לימדה אותי לשחק באמצע הדרך, וכל כך נהניתי שנתקעתי בברווז.
- What was she like? ¦ איך היא הייתה?
  sympathetic: Tired. She’d been crying. By the middle of the lake she was laughing at me, so I counted that as a good crossing. ¦ עייפה. היא בכתה קודם. באמצע האגם היא כבר צחקה עליי, אז מבחינתי זאת הייתה הפלגה טובה.
- Is the duck all right? ¦ מה שלום הברווז?
  match_win_content: He was fine. Very angry, but fine. Thank you for asking. ¦ הוא היה בסדר. כועס מאוד, אבל בסדר. תודה על השאלה.
* His last passenger had sensible shoes and a box of cards. There was an incident with a duck. ¦ לנוסעת האחרונה שלו היו נעליים נוחות וקופסת קלפים. הוא נתקע בברווז.

@topic edrin_s5 story
? after:edrin_s4 heard:hedda_letter
> There’s something I think you should know. ¦ יש משהו שכדאי שתדע.
sympathetic: About Maren? I know. I’ve known for years. ¦ על מארן? אני יודע. כבר שנים.
apologetic: She kept bees, up north, and a jar of honey came every autumn. Then one autumn it didn’t. ¦ היו לה כוורות בצפון, וכל סתיו הגיעה צנצנת דבש. ואז סתיו אחד היא לא הגיעה.
casual_acceptance: Please don’t tell Hedda I know. She’s been so careful about it. ¦ רק שהֶדָה לא תדע שאני יודע. היא כל כך נזהרת עם זה.
- She should know that you know. ¦ מגיע לה לדעת שאתה יודע. =maren:tell
  player_one_card_mild_concern: Perhaps. But she’s been looking after me all this time. I don’t want her to feel it was for nothing. ¦ אולי. אבל היא דואגת לי כל השנים האלה. אני לא רוצה שתרגיש שזה היה לחינם.
- I won’t say a word. ¦ לא אגיד מילה. =maren:keep
  match_loss_content: Thank you. We look after each other that way, she and I. ¦ תודה. ככה אנחנו שומרים אחד על השנייה, היא ואני.
* He has known for years. He keeps quiet because Hedda is so careful about it. ¦ הוא יודע כבר שנים. הוא שותק, כי הֶדָה כל כך נזהרת.

@topic edrin_s6 story
? after:edrin_s5 drink
> Then why are you still waiting? ¦ אז למה אתה עדיין מחכה?
match_win_content: I’m not, really. I stopped a long time ago. I just like it here. ¦ האמת שלא. הפסקתי מזמן. פשוט טוב לי כאן.
drinking: And there’s my drink. It was in front of me the whole time. It usually is. ¦ והנה המשקה שלי. הוא היה מולי כל הזמן. בדרך כלל זה ככה.
- Finish it. ¦ אז לגמור אותו. =last_drink:finish
  match_loss_content: Yes. I think I will. …There. Thank you for sitting with me[, {you}]. ¦ כן. נראה לי שכן. …זהו. תודה שהיית איתי[, {you}].
- Leave a little. ¦ להשאיר קצת. =last_drink:leave
  approving: One swallow, then. For her. That’s a nice idea. ¦ אז לגימה אחת. בשבילה. רעיון יפה.
* He isn’t waiting any more. He likes it here. ¦ הוא כבר לא מחכה. טוב לו כאן.

@topic edrin_after story
? after:edrin_s6
> Did anyone come in today? ¦ מישהו נכנס היום?
approving: You did. That’ll do nicely. ¦ כן. נכנסת. זה מספיק לי.

@topic edrin_bramm
> What do you think of Bramm? ¦ מה אתה חושב על בראם?
approving: He’s kinder than he sounds. He mends that chair every spring, then loosens it again when he thinks nobody’s looking. ¦ הוא טוב לב יותר ממה שהוא נשמע. כל אביב הוא מתקן את הכיסא ההוא, ואז משחרר אותו שוב כשהוא חושב שאף אחד לא רואה.
- Why would he loosen it? ¦ למה שישחרר אותו?
  casual_acceptance: I think he’d better tell you that himself. Be gentle when you ask. ¦ נדמה לי שעדיף שהוא יספר בעצמו. כדאי לשאול בעדינות.
@topic edrin_hunter
> Do you know the Bounty Hunter? ¦ אתה מכיר את צייד הראשים?
mildly_impressed: A little. He was very young when I first saw him. He held a lantern very steadily. ¦ קצת. הוא היה צעיר מאוד כשראיתי אותו בפעם הראשונה. הוא החזיק פנס בלי לרעוד.
- What lantern? ¦ איזה פנס? =lantern:asked
  oh_dear: Did I say lantern? It was a long time ago. Ask him, not me. ¦ אמרתי פנס? זה היה מזמן. את זה צריך לשאול אותו, לא אותי.
@topic edrin_veyra
> Veyra says you’re impossible to study. ¦ ויירה אומרת שאי אפשר לחקור אותך.
apologetic: She asked when I was born, and I had to think about it. She’s very patient with me. ¦ היא שאלה מתי נולדתי, והייתי צריך לחשוב. היא סבלנית איתי מאוד.

@topic edrin_wait_back
? after:edrin_s3 said:wait=true
> I was blunt about the thirty years. I’m sorry. ¦ הייתי בוטה עם השלושים שנה. סליחה.
sympathetic: You were right, though. It does me good to hear it said plainly. ¦ אבל צדקת. טוב לי לשמוע את זה בפשטות.

@match edrin_m_won
? won
mildly_impressed: Yes, I remember. You won, didn’t you? Well played. ¦ כן, אני זוכר. ניצחת, נכון? כל הכבוד.
- Did I surprise you? ¦ הפתעתי אותך?
  approving: A little. I had a plan, you know. It was quite a good one. ¦ קצת. הייתה לי תוכנית, אפילו לא רעה.
- You made it difficult. ¦ לא היה לי קל.
  match_win_content: That’s kind of you. I do try. ¦ יפה שאמרת. אני משתדל.
@match edrin_m_lost
? lost
apologetic: I won that one, I think. I hope it didn’t spoil your evening. ¦ נדמה לי שניצחתי. אני מקווה שזה לא קלקל לך את הערב.
- Not at all. ¦ ממש לא.
  sympathetic: Good. It’s only cards. I have to remind Bramm of that. ¦ טוב. זה רק קלפים. את בראם אני צריך להזכיר לזה.
- You’re better than you let on. ¦ אתה טוב יותר ממה שנדמה.
  approving: I’ve had a lot of practice. Don’t spread it around. ¦ היה לי הרבה זמן להתאמן. שזה יישאר בינינו.

@quiet edrin_q1
idle_distracted: Sorry, I was miles away. Nice and quiet, isn’t it? ¦ סליחה, הייתי במקום אחר. נעים ושקט, נכון?
@quiet edrin_q2
approving: That beam creaks when the wind turns. It’ll be colder tomorrow. ¦ הקורה הזאת חורקת כשהרוח משתנה. מחר יהיה קר יותר.
@quiet edrin_q3
casual_acceptance: I like this. You don’t always have to say something. ¦ אני אוהב את זה. לא תמיד צריך להגיד משהו.
@bye edrin_b1
match_win_content: Mind how you go. I’ll be here. ¦ להיזהר בדרך. אני אהיה כאן.
@bye edrin_b2
looking_for_drink: Goodnight. Thank you for the company. ¦ לילה טוב. תודה על החברה.

@rep cursebringer
mildly_impressed: They call you the Cursebringer. It sounds worse than you are. ¦ קוראים לך ״קללה מהלכת״. זה נשמע גרוע יותר ממה שזה.
sympathetic: I’ve had a few of your Curses, mind you. They’re well made. ¦ יצא לי לראות קללות שלך. עבודה טובה.
@rep unbroken
oh_dear: “The Unbroken.” Don’t let it worry you when it ends. Everyone loses one sooner or later. ¦ ״בלי סדק״. כשזה ייגמר, לא נורא. כולם מפסידים מתישהו.
@rep generous
drinking: They say you buy a lot of drinks. People remember that longer than who won. ¦ אומרים שיצא לך להזמין הרבה משקאות. את זה זוכרים יותר זמן מאשר מי ניצח.
@rep wanderer
approving: The Wanderer. There’s nothing wrong with going away, as long as you come back now and then. ¦ ״רוח דרכים״. אין שום רע בלנסוע, כל עוד חוזרים מדי פעם.
@rep problem
match_win_content: “Bramm’s Problem.” He talks about you a great deal. I think it’s good for him. ¦ ״הבעיה של בראם״. הוא מזכיר אותך המון. נדמה לי שזה עושה לו טוב.
@rep patient
approving: The Patient One. We should get on well, then. ¦ ״סבלנות של אבן״. אז אנחנו נסתדר.
@rep cork
match_win_content: The Cork. That was my idea. You see a lot of things go under, in a boat, and only a few come back up. ¦ ״הפקק״. זה רעיון שלי. כשעובדים בסירה רואים הרבה דברים שוקעים, ומעטים שצפים בחזרה.
@rep ear
casual_acceptance: They say you’re good to talk to. I’d agree with that. ¦ אומרים שנעים לדבר איתך. אני מסכים.

@slip edrin_sw1 won
- You nearly had me. ¦ כמעט ניצחת.
  surprised: Did I? Then I’ll try the same thing next time. ¦ באמת? אז בפעם הבאה אנסה שוב אותו דבר.
- Next round’s on me. ¦ הסיבוב הבא עליי.
  drinking: You won, and you’re buying? I won’t argue. ¦ גם ניצחת וגם הסיבוב שלך? אני לא אתווכח.
- Were you going easy on me? ¦ ויתרת לי?
  apologetic: No. I’d tell you if I was. You played better. ¦ לא. הייתי אומר. שיחקת טוב יותר.
@slip edrin_sw2 won
- Good game, Edrin. ¦ משחק יפה, אדרין.
  approving: It was. It’s been a while since I enjoyed one that much. ¦ נכון. כבר הרבה זמן לא נהניתי ככה.
- What would you have done differently? ¦ מה היית עושה אחרת?
  oh_dear: Started earlier, probably. I got comfortable. ¦ כנראה מתעורר מוקדם יותר. היה לי נוח מדי.
- Same again tomorrow? ¦ מחר שוב?
  casual_acceptance: I’d like that. I’ll be here. ¦ בשמחה. אני אהיה כאן.
@slip edrin_sl1 lost
- How did you do that? ¦ איך עשית את זה?
  apologetic: Slowly, mostly. And I had good cards. That helps. ¦ לאט, בעיקר. והיו לי קלפים טובים. זה עוזר.
- I let you. ¦ נתתי לך.
  match_win_content: That was kind of you, then. You hid it well. ¦ אז זה היה יפה מצידך. לא שמתי לב בכלל.
- Another one? ¦ עוד אחד?
  approving: Yes, please. Let me find my drink first. ¦ כן, בבקשה. רק אמצא קודם את המשקה שלי.
`;
