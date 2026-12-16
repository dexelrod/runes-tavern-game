// Edrin. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello edrin_h_first
? !met
casual_acceptance: Hello. Sit anywhere. Not there, that’s somebody’s. I forget whose. No, I don’t. ¦ שלום. אפשר לשבת איפה שרוצים. לא שם, זה שמור. שכחתי למי. לא, לא שכחתי.
@hello edrin_h_any
looking_for_drink: You haven’t seen a mug? Brown. Sad-looking. ¦ ראיתם אולי כוס? חומה. עם מבט עצוב.
@hello edrin_h_any2
approving: Ah, company. I was just talking to the bread. ¦ אה, חברה. בדיוק דיברתי עם הלחם.
@hello edrin_h_late w=2
? late
idle_distracted: Still here? Me too. It’s the best hour. Everyone’s stopped being clever. ¦ עוד כאן? גם אני. זאת השעה הכי טובה. כולם כבר הפסיקו להיות חכמים.
@hello edrin_h_won w=2
? won
mildly_impressed: You beat me, didn’t you? I keep meaning to be upset. ¦ ניצחתם אותי, נכון? אני כל הזמן מתכוון להתעצבן.
@hello edrin_h_away w=3
? away
match_win_content: There you are. People do come back, you see. I always say so. ¦ הנה אתם. רואים, אנשים חוזרים. אני תמיד אומר.
@hello edrin_h_end w=3 rest=12
? heard:edrin_s6
drinking: I finished one this morning. A small one. It was very nice. ¦ גמרתי היום כוס אחת. קטנה. היה טעים מאוד.

@topic edrin_about
> How long have you been coming here? ¦ כמה זמן אתה כבר בא לכאן?
casual_acceptance: Oh, I don’t come here. I’d have to leave first. ¦ אה, אני לא בא לכאן. בשביל זה צריך קודם ללכת.
idle_distracted: Thirty years. Same table. They changed the tavern round it once. ¦ שלושים שנה. אותו שולחן. פעם החליפו את הפונדק מסביבו.
- Thirty years? Why? ¦ שלושים שנה? למה? =why:asked
  looking_for_drink: Well, I haven’t finished my drink. ¦ כי עוד לא גמרתי את המשקה.
- What did you do before? ¦ מה עשית לפני כן?
  match_win_content: Boats. One boat. Back and forth. You meet everybody, and they always get off. ¦ סירות. סירה אחת. הלוך ושוב. פוגשים את כולם, ובסוף כולם יורדים.
- They changed the tavern? ¦ החליפו את הפונדק?
  mildly_impressed: It burned down. Hedda built a new one. Very good of her. She went round me. ¦ הוא נשרף. הֶדָה בנתה אחד חדש. יפה מצידה. היא בנתה מסביבי.
* Thirty years at one table. The tavern was rebuilt around him. ¦ שלושים שנה ליד אותו שולחן. את הפונדק בנו מחדש מסביבו.

@topic edrin_s2 story
? after:edrin_about
> Tell me about the boat. ¦ ספר לי על הסירה.
match_win_content: Ferry, on the Long Water. Lovely lake. It’s a field now. ¦ מעבורת, על המים הארוכים. אגם נהדר. היום זה שדה.
approving: I went to look once. There was a cow standing where I used to be frightened of drowning. ¦ פעם הלכתי לראות. עמדה שם פרה, בדיוק במקום שבו פחדתי לטבוע.
- Do you miss it? ¦ אתה מתגעגע?
  idle_distracted: I miss the sound. Oars, and then nothing. Oars, and then nothing. …Sorry. Where were we? ¦ לצליל. משוטים, ואז שקט. משוטים, ואז שקט. …סליחה. איפה היינו?
- Who was your last passenger? ¦ מי היה הנוסע האחרון? =last:asked
  edrin_one_card_notice: …That’s a very good question. I’ll have to find my drink first. ¦ …זאת שאלה טובה מאוד. קודם אני צריך למצוא את המשקה.
* He ran a ferry on the Long Water, a lake that is now a field. ¦ הוא הפעיל מעבורת על המים הארוכים, אגם שהיום הוא שדה.

