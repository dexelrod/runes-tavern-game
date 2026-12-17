// Everything the regulars say because they know you. Written for the page: no
// recordings exist for these lines, so they appear as words only.
//
// The rules they were written under:
//   • a line is only offered when its condition is literally true;
//   • people mostly talk normally; a line should make sense the first time it is read,
//     and a strange or very funny one is rare enough to be remembered;
//   • nobody reports what the game does not track (where you looked, whether you
//     blinked), and nobody knows what was in your hand;
//   • Hebrew speaks to one person and never guesses a gender (tests/hebrew-address.js).
// The whole guide, with each voice, is in DIALOGUE_STYLE.md.
//
// [id, face, English, Hebrew, condition(c), specificity]. `c` is built in director.js.
// A condition may return an object: its values fill {placeholders}.
const any=()=>true;
const lost=c=>c.last&&!c.last.won,won=c=>!!c.last?.won,duelLast=c=>c.last?.mode==='duel',tavernLast=c=>c.last?.mode==='tavern';
const late=c=>c.hour>=23||c.hour<4,away=c=>c.days>=7&&c.days<60,longAway=c=>c.days>=60;

/* ───────────── Sitting down ───────────── */
export const GREETINGS=Object.freeze({
  bramm:[
    ['bramm_drink','12_mock_generous','You bought me a drink the other night. Don’t expect me to go easy on you.','הזמנת אותי לשתות לא מזמן. זה לא אומר שאוותר לך.',c=>c.treated,4],
    ['bramm_chair','16_rules_lawyer','You keep beating me. I’ve decided it’s the chair. We’re swapping.','אני מפסיד לך שוב ושוב. החלטתי שזה הכיסא. מתחלפים.',c=>c.p.streak>=3,3],
    ['bramm_told','08_dismissive_lucky','You again. I told everyone it was the deck.','שוב הפנים האלה. סיפרתי לכולם שזה היה בגלל החפיסה.',c=>won(c)&&duelLast(c),2],
    ['bramm_rematch','04_smug_challenge','Sit. You won last time, and I’ve been waiting for this.','יש מקום. ניצחת בפעם הקודמת, ואני מחכה לזה מאז.',c=>won(c)&&duelLast(c),2],
    ['bramm_back','10_satisfied_good_move','Back again! Good. I respect that.','חזרת! יפה. את זה אני מכבד.',c=>lost(c)&&duelLast(c),2],
    ['bramm_bad','28_good_game_almost_sincere','I keep beating you. I was starting to feel bad about it. Then it passed.','אני מנצח אותך שוב ושוב. כבר התחיל להיות לי לא נעים. ואז זה עבר.',c=>c.p.streak<=-3,3],
    ['bramm_even','04_smug_challenge','We’re about even, you and me. Let’s fix that.','אנחנו די שקולים, שנינו. הערב נשנה את זה.',c=>c.bond==='rival',2],
    ['bramm_comeback','09_irritated_lucky','People keep bringing up that comeback of yours. I wish they’d stop.','אנשים לא מפסיקים לדבר על המהפך שלך. הלוואי שיפסיקו.',c=>won(c)&&c.last.kind==='comeback',4],
    ['bramm_close','35_drinking_nervous','Last time was close. I wasn’t worried. All right, a bit.','הפעם הקודמת הייתה צמודה. לא דאגתי. טוב, קצת.',c=>duelLast(c)&&c.last.margin<=3,3],
    ['bramm_walkout','23_gloating','You walked out on me last time. I’m counting that as a win.','הלכת לי באמצע בפעם הקודמת. אצלי זה נרשם כניצחון.',c=>c.walkout,5],
    ['bramm_edrin','07_belly_laugh','I heard Edrin beat you. Don’t feel bad, he does that to all of us.','שמעתי שאדרין ניצח אותך. לא נורא, הוא עושה את זה לכולנו.',c=>c.beatenBy('edrin'),4],
    ['bramm_hunter','05_impatient','The Bounty Hunter beat you? Did he say anything? He never says anything to me.','צייד הראשים ניצח אותך? הוא אמר משהו? לי הוא אף פעם לא אומר כלום.',c=>c.beatenBy('bounty_hunter'),4],
    ['bramm_away','05_impatient','Where have you been? I’ve been playing the same four people all week.','איפה היית? כל השבוע אני משחק מול אותם ארבעה אנשים.',away,3],
    ['bramm_long','07_belly_laugh','Look who’s alive! I’d nearly stopped asking about you.','תראו מי בחיים! כמעט הפסקתי לשאול איפה היית.',longAway,5],
    ['bramm_late','34_drinking_relaxed','Still up? Good. I play better at night. Probably.','עוד לא הלכת לישון? מצוין. בלילה אני משחק יותר טוב. כנראה.',late,2],
    ['bramm_slow','05_impatient','Take your time with your turns. You always do. I’ve brought a cushion.','אין לחץ עם התורות שלך. אף פעם אין. הבאתי כרית.',c=>c.habit.slow,3],
    ['bramm_haul','07_belly_laugh','Remember those {n} cards I gave you? I do.','זוכרים את {n} הקלפים שנתתי לך? אני זוכר.',c=>c.mark('i_haul')||c.mark('i_returned'),4],
    ['bramm_champion','16_rules_lawyer','Tavern Champion, eh? You do know I’m the champion here.','אליפות הפונדק, אה? רק שיהיה ברור שהאלוף פה זה אני.',c=>tavernLast(c)&&won(c),3]
  ],
  edrin:[
    ['edrin_drink','looking_for_drink','That was a nice drink you bought me. I’ve been meaning to say thank you.','היה לי טעים, המשקה שהזמנת אותי. רציתי להגיד תודה.',c=>c.treated,4],
    ['edrin_again','casual_acceptance','Oh, it’s you. Good. I was hoping for a game.','אה, שלום. יופי. קיוויתי שיהיה עם מי לשחק.',c=>c.meetings>=1,1],
    ['edrin_yours','looking_for_drink','Sit, sit. Is that your mug or mine? Never mind, we’ll share the blame.','יש מקום. הכוס הזאת שלך או שלי? לא משנה, נסתדר.',c=>c.meetings>=2,1],
    ['edrin_lost','mildly_impressed','You beat me last time. I’ve been wondering what I should have done.','ניצחת אותי בפעם הקודמת. אני עוד חושב מה הייתי צריך לעשות אחרת.',c=>won(c)&&duelLast(c),2],
    ['edrin_won','apologetic','I won last time, I think. Let’s see if you get your own back.','נדמה לי שניצחתי בפעם הקודמת. נראה אם הפעם זה יתהפך.',c=>lost(c)&&duelLast(c),2],
    ['edrin_streak','surprised','You’ve beaten me a few times running now. I ought to start paying attention.','זה כבר כמה ניצחונות ברצף שלך מולי. כדאי שאתחיל להתרכז.',c=>c.p.streak>=3,3],
    ['edrin_prey','sympathetic','You’ve had a rough run against me. It’ll turn. It always does.','לא הולך לך מולי בזמן האחרון. זה ישתנה. תמיד זה משתנה.',c=>c.p.streak<=-3,3],
    ['edrin_away','approving','There you are. It’s been a while. I’m glad to see you.','הנה, חזרת. עבר הרבה זמן. אני שמח.',c=>away(c)||longAway(c),4],
    ['edrin_late','idle_distracted','It’s late, isn’t it? One more game won’t hurt.','כבר מאוחר, נכון? עוד משחק אחד לא יזיק.',late,2],
    ['edrin_bramm','mildly_impressed','Bramm says you were lucky. That usually means you played well.','בראם אומר שהיה לך מזל. בדרך כלל זה אומר ששיחקת טוב.',c=>c.beat('bramm'),4],
    ['edrin_bramm_lost','sympathetic','Bramm told me he beat you. Then he told the cook. Then he told me again.','בראם סיפר לי שהוא ניצח אותך. אחר כך הוא סיפר לטבח. אחר כך שוב לי.',c=>c.beatenBy('bramm'),4],
    ['edrin_walkout','idle_distracted','You left halfway last time. I hope everything was all right.','הלכת באמצע בפעם הקודמת. אני מקווה שהכול היה בסדר.',c=>c.walkout,5],
    ['edrin_company','match_win_content','Your usual seat? Good. I’ve got used to having you there.','המקום הרגיל? יופי. כבר התרגלתי שיש לי חברה.',c=>c.bond==='company'||c.bond==='rival',2],
    ['edrin_slow','approving','You take your time, and so do I. It suits me.','התורות שלך ארוכים, וגם שלי. מתאים לי.',c=>c.habit.slow,3],
    ['edrin_marathon','draw_sigh','Last time went on and on. I enjoyed it. I did nod off once.','הפעם הקודמת הייתה ארוכה מאוד. נהניתי. פעם אחת גם נרדמתי.',c=>c.mark('saw_marathon'),4]
  ],
  ragna:[
    ['ragna_drink','wager_improved','You bought me a drink last time. I’m still going to try to beat you.','הזמנת אותי לשתות. אני עדיין הולכת לנסות לנצח אותך.',c=>c.treated,4],
    ['ragna_back','wager_improved','You came back! Good. I wanted to give you a chance to win.','חזרת! יופי. רציתי לתת לך הזדמנות לנצח.',c=>lost(c)&&duelLast(c),2],
    ['ragna_owes','judging_wager','You beat me last time. I want another go.','ניצחת אותי בפעם הקודמת. אני רוצה עוד סיבוב.',c=>won(c)&&duelLast(c),2],
    ['ragna_trouble','enjoying_challenge','Three in a row! Nobody does that to me. Sit down, I want to see four.','שלושה ברצף! אף אחד לא עושה לי את זה. יש מקום, עכשיו אני רוצה לראות ארבעה.',c=>c.p.streak===3,3],
    ['ragna_prey','player_draw_more_fight','You keep losing to me and you keep coming back. I respect that.','שוב ושוב הפסדת לי, ושוב ושוב חזרת. אני מכבדת את זה.',c=>c.p.streak<=-3,3],
    ['ragna_rival','game_gets_interesting','You win one, I win one. This is how it should be.','פעם הניצחון שלך, פעם שלי. ככה זה צריך להיות.',c=>c.bond==='rival',2],
    ['ragna_close','match_win_good_fight','Last time was so close! I was awake half the night.','הפעם הקודמת הייתה כל כך צמודה! חצי לילה לא ישנתי.',c=>duelLast(c)&&c.last.margin<=3,4],
    ['ragna_haul','match_loss_energized','I gave you {n} cards last time, and you’re back. Good.','נתתי לך {n} קלפים בפעם הקודמת, ובכל זאת חזרת. יפה.',c=>c.mark('i_haul')||c.mark('i_returned'),4],
    ['ragna_struck','judging_wager','You buried me in cards last time. I haven’t forgotten.','קברת אותי בקלפים בפעם הקודמת. לא שכחתי.',c=>c.mark('you_haul')||c.mark('you_returned'),4],
    ['ragna_walkout','commanding_start','You left in the middle last time. Let’s finish this one.','הלכת באמצע בפעם הקודמת. את זה מסיימים.',c=>c.walkout,5],
    ['ragna_away','impatient_focus','There you are! I’ve missed having a proper opponent.','הנה, חזרת! היה חסר לי פה יריב רציני.',away,3],
    ['ragna_long','match_loss_respect','You’re alive! We were starting to wonder.','חזרת! כבר התחלנו לדאוג.',longAway,5],
    ['ragna_gorvan','match_loss_respect','Gorvan beat you? He does that to me too. Then he says something nice. It’s awful.','גורבן ניצח אותך? גם אותי הוא מנצח. ואז הוא אומר משהו נחמד. זה נורא.',c=>c.beatenBy('gorvan'),4],
    ['ragna_bramm','match_loss_energized','You beat Bramm! He told me he let you. Nobody believed him.','ניצחת את בראם! הוא אמר לי שהוא נתן לך. אף אחד לא האמין לו.',c=>c.beat('bramm'),4],
    ['ragna_strikes','match_loss_respect','You save your Curses for when someone’s nearly out. It’s a good habit. Annoying, but good.','הקללות שלך מגיעות בדיוק כשמישהו כמעט מסיים. הרגל טוב. מעצבן, אבל טוב.',c=>c.habit.strikesLate,3],
    ['ragna_quick','more_like_it','You play fast. Good. I hate waiting.','התורות שלך מהירים. טוב. אני שונאת לחכות.',c=>c.habit.quick,3]
  ],
  kesh:[
    ['kesh_drink','dry_amusement','I have not forgotten the drink you bought me. Sit, it is my turn to be good company.','לא שכחתי שהזמנת אותי לשתות. עכשיו תורי להיות חברה טובה.',c=>c.treated,4],
    ['kesh_again','dry_amusement','I like playing you. I always learn something.','אני אוהב לשחק מולך. תמיד לומדים משהו.',c=>c.meetings>=2,1],
    ['kesh_expected','intro_quiet_signs','I thought you might come. I kept a chair.','חשבתי שאולי תהיה לי חברה. שמרתי כיסא.',c=>c.meetings>=1,1],
    ['kesh_won','turning_rune','You won last time. I have thought about it since.','ניצחת בפעם הקודמת. חשבתי על זה מאז.',c=>won(c)&&duelLast(c),2],
    ['kesh_lost','watching_fire','It went my way last time. Tonight may be different.','בפעם הקודמת זה הלך לטובתי. הערב זה יכול להיות אחרת.',c=>lost(c)&&duelLast(c),2],
    ['kesh_streak','rune_was_wrong','Three times now you have beaten me. I am starting to look forward to finding out how.','ניצחת אותי כבר שלוש פעמים. אני רוצה להבין איך.',c=>c.p.streak===3,3],
    ['kesh_prey','close_observation','You keep losing to me, and you keep coming back. I respect that more than winning.','ההפסדים לא מבריחים אותך ממני. זה מרשים אותי יותר מניצחון.',c=>c.p.streak<=-3,3],
    ['kesh_colour','interesting_choice','When you may choose, you often choose {colour}. I have noticed.','כשהבחירה שלך, זה לעיתים קרובות {colour}. שמתי לב.',c=>c.habit.favourite&&{colour:c.habit.favourite},4],
    ['kesh_climbed','genuine_surprise','Last time you had a mountain of cards, and you still got out. I had not expected it.','בפעם הקודמת הייתה לך ערימה של קלפים, ובכל זאת יצאת מזה. לא ציפיתי.',c=>c.mark('saw_escape')||c.mark('saw_buried'),4],
    ['kesh_away','expected_result','You were gone a while. I hope the road was kind.','לא היית כאן הרבה זמן. אני מקווה שהדרך הייתה טובה.',c=>away(c)||longAway(c),4],
    ['kesh_late','watching_fire','I like the late hours. Nobody is pretending to be busy.','אני אוהב את השעות המאוחרות. אף אחד לא מעמיד פנים שהוא עסוק.',late,2],
    ['kesh_walkout','dry_annoyance','You left before the end last time. It happens. Shall we finish one tonight?','הלכת לפני הסוף בפעם הקודמת. קורה. שנסיים אחד הערב?',c=>c.walkout,5],
    ['kesh_veyra','dry_amusement','Veyra asks me about you sometimes. I tell her to ask you.','ויירה מתעניינת בך לפעמים. אני אומר לה לשאול אותך.',c=>c.of('veyra').played+c.of('veyra').sat>=2,3],
    ['kesh_rival','player_good_move_approval','You win, then I win. I could do this for years.','פעם הניצחון שלך, פעם שלי. אני יכול להמשיך ככה שנים.',c=>c.bond==='rival',2]
  ],
  veyra:[
    ['veyra_drink','amused','Thank you again for that drink. I don’t often remember to stop working.','שוב תודה על המשקה. אני לא תמיד זוכרת להפסיק לעבוד.',c=>c.treated,4],
    ['veyra_notes','banter_explaining','Good, you’re here. I wanted to talk about last time.','יופי, הגעת. רציתי לדבר על הפעם הקודמת.',c=>c.meetings>=1,1],
    ['veyra_won','curious','You beat me last time. I still don’t quite see how.','ניצחת אותי בפעם הקודמת. אני עדיין לא לגמרי מבינה איך.',c=>won(c)&&duelLast(c),2],
    ['veyra_lost','amused','I won last time. Once could be luck. Shall we see?','ניצחתי בפעם הקודמת. פעם אחת זה אולי מזל. נבדוק?',c=>lost(c)&&duelLast(c),2],
    ['veyra_streak','banter_incredulous','Three in a row. I’ve ruled out luck. I’m not pleased.','שלוש פעמים ברצף. מזל כבר ירד מהפרק. אני לא מרוצה.',c=>c.p.streak===3,3],
    ['veyra_prey','friendly_smile','I’ve won a few in a row now. Try something new. I won’t mind.','ניצחתי כבר כמה פעמים ברצף. אפשר לנסות משהו חדש, אני לא איעלב.',c=>c.p.streak<=-3,3],
    ['veyra_colour','banter_correction','You choose {colour} a great deal. I wasn’t sure if you knew.','הבחירה שלך היא הרבה פעמים {colour}. לא הייתי בטוחה שזה בכוונה.',c=>c.habit.favourite&&{colour:c.habit.favourite},4],
    ['veyra_kings','king_skeptical','You like to save your Kings. It’s sensible. It’s also easy to expect.','המלכים שלך מגיעים בדרך כלל לקראת הסוף. זה הגיוני. וגם קל לצפות.',c=>c.habit.hoardsKings,4],
    ['veyra_returns','strong_move','You send Curses back more than anyone else here. I approve.','אצלך קללות חוזרות לשולח יותר מאשר אצל כל אחד אחר. אני בעד.',c=>c.habit.returns,4],
    ['veyra_haul','curse_disapproval','I gave you {n} cards last time. I felt bad for about a minute.','נתתי לך {n} קלפים בפעם הקודמת. היה לי לא נעים בערך דקה.',c=>c.mark('i_haul')||c.mark('you_haul')||c.mark('i_returned')||c.mark('you_returned'),4],
    ['veyra_away','surprised','You’re back! It’s been less interesting here.','חזרת! היה פה פחות מעניין.',c=>away(c)||longAway(c),4],
    ['veyra_late','observing','It’s late. Good. Fewer distractions.','מאוחר. יופי. פחות הסחות דעת.',late,2],
    ['veyra_walkout','silent_doubt','You left in the middle last time. I don’t like not knowing how things end.','הלכת באמצע בפעם הקודמת. אני לא אוהבת לא לדעת איך דברים נגמרים.',c=>c.walkout,5],
    ['veyra_kesh','banter_dry','Kesh says he knew you’d come. He says that about everyone.','קֶשׁ אומר שהוא ידע שנתראה היום. הוא אומר את זה על כולם.',c=>c.of('kesh').played+c.of('kesh').sat>=2,3],
    ['veyra_rival','curious','You win about as often as I do. I find that oddly reassuring.','אנחנו מנצחים בערך אותו מספר פעמים. זה דווקא מרגיע אותי.',c=>c.bond==='rival',2]
  ],
  gorvan:[
    ['gorvan_drink','sincere_nod','I have not forgotten the drink. It was a kind thought.','לא שכחתי את המשקה. זאת הייתה מחווה יפה.',c=>c.treated,4],
    ['gorvan_again','pleasant','Good evening. I had hoped it would be you.','ערב טוב. קיוויתי שניפגש.',c=>c.meetings>=2,1],
    ['gorvan_seat','formal','Your usual seat is free. I asked them to leave it.','המקום הרגיל שלך פנוי. ביקשתי שישאירו אותו.',c=>c.meetings>=1,1],
    ['gorvan_won','sincere_nod','You won last time. I should like to try again.','ניצחת בפעם הקודמת. הייתי רוצה לנסות שוב.',c=>won(c)&&duelLast(c),2],
    ['gorvan_lost','dry_amusement','I won last time. I hope you have come to take it back.','ניצחתי בפעם הקודמת. אני מקווה שבאת לקחת את זה בחזרה.',c=>lost(c)&&duelLast(c),2],
    ['gorvan_streak','impressed','Three in a row. I am beginning to take it seriously.','שלוש פעמים ברצף. אני מתחיל להתייחס לזה ברצינות.',c=>c.p.streak===3,3],
    ['gorvan_prey','sympathetic','You have lost to me several times, and here you are again. I admire that.','הפסדת לי כמה פעמים, ובכל זאת חזרת. אני מעריך את זה.',c=>c.p.streak<=-3,3],
    ['gorvan_away','attentive','It has been a few days. I am glad you are back.','עברו כמה ימים. אני שמח שחזרת.',away,4],
    ['gorvan_long','reminiscing','You were away a long while. It was noticed.','לא היית כאן הרבה זמן. הרגשנו בזה.',longAway,5],
    ['gorvan_late','pleasant','Past midnight. Everyone sensible has gone home. Shall we?','אחרי חצות. כל מי שהגיוני כבר הלך הביתה. נתחיל?',late,3],
    ['gorvan_walkout','silent_down','You had to leave last time. I hope it was nothing serious.','הלכת באמצע בפעם הקודמת. אני מקווה שלא קרה משהו רציני.',c=>c.walkout,5],
    ['gorvan_bramm','dry_amusement','I understand you beat Bramm. He has explained to us at length why it did not count.','הבנתי שניצחת את בראם. הוא הסביר לנו באריכות למה זה לא נחשב.',c=>c.beat('bramm'),4],
    ['gorvan_slow','approval','You take your time. I appreciate that. Most people do not.','התורות שלך לא ממהרים. אני מעריך את זה. רוב האנשים ממהרים.',c=>c.habit.slow,3],
    ['gorvan_rival','certainty','You and I are evenly matched. I look forward to these.','אנחנו שקולים, שנינו. אני מחכה למשחקים האלה.',c=>c.bond==='rival',2],
    ['gorvan_marathon','reminiscing','Our last game went on for a very long time. I did not mind at all.','המשחק האחרון שלנו נמשך המון זמן. זה ממש לא הפריע לי.',c=>c.mark('saw_marathon'),4]
  ],
  bounty_hunter:[
    ['hunter_drink','approval','Thanks again for that drink.','שוב תודה על המשקה.',c=>c.treated,4],
    ['hunter_you','attention','You again. Good.','שוב נפגשים. טוב.',c=>c.meetings>=1,1],
    ['hunter_sit','neutral','The usual seat’s free.','המקום הרגיל פנוי.',c=>c.meetings>=2,1],
    ['hunter_won','approval','You won last time. I’d like another try.','ניצחת בפעם הקודמת. אני רוצה עוד ניסיון.',c=>won(c)&&duelLast(c),2],
    ['hunter_lost','neutral','I won last time, and you came back. Good.','ניצחתי בפעם הקודמת, ובכל זאת חזרת. טוב.',c=>lost(c)&&duelLast(c),2],
    ['hunter_streak','fixed_stare','That’s three you’ve taken off me. I’m not used to that.','כבר ניצחת אותי שלוש פעמים. אני לא רגיל לזה.',c=>c.p.streak===3,3],
    ['hunter_prey','doubtful','I keep winning. You keep trying. I respect that.','אני מנצח שוב ושוב, והניסיונות שלך לא נגמרים. אני מכבד את זה.',c=>c.p.streak<=-3,3],
    ['hunter_away','attention','You were gone a while. I wondered.','לא היית כאן הרבה זמן. תהיתי מה קרה.',c=>away(c)||longAway(c),4],
    ['hunter_late','neutral','Late. Best time for it.','מאוחר. השעה הכי טובה לזה.',late,2],
    ['hunter_walkout','fixed_stare','You left early last time. Everything all right?','הלכת מוקדם בפעם הקודמת. הכול בסדר?',c=>c.walkout,5],
    ['hunter_bramm','rare_amusement','Bramm offered me money to find out how you beat him.','בראם הציע לי כסף כדי שאגלה איך ניצחת אותו.',c=>c.beat('bramm'),4],
    ['hunter_rival','approval','We’re even. One of us should do something about that.','אנחנו שקולים. מישהו צריך לשנות את זה.',c=>c.bond==='rival',2],
    ['hunter_kings','card_inspect','You save your Kings. So do I.','המלכים שלך נשמרים לסוף. גם שלי.',c=>c.habit.hoardsKings,4],
    ['hunter_sweeper','attention','You like a long Crossbow. So do I.','גם לך יש חיבה לקשת ארוכה. כמו לי.',c=>c.habit.sweeper,4]
  ],
  // The quieter regulars know you too. They are Duel opponents, so these are only ever said across a Duel table.
  ron:[['ron_won','pleased','I wrote a song about you beating me last time. It’s annoyingly good.','כתבתי שיר על איך ניצחת אותי. הוא יצא מעצבן מרוב שהוא טוב.',won,2],['ron_lost','pleased','I won last time! I’ve been in a good mood ever since.','ניצחתי בפעם הקודמת! מאז אני במצב רוח נהדר.',lost,2],['ron_away','surprised','There you are! I’ve got three new songs to play you.','הנה, חזרת! יש לי שלושה שירים חדשים בשבילך.',away,3]],
  aila:[['aila_won','idle','You beat me last time. I’ve been looking forward to this.','ניצחת אותי בפעם הקודמת. חיכיתי לזה.',won,2],['aila_lost','pleased','I won last time. Let’s see if you’ve changed anything.','ניצחתי בפעם הקודמת. נראה אם משהו השתנה.',lost,2],['aila_away','idle','You’ve been away. I didn’t see your tracks on the road either.','לא היית כאן הרבה זמן. טוב לראות אותך.',away,3]],
  bran:[['bran_won','annoyed','You beat me last time. I want a rematch.','ניצחת אותי בפעם הקודמת. אני רוצה משחק חוזר.',won,2],['bran_lost','pleased','I won last time. I’d be happy to do it again.','ניצחתי בפעם הקודמת. אשמח לעשות את זה שוב.',lost,2],['bran_away','idle','There you are. I thought you’d found somewhere cheaper to lose.','הנה, חזרת. חשבתי שמצאת מקום זול יותר להפסיד בו.',away,3]],
  sela:[['sela_won','idle','I have thought about our last game. You won it fairly. Regrettably.','חשבתי על המשחק האחרון שלנו. ניצחת בצדק. לצערי.',won,2],['sela_lost','pleased','I won last time. I would not draw conclusions from it yet.','ניצחתי בפעם הקודמת. לא הייתי מסיקה מזה מסקנות.',lost,2],['sela_away','idle','You have been away for some days. I noticed.','לא היית כאן כמה ימים. שמתי לב.',away,3]],
  roderic:[['roderic_won','annoyed','You got lucky with me last time. Let’s try that again.','היה לך מזל מולי בפעם הקודמת. ננסה שוב?',won,2],['roderic_lost','pleased','Back again? I respect that. Sit.','חזרת? אני מכבד את זה. יש מקום.',lost,2]],
  lio:[['lio_won','pleased','You beat me last time, and I’m still broke. Go easy.','ניצחת אותי בפעם הקודמת, ואני עדיין מרושש. ברחמים.',won,2],['lio_lost','pleased','I bought a hat with what I won from you. I’ve already lost the hat.','קניתי כובע בכסף שזכיתי בו ממך. את הכובע כבר איבדתי.',lost,2]],
  mograth:[['mograth_won','annoyed','You beat me last time. I was very angry. I’m better now.','ניצחת אותי בפעם הקודמת. כעסתי מאוד. עכשיו זה בסדר.',won,2],['mograth_lost','pleased','You came back. Good. I like playing you.','חזרת. טוב. אני אוהב לשחק מולך.',lost,2]],
  harrow:[['harrow_won','idle','You beat me last time. I’ve been around long enough not to take it badly.','ניצחת אותי בפעם הקודמת. אני זקן מספיק כדי לא להיעלב.',won,2],['harrow_lost','idle','I won last time. Don’t let it worry you.','ניצחתי בפעם הקודמת. לא צריך להיבהל מזה.',lost,2]],
  rusk:[['rusk_won','idle','You cost me a fair bit last time. I’d like some of it back.','הפעם הקודמת עלתה לי לא מעט. אשמח לקבל קצת בחזרה.',won,2],['rusk_lost','pleased','Good to see you. Last time was very good for business.','טוב לראות אותך. הפעם הקודמת הייתה טובה לעסקים.',lost,2]]
});

