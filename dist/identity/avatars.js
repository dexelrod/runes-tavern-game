// The faces a player can take, and the only list of them.
//
// An id is written into saves and progress codes, so it is for ever: never rename or reuse one, and never
// rely on where it stands in the list. An id nobody knows (from a newer version, or one that was taken out)
// falls back to the sealed card. How to add a portrait: PLAYER_IDENTITY.md.
//
// Every picture is 600 × 750, transparent, with the eyes at the same height (EYE_LINE), so one crop fits all.
export const PRESENTATIONS=Object.freeze({
  masculine:Object.freeze({en:'Masculine',he:'גברי'}),feminine:Object.freeze({en:'Feminine',he:'נשי'}),neutral:Object.freeze({en:'Neutral',he:'ניטרלי'})
});
// What the picture shows. It is for finding and describing a face; nothing in the game reads it.
export const LINEAGES=Object.freeze({
  human:Object.freeze({en:'Human',he:'אדם'}),orc:Object.freeze({en:'Orc',he:'אורק'}),elf:Object.freeze({en:'Elf',he:'אלף'}),vampire:Object.freeze({en:'Vampire',he:'ערפד'}),
  masked:Object.freeze({en:'Masked',he:'במסכה'}),armored:Object.freeze({en:'In armour',he:'בשריון'}),scaled:Object.freeze({en:'Scaled traveller',he:'בעל קשקשים'})
});
export const EYE_LINE=.37;

