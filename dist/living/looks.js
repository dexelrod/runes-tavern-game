// What the regulars make of seeing you for the first time, and almost nothing after that.
//
// The portrait says who you are at the table, so a few people notice it, the way people do:
//   • somebody remarks on it only if they would have a reason to. Most people never do, about most faces;
//   • two people, in the whole tavern, ever remark on the same kind of face, each once, some evenings apart;
//   • a new portrait is worth one remark from one person, if that;
//   • nobody reads an expression: a picture that smiles is not you smiling. Only what would be plain to see across
//     a room counts (a helmet, scales), never age, sex, skin or whether a face is pretty;
//   • it ends with the remark. No score, story, opponent, price or name the tavern has for you knows of it.
//
// [id, face, English, Hebrew]. What has been said is kept in `told`, the last face they saw in `said.face`.
const L=(id,face,en,he)=>Object.freeze([id,face,en,he]);
export const FIRST_LOOKS=Object.freeze({
  vampire:{
    gorvan:L('look_vampire_gorvan','dry_amusement','Ah. Another one. Please tell me you do not insist on being called “Lord”.','אה. אז אני לא היחיד. אני רק מקווה שלא צריך לקרוא לך ״לורד״.'),
    veyra:L('look_vampire_veyra','amused','I won’t ask about your teeth. Gorvan has explained to me why not.','אני לא אשאל על השיניים. גורבן כבר הסביר לי למה לא.'),
    hedda:L('look_vampire_hedda','amused','The Crimson Reserve is wine, by the way.','דרך אגב, יין הארגמן הוא באמת יין.')},
  orc:{bramm:L('look_orc_bramm','02_intro_boast','Finally, somebody who might appreciate a proper drinking mug.','סוף סוף יש פה עם מי להעריך כוס אמיתית.')},
  elf:{ragna:L('look_elf_ragna','game_gets_interesting','Gorvan promised me elves are good at cards. Let’s find out.','גורבן הבטיח לי שאלפים טובים בקלפים. עכשיו נבדוק.')},
  masked:{bounty_hunter:L('look_masked_hunter','rare_amusement','You too, then.','אז לא רק אני.'),
    veyra:L('look_masked_veyra','banter_dry','I’m not going to ask what’s under it. I’m practising.','אני לא אשאל מה יש מתחת. אני מתאמנת על זה.')},
  armored:{edrin:L('look_armored_edrin','mildly_impressed','Does that helmet come off? Never mind. I’ve played against worse.','הקסדה הזאת יורדת? לא משנה. שיחקתי מול דברים גרועים מזה.')},
  // Not one of his own people: the Walking People would have left him a sign. Only somebody else who feels the cold.
  scaled:{kesh:L('look_scaled_kesh','genuine_surprise','It is good to see scales again, this far from home.','טוב לראות שוב קשקשים, כל כך רחוק מהבית.')}
});
// You came back with another face on. They do not say what changed, because they are not sure.
export const NEW_LOOKS=Object.freeze({
  edrin:L('look_new_edrin','idle_distracted','You look different. Or I’m thinking of somebody else. Either way, good evening.','משהו נראה אחרת. או שאני חושב על מישהו אחר. בכל מקרה, ערב טוב.'),
  veyra:L('look_new_veyra','curious','Something’s different. No, don’t tell me. I’ll work it out.','משהו השתנה. לא, לא לגלות לי. אני אעלה על זה.'),
  bramm:L('look_new_bramm','16_rules_lawyer','New look? I still know who owes me a game.','מראה חדש? אני עדיין יודע מי חייב לי משחק.'),
  hedda:L('look_new_hedda','skeptical','New look, same bill. What can I get you?','מראה חדש, אותו חשבון. מה למזוג?')
});
// Rarer still: what they say to each other. Each of these is said once. Shape as in about-you.js.
export const LOOK_SCENES=Object.freeze([
  {id:'look_x_vampires',look:'vampire',cast:['gorvan','bramm'],lines:[
    ['bramm','33_muttering','Two vampires at my table. Wonderful.','שני ערפדים בשולחן שלי. נהדר.'],
    ['gorvan','dry_amusement','You are perfectly safe, Bramm. Neither of us finds you particularly appetising.','אין לך מה לדאוג, בראם. אף אחד משנינו לא מוצא אותך מגרה במיוחד.',900]]},
  {id:'look_x_orcs',look:'orc',cast:['ragna','bramm'],lines:[
    ['ragna','judging_wager','Do you two know each other?','אתם מכירים מהבית?'],
    ['bramm','06_mocking_disbelief','Not every orc knows every other orc, Ragna.','לא כל אורק מכיר כל אורק, ראגנה.',600],
    ['ragna','more_like_it','You know everyone from Stennhall by now.','את כל סטנהול אתה כבר מכיר.',700],
    ['bramm','33_muttering','Because you keep telling me about them.','כי את לא מפסיקה לספר לי עליהם.',600]]},
  {id:'look_x_elves',look:'elf',cast:['gorvan','ragna'],when:c=>c.told('look_elf_ragna'),lines:[
    ['gorvan','title_patient','I never promised you that elves were good at cards.','מעולם לא הבטחתי לך שאלפים טובים בקלפים.'],
    ['ragna','judging_wager','You said one beat you.','אמרת שאחד ניצח אותך.',600],
    ['gorvan','reminiscing','One did. In two hundred years.','אחד. במאתיים שנה.',1000],
    ['ragna','more_like_it','So they’re all good at it.','אז כולם טובים.',600]]},
  {id:'look_x_masks',look:'masked',cast:['veyra','bounty_hunter'],lines:[
    ['veyra','silent_doubt','So now there are two of you.','אז עכשיו אתם שניים.'],
    ['bounty_hunter','neutral','Two what?','שני מה?',900],
    ['veyra','banter_dry','People I’m not allowed to ask.','שאסור לי לשאול.',700]]},
  {id:'look_x_scales',look:'scaled',cast:['kesh','ragna'],lines:[
    ['ragna','impatient_focus','Is it cold for both of you in here, or is it only you?','לשניכם קר פה, או שרק לך?'],
    ['kesh','dry_amusement','I have not asked. It is cold for me.','לא שאלתי. לי קר.',900]]}
]);
export const SPACING=4,PER_FACE=2,CHANCE=.6;
const looked=memory=>Object.keys(memory.told).filter(id=>id.startsWith('look_'));
// Remarks keep some evenings between them, and never come one on top of another.
const tooSoon=memory=>looked(memory).some(id=>memory.evenings-(memory.lines[id]??-99)<SPACING);
// Who has something to say about this face now: `{id: line}`. `face` is {id, kind}, or null with no portrait.
export function remarks(memory,face){
  if(!face?.id||tooSoon(memory))return {};const before=memory.said.face;
  if(before&&before!==face.id)return Object.fromEntries(Object.entries(NEW_LOOKS).filter(([,line])=>!(line[0] in memory.told)));
  const about=FIRST_LOOKS[face.kind]||{},said=Object.values(about).filter(line=>line[0] in memory.told).length;
  return said>=PER_FACE?{}:Object.fromEntries(Object.entries(about).filter(([,line])=>!(line[0] in memory.told)));
}
// They have seen you now, whether or not anybody said so: the same change is never news twice.
export function seen(memory,face,line=null){if(line)memory.told[line]=memory.talks;if(face?.id)memory.said.face=face.id;else delete memory.said.face;}
