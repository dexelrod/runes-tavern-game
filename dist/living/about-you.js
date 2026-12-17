// What they say to each other about you. Two regulars, while you sit there and listen.
//
// The rules these were written under:
//   • every one stands behind something that really happened: a result, a habit, a drink, an absence,
//     or an answer you gave somebody in conversation (c.said, c.told);
//   • an answer travels only if whoever heard it would repeat it. Nothing told in confidence is here:
//     not the gate, the contract, the letter, the last match with Tobb, or what Edrin knows;
//   • the name is there because they are talking about somebody, not to show that they know it. Where
//     “you” or a nickname does the work, there is no name at all.
//
// `w` marks a conversation about you (one a match at most). `once` is for an answer of yours: it gets round one
// time and is never brought up this way again (it is kept in `told`). The rest is as in lines.js: [speaker, face,
// English, Hebrew, pause]. Hebrew about a third person has to choose a gender, so the neutral wording goes round
// it (הניצחון של, לפי, מ־), and address-lines.js has the natural sentence for a man and for a woman.
const you=c=>!!c.you,duel=(last,key)=>last?.mode==='duel'&&!!last[key],beat=(c,id)=>duel(c.of(id).last,'won'),lostTo=(c,id)=>duel(c.of(id).last,'theirs');
const VOICED=['bramm','edrin','ragna','kesh','veyra','gorvan','bounty_hunter'];
const said=(key,value,more=()=>true)=>c=>you(c)&&c.said(key,value)&&more(c);

