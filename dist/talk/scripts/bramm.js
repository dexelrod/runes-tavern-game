// Bramm. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello bramm_h_first
? !met
02_intro_boast: New here? I’m Bramm. House champion. You’ll want to remember that. ¦ פנים חדשות? אני בראם. אלוף הבית. כדאי לזכור את זה.
@hello bramm_h_won w=2
? won
08_dismissive_lucky: Come to enjoy it, have you? Go on, sit. I can take it. ¦ באת ליהנות מזה, אה? טוב, יש מקום. אני אעמוד בזה.
@hello bramm_h_lost w=2
? lost
23_gloating: If you want to know how I won, ask. I’ve been waiting for someone to ask. ¦ אם מעניין אותך איך ניצחתי, אפשר לשאול. אני מחכה שמישהו ישאל.
@hello bramm_h_any
34_drinking_relaxed: No cards? Just talk? Fine. I’m good at that too. ¦ בלי קלפים? רק לדבר? בסדר. גם בזה אני טוב.
@hello bramm_h_any2
05_impatient: Sit down. It’s a slow night and Edrin’s not listening. ¦ יש מקום. ערב שקט, ואדרין לא מקשיב לי.
@hello bramm_h_away w=3
? away
07_belly_laugh: There you are! I thought you’d found a tavern with worse players. ¦ הנה, סוף סוף! חשבתי שמצאת פונדק עם שחקנים גרועים יותר.
@hello bramm_h_rematch w=4 once
? won name cards:2
16_rules_lawyer: I told Hedda to tell you I want a rematch. ¦ אמרתי להֶדָה להגיד לך שאני רוצה משחק חוזר.
hedda/amused: You could just tell them, Bramm. They’re sitting down. ¦ אפשר גם להגיד לבד, בראם. זה ממש מולך.
33_muttering: I was getting to it. ¦ בדיוק התכוונתי.
- Is that a challenge? ¦ זה אתגר?
  04_smug_challenge: {you}, it’s been a challenge since the day you sat down. ¦ {you}, זה אתגר מהיום הראשון שלך פה.
- Ask me nicely. ¦ תבקש יפה.
  13_dont_say_anything: …Please. There. Nobody heard that. ¦ …בבקשה. זהו. אף אחד לא שמע.
@hello bramm_h_manners w=4 word
? after:bramm_gorvan said:manners=means
28_good_game_almost_sincere: I asked Gorvan. He means it. Every time I lose, and he says “well played”, he actually means it. ¦ שאלתי את גורבן. הוא מתכוון לזה. כל פעם שאני מפסיד והוא אומר ״שיחקת יפה״, הוא באמת מתכוון.
- I told you. ¦ אמרתי לך.
  33_muttering: You did. I’ve been going back over all my losses. There are some good ones. ¦ נכון. מאז אני עובר על כל ההפסדים שלי. יש שם כמה יפים.
- How does it feel? ¦ ואיך זה מרגיש?
  34_drinking_relaxed: Strange. I said “thank you” to him. He nearly dropped his glass. ¦ מוזר. אמרתי לו ״תודה״. כמעט נפלה לו הכוס.
@hello bramm_h_later w=4 word
? after:ragna_s3 said:river=kind
35_drinking_nervous: Ragna says you told her something kind, and it was no use. Then she said it might be some use later. ¦ ראגנה אומרת ששמעה ממך משהו יפה, ושזה לא עזר. אחר כך היא אמרה שאולי זה יעזור אחר כך.
29_defeated_disbelief: Ragna! Later! She’s never waited for anything in her life. ¦ ראגנה! אחר כך! היא לא חיכתה לשום דבר בחיים.
- What did you say to her? ¦ ומה אמרת לה?
  28_good_game_almost_sincere: I gave her my chair for the evening. The good one, not the wobbly one. ¦ נתתי לה את הכיסא שלי לערב שלם. את הטוב, לא את המתנדנד.
- You should ask her about it. ¦ כדאי שתשאל אותה.
  33_muttering: I will. When she’s finished waiting. ¦ אשאל. כשהיא תגמור לחכות.
@hello bramm_h_end w=3 rest=12
? heard:bramm_s6
28_good_game_almost_sincere: Your chair’s free. I kept Ragna off it. ¦ הכיסא שלך פנוי. לא נתתי לראגנה לשבת עליו.

