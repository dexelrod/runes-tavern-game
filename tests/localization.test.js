import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { defaults } from '../dist/platform/storage.js';
import { makeCard, TYPES } from '../dist/game-engine/cards.js';
import { cardHTML, cardLabel } from '../dist/ui/card.js';
import { DUEL_OPPONENTS, getDuelOpponent, localizeDuelOpponent } from '../dist/duel/opponents.js';

test('English is the default language (owner decision, v86)', () => {
  assert.equal(defaults.language, 'en');
});

test('card labels and accessibility text localize to English', () => {
  const reverse=makeCard(TYPES.REVERSE,'red',null,'reverse');
  assert.equal(cardLabel(reverse,'en'),'Turnabout');
  assert.match(cardHTML(reverse,{language:'en'}),/aria-label="Turnabout burgundy"/);
  assert.match(cardHTML(null,{hidden:true,language:'en'}),/aria-label="Face-down RUNES card"/);
});

test('duel opponents expose English identity and dialogue', () => {
  const ron=localizeDuelOpponent(getDuelOpponent('ron'),'en');
  assert.equal(ron.name,'Ron');
  assert.match(ron.descriptor,/The Bard/);
  assert.ok(ron.dialoguePools.pleased.every(line=>!/[א-ת]/.test(line)));
  for(const opponent of DUEL_OPPONENTS){const en=localizeDuelOpponent(opponent,'en');assert.ok(en.name&&!/[א-ת]/.test(en.name+en.descriptor),opponent.id);for(const lines of Object.values(en.dialoguePools))assert.ok(lines.every(line=>!/[א-ת]/.test(line)),opponent.id);}
});

test('the application offers both language choices and updates document direction', async () => {
  const source=await readFile(new URL('../dist/app.js',import.meta.url),'utf8'),{settingsBody}=await import('../dist/ui/settings.js'),{effective}=await import('../dist/platform/preferences.js');
  const page=settingsBody({settings:defaults,on:effective(defaults)});
  assert.match(page,/data-language="he"/);
  assert.match(page,/data-language="en"/);
  assert.match(source,/document\.documentElement\.dir=direction\(\)/);
});

test('character bubbles and voice share a captured locale while future lines follow language changes',async()=>{
  const source=await readFile(new URL('../dist/app.js',import.meta.url),'utf8');
  assert.match(source,/pack\.resolveReaction\(reaction,settings\.language\)/);
  assert.match(source,/locale:localized\.locale/);
  assert.match(source,/characterCaptionLocale==='he'\?'rtl':'ltr'/);
  assert.match(source,/characterCaptionLine=localized\.shown\?localized\.caption:''/);
  assert.match(source,/if\(isAuthoredDuel\(\)\)void audioSystem\.preloadVoice\(language,Object\.keys\(authoredPack\(\)\.voiceLibrary\)\)/);
});

test('settings copy and structure are localized and controls state their value',async()=>{
  const source=await readFile(new URL('../dist/app.js',import.meta.url),'utf8');
  const sheet=await readFile(new URL('../dist/ui/settings.js',import.meta.url),'utf8');
  assert.match(sheet,/קולות הדמויות/);
  assert.match(sheet,/Character voices/);
  assert.match(sheet,/data-volume="\$\{volume\}"/);
  assert.match(sheet,/role="switch"/);
  assert.match(sheet,/aria-checked="\$\{!!value\}"/);
  assert.match(source,/role="dialog" aria-modal="true"/);
  assert.match(source,/event\.key==='Escape'/);
});

test('player-facing copy uses the RUNES vocabulary',async()=>{
  const source=await readFile(new URL('../dist/app.js',import.meta.url),'utf8');
  for(const stale of [/Riposte/,/קוויקסטפ/,/Tavern Game/,/Done — close/,/'(Red|Yellow|Green|Blue)'/])assert.doesNotMatch(source,stale);
  for(const term of ['Crossbow loaded','קשת דרוכה','Keep playing ${color} cards','אפשר להמשיך עם קלפי ${color}','Fire','לירות'])assert.ok(source.includes(term),`missing ${term}`);
  assert.match(source,/toYou\('ניצחתם בסיבוב','ניצחת בסיבוב'\)/,'the plural is the neutral form; somebody who chose one is spoken to as one person');
});

test('Hebrew round announcements use natural verbs and gender',async()=>{
  const source=await readFile(new URL('../dist/app.js',import.meta.url),'utf8');
  assert.match(source,/verb\(penalty\.playerId,'לקח','לקחה'\)/);
  assert.match(source,/הקללה עלתה ל־\+/);
  assert.doesNotMatch(source,/לידכם/);
});

test('table play-by-play messages are optional and hidden by default',async()=>{
  const source=await readFile(new URL('../dist/app.js',import.meta.url),'utf8');
  assert.equal(defaults.hideTableMessages,true);
  assert.match(source,/const strip=settings\.hideTableMessages\?'':actionStripText\(\);/);
  assert.match(source,/return !settings\.hideTableMessages&&captionLine/);
  const sheet=await readFile(new URL('../dist/ui/settings.js',import.meta.url),'utf8');assert.match(sheet,/Hide table messages/);assert.match(sheet,/הסתרת הודעות שולחן/);
});
