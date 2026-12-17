// Veyra. The format is explained in talk/script.js; what is true is in WORLD_BIBLE.md.
export default `
@hello veyra_h_first
? !met
observing: One moment, I’m finishing a sentence. …There. Hello. I’m Veyra. ¦ רגע, אני מסיימת משפט. …זהו. שלום. אני ויירה.
@hello veyra_h_any
friendly_smile: Good, a break. I’ve read the same page three times. ¦ יופי, הפסקה. קראתי את אותו עמוד שלוש פעמים.
@hello veyra_h_any2
amused: No cards? Even better. I’d like a conversation for once. ¦ בלי קלפים? עוד יותר טוב. מתחשק לי פעם אחת סתם לדבר.
@hello veyra_h_won w=2
? won
curious: You beat me last time. I don’t mind. All right, I mind a little. ¦ ניצחת אותי בפעם הקודמת. לא אכפת לי. טוב, קצת אכפת לי.
@hello veyra_h_late w=2
? late
silent_thinking: You’re up late too? I think better when everyone’s gone to bed. ¦ עוד לא הלכת לישון? אני חושבת טוב יותר כשכולם כבר הלכו.
@hello veyra_h_away w=3
? away
surprised: Oh, you’re back. I’m glad. I don’t like not knowing what happened to people. ¦ אה, חזרת. אני שמחה. אני לא אוהבת לא לדעת מה קרה לאנשים.
@hello veyra_h_lord w=4 word
? after:gorvan_title said:lord=kind
silent_thinking: Gorvan mentioned that you dropped the “Lord” as soon as he said he didn’t like it. I’d been writing it in my notes for two years. ¦ גורבן הזכיר שוויתרת על ה״לורד״ ברגע שהוא אמר שזה לא נעים לו. אני כתבתי את זה ברשימות שלי שנתיים.
banter_correction: I’ve gone back and crossed it out. All of them. ¦ חזרתי אחורה ומחקתי. את כולם.
- Did you tell him? ¦ סיפרת לו?
  observing: No. He’d thank me, and then I’d feel worse. ¦ לא. הוא יודה לי, ואז ארגיש עוד יותר רע.
- How many were there? ¦ כמה היו?
  frustrated: Two hundred and six. He comes up a lot. ¦ מאתיים ושישה. הוא מופיע שם הרבה.
@hello veyra_h_wrong w=5 once
? after:veyra_s6 name
friendly_smile: I was wrong about you, {you}. I thought I’d have you worked out in a week. ¦ טעיתי בך, {you}. חשבתי שתוך שבוע כבר אבין אותך.
- And now? ¦ ועכשיו?
  approving: Now I’ve stopped trying. I’d rather talk to you. ¦ עכשיו הפסקתי לנסות. אני מעדיפה פשוט לדבר איתך.
- What did you find out? ¦ ומה גילית?
  silent_thinking: That you’d go and ask a question for somebody else, and come back with the answer. That was enough. ¦ שהלכת לשאול שאלה בשביל מישהי אחרת, וחזרת עם התשובה. זה הספיק לי.
@hello veyra_h_end w=3 rest=12
? heard:veyra_s6
friendly_smile: Sit down. I’m in a good mood. I’ve been writing about my sister. ¦ יש מקום. אני במצב רוח טוב. כתבתי על אחותי.

@topic veyra_about
> What do you actually do? ¦ מה את עושה, בעצם?
banter_explaining: I study Curses. Real ones, not the cards. They’re rarer than people think. ¦ אני חוקרת קללות. אמיתיות, לא קלפים. הן נדירות יותר ממה שחושבים.
banter_correction: A real Curse is quiet. Something goes missing, and nobody notices that it has. ¦ קללה אמיתית היא שקטה. משהו נעלם, ואף אחד לא שם לב שהוא נעלם.
- How many have you found? ¦ כמה מצאת?
  observing: Three. Four, if you count a goat. I don’t know what it did to deserve that. ¦ שלוש. ארבע, אם סופרים עז. אני לא יודעת מה היא עשתה שהגיע לה.
- That’s horrible. ¦ זה נורא.
  curious: It is. That’s why somebody should be looking. ¦ נכון. בגלל זה מישהו צריך לחפש.
- So the card is wrong? ¦ אז הקלף לא מדויק?
  banter_dry: The card makes you draw two. I’d take that over a real one any day. ¦ הקלף גורם למשוך שניים. אני מעדיפה אותו על קללה אמיתית בכל יום.
* Real Curses are quiet. Something goes missing, and nobody notices. ¦ קללות אמיתיות הן שקטות. משהו נעלם, ואף אחד לא שם לב.

@topic veyra_notes
? heard:veyra_about
> Why do you write everything down? ¦ למה את רושמת הכול?
silent_doubt: Because people forget things they were sure they’d remember. I’ve seen it happen to a whole village. ¦ כי אנשים שוכחים דברים שהם היו בטוחים שיזכרו. ראיתי את זה קורה לכפר שלם.
- What did they forget? ¦ מה הם שכחו? =notes:asked
  silent_thinking: I’ll tell you when I know you better. It isn’t a short story. ¦ אספר כשנכיר טוב יותר. זה לא סיפור קצר.
- Am I in there? ¦ גם אני שם?
  amused: Of course. “Asks good questions.” It’s a compliment. ¦ ברור. כתוב ״יודעים לשאול שאלות״. זאת מחמאה.

@topic veyra_s3 story
? after:veyra_notes cards:1
> What was the first Curse you found? ¦ מה הייתה הקללה הראשונה שמצאת?
silent_thinking: In Underhay. A small village. I was nine. We woke up one morning and there was one bed too many in the house. ¦ באנדרהיי. כפר קטן. הייתי בת תשע. בוקר אחד התעוררנו, והייתה בבית מיטה אחת יותר מדי.
silent_doubt: Somebody had slept in it. It was still warm. There was an extra cup on the table, and nobody could say whose. ¦ מישהו ישן בה. היא עוד הייתה חמה. על השולחן הייתה כוס מיותרת, ואף אחד לא ידע להגיד של מי.
- In whose house? ¦ באיזה בית? =bed:house
  silent_thinking: Mine. ¦ בשלי.
- What did your family do? ¦ ומה המשפחה שלך עשתה? =bed:people
  banter_dry: They were practical about it. They gave the bed away. I didn’t like that, and I couldn’t say why. ¦ הם היו מעשיים. הם מסרו את המיטה. לא אהבתי את זה, ולא ידעתי להסביר למה.
* When she was nine, her village woke to find a bed still warm, and nobody able to say whose it was. ¦ כשהייתה בת תשע, הכפר שלה התעורר ומצא מיטה שעוד הייתה חמה, ואף אחד לא ידע של מי.

@topic veyra_s4 story
? after:veyra_s3
> Who would do that to a village? ¦ מי עושה דבר כזה לכפר?
king_skeptical: One of the four houses, tidying up after the Quarrel. Somebody in Underhay had seen something. Making everyone forget them was cheaper than killing them. ¦ אחד מארבעת הבתים, שעשה סדר אחרי המריבה. מישהו באנדרהיי ראה משהו. לגרום לכולם לשכוח אותו היה זול יותר מלהרוג.
curse_disapproval: I found the receipt. It has a crown on the seal. It says “one witness”. ¦ מצאתי את הקבלה. יש כתר על החותם. כתוב שם ״עֵד אחד״.
- That’s why you don’t trust crowns. ¦ בגלל זה את לא סומכת על כתרים.
  banter_explaining: Yes. I know what one of them paid for. ¦ כן. אני יודעת על מה אחד מהם שילם.
- What are you looking for now? ¦ ומה את מחפשת עכשיו? =search:asked
  silent_thinking: A name. Just one. But the Curse took it from everyone who’s alive, so there’s nobody I can ask. ¦ שם. רק אחד. אבל הקללה לקחה אותו מכל מי שחי, אז אין לי את מי לשאול.
* A house paid to have one witness forgotten. The Curse took the name from everyone who’s alive. ¦ בית אחד שילם כדי שעֵד אחד יישכח. הקללה לקחה את השם מכל מי שחי.

@topic veyra_s5 story
? after:veyra_s4 heard:gorvan_about
> Everyone who’s alive… What about Gorvan? ¦ כל מי שחי… ומה עם גורבן?
banter_incredulous: …I’ve sat next to him for two years, and I never thought of it. ¦ …אני יושבת לידו כבר שנתיים, ולא חשבתי על זה.
surprised: I’m supposed to be good at this. ¦ אני אמורה להיות טובה בזה.
- You should ask him. ¦ כדאי לשאול אותו. =ask:her
  silent_doubt: I know. What if he doesn’t remember? …What if he does? ¦ אני יודעת. ומה אם הוא לא זוכר? …ומה אם כן?
- I could ask him for you. ¦ אפשר שאני אשאל. =ask:me
  silent_thinking: Would you? The village was called Underhay. There was a bridge. Please just ask, and don’t hint at anything. ¦ באמת? לכפר קראו אנדרהיי. היה שם גשר. רק לשאול, בבקשה, בלי לרמוז לו כלום.
* Gorvan isn’t, strictly, alive. She hadn’t thought of it. ¦ גורבן, אם לדייק, לא חי. היא לא חשבה על זה.

@topic veyra_s6 story
? after:veyra_s5 heard:gorvan_linnet
> Gorvan remembers. ¦ גורבן זוכר.
silent_thinking: Wait. Let me sit down first. ¦ רגע. קודם אני צריכה לשבת.
silent_doubt: All right[, {you}]. Tell me. ¦ בסדר[, {you}]. אפשר לספר לי.
- Her name was Linnet. ¦ קראו לה לִינֶט. =linnet:name
  silent_thinking: Linnet. ¦ לינט.
  friendly_smile: Linnet. …Thank you. I’m going to say it a few more times, if you don’t mind. ¦ לינט. …תודה. אני אגיד את זה עוד כמה פעמים, אם לא אכפת לך.
- You had a sister. ¦ הייתה לך אחות. =linnet:sister
  surprised: I had a sister. …What else did he say? Please, everything. ¦ הייתה לי אחות. …מה עוד הוא אמר? בבקשה, הכול.
  friendly_smile: Linnet. And she couldn’t whistle. He remembers that. Nobody would make that up. ¦ לינט. והיא לא ידעה לשרוק. הוא זוכר את זה. אף אחד לא היה ממציא דבר כזה.
* Linnet. Her sister. She couldn’t whistle. ¦ לינט. אחותה. היא לא ידעה לשרוק.

@topic veyra_after story
? after:veyra_s6
> Have you found out any more about her? ¦ גילית עליה עוד משהו?
amused: Gorvan tells me whatever he remembers. Last week it was the bridge, and how she used to run across it. ¦ גורבן מספר לי כל מה שהוא זוכר. בשבוע שעבר זה היה הגשר, ואיך היא הייתה רצה עליו.
friendly_smile: I still can’t picture her. But I know more about her every week, and that’s more than I ever had. ¦ אני עדיין לא מצליחה לדמיין אותה. אבל כל שבוע אני יודעת עליה עוד קצת, וזה יותר ממה שהיה לי אי פעם.

@topic veyra_gorvan
? !heard:veyra_s5
> What do you make of Gorvan? ¦ מה דעתך על גורבן?
observing: He’s the most polite person I’ve ever met. I asked if I could examine his teeth, and he said “perhaps at midsummer”. I think that was a no. ¦ הוא האדם הכי מנומס שפגשתי. שאלתי אם אפשר לבדוק לו את השיניים, והוא אמר ״אולי באמצע הקיץ״. נדמה לי שזה היה לא.
@topic veyra_kesh
> Do Kesh’s signs mean anything? ¦ הסימנים של קֶשׁ אומרים משהו?
banter_correction: I don’t think so. But he’s right more often than he should be, and it bothers me. ¦ לא נראה לי. אבל הוא צודק יותר ממה שהוא אמור, וזה מציק לי.
amused: I think he simply pays attention. People who are searching for something usually do. ¦ נדמה לי שהוא פשוט שם לב. מי שמחפש משהו בדרך כלל שם לב.
@topic veyra_bramm
> Bramm says you told him he was cursed. ¦ בראם אומר שאמרת לו שהוא מקולל.
banter_dry: He had a rash. I told him it might be a Curse, because he wouldn’t wash that tunic when I asked. ¦ הייתה לו פריחה. אמרתי שזאת אולי קללה, כי כשביקשתי שיכבס את החולצה הוא לא הסכים.

@topic veyra_ask_back
? after:veyra_s6
> Were you afraid of what he’d say? ¦ פחדת ממה שהוא יגיד?
silent_thinking: Yes. I was afraid I’d made her up. That there never was anyone, only an extra cup. ¦ כן. פחדתי שהמצאתי אותה. שלא היה אף אחד, רק כוס מיותרת.

@match veyra_m_won
? won
curious: You beat me. I’d like to know how. Did you have a plan? ¦ ניצחת אותי. מעניין אותי איך. הייתה לך תוכנית?
- Of course. ¦ ברור.
  silent_doubt: I thought so. I’ll have to try something different next time. ¦ ככה חשבתי. בפעם הבאה אצטרך לנסות משהו אחר.
- Not really. ¦ לא ממש. =plan:none
  approving: That’s very annoying. Thank you for being honest. ¦ זה מעצבן מאוד. תודה על הכנות.
@match veyra_m_lost
? lost
amused: I won, but I wouldn’t read too much into one game. ¦ ניצחתי, אבל לא הייתי מסיקה הרבה ממשחק אחד.
- What would you have done? ¦ מה את היית עושה?
  banter_explaining: Worried, mostly. I always think I’m losing until it’s over. ¦ דואגת, בעיקר. אני תמיד בטוחה שאני מפסידה עד שזה נגמר.
- Enjoy it. ¦ מותר לך ליהנות מזה.
  friendly_smile: I am. I told Gorvan. He pretended to be surprised. ¦ אני נהנית. סיפרתי לגורבן. הוא העמיד פנים שהוא מופתע.

@quiet veyra_q1
silent_thinking: Do you mind if I read for a bit? It’s nice to have company. ¦ אפשר שאקרא קצת? נעים כשיש חברה.
@quiet veyra_q2
observing: It’s quiet tonight. I don’t often notice. ¦ שקט הערב. אני לא תמיד שמה לב לזה.
@quiet veyra_q3
friendly_smile: This is nice. I should do nothing more often. ¦ נחמד ככה. כדאי לי לא לעשות כלום לעיתים יותר קרובות.
@bye veyra_b1
amused: Goodbye. I should get back to work. I don’t want to, but I should. ¦ להתראות. אני צריכה לחזור לעבודה. לא בא לי, אבל צריך.
@bye veyra_b2
observing: Goodnight. Thank you for the conversation. ¦ לילה טוב. תודה על השיחה.

@rep cursebringer
banter_correction: The Cursebringer. Speaking professionally, it’s inaccurate. ¦ ״קללה מהלכת״. מבחינה מקצועית, זה לא מדויק.
amused: But I can see why people say it. Please aim at Bramm. ¦ אבל אני מבינה למה אומרים את זה. אפשר לכוון לבראם, בבקשה?
@rep unbroken
silent_doubt: “The Unbroken.” Streaks make me suspicious. Nothing personal. ¦ ״בלי סדק״. רצפים גורמים לי לחשוד. שום דבר אישי.
@rep generous
curious: They say you buy drinks for people and don’t ask for anything. I keep looking for the catch. I don’t think there is one. ¦ אומרים שהזמנת פה הרבה משקאות בלי לבקש כלום. חיפשתי את המלכוד. נראה לי שאין.
@rep wanderer
silent_thinking: The Wanderer. I used to think you’d stop coming. I’m glad I was wrong. ¦ ״רוח דרכים״. פעם חשבתי שלא נתראה יותר. אני שמחה שטעיתי.
@rep problem
banter_explaining: “Bramm’s Problem.” He has several, but you’re his favourite. ¦ ״הבעיה של בראם״. יש לו כמה, אבל את זאת הוא הכי אוהב.
@rep patient
approving: The Patient One. Good. Most of my mistakes come from hurrying. ¦ ״סבלנות של אבן״. יפה. רוב הטעויות שלי קורות כשאני ממהרת.
@rep cork
observing: The Cork. I’ve seen people give up from better positions than the ones you’ve won from. ¦ ״הפקק״. ראיתי אנשים מוותרים במצבים טובים יותר מאלה שמהם ניצחת.
@rep ear
friendly_smile: The Good Ear. People tell you things they’ve never told me. I’m a little jealous. ¦ ״אוזן טובה״. מספרים לך דברים שלי אף פעם לא סיפרו. אני קצת מקנאה.

@slip veyra_sw1 won
- That surprised you, didn’t it? ¦ זה הפתיע אותך, נכון?
  frustrated: It did. I don’t enjoy surprises. I enjoyed that one a little. ¦ כן. אני לא אוהבת הפתעות. ממנה דווקא קצת נהניתי.
- You nearly had me. ¦ כמעט ניצחת.
  silent_doubt: “Nearly” is going to bother me all night. ¦ ה״כמעט״ הזה יציק לי כל הלילה.
- Want to know how I did it? ¦ רוצה לדעת איך עשיתי את זה?
  banter_correction: No. Well, yes. But let me try to work it out first. ¦ לא. טוב, כן. אבל קודם אנסה להבין לבד.
@slip veyra_sw2 won
- Good game. ¦ משחק טוב.
  match_loss: It was. I’m annoyed that I enjoyed it so much. ¦ נכון. מעצבן אותי כמה נהניתי.
- What gave you the most trouble? ¦ מה היה לך הכי קשה?
  king_skeptical: You did. I kept expecting you to do something sensible. ¦ הסגנון שלך. כל הזמן ציפיתי למשהו הגיוני.
- Again tomorrow? ¦ מחר שוב?
  friendly_smile: Yes. I’d like that. I’ll try to sleep first. ¦ כן, בשמחה. קודם אנסה לישון.
@slip veyra_sl1 lost
- How did you know? ¦ איך ידעת?
  banter_explaining: I didn’t. I guessed, and I was lucky. Please don’t tell Kesh. ¦ לא ידעתי. ניחשתי, והיה לי מזל. רק לא לספר לקֶשׁ.
- I’ll surprise you yet. ¦ אני עוד אפתיע אותך.
  curious: I hope you do. It’s dull when I’m right all the time. ¦ אני מקווה. משעמם כשאני צודקת כל הזמן.
- Nicely done. ¦ יפה מאוד.
  amused: Thank you. I’ll try not to mention it all evening. ¦ תודה. אשתדל לא לדבר על זה כל הערב.
`;
