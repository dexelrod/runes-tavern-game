// The player's preferences: what exists, what each preset means, how older saves are
// carried over, and what is really on once dependencies and the device are considered.
// The rest of the game asks `effective()`; it never reads a raw switch that depends on another.

// Settings a preset decides. Comfort (motion, contrast, vibration), volumes, language and
// learning aids belong to the player and are never touched by a preset.
export const PRESET_KEYS=Object.freeze(['music','sound','ambience','voice','dialogue','captions','banter','memory','relationships','adaptive','reactions','keepsakes','cardMotion','characterMotion','lighting','luckyDraw','brisk']);
const all=Object.freeze(Object.fromEntries(PRESET_KEYS.map(key=>[key,true])));
export const PRESETS=Object.freeze({
  immersive:Object.freeze({...all,brisk:false}),
  classic:Object.freeze({...all,brisk:false,memory:false,relationships:false,adaptive:false,keepsakes:false,luckyDraw:false}),
  // Quick and quiet. The tavern still keeps its book: it makes no sound and takes no time.
  minimal:Object.freeze({...all,music:false,ambience:false,voice:false,dialogue:false,captions:false,banter:false,relationships:false,adaptive:false,reactions:false,keepsakes:false,cardMotion:false,characterMotion:false,lighting:false})
});
export const DEFAULT_PRESET='immersive';
export const PREFERENCE_DEFAULTS=Object.freeze({
  ...PRESETS[DEFAULT_PRESET],sfxVolume:.9,ambienceVolume:.18,musicVolume:.14,voiceVolume:.92,
  haptics:true,reducedMotion:false,highContrastCards:false,
  tableLessons:true,playableHints:true,confirmLeave:true,hideTableMessages:true,tavernGuestMode:'often',tavernPickGuests:false
});
export const PREFERENCES_REVISION=122;
const BOOLEAN_KEYS=Object.keys(PREFERENCE_DEFAULTS).filter(key=>typeof PREFERENCE_DEFAULTS[key]==='boolean'),VOLUME_KEYS=Object.keys(PREFERENCE_DEFAULTS).filter(key=>key.endsWith('Volume'));

// Bring stored settings up to date. `stored` is what was saved; `loaded` is it over the defaults.
export function carryOver(stored,loaded){
  if(Object.keys(stored).length&&!(stored.settingsRevision>=PREFERENCES_REVISION)){
    // One switch used to cover voices and written words, and turning off game sounds silenced the voices too.
    if(typeof stored.voice!=='boolean')loaded.voice=stored.dialogue!==false&&stored.sound!==false;
    // Lucky draw is on for new players only. Anyone who already plays keeps what they had.
    loaded.luckyDraw=stored.luckyDraw===true;
    loaded.settingsRevision=PREFERENCES_REVISION;
  }
  for(const key of BOOLEAN_KEYS)if(typeof loaded[key]!=='boolean')loaded[key]=PREFERENCE_DEFAULTS[key];
  for(const key of VOLUME_KEYS)loaded[key]=Number.isFinite(loaded[key])?Math.min(1,Math.max(0,loaded[key])):PREFERENCE_DEFAULTS[key];
  return loaded;
}

// What is really on. Children of a switched-off parent are off, whatever they are set to;
// their own setting is kept, so turning the parent back on restores them.
export function effective(settings,{osMotion=false,osContrast=false}={}){
  const voice=settings.voice&&settings.voiceVolume>0,text=settings.dialogue,memory=settings.memory,calm=settings.reducedMotion||osMotion;
  return Object.freeze({
    voice,text,captions:voice&&settings.captions,banter:settings.banter&&(voice||text)&&settings.tavernGuestMode!=='off',
    memory,relationships:memory&&settings.relationships,adaptive:memory&&settings.adaptive,keepsakes:memory&&settings.keepsakes,reactions:settings.reactions,
    calm,cards:settings.cardMotion&&!calm,faces:settings.characterMotion,lighting:settings.lighting,contrast:settings.highContrastCards||osContrast,brisk:settings.brisk
  });
}

// Which preset these settings are, or the nearest one and how many changes away.
export function presetOf(settings){
  const scored=Object.entries(PRESETS).map(([id,preset])=>({id,changes:PRESET_KEYS.filter(key=>settings[key]!==preset[key]).length}));
  const nearest=scored.reduce((best,item)=>item.changes<best.changes?item:best);
  return {id:nearest.changes?'custom':nearest.id,nearest:nearest.id,changes:nearest.changes};
}
export const applyPreset=(settings,id)=>({...settings,...(PRESETS[id]||{})});
// Preferences only. Records, what you have been taught, jokes you have heard and the book all stay.
export const resetPreferences=settings=>({...settings,...PREFERENCE_DEFAULTS});
