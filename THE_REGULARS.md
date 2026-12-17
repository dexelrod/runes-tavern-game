# The Regulars (v129)

Read `LIVING_TAVERN.md` and `TAVERN_BAR.md` first. The bar and the Duel table are now also places to talk.
What is true about the characters is in `WORLD_BIBLE.md`. It contains every secret in the game.

| File | Job |
|---|---|
| `dist/talk/scripts/*.js` | The writing, one file per person, plus `rumours.js`. Plain script format. |
| `dist/talk/script.js` | Reads the scripts. The format is explained at the top. |
| `dist/talk/engine.js` | What can be talked about now. Conditions are listed in `TESTS`. Pure. |
| `dist/talk/reputation.js` | The names the tavern has for you, and what earns them. |
| `dist/ui/talk.js` | Markup. `app.js` owns the state (section "Conversations"). |

## How it behaves
- At most four topics at a time. The person's own story comes first, then what just happened, then small talk.
- `heard:x` means you know it. `after:x` means you heard it in an earlier conversation. Going straight back to the same person
  within 20 minutes, with no match in between, is the same conversation. Talking to somebody else in between is enough: no timers.
- Stories ask for little: `cards:1` is one match together, `drink` is one drink they accepted, `beaten` is one win in a Duel.
- A hello tagged `word` is something you said that has got round (once, and only with Relationships on); `once` is a personal one. They are raised by the character.
- `bramm/05_impatient: …` inside somebody else's entry is Bramm putting a word in. The entry needs `here:bramm` (Hedda is always there).
- `=key:value` on a reply is remembered. A key belongs to one person: two people sharing one overwrite each other, and a test forbids it. Use it only if something later reads it or plausibly will.
- Every line that claims something about the player needs a condition that proves it. News (`rumours.js`) is authored and never involves the player.
- There is no score. Names come from real deeds, Hedda tells you first, and a name that stops being true stops being used.
- After a match, "Answer" beside the parting word unfolds three replies. It never moves the way to the next match.

## Voices
A recorded greeting may play as you sit down, once per person per visit to the game. The written line waits for it. Nothing else is recorded.

## Settings
Conversations need Written dialogue. With Character memory off they work, but nothing is kept, so stories start over.
With Relationships off nobody gives you a name.

## Saves
New fields in the living record: `aways`, `talks`, `told`, `said`, `lastTalk`, `event`; in the purse: `mine` (what you buy yourself).
Versions are unchanged: older saves and codes open with these empty, and older versions of the game ignore them.

## Adding to it
Choose a face by looking at the picture, not by its name: the names come from moments in a match. Ragna's `dont_distract_me`, `noise_fury`,
`yelling_at_tavern` and `sit_down` are all full shouts, and `judging_wager`, `round_win_too_easy` and `match_win_rematch` are scowls. Her warm ones are
`enjoying_challenge`, `more_like_it`, `round_win` and `match_loss_energized`.

Add an entry to a script. `npm test` checks faces, both languages, lengths, conditions, references and Hebrew that genders the player,
and plays hundreds of evenings to make sure every story can be finished and nothing repeats.

## The paper and the keys (v138)

- A sitting is kept whole on the paper (`talk.log`), oldest first, and scrolls; the choices stay along the foot. Buying a drink and coming back continues it. It is not saved: the book keeps what matters.
- `dist/ui/keys.js`: numbers pick (answers, cards, colours; 0 is the tenth, Shift adds ten), Space goes on, draws or fires, arrows walk the hand, Escape steps back. Every key ends in a click on something visible.
- The labels are always in the markup and show only under `.has-keys`: at once on a computer, elsewhere after the first real key press.
