// Ragna. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello ragna_h_first
? !met
judging_wager: New. Standing up straight. Good start. Sit. ¦ פרצוף חדש. עומדים זקוף. התחלה טובה. לשבת.
@hello ragna_h_any
default_focused: No cards? Then talk like you play. Fast. ¦ בלי קלפים? אז לדבר כמו שמשחקים. מהר.
@hello ragna_h_any2
calm_after_outburst: Good. Someone who isn’t shouting. …That was me. I was shouting. ¦ טוב. מישהו שלא צועק. …זאת הייתי אני. אני צעקתי.
@hello ragna_h_won w=2
? won
match_loss_respect: You. I told my brother about you. He’s not here. I told him anyway. ¦ אתם. סיפרתי עליכם לאח שלי. הוא לא כאן. סיפרתי לו בכל זאת.
@hello ragna_h_lost w=2
? lost
round_loss_respect: You lost and you came over to talk. Most people find a reason to look at the fire. ¦ הפסדתם ובאתם לדבר. רוב האנשים פתאום מסתכלים על האש.
@hello ragna_h_away w=3
? away
impatient_focus: Where WERE you? I had to talk to Edrin. About SOUP. ¦ איפה הייתם?! נאלצתי לדבר עם אדרין. על מרק.
@hello ragna_h_end w=3 rest=12
? heard:ragna_s6
enjoying_challenge: Hear that? Somebody’s drinking out of my horn. Badly. It’s WONDERFUL. ¦ שומעים? מישהו שותה מהקרן שלי. גרוע. זה נהדר.

@topic ragna_about
> Where are you from? ¦ מאיפה הגעת?
default_focused: Stennhall. Frostland. Go north until your teeth hurt, then keep going. ¦ סְטֶנְהול. ארץ הכפור. ללכת צפונה עד שכואבות השיניים, ואז להמשיך.
calm_after_outburst: Long hall. One fire. Sixty people all talking at once. If you wanted the salt, you SHOUTED. ¦ אולם ארוך. אש אחת. שישים איש שמדברים ביחד. מי שרצה מלח, צעק.
- That explains a lot. ¦ זה מסביר הרבה.
  round_win_too_easy: HA! Yes! I’m not angry! I’m asking for the SALT! ¦ הא! כן! אני לא כועסת! אני מבקשת מלח!
- Why did you leave? ¦ למה עזבת? =left:asked
  judging_wager: I’m looking for something. I found it. Now it’s complicated. ¦ אני מחפשת משהו. מצאתי. עכשיו זה מסובך.
- Do you miss it? ¦ הבית חסר לך?
  recovering_focus: Quiet rooms. That’s what I can’t get used to. ¦ חדרים שקטים. לזה אני לא מתרגלת.
* From Stennhall in the Frostland: one fire, sixty people, everybody shouting for the salt. ¦ מסטנהול שבארץ הכפור: אש אחת, שישים איש, וכולם צועקים שיעבירו את המלח.

@topic ragna_stakes
? heard:ragna_about cards:1
> Why do you always raise the stakes? ¦ למה את תמיד מעלה את ההימור?
double_it: Because I can. ¦ כי אני יכולה.
focus_self: …And because I didn’t, once. ¦ …וכי פעם אחת לא העליתי.
- What happened? ¦ מה קרה? =stakes:asked
  dont_distract_me: Not tonight. Ask me when there’s less in my cup. Or more. ¦ לא הערב. לשאול כשיהיה לי פחות בכוס. או יותר.
- Fair enough. ¦ הבנתי.
  round_loss_respect: Good. You know when to leave a card on the table. ¦ טוב. אתם יודעים מתי להשאיר קלף על השולחן.

@topic ragna_s3 story
? after:ragna_stakes drink
> You said there was one time you didn’t. ¦ אמרת שפעם אחת לא העלית.
calm_after_outburst: A river. Winter. Ice you could hear. My brother wanted everyone across at once. ¦ נהר. חורף. קרח שאפשר לשמוע. אח שלי רצה שכולם יחצו ביחד.
focus_self: I kept half of them back. To be safe. I was so CLEVER. ¦ השארתי חצי מהם מאחור. ליתר ביטחון. הייתי כל כך חכמה.
angry_at_self: There was something on the other side. He needed all of us. He had half. ¦ היה משהו בצד השני. הוא היה צריך את כולנו. היה לו חצי.
- Did he die? ¦ הוא מת?
  recovering_focus: Torvi? No. He walked back over the ice with nine people and didn’t say a word to me. I’d have liked a word. ¦ טוֹרְבִי? לא. הוא חזר על הקרח עם תשעה אנשים ולא אמר לי מילה. רציתי מילה.
