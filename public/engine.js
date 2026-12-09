/* The Pilgrim's Progress: shared engine (EGA painter, sprites, parser, game loop). Episodes add rooms, actors and scenes. */
/* ---------- EGA screen & vector "picture" painter ---------- */
const EGA=['000000','0000AA','00AA00','00AAAA','AA0000','AA00AA','AA5500','AAAAAA','555555','5555FF','55FF55','55FFFF','FF5555','FF55FF','FFFF55','FFFFFF'].map(h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)));
const W=320,H=190,cv=document.getElementById('cv'),ctx=cv.getContext('2d'),img=ctx.createImageData(W,H);
const V=new Uint8Array(W*H),P=new Uint8Array(W*H),C=new Uint8Array(W*H),F=new Uint8Array(W*H);
const rnd=(x,y)=>{let n=(x*374761393+y*668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
function pc(x,y,o){const a=o.c,b=o.c2??a;switch(o.p){case 1:return((x+y)&1)?b:a;case 2:return(!(x&1)&&!(y&1))?b:a;case 3:return(y&1)?b:a;case 4:return rnd(x,y)<.22?b:a;case 5:return rnd(x,y)<.5?b:a;default:return a}}
function plot(x,y,o){x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(o.c!=null)V[i]=pc(x,y,o);if(o.pri!=null)P[i]=o.pri;if(o.ctl!=null)C[i]=o.ctl}
const O=(c,c2,p,x)=>Object.assign({c,c2,p},x);
function rect(x,y,w,h,o){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)plot(i,j,o)}
function ell(cx,cy,rx,ry,o){for(let j=-ry;j<=ry;j++){const hw=Math.round(rx*Math.sqrt(1-(j/ry)**2));for(let i=-hw;i<=hw;i++)plot(cx+i,cy+j,o)}}
function line(x0,y0,x1,y1,o){x0|=0;y0|=0;x1|=0;y1|=0;const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){plot(x0,y0,o);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
function poly(pts,o){let a=1e9,b=-1e9;for(const p of pts){a=Math.min(a,p[1]);b=Math.max(b,p[1])}for(let y=Math.floor(a);y<=Math.ceil(b);y++){const yc=y+.5,xs=[];for(let i=0;i<pts.length;i++){const[ax,ay]=pts[i],[bx,by]=pts[(i+1)%pts.length];if((ay<=yc&&by>yc)||(by<=yc&&ay>yc))xs.push(ax+(yc-ay)/(by-ay)*(bx-ax))}xs.sort((m,n)=>m-n);for(let k=0;k+1<xs.length;k+=2)for(let x=Math.ceil(xs[k]-.5);x<=Math.floor(xs[k+1]-.5);x++)plot(x,y,o)}}
const band=(y0,y1,c,c2,p)=>rect(0,y0,W,y1-y0,O(c,c2,p));
const fp=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<W&&y<H)F[y*W+x]=c};
const fl=(x0,y0,x1,y1,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)fp(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c)};

