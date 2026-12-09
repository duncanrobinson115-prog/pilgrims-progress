/* Episode 1: The Flight. Chapter One (City of Destruction to the Wicket Gate) and Chapter Two (the Interpreter's House). Needs engine.js. */
const wife=mk('wife',{robe:5,robe2:13,rp:2,long:1,longhair:1,hair:6,arm:5},60,140);
const kid1=mk('child',{t:7,l:5,robe:3,hair:14,hose:6},79,142),kid2=mk('child',{t:7,l:5,robe:10,robe2:2,hair:6,hose:6},92,140);
const evan=mk('Evangelist',{robe:7,robe2:15,rp:2,long:1,hair:15,beard:15,shoe:6},190,148);
const obs=mk('Obstinate',{robe:4,robe2:0,rp:2,hair:0,beard:0,hose:0},-10,160,{sx:3});
const pli=mk('Pliable',{robe:2,robe2:10,rp:2,hair:14,hose:6},-20,150,{sx:3,sy:2});
const helper=mk('Help',{robe:9,robe2:1,rp:2,hair:8,beard:8,hose:1},318,151,{sx:3});
const gw=mk('Good-will',{robe:15,robe2:14,rp:2,long:1,hair:7,beard:7,arm:7},160,124);
const ws=mk('Worldly-Wiseman',{robe:1,robe2:9,rp:1,hair:8,beard:8,hose:0,arm:1},330,150,{sx:3,sy:2});
const interp=mk('Interpreter',{robe:4,robe2:12,rp:2,long:1,hair:7,beard:7,arm:4},249,146,{sx:3,sy:2});
const sweeper=mk('man',{robe:6,hose:6,hair:0},300,140,{sx:3,sy:2}),damsel=mk('damsel',{robe:11,robe2:15,rp:2,long:1,longhair:1,hair:14,arm:11},300,140,{sx:3,sy:2});
const passion=mk('Passion',{t:7,l:5,robe:12,robe2:4,rp:2,hair:6,hose:4},40,150),passionFine=passion.frames,passionRags=fig({t:7,l:5,robe:6,robe2:8,rp:4,rags:1,hair:6,hose:8}),patience=mk('Patience',{t:7,l:5,robe:3,robe2:11,rp:2,hair:14,hose:1},76,150);
const devil=mk('Devil',{robe:0,robe2:8,rp:1,hair:4,skin:8,hose:0,arm:0},118,152,{dir:'right'}),oilman=mk('man',{robe:15,robe2:14,rp:2,long:1,hair:6,beard:6,arm:15},198,146,{dir:'left',vis:false});
const caged=mk('man',{robe:8,robe2:0,rp:1,hair:0,hose:0},36,146),dreamer=mk('man',{robe:15,robe2:7,rp:2,hair:6,hose:7},224,168,{dir:'left'});
/* ---------- Chapter One rooms ---------- */
Object.assign(R,{
city:{name:'The City of Destruction',
  draw(){band(0,14,0,4,2);band(14,28,0,4,1);band(28,42,4,0,2);band(42,54,4,12,1);band(54,64,12,14,2);band(64,76,14,12,1);
    ell(60,18,42,7,O(8,0,1));ell(205,12,56,8,O(8,0,1));ell(286,30,30,5,O(8,4,1));
    const sk=[[0,78]];for(let x=0;x<320;x+=10){const h=50+Math.floor(rnd(x,7)*18);sk.push([x,h],[x+10,h])}sk.push([320,78]);poly(sk,O(8,0,1));
    poly([[150,60],[156,24],[162,60]],O(8,0,1));rect(144,52,24,26,O(8,0,1));
    for(let i=0;i<16;i++)rect(rnd(i,3)*316,64+rnd(i,5)*8,2,2,O(14));
    rect(0,76,W,46,O(8,7,4));rect(0,122,W,68,O(7,8,5));for(let y=126;y<190;y+=6)line(0,y,W,y,O(8,7,2));
    house(222,62,80,56,252,14,20);house(12,44,118,90,52,20,30);rect(96,8,11,20,O(4,8,1));
    rect(196,150,54,14,O(6,0,3,{pri:177}));rect(196,150,54,2,O(0,null,0,{pri:177}));
    for(const wx of[210,236]){ell(wx,169,8,8,O(0,6,1,{pri:177}));ell(wx,169,5,5,O(6,0,4,{pri:177}));plot(wx,169,O(14,null,0,{pri:177}))}
    line(250,154,270,162,O(6,null,0,{pri:177}));line(250,156,270,164,O(6,null,0,{pri:177}));
    rect(0,0,W,128,{ctl:1});rect(0,0,142,137,{ctl:1});rect(200,169,46,8,{ctl:1})},
  npcs:()=>[wife,kid1,kid2],
  fx(){for(let i=0;i<6;i++){const u=(T*.6+i*7)%42;fp(101+Math.sin((u+i)/4)*3+u/6,6-u,u<20?8:7);fp(102+Math.sin((u+i)/4)*3+u/6,6-u,8)}if(T%7===0)fp(rnd(T,1)*W,68+rnd(T,2)*6,15)},
  desc:()=>'The City of Destruction. Thine own house stands behind thee, and a dreadful red glow hangs over the rooftops. Thy wife and children are at the door. The road leads east, out of the city.',
  enter(){},
  cmd(v,n){
    if(v==='talk'&&(n==='wife'||n==='children'||!n)){if(!near(wife,110))return tell('Thou art too far from them. Come nearer to thine own door.');
      scene(async()=>{await say('O my dear wife, and you the children of my bowels, I, your dear friend, am in myself undone, by reason of a burden that lieth hard upon me. Moreover, I am for certain informed that this our city will be burned with fire from heaven.','Christian');
        await say('At this his relations were sore amazed; not for that they believed what he said to them was true, but because they thought that some frenzy distemper had got into his head.');award('wife',1)});return true}
    const L={wife:'Thy wife. She is afraid of losing this world.',children:'Thy children, given to the foolish delights of youth. Sometimes they deride thee, sometimes they chide, and sometimes they quite neglect thee.',house:'Thine own house. Thou standest with thy face from it.',fire:'A dreadful glow over the rooftops, as of fire from heaven.',city:'A great and wicked city. Thy book says it will be burned with fire from heaven.',cart:'A cart, loaded for market. Nobody here thinks the city is in any danger.'};
    if(v==='look'&&L[n])return tell(L[n]);
    if(v==='open'&&n==='house')return tell('Thou hast spent nights in that house in sighs and tears. Thou must not go in again; thou must away.');
    if(v==='take'&&n==='cart')return tell('It is not thine, and it would not ease thy burden.');
    return false},
  exit(d){if(d==='w')return say('That way lies only more of the City of Destruction.');go('field','w')}},

field:{name:'The Wide Field',
  draw(){band(0,18,1,9,1);band(18,36,9);band(36,50,9,11,1);band(50,62,11);band(62,74,11,15,2);
    ell(80,24,26,5,O(15,11,1));ell(236,16,34,6,O(15,11,1));
    const hill=[[0,90]];for(let x=0;x<=320;x+=8)hill.push([x,68+Math.round(4*Math.sin(x/23)+2*Math.sin(x/9))]);hill.push([320,90]);poly(hill,O(3,2,1));
    const sk=[[0,72]];for(let x=0;x<44;x+=6){const h=58+Math.floor(rnd(x,4)*8);sk.push([x,h],[x+6,h])}sk.push([44,72]);poly(sk,O(8,0,1));ell(18,54,24,4,O(8,4,2));
    rect(0,76,W,114,O(2,10,4));rect(0,76,W,8,O(2,3,1));
    poly([[0,154],[100,148],[200,126],[288,80],[296,80],[214,130],[110,166],[0,174]],O(6,14,4));
    for(let i=0;i<140;i++)plot(rnd(i,11)*W,92+rnd(i,12)*96,O([14,15,13,12][i%4]));
    ell(40,92,34,28,O(2,10,4,{pri:178}));ell(40,108,26,10,O(2,10,2,{pri:178}));rect(35,112,11,66,O(6,0,4,{pri:178}));rect(31,174,19,4,O(6,0,1,{pri:178}));
    rect(0,0,W,120,{ctl:1});rect(32,171,17,8,{ctl:1})},
  npcs:()=>[evan],
  fx(){if(!S.f.light){if(T%12<6)fp(292,72,15)}else{const r=2+(T>>1)%3;fp(292,72,15);for(let k=1;k<=r;k++){fp(292+k,72,14);fp(292-k,72,14);fp(292,72-k,14);fp(292,72+k,14)}fp(291,71,15);fp(293,73,15);fp(293,71,15);fp(291,73,15)}},
  desc:()=>'A very wide field. Behind thee, westward, smoke rises from the City of Destruction.'+(S.f.light?' Far to the east a light shines.':'')+' A grave man stands in the field.',
  enter(){if(!S.f.fieldIn){S.f.fieldIn=1;say('Christian would walk solitarily in the fields, sometimes reading, and sometimes praying; and thus for some days he spent his time.')}},
  tick(){if(S.f.light&&!S.f.neigh&&!S.busy&&ego.x>205){S.f.neigh=1;scene(neighbours)}},
  cmd(v,n){
    if(n==='man')n='evangelist';
    if(v==='talk'&&(n==='evangelist'||!n)){if(!near(evan,70))return tell('Thou art too far off. Go nearer to the man.');
      if(S.f.roll)return tell('Keep that light in thine eye, and go up directly thereto: so shalt thou see the gate.','Evangelist');scene(evangelist);return true}
    if(v==='look'&&n==='evangelist')return tell('A man of grave countenance, with a white beard. His name is Evangelist.');
    if(v==='look'&&(n==='light'||n==='gate')){if(!S.f.roll)return tell('Thou lookest this way and that way, as if thou wouldst run; yet thou standest still, because thou canst not tell which way to go.');
      if(n==='gate'&&!S.f.light)return tell('No; thou canst not see the wicket gate. But Evangelist bade thee look for a light.');
      if(S.f.light)return tell('The light shines far off over the field. Keep it in thine eye.');
      S.f.light=1;award('light',4);return tell('Thou lookest where Evangelist points. Far over the wide field there glimmers a shining light.\n"I think I do," said he.')}
    if(v==='look'&&n==='city')return tell('Smoke and a red glow over the City of Destruction, where thou wast born.');
    if(v==='look'&&n==='tree')return tell('A great tree. Its shade is pleasant, but thou canst not stay.');
    return false},
  exit(d){if(d==='w'){if(S.f.roll)return say('Thy wife and children cried after thee to return; but thou puttest thy fingers in thine ears and ran on, crying, "Life! life! eternal life!"');return go('city','e')}
    if(!S.f.light||!S.f.neigh)return say('Christian looked this way and that way, as if he would run; yet he stood still, because he could not tell which way to go.');go('slough','w')}},

slough:{name:'The Slough of Despond',
  draw(){band(0,20,8,7,1);band(20,44,7,8,2);band(44,64,7);band(64,78,7,15,2);ell(100,14,62,8,O(8,7,1));ell(250,26,50,6,O(8,7,2));
    poly([[0,80],[60,70],[140,77],[220,68],[320,76],[320,100],[0,100]],O(2,6,1));
    rect(0,96,W,94,O(2,6,4));
    poly([[70,100],[112,96],[160,103],[210,96],[252,100],[262,130],[256,160],[268,190],[58,190],[72,160],[62,130]],O(6,8,1,{ctl:2}));
    ell(160,150,70,22,O(8,6,1));ell(118,128,14,4,O(0,8,1));ell(204,172,18,5,O(0,8,1));ell(232,126,10,3,O(7,8,1));
    for(let i=0;i<46;i++){const left=i%2,x=(left?60+rnd(i,4)*14:248+rnd(i,4)*18)|0,y=(104+rnd(i,5)*84)|0;line(x,y,x+(rnd(i,6)*6-3|0),y-6-(rnd(i,7)*6|0),O(i%3?2:10,null,0,{pri:y}))}
    for(let x=78;x<=252;x+=14)ell(x,151,5,3,S.f.steps?O(7,15,2):O(8,6,1));
    if(S.f.steps)rect(66,147,200,8,{ctl:0});
    rect(0,0,W,106,{ctl:1})},
  npcs:()=>S.f.helped?[helper]:[],
  fx(){for(let i=0;i<7;i++){const s=(T>>3)+i*13,x=(80+rnd(s,1)*170)|0,y=(110+rnd(s,2)*76)|0;if(C[y*W+x]===2){const ph=T&7;fp(x,y-(ph>4?1:0),ph>5?15:7)}}},
  desc:()=>'A very miry slough lies in the midst of the plain, right across the way to the gate. The name of the slough is Despond.'+(S.f.steps?' Good and substantial steps run through the midst of it.':''),
  enter(){if(S.f.sloughIn)return;S.f.sloughIn=1;if(S.f.pli==='with')scene(async()=>{
      await say('Come, neighbour Christian, since there is none but us two here, tell me now further what the things are, and how to be enjoyed, whither we are going.','Pliable');
      await say('There is an endless kingdom to be inhabited, and everlasting life to be given us; there are crowns of glory to be given us, and garments that will make us shine like the sun in the firmament of heaven.','Christian');
      await say('The hearing of this is enough to ravish one\'s heart. Come on, let us mend our pace.','Pliable');
      await say('I cannot go so fast as I would, by reason of this burden that is on my back.','Christian')})},
  tick(){if(S.f.sunk&&ego.sink<13&&T%2)ego.sink++;
    if(!S.busy&&S.f.pli==='with'&&ego.x>88&&!S.f.sunk)scene(pliableSlips);
    if(!S.busy&&S.f.steps&&!S.f.helped&&ego.x>262&&!S.got.cross)award('cross',3)},
  bog(){if(!S.f.sunk)scene(sinking)},
  cmd(v,n){
    if((v==='cry'||v==='help')&&S.f.sunk){scene(helpArrives);return true}
    if(v==='look'&&n==='steps'){if(S.f.sunk)return tell('The steps are hardly seen now; thou art too deep in the mire, and thy head is dizzy.');
      if(S.f.steps)return tell('The steps lie through the very midst of the slough.');
      S.f.steps=1;drawRoom();award('steps',5);return tell('Looking narrowly before thee, thou espiest certain good and substantial steps, placed even through the very midst of this slough. At change of weather they are hardly seen.')}
    if(v==='look'&&n==='slough')return tell(S.f.helped?'"This miry slough is such a place as cannot be mended. It is the descent whither the scum and filth that attends conviction for sin doth continually run."':'A wide bog of black mire. The ground looks no better for all the cart-loads that have been thrown into it.');
    if(n==='man')n=S.f.helped?'help':'pliable';
    if(v==='talk'&&n==='help'&&S.f.helped){if(!near(helper,90))return tell('Help is too far off.');return tell('It is not the pleasure of the King that this place should remain so bad. His labourers have, for above these sixteen hundred years, been employed about this patch of ground; but it is the Slough of Despond still, and so will be when they have done what they can. Yet the ground is good, when they are once got in at the gate.','Help')}
    if(v==='look'&&n==='help'&&S.f.helped)return tell('A man in blue, whose name is Help.');
    if(v==='talk'&&n==='pliable'&&S.f.pli==='with')return tell('Come on, let us mend our pace. And what company shall we have there?','Pliable');
    return false},
  exit(d){if(d==='w')return say('That side of the slough is next to thine own house. Thou wilt not go back.');go('plain','w')}},

gate:{name:'The Wicket Gate',
  draw(){band(0,16,1,9,1);band(16,34,9);band(34,48,9,11,1);band(48,62,11);band(62,70,11,15,1);band(70,80,15,14,2);
    poly([[0,82],[14,62],[40,50],[74,54],[100,70],[112,82]],O(2,8,1));
    rect(28,30,44,22,O(8,0,1));rect(22,22,10,30,O(8,0,1));rect(68,22,10,30,O(8,0,1));for(let x=22;x<78;x+=4)rect(x,19,2,3,O(8));
    rect(47,36,3,5,O(4));rect(25,28,2,3,O(12));rect(72,28,2,3,O(12));line(73,8,73,19,O(0));rect(74,8,6,4,O(4));
    rect(0,58,W,68,O(7,15,2));rect(0,55,W,4,O(8,7,1));
    for(let y=59,r=0;y<126;y+=7,r++){line(0,y,W,y,O(8));for(let x=(r%2)*8;x<W;x+=16)line(x,y,x,Math.min(y+7,125),O(8))}
    ell(160,96,15,11,O(8));rect(145,96,30,30,O(8));
    if(S.f.open){ell(160,97,11,8,O(14,15,1));rect(149,97,22,29,O(14,15,1))}
    else{ell(160,97,11,8,O(6,0,3));rect(149,97,22,29,O(6,0,3));ell(165,112,1,1,O(14))}
    rect(134,72,52,13,O(15));rect(134,72,52,1,O(8));rect(134,84,52,1,O(8));
    for(const y of[75,79])for(let x=137;x<183;x++)if(rnd(x,y)<.55)plot(x,y+(rnd(x,y+1)<.4?1:0),O(0));
    rect(0,126,W,64,O(2,10,4));poly([[118,190],[206,190],[174,126],[146,126]],O(6,14,4));
    rect(0,0,W,131,{ctl:1})},
  npcs:()=>S.f.open?[gw]:[],
  fx(){const r=1+(T>>1)%3;fp(160,66,15);for(let k=1;k<=r;k++){fp(160+k,66,14);fp(160-k,66,14);fp(160,66-k,14)}
    if(S.f.open)return;const n=T%46,u=n/30,tx=112+((T/46|0)*37)%96,ty=136+((T/46|0)*11)%30;
    if(u<=1){const at=q=>[60+(tx-60)*q,34+(ty-34)*q-55*Math.sin(Math.PI*q)],[x,y]=at(u),[x2,y2]=at(Math.max(0,u-.06));fl(x2,y2,x,y,0);fp(x,y,15)}
    else{fl(tx,ty,tx-3,ty-4,6);fp(tx-3,ty-4,15)}},
  desc:()=>'A great wall, and in it a little wicket gate, very strait. Over the gate there is writing, and above it a light shines. Westward, upon a hill, stands a strong castle.',
  enter(){if(!S.f.gateIn){S.f.gateIn=1;say('So Christian went on with haste, neither spake he to any man by the way; and in process of time he got up to the gate.')}},
  cmd(v,n){
    if((v==='read'||v==='look')&&n==='sign'){award('sign',2);return tell('Over the gate there was written: "Knock, and it shall be opened unto you."')}
    if(v==='look'&&n==='castle')return tell('A strong castle, of which Beelzebub is the captain. Darts fly from its walls toward the gate.');
    if(v==='look'&&(n==='gate'||n==='light'))return tell('A little wicket gate, set in a great wall. The shining light hangs just above it.');
    if(v==='look'&&n==='wall')return tell('The wall is high and without a gap. There is no way in but by the gate.');
    if(v==='knock'||(v==='open'&&n==='gate')||(v==='open'&&!n)){if(v==='open')return tell('It is shut fast. The writing says to knock.');
      if(Math.abs(ego.x-160)>30||ego.y>150)return tell('Thou art not close enough to the gate.');scene(knock);return true}
    return false},
  exit(d){say(d==='w'?'Thou wilt not turn aside again. The gate is before thee.':'The wall runs on and on. The way in is by the little gate.')}}
});
/* ---------- Chapter Two rooms ---------- */
Object.assign(R,{
plain:{name:'The Way to the Gate',
  draw(){band(0,18,9,1,1);band(18,40,9);band(40,56,9,11,1);band(56,72,11);
    poly([[160,84],[214,30],[250,12],[292,16],[320,30],[320,84]],O(8,4,2));ell(266,10,56,8,O(8,0,1));poly([[214,30],[200,26],[186,34],[194,40]],O(8,0,1));
    for(const[x,w]of[[196,10],[210,8],[224,12]]){rect(x,72,w,8,O(7));poly([[x-1,72],[x+w/2,67],[x+w+1,72]],O(4))}
    rect(0,80,W,110,O(2,10,4));rect(0,80,W,6,O(2,3,1));
    poly([[0,146],[320,144],[320,160],[0,164]],O(6,14,4));
    poly([[190,146],[224,146],[242,96],[218,96]],O(6,8,5));
    line(184,112,184,146,O(6,null,0,{pri:146}));rect(170,112,30,8,O(15,null,0,{pri:146}));line(196,116,202,116,O(0,null,0,{pri:146}));for(let x=172;x<194;x++)if(rnd(x,9)<.5)plot(x,115+(x&1),O(0,null,0,{pri:146}));
    for(let i=0;i<70;i++)plot(rnd(i,21)*W,96+rnd(i,22)*92,O([14,15,13][i%3]));
    rect(0,0,W,132,{ctl:1});poly([[188,136],[228,136],[246,96],[214,96]],{ctl:0});rect(212,96,36,8,{ctl:3})},
  npcs:()=>S.f.wise&&!S.f.sinai?[ws]:[],
  desc:()=>'A fair plain beyond the slough. The narrow way runs on eastward toward the gate. To the north rises a very high hill, and a lane turns up toward it, past a fingerpost.'+(S.f.wise&&!S.f.sinai?' A gentleman in fine clothes stands by the lane.':''),
  enter(){if(!S.f.wise){S.f.wise=1;scene(wiseman)}},
  trig(){if(S.busy)return;stopEgo();if(S.f.sinai){ego.y+=6;return say('Thou wilt not turn aside again, lest thou perish from the way.')}
    scene(async()=>{await say('So Christian turned out of his way, to go to Mr. Legality\'s house for help.');go('sinai','w')})},
  cmd(v,n){if(n==='man')n='wiseman';
    if((v==='talk'||v==='look')&&n==='wiseman'&&!S.f.sinai){if(v==='look')return tell('A gentleman from the town of Carnal Policy, a very great town hard by the City of Destruction. He looks at thy burden with a knowing smile.');
      return tell('In yonder village, named Morality, there dwells a gentleman whose name is Legality, that has skill to help men off with such burdens as thine. By that hill you must go, and the first house you come at is his.','Worldly-Wiseman')}
    if((v==='yes'||v==='follow'||(v==='go'&&n==='hill'))&&!S.f.sinai){scene(async()=>{await walk(ego,207,138);await walk(ego,228,104);await say('So Christian turned out of his way, to go to Mr. Legality\'s house for help.');go('sinai','w')});return true}
    if(v==='no'&&!S.f.sinai){scene(async()=>{await say('I was bid go to yonder wicket gate by Evangelist, and to that gate I will go.','Christian');await say('Then go thy way; thou wilt find wearisomeness, painfulness, lions, dragons, darkness and, in a word, death.','Worldly-Wiseman')});return true}
    if((v==='look'||v==='read')&&n==='sign')return tell('A fingerpost by the lane. It reads: "To the Village of Morality. Mr. Legality, his house."');
    if(v==='look'&&n==='hill')return tell('A very high hill, and the side of it next the way seems to hang over. Dark clouds sit upon it.');
    return false},
  exit(d){if(d==='w')return say('The Slough of Despond lies behind thee. Thou wilt not go back.');
    if(!S.f.sinai)scene(async()=>{award('steadfast',6);await say('Christian remembered the words of Evangelist: "Keep that light in your eye, and go up directly thereto." So he turned not aside, but kept the way.');go('gate','w')});else go('gate','w')}},

sinai:{name:'Under Mount Sinai',
  draw(){band(0,24,0,8,1);band(24,56,8);band(56,82,8,7,2);rect(0,82,W,108,O(6,8,4));
    poly([[0,170],[120,150],[320,150],[320,186],[0,188]],O(6,14,4));
    poly([[120,190],[134,130],[150,70],[196,22],[260,0],[320,0],[320,150],[150,150],[150,190]],O(8,4,4));
    poly([[196,22],[150,30],[96,38],[82,48],[110,56],[152,60],[180,44]],O(8,0,1));
    for(let i=0;i<14;i++){const x=150+rnd(i,31)*160|0,y=20+rnd(i,32)*120|0;line(x,y,x+6,y+10,O(0))}
    rect(0,0,W,140,{ctl:1});poly([[120,190],[134,130],[320,130],[320,190]],{ctl:1})},
  npcs:()=>[],
  fx(){const k=T%26;if(k<4){let x=120+((T/26|0)*53)%60,y=50;for(let i=0;i<9;i++){const nx=x+(rnd(T>>2,i)*10-5),ny=y+7;fl(x,y,nx,ny,k<2?15:14);x=nx;y=ny}
    for(let i=0;i<20;i++)fp(96+rnd(i,T)*70,48+rnd(T,i)*14,[12,14,4][i%3])}},
  desc:()=>'A very high hill hangs over the way, as though it would fall on thy head. Flashes of fire come out of it, and thy burden seems heavier here than it was in the way.',
  tick(){if(!S.f.sinai&&!S.busy&&ego.x>84){S.f.sinaiIn=1;scene(sinaiScene)}},
  cmd(v,n){if(v==='look'&&n==='hill')return tell('The side of the hill next the way hangs over. Christian is afraid to venture further, lest the hill should fall on his head.');return false},
  exit(d){if(d==='w'){Object.assign(ego,{x:208,y:140,dir:'down'});go('plain')}else say('The hill blocks thy way.')}},

way:{name:'The Narrow Way',
  draw(){band(0,20,9);band(20,48,9,11,1);band(48,66,11);band(66,74,11,15,2);ell(60,20,24,5,O(15,11,1));
    poly([[0,78],[80,66],[170,74],[320,64],[320,90],[0,90]],O(3,2,1));rect(0,86,W,104,O(2,10,4));
    rect(196,60,118,82,O(7,8,2));for(let y=66;y<142;y+=8)line(196,y,313,y,O(8));
    poly([[188,62],[255,24],[322,62]],O(4,6,1));line(188,62,255,24,O(0));line(255,24,322,62,O(0));rect(286,22,10,22,O(8,4,1));
    for(const wx of[208,280]){rect(wx,76,20,18,O(14,12,2));rect(wx+9,76,2,18,O(6));rect(wx,84,20,2,O(6))}rect(214,104,16,16,O(14,12,2));rect(276,104,16,16,O(14,12,2));
    rect(238,104,22,38,O(6,0,3));ell(249,104,11,5,O(6,0,3));plot(255,124,O(14));rect(232,140,34,4,O(8,7,1));
    poly([[0,148],[320,146],[320,164],[0,166]],O(6,14,4));poly([[236,144],[262,144],[264,148],[234,148]],O(6,14,4));
    for(let x=0;x<190;x+=4)ell(x,138,3,4,O(2,10,1));for(let x=0;x<W;x+=4)ell(x+2,178,3,5,O(2,10,1,{pri:186}));
    rect(0,0,W,144,{ctl:1});rect(0,172,W,18,{ctl:1});rect(238,136,22,8,{ctl:0})},
  npcs:()=>[],
  fx(){if(T%9<5){fp(220,110,15);fp(284,110,15)}},
  desc:()=>'The narrow way, as straight as a rule can make it. Beside it stands a great house with lighted windows: the house of the Interpreter.',
  enter(){if(!S.f.wayIn){S.f.wayIn=1;say('Then Christian took his leave of his friend, and he again bid him God-speed. And he went on till he came at the house of the Interpreter.')}},
  cmd(v,n){if((v==='knock')||(v==='open'&&(n==='house'||n==='gate'||!n))){if(Math.abs(ego.x-249)>24||ego.y>154)return tell('Thou art not close enough to the door.');scene(interpDoor);return true}
    if(v==='look'&&(n==='house'||n==='window'))return tell('A large house. Candlelight shows in every window. The master of it, they say, will show thee excellent things.');
    return false},
  exit(d){say(d==='w'?'The gate is behind thee. The way runs on before.':'Knock first at the house of the Interpreter.')}},

parlour:{name:'The Interpreter\'s House',
  draw(){rect(0,0,W,96,O(7,15,2));rect(0,0,W,5,O(6));for(const x of[0,98,222,316])rect(x,0,4,96,O(6));rect(0,94,W,28,O(6,0,3));rect(0,94,W,2,O(0));
    rect(0,122,W,68,S.f.dust>=2?O(6,14,2):O(6,7,5));for(let y=128;y<190;y+=9)line(0,y,W,y,O(0,6,1));
    rect(136,20,48,64,O(14,6,1));rect(140,24,40,56,O(1,0,2));rect(150,27,20,3,O(14));for(const x of[151,160,169])plot(x,25,O(14));
    ell(160,42,6,7,O(12));plot(157,39,O(0));plot(163,39,O(0));plot(160,47,O(14));rect(150,50,20,28,O(0,8,1));rect(152,58,8,6,O(15));ell(173,70,6,6,O(2,9,1));
    rect(111,52,3,8,O(15));rect(108,60,9,2,O(6));
    for(const cx of[40,76]){rect(cx-8,108,16,24,O(6,0,3));rect(cx-10,130,20,4,O(6));line(cx-9,134,cx-9,146,O(6));line(cx+8,134,cx+8,146,O(6))}
    rect(284,36,28,58,O(6,0,3));rect(282,34,32,2,O(0));plot(288,66,O(14));
    rect(0,0,W,126,{ctl:1});rect(26,126,64,22,{ctl:1})},
  npcs:()=>[passion,patience],
  fx(){if(S.f.candle){fp(112,49,T%4<2?14:12);fp(112,50,14);fp(113,51,15)}
    if(S.f.storm>0){S.f.storm--;for(let i=0;i<420;i++)fp(rnd(i,T)*W,rnd(T,i)*H,[7,8,15][i%3])}
    else if(!S.f.dust)for(let i=0;i<10;i++)fp((rnd(i,1)*W+T*.3*(i%3+1))%W,120-((T*.4+i*13)%60),7);
    if(S.f.bag===1){rect2(48,150,10,7,14);fp(52,149,6)}
    if(S.f.sprinkle>0){S.f.sprinkle--;for(let i=0;i<40;i++)fp(damsel.x-30+rnd(i,T)*60,damsel.y-20+rnd(T,i)*30,i%2?9:11)}},
  desc:()=>'A very large parlour'+(S.f.dust>=2?', now swept and cleansed.':', full of dust, because never swept.')+' A picture of a very grave person hangs upon the wall. Two little children sit, each one in his chair. A door leads on to the inner rooms.',
  enter(){if(!S.f.parlIn){S.f.parlIn=1;scene(async()=>{await say('Come in; I will show thee that which will be profitable to thee.','Interpreter');S.f.candle=1;await say('So He commanded His man to light the candle, and bid Christian follow Him.')})}},
  cmd(v,n){if(n==='man')n='interpreter';
    if((v==='look'||v==='read')&&n==='picture'){scene(async()=>{await say('It had eyes lifted up to heaven, the best of books in his hand, the law of truth was written upon his lips, the world was behind his back. It stood as if it pleaded with men, and a crown of gold did hang over its head.');
      await say('The man whose picture this is, is one of a thousand. His work is to know and unfold dark things to sinners; and he is the only man whom the Lord of the place whither thou art going hath authorized to be thy guide in all difficult places thou mayest meet with in the way.','Interpreter');award('picture',2)});return true}
    if(v==='look'&&n==='dust')return tell(S.f.dust>=2?'The floor is clean; the dust is laid.':'The parlour is full of dust, because never swept.');
    if(v==='sweep'){if(S.f.dust)return tell(S.f.dust>=2?'It is clean already.':'Sweeping only makes the dust fly the more.');scene(sweepScene);return true}
    if(v==='sprinkle'){if(!S.f.dust)return tell('First see what sweeping will do. "Call for a man to sweep," says the Interpreter.');if(S.f.dust>=2)return tell('The room is clean already.');scene(sprinkleScene);return true}
    if((v==='look'||v==='talk')&&(n==='children'||n==='passion'||n==='patience'||n==='treasure')){if(S.got.children)return tell('Passion sits in his rags; Patience waits quietly for his best things.');scene(childrenScene);return true}
    if(v==='talk'&&(n==='interpreter'||!n))return tell(!S.got.picture?'Look first upon the picture on the wall.':!S.f.dust?'This parlour wants sweeping. Call for a man to sweep it.':S.f.dust<2?'Thou seest the sweeping cannot cleanse it. What will lay the dust?':!S.got.children?'Look upon the two children.':'Come, I will show thee more. Go through the door into the inner rooms.','Interpreter');
    if(v==='look'&&n==='interpreter')return tell('The master of the house: a grave man in a red gown.');
    return false},
  exit(d){if(d==='w')return say('Nay, stay, till I have showed thee a little more.','Interpreter');go('inner','w')}},

inner:{name:'The Inner Rooms',
  draw(){rect(0,0,W,104,O(8,7,2));rect(0,0,W,4,O(6));rect(0,100,W,90,O(6,0,4));
    rect(74,20,52,46,O(6));rect(78,24,44,38,O(9,11,1));rect(78,46,44,16,O(2,10,1));rect(92,38,18,10,O(14,15,1));ell(101,38,5,4,O(14,15,1));
    for(let x=92;x<=110;x+=3)plot(x,33,O(14));plot(98,47,O(0));plot(102,47,O(0));plot(100,46,O(15));rect(74,20,6,46,O(4));rect(120,20,6,46,O(4));
    rect(160,40,18,112,O(7,8,1,{pri:152}));for(let y=46;y<152;y+=8)line(160,y,177,y,O(8,null,0,{pri:152}));
    rect(10,66,52,86,O(0,8,2));for(let x=8;x<=64;x+=6)line(x,62,x,152,O(8,7,1,{pri:152}));rect(6,62,60,3,O(8,null,0,{pri:152}));rect(6,150,60,3,O(8,null,0,{pri:152}));
    rect(238,140,76,16,O(6,0,3,{pri:160}));rect(244,132,66,10,O(4,12,1,{pri:160}));rect(296,128,14,6,O(15,null,0,{pri:160}));rect(306,108,8,48,O(6,null,0,{pri:160}));
    rect(0,0,W,108,{ctl:1});rect(156,96,26,57,{ctl:1});rect(4,108,66,46,{ctl:1});rect(236,126,80,34,{ctl:1})},
  npcs:()=>[devil,oilman,caged,dreamer],
  fx(){for(let i=0;i<18;i++){const x=141+i,h=8+(rnd(i,T>>1)*20|0)+(S.f.oilSeen?6:0);for(let j=0;j<h;j++)fp(x,151-j,j<h*.4?4:j<h*.75?12:14)}
    const u=(T%12)/12;for(let k=0;k<4;k++){const q=(u+k/4)%1;fp(130+q*18,136-Math.sin(q*Math.PI)*12,9)}
    if(oilman.vis){const q=(T%10)/10;fp(186-q*8,126+q*10,14);fp(185-q*8,127+q*10,6)}},
  desc:()=>'A dim room. A fire burns against a wall, and one stands by it casting water upon it. In a corner is an iron cage, with a man in it. By a bed, a man is putting on his raiment and trembling. Through a window thou seest a stately palace.',
  tick(){dreamer.x=224+(T%2?1:-1)*(S.got.dream?0:1);if(!S.busy&&!oilman.vis&&ego.x>184){oilman.vis=true;scene(oilScene)}},
  cmd(v,n){if(n==='man'){const c=[caged,dreamer,devil,interp].filter(a=>a.vis&&actors.includes(a)).sort((a,b)=>Math.hypot(a.x-ego.x,a.y-ego.y)-Math.hypot(b.x-ego.x,b.y-ego.y))[0];n=c===caged?'cage':c===dreamer?'bed':c===devil?'devil':'interpreter'}
    if((v==='look'||v==='talk')&&(n==='fire'||n==='devil')){scene(async()=>{await say('A fire burning against a wall, and one standing by it, always casting much water upon it to quench it; yet did the fire burn higher and hotter.');
      await say('This fire is the work of grace that is wrought in the heart; he that casts water upon it, to extinguish and put it out, is the Devil. But in that thou seest the fire notwithstanding burn higher and hotter, thou shalt also see the reason of that. Go round to the backside of the wall.','Interpreter');award('fire',2)});return true}
    if((v==='look'||v==='talk')&&n==='oil'&&oilman.vis)return tell('A man with a vessel of oil in his hand, of the which he doth continually cast, but secretly, into the fire.');
    if((v==='look'||v==='talk')&&n==='cage'){if(v==='talk'&&!near(caged,80))return tell('Go nearer to the cage.');scene(cageScene);return true}
    if((v==='look'||v==='talk')&&n==='bed'){if(v==='talk'&&!near(dreamer,70))return tell('Go nearer to the man by the bed.');scene(dreamScene);return true}
    if(v==='look'&&n==='window'){scene(palaceScene);return true}
    if(v==='talk'&&(n==='interpreter'||!n)){const need=['fire','oil','cage','dream'].filter(k=>!S.got[k]);
      if(need.length)return tell('Tarry till I shall show thee '+(need.length>1?'a few things':'one thing')+' more: '+need.map(k=>({fire:'the fire against the wall',oil:'what is behind the wall',cage:'the man in the iron cage',dream:'the man rising from his bed'})[k]).join(', ')+'.','Interpreter');
      scene(departScene);return true}
    return false},
  exit(d){if(d==='w')go('parlour','e');else say('There is only wall that way.')}}
});