- You couldn’t have known. ¦ לא יכולת לדעת. =river:kind
  judging_wager: That’s what people say. It’s true. It doesn’t help. Pass the bread. ¦ זה מה שאומרים. זה נכון. זה לא עוזר. להעביר את הלחם.
- So now you bet everything. ¦ אז עכשיו את שמה הכול. =river:all
  commanding_start: EVERYTHING. Every time. If I lose, I lose with my whole hand out. ¦ הכול. כל פעם. אם אני מפסידה, זה עם כל היד בחוץ.
* At a winter crossing she held half her people back to be safe. Her brother Torvi needed all of them. ¦ בחציית נהר בחורף היא השאירה חצי מהאנשים מאחור, ליתר ביטחון. אחיה טורבי היה צריך את כולם.

@topic ragna_s4 story
? after:ragna_s3
> What did you come here to find? ¦ מה באת לחפש כאן?
judging_wager: Look behind the bar. Third shelf. No. Don’t LOOK. …Did you see it? ¦ להסתכל מאחורי הבר. מדף שלישי. לא. לא להסתכל! …ראיתם?
focus_self: The horn. That’s Stennhall’s. Torvi took it when he left. Sold it here for a pair of boots. ¦ הקרן. היא של סטנהול. טורבי לקח אותה כשעזב. מכר אותה כאן בשביל זוג מגפיים.
forced_draw_angry: My grandmother drank from that horn. Now BRAMM drinks from it. ¦ סבתא שלי שתתה מהקרן הזאת. עכשיו בראם שותה ממנה.
- Ask Hedda for it. ¦ תבקשי אותה מהֶדָה.
  noise_fury: She OFFERED! For NOTHING! Like a coat somebody left behind! ¦ היא הציעה! בחינם! כאילו זה מעיל ששכחו!
  judging_wager: I’ll win it. Properly. Across a table. ¦ אני אזכה בה. כמו שצריך. ליד שולחן.
- Hedda doesn’t play. ¦ הֶדָה לא משחקת.
  angry_at_self: I KNOW she doesn’t play! THREE WINTERS I’ve known! ¦ אני יודעת שהיא לא משחקת! שלושה חורפים אני יודעת!
* Hedda’s mead horn is the drinking horn of Stennhall. Ragna will only take it back if she wins it. Hedda doesn’t play. ¦ קרן יין הדבש של הֶדָה היא קרן השתייה של סטנהול. ראגנה תיקח אותה רק אם תזכה בה. הֶדָה לא משחקת.

@topic ragna_s5 story
? after:ragna_s4 heard:hedda_horn
> I spoke to Hedda about the horn. ¦ דיברתי עם הֶדָה על הקרן.
commanding_start: You WHAT? ¦ מה עשיתם?!
judging_wager: …What did she say? ¦ …מה היא אמרה?
- She says Torvi asked after you. ¦ היא אומרת שטורבי שאל עלייך. =torvi:told
  recovering_focus: …Asked what? ¦ …מה הוא שאל?
  calm_after_outburst: “Is she eating?” …That’s him. That’s all you’d ever get. That’s a whole song, from him. ¦ ״היא אוכלת?״ …זה הוא. יותר מזה לא מקבלים. אצלו זה שיר שלם.
- She says it was worth a hundred pairs of boots. ¦ היא אומרת שהקרן שווה מאה זוגות מגפיים. =torvi:boots
  round_win_too_easy: A hundred! HA! And he took ONE! He can bargain! He bargains like a… ¦ מאה! הא! והוא לקח אחד! הוא דווקא יודע להתמקח! הוא מתמקח כמו…
  recovering_focus: He wanted me to find it. He left it where people would be loud. ¦ הוא רצה שאמצא אותה. הוא השאיר אותה במקום שיש בו רעש.
* Torvi left the horn somewhere loud, and asked Hedda if his sister was eating. ¦ טורבי השאיר את הקרן במקום רועש, ושאל את הֶדָה אם אחותו אוכלת.