/* ---------- procedural character sprites (4 directions x 4 walk frames) ---------- */
function fig(o){
  const T=o.t||12,L=o.l||9,Hh=7+T+L+2,lt=7+T,ft=lt+L,out={};
  for(const dir of['down','up','left'])out[dir]=[0,1,2,3].map(f=>{
    const d=new Uint8Array(16*Hh).fill(255),s=(x,y,c)=>{if(x>=0&&x<16&&y>=0&&y<Hh)d[y*16+x]=c};
    const R=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)s(x,y,typeof c==='function'?c(x,y):c)};
    const robe=(x,y)=>o.robe2==null?o.robe:pc(x,y,{c:o.robe,c2:o.robe2,p:o.rp||1}),sack=(x,y)=>pc(x,y,{c:6,c2:8,p:4});
    const sk=o.skin??12,hr=o.hair??6,hs=o.hose??8,sh=o.shoe??0,side=dir==='left',tb=o.long?ft-1:lt-1;
    if(o.burden&&dir==='down')R(2,5,13,lt-3,sack);
    if(!side){const la=f===1?1:0,ra=f===3?1:0;if(!o.long){R(5,lt,7,ft-1-la,hs);R(8,lt,10,ft-1-ra,hs)}R(5,ft-la,7,ft+1-la,sh);R(8,ft-ra,10,ft+1-ra,sh)}
    else if(f%2===0){if(!o.long)R(6,lt,9,ft-1,hs);R(4,ft,9,ft+1,sh)}
    else{if(!o.long)for(let i=0;i<L;i++){const k=Math.round(i*3/L);R(6-k,lt+i,7-k,lt+i,hs);R(8+k,lt+i,9+k,lt+i,hs)}R(1,ft,4,ft+1,sh);R(10,ft,12,ft+1,sh)}
    if(!side){const sw=f===1?1:f===3?-1:0;R(3,7,12,8,robe);R(4,9,11,tb,robe);R(3,lt-3,12,tb,robe);R(2,8,2,lt-4+sw,robe);R(13,8,13,lt-4-sw,robe);s(2,lt-3+sw,sk);s(13,lt-3-sw,sk)}
    else{R(5,7,10,tb,robe);R(4,lt-3,11,tb,robe)}
    if(o.rags)for(let x=4;x<=11;x+=3)s(x,tb,255);
    if(dir==='down'){if(o.longhair)R(4,1,11,8,hr);R(5,0,10,1,hr);R(5,2,10,5,sk);s(5,2,hr);s(10,2,hr);s(6,3,0);s(9,3,0);R(7,6,8,6,sk);if(o.beard!=null){R(6,5,9,7,o.beard);s(5,4,o.beard);s(10,4,o.beard)}}
    if(dir==='up'){R(5,0,10,5,hr);R(7,6,8,6,sk);if(o.longhair)R(4,1,11,8,hr)}
    if(side){R(5,0,10,1,hr);R(4,2,9,5,sk);R(9,1,10,5,hr);s(3,3,sk);s(5,3,0);R(6,6,8,6,sk);if(o.longhair)R(9,1,11,8,hr);if(o.beard!=null)R(4,5,7,7,o.beard)}
    if(o.burden&&dir==='up'){R(3,6,12,lt-2,sack);R(5,6,5,9,0);R(10,6,10,9,0)}
    if(o.burden&&side){R(10,5,14,lt-2,sack);R(9,7,9,lt-4,0)}
    if(side){R(7,8,8,lt-5,o.arm??8);s(7+(f===1?-1:f===3?1:0),lt-4,sk)}
    if(o.book&&dir==='down'){R(11,lt-6,13,lt-4,4);s(12,lt-6,15)}
    if(o.book&&side){R(4,lt-6,6,lt-4,4);s(4,lt-6,15)}
    return{d,h:Hh}});
  out.right=out.left.map(fr=>{const d=new Uint8Array(fr.d.length);for(let y=0;y<fr.h;y++)for(let x=0;x<16;x++)d[y*16+x]=fr.d[y*16+15-x];return{d,h:fr.h}});
  return out;
}
const mk=(name,look,x,y,o)=>Object.assign({name,frames:fig(look),x,y,dir:'down',frame:0,moving:false,vis:true,sx:2,sy:1,sink:0,target:null},o||{});
const ego=mk('Christian',{robe:6,robe2:8,rp:4,rags:1,hair:6,burden:1,book:1},150,166,{sx:3,sy:2});
function blit(a){const fr=a.frames[a.dir][a.moving?a.frame:0],h=fr.h,sk=a.sink|0,ox=Math.round(a.x)-8,oy=Math.round(a.y)-h+1+sk;
  for(let j=0;j<h-sk;j++){const y=oy+j;if(y<0||y>=H)continue;for(let i=0;i<16;i++){const c=fr.d[j*16+i];if(c===255)continue;const x=ox+i;if(x<0||x>=W)continue;const k=y*W+x;if(P[k]>a.y)continue;F[k]=c}}}

