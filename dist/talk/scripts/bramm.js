// Bramm. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello bramm_h_first
? !met
02_intro_boast: You’re looking at Bramm. Go on, look. It’s free. ¦ לפניכם בראם. אפשר להסתכל. זה בחינם.
@hello bramm_h_won w=2
? won
08_dismissive_lucky: Come to enjoy it, have you? Sit. Not THERE. ¦ באתם ליהנות מזה, אה? לשבת. לא שם.
@hello bramm_h_lost w=2
? lost
23_gloating: You want to know how I did it. Everyone does. ¦ רוצים לדעת איך עשיתי את זה. כולם רוצים.
@hello bramm_h_any
34_drinking_relaxed: No cards? Just talk? …Fine. I’m good at that too. ¦ בלי קלפים? רק לדבר? …בסדר. גם בזה אני טוב.
@hello bramm_h_any2
05_impatient: If this is about the chair, I already fixed it. ¦ אם זה בקשר לכיסא, כבר תיקנתי אותו.
@hello bramm_h_away w=3
? away
07_belly_laugh: Ha! Thought you’d found a tavern with worse players! ¦ הא! חשבתי שמצאתם פונדק עם שחקנים גרועים יותר!
@hello bramm_h_end w=3 rest=12
? heard:bramm_s6
28_good_game_almost_sincere: Your chair’s free. I kept Ragna off it. Mostly. ¦ הכיסא שלכם פנוי. לא נתתי לראגנה לשבת. כמעט.

@topic bramm_about
> So who is Bramm the Unbeaten? ¦ אז מי זה בראם הבלתי־מנוצח?
01_default_smug: Champion of this house. Six years. Ask anyone. Don’t ask Ragna. ¦ אלוף הבית הזה. שש שנים. תשאלו כל אחד. לא את ראגנה.
11_showing_off: There’s a board and everything. With paint. ¦ יש אפילו שלט. עם צבע.
- Unbeaten? Really? ¦ בלתי־מנוצח? באמת?
  16_rules_lawyer: There’s losing, and there’s being BEATEN. Look it up. ¦ יש להפסיד, ויש להיות מנוצח. לבדוק במילון.
- Who painted the board? ¦ מי צייר את השלט? =board:asked
  13_dont_say_anything: …A friend. Drink your drink. ¦ …חבר. לשתות את המשקה.
- Six years is a long time. ¦ שש שנים זה המון זמן.
  34_drinking_relaxed: It is when you have to win EVERY NIGHT. Nobody thinks of that. ¦ כשצריך לנצח כל ערב, כן. אף אחד לא חושב על זה.
* House champion for six years, by his own count. There is a painted board. ¦ אלוף הבית כבר שש שנים, לפי הספירה שלו. יש שלט מצויר.

@topic bramm_chair
? heard:bramm_about
> What is it with you and that chair? ¦ מה הסיפור שלך עם הכיסא הזה?
15_defensive_excuse: It wobbles. It’s a KNOWN wobble. I know it. You don’t. Advantage me. ¦ הוא מתנדנד. זאת נדנדה מוכרת. אני מכיר אותה. אתם לא. יתרון שלי.
- You could get another chair. ¦ אפשר להביא כיסא אחר.
  32_angry_at_spectators: You could get another HEAD. ¦ אפשר להביא לכם ראש אחר.
- Let me fix it for you. ¦ אפשר לתקן לך אותו. =chair:offer
  17_one_card_sober_shock: No! …No. I do it myself. Every spring. Badly. It’s fine. ¦ לא! …לא. אני עושה את זה לבד. כל אביב. גרוע. זה בסדר.

