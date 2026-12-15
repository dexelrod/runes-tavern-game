import { AUTHORED_CHARACTERS } from './characters.js';
import { BANTER_RECORDINGS, banterReaction } from './banter.js';

// ─────────────────────────────────────────────────────────────────────────────
// Voiced Tavern guests. Now and then Bramm, Edrin, Ragna, Kesh, Veyra, Gorvan or the Bounty Hunter
// happens to be playing at a Tavern table. Each guest is data — the owner-approved
// list of recordings that make sense at a four-seat table, how readily they talk,
// and the faces they pull — and ONE table-wide director decides whether anybody
// speaks at all. Most eligible moments stay silent. Lines never overlap, never
// repeat within a match, and two or three guests do not multiply the chatter.
// Only existing recordings are used; nothing is generated.
// ─────────────────────────────────────────────────────────────────────────────

const L=(prefix,...ids)=>ids.map(id=>`${prefix}_${id}`);

// Tavern-safe allowlists (owner-approved, v101; Veyra and Gorvan v104). Trigger names
// are seen from the speaker's seat: `own_*` happened to them, `other_*` to someone else.
export const TAVERN_GUEST_POOLS=Object.freeze({
  kesh:Object.freeze({
    intro:L('kesh','intro_01','intro_02','intro_03'),
    idle:L('kesh','idle_01','idle_02','idle_03'),slow:L('kesh','idle_04'),
    other_good_move:L('kesh','player_good_move_01','player_good_move_02','player_good_move_03'),
    own_good_move:L('kesh','good_move_01','good_move_02','good_move_03'),
    setback:L('kesh','annoyed_01','annoyed_02','annoyed_03'),
    // "The signs were wrong" — only after he really consulted the stone (the tell).
    surprised:L('kesh','surprised_01','surprised_02','surprised_03'),
    other_draw:L('kesh','player_draw_01','player_draw_02'),own_draw:L('kesh','draw_01','draw_02','draw_03'),
    skip:L('kesh','skip_01','skip_02'),curse:L('kesh','curse_01','curse_02'),reverse:L('kesh','reverse_01','reverse_02'),king:L('kesh','king_01','king_02'),
    other_one_card:L('kesh','player_one_card_01','player_one_card_02','player_one_card_03'),own_one_card:L('kesh','one_card_01','one_card_02'),
    round_win:L('kesh','round_win_01','round_win_02','round_win_03'),round_loss:L('kesh','round_loss_01','round_loss_02','round_loss_03'),
    match_win:L('kesh','match_win_01','match_win_02','match_win_03'),match_loss:L('kesh','match_loss_01','match_loss_02','match_loss_03'),
    // Only while the rune-stone tell is actually happening at this table.
    omen:L('kesh','omen_01','omen_02','omen_03')
  }),
  edrin:Object.freeze({
    intro:L('edrin','intro_01','intro_02','intro_03'),idle:L('edrin','idle_01','idle_02','idle_03'),
    other_good_move:L('edrin','player_good_move_01','player_good_move_02','player_good_move_03'),own_good_move:L('edrin','good_move_01','good_move_02','good_move_03'),
    other_draw:L('edrin','player_draw_01'),own_draw:L('edrin','draw_01','draw_02'),
    other_one_card:L('edrin','player_one_card_01','player_one_card_02'),own_one_card:L('edrin','one_card_01','one_card_02'),
    round_win:L('edrin','round_win_01','round_win_02','round_win_03'),round_loss:L('edrin','round_loss_01','round_loss_03'),
    match_win:L('edrin','match_win_02','match_win_03'),match_loss:L('edrin','match_loss_01','match_loss_02','match_loss_03'),
    brutal:L('edrin','brutal_move_01','brutal_move_02')
  }),
  ragna:Object.freeze({
    intro:L('ragna','intro_03'),idle:L('ragna','idle_03'),slow:L('ragna','idle_01','idle_02'),
    // Her tavern shouting: rare so it stays funny (at most one per match).
    shout:L('ragna','idle_04','noise_01'),
    other_good_move:L('ragna','player_good_move_01','player_good_move_02','player_good_move_03'),own_good_move:L('ragna','good_move_01','good_move_02','good_move_03'),
    other_draw:L('ragna','player_draw_02'),own_draw:L('ragna','draw_01','draw_03'),
    // "Stupid." and "Wrong card. My fault." only after her own knowing slip cost her a draw — as in a Duel.
    self_mistake:L('ragna','self_mistake_01','draw_02'),
    other_one_card:L('ragna','player_one_card_01','player_one_card_02','player_one_card_03','player_one_card_04'),own_one_card:L('ragna','one_card_01','one_card_02','one_card_03'),
    round_win:L('ragna','round_win_01','round_win_02','round_win_04'),round_loss:L('ragna','round_loss_01','round_loss_02','round_loss_03'),
    match_win:L('ragna','match_win_01','match_win_03'),match_loss:L('ragna','match_loss_01','match_loss_03')
  }),
  bramm:Object.freeze({
    intro:L('bramm','intro_01','intro_02'),idle:L('bramm','idle_01','idle_02'),
    // He addresses whoever's turn or move it is.
    taunt:L('bramm','taunt_01'),slow:L('bramm','taunt_02'),mock:L('bramm','mock_move_01','mock_move_02'),
    other_good_move:L('bramm','player_good_move_01','player_good_move_02'),other_draw:L('bramm','player_draw_01'),
    own_good_move:L('bramm','bramm_good_move_01','bramm_good_move_02'),own_draw:L('bramm','bramm_draw_02'),setback:L('bramm','excuse_01','excuse_02'),
    other_one_card:L('bramm','player_one_card_01','player_one_card_03','player_one_card_05','player_one_card_06','player_one_card_07'),
    round_win:L('bramm','round_win_01','round_win_02','round_win_03','round_win_04'),round_loss:L('bramm','loss_01'),
    match_win:L('bramm','win_01','win_02','win_04','win_06','win_07','win_09','win_10'),match_loss:L('bramm','match_loss_01','match_loss_02','match_loss_03')
  }),
  // Veyra (v111): her curated set — no omens, no idle mutterings at the bones. The
  // English-only lines drop out in Hebrew by the voice check (never replaced). Between
  // quiet moves she keeps to her face; her chatter is banter.
  veyra:Object.freeze({
    intro:L('veyra','intro_02','intro_03','intro_04'),
    other_good_move:L('veyra','player_good_move_01','player_good_move_02'),own_good_move:L('veyra','good_move_01','good_move_02'),
    other_draw:L('veyra','player_draw_01','player_draw_02'),own_draw:L('veyra','draw_02'),
    curse_taken:L('veyra','curse_01'),curse_landed:L('veyra','curse_02'),stop_given:L('veyra','stop_01'),king:L('veyra','king_02'),
    other_one_card:L('veyra','player_one_card_01','player_one_card_04'),own_one_card:L('veyra','one_card_01','one_card_03'),
    round_win:[],round_loss:L('veyra','round_win_02','round_loss_01','round_loss_02'),
    match_win:L('veyra','match_win_02','match_win_03'),match_loss:L('veyra','match_loss_02')
  }),
  // Gorvan: the quietest guest. His title lines are kept for the people who use the
  // title (his banter); the pulse remark always brings its own retraction.
  gorvan:Object.freeze({
    intro:L('gorvan','intro_01','intro_02','intro_03','intro_04'),idle:L('gorvan','idle_02','idle_03','idle_04','flavor_02','flavor_04'),slow:L('gorvan','idle_01'),
    other_good_move:L('gorvan','player_good_move_01','player_good_move_02','player_good_move_03','player_good_move_04'),own_good_move:L('gorvan','good_move_01','good_move_02','good_move_03'),
    other_draw:L('gorvan','player_draw_01','player_draw_03'),own_draw:L('gorvan','draw_01','draw_02','draw_03'),
    curse_taken:L('gorvan','curse_received_01','curse_01'),curse_landed:L('gorvan','curse_02','good_move_04'),stop_given:L('gorvan','stop_01'),stop_taken:L('gorvan','stop_02'),king:L('gorvan','king_01','king_02'),
    other_one_card:L('gorvan','player_one_card_01','player_one_card_02','player_one_card_03','player_one_card_04'),own_one_card:L('gorvan','one_card_01','one_card_02','one_card_03'),
    round_win:L('gorvan','round_win_01','round_win_02','round_win_03'),round_loss:L('gorvan','round_loss_01','round_loss_02','round_loss_03'),
    match_win:L('gorvan','match_win_01','match_win_02','match_win_03','match_win_04'),match_loss:L('gorvan','match_loss_01','match_loss_02','match_loss_03','match_loss_04')
  }),
  // The Bounty Hunter (v113): the quietest guest of all. A crowded table mostly gets his
  // helmet turning; when he does speak it is short. His Crossbow lines stay at the Duel
  // table (a Tavern Crossbow is too busy a moment for a remark). "Your move." and the idle
  // "Good." are Duel-only too: at a four-seat table they could address the wrong person.
  bounty_hunter:Object.freeze({
    intro:L('bounty_hunter','intro_01','intro_02','intro_03','intro_04','intro_05'),
    idle:L('bounty_hunter','idle_02','idle_04','idle_07'),slow:L('bounty_hunter','idle_01','idle_03','idle_06'),
    other_good_move:L('bounty_hunter','player_good_move_01','player_good_move_02','player_good_move_03','player_good_move_04','player_good_move_05'),
    own_good_move:L('bounty_hunter','good_move_01','good_move_02','good_move_03','good_move_04'),
    other_draw:L('bounty_hunter','player_draw_02','player_draw_03'),own_draw:L('bounty_hunter','draw_01','draw_02','draw_04'),
    curse_taken:L('bounty_hunter','curse_received_01','curse_received_02'),curse_landed:L('bounty_hunter','curse_01','curse_02'),
    stop_given:L('bounty_hunter','stop_01','stop_02'),own_king:L('bounty_hunter','king_01','king_02'),
    other_one_card:L('bounty_hunter','player_one_card_01','player_one_card_02','player_one_card_03','player_one_card_04'),own_one_card:L('bounty_hunter','one_card_01','one_card_02'),
    round_win:L('bounty_hunter','round_win_01','round_win_02','round_win_03','round_win_04'),round_loss:L('bounty_hunter','round_loss_01','round_loss_02','round_loss_03','round_loss_04'),
    match_win:L('bounty_hunter','match_win_01','match_win_02','match_win_03','match_win_04'),match_loss:L('bounty_hunter','match_loss_01','match_loss_02','match_loss_03','match_loss_04')
  })
});