/* ---------- state, sound, messages ---------- */
const S={mode:'title',room:'title',score:0,got:{},f:{},busy:false,sound:true};let T=0,actors=[];const waits=[];
const $=id=>document.getElementById(id),msg=$('msg'),cmd=$('cmd');
let AC=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function beep(fq,d,w=0){if(!S.sound)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=fq;g.gain.value=.035;o.connect(g).connect(a.destination);const t=a.currentTime+w;o.start(t);o.stop(t+d)}
const jingle=()=>[523,659,784,1047].forEach((f,i)=>beep(f,.08,i*.08));
function status(){$('score').textContent=`Score: ${S.score} of 200`;$('where').textContent=R[S.room]?.name||'';$('snd').textContent=`Sound: ${S.sound?'on':'off'}`}
function award(k,n){if(S.got[k])return;S.got[k]=1;S.score+=n;jingle();status()}
const Q=[];let cur=null;
function say(t,who){return new Promise(res=>{Q.push({t,who,res});if(!cur)show()})}
function show(){cur=Q.shift()||null;if(!cur){msg.hidden=true;return}$('who').textContent=cur.who?cur.who+':':'';$('mt').textContent=cur.t;msg.hidden=false;msg.scrollTop=0;beep(880,.03)}
function next(){if(!cur)return;const r=cur.res;cur=null;msg.hidden=true;r();show()}
const tell=(t,w)=>{say(t,w);return true};
const walk=(a,x,y)=>new Promise(res=>{a.target={x,y,res}});
const wait=n=>new Promise(r=>waits.push({t:T+n,r}));
async function scene(fn){S.busy=true;stopEgo();try{await fn()}finally{S.busy=false}}
const near=(a,d)=>Math.hypot(ego.x-a.x,(ego.y-a.y)*1.6)<d;
const add=a=>{if(!actors.includes(a))actors.push(a)},del=a=>{const i=actors.indexOf(a);if(i>=0)actors.splice(i,1)};

/* ---------- the rooms ---------- */
function house(x,y,w,h,door,dw,dh){
  poly([[x-8,y+2],[x+w/2,y-w*.36],[x+w+8,y+2]],O(8,0,1));line(x-8,y+2,x+w/2,y-w*.36,O(6));line(x+w/2,y-w*.36,x+w+8,y+2,O(6));
  rect(x,y,w,h,O(7,15,2));for(let i=0;i<=4;i++)rect(x+Math.round(i*(w-3)/4),y,3,h,O(6));
  for(const yy of[y,y+(h/2|0),y+h-3])rect(x,yy,w,3,O(6));line(x+3,y+h/2,x+w/4,y+3,O(6));line(x+w-3,y+h/2,x+3*w/4,y+3,O(6));
  const ww=Math.round(w/6);for(const fx of[.1,.66]){const wx=x+Math.round(w*fx);rect(wx,y+8,ww,ww,O(14,12,2));rect(wx+(ww>>1),y+8,1,ww,O(6));rect(wx,y+8+(ww>>1),ww,1,O(6))}
  rect(door,y+h-dh,dw,dh,O(6,0,3));line(door,y+h-dh,door+dw-1,y+h-dh,O(0));plot(door+dw-4,y+h-dh/2,O(14));
}
const R={
title:{name:'',draw(){band(0,40,0,1,2);band(40,120,1,0,2);for(let i=0;i<70;i++)plot(rnd(i,1)*W,rnd(i,2)*110,O(i%5?7:15));ell(262,32,10,10,O(15,7,2));
  rect(0,118,W,72,O(0,8,4));ell(228,138,100,52,O(8,0,1));ell(214,156,44,22,O(0));rect(176,158,34,6,O(6,4,1));ell(172,159,4,3,O(12));rect(168,155,8,3,O(6));
  for(const[i,x,y]of[[0,226,140],[1,240,120],[2,258,96]])ell(x,y,2+i*2,1+i*2,O(15,7,2))},
  fx(){if(T%30<15)fp(rnd(T>>4,9)*W,rnd(T>>4,8)*100,15)}},

};
const rect2=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)fp(i,j,c)};

