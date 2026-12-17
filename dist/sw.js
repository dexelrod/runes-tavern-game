// RUNES service worker. Bump CACHE (and the ?v= query in index.html) on every publish.
const CACHE = 'runes-v138';
const ASSET_VERSION = '138';
// The players' portraits rarely change under the same name (when they do, the number below goes up), so they keep a cache of their own: a new version
// of the game does not throw them away. They are fetched when somebody opens the box of portraits, not at
// install. Raise the number only if a picture is replaced.
const FACES = 'runes-portraits-2';
const shelfFor = url => url.includes('/assets/portraits/') ? FACES : CACHE;
const PROP_ASSETS = ['drinks/ceramic-cup.webp','drinks/dark-glass-bottle.webp','drinks/medieval-flask.webp','drinks/pewter-goblet.webp','drinks/pewter-tankard.webp','drinks/wooden-tankard.webp','gambling/carved-betting-token.webp','gambling/dice-pair.webp','gambling/stacked-coins.webp','food/bread-chunk.webp','food/cheese-wedge.webp','food/nuts-group.webp','personal/iron-key.webp','personal/smoking-pipe.webp','personal/worn-metal-ring.webp','mystical/carved-rune-token.webp','mystical/small-amulet.webp','bonus/map-scrap.webp','personal/coin-purse.webp','personal/arrowhead-herbs.webp','personal/wooden-flute.webp','personal/whetstone.webp','personal/inkpot-quill.webp','drinks/drinking-horn.webp'].map(name => `./assets/props/${name}`);
const CARD_ASSETS = ['number-1.svg','number-3.svg','number-4.svg','number-5.svg','number-6.svg','number-7.svg','number-8.svg','number-9.svg','crossbow.svg','runed-crossbow.svg','rune.svg','king.svg','shield.svg','curse-plus-2.svg','quickstep.svg','turnabout.svg'].map(name => `./assets/cards/${name}`);
const BRAND_ASSETS = ['./assets/brand/runes-wordmark.svg','./assets/brand/tavern-sign.webp','./assets/brand/runes-seal.svg',...['favicon-32','favicon-48','apple-touch-icon','icon-192','icon-512','icon-maskable-512'].map(name => `./assets/brand/icons/${name}.png`)];
const CHARACTER_ASSETS = [...['ron','aila','bran','sela','roderic','lio','mograth','harrow','rusk'].map(name => `./assets/characters/table/${name}-seated.webp`),'./assets/duel-opponents-2.webp',
  // One face each for the voiced regulars, so home and the bar have them offline from the first visit.
  './assets/bramm/expressions/bramm_01_default_smug.webp','./assets/edrin/expressions/edrin_01_default.webp','./assets/ragna/expressions/ragna_01_default_focused.webp','./assets/kesh/expressions/kesh_01_default_observant.webp','./assets/veyra/expressions/veyra_01_default.webp','./assets/gorvan/expressions/gorvan_01_neutral.webp','./assets/bounty_hunter/expressions/bounty_hunter_01_neutral.webp'];
const BAR_ASSETS = [...['coins-back','coins-pay-1','coins-pay-2','coins-pay-3','cup-down-clay','cup-down-metal','cup-down-wood','cup-select-1','cup-select-2','enter','pour-ale','pour-hot','purse-empty','purse-fill','round','sip-1','sip-2','loop-1','loop-2'].map(name => `./assets/audio/bar/${name}.mp3`),...['bar-portrait','bar-landscape','drink-coaster','leather-coin-pouch'].map(name => `./assets/bar/${name}.webp`),...['neutral','welcoming','amused','concerned','skeptical','laughing'].map(name => `./assets/bar/keeper/${name}.webp`),...['herbal-infusion','house-ale','hearthbrew','spiced-cider','blackberry-cordial','frostland-mead','moonwater','crimson-reserve'].flatMap(name => [`./assets/bar/shelf/${name}.webp`,...['full','partial','empty'].map(state => `./assets/bar/table/${name}-${state}.webp`)])];
const CODE = ['./bar/catalog.js','./bar/purse.js','./bar/company.js','./bar/heads.js','./bar/innkeeper.js','./ui/bar.js','./duel/opponents.js','./duel/bramm.js','./duel/edrin.js','./duel/ragna.js','./duel/kesh.js','./duel/veyra.js','./duel/gorvan.js','./duel/bounty-hunter.js','./duel/banter.js','./duel/authored-pack.js','./duel/tavern-director.js','./duel/authored-controller.js','./duel/characters.js','./duel/expression-preload.js','./game-engine/cards.js','./game-engine/engine.js','./game-engine/match.js','./game-engine/story.js','./game-ai/bot.js','./game-ai/veteran.js','./platform/audio.js','./platform/storage.js','./platform/preferences.js','./platform/transport.js','./ui/card.js','./ui/hand-layout.js','./ui/runes.js','./ui/lessons.js','./ui/settings.js','./ui/share-card.js','./living/memory.js','./living/observer.js','./living/director.js','./living/lines.js','./living/book.js','./living/names.js', './living/about-you.js', './living/looks.js','./platform/progress.js','./ui/progress.js','./identity/address.js','./identity/address-lines.js','./identity/avatars.js','./ui/place.js','./talk/script.js','./talk/engine.js','./talk/reputation.js','./ui/talk.js','./ui/keys.js','./talk/scripts/bramm.js','./talk/scripts/edrin.js','./talk/scripts/ragna.js','./talk/scripts/kesh.js','./talk/scripts/veyra.js','./talk/scripts/gorvan.js','./talk/scripts/bounty_hunter.js','./talk/scripts/hedda.js','./talk/scripts/rumours.js'];
const CORE = ['./','./index.html',`./styles.css?v=${ASSET_VERSION}`,`./app.js?v=${ASSET_VERSION}`,'./assets/tavern-environment-v37.jpg','./assets/table-wood-v37.jpg','./assets/duel-opponents.webp','./manifest.webmanifest',...['alegreya-latin-wght-normal','alegreya-latin-wght-italic','frank-ruhl-libre-hebrew-wght-normal'].map(name => `./assets/fonts/${name}.woff2`),...CODE,...PROP_ASSETS,...BAR_ASSETS,...CARD_ASSETS,...BRAND_ASSETS,...CHARACTER_ASSETS,...['ui-plank','ui-parchment','ui-brass-plate'].map(name => `./assets/${name}.webp`),...['mug-ring','scratches','ale-stain'].map(name => `./assets/table/mark-${name}.webp`)];

const remember = async request => {
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(shelfFor(request.url));
    await cache.put(request, response.clone());
  }
  return response;
};

self.addEventListener('install', event => event.waitUntil(
  caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())
));

self.addEventListener('activate', event => event.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(key => ![CACHE, FACES].includes(key)).map(key => caches.delete(key))))
    .then(() => self.clients.claim())
));

// Code and documents: network first, cache as fallback (so a publish is picked
// up on the next load). Everything else: cache first, then network.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) return;
  const needsFreshCode = ['document', 'script', 'style'].includes(event.request.destination);
  if (needsFreshCode) {
    event.respondWith(
      remember(event.request).catch(() => caches.match(event.request).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(hit => hit || remember(event.request).catch(() => Response.error()))
  );
});