// [id, presentation, lineage, English, Hebrew, the file in the supplied pack]
const ROWS=[
  ['avatar_masculine_human_01','masculine','human','Short curls and blue wool','תלתלים קצרים וגלימה כחולה','masculine/human/avatar_masculine_human_01.webp'],
  ['avatar_masculine_human_02','masculine','human','Grey moustache and rust vest','שפם אפור ואפודה בגוון חלודה','masculine/human/avatar_masculine_human_02.webp'],
  ['avatar_masculine_human_03','masculine','human','Tied hair and olive cloak','שיער אסוף וגלימה בצבע זית','masculine/human/avatar_masculine_human_03.webp'],
  ['avatar_masculine_orc_01','masculine','orc','Shaved head and linen apron straps','ראש מגולח ורצועות סינר','masculine/orc/avatar_masculine_orc_01.webp'],
  ['avatar_masculine_orc_02','masculine','orc','Auburn waves and teal collar','שיער ערמוני גלי וצווארון כחול־ירוק','masculine/orc/avatar_masculine_orc_02.webp'],
  ['avatar_masculine_orc_03','masculine','orc','Divided grey beard and leather vest','זקן אפור מפוצל ואפודת עור','masculine/orc/avatar_masculine_orc_03.webp'],
  ['avatar_masculine_elf_01','masculine','elf','Silver beard and sand cloak','זקן כסוף וגלימה בצבע חול','masculine/elf/avatar_masculine_elf_01.webp'],
  ['avatar_masculine_elf_02','masculine','elf','Long blond hair and blue vest','שיער בלונדיני ארוך ואפודה כחולה','masculine/elf/avatar_masculine_elf_02.webp'],
  ['avatar_masculine_elf_03','masculine','elf','Dark waves and red collar','שיער כהה גלי וצווארון אדום','masculine/elf/avatar_masculine_elf_03.webp'],
  ['avatar_masculine_elf_04','masculine','elf','Blue eyes, brow scar and riveted leather','עיניים כחולות, צלקת בגבה ושריון עור','masculine/elf/avatar_masculine_elf_04.webp'],
  ['avatar_masculine_vampire_01','masculine','vampire','Brown curls and grey mantle','תלתלים חומים וגלימה אפורה','masculine/vampire/avatar_masculine_vampire_01.webp'],
  ['avatar_masculine_masked_01','masculine','masked','Blue hood and stitched leather mask','ברדס כחול ומסכת עור תפורה','masculine/masked/avatar_masculine_masked_01.webp'],
  ['avatar_masculine_armored_01','masculine','armored','Perforated visor and chain mail','מגן פנים מחורר ושריון טבעות','masculine/armored/avatar_masculine_armored_01.webp'],
  ['avatar_masculine_scaled_01','masculine','scaled','Copper scales and brow scar','קשקשים בגוון נחושת וצלקת מעל העין','masculine/scaled/avatar_masculine_scaled_01.webp'],
  ['avatar_feminine_human_01','feminine','human','Silver curls and plum shawl','תלתלים כסופים וצעיף סגול','feminine/human/avatar_feminine_human_01.webp'],
  ['avatar_feminine_human_02','feminine','human','Freckles and a red braid','נמשים וצמה אדמונית','feminine/human/avatar_feminine_human_02.webp'],
  ['avatar_feminine_human_03','feminine','human','Ochre headscarf and gold hoops','מטפחת בצבע אוכרה ועגילי חישוק','feminine/human/avatar_feminine_human_03.webp'],
  ['avatar_feminine_human_04','feminine','human','Black waves and a steel gorget','שיער שחור גלי ומגן צוואר מפלדה','feminine/human/avatar_feminine_human_04.webp'],
  ['avatar_feminine_orc_01','feminine','orc','Bound braids and ochre scarf','צמות קשורות וצעיף אוכרה','feminine/orc/avatar_feminine_orc_01.webp'],
  ['avatar_feminine_orc_02','feminine','orc','White waves and claret coat','שיער לבן גלי ומעיל בורדו','feminine/orc/avatar_feminine_orc_02.webp'],
  ['avatar_feminine_orc_03','feminine','orc','Dark curls and blue lacing panel','תלתלים כהים ובגד כחול עם שרוכים','feminine/orc/avatar_feminine_orc_03.webp'],
  ['avatar_feminine_elf_01','feminine','elf','Silver streak and side braid','פס כסף בשיער וצמה צדדית','feminine/elf/avatar_feminine_elf_01.webp'],
  ['avatar_feminine_elf_02','feminine','elf','High curly bun and orange wrap','תלתלים אסופים וצעיף כתום','feminine/elf/avatar_feminine_elf_02.webp'],
  ['avatar_feminine_elf_03','feminine','elf','Blond waves and plum collar','שיער בלונדיני גלי וצווארון סגול','feminine/elf/avatar_feminine_elf_03.webp'],
  ['avatar_feminine_vampire_01','feminine','vampire','Short dark waves and ochre vest','שיער כהה גלי ואפודה בצבע אוכרה','feminine/vampire/avatar_feminine_vampire_01.webp'],
  ['avatar_feminine_masked_01','feminine','masked','Leather eye mask and side braid','מסכת עור סביב העיניים וצמה צדדית','feminine/masked/avatar_feminine_masked_01.webp'],
  ['avatar_feminine_armored_01','feminine','armored','Ridged helmet and wine mantle','קסדה מחורצת וגלימה בצבע יין','feminine/armored/avatar_feminine_armored_01.webp'],
  ['avatar_feminine_scaled_01','feminine','scaled','Spotted jade scales and rust shawl','קשקשים ירוקים מנוקדים וצעיף בגוון חלודה','feminine/scaled/avatar_feminine_scaled_01.webp'],
  ['avatar_neutral_human_01','neutral','human','Tousled hair and quilted vest','שיער פרוע ואפודה מרופדת','neutral/human/avatar_neutral_human_01.webp'],
  ['avatar_neutral_human_02','neutral','human','Silver waves and blue cowl','שיער כסוף גלי וצעיף כחול','neutral/human/avatar_neutral_human_02.webp'],
  ['avatar_neutral_human_03','neutral','human','Dark twists and mustard wrap','פיתולי שיער כהים וצעיף חרדל','neutral/human/avatar_neutral_human_03.webp'],
  ['avatar_neutral_orc_01','neutral','orc','Short blond hair and brown lapels','שיער בלונדיני קצר ודשים חומים','neutral/orc/avatar_neutral_orc_01.webp'],
  ['avatar_neutral_orc_02','neutral','orc','Dark bob and red scarf','שיער כהה עד הסנטר וצעיף אדום','neutral/orc/avatar_neutral_orc_02.webp'],
  ['avatar_neutral_orc_03','neutral','orc','Grey topknot and green vest','שיער אפור אסוף ואפודה ירוקה','neutral/orc/avatar_neutral_orc_03.webp'],
  ['avatar_neutral_elf_01','neutral','elf','Copper hair and green cloak','שיער בגוון נחושת וגלימה ירוקה','neutral/elf/avatar_neutral_elf_01.webp'],
  ['avatar_neutral_elf_02','neutral','elf','Straight black hair and leather vest','שיער שחור חלק ואפודת עור','neutral/elf/avatar_neutral_elf_02.webp'],
  ['avatar_neutral_elf_03','neutral','elf','Silver curls and saffron wrap','תלתלים כסופים וצעיף זהוב','neutral/elf/avatar_neutral_elf_03.webp'],
  ['avatar_neutral_vampire_01','neutral','vampire','Pale cropped hair and green coat','שיער בהיר קצר ומעיל ירוק','neutral/vampire/avatar_neutral_vampire_01.webp'],
  ['avatar_neutral_masked_01','neutral','masked','Ochre hood and fringed veil','ברדס אוכרה ורעלה עם גדילים','neutral/masked/avatar_neutral_masked_01.webp'],
  ['avatar_neutral_armored_01','neutral','armored','Brimmed helmet and moss scarf','קסדה עם שוליים וצעיף ירוק','neutral/armored/avatar_neutral_armored_01.webp'],
  ['avatar_neutral_scaled_01','neutral','scaled','Slate scales and ivory brow stripes','קשקשים אפורים ופסי שנהב מעל העיניים','neutral/scaled/avatar_neutral_scaled_01.webp']
];
export const AVATARS=Object.freeze(ROWS.map(([id,presentation,lineage,en,he,source])=>Object.freeze({id,file:`${id}.webp`,presentation,lineage,words:Object.freeze({en,he}),source})));
const BY_ID=new Map(AVATARS.map(avatar=>[avatar.id,avatar]));

export const avatarOf=id=>BY_ID.get(id)||null;
export const cleanAvatar=value=>typeof value==='string'&&BY_ID.has(value)?value:'';
// Nobody in particular: a card with the house seal on it, kept with the game's own assets.
export const SEALED='./assets/brand/runes-seal.svg';
export const avatarURL=id=>BY_ID.has(id)?`./assets/portraits/${BY_ID.get(id).file}`:SEALED;
// What a screen reader says: "Orc. Auburn waves and teal collar".
export function avatarWords(id,language='en'){
  const avatar=BY_ID.get(id),k=language==='he'?'he':'en';
  return avatar?`${LINEAGES[avatar.lineage][k]}. ${avatar.words[k]}`:k==='he'?'בלי דיוקן: קלף עם חותם הבית':'No portrait: a card with the house seal';
}
