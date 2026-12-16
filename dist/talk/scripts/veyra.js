// Veyra. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello veyra_h_first
? !met
observing: One moment. I’m finishing a sentence. …There. Who are you? Exactly? ¦ רגע. אני מסיימת משפט. …זהו. מי אתם? בדיוק?
@hello veyra_h_any
friendly_smile: Good. I need someone to tell me if this sounds mad. Not yet. Sit first. ¦ טוב. אני צריכה שמישהו יגיד לי אם זה נשמע מטורף. עוד לא. קודם לשבת.
@hello veyra_h_any2
amused: You’ve come without cards. I’ve no column for that. I’ll make one. ¦ באתם בלי קלפים. אין לי טור לזה. אני אפתח אחד.
@hello veyra_h_won w=2
? won
curious: I’ve been over our game four times. I keep finding you in it. ¦ עברתי על המשחק שלנו ארבע פעמים. כל פעם אני מוצאת אתכם בפנים.
@hello veyra_h_late w=2
? late
silent_thinking: It’s late. This is when I do my worst handwriting and my best thinking. ¦ מאוחר. בשעות האלה כתב היד שלי הכי גרוע והמחשבות הכי טובות.
@hello veyra_h_away w=3
? away
surprised: Oh. You’re back. I’d written “left?” with a question mark. I’m glad about the question mark. ¦ אה. חזרתם. כתבתי ״הלכו?״ עם סימן שאלה. אני שמחה על סימן השאלה.
@hello veyra_h_end w=3 rest=12
? heard:veyra_s6
friendly_smile: Sit. I’m writing about a girl who was bad at whistling. ¦ לשבת. אני כותבת על ילדה שלא ידעה לשרוק.

@topic veyra_about
> What do you actually do? ¦ מה את עושה, בעצם?
banter_explaining: I study Curses. Not the card. The card is a drawing of a joke about a Curse. ¦ אני חוקרת קללות. לא את הקלף. הקלף הוא ציור של בדיחה על קללה.
banter_correction: A real one doesn’t shout. You find it because something is missing and nobody minds. ¦ קללה אמיתית לא צועקת. מוצאים אותה כי משהו חסר, ולאף אחד זה לא מפריע.
- How many have you found? ¦ כמה מצאת?
  observing: Three. And one very unlucky goat. ¦ שלוש. ועז אחת עם המון מזל רע.
- That’s horrible. ¦ זה נורא.
  curious: Yes. It’s also very neat. I try not to admire that part. ¦ כן. וגם מסודר מאוד. אני משתדלת לא להתפעל מהחלק הזה.
- So the card’s no good? ¦ אז הקלף לא שווה?
  banter_dry: The card makes you draw two. I once met a man who couldn’t find his left. ¦ הקלף גורם למשוך שניים. אני פגשתי אדם שלא הצליח למצוא את השמאל שלו.
* Real Curses are quiet. “Something is missing, and nobody minds.” ¦ קללות אמיתיות הן שקטות. ״משהו חסר, ולאף אחד זה לא מפריע.״

@topic veyra_notes
? heard:veyra_about
> Why do you write everything down? ¦ למה את רושמת הכול?
silent_doubt: Because I’ve seen what happens to the things people are sure they’ll remember. ¦ כי ראיתי מה קורה לדברים שאנשים בטוחים שיזכרו.
- What happens? ¦ מה קורה? =notes:asked
  silent_thinking: Nothing. That’s what’s so awful. Nothing happens, and it keeps on happening. ¦ כלום. זה מה שנורא. לא קורה כלום, וזה ממשיך לקרות.
- Am I in there? ¦ גם אני שם?
  amused: Page forty. You’re described as “persistent, good posture”. It’s a compliment. Mostly the posture. ¦ עמוד ארבעים. כתוב עליכם ״עקשנות, יציבה טובה״. זאת מחמאה. בעיקר היציבה.

@topic veyra_s3 story
? after:veyra_notes cards:1
> What was the first Curse you found? ¦ מה הייתה הקללה הראשונה שמצאת?
silent_thinking: Underhay. A small village. I was nine. We woke up one morning, and there was one bed too many. ¦ אנדרהיי. כפר קטן. הייתי בת תשע. התעוררנו בוקר אחד, והייתה מיטה אחת יותר מדי.
silent_doubt: Slept in. Still warm. One cup too many on the table. And nobody could say whose. ¦ ישנו בה. היא עוד הייתה חמה. כוס אחת יותר מדי על השולחן. ואף אחד לא ידע של מי.
- In whose house? ¦ באיזה בית? =bed:house
  silent_thinking: Mine. ¦ בשלי.
