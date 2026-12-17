# Writing for the tavern (v131)

Read this with `WORLD_BIBLE.md` (facts, spoilers) before adding a written line. Recorded lines are not covered.

## Rules
1. **Clear the first time.** If a line needs explaining, replace it, and not with another riddle.
2. **Ordinary is the baseline.** People say hello, ask how you are, admit things, say thank you. A strange or very funny line is worth
   having because it is rare: about one in eight, never two running.
3. **Humour comes from the situation**, not from a habit the character repeats.
4. **Mystery is something not said**, never something said obscurely.
5. **Only claim what is tracked.** No looks, blinks, hands, moods, or "you nearly had it" without a condition that proves it. Nobody ever
   knows what was in a hand, or why a card was played.
6. The player's name is for talking about them, or for a moment that is personal. Not for greetings, praise or thanks (`LIVING_TAVERN.md`, Among friends).
7. No words in capitals. Ellipses only for a real pause. At most one self-correction per person per set of lines.

## Voices
| | Is | Is not |
|---|---|---|
| Bramm | arrogant, competitive, sometimes vulnerable | shouting all the time |
| Edrin | forgetful, warm, experienced | unable to follow a conversation |
| Ragna | confident, direct, energetic | angry |
| Kesh | spiritual, observant, philosophical, understandable | speaking in riddles about stones, rivers and fire |
| Veyra | intelligent, analytical, curious | reading from her notebook |
| Gorvan | courteous, witty, thoughtful | poetic, or joking about centuries in every line |
| The Bounty Hunter | reserved | unable to finish a sentence |
| Hedda | practical, warm, observant, occasionally sarcastic | a collection of sayings about cups |

## Hebrew
- Talking *about* the player needs a gender too. The neutral line goes round it (הניצחון של {you}, לפי {you}, שמעתי מ־{you}); `address-lines.js` has the natural sentence for a man and for a woman.
- Rewrite, do not translate. Read it aloud.
- One person is holding the phone. Use singular words that are written the same for a man and a woman: ניצחת, לך, שלך, אותך, איתך, מולך.
- Not the plural (אתם, לכם, ניצחתם), and not a word whose spelling has to choose (אתה; עליך / עלייך; אליך / אלייך; בעיניך / בעינייך).
- No commands and no present-tense verb about the player: use an infinitive (כדאי לשבת), a noun (יש מקום) or turn the sentence round.
- That is the neutral line, and every line needs one. Where a man or a woman would be spoken to more naturally in other words (שב, שבי),
  add them to `dist/identity/address-lines.js` (`PLAYER_IDENTITY.md`).
- The quieter regulars share some remarks between men and women, so those have no "אני" with a gendered verb.

`tests/hebrew-address.js` and `tests/v131-dialogue.test.js` check what a machine can check.