/* ---------- parser ---------- */
const STOP=new Set('the a an at to on in with my thy of for into up around about please thee unto upon is this that me some'.split(' '));
const syn=o=>{const m={};for(const k in o)for(const w of o[k].split(' '))m[w]=k;return m};
const VERBS=syn({look:'look l examine x inspect see view search watch behold find',talk:'talk speak ask greet hail converse',read:'read',take:'take get grab pick steal',open:'open enter unlock',knock:'knock rap bang',cry:'cry call shout pray yell weep scream',help:'help hint',drop:'drop remove unload throw lose',inv:'inventory inv i items',score:'score',restart:'restart',sound:'sound',save:'save restore load',go:'go walk run north south east west n s e w climb jump swim',sleep:'sleep rest sit nap lie',kiss:'kiss hug',quit:'quit',sweep:'sweep brush',sprinkle:'sprinkle wet wash',yes:'yes y agree accept',no:'no nay refuse decline',follow:'follow'});
const NOUNS=syn({book:'book bible',burden:'burden load pack sack back',roll:'roll parchment scroll paper',light:'light shining east horizon',gate:'gate wicket door',house:'house home',wife:'wife woman',children:'children child kids babes sons',city:'city town smoke sky glow',tree:'tree',slough:'slough bog mud mire swamp despond',steps:'steps step stones stone',evangelist:'evangelist',man:'man stranger him',pliable:'pliable',obstinate:'obstinate neighbours neighbors',help:'help helper',sign:'sign writing words inscription letters',castle:'castle beelzebub arrows arrow darts',wall:'wall',cart:'cart',goodwill:'goodwill',picture:'picture portrait painting',dust:'dust floor dirt',passion:'passion',patience:'patience',fire:'fire flame flames water',interpreter:'interpreter master',wiseman:'wiseman worldly gentleman',hill:'hill mountain sinai legality morality village lane',cage:'cage',bed:'bed dreamer trembling',window:'window palace',oil:'oil vessel',devil:'devil',treasure:'treasure bag gold',advice:'advice counsel'});
function handle(raw){const w=raw.toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(x=>x&&!STOP.has(x));if(!w.length)return;
  const v=VERBS[w[0]];const ns=w.slice(1).map(x=>NOUNS[x]).filter(Boolean);let n=ns.find(x=>x!=='man')||ns[0]||null;
  if(!v)return say(`I don't understand "${w[0]}".`);
  if(v==='help'&&n==null&&!S.f.sunk)return say('Walk with the arrow keys (press again to stop) or click where Christian should go.\nType simple commands: LOOK, LOOK AT <thing>, READ <thing>, TALK TO <someone>, TAKE, OPEN, YES, NO, INVENTORY, SCORE, SOUND OFF, RESTART.\nKeep the light in thine eye.');
  const r=R[S.room];if(r.cmd&&r.cmd(v,n))return;
  const G={
    look:()=>n==null?say(r.desc()):n==='book'?say('A book. As thou readest it, it tells thee that thou art condemned to die, and after that to come to judgment.'):n==='burden'?say('A great burden upon thy back. It lieth hard upon thee, and grows heavier when thou turnest out of the way.'):n==='roll'&&S.f.roll?say('A parchment roll. Within is written: "Flee from the wrath to come."'):say('Thou seest no such thing here.'),
    read:()=>n==='roll'?(S.f.roll?(award('roll',2),say('Thou readest the parchment roll: "Flee from the wrath to come."')):say('Thou hast no roll.')):n==null||n==='book'?(award('book',2),say(S.room==='city'?'He opened the book, and read therein; and as he read, he wept and trembled; and not being able longer to contain, he brake out with a lamentable cry, saying, "What shall I do?"':'Thou readest in thy book, and art greatly distressed in thy mind. "What shall I do to be saved?"')):say('There is nothing of that kind to read here.'),
    inv:()=>say('Thou carriest:\n  A book (in thy hand)\n  A great burden (upon thy back)'+(S.f.roll?'\n  A parchment roll':'')),
    drop:()=>n==='burden'?say('Get it off thyself thou canst not; nor is there any man in thy country that can take it off thy shoulders.'):n==='book'?say('Thou wilt not part with the book. It is the only thing that shows thee the way.'):say('Thou hast nothing of that kind to put down.'),
    take:()=>say(n==='steps'?'They are not for carrying; they are for walking on.':'Thou canst not take that.'),
    talk:()=>say(n==null?'Thou speakest aloud, but no one answers thee.':'There is no one of that name near thee.'),
    cry:()=>{beep(220,.25);say('Thou criest out, "What shall I do?" But no answer comes here.')},
    help:()=>say('Thou criest for help, but thou art not in such peril as to need it yet.'),
    score:()=>say(`Thy score is ${S.score} of a possible 200.`),
    sound:()=>{S.sound=!(w.includes('off'))&&(w.includes('on')||!S.sound);status();say(`Sound is now ${S.sound?'on':'off'}.`)},
    restart:()=>start(),
    save:()=>say('This dream cannot yet be saved. That comes with the full game.'),
    go:()=>say('Use the arrow keys, or click where thou wouldst go.'),
    sleep:()=>say('There will be an arbour for resting, further on. This is no place to sleep.'),
    kiss:()=>say(n==='wife'||n==='children'?'They draw back from thee, thinking some frenzy distemper is in thy head.':'Not now.'),
    open:()=>say('Thou canst not open that.'),knock:()=>say('There is nothing here to knock upon.'),quit:()=>say('A pilgrim does not quit. But thou mayest close the window.')};
  (G[v]||(()=>say('Thou canst not do that here.')))()}