/* ───────────── What you did ───────────── */
const HISTORY=[
  {id:'s_a_run',cast:['ragna','bramm'],when:c=>you(c)&&c.of('bramm').streak>=3,lines:[
    ['ragna','enjoying_challenge','You told me {you}’s winning run was over.','אמרת לי שהרצף של {you} נגמר.'],
    ['bramm','15_defensive_excuse','It is. It’s nearly over.','הוא נגמר. כמעט נגמר.',500],
    ['ragna','more_like_it','You said that last time.','אמרת את זה גם בפעם הקודמת.',700],
    ['bramm','16_rules_lawyer','And last time I was nearly right.','וגם אז כמעט צדקתי.',600]]},
  {id:'s_a_light',cast:['bramm','edrin'],when:c=>you(c)&&beat(c,'bramm'),lines:[
    ['bramm','16_rules_lawyer','{you} only won because the light was in my eyes.','הניצחון של {you} היה רק כי האור סנוור אותי.'],
    ['edrin','idle_distracted','Weren’t you facing the wall?','לא ישבת עם הפנים לקיר?',900],
    ['bramm','15_defensive_excuse','Exactly. Terrible light.','בדיוק. אור נוראי.',600]]},
  {id:'s_a_twice',cast:['edrin','bramm'],when:c=>you(c)&&beat(c,'edrin'),lines:[
    ['bramm','11_showing_off','I hear you lost to {you}.','שמעתי שהפסדת ל־{you}.'],
    ['edrin','surprised','Did I tell you that?','אני סיפרתי לך את זה?',700],
    ['bramm','05_impatient','Twice.','פעמיים.',500],
    ['edrin','match_loss_content','Then it must have been a very good game.','אז זה בטח היה משחק טוב מאוד.',800]]},
  {id:'s_a_pattern',cast:['veyra','bramm'],when:c=>you(c)&&beat(c,'bramm')&&VOICED.filter(id=>beat(c,id)).length>=3,lines:[
    ['veyra','banter_explaining','I compared everyone’s last game against {you}. I thought there might be a pattern.','השוויתי את המשחקים האחרונים של כולם מול {you}. חשבתי שאולי יש שם דפוס.'],
    ['bramm','16_rules_lawyer','There is. We all played badly.','יש. כולנו שיחקנו גרוע.',700],
    ['veyra','banter_dry','That isn’t a pattern, Bramm. That’s an excuse.','זה לא דפוס, בראם. זה תירוץ.',800]]},
  {id:'s_a_returns',cast:['veyra','bramm'],when:c=>you(c)&&c.habit.returns,lines:[
    ['veyra','banter_correction','Don’t send a Curse to {you} unless you want it back.','אל תשלח קללה ל־{you}, אלא אם אתה רוצה אותה בחזרה.'],
    ['bramm','05_impatient','I know that.','אני יודע.',500],
    ['veyra','banter_dry','You always know it.','אתה תמיד יודע.',700],
    ['bramm','33_muttering','Yes. And then I get excited.','כן. ואז אני מתלהב.',800]]},
  {id:'s_a_ask',cast:['bramm','ragna'],when:c=>you(c)&&lostTo(c,'bramm'),lines:[
    ['bramm','23_gloating','Go on, Ragna. Ask {you} who won last time.','קדימה, ראגנה. תשאלי את {you} מי ניצח בפעם הקודמת.'],
    ['ragna','eyes_on_table','You did.','אתה.',600],
    ['bramm','30_defeated_sulk','I wanted to hear it from {you}.','רציתי לשמוע את זה מ־{you}.',600],
    ['ragna','more_like_it','We’ve all heard it from you.','ממך כולנו כבר שמענו.',700]]},
  {id:'s_a_even',cast:['gorvan','bramm'],when:c=>you(c)&&c.of('bramm').played>=4&&Math.abs(c.of('bramm').won*2-c.of('bramm').played)<=1,lines:[
    ['gorvan','curious','How do you and {you} stand, Bramm?','מה המצב בינך לבין {you}, בראם?'],
    ['bramm','16_rules_lawyer','About even. I’ve counted it several ways.','בערך שקול. ספרתי בכמה דרכים.',600],
    ['gorvan','dry_amusement','And in which of them are you ahead?','ובאיזו מהן אתה מוביל?',900],
    ['bramm','33_muttering','I’m still looking.','אני עוד מחפש.',800]]},
  {id:'s_a_comeback',cast:['ragna','bounty_hunter'],when:c=>you(c)&&c.page('comeback_won'),lines:[
    ['ragna','match_loss_energized','Did you hear about {you}’s comeback?','שמעת על המהפך של {you}?'],
    ['bounty_hunter','neutral','Twice.','פעמיים.',900],
    ['ragna','judging_wager','From me?','ממני?',600],
    ['bounty_hunter','rare_amusement','Both times.','בשתי הפעמים.',900]]},
  {id:'s_a_witness',cast:['veyra','bramm'],when:c=>you(c)&&beat(c,'bramm')&&c.of('bramm').last.margin<=3,lines:[
    ['bramm','15_defensive_excuse','I very nearly won that one.','במשחק ההוא כמעט ניצחתי.'],
    ['veyra','curious','Shall we ask {you}?','שנשאל את {you}?',700],
    ['bramm','16_rules_lawyer','No. We were playing each other. It’s not a fair person to ask.','לא. שיחקנו זה מול זה. זה לא מקור אמין.',600],
    ['veyra','banter_dry','It’s the only other person who was there.','זה המקור היחיד חוץ ממך.',800]]},
  {id:'s_a_rounds',cast:['bramm','ragna'],when:c=>you(c)&&c.drinks>=6,lines:[
    ['bramm','12_mock_generous','Everyone likes {you} now.','כולם אוהבים את {you} עכשיו.'],
    ['ragna','default_focused','People like whoever’s buying the drinks.','אנשים אוהבים את מי שמזמין.',700],
    ['bramm','16_rules_lawyer','I liked {you} before that.','אני אהבתי את {you} עוד קודם.',600],
    ['ragna','judging_wager','Since when?','ממתי?',600],
    ['bramm','34_drinking_relaxed','Since the second drink.','מהמשקה השני.',900]]},
  {id:'s_a_glasses',cast:['gorvan','kesh'],when:c=>you(c)&&c.of('gorvan').drinks?.n>=3,lines:[
    ['gorvan','sincere_nod','I have lost count of the glasses {you} has sent me.','כבר איבדתי את הספירה של הכוסות שקיבלתי מ־{you}.'],
    ['kesh','dry_amusement','Then you are better off than Bramm. He counts his.','אז מצבך טוב מהמצב של בראם. הוא סופר.',900]]},
  {id:'s_a_listens',cast:['veyra','bounty_hunter'],when:c=>you(c)&&c.rep==='ear'&&c.told('hunter_s3'),lines:[
    ['veyra','observing','People tell {you} things.','אנשים מספרים ל־{you} דברים.'],
    ['bounty_hunter','neutral','I’ve noticed.','שמתי לב.',900],
    ['veyra','curious','Have you?','גם אתה?',700],
    ['bounty_hunter','firm_stop','No.','לא.',300],
    ['veyra','banter_dry','That was very quick.','זה היה מהר מאוד.',800]]},
  // Nobody needs a name here.
  {id:'s_a_problem',cast:['ragna','bramm'],when:c=>c.rep==='problem',lines:[
    ['ragna','enjoying_challenge','Somebody asked me which one is Bramm’s Problem.','שאלו אותי מי כאן ״הבעיה של בראם״.'],
    ['bramm','05_impatient','And what did you say?','ומה אמרת?',500],
    ['ragna','more_like_it','Nothing. I pointed.','כלום. הצבעתי.',700],
    ['bramm','33_muttering','Stop pointing.','תפסיקי להצביע.',700]]},
  {id:'s_a_didnt_ask',cast:['bramm','edrin'],when:c=>c.days>=7,lines:[
    ['bramm','13_dont_say_anything','I didn’t ask where you were.','לא שאלתי איפה היית.'],
    ['edrin','casual_acceptance','He did. Most evenings.','דווקא שאל. כמעט כל ערב.',700],
    ['bramm','16_rules_lawyer','I asked if anybody knew. That’s different.','שאלתי אם מישהו יודע. זה לא אותו דבר.',600]]},
  {id:'s_a_our_friend',cast:['gorvan','veyra'],when:c=>beat(c,'gorvan')&&beat(c,'veyra'),lines:[
    ['gorvan','curious','You lost last time as well, I believe. To the same person.','נדמה לי שגם את הפסדת בפעם הקודמת. ועוד לאותו אדם.'],
    ['veyra','silent_doubt','Yes. I’d rather not discuss it in front of them.','כן. אני מעדיפה לא לדבר על זה כשכולם שומעים.',800],
    ['gorvan','dry_amusement','I thought it might encourage you. I did worse.','חשבתי שזה יעודד אותך. אצלי זה היה גרוע יותר.',900]],also:c=>c.of('gorvan').last.margin>c.of('veyra').last.margin}
];

