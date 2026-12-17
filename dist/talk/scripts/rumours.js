// What happened in the tavern while you were out. Authored, small, and never about the player:
// a different one each day, told differently by whoever you ask. Format: talk/script.js.
// "=> a b" names the two it happened to. "truth" is Hedda's last word, once you have heard both sides.
export default `
@event six => bramm ragna
hedda/amused: Bramm and Ragna played six games yesterday. She won all of them, and he hasn’t stopped complaining. ¦ בראם וראגנה שיחקו אתמול שישה משחקים. היא ניצחה בכולם, והוא לא מפסיק להתלונן.
bramm/15_defensive_excuse: She was lucky. Six times. It happens. ¦ היה לה מזל. שש פעמים. קורה.
ragna/round_win_too_easy: When he loses, it’s luck. When he wins, it’s talent. I don’t mind. He’s fun to play. ¦ כשהוא מפסיד זה מזל. כשהוא מנצח זה כישרון. לא אכפת לי. כיף לשחק מולו.
truth/laughing: It was five. She let him win one, and he knows. Neither of them will ever say so. ¦ זה היה חמש. היא נתנה לו לנצח באחד, והוא יודע. אף אחד מהם לא יגיד את זה.

@event soup => edrin kesh
hedda/skeptical: Somebody ate Kesh’s soup yesterday. I think I know who, but he doesn’t. ¦ מישהו אכל אתמול לקֶשׁ את המרק. נדמה לי שאני יודעת מי. הוא עצמו לא יודע.
edrin/apologetic: There was a bowl of soup in front of me, and I ate it. Was it somebody’s? ¦ הייתה לפניי קערת מרק, אז אכלתי. היא הייתה של מישהו?
kesh/dry_annoyance: He was enjoying it so much. I could not find the right moment to say anything. ¦ הוא כל כך נהנה. לא מצאתי את הרגע המתאים להגיד משהו.
truth/welcoming: I gave Kesh another bowl. He saw Edrin was still hungry, and pushed it over to him. ¦ נתתי לקֶשׁ עוד קערה. הוא ראה שאדרין עוד רעב, והעביר לו אותה.

@event poster => bramm bounty_hunter
hedda/laughing: Bramm found one of the Bounty Hunter’s posters, and he’s convinced it’s a picture of him. He’s been asking everybody. ¦ בראם מצא כרזה של צייד הראשים, והוא בטוח שזה הוא בציור. הוא שואל את כולם.
bramm/35_drinking_nervous: It’s got my chin! And I haven’t done anything. Not lately. ¦ יש לו את הסנטר שלי! ולא עשיתי כלום. לפחות לא לאחרונה.
bounty_hunter/rare_amusement: It isn’t a wanted poster. It’s an advert for a dentist. ¦ זאת לא כרזת מבוקשים. זאת מודעה של עוקר שיניים.
truth/amused: He knew straight away. He told Bramm he’d look into it. I think he was enjoying himself. ¦ הוא ידע מיד. הוא אמר לבראם שהוא יבדוק את זה. נדמה לי שהוא נהנה.

@event glass => veyra gorvan
hedda/skeptical: Veyra held a mirror up to Gorvan at supper. He asked if he had something in his teeth. ¦ ויירה הרימה מראה מול גורבן באמצע הארוחה. הוא שאל אם נשאר לו משהו בשיניים.
veyra/banter_explaining: I’d read that vampires have no reflection, and I wanted to see. It’s true. I felt rude afterwards. ¦ קראתי שלערפדים אין השתקפות, ורציתי לראות. זה נכון. אחר כך היה לי לא נעים.
gorvan/dry_amusement: I have not seen my own face in four hundred years. I asked her to describe it. She thought for a while and said “tired, but kind”. ¦ לא ראיתי את הפנים שלי כבר ארבע מאות שנה. ביקשתי שתתאר לי אותן. היא חשבה קצת ואמרה: ״עייפות, אבל טובות״.
truth/welcoming: She went back later and drew him. It’s a good likeness. He keeps it in his coat. ¦ אחר כך היא חזרה וציירה אותו. יצא דומה. הוא שומר את הציור במעיל.

@event song => ragna gorvan
hedda/amused: Ragna taught everyone a song from home last night. Gorvan already knew it. ¦ אתמול ראגנה לימדה את כולם שיר מהבית. גורבן כבר הכיר אותו.
ragna/more_like_it: He knew a verse I’d never heard! With a goat in it! My grandmother must have left it out. ¦ הוא הכיר בית שאף פעם לא שמעתי! עם עז! סבתא שלי בטח השמיטה אותו.
gorvan/reminiscing: I heard it when it was new. It was pleasant to find that somebody still sings it. ¦ שמעתי אותו כשהיה חדש. היה נעים לגלות שמישהו עוד שר אותו.
truth/amused: There are nine more verses. He’s teaching her one a night. She’s going to send them home. ¦ יש עוד תשעה בתים. כל ערב הוא מלמד אותה אחד. היא תשלח אותם הביתה.

@event nap => edrin gorvan
hedda/neutral: Edrin fell asleep on Gorvan’s shoulder last night. Four hours. Gorvan didn’t move once. ¦ אתמול אדרין נרדם על הכתף של גורבן. ארבע שעות. גורבן לא זז.
edrin/match_win_content: Was that Gorvan? Nobody told me. I slept very well. ¦ זה היה גורבן? אף אחד לא אמר לי. ישנתי מצוין.
gorvan/pleasant: He looked comfortable. It seemed unkind to wake him. ¦ הוא נראה כל כך נינוח. לא היה לי לב להעיר אותו.
truth/amused: Gorvan had been reading, and he couldn’t turn the page without waking him. So he read the same page for four hours. ¦ גורבן קרא ספר, ולא היה יכול להפוך עמוד בלי להעיר אותו. אז הוא קרא את אותו עמוד ארבע שעות.

@event arms => ragna bounty_hunter
hedda/laughing: Ragna got the Bounty Hunter to arm-wrestle her. It went on so long that I had to serve round them. ¦ ראגנה שכנעה את צייד הראשים להוריד ידיים. זה נמשך כל כך הרבה זמן שהגשתי מסביבם.
ragna/enjoying_challenge: He’s so strong! He didn’t move at all! I want to do it again tomorrow. ¦ הוא כל כך חזק! הוא לא זז בכלל! אני רוצה לעשות את זה שוב מחר.
bounty_hunter/resigned: I can’t feel my hand. Don’t tell her. ¦ אני לא מרגיש את היד. רק שהיא לא תדע.
truth/amused: It was a draw. Afterwards they both asked me for ice, separately, and told me not to mention it. ¦ זה נגמר בתיקו. אחר כך שניהם ביקשו ממני קרח, כל אחד לבד, וביקשו שלא אספר.

@event rain => kesh veyra
hedda/neutral: Kesh said it would rain, and Veyra bet him a silver it wouldn’t. They stood at the window all evening. ¦ קֶשׁ אמר שיירד גשם, וויירה התערבה איתו על מטבע כסף שלא. הם עמדו ליד החלון כל הערב.
kesh/expected_result: It rained. She says it was only mist. I have been wet often enough to know the difference. ¦ ירד גשם. היא אומרת שזה היה רק ערפל. נרטבתי מספיק פעמים כדי לדעת מה ההבדל.
veyra/banter_correction: It was mist. I put a saucer out to be sure, and there was hardly anything in it. ¦ זה היה ערפל. שמתי צלוחית בחוץ כדי לבדוק, וכמעט לא היה בה כלום.
truth/amused: I filled the saucer, so they’d come and eat. She paid him, and he bought her supper with it. ¦ אני מילאתי את הצלוחית, כדי שיבואו לאכול. היא שילמה לו, והוא קנה לה בזה ארוחת ערב.

@event cheat => bramm veyra
hedda/skeptical: Bramm says Veyra marked the cards. He found a spot on the seven. ¦ בראם אומר שוויירה סימנה את הקלפים. הוא מצא כתם על השבע.
bramm/16_rules_lawyer: There’s a mark in the corner. A brown one. She’s clever, so it must mean something. ¦ יש סימן בפינה. חום. היא חכמה, אז בטוח שזה אומר משהו.
veyra/amused: It’s gravy. He had the pie. I had soup. ¦ זה רוטב. הוא אכל פשטידה. אני אכלתי מרק.
truth/amused: I cleaned the card. He’s apologised to her since. He bought her a pie. ¦ ניקיתי את הקלף. מאז הוא כבר התנצל לפניה. הוא קנה לה פשטידה.

@event door => edrin bounty_hunter
hedda/amused: Edrin held the door for the Bounty Hunter last night, and neither of them would go first. It got very cold in here. ¦ אתמול אדרין החזיק את הדלת לצייד הראשים, ואף אחד מהם לא הסכים לעבור ראשון. נהיה פה קר מאוד.
edrin/casual_acceptance: He said “after you”. I wasn’t going anywhere, I was only being polite. ¦ הוא אמר ״אחריך״. אני בכלל לא הלכתי לשום מקום, רק הייתי מנומס.
bounty_hunter/doubtful: I don’t like having people behind me. I should have just said so. ¦ אני לא אוהב שיש אנשים מאחוריי. הייתי צריך פשוט להגיד.
truth/neutral: Kesh got up and shut it. Then Edrin moved his chair, so the Bounty Hunter could sit with his back to the wall. ¦ קֶשׁ קם וסגר אותה. אחר כך אדרין הזיז את הכיסא שלו, כדי שצייד הראשים יוכל לשבת עם הגב לקיר.
`;
