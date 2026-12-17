// Ragna. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello ragna_h_first
? !met
game_gets_interesting: A new face! Good. I’m Ragna. Sit down, I was getting bored. ¦ פנים חדשות! יופי. אני ראגנה. יש מקום, כבר התחיל להיות לי משעמם.
@hello ragna_h_any
default_focused: No cards? All right. Then tell me something interesting. ¦ בלי קלפים? בסדר. אז אני רוצה לשמוע משהו מעניין.
@hello ragna_h_any2
calm_after_outburst: Sit down. I’ve been on my feet all day. ¦ יש כאן מקום. אני עומדת על הרגליים כל היום.
@hello ragna_h_won w=2
? won
match_loss_respect: You beat me last time, and you still come over to talk. I like that. ¦ ניצחת אותי בפעם הקודמת, ועדיין באת לדבר. זה מוצא חן בעיניי.
@hello ragna_h_lost w=2
? lost
round_loss_respect: You lost to me, and you came over anyway. Most people pretend they’re busy. ¦ הפסדת לי, ובכל זאת באת לדבר. רוב האנשים מעמידים פנים שהם עסוקים.
@hello ragna_h_away w=3
? away
impatient_focus: Where were you? It’s been dull here. I talked to Edrin about soup for an hour. ¦ איפה היית? היה פה משעמם. דיברתי עם אדרין על מרק שעה שלמה.
@hello ragna_h_earned w=4 word
? after:bramm_s2 said:beat=proud
match_loss_energized: Bramm says you beat him and then told him you’d earned it. To his face! I was so pleased I told Gorvan. ¦ בראם אומר שניצחת אותו, ואז אמרת לו שזה הגיע לך. בפנים! כל כך שמחתי שסיפרתי לגורבן.
- How did he take it? ¦ ואיך הוא לקח את זה?
  more_like_it: He’s told everyone. I think he’s proud of who he lost to. ¦ הוא סיפר לכולם. נדמה לי שהוא גאה במי שניצח אותו.
- It was true. ¦ זאת האמת.
  round_win: That’s why I liked it. ¦ בגלל זה זה מצא חן בעיניי.
@hello ragna_h_left w=4 once
? after:ragna_stakes said:stakes=left
calm_after_outburst: You could have asked me again. About why I don’t do careful. ¦ היה אפשר לשאול אותי שוב. למה אני לא יודעת להיזהר.
- You didn’t want me to. ¦ לא רצית שאשאל.
  focus_self: No. …Thank you[, {you}]. ¦ לא. …תודה[, {you}].
- I can wait. ¦ לי לא דחוף.
  match_loss_respect: I can’t, usually. I like that you can. ¦ לי בדרך כלל כן. אני אוהבת שלך לא.
@hello ragna_h_kesh w=4 word
? after:kesh_s6 said:spring=stay
round_loss_respect: Kesh told me you hope he’ll stay a while. Good. If he goes, who’s going to sit next to me and complain about the cold? ¦ קֶשׁ סיפר לי שמתחשק לך שהוא יישאר עוד קצת. יופי. אם הוא ילך, מי יישב לידי ויתלונן על הקור?
- Have you told him that? ¦ אמרת לו את זה?
  eyes_on_table: I moved my chair closer. He’s good at signs. ¦ קירבתי את הכיסא שלי. הוא טוב בסימנים.
- You’d miss him. ¦ הוא יחסר לך.
  recovering_focus: Yes. I’m not going to shout that one. ¦ כן. את זה אני לא אצעק.
@hello ragna_h_stay w=3 rest=12
? after:ragna_s6 name late
calm_after_outburst: Stay a moment, {you}. I like it when the room’s this quiet and there’s still somebody in it. ¦ רק עוד רגע, {you}. אני אוהבת כשהמקום כל כך שקט, ועדיין יש בו מישהו.
@hello ragna_h_end w=3 rest=12
? heard:ragna_s6
enjoying_challenge: Somebody’s drinking out of my horn again. I don’t mind any more. ¦ שוב מישהו שותה מהקרן שלי. זה כבר לא מפריע לי.