// "Still lucky." only follows his own "Lucky." earlier in the same match.
const REQUIRES=Object.freeze({bramm_player_good_move_02:'bramm_player_good_move_01'});
// Lines that are only true in a particular moment, judged from the speaker's seat.
const VOICE_WHEN=Object.freeze({
  // "I have had enough of kings." — a King that just broke HIS Curse. "Ah. Royalty." otherwise.
  gorvan_king_02:(c,seat)=>!!c.victim&&c.victim===seat,gorvan_king_01:(c,seat)=>c.victim!==seat,
  // "Unfortunate." / "My condolences." are for a real haul.
  gorvan_good_move_04:c=>(c.amount||0)>=4||(c.victimCount??9)<=3,gorvan_player_draw_03:c=>(c.amount||0)>=4,
  veyra_player_draw_02:c=>(c.amount||0)>=4,
  // "Take two." only when it is literally two; "Bad hand." / "Happens." only for a real haul.
  bounty_hunter_curse_01:c=>(c.amount||0)===2,bounty_hunter_player_draw_02:c=>(c.amount||0)>=4,bounty_hunter_player_draw_03:c=>(c.amount||0)>=4,
  // "Didn't expect that." is significant for him: only for a move that really hurt someone.
  bounty_hunter_player_good_move_03:c=>(c.amount||0)>=4||(c.victimCount??9)<=2
});
// Two-beat performances by one guest: Ragna's "QUIET!" … "Thank you."; Gorvan's pulse
// remark and its retraction; his old rules and "No. Before your time."
const FOLLOW_UPS=Object.freeze({ragna_idle_04:{voice:'ragna_idle_05',chance:.6,delay:900,repeatable:true},gorvan_idle_04:{voice:'gorvan_idle_05',chance:.9,delay:700},gorvan_flavor_02:{voice:'gorvan_flavor_03',chance:.85,delay:1100}});

// How readily each guest talks (Edrin especially little: he is only half watching;
// Gorvan least of all: silence suits him; Veyra, v111, between Edrin and Bramm).
// The Bounty Hunter (v113) least of everyone: most moments at a table do not require a reaction.
export const TAVERN_GUEST_TALK=Object.freeze({kesh:1,edrin:.6,ragna:1,bramm:1.15,veyra:.7,gorvan:.5,bounty_hunter:.32});
// A guest whose results are worth more than his chatter: the Hunter says almost nothing all
// evening, but he does close a match (professional closure) more often than not.
export const TAVERN_RESULT_TALK=Object.freeze({bounty_hunter:.8});
// Ordinary (casual and last-card) lines a match for the quietest guests: [alone, with company].
export const TAVERN_LINE_CAP=Object.freeze({bounty_hunter:Object.freeze([3,2])});
// Chance that an eligible moment produces a line, for one guest at the table, before
// cooldowns and budgets. Most moments stay silent.
export const TAVERN_TRIGGER_CHANCE=Object.freeze({
  intro:.55,idle:.45,slow:.35,taunt:.18,mock:.1,shout:.22,
  other_good_move:.2,own_good_move:.14,setback:.3,surprised:.5,other_draw:.22,own_draw:.12,self_mistake:.65,
  skip:.25,curse:.2,reverse:.14,king:.24,brutal:.45,omen:.55,
  curse_taken:.3,curse_landed:.2,stop_given:.22,stop_taken:.22,own_king:.24,
  other_one_card:.3,own_one_card:.3,
  round_win:.35,round_loss:.12,match_win:.85,match_loss:.5
});
const HIGH=new Set(['other_one_card','own_one_card']),RESULT=new Set(['round_win','round_loss','match_win','match_loss']),INTRO='intro';
// Two or three guests share the moments; they do not double (or triple) them.
// v107: more talk — two or three guests share less of each other's moments than before (was .6 / .45).
export const TWO_GUEST_SCALE=.8,THREE_GUEST_SCALE=.65;
// One ordinary line per hand for the whole table, one last-card line per hand, and at most three
// non-result lines per guest per match (two when two guests share the table): a guest says
// roughly 2–5 things over five hands, and a banter is a once-in-a-while treat.
// v105: the guests trade lines more readily. Base odds roughly doubled, authored per-exchange
// odds scaled by `banterBoost` (capped at `banterChanceCap`), up to four exchanges a match with a
// 25 s gap, and an exchange no longer waits on the per-guest line cap or on a casual line already
// said this hand (it still needs the table quiet: casualGap / casualEvents, and at most two
// table moments per hand).
// v107: the guests talk more — 10 s and 2 actions between casual lines (was 15 s / 3), two casual moments a hand
// (was one), 5 lines per guest a match (4 with company; was 3 / 2), up to six exchanges a match, two a hand,
// and at most one exchange about the player a hand.
export const TAVERN_TIMING=Object.freeze({casualGap:10000,casualEvents:2,highGap:5000,banterGap:25000,perGuestCap:5,pairGuestCap:4,casualPerRound:2,banterChance:.22,idleBanterChance:.4,banterBoost:1.6,banterChanceCap:.85,maxBanters:6,banterPerRound:2,playerBanterPerRound:1,
  // v108 chatter: talk between moves that does not depend on the cards (the 'idle' event). Its own allowance
  // (two a hand), its own quiet gap, outside the per-guest cap and the hand's two casual moments.
  chatterGap:8000,chatterPerRound:2,chatterPerGuest:3,
  // v109: the gaps between lines inside an exchange are about half what they were (authored pauses × .5).
  banterPauseScale:.5,
  // v109: a long conversation (4+ lines) never starts when someone is down to their last two cards.
  longBanterLines:4,longBanterMinCards:3});
// Moments that are not about a card: a quiet stretch, or the start of a hand. Their talk keeps its own allowance.
const CHATTER=new Set(['idle','round_start']);
// Chatter lines per guest per match (the quiet ones say less).
export const TAVERN_CHATTER_CAP=Object.freeze({edrin:2,gorvan:2,bounty_hunter:1});

