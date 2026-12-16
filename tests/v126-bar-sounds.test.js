import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { AudioSystem, BAR_AMBIENCE, BAR_SOUNDS } from '../dist/platform/audio.js';
import { CATALOG } from '../dist/bar/catalog.js';

test('v126: every bar sound is shipped, is an MP3 and works offline',()=>{
  const worker=fs.readFileSync(new URL('../dist/sw.js',import.meta.url),'utf8');
  for(const url of [...Object.values(BAR_SOUNDS).flatMap(sound=>sound.takes),...BAR_AMBIENCE]){
    const bytes=fs.readFileSync(fileURLToPath(url));assert.ok(bytes.subarray(0,3).toString()==='ID3'||(bytes[0]===0xff&&(bytes[1]&0xe0)===0xe0),url);
    assert.ok(worker.includes(`'${url.split('/').at(-1).replace('.mp3','')}'`),url);
  }
});
test('v126: every drink has a pour and a cup that exist',()=>{for(const drink of CATALOG)for(const name of [drink.sound.pour,drink.sound.cup])assert.ok(BAR_SOUNDS[name],`${drink.id}: ${name}`);});
test('v126: takes never repeat back to back, even with other sounds in between',()=>{
  const audio=new AudioSystem();let last=null;
  for(let i=0;i<60;i++){const {src}=audio.take(BAR_SOUNDS.barPay);assert.notEqual(src,last);last=src;audio.take(BAR_SOUNDS.barPourAle);}
});
test('v126: a cancelled cue never plays',async()=>{
  const audio=new AudioSystem(),heard=[],play=audio.play.bind(audio);audio.play=(name,options)=>{if(!options?.delay)heard.push(name);return play(name,options);};
  const cue=audio.play('barSip',{delay:20});audio.cancel([cue]);await new Promise(done=>setTimeout(done,50));assert.deepEqual(heard,[]);
});