@topic ragna_about
> Where are you from? ¦ מאיפה הגעת?
default_focused: Stennhall, in the Frostland. Go north until you regret it, then go a bit further. ¦ סְטֶנְהול, בארץ הכפור. נוסעים צפונה עד שמתחרטים, ואז עוד קצת.
calm_after_outburst: One long hall, one fire, sixty people all talking at once. If you wanted the salt, you had to shout. ¦ אולם אחד ארוך, אש אחת, שישים איש שמדברים ביחד. מי שרצה מלח היה צריך לצעוק.
- That explains a lot. ¦ זה מסביר הרבה. =home:loud
  match_loss_energized: Yes! People think I’m angry. I’m usually just from a big family. ¦ כן! אנשים חושבים שאני כועסת. אני פשוט ממשפחה גדולה.
- Why did you leave? ¦ למה עזבת? =home:asked
  recovering_focus: I was looking for something. I found it, and now it’s complicated. ¦ חיפשתי משהו. מצאתי, ועכשיו זה מסובך.
- Do you miss it? ¦ יש לך געגועים הביתה?
  recovering_focus: At night, yes. It’s too quiet to sleep here. ¦ בלילה, כן. שקט פה מדי בשביל לישון.
* From Stennhall in the Frostland: one fire, sixty people, everybody shouting for the salt. ¦ מסטנהול שבארץ הכפור: אש אחת, שישים איש, וכולם צועקים שיעבירו את המלח.

@topic ragna_stakes
? heard:ragna_about cards:1
> Why do you always raise the stakes? ¦ למה את תמיד מעלה את ההימור?
enjoying_challenge: Because it’s more fun. ¦ כי זה יותר כיף.
focus_self: And because I was careful once, and I’ve regretted it since. ¦ וכי פעם אחת נזהרתי, ומאז אני מתחרטת על זה.
- What happened? ¦ מה קרה? =stakes:asked
  recovering_focus: Not tonight. Buy me a drink one day and I’ll tell you. ¦ לא הערב. אולי יום אחד, על כוס משקה, אספר.
- Fair enough. ¦ הבנתי. =stakes:left
  round_loss_respect: Thank you. I’ll tell you one day. ¦ תודה. יום אחד אספר.

@topic ragna_s3 story
? after:ragna_stakes drink
> You said there was one time you didn’t. ¦ אמרת שפעם אחת לא העלית.
calm_after_outburst: We had to cross a river. It was winter, and you could hear the ice. My brother wanted everyone over at once. ¦ היינו צריכים לחצות נהר. זה היה חורף, ואפשר היה לשמוע את הקרח. אח שלי רצה שכולם יחצו ביחד.
focus_self: I kept half of them back, to be safe. I thought I was being clever. ¦ השארתי חצי מהאנשים מאחור, ליתר ביטחון. חשבתי שאני חכמה.
angry_at_self: There was a fight waiting on the other side. He needed all of us, and he had half. ¦ בצד השני חיכה לו קרב. הוא היה צריך את כולנו, והיה לו חצי.
- Did he die? ¦ הוא מת?
  recovering_focus: Torvi? No. He came back with nine people, walked past me, and didn’t say a word. I’d rather he’d shouted. ¦ טוֹרְבִי? לא. הוא חזר עם תשעה אנשים, עבר לידי ולא אמר מילה. העדפתי שיצעק.
- You couldn’t have known. ¦ לא יכולת לדעת. =river:kind
  recovering_focus: That’s what everyone says. It’s even true. It doesn’t help much. ¦ ככה כולם אומרים. זה אפילו נכון. זה לא ממש עוזר.
- So now you bet everything. ¦ אז עכשיו את שמה הכול. =river:all
  commanding_start: Yes. If I’m going to lose, I want to know I didn’t keep anything back. ¦ כן. אם אני כבר מפסידה, לפחות שאדע שלא שמרתי כלום בצד.
* At a winter crossing she held half her people back to be safe. Her brother Torvi needed all of them. ¦ בחציית נהר בחורף היא השאירה חצי מהאנשים מאחור, ליתר ביטחון. אחיה טורבי היה צריך את כולם.

