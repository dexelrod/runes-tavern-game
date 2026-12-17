// Kesh. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello kesh_h_first
? !met
close_observation: We have not met. I am Kesh. Sit this side, it is warmer. ¦ עוד לא נפגשנו. אני קֶשׁ. כדאי לשבת בצד הזה, חם יותר.
@hello kesh_h_any
default_observant: Good, you came. The room is quieter than usual. It is a good night for talking. ¦ טוב שבאת. שקט פה מהרגיל. ערב טוב לשיחה.
@hello kesh_h_any2
watching_fire: No cards tonight? That is fine. I like company either way. ¦ בלי קלפים הערב? זה בסדר. חברה טובה נעימה לי גם ככה.
@hello kesh_h_won w=2
? won
match_loss_knowing_smile: You beat me last time. Sit. I have been thinking about how you did it. ¦ ניצחת אותי בפעם הקודמת. אני עוד חושב איך עשית את זה.
@hello kesh_h_late w=2
? late
watching_fire: It is late. People are more honest at this hour. I like it. ¦ כבר מאוחר. בשעה כזאת אנשים כנים יותר. אני אוהב את זה.
@hello kesh_h_away w=3
? away
expected_result: It has been a while. I am glad the road brought you back. ¦ עבר זמן. טוב שהדרך החזירה אותך לכאן.
@hello kesh_h_back w=4 rest=12
? after:kesh_s5 away name
match_loss_knowing_smile: I am glad you came back, {you}. ¦ אני שמח שחזרת, {you}.
@hello kesh_h_stone w=4 word
? after:kesh_stone said:stone=plain
dry_amusement: Veyra has been very pleasant to me since yesterday. I told her what you said about the stone. She thinks she has an ally. ¦ ויירה נחמדה אליי מאוד מאז אתמול. סיפרתי לה מה אמרת על האבן. היא חושבת שמצאה תמיכה.
- She does. ¦ היא צודקת.
  player_good_move_approval: Good. She should have one. I enjoy it more when I am outnumbered. ¦ טוב. מגיע לה. אני נהנה יותר כשאני במיעוט.
- I’m on nobody’s side. ¦ אני לא בצד של אף אחד.
  turning_rune: The stone says the same. ¦ גם האבן אומרת את זה.
@hello kesh_h_mark w=3 once
? after:kesh_after heard:edrin_about
close_observation: Edrin asked me which of our marks means “welcome”. He has been practising it on the table, with his finger, in spilled cider. ¦ אדרין שאל אותי איזה מהסימנים שלנו אומר ״ברוכים הבאים״. הוא מתאמן עליו על השולחן, עם האצבע, בסיידר שנשפך.
dry_amusement: So far he has written “dog”. ¦ בינתיים הוא כתב ״כלב״.
@hello kesh_h_end w=3 rest=12
? heard:kesh_s6
match_loss_knowing_smile: Yes, I am still here. I said spring. I did not say which one. ¦ כן, אני עדיין כאן. אמרתי באביב. לא אמרתי באיזה.

@topic kesh_about
> Where are you travelling to? ¦ לאן אתה הולך?
dry_amusement: Around, in the end. My people walk one great circle. ¦ בסוף, במעגל. בני עמי הולכים במעגל אחד גדול.
intro_quiet_signs: It takes a whole life. If you are lucky, you come back to the place where you took your first steps. ¦ הוא נמשך חיים שלמים. מי שיש לו מזל חוזר למקום שבו עשה את הצעדים הראשונים שלו.
- And if you’re not lucky? ¦ ומי שאין לו מזל?
  dry_annoyance: Then you stop at a tavern for a while. It is not so bad. ¦ אז עוצרים לזמן מה בפונדק. זה לא כל כך נורא.
- Where are they now? ¦ ואיפה הם עכשיו? =people:asked
  watching_fire: Ahead of me. How far, I do not know. ¦ לפניי. כמה רחוק, אני לא יודע.
- So you always end up where you started. ¦ אז תמיד חוזרים להתחלה.
  player_good_move_approval: Yes. But you are older when you get there, so it looks different. ¦ כן. אבל מגיעים לשם מבוגרים יותר, אז הכול נראה אחרת.
* He is one of the Walking People, whose road is a circle as long as a life. ¦ הוא מהעם ההולך. הדרך שלהם היא מעגל שנמשך חיים שלמים.

