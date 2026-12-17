# The Tavern Bar (v123)

Read `LIVING_TAVERN.md` first. The bar gives the points you already take at the table somewhere to go.

| File | Holds |
| --- | --- |
| `dist/bar/catalog.js` | What is for sale: names, prices, art. Data only. |
| `dist/bar/purse.js` | Coins, the ledger and the cups on the table. Pure transactions, plus load and save. |
| `dist/bar/company.js` | Tastes, what each regular says when offered a drink, and favours returned. |
| `dist/bar/innkeeper.js` | Hedda: lines, faces, and when a drink is on the house. |
| `dist/ui/bar.js` | The screen's markup. `app.js` owns state and handlers (section "The bar"). |

## Coins
- Before v123 coins were only a drawing of the match score. Nothing was saved, so there were no balances to migrate.
- A finished match pays your points, one coin each. The winner also takes the pot: Duel 5, Tavern 10, Quick Play 3.
- A new purse holds 15, plus 2 per past Duel won and 4 per past Tavern won, up to 60 extra.
- Simulated median pay before the pot: 8 for a Duel, 14 for a Tavern Match. Drinks cost 3 to 18.

## Transactions
- `settle()` in `app.js` reads storage, applies one pure change, writes it, and only then accepts it. If writing fails, nothing was spent.
- Every payment has an id kept in the ledger, so a double tap or a reload cannot repeat it. Prices always come from the catalogue.
- Only cups that are accepted are charged. Key: `taki-pocket-purse`, with the last good copy in `-prev`.
- A settings reset and "Start a new book" leave the purse alone.

## People
- Taste and circumstance decide. Nothing here changes `streak`, bonds or the opponents' play.
- With Character memory on, `person.drinks` records that you offered, the last drink they took, and whether they still mean to return it. A favour comes back at most once per kindness, on a later visit.
- All words need Written dialogue. Without it the bar still works, silently.

## The table
- Cups lose a level every finished hand: full, partial for three hands, then empty. They never take a tap.
- Empty cups, and those of people who are not playing, are cleared when a new match begins.

## Adding to it
- A drink: one entry in `CATALOG`, its art in `assets/bar/`, its id in `sw.js`. The tests check the rest.
- Another kind of thing (a tablecloth, a goblet to keep, a potion for its own mode): a new `kind`, and one handler in `DELIVER`.
- The engine does not import anything from `bar/`. A test keeps it that way.

## Sounds (v126)

The bar's recordings live in `dist/assets/audio/bar/` and are listed as `BAR_SOUNDS` / `BAR_AMBIENCE` in `platform/audio.js`.
They are MP3s made from the owner's originals: silence trimmed from the front, one common loudness, loops joined with a one-second cross-fade. `volume` alone sets the balance.

- Order: coins, then the pour, then the cup (or the round). Leaving the bar cancels whatever has not played yet.
- Each drink names its `pour` and `cup` in `bar/catalog.js`.
- Sound effects and Ambience settings apply as everywhere else; the bar loop replaces the tavern loop while you are there.
- `barPourWine` has no recording yet and borrows the ale pour at a higher pitch. To replace it, add `pour-wine.mp3`, change the file name in `BAR_SOUNDS`, drop its `rate`, and add the name to `BAR_ASSETS` in `sw.js`.

Hedda's `concerned` face looks like bad news. It is for her story only (`talk/scripts/hedda.js`), never for anything at the counter, a lost match included.