@topic bramm_about
> So who is Bramm the Unbeaten? ¦ אז מי זה בראם הבלתי־מנוצח?
01_default_smug: Champion of this house, six years. Ask anyone. Well, not Ragna. ¦ אלוף הבית כבר שש שנים. אפשר לשאול כל אחד. טוב, לא את ראגנה.
11_showing_off: There’s even a board. ¦ יש אפילו שלט.
- Unbeaten? Really? ¦ בלתי־מנוצח? באמת?
  16_rules_lawyer: There’s losing a game, and there’s being beaten. They’re different. You’ll see what I mean one day. ¦ יש להפסיד משחק, ויש להיות מנוצח. זה לא אותו דבר. יום אחד זה יהיה ברור.
- Who painted the board? ¦ מי צייר את השלט? =board:asked
  13_dont_say_anything: A friend. Anyway. Are you drinking or not? ¦ חבר. טוב, בכל מקרה. שותים משהו או לא?
- Six years is a long time. ¦ שש שנים זה המון זמן.
  34_drinking_relaxed: It is when people expect you to win. Nobody tells you that part. ¦ במיוחד כשכולם מצפים שאנצח. על החלק הזה אף אחד לא מספר.
* House champion for six years, by his own count. There is a painted board. ¦ אלוף הבית כבר שש שנים, לפי הספירה שלו. יש שלט מצויר.

@topic bramm_chair
? heard:bramm_about
> What is it with you and that chair? ¦ מה הסיפור שלך עם הכיסא הזה?
15_defensive_excuse: It wobbles. I know how it wobbles, and nobody else does. That’s called preparation. ¦ הוא מתנדנד. אני יודע בדיוק איך, ואף אחד אחר לא. לזה קוראים הכנה.
- You could get another chair. ¦ אפשר להביא כיסא אחר.
  33_muttering: I could. I don’t want another chair. ¦ אפשר. אני לא רוצה כיסא אחר.
- Let me fix it for you. ¦ אפשר לתקן לך אותו. =chair:offer
  15_defensive_excuse: No! I mean, no, thanks. I do it myself every spring. Badly. But I do it. ¦ לא! כלומר, לא, תודה. אני מתקן אותו לבד כל אביב. גרוע, אבל לבד.

@topic bramm_s2 story
? after:bramm_about beaten
> You know I’ve beaten you, right? ¦ אתה יודע שכבר ניצחתי אותך, נכון?
09_irritated_lucky: I know what the cards did. ¦ אני יודע מה הקלפים עשו.
28_good_game_almost_sincere: Yes. I know. I think about it more than I’d like. ¦ כן. אני יודע. אני חושב על זה יותר ממה שהייתי רוצה.
- It was luck. ¦ זה היה מזל. =beat:modest
  28_good_game_almost_sincere: Don’t say that. If it was luck, then I lost to nothing. I’d rather have lost to you. ¦ לא, לא. אם זה היה מזל, הפסדתי לכלום. אני מעדיף להפסיד לך.
- I earned it. ¦ הניצחון הזה מגיע לי. =beat:proud
  04_smug_challenge: Good. I can’t stand people who win and then shrug. ¦ טוב. אני לא סובל אנשים שמנצחים ומושכים בכתפיים.
- You’ll get me next time. ¦ בפעם הבאה תנצח אתה. =beat:kind
  33_muttering: Don’t be nice about it. I don’t know what to do with nice. ¦ לא צריך להיות נחמדים. אני לא יודע מה עושים עם זה.
~
05_impatient: We’re not finished, you and me. That’s all I’m saying. ¦ עוד לא גמרנו, שנינו. זה כל מה שאני אומר.
* You have beaten him, and he still thinks about it. ¦ ניצחת אותו, והוא עדיין חושב על זה.

@topic bramm_s4 story
? after:hedda_tobb
> Hedda told me about Tobb. ¦ הֶדָה סיפרה לי על טוֹבּ.
13_dont_say_anything: Did she? Nobody talks about him much. I think they’re being careful with me. ¦ באמת? לא מדברים עליו הרבה. נדמה לי שנזהרים איתי.
34_drinking_relaxed: This high. Bald. Made barrels. First thing he ever said to me: “You hold cards like soup.” ¦ בגובה הזה. קירח. ייצר חביות. הדבר הראשון שהוא אמר לי: ״אתה מחזיק קלפים כמו צלחת מרק.״
- What was he like to play? ¦ איך היה לשחק מולו?
  07_belly_laugh: Horrible! He hummed. When he had a Curse, he hummed higher. Took me two years to notice. ¦ נורא! הוא זמזם. כשהייתה לו קללה, הוא זמזם גבוה יותר. לקח לי שנתיים לשים לב.