@topic bramm_s2 story
? after:bramm_about beaten
> You know I’ve beaten you, right? ¦ אתה יודע שכבר ניצחתי אותך, נכון?
09_irritated_lucky: I know what the cards DID. ¦ אני יודע מה הקלפים עשו.
22_fake_calm_after_panic: And I’ve been thinking about it. A normal amount. For a person who doesn’t sleep. ¦ ואני חושב על זה. במידה נורמלית. למי שלא ישן.
- It was luck. ¦ זה היה מזל. =beat:modest
  06_mocking_disbelief: Don’t do that. If it’s luck, I lost to NOTHING. Say you played well. ¦ לא לעשות את זה. אם זה מזל, הפסדתי לכלום. תגידו ששיחקתם טוב.
- I earned it. ¦ הניצחון הזה מגיע לי. =beat:proud
  04_smug_challenge: …Ha. Good. I can’t hate someone who shrugs. ¦ …הא. טוב. קשה לשנוא מישהו שמושך בכתפיים.
- You’ll get me next time. ¦ בפעם הבאה תנצח אתה. =beat:kind
  33_muttering: Don’t be nice. I’ve got nowhere to put it. ¦ לא להיות נחמדים. אין לי איפה לשים את זה.
~
05_impatient: We’re not finished, you and me. That’s all I’m saying. ¦ עוד לא גמרנו, אתם ואני. זה כל מה שאני אומר.
* Since you beat him, he has been thinking about it. A normal amount. ¦ מאז שניצחתם אותו הוא חושב על זה. במידה נורמלית.

@topic bramm_s4 story
? after:hedda_tobb
> Hedda told me about Tobb. ¦ הֶדָה סיפרה לי על טוֹבּ.
13_dont_say_anything: She did. …Did she do the voice? Nobody does the voice. ¦ היא סיפרה. …היא עשתה את הקול? אף אחד לא עושה את הקול.
34_drinking_relaxed: This high. Bald. Made barrels. First thing he ever said to me: “You hold cards like soup.” ¦ בגובה הזה. קירח. ייצר חביות. הדבר הראשון שהוא אמר לי: ״אתה מחזיק קלפים כמו מרק.״
- What was he like to play? ¦ איך היה לשחק מולו?
  07_belly_laugh: HORRIBLE! He hummed! When he had a Curse, he hummed HIGHER! ¦ נורא! הוא זמזם! כשהייתה לו קללה, הוא זמזם גבוה יותר!
- You miss him. ¦ אתה מתגעגע אליו.
  33_muttering: I carry barrels. He made barrels. There’s one in the cellar I won’t let her empty. That’s all. ¦ אני סוחב חביות. הוא בנה חביות. יש אחת במרתף שאני לא נותן לה לרוקן. זה הכול.
- I’m sorry. ¦ צר לי לשמוע.
  36_mug_stops_midair: Yeah. Well. He’d have said you hold cards like soup. ¦ כן. טוב. הוא היה אומר שאתם מחזיקים קלפים כמו מרק.
* Tobb, a small rude cooper, taught him to play. He hummed when he had a Curse. ¦ טוֹבּ, חבתן קטן וגס רוח, לימד אותו לשחק. כשהייתה לו קללה, הוא זמזם.

@topic bramm_s5 story
? after:bramm_s4
> Why “the Unbeaten”? The truth. ¦ למה ״הבלתי־מנוצח״? האמת.
35_drinking_nervous: …Last match we played. Tobb and me. Two rounds each. He says, “My hands are cold, we’ll finish tomorrow.” ¦ …המשחק האחרון שלנו. טוֹבּ ואני. שני סיבובים לכל אחד. הוא אומר: ״הידיים שלי קרות, נגמור מחר.״
33_muttering: So it’s two each. It’ll always be two each. He never beat me. ¦ אז זה שתיים־שתיים. זה תמיד יהיה שתיים־שתיים. הוא אף פעם לא ניצח אותי.
28_good_game_almost_sincere: He’d painted the board for a joke, see. “Bramm the Unbeaten.” I’d lost two hundred times. I hung it up after. ¦ הוא צייר את השלט בתור בדיחה. ״בראם הבלתי־מנוצח״. הפסדתי לו מאתיים פעם. אחר כך תליתי אותו.
- Then it’s true. ¦ אז זה נכון. =tobb:true
  18_one_card_denial: …Yeah. Yeah, it is. Don’t look at me. ¦ …כן. כן, זה נכון. לא להסתכל עליי.