/* ---------- Chapter Two scenes ---------- */
async function wiseman(){ws.x=330;ws.y=Math.min(176,Math.max(150,ego.y));add(ws);
  await say('Now as Christian was walking solitarily by himself, he espied one afar off come crossing over the field to meet him. The gentleman\'s name was Mr. Worldly-Wiseman; he dwelt in the town of Carnal Policy, a very great town, and also hard by from whence Christian came.');
  await walk(ws,Math.min(300,ego.x+40),ego.y);ws.dir='left';ego.dir='right';
  await say('How now, good fellow, whither away after this burdened manner?','Worldly-Wiseman');
  await say('A burdened manner indeed, as ever I think poor creature had! I am going to yonder wicket gate before me; for there, as I am informed, I shall be put into a way to be rid of my heavy burden.','Christian');
  await say('Who bid you go this way to be rid of thy burden?','Worldly-Wiseman');await say('A man that appeared to me to be a very great and honourable person; his name, as I remember, is Evangelist.','Christian');
  await say('I beshrew him for his counsel! There is not a more dangerous and troublesome way in the world. Thou art like to meet with wearisomeness, painfulness, hunger, perils, nakedness, sword, lions, dragons, darkness, and, in a word, death!','Worldly-Wiseman');
  await say('Why, Sir, this burden upon my back is more terrible to me than are all these things which you have mentioned.','Christian');
  await say('In yonder village, the village is named Morality, there dwells a gentleman whose name is Legality, a very judicious man, that has skill to help men off with such burdens as thine are from their shoulders. Do you see yonder hill? By that hill you must go, and the first house you come at is his.','Worldly-Wiseman');
  await walk(ws,232,140);ws.dir='left'}