- You miss him. ¦ אתה מתגעגע אליו.
  33_muttering: Yeah. There’s a barrel in the cellar that he made. I won’t let Hedda empty it. ¦ כן. יש במרתף חבית שהוא בנה. אני לא נותן להֶדָה לרוקן אותה.
- I’m sorry. ¦ צר לי לשמוע.
  36_mug_stops_midair: Thanks. He’d have said something rude by now, to cheer us up. ¦ תודה. הוא כבר היה אומר עכשיו משהו גס, בשביל מצב הרוח.
* Tobb, a small rude cooper, taught him to play. He hummed when he had a Curse. ¦ טוֹבּ, חבתן קטן וגס רוח, לימד אותו לשחק. כשהייתה לו קללה, הוא זמזם.

@topic bramm_s5 story
? after:bramm_s4
> Why “the Unbeaten”? The truth. ¦ למה ״הבלתי־מנוצח״? האמת.
35_drinking_nervous: Last match we played, Tobb and me. Two rounds each. He says, “My hands are cold, we’ll finish tomorrow.” ¦ המשחק האחרון שלנו, טוֹבּ ואני. שני סיבובים לכל אחד. הוא אומר: ״הידיים שלי קרות, נגמור מחר.״
33_muttering: There wasn’t a tomorrow. So it’s two each, and it always will be. He never beat me. ¦ לא היה מחר. אז זה שתיים־שתיים, וככה זה יישאר. הוא אף פעם לא ניצח אותי.
28_good_game_almost_sincere: He painted the board as a joke. I’d lost to him two hundred times. I hung it up after he died. ¦ את השלט הוא צייר בתור בדיחה. הפסדתי לו מאתיים פעם. תליתי אותו אחרי שהוא מת.
- Then it’s true. ¦ אז זה נכון. =tobb:true
  18_one_card_denial: Yeah. It is, isn’t it? …Give me a moment. ¦ כן. באמת נכון, אה? …רק רגע.
- He’d laugh at you. ¦ הוא היה צוחק עליך. =tobb:laugh
  07_belly_laugh: He’d fall off his chair laughing. He did, once. That’s why it wobbles. ¦ הוא היה נופל מהכיסא מרוב צחוק. פעם באמת נפל. בגלל זה הוא מתנדנד.
- I won’t tell anyone. ¦ זה יישאר בינינו. =tobb:secret
  16_rules_lawyer: You’d better not. I’ve got a reputation, and it took a lot of shouting. ¦ כדאי מאוד. יש לי מוניטין, והוא עלה לי בהרבה צעקות.
* His last match with Tobb stopped at two rounds each. Nobody won it, so nobody beat him. ¦ המשחק האחרון שלו עם טוֹבּ נעצר בשתיים־שתיים. אף אחד לא ניצח, אז אף אחד לא ניצח אותו.

@topic bramm_s6 story
? after:bramm_s5 cards:3
> You put a chair out for me. ¦ הוצאת לי כיסא.
13_dont_say_anything: It’s the wobbly one. Don’t make a speech about it. ¦ זה המתנדנד. רק בלי נאומים.
28_good_game_almost_sincere: Nobody’s sat in it for six years. It seemed a waste. ¦ שש שנים אף אחד לא ישב עליו. חבל ככה.
- Sit down in it. ¦ להתיישב. =seat:sat
  26_close_win_relief: There. Lean left. No, left. That’s it. ¦ ככה. להישען שמאלה. לא, שמאלה. זהו.
- It’s his chair, Bramm. ¦ זה הכיסא שלו, בראם. =seat:his
  33_muttering: It was. He’d say a chair’s for sitting in, not for being sad at. ¦ היה. הוא היה אומר שכיסא נועד לשבת עליו, לא להיות עצובים מולו.
~
04_smug_challenge: I’m still going to beat you. But the table’s a bit dull when you’re not at it[, {you}]. ¦ אני עדיין אנצח אותך. אבל קצת משעמם פה כשהכיסא הזה ריק[, {you}].
* He gave you Tobb’s chair. Lean left. ¦ הוא נתן לך את הכיסא של טוֹבּ. להישען שמאלה.

@topic bramm_after story
? after:bramm_s6
> So what’s the score between us? ¦ אז מה התוצאה בינינו?
31_again: I’ve counted. I’m not telling you. ¦ ספרתי. לא מגלה.
34_drinking_relaxed: But if I ever say “we’ll finish tomorrow”, don’t let me go home. ¦ אבל אם אני אגיד פעם ״נגמור מחר״, אסור לתת לי ללכת הביתה.