- What did people do? ¦ ומה עשו? =bed:people
  banter_dry: They were very sensible. They gave the bed away. ¦ הם היו מאוד הגיוניים. מסרו את המיטה.
* When she was nine, her village woke to find a bed still warm, and nobody able to say whose it was. ¦ כשהייתה בת תשע, הכפר שלה התעורר ומצא מיטה שעוד הייתה חמה, ואף אחד לא ידע של מי.

@topic veyra_s4 story
? after:veyra_s3
> Who would do that to a village? ¦ מי עושה דבר כזה לכפר?
king_skeptical: A house. One of the four, tidying up after the Quarrel. Somebody in Underhay had seen something, and it was cheaper to have them forgotten than killed. ¦ בית. אחד מהארבעה, שעשה סדר אחרי המריבה. מישהו באנדרהיי ראה משהו, והיה זול יותר לגרום שישכחו אותו מאשר להרוג.
curse_disapproval: There’s a receipt. I found it. Sealed with a crown. It says “one witness”. ¦ יש קבלה. מצאתי אותה. חתומה בכתר. כתוב שם ״עֵד אחד״.
- That’s why you don’t trust crowns. ¦ בגלל זה את לא סומכת על כתרים.
  banter_explaining: I trust them completely. I know exactly what they’ll do. ¦ אני סומכת עליהם לגמרי. אני יודעת בדיוק מה הם יעשו.
- What are you looking for now? ¦ ומה את מחפשת עכשיו? =search:asked
  silent_thinking: A name. Just the one. Curses bind everyone who’s alive, so I’ve nobody to ask. ¦ שם. רק אחד. קללה תופסת את כל מי שחי, אז אין לי את מי לשאול.
* A house paid to have one witness forgotten. “Curses bind everyone who’s alive, so I’ve nobody to ask.” ¦ בית אחד שילם כדי שעֵד אחד יישכח. ״קללה תופסת את כל מי שחי, אז אין לי את מי לשאול.״

@topic veyra_s5 story
? after:veyra_s4 heard:gorvan_about
> Everyone who’s alive… What about Gorvan? ¦ כל מי שחי… ומה עם גורבן?
banter_incredulous: …I’ve sat next to him for two years. ¦ …אני יושבת לידו כבר שנתיים.
surprised: I wrote “no pulse” on the FIRST PAGE. ¦ כתבתי ״אין דופק״ בעמוד הראשון!
- Ask him. ¦ תשאלי אותו. =ask:her
  silent_doubt: What if he says he doesn’t remember? …What if he does? ¦ ומה אם הוא יגיד שהוא לא זוכר? …ומה אם כן?
- I could ask him for you. ¦ אפשר שאני אשאל. =ask:me
  silent_thinking: …Would you? Underhay. There was a bridge. Don’t lead him. Write down exactly what he says. ¦ …באמת? אנדרהיי. היה שם גשר. לא לרמוז לו. לרשום בדיוק מה שהוא אומר.
* Gorvan isn’t, strictly, alive. She hadn’t thought of it. ¦ גורבן, אם לדייק, לא חי. היא לא חשבה על זה.

@topic veyra_s6 story
? after:veyra_s5 heard:gorvan_linnet
> Gorvan remembers. ¦ גורבן זוכר.
silent_thinking: Wait. Let me get a clean page. ¦ רגע. אני לוקחת דף נקי.
silent_doubt: …All right. ¦ …בסדר.
- Her name was Linnet. ¦ קראו לה לִינֶט. =linnet:name
  silent_thinking: Linnet. ¦ לינט.
  friendly_smile: Linnet. I’m going to write it on every page. You’ll have to excuse the handwriting. ¦ לינט. אני הולכת לכתוב את זה בכל דף. תסלחו לי על כתב היד.
- You had a sister. ¦ הייתה לך אחות. =linnet:sister
  surprised: I had a— …Say the rest. Say all of it. ¦ הייתה לי… להמשיך. להגיד הכול.
  friendly_smile: Linnet. She couldn’t whistle. He remembers that she couldn’t whistle. Nobody could make that up. ¦ לינט. היא לא ידעה לשרוק. הוא זוכר שהיא לא ידעה לשרוק. אי אפשר להמציא דבר כזה.