@topic ragna_s4 story
? after:ragna_s3
> What did you come here to find? ¦ מה חיפשת כשבאת לכאן?
calm_after_outburst: Behind the bar, third shelf. There’s a drinking horn. ¦ מאחורי הבר, במדף השלישי. יש שם קרן שתייה.
focus_self: It belongs to Stennhall. Torvi took it when he left, and sold it here for a pair of boots. ¦ היא שייכת לסטנהול. טורבי לקח אותה כשעזב, ומכר אותה כאן תמורת זוג מגפיים.
focus_self: My grandmother drank from that horn. Now Bramm does. ¦ סבתא שלי שתתה מהקרן הזאת. עכשיו בראם שותה ממנה.
- You could ask Hedda for it. ¦ אפשר לבקש אותה מהֶדָה.
  angry_at_self: She offered. For nothing, just like that. I couldn’t take it. ¦ היא הציעה. ככה, בחינם. לא יכולתי לקחת.
  judging_wager: I lost it by being careful. I want to win it back properly. ¦ איבדתי אותה כי נזהרתי. אני רוצה לזכות בה בחזרה כמו שצריך.
- Hedda doesn’t play. ¦ הֶדָה לא משחקת.
  recovering_focus: I know. I’ve known for three winters. I didn’t say it was a good plan. ¦ אני יודעת. כבר שלושה חורפים. לא אמרתי שזאת תוכנית טובה.
* Hedda’s mead horn is the drinking horn of Stennhall. Ragna will only take it back if she wins it. Hedda doesn’t play. ¦ קרן יין הדבש של הֶדָה היא קרן השתייה של סטנהול. ראגנה תיקח אותה רק אם תזכה בה. הֶדָה לא משחקת.

@topic ragna_s5 story
? after:ragna_s4 heard:hedda_horn
> I spoke to Hedda about the horn. ¦ דיברתי עם הֶדָה על הקרן.
commanding_start: You did what? ¦ מה עשית?
match_loss_respect: All right. What did she say? ¦ טוב. מה היא אמרה?
- She says Torvi asked after you. ¦ היא אומרת שטורבי שאל עלייך. =torvi:told
  recovering_focus: Did he? What did he ask? ¦ באמת? מה הוא שאל?
  calm_after_outburst: “Is she eating?” …That’s him. He was never going to say more than that. It’s enough. Thank you[, {you}]. ¦ ״היא אוכלת?״ …זה הוא. יותר מזה הוא לא היה אומר בחיים. זה מספיק. תודה[, {you}].
- She says it was worth a hundred pairs of boots. ¦ היא אומרת שהקרן שווה מאה זוגות מגפיים. =torvi:boots
  more_like_it: A hundred? And he took one? He knows how to bargain better than anyone. ¦ מאה? והוא לקח אחד? הוא יודע להתמקח יותר טוב מכולם.
  recovering_focus: So he wasn’t selling it. He left it where I’d come and find it. ¦ אז הוא לא באמת מכר אותה. הוא השאיר אותה במקום שבו אמצא אותה.
* Torvi left the horn where she would find it, and asked Hedda if his sister was eating. ¦ טורבי השאיר את הקרן במקום שבו היא תמצא אותה, ושאל את הֶדָה אם אחותו אוכלת.

@topic ragna_s6 story
? after:ragna_s5 cards:2
> So will you take the horn home? ¦ אז תיקחי את הקרן הביתה?
calm_after_outburst: I held it last night. Hedda put it in my hands and went back to work. ¦ החזקתי אותה אתמול בלילה. הֶדָה שמה לי אותה בידיים וחזרה לעבוד.
focus_self: I thought about hanging it on the wall at home. Then Bramm spilled his mead out of it, and the whole table laughed. ¦ חשבתי לתלות אותה על הקיר בבית. ואז בראם שפך ממנה יין דבש, וכל השולחן צחק.
match_win_good_fight: That’s what it’s for. It isn’t lost. It’s working. ¦ בשביל זה היא קיימת. היא לא אבודה. היא עובדת.
- Then you’ve won it. ¦ אז זכית בה. =horn:won
  match_loss_respect: Maybe I have. I hadn’t thought of it that way. ¦ אולי באמת. לא חשבתי על זה ככה.
- And Torvi? ¦ ומה עם טורבי? =horn:torvi
  round_win: I wrote to him. One line: “I’m eating. Come and play cards.” ¦ כתבתי לו. שורה אחת: ״אני אוכלת. בוא לשחק קלפים.״