@topic kesh_stone
? heard:kesh_about
> What is that stone? ¦ מה זאת האבן הזאת?
intro_rune_touch: A piece of our hearth. When we break camp, we share out its stones, and everyone carries one. ¦ חתיכה מהאח שלנו. כשעוזבים מחנה מחלקים את האבנים, וכל אחד לוקח אחת.
turning_rune: They say it warms when another piece is near. ¦ אומרים שהיא מתחממת כשיש חתיכה אחרת בסביבה.
- Has it ever warmed? ¦ היא התחממה אי פעם?
  watching_fire: I always hold it by the fire, so I cannot be sure. Perhaps I do that on purpose. ¦ אני תמיד מחזיק אותה ליד האש, אז קשה לדעת. אולי אני עושה את זה בכוונה.
- So it can’t tell the future. ¦ אז היא לא יודעת את העתיד. =stone:plain
  dry_amusement: No. But people assume it can, and I do not always correct them. ¦ לא. אבל אנשים מניחים שכן, ואני לא תמיד מתקן אותם.
* His stone is a piece of his people’s hearth. It is meant to warm when another piece is near. ¦ האבן שלו היא חתיכה מהאח של בני עמו. היא אמורה להתחמם כשחתיכה אחרת קרובה.

@topic kesh_s3 story
? after:kesh_stone cards:1
> Why aren’t you with them? ¦ למה אתה לא איתם?
watching_fire: We sleep through the deep cold, all of us together, somewhere warm. Then we wake and walk on. ¦ בקור הגדול אנחנו ישנים, כולם ביחד, במקום חם. אחר כך מתעוררים וממשיכים ללכת.
plans_disrupted: One spring I woke alone. The ashes of our fire were nine days old. ¦ אביב אחד התעוררתי לבד. האפר של המדורה שלנו היה בן תשעה ימים.
- They left you? ¦ הם השאירו אותך לבד? =left:angry
  kesh_draw: They tried to wake me. I am told I said, “In a moment.” ¦ הם ניסו להעיר אותי. נאמר לי שעניתי: ״עוד רגע״.
- You must have been frightened. ¦ בטח נבהלת. =left:kind
  close_observation: I was hungry first. By the time I was frightened, I had at least eaten. ¦ קודם הייתי רעב. כשהגיע הפחד, לפחות כבר אכלתי.
* One spring he overslept, and woke alone. The ashes of the camp were nine days old. ¦ אביב אחד הוא לא התעורר בזמן, ונשאר לבד. האפר של המחנה היה בן תשעה ימים.

@topic kesh_s4 story
? after:kesh_s3
> So the signs you read… ¦ אז הסימנים שאתה קורא…
intro_studying_table: My people leave marks for each other. On gates, on wells, under tables. “Dog.” “Good water.” “Say nothing about the hat.” ¦ בני עמי משאירים סימנים זה לזה. על שערים, על בארות, מתחת לשולחנות. ״כלב.״ ״מים טובים.״ ״לא להגיד כלום על הכובע.״
dry_amusement: If you search for one kind of sign long enough, you start seeing them everywhere. Even in cards. It is a habit, not a gift. ¦ מי שמחפש סימנים מספיק זמן, מתחיל לראות אותם בכל מקום. גם בקלפים. זה הרגל, לא כישרון.
- Don’t tell Veyra that. ¦ עדיף שוויירה לא תשמע.
  dry_amusement: She knows. She was very pleased to be told. ¦ היא יודעת. היא שמחה מאוד לשמוע.
- Is there a sign here? ¦ ויש סימן כאן? =sign:asked
  reconsidering_omen: I have looked almost everywhere. The last place, I would have to ask someone to move. ¦ חיפשתי כמעט בכל מקום. במקום האחרון צריך לבקש ממישהו לזוז, ולא נעים לי.
* The signs he reads are ones his people leave: “Dog.” “Good water.” “Say nothing about the hat.” ¦ הסימנים שהוא קורא הם אלה שבני עמו משאירים: ״כלב.״ ״מים טובים.״ ״לא להגיד כלום על הכובע.״

@topic kesh_s5 story
? after:kesh_s4 heard:edrin_about
> Have you looked under Edrin’s table? ¦ בדקת מתחת לשולחן של אדרין?
genuine_surprise: …He has not moved in thirty years. ¦ …הוא לא זז כבר שלושים שנה.
omen_touch: Hold my cup, please[, {you}]. ¦ רק רגע[, {you}]. הכוס שלי, אפשר להחזיק אותה?
omen_realization: It is here. There is a mark here. It is for me. ¦ זה כאן. יש כאן סימן. הוא בשבילי.
- What does it say? ¦ מה כתוב שם?
  omen_reading: “Slow one. Stairs are steep. Wait for the warm. We are walking slowly.” ¦ ״הַאִטִּי. המדרגות תלולות. לחכות לחום. אנחנו הולכים לאט.״