@topic ragna_s6 story
? after:ragna_s5 cards:2
> So will you take the horn home? ¦ אז תיקחי את הקרן הביתה?
calm_after_outburst: I had it in my hands last night. Hedda put it there and walked off. ¦ החזקתי אותה אתמול בלילה. הֶדָה שמה לי אותה ביד והלכה.
focus_self: I thought: a wall. I’d hang it on a wall. And then Bramm spilled on it and eleven people laughed. ¦ חשבתי: קיר. אתלה אותה על קיר. ואז בראם שפך עליה, ואחד־עשר איש צחקו.
match_win_good_fight: That’s what it’s FOR. It isn’t lost. It’s working. ¦ בשביל זה היא קיימת! היא לא אבודה. היא עובדת.
- Then you’ve won it. ¦ אז זכית בה. =horn:won
  match_loss_respect: …Across a table. Yes. All right. I’ll allow that. ¦ …ליד שולחן. כן. בסדר. אני מקבלת.
- And Torvi? ¦ ומה עם טורבי? =horn:torvi
  judging_wager: I sent a letter. One line. “I’m eating. Come and lose to me.” ¦ שלחתי מכתב. שורה אחת. ״אני אוכלת. בוא להפסיד לי.״
* The horn stays behind Hedda’s bar. “It isn’t lost. It’s working.” ¦ הקרן נשארת מאחורי הבר של הֶדָה. ״היא לא אבודה. היא עובדת.״

@topic ragna_after story
? after:ragna_s6
> Any word from Torvi? ¦ יש משהו מטורבי?
round_win_too_easy: A parcel. No letter. SALT. A whole bag of SALT! ¦ חבילה. בלי מכתב. מלח! שק שלם של מלח!

@topic ragna_bramm
> Do you like Bramm? ¦ את מחבבת את בראם?
round_win_too_easy: He’s like a dog barking at a door. There’s nobody at the door. He KNOWS there’s nobody. He barks. I love him. Don’t tell him. ¦ הוא כמו כלב שנובח על דלת. אין אף אחד בדלת. הוא יודע שאין. הוא נובח. אני מתה עליו. לא לספר לו.
@topic ragna_hunter
> What about the Bounty Hunter? ¦ ומה עם צייד הראשים?
judging_wager: He checks the door. Then the window. Then he sits. Every night, the same. ¦ הוא בודק את הדלת. אחר כך את החלון. אחר כך מתיישב. כל ערב אותו דבר.
keep_up: That’s not a man who hunts. That’s a man who’s been hunted. ¦ ככה לא מתנהג מי שצד. ככה מתנהג מי שצדו אותו.
@topic ragna_kesh
> Kesh seems to like sitting near you. ¦ נראה שקֶשׁ אוהב לשבת לידך.
calm_after_outburst: I’m warm. He told me so. “You are warm.” Then he moved his chair. Best compliment I’ve had this year. ¦ אני חמה. ככה הוא אמר. ״את חמה.״ והזיז את הכיסא. המחמאה הכי טובה שקיבלתי השנה.

@topic ragna_river_back
? after:ragna_s3 said:river=all
> Do you ever hold anything back now? ¦ את שומרת משהו בצד היום?
judging_wager: One coin. In my boot. For the road home. …If you tell Bramm, I’ll know it was you. ¦ מטבע אחד. במגף. בשביל הדרך הביתה. …אם בראם ישמע על זה, אדע ממי.

@match ragna_m_won
? won
enjoying_challenge: Let’s talk about it! Where did you learn to hit like that? ¦ בואו נדבר על זה! איפה למדתם להרביץ ככה?
- From you. ¦ ממך. =learned:ragna
  match_loss_energized: HA! I KNEW it felt familiar! ¦ הא! ידעתי שזה מוכר לי!
- I got lucky. ¦ היה לי מזל.
  forced_draw_angry: Don’t you dare give it to luck. Luck didn’t sit there. You sat there. ¦ שלא תעזו לתת את זה למזל. המזל לא ישב שם. אתם ישבתם שם.
- You were distracted. ¦ דעתך הייתה מוסחת.
  judging_wager: …I was. It won’t happen twice. Thank you for telling me the truth. ¦ …נכון. לא יקרה פעמיים. תודה שאמרתם את האמת.
@match ragna_m_lost
? lost
match_win_rematch: You stopped halfway. I saw it. You had a good card and you got scared of it. ¦ עצרתם באמצע. ראיתי. היה לכם קלף טוב ונבהלתם ממנו.
- You’re right. ¦ את צודקת.
  more_like_it: Good. Say that out loud once and it stops being true. ¦ טוב. אומרים את זה פעם אחת בקול, וזה כבר לא נכון.
- I was saving it. ¦ שמרתי אותו.
  angry_at_self: For WHAT? Take it from me. There’s no later. ¦ בשביל מה?! תאמינו לי. אין אחר כך.