/* ───────────── What you said ───────────── */
const ANSWERS=[
  // Bramm, after you beat him.
  {id:'s_w_next_time',cast:['bramm','edrin'],when:said('beat','kind'),lines:[
    ['bramm','33_muttering','{you} told me I’d win next time.','לפי {you}, בפעם הבאה אני מנצח.'],
    ['edrin','approving','That was nice.','זה יפה.',700],
    ['bramm','35_drinking_nervous','I know. I’m trying to work out what’s behind it.','אני יודע. אני מנסה להבין מה עומד מאחורי זה.',700],
    ['edrin','casual_acceptance','Manners, I think.','נימוס, נדמה לי.',900]]},
  {id:'s_w_earned',cast:['bramm','ragna'],when:said('beat','proud'),lines:[
    ['bramm','29_defeated_disbelief','{you} told me to my face that the win was earned.','שמעתי מ־{you}, ישר בפנים: ״הניצחון הזה מגיע לי.״'],
    ['ragna','more_like_it','Good!','יופי!',400],
    ['bramm','04_smug_challenge','That’s what I said.','גם אני אמרתי ככה.',600],
    ['ragna','judging_wager','And what did you think?','ומה חשבת?',700],
    ['bramm','33_muttering','The same. It was awful.','אותו דבר. זה היה נורא.',900]]},
  {id:'s_w_luck',cast:['bramm','veyra'],when:said('beat','modest'),lines:[
    ['bramm','32_angry_at_spectators','{you} says beating me was luck.','לפי {you}, הניצחון מולי היה מזל.'],
    ['veyra','curious','Then perhaps it was.','אז אולי זה היה מזל.',600],
    ['bramm','29_defeated_disbelief','Never! Nobody’s that lucky.','בחיים לא! לאף אחד אין כל כך הרבה מזל.',400],
    ['veyra','amused','So it was a better game than yours.','אז זה היה משחק טוב יותר משלך.',800],
    ['bramm','33_muttering','…You tricked me.','…הכשלת אותי.',900]]},
  {id:'s_w_chair',cast:['bramm','ragna'],when:said('chair','offer'),lines:[
    ['ragna','default_focused','I hear {you} offered to mend your chair.','שמעתי שקיבלת הצעה מ־{you} לתקן את הכיסא.'],
    ['bramm','29_defeated_disbelief','Who told you that?','מי סיפר לך?',500],
    ['ragna','more_like_it','You did. I was on the stairs, and I still heard it.','אתה. הייתי במדרגות, ושמעתי גם משם.',700],
    ['bramm','16_rules_lawyer','It doesn’t need mending. It needs understanding.','לא צריך לתקן אותו. צריך להבין אותו.',800]]},
  {id:'s_w_means_it',cast:['gorvan','bramm'],when:said('manners','means',c=>!c.told('bramm_h_manners')&&!c.told('gorvan_h_manners')),lines:[
    ['bramm','35_drinking_nervous','{you} says you mean it. When you tell me I played well.','לפי {you}, אתה באמת מתכוון לזה. כשאתה אומר לי ששיחקתי יפה.'],
    ['gorvan','sincere_nod','I do.','נכון.',900],
    ['bramm','16_rules_lawyer','Every time?','כל פעם?',600],
    ['gorvan','dry_amusement','Nearly.','כמעט.',1000]]},
  {id:'s_w_seat',cast:['bramm','ragna'],when:c=>you(c)&&c.told('bramm_s6'),lines:[
    ['ragna','judging_wager','{you} gets to sit in that chair. I’m not even allowed to move it.','ל־{you} מותר לשבת על הכיסא הזה. לי אסור אפילו להזיז אותו.'],
    ['bramm','15_defensive_excuse','You’d break it.','את תשברי אותו.',500],
    ['ragna','eyes_on_table','I’m careful with chairs.','אני נזהרת עם כיסאות.',700],
    ['bramm','06_mocking_disbelief','You’re not careful with anything.','את לא נזהרת עם כלום.',600]]},
  // Ragna.
  {id:'s_w_explains',cast:['ragna','gorvan'],when:said('home','loud'),lines:[
    ['ragna','enjoying_challenge','{you} says Stennhall explains a lot about me.','לפי {you}, סטנהול מסבירה עליי הרבה.'],
    ['gorvan','attentive','It does.','זה נכון.',700],
    ['ragna','match_loss_energized','That’s what I said!','גם אני אמרתי!',400],
    ['gorvan','dry_amusement','I know. I was outside.','אני יודע. הייתי בחוץ.',1000]]},
  {id:'s_w_everything',cast:['ragna','gorvan'],when:said('river','all'),lines:[
    ['ragna','focus_self','{you} worked out why I always bet everything.','אצל {you} לא לקח הרבה זמן להבין למה אני תמיד שמה הכול.'],
    ['gorvan','curious','And what will you do about it?','ומה בכוונתך לעשות עם זה?',900],
    ['ragna','judging_wager','Bet more.','להמר על יותר.',600],
    ['gorvan','title_resigned','Naturally.','כמובן.',1000]]},
  {id:'s_w_known',cast:['ragna','kesh'],when:said('river','kind'),lines:[
    ['ragna','focus_self','I told {you} it doesn’t help, being told I couldn’t have known.','אמרתי ל־{you} שזה לא עוזר, לשמוע שלא יכולתי לדעת.'],
    ['kesh','close_observation','And does it?','וזה עוזר?',900],
    ['ragna','recovering_focus','A bit. Later on.','קצת. אחר כך.',1000],
    ['kesh','match_loss_knowing_smile','It is usually later on.','בדרך כלל זה אחר כך.',900]]},
  {id:'s_w_horn',cast:['ragna','bramm'],when:said('horn','won'),lines:[
    ['ragna','round_win','{you} says I’ve already won the horn.','לפי {you}, כבר זכיתי בקרן.'],
    ['bramm','29_defeated_disbelief','When? Who did you play?','מתי? מול מי שיחקת?',400],
    ['ragna','more_like_it','Nobody. That’s the good part.','מול אף אחד. זה החלק הטוב.',800],
    ['bramm','05_impatient','You can win things like that?','אפשר לנצח ככה?',900]]},
  {id:'s_w_teacher',cast:['ragna','bramm'],when:said('learned','ragna'),lines:[
    ['ragna','enjoying_challenge','{you} says it all comes from playing me.','לפי {you}, לשחק ככה לומדים רק מולי.'],
    ['bramm','16_rules_lawyer','What about everything I taught?','ומה עם כל מה שאני לימדתי?',500],
    ['ragna','judging_wager','Like what?','כמו מה?',600],
    ['bramm','33_muttering','…Confidence.','…ביטחון.',1000]]},
  // Kesh.
  {id:'s_w_stone',cast:['kesh','veyra'],when:said('stone','plain',c=>!c.told('kesh_h_stone')),lines:[
    ['kesh','turning_rune','{you} does not think my stone can tell the future.','לפי {you}, האבן שלי לא יודעת את העתיד.'],
    ['veyra','approving','Finally, some sense.','סוף סוף משהו הגיוני.',600],
    ['kesh','dry_amusement','I agreed.','הסכמתי.',900],
    ['veyra','frustrated','…That’s very annoying of you.','…זה ממש מעצבן מצידך.',800]]},
  {id:'s_w_angry',cast:['kesh','ragna'],when:said('left','angry',c=>c.told('kesh_left_back')),lines:[
    ['kesh','watching_fire','{you} was angry once, on my behalf. That my people had gone on without me.','שמעתי פעם כעס מ־{you}, בשבילי. על זה שבני עמי הלכו.'],
    ['ragna','round_loss_respect','Good. Somebody should be.','יופי. מישהו צריך לכעוס.',700],
    ['kesh','close_observation','I had not known that I wanted that.','לא ידעתי שרציתי בזה.',1000],
    ['ragna','more_like_it','Next time ask me. I’m always free.','בפעם הבאה תפנה אליי. אני תמיד פנויה.',800]]},
  {id:'s_w_under_table',cast:['kesh','edrin'],when:c=>you(c)&&c.told('kesh_s5'),lines:[
    ['edrin','idle_distracted','I hear there was something under my table.','שמעתי שהיה משהו מתחת לשולחן שלי.'],
    ['kesh','omen_realization','A mark, from my people. It was {you} who thought of looking there.','סימן, מבני עמי. הרעיון לחפש שם הגיע מ־{you}.',900],
    ['edrin','oh_dear','And I was sitting on it all this time?','ואני ישבתי עליו כל הזמן הזה?',700],
    ['kesh','dry_amusement','Next to it.','לידו.',900],
    ['edrin','sympathetic','You could have asked me to move, you know.','היית יכול לבקש ממני לזוז.',900]]},
  {id:'s_w_stay',cast:['kesh','edrin'],when:said('spring','stay'),lines:[
    ['kesh','match_loss_knowing_smile','{you} hopes my spring is a long time coming.','לפי {you}, האביב שלי לא צריך למהר.'],
    ['edrin','approving','So do I. You keep the draught off my back.','גם לדעתי. כשאתה יושב שם, אין לי רוח בגב.',900]]},
  {id:'s_w_go',cast:['kesh','bounty_hunter'],when:said('spring','go'),lines:[
    ['kesh','watching_fire','{you} says they are waiting for me.','לפי {you}, מחכים לי שם.'],
    ['bounty_hunter','neutral','Will you go?','תלך?',900],
    ['kesh','road_clear','In spring.','באביב.',800],
    ['bounty_hunter','rare_amusement','It was spring when you told me that.','היה אביב כשאמרת לי את זה.',1100]]},
  // Veyra.
  {id:'s_w_no_plan',cast:['veyra','gorvan'],when:said('plan','none'),lines:[
    ['veyra','frustrated','I asked {you} what the plan was. There wasn’t one.','שאלתי את {you} מה הייתה התוכנית. לא הייתה.'],
    ['gorvan','curious','And you lost?','והפסדת?',800],
    ['veyra','silent_doubt','I lost to no plan at all.','הפסדתי לשום תוכנית.',700],
    ['gorvan','reminiscing','I have seen armies do worse with one.','ראיתי צבאות שהצליחו פחות, ועם תוכנית.',1000]]},
  {id:'s_w_question',cast:['veyra','gorvan'],when:c=>you(c)&&c.said('ask','me')&&c.told('veyra_s6'),lines:[
    ['veyra','silent_thinking','You never told me how {you} asked you. About Underhay.','לא סיפרת לי איך זה היה, השיחה עם {you} על אנדרהיי.'],
    ['gorvan','attentive','One question, and no hints.','שאלה אחת, בלי רמזים.',900],
    ['veyra','friendly_smile','Good. That’s what I’d asked for.','יופי. ככה ביקשתי.',800],
    ['gorvan','sincere_nod','I thought it might be.','שיערתי.',1000]]},
  // Gorvan.
  {id:'s_w_just_gorvan',cast:['gorvan','ragna'],when:said('lord','kind'),lines:[
    ['gorvan','pleasant','To {you} I am just Gorvan.','בשביל {you} אני פשוט גורבן.'],
    ['ragna','match_loss_respect','To me too!','גם בשבילי!',400],
    ['gorvan','dry_amusement','To you I am a good many things.','בשבילך אני הרבה דברים.',900],
    ['ragna','more_like_it','All of them friendly.','כולם לטובה.',700]]},
  {id:'s_w_title',cast:['gorvan','bramm'],when:said('lord','tease'),lines:[
    ['gorvan','title_patient','{you} thinks the title suits me.','לפי {you}, התואר מתאים לי.'],
    ['bramm','16_rules_lawyer','It does. It’s the coat.','הוא באמת מתאים. זה המעיל.',500],
    ['gorvan','neutral','I could take off the coat.','אני יכול להוריד את המעיל.',900],
    ['bramm','05_impatient','Then it’s the way you’d take off the coat.','אז זאת הדרך שבה תוריד את המעיל.',700]]},
  {id:'s_w_door',cast:['gorvan','edrin'],when:said('door','noticed'),lines:[
    ['gorvan','reminiscing','{you} noticed that I always shut the door behind me.','רק בזכות {you} שמתי לב שאני תמיד סוגר אחריי את הדלת.'],
    ['edrin','surprised','That’s you? I’ve been thanking Hedda.','זה אתה? כל הזמן אני מודה להֶדָה.',900],
    ['gorvan','dry_amusement','Please do not stop. She will wonder why.','לא להפסיק, בבקשה. היא תתהה למה.',1000]]},
  // The Bounty Hunter does not say who he is talking about. Veyra does.
  {id:'s_w_helmet',cast:['bounty_hunter','veyra'],when:said('helmet','left'),lines:[
    ['veyra','curious','You talked to {you} about the helmet. You never talk to me about the helmet.','עם {you} דיברת על הקסדה. איתי אתה אף פעם לא מדבר על הקסדה.'],
    ['bounty_hunter','neutral','It was one question.','זאת הייתה שאלה אחת.',900],
    ['veyra','banter_correction','I only had one question.','גם לי הייתה רק שאלה אחת.',600],
    ['bounty_hunter','resigned','Every week.','כל שבוע.',1000]]},
  // Edrin, at the end of his story. Nobody asks him who it is for.
  {id:'s_w_mouthful',cast:['edrin','ragna'],when:said('last_drink','leave'),lines:[
    ['edrin','drinking','I leave one mouthful now. That was {you}’s idea.','אני משאיר עכשיו לגימה אחת. זה רעיון של {you}.'],
    ['ragna','default_focused','What for?','בשביל מה?',700],
    ['edrin','match_win_content','It’s for somebody.','בשביל מישהי.',1100],
    ['ragna','round_loss_respect','…Then nobody touches it.','…אז שאף אחד לא ייגע בה.',1100]]},
  {id:'s_w_empty_mug',cast:['edrin','bramm'],when:said('last_drink','finish'),lines:[
    ['bramm','29_defeated_disbelief','That mug’s empty. You never finish.','הכוס הזאת ריקה. אתה אף פעם לא גומר.'],
    ['edrin','match_loss_content','I did this time. {you} kept me company.','הפעם גמרתי. {you} ואני ישבנו ביחד.',900],
    ['bramm','35_drinking_nervous','Is something wrong?','קרה משהו?',700],
    ['edrin','approving','No. It was very nice.','לא. היה טעים מאוד.',1000]]}
];
export const ABOUT_YOU=Object.freeze([...HISTORY.map(item=>({...item,w:1})),...ANSWERS.map(item=>({...item,w:1,once:true}))]);