- He’d laugh at you. ¦ הוא היה צוחק עליך. =tobb:laugh
  07_belly_laugh: He’d fall off his chair! He DID, once! That’s why it wobbles! ¦ הוא היה נופל מהכיסא! הוא באמת נפל פעם! בגלל זה הוא מתנדנד!
- I won’t tell anyone. ¦ זה יישאר בינינו. =tobb:secret
  16_rules_lawyer: You’d better not. I’ve got a reputation. It’s mostly volume. ¦ כדאי מאוד. יש לי מוניטין. רובו ווליום.
* His last match with Tobb stopped at two rounds each. Nobody won it, so nobody beat him. ¦ המשחק האחרון שלו עם טוֹבּ נעצר בשתיים־שתיים. אף אחד לא ניצח, אז אף אחד לא ניצח אותו.

@topic bramm_s6 story
? after:bramm_s5 cards:3
> You left a chair out. ¦ הוצאת כיסא.
13_dont_say_anything: It’s the wobbly one. Don’t make a speech. ¦ זה המתנדנד. בלי נאומים.
28_good_game_almost_sincere: Nobody’s sat in it. Six years. It’s bad for the wood. ¦ אף אחד לא ישב בו. שש שנים. זה לא בריא לעץ.
- Sit down in it. ¦ להתיישב. =seat:sat
  26_close_win_relief: …There. Lean left. LEFT. There you go. ¦ …ככה. להישען שמאלה. שמאלה! הנה.
- It’s his chair, Bramm. ¦ זה הכיסא שלו, בראם. =seat:his
  33_muttering: It was. He’d say a chair’s for backsides, not for being sad at. ¦ היה. הוא היה אומר שכיסא זה בשביל לשבת, לא בשביל להיות עצובים מולו.
~
04_smug_challenge: Don’t misunderstand me. I’m still going to beat you. But the table’s a bit dull when you’re not at it. ¦ לא להבין אותי לא נכון. אני עדיין אנצח אתכם. אבל השולחן קצת משעמם כשאתם לא לידו.
* He gave you Tobb’s chair. Lean left. ¦ הוא נתן לכם את הכיסא של טוֹבּ. להישען שמאלה.

@topic bramm_after story
? after:bramm_s6
> Two rounds each, was it? ¦ שתיים־שתיים, נכון?
31_again: You and me? I’d have to count. I’ve counted. Not telling. ¦ ביני לביניכם? צריך לספור. ספרתי. לא מגלה.
34_drinking_relaxed: If I ever say “we’ll finish tomorrow”, don’t let me go home. ¦ אם אני אגיד פעם ״נגמור מחר״, לא לתת לי ללכת הביתה.

@topic bramm_ragna
> What do you make of Ragna? ¦ מה דעתך על ראגנה?
15_defensive_excuse: She laughs at me. With her whole FACE. ¦ היא צוחקת עליי. עם כל הפנים.
33_muttering: Good arm, though. Carried me out once. I was pretending to be asleep. ¦ אבל יש לה ידיים חזקות. פעם סחבה אותי החוצה. עשיתי את עצמי ישן.
@topic bramm_gorvan
> And Gorvan? ¦ וגורבן?
06_mocking_disbelief: He says “well played” when I lose. WELL PLAYED. Who says that? What does he MEAN? ¦ כשאני מפסיד הוא אומר ״שיחקת יפה״. שיחקת יפה! מי אומר דבר כזה? למה הוא מתכוון?
- Maybe he means it. ¦ אולי הוא באמת מתכוון.
  17_one_card_sober_shock: …That’s worse. ¦ …זה עוד יותר גרוע.
