// Kesh. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello kesh_h_first
? !met
close_observation: You came in with the draught. Sit between it and me, please. ¦ נכנסתם יחד עם הרוח. לשבת בינה לביני, בבקשה.
@hello kesh_h_any
default_observant: The chair said someone would come. It is a very nervous chair. ¦ הכיסא אמר שמישהו יבוא. זה כיסא עצבני מאוד.
@hello kesh_h_any2
watching_fire: Ah. Company, and no cards. The fire will be pleased. It finds cards dry. ¦ אה. חברה, ובלי קלפים. האש תשמח. הקלפים יבשים מדי לטעמה.
@hello kesh_h_won w=2
? won
match_loss_knowing_smile: The one who walked past me. Sit. Tell me what you saw from in front. ¦ מי שעקף אותי בדרך. לשבת. ספרו לי מה רואים מקדימה.
@hello kesh_h_late w=2
? late
watching_fire: At this hour the road is empty and the soup is thick. Both are good. ¦ בשעה כזאת הדרך ריקה והמרק סמיך. שניהם טובים.
@hello kesh_h_away w=3
? away
expected_result: You have new dust on you. It suits you. ¦ יש עליכם אבק חדש. הוא מתאים לכם.
@hello kesh_h_end w=3 rest=12
? heard:kesh_s6
match_loss_knowing_smile: Still here. Spring is not a date. ¦ עדיין כאן. אביב זה לא תאריך.

@topic kesh_about
> Where are you travelling to? ¦ לאן אתה הולך?
dry_amusement: Forward, usually. ¦ קדימה, בדרך כלל.
intro_quiet_signs: My people walk a circle. It takes a whole life. If you are lucky, you pass your own first footprint. ¦ בני עמי הולכים במעגל. הוא נמשך חיים שלמים. למי שיש מזל, עוברים ליד טביעת הרגל הראשונה שלנו.
- And if you’re not lucky? ¦ ומי שאין לו מזל?
  dry_annoyance: Then there is a tavern in the way. ¦ אז יש פונדק באמצע הדרך.
- Where are they now? ¦ ואיפה הם עכשיו? =people:asked
  watching_fire: Ahead. ¦ מלפנים.
- A circle has no forward. ¦ למעגל אין קדימה.
  player_good_move_approval: My grandmother would have given you soup for that. ¦ סבתא שלי הייתה נותנת לכם מרק על זה.
* He is one of the Walking People, whose road is a circle as long as a life. ¦ הוא מהעם ההולך. הדרך שלהם היא מעגל באורך של חיים.

@topic kesh_stone
? heard:kesh_about
> What is that stone? ¦ מה זאת האבן הזאת?
intro_rune_touch: A piece of a hearth. When we break camp, we break the hearth. Everyone carries some. ¦ חתיכה מאח. כשאנחנו עוזבים מחנה, שוברים את האח. כל אחד נושא חלק.
turning_rune: It warms when another piece is near. So they say. ¦ היא מתחממת כשיש חתיכה אחרת קרובה. כך אומרים.
- Has it ever warmed? ¦ היא התחממה אי פעם?
  watching_fire: I hold it by the fire. So I could not say. ¦ אני מחזיק אותה ליד האש. אז קשה לדעת.
- So it can’t tell the future. ¦ אז היא לא יודעת את העתיד.
  dry_amusement: No. But people sit more quietly when they think it can. ¦ לא. אבל אנשים יושבים יותר בשקט כשהם חושבים שכן.
* His stone is a piece of his people’s hearth. It is meant to warm when another piece is near. ¦ האבן שלו היא חתיכה מהאח של בני עמו. היא אמורה להתחמם כשחתיכה אחרת קרובה.