* Linnet. Her sister. She couldn’t whistle. ¦ לינט. אחותה. היא לא ידעה לשרוק.

@topic veyra_after story
? after:veyra_s6
> How is the new notebook? ¦ איך המחברת החדשה?
amused: Gorvan comes by on Thursdays and remembers things. He’s up to the bridge. ¦ גורבן בא בימי חמישי ונזכר בדברים. הוא הגיע לגשר.
friendly_smile: I’ve forty pages on someone I can’t remember. It’s the best thing I’ve ever written. ¦ יש לי ארבעים עמודים על מישהי שאני לא זוכרת. זה הדבר הכי טוב שכתבתי.

@topic veyra_gorvan
? !heard:veyra_s5
> What do you make of Gorvan? ¦ מה דעתך על גורבן?
observing: No shadow to speak of. No pulse. Excellent manners. I’ve asked to measure his teeth. He said “perhaps at midsummer”. ¦ אין לו כמעט צל. אין לו דופק. נימוסים מצוינים. ביקשתי למדוד לו את השיניים. הוא אמר ״אולי באמצע הקיץ״.
@topic veyra_kesh
> Do Kesh’s signs mean anything? ¦ הסימנים של קֶשׁ אומרים משהו?
banter_correction: No. Yes. I kept count for a year. He’s right far too often for a man who consults gravel. ¦ לא. כן. ספרתי שנה שלמה. הוא צודק הרבה יותר מדי בשביל מישהו שמתייעץ עם חצץ.
amused: He’s looking for something. People who are looking notice everything else on the way. ¦ הוא מחפש משהו. מי שמחפש שם לב לכל השאר בדרך.
@topic veyra_bramm
> Bramm says you gave him a rash. ¦ בראם אומר שקיבל ממך פריחה.
banter_dry: Bramm has never washed that tunic. I offered him the Curse theory because it was kinder. ¦ בראם מעולם לא כיבס את החולצה הזאת. הצעתי לו את עניין הקללה כי זה היה עדין יותר.

@topic veyra_ask_back
? after:veyra_s6
> Were you afraid of what he’d say? ¦ פחדת ממה שהוא יגיד?
silent_thinking: I was afraid I’d made her up. That I’d built all of it on one spare cup. ¦ פחדתי שהמצאתי אותה. שבניתי את הכול על כוס אחת מיותרת.

@match veyra_m_won
? won
curious: Yes. Our match. I have questions. Did you know you were going to do it before you did it? ¦ כן. המשחק שלנו. יש לי שאלות. ידעתם שאתם הולכים לעשות את זה לפני שעשיתם?
- Of course. ¦ ברור.
  silent_doubt: You blinked. I’m writing down the blink. ¦ מצמצתם. אני רושמת את המצמוץ.
- No idea. ¦ אין לי מושג.
  approving: That’s the first honest answer anybody’s given me this month. ¦ זאת התשובה הכנה הראשונה שקיבלתי החודש.
@match veyra_m_lost
? lost
amused: It went exactly as I expected, up to the end, where it went better. ¦ זה הלך בדיוק כמו שציפיתי, עד הסוף, ששם זה הלך טוב יותר.
- What gave me away? ¦ מה הסגיר אותי?
  banter_explaining: You look at the card you’re NOT going to play. Everybody does. I do it too. I’ve tried to stop. ¦ אתם מסתכלים על הקלף שאתם לא עומדים לשחק. כולם ככה. גם אני. ניסיתי להפסיק.
- Enjoy it. ¦ תיהני מזה.
  friendly_smile: I did. I put a small star in the margin. ¦ נהניתי. ציירתי כוכב קטן בשוליים.

@quiet veyra_q1
silent_thinking: You don’t mind if I write? …Good. Don’t move. No, you can move. ¦ לא מפריע לכם שאני כותבת? …טוב. לא לזוז. לא, אפשר לזוז.
@quiet veyra_q2
observing: The third candle burns faster than the others. Nobody’s cursed. It’s just a worse candle. It’s a relief, sometimes. ¦ הנר השלישי נשרף מהר יותר מהאחרים. אין קללה. זה פשוט נר גרוע. לפעמים זאת הקלה.
@quiet veyra_q3
friendly_smile: This is nice. I’ll write “nothing happened”, and underline it. ¦ נחמד ככה. אני אכתוב ״לא קרה כלום״, עם קו מתחת.
@bye veyra_b1
amused: Go on. I’ll pretend to be busy. I am busy. ¦ לכו. אני אעמיד פנים שאני עסוקה. אני באמת עסוקה.
@bye veyra_b2
observing: Goodnight. Eleven minutes past. …It’s for the notes. ¦ לילה טוב. אחת־עשרה דקות אחרי. …זה בשביל הרשימות.