@topic bramm_ragna
> What do you make of Ragna? ¦ מה דעתך על ראגנה?
15_defensive_excuse: She laughs at me. She isn’t even mean about it. That’s the annoying part. ¦ היא צוחקת עליי. והיא אפילו לא רעה. זה מה שמעצבן.
33_muttering: She carried me home once. I was pretending to be asleep, so I know she was careful on the stairs. ¦ פעם היא סחבה אותי הביתה. עשיתי את עצמי ישן, אז אני יודע שהיא נזהרה במדרגות.
@topic bramm_gorvan
> And Gorvan? ¦ וגורבן?
16_rules_lawyer: He says “well played” when I lose. Every time. I can’t work out if he’s laughing at me. ¦ כשאני מפסיד הוא אומר ״שיחקת יפה״. כל פעם. אני לא מצליח להבין אם הוא צוחק עליי.
- I think he means it. ¦ נדמה לי שהוא מתכוון לזה. =manners:means
  33_muttering: That’s worse. Now I have to be polite back. ¦ זה עוד יותר גרוע. עכשיו אני צריך להיות מנומס בחזרה.
- He’s a vampire. ¦ הוא ערפד.
  05_impatient: I know he’s a vampire. It’s the manners that make me nervous. ¦ אני יודע שהוא ערפד. הנימוסים הם מה שמלחיץ אותי.
@topic bramm_edrin
> You and Edrin go back a long way. ¦ אתה ואדרין מכירים הרבה זמן.
34_drinking_relaxed: He was already at that table when I started here. I used to sweep round him. ¦ הוא כבר ישב בשולחן הזה כשהתחלתי לעבוד פה. הייתי מטאטא מסביבו.
22_fake_calm_after_panic: He beats me sometimes. Then he apologises. I can take the losing, it’s the apology I can’t stand. ¦ לפעמים הוא מנצח אותי. ואז הוא מתנצל. את ההפסד אני סובל, את ההתנצלות לא.

@topic bramm_beat_back
? after:bramm_s2 said:beat=kind
> You went quiet after I was nice to you. ¦ מאז שאמרתי לך משהו נחמד, השתתקת.
33_muttering: “You’ll get me next time.” Nobody says that to me. I asked the cook what it meant. He said it sounded friendly. ¦ ״בפעם הבאה תנצח אתה.״ אף אחד לא אומר לי דברים כאלה. שאלתי את הטבח מה זה אומר. הוא אמר שזה נשמע חברי.
12_mock_generous: So. Thank you, I suppose. Don’t make it a habit. ¦ אז… תודה, נראה לי. רק לא להפוך את זה להרגל.

@match bramm_m_won
? won !close
09_irritated_lucky: What about it? You won. I was there. ¦ מה איתו? ניצחת. הייתי שם.
- Ready for a rematch? ¦ משחק חוזר?
  04_smug_challenge: Now that’s the right question. Yes. Whenever you like. ¦ זאת השאלה הנכונה. כן. מתי שמתאים לך.
- You played well. ¦ שיחקת טוב.
  28_good_game_almost_sincere: Did I? Which part? No, go on. I want details. ¦ באמת? איזה חלק? לא, ברצינות. אני רוצה פרטים.
- Should I buy you a drink, champion? ¦ להזמין אותך לשתות, אלוף?
  12_mock_generous: Very funny. Yes. A large one. ¦ מצחיק מאוד. כן. כוס גדולה.
@match bramm_m_lost
? lost !close
10_satisfied_good_move: I remember it very well. I won. ¦ אני זוכר אותו מצוין. ניצחתי.
- Enjoy it while it lasts. ¦ תיהנה מזה כל עוד זה נמשך.
  25_victory_to_tavern: I am enjoying it. I plan to enjoy it all week. ¦ אני נהנה. אני מתכנן ליהנות מזה כל השבוע.
- Teach me how you do it. ¦ איך עושים את זה? תלמד אותי.
  27_smug_unbeaten: Nobody’s ever asked me that. All right. Never waste a King because you’re scared. I do it all the time. ¦ אף אחד עוד לא ביקש ממני. טוב. לא לבזבז מלך רק מרוב פחד. אני עושה את זה כל הזמן.
@match bramm_m_close w=2
? close
35_drinking_nervous: That last one was close. I didn’t sleep much after it. ¦ המשחק האחרון היה צמוד. לא ישנתי הרבה אחריו.
26_close_win_relief: Don’t tell anyone, but those are the ones I like best. ¦ שזה יישאר בינינו, אבל אלה המשחקים שאני הכי אוהב.