@topic kesh_s3 story
? after:kesh_stone cards:1
> Why aren’t you with them? ¦ למה אתה לא איתם?
watching_fire: Cold puts us to sleep. You choose a warm place, you wake together, you walk. ¦ הקור מרדים אותנו. בוחרים מקום חם, מתעוררים ביחד, הולכים.
plans_disrupted: One spring I woke, and the ashes were nine days old. ¦ אביב אחד התעוררתי, והאפר היה בן תשעה ימים.
- They left you? ¦ הם השאירו אותך? =left:angry
  kesh_draw: They called. I am told I said, “In a moment.” ¦ הם קראו לי. נאמר לי שעניתי: ״עוד רגע״.
- You must have been frightened. ¦ בטח נבהלת. =left:kind
  close_observation: I was hungry first. Then the other thing. It is kinder in that order. ¦ קודם הייתי רעב. אחר כך הדבר השני. בסדר הזה זה פחות נורא.
* One spring he overslept. The ashes of the camp were nine days old. ¦ אביב אחד הוא המשיך לישון. האפר של המחנה היה בן תשעה ימים.

@topic kesh_s4 story
? after:kesh_s3
> So the signs you read… ¦ אז הסימנים שאתה קורא…
intro_studying_table: My people leave marks. On gates, on wells, on the undersides of things. “Dog.” “Good water.” “Say nothing about the hat.” ¦ בני עמי משאירים סימנים. על שערים, על בארות, מתחת לדברים. ״כלב.״ ״מים טובים.״ ״לא להגיד כלום על הכובע.״
dry_amusement: You look for one kind of sign long enough, and you see them in the cards as well. It is a habit. It is not a gift. ¦ מי שמחפש סימן אחד הרבה זמן, רואה סימנים גם בקלפים. זה הרגל. זה לא כישרון.
- Don’t tell Veyra that. ¦ עדיף שוויירה לא תשמע.
  dry_amusement: She knows. She writes it down and underlines it and is very happy. ¦ היא יודעת. היא רושמת את זה, מסמנת בקו ושמחה מאוד.
- Is there a sign here? ¦ ויש סימן כאן? =sign:asked
  reconsidering_omen: I have looked at every beam. I have not looked where I would have to ask someone to move. ¦ בדקתי כל קורה. לא בדקתי במקום שבו צריך לבקש ממישהו לזוז.
* The signs he reads are ones his people leave: “Dog.” “Good water.” “Say nothing about the hat.” ¦ הסימנים שהוא קורא הם אלה שבני עמו משאירים: ״כלב.״ ״מים טובים.״ ״לא להגיד כלום על הכובע.״

@topic kesh_s5 story
? after:kesh_s4 heard:edrin_about
> Have you looked under Edrin’s table? ¦ בדקת מתחת לשולחן של אדרין?
genuine_surprise: …He has not moved in thirty years. ¦ …הוא לא זז כבר שלושים שנה.
omen_touch: Hold my cup. ¦ תחזיקו לי את הכוס.
omen_realization: It is here. It is here. Beside an old piece of cheese. ¦ זה כאן. זה כאן. ליד חתיכת גבינה עתיקה.
- What does it say? ¦ מה כתוב שם?
  omen_reading: “Slow one. Stairs are steep. Wait for the warm. We are walking slowly.” ¦ ״הַאִטִּי. המדרגות תלולות. לחכות לחום. אנחנו הולכים לאט.״
- Take your time. ¦ לא למהר. =sign:wait
  watching_fire: …“Slow one.” That is what they called me. They wrote it down for me, and then they walked slowly. ¦ …״הַאִטִּי.״ ככה קראו לי. הם כתבו לי, ואחר כך הלכו לאט.
* Under Edrin’s table, in his people’s marks: “Slow one. Wait for the warm. We are walking slowly.” ¦ מתחת לשולחן של אדרין, בסימנים של בני עמו: ״הַאִטִּי. לחכות לחום. אנחנו הולכים לאט.״

