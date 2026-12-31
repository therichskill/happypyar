
const $=i=>document.getElementById(i),show=(i,v=true)=>$(i).classList.toggle('on',v);
let D={g:'f',to:'Jaan',fr:'Tumhara apna',w:'Har saal tumhare saath.'},A;
function tone(f,t=.15,d=0,type='triangle',v=.2){if(!A)return;const o=A.createOscillator(),g=A.createGain(),s=A.currentTime+d;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+t);o.connect(g).connect(A.destination);o.start(s);o.stop(s+t)}
const bell=(f,d=0,v=.12)=>{tone(f,1.6,d,'sine',v);tone(f*2,.9,d,'sine',v/3);tone(f*3,.4,d,'sine',v/8)};
const good=()=>[523,659,784,988,1175,1568].forEach((f,i)=>bell(f,i*.13)),bad=()=>{bell(440,0);bell(349,.35)},buzz=p=>navigator.vibrate&&navigator.vibrate(p);
function smooch(d){if(!A)return;const o=A.createOscillator(),g=A.createGain(),s=A.currentTime+d;o.frequency.setValueAtTime(500,s);o.frequency.exponentialRampToValueAtTime(2200,s+.14);g.gain.setValueAtTime(.001,s);g.gain.exponentialRampToValueAtTime(.3,s+.1);g.gain.exponentialRampToValueAtTime(.001,s+.17);o.connect(g).connect(A.destination);o.start(s);o.stop(s+.2)}
let eng,eg;function engine(){eng=A.createOscillator();eg=A.createGain();const f=A.createBiquadFilter();f.frequency.value=220;eng.type='sawtooth';eg.gain.value=0;eng.connect(f).connect(eg).connect(A.destination);eng.start()}
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(65,1,.1,900);
S.background=new THREE.Color('#2b1b5e');S.fog=new THREE.Fog('#2b1b5e',40,160);
S.add(new THREE.HemisphereLight('#ffd9b0','#30205a',1.1));const sun=new THREE.DirectionalLight('#ffb27a',.6);sun.position.set(5,10,3);S.add(sun);
function fit(){R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.fov=C.aspect<1?80:60;C.updateProjectionMatrix()}onresize=fit;fit();
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.65,metalness:.05});
function mesh(geo,c,x,y,z,p=S){const m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const box=(w,h,d,c,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,p),ball=(r,c,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,14,12),c,x,y,z,p),cyl=(a,b,h,c,x,y,z,p)=>mesh(new THREE.CylinderGeometry(a,b,h,12),c,x,y,z,p);
const GAP=60,END=GAP*13;
const K=z=>Math.sin(z*.035)*6*Math.min(Math.max((z+END-20)/40,0),1),bend=z=>Math.atan((K(z+1)-K(z-1))/2);
const road=mesh(new THREE.BoxGeometry(10,.1,END+200,1,1,700),'#2b2d38',0,-.05,-END/2);{const p=road.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+K(p.getZ(i)-END/2));road.geometry.computeVertexNormals()}box(200,.1,END+300,'#1f4a45',0,-.2,-END/2);
for(let z=10;z>-END-60;z-=6){box(.15,.02,2.5,'#fff1c4',-1.6,.02,z);box(.15,.02,2.5,'#fff1c4',1.6,.02,z);
 for(const s of[-1,1]){const x=s*(8+Math.random()*14);if(Math.random()<.5){cyl(.2,.3,1.5,'#6b4a35',x,.7,z);mesh(new THREE.ConeGeometry(1.5,3,8),'#2f8f6b',x,2.8,z)}else{const h=2+Math.random()*6;box(3,h,3,['#6d4fa3','#c4587a','#3f6fa8'][Math.random()*3|0],x+s*3,h/2,z);box(.6,.6,.1,'#ffe08a',x+s*3,h*.6,z+1.55)}}}
