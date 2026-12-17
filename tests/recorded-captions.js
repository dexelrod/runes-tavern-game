// Every Hebrew caption that stands for a recording. It must go on saying what the voice says.
import { AUTHORED_CHARACTERS } from '../dist/duel/characters.js';
export const RECORDED=new Set(Object.values(AUTHORED_CHARACTERS).flatMap(pack=>Object.values(pack.voiceLibrary||{}).map(voice=>voice.captions?.he)).filter(Boolean));
