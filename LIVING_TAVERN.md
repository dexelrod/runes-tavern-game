# The Living Tavern (v121)

The regulars remember you. One small record, kept only in this browser, feeds everything:
greetings, reactions, conversations, the opponents' play, the home screen and the book.

## How it fits together

| File (`dist/living/`) | Job |
|---|---|
| `observer.js` | Watches each move through public events and names the moments: a huge Curse, a Curse that came home, a long Crossbow, a blocked last card, a climb back from a buried hand. Pure. |
| `memory.js` | What is kept: people, results, habits, pages of the book, keepsakes. Versioned, cleaned on load, with a backup copy. |
| `lines.js` | All the written dialogue, English and Hebrew. Each line has a condition that must be literally true. |
| `director.js` | Who speaks, if anyone. One greeting, at most one remark a hand, two conversations a match, one parting word. |
| `book.js` | Turns the memory into the tavern's book. Text only. |

`app.js` holds the hooks (search for "Living Tavern"). The match in progress keeps its notes in
`session.living`, so a reload loses nothing.

## Rules to keep

- **Written lines never speak over recorded ones**, and recorded ones wait for them (`floorTaken`).
- Every Bramm Duel still opens with his recorded introduction. What he remembers follows it.
- Written lines need "Character voices & reactions" and "Captions" on.
- A line rests for 6 matches after it is heard, a conversation for 10.
- Relationships are read from what happened (`bondOf`). There are no points, levels or unlocks to grind.
- Hebrew never guesses the player's gender. It uses the form they chose, and neutral wording otherwise (`PLAYER_IDENTITY.md`).
- New line: add it to `lines.js` with a face from that character's set. The tests check faces, both languages, length and placeholders.

## Fair play

Opponents see their own hand, the discard pile, the log and card counts, as before. Those who have met you
at least twice also bring two habits anyone at the table could have seen: the colour you usually name, and
whether you usually answer a Curse. Bramm never learns.

Each has a style you can recognise: Bramm strikes early and holds grudges, Edrin puts the plain card down
first, Ragna presses, Kesh follows the hand's first colour, Veyra spends Runes by choice, Gorvan won't strike
anyone who is nowhere near winning, and the Bounty Hunter goes for whoever is closest to it.

## Saves

- New key `taki-pocket-living`, with the previous good copy in `taki-pocket-living-prev`.
- Duel records from earlier versions are adopted. Matches saved in v120 resume as they were.
- Damaged data falls back to the previous copy. Data from a newer version is never overwritten.
- "Start a new book" (bottom of the chronicle, in your place at the tavern) forgets everything, after asking.

## Settings (v122)

`dist/platform/preferences.js` holds the defaults, the three presets, the carry-over of older saves and
`effective()`: what is really on once dependencies and the device's accessibility wishes are considered. The
game asks `prefs()` in `app.js`; it never reads a switch that depends on another directly. `dist/ui/settings.js`
draws the sheet. Every change goes through `changeSettings()`.

- Character memory off: nothing is recorded and everyone reads a blank book. The real one is kept as it was.
- Relationships, Adaptive opponents and Keepsakes need Character memory. Their own choice is remembered meanwhile.
- A line is heard if it has a recording and voices are on (with its words if captions are on). Otherwise it is
  read if written dialogue is on. Otherwise only the face answers.
- A preset is recognised by comparison and never stored, so "Custom" cannot go stale.
- Presets leave comfort settings, volumes, language and learning aids alone. Minimal leaves the book open.
- "Reset to defaults" restores preferences only. "Start a new book" is the only thing that erases history.

## Your name (v128)

`names.js` holds `cleanName` (the only gate a name passes through), `traitsOf` (namesake, title, throwaway, long…) and
every line about a name. `settings.playerName` is the name; `person.calls` is what that person knows you by, with `before` and `renames`.

- News about a name comes before any other greeting. Two people in the whole tavern react to it (a namesake may be a third); after that everyone simply knows it.
- `{you}` is the name, `{old}` the previous one, `{other}` the regular who shares it. Outside naming, guard a line with `c.you`.
- Hebrew: speak to one person, in words written the same for a man and a woman (`DIALOGUE_STYLE.md`), never put a verb after `{you}`, and write `ל־{you}` with a maqaf.
- Recorded lines never contain it. With Character memory off nobody is introduced; the name is simply known.
- The name survives a settings reset and "Start a new book". After a new book everyone hears it again.

## Among friends (v136)

The name is there when people talk *about* somebody or when a moment is personal. It is not proof that the placeholder works.

- `about-you.js`: what two regulars say to each other while you listen. *History* repeats after a rest; *answers* (`once`) go round one time,
  kept in `told`. At most one conversation about you a match. Everybody who says the name in a scene must know it.
- An answer travels only if the person you gave it to would repeat it. Never the gate, the contract, the letter, Tobb's last match, or what Edrin knows.
- `{you}` inside [square brackets] disappears with its comma when there is no name: `Thank you[, {you}].`
- How each uses it: Bramm to challenge, and to complain about you to others. Edrin struggles for six evenings, then just says it. Ragna calls it across
  the room and drops her voice when it is serious. Kesh rarely, and plainly. Veyra once you are a person to her. Gorvan on purpose. The Bounty Hunter
  hardly ever: first in `hunter_s6`, and after that only on your return or late at night. Hedda as an innkeeper would.
- Before adding `{you}`, read the line without it. If nothing is lost, leave it out.

`looks.js` is the one file that may look at the portrait: two people at most remark on a kind of face, one at most on a change, and five exchanges exist,
each said once. Nothing else may read it: no score, opponent, story, bond or nickname. A painted expression is never something the player did.

## Progress code (v128)

`platform/progress.js`, with the sheets in `ui/progress.js`: `RUNES1.` + packed record + checksum.

- It is a page of your place at the tavern since v132, not of Settings.
- It carries the book, purse, Duel records, name, portrait, form of address, lessons and running jokes. It leaves out settings and a match in progress.
- Reading: checksum, then the same cleaners that read storage. Never use a field that skipped `cleanProgress`.
- `moveIn` writes everything or nothing. The replaced progress is kept as a code in `taki-pocket-before-code`, for one undo.
- A new field to carry: add it to both `gatherProgress` and `cleanProgress`. Raise `PROGRESS_VERSION` only if old readers would misread it.
- `memory.arrivedAt` and `copiedAt` stay on the device. They let the regulars notice a move or a copy.

## QA in the console

`RunesQA.memory()` shows what is remembered, and `RunesQA.living()` shows tonight's notes.