async function sinaiScene(){ego.sx=1;ego.sy=1;
  await say('When he was got now hard by the hill, it seemed so high, and also that side of it that was next the wayside did hang so much over, that Christian was afraid to venture further, lest the hill should fall on his head. Also his burden now seemed heavier to him than while he was in his way.');
  await say('There came also flashes of fire out of the hill, that made Christian afraid that he should be burned. Here therefore he sweat and did quake for fear.');
  evan.x=-12;evan.y=Math.min(184,ego.y+4);add(evan);await walk(evan,ego.x-26,ego.y);evan.dir='right';ego.dir='left';
  await say('And with that he saw Evangelist coming to meet him; at the sight also of whom he began to blush for shame.');
  await say('What dost thou here, Christian? Art not thou the man that I found crying without the walls of the City of Destruction? Did not I direct thee the way to the little wicket gate? How is it then that thou art so quickly turned aside? For thou art now out of the way.','Evangelist');
  await say('I met with a gentleman so soon as I had got over the Slough of Despond, who persuaded me that I might, in the village before me, find a man that could take off my burden.','Christian');
  await say('Stand still a little, that I may show thee the words of God. "See that ye refuse not him that speaketh." "Now the just shall live by faith: but if any man draw back, my soul shall have no pleasure in him."','Evangelist');
  await say('Then Christian fell down at his foot as dead, crying, "Woe is me, for I am undone!" At the sight of which Evangelist caught him by the right hand, saying, "All manner of sin and blasphemies shall be forgiven unto men; be not faithless, but believing."');
  await say('The man that met thee is one Worldly-Wiseman, and rightly is he so called. Legality is not able to set thee free from thy burden; no man was as yet ever rid of his burden by him. Mr. Worldly-Wiseman is an alien, and Mr. Legality is a cheat; and for his son Civility, notwithstanding his simpering looks, he is but a hypocrite, and cannot help thee.','Evangelist');
  await say('Sir, what think you? Is there hope? May I now go back, and go up to the wicket gate?','Christian');
  await say('Thy sin is very great; yet will the man at the gate receive thee, for he has good will for men. Only take heed that thou turn not aside again.','Evangelist');
  await say('Then did Christian address himself to go back; and Evangelist, after he had kissed him, gave him one smile, and bid him God-speed.');
  award('sinai',4);S.f.sinai=1;ego.sx=3;ego.sy=2;del(evan);Object.assign(ego,{x:210,y:140,dir:'down'});go('plain')}