* The horn stays behind Hedda’s bar. “It isn’t lost. It’s working.” ¦ הקרן נשארת מאחורי הבר של הֶדָה. ״היא לא אבודה. היא עובדת.״

@topic ragna_after story
? after:ragna_s6
> Any word from Torvi? ¦ יש משהו מטורבי?
match_win_good_fight: He sent a parcel. No letter, just a bag of salt. It’s what we used to shout for at dinner. …I kept the bag. ¦ הוא שלח חבילה. בלי מכתב, רק שק מלח. זה מה שהיינו צועקים עליו בארוחות. …שמרתי את השק.

@topic ragna_bramm
> Do you like Bramm? ¦ את מחבבת את בראם?
more_like_it: He makes a lot of noise, and then he walks the cook home when it’s icy. I like him very much. Don’t tell him. ¦ הוא עושה המון רעש, ואז מלווה את הטבח הביתה כשיש קרח בחוץ. אני מחבבת אותו מאוד. רק שלא ידע.
@topic ragna_hunter
> What about the Bounty Hunter? ¦ ומה עם צייד הראשים?
calm_after_outburst: He checks the door, then the window, and then he sits. Every night. ¦ הוא בודק את הדלת, אחר כך את החלון, ורק אז מתיישב. כל ערב.
recovering_focus: I used to think he was looking for someone. Now I think he’s worried someone is looking for him. ¦ פעם חשבתי שהוא מחפש מישהו. היום נדמה לי שהוא חושש שמישהו מחפש אותו.
@topic ragna_kesh
> Kesh seems to like sitting near you. ¦ נראה שקֶשׁ אוהב לשבת לידך.
calm_after_outburst: He says I’m warm. I thought it was a compliment. Then he moved his chair closer and I realised he was just cold. ¦ הוא אומר שאני חמה. חשבתי שזאת מחמאה. אז הוא קירב את הכיסא, והבנתי שפשוט קר לו.

@topic ragna_river_back
? after:ragna_s3 said:river=all
> Do you ever hold anything back now? ¦ את שומרת משהו בצד היום?
more_like_it: One coin, in my boot, for the road home. You’re the only one who knows. ¦ מטבע אחד, במגף, בשביל הדרך הביתה. זה סוד בינינו.

@match ragna_m_won
? won
enjoying_challenge: You beat me, and you did it well. Where did you learn to play? ¦ ניצחת אותי, ועוד יפה. איפה למדת לשחק?
- From playing you. ¦ ממשחקים מולך. =learned:ragna
  match_loss_energized: Then I’ve only got myself to blame. Good. ¦ אז אין לי את מי להאשים חוץ מעצמי. טוב.
- I got lucky. ¦ היה לי מזל.
  match_loss_fair_enough: Some of it, maybe. You still had to play the cards. Take the win. ¦ אולי קצת. עדיין היה צריך לשחק את הקלפים. הניצחון הזה שלך.
- Was something on your mind? ¦ משהו הטריד אותך?
  match_loss_fair_enough: A little. It’s no excuse. But thank you for asking. ¦ קצת. זה לא תירוץ. אבל תודה ששאלת.
@match ragna_m_lost
? lost
more_like_it: I won, but you didn’t bore me. That’s worth something. ¦ ניצחתי, אבל לא היה לי משעמם מולך לרגע. זה שווה משהו.
- I was too careful. ¦ נזהרתי יותר מדי.
  more_like_it: I know how that feels. Next time, take the risk and see. ¦ אני מכירה את זה. בפעם הבאה שווה לקחת סיכון ולראות.
- I’ll get you next time. ¦ בפעם הבאה אנצח אותך.
  enjoying_challenge: I hope you try. I’d be disappointed otherwise. ¦ אני מקווה. אחרת אתאכזב.

@quiet ragna_q1
focus_self: I can be quiet, you know. People are always surprised. ¦ אני יודעת גם לשתוק. אנשים תמיד מופתעים.
@quiet ragna_q2
calm_after_outburst: At home it was never this quiet. I’m starting to like it. ¦ בבית אף פעם לא היה שקט ככה. אני מתחילה לאהוב את זה.
@quiet ragna_q3
eyes_on_table: My feet hurt. I’m not moving for at least an hour. ¦ כואבות לי הרגליים. אני לא זזה מפה לפחות שעה.
@bye ragna_b1
match_loss_respect: Go on, then. Eat something before you sleep. ¦ טוב, להתראות. לא ללכת לישון בלי לאכול משהו.
@bye ragna_b2
enjoying_challenge: See you soon. Bring a good story next time. ¦ נתראה בקרוב. בפעם הבאה אני רוצה סיפור טוב.