- Take your time. ¦ בלי למהר. =sign:wait
  watching_fire: “Slow one.” That is what they called me. They left me word, and then they walked slowly, so I could catch up. ¦ ״הַאִטִּי.״ ככה הם קראו לי. הם השאירו לי הודעה, והלכו לאט כדי שאוכל להשיג אותם.
* Under Edrin’s table, in his people’s marks: “Slow one. Wait for the warm. We are walking slowly.” ¦ מתחת לשולחן של אדרין, בסימנים של בני עמו: ״הַאִטִּי. לחכות לחום. אנחנו הולכים לאט.״

@topic kesh_s6 story
? after:kesh_s5
> Will you go after them now? ¦ עכשיו תלך אחריהם?
match_win: In spring. ¦ באביב.
dry_amusement: When I am ready, I mean. It is easier to say “spring”. ¦ כלומר, כשאהיה מוכן. יותר קל להגיד ״באביב״.
- I hope it takes a while. ¦ הלוואי שזה ייקח הרבה זמן. =spring:stay
  match_loss_knowing_smile: Thank you. Part of me hopes so too. ¦ תודה. גם חלק ממני מקווה ככה.
- They’re waiting for you. ¦ הם מחכים לך. =spring:go
  road_clear: No. They are walking, only slowly. I would rather that than have them stand still for me. ¦ לא. הם הולכים, רק לאט. עדיף לי ככה, ולא שיעמדו במקום בגללי.
* He says he will follow in spring. He did not say which spring. ¦ הוא אומר שילך אחריהם באביב. הוא לא אמר באיזה.

@topic kesh_after story
? after:kesh_s6
> Did you leave a mark of your own? ¦ השארת גם סימן משלך?
match_loss_knowing_smile: Yes. Under your chair. I was going to let you find it after I left. ¦ כן. מתחת לכיסא שלך. חשבתי שזה יתגלה רק אחרי שאלך.
dry_amusement: It says “Good company. Bad soup.” Please do not tell Hedda the second part. ¦ כתוב שם: ״חברה טובה. מרק גרוע.״ רק שהֶדָה לא תשמע על החלק השני.

@topic kesh_edrin
> What do you see in Edrin? ¦ מה אתה רואה באדרין?
close_observation: Someone who is waiting. He is cheerful about it, so people do not ask. ¦ מישהו שמחכה. הוא עושה את זה במצב רוח טוב, אז אף אחד לא שואל.
dry_amusement: I know a little about waiting. I sit with him sometimes. ¦ אני מבין קצת בלחכות. לפעמים אני יושב איתו.
@topic kesh_gorvan
> And Gorvan? ¦ וגורבן?
curse_observation: He listens. He has had four hundred years to learn, and most people never do. His hands are very cold, though. ¦ הוא יודע להקשיב. היו לו ארבע מאות שנה ללמוד, ורוב האנשים לא לומדים אף פעם. רק הידיים שלו קרות מאוד.
@topic kesh_veyra
> You and Veyra argue a lot. ¦ אתה וויירה מתווכחים הרבה.
dry_amusement: She wants to know how I know things. Usually I only guessed. We both enjoy it more than we admit. ¦ היא רוצה לדעת איך אני יודע דברים. בדרך כלל סתם ניחשתי. שנינו נהנים מזה יותר ממה שנודה.

@topic kesh_left_back
? after:kesh_s3 said:left=angry
> I was angry at your people for leaving. ¦ הרגיז אותי שבני עמך הלכו.
match_loss_knowing_smile: I know. I was angry too, for a few winters. It helped to hear someone else say it. ¦ ראיתי. גם אני כעסתי, כמה חורפים. עזר לי לשמוע את זה ממישהו אחר.

@match kesh_m_won
? won
interesting_choice: You played well last time. Did you plan it, or did you feel your way? ¦ שיחקת טוב בפעם הקודמת. זה היה מתוכנן, או לפי תחושה?
- Instinct. ¦ אינסטינקט.
  close_observation: Instinct is a sign you have not read yet. ¦ אינסטינקט הוא סימן שעוד לא קראת.
- I counted the cards. ¦ ספרתי את הקלפים.
  dry_amusement: That would explain it. I was watching the fire. ¦ זה מסביר הכול. אני הסתכלתי על האש.
@match kesh_m_lost
? lost
round_loss_misread: You played well. It went my way last time. It does not always. ¦ שיחקת יפה. בפעם הקודמת זה הלך לטובתי. זה לא תמיד ככה.
- What did the signs say? ¦ מה אמרו הסימנים?
  dry_amusement: That it would rain. They were wrong about that too. ¦ שיירד גשם. גם בזה הם טעו.