async function interpDoor(){for(let i=0;i<4;i++)beep(80,.07,i*.2);
  await say('He knocked over and over; at last one came to the door, and asked who was there.');
  await say('Sir, here is a traveller, who was bid by an acquaintance of the good man of this house to call here for my profit; I would therefore speak with the master of the house.','Christian');
  interp.x=249;interp.y=146;interp.dir='down';add(interp);
  await say('Sir, I am a man that am come from the City of Destruction, and am going to the Mount Zion; and I was told by the man that stands at the gate that if I called here, you would show me excellent things, such as would be a help to me in my journey.','Christian');
  award('interp',3);S.f.interp=1;Object.assign(ego,{x:20,y:160});go('parlour')}
async function sweepScene(){sweeper.x=300;sweeper.y=140;add(sweeper);await walk(sweeper,160,160);
  await say('He led him into a very large parlour that was full of dust, because never swept; the which, after he had reviewed a little while, the Interpreter called for a man to sweep.');
  S.f.storm=36;beep(150,.5);await wait(30);
  await say('Now, when he began to sweep, the dust began so abundantly to fly about, that Christian had almost therewith been choked.');
  S.f.dust=1;award('sweep',2);await walk(sweeper,318,140);del(sweeper)}
async function sprinkleScene(){damsel.x=300;damsel.y=140;add(damsel);await walk(damsel,170,160);
  await say('Then said the Interpreter to a damsel that stood by, "Bring hither the water, and sprinkle the room"; the which, when she had done, it was swept and cleansed with pleasure.');
  S.f.sprinkle=20;await wait(16);S.f.dust=2;drawRoom();award('sprinkle',5);
  await say('What means this?','Christian');
  await say('This parlour is the heart of a man that was never sanctified by the sweet grace of the gospel. The dust is his original sin and inward corruptions. He that began to sweep at first is the Law; but she that brought water, and did sprinkle it, is the Gospel.','Interpreter');
  await say('The Law, instead of cleansing the heart from sin, doth revive, put strength into, and increase it in the soul; for it doth not give power to subdue. But when the Gospel comes, sin is vanquished and subdued, and the soul made clean through the faith of it, and fit for the King of glory to inhabit.','Interpreter');
  await walk(damsel,318,140);del(damsel)}
