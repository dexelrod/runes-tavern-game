// What happened in the tavern while you were out. Authored, small, and never about the player:
// a different one each day, told differently by whoever you ask. Format: talk/script.js.
// "=> a b" names the two it happened to. "truth" is Hedda's last word, once you have heard both sides.
export default `
@event six => bramm ragna
hedda/amused: Bramm and Ragna played six hands yesterday. He hasn’t stopped complaining since. ¦ בראם וראגנה שיחקו אתמול שש ידיים. מאז הוא לא מפסיק להתלונן.
bramm/15_defensive_excuse: She got lucky. Six times. It happens. ¦ היה לה מזל. שש פעמים. קורה.
ragna/round_win_too_easy: He calls everything luck when he loses. When he wins he calls it BRAMM. ¦ כשהוא מפסיד הוא קורא לזה מזל. כשהוא מנצח הוא קורא לזה בראם.
truth/laughing: It was five. She let him have one, and neither of them will ever admit it. ¦ זה היה חמש. היא נתנה לו אחת, ושניהם לעולם לא יודו בזה.

@event soup => edrin kesh
hedda/skeptical: Somebody ate Kesh’s soup. I have two suspects, and one of them thinks it was his. ¦ מישהו אכל לקֶשׁ את המרק. יש לי שני חשודים, ואחד מהם בטוח שזה היה שלו.
edrin/apologetic: There was a soup in front of me. I assumed the best. ¦ היה לפניי מרק. הנחתי את הטוב ביותר.
kesh/dry_annoyance: I watched him eat it. He was so happy. I could not find the right moment. ¦ ראיתי אותו אוכל. הוא היה כל כך מאושר. לא מצאתי את הרגע המתאים.
truth/welcoming: I gave Kesh another. Then Edrin ate that one too. Kesh moved the bowl closer to him. ¦ נתתי לקֶשׁ עוד אחד. גם אותו אדרין אכל. קֶשׁ קירב אליו את הקערה.

@event poster => bramm bounty_hunter
hedda/laughing: Bramm found one of the Hunter’s posters. Big fellow, bad teeth. He’s been carrying it round asking people if it looks like him. ¦ בראם מצא כרזה של צייד הראשים. טיפוס גדול, שיניים גרועות. הוא מסתובב איתה ושואל אנשים אם היא דומה לו.
bramm/35_drinking_nervous: It’s got my CHIN. Who else has got this chin? I’ve done NOTHING! Recently! ¦ יש לו את הסנטר שלי! למי עוד יש סנטר כזה? לא עשיתי כלום! לאחרונה!
bounty_hunter/rare_amusement: It’s an advert. For a tooth-puller. ¦ זאת מודעה. של עוקר שיניים.
truth/amused: He knew from the start. He told Bramm he’d “look into it”. ¦ הוא ידע מההתחלה. הוא אמר לבראם שהוא ״יבדוק את זה״.

@event glass => veyra gorvan
hedda/skeptical: Veyra held a mirror up to Gorvan at supper. He asked her if he had something in his teeth. ¦ ויירה שמה מול גורבן מראה באמצע הארוחה. הוא שאל אותה אם נשאר לו משהו בשיניים.
veyra/banter_explaining: It was a controlled test. I saw the chair, the wall, and half a potato. It’s very good data. ¦ זה היה ניסוי מבוקר. ראיתי את הכיסא, את הקיר וחצי תפוח אדמה. אלה נתונים מצוינים.
gorvan/dry_amusement: I have not known what I look like since the old coinage. I asked her to describe me. She said “tall”. ¦ אני לא יודע איך אני נראה מאז המטבעות הישנים. ביקשתי שתתאר אותי. היא אמרה ״גבוה״.
truth/welcoming: She went back later and drew him. It’s a good likeness. He’s carrying it folded in his coat. ¦ אחר כך היא חזרה וציירה אותו. יצא דומה. הוא שומר את זה מקופל במעיל.

@event song => ragna gorvan
hedda/amused: Ragna taught the whole room a song from home. Gorvan corrected the third verse. ¦ ראגנה לימדה את כל האולם שיר מהבית. גורבן תיקן אותה בבית השלישי.
ragna/angry_at_self: He was RIGHT! There WAS a goat in it! My grandmother left out the GOAT! ¦ הוא צדק! באמת הייתה שם עז! סבתא שלי השמיטה את העז!
gorvan/reminiscing: I heard it when it was new. The goat was the best part. One mourns these small losses. ¦ שמעתי אותו כשהיה חדש. העז הייתה החלק הכי טוב. מתאבלים על האבדות הקטנות האלה.
truth/laughing: There are nine more verses. He’s been teaching her one a night. It gets worse. The goat marries. ¦ יש עוד תשעה בתים. כל ערב הוא מלמד אותה אחד. זה הולך ומחמיר. העז מתחתנת.

@event nap => edrin gorvan
hedda/neutral: Edrin fell asleep on Gorvan’s shoulder last night. Four hours. Gorvan didn’t turn a page. ¦ אדרין נרדם אתמול על הכתף של גורבן. ארבע שעות. גורבן לא הפך עמוד.
edrin/match_win_content: Was that Gorvan? I thought it was a very well-mannered wall. ¦ זה היה גורבן? חשבתי שזה קיר מנומס במיוחד.
gorvan/pleasant: I was at an exciting chapter. But one does not move when one is trusted. ¦ הייתי באמצע פרק מותח. אבל כשסומכים עליך, לא זזים.
truth/amused: He asked me this morning how the book ends. He didn’t want to lose his place. ¦ הבוקר הוא שאל אותי איך הספר נגמר. הוא לא רצה לאבד את העמוד.

@event arms => ragna bounty_hunter
hedda/laughing: Ragna got the Hunter to arm-wrestle. They were at it so long I served round them. ¦ ראגנה שכנעה את צייד הראשים להוריד ידיים. זה נמשך כל כך הרבה זמן שהגשתי מסביבם.
ragna/enjoying_challenge: He didn’t MOVE! I pushed! It was like arm-wrestling a DOOR! I want to do it every day! ¦ הוא לא זז! דחפתי! זה כמו להוריד ידיים עם דלת! אני רוצה לעשות את זה כל יום!
bounty_hunter/resigned: Can’t feel my hand. Don’t tell her. ¦ אני לא מרגיש את היד. לא לספר לה.
truth/amused: Draw. They both asked me for ice. Separately. ¦ תיקו. שניהם ביקשו ממני קרח. כל אחד לבד.

@event rain => kesh veyra
hedda/neutral: Kesh said it would rain. Veyra bet him a silver that it wouldn’t. You should see the two of them at the window. ¦ קֶשׁ אמר שיירד גשם. ויירה התערבה איתו על מטבע כסף שלא. כדאי לראות את שניהם ליד החלון.
kesh/expected_result: It rained. She says it was “drizzle”. The wind is also disappointed in her. ¦ ירד גשם. היא אומרת שזה היה ״טפטוף״. גם הרוח מאוכזבת ממנה.
veyra/banter_correction: It was mist. I measured it. In a saucer. There’s a line. It did not reach the line. ¦ זה היה ערפל. מדדתי. בצלוחית. יש קו. זה לא הגיע לקו.
truth/amused: I filled the saucer. They were going to be there all night. ¦ אני מילאתי את הצלוחית. הם היו נשארים שם כל הלילה.

@event cheat => bramm veyra
hedda/skeptical: Bramm’s accused Veyra of marking the cards. He found a spot on the seven. ¦ בראם האשים את ויירה שהיא מסמנת קלפים. הוא מצא כתם על השבע.
bramm/16_rules_lawyer: It’s a CODE. It’s brown. It’s in the corner. It smells of… beef. That’s how clever she is. ¦ זה צופן. הוא חום. הוא בפינה. יש לו ריח של… בשר. עד כדי כך היא חכמה.
veyra/amused: It’s gravy. It’s HIS gravy. I could tell you which pie. ¦ זה רוטב. זה הרוטב שלו. אני יכולה להגיד לכם מאיזו פשטידה.
truth/laughing: I cleaned the card. Now he says she destroyed the evidence. ¦ ניקיתי את הקלף. עכשיו הוא אומר שהיא השמידה ראיות.

@event door => edrin bounty_hunter
hedda/amused: Edrin held the door open for the Hunter last night. Then neither of them would go first. It got very cold in here. ¦ אתמול אדרין החזיק את הדלת פתוחה לצייד הראשים. ואז אף אחד מהם לא הסכים לצאת ראשון. נהיה פה קר מאוד.
edrin/casual_acceptance: He said “after you”. Well, I wasn’t leaving. I’d only gone to look at the door. ¦ הוא אמר ״אחריך״. אבל אני לא יצאתי. רק הלכתי להסתכל על הדלת.
bounty_hunter/doubtful: Don’t like people behind me. …He isn’t people. Still. ¦ אני לא אוהב שיש אנשים מאחוריי. …הוא לא ״אנשים״. ובכל זאת.
truth/neutral: Kesh got up and shut it. Took him four minutes. Nobody’s said a word about it since. ¦ קֶשׁ קם וסגר אותה. זה לקח לו ארבע דקות. מאז אף אחד לא אמר על זה מילה.
`;