- He’s a vampire. ¦ הוא ערפד.
  05_impatient: He’s four hundred and he still shuffles like my aunt. THAT’S what bothers me. ¦ הוא בן ארבע מאות ועדיין טורף קלפים כמו דודה שלי. זה מה שמפריע לי.
@topic bramm_edrin
> You and Edrin go back a long way. ¦ אתה ואדרין מכירים הרבה זמן.
34_drinking_relaxed: When I started here he was already lost. Never moved. I used to sweep round him. ¦ כשהתחלתי לעבוד פה הוא כבר היה אבוד. לא זז. הייתי מטאטא מסביבו.
22_fake_calm_after_panic: He beats me, you know. Then he says sorry. I’d rather be stabbed. ¦ הוא מנצח אותי, אתם יודעים. ואז מתנצל. עדיף שידקרו אותי.

@topic bramm_beat_back
? after:bramm_s2 said:beat=kind
> You’ve been quiet since I was nice to you. ¦ מאז שאמרתי לך משהו נחמד אתה שקט.
33_muttering: “You’ll get me next time.” Who SAYS that? I told the cook. He said it sounded friendly. ¦ ״בפעם הבאה תנצח אתה.״ מי אומר דבר כזה? סיפרתי לטבח. הוא אמר שזה נשמע חברי.
12_mock_generous: So. I’ve decided to allow it. ¦ אז החלטתי לאשר את זה.

@match bramm_m_won
? won !close
09_irritated_lucky: What about it? The light was bad. The deck was bad. You were… there. ¦ מה איתו? האור היה גרוע. החפיסה הייתה גרועה. ואתם… הייתם שם.
- We’ll see about next time. ¦ נראה בפעם הבאה.
  04_smug_challenge: THERE it is. That’s the spirit I’m going to crush. ¦ הנה זה! את הרוח הזאת אני הולך למחוץ.
- You played well. ¦ שיחקת טוב.
  06_mocking_disbelief: Don’t pity me. …Which bit? Which bit was good? ¦ בלי רחמים. …איזה חלק? איזה חלק היה טוב?
- Should I buy you a drink, champion? ¦ להזמין אותך לשתות, אלוף?
  12_mock_generous: I see what you did there. Yes. ¦ ראיתי מה עשיתם פה. כן.
@match bramm_m_lost
? lost !close
23_gloating: Our last match? You mean MY last match. You were in the audience. ¦ המשחק האחרון שלנו? שלי. אתם הייתם בקהל.
- Enjoy it while it lasts. ¦ תיהנה כל עוד זה נמשך.
  25_victory_to_tavern: I AM! Look at me! This is me enjoying it! ¦ אני נהנה! תסתכלו! ככה זה נראה!
- Teach me that last move. ¦ תלמד אותי את המהלך האחרון.
  27_smug_unbeaten: …Nobody’s ever asked me that. No. Maybe. Watch my left hand. ¦ …אף אחד עוד לא ביקש. לא. אולי. להסתכל על היד השמאלית שלי.
@match bramm_m_close w=2
? close
35_drinking_nervous: That one. I felt that one in my TEETH. ¦ המשחק ההוא. הרגשתי אותו בשיניים.
26_close_win_relief: Don’t tell anyone, but that’s the good kind. ¦ לא לספר לאף אחד, אבל אלה המשחקים הטובים.

@quiet bramm_q1
34_drinking_relaxed: …Hm? No. I’m not thinking. I’m resting my face. ¦ …מה? לא. אני לא חושב. אני מרגיע את הפנים.
@quiet bramm_q2
16_rules_lawyer: You know what’s wrong with Shields? People USE them. ¦ יודעים מה הבעיה עם מגנים? אנשים משתמשים בהם.
@quiet bramm_q3
05_impatient: You’re just sitting there. It’s not bad. Don’t get used to it. ¦ אתם סתם יושבים פה. לא נורא. לא להתרגל.
@bye bramm_b1
25_victory_to_tavern: Go on! Tell people you met me! ¦ קדימה! לספר לאנשים שפגשתם אותי!
@bye bramm_b2
33_muttering: Fine. Leave. I’ve got plenty of people to talk to. EDRIN! ¦ בסדר. ללכת. יש לי המון אנשים לדבר איתם. אדרין!