async function childrenScene(){
  await say('Two little children sat, each one in his chair. The name of the elder was Passion, and the name of the other Patience. Passion seemed to be much discontented; but Patience was very quiet.');
  await say('What is the reason of the discontent of Passion?','Christian');
  await say('The Governor of them would have him stay for his best things till the beginning of the next year; but he will have all now. But Patience is willing to wait.','Interpreter');
  S.f.bag=1;await say('Then one came to Passion, and brought him a bag of treasure, and poured it down at his feet; the which he took up and rejoiced therein, and withal laughed Patience to scorn.');
  await wait(10);S.f.bag=2;passion.frames=passionRags;
  await say('But I beheld but a while, and he had lavished all away, and had nothing left him but rags.');
  await say('These two lads are figures: Passion, of the men of this world; and Patience, of the men of that which is to come. Passion will have all now, this year; that is to say, in this world. But the glory of the next world will never wear out.','Interpreter');
  await say('Then I perceive it is not best to covet things that are now, but to wait for things to come.','Christian');award('children',3)}
async function oilScene(){await say('So he had him about to the backside of the wall, where he saw a man with a vessel of oil in his hand, of the which he did also continually cast, but secretly, into the fire.');
  S.f.oilSeen=1;await say('What means this?','Christian');
  await say('This is Christ, who continually, with the oil of His grace, maintains the work already begun in the heart; by the means of which, notwithstanding what the devil can do, the souls of His people prove gracious still. And in that thou sawest that the man stood behind the wall, that is to teach thee that it is hard for the tempted to see how this work of grace is maintained in the soul.','Interpreter');award('oil',5)}