// Silent faces: what each guest's face does when something happens near them.
const FACES=Object.freeze({
  kesh:{own_draw:['bad_draw','save_for_later'],other_one_card:['player_one_card'],own_one_card:['kesh_one_card','road_clear'],other_good_move:['interesting_choice','close_observation'],own_good_move:['good_move_satisfaction','expected_result'],skip:['skip_interrupted'],curse:['curse_observation'],reverse:['reverse_observation'],king:['king_observation'],setback:['plans_disrupted','dry_annoyance'],idle:['watching_fire','drinking','intro_quiet_signs'],surprised:['reconsidering_omen']},
  edrin:{own_draw:['draw_sigh','useless_card'],other_one_card:['player_one_card_notice'],own_one_card:['edrin_one_card_notice'],other_good_move:['mildly_impressed','approving'],own_good_move:['good_move_casual','good_move_thinking'],brutal:['oh_dear','apologetic'],idle:['drinking','idle_distracted','looking_for_drink','mug_in_wrong_hand_search'],other_draw:['sympathetic']},
  ragna:{own_draw:['forced_draw_angry','recovering_focus'],other_one_card:['player_one_card_focus','player_one_card_excited'],own_one_card:['ragna_one_card','finish_strong'],other_good_move:['impressed_good_move','game_gets_interesting'],own_good_move:['strong_move_satisfied','keep_up'],idle:['impatient_focus','eyes_on_table'],self_mistake:['angry_at_self'],other_draw:['player_draw_more_fight']},
  bramm:{own_draw:['14_blame_the_deck'],other_one_card:['17_one_card_sober_shock','20_one_card_panic'],other_good_move:['08_dismissive_lucky'],own_good_move:['10_satisfied_good_move','11_showing_off'],setback:['15_defensive_excuse','09_irritated_lucky'],idle:['34_drinking_relaxed','33_muttering'],other_draw:['12_mock_generous']},
  // Veyra reacts to a good deal with her face: a glance at the play, a wry smile, a
  // raised brow, real surprise. Nothing frantic.
  veyra:{own_draw:['draw_considering','frustrated'],curse_taken:['curse_disapproval'],curse_landed:['amused','approving'],stop_taken:['silent_doubt','frustrated'],stop_given:['stop_pleased'],king:['king_skeptical'],reverse_seen:['observing','curious'],other_one_card:['player_one_card','silent_thinking'],own_one_card:['veyra_one_card','amused'],other_good_move:['approving','surprised','observing'],own_good_move:['strong_move','amused'],idle:['observing','amused','silent_thinking','friendly_smile','curious'],other_draw:['amused','curious'],slow_seen:['amused','silent_doubt']},
  // Gorvan: small glances, a narrower look; never a big face.
  gorvan:{own_draw:['not_ideal','silent_down'],curse_taken:['rude','dry_amusement'],curse_landed:['silent_narrow'],stop_taken:['silent_opponent'],stop_given:['firm_stop'],king:['dry_amusement'],other_one_card:['attentive'],own_one_card:['certainty'],other_good_move:['approval','silent_opponent'],own_good_move:['silent_narrow','certainty'],idle:['silent_down','silent_opponent','curious','reminiscing'],other_draw:['sympathetic'],slow:['silent_opponent']},
  // The Bounty Hunter: body language only, and small. `@actor` turns his helmet toward
  // whoever did it (left, right, or out at the player) — app.js resolves it from the real
  // seating. A last card anywhere is a new problem: professional focus. Never the rare look.
  bounty_hunter:{own_draw:['hand_glance','card_inspect','resigned'],curse_taken:['resigned','fixed_stare'],curse_landed:['hand_glance'],stop_taken:['fixed_stare','doubtful'],stop_given:['firm_stop'],king:['@actor','doubtful'],own_king:['card_inspect'],
    other_one_card:['focus','@actor'],own_one_card:['hand_glance','neutral'],other_good_move:['@actor','approval','@actor'],own_good_move:['card_place','hand_glance'],
    idle:['hand_glance','adjustment','@current','neutral'],other_draw:['@actor'],slow:['@current','fixed_stare'],reverse_seen:['@actor']}
});
// How readily a guest's face reacts at all (1 = as everyone).
const FACE_RATE=Object.freeze({veyra:1.1,gorvan:.75,bounty_hunter:.95});
const RESULT_FACES=Object.freeze({
  kesh:{round_win:'round_win',round_loss:'round_loss',match_win:'match_win',match_loss:'match_loss'},
  edrin:{round_win:'round_win_casual',round_loss:'round_loss',match_win:'match_win_content',match_loss:'match_loss_content'},
  ragna:{round_win:'round_win',round_loss:'round_loss_frustrated',match_win:'match_win_good_fight',match_loss:'match_loss_respect'},
  bramm:{round_win:'27_smug_unbeaten',round_loss:'31_again',match_win:'24_big_victory',match_loss:'30_defeated_sulk'},
  veyra:{round_win:'round_win',round_loss:'round_loss',match_win:'match_win',match_loss:'match_loss'},
  gorvan:{round_win:'certainty',round_loss:'sincere_nod',match_win:'pleasant',match_loss:'sincere_nod'},
  // Near-neutral, by design: no celebration, immediate acceptance.
  bounty_hunter:{round_win:'neutral',round_loss:'neutral',match_win:'neutral',match_loss:'approval'}
});

// v113: on how many evenings a banter subject is open at all (rolled once per match, kept on
// restore). The Bounty Hunter's Gorvan thread should be discovered gradually, not every match.
export const TAVERN_TOPIC_ODDS=Object.freeze({gorvan:.45,later:.2,trio:.35,drink:.4});
// Once "Maybe later." has been heard on some evening, its subject opens even more rarely.
export const TAVERN_TOPIC_HEARD_SCALE=Object.freeze({later:.35,drink:.6});
// Exchanges a guest takes part in, a match (the Hunter: one meaningful exchange now and then).
export const TAVERN_BANTER_GUEST_CAP=Object.freeze({bounty_hunter:2});