@topic edrin_s3 story
? after:edrin_s2
> Why do you keep losing your drink? ¦ למה המשקה שלך כל הזמן נעלם?
apologetic: Do I? ¦ באמת?
edrin_one_card_notice: …You’re the first one who’s asked it like a question. ¦ …אתם הראשונים ששאלו את זה כמו שאלה.
casual_acceptance: Somebody asked me to keep her seat. “I’ll be back before you finish your drink,” she said. So. ¦ מישהי ביקשה שאשמור לה מקום. ״אני אחזור לפני שתגמור את המשקה,״ היא אמרה. אז.
- So you never finish one. ¦ אז אתה אף פעם לא גומר. =wait:kind
  match_loss_content: It’s not difficult. You put it down, you look the other way. I’ve got very good at it. ¦ זה לא קשה. מניחים, מסתכלים לצד השני. נהייתי טוב בזה מאוד.
- Edrin, it’s been thirty years. ¦ אדרין, עברו שלושים שנה. =wait:true
  drinking: Yes. She’s late. ¦ כן. היא מאחרת.
* A woman he ferried asked him to keep her seat: “I’ll be back before you finish your drink.” He never has. ¦ אישה שהסיע בסירה ביקשה שישמור לה מקום: ״אני אחזור לפני שתגמור את המשקה.״ הוא אף פעם לא גמר.

@topic edrin_s4 story
? after:edrin_s3 heard:gorvan_s3
> Was she a queen? ¦ היא הייתה מלכה?
surprised: She had sensible shoes. ¦ היו לה נעליים נוחות.
idle_distracted: No crown. A box of cards. She taught me the game on the way across, and I steered into a duck. ¦ בלי כתר. עם קופסת קלפים. היא לימדה אותי לשחק באמצע הדרך, ונתקעתי בברווז.
- Did you know who she was? ¦ ידעת מי היא?
  sympathetic: She was crying, and then she wasn’t. I knew that much. The rest was none of my business. ¦ היא בכתה, ואז הפסיקה. את זה ידעתי. כל השאר לא היה ענייני.
- Is the duck all right? ¦ מה שלום הברווז?
  match_win_content: He was FURIOUS. Thank you for asking. ¦ הוא היה מרתיח. תודה ששאלתם.
* His last passenger had sensible shoes and a box of cards. There was an incident with a duck. ¦ לנוסעת האחרונה שלו היו נעליים נוחות וקופסת קלפים. הייתה תקרית עם ברווז.

@topic edrin_s5 story
? after:edrin_s4 heard:hedda_letter
> There’s something I think you should know. ¦ יש משהו שכדאי שתדע.
sympathetic: About Maren? Oh, I know. ¦ על מארן? אה, אני יודע.
apologetic: The year the honey stopped. She kept bees, up there. It used to come every autumn, and then one autumn it didn’t. ¦ השנה שבה הדבש הפסיק להגיע. היו לה כוורות, שם בצפון. הוא היה מגיע כל סתיו, וסתיו אחד לא הגיע.
casual_acceptance: Don’t tell Hedda I know. She’s been so careful about it. ¦ לא לספר להֶדָה שאני יודע. היא כל כך נזהרת עם זה.
- She should know that you know. ¦ מגיע לה לדעת שאתה יודע. =maren:tell
  player_one_card_mild_concern: Perhaps. She’d have nobody to protect, though. People need that. ¦ אולי. אבל אז לא יהיה לה על מי לשמור. אנשים צריכים את זה.
- I won’t say a word. ¦ לא אגיד מילה. =maren:keep
  match_loss_content: Good. It’s the nicest thing we do for each other, she and I. Not talking about it. ¦ טוב. זה הדבר הכי יפה שאנחנו עושים אחד בשביל השנייה. לא לדבר על זה.
* He has known for years. He keeps quiet because Hedda is so careful about it. ¦ הוא יודע כבר שנים. הוא שותק, כי הֶדָה כל כך נזהרת.