async function cageScene(){await say('A very dark room, where there sat a man in an iron cage. He sat with his eyes looking down to the ground, his hands folded together, and he sighed as if he would break his heart.');
  await say('What art thou?','Christian');await say('I am what I was not once. I was once a fair and flourishing professor, both in mine own eyes and also in the eyes of others.','Man in the cage');
  await say('But what art thou now?','Christian');await say('I am now a man of despair, and am shut up in it, as in this iron cage. I cannot get out. O now I cannot!','Man in the cage');
  await say('But how camest thou in this condition?','Christian');await say('I left off to watch and be sober; I laid the reins upon the neck of my lusts; I sinned against the light of the Word and the goodness of God.','Man in the cage');
  await say('Let this man\'s misery be remembered by thee, and be an everlasting caution to thee.','Interpreter');
  await say('Well, this is fearful! God help me to watch and be sober, and to pray that I may shun the cause of this man\'s misery!','Christian');award('cage',3)}
async function dreamScene(){await say('Why doth this man thus tremble?','Christian');
  await say('This night, as I was in my sleep, I dreamed, and behold the heavens grew exceeding black; also it thundered and lightened in most fearful wise. I heard a great sound of a trumpet, and saw also a man sit upon a cloud, attended with the thousands of heaven.','Trembling man');
  await say('I heard a voice saying, "Arise, ye dead, and come to judgment." And I saw many catched up and carried away into the clouds, but I was left behind. My sins also came into my mind, and my conscience did accuse me on every side. Upon this I awaked from my sleep.','Trembling man');
  await say('Hast thou considered all these things?','Interpreter');await say('Yes, and they put me in hope and fear.','Christian');award('dream',3)}