const folk=[];
function person(female,c,p=S){const g=new THREE.Group();p.add(g);const hair='#3a2016';
 const soft=(r,col,x,y,z,o,sx=1,sy=1,sz=1)=>{const m=mesh(new THREE.SphereGeometry(r,32,24),col,x,y,z,o);m.scale.set(sx,sy,sz);return m};
 g.legs=[];for(const x of[-.14,.14]){const l=new THREE.Group();l.position.set(x,.48,0);g.add(l);cyl(.1,.09,.4,female?'#f6c3a5':'#2c3e6b',0,-.2,0,l);soft(.12,'#7a2338',0,-.42,.05,l,1,.7,1.4);g.legs.push(l)}
 if(female)cyl(.2,.46,.66,c,0,.68,0,g);else soft(.3,c,0,.72,0,g,1,1.25,.85);
 const h=new THREE.Group();h.position.y=1.45;g.add(h);soft(.5,'#f6c3a5',0,0,0,h,1,.94,.95);
 soft(.53,hair,0,.1,-.09,h,1.02,.95,.95);soft(.25,hair,-.18,.36,.25,h,1.3,.65,.8);soft(.22,hair,.22,.37,.22,h,1.2,.65,.8);
 if(female){soft(.3,hair,0,-.25,-.32,h,1.45,1.7,.8);soft(.09,'#ff4d8d',.36,.38,.18,h,1.5,1,1)}
 g.brows=[];for(const x of[-.18,.18]){soft(.095,'#fff',x,-.02,.43,h,1,1.2,.45);soft(.068,'#3b1f12',x,-.03,.47,h,1,1.2,.4);soft(.024,'#fff',x+.025,.02,.5,h).material.emissive.set('#fff');soft(.07,'#ff8f9c',x*1.7,-.17,.4,h,1,.55,.35);g.brows.push(box(.13,.025,.03,hair,x,.15,.47,h))}
 g.mouth=mesh(new THREE.TorusGeometry(.065,.018,10,24,Math.PI),'#a8324a',0,-.2,.46,h);g.mouth.rotation.z=Math.PI;
 g.tear=soft(.04,'#8fd3ff',.22,-.13,.48,h,1,1.6,1);g.tear.visible=false;
 for(const x of[-.3,.3]){const a=new THREE.Group();a.position.set(x,.95,0);g.add(a);cyl(.085,.07,.36,c,0,-.17,0,a);soft(.08,'#f6c3a5',0,-.39,0,a);if(x>0)g.arm=a}
 g.head=h;g.was=new THREE.Vector3();folk.push(g);return g}
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:80});S.add(sun.target);sun.intensity=1.1;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new THREE.CanvasTexture(c)};
const sky=cv(1024,512,g=>{const l=g.createLinearGradient(0,0,0,512);[[0,'#03040d'],[.35,'#101736'],[.5,'#2a3358'],[.56,'#141a30'],[1,'#05060c']].forEach(a=>l.addColorStop(...a));g.fillStyle=l;g.fillRect(0,0,1024,512);g.fillStyle='#fff';for(let i=0;i<350;i++)g.fillRect(Math.random()*1024,Math.random()*180,1.5,1.5);for(let i=0;i<90;i++){const x=Math.random()*1024,y=90+Math.random()*150,q=g.createRadialGradient(x,y,0,x,y,80);q.addColorStop(0,'rgba(120,130,170,.16)');q.addColorStop(1,'rgba(120,130,170,0)');g.fillStyle=q;g.fillRect(x-80,y-80,160,160)}});
S.fog=new THREE.Fog('#2a3358',25,130);
sky.mapping=THREE.EquirectangularReflectionMapping;S.background=sky;S.environment=new THREE.PMREMGenerator(R).fromEquirectangular(sky).texture;
const noise=cv(256,256,g=>{for(let i=0;i<256;i+=2)for(let j=0;j<256;j+=2){const v=60+Math.random()*120|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(i,j,2,2)}for(let k=0;k<14;k++){g.fillStyle='#111';g.beginPath();g.ellipse(Math.random()*256,Math.random()*256,28,14,0,0,7);g.fill()}});
noise.wrapS=noise.wrapT=THREE.RepeatWrapping;noise.repeat.set(2,200);Object.assign(road.material,{roughness:.55,metalness:.5,roughnessMap:noise,bumpMap:noise,bumpScale:.02});
const tar=cv(256,256,g=>{g.fillStyle='#777b84';g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const v=60+Math.random()*130|0;g.fillStyle=`rgb(${v},${v},${v+6})`;g.fillRect(Math.random()*256,Math.random()*256,2,2)}});tar.wrapS=tar.wrapT=THREE.RepeatWrapping;tar.repeat.set(3,500);road.material.map=tar;road.material.color.set('#8a8d96');
for(const sx of[-5.3,5.3]){const e=mesh(new THREE.BoxGeometry(.6,.25,END+200,1,1,700),'#b9b4a8',0,.05,-END/2),p=e.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+sx+K(p.getZ(i)-END/2));e.name='curb';e.geometry.computeVertexNormals()}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:900},(_,i)=>(Math.random()-.5)*(i%3===1?12:40)+(i%3===1?6:0)),3));const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:'#ffd27a',size:.09}));S.add(dust);
const RT=new (R.capabilities.isWebGL2?THREE.WebGLMultisampleRenderTarget:THREE.WebGLRenderTarget)(2,2),PS=new THREE.Scene(),PC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const post=new THREE.ShaderMaterial({uniforms:{t:{value:RT.texture},b:{value:0},s:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D t;uniform float b,s;varying vec2 v;void main(){vec2 d=v-.5;vec3 c=vec3(0.),g=vec3(0.);for(int i=0;i<8;i++)c+=texture2D(t,v-d*b*float(i)/8.).rgb;c/=8.;for(int i=0;i<16;i++){float a=float(i)*.3927,r=mod(float(i),2.)<1.?.008:.018;g+=max(texture2D(t,v+vec2(cos(a),sin(a))*r).rgb-.7,0.);}c+=g*.18;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.3,.6,.1));c*=mix(vec3(.9,.98,1.12),vec3(1.1,1.02,.9),l);c+=(fract(sin(dot(v+s,vec2(12.9,78.2)))*43758.5)-.5)*.035;c*=1.-dot(d,d)*.6;gl_FragColor=vec4(c,1.);}`});
PS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),post));
const rain=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#9fb4e8',transparent:true,opacity:.35}));{const a=[];for(let i=0;i<1100;i++){const x=Math.random()*30-15,y=Math.random()*24,z=Math.random()*-28;a.push(x,y,z,x+.18,y+.8,z)}rain.geometry.setAttribute('position',new THREE.Float32BufferAttribute(a,3))}S.add(rain);
const car=new THREE.Group(),shell=new THREE.Group();S.add(car);car.add(shell);
const wheels=[];
function vehicle(){const f=D.g==='f',col=f?'#ff6fa5':'#1769e0';
 const P=(geo,c,x,y,z,rx=0)=>{const m=mesh(geo,c,x,y,z,shell);m.rotation.x=rx;m.material.roughness=.25;m.material.metalness=.5;return m},blob=(x,y,z,a,b,c,k=col)=>P(new THREE.SphereGeometry(1,28,20),k,x,y,z).scale.set(a,b,c),rod=(r,l,x,y,z,rx,k='#cfd4dc')=>P(new THREE.CylinderGeometry(r,r,l,12),k,x,y,z,rx);
 for(const z of[-1.05,1]){const w=new THREE.Group();w.position.set(0,.45,z);car.add(w);const t=mesh(new THREE.TorusGeometry(f?.3:.34,.13,14,32),'#121216',0,0,0,w);t.rotation.y=Math.PI/2;for(let i=0;i<3;i++)box(.07,.55,.05,'#cfd4dc',0,0,0,w).rotation.x=i*1.05;wheels.push(w);blob(0,.82,z,.2,.12,.5)}
 if(f){blob(0,.82,.75,.4,.4,.7);box(.55,.08,.9,'#33343d',0,.55,-.1,shell);blob(0,1.05,-.82,.36,.6,.18);blob(0,1.2,.6,.27,.1,.55,'#3a2418')}
 else{blob(0,1.12,-.3,.3,.27,.55);blob(0,.75,.05,.25,.28,.5,'#444a55');blob(0,1.08,.55,.23,.1,.6,'#15151a');blob(0,1.05,1.05,.18,.14,.4);for(const x of[-.28,.28])rod(.08,1,x,.55,.75,1.57)}
 for(const x of[-.14,.14])rod(.05,1.1,x,1,-1,.45);rod(.035,1,0,1.55,-.75,0).rotation.z=Math.PI/2;blob(0,1.4,-.98,.17,.17,.14,'#fff3c4');blob(0,.9,1.45,.12,.08,.05,'#ff2233');
 const k=new THREE.Mesh(new THREE.ConeGeometry(1,6,20,1,true),new THREE.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:.06,blending:THREE.AdditiveBlending,depthWrite:false,side:2}));k.rotation.x=Math.PI/2;k.position.set(0,1.3,-4.1);shell.add(k)}
let thr=0,brk=0,st=0,psi=0,yaw=0,sh=0,sv=0,tp=0,tv=0,pv=0,V=0,vx=0,gas=false,brake=false,driver,love,items=[],bits=[],z=0,x=0,dir=0,state='idle',next=0,hearts=0,slow=0,t=0;

// [title, baat, [choice, saamne wala, partner ki baat]...]  [ladki|ladka] recipient ke hisaab se
const Q=[
['📵 Adhoori call','Teesri baar call kat gayi. Message: "Kal baat karte hain."',['"Kal, kal... aur aaj main?"','"Din bhar thak gay[a|i] tha[|]. Tumse bhi ladun?"','Thakan mein awaaz oonchi ho gayi. Par din ka sabse accha hissa ab bhi tum ho.'],['"Theek hai, so jao." (aankh bhar aayi)','"Tumhari awaaz bheegi hui kyun hai?"','Chhupaya mat karo. Tumhara "theek hai" main door se bhi pehchan leta hoon.']],
['🎂 Khali kursi','Tumhara birthday. Sab saath hain, bas {n} screen par.',['"Aaj toh aa sakte the."','"Ticket dekhi thi... paise kam pad gaye."','Agle saal cake tum kaato[gi|ge], haath main pakdunga. Ye udhaar raha.'],['Muskura ke cake dikhao','"Tum hans rahi ho, par meri taraf dekh nahi rahi."','Door baith ke bhi main wahi kursi dekh raha tha jo khali thi.']],
['🍽️ Woh kaun hai?','Door se dikha: {n} kisi aur ke saath khana kha raha hai, hans-hans ke.',['👋 Paas jaake thappad maaro','SLAP','Gussa isliye aaya kyunki darr laga. Woh office se hai, par tumhe pehle batana mera farz tha.'],['💬 Paas jaake poochho','"Arre! Tum? Ye [Neha|Rahul] hai, tumhare surprise ki planning thi."','Shaq aaye toh yunhi seedha poochh lena. Chhupane jaisa mere paas kuch nahi.']],
['👪 Rishta','Mummy: "Phone wala pyaar kab tak? Ladka... matlab rishta hum dekhenge."',['"Meri zindagi, mera faisla!"','Papa chup ho gaye. Phir bole: "Humse itni door ho gayi aulaad?"','Unka darr hai, dushmani nahi. Main khud aake unke saamne baithunga.'],['"Ek baar usse mil lo, Papa."','"Jo door se saath nibha raha hai... bulao usse."','Tumne himmat dikhayi. Ab jawab dene ki baari meri.']],
['🤒 Raat ke 3 baje','Tez bukhaar. Ghar mein koi nahi. {n} ka phone silent.',['10 missed call karo','Subah: "So gaya tha... maaf kar do."','Us raat ka afsos rahega. Ab raat ko mera phone kabhi silent nahi.'],['Akele seh lo, use pareshan mat karo','"Mujhe bataya kyun nahi? Itna paraya hoon?"','Tumhara dard mera bojh nahi hai. Jagana mera haq hai.']],
['✨ Chamak-dhamak','Ek {o}: "Jo paas hi nahi, woh kaisa pyaar? Coffee?"',['"Bas ek coffee..."','Coffee thandi ho gayi, dhyan phone par hi raha.','Akelapan lagna gunah nahi. Mujhe bata diya karo, saath mein bharenge.'],['"Mera dil busy hai."','"Itna bharosa? Kismat wala hai woh."','Kismat wala sach mein hoon. Aur ye kabhi halke mein nahi lunga.']],
['🗣️ Log','Chachi: "Itni door hai, wahan koi aur hoga hi."',['"Apne ghar ka dekhiye."','Ghar mein hungama. Mummy ro padi.','Meri wajah se tumhe ladna pada. Ab akeli nahi ladogi.'],['Chup rehke sun lo','Raat bhar wahi baat dimaag mein ghoomti rahi.','Door main hoon, door mera mann nahi. Ye baat din mein sau baar poochh lo.']],
['✈️ Cancel','Chutti cancel. Milna teen mahine aage.',['"Tumhe parwah hi nahi."','Lambi khamoshi... phir rone ki awaaz.','Ro main bhi raha tha, bas mute karke. Teen mahine ginenge, saath mein.'],['"Koi baat nahi." (calendar band)','"Sach bolo. Toot gayi na?"','Mazboot banne ki zaroorat mere saamne nahi hai.']],
['😶 Seen','Message seen. 9 ghante. Jawab nahi.',['Block kar do','Raat ko: "Battery, meeting, phir darr... block kyun?"','Block mat karna. Gussa karo, par darwaza khula rakho.'],['Ek voice note: "Yaad aa rahe ho."','"Maine wo chaar baar suna."','Tumhari awaaz mera ghar hai. Jawab der se ho sakta hai, pyaar nahi.']],
['🏙️ Sapna','Tumhari dream job, aur bhi door shehar mein.',['Mana kar do, rishte ke liye','"Meri wajah se sapna chhoda? Main khud ko maaf nahi karunga."','Tumhe chhota karke mujhe tum nahi chahiye. Udo, main saath udunga.'],['Join kar lo','"Aur door?"... phir: "Mujhe tum par garv hai."','Nakshe par door, plan mein paas. Ek shehar hum dono ka hoga.']],
['🚉 Platform','Do din ki mulaqat khatam. Train chalne wali hai.',['"Mat jao."','Haath chhootta hi nahi.','Agli baar wapsi ki ticket nahi lunga.'],['Bina roye vida karo','Khidki se dekha: tum platform par ab bhi khadi ho.','Jaate hue sabse bhaari saamaan tumhari yaad thi.']],
['💍 Aakhri sawaal','{n}: "Doori, ladai, intezaar. Ab bhi mera haath pakdogi?"',['"Sochne do..."','"Soch lo. Main yahin khada hoon."','Jitna waqt chahiye lo. Intezaar mujhe aata hai.'],['"Haan. Har janam."','Aankhein bhar aayi.','Toh chalo, ab doori khatam karte hain.']]];
const QM=[
['📵 Busy tone','Din bhar call nahi uthaya. Raat ko: "Sorry, so rahi thi."',['"Mere liye time hi nahi?"','"Ghar ka saara kaam... tum bhi gussa karoge?"','Thak jaati hoon, par neend se pehle tumhari photo dekhti hoon.'],['"Aaram karo." (chup ho jao)','"Tum chup ho gaye... mujhe darr lagta hai."','Chup mat hona. Tum naraaz ho sakte ho, door nahi.']],
['🎂 Video wala cake','Tumhara birthday. Uska cake screen ke us paar.',['"Kaash tum yahan hoti."','Uski aankhein bhar aayi.','Agla cake apne haath se khilaungi. Pakka wala vaada.'],['Muskura do','"Jhoothi hansi mujhe dikh jaati hai."','Door hoon, par tumhari udaasi sabse pehle mujhe dikhti hai.']],
['🍽️ Woh kaun hai?','{n} kisi ladke ke saath khana kha rahi hai, khilkhila ke.',['👋 Gusse mein thappad uthao','"Ruko! Haath uthaoge mujh par?"','Gussa samajhti hoon, par haath kabhi nahi. Woh mera cousin hai. Poochh lete.'],['💬 Paas jaake poochho','"Arre! Ye mera cousin hai, tumhare gift ke liye aaya tha."','Sawaal poochhna bura nahi. Jawab hamesha sach dungi.']],
['💼 Ghar ka dabav','Papa: "Kamaata kitna hai? Shaadi ki baat kar raha hai!"',['"Aap kabhi khush nahi honge."','Darwaza zor se band hua.','Main tumhari salary se nahi, mehnat se pyaar karti hoon.'],['"Ek saal dijiye."','"Theek hai. Ek saal."','Is saal akele nahi bhaagoge. Main bhi saath jodungi.']],
['🤒 Akeli raat','Uska message: "Tabiyat kharab hai." Tum meeting mein the.',['"Dawai le lo" likh do','"Bas itna hi?"','Dawai thi mere paas. Tumhari awaaz nahi thi.'],['Meeting chhod ke call karo','"Tumne sab chhod diya?"','Bas yahi chahiye tha. Aadha bukhaar utar gaya.']],
['💰 Khaali jeb','Milne ki ticket ke paise nahi bache.',['Jhooth bolo: "Office ka kaam hai"','"Tum kuch chhupa rahe ho."','Paise kam hon toh batao. Main tum par hasungi nahi.'],['Sach bata do','"Itni si baat? Agli ticket aadhi meri."','Ye humara safar hai, kharcha bhi humara.']],
['🗣️ Dost','Dost: "Long distance? Woh time pass kar rahi hai."',['Mazaak mein haan bol do','Usne sun liya. Phone kat gaya.','Dard hua. Par agli baar mere saath khade rehna.'],['"Meri pasand par bolna mat."','Dost chup. Mahaul bhaari.','Tumne meri izzat rakhi. Main kabhi nahi bhoolungi.']],
['✈️ Chutti cancel','Boss ne chutti cancel kar di.',['Phone band karke baith jao','"Kahan the? Main pareshan thi."','Bura din ho toh mujhe bhi bitha lo saath.'],['Turant bata do','Lambi khamoshi... phir siski.','Ro li. Ab nayi tareekh chunte hain.']],
['😶 Seen','Message seen. Raat ho gayi, jawab nahi.',['Block kar do','"Block? Meri battery gayi thi."','Darwaza band mat karo, khatkhata lo.'],['"Yaad aa rahi ho."','Usne 🥺 bheja.','Yahi ek line mera poora din bana deti hai.']],
['🏙️ Uska sapna','{n} ko doosre shehar mein dream job mili.',['"Mat jao."','"Meri khushi se darte ho?"','Sapna aur tum, mujhe dono chahiye.'],['"Jao, main saath hoon."','Woh ro padi.','Tumhara bharosa mere pankh hain.']],
['🚉 Vidaai','Mulaqat khatam. Bus chalne wali hai.',['Haath pakad lo','"Aise pakdoge toh ja nahi paungi."','Jaana zaroori hai, lautna pakka.'],['Muskura ke vida karo','Khidki se dekha: tum aankhein ponchh rahe ho.','Rona kamzori nahi. Main bhi ro rahi thi.']],
['💍 Aakhri sawaal','{n}: "Intezaar lamba hai. Thakoge toh nahi?"',['"Pata nahi..."','"Koi baat nahi, sach bola."','Thako toh mere kandhe par. Main bhi wahi karungi.'],['"Kabhi nahi."','Aankhein chamak uthi.','Toh chalo, ab doori khatam.']]];
const txt=s=>s.replace(/\[(.*?)\|(.*?)\]/g,(a,f,m)=>D.g==='f'?f:m).replace(/{n}/g,D.fr).replace(/{o}/g,D.g==='f'?'ladka':'ladki');
function pop(s){$('pop').textContent=s;setTimeout(()=>$('pop').textContent='',1400)}
function burst(px,py,pz,n=50){for(let i=0;i<n;i++){const m=box(.14,.14,.14,`hsl(${Math.random()*360},90%,65%)`,px,py,pz);m.v=[(Math.random()-.5)*9,Math.random()*9-2,(Math.random()-.5)*9];m.life=1.6;bits.push(m)}}
function pass(){show('ask',false);document.body.classList.remove('cine');driver.visible=true;cine=null;good();buzz([60,40,120]);burst(K(z)+x,3,z-4,80);pop(['Kya baat hai! ✨','Shabaash! 💪','Pyaar jeeta! ❤️','Wah jaan! 🎉'][next%4]);items.forEach(o=>S.remove(o));items=[];next++;setTimeout(()=>{state='drive';$('pad').style.display='flex'},900)}
function btn(label,fn,cls){const b=document.createElement('button');b.textContent=label;b.className=cls||'';b.onclick=fn;$('op').appendChild(b)}
let cine=null;const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function say(who,line,a,mood=0){const b=$('bub');show('ask',false);cine.talk=a;a.mood=mood;b.textContent=who+': '+txt(line);b.appendChild(document.createElement('small')).textContent='tap karo ▶';b.hidden=false;bell(mood<0?349:659,0,.05);await wait(300);await new Promise(res=>addEventListener('pointerdown',res,{once:true}));b.hidden=true;cine.talk=null}
function ask(){state='ask';$('pad').style.display='none';document.body.classList.add('cine');driver.visible=false;
 const q=Q[next],f=D.g==='f',hero=person(f,'#ff5d8f'),third=(f?[3,5,6]:[3,6]).includes(next),o=person(third?next%2>0:!f,third?'#8a2be2':'#2d9cdb');if(next===2){const e=person(f,'#d4a017');e.position.set(K(z-6)+2.3,0,z-6.5);e.rotation.y=-Math.PI/2;items.push(e)}hero.position.set(K(z-6)-1,0,z-6);hero.rotation.y=Math.PI/2;o.position.set(K(z-6)+1,0,z-6);o.rotation.y=-Math.PI/2;items.push(hero,o);
 cine={hero,o,shot:0,talk:null};$('qt').textContent=q[0];$('qd').textContent=txt(q[1]);$('op').innerHTML='';show('ask');
 q.slice(2).forEach(([c,r,w])=>btn(txt(c),async()=>{$('op').innerHTML='';cine.shot=1;
  if(r==='SLAP'){$('qd').textContent='...';cine.slap=performance.now();await wait(350);tone(120,.15,0,'square',.3);buzz(200);await wait(900);await say(D.fr,'"Aah! Pehle poochh toh lete!"',o,-1)}
  else{await say(D.to,c,hero,-1);await say(third?'Woh':D.fr,r,o,-1)}
  let p=o;cine.shot=2;
  if(third){p=person(!f,'#2d9cdb');items.push(p);for(let k=0;k<=30;k++){p.position.set(K(z-6)-6+k*.14,0,z-6);await wait(30)}p.rotation.y=Math.PI/2;o.position.x=K(z-6)+3}
  await say(D.fr,w,p,1);hero.mood=o.mood=1;burst(hero.position.x,2.4,z-6,30);for(let k=0;k<15;k++){p.position.x+=(hero.position.x+.75-p.position.x)*.2;await wait(30)}good();await wait(1200);pass()},'a'))}
function setup(){if(D.g==='m')Q.splice(0,12,...QM);vehicle();driver=person(D.g==='f','#ff5d8f',car);driver.scale.setScalar(.95);driver.position.set(0,D.g==='f'?.7:.75,.35);driver.sit=true;driver.head.rotation.y=Math.PI;
 love=person(D.g==='m',D.g==='m'?'#e8385f':'#2d9cdb');love.position.set(0,0,-END);
 for(const s of[-2.2,2.2])cyl(.2,.2,4,'#ffb84d',s,2,-END-2);box(5,.5,.6,'#e8385f',0,4.2,-END-2);
 for(let i=0;i<12;i++){const sz=-GAP*(i+1),c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#fff6e9';g.fillRect(0,0,512,128);g.fillStyle='#2a1240';g.font='800 46px sans-serif';g.textAlign='center';g.fillText(Q[i][0],256,80);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(6,1.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));b.position.set(i%2?6:-6,3.2,sz);S.add(b);cyl(.1,.1,3,'#888',b.position.x,1.2,sz-.1);
  person(i%2>0,'#8a2be2').position.set(i%2?5.5:-5.5,0,sz+1);person(i%3>0,'#d4a017').position.set(i%2?6.6:-6.6,0,sz+1)}
 const mz=-END-12;for(const a of[-3,3])for(const b of[-3,3]){cyl(.16,.2,4,'#c4163c',a,2,mz+b);ball(.3,'#ffb84d',a,4.2,mz+b)}mesh(new THREE.ConeGeometry(4.8,2,4),'#d81b60',0,5.2,mz).rotation.y=Math.PI/4;cyl(.5,.35,.4,'#8a4b2a',0,.2,mz);for(let i=0;i<5;i++){const f=mesh(new THREE.ConeGeometry(.15,.8,8),'#ffa000',(i-2)*.13,.75,mz);f.material.emissive.set('#ff6a00')}for(let i=-12;i<=12;i++)ball(.17,i%2?'#ff9f1c':'#ffd23f',i/4,3.9-Math.abs(Math.sin(i))*.25,mz+3)
 S.children.forEach(o=>{if(o!==car&&o!==road&&o!==dust&&o.name!=='curb'&&o!==rain&&o!==sun&&o!==sun.target){o.position.x+=K(o.position.z);if(o.geometry&&o.geometry.parameters.width===.15)o.rotation.y=bend(o.position.z)}});
 {const n=56,pole=new THREE.InstancedMesh(new THREE.CylinderGeometry(.07,.1,4,8),M('#4a4f62'),n),lamp=new THREE.InstancedMesh(new THREE.SphereGeometry(.24,12,10),new THREE.MeshBasicMaterial({color:'#ffd58a'}),n),d=new THREE.Object3D();for(let i=0;i<n;i++){const z=-i*15,x=K(z)+(i%2?5.6:-5.6);d.position.set(x,2,z);d.updateMatrix();pole.setMatrixAt(i,d.matrix);d.position.y=4.1;d.updateMatrix();lamp.setMatrixAt(i,d.matrix)}S.add(pole,lamp)}
 $('hi').textContent=D.to+', ek safar tumhare liye';$('wish').textContent=D.w+' 2027 mein har khushi tumhari, aur har mushkil hum dono ki.';$('sig').textContent='Pyaar ke saath, '+D.fr}
function begin(){show('make',false);setup();show('start')}
$('go').onclick=()=>{A=new(window.AudioContext||window.webkitAudioContext)();$('song').play().catch(()=>{});engine();show('start',false);state='drive';$('pad').style.display='flex'};
for(const[id,on]of[['L',v=>dir=v?-1:0],['R',v=>dir=v?1:0],['G',v=>gas=v],['B',v=>brake=v]]){const b=$(id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);on(true)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>on(false);b.oncontextmenu=e=>e.preventDefault()}
const KEY={ArrowLeft:v=>dir=v?-1:0,ArrowRight:v=>dir=v?1:0,ArrowUp:v=>gas=v,ArrowDown:v=>brake=v};onkeydown=e=>KEY[e.key]&&KEY[e.key](true);onkeyup=e=>KEY[e.key]&&KEY[e.key](false);
let E=0,boom=0,done={};const once=(k,f)=>{if(!done[k]){done[k]=1;f()}};
const sfx=(n,fall)=>new Audio(n+'.mp3').play().catch(fall);
function shehnai(){$('song').volume=.25;sfx('wedding',()=>{[0,2,4,5,7,5,4,2,4,7,9,7,12,11,9,7,9,7,5,4,2,4,2,0].forEach((n,i)=>{const f=440*2**(n/12);tone(f,.42,i*.38,'sawtooth',.05);tone(f*1.006,.42,i*.38,'square',.025);tone(90,.18,i*.38,'sine',.35);if(i%2)tone(200,.08,i*.38+.19,'triangle',.2)})})}
function ending(dt){E+=dt;const me=driver,zz=-END,mz=zz-12,k=(a,b)=>Math.min(Math.max((E-a)/(b-a),0),1);
 if(E<3){me.position.set(-.4*k(0,3),0,zz+6-5.65*k(0,3));love.position.set(.4*k(0,3),0,zz-.35*k(0,3));me.rotation.y=Math.PI;love.rotation.y=0;C.position.set(6,2.5,zz+2);C.lookAt(0,1.3,zz)}
 else if(E<9){const c=k(3,5);me.position.set(-.05,0,zz+.34);love.position.set(.05,0,zz-.34);me.head.rotation.set(.12,0,.25*c);love.head.rotation.set(.12,0,-.25*c);me.arm.rotation.x=love.arm.rotation.x=-1.2*c;
  once('kiss',()=>{sfx('kiss',()=>{smooch(.6);smooch(1.1)});good();buzz([100,60,300]);pop('💋')});if(Math.random()<.2){const h=ball(.09,'#ff3d6e',Math.random()-.5,2,zz);h.v=[0,7,0];h.life=2;bits.push(h)}
  const a=1.2+(E-3)*.22;C.position.set(Math.sin(a)*4,2,zz+Math.cos(a)*4);C.lookAt(0,1.6,zz)}
 else if(E<24){once('wed',()=>{shehnai();pop('Shubh Vivah 🌺');me.head.rotation.set(0,0,0);love.head.rotation.set(0,0,0);me.arm.rotation.x=love.arm.rotation.x=0;for(const p of[me,love]){const g=mesh(new THREE.TorusGeometry(.3,.08,8,24),'#ff9f1c',0,.95,.14,p);g.rotation.x=1.2}});
  const a=Math.max(E-13,0)*.6;me.position.set(Math.sin(a)*1.5,0,mz+Math.cos(a)*1.5);love.position.set(Math.sin(a-.9)*1.5,0,mz+Math.cos(a-.9)*1.5);me.rotation.y=love.rotation.y=a+Math.PI/2;if(E<13){me.rotation.y=-1.2;love.rotation.y=1.2;love.position.set(-.8,0,mz+1.5);me.position.set(.8,0,mz+1.5)}
  if(Math.random()<.4){const h=box(.08,.03,.08,Math.random()<.5?'#ff9f1c':'#ff4d6d',Math.random()*6-3,5,mz+Math.random()*4-2);h.v=[0,1,0];h.life=2;bits.push(h)}
  C.position.set(Math.sin(E*.15)*4,3.2,mz+7);C.lookAt(0,1.3,mz)}
 else{const up=k(24,28);C.position.set(0,3,mz+9);C.lookAt(0,1.3+up*14,mz);boom-=dt;if(boom<0){boom=.5;burst(Math.random()*16-8,8+Math.random()*9,mz-8,40);tone(80,.5,0,'sine',.25);bell(1047+Math.random()*800,.1,.05)}if(up>=1){$('end').style.display='block';$('song').volume=1}}}
$('ty').onclick=()=>{$('song').pause();window.close();setTimeout(()=>location.replace('about:blank'),300)};

let last=performance.now();const sz2=new THREE.Vector2();
function loop(now){const dt=Math.min((now-last)/1000,.05);last=now;t+=dt;
 if(state==='drive'){thr+=((gas?1:0)-thr)*Math.min(1,dt*(gas?2.5:8));brk+=((brake?1:0)-brk)*Math.min(1,dt*6);
  V=Math.max(0,V+(thr*Math.min(8,90/Math.max(V,1))-brk*12-(V>0?.4:0)-.006*V*V)*dt);z-=V*Math.cos(psi)*dt;
  st+=(dir*.32/(1+V*.09)-st)*Math.min(1,dt*4);yaw=V*Math.tan(st)/2.1;psi+=yaw*dt;if(!dir)psi-=psi*Math.min(1,dt*V*.18);psi=Math.max(-.45,Math.min(.45,psi));vx=V*Math.sin(psi);x+=vx*dt;if(Math.abs(x)>3.6){x=Math.sign(x)*3.6;psi=0;V*=.98}
  const stop=-GAP*(next+1)+7;if(next<12){if(z-stop<V*V/28)V=Math.max(3,V-18*dt);if(z<=stop){z=stop;V=vx=psi=yaw=st=thr=brk=0;ask()}}else if(z<=-END+7){z=-END+7;V=vx=0;state='end';$('pad').style.display='none';$('hud').textContent='';S.attach(driver);driver.sit=false;driver.scale.setScalar(1);driver.head.rotation.y=0;driver.rotation.y=Math.PI}
  if(state==='drive')$('hud').textContent=V<1?'⛽ dabaye rakho':Math.round(V*3.6)+' km/h'}
 car.rotation.y=-psi+bend(z);car.rotation.z=state==='drive'?-Math.max(-.5,Math.min(.5,Math.atan(V*yaw/9.8))):0;
 {const acc=(V-pv)/Math.max(dt,.001);pv=V;const road_=(Math.sin(z*1.7)+Math.sin(z*4.3))*V*.012;sv+=(-90*sh-10*sv+road_*18)*dt;sh+=sv*dt;tv+=(-70*tp-9*tv+Math.max(-12,Math.min(8,acc))*.35)*dt;tp+=tv*dt;shell.position.y=state==='drive'?sh:0;shell.rotation.x=state==='drive'?tp:0}
 wheels.forEach(w=>w.rotation.x-=V*dt/.45);
 if(eg){eng.frequency.value=45+V*5;eg.gain.value=state==='drive'?.03+V*.002:0}
 if(state!=='end'){car.position.set(K(z)+x,0,z);if(!cine)C.position.set(K(z+9)+x*.6,4.6,z+9);if(!cine&&state!=='end')C.lookAt(K(z-6)+x*.6,1,z-6)}else ending(dt);
 bits=bits.filter(m=>{if(m.v){m.life-=dt;m.v[1]-=6*dt;m.position.x+=m.v[0]*dt;m.position.y+=m.v[1]*dt;m.position.z+=m.v[2]*dt;if(m.life<0){S.remove(m);return false}return true}
  return true});
 sun.target.position.copy(C.position).z-=12;sun.position.copy(sun.target.position).add(new THREE.Vector3(8,14,6));dust.position.set(0,1+Math.sin(t)*.4,C.position.z-14);
 if(cine){const c=cine.shot,q=performance.now()-(cine.slap||0);C.position.lerp(new THREE.Vector3(K(z-6)+[3.5,-2.2,.3][c],[2.6,2,1.9][c],z-6+[6,3.6,4.2][c]+Math.sin(t*.3)*.3),dt*3);C.lookAt(K(z-6)+(c===2?-.8:0),1.3,z-6);if(cine.talk){C.position.lerp(new THREE.Vector3(cine.talk.position.x*.6+K(z-6)*.4+1.2,1.9,z-2.8),dt*4);C.lookAt(cine.talk.position.x,1.5,z-6)};if(cine.talk)cine.talk.head.rotation.x=Math.sin(t*11)*.08;if(cine.slap&&q<900){cine.hero.arm.rotation.z=Math.min(q/300,1)*1.9;cine.o.head.rotation.y=q>300?.9:0}}
 rain.position.set(C.position.x,-(t*16%12),C.position.z+4);post.uniforms.s.value=t%10;
 for(const g of folk){const m=g.position.distanceTo(g.was)>.004;g.was.copy(g.position);const a=m?Math.sin(t*9)*.55:0;g.legs[0].rotation.x=g.sit?-1.3:a;g.legs[1].rotation.x=g.sit?-1.3:-a;const sad=g.mood<0;g.mouth.rotation.z=sad?0:Math.PI;g.tear.visible=sad;g.tear.position.y=-.13-(t%1)*.18;g.brows.forEach((q,i)=>q.rotation.z=sad?(i?-.3:.3):0);g.mouth.scale.y=cine&&cine.talk===g?.5+Math.abs(Math.sin(t*13))*1.3:1}
 if(cine&&cine.talk){const v=cine.talk.position.clone();v.y+=2.15;v.project(C);const b=$('bub'),w=b.offsetWidth/2+8;b.style.left=Math.min(innerWidth-w,Math.max(w,(v.x+1)/2*innerWidth))+'px';b.style.top=Math.min(innerHeight*.6,Math.max(b.offsetHeight+8,(1-v.y)/2*innerHeight))+'px'}
 post.uniforms.b.value=state==='drive'?Math.max(0,V*3.6-60)/30*.05:0;R.getDrawingBufferSize(sz2);if(RT.width!==sz2.x||RT.height!==sz2.y)RT.setSize(sz2.x,sz2.y);R.setRenderTarget(RT);R.render(S,C);R.setRenderTarget(null);R.render(PS,PC);requestAnimationFrame(loop)}requestAnimationFrame(loop);

const enc=o=>[...new TextEncoder().encode(JSON.stringify(o))].map(b=>b.toString(16).padStart(2,'0')).join('');
const dec=h=>JSON.parse(new TextDecoder().decode(new Uint8Array(h.match(/../g).map(v=>parseInt(v,16)))));
const read=()=>({g:$('g').value,to:$('to').value.trim()||D.to,fr:$('fr').value.trim()||D.fr,w:$('w').value.trim()||D.w});
$('mk').onclick=()=>{let base=$('base').value.trim();if(!base&&location.hostname.endsWith('github.io'))base=location.href;if(!/^https?:\/\//.test(base))return alert('Pehle apni GitHub Pages site ka link (https://...) daalo');const u=base.split('#')[0]+'#g-'+enc(read());$('ln').value=u;for(const i of['ln','cp','pv','sh'])$(i).hidden=false;$('qr').innerHTML='';new QRCode($('qr'),{text:u,width:240,height:240,correctLevel:QRCode.CorrectLevel.L})};
onhashchange=()=>location.reload();
$('cp').onclick=()=>{$('ln').select();document.execCommand('copy');$('cp').textContent='Copy ho gaya ✓'};
$('pv').onclick=()=>{D=read();begin()};
$('box').onclick=()=>{$('box').classList.add('open');$('song').play().catch(()=>{});setTimeout(()=>{show('gift',false);begin()},1100)};
$('sh').onclick=()=>{const url=$('ln').value,text='Tumhare liye ek gift 🎁';if(navigator.share)navigator.share({text,url}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(text+' '+url))};
$('again').onclick=()=>{location.href=location.href.split('#')[0]};
if(location.hash.startsWith('#g-')){try{D=dec(location.hash.slice(3));show('gift')}catch(e){show('make')}}else show('make');
