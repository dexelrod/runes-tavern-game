// One person is holding the phone, and nobody knows whether it is a man or a woman.
// So the characters say "you" in the singular, using only words that are written the same for both:
// ניצחת, לך, שלך, אותך, איתך, מולך. What may not appear is the plural (אתם, לכם, ניצחתם), or a word whose
// spelling has to choose (אתה; עליך / עלייך; אליך / אלייך). Commands become an infinitive or a noun.
const word=list=>`(?:^|[\\s״׳־])(?:${list})(?=[\\s.,!?״׳…]|$)`;
export const ADDRESSES_WRONGLY=new RegExp([
  word('[וש]?(?:אתם|אתכם|לכם|שלכם|עליכם|אליכם|איתכם|מכם|בכם|אצלכם|בשבילכם|מולכם|בלעדיכם|ניצחתם|הפסדתם|חזרתם|הייתם|אמרתם|הזמנתם|באתם|הלכתם|שיחקתם)'),
  word('[וש]?(?:אתה|עליך|עלייך|אליך|אלייך|אחריך|אחרייך|לפניך|לפנייך|בלעדיך|בלעדייך|לגביך|לגבייך|בעיניך|בעינייך)')
].join('|'));