@quiet bramm_q1
34_drinking_relaxed: What? Nothing. I was thinking. ¦ מה? כלום. חשבתי.
@quiet bramm_q2
16_rules_lawyer: You know what I hate? Shields. Unless they’re mine. ¦ יש דבר אחד שאני שונא. מגנים. חוץ משלי.
@quiet bramm_q3
34_drinking_relaxed: This is all right, this. Just sitting. ¦ זה דווקא נחמד ככה. סתם לשבת.
@bye bramm_b1
25_victory_to_tavern: Off you go, then. Tell people you met me. ¦ טוב, להתראות. אפשר לספר לאנשים שפגשת אותי.
@bye bramm_b2
33_muttering: Going already? Fine. I’ve got plenty of people to talk to. Edrin! ¦ כבר הולכים? בסדר. יש לי המון אנשים לדבר איתם. אדרין!

@rep cursebringer
33_muttering: The Cursebringer. Nobody calls me anything like that. ¦ ״קללה מהלכת״. לי אף אחד לא קורא בשם כזה.
15_defensive_excuse: I’m not jealous. Who came up with it, though? ¦ אני לא מקנא. רק… מי המציא את זה?
@rep unbroken
29_defeated_disbelief: “Unbroken.” That’s very close to “Unbeaten”. I was here first. ¦ ״בלי סדק״. קרוב מאוד ל״בלתי־מנוצח״. אני הייתי פה קודם.
@rep generous
12_mock_generous: They call you the Generous. I’ve always said so. My mug’s empty, by the way. ¦ קוראים לך ״הסיבוב עליי״. תמיד אמרתי שמגיע לך. דרך אגב, הכוס שלי ריקה.
@rep wanderer
08_dismissive_lucky: The Wanderer. Good name for someone who keeps disappearing before I get my rematch. ¦ ״רוח דרכים״. שם טוב למי שנעלם לי כל פעם לפני המשחק החוזר.
@rep problem
32_angry_at_spectators: “Bramm’s Problem”?! I haven’t got a problem. I’m having a difficult month. ¦ ״הבעיה של בראם״?! אין לי בעיה. יש לי חודש קשה.
@rep patient
05_impatient: They call it patience. I call it slow. I’ve finished whole drinks during your turns. ¦ הם קוראים לזה סבלנות. אני קורא לזה איטיות. הספקתי לגמור כוסות שלמות בתורות שלך.
@rep cork
33_muttering: They call you the Cork because you won’t stay down. It’s very annoying. Well done. ¦ ״הפקק״, כי אי אפשר להשאיר אותך למטה. זה מעצבן מאוד. כל הכבוד.
@rep ear
13_dont_say_anything: “The Good Ear.” What have people been telling you? What did Ragna tell you? ¦ ״אוזן טובה״. מה סיפרו לך? מה ראגנה סיפרה לך?

@slip bramm_sw1 won
- See you at the rematch. ¦ נתראה במשחק החוזר.
  04_smug_challenge: You will. I’m planning it already. ¦ ברור. אני כבר מתכנן אותו.
- You played well. ¦ שיחקת טוב.
  33_muttering: Thank you. …I hate that that helped. ¦ תודה. …מרגיז אותי שזה עזר.
- A drink, champion? ¦ משקה, אלוף?
  12_mock_generous: You’re enjoying this. A large one, please. ¦ זה ממש כיף לך, אה? כוס גדולה, בבקשה.
@slip bramm_sw2 won
- Was it the chair? ¦ זה היה הכיסא?
  15_defensive_excuse: It was partly the chair. ¦ בחלקו, כן.
- Say it. Say I won. ¦ תגיד את זה. תגיד שניצחתי.
  30_defeated_sulk: You won. There. It didn’t even hurt. Much. ¦ ניצחת. הנה. אפילו לא כאב. כמעט.
- Nobody saw. ¦ אף אחד לא ראה.
  06_mocking_disbelief: Edrin saw. He’ll have forgotten by breakfast, though. ¦ אדרין ראה. אבל עד ארוחת הבוקר הוא ישכח.
@slip bramm_sl1 lost
- Enjoy it. I’ll be back. ¦ תיהנה. אני עוד אחזור.
  10_satisfied_good_move: Good! I was worried you’d had enough. ¦ מצוין! כבר דאגתי שנמאס לך.
- Lucky. ¦ מזל.
  29_defeated_disbelief: That’s what I say when I lose. ¦ זה מה שאני אומר כשאני מפסיד.
- Fair enough. Well played. ¦ הוגן. שיחקת יפה.
  28_good_game_almost_sincere: Huh. Tobb used to say that. Thanks. ¦ הא. טוֹבּ היה אומר את זה. תודה.
`;