/* ───────────── In the middle of a hand ─────────────
   Keyed by the moment, seen from the speaker's chair: i_* they did it to you, you_* you
   did it to them, saw_* you did it and they watched. */
export const MOMENTS=Object.freeze({
  bramm:[
    ['bramm_i_haul','07_belly_laugh','{n}! Sorry. No, I’m not.','{n}! סליחה. טוב, לא באמת.',c=>c.k==='i_haul',2],
    ['bramm_you_haul','32_angry_at_spectators','{n}?! Where am I supposed to put {n} cards?','{n}?! איפה אני אמור לשים {n} קלפים?',c=>c.k==='you_haul',2],
    ['bramm_you_returned','15_defensive_excuse','No, no. I sent that away.','לא, לא. שלחתי את זה מפה.',c=>c.k==='you_returned',3],
    ['bramm_i_returned','11_showing_off','That one’s yours, I think.','נדמה לי שזה שלך.',c=>c.k==='i_returned',3],
    ['bramm_saw_sweep','06_mocking_disbelief','Is there an end to that Crossbow?','יש סוף לקשת הזאת?',c=>c.k==='saw_sweep',2],
    ['bramm_saw_sweep_again','09_irritated_lucky','The Crossbow. Of course. It’s always the Crossbow with you.','הקשת. ברור. אצלך זאת תמיד הקשת.',c=>c.k==='saw_sweep'&&c.habit.sweeper,4],
    ['bramm_i_denied','23_gloating','One card left, was it? Not any more.','נשאר לך קלף אחד, נכון? כבר לא.',c=>c.k==='i_denied',2],
    ['bramm_you_denied','30_defeated_sulk','I had one card left. One!','נשאר לי קלף אחד. אחד!',c=>c.k==='you_denied',2],
    ['bramm_escape','06_mocking_disbelief','You were holding half the deck a minute ago. I saw it.','לפני דקה הייתה לך חצי חפיסה ביד. ראיתי.',c=>c.k==='saw_escape',2],
    ['bramm_i_grudge','12_mock_generous','That’s three Curses for you now. Nothing personal.','זאת כבר הקללה השלישית שלך ממני. שום דבר אישי.',c=>c.k==='i_grudge',2],
    ['bramm_you_grudge','15_defensive_excuse','Three Curses. Is this personal? It’s starting to feel personal.','שלוש קללות. זה אישי? זה מתחיל להרגיש אישי.',c=>c.k==='you_grudge',2],
    ['bramm_saw_crowned','08_dismissive_lucky','A King. There’s always a King when I don’t need one.','מלך. תמיד יש מלך כשלא צריך.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  edrin:[
    ['edrin_i_haul','oh_dear','Oh dear. {n}. I only meant a small one.','אוי ואבוי. {n}. התכוונתי לאחת קטנה.',c=>c.k==='i_haul',2],
    ['edrin_you_haul','draw_sigh','{n}. Well, that’s my evening sorted.','{n}. טוב, יש לי מה לעשות הערב.',c=>c.k==='you_haul',2],
    ['edrin_you_returned','surprised','Ah. That’s the one I sent you. Hello again.','אה. זאת הקללה ששלחתי לך. שלום שוב.',c=>c.k==='you_returned',3],
    ['edrin_i_returned','apologetic','Sorry. I didn’t want it either.','סליחה. גם אני לא רציתי אותה.',c=>c.k==='i_returned',3],
    ['edrin_saw_sweep','mildly_impressed','Goodness. All of those at once.','בחיי. את כולם בבת אחת.',c=>c.k==='saw_sweep',2],
    ['edrin_i_denied','sympathetic','You were nearly done, weren’t you? I do feel bad.','כמעט סיימת, נכון? באמת לא נעים לי.',c=>c.k==='i_denied',2],
    ['edrin_you_denied','round_loss_distracted','Oh. And I was so close.','אה. והייתי כל כך קרוב.',c=>c.k==='you_denied',2],
    ['edrin_escape','approving','You had a terrible hand, and look at you now. Well done.','הייתה לך יד נוראה, ועכשיו זה נראה אחרת לגמרי. כל הכבוד.',c=>c.k==='saw_escape',2],
    ['edrin_you_grudge','idle_distracted','That’s three Curses you’ve given me. Have I upset you?','זאת כבר הקללה השלישית ממך. הרגזתי אותך?',c=>c.k==='you_grudge',2],
    ['edrin_saw_crowned','approving','A King, just when it was needed. Very nice.','מלך, בדיוק בזמן. יפה מאוד.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  ragna:[
    ['ragna_i_haul','strong_move_satisfied','{n} cards! Come on, you can handle it.','{n} קלפים! קדימה, זה לא נורא.',c=>c.k==='i_haul',2],
    ['ragna_you_haul','match_loss_energized','{n}! Finally, someone who hits back!','{n}! הא! סוף סוף מישהו שמחזיר!',c=>c.k==='you_haul',2],
    ['ragna_you_returned','enjoying_challenge','My own Curse! That’s so annoying!','הקללה שלי! איזה עצבים!',c=>c.k==='you_returned',3],
    ['ragna_i_returned','enjoying_challenge','No, thank you! You have it!','לא, תודה! זה שלך!',c=>c.k==='i_returned',3],
    ['ragna_saw_sweep','impressed_good_move','That’s how you use a Crossbow!','ככה משתמשים בקשת!',c=>c.k==='saw_sweep',2],
    ['ragna_i_denied','finish_strong','Not yet! I’m not finished with you.','עוד לא! עוד לא גמרתי איתך.',c=>c.k==='i_denied',2],
    ['ragna_you_denied','angry_at_self','One card! I had one card!','קלף אחד! נשאר לי קלף אחד!',c=>c.k==='you_denied',2],
    ['ragna_escape','match_loss_respect','How are you not losing? A minute ago you had no chance!','איך זה לא הפסד? לפני דקה לא היה לך סיכוי!',c=>c.k==='saw_escape',2],
    ['ragna_i_grudge','enjoying_challenge','Three Curses. It’s a compliment. I only do that to good players.','שלוש קללות. זאת מחמאה. אני עושה את זה רק לשחקנים טובים.',c=>c.k==='i_grudge',2],
    ['ragna_you_grudge','game_gets_interesting','Three times! All right, now it’s on.','שלוש פעמים! טוב, עכשיו זה מתחיל.',c=>c.k==='you_grudge',2],
    ['ragna_saw_crowned','forced_draw_angry','A King! I really thought I had you.','מלך! הייתי בטוחה שתפסתי אותך.',c=>c.k==='you_crowned',2]
  ],
  kesh:[
    ['kesh_i_haul','curse_observation','{n} cards. I am sorry. That was more than I meant.','{n} קלפים. סליחה. זה יצא יותר ממה שהתכוונתי.',c=>c.k==='i_haul',2],
    ['kesh_you_haul','plans_disrupted','{n}. I shall be here a while.','{n}. אני אשאר כאן עוד הרבה זמן.',c=>c.k==='you_haul',2],
    ['kesh_you_returned','reconsidering_omen','My own Curse, back again. I should have seen it coming.','הקללה שלי, בחזרה אליי. הייתי צריך לצפות את זה.',c=>c.k==='you_returned',3],
    ['kesh_i_returned','dry_amusement','I would rather you kept that one.','עדיף שזאת תישאר אצלך.',c=>c.k==='i_returned',3],
    ['kesh_saw_sweep','interesting_choice','All those cards in one turn. That was beautiful.','כל כך הרבה קלפים בתור אחד. זה היה יפה.',c=>c.k==='saw_sweep',2],
    ['kesh_i_denied','expected_result','You were nearly out. I could not let you leave yet.','כמעט סיימת. לא יכולתי לתת לזה לקרות.',c=>c.k==='i_denied',2],
    ['kesh_you_denied','skip_interrupted','One card. I had one card left.','קלף אחד. נשאר לי קלף אחד.',c=>c.k==='you_denied',2],
    ['kesh_escape','genuine_surprise','A moment ago you had a whole armful. How did you do that?','לפני רגע הייתה לך ערימה שלמה ביד. איך עשית את זה?',c=>c.k==='saw_escape',2],
    ['kesh_you_grudge','close_observation','Three Curses from you tonight. Have I done something?','שלוש קללות ממך הערב. עשיתי משהו?',c=>c.k==='you_grudge',2],
    ['kesh_saw_crowned','king_observation','A King, and it is over. As simple as that.','מלך, והכול נגמר. פשוט ככה.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  veyra:[
    ['veyra_i_haul','stop_pleased','{n}. I’d say sorry, but I aimed it.','{n}. הייתי מתנצלת, אבל כיוונתי.',c=>c.k==='i_haul',2],
    ['veyra_you_haul','frustrated','{n}. That’s awful. Well done.','{n}. זה נורא. כל הכבוד.',c=>c.k==='you_haul',2],
    ['veyra_you_returned','surprised','I sent that to you. It was meant to stay there.','את זה אני שלחתי. זה היה אמור להישאר אצלך.',c=>c.k==='you_returned',3],
    ['veyra_i_returned','banter_explaining','No, thank you. You can have it back.','לא, תודה. זה נשאר שלך.',c=>c.k==='i_returned',3],
    ['veyra_saw_sweep','curious','Wait. How many was that?','רגע. כמה זה היה?',c=>c.k==='saw_sweep',2],
    ['veyra_i_denied','silent_thinking','You had one card left. I had to do something.','נשאר לך קלף אחד. הייתי חייבת לעשות משהו.',c=>c.k==='i_denied',2],
    ['veyra_you_denied','frustrated','I had one card left. I’d already started being pleased.','נשאר לי קלף אחד. כבר התחלתי לשמוח.',c=>c.k==='you_denied',2],
    ['veyra_escape','approving','You had so many cards. How did you get out of that?','היו לך כל כך הרבה קלפים. איך יצאת מזה?',c=>c.k==='saw_escape',2],
    ['veyra_you_grudge','silent_doubt','Three Curses, all for me. That isn’t chance.','שלוש קללות, כולן אליי. זה כבר לא מקרי.',c=>c.k==='you_grudge',2],
    ['veyra_crowned','king_skeptical','A King. Of course. I never trust those.','מלך. כמובן. אני אף פעם לא סומכת עליהם.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  gorvan:[
    ['gorvan_i_haul','sympathetic','{n}. I do apologise.','{n}. אני באמת מתנצל.',c=>c.k==='i_haul',2],
    ['gorvan_you_haul','not_ideal','{n}. That was not very friendly.','{n}. זה לא היה ידידותי במיוחד.',c=>c.k==='you_haul',2],
    ['gorvan_you_returned','impressed','My own Curse, returned to me. Well done.','הקללה שלי חזרה אליי. כל הכבוד.',c=>c.k==='you_returned',3],
    ['gorvan_i_returned','dry_amusement','I believe this is yours.','נדמה לי שזה שלך.',c=>c.k==='i_returned',3],
    ['gorvan_saw_sweep','approval','That was very thorough.','זה היה יסודי מאוד.',c=>c.k==='saw_sweep',2],
    ['gorvan_i_denied','firm_stop','One card left? I am afraid not.','נשאר לך קלף אחד? חוששני שלא.',c=>c.k==='i_denied',2],
    ['gorvan_you_denied','retreat','Ah. I was so very nearly done.','אה. כמעט סיימתי.',c=>c.k==='you_denied',2],
    ['gorvan_escape','impressed','I had counted you out. I apologise.','הייתי בטוח שזה אבוד. אני מתנצל.',c=>c.k==='saw_escape',2],
    ['gorvan_you_grudge','attentive','That is the third Curse you have given me. Have I offended you?','זאת כבר הקללה השלישית ממך. פגעתי בך במשהו?',c=>c.k==='you_grudge',2],
    ['gorvan_crowned','reminiscing','A King, at exactly the right moment. That is rare, with kings.','מלך, בדיוק ברגע הנכון. אצל מלכים זה נדיר.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  bounty_hunter:[
    ['hunter_i_haul','neutral','{n}. Sorry. It was the right card.','{n}. סליחה. זה היה הקלף הנכון.',c=>c.k==='i_haul',2],
    ['hunter_you_haul','resigned','{n}. That’s a lot of cards.','{n}. זה הרבה קלפים.',c=>c.k==='you_haul',2],
    ['hunter_you_returned','hand_glance','I thought I’d got rid of that one.','חשבתי שכבר נפטרתי מהקללה הזאת.',c=>c.k==='you_returned',3],
    ['hunter_i_returned','firm_stop','Not for me. Back to you.','לא אליי. בחזרה.',c=>c.k==='i_returned',3],
    ['hunter_saw_sweep','approval','Good use of a Crossbow.','שימוש טוב בקשת.',c=>c.k==='saw_sweep',2],
    ['hunter_i_denied','focus','You were about to leave. Not yet.','היה לך קלף אחד לסוף. עוד לא.',c=>c.k==='i_denied',2],
    ['hunter_you_denied','resigned','I had one card left. Well done.','נשאר לי קלף אחד. כל הכבוד.',c=>c.k==='you_denied',2],
    ['hunter_escape','doubtful','I was sure you were finished.','הייתי בטוח שזה גמור.',c=>c.k==='saw_escape',2],
    ['hunter_you_grudge','fixed_stare','Three Curses. Did I do something?','שלוש קללות. עשיתי משהו?',c=>c.k==='you_grudge',2]
  ]
});

/* ───────────── Parting words, written on the final slip ───────────── */
export const PARTINGS=Object.freeze({
  bramm:[
    ['bramm_p_first','30_defeated_sulk','Fine. You beat me. We’ll call it “nearly Unbeaten”.','בסדר. ניצחת אותי. נקרא לזה ״כמעט בלתי־מנוצח״.',c=>c.page('first_win'),6],
    ['bramm_p_broken','29_defeated_disbelief','I was on a streak. I was going to mention it, too.','הייתי באמצע רצף. בדיוק התכוונתי להזכיר אותו.',c=>c.page('streak_broken'),6],
    ['bramm_p_revenge','24_big_victory','That’s the end of your streak! I’ve waited a long time for that.','זה הסוף של הרצף שלך! חיכיתי לזה הרבה זמן.',c=>c.page('streak_ended'),6],
    ['bramm_p_sweep','30_defeated_sulk','You won every round. Let’s not tell Ragna.','ניצחת בכל הסיבובים. עדיף שראגנה לא תשמע על זה.',c=>c.duel&&c.page('clean_sweep'),5],
    ['bramm_p_close','26_close_win_relief','That was close. I’ll take it.','זה היה צמוד. אני לוקח את זה.',c=>!c.won&&c.theirs&&c.margin<=3,4],
    ['bramm_p_comeback','29_defeated_disbelief','You were losing! How did you do that?','היית בפיגור! איך עשית את זה?',c=>c.won&&c.kind==='comeback',4],
    ['bramm_p_lost','15_defensive_excuse','Go on, enjoy it. I’ll be here, practising.','קדימה, מותר ליהנות. אני אהיה פה, אתאמן.',c=>c.won,1],
    ['bramm_p_won','25_victory_to_tavern','Same time tomorrow? I could get used to this.','מחר באותה שעה? אני יכול להתרגל לזה.',c=>c.theirs,1]
  ],
  edrin:[
    ['edrin_p_first','match_loss_brightening','Your first win against me. I’m glad I was here for it.','הניצחון הראשון שלך מולי. אני שמח שהייתי פה.',c=>c.page('first_win'),5],
    ['edrin_p_broken','match_loss_content','There we are. I was starting to feel bad for you.','הנה. כבר התחיל להיות לי לא נעים.',c=>c.page('streak_broken'),6],
    ['edrin_p_close','surprised','That was close, wasn’t it? Good game.','זה היה צמוד, לא? משחק טוב.',c=>c.margin<=3,4],
    ['edrin_p_sweep','mildly_impressed','Every round. There’s not much I can say to that, is there?','כל הסיבובים שלך. אין לי הרבה מה להגיד על זה.',c=>c.duel&&c.page('clean_sweep'),5],
    ['edrin_p_lost','match_loss_content','Well played. You earned that.','שיחקת יפה. הגיע לך.',c=>c.won,1],
    ['edrin_p_won','match_win_content','I’m as surprised as you are. Thank you for the game.','גם אני מופתע. תודה על המשחק.',c=>c.theirs,1]
  ],
  ragna:[
    ['ragna_p_first','match_loss_respect','Your first win against me. You earned it. Enjoy it.','הניצחון הראשון שלך מולי. הגיע לך. כדאי ליהנות מזה.',c=>c.page('first_win'),6],
    ['ragna_p_broken','match_loss_energized','There you are! I was waiting for you to win one.','הנה זה! חיכיתי שזה יקרה.',c=>c.page('streak_broken'),6],
    ['ragna_p_revenge','match_loss_energized','Finally! Do you know how long I’ve been trying to do that?','סוף סוף! יש לך מושג כמה זמן אני מנסה?',c=>c.page('streak_ended'),6],
    ['ragna_p_close','match_win_good_fight','That was so close! Again. Higher stakes.','זה היה כל כך צמוד! עוד פעם. בהימור גבוה יותר.',c=>c.margin<=3,5],
    ['ragna_p_comeback','enjoying_challenge','You were finished, and you kept going. That’s the kind of opponent I like.','זה כבר היה אבוד, ולא ויתרת. כאלה יריבים אני אוהבת.',c=>c.won&&c.kind==='comeback',5],
    ['ragna_p_lost','match_loss_fair_enough','Take the gold. I’ll win it back.','הזהב שלך. אני עוד אזכה בו בחזרה.',c=>c.won,1],
    ['ragna_p_won','match_win_good_fight','Good fight! Come back and try again.','קרב טוב! לחזור ולנסות שוב.',c=>c.theirs,1]
  ],
  kesh:[
    ['kesh_p_first','match_loss_knowing_smile','The first one you have taken from me. I will remember it.','הניצחון הראשון שלך מולי. אני אזכור אותו.',c=>c.page('first_win'),5],
    ['kesh_p_broken','match_loss_knowing_smile','I had a good run. I am glad it was you who ended it.','היה לי רצף יפה. טוב שזה נגמר דווקא מולך.',c=>c.page('streak_broken'),6],
    ['kesh_p_comeback','genuine_surprise','You were losing, and you stayed calm. Remember that on a bad day.','היית בפיגור, ולא נלחצת מזה. כדאי לזכור את זה ביום רע.',c=>c.won&&c.kind==='comeback',5],
    ['kesh_p_close','turning_rune','One card either way. That was a good game.','קלף אחד לכאן או לכאן. זה היה משחק טוב.',c=>c.margin<=3,4],
    ['kesh_p_lost','round_loss_misread','Well played. Go safely.','שיחקת טוב. דרך צלחה.',c=>c.won,1],
    ['kesh_p_won','match_win','Rest. A lost game looks smaller in the morning.','לילה של שינה, ובבוקר ההפסד נראה קטן יותר.',c=>c.theirs,1]
  ],
  veyra:[
    ['veyra_p_first','match_loss','Your first win against me. Congratulations. I mean it.','הניצחון הראשון שלך מולי. כל הכבוד. ברצינות.',c=>c.page('first_win'),5],
    ['veyra_p_broken','friendly_smile','You’ve ended my run. I suppose it had to happen.','שברת לי את הרצף. כנראה שזה היה חייב לקרות.',c=>c.page('streak_broken'),6],
    ['veyra_p_curse','banter_explaining','There were some nasty Curses in that one. I enjoyed it more than I should have.','היו שם כמה קללות מרושעות. נהניתי מזה יותר ממה שמותר.',c=>c.kinds.includes('haul')||c.kinds.includes('returned'),4],
    ['veyra_p_close','curious','That could have gone either way. Again?','זה היה יכול ללכת לשני הכיוונים. שוב?',c=>c.margin<=3,4],
    ['veyra_p_lost','match_loss','Well played. I’ll be thinking about that one.','שיחקת טוב. אני עוד אחשוב על זה.',c=>c.won,1],
    ['veyra_p_won','amused','That was a good game. You made me work.','זה היה משחק טוב. היה לי קשה.',c=>c.theirs,1]
  ],
  gorvan:[
    ['gorvan_p_first','sincere_nod','Your first victory over me. I hope you will remember it. I shall.','הניצחון הראשון שלך מולי. אני מקווה שזה יישאר איתך. איתי זה יישאר.',c=>c.page('first_win'),6],
    ['gorvan_p_broken','sincere_nod','I had a good run. It was time somebody ended it.','היה לי רצף יפה. הגיע הזמן שמישהו יעצור אותו.',c=>c.page('streak_broken'),6],
    ['gorvan_p_marathon','reminiscing','That took quite some time. I enjoyed every minute.','זה נמשך לא מעט זמן. נהניתי מכל רגע.',c=>c.kinds.includes('marathon'),5],
    ['gorvan_p_close','impressed','So very close. I shall be thinking about that one.','כל כך צמוד. אני עוד אחשוב על זה.',c=>c.margin<=3,4],
    ['gorvan_p_lost','pleasant','Well won. Get home safely.','ניצחון יפה. הגעה בטוחה הביתה.',c=>c.won,1],
    ['gorvan_p_won','another','Thank you. You were excellent company.','תודה. היה לי נעים מאוד איתך.',c=>c.theirs,1]
  ],
  bounty_hunter:[
    ['hunter_p_first','approval','First time you’ve beaten me. Well done.','פעם ראשונה שניצחת אותי. כל הכבוד.',c=>c.page('first_win'),5],
    ['hunter_p_broken','rare_amusement','About time you won one.','הגיע הזמן שזה יקרה.',c=>c.page('streak_broken'),6],
    ['hunter_p_revenge','dismissal','You had a good run. I’m glad it’s over.','היה לך רצף יפה. טוב שהוא נגמר.',c=>c.page('streak_ended'),6],
    ['hunter_p_close','doubtful','That was close. Good game.','זה היה צמוד. משחק טוב.',c=>c.margin<=3,4],
    ['hunter_p_lost','approval','You earned it.','הגיע לך.',c=>c.won,1],
    ['hunter_p_won','neutral','Good game. I’m here most nights.','משחק טוב. אני כאן ברוב הערבים.',c=>c.theirs,1]
  ]
});

/* ───────────── The line on the home screen ───────────── */
export const HOME_LINES=Object.freeze({
  bramm:[['Bramm is telling people it was the chair.','בראם מספר לאנשים שזה היה בגלל הכיסא.',c=>c.p.streak>=3,3],['Bramm wants a rematch. He would like you to think he doesn’t.','בראם רוצה משחק חוזר. הוא מנסה להסתיר את זה.',won,2],['Bramm is telling people how he beat you. He has made it longer.','בראם מספר איך הוא ניצח אותך. הסיפור מתארך.',lost,2],['Bramm has been asking where you went.','בראם שאל איפה היית.',c=>c.days>=7,3]],
  edrin:[['Edrin has been keeping your seat for you.','אדרין שומר לך את הכיסא.',c=>c.days>=7,3],['Edrin beat you last time. He still looks a little sorry about it.','אדרין ניצח אותך בפעם הקודמת. עדיין קצת לא נעים לו.',lost,2],['Edrin waves from his usual table.','אדרין מנופף מהשולחן הקבוע שלו.',any,1]],
  ragna:[['Ragna wants her rematch. She has raised the stakes.','ראגנה רוצה משחק חוזר. היא כבר העלתה את ההימור.',won,2],['Ragna waves you over to the empty chair.','ראגנה מסמנת לבוא לכיסא הפנוי לידה.',any,1],['Ragna has been asking when you’d be back.','ראגנה שאלה מתי כבר רואים אותך פה שוב.',c=>c.days>=7,3]],
  kesh:[['Kesh has kept a chair free by the fire.','קֶשׁ שמר כיסא פנוי ליד האש.',any,1],['Kesh looks up and nods. He has not forgotten last time.','קֶשׁ מרים מבט ומהנהן. הוא לא שכח את הפעם הקודמת.',won,2],['Kesh looks up. “You were gone a while. Come and get warm.”','קֶשׁ מרים מבט. ״עבר הרבה זמן. יש כאן מקום ליד האש.״',c=>c.days>=7,3]],
  veyra:[['Veyra has closed her book and looks ready for a game.','ויירה סגרה את הספר ונראית מוכנה למשחק.',any,1],['Veyra is still trying to work out how you beat her.','ויירה עוד מנסה להבין איך ניצחת אותה.',won,2],['Veyra asked Hedda if you were all right.','ויירה שאלה את הֶדָה אם הכול בסדר איתך.',c=>c.days>=7,3]],
  gorvan:[['Gorvan has asked for a second chair.','גורבן ביקש כיסא נוסף.',any,1],['Gorvan raises his glass to your last win.','גורבן מרים כוס לכבוד הניצחון האחרון שלך.',won,2],['Gorvan has been asking after you. Discreetly.','גורבן התעניין בשלומך. בדיסקרטיות.',c=>c.days>=7,3]],
  bounty_hunter:[['The Bounty Hunter nods at you from the corner.','צייד הראשים מהנהן לעברך מהפינה.',any,1],['The Bounty Hunter looked up when the door opened. He has done that a lot lately.','צייד הראשים הרים מבט כשהדלת נפתחה. הוא עושה את זה הרבה לאחרונה.',c=>c.days>=7,3],['The Bounty Hunter has kept a chair for you.','צייד הראשים שמר לך כיסא.',won,2]]
});

/* ───────────── Where you stand, in the house's words ───────────── */
const B=(en,he)=>Object.freeze({en,he});
export const BOND_WORDS=Object.freeze({
  bramm:{met:B('Isn’t sure about you yet','עוד לא בטוח מה לחשוב'),known:B('Knows what you usually order','כבר יודע מה להזמין בשבילך'),company:B('Saves you the wobbly chair','שומר לך את הכיסא המתנדנד'),rival:B('Keeps the score, and tells everyone','סופר את הניצחונות, ומספר לכולם'),trouble:B('Says it’s the chair','טוען שזה בגלל הכיסא'),prey:B('Calls you his favourite opponent','הכי אוהב לשחק דווקא מולך')},
  edrin:{met:B('Thinks he has seen you before','נדמה לו שכבר נפגשתם'),known:B('Remembers your face','זוכר את הפנים שלך'),company:B('Has got used to having you there','כבר התרגל לחברה שלך'),rival:B('Pays attention when you sit down','מתרכז כשזה מולך'),trouble:B('Has started planning ahead','התחיל לתכנן מראש'),prey:B('Feels rather bad about winning','לא כל כך נעים לו לנצח')},
  ragna:{met:B('Wants to see how you play','רוצה לראות איך משחקים אצלך'),known:B('Makes room for you on the bench','מפנה לך מקום על הספסל'),company:B('Treats you like family','מבחינתה זאת כבר משפחה'),rival:B('Looks forward to your games','מחכה לכל משחק מולך'),trouble:B('Wants her rematch','רוצה משחק חוזר'),prey:B('Is waiting for you to hit back','מחכה לניצחון שלך')},
  kesh:{met:B('Is glad of the company','שמח על החברה'),known:B('Keeps a chair for you','שומר לך כיסא'),company:B('Would miss you if you left','מחכה לערבים האלה'),rival:B('Can never say who will win','אף פעם לא יודע מי ינצח'),trouble:B('Is trying to learn how you do it','מנסה ללמוד איך עושים את זה'),prey:B('Respects that you keep coming back','מעריך את זה שחוזרים')},
  veyra:{met:B('Is curious about you','סקרנית להכיר'),known:B('Remembers what you said last time','זוכרת על מה דיברתם'),company:B('Puts her book away when you sit down','סוגרת את הספר כשיש לה חברה כמוך'),rival:B('Can’t work out who’s better','לא מצליחה להחליט מי טוב יותר'),trouble:B('Still can’t see how you do it','עדיין לא מבינה איך עושים את זה'),prey:B('Hopes you’ll surprise her','מקווה להפתעה ממך')},
  gorvan:{met:B('Stood up when you sat down','קם כדי להגיד שלום'),known:B('Remembers what you drink','זוכר מה להזמין בשבילך'),company:B('Keeps your seat free','שומר לך את המקום'),rival:B('Enjoys an even game','נהנה ממשחק שקול'),trouble:B('Is taking you seriously','לוקח אותך ברצינות'),prey:B('Admires your persistence','מעריך את ההתמדה שלך')},
  bounty_hunter:{met:B('Has noticed you','כבר שם לב מי הגיע'),known:B('Nods when you come in','מהנהן לך לשלום'),company:B('Trusts you. He doesn’t say so.','יש אמון. הוא פשוט לא אומר את זה.'),rival:B('Would like to settle it','רוצה להכריע את זה'),trouble:B('Is being more careful with you','נזהר יותר מולך'),prey:B('Won’t go easy on you. You’d notice.','לא יוותר לך. זה עניין של כבוד.')}
});
// Said of men and women alike, so the Hebrew avoids a verb that would have to choose.
export const PLAIN_BOND=Object.freeze({met:B('Knows your face','הפנים שלך כבר מוכרות'),known:B('Knows how you play','המשחק שלך כבר מוכר'),company:B('Is glad to see you','תמיד יש מקום בשבילך'),rival:B('You’re evenly matched','הכוחות שקולים'),trouble:B('Would like a win back','הגיע הזמן לניצחון מולך'),prey:B('Likes playing you','תמיד כיף לשחק מולך')});

/* ───────────── What they left with you ───────────── */
export const KEEPSAKES=Object.freeze({
  bramm:{art:'gambling/carved-betting-token.webp',name:B('Bramm’s lucky token','אסימון המזל של בראם'),why:B('“Take it. It’s never worked for me.”','״זה בשבילך. אצלי הוא אף פעם לא עבד.״')},
  edrin:{art:'drinks/wooden-tankard.webp',name:B('Edrin’s mug','הכוס של אדרין'),why:B('“Hold this a moment.” That was some time ago.','״אפשר להחזיק את זה רגע?״ זה היה לפני די הרבה זמן.')},
  ragna:{art:'personal/coin-purse.webp',name:B('Ragna’s purse','הארנק של ראגנה'),why:B('“Half of it’s yours. It was that close.”','״חצי מזה שלך. עד כדי כך זה היה צמוד.״')},
  kesh:{art:'mystical/carved-rune-token.webp',name:B('A stone from Kesh','אבן מקֶשׁ'),why:B('“I was wrong about you. Keep it.”','״לא הערכתי אותך נכון. היא שלך עכשיו.״')},
  veyra:{art:'mystical/small-amulet.webp',name:B('Veyra’s charm','הקמע של ויירה'),why:B('“It’s meant to keep Curses away. Tell me if it works.”','״זה אמור להרחיק קללות. מעניין אותי אם זה יעבוד.״')},
  gorvan:{art:'personal/worn-metal-ring.webp',name:B('Gorvan’s ring','הטבעת של גורבן'),why:B('“It belonged to a duke. I prefer you to have it.”','״הייתה פעם של דוכס. אני מעדיף שתהיה אצלך.״')},
  bounty_hunter:{art:'personal/iron-key.webp',name:B('The Bounty Hunter’s key','המפתח של צייד הראשים'),why:B('“Don’t ask what it opens.”','״לא לשאול מה הוא פותח.״')}
});

/* ───────────── Conversations ─────────────
   Two or three guests, because of something that really happened: between them on other
   evenings, or between one of them and you. [speaker, face, English, Hebrew, pause]. */
export const SCENES=Object.freeze([
  {id:'s_bramm_edrin_heard',cast:['bramm','edrin'],when:c=>c.beat('bramm'),lines:[['edrin','mildly_impressed','So this is who beat you, Bramm?','אז זה מי שניצח אותך, בראם?'],['bramm','15_defensive_excuse','It was close. Closer than it looked.','זה היה צמוד. יותר ממה שזה נראה.',500],['edrin','approving','I’m sure it was.','אני בטוח.',900]]},
  {id:'s_bramm_ragna_let',cast:['bramm','ragna'],when:c=>c.beat('bramm'),lines:[['bramm','12_mock_generous','That game the other day? I wasn’t really trying.','המשחק ההוא לא מזמן? לא באמת השתדלתי.'],['ragna','judging_wager','You didn’t speak to anyone for an hour.','אחר כך לא דיברת עם אף אחד שעה שלמה.',700],['bramm','33_muttering','I was thinking.','חשבתי.',900]]},
  {id:'s_ragna_gorvan_beaten',cast:['ragna','gorvan'],when:c=>c.beat('ragna'),lines:[['gorvan','curious','I hear you lost to our friend here.','שמעתי שהפסדת פה בשולחן לא מזמן.'],['ragna','enjoying_challenge','I did! It was a great game!','נכון! היה משחק מצוין!',400],['gorvan','dry_amusement','I wish I could lose like that.','הלוואי שידעתי להפסיד ככה.',900]]},
  {id:'s_veyra_kesh_study',cast:['veyra','kesh'],when:c=>c.habit.favourite&&{colour:c.habit.favourite},lines:[['veyra','banter_explaining','I think {colour} comes next. It usually does.','נדמה לי שהצבע הבא יהיה {colour}. בדרך כלל זה ככה.'],['kesh','dry_amusement','Perhaps not, now that you have said it aloud.','אולי כבר לא, אחרי שאמרת את זה בקול.',900],['veyra','frustrated','…I should have whispered.','…הייתי צריכה ללחוש.',700]]},
  {id:'s_hunter_bramm_price',cast:['bounty_hunter','bramm'],when:c=>c.of('bramm').streak>=2,lines:[['bramm','33_muttering','I keep losing to this one. What would you charge to help me?','אני מפסיד פה שוב ושוב. כמה תיקח כדי לעזור לי?'],['bounty_hunter','neutral','Keep your money. Practise.','תשמור על הכסף. תתאמן.',900],['bramm','16_rules_lawyer','I do practise!','אני מתאמן!',400],['bounty_hunter','hand_glance','Then I can’t help you.','אז אין לי איך לעזור.',1000]]},
  {id:'s_edrin_kesh_company',cast:['edrin','kesh'],when:c=>c.of('edrin').sat+c.of('edrin').played>=4,lines:[['edrin','idle_distracted','It’s nice, having the same faces round the table.','נחמד לראות את אותן פנים מסביב לשולחן.'],['kesh','dry_amusement','You have seen mine for a while now.','את שלי אתה רואה כבר זמן מה.',800],['edrin','casual_acceptance','I have. I haven’t got tired of it yet.','נכון. עוד לא נמאס לי.',900]]},
  {id:'s_gorvan_veyra_streak',cast:['gorvan','veyra'],when:c=>c.of('gorvan').streak>=2||c.of('veyra').streak>=2,lines:[['veyra','curious','Have you been losing to our friend here too?','גם אתה מפסיד פה בזמן האחרון?'],['gorvan','sincere_nod','I am afraid so.','חוששני שכן.',800],['veyra','approving','Good. I thought it was only me.','יופי. חשבתי שזאת רק אני.',700]],also:c=>c.of('gorvan').streak>=2},
  {id:'s_bramm_gorvan_prey',cast:['bramm','gorvan'],when:c=>c.of('bramm').streak<=-2,lines:[['bramm','23_gloating','I’m on a winning run here, you know.','אני ברצף ניצחונות פה, רק שתדע.'],['gorvan','curious','I had heard. You told me. Twice.','שמעתי. סיפרת לי. פעמיים.',900],['bramm','15_defensive_excuse','It’s worth hearing twice.','שווה לשמוע את זה פעמיים.',800]]},
  // Grudges between the guests themselves, from blows that really landed on other evenings.
  {id:'s_ragna_bramm_debt',cast:['ragna','bramm'],when:c=>c.owes('bramm','ragna'),lines:[['bramm','12_mock_generous','You’re not still angry about those Curses, Ragna?','את לא עוד כועסת על הקללות, נכון, ראגנה?'],['ragna','judging_wager','I’m not angry. I’m waiting for a good moment.','אני לא כועסת. אני מחכה לרגע טוב.',700],['bramm','35_drinking_nervous','A good moment for what?','רגע טוב למה?',800],['ragna','finish_strong','You’ll see.','אתה עוד תראה.',900]]},
  {id:'s_bramm_ragna_debt',cast:['ragna','bramm'],when:c=>c.owes('ragna','bramm'),lines:[['bramm','15_defensive_excuse','Why do you always curse me? There are other people here.','למה את תמיד מקללת דווקא אותי? יש פה עוד אנשים.'],['ragna','round_win_too_easy','You take it the hardest. It’s more fun.','אתה לוקח את זה הכי קשה. זה יותר כיף.',700]]},
  {id:'s_edrin_ragna_debt',cast:['edrin','ragna'],when:c=>c.owes('edrin','ragna'),lines:[['ragna','judging_wager','I haven’t forgotten those Curses, old man.','לא שכחתי את הקללות שלך, זקן.'],['edrin','oh_dear','Ah. I’d hoped you had.','אה. דווקא קיוויתי שכן.',800],['ragna','calm_after_outburst','They were good ones. I’ll give you that.','הן היו טובות. את זה אני מודה.',900]]},
  {id:'s_veyra_bramm_debt',cast:['veyra','bramm'],when:c=>c.owes('veyra','bramm'),lines:[['bramm','15_defensive_excuse','She curses me every time. I think I’m getting a rash.','היא מקללת אותי כל פעם. נדמה לי שיש לי כבר פריחה.'],['veyra','observing','That isn’t from the cards, Bramm.','זה לא מהקלפים, בראם.',900],['bramm','06_mocking_disbelief','Then what’s it from?','אז ממה זה?',500]]},
  {id:'s_gorvan_ragna_debt',cast:['gorvan','ragna'],when:c=>c.owes('ragna','gorvan'),lines:[['gorvan','formal','You have cursed me rather often lately.','קיללת אותי לא מעט לאחרונה.'],['ragna','keep_up','You never shout. It bothers me.','אתה אף פעם לא צועק. זה מפריע לי.',700],['gorvan','neutral','Would it help if I did?','זה יעזור אם אצעק?',1200],['ragna','calm_after_outburst','A bit, yes.','קצת, כן.',700]]},
  {id:'s_hunter_veyra_debt',cast:['bounty_hunter','veyra'],when:c=>c.owes('bounty_hunter','veyra'),lines:[['veyra','silent_doubt','You always send your Curses to me. Why?','אתה תמיד שולח אליי את הקללות. למה?'],['bounty_hunter','neutral','You’re usually the one who’s winning.','בדרך כלל את זאת שמנצחת.',900],['veyra','banter_dry','Oh. …That’s rather nice, actually.','אה. …זה דווקא נחמד.',800]]},
  {id:'s_kesh_bramm_debt',cast:['kesh','bramm'],when:c=>c.owes('kesh','bramm'),lines:[['bramm','06_mocking_disbelief','Did your stone tell you to curse me?','האבן שלך אמרה לך לקלל אותי?'],['kesh','dry_amusement','No. That was my own idea.','לא. זה היה רעיון שלי.',900]]},
  {id:'s_gorvan_edrin_old',cast:['gorvan','edrin'],when:c=>c.nights('gorvan','edrin')>=2,lines:[['edrin','casual_acceptance','We’ve played a lot of games, you and I.','שיחקנו הרבה משחקים, אתה ואני.'],['gorvan','pleasant','We have. I enjoy them.','נכון. אני נהנה מהם.',700],['edrin','idle_distracted','Who’s ahead?','מי מוביל?',800],['gorvan','dry_amusement','I stopped counting. It is better that way.','הפסקתי לספור. ככה עדיף.',900]]},
  {id:'s_kesh_hunter_quiet',cast:['kesh','bounty_hunter'],when:c=>c.nights('kesh','bounty_hunter')>=2,lines:[['kesh','watching_fire','You never say much. I find it restful.','אתה אף פעם לא מדבר הרבה. זה מרגיע אותי.'],['bounty_hunter','neutral','Most people find it worrying.','רוב האנשים נלחצים מזה.',1100],['kesh','close_observation','Most people are not used to quiet.','רוב האנשים לא רגילים לשקט.',900],['bounty_hunter','approval','…I’ll take that as a compliment.','…אקח את זה כמחמאה.',900]]},
  {id:'s_ragna_veyra_old',cast:['ragna','veyra'],when:c=>c.nights('ragna','veyra')>=2,lines:[['ragna','commanding_start','You’re still writing about us?','את עדיין כותבת עלינו?'],['veyra','amused','Sometimes. You’re good to write about.','לפעמים. טוב לכתוב עלייך.',800],['ragna','judging_wager','Is it nice?','זה לטובה?',600]]},
  // About you, when the table already knows you.
  {id:'s_champion',cast:['edrin','ragna'],when:c=>c.tavernWon&&c.lastTavernWon,lines:[['ragna','match_loss_energized','Here’s our champion! Make some room.','האליפות הגיעה לשולחן! לפנות מקום.'],['edrin','looking_for_drink','Congratulations. I was cheering for you, I think.','ברכות. נדמה לי שהייתי בעד הניצחון הזה.',900]]},
  {id:'s_champion_bramm',cast:['bramm','bounty_hunter'],when:c=>c.tavernWon&&c.lastTavernWon,lines:[['bramm','09_irritated_lucky','One Tavern Match. It’s only one Tavern Match.','משחק פונדק אחד. זה רק משחק פונדק אחד.'],['bounty_hunter','neutral','You’d have told everyone.','אתה היית מספר לכולם.',1000]],also:c=>c.tavernWins===1&&!c.of('bramm').titles},
  {id:'s_away',cast:['gorvan','bramm'],when:c=>c.days>=7,lines:[['bramm','02_intro_boast','Look who’s back!','איזו הפתעה!'],['gorvan','pleasant','We are glad to see you. He has been asking after you.','טוב לראות אותך. הוא שאל איפה היית.',900],['bramm','13_dont_say_anything','I asked once.','שאלתי פעם אחת.',400]]},
  {id:'s_away_kesh',cast:['kesh','ragna'],when:c=>c.days>=7,lines:[['kesh','expected_result','You have been missed here.','התגעגענו כאן.'],['ragna','impatient_focus','It was very quiet. I didn’t like it.','היה שקט מאוד. לא אהבתי את זה.',600],['kesh','dry_amusement','I did, a little. But welcome back.','אני דווקא קצת אהבתי. אבל טוב שחזרת.',900]]},
  {id:'s_slow',cast:['ragna','gorvan'],when:c=>c.habit.slow,lines:[['ragna','impatient_focus','Some people really do think before they play.','יש אנשים שבאמת חושבים לפני שהם משחקים.'],['gorvan','approval','You might try it, Ragna.','אולי כדאי שתנסי, ראגנה.',800]]},
  {id:'s_late',cast:['edrin','gorvan'],when:late,lines:[['edrin','idle_distracted','What time is it?','מה השעה?'],['gorvan','pleasant','Very late.','מאוחר מאוד.',1000],['edrin','casual_acceptance','Oh, good. I thought I was just tired.','אה, טוב. חשבתי שאני סתם עייף.',700]]},
  {id:'s_kings',cast:['veyra','bounty_hunter'],when:c=>c.habit.hoardsKings,lines:[['veyra','observing','I’d watch out for a King.','הייתי נזהרת ממלך.'],['bounty_hunter','neutral','Did you see one?','ראית אחד?',900],['veyra','banter_correction','No. There’s usually one by now, that’s all.','לא. פשוט בדרך כלל יש אחד בשלב הזה.',800]]}
]);