@rep cursebringer
33_muttering: I don’t care what they’re calling you. ¦ לא אכפת לי איך קוראים לכם.
15_defensive_excuse: …Who came up with it? It’s not that good. Who was it? ¦ …מי המציא את זה? זה לא כזה טוב. מי זה היה?
@rep unbroken
29_defeated_disbelief: That’s MY word! That’s nearly my word! They just took the “beat” out! ¦ זאת המילה שלי! זה כמעט מה שכתוב לי על השלט!
@rep generous
12_mock_generous: I’ve always said so. My mug’s empty, by the way. Unrelated. ¦ תמיד אמרתי. דרך אגב, הכוס שלי ריקה. בלי קשר.
@rep wanderer
08_dismissive_lucky: Good name for someone who keeps running away from a rematch. ¦ שם טוב למי שכל הזמן בורח ממשחק חוזר.
@rep problem
32_angry_at_spectators: WHO said that? I haven’t got a problem! I’ve got a TEMPORARY ARRANGEMENT! ¦ מי אמר?! אין לי בעיה! יש לי הסדר זמני!
@rep patient
05_impatient: Patient? You’re SLOW. I’ve grown a beard during your turns. I’ve shaved it. ¦ סבלנות? זאת איטיות. גידלתי זקן בתורות שלכם. הספקתי גם לגלח.
@rep cork
06_mocking_disbelief: Because you WON’T STAY DOWN. I push, you pop. It’s exhausting. ¦ כי אתם לא נשארים למטה. אני דוחף, אתם קופצים. זה מתיש.
@rep ear
13_dont_say_anything: Good ear? What’ve people been telling you? What did RAGNA tell you? ¦ אוזן טובה? מה סיפרו לכם? מה ראגנה סיפרה לכם?

@slip bramm_sw1 won
- We’ll see about that rematch. ¦ נראה אותך במשחק החוזר.
  04_smug_challenge: Oh, we’ll SEE about it. I’m seeing about it already. ¦ עוד נראה! אני כבר רואה!
- You played well. ¦ שיחקת טוב.
  33_muttering: …You’re not supposed to say that to me. It’s against something. ¦ …אסור להגיד לי דברים כאלה. זה נגד משהו.
- A drink, champion? ¦ משקה, אלוף?
  12_mock_generous: “Champion.” You’re enjoying this. A large one. ¦ ״אלוף.״ אתם נהנים מזה. כוס גדולה.
@slip bramm_sw2 won
- Was it the chair? ¦ זה היה הכיסא?
  15_defensive_excuse: It was PARTLY the chair! ¦ זה היה בחלקו הכיסא!
- Say it. Say I won. ¦ תגיד את זה. תגיד שניצחתי.
  30_defeated_sulk: You w— no. My jaw locked. Shame. ¦ ניצ… לא. ננעלה לי הלסת. חבל.
- Nobody saw. ¦ אף אחד לא ראה.
  06_mocking_disbelief: EDRIN saw! …Never mind. You’re right. Nobody saw. ¦ אדרין ראה! …עזבו. צודקים. אף אחד לא ראה.
@slip bramm_sl1 lost
- Enjoy it. I’ll be back. ¦ תיהנה. אני עוד אחזור.
  23_gloating: They ALL say that! And I LOVE it! ¦ כולם אומרים את זה! ואני מת על זה!
- Lucky. ¦ מזל.
  29_defeated_disbelief: That’s MY line! ¦ זה המשפט שלי!
- Fair enough. Well played. ¦ הוגן. שיחקת יפה.
  28_good_game_almost_sincere: …Huh. Tobb used to say that. Nobody. Forget it. ¦ …הא. טוֹבּ היה אומר את זה. לא משנה מי. תשכחו.
`;
