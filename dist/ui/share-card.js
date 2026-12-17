// The evening as a picture: the room, the faces exactly as the match left them,
// and the tally on parchment. Drawn on a canvas from art already on screen, so
// nothing is uploaded and nothing new is downloaded.
const W=1080,H=1350,RIM=640;
const load=src=>new Promise(resolve=>{if(!src){resolve(null);return;}const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src=src;});
const cover=(ctx,image,x,y,w,h,fy=.5)=>{const s=Math.max(w/image.width,h/image.height),sw=w/s,sh=h/s;ctx.drawImage(image,(image.width-sw)/2,(image.height-sh)*fy,sw,sh,x,y,w,h);};
function fitText(ctx,text,width,size,weight='700',style=''){do{ctx.font=`${style} ${weight} ${size}px Alegreya,"Frank Ruhl Libre",serif`;size-=2;}while(size>18&&ctx.measureText(text).width>width);}

// {title, kicker, line, you (your portrait, if you have one), rows:[{name,score,won,you}], rounds:[{name,points,won}], figures:[{src,seat,art}], address, rtl}
export async function drawEvening(card){
  const art=path=>new URL(`../assets/${path}`,import.meta.url).href;
  const [you,room,wood,paper,sign,mark,...figures]=await Promise.all([card.you||null,art('tavern-environment-v37.jpg'),art('table-wood-v37.jpg'),art('ui-parchment.webp'),art('brand/tavern-sign.webp'),art('brand/runes-wordmark.svg'),...card.figures.map(f=>f.src)].map(load));
  // Both scripts are asked for by name: a canvas never triggers a font load by itself.
  await Promise.all([document.fonts?.load('700 40px Alegreya','A'),document.fonts?.load('italic 500 40px Alegreya','A'),document.fonts?.load('700 40px "Frank Ruhl Libre"','א')]).catch(()=>{});
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d');
  const shade=(x0,y0,x1,y1,stops,x=0,y=0,w=W,h=H)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);for(const [at,c] of stops)g.addColorStop(at,c);ctx.fillStyle=g;ctx.fillRect(x,y,w,h);};
  ctx.fillStyle='#120a06';ctx.fillRect(0,0,W,H);
  if(room){cover(ctx,room,0,0,W,RIM+20,.35);ctx.fillStyle='#0a0503a0';ctx.fillRect(0,0,W,RIM+20);}
  // The sign, hung from the top edge.
  // Only the board and the last links of its chains: the faces need the rest of the room.
  if(sign){const w=440,cut=.42,keep=.55,h=w*keep,x=(W-w)/2;ctx.drawImage(sign,0,sign.height*cut,sign.width,sign.height*keep,x,-8,w,h);if(mark){const mw=w*.56,mh=mw*mark.height/mark.width;ctx.save();ctx.globalCompositeOperation='multiply';ctx.drawImage(mark,(W-mw)/2,-8+h*.565-mh/2,mw,mh);ctx.restore();}}
  // The company, framed exactly as at the table: each seat's own crop, scaled up and cut at the rim.
  const seats=figures.map((image,i)=>({image,...card.figures[i]})).filter(f=>f.image),slot=W/Math.max(1,seats.length);
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,RIM);ctx.clip();
  const band=seats.length===1?430:392;
  // Short landscape shows no portraits at the table; there the picture falls back to a plain bust crop.
  for(const f of seats)if(f.seat.height<40){const w=1.3*f.image.width/f.image.height;f.seat={left:0,width:1,height:1,bottom:1};f.art={left:(1-w)/2,width:w,height:1.3,top:0};}
  seats.forEach(({image,seat,art},i)=>{const s=band/seat.height,x=slot*(i+.5)+(art.left+art.width/2-seat.left-seat.width/2)*s,y=RIM-(seat.bottom-art.top)*s;ctx.drawImage(image,x-art.width*s/2,y,art.width*s,art.height*s);});
  ctx.restore();
  if(wood){ctx.save();ctx.beginPath();ctx.rect(0,RIM,W,H-RIM);ctx.clip();cover(ctx,wood,0,RIM,W,H-RIM);ctx.restore();}
  shade(0,RIM,0,H,[[0,'#0a050366'],[.4,'#0a050322'],[1,'#0a0503cc']],0,RIM,W,H-RIM);
  shade(0,RIM-7,0,RIM+9,[[0,'#a86a35'],[.45,'#5f3418'],[1,'#1b0c05']],0,RIM-7,W,16);
  // Parchment.
  const px=70,py=RIM+46,pw=W-140,ph=H-py-92;
  ctx.save();ctx.translate(W/2,py+ph/2);ctx.rotate(-.006);ctx.translate(-W/2,-(py+ph/2));
  ctx.shadowColor='#000c';ctx.shadowBlur=34;ctx.shadowOffsetY=16;ctx.fillStyle='#ead8ad';ctx.fillRect(px,py,pw,ph);ctx.shadowColor='transparent';
  if(paper){ctx.save();ctx.beginPath();ctx.rect(px,py,pw,ph);ctx.clip();cover(ctx,paper,px,py,pw,ph);ctx.restore();}
  const start=card.rtl?px+pw-54:px+54,end=card.rtl?px+54:px+pw-54,near=card.rtl?'right':'left',far=card.rtl?'left':'right';
  ctx.direction=card.rtl?'rtl':'ltr';ctx.textBaseline='alphabetic';ctx.textAlign='center';
  ctx.fillStyle='#6a4b2c';fitText(ctx,card.kicker,pw-120,28,'600');ctx.fillText(card.kicker,W/2,py+56);
  ctx.fillStyle='#2a1a0e';fitText(ctx,card.title,pw-110,62,'800');ctx.fillText(card.title,W/2,py+120);
  ctx.fillStyle='#6a4b2c';fitText(ctx,card.line,pw-120,32,'500',card.rtl?'':'italic');ctx.fillText(card.line,W/2,py+166);
  // Your portrait stands on your own line, close up as on the slip; in wax red if the evening was yours.
  const drawFace=(x,y,w,h,won)=>{ctx.save();ctx.translate(x,y);ctx.rotate(card.rtl?.03:-.03);ctx.shadowColor='#0007';ctx.shadowBlur=8;ctx.shadowOffsetY=4;ctx.fillStyle=won?'#7a1d2a':'#f6ead0';ctx.fillRect(-w/2-4,-h/2-4,w+8,h+8);ctx.shadowColor='transparent';ctx.fillStyle='#3d2412';ctx.fillRect(-w/2,-h/2,w,h);ctx.drawImage(you,you.width/6,you.height*.08,you.width/1.5,you.height/1.5,-w/2,-h/2,w,h);ctx.restore();};
  const two=card.rows.length<3,top=py+(two?244:228),row=Math.min(two?82:62,(ph-352)/Math.max(1,card.rows.length));
  card.rows.forEach((item,i)=>{const y=top+i*row;ctx.fillStyle='#2a1a0e';fitText(ctx,item.name,pw*.6,40,item.won?'800':'500');const dir=card.rtl?-1:1,faced=item.you&&you,faceH=Math.min(72,row*.92),faceW=faceH*.8,shift=faced?faceW+18:0;if(faced)drawFace(start+dir*faceW/2,y-12,faceW,faceH,item.won);ctx.fillStyle='#2a1a0e';ctx.textAlign=near;ctx.fillText(item.name,start+dir*shift,y);const nameW=shift+ctx.measureText(item.name).width;ctx.textAlign=far;ctx.fillText(String(item.score),end,y);const scoreW=ctx.measureText(String(item.score)).width;
    ctx.save();ctx.strokeStyle='#6a4b2c88';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.setLineDash([.1,9]);ctx.beginPath();ctx.moveTo(start+dir*(nameW+16),y-5);ctx.lineTo(end-dir*(scoreW+16),y-5);ctx.stroke();ctx.restore();
    if(item.won&&!faced){ctx.fillStyle='#7a1d2a';ctx.beginPath();ctx.arc(start-dir*24,y-11,8,0,7);ctx.fill();}});
  // Who took each hand.
  const cols=card.rounds.length,cw=(pw-80)/cols,cy=py+ph-74;ctx.strokeStyle='#6a4b2c55';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px+54,cy-40);ctx.lineTo(px+pw-54,cy-40);ctx.stroke();ctx.textAlign='center';
  card.rounds.forEach((r,i)=>{const x=card.rtl?px+pw-40-cw*(i+.5):px+40+cw*(i+.5);ctx.fillStyle=r.won?'#7a1d2a':'#2a1a0e';fitText(ctx,r.name,cw-12,25,r.won?'800':'600');ctx.fillText(r.name,x,cy);ctx.fillStyle='#6a4b2c';ctx.font='600 23px Alegreya,"Frank Ruhl Libre",serif';ctx.direction='ltr';ctx.fillText(`+${r.points}`,x,cy+32);ctx.direction=card.rtl?'rtl':'ltr';});
  ctx.restore();
  ctx.direction='ltr';ctx.textAlign='center';ctx.fillStyle='#ead4a4';fitText(ctx,card.address,W-120,28,'600');ctx.fillText(card.address,W/2,H-34);
  return new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.9));
}

// The phone's own share sheet when it takes pictures; otherwise the picture is saved.
export async function shareEvening(blob,{title,text,url,filename='runes-evening.jpg'}){
  const file=new File([blob],filename,{type:blob.type});
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){
    try{await navigator.share({files:[file],title,text:`${text} ${url}`});return 'shared';}catch(error){if(error?.name==='AbortError')return 'cancelled';}
  }
  const href=URL.createObjectURL(blob),link=document.createElement('a');link.href=href;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),10000);return 'saved';
}
