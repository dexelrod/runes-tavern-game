// Everything the regulars say because they know you. Written for the page: no
// recordings exist for these lines, so they appear as words only.
//
// The rules they were written under:
//   • a line is only offered when its condition is literally true;
//   • people who know you do not recite numbers at you — they tease, sulk, boast
//     and remember the one thing you would rather they forgot;
//   • Hebrew never guesses the player's gender;
//   • each character keeps their own flaw (Bramm argues, Edrin looks for his drink,
//     Ragna wants the stakes higher, Kesh reads signs, Veyra investigates, Gorvan is
//     polite about centuries, the Bounty Hunter uses as few words as he can).
//
// [id, face, English, Hebrew, condition(c), specificity]. `c` is built in director.js.
// A condition may return an object: its values fill {placeholders}.
const any=()=>true;
const lost=c=>c.last&&!c.last.won,won=c=>!!c.last?.won,duelLast=c=>c.last?.mode==='duel',tavernLast=c=>c.last?.mode==='tavern';
const late=c=>c.hour>=23||c.hour<4,away=c=>c.days>=7&&c.days<60,longAway=c=>c.days>=60;

/* ───────────── Sitting down ───────────── */
export const GREETINGS=Object.freeze({
  bramm:[
    ['bramm_drink','12_mock_generous','You bought me a drink the other night. I’ve forgiven you for some of it.','הזמנתם אותי לשתות לא מזמן. סלחתי לכם על חלק מהדברים.',c=>c.treated,4],
    ['bramm_chair','16_rules_lawyer','I’ve worked it out. It’s the chair. We’re swapping.','הבנתי מה הבעיה. זה הכיסא. מתחלפים.',c=>c.p.streak>=3,3],
    ['bramm_told','08_dismissive_lucky','You again. I’ve told everyone it was the deck.','שוב הפרצוף הזה. כבר סיפרתי לכולם שזה היה בגלל החפיסה.',c=>won(c)&&duelLast(c),2],
    ['bramm_rematch','04_smug_challenge','Sit. I’ve had all day to think of excuses. I won’t need them.','לשבת. היה לי יום שלם להכין תירוצים. לא אצטרך אותם.',c=>won(c)&&duelLast(c),2],
    ['bramm_back','23_gloating','Back again! I love it when they come back.','חזרו! אין כמו אנשים שחוזרים.',c=>lost(c)&&duelLast(c),2],
    ['bramm_bad','28_good_game_almost_sincere','You know, I’m starting to feel bad. No. It’s passed.','האמת, מתחיל להיות לי לא נעים. לא. עבר.',c=>c.p.streak<=-3,3],
    ['bramm_even','22_fake_calm_after_panic','We’re about even, you and me. I’ve told nobody.','אנחנו די שקולים. לא סיפרתי לאף אחד.',c=>c.bond==='rival',2],
    ['bramm_comeback','09_irritated_lucky','That comeback of yours. People keep bringing it up. Make them stop.','המהפך ההוא. אנשים לא מפסיקים לדבר עליו. שמישהו יגיד להם להפסיק.',c=>won(c)&&c.last.kind==='comeback',4],
    ['bramm_close','35_drinking_nervous','Last time was close. I was never worried. Who said I was worried?','פעם קודמת היה צמוד. לא דאגתי לרגע. מי אמר שדאגתי?',c=>duelLast(c)&&c.last.margin<=3,3],
    ['bramm_walkout','23_gloating','Walked off mid-hand last time, eh? I put that down as a win.','קמו באמצע היד בפעם הקודמת, אה? אצלי זה נרשם כניצחון.',c=>c.walkout,5],
    ['bramm_edrin','07_belly_laugh','I heard EDRIN beat you. Did he notice?','שמעתי שאדרין ניצח אתכם. הוא בכלל שם לב?',c=>c.beatenBy('edrin'),4],
    ['bramm_hunter','06_mocking_disbelief','The Bounty Hunter beat you? Did he say anything? He never says anything to me.','צייד הראשים ניצח אתכם? הוא אמר משהו? לי הוא אף פעם לא אומר כלום.',c=>c.beatenBy('bounty_hunter'),4],
    ['bramm_away','05_impatient','Where’ve you been? I’ve had to beat the same four people all week.','איפה נעלמתם? שבוע שלם אני מנצח את אותם ארבעה אנשים.',away,3],
    ['bramm_long','07_belly_laugh','Look who’s alive! I’d spent your half of the bet already.','תראו מי בחיים! כבר בזבזתי את החצי שלכם בהימור.',longAway,5],
    ['bramm_late','34_drinking_relaxed','Still up? Good. Nobody sensible plays me after midnight.','עוד ערים? מצוין. אף אחד שפוי לא משחק מולי אחרי חצות.',late,2],
    ['bramm_slow','05_impatient','I brought a cushion. You take forever.','הבאתי כרית. התורות אצלכם לוקחים נצח.',c=>c.habit.slow,3],
    ['bramm_haul','07_belly_laugh','Still carrying those {n} cards I gave you?','עוד סוחבים את {n} הקלפים שנתתי לכם?',c=>c.mark('i_haul')||c.mark('i_returned'),4],
    ['bramm_champion','32_angry_at_spectators','They called you champion the other night. In MY tavern.','קראו לכם אלופים באותו ערב. בפונדק שלי.',c=>tavernLast(c)&&won(c),3]
  ],
  edrin:[
    ['edrin_drink','looking_for_drink','Somebody bought me a drink here. Lovely person. Have you seen them?','מישהו הזמין אותי כאן לשתות. אדם נהדר. ראיתם אותו?',c=>c.treated,4],
    ['edrin_again','casual_acceptance','Oh. It’s you. Good. Did we finish the last one?','אה. זה אתם. יופי. סיימנו את הקודם?',c=>c.meetings>=1,1],
    ['edrin_yours','looking_for_drink','Is that your mug or mine? …You’ve been here before. You’d know.','הכוס הזאת שלכם או שלי? …כבר הייתם כאן. אתם בטח יודעים.',c=>c.meetings>=2,1],
    ['edrin_lost','mildly_impressed','You beat me last time. I think. Somebody told me.','ניצחתם אותי בפעם הקודמת. נדמה לי. מישהו סיפר לי.',c=>won(c)&&duelLast(c),2],
    ['edrin_won','apologetic','I won last time, didn’t I? Sorry. I’d have said something.','ניצחתי בפעם הקודמת, לא? סליחה. הייתי אומר משהו.',c=>lost(c)&&duelLast(c),2],
    ['edrin_streak','surprised','That’s a few in a row you’ve had off me. Is it the light?','זה כבר כמה ברצף שאתם לוקחים ממני. אולי זה האור?',c=>c.p.streak>=3,3],
    ['edrin_prey','sympathetic','You keep coming back. I like that. Can’t be easy.','אתם ממשיכים לחזור. זה יפה. בטח לא קל.',c=>c.p.streak<=-3,3],
    ['edrin_away','approving','There you are. I kept your chair. Well. I sat in it.','הנה אתם. שמרתי לכם את הכיסא. כלומר, ישבתי עליו.',c=>away(c)||longAway(c),4],
    ['edrin_late','idle_distracted','Is it late? It feels late. Deal, then.','כבר מאוחר? מרגיש מאוחר. אז לחלק.',late,2],
    ['edrin_bramm','mildly_impressed','Bramm says you cheated. So you must have played well.','בראם אומר שרימיתם. סימן ששיחקתם טוב.',c=>c.beat('bramm'),4],
    ['edrin_bramm_lost','sympathetic','Bramm told me he beat you. Then he told me again. Then the cook.','בראם סיפר לי שניצח אתכם. אחר כך סיפר לי שוב. ואחר כך לטבח.',c=>c.beatenBy('bramm'),4],
    ['edrin_walkout','idle_distracted','You left halfway last time. I finished your drink. I assumed.','הלכתם באמצע בפעם הקודמת. סיימתי לכם את המשקה. הנחתי שמותר.',c=>c.walkout,5],
    ['edrin_company','match_win_content','Same seat? Good. I’ve got used to you there.','אותו מקום? טוב. כבר התרגלתי אליכם שם.',c=>c.bond==='company'||c.bond==='rival',2],
    ['edrin_slow','approving','No hurry. You never are. I enjoy that.','אין מה למהר. אתם אף פעם לא ממהרים. אני נהנה מזה.',c=>c.habit.slow,3],
    ['edrin_marathon','draw_sigh','Last time went on a bit. I think I had two birthdays.','הפעם הקודמת קצת התארכה. נדמה לי שחגגתי שני ימי הולדת.',c=>c.mark('saw_marathon'),4]
  ],
  ragna:[
    ['ragna_drink','wager_improved','You poured for me. So tonight I’ll beat you properly.','הזמנתם אותי לשתות. אז הערב אנצח אתכם כמו שצריך.',c=>c.treated,4],
    ['ragna_back','wager_improved','You came back. Good. Cowards don’t.','חזרתם. טוב. פחדנים לא חוזרים.',c=>lost(c)&&duelLast(c),2],
    ['ragna_owes','judging_wager','You beat me. I’ve been thinking about it. Sit down.','ניצחתם אותי. אני חושבת על זה מאז. לשבת.',c=>won(c)&&duelLast(c),2],
    ['ragna_trouble','enjoying_challenge','Nobody takes three from me. Except you. I’m not angry. I’m AWAKE.','אף אחד לא לוקח ממני שלושה. חוץ מכם. אני לא כועסת. אני ערה.',c=>c.p.streak===3,3],
    ['ragna_prey','player_draw_more_fight','You keep losing and you keep sitting down. I respect that. Raise it.','אתם ממשיכים להפסיד וממשיכים לשבת. אני מכבדת את זה. להעלות.',c=>c.p.streak<=-3,3],
    ['ragna_rival','game_gets_interesting','One for you, one for me. This is how it should be.','אחד לכם, אחד לי. ככה זה צריך להיות.',c=>c.bond==='rival',2],
    ['ragna_close','match_win_good_fight','Last time was nearly a draw. I didn’t sleep. It was wonderful.','פעם קודמת זה היה כמעט תיקו. לא ישנתי. היה נהדר.',c=>duelLast(c)&&c.last.margin<=3,4],
    ['ragna_haul','match_loss_energized','{n} cards I handed you last time. And you’re back. Ha! Good.','{n} קלפים נתתי לכם בפעם הקודמת. וחזרתם. הא! טוב.',c=>c.mark('i_haul')||c.mark('i_returned'),4],
    ['ragna_struck','judging_wager','You buried me in cards last time. Do it again. I dare you.','קברתם אותי בקלפים בפעם הקודמת. בואו נראה אתכם עושים את זה שוב.',c=>c.mark('you_haul')||c.mark('you_returned'),4],
    ['ragna_walkout','forced_draw_angry','You stood up in the middle of a fight. Finish this one.','קמתם באמצע קרב. את זה מסיימים.',c=>c.walkout,5],
    ['ragna_away','impatient_focus','Days. I’ve played nobody worth shouting at.','ימים שלמים. לא שיחקתי מול אף אחד ששווה לצעוק עליו.',away,3],
    ['ragna_long','match_loss_respect','I thought you were dead. I’d have been annoyed.','חשבתי שמתם. זה היה מעצבן אותי.',longAway,5],
    ['ragna_gorvan','match_win_rematch','Gorvan beat you? He does it so politely. I’ll do it loudly.','גורבן ניצח אתכם? הוא עושה את זה בנימוס. אני אעשה את זה בקול.',c=>c.beatenBy('gorvan'),4],
    ['ragna_bramm','round_win_too_easy','You beat Bramm. He told me he let you. I laughed so hard I broke a chair.','ניצחתם את בראם. הוא אמר לי שהוא נתן לכם. צחקתי עד ששברתי כיסא.',c=>c.beat('bramm'),4],
    ['ragna_strikes','keep_up','You save your Curses until it hurts. Someone taught you well.','אתם שומרים את הקללות לרגע שכואב. מישהו לימד אתכם טוב.',c=>c.habit.strikesLate,3],
    ['ragna_quick','more_like_it','You play fast. Good. I hate waiting.','אתם משחקים מהר. טוב. אני שונאת לחכות.',c=>c.habit.quick,3]
  ],
  kesh:[
    ['kesh_drink','dry_amusement','I kept the cup you gave me. It has told me nothing.','שמרתי את הכוס שנתתם לי. היא לא סיפרה לי כלום.',c=>c.treated,4],
    ['kesh_again','dry_amusement','The same road, the same traveller. Sit.','אותה דרך, אותם הולכי דרך. לשבת.',c=>c.meetings>=2,1],
    ['kesh_expected','intro_quiet_signs','I left the chair out. Something said I should.','השארתי את הכיסא בחוץ. משהו אמר לי לעשות את זה.',c=>c.meetings>=1,1],
    ['kesh_won','turning_rune','You won last time. The stone has been quiet since.','ניצחתם בפעם הקודמת. מאז האבן שותקת.',c=>won(c)&&duelLast(c),2],
    ['kesh_lost','watching_fire','Last time the road bent my way. Roads bend back.','בפעם הקודמת הדרך פנתה לכיווני. דרכים פונות בחזרה.',c=>lost(c)&&duelLast(c),2],
    ['kesh_streak','rune_was_wrong','Three times I read it. Three times I was wrong. You interest me.','שלוש פעמים קראתי אותה. שלוש פעמים טעיתי. אתם מעניינים אותי.',c=>c.p.streak===3,3],
    ['kesh_prey','close_observation','You walk into the same wind every time. And still you walk.','אתם הולכים אל אותה הרוח בכל פעם. ובכל זאת הולכים.',c=>c.p.streak<=-3,3],
    ['kesh_colour','interesting_choice','You call on {colour} when the choice is yours. I have noticed.','כשהבחירה שלכם, אתם קוראים ל{colour}. שמתי לב.',c=>c.habit.favourite&&{colour:c.habit.favourite},4],
    ['kesh_climbed','genuine_surprise','Last time you were buried, and you climbed out. The sign did not show me that.','בפעם הקודמת הייתם קבורים, וטיפסתם החוצה. הסימן לא הראה לי את זה.',c=>c.mark('saw_escape')||c.mark('saw_buried'),4],
    ['kesh_away','expected_result','You were gone a while. The fire asked.','נעלמתם לזמן מה. האש שאלה.',c=>away(c)||longAway(c),4],
    ['kesh_late','watching_fire','The late hours are honest. Few signs, all of them true.','השעות המאוחרות כנות. מעט סימנים, וכולם נכונים.',late,2],
    ['kesh_walkout','dry_annoyance','You left before the road ended. It is still there.','הלכתם לפני שהדרך נגמרה. היא עדיין שם.',c=>c.walkout,5],
    ['kesh_veyra','dry_amusement','Veyra asked me about you. She wrote down the answer. I had not given one.','ויירה שאלה אותי עליכם. היא רשמה את התשובה. לא עניתי לה.',c=>c.of('veyra').played+c.of('veyra').sat>=2,3],
    ['kesh_rival','player_good_move_approval','Neither of us arrives first for long.','אף אחד מאיתנו לא מגיע ראשון לאורך זמן.',c=>c.bond==='rival',2]
  ],
  veyra:[
    ['veyra_drink','amused','That drink you bought me? I slept fine. I wrote it down.','המשקה שהזמנתם לי? ישנתי מצוין. רשמתי את זה.',c=>c.treated,4],
    ['veyra_notes','banter_explaining','Good, you’re here. I have questions about last time.','יופי, הגעתם. יש לי שאלות על הפעם הקודמת.',c=>c.meetings>=1,1],
    ['veyra_won','curious','You beat me. I wrote it all down. I still don’t see how.','ניצחתם אותי. רשמתי הכול. אני עדיין לא מבינה איך.',c=>won(c)&&duelLast(c),2],
    ['veyra_lost','amused','I won last time. Once proves nothing. Sit.','ניצחתי בפעם הקודמת. פעם אחת לא מוכיחה כלום. לשבת.',c=>lost(c)&&duelLast(c),2],
    ['veyra_streak','banter_incredulous','Three. In a row. Are you wearing something?','שלוש. ברצף. יש עליכם איזה קמע?',c=>c.p.streak===3,3],
    ['veyra_prey','friendly_smile','The results are very consistent. I’m sorry. They’re just very consistent.','התוצאות מאוד עקביות. אני מצטערת. הן פשוט מאוד עקביות.',c=>c.p.streak<=-3,3],
    ['veyra_colour','banter_correction','You always choose {colour}. Not always. Nearly always. I counted.','אתם תמיד בוחרים {colour}. לא תמיד. כמעט תמיד. ספרתי.',c=>c.habit.favourite&&{colour:c.habit.favourite},4],
    ['veyra_kings','king_skeptical','You keep your Kings until the end. I’ve made a note.','אתם שומרים את המלכים לסוף. רשמתי לי.',c=>c.habit.hoardsKings,4],
    ['veyra_returns','strong_move','You never just take a Curse. You send it back. I approve, professionally.','אתם לא סתם לוקחים קללה. אתם מחזירים אותה. מבחינה מקצועית, אני מרוצה.',c=>c.habit.returns,4],
    ['veyra_haul','curse_disapproval','{n} cards from one Curse. I looked it up. That’s a proper one.','{n} קלפים מקללה אחת. בדקתי בספרים. זאת כבר קללה אמיתית.',c=>c.mark('i_haul')||c.mark('you_haul')||c.mark('i_returned')||c.mark('you_returned'),4],
    ['veyra_away','surprised','You’re back. I’d started comparing everyone to you. It wasn’t fair to them.','חזרתם. כבר התחלתי להשוות את כולם אליכם. זה לא היה הוגן כלפיהם.',c=>away(c)||longAway(c),4],
    ['veyra_late','observing','It’s late. Good. Things are easier to see.','מאוחר. טוב. יותר קל לראות דברים.',late,2],
    ['veyra_walkout','silent_doubt','You left in the middle. I had to mark that page “unclear”.','הלכתם באמצע. נאלצתי לסמן את הדף הזה ״לא ברור״.',c=>c.walkout,5],
    ['veyra_kesh','banter_dry','Kesh says he knew you’d come. Kesh says that about everyone.','קֶשׁ אומר שהוא ידע שתבואו. הוא אומר את זה על כולם.',c=>c.of('kesh').played+c.of('kesh').sat>=2,3],
    ['veyra_rival','curious','We’re exactly balanced. That almost never happens on its own.','אנחנו כמעט מאוזנים. זה כמעט אף פעם לא קורה מעצמו.',c=>c.bond==='rival',2]
  ],
  gorvan:[
    ['gorvan_drink','sincere_nod','I have not forgotten the glass. I forget very little.','לא שכחתי את הכוס ההיא. אני שוכח מעט מאוד.',c=>c.treated,4],
    ['gorvan_again','pleasant','Good evening. I had hoped it would be you.','ערב טוב. קיוויתי שזה תהיו אתם.',c=>c.meetings>=2,1],
    ['gorvan_seat','formal','Your seat. I asked them not to move it.','המקום שלכם. ביקשתי שלא יזיזו אותו.',c=>c.meetings>=1,1],
    ['gorvan_won','sincere_nod','You won, last time. I have thought of it fondly.','ניצחתם בפעם הקודמת. אני נזכר בזה בחיבה.',c=>won(c)&&duelLast(c),2],
    ['gorvan_lost','dry_amusement','I won, last time. You took it well. Better than most kingdoms.','ניצחתי בפעם הקודמת. קיבלתם את זה יפה. יותר יפה מרוב הממלכות.',c=>lost(c)&&duelLast(c),2],
    ['gorvan_streak','impressed','Three in a row. The last person to manage that has a statue.','שלוש ברצף. למי שהצליח בזה בפעם האחרונה יש פסל.',c=>c.p.streak===3,3],
    ['gorvan_prey','sympathetic','You are very persistent. I mean that as the highest praise.','אתם עקשנים מאוד. מבחינתי זו המחמאה הגדולה ביותר.',c=>c.p.streak<=-3,3],
    ['gorvan_away','attentive','It has been a few days. I barely noticed. I noticed.','עברו כמה ימים. בקושי שמתי לב. שמתי לב.',away,4],
    ['gorvan_long','reminiscing','You were away some time. To me it was an afternoon.','לא הייתם כאן תקופה. בשבילי זה היה אחר צהריים.',longAway,5],
    ['gorvan_late','pleasant','Past midnight. The best part of the day.','אחרי חצות. החלק היפה של היום.',late,3],
    ['gorvan_walkout','silent_down','You were called away last time. I kept your cards as they were.','קראו לכם באמצע, בפעם הקודמת. השארתי את הקלפים שלכם כמו שהיו.',c=>c.walkout,5],
    ['gorvan_bramm','dry_amusement','I understand you defeated Bramm. The whole street understands it.','הבנתי שניצחתם את בראם. כל הרחוב הבין.',c=>c.beat('bramm'),4],
    ['gorvan_slow','approval','You take your time. Almost nobody does anymore.','אתם לוקחים את הזמן. כמעט אף אחד כבר לא עושה את זה.',c=>c.habit.slow,3],
    ['gorvan_rival','certainty','We are evenly matched. I had forgotten what that was like.','אנחנו שקולים. כבר שכחתי איך זה מרגיש.',c=>c.bond==='rival',2],
    ['gorvan_marathon','reminiscing','Our last game was almost a proper siege. Thank you.','המשחק האחרון שלנו היה כמעט מצור של ממש. תודה.',c=>c.mark('saw_marathon'),4]
  ],
  bounty_hunter:[
    ['hunter_drink','approval','Good drink. That night.','משקה טוב. באותו ערב.',c=>c.treated,4],
    ['hunter_you','attention','You.','אתם.',c=>c.meetings>=1,1],
    ['hunter_sit','neutral','Same seat.','אותו מקום.',c=>c.meetings>=2,1],
    ['hunter_won','approval','You won last time. I checked the table. Nothing under it.','ניצחתם בפעם הקודמת. בדקתי את השולחן. אין כלום מתחתיו.',c=>won(c)&&duelLast(c),2],
    ['hunter_lost','neutral','You came back. Most don’t.','חזרתם. רובם לא חוזרים.',c=>lost(c)&&duelLast(c),2],
    ['hunter_streak','fixed_stare','Three times now. If there were a price on you, I’d have raised it.','כבר שלוש פעמים. אם היה מחיר על ראשכם, הייתי מעלה אותו.',c=>c.p.streak===3,3],
    ['hunter_prey','doubtful','I could let you win one. I won’t.','יכולתי לתת לכם לנצח פעם אחת. אני לא אתן.',c=>c.p.streak<=-3,3],
    ['hunter_away','attention','You were gone. I didn’t look. I could have.','נעלמתם. לא חיפשתי. יכולתי.',c=>away(c)||longAway(c),4],
    ['hunter_late','neutral','Late. Good hours.','מאוחר. שעות טובות.',late,2],
    ['hunter_walkout','fixed_stare','You left early. I always find out why.','הלכתם מוקדם. אני תמיד מגלה למה.',c=>c.walkout,5],
    ['hunter_bramm','rare_amusement','Bramm offered me money to find out how you won.','בראם הציע לי כסף כדי לגלות איך ניצחתם.',c=>c.beat('bramm'),4],
    ['hunter_rival','approval','Even. I don’t like even.','תיקו. אני לא אוהב תיקו.',c=>c.bond==='rival',2],
    ['hunter_kings','card_inspect','You hold your Kings. I’ll wait.','אתם מחזיקים את המלכים. אני אחכה.',c=>c.habit.hoardsKings,4],
    ['hunter_sweeper','attention','You like Crossbows. So do I.','אתם אוהבים קשתות. גם אני.',c=>c.habit.sweeper,4]
  ],
  // The quieter regulars know you too. They are Duel opponents, so these are only ever said across a Duel table.
  ron:[['ron_won','pleased','I wrote a song about last time. You win in it. I’ll change that tonight.','כתבתי שיר על הפעם הקודמת. אתם מנצחים בו. הלילה אני משנה את הסוף.',won,2],['ron_lost','pleased','Ah, my favourite audience! You lost beautifully.','אה, הקהל האהוב עליי! הפסדתם נהדר.',lost,2],['ron_away','surprised','You’ve been gone so long I rhymed you with “gone”.','נעלמתם לכל כך הרבה זמן שכבר חרזתי אתכם עם ״געגוע״.',away,3]],
  aila:[['aila_won','idle','I remember the card you beat me with. I’ve been watching for it.','אני זוכרת עם איזה קלף ניצחתם אותי. אני מחכה לו.',won,2],['aila_lost','pleased','You step on the same twig every time.','אתם דורכים על אותו הענף בכל פעם.',lost,2],['aila_away','idle','Your tracks had gone cold.','העקבות שלכם כבר התקררו.',away,3]],
  bran:[['bran_won','annoyed','You owe me a rematch. I’ve been sharpening things.','אתם חייבים לי משחק חוזר. בינתיים השחזתי דברים.',won,2],['bran_lost','pleased','Easy coin last time. Sit down.','הכסף היה קל בפעם הקודמת. לשבת.',lost,2],['bran_away','idle','Thought you’d found somewhere cheaper to lose.','חשבתי שמצאתם מקום זול יותר להפסיד בו.',away,3]],
  sela:[['sela_won','idle','I reviewed our last game. Your victory was legal. Regrettably.','עברתי על המשחק האחרון שלנו. הניצחון שלכם היה חוקי. לצערי.',won,2],['sela_lost','pleased','Statistically, you should try someone else.','מבחינה סטטיסטית, עדיף לכם לנסות מישהו אחר.',lost,2],['sela_away','idle','You are late. By several days.','איחרתם. בכמה ימים.',away,3]],
  roderic:[['roderic_won','annoyed','I let that one go. Once.','ויתרתי על ההוא. פעם אחת.',won,2],['roderic_lost','pleased','Back to pay your respects? Good.','באתם לחלוק כבוד? יפה.',lost,2]],
  lio:[['lio_won','pleased','You robbed me last time. I was so proud!','שדדתם אותי בפעם הקודמת. הייתי כל כך גאה!',won,2],['lio_lost','pleased','I spent your money on a hat. I lost the hat.','בזבזתי את הכסף שלכם על כובע. את הכובע איבדתי.',lost,2]],
  mograth:[['mograth_won','annoyed','You. I broke a table after last time.','אתם. שברתי שולחן אחרי הפעם הקודמת.',won,2],['mograth_lost','pleased','Good. The small one returns.','טוב. הקטנים חזרו.',lost,2]],
  harrow:[['harrow_won','idle','I don’t lose twice to the same trick.','אני לא מפסיד פעמיים לאותו תרגיל.',won,2],['harrow_lost','idle','You learned nothing. We’ll see.','לא למדתם כלום. נראה.',lost,2]],
  rusk:[['rusk_won','idle','You cost me last time. I keep receipts.','הפעם הקודמת עלתה לי. אני שומר קבלות.',won,2],['rusk_lost','pleased','My best customer.','הלקוחות הכי טובים שלי.',lost,2]]
});