@rep cursebringer
banter_correction: It’s technically wrong. You don’t bring them. You pass them on with your own handwriting. ¦ מבחינה מקצועית זה לא מדויק. אתם לא קללה. אתם מעבירים אותן הלאה, בכתב היד שלכם.
amused: I’d still like an interview. ¦ עדיין הייתי רוצה לראיין אתכם.
@rep unbroken
silent_doubt: I don’t like streaks. They’re either a pattern or a Curse. You’d let me know if you stopped casting a shadow? ¦ אני לא אוהבת רצפים. זה או דפוס או קללה. תגידו לי אם תפסיקו להטיל צל?
@rep generous
curious: I’ve a theory that nobody’s generous for no reason. You’re ruining it. I’ve had to start a new page. ¦ יש לי תיאוריה שאף אחד לא נדיב סתם. אתם הורסים לי אותה. נאלצתי לפתוח דף חדש.
@rep wanderer
silent_thinking: I keep a list of people who go away. Yours has the most ticks next to “came back”. ¦ יש לי רשימה של אנשים שהולכים. אצלכם יש הכי הרבה סימונים ליד ״חזרו״.
@rep problem
banter_explaining: He has several. You’re the only one that’s been given a capital letter. ¦ יש לו כמה וכמה. אתם היחידים שקיבלו שם.
@rep patient
approving: Good. Most mistakes are only good ideas in a hurry. ¦ טוב. רוב הטעויות הן סתם רעיונות טובים שמיהרו.
@rep cork
observing: Edrin’s word. I had “statistically irritating”. His is better. ¦ זאת המילה של אדרין. אני כתבתי ״מעצבן מבחינה סטטיסטית״. שלו יותר טובה.
@rep ear
friendly_smile: They tell you things they won’t tell me. I think it’s the pen. ¦ לכם הם מספרים דברים שלי הם לא מספרים. נדמה לי שזה העט.

@slip veyra_sw1 won
- Write that down. ¦ תרשמי את זה.
  frustrated: I already have. Twice. The second time was neater and I felt worse. ¦ כבר רשמתי. פעמיים. בפעם השנייה זה יצא יפה יותר והרגיש גרוע יותר.
- You were right about most of it. ¦ ברוב הדברים צדקת.
  silent_doubt: “Most.” That’s the cruellest word there is. ¦ ״ברוב.״ זאת המילה הכי אכזרית שיש.
- Want to know how? ¦ רוצה לדעת איך?
  banter_correction: NO. …Give me until Thursday. ¦ לא! …תנו לי עד יום חמישי.
@slip veyra_sw2 won
- Good game. ¦ משחק טוב.
  match_loss: It was. I’m annoyed at how good. ¦ נכון. מעצבן אותי כמה.
- It was the crown, wasn’t it? ¦ זה היה הכתר, נכון?
  king_skeptical: It’s ALWAYS the crown. ¦ זה תמיד הכתר.
- Compare notes tomorrow? ¦ משווים רשימות מחר?
  friendly_smile: You keep notes? …You don’t. That was cruel. Yes. Tomorrow. ¦ יש לכם רשימות? …אין לכם. זה היה אכזרי. כן. מחר.
@slip veyra_sl1 lost
- How did you know? ¦ איך ידעת?
  banter_explaining: I didn’t. I had two theories and you walked into the silly one. ¦ לא ידעתי. היו לי שתי השערות, ונכנסתם לטיפשית.
- I’ll surprise you yet. ¦ אני עוד אפתיע אותך.
  curious: Please do. I’ve left room. ¦ בבקשה. השארתי מקום.
- Put a star next to it. ¦ תציירי כוכב ליד זה.
  amused: …You’ve seen the stars. Who showed you the stars? ¦ …ראיתם את הכוכבים. מי הראה לכם את הכוכבים?
`;