@topic edrin_s6 story
? after:edrin_s5 drink
> Then why are you still waiting? ¦ אז למה אתה עדיין מחכה?
match_win_content: I’m not. I stopped waiting ages ago. I just like it here. ¦ אני לא. הפסקתי לחכות מזמן. פשוט טוב לי כאן.
drinking: Look. There it is. My drink. It was in my hand. ¦ תראו. הנה הוא. המשקה שלי. הוא היה לי ביד.
- Finish it. ¦ אז לגמור אותו. =last_drink:finish
  match_loss_content: …Yes. All right. …Oh. It’s mostly the bottom, isn’t it? Still. Thank you for sitting with me. ¦ …כן. בסדר. …אה. זה בעיקר התחתית, נכון? ובכל זאת. תודה שישבתם איתי.
- Leave a little. ¦ להשאיר קצת. =last_drink:leave
  approving: You’re right. One swallow. You never know who’ll come in. ¦ צודקים. לגימה אחת. אף פעם אי אפשר לדעת מי ייכנס.
* He isn’t waiting any more. He likes it here. ¦ הוא כבר לא מחכה. טוב לו כאן.

@topic edrin_after story
? after:edrin_s6
> Anyone come in? ¦ מישהו נכנס?
approving: You did. ¦ אתם.

@topic edrin_bramm
> What do you think of Bramm? ¦ מה אתה חושב על בראם?
approving: Loud boy. He mends that chair every spring and then loosens it again when he thinks we’re asleep. ¦ בחור רועש. כל אביב הוא מתקן את הכיסא ההוא, ואז משחרר אותו שוב כשהוא חושב שאנחנו ישנים.
- Why would he loosen it? ¦ למה שישחרר אותו?
  casual_acceptance: You’d have to ask him. Not today. Ask him when he’s lost. ¦ את זה צריך לשאול אותו. לא היום. אחרי שהוא מפסיד.
@topic edrin_hunter
> Do you know the Bounty Hunter? ¦ אתה מכיר את צייד הראשים?
mildly_impressed: Nice hands. He holds a lantern very well. ¦ ידיים טובות. הוא יודע להחזיק פנס.
- What lantern? ¦ איזה פנס? =lantern:asked
  oh_dear: Did I say lantern? I meant cards. He holds cards very well. ¦ אמרתי פנס? התכוונתי לקלפים. הוא יודע להחזיק קלפים.
@topic edrin_veyra
> Veyra says you’re impossible to study. ¦ ויירה אומרת שאי אפשר לחקור אותך.
apologetic: I did try to help. She asked when I was born, and I said “after my brother”. ¦ ניסיתי לעזור. היא שאלה מתי נולדתי, ואמרתי ״אחרי אח שלי״.

@topic edrin_wait_back
? after:edrin_s3 said:wait=true
> I was blunt about the thirty years. ¦ הייתי בוטה עם השלושים שנה.
sympathetic: You were right, though. It’s good to have one person who can count. ¦ אבל צדקתם. טוב שיש מישהו אחד שיודע לספור.

@match edrin_m_won
? won
mildly_impressed: Was that us? I remember a very good biscuit. ¦ זה היינו אנחנו? אני זוכר ביסקוויט מצוין.
- I won, Edrin. ¦ ניצחתי, אדרין.
  approving: Did you! Well done. I’d have been no help at all. ¦ באמת? כל הכבוד. אני לא הייתי עוזר בכלום.
- It was a very good biscuit. ¦ הוא באמת היה מצוין.
  match_win_content: You see? You were paying attention. ¦ רואים? אתם דווקא הייתם מרוכזים.
@match edrin_m_lost
? lost
apologetic: I’ve felt bad about that. I was trying to lose, and then I ran out of cards. ¦ לא נעים לי מזה. ניסיתי להפסיד, ואז נגמרו לי הקלפים.
- You were trying to lose? ¦ ניסית להפסיד?
  sympathetic: You looked like you needed it. Next time I’ll try harder. ¦ נראה לי שהייתם צריכים את זה. בפעם הבאה אשתדל יותר.
- Don’t you dare. ¦ שלא תעז.
  approving: No? Good. It’s very tiring. ¦ לא? טוב. זה מעייף מאוד.