// ── Banter: authored exchanges, each ONE performance ─────────────────────────
// `lines` are [guest, voice] (or [guest, voice, pause ms]) in authored order. Each
// exchange runs at most once a match, at most two a match, and only when every line
// is literally true at that moment. Silence beats a wrong line. `audio:'en'` marks an
// exchange recorded only in English (banter.js): in Hebrew it is text only.
// `requires` names an exchange that must have been heard before (on any evening).
const brutal=c=>(c.amount||0)>=4||(c.victimCount??9)<=3;
const H='bounty_hunter',HUNTER=Object.freeze({audio:'en',echo:true,chance:.2,pauseScale:.85}),HUNTER_TRIO=Object.freeze({...HUNTER,chance:.12});
const B=(id,on,lines,extra={})=>Object.freeze({id,on,lines:Object.freeze(lines.map(item=>Object.freeze(item))),audio:'all',...extra});
export const TAVERN_BANTER=Object.freeze([
  B('silence_apparently','idle',[['ragna','ragna_idle_04'],['edrin','edrin_idle_01']]),
  B('pay_attention','slow',[['ragna','ragna_idle_02'],['edrin','edrin_idle_02']],{when:(c,s)=>c.current===s.edrin}),
  B('one_card_pressure','one_card',[['ragna','ragna_one_card_02'],['edrin','edrin_idle_01']],{when:(c,s)=>c.actor===s.ragna,chance:.1}),
  B('demands_admiration','good_move',[['bramm','bramm_bramm_good_move_02'],['kesh','kesh_player_good_move_03']],{when:(c,s)=>c.actor===s.bramm}),
  B('tavern_reviews','idle',[['bramm','bramm_idle_02'],['edrin','edrin_idle_03']]),
  B('keep_up','good_move',[['ragna','ragna_good_move_02'],['bramm','bramm_excuse_01']],{when:(c,s)=>c.actor===s.ragna&&c.victim===s.bramm}),
  B('two_opinions','good_move',[['ragna','ragna_player_good_move_01'],['bramm','bramm_player_good_move_01']],{when:(c,s)=>c.actor!==s.ragna&&c.actor!==s.bramm}),
  // Edrin's apologies need a genuinely brutal Curse of his (the same test as his own "brutal" line).
  B('sorry_doesnt_count','penalty',[['edrin','edrin_brutal_move_01'],['bramm','bramm_excuse_01']],{when:(c,s)=>c.source===s.edrin&&c.victim===s.bramm&&brutal(c)}),
  B('oh_dear_damn','penalty',[['edrin','edrin_brutal_move_02'],['ragna','ragna_draw_01']],{when:(c,s)=>c.source===s.edrin&&c.victim===s.ragna&&brutal(c)}),
  B('victory_thirst','match_end',[['bramm','bramm_win_09'],['edrin','edrin_match_loss_03']],{when:(c,s)=>c.champion===s.bramm,chance:.4}),
  B('quiet_bramm','slow',[['bramm','bramm_taunt_02'],['ragna','ragna_idle_04']],{when:(c,s)=>c.current!==s.bramm&&c.current!==s.ragna}),
  // A setback is Bramm's reading of a Shield, a King or a big Curse landing on him.
  B('house_rule',['skip','king','penalty'],[['bramm','bramm_excuse_02'],['kesh','kesh_annoyed_03']],{when:(c,s,type)=>c.victim===s.bramm&&(type!=='penalty'||(c.amount||0)>=4)}),

  // ── Veyra (v104; curated v111) ──
  // Veyra + Kesh: she points something out; he is already looking. Kept rare.
  // (v111 retired "Curious? It's screaming." and Edrin's bones-and-flame lecture.)
  B('veyra_kesh_flame','idle',[['veyra','veyra_banter_kesh_01a'],['kesh','kesh_banter_veyra_01b',900],['veyra','veyra_banter_kesh_01c',450]],{chance:.2}),
  // Veyra + Ragna: deliberately two lines. That is the whole joke.
  B('veyra_ragna_focus',['idle','slow'],[['veyra','veyra_banter_ragna_01a'],['ragna','ragna_banter_veyra_01d',420]],{chance:.2,when:(c,s,type)=>type==='idle'||c.current===s.veyra||c.current===s.ragna}),

  // ── Gorvan (v104): English recordings only — text only in Hebrew ──
  B('gorvan_bramm_lord',['intro','idle'],[['bramm','bramm_banter_gorvan_01a'],['gorvan','gorvan_title_01',900]],{audio:'en'}),
  B('gorvan_bramm_noble','idle',[['bramm','bramm_banter_gorvan_02a'],['gorvan','gorvan_curse_received_01',800]],{audio:'en'}),
  B('gorvan_bramm_again',['intro','idle'],[['bramm','bramm_banter_gorvan_03a'],['gorvan','gorvan_title_04',1000]],{audio:'en',requires:'gorvan_bramm_lord',chance:.3}),
  B('gorvan_ragna_lord',['intro','idle'],[['ragna','ragna_banter_gorvan_01a'],['gorvan','gorvan_title_03',700]],{audio:'en'}),
  B('gorvan_ragna_sunrise','slow',[['ragna','ragna_banter_gorvan_02a'],['gorvan','gorvan_idle_01',900]],{audio:'en',when:(c,s)=>c.current===s.gorvan,chance:.4}),
  B('gorvan_edrin_voice','idle',[['edrin','edrin_banter_gorvan_01a'],['gorvan','gorvan_idle_03',1000]],{audio:'en',when:(c,s,type,d)=>d.spoke('gorvan')}),
  B('gorvan_edrin_relax','idle',[['edrin','edrin_banter_gorvan_02a'],['gorvan','gorvan_idle_02',900]],{audio:'en'}),
  B('gorvan_kesh_night','idle',[['kesh','kesh_banter_gorvan_01a'],['gorvan','gorvan_idle_03',1100]],{audio:'en'}),
  B('gorvan_kesh_patient','slow',[['kesh','kesh_banter_gorvan_02a'],['gorvan','gorvan_idle_01',1000]],{audio:'en',when:(c,s)=>c.current!==s.gorvan&&c.current!==s.kesh,chance:.3}),
  // Veyra + Gorvan: a witch who notices odd things, and a man who would rather she didn't.
  B('gorvan_veyra_flame','idle',[['veyra','veyra_banter_gorvan_02a'],['gorvan','gorvan_idle_03',900]],{audio:'en',chance:.2}),
  B('gorvan_veyra_shadow',['intro','idle'],[['veyra','veyra_banter_gorvan_03a'],['gorvan','gorvan_idle_05',900]],{audio:'en',chance:.2}),

  // ── v106: thirteen new exchanges (English recordings; Hebrew is subtitle text) ──
  // The three pairs who had nothing to say to each other.
  B('veyra_bramm_warning','good_move',[['veyra','veyra_banter_bramm_01a'],['bramm','bramm_banter_veyra_01b',700]],{audio:'en',when:(c,s)=>c.actor===s.bramm}),
  B('veyra_bramm_destiny','one_card',[['bramm','bramm_banter_veyra_02a'],['veyra','veyra_banter_bramm_02b',700],['bramm','bramm_banter_veyra_02c',550]],{audio:'en',when:(c,s)=>c.actor===s.bramm}),
  B('edrin_kesh_stone','idle',[['edrin','edrin_banter_kesh_01a'],['kesh','kesh_banter_edrin_01b',900],['edrin','edrin_banter_kesh_01c',650]],{audio:'en'}),
  B('edrin_kesh_strategy','good_move',[['edrin','edrin_banter_kesh_02a'],['kesh','kesh_banter_edrin_02b',800],['edrin','edrin_banter_kesh_02c',700]],{audio:'en',when:(c,s)=>c.actor===s.kesh}),
  B('ragna_kesh_thinking','slow',[['ragna','ragna_banter_kesh_01a'],['kesh','kesh_banter_ragna_01b',900],['ragna','ragna_banter_kesh_01c',450]],{audio:'en',when:(c,s)=>c.current===s.kesh}),
  B('ragna_kesh_course','reverse',[['kesh','kesh_banter_ragna_02a'],['ragna','ragna_banter_kesh_02b',500],['kesh','kesh_banter_ragna_02c',1000],['ragna','ragna_banter_kesh_02d',500]],{audio:'en',when:(c,s)=>c.actor===s.ragna}),
  // Existing pairs, a second exchange each.
  B('veyra_ragna_sacred','idle',[['veyra','veyra_banter_ragna_02a'],['ragna','ragna_banter_veyra_02b',600],['veyra','veyra_banter_ragna_02c',500],['ragna','ragna_banter_veyra_02d',600]],{audio:'en'}),
  B('veyra_edrin_bones','idle',[['veyra','veyra_banter_edrin_02a'],['edrin','edrin_banter_veyra_02b',800],['veyra','veyra_banter_edrin_02c',500],['edrin','edrin_banter_veyra_02d',900]],{audio:'en'}),
  // Gorvan in his own recorded words.
  B('gorvan_bramm_speech','penalty',[['gorvan','gorvan_banter_bramm_04a'],['bramm','bramm_banter_gorvan_04b',500],['gorvan','gorvan_banter_bramm_04c',1000]],{audio:'en',when:(c,s)=>c.victim===s.bramm&&(c.amount||0)===4}),
  B('gorvan_ragna_hurry','slow',[['ragna','ragna_banter_gorvan_03a'],['gorvan','gorvan_banter_ragna_03b',900],['ragna','ragna_banter_gorvan_03c',500],['gorvan','gorvan_banter_ragna_03d',1100]],{audio:'en',when:(c,s)=>c.current===s.gorvan}),
  B('gorvan_edrin_wine','idle',[['edrin','edrin_banter_gorvan_03a'],['gorvan','gorvan_banter_edrin_03b',800],['edrin','edrin_banter_gorvan_03c',900]],{audio:'en'}),
  // Best right after Kesh has consulted his stone; otherwise a quiet stretch.
  B('gorvan_kesh_future',['omen','idle'],[['kesh','kesh_banter_gorvan_03a'],['gorvan','gorvan_banter_kesh_03b',1000]],{audio:'en',when:(c,s,type)=>type!=='omen'||(c.actor===s.kesh&&c.phase==='reading')}),
  B('gorvan_veyra_seven','penalty',[['veyra','veyra_banter_gorvan_04a'],['gorvan','gorvan_banter_veyra_04b',1000]],{audio:'en',when:(c,s)=>c.source===s.gorvan&&brutal(c)}),

  // ── v107: the player joins the conversation (the human is always seat p0) ──
  // `player`: at most one such exchange a hand. `glance`: a silent look at the player once it ends.
  // `echo`: may repeat words already heard (Bramm's "Lucky." is the point of the joke).
  // "That's the third time" — so only once Bramm has already called the player lucky this match.
  B('bramm_ragna_lucky_again','good_move',[['bramm','bramm_banter_ragna_04a'],['ragna','ragna_banter_bramm_04b',600],['bramm','bramm_banter_ragna_04c',550]],{audio:'en',player:true,echo:true,when:(c,s,type,d)=>c.actor==='p0'&&['bramm_player_good_move_01','bramm_player_good_move_02'].some(d.said),glance:[['ragna','impressed_good_move',1700]]}),
  B('ragna_edrin_play_already','slow',[['ragna','ragna_banter_edrin_05a'],['edrin','edrin_banter_ragna_05b',900]],{audio:'en',player:true,when:c=>c.current==='p0',glance:[['ragna','impatient_focus',1400]]}),
  B('kesh_edrin_balance','one_card',[['kesh','kesh_banter_edrin_03a'],['edrin','edrin_banter_kesh_03b',700],['kesh','kesh_banter_edrin_03c',800]],{audio:'en',player:true,when:c=>c.actor==='p0',glance:[['edrin','player_one_card_notice',1700]]}),
  B('veyra_gorvan_prophecy','king',[['veyra','veyra_banter_gorvan_05a'],['gorvan','gorvan_banter_veyra_05b',900]],{audio:'en',player:true,when:c=>c.actor==='p0',glance:[['veyra','silent_doubt',1700]]}),

  // ── v109: Tavern Conversations Vol. 3 ──
  // Openings: the start of the match (intro) or of a hand (round_start). Three-handed ones are kept rare (chance).
  B('vampire_concern',['intro','round_start'],[['edrin','edrin_banter_gorvan_veyra_01a'],['gorvan','gorvan_banter_edrin_veyra_01b',500],['edrin','edrin_banter_gorvan_veyra_01c',450],['veyra','veyra_banter_edrin_gorvan_01d',700],['edrin','edrin_banter_gorvan_veyra_01e',1400]],{audio:'en',chance:.3}),
  B('bramm_unbeaten',['intro'],[['bramm','bramm_banter_edrin_ragna_01a'],['ragna','ragna_banter_bramm_edrin_01b',500],['bramm','bramm_banter_edrin_ragna_01c',400],['edrin','edrin_banter_bramm_ragna_01d',700],['bramm','bramm_banter_edrin_ragna_01e',350],['edrin','edrin_banter_bramm_ragna_01f',700]],{audio:'en',chance:.35,topic:'unbeaten'}),
  B('gorvan_ragna_bedtime',['intro','round_start','idle'],[['gorvan','gorvan_banter_ragna_04a'],['ragna','ragna_banter_gorvan_04b',450],['gorvan','gorvan_banter_ragna_04c',500],['ragna','ragna_banter_gorvan_04d',60],['gorvan','gorvan_banter_ragna_04e',900],['ragna','ragna_banter_gorvan_04f',400]],{audio:'en'}),
  B('gorvan_kesh_old_tavern',['intro','round_start','idle'],[['kesh','kesh_banter_gorvan_04a'],['gorvan','gorvan_banter_kesh_04b',600],['kesh','kesh_banter_gorvan_04c',500],['gorvan','gorvan_banter_kesh_04d',700],['kesh','kesh_banter_gorvan_04e',1200]],{audio:'en'}),
  B('edrin_ragna_wager',['intro'],[['edrin','edrin_banter_ragna_06a'],['ragna','ragna_banter_edrin_06b',500],['edrin','edrin_banter_ragna_06c',500],['ragna','ragna_banter_edrin_06d',400],['edrin','edrin_banter_ragna_06e',700],['ragna','ragna_banter_edrin_06f',350],['edrin','edrin_banter_ragna_06g',500]],{audio:'en'}),
  // Mid-game: about nothing in particular.
  B('edrin_kesh_interesting_stone',['idle','omen'],[['edrin','edrin_banter_kesh_04a'],['kesh','kesh_banter_edrin_04b',600],['edrin','edrin_banter_kesh_04c',400],['kesh','kesh_banter_edrin_04d',600],['edrin','edrin_banter_kesh_04e',800]],{audio:'en',when:(c,s,type)=>type!=='omen'||(c.actor===s.kesh&&c.phase==='reading')}),
  // Bramm feels cursed only once the table has really been hard on him (two setbacks or more this match).
  B('bramm_veyra_cursed_table','idle',[['bramm','bramm_banter_veyra_03a'],['veyra','veyra_banter_bramm_03b',500],['bramm','bramm_banter_veyra_03c',450],['veyra','veyra_banter_bramm_03d',500],['bramm','bramm_banter_veyra_03e',450],['veyra','veyra_banter_bramm_03f',1200]],{audio:'en',when:(c,s,type,d)=>d.setbacks(s.bramm)>=2}),
  // Later in the evening (round 3 or after), when there has been time to get to know each other.
  B('gorvan_edrin_remembering','idle',[['edrin','edrin_banter_gorvan_04a'],['gorvan','gorvan_banter_edrin_04b',500],['edrin','edrin_banter_gorvan_04c',500],['gorvan','gorvan_banter_edrin_04d',700],['edrin','edrin_banter_gorvan_04e',700],['gorvan','gorvan_banter_edrin_04f',1300],['edrin','edrin_banter_gorvan_04g',700]],{audio:'en',when:c=>(c.round||0)>=3}),

  // ── v113: the Bounty Hunter (English recordings only — text only in Hebrew) ──
  // Every one is rare (`chance`), quiet and spacious (`pauseScale` keeps the authored pauses
  // nearly whole), and he takes part in at most two a match (TAVERN_BANTER_GUEST_CAP).
  // `topic`: exchanges on one subject share an evening — at most one a match, and the
  // subject is only "open" on some evenings at all (TAVERN_TOPIC_ODDS). `needs`: someone who
  // must be at the table though they do not speak. The Gorvan thread is professional risk
  // assessment, never fear, and only ever with Gorvan actually present.
  B('hunter_gorvan_wanted',['intro','idle'],[[H,'bounty_hunter_banter_gorvan_01a'],['gorvan','gorvan_banter_bounty_hunter_01b',800],[H,'bounty_hunter_banter_gorvan_01c',1500]],{...HUNTER,topic:'gorvan'}),
  B('hunter_gorvan_let_in','idle',[[H,'bounty_hunter_banter_gorvan_02a'],['gorvan','gorvan_banter_bounty_hunter_02b',900],[H,'bounty_hunter_banter_gorvan_02c',800]],{...HUNTER,topic:'gorvan'}),
  B('hunter_gorvan_uncomfortable','idle',[['gorvan','gorvan_banter_bounty_hunter_03a'],[H,'bounty_hunter_banter_gorvan_03b',600],['gorvan','gorvan_banter_bounty_hunter_03c',1200],[H,'bounty_hunter_banter_gorvan_03d',600]],{...HUNTER,topic:'gorvan'}),
  B('hunter_edrin_helmet',['idle','round_start'],[['edrin','edrin_banter_bounty_hunter_01a'],[H,'bounty_hunter_banter_edrin_01b',600],['edrin','edrin_banter_bounty_hunter_01c',700],[H,'bounty_hunter_banter_edrin_01d',600]],{...HUNTER}),
  B('hunter_edrin_vampire','idle',[[H,'bounty_hunter_banter_edrin_02a'],['edrin','edrin_banter_bounty_hunter_02b',900],[H,'bounty_hunter_banter_edrin_02c',600],['edrin','edrin_banter_bounty_hunter_02d',1000],[H,'bounty_hunter_banter_edrin_02e',1400]],{...HUNTER,topic:'gorvan',needs:['gorvan']}),
  B('hunter_ragna_coin',['intro','idle','round_start'],[['ragna','ragna_banter_bounty_hunter_01a'],[H,'bounty_hunter_banter_ragna_01b',700],['ragna','ragna_banter_bounty_hunter_01c',600]],{...HUNTER}),
  B('hunter_ragna_standard','idle',[[H,'bounty_hunter_banter_ragna_02a'],['ragna','ragna_banter_bounty_hunter_02b',600],[H,'bounty_hunter_banter_ragna_02c',1000],['ragna','ragna_banter_bounty_hunter_02d',500]],{...HUNTER,topic:'gorvan',needs:['gorvan']}),
  B('hunter_kesh_road','idle',[['kesh','kesh_banter_bounty_hunter_01a'],[H,'bounty_hunter_banter_kesh_01b',900],['kesh','kesh_banter_bounty_hunter_01c',900],[H,'bounty_hunter_banter_kesh_01d',900]],{...HUNTER}),
  B('hunter_kesh_face',['intro','idle'],[['kesh','kesh_banter_bounty_hunter_02a'],[H,'bounty_hunter_banter_kesh_02b',900],['kesh','kesh_banter_bounty_hunter_02c',1000]],{...HUNTER}),
  B('hunter_veyra_blocking','idle',[['veyra','veyra_banter_bounty_hunter_01a'],[H,'bounty_hunter_banter_veyra_01b',500],['veyra','veyra_banter_bounty_hunter_01c',450],[H,'bounty_hunter_banter_veyra_01d',600]],{...HUNTER}),
  // "Maybe later." — one tiny crack in the monotone. Its own topic, open on few evenings and
  // rarer still once heard. No follow-up, no romance state: nothing remembers it but `heard`.
  B('hunter_veyra_later','idle',[['veyra','veyra_banter_bounty_hunter_02a'],[H,'bounty_hunter_banter_veyra_02b',500],['veyra','veyra_banter_bounty_hunter_02c',700],[H,'bounty_hunter_banter_veyra_02d',1000]],{...HUNTER,topic:'later'}),
  B('hunter_bramm_worth',['idle','good_move'],[['bramm','bramm_banter_bounty_hunter_01a'],[H,'bounty_hunter_banter_bramm_01b',700],['bramm','bramm_banter_bounty_hunter_01c',500],[H,'bounty_hunter_banter_bramm_01d',700]],{...HUNTER,when:(c,s,type)=>type!=='good_move'||c.actor===s.bramm}),
  B('hunter_bramm_unbeaten',['intro','idle'],[['bramm','bramm_banter_bounty_hunter_02a'],[H,'bounty_hunter_banter_bramm_02b',500],['bramm','bramm_banter_bounty_hunter_02c',700],[H,'bounty_hunter_banter_bramm_02d',800]],{...HUNTER,topic:'unbeaten'}),
  // Three-person sequences: much rarer than two (their own topic: at most one a match, on
  // some evenings only), atomic, and with room between the lines.
  B('hunter_vampire_trio',['idle','round_start'],[[H,'bounty_hunter_chitchat_gorvan_edrin_01a'],['edrin','edrin_chitchat_bounty_hunter_gorvan_01b',700],[H,'bounty_hunter_chitchat_gorvan_edrin_01c',600],['gorvan','gorvan_chitchat_bounty_hunter_edrin_01d',900],[H,'bounty_hunter_chitchat_gorvan_edrin_01e',700]],{...HUNTER_TRIO,topic:['gorvan','trio']}),
  B('hunter_shadow_trio','idle',[['veyra','veyra_chitchat_bounty_hunter_gorvan_01a'],[H,'bounty_hunter_chitchat_veyra_gorvan_01b',600],['gorvan','gorvan_chitchat_bounty_hunter_veyra_01c',900],[H,'bounty_hunter_chitchat_veyra_gorvan_01d',600]],{...HUNTER_TRIO,topic:['gorvan','trio']}),
  B('hunter_orc_trio',['idle','round_start'],[['bramm','bramm_chitchat_bounty_hunter_ragna_01a'],[H,'bounty_hunter_chitchat_bramm_ragna_01b',500],['bramm','bramm_chitchat_bounty_hunter_ragna_01c',500],[H,'bounty_hunter_chitchat_bramm_ragna_01d',600],['ragna','ragna_chitchat_bounty_hunter_bramm_01e',600]],{...HUNTER_TRIO,topic:'trio'}),
  B('hunter_nothing_trio',['intro','idle'],[['veyra','veyra_chitchat_bounty_hunter_kesh_01a'],['kesh','kesh_chitchat_bounty_hunter_veyra_01b',1000],[H,'bounty_hunter_chitchat_veyra_kesh_01c',1100]],{...HUNTER_TRIO,topic:'trio'}),

  // ── v115 ──
  // A line may carry listener faces: [guest, voice, pause, {react:[[guest, expression, delay ms]]}]. At that
  // line's start (after `delay`) the listener pulls that face and holds it until they speak or the exchange ends.
  // `hush`: once the exchange ends, the table stays quiet this long (nobody says anything; the game simply goes on).
  // "A Big, Strong Man": a quiet moment. Bramm cuts Ragna off; Veyra lets "Perhaps" hang; his swagger sours into a
  // scowl while Ragna roars with laughter; then an awkward silence before he answers. Authored pauses play as written.
  B('veyra_ragna_bramm_strong_man',['idle','round_start'],[
    ['veyra','veyra_banter_ragna_bramm_01a'],
    ['ragna','ragna_banter_veyra_bramm_01b',450],
    ['bramm','bramm_banter_veyra_ragna_01c',0,{react:[['ragna','impatient_focus',900],['veyra','silent_doubt',1400]]}],
    ['veyra','veyra_banter_ragna_bramm_01d',650,{react:[['bramm','02_intro_boast',0],['bramm','29_defeated_disbelief',4300]]}],
    ['ragna','ragna_banter_veyra_bramm_01e',250,{react:[['veyra','amused',300],['bramm','09_irritated_lucky',900]]}],
    ['bramm','bramm_banter_veyra_ragna_01f',1700,{react:[['ragna','round_win',200]]}],
    ['veyra','veyra_banter_ragna_bramm_01g',450,{react:[['bramm','33_muttering',600]]}]
  ],{audio:'en',chance:.3,pauseScale:1}),
  // Edrin wants another drink. Three variations of one joke: at most one a match (topic 'drink'), open on some
  // evenings only, rarer once heard, and never in the first hand (he has to have been sitting a while).
  // He genuinely shrinks; the apology is quiet. The Hunter's is a sudden, near-military order, then "Thank you."
  // in his usual monotone, and nobody says anything for a moment.
  B('edrin_ragna_drink','idle',[
    ['edrin','edrin_banter_ragna_drink_01a'],
    ['ragna','ragna_banter_edrin_drink_01b',150,{react:[['edrin','scolded',350]]}],
    ['edrin','edrin_banter_ragna_drink_01c',200,{react:[['ragna','calm_after_outburst',1200]]}]
  ],{audio:'en',chance:.35,pauseScale:1,topic:'drink',hush:1800,when:c=>(c.round||0)>=2}),
  B('edrin_bramm_drink','idle',[
    ['edrin','edrin_banter_bramm_drink_01a'],
    ['bramm','bramm_banter_edrin_drink_01b',150,{react:[['edrin','scolded',350]]}],
    ['edrin','edrin_banter_bramm_drink_01c',200,{react:[['bramm','10_satisfied_good_move',1600]]}]
  ],{audio:'en',chance:.35,pauseScale:1,topic:'drink',hush:1800,when:c=>(c.round||0)>=2}),
  B('edrin_hunter_drink','idle',[
    ['edrin','edrin_banter_bounty_hunter_drink_01a'],
    [H,'bounty_hunter_banter_edrin_drink_01b',120,{react:[['edrin','scolded',250]]}],
    ['edrin','edrin_banter_bounty_hunter_drink_01c',150],
    [H,'bounty_hunter_banter_edrin_drink_01d',900,{react:[['edrin','scolded',0]]}]
  ],{...HUNTER,chance:.35,pauseScale:1,topic:'drink',hush:2400,when:c=>(c.round||0)>=2})
]);