async function palaceScene(){await say('Through the window, a stately palace, beautiful to behold; upon the top thereof certain persons walking, clothed all in gold. At the door stood a great company, desirous to go in, but durst not, for armed men kept the doorway.');
  await say('Then came a man of a very stout countenance to him that sat at a table with a book and inkhorn, saying, "Set down my name, Sir." He drew his sword, and put a helmet on his head, and rushed toward the door upon the armed men; and he cut his way through them all, and pressed forward into the palace.');
  await say('"Come in, come in;\nEternal glory thou shalt win."');await say('I think verily I know the meaning of this.','Christian');award('palace',3)}
async function departScene(){await say('Sir, is it not time for me to go on my way now?','Christian');
  await say('Keep all things so in thy mind that they may be as a goad in thy sides, to prick thee forward in the way thou must go. The Comforter be always with thee, good Christian, to guide thee in the way that leads to the City.','Interpreter');
  await say('So Christian went on his way, saying:\n"Here I have seen things rare and profitable;\nThings pleasant, dreadful, things to make me stable\nIn what I have begun to take in hand;\nThen let me think on them, and understand\nWherefore they showed me were, and let me be\nThankful, O good Interpreter, to thee."');
  award('depart',2);card('The End of Chapter Two',`Thy score is ${S.score} of 200.\nNext in the dream: the highway walled with Salvation, the Cross, and the Hill Difficulty.`,null)}


/* ---------- scripted scenes ---------- */
async function evangelist(){ego.dir=ego.x<evan.x?'right':'left';evan.dir=ego.x<evan.x?'left':'right';
  await say('Wherefore dost thou cry?','Evangelist');
  await say('Sir, I perceive by the book in my hand, that I am condemned to die, and after that to come to judgment; and I find that I am not willing to do the first, nor able to do the second.','Christian');
  await say('If this be thy condition, why standest thou still?','Evangelist');await say('Because I know not whither to go.','Christian');
  await say('Then he gave him a parchment roll, and there was written within, "Flee from the wrath to come."');S.f.roll=1;award('evan',3);
  await say('Do you see yonder wicket gate?','Evangelist');await say('No.','Christian');
  await say('Do you see yonder shining light? Keep that light in your eye, and go up directly thereto; so shalt thou see the gate; at which, when thou knockest, it shall be told thee what thou shalt do.','Evangelist');evan.dir='down'}