@quiet edrin_q1
idle_distracted: … …Sorry, were you talking? No? Lovely. ¦ … …סליחה, דיברתם? לא? נהדר.
@quiet edrin_q2
approving: Listen. Hear that? That’s the good beam. The other one creaks on Tuesdays. ¦ תקשיבו. שומעים? זאת הקורה הטובה. השנייה חורקת בימי שלישי.
@quiet edrin_q3
casual_acceptance: People think you have to say something. You don’t, you know. ¦ אנשים חושבים שצריך להגיד משהו. לא צריך, אתם יודעים.
@bye edrin_b1
match_win_content: Off you go. I’ll be here. I’ve a gift for it. ¦ לכו לשלום. אני אהיה כאן. יש לי כישרון לזה.
@bye edrin_b2
looking_for_drink: Goodnight. If you see a mug on the way out, tell it I’m sorry. ¦ לילה טוב. אם תראו כוס בדרך החוצה, תגידו לה שאני מצטער.

@rep cursebringer
mildly_impressed: Cursebringer? I’ve met kinder tax collectors. ¦ קללה מהלכת? פגשתי גובי מס נחמדים יותר.
sympathetic: You do it very politely, though. ¦ אבל אתם עושים את זה בנימוס.
@rep unbroken
oh_dear: That’s a lot to carry. Chip a bit off early. It’s easier after. ¦ זה המון לסחוב. כדאי לשבור חתיכה קטנה בהתחלה. אחר כך קל יותר.
@rep generous
drinking: So that’s who it was! I’ve been thanking the cook. ¦ אז זה הייתם אתם! כל הזמן הודיתי לטבח.
@rep wanderer
approving: Going away is all right. It’s the coming back people forget to do. ¦ ללכת זה בסדר. לחזור, את זה אנשים שוכחים.
@rep problem
match_win_content: Every boy needs one. He’s sleeping much better. Or worse. One of those. ¦ כל בחור צריך אחת כזאת. הוא ישן הרבה יותר טוב. או גרוע. אחד מהם.
@rep patient
approving: Patient, are you? We should sit together sometime. Oh. We are. ¦ סבלנות, אה? כדאי שנשב פעם יחד. אה. אנחנו יושבים.
@rep cork
match_win_content: That was me! I said it! You go under, and then there you are, bobbing. I used to row past people like you. ¦ זה אני! אני המצאתי! אתם נעלמים מתחת למים, ואז הנה אתם, צפים. הייתי חותר ליד אנשים כמוכם.
@rep ear
casual_acceptance: They tell you things because you wait for the end of the sentence. Very few do. ¦ מספרים לכם דברים כי אתם מחכים לסוף המשפט. מעט מאוד אנשים מחכים.

@slip edrin_sw1 won
- You nearly had me. ¦ כמעט ניצחת.
  surprised: Did I? Goodness. I should watch more closely. ¦ באמת? בחיי. כדאי שאסתכל יותר מקרוב.
- Next round’s on me. ¦ הסיבוב הבא עליי.
  drinking: Then who lost? …I’ll think about it while I drink it. ¦ אז מי הפסיד? …אחשוב על זה תוך כדי שתייה.
- Were you even trying? ¦ בכלל ניסית?
  apologetic: I was trying something. I don’t think it was this. ¦ ניסיתי משהו. אני לא חושב שזה היה זה.
@slip edrin_sw2 won
- Good game, Edrin. ¦ משחק יפה, אדרין.
  approving: It was, wasn’t it? I liked the green one. ¦ נכון? אהבתי את הירוק.
- You dropped a card. ¦ נפל לך קלף.
  oh_dear: Oh, that’s not from tonight. ¦ אה, זה לא מהערב.
- Same again tomorrow? ¦ מחר שוב?
  casual_acceptance: I’ll see if I’m free. …I’m free. ¦ אבדוק אם אני פנוי. …אני פנוי.
@slip edrin_sl1 lost
- How do you keep winning? ¦ איך אתה תמיד מנצח?
  apologetic: I put down whatever’s nearest. Don’t tell the others. ¦ אני מניח מה שהכי קרוב. לא לספר לאחרים.
- I let you. ¦ נתתי לך.
  match_win_content: That was kind. I’d have done the same, and forgotten. ¦ יפה מצידכם. גם אני הייתי עושה את זה, ושוכח.
- Again? ¦ שוב?
  approving: Yes. Once I’ve found… yes. ¦ כן. ברגע שאמצא את… כן.
`;
