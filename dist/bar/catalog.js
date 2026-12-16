// What Hedda keeps behind the bar. Data only: names, prices, art. Nothing here knows
// about coins (purse.js), people (company.js) or the screen (ui/bar.js).
//
// To add something to sell, add an entry. `kind` says what paying for it does, and
// purse.js has one handler per kind. Today everything is a drink that stands on the
// table. A table cosmetic or a potion for its own mode would be a new kind with its
// own handler; no drink has an effect on the cards, and the engine never sees this file.
const L=(en,he)=>Object.freeze({en,he});
// `pour` and `cup` choose its sounds: what it is poured from, and what it stands in.
const drink=(id,pour,cup,price,strong,name,note)=>Object.freeze({id,kind:'drink',price,strong,name,note,sound:Object.freeze({pour:`barPour${pour}`,cup:`barCup${cup}`}),
  art:Object.freeze({shelf:`./assets/bar/shelf/${id}.webp`,full:`./assets/bar/table/${id}-full.webp`,partial:`./assets/bar/table/${id}-partial.webp`,empty:`./assets/bar/table/${id}-empty.webp`})});
export const CATALOG=Object.freeze([
  drink('herbal-infusion','Hot','Clay',3,false,L('Herbal Infusion','חליטת צמחים'),L('Whatever was hanging over the bar this morning.','מה שהיה תלוי מעל הבר הבוקר.')),
  drink('house-ale','Ale','Wood',4,true,L('House Ale','בירת הבית'),L('Brown, warm and honest. Mostly ale.','חומה, חמימה וישרה. רובה בירה.')),
  drink('hearthbrew','Hot','Clay',5,false,L('Hearthbrew','חליטת שעורה קלויה'),L('Roasted barley, black as the grate. Nobody sleeps after it.','שחורה כמו האח. אף אחד לא נרדם אחריה.')),
  drink('spiced-cider','Ale','Clay',5,true,L('Spiced Cider','סיידר מתובל'),L('Apples, clove, and one thing Hedda won’t name.','תפוחים, ציפורן ועוד משהו שהֶדָה לא מגלה.')),
  drink('blackberry-cordial','Wine','Metal',6,false,L('Blackberry Cordial','משקה פטל שחור'),L('Far too sweet. People deny ordering it.','מתוק מדי. אנשים מכחישים שהזמינו אותו.')),
  drink('frostland-mead','Ale','Metal',8,true,L('Frostland Mead','יין דבש מארץ הכפור'),L('Honey from a place with no flowers. Best not to ask.','דבש ממקום שלא גדלים בו פרחים. עדיף לא לשאול.')),
  drink('moonwater','Wine','Metal',11,false,L('Moonwater','מי ירח'),L('Drawn from the well on a clear night. Cold to the last sip.','נשאבים מהבאר בלילה בהיר. קרים עד הלגימה האחרונה.')),
  drink('crimson-reserve','Wine','Metal',18,true,L('Crimson Reserve','יין הארגמן'),L('Older than the roof. Hedda pours it herself.','עתיק יותר מהגג. הֶדָה מוזגת אותו בעצמה.'))
]);
const BY_ID=new Map(CATALOG.map(item=>[item.id,item]));
export const itemOf=id=>BY_ID.get(id)||null;
export const cheapest=Math.min(...CATALOG.map(item=>item.price));
// A drink lasts the evening: full for the first hand, going down through the middle ones, dry by the fifth.
export const DRY=4;
export const glassState=sips=>sips<=0?'full':sips<DRY?'partial':'empty';