/* ───────────── In the middle of a hand ─────────────
   Keyed by the moment, seen from the speaker's chair: i_* they did it to you, you_* you
   did it to them, saw_* you did it and they watched. */
export const MOMENTS=Object.freeze({
  bramm:[
    ['bramm_i_haul','07_belly_laugh','{n}! Count them out loud! Slowly!','{n}! לספור בקול! לאט!',c=>c.k==='i_haul',2],
    ['bramm_you_haul','32_angry_at_spectators','{n}?! That’s not a Curse, that’s a LIBRARY!','{n}?! זאת לא קללה, זאת ספרייה!',c=>c.k==='you_haul',2],
    ['bramm_you_returned','29_defeated_disbelief','That was MINE! I sent that AWAY!','זאת הייתה שלי! אני שלחתי אותה מפה!',c=>c.k==='you_returned',3],
    ['bramm_i_returned','11_showing_off','Return to sender! Bramm says thank you!','חזרה לשולח! בראם מודה לכם!',c=>c.k==='i_returned',3],
    ['bramm_saw_sweep','06_mocking_disbelief','Is there an end to that Crossbow? Anyone? ANYONE?','יש סוף לקשת הזאת? מישהו? מישהו?!',c=>c.k==='saw_sweep',2],
    ['bramm_saw_sweep_again','09_irritated_lucky','Here we go. The Crossbow. AGAIN with the Crossbow.','הנה זה בא. הקשת. שוב עם הקשת.',c=>c.k==='saw_sweep'&&c.habit.sweeper,4],
    ['bramm_i_denied','23_gloating','One card, was it? Was it?','קלף אחד, נכון? נכון?',c=>c.k==='i_denied',2],
    ['bramm_you_denied','30_defeated_sulk','I was THERE. I was one card away and I was THERE.','הייתי שם. קלף אחד מהסוף, והייתי שם.',c=>c.k==='you_denied',2],
    ['bramm_escape','22_fake_calm_after_panic','You had half the deck a minute ago. I saw it. Where did it go?','לפני דקה הייתה לכם חצי חפיסה. ראיתי. לאן היא נעלמה?',c=>c.k==='saw_escape',2],
    ['bramm_i_grudge','12_mock_generous','Three Curses, all for you. Never say I don’t share.','שלוש קללות, כולן לכם. שלא יגידו שבראם לא מתחלק.',c=>c.k==='i_grudge',2],
    ['bramm_you_grudge','15_defensive_excuse','Is this personal? It feels personal.','זה אישי? זה מרגיש אישי.',c=>c.k==='you_grudge',2],
    ['bramm_saw_crowned','08_dismissive_lucky','A King. Of course there’s a King. There’s always a King.','מלך. ברור שיש מלך. תמיד יש מלך.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  edrin:[
    ['edrin_i_haul','oh_dear','Oh dear. {n}. I only meant a little one.','אוי ואבוי. {n}. התכוונתי לאחת קטנה.',c=>c.k==='i_haul',2],
    ['edrin_you_haul','draw_sigh','{n}. Well. I’d cleared a space for my drink, but fine.','{n}. טוב. פיניתי מקום למשקה, אבל בסדר.',c=>c.k==='you_haul',2],
    ['edrin_you_returned','surprised','Ah. That’s the one I sent round. Hello again.','אה. זאת הקללה ששלחתי לסיבוב. שלום שוב.',c=>c.k==='you_returned',3],
    ['edrin_i_returned','apologetic','I think this belongs to you. Sorry.','נדמה לי שזה שלכם. סליחה.',c=>c.k==='i_returned',3],
    ['edrin_saw_sweep','mildly_impressed','Goodness. All of them. I looked away for a second.','בחיי. את כולם. הסטתי מבט לשנייה.',c=>c.k==='saw_sweep',2],
    ['edrin_i_denied','sympathetic','You were nearly done, weren’t you? I do feel bad.','כמעט סיימתם, נכון? באמת לא נעים לי.',c=>c.k==='i_denied',2],
    ['edrin_you_denied','round_loss_distracted','Oh. I’d already started getting up.','אה. כבר התחלתי לקום.',c=>c.k==='you_denied',2],
    ['edrin_escape','approving','You were drowning in those. Nicely swum.','טבעתם בקלפים האלה. שחיתם יפה.',c=>c.k==='saw_escape',2],
    ['edrin_you_grudge','idle_distracted','Have I done something? You can say.','עשיתי משהו? אפשר להגיד.',c=>c.k==='you_grudge',2],
    ['edrin_saw_crowned','approving','Good time for a King. I usually find mine in my sleeve a day later.','זמן טוב למלך. את שלי אני בדרך כלל מוצא בשרוול יום אחרי.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  ragna:[
    ['ragna_i_haul','strong_move_satisfied','{n} CARDS! Now pick them up and fight!','{n} קלפים! עכשיו להרים אותם ולהילחם!',c=>c.k==='i_haul',2],
    ['ragna_you_haul','match_loss_energized','{n}! HA! Finally, someone who hits back!','{n}! הא! סוף סוף מישהו שמחזיר!',c=>c.k==='you_haul',2],
    ['ragna_you_returned','enjoying_challenge','My own Curse! In my own face! AGAIN!','הקללה שלי! לפנים שלי! עוד פעם!',c=>c.k==='you_returned',3],
    ['ragna_i_returned','round_win_too_easy','You threw it. I threw it harder.','אתם זרקתם. אני זרקתי חזק יותר.',c=>c.k==='i_returned',3],
    ['ragna_saw_sweep','impressed_good_move','THAT is how you use a Crossbow.','ככה משתמשים בקשת.',c=>c.k==='saw_sweep',2],
    ['ragna_i_denied','finish_strong','Not while I’m sitting here.','לא כל עוד אני יושבת פה.',c=>c.k==='i_denied',2],
    ['ragna_you_denied','angry_at_self','One card! ONE! …Good. Good! Again!','קלף אחד! אחד! …טוב. טוב! עוד פעם!',c=>c.k==='you_denied',2],
    ['ragna_escape','match_loss_respect','You should have lost that. You didn’t know how. I like it.','הייתם צריכים להפסיד את זה. לא ידעתם איך. אני אוהבת את זה.',c=>c.k==='saw_escape',2],
    ['ragna_i_grudge','double_it','Three. I’m not angry with you. I’m paying attention to you.','שלוש. אני לא כועסת עליכם. אני מתייחסת אליכם.',c=>c.k==='i_grudge',2],
    ['ragna_you_grudge','game_gets_interesting','Three times! You want my attention? You have it.','שלוש פעמים! רציתם את תשומת הלב שלי? קיבלתם.',c=>c.k==='you_grudge',2],
    ['ragna_saw_crowned','forced_draw_angry','Hiding behind a crown. Fine. FINE.','מתחבאים מאחורי כתר. בסדר. בסדר!',c=>c.k==='you_crowned',2]
  ],
  kesh:[
    ['kesh_i_haul','curse_observation','{n}. The river took more than I asked of it.','{n}. הנהר לקח יותר ממה שביקשתי.',c=>c.k==='i_haul',2],
    ['kesh_you_haul','plans_disrupted','{n}. A heavy pack for a long road.','{n}. תרמיל כבד לדרך ארוכה.',c=>c.k==='you_haul',2],
    ['kesh_you_returned','reconsidering_omen','It went around, and it came home. I should have read that.','היא עשתה סיבוב וחזרה הביתה. הייתי צריך לקרוא את זה.',c=>c.k==='you_returned',3],
    ['kesh_i_returned','dry_amusement','What you send up the road, you meet on the way down.','מה ששולחים במעלה הדרך, פוגשים בירידה.',c=>c.k==='i_returned',3],
    ['kesh_saw_sweep','interesting_choice','One colour, all gone. Like a field after fire.','צבע אחד, ונעלם כולו. כמו שדה אחרי שרפה.',c=>c.k==='saw_sweep',2],
    ['kesh_i_denied','expected_result','You had already left the table. Come back.','כבר קמתם מהשולחן. אפשר לחזור.',c=>c.k==='i_denied',2],
    ['kesh_you_denied','skip_interrupted','I could see the door.','כבר ראיתי את הדלת.',c=>c.k==='you_denied',2],
    ['kesh_escape','genuine_surprise','You were under the snow. Now you are at the gate.','הייתם מתחת לשלג. עכשיו אתם בשער.',c=>c.k==='saw_escape',2],
    ['kesh_you_grudge','close_observation','Three from the same hand. That is no longer weather.','שלוש מאותה היד. זה כבר לא מזג אוויר.',c=>c.k==='you_grudge',2],
    ['kesh_saw_crowned','king_observation','The crown stands in the river, and the river stops.','הכתר עומד בתוך הנהר, והנהר נעצר.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  veyra:[
    ['veyra_i_haul','stop_pleased','{n}. Now THAT is closer to a real one.','{n}. זה כבר קרוב יותר לקללה אמיתית.',c=>c.k==='i_haul',2],
    ['veyra_you_haul','frustrated','{n}. Fascinating. Awful. Fascinating.','{n}. מרתק. נורא. מרתק.',c=>c.k==='you_haul',2],
    ['veyra_you_returned','surprised','It found its owner. They’re not supposed to do that.','היא מצאה את הבעלים שלה. היא לא אמורה לעשות את זה.',c=>c.k==='you_returned',3],
    ['veyra_i_returned','banter_explaining','That’s the oldest rule. They come home.','זה הכלל העתיק ביותר. הן חוזרות הביתה.',c=>c.k==='i_returned',3],
    ['veyra_saw_sweep','curious','Wait. Do that again, slower.','רגע. שוב, אבל לאט.',c=>c.k==='saw_sweep',2],
    ['veyra_i_denied','silent_thinking','You were too sure. It shows in the hands.','הייתם בטוחים מדי. רואים את זה בידיים.',c=>c.k==='i_denied',2],
    ['veyra_you_denied','frustrated','I had it. I had it written down.','זה היה שלי. כבר רשמתי את זה.',c=>c.k==='you_denied',2],
    ['veyra_escape','approving','Nobody gets out of that. I’d like to see your notes.','אף אחד לא יוצא מזה. הייתי רוצה לראות את הרשימות שלכם.',c=>c.k==='saw_escape',2],
    ['veyra_you_grudge','silent_doubt','Three. Once is chance. Three is a method.','שלוש. פעם אחת זה מקרה. שלוש זו שיטה.',c=>c.k==='you_grudge',2],
    ['veyra_crowned','king_skeptical','A crown undoing a curse. I’ll have to correct a chapter.','כתר שמבטל קללה. אצטרך לתקן פרק שלם.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  gorvan:[
    ['gorvan_i_haul','sympathetic','{n}. Forgive me. It got away from me.','{n}. סליחה. זה יצא מכלל שליטה.',c=>c.k==='i_haul',2],
    ['gorvan_you_haul','not_ideal','{n}. I have received gentler declarations of war.','{n}. קיבלתי הכרזות מלחמה עדינות מזו.',c=>c.k==='you_haul',2],
    ['gorvan_you_returned','impressed','My own. Returned with interest. Beautifully done.','שלי. והוחזרה עם ריבית. עשוי היטב.',c=>c.k==='you_returned',3],
    ['gorvan_i_returned','dry_amusement','You dropped this.','זה נפל לכם.',c=>c.k==='i_returned',3],
    ['gorvan_saw_sweep','approval','Thorough. I admire thorough.','יסודי. אני מעריך יסודיות.',c=>c.k==='saw_sweep',2],
    ['gorvan_i_denied','firm_stop','Stay a little longer.','הישארו עוד קצת.',c=>c.k==='i_denied',2],
    ['gorvan_you_denied','retreat','Ah. And I had already composed something gracious to say.','אה. וכבר ניסחתי משהו אדיב להגיד.',c=>c.k==='you_denied',2],
    ['gorvan_escape','impressed','I had written you off. I apologise. It was premature.','כבר ויתרתי עליכם. אני מתנצל. זה היה מוקדם מדי.',c=>c.k==='saw_escape',2],
    ['gorvan_you_grudge','attentive','Three times. One might think I had invaded somewhere.','שלוש פעמים. אפשר לחשוב שפלשתי לאנשהו.',c=>c.k==='you_grudge',2],
    ['gorvan_crowned','reminiscing','In my experience they arrive late, too. Kings.','מניסיוני, הם תמיד מאחרים. מלכים.',c=>c.k==='saw_crowned'||c.k==='you_crowned',2]
  ],
  bounty_hunter:[
    ['hunter_i_haul','neutral','{n}. That’ll hold you.','{n}. זה יחזיק אתכם במקום.',c=>c.k==='i_haul',2],
    ['hunter_you_haul','resigned','{n}. I’ve had worse. Not often.','{n}. היה לי גרוע מזה. לא הרבה.',c=>c.k==='you_haul',2],
    ['hunter_you_returned','hand_glance','Hm. That was mine.','הממ. זאת הייתה שלי.',c=>c.k==='you_returned',3],
    ['hunter_i_returned','firm_stop','Returned.','הוחזר.',c=>c.k==='i_returned',3],
    ['hunter_saw_sweep','approval','Efficient.','יעיל.',c=>c.k==='saw_sweep',2],
    ['hunter_i_denied','focus','Nobody leaves yet.','אף אחד לא הולך עדיין.',c=>c.k==='i_denied',2],
    ['hunter_you_denied','resigned','I had one card. Noted.','היה לי קלף אחד. נרשם.',c=>c.k==='you_denied',2],
    ['hunter_escape','doubtful','You got out. People don’t.','יצאתם מזה. אנשים לא יוצאים מזה.',c=>c.k==='saw_escape',2],
    ['hunter_you_grudge','fixed_stare','Three. You have a target.','שלוש. יש לכם מטרה.',c=>c.k==='you_grudge',2]
  ]
});

/* ───────────── Parting words, written on the final slip ───────────── */
export const PARTINGS=Object.freeze({
  bramm:[
    ['bramm_p_first','30_defeated_sulk','Fine. ‘Formerly Unbeaten.’ It’s got a ring to it.','טוב. ׳לשעבר הבלתי מנוצח׳. יש בזה משהו.',c=>c.page('first_win'),6],
    ['bramm_p_broken','29_defeated_disbelief','I had a streak. I had a SPEECH about the streak.','היה לי רצף. היה לי נאום על הרצף.',c=>c.page('streak_broken'),6],
    ['bramm_p_revenge','24_big_victory','AND THAT’S HOW YOU END A STREAK! Somebody ring something!','ככה שוברים רצף! שמישהו יצלצל במשהו!',c=>c.page('streak_ended'),6],
    ['bramm_p_sweep','30_defeated_sulk','All five. We don’t tell Ragna. Agreed?','כל החמישה. לא מספרים לראגנה. סגור?',c=>c.duel&&c.page('clean_sweep'),5],
    ['bramm_p_close','26_close_win_relief','That close, and I still won. That’s called talent.','כל כך צמוד, ועדיין ניצחתי. לזה קוראים כישרון.',c=>!c.won&&c.theirs&&c.margin<=3,4],
    ['bramm_p_comeback','29_defeated_disbelief','You were LOSING. I have witnesses.','הפסדתם. יש לי עדים.',c=>c.won&&c.kind==='comeback',4],
    ['bramm_p_lost','15_defensive_excuse','Go on, enjoy it. I’ll be here. Practising. Not practising.','תיהנו מזה. אני אהיה פה. אתאמן. לא אתאמן.',c=>c.won,1],
    ['bramm_p_won','25_victory_to_tavern','Same time tomorrow? Bring friends. I need an audience.','מחר באותה השעה? להביא חברים. אני צריך קהל.',c=>c.theirs,1]
  ],
  edrin:[
    ['edrin_p_first','match_loss_brightening','You won. Good. That means you buy. No? Worth asking.','ניצחתם. יופי. אז אתם מזמינים. לא? היה שווה לנסות.',c=>c.page('first_win'),5],
    ['edrin_p_broken','match_loss_content','There we are. I was starting to worry about you.','הנה. כבר התחלתי לדאוג לכם.',c=>c.page('streak_broken'),6],
    ['edrin_p_close','surprised','Was that close? It looked close. I was looking for a coaster.','זה היה צמוד? נראה צמוד. חיפשתי תחתית לכוס.',c=>c.margin<=3,4],
    ['edrin_p_sweep','mildly_impressed','You won every hand. I did wonder why it was so quiet on my side.','ניצחתם בכל יד. תהיתי למה כל כך שקט אצלי.',c=>c.duel&&c.page('clean_sweep'),5],
    ['edrin_p_lost','match_loss_content','Well played. Leave the mug. I think it’s mine.','שיחקתם יפה. את הכוס להשאיר. נדמה לי שהיא שלי.',c=>c.won,1],
    ['edrin_p_won','match_win_content','Next time I’ll try to concentrate. Might be worse for you.','בפעם הבאה אנסה להתרכז. אולי זה יהיה גרוע יותר בשבילכם.',c=>c.theirs,1]
  ],
  ragna:[
    ['ragna_p_first','match_loss_respect','Your first win against me. Remember how it felt. I will.','הניצחון הראשון שלכם נגדי. לזכור איך זה הרגיש. אני אזכור.',c=>c.page('first_win'),6],
    ['ragna_p_broken','match_loss_energized','THERE you are! I’ve been waiting for that one!','הנה אתם! לזה חיכיתי!',c=>c.page('streak_broken'),6],
    ['ragna_p_revenge','match_win_rematch','I told you I was thinking about it.','אמרתי לכם שאני חושבת על זה.',c=>c.page('streak_ended'),6],
    ['ragna_p_close','match_win_good_fight','Next time, double. I want my hands to shake again.','בפעם הבאה מכפילים. אני רוצה שהידיים ירעדו לי שוב.',c=>c.margin<=3,5],
    ['ragna_p_comeback','enjoying_challenge','You were finished, and nobody told you. Best kind of fighter.','הייתם גמורים, ואף אחד לא סיפר לכם. הלוחמים הכי טובים הם כאלה.',c=>c.won&&c.kind==='comeback',5],
    ['ragna_p_lost','match_loss_fair_enough','Take the gold. I know where you sit.','קחו את הזהב. אני יודעת איפה אתם יושבים.',c=>c.won,1],
    ['ragna_p_won','round_win_more_gold','You fell well. Get up the same way.','נפלתם יפה. לקום באותה הצורה.',c=>c.theirs,1]
  ],
  kesh:[
    ['kesh_p_first','match_loss_knowing_smile','So it was your road. I will learn its name.','אז זאת הייתה הדרך שלכם. אלמד את השם שלה.',c=>c.page('first_win'),5],
    ['kesh_p_broken','match_loss_knowing_smile','The long winter ends. I said it would. Not aloud.','החורף הארוך נגמר. אמרתי שזה יקרה. לא בקול.',c=>c.page('streak_broken'),6],
    ['kesh_p_comeback','genuine_surprise','Remember tonight on the bad nights.','בלילות הרעים, לזכור את הערב הזה.',c=>c.won&&c.kind==='comeback',5],
    ['kesh_p_close','turning_rune','One card either way, and we tell another story.','קלף אחד לכאן או לכאן, והיה סיפור אחר.',c=>c.margin<=3,4],
    ['kesh_p_lost','round_loss_misread','Go well. The road knows you now.','דרך צלחה. הדרך כבר מכירה אתכם.',c=>c.won,1],
    ['kesh_p_won','match_win','Rest. It will look different by daylight.','לנוח. באור יום זה ייראה אחרת.',c=>c.theirs,1]
  ],
  veyra:[
    ['veyra_p_first','match_loss','Your first. I’ve put the date next to it.','הראשון שלכם. רשמתי לידו תאריך.',c=>c.page('first_win'),5],
    ['veyra_p_broken','friendly_smile','Finally, a different result. I was running out of ink.','סוף סוף תוצאה אחרת. כבר נגמרה לי הדיו.',c=>c.page('streak_broken'),6],
    ['veyra_p_curse','banter_explaining','We should talk about that Curse. Bring the card.','כדאי שנדבר על הקללה ההיא. להביא את הקלף.',c=>c.kinds.includes('haul')||c.kinds.includes('returned'),4],
    ['veyra_p_close','curious','Too close to mean anything. Again, please.','צמוד מכדי שזה יגיד משהו. שוב, בבקשה.',c=>c.margin<=3,4],
    ['veyra_p_lost','match_loss','I’ll find it. Whatever it was that you did.','אני אמצא את זה. מה שזה לא היה שעשיתם.',c=>c.won,1],
    ['veyra_p_won','amused','Don’t be discouraged. You were a very useful evening.','לא להתייאש. היה איתכם ערב מאוד מועיל.',c=>c.theirs,1]
  ],
  gorvan:[
    ['gorvan_p_first','sincere_nod','Your first victory. I shall remember it longer than you will.','הניצחון הראשון שלכם. אני אזכור אותו יותר זמן מכם.',c=>c.page('first_win'),6],
    ['gorvan_p_broken','sincere_nod','You see? Everything ends. Even me, apparently.','רואים? הכול נגמר. אפילו אני, כנראה.',c=>c.page('streak_broken'),6],
    ['gorvan_p_marathon','reminiscing','That took a while. I hope you will not grow old over it.','זה לקח זמן. אני מקווה שלא תזדקנו מזה.',c=>c.kinds.includes('marathon'),5],
    ['gorvan_p_close','impressed','Very nearly. Those are the ones that stay with me.','כמעט ממש. אלה המשחקים שנשארים איתי.',c=>c.margin<=3,4],
    ['gorvan_p_lost','pleasant','Well won. Do get home before the sun. I intend to.','ניצחון יפה. כדאי להגיע הביתה לפני הזריחה. אני מתכוון.',c=>c.won,1],
    ['gorvan_p_won','another','You were excellent company. The result was incidental.','הייתם חברה מצוינת. התוצאה הייתה משנית.',c=>c.theirs,1]
  ],
  bounty_hunter:[
    ['hunter_p_first','approval','First time. Don’t get comfortable.','פעם ראשונה. לא להתרגל.',c=>c.page('first_win'),5],
    ['hunter_p_broken','rare_amusement','About time.','היה כבר זמן.',c=>c.page('streak_broken'),6],
    ['hunter_p_revenge','dismissal','Found the pattern.','מצאתי את הדפוס.',c=>c.page('streak_ended'),6],
    ['hunter_p_close','doubtful','Close. I’ll think about that on the road.','צמוד. אחשוב על זה בדרך.',c=>c.margin<=3,4],
    ['hunter_p_lost','approval','You earned it.','הרווחתם את זה ביושר.',c=>c.won,1],
    ['hunter_p_won','neutral','Same time, if I’m in town.','באותה השעה, אם אהיה בעיר.',c=>c.theirs,1]
  ]
});

/* ───────────── The line on the home screen ───────────── */
export const HOME_LINES=Object.freeze({
  bramm:[['Bramm is telling people it was the chair.','בראם מספר לאנשים שזה היה בגלל הכיסא.',c=>c.p.streak>=3,3],['Bramm wants a rematch. He says he doesn’t.','בראם רוצה משחק חוזר. הוא אומר שלא.',won,2],['Bramm is telling the story again. You lose in it.','בראם שוב מספר את הסיפור. אתם מפסידים בו.',lost,2],['Bramm has been asking where you went.','בראם שאל לאן נעלמתם.',c=>c.days>=7,3]],
  edrin:[['Edrin has your seat warm. He’s in it.','אדרין מחמם לכם את הכיסא. הוא יושב עליו.',c=>c.days>=7,3],['Edrin thinks he beat you. He’s checking.','אדרין חושב שהוא ניצח אתכם. הוא בודק.',lost,2],['Edrin waves. He may be looking for the waiter.','אדרין מנופף. אולי הוא מחפש את המלצר.',any,1]],
  ragna:[['Ragna has raised the stakes. Twice.','ראגנה העלתה את ההימור. פעמיים.',won,2],['Ragna nods at the empty chair.','ראגנה מהנהנת לעבר הכיסא הריק.',any,1],['Ragna is shouting at someone who isn’t you. She’d prefer you.','ראגנה צועקת על מישהו אחר. היא מעדיפה אתכם.',c=>c.days>=7,3]],
  kesh:[['Kesh left a chair out before you came in.','קֶשׁ הוציא לכם כיסא עוד לפני שנכנסתם.',any,1],['Kesh turns the stone over when he sees you.','קֶשׁ הופך את האבן כשהוא רואה אתכם.',won,2],['Kesh looks up. “The fire asked about you.”','קֶשׁ מרים מבט. ״האש שאלה עליכם.״',c=>c.days>=7,3]],
  veyra:[['Veyra has a page open. It’s about you.','לויירה יש דף פתוח. הוא עליכם.',any,1],['Veyra wants to check one thing. Just one.','ויירה רוצה לבדוק דבר אחד. רק אחד.',won,2],['Veyra kept a gap in her notes for you.','ויירה השאירה לכם מקום ריק ברשימות.',c=>c.days>=7,3]],
  gorvan:[['Gorvan has already ordered. For one. And a chair.','גורבן כבר הזמין. לאחד. וכיסא.',any,1],['Gorvan raises a glass to your last win.','גורבן מרים כוס לכבוד הניצחון האחרון שלכם.',won,2],['Gorvan waits. He is very good at it.','גורבן מחכה. הוא טוב בזה מאוד.',c=>c.days>=7,3]],
  bounty_hunter:[['The Bounty Hunter saw you before you saw him.','צייד הראשים ראה אתכם קודם.',any,1],['The Bounty Hunter is facing the door.','צייד הראשים יושב מול הדלת.',c=>c.days>=7,3],['The Bounty Hunter has moved one chair. Yours.','צייד הראשים הזיז כיסא אחד. את שלכם.',won,2]]
});

/* ───────────── Where you stand, in the house's words ───────────── */
const B=(en,he)=>Object.freeze({en,he});
export const BOND_WORDS=Object.freeze({
  bramm:{met:B('Hasn’t decided whether you’re a threat','עוד לא החליט אם אתם איום'),known:B('Shouts your order for you','צועק בשבילכם את ההזמנה'),company:B('Saves you the wobbly chair','שומר לכם את הכיסא המתנדנד'),rival:B('Keeps the score. Out loud.','סופר את הניצחונות. בקול.'),trouble:B('Says it’s the chair','טוען שזה בגלל הכיסא'),prey:B('Calls you his favourite opponent','קורא לכם היריבים האהובים עליו')},
  edrin:{met:B('Thinks you might work here','חושב שאולי אתם עובדים כאן'),known:B('Remembers your face, mostly','זוכר את הפנים שלכם, בערך'),company:B('Has got used to you','כבר התרגל אליכם'),rival:B('Nearly concentrates when you sit down','כמעט מתרכז כשאתם מתיישבים'),trouble:B('Puts his drink down when you arrive','מניח את המשקה כשאתם מגיעים'),prey:B('Feels rather bad about it','לא כל כך נעים לו')},
  ragna:{met:B('Wants to see you lose once, properly','רוצה לראות אתכם מפסידים פעם אחת כמו שצריך'),known:B('Makes room on the bench','מפנה לכם מקום על הספסל'),company:B('Shouts at you like family','צועקת עליכם כמו על משפחה'),rival:B('Sleeps badly before your games. Loves it.','ישנה רע לפני המשחקים שלכם. ומאושרת.'),trouble:B('Has doubled the wager against you','הכפילה את ההימור נגדכם'),prey:B('Waits for the day you hit back','מחכה ליום שתחזירו לה')},
  kesh:{met:B('Is still reading you','עדיין קורא אתכם'),known:B('Leaves a chair out','משאיר לכם כיסא'),company:B('Walks the same road as you','הולך איתכם באותה הדרך'),rival:B('Finds no sign that settles it','לא מוצא סימן שיכריע'),trouble:B('Has stopped trusting the stone about you','הפסיק לסמוך על האבן בכל מה שנוגע לכם'),prey:B('Wonders why you walk into the wind','תוהה למה אתם הולכים נגד הרוח')},
  veyra:{met:B('Has started a page about you','פתחה עליכם דף'),known:B('Has turned that page over','כבר הפכה את הדף'),company:B('Needs a second notebook','צריכה מחברת נוספת'),rival:B('Calls the results “beautifully unclear”','מגדירה את התוצאות ״לא ברורות להפליא״'),trouble:B('Is sure it’s a charm','בטוחה שזה קמע'),prey:B('Finds you reassuringly consistent','מוצאת אתכם עקביים באופן מרגיע')},
  gorvan:{met:B('Rose when you sat down','קם כשהתיישבתם'),known:B('Remembers what you drink','זוכר מה אתם שותים'),company:B('Asked them not to move your chair','ביקש שלא יזיזו לכם את הכיסא'),rival:B('Had forgotten what an equal was like','כבר שכח איך זה לשחק מול שווים'),trouble:B('Has mentioned a statue','הזכיר משהו על פסל'),prey:B('Admires your persistence','מעריץ את ההתמדה שלכם')},
  bounty_hunter:{met:B('Knows where you sit','יודע איפה אתם יושבים'),known:B('Nodded once','הנהן פעם אחת'),company:B('Sits with his back to you. That’s trust.','יושב עם הגב אליכם. זה אמון.'),rival:B('Doesn’t like even','לא אוהב תיקו'),trouble:B('Is looking for the pattern','מחפש את הדפוס'),prey:B('Won’t let you win one. Told you so.','לא ייתן לכם לנצח. הוא אמר.')}
});
export const PLAIN_BOND=Object.freeze({met:B('Knows your face','מכיר את הפנים שלכם'),known:B('Knows your game','מכיר את המשחק שלכם'),company:B('Expects you','מצפה לכם'),rival:B('Counts the games','סופר את המשחקים'),trouble:B('Would rather you lost','היה מעדיף שתפסידו'),prey:B('Likes it when you sit down','נהנה כשאתם מתיישבים')});

/* ───────────── What they left with you ───────────── */
export const KEEPSAKES=Object.freeze({
  bramm:{art:'gambling/carved-betting-token.webp',name:B('Bramm’s lucky token','אסימון המזל של בראם'),why:B('“Take it. It clearly doesn’t work.”','״קחו. ברור שהוא לא עובד.״')},
  edrin:{art:'drinks/wooden-tankard.webp',name:B('Edrin’s mug','הכוס של אדרין'),why:B('“Hold this a moment.” That was some time ago.','״תחזיקו רגע.״ זה היה לפני די הרבה זמן.')},
  ragna:{art:'personal/coin-purse.webp',name:B('Ragna’s purse','הארנק של ראגנה'),why:B('“Half of it’s yours. It was that close.”','״חצי שלכם. זה היה עד כדי כך צמוד.״')},
  kesh:{art:'mystical/carved-rune-token.webp',name:B('A stone from Kesh','אבן מקֶשׁ'),why:B('“It was wrong about you. Keep it.”','״היא טעתה לגביכם. שתישאר אצלכם.״')},
  veyra:{art:'mystical/small-amulet.webp',name:B('Veyra’s charm','הקמע של ויירה'),why:B('“Against Curses. Probably. Tell me if it works.”','״נגד קללות. כנראה. ספרו לי אם זה עובד.״')},
  gorvan:{art:'personal/worn-metal-ring.webp',name:B('Gorvan’s ring','הטבעת של גורבן'),why:B('“It belonged to a duke. He has no use for it now.”','״הייתה של דוכס. הוא כבר לא צריך אותה.״')},
  bounty_hunter:{art:'personal/iron-key.webp',name:B('The Bounty Hunter’s key','המפתח של צייד הראשים'),why:B('“Don’t ask what it opens.”','״לא לשאול מה הוא פותח.״')}
});

/* ───────────── Conversations ─────────────
   Two or three guests, because of something that really happened: between them on other
   evenings, or between one of them and you. [speaker, face, English, Hebrew, pause]. */
export const SCENES=Object.freeze([
  {id:'s_bramm_edrin_heard',cast:['bramm','edrin'],when:c=>c.beat('bramm'),lines:[['edrin','mildly_impressed','So this is the one who beat you, Bramm?','אז אלה שניצחו אותך, בראם?'],['bramm','15_defensive_excuse','I was TESTING them.','אני בחנתי אותם!',500],['edrin','approving','Ah. And they passed.','אה. והם עברו.',900]]},
  {id:'s_bramm_ragna_let',cast:['bramm','ragna'],when:c=>c.beat('bramm'),lines:[['bramm','12_mock_generous','I let them win the other day. Out of kindness.','נתתי להם לנצח לא מזמן. מתוך רוחב לב.'],['ragna','judging_wager','You cried.','בכית.',700],['bramm','33_muttering','It was the onions.','זה היה הבצל.',900]]},
  {id:'s_ragna_gorvan_beaten',cast:['ragna','gorvan'],when:c=>c.beat('ragna'),lines:[['gorvan','curious','I hear our friend here defeated you.','שמעתי שהחברים שלנו כאן ניצחו אותך.'],['ragna','enjoying_challenge','YES! It was GREAT!','כן! היה אדיר!',400],['gorvan','dry_amusement','I do envy how you lose.','אני מקנא באיך שאת מפסידה.',900]]},
  {id:'s_veyra_kesh_study',cast:['veyra','kesh'],when:c=>c.habit.favourite&&{colour:c.habit.favourite},lines:[['veyra','banter_explaining','They’ll call {colour}. Watch.','הם יבחרו {colour}. תראה.'],['kesh','dry_amusement','Now they will not.','עכשיו כבר לא.',900],['veyra','frustrated','You spoiled it.','קלקלת.',700]]},
  {id:'s_hunter_bramm_price',cast:['bounty_hunter','bramm'],when:c=>c.of('bramm').streak>=2,lines:[['bramm','33_muttering','How much to make them lose?','כמה יעלה לגרום להם להפסיד?'],['bounty_hunter','neutral','More than you have.','יותר ממה שיש לך.',900],['bramm','16_rules_lawyer','You don’t know what I have!','אתה לא יודע מה יש לי!',400],['bounty_hunter','hand_glance','Two coins. A button.','שני מטבעות. וכפתור.',1000]]},
  {id:'s_edrin_kesh_company',cast:['edrin','kesh'],when:c=>c.of('edrin').sat+c.of('edrin').played>=4,lines:[['edrin','idle_distracted','They’re here a lot, aren’t they?','הם פה הרבה, לא?'],['kesh','dry_amusement','So are you.','גם אתה.',800],['edrin','casual_acceptance','I can’t find the door.','אני לא מוצא את הדלת.',900]]},
  {id:'s_gorvan_veyra_streak',cast:['gorvan','veyra'],when:c=>c.of('gorvan').streak>=2||c.of('veyra').streak>=2,lines:[['veyra','curious','Did they beat you as well?','גם אותך הם ניצחו?'],['gorvan','sincere_nod','More than once.','יותר מפעם אחת.',800],['veyra','approving','Good. It isn’t me, then.','יופי. אז זה לא אני.',700]],also:c=>c.of('gorvan').streak>=2},
  {id:'s_bramm_gorvan_prey',cast:['bramm','gorvan'],when:c=>c.of('bramm').streak<=-2,lines:[['bramm','23_gloating','I’ve beaten this one so many times I’ve lost count.','ניצחתי אותם כל כך הרבה פעמים שכבר הפסקתי לספור.'],['gorvan','curious','How high can you count?','עד כמה אתה יודע לספור?',900],['bramm','15_defensive_excuse','…That’s not the point.','…זה לא העניין.',800]]},
  // Grudges between the guests themselves, from blows that really landed on other evenings.
  {id:'s_ragna_bramm_debt',cast:['ragna','bramm'],when:c=>c.owes('bramm','ragna'),lines:[['bramm','12_mock_generous','Still sore about the other night, Ragna?','עוד כואב לך מהערב ההוא, ראגנה?'],['ragna','judging_wager','I’m not sore. I’m counting.','לא כואב לי. אני סופרת.',700],['bramm','35_drinking_nervous','Counting what?','סופרת מה?',800],['ragna','finish_strong','Down.','אחורה.',900]]},
  {id:'s_bramm_ragna_debt',cast:['ragna','bramm'],when:c=>c.owes('ragna','bramm'),lines:[['bramm','32_angry_at_spectators','She keeps cursing me! Every night! Is nobody else here?','היא מקללת אותי כל הזמן! כל ערב! אין פה עוד אנשים?'],['ragna','round_win_too_easy','You make the best noise.','אתה עושה את הרעש הכי טוב.',700]]},
  {id:'s_edrin_ragna_debt',cast:['edrin','ragna'],when:c=>c.owes('edrin','ragna'),lines:[['ragna','judging_wager','You cursed me last time, old man.','קיללת אותי בפעם הקודמת, זקן.'],['edrin','oh_dear','Did I? Was it nice?','באמת? היה נחמד?',800],['ragna','calm_after_outburst','…It was a good one.','…הייתה טובה.',900]]},
  {id:'s_veyra_bramm_debt',cast:['veyra','bramm'],when:c=>c.owes('veyra','bramm'),lines:[['bramm','15_defensive_excuse','She’s cursed me so often I’ve got a rash.','היא קיללה אותי כל כך הרבה שיש לי פריחה.'],['veyra','observing','That’s not from the cards.','זה לא מהקלפים.',900],['bramm','20_one_card_panic','What’s it FROM?!','אז ממה זה?!',500]]},
  {id:'s_gorvan_ragna_debt',cast:['gorvan','ragna'],when:c=>c.owes('ragna','gorvan'),lines:[['gorvan','formal','You have cursed me rather often lately.','קיללת אותי לא מעט לאחרונה.'],['ragna','keep_up','You never shout. It bothers me.','אתה אף פעם לא צועק. זה מפריע לי.',700],['gorvan','neutral','Ouch.','איי.',1200],['ragna','calm_after_outburst','Thank you.','תודה.',700]]},
  {id:'s_hunter_veyra_debt',cast:['bounty_hunter','veyra'],when:c=>c.owes('bounty_hunter','veyra'),lines:[['veyra','silent_doubt','You always send them to me. Why me?','אתה תמיד שולח אותן אליי. למה אליי?'],['bounty_hunter','neutral','You sat next to me.','ישבת אחריי.',900],['veyra','banter_dry','That’s… very sensible.','זה… מאוד הגיוני.',800]]},
  {id:'s_kesh_bramm_debt',cast:['kesh','bramm'],when:c=>c.owes('kesh','bramm'),lines:[['bramm','06_mocking_disbelief','Did your stone tell you to curse me?','האבן שלך אמרה לך לקלל אותי?'],['kesh','dry_amusement','No. I asked it not to mention it.','לא. ביקשתי ממנה לא להזכיר את זה.',900]]},
  {id:'s_gorvan_edrin_old',cast:['gorvan','edrin'],when:c=>c.nights('gorvan','edrin')>=2,lines:[['edrin','casual_acceptance','We’ve played before, you and I.','כבר שיחקנו, אתה ואני.'],['gorvan','pleasant','Several times.','כמה פעמים.',700],['edrin','idle_distracted','Did I win?','ניצחתי?',800],['gorvan','dry_amusement','You asked me that as well.','גם את זה שאלת.',900]]},
  {id:'s_kesh_hunter_quiet',cast:['kesh','bounty_hunter'],when:c=>c.nights('kesh','bounty_hunter')>=2,lines:[['kesh','watching_fire','You never speak, and I always know what you mean.','אתה אף פעם לא מדבר, ואני תמיד מבין אותך.'],['bounty_hunter','neutral','What do I mean?','אז מה אני אומר?',1100],['kesh','close_observation','That you want me to stop.','שאתה רוצה שאפסיק.',900],['bounty_hunter','approval','Good.','יפה.',900]]},
  {id:'s_ragna_veyra_old',cast:['ragna','veyra'],when:c=>c.nights('ragna','veyra')>=2,lines:[['ragna','commanding_start','You’re still writing about us?','את עדיין כותבת עלינו?'],['veyra','amused','You’re chapter four.','את פרק ארבע.',800],['ragna','judging_wager','Who’s chapter ONE?','מי פרק אחד?!',600]]},
  // About you, when the table already knows you.
  {id:'s_champion',cast:['edrin','ragna'],when:c=>c.tavernWon&&c.lastTavernWon,lines:[['ragna','commanding_start','Champion’s here. Sit straight, everyone.','האלופים הגיעו. כולם לשבת ישר.'],['edrin','looking_for_drink','Does the champion have my drink?','אולי המשקה שלי אצל האלופים?',900]]},
  {id:'s_champion_bramm',cast:['bramm','bounty_hunter'],when:c=>c.tavernWon&&c.lastTavernWon,lines:[['bramm','09_irritated_lucky','One evening. They won ONE evening.','ערב אחד. הם ניצחו ערב אחד.'],['bounty_hunter','neutral','That’s one more than you.','אחד יותר ממך.',1000]],also:c=>c.tavernWins===1&&!c.of('bramm').titles},
  {id:'s_away',cast:['gorvan','bramm'],when:c=>c.days>=7,lines:[['bramm','02_intro_boast','Look who remembered where the door is!','תראו מי נזכר איפה הדלת!'],['gorvan','pleasant','We are glad you came. He asked after you daily.','טוב שבאתם. הוא שאל עליכם כל יום.',900],['bramm','13_dont_say_anything','I did NOT.','ממש לא!',400]]},
  {id:'s_away_kesh',cast:['kesh','ragna'],when:c=>c.days>=7,lines:[['kesh','expected_result','You have been missed.','התגעגעו אליכם.'],['ragna','impatient_focus','Who said that? I didn’t say that.','מי אמר? אני לא אמרתי.',600],['kesh','dry_amusement','No. You said it to the wall.','לא. אמרת את זה לקיר.',900]]},
  {id:'s_slow',cast:['ragna','gorvan'],when:c=>c.habit.slow,lines:[['ragna','impatient_focus','This one THINKS. I’ve seen it.','אלה חושבים. אני ראיתי.'],['gorvan','approval','How wonderful.','כמה נפלא.',800]]},
  {id:'s_late',cast:['edrin','gorvan'],when:late,lines:[['edrin','idle_distracted','What time is it?','מה השעה?'],['gorvan','pleasant','Early.','מוקדם.',1000],['edrin','casual_acceptance','Oh, good.','אה, יופי.',700]]},
  {id:'s_kings',cast:['veyra','bounty_hunter'],when:c=>c.habit.hoardsKings,lines:[['veyra','observing','They’re holding a King.','יש להם מלך ביד.'],['bounty_hunter','neutral','Can you see it?','את רואה אותו?',900],['veyra','banter_correction','No. They just usually are.','לא. פשוט בדרך כלל יש.',800]]}
]);