export const reactionFor=(guest,voice)=>AUTHORED_CHARACTERS[guest]?.reactions.find(item=>item.voice===voice)||(BANTER_RECORDINGS[voice]?.speaker===guest?banterReaction(voice):null);
export const guestHasVoice=(guest,voice,locale)=>!!AUTHORED_CHARACTERS[guest]?.resolveVoice(voice,locale)||(BANTER_RECORDINGS[voice]?.speaker===guest&&BANTER_RECORDINGS[voice].takes.includes(locale==='he'?'he':'en'));
// Every recording a guest might play at a Tavern table (pools, follow-ups and banter), to warm in the background.
export const allTavernVoices=guest=>[...new Set(Object.values(TAVERN_GUEST_POOLS[guest]||{}).flat()
  .concat(Object.values(FOLLOW_UPS).map(item=>item.voice).filter(voice=>voice.startsWith(`${guest}_`)))
  .concat(TAVERN_BANTER.flatMap(b=>b.lines).filter(([who])=>who===guest).map(([,voice])=>voice)))];

// ── Choosing the company (v114) ──────────────────────────────────────────────
// Settings → "Choose your Tavern opponents": the player seats three voiced guests. As they pick,
// the seats that would talk most with the ones already chosen light up. "Talk" is counted from
// TAVERN_BANTER itself: an exchange is possible at a table when everyone in it (and anyone it
// `needs` present) is seated.
const banterCast=b=>[...new Set([...b.lines.map(([guest])=>guest),...[].concat(b.needs||[])])];
export const tavernExchangesAmong=(group=[])=>TAVERN_BANTER.filter(b=>banterCast(b).every(guest=>group.includes(guest)));
const pickCombos=(items,k)=>k===0?[[]]:items.flatMap((item,i)=>pickCombos(items.slice(i+1),k-1).map(rest=>[item,...rest]));
// `talk[id]`: exchanges this guest would add with the ones already picked. `suggested`: the guests
// that complete the liveliest table — first by conversations with the picked guests, then by all
// conversations at the table; ties keep the cast's order, so the advice never flickers.
export function recommendTavernCompany(picked=[],pool=Object.keys(AUTHORED_CHARACTERS)){
  const chosen=picked.filter(id=>pool.includes(id)).slice(0,3),open=pool.filter(id=>!chosen.includes(id)),need=3-chosen.length;
  const talk=Object.fromEntries(open.map(id=>[id,chosen.length?tavernExchangesAmong([...chosen,id]).filter(b=>{const cast=banterCast(b);return cast.includes(id)&&cast.some(guest=>chosen.includes(guest));}).length:0]));
  if(!chosen.length||need<=0)return {suggested:[],talk,table:need<=0?tavernExchangesAmong(chosen).length:0};
  let best=null;
  for(const rest of pickCombos(open,need)){
    const table=tavernExchangesAmong([...chosen,...rest]),withPicked=table.filter(b=>banterCast(b).some(guest=>chosen.includes(guest))).length;
    if(!best||withPicked>best.withPicked||(withPicked===best.withPicked&&table.length>best.table))best={rest,withPicked,table:table.length};
  }
  return {suggested:best.rest,talk,table:best.table};
}