@topic kesh_s6 story
? after:kesh_s5
> Will you go after them now? ¦ עכשיו תלך אחריהם?
match_win: In spring. ¦ באביב.
dry_amusement: Spring is not a date. It is when the stairs stop looking steep. I may be some time. ¦ אביב זה לא תאריך. זה כשהמדרגות מפסיקות להיראות תלולות. זה עוד ייקח זמן.
- I hope it takes a while. ¦ אני מקווה שזה ייקח הרבה זמן. =spring:stay
  match_loss_knowing_smile: So does the soup. ¦ גם המרק מקווה.
- They’re waiting for you. ¦ הם מחכים לך. =spring:go
  road_clear: No. That is the beautiful part. They are walking. Slowly. It is not the same thing. ¦ לא. זה החלק היפה. הם הולכים. לאט. זה לא אותו דבר.
* He will follow in spring. Spring is not a date. ¦ הוא ילך אחריהם באביב. אביב זה לא תאריך.

@topic kesh_after story
? after:kesh_s6
> Did you leave a mark of your own? ¦ השארת גם סימן משלך?
match_loss_knowing_smile: Under your chair. Do not read it until I am gone. ¦ מתחת לכיסא שלכם. לא לקרוא עד שאלך.
dry_amusement: It says “Good company. Bad soup.” …You made me tell you. ¦ כתוב: ״חברה טובה. מרק גרוע.״ …גרמתם לי לספר.

@topic kesh_edrin
> What do you see in Edrin? ¦ מה אתה רואה באדרין?
close_observation: A door that someone is holding open with his foot. ¦ דלת שמישהו מחזיק פתוחה עם הרגל.
dry_amusement: He thinks nobody has noticed the foot. ¦ הוא חושב שאף אחד לא שם לב לרגל.
@topic kesh_gorvan
> And Gorvan? ¦ וגורבן?
curse_observation: No warmth at all. I sit next to everyone for the warmth. I sit next to him for the conversation. ¦ אין בו שום חום. ליד כולם אני יושב בשביל החום. לידו אני יושב בשביל השיחה.
@topic kesh_veyra
> You and Veyra argue a lot. ¦ אתה וויירה מתווכחים הרבה.
dry_amusement: She asks how I know. I say the fire told me. She asks which part of the fire. It is the best part of my day. ¦ היא שואלת איך אני יודע. אני אומר שהאש סיפרה לי. היא שואלת איזה חלק של האש. זה החלק הכי טוב ביום שלי.

@topic kesh_left_back
? after:kesh_s3 said:left=angry
> I was angry at your people for leaving. ¦ הרגיז אותי שבני עמך הלכו.
match_loss_knowing_smile: I saw. I had been angry for some winters, alone. It was pleasant to have help. ¦ ראיתי. כעסתי לבד כמה חורפים. היה נעים לקבל עזרה.

@match kesh_m_won
? won
interesting_choice: You turned where I would have gone straight on. Why? ¦ פניתם במקום שבו הייתי ממשיך ישר. למה?
- Instinct. ¦ אינסטינקט.
  close_observation: That is what we call a sign before we have washed it. ¦ ככה קוראים לסימן לפני ששטפו אותו.
- I counted the cards. ¦ ספרתי את הקלפים.
  dry_amusement: Counting. How direct. I will tell the stone to look away. ¦ לספור. כמה ישיר. אגיד לאבן להסתכל הצידה.
@match kesh_m_lost
? lost
round_loss_misread: You walked well. The road was mine that day. It is nobody’s for long. ¦ הלכתם יפה. הדרך הייתה שלי באותו יום. היא אף פעם לא של מישהו להרבה זמן.
- What did the signs say? ¦ מה אמרו הסימנים?
  dry_amusement: That you hold your cards lower when you are worried. ¦ שאתם מחזיקים את הקלפים נמוך יותר כשאתם מודאגים.
- Walk it again? ¦ הולכים שוב?
  road_clear: It is why one builds a circle. ¦ בשביל זה בונים מעגל.