- Again? ¦ עוד פעם?
  road_clear: Of course. I was hoping you would ask. ¦ ברור. קיוויתי שתהיה הצעה כזאת.

@quiet kesh_q1
watching_fire: We do not have to talk. I like the sound of the fire. ¦ לא חייבים לדבר. אני אוהב את הקול של האש.
@quiet kesh_q2
turning_rune: My people can sit like this all evening. Nobody minds. ¦ בני עמי יכולים לשבת ככה ערב שלם. זה לא מפריע לאף אחד.
@quiet kesh_q3
drinking: It is nice, when nobody is in a hurry. ¦ נעים כשאף אחד לא ממהר.
@bye kesh_b1
road_clear: Take the side with the lantern. There is a dog on the other. ¦ עדיף ללכת בצד של הפנס. בצד השני יש כלב.
@bye kesh_b2
match_win: Walk safely. I will most likely be here. ¦ דרך צלחה. כנראה שאהיה כאן.

@rep cursebringer
curse_observation: They call you the Cursebringer. I have sat next to worse. Not many, but some. ¦ קוראים לך ״קללה מהלכת״. ישבתי ליד גרועים מזה. לא הרבה, אבל היו.
@rep unbroken
close_observation: Everyone loses in the end. Until then, I hope you enjoy it. ¦ בסוף כולם מפסידים. עד אז, כדאי ליהנות מזה.
@rep generous
drinking: People here remember who bought the drinks. So do I. Thank you. ¦ אנשים כאן זוכרים מי הזמין אותם לשתות. גם אני. תודה.
@rep wanderer
match_loss_knowing_smile: They call you the Wanderer. I think they mean it kindly. They use the same word for me. ¦ קוראים לך ״רוח דרכים״. נדמה לי שזה לטובה. גם עליי אומרים את זה.
@rep problem
dry_amusement: “Bramm’s Problem.” I think he would miss you if you stopped. ¦ ״הבעיה של בראם״. נדמה לי שהוא היה מתגעגע בלעדיה.
@rep patient
player_good_move_approval: The Patient One. It is a good name. My grandmother waited all her life for someone to call her that. ¦ ״סבלנות של אבן״. שם טוב. סבתא שלי חיכתה כל החיים שמישהו יקרא לה ככה.
@rep cork
interesting_choice: The Cork. They push you under, and up you come. It is a good thing to be known for. ¦ ״הפקק״. דוחפים אותך למטה, ושוב צפים למעלה. יש כינויים גרועים מזה.
@rep ear
watching_fire: Most people are only waiting for their turn to speak. You listen. I have noticed. ¦ רוב האנשים רק מחכים לתור שלהם לדבר. ממך מרגישים הקשבה. שמתי לב.

@slip kesh_sw1 won
- Did the stone see that? ¦ האבן ראתה את זה?
  genuine_surprise: If it did, it said nothing to me. I could have used the help. ¦ אם כן, היא לא אמרה לי מילה. דווקא היה עוזר.
- Thank you for the game. ¦ תודה על המשחק.
  match_loss_knowing_smile: Thank you. I enjoyed it, even the end. ¦ תודה לך. נהניתי, אפילו מהסוף.
- I read you this time. ¦ הפעם אני קראתי אותך.
  close_observation: You did. I shall have to be less obvious. ¦ נכון. אצטרך להיות פחות שקוף.
@slip kesh_sw2 won
- Luck was with me. ¦ היה לי מזל.
  dry_amusement: Some of it was luck. Not all of it. Well played. ¦ חלק מזה היה מזל. לא הכול. כל הכבוד.
- Are you cold? ¦ קר לך?
  drinking: Always. It is kind of you to ask. ¦ תמיד. יפה ששאלת.
- Play again tomorrow? ¦ נשחק שוב מחר?
  road_clear: I would like that. I will bring a better plan. ¦ בשמחה. אבוא עם תוכנית טובה יותר.
@slip kesh_sl1 lost
- I should have seen it. ¦ איך לא ראיתי את זה.
  match_win: It is always clear afterwards. It is the same for me. ¦ בדיעבד הכול ברור. גם אצלי זה ככה.
- That was a long one. ¦ זה היה ארוך.
  match_loss_knowing_smile: The good ones often are. ¦ הטובים הם בדרך כלל ארוכים.
- You knew all along. ¦ ידעת מההתחלה.
  dry_amusement: No. I hoped. From outside they look the same. ¦ לא. קיוויתי. מבחוץ זה נראה אותו דבר.
`;