@quiet ragna_q1
focus_self: …What? I can be quiet. I’m being quiet NOW. ¦ …מה? אני יודעת להיות בשקט. אני עכשיו בשקט!
@quiet ragna_q2
calm_after_outburst: At home nobody sits like this unless somebody’s died. It’s nice. It’s nicer here. ¦ אצלנו יושבים ככה רק כשמישהו מת. זה נחמד. כאן זה יותר נחמד.
@quiet ragna_q3
eyes_on_table: Give me your hand. …No calluses. Cards only. We’ll fix that. ¦ לתת לי יד. …אין יבלות. רק קלפים. נטפל בזה.
@bye ragna_b1
keep_up: Go. Eat something. That’s not a suggestion. ¦ ללכת. לאכול משהו. זאת לא הצעה.
@bye ragna_b2
commanding_start: Next time bring gold! Or a story! I take both! ¦ בפעם הבאה להביא זהב! או סיפור! אני מקבלת גם וגם!

@rep cursebringer
match_loss_respect: They call you that now. Not a bad reputation to have. ¦ ככה קוראים לכם עכשיו. לא מוניטין רע.
enjoying_challenge: Send one my way. I get lonely. ¦ תשלחו אחת גם אליי. משעמם לי.
@rep unbroken
judging_wager: Unbroken. Good. Now I know exactly where to hit. ¦ בלי סדק. טוב. עכשיו אני יודעת בדיוק איפה להרביץ.
@rep generous
calm_after_outburst: At Stennhall the one who pours sits by the fire. Here. Move over. Sit by the fire. ¦ בסטנהול מי שמוזג יושב ליד האש. הנה. לזוז. לשבת ליד האש.
@rep wanderer
round_loss_respect: My brother’s one of those. You can be angry with them, or you can leave a light on. I do both. ¦ גם אח שלי כזה. אפשר לכעוס על אנשים כאלה, ואפשר להשאיר להם אור. אני עושה גם וגם.
@rep problem
round_win_too_easy: HAHA! I started that one! I’m having it carved! ¦ חחח! אני התחלתי עם זה! אני אחרוט את זה!
@rep patient
impatient_focus: Patient. I can’t do it. I tried once. I bit a spoon. ¦ סבלנות. אני לא מסוגלת. ניסיתי פעם. נשכתי כפית.
@rep cork
enjoying_challenge: You can’t sink it! You can SIT on it! It comes up and hits you in the face! YES! ¦ אי אפשר להטביע אותו! אפשר לשבת עליו! הוא עולה ונותן מכה בפרצוף! כן!
@rep ear
focus_self: …I told you about the river. I haven’t told anyone about the river. So. Yes. ¦ …סיפרתי לכם דברים שאני לא מספרת. אז כן. אני מבינה למה.

@slip ragna_sw1 won
- Double or nothing? ¦ כפול או כלום?
  match_loss_energized: YES! Don’t ask me! You never have to ASK me! ¦ כן! לא לשאול אותי! אף פעם לא צריך לשאול!
- That was close. ¦ זה היה צמוד.
  enjoying_challenge: It was GOOD. Close is only how it looks from outside. ¦ זה היה טוב! צמוד זה רק איך שזה נראה מבחוץ.
- Are your hands shaking? ¦ הידיים שלך רועדות?
  recovering_focus: …Yes. Isn’t it great? ¦ …כן. נכון שזה נהדר?
@slip ragna_sw2 won
- You raised too early. ¦ העלית מוקדם מדי.
  angry_at_self: There’s no such thing as— …Show me. Show me where. ¦ אין דבר כזה… להראות לי. להראות לי איפה.
- The drinks are on me. ¦ השתייה עליי.
  round_loss_respect: Winner pours. You were raised right. ¦ המנצחים מוזגים. חינכו אתכם טוב.
- I was scared the whole time. ¦ פחדתי לאורך כל הדרך.
  match_loss_respect: Good. So was I. That’s what it’s made of. ¦ טוב. גם אני. מזה זה עשוי.
@slip ragna_sl1 lost
- Again. ¦ שוב.
  match_win_rematch: THAT’S the word! ¦ זאת המילה!
- I held back. ¦ שמרתי בצד.
  focus_self: Don’t. …Next time, don’t. I mean it. ¦ לא. …בפעם הבאה לא. אני רצינית.
- You’re terrifying. ¦ את מפחידה.
  round_win_too_easy: Thank you! That’s so kind! ¦ תודה! כמה נחמד!
`;