// `seats` maps seat id → guest id (e.g. {p2:'ragna',p3:'bramm'}). `heard` lists the
// banter exchanges this player has heard on earlier evenings (for running jokes).
export function createTavernDirector({seats={},random=Math.random,now=()=>Date.now(),locale=()=>'en',captions=()=>true,banter=()=>true,initial=null,heard=[]}={}){
  const guestSeats=Object.entries(seats),bySeat=new Map(guestSeats),seatOf=Object.fromEntries(guestSeats.map(([seat,id])=>[id,seat]));
  const scale=guestSeats.length>=3?THREE_GUEST_SCALE:guestSeats.length===2?TWO_GUEST_SCALE:1,T=TAVERN_TIMING;
  const setbacks={...(initial?.setbacks||{})},chatterBy={...(initial?.chatterBy||{})},used=new Set(initial?.used||[]),usedWords=new Set(initial?.usedWords||[]),banters=new Set(initial?.banters||[]),casualBy={...(initial?.casualBy||{})},everHeard=new Set(heard);
  // Banter subjects open tonight: rolled once per match (restored with the match, never re-rolled).
  // Only subjects this table could actually have are rolled (a table without them draws nothing).
  const seatedAll=b=>[...b.lines.map(([guest])=>guest),...(b.needs||[])].every(guest=>seatOf[guest]);
  const topicsOpen=initial?.topicsOpen?{...initial.topicsOpen}:Object.fromEntries(Object.entries(TAVERN_TOPIC_ODDS).filter(([topic])=>TAVERN_BANTER.some(b=>[].concat(b.topic||[]).includes(topic)&&seatedAll(b))).map(([topic,odds])=>{const heardBefore=TAVERN_BANTER.some(b=>[].concat(b.topic||[]).includes(topic)&&heard.includes(b.id));return [topic,random()<odds*(heardBefore?(TAVERN_TOPIC_HEARD_SCALE[topic]??1):1)];}));
  const topicsUsed=new Set(initial?.topicsUsed||[]),banterBy={...(initial?.banterBy||{})};
  let lastSpokenAt=-Infinity,lastBanterAt=-Infinity,eventsSince=99,eventsThisRound=0,casualThisRound=0,chatterThisRound=0,bantersThisRound=0,playerBantersThisRound=0,highThisRound=0,shouts=initial?.shouts||0,lastFaceAt={},log=[...(initial?.log||[])];
  const words=(guest,voice)=>reactionFor(guest,voice)?.caption?.toLowerCase().replace(/[^a-z ]/g,'').trim();
  const lineTrue=(guest,voice,c={})=>{const seat=seatOf[guest],test=VOICE_WHEN[voice];return !test||test(c,seat);};
  const available=(guest,voice,{allowUsed=false,textOnly=false,echo=false}={})=>{
    if(!reactionFor(guest,voice))return false;
    // Text-only (an English-only exchange in Hebrew): the authored Hebrew words must exist.
    if(textOnly){if(!reactionFor(guest,voice).captions?.[locale()==='he'?'he':'en'])return false;}
    else if(!guestHasVoice(guest,voice,locale()))return false;
    if(REQUIRES[voice]&&!used.has(REQUIRES[voice]))return false;
    if(!allowUsed&&(used.has(voice)||(!echo&&usedWords.has(words(guest,voice)))))return false;
    return true;
  };
  const OMEN_BY_PHASE={touch:'kesh_omen_01',reading:'kesh_omen_02',realization:'kesh_omen_03'};
  const pick=(guest,trigger,c={})=>{
    // Each moment of the stone tell has its own line.
    const pool=(trigger==='omen'?[OMEN_BY_PHASE[c.phase]].filter(Boolean):(TAVERN_GUEST_POOLS[guest]?.[trigger]||[])).filter(voice=>available(guest,voice)&&lineTrue(guest,voice,c));
    // Every line is heard at most once a match; when a pool is spent, that guest stays quiet.
    return pool.length?pool[Math.floor(random()*pool.length)]:null;
  };
  const say=(seat,guest,voice,extra={})=>({seat,guest,voice,reaction:reactionFor(guest,voice),...extra});
  const remember=(lines,{banter=null,trigger=null}={})=>{
    for(const line of lines){used.add(line.voice);usedWords.add(words(line.guest,line.voice));log.push({guest:line.guest,voice:line.voice,trigger,banter,at:Math.round(now())});}
    log=log.slice(-30);lastSpokenAt=now();eventsSince=0;
    if(banter){banters.add(banter);everHeard.add(banter);lastBanterAt=now();}
  };
  const cap=guestSeats.length>=2?T.pairGuestCap:T.perGuestCap;
  const capFor=guest=>{const own=TAVERN_LINE_CAP[guest];return own?Math.min(cap,own[guestSeats.length>=2?1:0]):cap;};
  // Whether an exchange may run at all tonight: its subject is open and unused, the people it
  // needs are seated, and no participant has had their share of exchanges this match.
  const banterAllowed=b=>{
    const topics=[].concat(b.topic||[]);if(topics.some(topic=>topicsOpen[topic]===false||topicsUsed.has(topic)))return false;
    if((b.needs||[]).some(guest=>!seatOf[guest]))return false;
    return [...new Set(b.lines.map(([guest])=>guest))].every(guest=>(banterBy[guest]||0)<(TAVERN_BANTER_GUEST_CAP[guest]??Infinity));
  };
  const linesOf=(b,textOnly)=>b.lines.map(([guest,voice,pause,opts],index)=>say(seatOf[guest],guest,voice,{...(index?{pause:Math.round((pause??600+Math.floor(random()*900))*(b.pauseScale??T.banterPauseScale))}:{}),...(textOnly?{silent:true}:{}),...(opts?.react?{react:opts.react.filter(([who])=>seatOf[who]).map(([who,expression,delay])=>({seat:seatOf[who],expression,delay:delay||0}))}:{})}));
  const noteBanter=b=>{for(const topic of [].concat(b.topic||[]))topicsUsed.add(topic);for(const guest of new Set(b.lines.map(([guest])=>guest)))banterBy[guest]=(banterBy[guest]||0)+1;};
  const gateChatter=(...guests)=>now()-lastSpokenAt>=T.chatterGap&&chatterThisRound<T.chatterPerRound&&guests.every(g=>(chatterBy[g]||0)<(TAVERN_CHATTER_CAP[g]??T.chatterPerGuest));
  const gateCasual=guest=>eventsSince>=T.casualEvents&&now()-lastSpokenAt>=T.casualGap&&casualThisRound<T.casualPerRound&&(casualBy[guest]||0)<capFor(guest);
  const gateHigh=guest=>now()-lastSpokenAt>=T.highGap&&highThisRound<1&&(casualBy[guest]||0)<capFor(guest);
  const spoke=guest=>log.some(item=>item.guest===guest&&item.trigger!=='debug');

  // Which trigger an event means for a given guest seat (null: nothing for them).
  function triggerFor(type,seat,guest,c){
    const own=c.actor===seat,modern=guest==='veyra'||guest==='gorvan'||guest==='bounty_hunter';
    switch(type){
      case 'intro':return 'intro';
      case 'round_start':return null;
      case 'idle':return guest==='bramm'&&c.current&&c.current!==seat&&random()<.4?'taunt':guest==='ragna'&&random()<.3?'shout':'idle';
      case 'slow':if(!c.current||c.current===seat)return null;return guest==='veyra'?'slow_seen':'slow';
      case 'move':return guest==='bramm'&&!own&&c.actor?'mock':null;
      case 'good_move':return own?'own_good_move':'other_good_move';
      case 'draw':if(own)return guest==='ragna'&&c.slip?'self_mistake':'own_draw';return guest==='bramm'?'other_draw':null;
      case 'penalty':
        if(modern){if(c.victim===seat)return 'curse_taken';if(c.source===seat)return 'curse_landed';return (c.amount||0)>=4?'other_draw':null;}
        if(c.victim===seat)return (c.amount||0)>=4&&(guest==='bramm'||guest==='kesh')?'setback':'own_draw';
        if(guest==='edrin'&&c.source===seat&&brutal(c))return 'brutal';
        if(guest==='kesh'&&(c.amount||0)>=2)return 'curse';
        return (c.amount||0)>=4?'other_draw':null;
      case 'skip':
        if(modern){if(c.victim===seat)return 'stop_taken';if(c.actor===seat)return 'stop_given';return null;}
        return c.victim===seat?(guest==='kesh'?'skip':guest==='bramm'?'setback':null):null;
      case 'king':
        if(modern)return own?(guest==='bounty_hunter'?'own_king':null):'king';
        if(guest==='kesh')return 'king';return guest==='bramm'&&c.victim===seat?'setback':null;
      case 'reverse':return guest==='kesh'?'reverse':guest==='veyra'||guest==='bounty_hunter'?'reverse_seen':null;
      case 'one_card':return own?'own_one_card':'other_one_card';
      case 'omen':return guest==='kesh'&&c.actor===seat?'omen':null;
      case 'omen_failed':return guest==='kesh'&&c.actor===seat?'surprised':null;
      case 'round_end':return c.winner===seat?'round_win':'round_loss';
      case 'match_end':return c.champion===seat?'match_win':'match_loss';
      default:return null;
    }
  }
  function faceFor(guest,trigger){const options=FACES[guest]?.[trigger];return options?options[Math.floor(random()*options.length)]:null;}

  function tryBanter(type,c){
    const chanceBase=type==='idle'||type==='slow'?T.idleBanterChance:T.banterChance,he=locale()==='he';
    if(!banter()||banters.size>=T.maxBanters||now()-lastBanterAt<T.banterGap)return null;
    // Chatter (a quiet moment, nothing to do with the cards) keeps its own allowance; everything else waits for the table's casual pace.
    if(CHATTER.has(type)){if(!gateChatter())return null;}
    else if(type!=='match_end'&&(now()-lastSpokenAt<T.casualGap||eventsSince<T.casualEvents||casualThisRound>T.casualPerRound||bantersThisRound>=T.banterPerRound))return null;
    const candidates=TAVERN_BANTER.filter(b=>{
      if(![].concat(b.on).includes(type)||banters.has(b.id)||!banterAllowed(b))return false;
      if(b.player&&playerBantersThisRound>=T.playerBanterPerRound)return false;
      if(CHATTER.has(type)&&!gateChatter(...new Set(b.lines.map(([g])=>g))))return false;
      if(b.lines.length>=T.longBanterLines&&type!=='match_end'&&(c.minCards??9)<T.longBanterMinCards)return false;
      if(b.requires&&!everHeard.has(b.requires))return false;
      const guests=[...new Set(b.lines.map(([guest])=>guest))];
      if(!guests.every(guest=>seatOf[guest]))return false;
      // Recorded in English only: voiced in English; in Hebrew, authored text alone — and only if bubbles are on.
      const textOnly=b.audio==='en'&&he;if(textOnly&&!captions())return false;
      if(b.when&&!b.when(c,seatOf,type,{spoke,said:voice=>used.has(voice),setbacks:seat=>setbacks[seat]||0}))return false;
      return b.lines.every(([guest,voice])=>available(guest,voice,{textOnly,echo:!!b.echo}));
    });
    if(type==='slow'||type==='idle')for(const b of [...candidates])if(b.lines.some(([,voice])=>voice==='ragna_idle_04'))if(shouts>=1)candidates.splice(candidates.indexOf(b),1);
    for(const b of candidates.toSorted(()=>random()-.5)){
      if(random()>(b.chance!=null?Math.min(T.banterChanceCap,b.chance*T.banterBoost):chanceBase))continue;
      const textOnly=b.audio==='en'&&he;
      const lines=linesOf(b,textOnly);
      if(b.lines.some(([,voice])=>voice==='ragna_idle_04'))shouts++;
      remember(lines,{banter:b.id,trigger:type});noteBanter(b);
      for(const guest of new Set(b.lines.map(([guest])=>guest)))if(!RESULT.has(type)&&!CHATTER.has(type))casualBy[guest]=(casualBy[guest]||0)+1;
      if(CHATTER.has(type)){chatterThisRound++;for(const g of new Set(b.lines.map(([g])=>g)))chatterBy[g]=(chatterBy[g]||0)+1;}else if(type!=='match_end'){casualThisRound++;bantersThisRound++;}
      if(b.player)playerBantersThisRound++;
      return {banter:b.id,lines,after:(b.glance||[]).map(([guest,expression,duration])=>({seat:seatOf[guest],expression,duration})),hush:b.hush||0};
    }
    return null;
  }

  // v110 rule: the player stalls on their turn → the table always starts an exchange it has not had yet this
  // match, if one fits. No odds and no allowance; still only the truth (each exchange's own conditions), never
  // over a voice, never a long one when someone is down to two cards. Exchanges about a slow player first.
  function stall(c){
    if(c.busy||c.muted||!banter())return null;
    const he=locale()==='he',ctx={...c,current:c.current||'p0'};
    const fits=[];
    for(const b of TAVERN_BANTER){
      if(banters.has(b.id)||!banterAllowed(b))continue;
      const on=[].concat(b.on),type=on.includes('slow')?'slow':on.includes('idle')?'idle':null;if(!type)continue;
      const guests=[...new Set(b.lines.map(([guest])=>guest))];if(!guests.every(guest=>seatOf[guest]))continue;
      if(b.player&&playerBantersThisRound>=T.playerBanterPerRound)continue;
      if(b.lines.length>=T.longBanterLines&&(ctx.minCards??9)<T.longBanterMinCards)continue;
      if(b.requires&&!everHeard.has(b.requires))continue;
      const textOnly=b.audio==='en'&&he;if(textOnly&&!captions())continue;
      if(b.lines.some(([,voice])=>voice==='ragna_idle_04')&&shouts>=1)continue;
      if(b.when&&!b.when(ctx,seatOf,type,{spoke,said:voice=>used.has(voice),setbacks:seat=>setbacks[seat]||0}))continue;
      if(!b.lines.every(([guest,voice])=>available(guest,voice,{textOnly,echo:!!b.echo})))continue;
      fits.push({b,type,textOnly});
    }
    if(!fits.length)return null;
    const aboutPlayer=fits.filter(f=>f.type==='slow'),pool=aboutPlayer.length?aboutPlayer:fits,{b,textOnly}=pool[Math.floor(random()*pool.length)];
    const lines=linesOf(b,textOnly);
    if(b.lines.some(([,voice])=>voice==='ragna_idle_04'))shouts++;
    remember(lines,{banter:b.id,trigger:'stall'});noteBanter(b);
    if(b.player)playerBantersThisRound++;
    return {banter:b.id,lines,after:(b.glance||[]).map(([guest,expression,duration])=>({seat:seatOf[guest],expression,duration})),hush:b.hush||0};
  }

  // One table event → at most one line (or one banter), plus a few silent faces.
  function event(type,c={}){
    if(!guestSeats.length)return {faces:[],lines:[]};
    if(type==='stall'){const plan=stall(c);return {faces:[],lines:plan?.lines||[],banter:plan?.banter||null,after:plan?.after||[],hush:plan?.hush||0};}
    const counted=!['idle','round_start','slow','omen','intro'].includes(type);
    // A setback: a Curse taken, a Shield or a King that lands on a seat.
    if(c.victim&&(type==='penalty'||type==='skip'||type==='king'))setbacks[c.victim]=(setbacks[c.victim]||0)+1;
    if(counted){eventsSince++;eventsThisRound++;}
    const faces=[],guestsInvolved=guestSeats.map(([seat,guest])=>({seat,guest,trigger:triggerFor(type,seat,guest,c)})).filter(item=>item.trigger);
    const result=type==='round_end'||type==='match_end';
    let plan=null;
    if(!c.busy&&!c.muted){
      plan=tryBanter(type,c);
      if(!plan){
        // One line per event at most. Results: the winner first, then (rarely) one of the losing guests.
        const order=result?guestsInvolved.toSorted((a,b)=>(b.trigger.endsWith('win')?1:0)-(a.trigger.endsWith('win')?1:0)||random()-.5):guestsInvolved.toSorted(()=>random()-.5);
        for(const item of order){
          const {seat,guest,trigger}=item,high=HIGH.has(trigger),isResult=RESULT.has(trigger);
          if(trigger==='intro'&&c.introDone)break;
          if(trigger==='shout'&&shouts>=1)continue;
          const chatter=CHATTER.has(type);
          if(!isResult&&trigger!==INTRO&&!(chatter?gateChatter(guest):high?gateHigh(guest):gateCasual(guest)))continue;
          const voice=pick(guest,trigger,{...c,self:seat});if(!voice)continue;
          // One roll per moment for the whole table: the first guest who could speak gets the chance, nobody else.
          const chance=(TAVERN_TRIGGER_CHANCE[trigger]??0)*(isResult?TAVERN_RESULT_TALK[guest]??TAVERN_GUEST_TALK[guest]:TAVERN_GUEST_TALK[guest])*(isResult||trigger===INTRO?1:scale);
          if(random()>chance)break;
          const lines=[say(seat,guest,voice)];
          const follow=FOLLOW_UPS[voice];if(follow&&random()<follow.chance&&available(guest,follow.voice,{allowUsed:!!follow.repeatable}))lines.push(say(seat,guest,follow.voice,{pause:follow.delay}));
          if(trigger==='shout')shouts++;
          remember(lines,{trigger});
          if(chatter){chatterThisRound++;chatterBy[guest]=(chatterBy[guest]||0)+1;}
          else if(!isResult&&trigger!==INTRO){if(high)highThisRound++;else casualThisRound++;casualBy[guest]=(casualBy[guest]||0)+1;}
          plan={lines};break;
        }
      }
    }
    // Faces: everyone involved who is not speaking may react silently; results hold their face.
    const speaking=new Set((plan?.lines||[]).map(line=>line.seat));
    for(const {seat,guest,trigger} of guestsInvolved){
      if(speaking.has(seat))continue;
      if(result){const face=RESULT_FACES[guest]?.[trigger];if(face)faces.push({seat,expression:face,duration:0});continue;}
      const face=faceFor(guest,trigger);if(!face)continue;
      const always=HIGH.has(trigger);
      if(now()-(lastFaceAt[seat]||-Infinity)<2500&&!always)continue;
      if(!always&&random()>(trigger==='idle'?.6:.55)*(FACE_RATE[guest]??1))continue;
      // `@actor` / `@current`: a look toward that seat (app.js resolves the direction from the seating).
      const toward=face==='@actor'?c.actor:face==='@current'?c.current:null;
      if(face.startsWith('@')&&(!toward||toward===seat))continue;
      lastFaceAt[seat]=now();faces.push({seat,expression:toward?'@look':face,...(toward?{toward}:{}),duration:always?2100:1700});
    }
    return {faces,lines:plan?.lines||[],banter:plan?.banter||null,after:plan?.after||[],hush:plan?.hush||0};
  }
  return Object.freeze({
    event,
    beginRound(){casualThisRound=0;chatterThisRound=0;bantersThisRound=0;playerBantersThisRound=0;highThisRound=0;eventsThisRound=0;eventsSince=99;},
    seats:()=>({...seats}),seatOf:guest=>seatOf[guest]||null,
    // Debug: play a given line or banter regardless of chance (still never repeats a banter).
    force(voice){const entry=guestSeats.find(([,guest])=>reactionFor(guest,voice));if(!entry)return null;const lines=[say(entry[0],entry[1],voice)];remember(lines,{trigger:'debug'});return {lines,faces:[]};},
    forceBanter(id){const b=TAVERN_BANTER.find(item=>item.id===id);if(!b||!b.lines.every(([guest])=>seatOf[guest]))return null;const textOnly=b.audio==='en'&&locale()==='he';const lines=linesOf(b,textOnly);remember(lines,{banter:b.id,trigger:'debug'});noteBanter(b);return {lines,faces:[],banter:b.id,hush:b.hush||0};},
    heard:()=>[...everHeard],
    topics:()=>({open:{...topicsOpen},used:[...topicsUsed]}),
    snapshot:()=>({seats:{...seats},setbacks:{...setbacks},chatterBy:{...chatterBy},used:[...used],usedWords:[...usedWords],banters:[...banters],casualBy:{...casualBy},shouts,log:log.map(item=>({...item})),topicsOpen:{...topicsOpen},topicsUsed:[...topicsUsed],banterBy:{...banterBy}}),
    cooldown:()=>({quietMs:Number.isFinite(lastSpokenAt)?Math.round(now()-lastSpokenAt):null,casualReadyInMs:Math.max(0,Math.round(T.casualGap-(now()-lastSpokenAt)))||0,eventsSince,casualThisRound,highThisRound,banterReadyInMs:Math.max(0,Math.round(T.banterGap-(now()-lastBanterAt)))||0,bantersThisMatch:banters.size})
  });
}
