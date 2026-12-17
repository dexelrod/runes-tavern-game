export const DUEL_REACTIONS=Object.freeze({drink:0,pleased:1,idle:2,annoyed:3,surprised:4});

export const DUEL_SHEETS=Object.freeze({a:'./assets/duel-opponents.png',b:'./assets/duel-opponents-2.webp'});
const opponent=(id,name,archetype,descriptor,row,props,aiStyle,cardPlayStyle,dialogue,{sheet='a',gender='m'}={})=>Object.freeze({
  id,name,archetype,descriptor,row,sheet,gender,props,aiStyle,cardPlayStyle,
  sprites:Object.freeze(Object.fromEntries(Object.entries(DUEL_REACTIONS).map(([state,column])=>[state,{row,column,sheet}]))),
  dialoguePools:Object.freeze(dialogue),reactionWeights:Object.freeze({pleased:.76,annoyed:.72,surprised:.54,drink:.24}),idleFrequency:36000+row*2400
});

export const DUEL_OPPONENTS=Object.freeze([
  opponent('ron','רון','bard','הפייטנית · שובבה ומשעשעת',0,{drink:'יין',snack:'אגוזים',token:'רצועה מעוטרת'},'playful','flick',{
    pleased:['את זה אהבתי.','זה הלך טוב.','עוד פעם?'],annoyed:['באמת?','זה היה אישי.','אני צריכה עוד משקה.'],surprised:['בחירה אמיצה.','יפה.','לא ראיתי את זה מגיע.'],drink:['לחיי ההחלטות הרעות.','עוד יד, עוד סיפור.']
  },{gender:'f'}),
  opponent('aila','איילה','hunter','הציידת · סבלנית וחדת עין',1,{drink:'כוס עץ',snack:'כפפה',token:'נוצה'},'conservative','precise',{
    pleased:['טוב.','חיכיתי לזה.','נקי.'],annoyed:['אני אזכור את זה.','לא רע. מעצבן, אבל לא רע.','באמת?'],surprised:['הסתרת את זה טוב.','יפה.','לא ציפיתי לזה.'],drink:['רגע. אני חושבת.','זה עוד לא נגמר.']
  },{gender:'f'}),
  opponent('bran','בראן','mercenary','שכירת החרב · ישירה ותחרותית',2,{drink:'ספל כבד',snack:'לחם',token:'אסימון ברזל'},'aggressive','thunk',{
    pleased:['ככה עושים את זה.','הייתי צריכה את זה.','יופי. הלאה.'],annoyed:['את זה אני עוד אחזיר.','יש גבול.','באמת?'],surprised:['יפה.','לא רע.','זה משנה דברים.'],drink:['כמעט ריק. הספל, כלומר.','לא סיימנו.']
  },{gender:'f'}),
  opponent('sela','סֶלָה','scholar','המלומדת · יבשה ומחושבת',3,{drink:'תה צמחים',snack:'קלף ספר',token:'כתם דיו'},'patient','measured',{
    pleased:['זה עבד.','כמו שקיוויתי.','יופי. ככה עדיף.'],annoyed:['אצטרך לחשוב מחדש.','זה מותר. לצערי.','באמת?'],surprised:['זה היה יוצא דופן.','בחירה אמיצה.','את זה אזכור.'],drink:['התה טוב הערב.','רגע של שקט. טוב.']
  },{gender:'f'}),
  // Kesh is authored like Bramm, Edrin and Ragna (duel/kesh.js): expression art, voiced
  // lines and bubbles come from his pack, so the generic pools stay empty. His old
  // sprite row on duel-opponents.png is no longer shown.
  Object.freeze({id:'kesh',name:'קֶשׁ',gender:'m',archetype:'traveler',descriptor:'הנוסע · שקט ומסתורי',row:4,props:{drink:'ספל חרס',snack:'',token:'אבן רונה'},aiStyle:'omen',cardPlayStyle:'quiet',artMode:'expressions',sprites:{},dialoguePools:Object.freeze({pleased:[],annoyed:[],surprised:[],drink:[]}),reactionWeights:Object.freeze({pleased:0,annoyed:0,surprised:0,drink:0}),idleFrequency:24000}),
  opponent('roderic','רודריק','mercenary','שכיר החרב · מחוספס ושחצן',0,{drink:'ספל פח',snack:'נקניק',token:'מטבע זר'},'aggressive','thunk',{
    pleased:['זה שווה משהו.','אני טוב בזה, שיהיה ברור.','כמו שחשבתי.'],annoyed:['זה עלה לי.','זה ממש לא מוצא חן בעיניי.','נו, באמת.'],surprised:['לא חשבתי שזה יקרה.','לא ציפיתי לזה.','טוב, זה כבר מעניין.'],drink:['בירה טובה.','אחרי זה עוד אחת.']
  },{sheet:'b'}),
  opponent('lio','ליאו','bard','הנגן · מהמר חסר בושה',1,{drink:'יין מתוק',snack:'תאנים',token:'מפרט עץ'},'playful','flick',{
    pleased:['ראו את זה?','כן! סוף סוף!','זה לא היה מזל. טוב, קצת.'],annoyed:['לא הייתי מוכן.','הלך לי הכסף.','זה פשוט אכזרי.'],surprised:['וואו. טוב.','מי לימד אותך את זה?','זה היה ממש יפה.'],drink:['לחיי כולם!','אחרי זה אני משחק יותר טוב.']
  },{sheet:'b'}),
  opponent('mograth','מוגרת׳','mercenary','האורק · רועש ושונא להפסיד',2,{drink:'כד ענק',snack:'עצם',token:'ניב חרוט'},'aggressive','thunk',{
    pleased:['הא! יפה!','זה מוצא חן בעיניי.','עוד כאלה!'],annoyed:['מה? לא! זה לא הוגן!','אני אזכור את זה.','אני לא אוהב את הקלף הזה.'],surprised:['מה זה היה?','איך עשית את זה?','לא ראיתי את זה מגיע.'],drink:['משקה טוב!','הספל ריק. כבר?']
  },{sheet:'b'}),
  opponent('harrow','הארו','hunter','הוותיק · יבש ולא מתרשם',3,{drink:'שיכר כהה',snack:'מקטרת',token:'כפתור נחושת'},'conservative','measured',{
    pleased:['זה מספיק טוב.','את זה כבר שיחקתי פעם.','זה ניסיון.'],annoyed:['נפלא.','אני זקן מדי בשביל זה.','בסדר.'],surprised:['טוב. זה חדש.','לא רע בכלל.','את זה עוד לא ראיתי.'],drink:['את זה הרווחתי.','הברך שלי אומרת שמחר ירד גשם.']
  },{sheet:'b'}),
  opponent('rusk','ראסק','mysterious','הסוחר · שקט וחשדני',4,{drink:'חלב חם',snack:'דג מיובש',token:'משקולות סוחר'},'balanced','quiet',{
    pleased:['…','כמובן.','עסקה טובה.'],annoyed:['זה עלה לי.','את זה ארצה בחזרה.','הממ.'],surprised:['מעניין.','לא רע בכלל.','את זה לא חישבתי.'],drink:['לא לשים לב אליי.','עוד מוקדם.']
  },{sheet:'b'}),
  // Edrin is an authored character like Bramm: expression art, voiced lines and
  // speech bubbles come from duel/edrin.js, so generic pools stay empty.
  Object.freeze({id:'edrin',name:'אדרין',gender:'m',archetype:'veteran',descriptor:'הקבוע הוותיק · ידידותי, קצת שתוי',row:3,props:{drink:'ספל פיוטר',snack:'',token:''},aiStyle:'veteran',cardPlayStyle:'quiet',artMode:'expressions',sprites:{},dialoguePools:Object.freeze({pleased:[],annoyed:[],surprised:[],drink:[]}),reactionWeights:Object.freeze({pleased:0,annoyed:0,surprised:0,drink:0}),idleFrequency:21000}),
  // Ragna: authored like Bramm and Edrin (duel/ragna.js); generic pools stay empty.
  Object.freeze({id:'ragna',name:'ראגנה',gender:'f',archetype:'warrior',descriptor:'הלוחמת מהצפון · ישירה, חמת מזג, תמיד מעלה את ההימור',row:2,props:{drink:'',snack:'',token:''},aiStyle:'aggressive',cardPlayStyle:'thunk',artMode:'expressions',sprites:{},dialoguePools:Object.freeze({pleased:[],annoyed:[],surprised:[],drink:[]}),reactionWeights:Object.freeze({pleased:0,annoyed:0,surprised:0,drink:0}),idleFrequency:22000}),
  // Veyra and Gorvan (v104): authored packs (duel/veyra.js, duel/gorvan.js); generic pools stay empty.
  Object.freeze({id:'veyra',name:'ויירה',gender:'f',archetype:'witch',descriptor:'חוקרת הקללות · חכמה, יבשה, תחרותית בשקט',row:0,props:{drink:'',snack:'',token:'תליון כסף'},aiStyle:'control',cardPlayStyle:'measured',artMode:'expressions',sprites:{},dialoguePools:Object.freeze({pleased:[],annoyed:[],surprised:[],drink:[]}),reactionWeights:Object.freeze({pleased:0,annoyed:0,surprised:0,drink:0}),idleFrequency:21000}),
  Object.freeze({id:'gorvan',name:'גורבן',gender:'m',archetype:'noble',descriptor:'לורד ערפדים · רגוע, מנומס, אף פעם לא ממהר',row:0,props:{drink:'',snack:'',token:''},aiStyle:'patient',cardPlayStyle:'quiet',artMode:'expressions',sprites:{},dialoguePools:Object.freeze({pleased:[],annoyed:[],surprised:[],drink:[]}),reactionWeights:Object.freeze({pleased:0,annoyed:0,surprised:0,drink:0}),idleFrequency:27000}),
  // The Bounty Hunter (v113): authored pack (duel/bounty-hunter.js). No personal name, ever.
  Object.freeze({id:'bounty_hunter',name:'צייד הראשים',gender:'m',archetype:'bounty',descriptor:'לא בתפקיד · ענייני, שקט, קשה להרשים',row:0,props:{drink:'',snack:'',token:''},aiStyle:'threat',cardPlayStyle:'measured',artMode:'expressions',sprites:{},dialoguePools:Object.freeze({pleased:[],annoyed:[],surprised:[],drink:[]}),reactionWeights:Object.freeze({pleased:0,annoyed:0,surprised:0,drink:0}),idleFrequency:28000}),
  Object.freeze({id:'bramm',name:'בראם',gender:'m',archetype:'mercenary',descriptor:'הבלתי־מנוצח · רברבן, תחרותי וקולני',row:2,props:{drink:'ספל כבד',snack:'לחם',token:'אסימון ברזל'},aiStyle:'aggressive',cardPlayStyle:'thunk',artMode:'expressions',sprites:{},dialoguePools:Object.freeze({pleased:[],annoyed:[],surprised:[],drink:[]}),reactionWeights:Object.freeze({pleased:0,annoyed:0,surprised:0,drink:0}),idleFrequency:26000})
]);