@rep cursebringer
match_loss_respect: The Cursebringer. Not a bad name to have. ¦ ״קללה מהלכת״. כינוי לא רע בכלל.
enjoying_challenge: Just remember I throw them back. ¦ רק כדאי לזכור שאני מחזירה.
@rep unbroken
game_gets_interesting: “The Unbroken.” I’d like to be the one who ends that. No offence. ¦ ״בלי סדק״. אני רוצה להיות זאת ששוברת את הרצף הזה. בלי להיעלב.
@rep generous
calm_after_outburst: At Stennhall, the one who buys the drinks gets the seat by the fire. You’ve earned it. ¦ בסטנהול, מי שמזמין לכולם מקבל את המקום ליד האש. הוא מגיע לך.
@rep wanderer
round_loss_respect: My brother’s a wanderer too. I worry, and then I’m pleased to see him. So. I’m pleased to see you. ¦ גם אח שלי ״רוח דרכים״. אני דואגת, ואז שמחה כשהוא חוזר. אז טוב שחזרת.
@rep problem
round_win: “Bramm’s Problem”! I started that one. I’m very proud of it. ¦ ״הבעיה של בראם״! אני המצאתי את זה. אני גאה בזה מאוד.
@rep patient
impatient_focus: The Patient One. I wish I had that. I’m always halfway through my turn before it starts. ¦ ״סבלנות של אבן״. הלוואי עליי. אני תמיד כבר באמצע התור לפני שהוא מתחיל.
@rep cork
enjoying_challenge: The Cork! You’re losing, you’re losing, and then you’re not. I love watching it. Not from across the table. ¦ ״הפקק״! מפסידים, מפסידים, ופתאום לא. אני מתה לראות את זה. רק לא כשזה מולי.
@rep ear
focus_self: The Good Ear. It’s true. I’ve told you more than I meant to. ¦ ״אוזן טובה״. זה נכון. סיפרתי לך יותר ממה שהתכוונתי.

@slip ragna_sw1 won
- Double or nothing? ¦ כפול או כלום?
  match_loss_energized: Yes! You never have to ask me that. ¦ כן! אותי אף פעם לא צריך לשאול.
- That was close. ¦ זה היה צמוד.
  enjoying_challenge: It was good! I like the ones where I can’t tell who’s winning. ¦ זה היה טוב! אני הכי אוהבת כשלא יודעים מי מנצח.
- Are your hands shaking? ¦ הידיים שלך רועדות?
  recovering_focus: A bit. That’s how I know it was a good game. ¦ קצת. ככה אני יודעת שזה היה משחק טוב.
@slip ragna_sw2 won
- What went wrong? ¦ מה השתבש?
  angry_at_self: I rushed. I always rush. Don’t tell Gorvan he was right. ¦ מיהרתי. אני תמיד ממהרת. רק שגורבן לא ידע שהוא צדק.
- The drinks are on me. ¦ השתייה עליי.
  round_loss_respect: You won, and you’re buying? You were brought up well. ¦ גם ניצחת וגם השתייה שלך? קיבלת חינוך טוב.
- I was scared the whole time. ¦ פחדתי לאורך כל הדרך.
  match_loss_respect: So was I, a little. It’s no fun otherwise. ¦ גם אני, קצת. אחרת זה לא כיף.
@slip ragna_sl1 lost
- Again. ¦ שוב.
  match_loss_energized: That’s what I like to hear! ¦ את זה אני אוהבת לשמוע!
- I played it too safe. ¦ שיחקתי זהיר מדי.
  focus_self: Then don’t, next time. Believe me, it’s the careful ones you regret. ¦ אז בפעם הבאה לא. אני יודעת מניסיון, על הזהירות מתחרטים.
- You’re scary when you play. ¦ את מפחידה כשאת משחקת.
  player_one_card_pleased: Really? Thank you! ¦ באמת? תודה!
`;
