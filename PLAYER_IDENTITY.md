# Your place at the tavern (v132)

A player can have a name, a portrait and a form of address. All three are optional, independent, and kept on the device
(and in a progress code). Only `dist/living/looks.js` reads the portrait (v136): a handful of remarks, each once. No bonus, opponent, story or relationship may depend on it.

| File | Job |
|---|---|
| `dist/identity/avatars.js` | The manifest: the only list of portraits. |
| `dist/identity/address.js` | The form of address, and the two ways to write for it. |
| `dist/identity/address-lines.js` | Dialogue lines that have a masculine and a feminine wording. |
| `dist/ui/place.js` | Markup: the portrait card, the home entry, signing, the pages. |
| `dist/ui/progress.js` | Markup: the progress code and its preview. |
| `app.js`, "Your place at the tavern" | State and handlers (`sign`, `placePage`, `changeIdentity`). |

## Where it appears
- **Home**: the card on the book, opposite the bar. Unsigned, it opens the signing. Signed, it opens the pages.
- **Signing** (`openSign`): name, portrait, form of address. Each step is saved as you leave it. `openSign('name')`, `'face'` edits one thing.
  English has one form, so English players sign in two steps; the form is on Your page in both languages.
- **The pages** (`openPlace`): Your page, The chronicle (the tavern's book), Belongings, Progress. On a wide window Your page stays open on one leaf.
- **Elsewhere**: your own score line on the last slip and in the shared picture (framed in wax red if you won), beside your words in a conversation, progress previews.
  It is never shown during play (removed in v133 at the owner's request): the table belongs to the cards.
- Nothing here opens during a match, so nothing can be imported during one.

## What is saved
In `taki-pocket-settings`, beside the preferences but not one of them (`resetPreferences` and "Start a new book" leave it alone):

| Key | Value | Anything else becomes |
|---|---|---|
| `playerName` | up to 16 characters, `cleanName` | `''` |
| `avatarId` | an id from the manifest, `cleanAvatar` | `''`, the sealed card |
| `addressForm` | `masculine`, `feminine`, `neutral`, `cleanAddress` | `neutral` |
| `bookSigned` | true once a form was chosen or the signing finished | `false` |

A v131 save needs no conversion: the name stays, the portrait is the sealed card, the form is neutral, and home says the page has no portrait yet.
A name is never used to guess anything.

**Progress codes** carry `avatar` and `address`. The prefix and `PROGRESS_VERSION` are unchanged: older codes open with both at their defaults,
and older versions of the game ignore the new fields.

## Adding a portrait
1. 600 × 750 WebP with transparency, under 120 KB, eyes at 37% of the height (`EYE_LINE`). The small cards crop by that line.
2. Name it `avatar_<presentation>_<lineage>_<nn>.webp`, with the next free number, in `dist/assets/portraits/`.
3. Add one row to `ROWS`, anywhere in its group, with an English and a Hebrew description of what is visible. No names, classes or lore.
4. Update the counts in `tests/v132-a-place-at-the-table.test.js`.

An id is for ever. Never rename or reuse one. Removing a portrait is safe: whoever had it gets the sealed card.
To replace a picture under the same id, also raise the number in `FACES` (`sw.js`).

The pictures are the supplied files, byte for byte. `source` is where each one was in the owner's pack.

## Hebrew
Neutral is always the text in the source, so a missing wording cannot leave a gap.

- **Interface**: `toYou('שחקו קלף','שחק קלף','שחקי קלף')`. With two arguments the second fits a man and a woman (`ניצחתם`, `ניצחת`).
  In a table that is read once at start-up, use `{neutral, masculine, feminine}` and `formOf`.
- **Dialogue**: write the neutral line in its script as before (`DIALOGUE_STYLE.md`). If a man or a woman would be spoken to more naturally
  another way, add `[neutral, masculine, feminine]` to `address-lines.js`. `fillLine` looks it up before names go in; text that does not pass
  through `fillLine` needs `addressed()`.
- Most lines need nothing, because ניצחת, לך and שלך are spelled the same for everyone. Do not add an entry that changes nothing.
- Whole sentences only. Never a slash, never brackets, never one word swapped for another by code.
- Recordings, and the captions that stand for them, are never touched. Two of them happen to speak to a man (`kesh_omen_01`, `bounty_hunter_crossbow_01`).

## Offline
The code ships with the game's cache. Portraits have a cache of their own, `runes-portraits-2` (raised in v136, when all 41 pictures were replaced by versions with more expression), which a new version does not delete.
They are not downloaded at install. Opening the portraits shows the page you are on first and then fetches the rest quietly (about 3 MB in all,
skipped when the browser asks to save data), and from then on all of them work offline. A picture that cannot load becomes the sealed card.

## Checks
`npm test` covers duplicate ids, missing or stray files, size and transparency, both descriptions, unknown forms, orphaned or mismatched wordings,
plurals outside the neutral place, old and new codes, and migration. `tests/e2e/smoke.mjs` signs the book at four screen sizes.