async function neighbours(){obs.x=-10;obs.y=Math.min(182,ego.y+8);pli.x=-26;pli.y=Math.max(126,ego.y-6);add(obs);add(pli);
  await say('The neighbours also came out to see him run; and as he ran, some mocked, others threatened; and among them there were two that were resolved to fetch him back by force. The name of the one was Obstinate, and the name of the other Pliable.');
  await Promise.all([walk(obs,ego.x-34,obs.y),walk(pli,ego.x-52,pli.y)]);ego.dir='left';
  await say('Neighbours, wherefore are ye come?','Christian');await say('To persuade you to go back with us.','Obstinate');
  await say('That can by no means be. You dwell in the City of Destruction, the place also where I was born. Be content, good neighbours, and go along with me.','Christian');
  await say('What! and leave our friends and our comforts behind us?','Obstinate');
  await say('Yes, because that all which you shall forsake is not worthy to be compared with a little of that which I am seeking to enjoy.','Christian');
  await say('Tush, away with your book; will you go back with us, or no?','Obstinate');await say('No, not I, because I have laid my hand to the plough.','Christian');
  await say('Do not revile; if what the good Christian says is true, the things he looks after are better than ours. My heart inclines to go with my neighbour.','Pliable');
  await say('What! more fools still? I will go back to my place; I will be no companion of such misled, fantastical fellows.','Obstinate');
  await walk(obs,-14,obs.y);del(obs);S.f.pli='with'}
async function sinking(){S.f.sunk=1;const p=S.f.pli==='with';if(p){await walk(pli,Math.max(66,ego.x-12),ego.y);pli.sink=7}
  await say('And they, being heedless, did both fall suddenly into the bog. The name of the slough was Despond. Here they wallowed for a time, being grievously bedaubed with the dirt; and Christian, because of the burden that was on his back, began to sink in the mire.');
  if(p){await say('Ah! neighbour Christian, where are you now?','Pliable');await say('Truly, I do not know.','Christian');await pliableQuits()}
  await say('Wherefore Christian was left to tumble in the Slough of Despond alone; he struggled to that side that was next to the wicket gate, but could not get out, because of the burden that was upon his back.')}
async function pliableQuits(){await say('Is this the happiness you have told me all this while of? If we have such ill speed at our first setting out, what may we expect betwixt this and our journey\'s end? May I get out again with my life, you shall possess the brave country alone for me.','Pliable');
  pli.sink=0;await walk(pli,-16,pli.y);del(pli);S.f.pli='gone';await say('And with that he gave a desperate struggle or two, and got out of the mire on that side which was next to his own house; so away he went, and Christian saw him no more.')}
async function pliableSlips(){await walk(pli,70,Math.min(186,ego.y+8));pli.sink=8;
  await say('Pliable, following behind with dizziness of his head, stepped beside the steps, and was bemired to purpose.');await pliableQuits()}
async function helpArrives(){award('cry',2);helper.x=318;helper.y=151;add(helper);await walk(helper,Math.min(ego.x+18,256),151);helper.dir='left';
  await say('What dost thou there?','Help');
  await say('Sir, I was bid go this way by a man called Evangelist, who directed me also to yonder gate, that I might escape the wrath to come; and as I was going thither, I fell in here.','Christian');
  await say('But why did not you look for the steps?','Help');await say('Fear followed me so hard, that I fled the next way, and fell in.','Christian');
  await say('Give me thy hand.','Help');S.f.sunk=0;ego.sink=0;
  await Promise.all([walk(helper,294,146),walk(ego,276,156)]);helper.dir='left';S.f.helped=1;
  await say('So he gave him his hand, and he drew him out, and set him upon sound ground, and bid him go on his way.')}
async function knock(){award('knock',5);for(let i=0;i<3;i++){beep(80,.07,i*.22);beep(80,.07,i*.22+.1)}
  await say('He knocked, therefore, more than once or twice, saying:\n"May I now enter here? Will He within\nOpen to sorry me, though I have been\nAn undeserving rebel? Then shall I\nNot fail to sing His lasting praise on high."');
  S.f.open=1;drawRoom();gw.x=160;gw.y=124;gw.dir='down';add(gw);
  await say('At last there came a grave person to the gate, named Good-will, who asked who was there, and whence he came, and what he would have.');
  await say('Here is a poor burdened sinner. I come from the City of Destruction, but am going to Mount Zion, that I may be delivered from the wrath to come. I would therefore, Sir, since I am informed that by this gate is the way thither, know if you are willing to let me in.','Christian');
  await say('I am willing with all my heart.','Good-will');await walk(ego,160,134);ego.dir='up';
  await say('So when Christian was stepping in, the other gave him a pull.');await say('What means that?','Christian');
  await say('A little distance from this gate there is erected a strong castle, of which Beelzebub is the captain; from thence both he and them that are with him shoot arrows at those that come up to this gate, if haply they may die before they can enter in.','Good-will');
  await say('I rejoice and tremble.','Christian');gw.vis=false;await walk(ego,160,127);ego.vis=false;await wait(6);
  await say('An open door is set before thee, and no man can shut it. As to thy burden, be content to bear it, until thou comest to the place of deliverance; for there it will fall from thy back of itself.','Good-will');
  await say('Look before thee; dost thou see this narrow way? That is the way thou must go; it was cast up by the patriarchs, prophets, Christ, and his apostles, and it is as straight as a rule can make it. By that thou art gone some distance from the gate, thou shalt come at the house of the Interpreter, at whose door thou shalt knock, and he will show thee excellent things.','Good-will');
  award('gateIn',2);card('Chapter Two','The House of the Interpreter',()=>{ego.vis=true;gw.vis=true;Object.assign(ego,{x:12,y:156,dir:'right'});go('way')})}

/* ---------- episode hooks ---------- */
pli.loose=true;
function followers(){return[S.f.pli==='with'?pli:null,S.f.interp?interp:null].filter(Boolean)}
function joinRoom(id,from){if(S.f.pli==='with'){pli.x=ego.x+(from==='e'?16:-16);pli.y=Math.min(186,ego.y+4);pli.target=null;pli.sink=0;actors.push(pli)}
  if(S.f.interp&&(id==='parlour'||id==='inner')){interp.x=Math.max(10,Math.min(310,ego.x+(from==='e'?-18:18)));interp.y=Math.min(186,ego.y+2);interp.target=null;actors.push(interp)}}
function start(){Object.assign(S,{mode:'play',score:0,got:{},f:{},busy:false});Q.length=0;cur=null;msg.hidden=true;
  for(const a of[ego,pli,obs,helper,gw,ws,interp,evan]){a.vis=true;a.sink=0;a.target=null}oilman.vis=false;passion.frames=passionFine;Object.assign(evan,{x:190,y:148,dir:'down'});ego.sx=3;ego.sy=2;Object.assign(ego,{x:150,y:166,dir:'down'});
  $('title').hidden=true;$('end').hidden=true;go('city');cmd.focus({preventScroll:true});
  scene(async()=>{await say('As I walked through the wilderness of this world, I lighted on a certain place where was a den, and I laid me down in that place to sleep; and as I slept, I dreamed a dream.');
    await say('I saw a man clothed with rags, standing in a certain place, with his face from his own house, a book in his hand, and a great burden upon his back.');
    await say('Walk with the arrow keys or by clicking. Type commands such as LOOK, READ BOOK or TALK TO WIFE, then press ENTER. Type HELP at any time.')})}
boot();