/* ---------- engine loop ---------- */
const DIRV={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function free(x,y){x|=0;y|=0;if(y<0||y>=188)return false;for(const d of[-3,0,3]){const xx=x+d;if(xx>=0&&xx<W&&C[y*W+xx]===1)return false}return true}
function stopEgo(){ego.walk=null;ego.goal=null;ego.moving=false}
function stepTo(a){const t=a.target;if(!t)return;const dx=t.x-a.x,dy=t.y-a.y;
  if(Math.abs(dx)<=a.sx&&Math.abs(dy)<=a.sy){a.x=t.x;a.y=t.y;a.target=null;a.moving=false;t.res&&t.res();return}
  a.x+=Math.sign(dx)*Math.min(Math.abs(dx),a.sx);a.y+=Math.sign(dy)*Math.min(Math.abs(dy),a.sy);
  a.dir=Math.abs(dx)>Math.abs(dy)*1.5?(dx<0?'left':'right'):(dy<0?'up':'down');a.moving=true;a.frame=(a.frame+1)%4}
function egoMove(){if(ego.target)return stepTo(ego);if(S.busy||S.f.sunk){ego.moving=false;return}
  let vx=0,vy=0;
  if(ego.walk){const d=DIRV[ego.walk];vx=d[0]*ego.sx;vy=d[1]*ego.sy;ego.dir=ego.walk}
  else if(ego.goal){const dx=ego.goal.x-ego.x,dy=ego.goal.y-ego.y;if(Math.abs(dx)<1&&Math.abs(dy)<1)return stopEgo();vx=Math.max(-ego.sx,Math.min(ego.sx,dx));vy=Math.max(-ego.sy,Math.min(ego.sy,dy));ego.dir=Math.abs(dx)>Math.abs(dy)*1.5?(dx<0?'left':'right'):(dy<0?'up':'down')}
  else{ego.moving=false;return}
  let nx=ego.x+vx,ny=ego.y+vy;const r=R[S.room];
  if(nx<3){stopEgo();ego.x=4;return r.exit('w')}if(nx>316){stopEgo();ego.x=315;return r.exit('e')}
  if(!free(nx,ny)){if(vx&&free(ego.x+vx,ego.y))ny=ego.y;else if(vy&&free(ego.x,ego.y+vy))nx=ego.x;else return stopEgo()}
  ego.x=nx;ego.y=ny;ego.moving=true;ego.frame=(ego.frame+1)%4;const cc=C[(ny|0)*W+(nx|0)];if(cc===2&&r.bog)r.bog();if(cc===3&&r.trig)r.trig()}
function follow(){if(S.busy||typeof followers!=='function')return;for(const a of followers()){if(!actors.includes(a)||a.target)continue;if(Math.hypot(a.x-ego.x,a.y-ego.y)>32){const tx=ego.x-(ego.dir==='left'?-22:22),ty=Math.min(186,ego.y+4);if(a.loose||free(tx,ty))a.target={x:tx,y:ty}}}}
function drawRoom(){V.fill(0);P.fill(0);C.fill(0);R[S.room].draw();rect(0,188,W,2,{ctl:1})}
function go(id,from){S.room=id;drawRoom();const r=R[id];if(from==='w')ego.x=8;if(from==='e')ego.x=311;
  if(!free(ego.x,ego.y))for(let k=1;k<90;k++){if(ego.y+k<188&&free(ego.x,ego.y+k)){ego.y+=k;break}if(free(ego.x,ego.y-k)){ego.y-=k;break}}
  actors=[ego,...(r.npcs?r.npcs():[])];if(typeof joinRoom==='function')joinRoom(id,from);
  stopEgo();status();r.enter&&r.enter()}
function render(){F.set(V);R[S.room].fx&&R[S.room].fx();for(const a of actors.filter(a=>a.vis).sort((a,b)=>a.y-b.y))blit(a);
  const d=img.data;for(let i=0,j=0;i<W*H;i++,j+=4){const p=EGA[F[i]];d[j]=p[0];d[j+1]=p[1];d[j+2]=p[2];d[j+3]=255}ctx.putImageData(img,0,0)}
function tick(){T++;if(S.mode==='play'&&!cur){egoMove();follow();for(const a of actors)if(a!==ego)stepTo(a);R[S.room].tick&&R[S.room].tick();
  for(let i=waits.length-1;i>=0;i--)if(T>=waits[i].t){const w=waits.splice(i,1)[0];w.r()}}render()}
function card(h,t,next){S.mode='card';S.next=next;$('endh').textContent=h;$('endtxt').textContent=t;$('endgo').textContent=next?'Press ENTER to continue':'Press ENTER to dream again';$('end').hidden=false;status()}
function advance(){if(S.mode==='card'&&S.next){const f=S.next;S.next=null;S.mode='play';$('end').hidden=true;f()}else start()}

/* ---------- input ---------- */
$('pf').addEventListener('submit',e=>{e.preventDefault();if(cur){next();return}if(S.mode!=='play'){advance();return}const t=cmd.value;cmd.value='';if(!S.busy)handle(t)});
document.addEventListener('keydown',e=>{ac();
  if(e.key==='Enter'){if(cur){e.preventDefault();next()}else if(S.mode!=='play'){e.preventDefault();advance()}return}
  if(e.key==='Escape'&&cur){next();return}
  const dir={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];
  if(dir&&S.mode==='play'){e.preventDefault();if(cur||S.busy)return;
    if(S.f.sunk){if(!S.f.struggled){S.f.struggled=1;say('Thou strugglest, but canst not get out, because of the burden that is upon thy back.')}return}
    ego.goal=null;ego.walk=ego.walk===dir?null:dir;if(!ego.walk)ego.moving=false}});
document.querySelector('.view').addEventListener('pointerdown',e=>{ac();e.preventDefault();cmd.focus({preventScroll:true});
  if(cur)return next();if(S.mode!=='play')return advance();if(S.busy||S.f.sunk)return;
  const r=cv.getBoundingClientRect();ego.walk=null;ego.goal={x:Math.round((e.clientX-r.left)/r.width*W),y:Math.round((e.clientY-r.top)/r.height*H)}});

function boot(){S.room='title';drawRoom();status();$('where').textContent='In the Similitude of a Dream';render();setInterval(tick,66)}