@quiet kesh_q1
watching_fire: … …The log on the left is tired. ¦ … …בול העץ משמאל עייף.
@quiet kesh_q2
turning_rune: This is the part my people are best at. ¦ בחלק הזה בני עמי הכי טובים.
@quiet kesh_q3
drinking: You breathe more slowly than when you came in. That is all. It is not a sign. ¦ אתם נושמים לאט יותר משנכנסתם. זה הכול. זה לא סימן.
@bye kesh_b1
road_clear: Go by the side with the lantern. The other side has a dog. ¦ ללכת בצד של הפנס. בצד השני יש כלב.
@bye kesh_b2
match_win: Until the road bends. ¦ עד העיקול הבא בדרך.

@rep cursebringer
curse_observation: My people have a mark for that. It means “Good company. Sit upwind.” ¦ לבני עמי יש סימן כזה. הוא אומר: ״חברה טובה. לשבת נגד הרוח.״
@rep unbroken
close_observation: Ice says the same of itself, in the middle of winter. ¦ גם הקרח אומר את זה על עצמו, באמצע החורף.
@rep generous
drinking: A hand that opens gets cold first. Here. Hold it by the fire. ¦ יד פתוחה מתקררת ראשונה. הנה. לקרב אותה לאש.
@rep wanderer
match_loss_knowing_smile: They mean it kindly. They think we are away. We are only elsewhere. ¦ הם מתכוונים לטוב. הם חושבים שאנחנו לא כאן. אנחנו פשוט במקום אחר.
@rep problem
dry_amusement: A stone in a shoe is also a kind of companion. ¦ גם אבן בנעל היא סוג של חברה.
@rep patient
player_good_move_approval: At last. Someone I can walk with. ¦ סוף סוף. מישהו שאפשר ללכת איתו.
@rep cork
interesting_choice: The river has tried to explain the sea to you several times. You do not listen. Good. ¦ הנהר ניסה להסביר לכם את הים כמה פעמים. אתם לא מקשיבים. טוב.
@rep ear
watching_fire: Most people listen like someone waiting at a ford. You sit down. ¦ רוב האנשים מקשיבים כמו מי שמחכה לחצות. אתם מתיישבים.

@slip kesh_sw1 won
- Did the stone see that? ¦ האבן ראתה את זה?
  genuine_surprise: It is pretending to be an ordinary stone. ¦ היא מעמידה פנים שהיא סתם אבן.
- Thank you for the game. ¦ תודה על המשחק.
  match_loss_knowing_smile: Thank you for the walk. ¦ תודה על ההליכה.
- I read you this time. ¦ הפעם אני קראתי אותך.
  close_observation: Yes. It was strange, to be the road. ¦ כן. מוזר להיות הדרך.
@slip kesh_sw2 won
- The wind was with me. ¦ הרוח הייתה איתי.
  dry_amusement: We are indoors. But thank you. ¦ אנחנו בתוך בית. אבל תודה.
- Are you cold? ¦ קר לך?
  drinking: Always. It was good of you to look up and ask. ¦ תמיד. יפה ששמתם לב ושאלתם.
- Another road tomorrow? ¦ דרך אחרת מחר?
  road_clear: The same one. You will not recognise it. ¦ אותה אחת. לא תזהו אותה.
@slip kesh_sl1 lost
- I should have seen it. ¦ איך לא ראיתי את זה.
  match_win: You did. You called it something else. ¦ ראיתם. קראתם לזה בשם אחר.
- The road was long. ¦ הדרך הייתה ארוכה.
  match_loss_knowing_smile: The good ones are. ¦ הטובות תמיד כאלה.
- You knew all along. ¦ ידעת לאורך כל הדרך.
  dry_amusement: I knew two things. One was about the soup. ¦ ידעתי שני דברים. אחד מהם היה על המרק.
`;