export function getDuelOpponent(id){return DUEL_OPPONENTS.find(item=>item.id===id)||DUEL_OPPONENTS[0];}
const DUEL_EN=Object.freeze({
  ron:{name:'Ron',descriptor:'The Bard · Playful and charming',dialoguePools:{pleased:['I liked that one.','That went well.','Shall I do it again?'],annoyed:['Really?','That was personal.','I need another drink.'],surprised:['Bold choice.','Nicely done.','Didn’t see that coming.'],drink:['To bad decisions.','Another hand, another story.']}},
  aila:{name:'Aila',descriptor:'The Hunter · Patient and sharp-eyed',dialoguePools:{pleased:['Good.','I was waiting for that.','Clean.'],annoyed:['I’ll remember that.','Not bad. Annoying, but not bad.','Really?'],surprised:['You hid that well.','Nicely done.','I didn’t expect that.'],drink:['Quiet. I’m thinking.','This isn’t over yet.']}},
  bran:{name:'Bran',descriptor:'The Mercenary · Direct and competitive',dialoguePools:{pleased:['That’s how it’s done.','I needed that.','Good. Next.'],annoyed:['You’ll get that back.','There’s a limit.','Really?'],surprised:['Nicely done.','Not bad.','That changes things.'],drink:['Nearly empty. The mug, I mean.','We’re not finished.']}},
  sela:{name:'Sela',descriptor:'The Scholar · Dry and calculating',dialoguePools:{pleased:['That worked.','As I had hoped.','Good. That is better.'],annoyed:['I shall have to think again.','That is allowed. Unfortunately.','Really?'],surprised:['That was unusual.','Bold choice.','I will remember that one.'],drink:['The tea is good tonight.','A quiet moment. Good.']}},
  kesh:{name:'Kesh',descriptor:'The Traveler · Quiet and mysterious',dialoguePools:{pleased:[],annoyed:[],surprised:[],drink:[]}},
  roderic:{name:'Roderic',descriptor:'The Sellsword · Rugged and smug',dialoguePools:{pleased:['That’s worth something.','I’m good at this, you know.','Just as I figured.'],annoyed:['That cost me.','I don’t like that at all.','Oh, come on.'],surprised:['I didn’t think you’d do that.','Didn’t expect that from you.','Now it’s getting interesting.'],drink:['Good ale, this.','One more after this one.']}},
  lio:{name:'Lio',descriptor:'The Bard · A shameless gambler',dialoguePools:{pleased:['Did you see that?','Yes! Finally!','That wasn’t luck. Well, it was a bit.'],annoyed:['I wasn’t ready.','There goes my money.','That’s just cruel.'],surprised:['Wow. All right.','Who taught you that?','That was rather good.'],drink:['Cheers, everyone!','I play better after this.']}},
  mograth:{name:'Mograth',descriptor:'The Orc · Loud and a sore loser',dialoguePools:{pleased:['Ha! Good one!','I like that.','More like that!'],annoyed:['What? No! That’s not fair!','I’ll remember that.','I don’t like this card.'],surprised:['What was that?','How did you do that?','I didn’t see that coming.'],drink:['Good drink!','The mug’s empty. Already?']}},
  harrow:{name:'Harrow',descriptor:'The Veteran · Dry and unimpressed',dialoguePools:{pleased:['That’ll do.','I’ve played this one before.','That’s experience.'],annoyed:['Wonderful.','I’m too old for this.','Fine.'],surprised:['Well. That’s new.','Not bad at all.','I haven’t seen that before.'],drink:['I’ve earned this one.','My knee says it’ll rain tomorrow.']}},
  rusk:{name:'Rusk',descriptor:'The Trader · Quiet and watchful',dialoguePools:{pleased:['…','Naturally.','Good trade.'],annoyed:['That one cost me.','I’ll want that back.','Hm.'],surprised:['Interesting.','Not bad at all.','I didn’t price that in.'],drink:['Don’t mind me.','It’s early yet.']}},
  edrin:{name:'Edrin',descriptor:'The Old Regular · Friendly, a little tipsy',dialoguePools:{pleased:[],annoyed:[],surprised:[],drink:[]}},
  ragna:{name:'Ragna',descriptor:'The Northern Warrior · Blunt, fierce, raises the stakes',dialoguePools:{pleased:[],annoyed:[],surprised:[],drink:[]}},
  bramm:{name:'Bramm',descriptor:'The Unbeaten · Boastful, competitive, and loud',dialoguePools:{pleased:[],annoyed:[],surprised:[],drink:[]}},
  veyra:{name:'Veyra',descriptor:'The Curse Scholar · Clever, dry, quietly competitive',dialoguePools:{pleased:[],annoyed:[],surprised:[],drink:[]}},
  gorvan:{name:'Gorvan',descriptor:'Vampire Lord · Calm, polite, never in a hurry',dialoguePools:{pleased:[],annoyed:[],surprised:[],drink:[]}},
  bounty_hunter:{name:'The Bounty Hunter',descriptor:'Off duty · Practical, terse, hard to impress',dialoguePools:{pleased:[],annoyed:[],surprised:[],drink:[]}}
});
export function localizeDuelOpponent(opponent,language='he'){return language==='en'?{...opponent,...DUEL_EN[opponent.id]}:opponent;}
export function duelSpriteStyle(opponent,state='idle'){const sprite=opponent.sprites[state]||opponent.sprites.idle;if(!sprite)return'';return `--sprite-x:${sprite.column*25}%;--sprite-y:${sprite.row*25}%${sprite.sheet==='b'?`;--sprite-sheet:url('${DUEL_SHEETS.b}')`:''}`;}
