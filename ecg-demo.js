var Ir=["I","II","III","aVR","aVL","aVF","V1","V2","V3","V4","V5","V6"],jt=(i,t,e)=>Math.exp(-.5*((i-t)/e)**2),ws=i=>1/(1+Math.exp(-i));function ad(i){let t=i>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var qo={I:[.08,-.04,.62,-.12,.2],II:[.16,-.06,1.05,-.16,.3],V1:[.05,0,.2,-.95,-.06],V2:[.08,0,.42,-1.25,.38],V3:[.08,0,.85,-.85,.45],V4:[.08,-.05,1.35,-.45,.42],V5:[.08,-.08,1.25,-.22,.34],V6:[.08,-.08,.98,-.1,.27]},od={I:.55,II:-.85,V1:1.05,V2:1.2,V3:.8,V4:-.4,V5:-.75,V6:-.8};function ld(i,t,e,n){let[s,r,a,o,l]=e.n&&e.n[i]||qo[i],c=e.qw||1;n*=e.qt||1;let h=(e.delta?e.delta*Math.abs(a)*(t<.05?Math.max(0,(t+.018)/.068):jt(t,.05,.009)):0)+(e.wave&&e.wave(i,t,n)||0)+(e.u?e.u*(i==="V1"?.3:1)*jt(t,n+.17,.034):0)+r*jt(t,.014*c,.007*c)+a*jt(t,.042*c,.0115*c)+o*jt(t,.072*c,.0105*c),u=e.st&&e.st[i]||0;h+=u*ws((t-.08)/.007)*ws((n+.05-t)/.03);let d=l*(e.tm||1)+(e.ta&&e.ta[i]||0);return u>.12&&!e.flatT&&(d+=u*.55),h+d*jt(t,n,(t<n?.052:.036)*(e.tw||1))}function cd(i,t,e,n={}){if(i==="V1"||i==="V2"){let l=i==="V1"?1:.8;return .32*jt(t,.022,.009)-(i==="V1"?.35:.8)*jt(t,.052,.012)+l*jt(t,.105,.018)-.28*l*jt(t,e+.03,.045)}let[,s,r,a,o]=n.n&&n.n[i]||qo[i];return s*jt(t,.014,.007)+r*jt(t,.042,.012)+a*jt(t,.07,.01)-(i==="V3"?.3:i==="II"&&n.n?.1:.42)*jt(t,.108,.024)+o*jt(t,e+.03,.045)}function hd(i,t,e){if(i==="V1"||i==="V2"||i==="V3"){let s=i==="V1"?1.2:i==="V2"?1.7:1.5;return .12*jt(t,.02,.009)-s*jt(t,.075,.026)+.42*s/1.4*jt(t,e+.03,.055)}let n={I:.75,II:.5,V4:.55,V5:.85,V6:.9}[i];return n*jt(t,.045,.018)+n*.95*jt(t,.1,.02)-.27*jt(t,e+.03,.05)}function ud(i,t,e){let n=od[i];return n*(jt(t,.06,.026)+.35*jt(t,.1,.022))-n*.42*jt(t,Math.min(e+.06,.34),.055)}var dd={I:.75,II:-.8,V1:-1.05,V2:-1.5,V3:-1.45,V4:-1.1,V5:-.6,V6:.35};function fd(i,t,e){let n=dd[i];return n*(jt(t,.065,.027)+.4*jt(t,.11,.022))-n*.36*jt(t,Math.min(e+.07,.36),.055)}var pd={p:(i,t,e,n)=>fd(i,t,n),n:ld,v:(i,t,e,n)=>ud(i,t,n),r:(i,t,e,n)=>cd(i,t,n,e),l:(i,t,e,n)=>hd(i,t,n)+(e.add?e.add(i,t,n):0)};function ge(i,t=1,e=14){let n=ad(t),s=i.ev(e,n);s.q.forEach((h,u)=>{h.rr=h.rr||(s.q[u+1]||{t:h.t+(h.t-(s.q[u-1]||{t:h.t-.8}).t)}).t-h.t,h.k=h.k||"n"});let r=i.mod||{},a=250,o=Math.ceil(e*a),l={};for(let h of["I","II","V1","V2","V3","V4","V5","V6"]){let u=new Float32Array(o),d=qo[h][0]*(r.pm??1);for(let f of s.p){let p=(f.t+.05)*a|0;for(let y=Math.max(0,p-25);y<Math.min(o,p+25);y++){let m=y/a-f.t;u[y]+=r.pf?r.pf(h,m):f.inv?-d*jt(m,.052,.021):h==="V1"?d*1.2*jt(m,.04,.016)-d*jt(m,.075,.016):d*jt(m,.052,.021)}}for(let f of s.q){let p=.3*Math.sqrt(Math.min(1.25,Math.max(.32,f.rr))),y=Math.max(0,(f.t-.02)*a|0),m=Math.min(o,(f.t+Math.min(.72,Math.max(f.rr,.34)+.1))*a|0),g=pd[f.k];for(let b=y;b<m;b++)u[b]+=g(h,b/a-f.t,r,p)}if(r.prd&&h!=="V1")for(let f of s.p){if(f.q==null||!s.q[f.q])continue;let p=s.q[f.q].t;for(let y=Math.max(0,(f.t+.06)*a|0);y<Math.min(o,(p+.03)*a|0);y++){let m=y/a;u[y]-=r.prd*(h==="II"?1:.6)*ws((m-f.t-.105)/.006)*ws((p+.005-m)/.004)}}if(s.base){let f={I:.5,II:1,V1:1.1,V2:.6,V3:.5,V4:.4,V5:.4,V6:.4}[h];for(let p=0;p<o;p++)u[p]+=f*s.base(p/a)}if(s.s)for(let f of s.s){let p=Math.round(f*a);p<o-1&&(u[p]+=h==="V1"?-.5:.75,u[p+1]+=h==="V1"?.12:-.15)}for(let f=0;f<o;f++)u[f]+=.012*Math.sin(f/a*1.7+h.length);l[h]=u}let c=h=>{let u=new Float32Array(o);for(let d=0;d<o;d++)u[d]=h(l.I[d],l.II[d]);return u};return l.III=c((h,u)=>u-h),l.aVR=c((h,u)=>-(h+u)/2),l.aVL=c((h,u)=>h-u/2),l.aVF=c((h,u)=>u-h/2),{v:l,p:s.p,q:s.q,s:s.s,len:e,fs:a,chaos:s.chaos,quiver:s.quiver,flat:s.flat,pat:i,seed:t}}var Ci=(i,{pr:t=.16,k:e="n",jit:n=.012,p:s=!0}={})=>(r,a)=>{let o=[],l=[],c=.35;for(;c<r;)s&&o.push({t:c-t,q:l.length}),l.push({t:c,k:e}),c+=60/i*(1+(a()-.5)*n);return{p:o,q:l}},ui=(i,t,e,n,s)=>({id:i,name:t,grp:e,ev:n,...s}),fn=[ui("sinus","Normal sinus rhythm","Normal and simple",Ci(72),{rate:72,lead12:!0,say:"The normal one. Learn it so well that anything else looks strange.",clues:["Regular, 60 to 100 a minute","One P wave before every QRS","Narrow QRS"],mix:"Everything. Always compare with this one.",then:"Nothing to treat, but a normal ECG does not rule out a heart attack."}),ui("brady","Sinus bradycardia","Normal and simple",Ci(44,{pr:.17}),{rate:44,say:"A normal rhythm that is slow. Common in athletes and during sleep.",clues:["Rate under 60","A P wave before every QRS","Same shape as normal, more space between beats"],mix:"Heart block. Check that every P is followed by a QRS.",then:"Treat only if it makes the patient unwell. Look for drugs such as beta-blockers."}),ui("tachy","Sinus tachycardia","Normal and simple",Ci(122,{pr:.14}),{rate:122,say:"A normal rhythm that is fast. The heart is answering something else.",clues:["Rate over 100","A P wave before every QRS","Speeds up and slows down gradually"],mix:"SVT, which starts suddenly and usually hides its P waves.",then:"Find the cause: pain, fever, bleeding, low oxygen, anxiety."}),ui("pvc","Ventricular extra beats","Normal and simple",(i,t)=>{let e=[],n=[],s=.35,r=0;for(;s<i;){if(r%4===3){n.push({t:s-.3,k:"v",rr:.8}),s+=.8,r++;continue}e.push({t:s-.16,q:n.length}),n.push({t:s,k:"n",rr:.8}),s+=.8,r++}return{p:e,q:n}},{rate:75,say:"An extra beat that starts in the ventricles, too early.",clues:["One wide, strange beat that comes early","No P wave before it","A pause after it"],mix:"Atrial extra beats, which are early but narrow.",then:"Often harmless. Check potassium and magnesium, and ask about heart disease."}),ui("af","Atrial fibrillation","Fast rhythms",(i,t)=>{let e=[],n=.3;for(;n<i;)e.push({t:n}),n+=.36+t()*.52;let s=[...Array(6)].map(()=>[5+t()*4.5,t()*7,.012+t()*.022]);return{p:[],q:e,quiver:!0,base:r=>s.reduce((a,[o,l,c])=>a+c*Math.sin(o*6.283*r+l+Math.sin(r*2+l)),0)}},{rate:100,say:"The atria shake instead of squeezing, so beats arrive at random.",clues:["Irregular with no pattern at all","No P waves, only a wobbly baseline","Narrow QRS"],mix:"Atrial flutter, which has a regular sawtooth.",then:"Is the patient stable? Control the rate, and work out the stroke risk."}),ui("vt","Ventricular tachycardia","Dangerous",Ci(172,{p:!1,k:"v",jit:.01}),{rate:172,danger:1,say:"The ventricles have taken over and run too fast to fill well.",clues:["Fast and regular","Wide QRS, 0.12 s or more","No clear P wave before each beat"],mix:"SVT with a bundle branch block. If you are not sure, treat it as VT.",then:"Check the pulse. No pulse: shock and CPR. Pulse but unstable: synchronised cardioversion."}),ui("avb1","First-degree AV block","Heart blocks",Ci(68,{pr:.29}),{rate:68,say:"Every signal gets through the AV node, just late.",clues:["PR longer than 0.20 s, one big square","PR is the same every time","No beat is missing"],mix:"Mobitz I, where the PR keeps growing.",then:"Usually nothing. Check the drugs that slow the AV node."}),ui("inf","Inferior STEMI","Heart attacks",Ci(66),{rate:66,lead12:!0,danger:1,wall:"Inferior",look:["II","III","aVF"],mod:{st:{I:-.12,II:.2,V1:.03,V2:-.06,V3:-.04}},say:"The lower wall is losing its blood supply, usually from the right coronary artery.",clues:["ST up in II, III and aVF","ST down in aVL and I, the mirror image","III is often higher than II when it is the right coronary"],mix:"Pericarditis, where ST is up almost everywhere.",then:"Record right-sided leads, and get the patient to PCI."})],md=[];for(let[i,t]of md)fn.splice(fn.findIndex(e=>e.id===i)+1,0,t);var qt=jt,en=ws;var Ie=Object.fromEntries(fn.map(i=>[i.id,i])),pn=(i,t)=>({id:"x",name:"",ev:Ci(i,t),rate:i,mod:t&&t.mod}),dn={paper:"#fff7f8",thin:"#fcdfe5",bold:"#f3b3c1",ink:"#2d0b22",p:"#0a7f78",q:"#d1174f"};function Kn(i,t,e){let n=Math.min(2.5,window.devicePixelRatio||1);(i.width!==Math.round(t*n)||i.height!==Math.round(e*n))&&(i.width=Math.round(t*n),i.height=Math.round(e*n),i.style.width=t+"px",i.style.height=e+"px");let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),s}function $o(i,t,e,n,s,r){i.fillStyle=dn.paper,i.fillRect(t,e,n,s);for(let[a,o,l]of[[1,dn.thin,.8],[5,dn.bold,1]]){i.strokeStyle=o,i.lineWidth=l,i.beginPath();for(let c=0;c*r*a<=n+.1;c++){let h=t+c*r*a;i.moveTo(h,e),i.lineTo(h,e+s)}for(let c=0;c*r*a<=s+.1;c++){let h=e+c*r*a;i.moveTo(t,h),i.lineTo(t+n,h)}i.stroke()}}function Pr(i,t,e,n,s,r,a,o,l={}){let c=t.v[e],h=t.fs;i.strokeStyle=l.col||dn.ink,i.lineWidth=l.lw||2,i.lineJoin="round",i.beginPath();let u=r/(25*a)*h;for(let d=0;d<=u;d++){let f=Math.round(o*h+d);if(f>=c.length)break;let p=n+d/h*25*a,y=s-c[f]*10*a;d?i.lineTo(p,y):i.moveTo(p,y)}i.stroke()}var ch=0,Rl=1,hh=2;var or=1,uh=2,ds=3,bi=0,Fe=1,cn=2,Bi=0,fs=1,Cl=2,Il=3,Pl=4,dh=5;var ki=100,fh=101,ph=102,mh=103,gh=104,_h=200,xh=201,vh=202,yh=203,Nl=204,Dl=205,Mh=206,Sh=207,bh=208,wh=209,Th=210,Lh=211,Ah=212,Eh=213,Rh=214,oa=0,la=1,ca=2,ss=3,ha=4,ua=5,da=6,fa=7,Wa=0,Ch=1,Ih=2,Wn=0,Ul=1,Fl=2,Ol=3,lr=4,Bl=5,kl=6,zl=7;var Vl=300,ai=301,wi=302,cr=303,hr=304,pa=1e3,Fn=1001,ma=1002,ye=1003,Xa=1004;var Gl=1005;var $e=1006,Ph=1007;var zi=1008;var Qe=1009,Hl=1010,Wl=1011,ps=1012,qa=1013,Cn=1014,hn=1015,In=1016,$a=1017,Ya=1018,Vi=1020,Xl=35902,ql=35899,$l=1021,Yl=1022,Pn=1023,Bn=1026,Xn=1027,Za=1028,Ja=1029,Ti=1030,Ka=1031;var Qa=1033,ur=33776,dr=33777,fr=33778,pr=33779,ja=35840,to=35841,eo=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,mr=37490,lo=37491,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,vo=37817,yo=37818,Mo=37819,So=37820,bo=37821,wo=36492,To=36494,Lo=36495,Ao=36283,Eo=36284,gr=36285,Ro=36286;var Ns=2300,ga=2301,ra=2302,Ml=2303,Sl=2400,bl=2401,wl=2402;var Nh=3200;var _r=0,Dh=1,oi="",rn="srgb",Ds="srgb-linear",Us="linear",ne="srgb";var aa=7680;var Uh=519,Fh=512,Oh=513,Bh=514,Zl=515,kh=516,zh=517,Jl=518,Kl=519,Vh=35044;var Ql="300 es",gn=2e3,rs=2001;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_d.Float16Array=Float16Array);function xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gh(){let i=Fs("canvas");return i.style.display="block",i}var Pc={},as=null;function jl(...i){let t="THREE."+i.shift();as?as("log",t,...i):console.log(t,...i)}function Hh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Hh(i);let t="THREE."+i.shift();if(as)as("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Hh(i);let t="THREE."+i.shift();if(as)as("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _n(...i){let t=i.join(" ");t in Pc||(Pc[t]=!0,Bt(...i))}function Wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xh={[oa]:oa,[ca]:da,[ha]:ha,[ss]:ua,[la]:la,[da]:ca,[fa]:fa,[ua]:ss},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,_a=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function vd(i,t){return(i%t+t)%t}function Zo(i,t,e){return(1-e)*i+e*t}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*y;m<0&&(d=-d,f=-f,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);g=Math.sin(g*b)/A,o=Math.sin(o*b)/A,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+y*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new U,Nc=new zn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],b=s[1],A=s[4],T=s[7],L=s[2],w=s[5],_=s[8];return r[0]=a*y+o*b+l*L,r[3]=a*m+o*A+l*w,r[6]=a*g+o*T+l*_,r[1]=c*y+h*b+u*L,r[4]=c*m+h*A+u*w,r[7]=c*g+h*T+u*_,r[2]=d*y+f*b+p*L,r[5]=d*m+f*A+p*w,r[8]=d*g+f*T+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return _n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return _n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ko=new Vt,Dc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Kt=Sd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Fs("canvas")),Hi.width=t.width,Hi.height=t.height;let s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bd=0,os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var wd=0,jo=new U,Ke=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=$e,a=zi,o=Pn,l=Qe,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=xr(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Vl;Ke.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,T=(f+1)/2,L=(g+1)/2,w=(h+d)/4,_=(u+y)/4,M=(p+m)/4;return A>T&&A>L?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=_/n):T>L?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=M/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-y)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,y,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,Ld)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),di.crossVectors(n,nn),di.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),di.crossVectors(n,nn)),di.normalize(),Nr.crossVectors(nn,di),s[0]=di.x,s[4]=Nr.x,s[8]=nn.x,s[1]=di.y,s[5]=Nr.y,s[9]=nn.y,s[2]=di.z,s[6]=Nr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],b=n[3],A=n[7],T=n[11],L=n[15],w=s[0],_=s[4],M=s[8],P=s[12],R=s[1],F=s[5],Y=s[9],C=s[13],k=s[2],q=s[6],et=s[10],z=s[14],it=s[3],J=s[7],j=s[11],yt=s[15];return r[0]=a*w+o*R+l*k+c*it,r[4]=a*_+o*F+l*q+c*J,r[8]=a*M+o*Y+l*et+c*j,r[12]=a*P+o*C+l*z+c*yt,r[1]=h*w+u*R+d*k+f*it,r[5]=h*_+u*F+d*q+f*J,r[9]=h*M+u*Y+d*et+f*j,r[13]=h*P+u*C+d*z+f*yt,r[2]=p*w+y*R+m*k+g*it,r[6]=p*_+y*F+m*q+g*J,r[10]=p*M+y*Y+m*et+g*j,r[14]=p*P+y*C+m*z+g*yt,r[3]=b*w+A*R+T*k+L*it,r[7]=b*_+A*F+T*q+L*J,r[11]=b*M+A*Y+T*et+L*j,r[15]=b*P+A*C+T*z+L*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],m=t[11],g=t[15],b=l*f-c*d,A=o*f-c*u,T=o*d-l*u,L=a*f-c*h,w=a*d-l*h,_=a*u-o*h;return e*(y*b-m*A+g*T)-n*(p*b-m*L+g*w)+s*(p*A-y*L+g*_)-r*(p*T-y*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],m=t[14],g=t[15],b=e*o-n*a,A=e*l-s*a,T=e*c-r*a,L=n*l-s*o,w=n*c-r*o,_=s*c-r*l,M=h*y-u*p,P=h*m-d*p,R=h*g-f*p,F=u*m-d*y,Y=u*g-f*y,C=d*g-f*m,k=b*C-A*Y+T*F+L*R-w*P+_*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return t[0]=(o*C-l*Y+c*F)*q,t[1]=(s*Y-n*C-r*F)*q,t[2]=(y*_-m*w+g*L)*q,t[3]=(d*w-u*_-f*L)*q,t[4]=(l*R-a*C-c*P)*q,t[5]=(e*C-s*R+r*P)*q,t[6]=(m*T-p*_-g*A)*q,t[7]=(h*_-d*T+f*A)*q,t[8]=(a*Y-o*R+c*M)*q,t[9]=(n*R-e*Y-r*M)*q,t[10]=(p*w-y*T+g*b)*q,t[11]=(u*T-h*w-f*b)*q,t[12]=(o*P-a*F-l*M)*q,t[13]=(e*F-n*P+s*M)*q,t[14]=(y*A-p*L-m*b)*q,t[15]=(h*L-u*A+d*b)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,m=a*u,g=o*u,b=l*c,A=l*h,T=l*u,L=n.x,w=n.y,_=n.z;return s[0]=(1-(y+g))*L,s[1]=(f+T)*L,s[2]=(p-A)*L,s[3]=0,s[4]=(f-T)*w,s[5]=(1-(d+g))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(p+A)*_,s[9]=(m-b)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=gn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===gn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===rs)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===gn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===rs)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wi=new U,Ln=new re,Td=new U(0,0,0),Ld=new U(1,1,1),di=new U,Nr=new U,nn=new U,Fc=new re,Oc=new zn,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ad=0,Bc=new U,Xi=new zn,Qn=new re,Dr=new U,Ts=new U,Ed=new U,Rd=new zn,kc=new U(1,0,0),zc=new U(0,1,0),Vc=new U(0,0,1),Gc={type:"added"},Cd={type:"removed"},qi={type:"childadded",child:null},tl={type:"childremoved",child:null},el=!0,nl=!0,Ye=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Vn,n=new zn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Vt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=el,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Ts,Dr,this.up):Qn.lookAt(Dr,Ts,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Qn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),qi.child=t,this.dispatchEvent(qi),qi.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),el=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=t}};Ye.DEFAULT_UP=new U(0,1,0);var On=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=vd(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Kt.workingToColorSpace(Ve.copy(this),t),Math.round(Yt(Ve.r*255,0,255))*65536+Math.round(Yt(Ve.g*255,0,255))*256+Math.round(Yt(Ve.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=rn){Kt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Ii),An.s===0&&(An.h=Ii.h),Ii.s===0&&(Ii.h=An.h);let n=Zo(An.h,Ii.h,e),s=Zo(An.s,Ii.s,e),r=Zo(An.l,Ii.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new kt;kt.NAMES=qh;var Fi=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new U,jn=new U,sl=new U,ti=new U,$i=new U,Yi=new U,Hc=new U,rl=new U,al=new U,ol=new U,ll=new he,cl=new he,hl=new he,ks=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),jn.subVectors(n,e),sl.subVectors(t,e);let a=En.dot(En),o=En.dot(jn),l=En.dot(sl),c=jn.dot(jn),h=jn.dot(sl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,n),hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ll,r.x),a.addScaledVector(cl,r.y),a.addScaledVector(hl,r.z),a}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),jn.subVectors(t,e),En.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$i.subVectors(s,n),Yi.subVectors(r,n),rl.subVectors(t,n);let l=$i.dot(rl),c=Yi.dot(rl);if(l<=0&&c<=0)return e.copy(n);al.subVectors(t,s);let h=$i.dot(al),u=Yi.dot(al);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector($i,a);ol.subVectors(t,r);let f=$i.dot(ol),p=Yi.dot(ol);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Yi,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Hc.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Hc,o);let g=1/(m+y+d);return a=y*g,o=d*g,e.copy(n).addScaledVector($i,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ls),Fr.subVectors(this.max,Ls),Zi.subVectors(t.a,Ls),Ji.subVectors(t.b,Ls),Ki.subVectors(t.c,Ls),!ul(Pd,Zi,Ji,Ki,Fr)))return!1;fi.subVectors(Ji,Zi),pi.subVectors(Ki,Ji),Pi.subVectors(Zi,Ki);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Pi.z,Pi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Pi.z,0,-Pi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Pi.y,Pi.x,0];return ul(e,Zi,Ji,Ki,Fr)?(Or.crossVectors(fi,pi),e=[Or.x,Or.y,Or.z],ul(e,Zi,Ji,Ki,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,Ur=new Gn,Zi=new U,Ji=new U,Ki=new U,fi=new U,pi=new U,Pi=new U,Ls=new U,Fr=new U,Or=new U,Ni=new U,Pd=[1,0,0,0,1,0,0,0,1];function ul(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);let o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new U,Br=new Ct,Nd=0,He=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.array)}};var zs=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vs=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dd=new Gn,As=new U,dl=new U,gi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(dl)),this.expandByPoint(As.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ud=0,mn=new re,fl=new Ye,Qi=new U,sn=new Gn,Es=new Gn,Dn=new U,kr=new U,zr=new U,xn=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?Vs:zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,sn.min),zr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(kr),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(kr.addVectors(sn.min,Es.min),zr.addVectors(sn.max,Es.max),sn.expandByPoint(kr),sn.expandByPoint(zr)):(sn.expandByPoint(Es.min),sn.expandByPoint(Es.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dn.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),Dn.add(Qi)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,u=new U,d=new U,f=new Ct,p=new Ct,y=new Ct,m=new U,g=new U;function b(P,R,F){c[P]=c[R]=c[F]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,F),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let Y=1/(p.x*y.y-y.x*p.y);isFinite(Y)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(Y),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(Y),o[P].add(m),o[R].add(m),o[F].add(m),l[P].add(g),l[R].add(g),l[F].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,R=A.length;P<R;++P){let F=A[P],Y=F.start,C=F.count;for(let k=Y,q=Math.min(t.count,Y+C);k<q;k+=3)b(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new U,L=new U,w=new U,_=new U;function M(P){w.fromBufferAttribute(s,P),_.copy(w);let R=o[P];T.copy(R),T.sub(w.multiplyScalar(w.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),L.crossVectors(_,R);let Y=L.dot(l[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,Y)}for(let P=0,R=n.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new He(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pl=new U,Fd=new U,Od=new Vt,an=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pl.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bd=0,si=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=fs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Dl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new an().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new U,ml=new U,Vr=new U,Gr=new U,Ma=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ml.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(ml);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Gr.dot(this.direction),l=-Gr.dot(Vr),c=Gr.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(Vr,d),f}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=n.x-a.x,b=n.y-a.y,A=n.z-a.z,T=Math.abs(l),L=Math.abs(c),w=Math.abs(h),_,M,P,R,F,Y,C,k,q,et,z,it;if(T>=L&&T>=w?(P=l,Y=u,q=p,it=g,l>=0?(_=c,M=h,R=d,F=f,C=y,k=m,et=b,z=A):(_=h,M=c,R=f,F=d,C=m,k=y,et=A,z=b)):L>=w?(P=c,Y=d,q=y,it=b,c>=0?(_=h,M=l,R=f,F=u,C=m,k=p,et=A,z=g):(_=l,M=h,R=u,F=f,C=p,k=m,et=g,z=A)):(P=h,Y=f,q=m,it=A,h>=0?(_=l,M=c,R=u,F=d,C=p,k=y,et=g,z=b):(_=c,M=l,R=d,F=u,C=y,k=p,et=b,z=g)),P===0)return null;let J=_/P,j=M/P,yt=1/P,bt=R-J*Y,Wt=F-j*Y,tt=C-J*q,mt=k-j*q,wt=et-J*it,It=z-j*it,xt=wt*mt-It*tt,Ft=bt*It-Wt*wt,oe=tt*Wt-mt*bt;if(s){if(xt<0||Ft<0||oe<0)return null}else if((xt<0||Ft<0||oe<0)&&(xt>0||Ft>0||oe>0))return null;let Pt=xt+Ft+oe;if(Pt===0)return null;let ee=yt*(xt*Y+Ft*q+oe*it);return(Pt>0?ee<0:ee>0)?null:this.at(ee/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wc=new re,Di=new Ma,Hr=new gi,Xc=new U,Wr=new U,Xr=new U,qr=new U,qc=new U,$c=new U,Yc=new U,$r=new Ct,Yr=new Ct,Zr=new Ct,gl=new he,Jr=new he,Zc=new U,Kr=new U,pe=class extends Ye{constructor(t=new xn,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Jr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(gl.fromBufferAttribute(a[c],e),o?Jr.addScaledVector(gl,u):Jr.addScaledVector(gl.sub(n),u))}n.add(Jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Hr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Hr,Xc)===null||Di.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,L=A;T<L;T+=3){let w=o.getX(T),_=o.getX(T+1),M=o.getX(T+2);s=Qr(this,g,t,n,c,h,u,w,_,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let b=o.getX(m),A=o.getX(m+1),T=o.getX(m+2);s=Qr(this,a,t,n,c,h,u,b,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,L=A;T<L;T+=3){let w=T,_=T+1,M=T+2;s=Qr(this,g,t,n,c,h,u,w,_,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let b=m,A=m+1,T=m+2;s=Qr(this,a,t,n,c,h,u,b,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function kd(i,t,e,n,s,r,a,o){let l;if(t.side===Fe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===bi,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",c,qr);let h=kd(i,t,e,n,Wr,Xr,qr,Zc);if(h){let u=new U;ks.getBarycoord(Zc,Wr,Xr,qr,u),s&&(i.getVertexAttribute("uv",o,$r),i.getVertexAttribute("uv",l,Yr),i.getVertexAttribute("uv",c,Zr),h.uv=new Ct().addScaledVector($r,u.x).addScaledVector(Yr,u.y).addScaledVector(Zr,u.z)),r&&(i.getVertexAttribute("uv1",o,$r),i.getVertexAttribute("uv1",l,Yr),i.getVertexAttribute("uv1",c,Zr),h.uv1=new Ct().addScaledVector($r,u.x).addScaledVector(Yr,u.y).addScaledVector(Zr,u.z)),a&&(i.getVertexAttribute("normal",o,qc),i.getVertexAttribute("normal",l,$c),i.getVertexAttribute("normal",c,Yc),h.normal=new U().addScaledVector(qc,u.x).addScaledVector($c,u.y).addScaledVector(Yc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};ks.getNormal(Wr,Xr,qr,d.normal),h.face=d,h.barycoord=u}return h}var Gs=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,h=ye,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ji=new re,Jc=new re,jr=[],Kc=new Gn,zd=new re,Rs=new pe,Cs=new gi,Ws=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Kc.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(Kc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Cs.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),Jc.multiplyMatrices(n,ji),Rs.matrixWorld=Jc,Rs.raycast(t,jr);for(let a=0,o=jr.length;a<o;a++){let l=jr[a];l.instanceId=r,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,Za,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ui=new gi,Vd=new Ct(.5,.5),ta=new U,xi=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],b=r[12],A=r[13],T=r[14],L=r[15];if(s[0].setComponents(c-a,f-h,g-p,L-b).normalize(),s[1].setComponents(c+a,f+h,g+p,L+b).normalize(),s[2].setComponents(c+o,f+u,g+y,L+A).normalize(),s[3].setComponents(c-o,f-u,g-y,L-A).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,f-d,g-m,L-T).normalize();else if(s[4].setComponents(c-l,f-d,g-m,L-T).normalize(),e===gn)s[5].setComponents(c+l,f+d,g+m,L+T).normalize();else if(e===rs)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=Vd.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new re,Sa=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xs=class extends Ke{constructor(t=[],e=ai,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ri=class extends Ke{constructor(t,e,n=Cn,s,r,a,o=ye,l=ye,c,h=Bn,u=1){if(h!==Bn&&h!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qs=class extends ri{constructor(t,e=Cn,n=ai,s,r,a=ye,o=ye,l,c=Bn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$s=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vi=class i extends xn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function p(y,m,g,b,A,T,L,w,_,M,P){let R=T/_,F=L/M,Y=T/2,C=L/2,k=w/2,q=_+1,et=M+1,z=0,it=0,J=new U;for(let j=0;j<et;j++){let yt=j*F-C;for(let bt=0;bt<q;bt++){let Wt=bt*R-Y;J[y]=Wt*b,J[m]=yt*A,J[g]=k,c.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[g]=w>0?1:-1,h.push(J.x,J.y,J.z),u.push(bt/_),u.push(1-j/M),z+=1}}for(let j=0;j<M;j++)for(let yt=0;yt<_;yt++){let bt=d+yt+q*j,Wt=d+yt+q*(j+1),tt=d+(yt+1)+q*(j+1),mt=d+(yt+1)+q*j;l.push(bt,Wt,mt),l.push(Wt,tt,mt),it+=6}o.addGroup(f,it,P),f+=it,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new re;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ba=class extends Ys{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ec(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jc=new U,th=new U,_l=new ec,xl=new ec,vl=new ec,cs=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(th.subVectors(s[0],s[1]).add(s[0]),c=th);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),_l.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,m),xl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,m),vl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_l.calc(l),xl.calc(l),vl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Gd(i,t){let e=1-i;return e*e*t}function Hd(i,t){return 2*(1-i)*i*t}function Wd(i,t){return i*i*t}function Is(i,t,e,n){return Gd(i,t)+Hd(i,e)+Wd(i,n)}function Xd(i,t){let e=1-i;return e*e*e*t}function qd(i,t){let e=1-i;return 3*e*e*i*t}function $d(i,t){return 3*(1-i)*i*i*t}function Yd(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return Xd(i,t)+qd(i,e)+$d(i,n)+Yd(i,s)}var wa=class extends vn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends vn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y),Ps(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends vn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends vn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zs=class extends vn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y),Is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(eh(o,l.x,c.x,h.x,u.x),eh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Zd=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:cs,CubicBezierCurve:wa,CubicBezierCurve3:Ta,EllipseCurve:Ys,LineCurve:La,LineCurve3:Aa,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Zs,SplineCurve:Ra});var Js=class i extends xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let b=g*d-a;for(let A=0;A<c;A++){let T=A*u-r;p.push(T,-b,0),y.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let A=b+c*g,T=b+c*(g+1),L=b+1+c*(g+1),w=b+1+c*g;f.push(A,T,w),f.push(T,L,w)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(y,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ks=class i extends xn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let b=[],A=g/n,T=a+A*o,L=t*Math.cos(T),w=Math.sqrt(t*t-L*L),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=s+P*r;u.x=-w*Math.cos(R),u.y=L,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(P+_,1-A),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let A=h[g][b+1],T=h[g][b],L=h[g+1][b],w=h[g+1][b+1];(g!==0||a>0)&&f.push(A,T,w),(g!==n-1||l<Math.PI)&&f.push(T,L,w)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(y,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qs=class i extends xn{constructor(t=new Zs(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Ct,h=new U,u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function y(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),b(),g()}function m(A){h=t.getPointAt(A/e,h);let T=a.normals[A],L=a.binormals[A];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,M=Math.sin(_),P=-Math.cos(_);l.x=P*T.x+M*L.x,l.y=P*T.y+M*L.y,l.z=P*T.z+M*L.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=e;A++)for(let T=1;T<=s;T++){let L=(s+1)*(A-1)+(T-1),w=(s+1)*A+(T-1),_=(s+1)*A+T,M=(s+1)*(A-1)+T;p.push(L,w,M),p.push(w,_,M)}}function b(){for(let A=0;A<=e;A++)for(let T=0;T<=s;T++)c.x=A/e,c.y=T/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nh(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var $h={clone:Gi,merge:We},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oi=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},js=class extends Oi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var tr=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ia=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=t,o=2*e-n;break;case wl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:a=t,l=2*n-e;break;case wl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,m=y*p,g=-d*m+2*d*y-d*p,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*y+.5*p,T=f*m-f*y;for(let L=0;L!==o;++L)r[L]=g*a[h+L]+b*a[c+L]+A*a[l+L]+T*a[u+L];return r}},Da=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ua=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends yi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=f*d+p*2,b=u[g],A=u[g+1],T=t*d+p*2,L=h[T],w=h[T+1],_=tf(n,e,b,L,s);r[p]=Yh(_,y,A,w,m)}return r}};function Yh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Yh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ea(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ns:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case Ml:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ea(this.settings)&&(ih(this.settings.inTangents,t),ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ea(this.settings)&&(sh(this.settings.inTangents,t),sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&xd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ga;var Mi=class extends ln{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ns;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="color";var Ba=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var ka=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},er=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends ln{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Ns;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Va=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zh=new Va,Ga=class{constructor(t){this.manager=t!==void 0?t:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var yl=new re,rh=new U,ah=new U,ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new U,ia=new zn,Un=new U,sr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(na,ia,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},mi=new U,oh=new Ct,lh=new Ct,Ge=class extends sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,oh,lh),e.subVectors(lh,oh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Tl=class extends ir{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},rr=class extends nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ar=class extends sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends ir{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var es=-90,ns=1,us=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(es,ns,t,e);s.layers=this.layers,this.add(s);let r=new Ge(es,ns,t,e);r.layers=this.layers,this.add(r);let a=new Ge(es,ns,t,e);a.layers=this.layers,this.add(a);let o=new Ge(es,ns,t,e);o.layers=this.layers,this.add(o);let l=new Ge(es,ns,t,e);l.layers=this.layers,this.add(l);let c=new Ge(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ha=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ic="\\[\\]\\.:\\/",ef=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",nf="[^"+ic.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",sc),rf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),lf=new RegExp("^"+sf+rf+af+of+"$"),cf=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"],Al=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(t){let e=lf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(e.objectIndex)||sa.includes(s)||sa.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Al;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var El=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function rc(i,t,e,n){let s=hf(n);switch(e){case $l:return i*t;case Za:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case Ti:return i*t*2/s.components*s.byteLength;case Ka:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Qa:return i*t*4/s.components*s.byteLength;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:case no:return Math.max(i,16)*Math.max(t,8)/4;case ja:case eo:return Math.max(i,8)*Math.max(t,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case mr:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case To:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gr:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hf(i){switch(i){case Qe:case Hl:return{byteLength:1,components:1};case ps:case Wl:case In:return{byteLength:2,components:1};case $a:case Ya:return{byteLength:2,components:4};case Cn:case qa:case hn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _u(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function df(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],m=d[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Af=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Of=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,up=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,om=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ym=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Am=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Im=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Om=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:_f,alphatest_pars_fragment:xf,aomap_fragment:vf,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:bf,beginnormal_vertex:wf,bsdfs:Tf,iridescence_fragment:Lf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:If,color_fragment:Pf,color_pars_fragment:Nf,color_pars_vertex:Df,color_vertex:Uf,common:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:kf,emissivemap_fragment:zf,emissivemap_pars_fragment:Vf,colorspace_fragment:Gf,colorspace_pars_fragment:Hf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:sp,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:Qf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:fp,lightprobes_pars_fragment:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Lp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Ep,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Ip,normal_pars_fragment:Pp,normal_pars_vertex:Np,normal_vertex:Dp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:zp,packing:Vp,premultiplied_alpha_fragment:Gp,project_vertex:Hp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:_m,depth_vert:xm,depth_frag:vm,distance_vert:ym,distance_frag:Mm,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Lm,meshbasic_frag:Am,meshlambert_vert:Em,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Im,meshnormal_vert:Pm,meshnormal_frag:Nm,meshphong_vert:Dm,meshphong_frag:Um,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Vm,shadow_vert:Gm,shadow_frag:Hm,sprite_vert:Wm,sprite_frag:Xm},Mr=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new vi(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Bi});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=$e),new us(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},No=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new us(1,10,null),this._boxMesh=new pe(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ai||t.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Do(i,t,e){return new Mr(i,{minFilter:zi,generateMipmaps:t,type:In,colorSpace:Ds,depthBuffer:e})}function _s(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:Fe,blending:Bi,depthTest:!1,depthWrite:!1})}function Jh(i){return _s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kh(i){return _s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qm=256,Qh=256,$m=512,lc=class{constructor(t){this._cubeMapGenerator=new No(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),qm),o=Math.min(2*a,Qh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Do(a,!1,!1),n.texture.minFilter=$e);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ym());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ai||t.mapping===wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Co(s),Qh),$m);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Do(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ym(){return _s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Mt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},$n={basic:{uniforms:We([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:We([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:We([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:We([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:We([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:We([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:We([Mt.points,Mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:We([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:We([Mt.common,Mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:We([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:We([Mt.sprite,Mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:We([Mt.common,Mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:We([Mt.lights,Mt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};$n.physical={uniforms:We([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Io={r:0,b:0,g:0},Zm=new re,xu=new Vt;xu.set(-1,0,0,0,1,0,0,0,1);function Jm(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(L){let w=L.isScene===!0?L.background:null;if(w&&w.isTexture){let _=w.mapping;(_===ai||_===wi||_===cr||_===hr)&&L.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(L):w=t.get(w)}return w}function m(L){let w=L.background,_=f.get(L);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(L,_));let M=L.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==M){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new lc(i)),_.renderTarget=p.fromTexture(w,M,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(L){let w=!1,_=y(L);_===null?A(a,o):_&&_.isColor&&(A(_,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(L,w){let _=y(w);_&&_.isCubeTexture?(c===void 0&&(c=new pe(new vi(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Gi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xu),c.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ne,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new pe(new Js(2,2),new Hn({name:"BackgroundMaterial",uniforms:Gi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function A(L,w){L.getRGB(Io,nc(i)),e.buffers.color.setClear(Io.r,Io.g,Io.b,w,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(L,w=1){a.set(L),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,A(a,o)},render:g,addToRenderList:b,dispose:T}}function Km(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,Y,C,k,q){let et=!1,z=u(F,k,C,Y);r!==z&&(r=z,c(r.object)),et=f(F,k,C,q),et&&p(F,k,C,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,T(F,Y,C,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,Y,C,k){let q=k.wireframe===!0,et=n[Y.id];et===void 0&&(et={},n[Y.id]=et);let z=F.isInstancedMesh===!0?F.id:0,it=et[z];it===void 0&&(it={},et[z]=it);let J=it[C.id];J===void 0&&(J={},it[C.id]=J);let j=J[q];return j===void 0&&(j=d(l()),J[q]=j),j}function d(F){let Y=[],C=[],k=[];for(let q=0;q<e;q++)Y[q]=0,C[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:C,attributeDivisors:k,object:F,attributes:{},index:null}}function f(F,Y,C,k){let q=r.attributes,et=Y.attributes,z=0,it=C.getAttributes();for(let J in it)if(it[J].location>=0){let yt=q[J],bt=et[J];if(bt===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(bt=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(bt=F.instanceColor)),yt===void 0||yt.attribute!==bt||bt&&yt.data!==bt.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function p(F,Y,C,k){let q={},et=Y.attributes,z=0,it=C.getAttributes();for(let J in it)if(it[J].location>=0){let yt=et[J];yt===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor));let bt={};bt.attribute=yt,yt&&yt.data&&(bt.data=yt.data),q[J]=bt,z++}r.attributes=q,r.attributesNum=z,r.index=k}function y(){let F=r.newAttributes;for(let Y=0,C=F.length;Y<C;Y++)F[Y]=0}function m(F){g(F,0)}function g(F,Y){let C=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;C[F]=1,k[F]===0&&(i.enableVertexAttribArray(F),k[F]=1),q[F]!==Y&&(i.vertexAttribDivisor(F,Y),q[F]=Y)}function b(){let F=r.newAttributes,Y=r.enabledAttributes;for(let C=0,k=Y.length;C<k;C++)Y[C]!==F[C]&&(i.disableVertexAttribArray(C),Y[C]=0)}function A(F,Y,C,k,q,et,z){z===!0?i.vertexAttribIPointer(F,Y,C,q,et):i.vertexAttribPointer(F,Y,C,k,q,et)}function T(F,Y,C,k){y();let q=k.attributes,et=C.getAttributes(),z=Y.defaultAttributeValues;for(let it in et){let J=et[it];if(J.location>=0){let j=q[it];if(j===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),j!==void 0){let yt=j.normalized,bt=j.itemSize,Wt=t.get(j);if(Wt===void 0)continue;let tt=Wt.buffer,mt=Wt.type,wt=Wt.bytesPerElement,It=mt===i.INT||mt===i.UNSIGNED_INT||j.gpuType===qa;if(j.isInterleavedBufferAttribute){let xt=j.data,Ft=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,oe=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Pt=0;Pt<J.locationSize;Pt++)g(J.location+Pt,xt.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Pt=0;Pt<J.locationSize;Pt++)m(J.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Pt=0;Pt<J.locationSize;Pt++)A(J.location+Pt,bt/J.locationSize,mt,yt,Ft*wt,(oe+bt/J.locationSize*Pt)*wt,It)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<J.locationSize;xt++)g(J.location+xt,j.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<J.locationSize;xt++)m(J.location+xt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let xt=0;xt<J.locationSize;xt++)A(J.location+xt,bt/J.locationSize,mt,yt,bt*wt,bt/J.locationSize*xt*wt,It)}}else if(z!==void 0){let yt=z[it];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(J.location,yt);break;case 3:i.vertexAttrib3fv(J.location,yt);break;case 4:i.vertexAttrib4fv(J.location,yt);break;default:i.vertexAttrib1fv(J.location,yt)}}}}b()}function L(){P();for(let F in n){let Y=n[F];for(let C in Y){let k=Y[C];for(let q in k){let et=k[q];for(let z in et)h(et[z].object),delete et[z];delete k[q]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let Y=n[F.id];for(let C in Y){let k=Y[C];for(let q in k){let et=k[q];for(let z in et)h(et[z].object),delete et[z];delete k[q]}}delete n[F.id]}function _(F){for(let Y in n){let C=n[Y];for(let k in C){let q=C[k];if(q[F.id]===void 0)continue;let et=q[F.id];for(let z in et)h(et[z].object),delete et[z];delete q[F.id]}}}function M(F){for(let Y in n){let C=n[Y],k=F.isInstancedMesh===!0?F.id:0,q=C[k];if(q!==void 0){for(let et in q){let z=q[et];for(let it in z)h(z[it].object),delete z[it];delete q[et]}delete C[k],Object.keys(C).length===0&&delete n[Y]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Qm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Pn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Qe&&_!==hn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:T,maxSamples:L,samples:w}}function t0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,A=b*4,T=g.clippingState||null;l.value=T,T=h(p,d,A,f);for(let L=0;L!==A;++L)T[L]=e[L];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,T=f;A!==y;++A,T+=4)a.copy(u[A]).applyMatrix4(b,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var jh=256,e0=3,n0=20,vu=256,yu=16,i0=3,s0=new U,r0=new kt,gs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new No(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=s0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(r0));let m=new us(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jh,Co(t))}_fromTexture(t,e){t.mapping===ai||t.mapping===wi?this._setSize(t.image.length===0?jh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Do(t,!1,!1),n=Math.log2(t)-e0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Do(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a0(),this._integrationMaterial=o0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-i0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=l0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function a0(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o0(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l0(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function c0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===cr||f===hr)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Mr(p.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===cr||f===hr,y=f===ai||f===wi;if(p||y){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new gs(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return p&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new gs(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===cr?d.mapping=ai:f===hr&&(d.mapping=wi),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function h0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_n("WebGLRenderer: "+n+" extension not supported."),s}}}function u0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,A=m.count>=65535?Vs:zs,T=new A(Math.ceil(b/3)*6,1),L=T.array;if(y!==null){let _=y.array;g=y.version;for(let M=0,P=0;M<b;M+=3){let R=_[M+0],F=_[M+1],Y=_[M+2];L[P++]=R,L[P++]=F,L[P++]=F,L[P++]=Y,L[P++]=Y,L[P++]=R}}else{g=m.version;for(let _=0,M=0;_<b;_+=3){let P=_+0,R=_+1,F=_+2;L[M++]=P,L[M++]=R,L[M++]=R,L[M++]=F,L[M++]=F,L[M++]=P}}T.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,T)}function d(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function d0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function f0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function p0(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let T=o.attributes.position.count*A,L=1;T>t.maxTextureSize&&(L=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let w=new Float32Array(T*L*4*u),_=new Os(w,T,L,u);_.type=hn,_.needsUpdate=!0;let M=A*4;for(let R=0;R<u;R++){let F=m[R],Y=g[R],C=b[R],k=T*L*4*R;for(let q=0;q<F.count;q++){let et=q*M;f===!0&&(s.fromBufferAttribute(F,q),w[k+et+0]=s.x,w[k+et+1]=s.y,w[k+et+2]=s.z,w[k+et+3]=0),p===!0&&(s.fromBufferAttribute(Y,q),w[k+et+4]=s.x,w[k+et+5]=s.y,w[k+et+6]=s.z,w[k+et+7]=0),y===!0&&(s.fromBufferAttribute(C,q),w[k+et+8]=s.x,w[k+et+9]=s.y,w[k+et+10]=s.z,w[k+et+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Ct(T,L)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function m0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var g0={[Ul]:"LINEAR_TONE_MAPPING",[Fl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[lr]:"ACES_FILMIC_TONE_MAPPING",[kl]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Bl]:"CUSTOM_TONE_MAPPING"};function _0(i,t,e,n,s,r){let a=new on(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xn;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let u=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new pe(h,u),f=new ar(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,b=null,A=[],T=!1,L=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let M=0;M<A.length;M++){let P=A[M];P.setSize&&P.setSize(w,_)}},this.setEffects=function(w){A=w,T=A.length>0&&A[0].isRenderPass===!0;let _=a.width,M=a.height;A.length>0&&o===null&&(o=new on(_,M,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new on(_,M,{type:In,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ri(_,M),r===!0&&(c.format=Xn,c.type=Vi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){let F=A[R];F.setSize&&F.setSize(_,M),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Wn&&A.length===0)return!1;if(b=_,_!==null){let M=_.width,P=_.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return T===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Wn,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=g,m=!0;let _=performance.now(),M=(_-L)/1e3;L=_;let P=a,R=o;for(let F=0;F<A.length;F++){let Y=A[F];Y.enabled!==!1&&(Y.render(w,R,P,M),Y.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,u.defines={},Kt.getTransfer(p)===ne&&(u.defines.SRGB_TRANSFER="");let F=g0[y];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(b),w.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Mu=new Ke,Su=new ri(1,1),bu=new qs(1),wu=new Os,Tu=new ya,Lu=new Xs,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fo(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Ee(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Ee(e,n)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Ee(e,n)}}function T0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function Oo(i){return i.version===0&&(i.compareFunction=Kl,i.needsUpdate=!0),i}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oo(Su):r=Mu,e.setTexture2D(t||r,s)}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function U0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oo(bu):r=Lu,e.setTextureCube(t||r,s)}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wu,s)}function O0(i){switch(i){case 5126:return x0;case 35664:return v0;case 35665:return y0;case 35666:return M0;case 35674:return S0;case 35675:return b0;case 35676:return w0;case 5124:case 35670:return T0;case 35667:case 35671:return L0;case 35668:case 35672:return A0;case 35669:case 35673:return E0;case 5125:return R0;case 36294:return C0;case 36295:return I0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return F0}}function B0(i,t){i.uniform1fv(this.addr,t)}function k0(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function z0(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function V0(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function G0(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H0(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W0(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X0(i,t){i.uniform1iv(this.addr,t)}function q0(i,t){i.uniform2iv(this.addr,t)}function $0(i,t){i.uniform3iv(this.addr,t)}function Y0(i,t){i.uniform4iv(this.addr,t)}function Z0(i,t){i.uniform1uiv(this.addr,t)}function J0(i,t){i.uniform2uiv(this.addr,t)}function K0(i,t){i.uniform3uiv(this.addr,t)}function Q0(i,t){i.uniform4uiv(this.addr,t)}function j0(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oo(Su):a=Mu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tu,r[a])}function eg(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oo(bu):a=Lu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ng(i,t,e){let n=this.cache,s=t.length,r=Fo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wu,r[a])}function ig(i){switch(i){case 5126:return B0;case 35664:return k0;case 35665:return z0;case 35666:return V0;case 35674:return G0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return $0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}},hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}},uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function sg(i,t,e){let n=i.name,s=n.length;for(ac.lastIndex=0;;){let r=ac.exec(n),a=ac.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ru(e,c===void 0?new cc(o,i,t):new hc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uc(o),ru(e,u)),e=u}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rg=37297,ag=0;function og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ou=new Vt;function lg(i){Kt._getMatrix(ou,Kt.workingColorSpace,i);let t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+og(i.getShaderSource(t),o)}else return r}function cg(i,t){let e=lg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hg={[Ul]:"Linear",[Fl]:"Reinhard",[Ol]:"Cineon",[lr]:"ACESFilmic",[kl]:"AgX",[zl]:"Neutral",[Bl]:"Custom"};function ug(i,t){let e=hg[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new U;function dg(){Kt.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function pg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function yr(i){return i!==""}function cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(gg,_g)}function _g(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dc(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(xg,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yg={[or]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function Mg(i){return yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sg={[wi]:"ENVMAP_MODE_REFRACTION"};function bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[Ch]:"ENVMAP_BLENDING_MIX",[Ih]:"ENVMAP_BLENDING_ADD"};function Tg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Lg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bg(e),u=Tg(e),d=fg(e),f=pg(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yr).join(`
`),m.length>0&&(m+=`
`)):(y=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),m=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Wn?ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=dc(a),a=cu(a,e),a=hu(a,e),o=dc(o),o=cu(o,e),o=hu(o,e),a=uu(a),o=uu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+y+a,A=g+m+o,T=au(s,s.VERTEX_SHADER,b),L=au(s,s.FRAGMENT_SHADER,A);s.attachShader(p,T),s.attachShader(p,L),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",Y=s.getShaderInfoLog(T)||"",C=s.getShaderInfoLog(L)||"",k=F.trim(),q=Y.trim(),et=C.trim(),z=!0,it=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,L);else{let J=lu(s,T,"vertex"),j=lu(s,L,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+J+`
`+j)}else k!==""?Bt("WebGLProgram: Program Info Log:",k):(q===""||et==="")&&(it=!1);it&&(R.diagnostics={runnable:z,programLog:k,vertexShader:{log:q,prefix:y},fragmentShader:{log:et,prefix:m}})}s.deleteShader(T),s.deleteShader(L),_=new ms(s,p),M=mg(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,rg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ag++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=L,this}var Ag=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pc(t),e.set(t,n)),n}},pc=class{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}};function Eg(i){return i===Ti||i===mr||i===gr}function Rg(i,t,e,n,s,r){let a=new Bs,o=new fc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,P,R,F,Y){let C=R.fog,k=F.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,et=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||q,et),it=d[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,yt=j!==void 0?j.length:0,bt=0;k.morphAttributes.position!==void 0&&(bt=1),k.morphAttributes.normal!==void 0&&(bt=2),k.morphAttributes.color!==void 0&&(bt=3);let Wt,tt,mt,wt;if(it){let vt=$n[it];Wt=vt.vertexShader,tt=vt.fragmentShader}else{Wt=_.vertexShader,tt=_.fragmentShader;let vt=o.getVertexShaderStage(_),Ht=o.getFragmentShaderStage(_);o.update(_,vt,Ht),mt=vt.id,wt=Ht.id}let It=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,oe=F.isBatchedMesh===!0,Pt=!!_.map,ee=!!_.matcap,ie=!!z,Xt=ie&&z.isPMREMTexture===!0,Se=!!_.aoMap,se=!!_.lightMap,De=!!_.bumpMap&&_.wireframe===!1,le=!!_.normalMap,Xe=!!_.displacementMap,be=!!_.emissiveMap,Oe=!!_.metalnessMap,xe=!!_.roughnessMap,Ue=_.anisotropy>0,N=_.clearcoat>0,Ze=_.diffuseRoughness>0,B=_.dispersion>0,ut=_.retroreflectivity>0,K=_.iridescence>0,Tt=_.sheen>0,rt=_.transmission>0,ht=Ue&&!!_.anisotropyMap,S=N&&!!_.clearcoatMap,x=N&&!!_.clearcoatNormalMap,D=N&&!!_.clearcoatRoughnessMap,G=Ze&&!!_.diffuseRoughnessMap,Z=K&&!!_.iridescenceMap,lt=K&&!!_.iridescenceThicknessMap,ot=Tt&&!!_.sheenColorMap,W=Tt&&!!_.sheenRoughnessMap,H=!!_.specularMap,nt=!!_.specularColorMap,ft=!!_.specularIntensityMap,E=rt&&!!_.transmissionMap,X=rt&&!!_.thicknessMap,at=!!_.gradientMap,ct=!!_.alphaMap,dt=_.alphaTest>0,pt=!!_.alphaHash,Dt=!!_.extensions,st=Wn;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=i.toneMapping);let Gt=Xt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Lt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:Wt,fragmentShader:tt,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:oe,batchingColor:oe&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:ee,envMap:ie,envMapMode:ie&&z.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Gt.length-1:null,envMapSize:Xt?Gt[0].width:null,aoMap:Se,lightMap:se,bumpMap:De,normalMap:le,displacementMap:Xe,emissiveMap:be,normalMapObjectSpace:le&&_.normalMapType===Dh,normalMapTangentSpace:le&&_.normalMapType===_r,packedNormalMap:le&&_.normalMapType===_r&&Eg(_.normalMap.format),metalnessMap:Oe,roughnessMap:xe,anisotropy:Ue,anisotropyMap:ht,clearcoat:N,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:D,diffuseRoughness:Ze,diffuseRoughnessMap:G,dispersion:B,retroreflection:ut,iridescence:K,iridescenceMap:Z,iridescenceThicknessMap:lt,sheen:Tt,sheenColorMap:ot,sheenRoughnessMap:W,specularMap:H,specularColorMap:nt,specularIntensityMap:ft,transmission:rt,transmissionMap:E,thicknessMap:X,gradientMap:at,opaque:_.transparent===!1&&_.blending===fs&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:dt,alphaHash:pt,combine:_.combine,mapUv:Pt&&f(_.map.channel),aoMapUv:Se&&f(_.aoMap.channel),lightMapUv:se&&f(_.lightMap.channel),bumpMapUv:De&&f(_.bumpMap.channel),normalMapUv:le&&f(_.normalMap.channel),displacementMapUv:Xe&&f(_.displacementMap.channel),emissiveMapUv:be&&f(_.emissiveMap.channel),metalnessMapUv:Oe&&f(_.metalnessMap.channel),roughnessMapUv:xe&&f(_.roughnessMap.channel),anisotropyMapUv:ht&&f(_.anisotropyMap.channel),clearcoatMapUv:S&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(_.sheenRoughnessMap.channel),specularMapUv:H&&f(_.specularMap.channel),specularColorMapUv:nt&&f(_.specularColorMap.channel),specularIntensityMapUv:ft&&f(_.specularIntensityMap.channel),transmissionMapUv:E&&f(_.transmissionMap.channel),thicknessMapUv:X&&f(_.thicknessMap.channel),alphaMapUv:ct&&f(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(le||Ue),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Pt||ct),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ne,decodeVideoTextureEmissive:be&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===Fe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Dt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&_.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=d[_.type],P;if(M){let R=$n[M];P=$h.clone(R.uniforms)}else P=_.uniforms;return P}function A(_,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new Lg(i,M,_,s),c.push(P),h.set(M,P)),P}function T(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function L(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:A,releaseProgram:T,releaseShaderCache:L,programs:c,dispose:w}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ig(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,m,g){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=m,b.group=g),t++,b}function l(d,f,p,y,m,g,b){b.reversedDepth===!0&&(m=-m);let A=o(d,f,p,y,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(d,f,p,y,m,g){let b=o(d,f,p,y,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||Ig),n.length>1&&n.sort(f||fu),s.length>1&&s.sort(f||fu)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new pu,i.set(n,[a])):s>=r.length?(a=new pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new kt};break;case"SpotLight":e={position:new U,direction:new U,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ug=0;function Fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Og(i){let t=new Ng,e=Dg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new re,a=new re;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,m=0,g=0,b=0,A=0,T=0,L=0,w=0,_=0,M=0,P=0;c.sort(Fg);for(let F=0,Y=c.length;F<Y;F++){let C=c[F],k=C.color,q=C.intensity,et=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ti?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*q,u+=k.g*q,d+=k.b*q;else if(C.isSunLight){let it=t.get(C);if(it.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,j=e.get(C);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=z;let yt=J.getViewportCount();for(let bt=0;bt<yt;bt++)n.sunShadowMatrix[y+bt]=J.getMatrix(bt),n.sunShadowCascade[y+bt]=J._cascadeData[bt];y+=yt,p++}n.sun[f]=it,f++}else if(C.isDirectionalLight){let it=t.get(C);if(it.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,j=e.get(C);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=C.shadow.matrix,L++}n.directional[m]=it,m++}else if(C.isSpotLight){let it=t.get(C);it.position.setFromMatrixPosition(C.matrixWorld),it.color.copy(k).multiplyScalar(q),it.distance=et,it.coneCos=Math.cos(C.angle),it.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),it.decay=C.decay,n.spot[b]=it;let J=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,J.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[b]=J.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=z,_++}b++}else if(C.isRectAreaLight){let it=t.get(C);it.color.copy(k).multiplyScalar(q),it.halfWidth.set(C.width*.5,0,0),it.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=it,A++}else if(C.isPointLight){let it=t.get(C);if(it.color.copy(C.color).multiplyScalar(C.intensity),it.distance=C.distance,it.decay=C.decay,C.castShadow){let J=C.shadow,j=e.get(C);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=it,g++}else if(C.isHemisphereLight){let it=t.get(C);it.skyColor.copy(C.color).multiplyScalar(q),it.groundColor.copy(C.groundColor).multiplyScalar(q),n.hemi[T]=it,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==A||R.hemiLength!==T||R.numSunShadows!==p||R.numDirectionalShadows!==L||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=A,n.point.length=g,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=b,R.rectAreaLength=A,R.hemiLength=T,R.numSunShadows=p,R.numDirectionalShadows=L,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=M,n.version=Ug++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let T=c[b];if(T.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(g),u++}else if(T.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),d++}else if(T.isSpotLight){let L=n.spot[p];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let L=n.rectArea[y];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function mu(i){let t=new Og(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new mu(i),t.set(s,[o])):r>=a.length?(o=new mu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Gg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],gu=new re,vr=new U,oc=new U;function Hg(i,t,e){let n=new xi,s=new Ct,r=new Ct,a=new he,o=new Ia,l=new Pa,c={},h=e.maxTextureSize,u={[bi]:Fe,[Fe]:bi,[cn]:cn},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:kg,fragmentShader:zg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new xn;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let g=this.type;this.render=function(w,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===uh&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Bi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=w.length;k<q;k++){let et=w[k],z=et.shadow;if(z===void 0){Bt("WebGLShadowMap:",et,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let it=z.getFrameExtents();s.multiply(it),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,z.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=J,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ds){if(et.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new on(s.x,s.y,{format:Ti,type:In,minFilter:$e,magFilter:$e,generateMipmaps:!1}),z.map.texture.name=et.name+".shadowMap",z.map.depthTexture=new ri(s.x,s.y,hn),z.map.depthTexture.name=et.name+".shadowMapDepth",z.map.depthTexture.format=Bn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye}else et.isPointLight?(z.map=new Mr(s.x),z.map.depthTexture=new qs(s.x,Cn)):(z.map=new on(s.x,s.y),z.map.depthTexture=new ri(s.x,s.y,Cn)),z.map.depthTexture.name=et.name+".shadowMap",z.map.depthTexture.format=Bn,this.type===or?(z.map.depthTexture.compareFunction=J?Jl:Zl,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();et.isPointLight!==!0&&z.updateMatrices(et,M);let yt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let bt=0;bt<j;bt++){let Wt=z.getCamera(bt);if(et.isPointLight){let tt=z.camera,mt=z.matrix,wt=et.distance||tt.far;wt!==tt.far&&(tt.far=wt,tt.updateProjectionMatrix()),vr.setFromMatrixPosition(et.matrixWorld),tt.position.copy(vr),oc.copy(tt.position),oc.add(Vg[bt]),tt.up.copy(Gg[bt]),tt.lookAt(oc),tt.updateMatrixWorld(),mt.makeTranslation(-vr.x,-vr.y,-vr.z),gu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(gu,tt.coordinateSystem,tt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(z.map),i.clear());let tt=z.getViewport(bt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),Y.viewport(a)}n=z.getFrustum(bt),T(_,M,Wt,et,yt,this.type)}z.isPointLightShadow!==!0&&this.type===ds&&b(z,M),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,F)};function b(w,_){let M=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new on(s.x,s.y,{format:Ti,type:In}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,M,f,y,null)}function A(w,_,M,P){let R=null,F=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)R=F;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Y=R.uuid,C=_.uuid,k=c[Y];k===void 0&&(k={},c[Y]=k);let q=k[C];q===void 0&&(q=R.clone(),k[C]=q,_.addEventListener("dispose",L)),R=q}if(R.visible=_.visible,R.wireframe=_.wireframe,P===ds?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Y=i.properties.get(R);Y.light=M}return R}function T(w,_,M,P,R,F){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===ds)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let k=t.update(w),q=w.material;if(Array.isArray(q)){let et=k.groups;for(let z=0,it=et.length;z<it;z++){let J=et[z],j=q[J.materialIndex];if(j&&j.visible){let yt=A(w,j,P,F);w.onBeforeShadow(i,w,_,M,k,yt,J),i.renderBufferDirect(M,null,k,yt,w,J),w.onAfterShadow(i,w,_,M,k,yt,J)}}}else if(q.visible){let et=A(w,q,P,F);w.onBeforeShadow(i,w,_,M,k,et,null),i.renderBufferDirect(M,null,k,et,w,null),w.onAfterShadow(i,w,_,M,k,et,null)}}let C=w.children;for(let k=0,q=C.length;k<q;k++)T(C[k],_,M,P,R,F)}function L(w){w.target.removeEventListener("dispose",L);for(let M in c){let P=c[M],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Wg(i,t){function e(){let E=!1,X=new he,at=null,ct=new he(0,0,0,0);return{setMask:function(dt){at!==dt&&!E&&(i.colorMask(dt,dt,dt,dt),at=dt)},setLocked:function(dt){E=dt},setClear:function(dt,pt,Dt,st,Gt){Gt===!0&&(dt*=st,pt*=st,Dt*=st),X.set(dt,pt,Dt,st),ct.equals(X)===!1&&(i.clearColor(dt,pt,Dt,st),ct.copy(X))},reset:function(){E=!1,at=null,ct.set(-1,0,0,0)}}}function n(){let E=!1,X=!1,at=null,ct=null,dt=null;return{setReversed:function(pt){if(X!==pt){let Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),X=pt;let st=dt;dt=null,this.setClear(st)}},getReversed:function(){return X},setTest:function(pt){pt?xt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(pt){at!==pt&&!E&&(i.depthMask(pt),at=pt)},setFunc:function(pt){if(X&&(pt=Xh[pt]),ct!==pt){switch(pt){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=pt}},setLocked:function(pt){E=pt},setClear:function(pt){dt!==pt&&(dt=pt,X&&(pt=1-pt),i.clearDepth(pt))},reset:function(){E=!1,at=null,ct=null,dt=null,X=!1}}}function s(){let E=!1,X=null,at=null,ct=null,dt=null,pt=null,Dt=null,st=null,Gt=null;return{setTest:function(Lt){E||(Lt?xt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Lt){X!==Lt&&!E&&(i.stencilMask(Lt),X=Lt)},setFunc:function(Lt,vt,Ht){(at!==Lt||ct!==vt||dt!==Ht)&&(i.stencilFunc(Lt,vt,Ht),at=Lt,ct=vt,dt=Ht)},setOp:function(Lt,vt,Ht){(pt!==Lt||Dt!==vt||st!==Ht)&&(i.stencilOp(Lt,vt,Ht),pt=Lt,Dt=vt,st=Ht)},setLocked:function(Lt){E=Lt},setClear:function(Lt){Gt!==Lt&&(i.clearStencil(Lt),Gt=Lt)},reset:function(){E=!1,X=null,at=null,ct=null,dt=null,pt=null,Dt=null,st=null,Gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,m=!1,g=null,b=null,A=null,T=null,L=null,w=null,_=null,M=new kt(0,0,0),P=0,R=!1,F=null,Y=null,C=null,k=null,q=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,it=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=it>=1):J.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=it>=2);let j=null,yt={},bt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),tt=new he().fromArray(bt),mt=new he().fromArray(Wt);function wt(E,X,at,ct){let dt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(E,pt),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<at;Dt++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(X+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return pt}let It={};It[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(ss),le(!1),Xe(Rl),xt(i.CULL_FACE),se(Bi);function xt(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Ft(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function oe(E,X){return E===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===X&&d[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),d[i.DRAW_FRAMEBUFFER]=X,d[i.READ_FRAMEBUFFER]=X,!0):d[E]===X?!1:(i.bindFramebuffer(E,X),d[E]=X,!0)}function Pt(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),d[E]||null}function ee(E,X){let at=p,ct=!1;if(E){at=f.get(X),at===void 0&&(at=[],f.set(X,at));let dt=E.textures;if(at.length!==dt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Dt=dt.length;pt<Dt;pt++)at[pt]=i.COLOR_ATTACHMENT0+pt;at.length=dt.length,ct=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ct=!0);ct&&i.drawBuffers(at)}function ie(E){return y!==E?(i.useProgram(E),y=E,!0):!1}let Xt={[ki]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};Xt[mh]=i.MIN,Xt[gh]=i.MAX;let Se={[_h]:i.ZERO,[xh]:i.ONE,[vh]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[Th]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[Mh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[Sh]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[Eh]:i.CONSTANT_ALPHA,[Rh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(E,X,at,ct,dt,pt,Dt,st,Gt,Lt){if(E===Bi){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),E!==dh){if(E!==g||Lt!==R){if((b!==ki||L!==ki)&&(i.blendEquation(i.FUNC_ADD),b=ki,L=ki),Lt)switch(E){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",E);break}else switch(E){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",E);break}A=null,T=null,w=null,_=null,M.set(0,0,0),P=0,g=E,R=Lt}return}dt=dt||X,pt=pt||at,Dt=Dt||ct,(X!==b||dt!==L)&&(i.blendEquationSeparate(Xt[X],Xt[dt]),b=X,L=dt),(at!==A||ct!==T||pt!==w||Dt!==_)&&(i.blendFuncSeparate(Se[at],Se[ct],Se[pt],Se[Dt]),A=at,T=ct,w=pt,_=Dt),(st.equals(M)===!1||Gt!==P)&&(i.blendColor(st.r,st.g,st.b,Gt),M.copy(st),P=Gt),g=E,R=!1}function De(E,X){E.side===cn?Ft(i.CULL_FACE):xt(i.CULL_FACE);let at=E.side===Fe;X&&(at=!at),le(at),E.blending===fs&&E.transparent===!1?se(Bi):se(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let ct=E.stencilWrite;o.setTest(ct),ct&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Oe(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(E){F!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),F=E)}function Xe(E){E!==ch?(xt(i.CULL_FACE),E!==Y&&(E===Rl?i.cullFace(i.BACK):E===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),Y=E}function be(E){E!==C&&(z&&i.lineWidth(E),C=E)}function Oe(E,X,at){E?(xt(i.POLYGON_OFFSET_FILL),(k!==X||q!==at)&&(k=X,q=at,a.getReversed()&&(X=-X,at=-at),i.polygonOffset(X,at))):Ft(i.POLYGON_OFFSET_FILL)}function xe(E){E?xt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Ue(E){E===void 0&&(E=i.TEXTURE0+et-1),j!==E&&(i.activeTexture(E),j=E)}function N(E,X,at){at===void 0&&(j===null?at=i.TEXTURE0+et-1:at=j);let ct=yt[at];ct===void 0&&(ct={type:void 0,texture:void 0},yt[at]=ct),(ct.type!==E||ct.texture!==X)&&(j!==at&&(i.activeTexture(at),j=at),i.bindTexture(E,X||It[E]),ct.type=E,ct.texture=X)}function Ze(){let E=yt[j];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function B(){try{i.compressedTexImage2D(...arguments)}catch(E){Ot("WebGLState:",E)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(E){Ot("WebGLState:",E)}}function K(){try{i.texSubImage2D(...arguments)}catch(E){Ot("WebGLState:",E)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(E){Ot("WebGLState:",E)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Ot("WebGLState:",E)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Ot("WebGLState:",E)}}function S(){try{i.texStorage2D(...arguments)}catch(E){Ot("WebGLState:",E)}}function x(){try{i.texStorage3D(...arguments)}catch(E){Ot("WebGLState:",E)}}function D(){try{i.texImage2D(...arguments)}catch(E){Ot("WebGLState:",E)}}function G(){try{i.texImage3D(...arguments)}catch(E){Ot("WebGLState:",E)}}function Z(E){return u[E]!==void 0?u[E]:i.getParameter(E)}function lt(E,X){u[E]!==X&&(i.pixelStorei(E,X),u[E]=X)}function ot(E){tt.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),tt.copy(E))}function W(E){mt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),mt.copy(E))}function H(E,X){let at=c.get(X);at===void 0&&(at=new WeakMap,c.set(X,at));let ct=at.get(E);ct===void 0&&(ct=i.getUniformBlockIndex(X,E.name),i.uniformBlockBinding(X,ct,ct),at.set(E,ct))}function nt(E,X,at){let dt=c.get(X).get(E);l[dt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,at),l[dt]=at)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,yt={},d={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,b=null,A=null,T=null,L=null,w=null,_=null,M=new kt(0,0,0),P=0,R=!1,F=null,Y=null,C=null,k=null,q=null,tt.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ft,bindFramebuffer:oe,getBoundFramebuffer:Pt,drawBuffers:ee,useProgram:ie,setBlending:se,setMaterial:De,setFlipSided:le,setCullFace:Xe,setLineWidth:be,setPolygonOffset:Oe,setScissorTest:xe,activeTexture:Ue,bindTexture:N,unbindTexture:Ze,compressedTexImage2D:B,compressedTexImage3D:ut,texImage2D:D,texImage3D:G,pixelStorei:lt,getParameter:Z,updateUBOMapping:H,uniformBlockBinding:nt,texStorage2D:S,texStorage3D:x,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:ot,viewport:W,reset:ft}}function Xg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(S=>p.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return m?new OffscreenCanvas(S,x):Fs("canvas")}function b(S,x,D){let G=1,Z=ht(S);if((Z.width>D||Z.height>D)&&(G=D/Math.max(Z.width,Z.height)),G<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let lt=Math.floor(G*Z.width),ot=Math.floor(G*Z.height);d===void 0&&(d=g(lt,ot));let W=x?g(lt,ot):d;return W.width=lt,W.height=ot,W.getContext("2d").drawImage(S,0,0,lt,ot),Bt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+lt+"x"+ot+")."),W}else return"data"in S&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),S;return S}function A(S){return S.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function T(S){i.generateMipmap(S)}function L(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,x,D,G,Z,lt=!1){if(S!==null){if(i[S]!==void 0)return i[S];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ot;G&&(ot=t.get("EXT_texture_norm16"),ot||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=x;if(x===i.RED&&(D===i.FLOAT&&(W=i.R32F),D===i.HALF_FLOAT&&(W=i.R16F),D===i.UNSIGNED_BYTE&&(W=i.R8),D===i.UNSIGNED_SHORT&&ot&&(W=ot.R16_EXT),D===i.SHORT&&ot&&(W=ot.R16_SNORM_EXT)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.R8UI),D===i.UNSIGNED_SHORT&&(W=i.R16UI),D===i.UNSIGNED_INT&&(W=i.R32UI),D===i.BYTE&&(W=i.R8I),D===i.SHORT&&(W=i.R16I),D===i.INT&&(W=i.R32I)),x===i.RG&&(D===i.FLOAT&&(W=i.RG32F),D===i.HALF_FLOAT&&(W=i.RG16F),D===i.UNSIGNED_BYTE&&(W=i.RG8),D===i.UNSIGNED_SHORT&&ot&&(W=ot.RG16_EXT),D===i.SHORT&&ot&&(W=ot.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.RG8UI),D===i.UNSIGNED_SHORT&&(W=i.RG16UI),D===i.UNSIGNED_INT&&(W=i.RG32UI),D===i.BYTE&&(W=i.RG8I),D===i.SHORT&&(W=i.RG16I),D===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.RGB8UI),D===i.UNSIGNED_SHORT&&(W=i.RGB16UI),D===i.UNSIGNED_INT&&(W=i.RGB32UI),D===i.BYTE&&(W=i.RGB8I),D===i.SHORT&&(W=i.RGB16I),D===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),D===i.UNSIGNED_INT&&(W=i.RGBA32UI),D===i.BYTE&&(W=i.RGBA8I),D===i.SHORT&&(W=i.RGBA16I),D===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_SHORT&&ot&&(W=ot.RGB16_EXT),D===i.SHORT&&ot&&(W=ot.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){let H=lt?Us:Kt.getTransfer(Z);D===i.FLOAT&&(W=i.RGBA32F),D===i.HALF_FLOAT&&(W=i.RGBA16F),D===i.UNSIGNED_BYTE&&(W=H===ne?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&ot&&(W=ot.RGBA16_EXT),D===i.SHORT&&ot&&(W=ot.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(S,x){let D;return S?x===null||x===Cn||x===Vi?D=i.DEPTH24_STENCIL8:x===hn?D=i.DEPTH32F_STENCIL8:x===ps&&(D=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Cn||x===Vi?D=i.DEPTH_COMPONENT24:x===hn?D=i.DEPTH_COMPONENT32F:x===ps&&(D=i.DEPTH_COMPONENT16),D}function M(S,x){return A(S)===!0||S.isFramebufferTexture&&S.minFilter!==ye&&S.minFilter!==$e?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function P(S){let x=new WeakRef(S);n.get(S).__ref=x,p.add(x),y.register(S,x,x)}function R(S){let x=n.get(S).__ref;x!==void 0&&(p.delete(x),y.unregister(x))}function F(S){C(S.target)}function Y(S){k(S.target)}function C(S){S.removeEventListener("dispose",F),R(S),et(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function k(S){S.removeEventListener("dispose",Y),R(S),it(S)}function q(){for(let S of p){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):C(x))}p.clear(),u.clear()}function et(S){let x=n.get(S);if(x.__webglInit===void 0)return;let D=S.source,G=f.get(D);if(G){let Z=G[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&z(S),Object.keys(G).length===0&&f.delete(D)}n.remove(S)}function z(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let D=S.source,G=f.get(D);delete G[x.__cacheKey],a.memory.textures--}function it(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let D=S.depthTexture;if(D&&D.renderTarget===S&&C(D),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let lt=0;lt<x.__webglFramebuffer[Z].length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[Z][lt]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let G=S.textures;for(let Z=0,lt=G.length;Z<lt;Z++){let ot=n.get(G[Z]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(G[Z])}n.remove(S)}let J=0;function j(){J=0}function yt(){return J}function bt(S){J=S}function Wt(){let S=J;return S>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,S}function tt(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function mt(S,x){let D=n.get(S);if(S.isVideoTexture&&Tt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&D.__version!==S.version){let G=S.image;if(G===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(D,S,x);return}}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function wt(S,x){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){se(D,S,x);return}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function It(S,x){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){se(D,S,x);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function xt(S,x){let D=n.get(S);if(S.version>0&&D.__version!==S.version){De(D,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let Ft={[pa]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},oe={[ye]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[Gl]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Ph]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Pt={[Fh]:i.NEVER,[Kl]:i.ALWAYS,[Oh]:i.LESS,[Zl]:i.LEQUAL,[Bh]:i.EQUAL,[Jl]:i.GEQUAL,[kh]:i.GREATER,[zh]:i.NOTEQUAL};function ee(S,x){let D=x.magFilter,G=x.minFilter;if(x.type===hn&&x.format!==Bn&&x.format!==Xn&&t.has("OES_texture_float_linear")===!1&&((D!==ye||G!==ye&&G!==Xa)&&_n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=ye,G=G!==ye&&G!==$e&&x.mipmaps.length>0?Xa:ye),i.texParameteri(S,i.TEXTURE_WRAP_S,Ft[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ft[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ft[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,oe[D]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,oe[G]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ye||x.minFilter!==Gl&&x.minFilter!==zi||x.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ie(S,x){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",F),P(x));let G=x.source,Z=f.get(G);Z===void 0&&(Z={},f.set(G,Z));let lt=tt(x);if(lt!==S.__cacheKey){Z[lt]===void 0&&(Z[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Z[lt].usedTimes++;let ot=Z[S.__cacheKey];ot!==void 0&&(Z[S.__cacheKey].usedTimes--,ot.usedTimes===0&&z(x)),S.__cacheKey=lt,S.__webglTexture=Z[lt].texture}return D}function Xt(S,x,D){return Math.floor(Math.floor(S/D)/x)}function Se(S,x,D,G){let lt=S.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,G,x.data);else{lt.sort((ft,E)=>ft.start-E.start);let ot=0;for(let ft=1;ft<lt.length;ft++){let E=lt[ot],X=lt[ft],at=E.start+E.count,ct=Xt(X.start,x.width,4),dt=Xt(E.start,x.width,4);X.start<=at+1&&ct===dt&&Xt(X.start+X.count-1,x.width,4)===ct?E.count=Math.max(E.count,X.start+X.count-E.start):(++ot,lt[ot]=X)}lt.length=ot+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),H=e.getParameter(i.UNPACK_SKIP_PIXELS),nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ft=0,E=lt.length;ft<E;ft++){let X=lt[ft],at=Math.floor(X.start/4),ct=Math.ceil(X.count/4),dt=at%x.width,pt=Math.floor(at/x.width),Dt=ct,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,dt,pt,Dt,st,D,G,x.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,H),e.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function se(S,x,D){let G=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=i.TEXTURE_3D);let Z=ie(S,x),lt=x.source;e.bindTexture(G,S.__webglTexture,i.TEXTURE0+D);let ot=n.get(lt);if(lt.version!==ot.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),Gt=x.colorSpace===oi?null:Kt.getPrimaries(x.colorSpace),Lt=x.colorSpace===oi||st===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let H=b(x.image,!1,s.maxTextureSize);H=rt(x,H);let nt=r.convert(x.format,x.colorSpace),ft=r.convert(x.type),E=w(x.internalFormat,nt,ft,x.normalized,x.colorSpace,x.isVideoTexture);ee(G,x);let X,at=x.mipmaps,ct=x.isVideoTexture!==!0,dt=ot.__version===void 0||Z===!0,pt=lt.dataReady,Dt=M(x,H);if(x.isDepthTexture)E=_(x.format===Xn,x.type),dt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,E,H.width,H.height):e.texImage2D(i.TEXTURE_2D,0,E,H.width,H.height,0,nt,ft,null));else if(x.isDataTexture)if(at.length>0){ct&&dt&&e.texStorage2D(i.TEXTURE_2D,Dt,E,at[0].width,at[0].height);for(let st=0,Gt=at.length;st<Gt;st++)X=at[st],ct?pt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,X.width,X.height,nt,ft,X.data):e.texImage2D(i.TEXTURE_2D,st,E,X.width,X.height,0,nt,ft,X.data);x.generateMipmaps=!1}else ct?(dt&&e.texStorage2D(i.TEXTURE_2D,Dt,E,H.width,H.height),pt&&Se(x,H,nt,ft)):e.texImage2D(i.TEXTURE_2D,0,E,H.width,H.height,0,nt,ft,H.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ct&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,E,at[0].width,at[0].height,H.depth);for(let st=0,Gt=at.length;st<Gt;st++)if(X=at[st],x.format!==Pn)if(nt!==null)if(ct){if(pt)if(x.layerUpdates.size>0){let Lt=rc(X.width,X.height,x.format,x.type);for(let vt of x.layerUpdates){let Ht=X.data.subarray(vt*Lt/X.data.BYTES_PER_ELEMENT,(vt+1)*Lt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,vt,X.width,X.height,1,nt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,H.depth,nt,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,E,X.width,X.height,H.depth,0,X.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,H.depth,nt,ft,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,E,X.width,X.height,H.depth,0,nt,ft,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ct&&dt&&e.texStorage2D(i.TEXTURE_2D,Dt,E,at[0].width,at[0].height);for(let st=0,Gt=at.length;st<Gt;st++)X=at[st],x.format!==Pn?nt!==null?ct?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,X.width,X.height,nt,X.data):e.compressedTexImage2D(i.TEXTURE_2D,st,E,X.width,X.height,0,X.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?pt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,X.width,X.height,nt,ft,X.data):e.texImage2D(i.TEXTURE_2D,st,E,X.width,X.height,0,nt,ft,X.data)}else if(x.isDataArrayTexture)if(ct){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,E,H.width,H.height,H.depth),pt)if(x.layerUpdates.size>0){let st=rc(H.width,H.height,x.format,x.type);for(let Gt of x.layerUpdates){let Lt=H.data.subarray(Gt*st/H.data.BYTES_PER_ELEMENT,(Gt+1)*st/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,H.width,H.height,1,nt,ft,Lt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,nt,ft,H.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,H.width,H.height,H.depth,0,nt,ft,H.data);else if(x.isData3DTexture)ct?(dt&&e.texStorage3D(i.TEXTURE_3D,Dt,E,H.width,H.height,H.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,nt,ft,H.data)):e.texImage3D(i.TEXTURE_3D,0,E,H.width,H.height,H.depth,0,nt,ft,H.data);else if(x.isFramebufferTexture){if(dt)if(ct)e.texStorage2D(i.TEXTURE_2D,Dt,E,H.width,H.height);else{let st=H.width,Gt=H.height;for(let Lt=0;Lt<Dt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,E,st,Gt,0,nt,ft,null),st>>=1,Gt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==st){st.appendChild(H),u.add(x),st.onpaint=Ht=>{let ve=Ht.changedElements;for(let Je of u)ve.includes(Je.image)&&(Je.needsUpdate=!0)},st.requestPaint();return}let Gt;try{Gt=st.getElementImageDefaultSize(H)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;st.requestPaint();return}let Lt=Math.ceil(Gt.width),vt=Math.ceil(Gt.height);if(Lt===0||vt===0)return;(dt||S.__width!==Lt||S.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Lt,S.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,H,{width:Lt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ct&&dt){let st=ht(at[0]);e.texStorage2D(i.TEXTURE_2D,Dt,E,st.width,st.height)}for(let st=0,Gt=at.length;st<Gt;st++)X=at[st],ct?pt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,nt,ft,X):e.texImage2D(i.TEXTURE_2D,st,E,nt,ft,X);x.generateMipmaps=!1}else if(ct){if(dt){let st=ht(H);e.texStorage2D(i.TEXTURE_2D,Dt,E,st.width,st.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt,ft,H)}else e.texImage2D(i.TEXTURE_2D,0,E,nt,ft,H);A(x)&&x.mipmapsAutoUpdate===!0&&T(G),ot.__version=lt.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function De(S,x,D){if(x.image.length!==6)return;let G=ie(S,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let lt=n.get(Z);if(Z.version!==lt.__version||G===!0){e.activeTexture(i.TEXTURE0+D);let ot=Kt.getPrimaries(Kt.workingColorSpace),W=x.colorSpace===oi?null:Kt.getPrimaries(x.colorSpace),H=x.colorSpace===oi||ot===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let nt=x.isCompressedTexture||x.image[0].isCompressedTexture,ft=x.image[0]&&x.image[0].isDataTexture,E=[];for(let vt=0;vt<6;vt++)!nt&&!ft?E[vt]=b(x.image[vt],!0,s.maxCubemapSize):E[vt]=ft?x.image[vt].image:x.image[vt],E[vt]=rt(x,E[vt]);let X=E[0],at=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),dt=w(x.internalFormat,at,ct,x.normalized,x.colorSpace),pt=x.isVideoTexture!==!0,Dt=lt.__version===void 0||G===!0,st=Z.dataReady,Gt=M(x,X);ee(i.TEXTURE_CUBE_MAP,x);let Lt;if(x.isDepthTexture){if(dt=_(x.format===Xn,x.type),Dt)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,X.width,X.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,X.width,X.height,0,at,ct,null)}else if(nt){pt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,dt,X.width,X.height);for(let vt=0;vt<6;vt++){Lt=E[vt].mipmaps;for(let Ht=0;Ht<Lt.length;Ht++){let ve=Lt[Ht];x.format!==Pn?at!==null?pt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,0,0,ve.width,ve.height,at,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,dt,ve.width,ve.height,0,ve.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,0,0,ve.width,ve.height,at,ct,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,dt,ve.width,ve.height,0,at,ct,ve.data)}}}else{if(Lt=x.mipmaps,pt&&Dt){Lt.length>0&&Gt++;let vt=ht(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,dt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(ft){pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,E[vt].width,E[vt].height,at,ct,E[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,E[vt].width,E[vt].height,0,at,ct,E[vt].data);for(let Ht=0;Ht<Lt.length;Ht++){let Je=Lt[Ht].image[vt].image;pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,0,0,Je.width,Je.height,at,ct,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,dt,Je.width,Je.height,0,at,ct,Je.data)}}else{pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,at,ct,E[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,at,ct,E[vt]);for(let Ht=0;Ht<Lt.length;Ht++){let ve=Lt[Ht];pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,0,0,at,ct,ve.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,dt,at,ct,ve.image[vt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),lt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function le(S,x,D,G,Z,lt){let ot=r.convert(D.format,D.colorSpace),W=r.convert(D.type),H=w(D.internalFormat,ot,W,D.normalized,D.colorSpace),nt=n.get(x),ft=n.get(D);if(ft.__renderTarget=x,!nt.__hasExternalTextures){let E=Math.max(1,x.width>>lt),X=Math.max(1,x.height>>lt);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,lt,H,E,X,x.depth,0,ot,W,null):e.texImage2D(Z,lt,H,E,X,0,ot,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),K(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Z,ft.__webglTexture,0,ut(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,Z,ft.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(S,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let G=x.depthTexture,Z=G&&G.isDepthTexture?G.type:null,lt=_(x.stencilBuffer,Z),ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(x),lt,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(x),lt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,lt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,S)}else{let G=x.textures;for(let Z=0;Z<G.length;Z++){let lt=G[Z],ot=r.convert(lt.format,lt.colorSpace),W=r.convert(lt.type),H=w(lt.internalFormat,ot,W,lt.normalized,lt.colorSpace);K(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(x),H,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(x),H,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,H,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(S,x,D){let G=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(x.depthTexture);Z.__renderTarget=x;let lt=G?x.depthTexture.image[0]:x.depthTexture.image;(!Z.__webglTexture||lt.width!==x.width||lt.height!==x.height)&&(lt.width=x.width,lt.height=x.height,x.depthTexture.needsUpdate=!0),G?xt(x.depthTexture,0):mt(x.depthTexture,0);let ot=Z.__webglTexture,W=ut(x),H=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,nt=x.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Bn)K(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,H,ot,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,nt,H,ot,0);else if(x.depthTexture.format===Xn)K(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,H,ot,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,nt,H,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(S){let x=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let G=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",Z)};G.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=G}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let G=0;G<6;G++)be(x.__webglFramebuffer[G],S,G);else S.texture.mipmaps.length>0?be(x.__webglFramebuffer[0],S,0):be(x.__webglFramebuffer,S,0);else if(D){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=i.createRenderbuffer(),Xe(x.__webglDepthbuffer[G],S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,lt)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Xe(x.__webglDepthbuffer,S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(S,x,D){let G=n.get(S);x!==void 0&&le(G.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Oe(S)}function Ue(S){let x=S.texture,D=n.get(S),G=n.get(x);S.addEventListener("dispose",Y),P(S);let Z=S.textures,lt=S.isWebGLCubeRenderTarget===!0,ot=Z.length>1;if(ot||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=x.version,a.memory.textures++),lt){D.__webglFramebuffer=[];for(let W=0;W<6;W++)if(x.mipmaps.length>0){D.__webglFramebuffer[W]=[];for(let H=0;H<x.mipmaps.length;H++)D.__webglFramebuffer[W][H]=i.createFramebuffer()}else D.__webglFramebuffer[W]=i.createFramebuffer()}else{if(x.mipmaps.length>0){D.__webglFramebuffer=[];for(let W=0;W<x.mipmaps.length;W++)D.__webglFramebuffer[W]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ot)for(let W=0,H=Z.length;W<H;W++){let nt=n.get(Z[W]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&K(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let W=0;W<Z.length;W++){let H=Z[W];D.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[W]);let nt=r.convert(H.format,H.colorSpace),ft=r.convert(H.type),E=w(H.internalFormat,nt,ft,H.normalized,H.colorSpace,S.isXRRenderTarget===!0),X=ut(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,E,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,D.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(D.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),ee(i.TEXTURE_CUBE_MAP,x);for(let W=0;W<6;W++)if(x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)le(D.__webglFramebuffer[W][H],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,H);else le(D.__webglFramebuffer[W],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);A(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let W=0,H=Z.length;W<H;W++){let nt=Z[W],ft=n.get(nt),E=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(E=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,ft.__webglTexture),ee(E,nt),le(D.__webglFramebuffer,S,nt,i.COLOR_ATTACHMENT0+W,E,0),A(nt)&&T(E)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(W=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,G.__webglTexture),ee(W,x),x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)le(D.__webglFramebuffer[H],S,x,i.COLOR_ATTACHMENT0,W,H);else le(D.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,W,0);A(x)?T(W):x.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Oe(S)}function N(S){let x=S.textures;for(let D=0,G=x.length;D<G;D++){let Z=x[D];if(A(Z)&&Z.mipmapsAutoUpdate===!0){let lt=L(S),ot=n.get(Z).__webglTexture;e.bindTexture(lt,ot),T(lt),e.unbindTexture()}}}let Ze=[];function B(S){if(S.samples>0){if(K(S)===!1){let x=S.textures,D=S.width,G=S.height,Z=i.COLOR_BUFFER_BIT,lt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(S),W=x.length>1;if(W)for(let nt=0;nt<x.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let nt=0;nt<x.length;nt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[nt]);let ft=n.get(x[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,D,G,0,0,D,G,Z,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+nt),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Ze.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let nt=0;nt<x.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[nt]);let ft=n.get(x[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ut(S){return Math.min(s.maxSamples,S.samples)}function K(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Tt(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function rt(S,x){let D=S.colorSpace,G=S.format,Z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==Ds&&D!==oi&&(Kt.getTransfer(D)===ne?(G!==Pn||Z!==Qe)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",D)),x}function ht(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=j,this.getTextureUnits=yt,this.setTextureUnits=bt,this.setTexture2D=mt,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=xe,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=K,this.dispose=q}function qg(i,t){function e(n,s=oi){let r,a=Kt.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Yl)return i.RGB;if(n===Pn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===ur||n===dr||n===fr||n===pr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===to||n===eo||n===no)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===mr||n===lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mr)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===To||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Eo||n===gr||n===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:$g,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new mc,g={},b=e.getContextAttributes(),A=null,T=null,L=[],w=[],_=new Ct,M=null,P=null,R=new Ge;R.viewport=new he;let F=new Ge;F.viewport=new he;let Y=[R,F],C=new Ha,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let mt=L[tt];return mt===void 0&&(mt=new ls,L[tt]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(tt){let mt=L[tt];return mt===void 0&&(mt=new ls,L[tt]=mt),mt.getGripSpace()},this.getHand=function(tt){let mt=L[tt];return mt===void 0&&(mt=new ls,L[tt]=mt),mt.getHandSpace()};function et(tt){let mt=w.indexOf(tt.inputSource);if(mt===-1)return;let wt=L[mt];wt!==void 0&&(wt.update(tt.inputSource,tt.frame,c||a),wt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",it);for(let tt=0;tt<L.length;tt++){let mt=w[tt];mt!==null&&(w[tt]=null,L[tt].disconnect(mt))}k=null,q=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,T=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),P!==null){let tt=P.camera;tt.fov=P.fov,tt.zoom=P.zoom,tt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",z),s.addEventListener("inputsourceschange",it),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,xt=null;b.depth&&(xt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?Xn:Bn,It=b.stencil?Vi:Cn);let Ft={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new on(d.textureWidth,d.textureHeight,{format:Pn,type:Qe,depthTexture:new ri(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new on(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(tt){for(let mt=0;mt<tt.removed.length;mt++){let wt=tt.removed[mt],It=w.indexOf(wt);It>=0&&(w[It]=null,L[It].disconnect(wt))}for(let mt=0;mt<tt.added.length;mt++){let wt=tt.added[mt],It=w.indexOf(wt);if(It===-1){for(let Ft=0;Ft<L.length;Ft++)if(Ft>=w.length){w.push(wt),It=Ft;break}else if(w[Ft]===null){w[Ft]=wt,It=Ft;break}if(It===-1)break}let xt=L[It];xt&&xt.connect(wt)}}function J(tt,mt){mt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(mt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let mt=tt.near,wt=tt.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),C.near=F.near=R.near=mt,C.far=F.far=R.far=wt,(k!==C.near||q!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,q=C.far),C.layers.mask=tt.layers.mask|6,R.layers.mask=C.layers.mask&-5,F.layers.mask=C.layers.mask&-3;let It=tt.parent,xt=C.cameras;J(C,It);for(let Ft=0;Ft<xt.length;Ft++)J(xt[Ft],It);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&tt.isPerspectiveCamera&&(P={camera:tt,fov:tt.fov,zoom:tt.zoom}),j(tt,C,It)};function j(tt,mt,wt){wt===null?tt.matrix.copy(mt.matrixWorld):(tt.matrix.copy(wt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(mt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(mt.projectionMatrix),tt.projectionMatrixInverse.copy(mt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=_a*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(tt){return g[tt]};let yt=null;function bt(tt,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let It=!1;wt.length!==C.cameras.length&&(C.cameras.length=0,It=!0);for(let Pt=0;Pt<wt.length;Pt++){let ee=wt[Pt],ie=null;if(f!==null)ie=f.getViewport(ee);else{let Se=u.getViewSubImage(d,ee);ie=Se.viewport,Pt===0&&(t.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(T))}let Xt=Y[Pt];Xt===void 0&&(Xt=new Ge,Xt.layers.enable(Pt),Xt.viewport=new he,Y[Pt]=Xt),Xt.matrix.fromArray(ee.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(ee.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ie.x,ie.y,ie.width,ie.height),Pt===0&&(C.matrix.copy(Xt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),It===!0&&C.cameras.push(Xt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Pt=u.getDepthInformation(wt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<wt.length;Pt++){let ee=wt[Pt].camera;if(ee){let ie=g[ee];ie||(ie=new $s,g[ee]=ie);let Xt=u.getCameraImage(ee);ie.sourceTexture=Xt}}}}for(let wt=0;wt<L.length;wt++){let It=w[wt],xt=L[wt];It!==null&&xt!==void 0&&xt.update(It,mt,c||a)}yt&&yt(tt,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Wt=new _u;Wt.setAnimationLoop(bt),this.setAnimationLoop=function(tt){yt=tt},this.dispose=function(){}}},Zg=new re,Au=new Vt;Au.set(-1,0,0,0,1,0,0,0,1);function Jg(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,A,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),A=b.envMap,T=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Au),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kg(i,t,e,n){let s={},r={};function a(b,A){let T=A.program;n.uniformBlockBinding(b,T,s[b.id])}function o(b,A){let T=s[b.id];T===void 0&&(p(b),T=l(b),s[b.id]=T,b.addEventListener("dispose",m));let L=A.program;n.updateUBOMapping(b,L);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let A=i.createBuffer(),T=b.__size,L=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,L),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],T=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,_=T.length;w<_;w++){let M=T[w];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)h(M[P],w,P,L);else h(M,w,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,T,L){if(d(b,A,T,L)===!0){let w=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){let R=_[P],F=y(R,!0);u(R,b.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function u(b,A,T){typeof b=="number"||typeof b=="boolean"?A[T]=b:b.isMatrix3?(A[T]=b.elements[0],A[T+1]=b.elements[1],A[T+2]=b.elements[2],A[T+3]=0,A[T+4]=b.elements[3],A[T+5]=b.elements[4],A[T+6]=b.elements[5],A[T+7]=0,A[T+8]=b.elements[6],A[T+9]=b.elements[7],A[T+10]=b.elements[8],A[T+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-T),T):b.toArray(A,T)}function d(b,A,T,L){let w=b.value,_=A+"_"+T;if(Array.isArray(w)){L[_]===void 0&&(L[_]=[]);let M=L[_],P=!1;for(let R=0;R<w.length;R++)f(w[R],M,R)===!0&&(P=!0);return P}return f(w,L,_)}function f(b,A,T){if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:ArrayBuffer.isView(b)?A[T]=b.slice():A[T]=b.clone(),!0;{let L=A[T];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return A[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(L.equals(b)===!1)return L.copy(b),!0}}return!1}function p(b){let A=b.uniforms,T=0,L=16;for(let _=0,M=A.length;_<M;_++){let P=Array.isArray(A[_])?A[_]:[A[_]];for(let R=0,F=P.length;R<F;R++){let Y=P[R],C=Array.isArray(Y.value)?Y.value:[Y.value],k=Array.isArray(A[_])||Array.isArray(Y.value),q=T;for(let z=0,it=C.length;z<it;z++){let J=C[z],j=y(J,k),yt=T%L,bt=yt%j.boundary,Wt=yt+bt;T+=bt,Wt!==0&&L-Wt<j.storage&&(T+=L-Wt),z===0&&(q=T),T+=j.storage}let et=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new et((T-q)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=q}}let w=T%L;return w>0&&(T+=L-w),b.__size=T,b.__cache={},this}function y(b,A){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(b){let A=b.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function jg(){return qn===null&&(qn=new Gs(Qg,16,16,Ti,In),qn.name="DFG_LUT",qn.minFilter=$e,qn.magFilter=$e,qn.wrapS=Fn,qn.wrapT=Fn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Uo=class{constructor(t={}){let{canvas:e=Gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,m=new Set([Qa,Ka,Ja]),g=new Set([Qe,Cn,ps,Vi,$a,Ya]),b=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,w=null,_=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,Y=null,C=null,k=null,q=null;this._outputColorSpace=rn;let et=0,z=0,it=null,J=-1,j=null,yt=new he,bt=new he,Wt=null,tt=new kt(0),mt=0,wt=e.width,It=e.height,xt=1,Ft=null,oe=null,Pt=new he(0,0,wt,It),ee=new he(0,0,wt,It),ie=!1,Xt=new xi,Se=new Sa,se=!1,De=!1,le=new re,Xe=new U,be=new he,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ue(){return it===null?xt:1}let N=n;function Ze(v,I){return e.getContext(v,I)}let B,ut,K,Tt,rt,ht,S,x,D,G,Z,lt,ot,W,H,nt,ft,E,X,at,ct,dt,pt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){let I="webgl2";if(N=Ze(I,v),N===null)throw Ze(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(v){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot("WebGLRenderer: "+v.message),v}function Dt(){B=new h0(N),B.init(),ct=new qg(N,B),ut=new jm(N,B,t,ct),K=new Wg(N,B),ut.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),C=N.createFramebuffer(),k=N.createFramebuffer(),q=N.createFramebuffer(),Tt=new f0(N),rt=new Cg,ht=new Xg(N,B,K,rt,ut,ct,Tt),S=new c0(R),x=new df(N),dt=new Km(N,x),D=new u0(N,x,Tt,dt),G=new m0(N,D,x,dt,Tt),E=new p0(N,ut,ht),H=new t0(rt),Z=new Rg(R,S,B,ut,dt,H),lt=new Jg(R,rt),ot=new Pg,W=new Bg(B),ft=new Jm(R,S,K,G,p,l),nt=new Hg(R,G,ut),pt=new Kg(N,Tt,ut,K),X=new Qm(N,B,Tt),at=new d0(N,B,Tt),Tt.programs=Z.programs,R.capabilities=ut,R.extensions=B,R.properties=rt,R.renderLists=ot,R.shadowMap=nt,R.state=K,R.info=Tt}y!==Qe&&(P=new _0(y,e.width,e.height,o,s,r));let st=new gc(R,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=B.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=B.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(v){v===void 0||v===xt||(xt=v,this.setSize(wt,It,!1))},this.getSize=function(v){return v.set(wt,It)},this.setSize=function(v,I,$=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=v,It=I,e.width=Math.floor(v*xt),e.height=Math.floor(I*xt),$===!0&&(e.style.width=v+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(wt*xt,It*xt).floor()},this.setDrawingBufferSize=function(v,I,$){wt=v,It=I,xt=$,e.width=Math.floor(v*$),e.height=Math.floor(I*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===Qe){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(yt)},this.getViewport=function(v){return v.copy(Pt)},this.setViewport=function(v,I,$,O){v.isVector4?Pt.set(v.x,v.y,v.z,v.w):Pt.set(v,I,$,O),K.viewport(yt.copy(Pt).multiplyScalar(Ue()).round())},this.getScissor=function(v){return v.copy(ee)},this.setScissor=function(v,I,$,O){v.isVector4?ee.set(v.x,v.y,v.z,v.w):ee.set(v,I,$,O),K.scissor(bt.copy(ee).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(v){K.setScissorTest(ie=v)},this.setOpaqueSort=function(v){Ft=v},this.setTransparentSort=function(v){oe=v},this.getClearColor=function(v){return v.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,$=!0){let O=0;if(v){let V=!1;if(it!==null){let gt=it.texture.format;V=m.has(gt)}if(V){let gt=it.texture.type,At=g.has(gt),_t=ft.getClearColor(),St=ft.getClearAlpha(),Nt=_t.r,zt=_t.g,Jt=_t.b;At?(b[0]=Nt,b[1]=zt,b[2]=Jt,b[3]=St,N.clearBufferuiv(N.COLOR,0,b)):(A[0]=Nt,A[1]=zt,A[2]=Jt,A[3]=St,N.clearBufferiv(N.COLOR,0,A))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),Y=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P!==null&&P.dispose(),ft.dispose(),ot.dispose(),W.dispose(),ht.dispose(),rt.dispose(),S.dispose(),G.dispose(),D.dispose(),dt.dispose(),pt.dispose(),Z.dispose(),st.dispose(),st.removeEventListener("sessionstart",Sc),st.removeEventListener("sessionend",bc),Ai.stop()};function Gt(v){v.preventDefault(),jl("WebGLRenderer: Context Lost."),F=!0}function Lt(){jl("WebGLRenderer: Context Restored."),F=!1;let v=Tt.autoReset,I=nt.enabled,$=nt.autoUpdate,O=nt.needsUpdate,V=nt.type;Dt(),Tt.autoReset=v,nt.enabled=I,nt.autoUpdate=$,nt.needsUpdate=O,nt.type=V}function vt(v){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ht(v){let I=v.target;I.removeEventListener("dispose",Ht),ve(I)}function ve(v){Je(v),rt.remove(v)}function Je(v){let I=rt.get(v).programs;I!==void 0&&(I.forEach(function($){Z.releaseProgram($)}),(v.isShaderMaterial||v.isNodeMaterial)&&Z.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,$,O,V,gt){I===null&&(I=Oe);let At=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=id(v,I,$,O,V);K.setMaterial(O,At);let St=$.index,Nt=1;if(O.wireframe===!0){if(St=D.getWireframeAttribute($),St===void 0)return;Nt=2}let zt=$.drawRange,Jt=$.attributes.position,Rt=zt.start*Nt,Zt=(zt.start+zt.count)*Nt;gt!==null&&(Rt=Math.max(Rt,gt.start*Nt),Zt=Math.min(Zt,(gt.start+gt.count)*Nt)),St!==null?(Rt=Math.max(Rt,0),Zt=Math.min(Zt,St.count)):Jt!=null&&(Rt=Math.max(Rt,0),Zt=Math.min(Zt,Jt.count));let Me=Zt-Rt;if(Me<0||Me===1/0)return;dt.setup(V,O,_t,$,St);let ce,ae=X;if(St!==null&&(ce=x.get(St),ae=at,ae.setIndex(ce)),V.isMesh)O.wireframe===!0?(K.setLineWidth(O.wireframeLinewidth*Ue()),ae.setMode(N.LINES)):ae.setMode(N.TRIANGLES);else if(V.isLine){let Be=O.linewidth;Be===void 0&&(Be=1),K.setLineWidth(Be*Ue()),V.isLineSegments?ae.setMode(N.LINES):V.isLineLoop?ae.setMode(N.LINE_LOOP):ae.setMode(N.LINE_STRIP)}else V.isPoints?ae.setMode(N.POINTS):V.isSprite&&ae.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(B.get("WEBGL_multi_draw"))ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Be=V._multiDrawStarts,Et=V._multiDrawCounts,qe=V._multiDrawCount,te=St?x.get(St).bytesPerElement:1,Ei=rt.get(O).currentProgram.getUniforms();for(let ke=0;ke<qe;ke++)Ei.setValue(N,"_gl_DrawID",ke),ae.render(Be[ke]/te,Et[ke])}else if(V.isInstancedMesh)ae.renderInstances(Rt,Me,V.count);else if($.isInstancedBufferGeometry){let Be=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Et=Math.min($.instanceCount,Be);ae.renderInstances(Rt,Me,Et)}else ae.render(Rt,Me)};function Er(v,I,$,O){Y!==null&&v.isNodeMaterial&&Y.setObject(O,v),se===!0&&H.setState(v,$,!1),v.transparent===!0&&v.side===cn&&v.forceSinglePass===!1?(v.side=Fe,v.needsUpdate=!0,bs(v,I,O),v.side=bi,v.needsUpdate=!0,bs(v,I,O),v.side=cn):bs(v,I,O)}this.compile=function(v,I,$=null){$===null&&($=v),Y!==null&&Y.renderStart(v,I,$),w=W.get($),w.init(I),M.push(w),$.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),v!==$&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),Y!==null&&Y.updateLights(w.state.lightsArray),De=this.localClippingEnabled,se=H.init(this.clippingPlanes,De),se===!0&&H.setGlobalState(this.clippingPlanes,I),Y!==null&&nt.render(w.state.shadowsArray,$,I);let O=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let gt=V.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let _t=gt[At];Er(_t,$,I,V),O.add(_t)}else Er(gt,$,I,V),O.add(gt)}),w=M.pop(),Y!==null&&Y.renderEnd(),O},this.compileAsync=function(v,I,$=null){let O=this.compile(v,I,$);return new Promise(V=>{function gt(){if(O.forEach(function(At){let St=rt.get(At).currentProgram;(St===void 0||St.isReady())&&O.delete(At)}),O.size===0){V(v);return}setTimeout(gt,10)}B.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Wo=null;function ed(v){Wo&&Wo(v)}function Sc(){Ai.stop()}function bc(){Ai.start()}let Ai=new _u;Ai.setAnimationLoop(ed),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(v){Wo=v,st.setAnimationLoop(v),v===null?Ai.stop():Ai.start()},st.addEventListener("sessionstart",Sc),st.addEventListener("sessionend",bc),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Y!==null&&Y.renderStart(v,I);let $=st.enabled===!0&&st.isPresenting===!0,O=P!==null&&(it===null||$)&&P.begin(R,it);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,it),w=W.get(v,M.length),w.init(I),w.state.textureUnits=ht.getTextureUnits(),M.push(w),le.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Se.setFromArrayCamera(I):Xt.setFromProjectionMatrix(le,gn,I.reversedDepth),De=this.localClippingEnabled,se=H.init(this.clippingPlanes,De),L=ot.get(v,_.length),L.init(),_.push(L),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Xo(At,I,-1/0,R.sortObjects)}Xo(v,I,0,R.sortObjects),L.finish(),Y!==null&&Y.updateLights(w.state.lightsArray),R.sortObjects===!0&&L.sort(Ft,oe),xe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,xe&&ft.addToRenderList(L,v),this.info.autoReset===!0&&this.info.reset(),se===!0&&H.beginShadows();let V=w.state.shadowsArray;if(nt.render(V,v,I),se===!0&&H.endShadows(),(O&&P.hasRenderPass())===!1){let At=L.opaque,_t=L.transmissive;if(w.setupLights(),I.isArrayCamera){let St=I.cameras;if(_t.length>0)for(let Nt=0,zt=St.length;Nt<zt;Nt++){let Jt=St[Nt];Tc(At,_t,v,Jt)}xe&&ft.render(v);for(let Nt=0,zt=St.length;Nt<zt;Nt++){let Jt=St[Nt];wc(L,v,Jt,Jt.viewport)}}else _t.length>0&&Tc(At,_t,v,I),xe&&ft.render(v),wc(L,v,I)}it!==null&&z===0&&(ht.updateMultisampleRenderTarget(it),ht.updateRenderTargetMipmap(it)),O&&P.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),dt.resetDefaultState(),J=-1,j=null,M.pop(),M.length>0?(w=M[M.length-1],ht.setTextureUnits(w.state.textureUnits),se===!0&&H.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,Y!==null&&Y.renderEnd()};function Xo(v,I,$,O){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)$=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let At=I.isArrayCamera?Se:Xt;if(!v.frustumCulled||v.intersectsFrustum(At)){O&&be.setFromMatrixPosition(v.matrixWorld).applyMatrix4(le);let _t=G.update(v),St=v.material;St.visible&&L.push(v,_t,St,$,be.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let At=I.isArrayCamera?Se:Xt;if(!v.frustumCulled||v.intersectsFrustum(At)){let _t=G.update(v),St=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),be.copy(v.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),be.copy(_t.boundingSphere.center)),be.applyMatrix4(v.matrixWorld).applyMatrix4(le)),Array.isArray(St)){let Nt=_t.groups;for(let zt=0,Jt=Nt.length;zt<Jt;zt++){let Rt=Nt[zt],Zt=St[Rt.materialIndex];Zt&&Zt.visible&&L.push(v,_t,Zt,$,be.z,Rt,I)}}else St.visible&&L.push(v,_t,St,$,be.z,null,I)}}}let gt=v.children;for(let At=0,_t=gt.length;At<_t;At++)Xo(gt[At],I,$,O)}function wc(v,I,$,O){let{opaque:V,transmissive:gt,transparent:At}=v;w.setupLightsView($),se===!0&&H.setGlobalState(R.clippingPlanes,$),O&&K.viewport(yt.copy(O)),V.length>0&&Rr(V,I,$),gt.length>0&&Rr(gt,I,$),At.length>0&&Rr(At,I,$),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Tc(v,I,$,O){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let Rt=B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new on(1,1,{generateMipmaps:!0,type:Rt?In:Qe,minFilter:zi,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let gt=w.state.transmissionRenderTarget[O.id],At=O.viewport||yt;gt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),St=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(tt),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),xe&&ft.render($);let zt=R.toneMapping;R.toneMapping=Wn;let Jt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),se===!0&&H.setGlobalState(R.clippingPlanes,O),Rr(v,$,O),ht.updateMultisampleRenderTarget(gt),ht.updateRenderTargetMipmap(gt),B.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Zt=0,Me=I.length;Zt<Me;Zt++){let ce=I[Zt],{object:ae,geometry:Be,material:Et,group:qe}=ce;if(Et.side===cn&&ae.layers.test(O.layers)){let te=Et.side;Et.side=Fe,Et.needsUpdate=!0,Lc(ae,$,O,Be,Et,qe),Et.side=te,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(ht.updateMultisampleRenderTarget(gt),ht.updateRenderTargetMipmap(gt))}R.setRenderTarget(_t,St,Nt),R.setClearColor(tt,mt),Jt!==void 0&&(O.viewport=Jt),R.toneMapping=zt}function Rr(v,I,$){let O=I.isScene===!0?I.overrideMaterial:null;for(let V=0,gt=v.length;V<gt;V++){let At=v[V],{object:_t,geometry:St,group:Nt}=At,zt=At.material;zt.allowOverride===!0&&O!==null&&(zt=O),_t.layers.test($.layers)&&Lc(_t,I,$,St,zt,Nt)}}function Lc(v,I,$,O,V,gt){Y!==null&&V.isNodeMaterial&&Y.setObject(v,V),v.onBeforeRender(R,I,$,O,V,gt),v.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(R,I,$,O,v,gt),V.transparent===!0&&V.side===cn&&V.forceSinglePass===!1?(V.side=Fe,V.needsUpdate=!0,R.renderBufferDirect($,I,O,V,v,gt),V.side=bi,V.needsUpdate=!0,R.renderBufferDirect($,I,O,V,v,gt),V.side=cn):R.renderBufferDirect($,I,O,V,v,gt),v.onAfterRender(R,I,$,O,V,gt)}function Ac(v){let I=0;for(let $ of v)$.texture!==null&&I++;return I}function bs(v,I,$){I.isScene!==!0&&(I=Oe);let O=rt.get(v),V=w.state.lights,gt=w.state.shadowsArray,At=V.state.version,_t=Z.getParameters(v,V.state,gt,I,$,w.state.lightProbeGridArray),St=Z.getProgramCacheKey(_t),Nt=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let zt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=S.get(v.envMap||O.environment,zt),O.envMapRotation=O.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Nt===void 0&&(v.addEventListener("dispose",Ht),Nt=new Map,O.programs=Nt,O.programVariants=new Map);let Jt=Nt.get(St);if(Jt!==void 0){if(O.currentProgram===Jt&&O.lightsStateVersion===At)return Rc(v,_t),Jt}else _t.uniforms=Z.getUniforms(v),Y!==null&&v.isNodeMaterial&&Y.build(v,$,_t),v.onBeforeCompile(_t,R),Jt=Z.acquireProgram(_t,St),Nt.set(St,Jt),O.uniforms=_t.uniforms;let Rt=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Rt.clippingPlanes=H.uniform),Rc(v,_t),O.needsLights=rd(v),O.lightsStateVersion=At,O.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.sunLights.value=V.state.sun,Rt.sunLightShadows.value=V.state.sunShadow,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.sunShadowMatrix.value=V.state.sunShadowMatrix,Rt.sunShadowCascade.value=V.state.sunShadowCascade,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),O.numLightProbeGrids=Ac(w.state.lightProbeGridArray),O.currentProgram=Jt,O.uniformsList=null,Jt}function nd(v,I,$,O,V){let gt=rt.get(v),At=gt.currentProgram.id+","+O+","+V,_t=gt.programVariants.get(At);return _t===void 0?(_t=bs(v,I,$),gt.programVariants.set(At,_t)):(gt.currentProgram=_t,gt.uniformsList=null,gt.outputColorSpace=O,gt.toneMapping=V),_t}function Ec(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ms.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Rc(v,I){let $=rt.get(v);$.outputColorSpace=I.outputColorSpace,$.batching=I.batching,$.batchingColor=I.batchingColor,$.instancing=I.instancing,$.instancingColor=I.instancingColor,$.instancingMorph=I.instancingMorph,$.skinning=I.skinning,$.morphTargets=I.morphTargets,$.morphNormals=I.morphNormals,$.morphColors=I.morphColors,$.morphTargetsCount=I.morphTargetsCount,$.numClippingPlanes=I.numClippingPlanes,$.numIntersection=I.numClipIntersection,$.vertexAlphas=I.vertexAlphas,$.vertexTangents=I.vertexTangents,$.toneMapping=I.toneMapping}function id(v,I,$,O,V){I.isScene!==!0&&(I=Oe),ht.resetTextureUnits();let gt=I.fog,At=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,_t=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Kt.workingColorSpace,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Nt=S.get(O.envMap||At,St),zt=O.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Jt=!!$.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Rt=!!$.morphAttributes.position,Zt=!!$.morphAttributes.normal,Me=!!$.morphAttributes.color,ce=Wn;O.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ce=R.toneMapping);let ae=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Be=ae!==void 0?ae.length:0,Et=rt.get(O),qe=w.state.lights;if(se===!0&&(De===!0||v!==j)){let de=v===j&&O.id===J;H.setState(O,v,de)}let te=!1,Ei=!1;O.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==qe.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==Nt||O.fog===!0&&Et.fog!==gt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==H.numPlanes||Et.numIntersection!==H.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==Jt||Et.morphTargets!==Rt||Et.morphNormals!==Zt||Et.morphColors!==Me||Et.morphTargetsCount!==Be||Et.numLightProbeGrids!==Ac(w.state.lightProbeGridArray)?te=!0:(Et.outputColorSpace!==_t||Et.toneMapping!==ce)&&(Ei=!0):(te=!0,Et.__version=O.version);let ke=Et.currentProgram;(te===!0||Ei===!0)&&(ke=Ei===!0?nd(O,I,V,_t,ce):bs(O,I,V),Y&&O.isNodeMaterial&&Y.onUpdateProgram(O,ke,Et));let Cr=!1,hi=!1,Ri=!1,Qt=ke.getUniforms(),Ce=Et.uniforms;if(K.useProgram(ke.program)&&(Cr=!0,hi=!0,Ri=!0),O.id!==J&&(J=O.id,hi=!0),Cr||j!==v){K.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Qt.setValue(N,"projectionMatrix",v.projectionMatrix),Qt.setValue(N,"viewMatrix",v.matrixWorldInverse);let Le=Qt.map.cameraPosition;Le!==void 0&&Le.setValue(N,Xe.setFromMatrixPosition(v.matrixWorld)),ut.logarithmicDepthBuffer&&Qt.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Qt.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,hi=!0,Ri=!0)}if(Et.needsLights&&(qe.state.sunShadowMap.length>0&&Qt.setValue(N,"sunShadowMap",qe.state.sunShadowMap,ht),qe.state.directionalShadowMap.length>0&&Qt.setValue(N,"directionalShadowMap",qe.state.directionalShadowMap,ht),qe.state.spotShadowMap.length>0&&Qt.setValue(N,"spotShadowMap",qe.state.spotShadowMap,ht),qe.state.pointShadowMap.length>0&&Qt.setValue(N,"pointShadowMap",qe.state.pointShadowMap,ht)),V.isSkinnedMesh){Qt.setOptional(N,V,"bindMatrix"),Qt.setOptional(N,V,"bindMatrixInverse");let de=V.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Qt.setValue(N,"boneTexture",de.boneTexture,ht))}V.isBatchedMesh&&(Qt.setOptional(N,V,"batchingTexture"),Qt.setValue(N,"batchingTexture",V._matricesTexture,ht),Qt.setOptional(N,V,"batchingIdTexture"),Qt.setValue(N,"batchingIdTexture",V._indirectTexture,ht),Qt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Qt.setValue(N,"batchingColorTexture",V._colorsTexture,ht));let Tn=$.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&E.update(V,$,ke),(hi||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,Qt.setValue(N,"receiveShadow",V.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Ce.envMapIntensity.value=I.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=jg()),hi){if(Qt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&sd(Ce,Ri),gt&&O.fog===!0&&lt.refreshFogUniforms(Ce,gt),lt.refreshMaterialUniforms(Ce,O,xt,It,w.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let de=T,Le=0;for(let Nn of w.state.lightProbeGridArray)Nn.texture!==null&&(de.textures[Le]=Nn.texture,de.min[Le]=Nn.boundingBox.min,de.max[Le]=Nn.boundingBox.max,de.resolution[Le]=Nn.resolution,de.intensity[Le]=Nn.intensity,Le++);for(let Nn in de)de[Nn].length=Le;Ce.probesSH.value=de.textures,Ce.probesMin.value=de.min,Ce.probesMax.value=de.max,Ce.probesResolution.value=de.resolution,Ce.probesIntensity.value=de.intensity}ms.upload(N,Ec(Et),Ce,ht)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ms.upload(N,Ec(Et),Ce,ht),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Qt.setValue(N,"center",V.center),Qt.setValue(N,"modelViewMatrix",V.modelViewMatrix),Qt.setValue(N,"normalMatrix",V.normalMatrix),Qt.setValue(N,"modelMatrix",V.matrixWorld),O.uniformsGroups!==void 0){let de=O.uniformsGroups;for(let Le=0,Nn=de.length;Le<Nn;Le++){let Ic=de[Le];pt.update(Ic,ke),pt.bind(Ic,ke)}}return ke}function sd(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function rd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(v,I,$){let O=rt.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),rt.get(v.texture).__webglTexture=I,rt.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:$,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let $=rt.get(v);$.__webglFramebuffer=I,$.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,$=0){it=v,et=I,z=$;let O=null,V=!1,gt=!1;if(v){let _t=rt.get(v);if(_t.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(N.FRAMEBUFFER,_t.__webglFramebuffer),yt.copy(v.viewport),bt.copy(v.scissor),Wt=v.scissorTest,K.viewport(yt),K.scissor(bt),K.setScissorTest(Wt),J=-1;return}else if(_t.__webglFramebuffer===void 0)ht.setupRenderTarget(v);else if(_t.__hasExternalTextures)ht.rebindTextures(v,rt.get(v.texture).__webglTexture,rt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let zt=v.depthTexture;if(_t.__boundDepthTexture!==zt){if(zt!==null&&rt.has(zt)&&(v.width!==zt.image.width||v.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(v)}}let St=v.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Nt=rt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?O=Nt[I][$]:O=Nt[I],V=!0):v.samples>0&&ht.useMultisampledRTT(v)===!1?O=rt.get(v).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[$]:O=Nt,yt.copy(v.viewport),bt.copy(v.scissor),Wt=v.scissorTest}else yt.copy(Pt).multiplyScalar(xt).round(),bt.copy(ee).multiplyScalar(xt).round(),Wt=ie;if($!==0&&(O=C),K.bindFramebuffer(N.FRAMEBUFFER,O)&&K.drawBuffers(v,O),K.viewport(yt),K.scissor(bt),K.setScissorTest(Wt),V){let _t=rt.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,_t.__webglTexture,$)}else if(gt){let _t=I;for(let St=0;St<v.textures.length;St++){let Nt=rt.get(v.textures[St]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+St,Nt.__webglTexture,$,_t)}}else if(v!==null&&$!==0){let _t=rt.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_t.__webglTexture,$)}J=-1};function Cc(v){let I=rt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=ut.textureFormatReadable(v.format),I.__typeReadable=ut.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,$,O,V,gt,At,_t=0){if(!(v&&v.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St){let Nt=K.getBoundFramebuffer(N.READ_FRAMEBUFFER);K.bindFramebuffer(N.READ_FRAMEBUFFER,St);try{let zt=v.textures[_t],Jt=zt.format,Rt=zt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t);let Zt=Cc(zt);if(Zt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-O&&$>=0&&$<=v.height-V&&N.readPixels(I,$,O,V,ct.convert(Jt),ct.convert(Rt),gt)}finally{K.bindFramebuffer(N.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(v,I,$,O,V,gt,At,_t=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St)if(I>=0&&I<=v.width-O&&$>=0&&$<=v.height-V){let Nt=K.getBoundFramebuffer(N.READ_FRAMEBUFFER);K.bindFramebuffer(N.READ_FRAMEBUFFER,St);let zt=v.textures[_t],Jt=zt.format,Rt=zt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t);let Zt=Cc(zt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Me),N.bufferData(N.PIXEL_PACK_BUFFER,gt.byteLength,N.STREAM_READ),N.readPixels(I,$,O,V,ct.convert(Jt),ct.convert(Rt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(N.READ_FRAMEBUFFER,Nt);let ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wh(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Me),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,gt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Me),N.deleteSync(ce),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,$=0){let O=Math.pow(2,-$),V=Math.floor(v.image.width*O),gt=Math.floor(v.image.height*O),At=I!==null?I.x:0,_t=I!==null?I.y:0;ht.setTexture2D(v,0),K.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,At,_t,V,gt),K.unbindTexture()},this.copyTextureToTexture=function(v,I,$=null,O=null,V=0,gt=0){let At,_t,St,Nt,zt,Jt,Rt,Zt,Me,ce=v.isCompressedTexture?v.mipmaps[gt]:v.image;if($!==null)At=$.max.x-$.min.x,_t=$.max.y-$.min.y,St=$.isBox3?$.max.z-$.min.z:1,Nt=$.min.x,zt=$.min.y,Jt=$.isBox3?$.min.z:0;else{let Qt=Math.pow(2,-V);At=Math.floor(v.width*Qt),_t=Math.floor(v.height*Qt),v.isDataArrayTexture?St=ce.depth:v.isData3DTexture?St=Math.floor(ce.depth*Qt):St=1,Nt=0,zt=0,Jt=0}O!==null?(Rt=O.x,Zt=O.y,Me=O.z):(Rt=0,Zt=0,Me=0);let ae=ct.convert(I.format),Be=ct.convert(I.type),Et;I.isData3DTexture?(ht.setTexture3D(I,0),Et=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ht.setTexture2DArray(I,0),Et=N.TEXTURE_2D_ARRAY):(ht.setTexture2D(I,0),Et=N.TEXTURE_2D),K.activeTexture(N.TEXTURE0),K.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),K.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),K.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let qe=K.getParameter(N.UNPACK_ROW_LENGTH),te=K.getParameter(N.UNPACK_IMAGE_HEIGHT),Ei=K.getParameter(N.UNPACK_SKIP_PIXELS),ke=K.getParameter(N.UNPACK_SKIP_ROWS),Cr=K.getParameter(N.UNPACK_SKIP_IMAGES);K.pixelStorei(N.UNPACK_ROW_LENGTH,ce.width),K.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce.height),K.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),K.pixelStorei(N.UNPACK_SKIP_ROWS,zt),K.pixelStorei(N.UNPACK_SKIP_IMAGES,Jt);let hi=v.isDataArrayTexture||v.isData3DTexture,Ri=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Qt=rt.get(v),Ce=rt.get(I),Tn=rt.get(Qt.__renderTarget),de=rt.get(Ce.__renderTarget);K.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Le=0;Le<St;Le++)hi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.get(v).__webglTexture,V,Jt+Le),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.get(I).__webglTexture,gt,Me+Le)),N.blitFramebuffer(Nt,zt,Nt+At,zt+_t,Rt,Zt,Rt+At,Zt+_t,N.DEPTH_BUFFER_BIT,N.NEAREST);K.bindFramebuffer(N.READ_FRAMEBUFFER,null),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||rt.has(v)){let Qt=rt.get(v),Ce=rt.get(I);K.bindFramebuffer(N.READ_FRAMEBUFFER,k),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let Tn=0;Tn<St;Tn++)hi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,V,Jt+Tn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,V),Ri?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,gt,Me+Tn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,gt),V!==0?N.blitFramebuffer(Nt,zt,Nt+At,zt+_t,Rt,Zt,Rt+At,Zt+_t,N.COLOR_BUFFER_BIT,N.NEAREST):Ri?N.copyTexSubImage3D(Et,gt,Rt,Zt,Me+Tn,Nt,zt,At,_t):N.copyTexSubImage2D(Et,gt,Rt,Zt,Nt,zt,At,_t);K.bindFramebuffer(N.READ_FRAMEBUFFER,null),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ri?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Et,gt,Rt,Zt,Me,At,_t,St,ae,Be,ce.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,gt,Rt,Zt,Me,ce.width,ce.height,St,ae,ce.data):N.texSubImage3D(Et,gt,Rt,Zt,Me,At,_t,St,ae,Be,ce):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,gt,Rt,Zt,At,_t,ae,Be,ce.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,gt,Rt,Zt,ce.width,ce.height,ae,ce.data):N.texSubImage2D(N.TEXTURE_2D,gt,Rt,Zt,At,_t,ae,Be,ce);K.pixelStorei(N.UNPACK_ROW_LENGTH,qe),K.pixelStorei(N.UNPACK_IMAGE_HEIGHT,te),K.pixelStorei(N.UNPACK_SKIP_PIXELS,Ei),K.pixelStorei(N.UNPACK_SKIP_ROWS,ke),K.pixelStorei(N.UNPACK_SKIP_IMAGES,Cr),gt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Et),K.unbindTexture()},this.initRenderTarget=function(v){rt.get(v).__webglFramebuffer===void 0&&ht.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ht.setTextureCube(v,0):v.isData3DTexture?ht.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ht.setTexture2DArray(v,0):ht.setTexture2D(v,0),K.unbindTexture()},this.resetState=function(){et=0,z=0,it=null,K.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Bo=class extends Fi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new vi;t.deleteAttribute("uv");let e=new Oi({side:Fe}),n=new Oi,s=new rr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ws(t,n,6),o=new Ye;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new pe(t,vs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new pe(t,vs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new pe(t,vs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new pe(t,vs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new pe(t,vs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new pe(t,vs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function vs(i){return new tr({color:0,emissive:16777215,emissiveIntensity:i})}var _c=[22,-122,1238],Sr=36,yn=(i,t,e)=>new U((i-_c[0])/Sr,(e-_c[2])/Sr,-(t-_c[1])/Sr),ue={sa:[-21,-122,1281],av:[13,-110,1226],his:[20,-119,1226],bra:[29,-131,1220],bla:[30,-125,1219],rapex:[50,-161,1196],lapex:[68,-152,1200],lfa:[52,-150,1222],lfp:[58,-122,1205]},e_=[["l",38,-134,1217,0],["l",62,-150,1207,14],["l",55,-150,1232,20],["l",64,-112,1208,22],["l",70,-122,1222,30],["l",48,-98,1222,42],["r",42,-160,1199,16],["r",14,-164,1207,24],["r",-4,-148,1214,34],["r",22,-160,1240,46]],Eu={wall:"#a8322f",aorta:"#c2493f",cava:"#4c5f9e",pa:"#5b6fb0",pv:"#b4505c",rca:"#e3261f",rm:"#e3261f",pda:"#e3261f",lm:"#e3261f",lad:"#e3261f",lcx:"#e3261f",vein:"#41549a",valve:"#ecd9c4",pap:"#b9423c"};var n_={out:[["Aorta",12,-120,1318],["Superior vena cava",-16,-120,1306],["Pulmonary artery",36,-140,1288],["Right atrium",-27,-128,1255],["Left atrium",44,-84,1262],["Right ventricle",14,-172,1222],["Left ventricle",74,-140,1222],["Apex",74,-158,1192]],ves:[["Right coronary artery",-19,-141,1236],["Left anterior descending",46,-161,1236],["Circumflex",66,-112,1246],["Marginal branch",8,-176,1200],["Posterior descending",28,-126,1187],["Left main",29,-121,1268]],cut:[["Right atrium",-14,-118,1244],["Left atrium",34,-96,1252],["Right ventricle",18,-150,1222],["Left ventricle",52,-124,1222],["Septum",38,-138,1216],["Mitral valve",42,-108,1226],["Tricuspid valve",4,-128,1222]],wire:[["Sinus node",...ue.sa],["AV node",...ue.av],["Bundle of His",...ue.his],["Right bundle",42,-150,1206],["Left bundle",46,-134,1212],["Purkinje fibres",70,-120,1224]]},Ru=(i,t,e)=>i+(t-i)*e,Mn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));function Cu(){let i=document.createElement("canvas");i.className="heart",i.setAttribute("role","img"),i.setAttribute("aria-label","3D human heart that beats in time with the ECG. Drag to turn it."),i.tabIndex=0;let t=new Uo({canvas:i,antialias:!0,alpha:!0});t.toneMapping=lr,t.toneMappingExposure=1.12,t.localClippingEnabled=!0;let e=new Fi,n=new Ge(26,1,.1,60),s=new gs(t);e.environment=s.fromScene(new Bo,.04).texture,e.environmentIntensity=.55;let r=new hs("#fff3ea",2.3),a=new hs("#ffc9d6",1.1);r.position.set(-3,5,6),a.position.set(5,1,-4),e.add(r,a);let o=new On;e.add(o);let l={uV:{value:0},uA:{value:0},uT:{value:-999},uGlow:{value:0},uFade:{value:1},uMap:{value:0}},c=new an(new U(.25,-.12,-1).normalize(),.05),h=yn(24,-116,1228),u=yn(74,-162,1190),d=u.clone().sub(h).normalize(),f=`uniform float uV,uA;vec3 beat(vec3 p){vec3 o=vec3(${h.toArray().map(B=>B.toFixed(4))}),a=vec3(${d.toArray().map(B=>B.toFixed(4))});float d=dot(p-o,a);vec3 r=p-o-a*d;float v=smoothstep(-.28,.5,d),t=smoothstep(.1,-.45,d)*smoothstep(-2.,-1.,d);p-=r*uV*.15*v;p-=a*uV*.12*smoothstep(1.2,-.1,d)*smoothstep(-1.5,-.2,d);p-=r*uA*.085*t;return p;}`,p=[],y=(B,ut)=>{let K=B==="wall",Tt=new js({color:K?"#fff":ut,vertexColors:K,roughness:K?.46:.36,clearcoat:.35,clearcoatRoughness:.35,side:cn,transparent:!0});return Tt.userData.k=B,Tt.onBeforeCompile=rt=>{Object.assign(rt.uniforms,l),rt.vertexShader=rt.vertexShader.replace("#include <common>",`#include <common>
attribute float aT;varying float vT;varying vec3 vP;${f}`).replace("#include <begin_vertex>","vec3 transformed=beat(position);vT=aT;vP=position;"),rt.fragmentShader=rt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uGlow,uFade,uMap;varying float vT;varying vec3 vP;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
${K?"float n1=ns(vP*vec3(9.,26.,9.)+ns(vP*4.)*3.),n2=ns(vP*3.2);diffuseColor.rgb*=.8+.3*n1+.16*n2;":"diffuseColor.rgb*=.9+.2*ns(vP*18.);"}
${K?"if(!gl_FrontFacing)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.06,.06),.55);":""}diffuseColor.a*=uFade;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(K?"roughnessFactor*=.8+.5*n1;":"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${K?"float dt=uT-vT,fr=smoothstep(0.,5.,dt)*(1.-smoothstep(5.,30.,dt)),on=smoothstep(0.,8.,dt)*(1.-smoothstep(190.,330.,dt));totalEmissiveRadiance+=uGlow*(vec3(1.,.72,.08)*fr*1.15+vec3(.55,.2,.02)*on*.42);diffuseColor.a=max(diffuseColor.a,uGlow*max(fr*.9,on*.55));if(uMap>.5&&vT>=0.&&vT<900.){float q=clamp(vT/uMap,0.,1.);vec3 c=mix(vec3(1.,.72,.02),mix(vec3(.85,.08,.16),vec3(.09,.06,.5),smoothstep(.45,1.,q)),smoothstep(0.,.55,q));float ln=smoothstep(.86,.97,abs(fract(vT/10.)-.5)*2.);diffuseColor.rgb=mix(c,vec3(.12,.02,.1),ln*.6);totalEmissiveRadiance=c*.12;}":""}`)},Tt.customProgramCacheKey=()=>K?"wall":"v",p.push(Tt),Tt},m={},g={},b=[],A=new _i({colorWrite:!1,side:cn});A.onBeforeCompile=B=>{Object.assign(B.uniforms,l),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
`+f).replace("#include <begin_vertex>","vec3 transformed=beat(position);")};let T=!1,L=null,w=null,_=[],M=async()=>{let B=window.__HD||(await import(new URL("heartdata.js?v=f7f5e75e",document.baseURI).href)).default,ut=Uint8Array.from(atob(B),S=>S.charCodeAt(0)),K=new DataView(ut.buffer),Tt=K.getUint32(0,!0),rt=JSON.parse(new TextDecoder().decode(ut.subarray(4,4+Tt))),ht=4+Tt;for(let[S,x,D]of rt){let G=new Int16Array(ut.buffer.slice(ht,ht+x*6));ht+=x*6,ht+=(4-ht%4)%4;let Z=new Uint16Array(ut.buffer.slice(ht,ht+D*6));ht+=D*6,ht+=(4-ht%4)%4;let lt=new Float32Array(x*3);for(let nt=0;nt<lt.length;nt++)lt[nt]=G[nt]/300/Sr;let ot=new xn;ot.setAttribute("position",new He(lt,3)),ot.setIndex(new He(Z,1)),ot.computeVertexNormals(),ot.setAttribute("aT",new He(new Float32Array(x).fill(999),1)),g[S]=ot;let W=new pe(ot,y(S,Eu[S]));m[S]=W,W.frustumCulled=!1,o.add(W);let H=new pe(ot,A);H.renderOrder=-1,H.frustumCulled=!1,H.visible=!1,o.add(H),b.push(H),H.userData.k=S}Y(),z("norm"),T=!0,Xe(mt),_.forEach(S=>S())},P=(B,ut=3)=>{let K=g[B].attributes.position,Tt=[];for(let rt=0;rt<K.count;rt+=ut)Tt.push([K.getX(rt),K.getY(rt),K.getZ(rt)]);return Tt},R=(B,ut,K,Tt)=>{let rt=9;for(let ht of B){let S=(ht[0]-ut)**2+(ht[1]-K)**2+(ht[2]-Tt)**2;S<rt&&(rt=S)}return Math.sqrt(rt)},F=(B,ut,K)=>(B-h.x)*d.x+(ut-h.y)*d.y+(K-h.z)*d.z;function Y(){let B=g.wall.attributes.position,ut=B.count,K=new Float32Array(ut*3),Tt=[...P("rca",5),...P("lad",6),...P("lcx",5),...P("pda",5),...P("rm",6)],rt=P("lad",6),ht=[...P("rca",5),...P("rm",6)],S=P("pda",4),x=P("lcx",4),D=P("vein",9);w=new Float32Array(ut*4);let G=new kt("#a02a26"),Z=new kt("#bd5148"),lt=new kt("#dfae72"),ot=new kt;for(let W=0;W<ut;W++){let H=B.getX(W),nt=B.getY(W),ft=B.getZ(W),E=R(Tt,H,nt,ft),X=R(D,H,nt,ft),at=Mn(F(H,nt,ft)*3+.4),ct=.5+.5*Math.sin(H*21+nt*13)*Math.sin(ft*17+nt*9);ot.copy(Z).lerp(G,at).lerp(lt,Mn((.085+.07*ct-Math.min(E,X*1.2))/.12)*.62),K.set([ot.r,ot.g,ot.b],W*3),w.set([R(rt,H,nt,ft),R(ht,H,nt,ft),R(S,H,nt,ft),R(x,H,nt,ft)],W*4)}L=K,g.wall.setAttribute("color",new He(K.slice(),3))}let C=null,k=(B,ut,K)=>(B-yn(30,-130,1220).x)*.62+(K-yn(30,-130,1220).z)*-.78;function q(B){if(C=B,!T){_.push(()=>q(B));return}let ut=g.wall.attributes.position,K=g.wall.attributes.color,Tt=new kt("#2a0a24"),rt=new kt("#7a1140"),ht=new kt,S=B?{lad:["lad"],plad:["lad"],mlad:["lad"],wrap:["lad"],d1:["lad"],rca:["pda"],prca:["rca","pda"],lcx:["lcx"],lcxi:["lcx","pda"],post:["lcx"],om:["lcx"],lm:["lad","lcx"],ipost:["pda"]}[B]||[]:[],x={mlad:.55,d1:-.2}[B]??-9;for(let G=0;G<ut.count;G++){if(ht.setRGB(L[G*3],L[G*3+1],L[G*3+2]),B){let Z=ut.getX(G),lt=ut.getY(G),ot=ut.getZ(G),W={lad:w[G*4],rca:w[G*4+1],pda:w[G*4+2],lcx:w[G*4+3]};B==="d1"&&(W.lcx+=.2);let H=Math.min(...S.map(X=>W[X]))-(B[0]==="l"&&B[1]==="c"||B==="post"||B==="om"?.3:0),nt=Math.min(...Object.keys(W).filter(X=>!S.includes(X)).map(X=>W[X]+(X==="rca"&&B!=="prca"?.1:0))),ft=F(Z,lt,ot),E=Mn((nt-H)/.14+.35)*Mn((1.05-H)/.25)*Mn(ft*6-.35);x>-9&&B==="mlad"&&(E*=Mn((ft-x)/.15)),B==="d1"&&(E*=Mn((.95-ft)/.2)*Mn((Z-.6)/.2)),B==="post"&&(E*=Mn((-0-ot)/.25+.5)),E=Mn(E),ht.lerp(E<.6?rt:Tt,E*.88)}K.setXYZ(G,ht.r,ht.g,ht.b)}K.needsUpdate=!0;let D={lad:["lad"],plad:["lad"],mlad:["lad"],wrap:["lad"],d1:["lad"],rca:["rca","pda"],prca:["rca","rm","pda"],lcx:["lcx"],lcxi:["lcx"],post:["lcx"],om:["lcx"],lm:["lm","lad","lcx"],ipost:["rca","pda"]}[B]||[];for(let G of["rca","rm","pda","lm","lad","lcx"])m[G].material.color.set(D.includes(G)?"#16060f":Eu[G])}let et=90;function z(B){let ut=g.wall.attributes.position,K=g.wall.attributes.aT,Tt=yn(...ue.sa),rt=.021*Sr/36,ht=e_.map(([G,Z,lt,ot,W])=>({s:G,p:yn(Z,lt,ot),ms:W})),S=ht,x=.0195;B==="rbbb"&&(S=ht.filter(G=>G.s==="l")),B==="lbbb"&&(S=ht.filter(G=>G.s==="r")),B==="pvc"&&(S=[{p:yn(20,-166,1212),ms:0}],x=.0145),B==="wpw"&&(S=[...ht.map(G=>({...G,ms:G.ms+34})),{p:yn(74,-108,1238),ms:0,sl:1}]),B==="lafb"&&(S=ht.filter(G=>!(G.s==="l"&&G.p.y>yn(0,0,1225).y)));let D=0;for(let G=0;G<ut.count;G++){let Z=ut.getX(G),lt=ut.getY(G),ot=ut.getZ(G);if(F(Z,lt,ot)<-.02)K.setX(G,-160+Math.hypot(Z-Tt.x,lt-Tt.y,ot-Tt.z)/.0295);else{let H=999;for(let nt of S){let ft=nt.ms+Math.hypot(Z-nt.p.x,lt-nt.p.y,ot-nt.p.z)/(nt.sl?.014:x);ft<H&&(H=ft)}K.setX(G,H),H>D&&(D=H)}}K.needsUpdate=!0,et=D}let it=new On;o.add(it);let J={},j=(B,ut,K)=>{let Tt=J[B]??=new _i({color:"#fff",transparent:!0,depthTest:!1,toneMapped:!1}),rt=new pe(new Qs(new cs(ut.map(ht=>yn(...ht))),40,K,10),Tt);rt.renderOrder=9,it.add(rt)},yt=(B,ut,K)=>{let Tt=J[B]??=new _i({color:"#fff",transparent:!0,depthTest:!1,toneMapped:!1}),rt=new pe(new Ks(K,20,16),Tt);rt.position.copy(yn(...ut)),rt.renderOrder=10,it.add(rt)};yt("sa",ue.sa,.085),j("at",[ue.sa,[-12,-132,1262],[0,-122,1240],ue.av],.022),j("at",[ue.sa,[-14,-108,1262],[2,-102,1240],ue.av],.022),j("at",[ue.sa,[2,-112,1272],[26,-102,1266],[48,-92,1254]],.022),yt("av",ue.av,.09),j("his",[ue.av,ue.his,[27,-126,1222]],.036),j("rb",[[27,-126,1222],ue.bra,[40,-146,1210],ue.rapex],.03),j("lb",[[27,-126,1222],ue.bla,[36,-130,1215]],.034),j("lb",[[36,-130,1215],[46,-142,1222],ue.lfa,[62,-146,1218]],.028),j("lb",[[36,-130,1215],[46,-128,1208],ue.lfp,[66,-116,1210]],.028),j("lb",[[36,-130,1215],[52,-144,1206],ue.lapex],.024);for(let B of[[ue.rapex,[36,-168,1198],[16,-168,1204]],[ue.rapex,[30,-166,1206],[4,-160,1216]],[[40,-146,1210],[26,-160,1222],[18,-164,1236]],[ue.rapex,[58,-164,1194],[64,-162,1196]]])j("pkr",B,.017);for(let B of[[ue.lapex,[74,-146,1208],[74,-134,1220]],[ue.lapex,[70,-158,1196],[60,-160,1196]],[ue.lfa,[60,-144,1232],[64,-132,1240]],[[62,-146,1218],[70,-138,1224],[72,-126,1230]],[ue.lfp,[62,-108,1212],[56,-98,1222]],[[66,-116,1210],[72,-114,1220],[68,-104,1232]]])j("pkl",B,.017);let bt=document.createElement("div");bt.className="hlab",bt.setAttribute("aria-hidden","true");let Wt=[];function tt(B){bt.innerHTML="<svg></svg>",Wt=(n_[B]||[]).map(([ut,K,Tt,rt])=>{let ht=document.createElement("span");return ht.textContent=ut,bt.append(ht),{e:ht,p:yn(K,Tt,rt)}})}let mt="face",wt=0,It=0,xt=0,Ft=0,oe=1,Pt=null,ee=0,ie=null,Xt=0,Se="norm",se=1,De=1,le={front:[0,0],left:[-1.15,.05],right:[1.15,.05],back:[Math.PI,0],below:[-.25,-1.2],lao:[-.65,.12]};i.onpointerdown=B=>{Pt=[B.clientX,B.clientY],oe=0,i.setPointerCapture(B.pointerId)},i.onpointermove=B=>{Pt&&(xt=wt+=(B.clientX-Pt[0])*.009,Ft=It=Mn(It+(B.clientY-Pt[1])*.008,-1.4,1.4),Pt=[B.clientX,B.clientY])},i.onpointerup=i.onpointercancel=()=>Pt=null,i.onkeydown=B=>{let ut={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[B.key];ut&&(B.preventDefault(),oe=0,xt+=ut[0],Ft=Mn(Ft+ut[1],-1.4,1.4))};function Xe(B){mt=B,it.visible=B==="wires"||B==="cut"&&xe.wire;let ut=B==="wires"?.34:1;l.uFade.value=Xt?.86:ut,i.parentNode&&i.parentNode.classList.toggle("dark",B==="wires");for(let K of p){let Tt=K.userData.k==="wall";K.depthWrite=!0,K.clippingPlanes=B==="cut"?[c]:null,K.transparent=ut<1,K.needsUpdate=!0,K.visible=!0}if(T){for(let Tt of["rca","rm","pda","lm","lad","lcx","vein"])m[Tt].visible=B!=="wires"&&B!=="cut";m.vein.visible=m.vein.visible&&B!=="vessels";for(let Tt of["valve","pap"])m[Tt].visible=B==="cut";let K=1;for(let Tt of["aorta","pa","pv","cava"])m[Tt].visible=!0;for(let Tt of b)Tt.visible=ut<1&&m[Tt.userData.k].visible}B!=="vessels"&&C&&q(null)}let be=(B,ut)=>B<0||B>ut?0:Math.sin(B/ut*Math.PI),Oe=B=>B<0?0:B<.12?B/.12:B<.3?1:Math.max(0,1-(B-.3)/.14),xe={el:i,over:bt,mood:"",wire:!1,mode:Xe,block:q,ready:B=>T?B():_.push(B),view(B){let ut=le[B];oe=0,xt=ut[0],Ft=ut[1]},spin(B){oe=B},label(B){ie=B,tt(B)},scenario(B){Se=B,xe.ready(()=>z(B))},map(B){Xt=B,Xe(mt)},get end(){return et},size(){let B=i.clientWidth,ut=i.clientHeight;!B||!ut||(se=B,De=ut,t.setPixelRatio(Math.min(2,devicePixelRatio)),t.setSize(B,ut,!1),n.aspect=B/ut,n.position.set(.1,.26,(ie?11:11.6)*Math.max(1,(ie&&B>380?1.28:.84)/n.aspect)),n.lookAt(.1,.26,0),n.updateProjectionMatrix())},draw(B,ut,K,Tt,rt){let ht=null,S=null;if(B&&B.p){for(let nt of B.p)nt.t<=ut&&(ht=nt);for(let nt of B.q)nt.t<=ut&&(S=nt)}let x=ht?ut-ht.t:9,D=S?ut-S.t:9,G=B&&B.chaos,Z=B&&B.quiver,lt=rt!=null?Oe((rt-45)/1e3):G?.1+.07*Math.sin(K*39)+.05*Math.sin(K*57):Oe(D-.045),ot=rt!=null?xe.own?0:be((rt+(xe.pr||160)-50)/1e3,.2):Z?.15+.12*Math.sin(K*43):be(x-.05,.2);l.uV.value=lt,l.uA.value=ot;let W=S&&B.q.indexOf(S)>=0?B.q.find(nt=>nt.t>ut):null,H=rt??(W&&W.t-ut<.17&&!(D<.33)?-(W.t-ut)*1e3:D*1e3);if(l.uT.value=G||B&&B.flat?-999:H,l.uGlow.value=(mt==="wires"||xe.glow)&&!Xt?1:0,l.uMap.value=Xt?et:0,oe&&!Tt&&(xt=-.18+.22*Math.sin(K*.45)),wt=Ru(wt,xt,Tt?1:.14),It=Ru(It,Ft,Tt?1:.14),o.rotation.set(It,wt,0,"XYZ"),it.visible){let nt="#ffe04a",ft="#ffffff",E="#ff3d5a",X=(ve,Je,Er=nt)=>{J[ve].color.set(Je>.03?Er:ft),J[ve].opacity=.5+.5*Math.min(1,Je)},at=rt!=null?(xe.pr||160)/1e3:.16,ct=!1;rt==null&&ht&&(ct=ht.q==null,at=ct?.16:B.q[ht.q]?B.q[ht.q].t-ht.t:.16);let dt=rt!=null?xe.own?-1:(rt+(xe.pr||160))/1e3:x,pt=rt!=null?rt/1e3:D,Dt=rt!=null?xe.own===2:S&&(S.k==="v"||B.p&&!B.p.length&&!Z);X("sa",dt>=0&&dt<.06?1:0),X("at",Z?.5+.5*Math.sin(K*30):dt>.01&&dt<.09?1:0),X("av",dt>.05&&dt<(ct?.45:Math.max(.1,at-.03))?1:0,ct&&dt>.14?E:nt);let st=Dt?-1:pt;X("his",st>-.05&&st<0?1:0);let Gt=Se==="rbbb"||S&&S.k==="r",Lt=Se==="lbbb"||S&&S.k==="l";X("rb",Gt||st>-.02&&st<.03?1:0,Gt?E:nt),X("lb",Lt||st>-.02&&st<.03?1:0,Lt?E:nt);let vt=pt>=.005&&pt<.075?1:0,Ht=pt>.05&&pt<.13?1:0;X("pkr",Gt?Ht:vt,Dt?E:nt),X("pkl",Lt?Ht:vt,Dt?E:nt)}t.render(e,n),ie&&Wt.length&&Ze()}},Ue=new U,N=new U;function Ze(){let B=bt.firstChild,ut=[],K=[];for(let rt of Wt){Ue.copy(rt.p).applyMatrix4(o.matrixWorld);let ht=Ue.z<-.35&&mt==="face"||mt==="vessels"&&Ue.z<-.55;N.copy(Ue).project(n),rt.x=(N.x+1)/2*se,rt.y=(1-N.y)/2*De,rt.e.hidden=ht,ht||(rt.x<se/2?ut:K).push(rt)}let Tt="";for(let[rt,ht]of[[ut,0],[K,1]]){rt.sort((D,G)=>D.y-G.y);let S=14,x=rt.length*25;rt.forEach((D,G)=>{let Z=De-12-(rt.length-1-G)*25;D.ly=Math.min(Z,Math.max(S,D.y)),S=D.ly+25}),rt.forEach(D=>{let G=D.e.offsetWidth,Z=ht?se-G:0;D.e.style.transform=`translate(${Z}px,${D.ly-12}px)`,Tt+=`<path d="M${ht?Z-3:G+3} ${D.ly}L${D.x} ${D.y}"/><circle cx="${D.x}" cy="${D.y}" r="3.500"/>`})}B.innerHTML=Tt,B.setAttribute("viewBox",`0 0 ${se} ${De}`)}return M().catch(B=>{console.warn("heart",B),i.classList.add("nohrt")}),xe}var ko=[{id:"c1",t:"Pain since breakfast",who:"58-year-old man. Chest pain and sweating for one hour.",vit:["BP 105/65","Pulse 66","SpO\u2082 96%"],ecg:"inf",steps:[{q:"What does the ECG show?",a:["Inferior STEMI","Anterior STEMI","Pericarditis","Normal ECG"],why:"ST is up in II, III and aVF, and down in aVL. The mirror image makes a heart attack much more likely than pericarditis."},{q:"Which extra leads do you want now?",a:["Right-sided leads, such as V4R","None","Leads on the legs","Only V6 again"],why:"The right coronary artery often feeds the right ventricle too. If V4R shows ST elevation, be careful with nitrates, because the pressure can fall."},{q:"What does he need most?",a:["Opening the artery: emergency PCI","A troponin result first","Rest and another ECG tomorrow","Antibiotics"],why:"STEMI is treated on the ECG and the story. Do not wait for troponin. The goal is 90 minutes or less from first medical contact to opening the artery."}]},{id:"c2",t:"A sudden race",who:"27-year-old woman. Her heart started racing 20 minutes ago, all at once.",lock:1},{id:"c3",t:"The man on the floor",who:"63-year-old man. He collapsed on the ward. No pulse, not breathing.",lock:1},{id:"c4",t:"Tired for a week",who:"72-year-old woman with high blood pressure. Palpitations and tiredness for a week.",lock:1},{id:"c5",t:"Fainting at home",who:"78-year-old man. He fainted twice today and is now confused.",lock:1},{id:"c6",t:"A missed dialysis",who:"49-year-old woman on dialysis. She missed two sessions and feels weak.",lock:1},{id:"c7",t:"Awake, but only just",who:"66-year-old man with an old heart attack. Pale and hard to wake, but he has a pulse.",lock:1},{id:"c8",t:"The normal one",who:"54-year-old woman. Chest pressure for 40 minutes, now a little better. She smokes.",lock:1}],Iu=[["AHA 2025: adult bradycardia","https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Bradycardia-250514.pdf?sc_lang=en"],["AHA 2025: fast rhythm with a pulse","https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Tachycardia-250514.pdf?sc_lang=en"],["AHA 2025: cardiac arrest","https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-CA-250527.pdf?sc_lang=en"],["Fifth Universal Definition of MI, 2026","https://www.ahajournals.org/doi/10.1161/CIR.0000000000001477"],["ACC/AHA 2025: acute coronary syndromes","https://pubmed.ncbi.nlm.nih.gov/40014670/"],["ESC 2024: atrial fibrillation","https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/09/17/04/05/2024-ESC-guidelines-for-AF-esc-2024"],["UK Kidney Association: high potassium","https://www.ukkidney.org/sites/default/files/APPENDIX%206%20-%20HYPERKALAEMIA%20ALGORITHM%20-%20HOSPITAL%20-%20REVISED%20-%20JULY%202022%20-%20V2.pdf"],["MSD Manual: normal ECG values","https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiovascular-tests-and-procedures/electrocardiography-ecg"],["LITFL: swapped limb cables","https://litfl.com/ecg-limb-lead-reversal-ecg-library/"],["LITFL: inferior STEMI and the culprit artery","https://litfl.com/inferior-stemi-ecg-library"],["Cleveland Clinic Journal: causes of ST elevation","https://www.ccjm.org/content/82/6/373.full.pdf"],["AHA, ACCF and HRS 2009: conduction disturbances","https://hrsonline.org/documents/interpretation-electrocardiogram-part-iii-intraventricular-conduction-disturbancespdf/download"],["ACC 2022: STEMI equivalents, summary","https://www.emdocs.net/ecg-pointers-stemi-equivalents-from-the-american-college-of-cardiology/"],["Brugada and early repolarisation, review","https://pmc.ncbi.nlm.nih.gov/articles/PMC5016597/"],["Klabunde: how the signal spreads","https://cvphysiology.com/arrhythmias/a003"],["GE HealthCare: electrode places and colours","https://clinicalview.gehealthcare.com/poster/diagnostic-ecg-lead-placement"],["ACC/AHA 2023: AF with WPW","https://eguideline.guidelinecentral.com/i/387793/114"]];var Yn=[{id:"signal",g:"Foundations",t:"How the heart makes a signal",s:"The wiring, on a real heart",w:"signal",in:"Five stations switch on in order. Watch the light move, then block a station and see what happens to the ECG.",parts:[["The route, step by step",'<div class="tw"><table class="tb"><thead><tr><th scope="col">Station</th><th scope="col">Where</th><th scope="col">Own speed, beats a minute</th><th scope="col">What it does</th></tr></thead><tbody><tr><th scope="row">Sinus node</th><td>Top of the right atrium, beside the superior vena cava</td><td>60 to 100</td><td>Starts every normal beat. Too small to see on the ECG.</td></tr><tr><th scope="row">Atria</th><td>Both upper chambers</td><td></td><td>Fill the ventricles with the last part of the blood. This is the P wave.</td></tr><tr><th scope="row">AV node</th><td>Floor of the right atrium</td><td>40 to 60</td><td>Makes the signal wait about a tenth of a second. The flat line after P.</td></tr><tr><th scope="row">Bundle of His, left and right bundles</th><td>Through the septum</td><td></td><td>The only normal cable between atria and ventricles.</td></tr><tr><th scope="row">Purkinje fibres</th><td>Inner layer of the ventricles</td><td>20 to 40</td><td>Spread the signal so fast that both ventricles squeeze together. This is why a normal QRS is narrow.</td></tr></tbody></table></div>'],["Why the AV node must be slow","<p>The signal crosses the atria at about 1 metre a second and the Purkinje fibres at 2 to 4 metres a second. In the AV node it crawls at about 0.05 metres a second. That short wait lets the atria finish squeezing before the ventricles start. It also protects the ventricles: in atrial fibrillation the node blocks most of the hundreds of signals.</p>"],["The backup rule","<p>The fastest clock is the boss. If the sinus node stops, the junction takes over at 40 to 60. If that fails too, the ventricles try at 20 to 40. So a slow, wide rhythm is not only a problem. It is the last thing keeping the patient alive.</p>"]],key:["Sinus node, atria, AV node, His, bundles, Purkinje","A narrow QRS means the signal used the fast cables","The lower the backup, the slower and wider it is"],trap:"The ECG shows electricity, not pumping. A perfect ECG with no pulse is a cardiac arrest.",qs:[["Why is a normal QRS narrow?",["The Purkinje fibres spread the signal very fast","The ventricles are small","The AV node is slow","The atria push the signal"],"The fast fibres reach almost all of the ventricles at once. If the signal has to crawl through muscle, the QRS gets wide."],["The sinus node stops. What do you expect first?",["A narrow rhythm at 40 to 60","Ventricular fibrillation","A wide rhythm at 100","Nothing changes"],"The junction is the next clock in line. It uses the normal cables, so the QRS stays narrow."],["Where does the signal move slowest?",["AV node","Purkinje fibres","Atria","Left bundle"],"About 0.05 metres a second. That wait makes most of the PR interval."]]},{id:"beat",g:"Foundations",t:"One heartbeat, wave by wave",s:"P, QRS, T and the parts between",w:"beat",in:"Every wave is one part of the heart switching on or recharging. Drag the slider slowly and watch the heart and the line together.",parts:[["The whole map",'<svg class="sch" viewBox="0 0 640 330" role="img" aria-label="One heartbeat with every part named"><rect x="40" y="30" width="580" height="230" fill="#fff7f8"/><path d="M55.2 30v230M70.4 30v230M85.6 30v230M100.8 30v230M131.2 30v230M146.39999999999998 30v230M161.6 30v230M176.79999999999998 30v230M207.2 30v230M222.39999999999998 30v230M237.6 30v230M252.79999999999998 30v230M283.2 30v230M298.4 30v230M313.59999999999997 30v230M328.8 30v230M359.2 30v230M374.4 30v230M389.59999999999997 30v230M404.79999999999995 30v230M435.2 30v230M450.4 30v230M465.59999999999997 30v230M480.79999999999995 30v230M511.2 30v230M526.4 30v230M541.5999999999999 30v230M556.8 30v230M587.1999999999999 30v230M602.4 30v230M617.6 30v230M40 45.2h580M40 60.4h580M40 75.6h580M40 90.8h580M40 121.19999999999999h580M40 136.39999999999998h580M40 151.6h580M40 166.79999999999998h580M40 197.2h580M40 212.39999999999998h580M40 227.6h580M40 242.79999999999998h580" stroke="#fcdfe5" stroke-width=".8"/><path d="M40 30v230M116 30v230M192 30v230M268 30v230M344 30v230M420 30v230M496 30v230M572 30v230M40 30h580M40 106h580M40 182h580M40 258h580" stroke="#f3b3c1"/><rect x="55.2" y="30" width="75.99999999999999" height="230" fill="#0a7f7822"/><rect x="173" y="30" width="68.4" height="230" fill="#c8155022"/><rect x="241.4" y="30" width="68.4" height="230" fill="#ffd23f55"/><path d="M40.0 209.9L42.6 209.9L45.3 209.8L47.9 209.7L50.5 209.5L53.1 209.3L55.8 208.9L58.4 208.4L61.0 207.7L63.6 206.9L66.3 205.8L68.9 204.5L71.5 203.1L74.1 201.4L76.8 199.7L79.4 198.0L82.0 196.3L84.6 194.8L87.3 193.7L89.9 192.9L92.5 192.5L95.1 192.6L97.8 193.2L100.4 194.2L103.0 195.5L105.6 197.1L108.3 198.8L110.9 200.5L113.5 202.2L116.1 203.8L118.8 205.1L121.4 206.3L124.0 207.3L126.6 208.1L129.3 208.6L131.9 209.1L134.5 209.4L137.1 209.6L139.8 209.8L142.4 209.8L145.0 209.9L147.6 209.9L150.3 210.0L152.9 210.0L155.5 210.0L158.1 210.0L160.8 210.0L163.4 210.0L166.0 210.0L168.6 210.0L171.3 210.1L173.9 210.3L176.5 211.1L179.1 212.6L181.8 214.6L184.4 215.9L187.0 214.2L189.7 207.6L192.3 195.3L194.9 177.9L197.5 156.6L200.2 133.3L202.8 111.0L205.4 93.8L208.0 85.8L210.7 88.9L213.3 102.9L215.9 124.9L218.5 150.7L221.2 176.4L223.8 198.9L226.4 216.3L229.0 227.8L231.7 233.5L234.3 234.2L236.9 231.2L239.5 226.4L242.2 221.2L244.8 216.9L247.4 213.8L250.0 211.9L252.7 210.8L255.3 210.3L257.9 210.1L260.5 210.0L263.2 210.0L265.8 210.0L268.4 209.9L271.0 209.9L273.7 209.9L276.3 209.9L278.9 209.8L281.5 209.8L284.2 209.7L286.8 209.6L289.4 209.5L292.0 209.4L294.7 209.3L297.3 209.1L299.9 208.9L302.5 208.6L305.2 208.3L307.8 208.0L310.4 207.6L313.0 207.1L315.7 206.6L318.3 206.0L320.9 205.3L323.5 204.6L326.2 203.7L328.8 202.8L331.4 201.8L334.1 200.6L336.7 199.4L339.3 198.1L341.9 196.8L344.6 195.3L347.2 193.8L349.8 192.2L352.4 190.6L355.1 189.0L357.7 187.4L360.3 185.7L362.9 184.2L365.6 182.7L368.2 181.2L370.8 179.9L373.4 178.7L376.1 177.6L378.7 176.7L381.3 176.0L383.9 175.5L386.6 175.1L389.2 175.0L391.8 175.1L394.4 175.3L397.1 175.8L399.7 176.5L402.3 177.3L404.9 178.3L407.6 179.5L410.2 180.8L412.8 182.2L415.4 183.7L418.1 185.2L420.7 186.8L423.3 188.5L425.9 190.1L428.6 191.7L431.2 193.3L433.8 194.8L436.4 196.2L439.1 197.6L441.7 198.9L444.3 200.1L446.9 201.3L449.6 202.3L452.2 203.2L454.8 204.0L457.4 204.7L460.1 205.3L462.7 205.8L465.3 206.2L467.9 206.5L470.6 206.7L473.2 206.8L475.8 206.8L478.5 206.8L481.1 206.7L483.7 206.6L486.3 206.4L489.0 206.2L491.6 205.9L494.2 205.6L496.8 205.3L499.5 205.0L502.1 204.7L504.7 204.4L507.3 204.2L510.0 204.0L512.6 203.9L515.2 203.8L517.8 203.7L520.5 203.7L523.1 203.8L525.7 203.9L528.3 204.1L531.0 204.4L533.6 204.6L536.2 205.0L538.8 205.3L541.5 205.7L544.1 206.0L546.7 206.4L549.3 206.8L552.0 207.1L554.6 207.5L557.2 207.8L559.8 208.1L562.5 208.4L565.1 208.6L567.7 208.8L570.3 209.0L573.0 209.2L575.6 209.4L578.2 209.5L580.8 209.6L583.5 209.7L586.1 209.7L588.7 209.8L591.3 209.8L594.0 209.9L596.6 209.9L599.2 209.9L601.8 210.0L604.5 210.0L607.1 210.0L609.7 210.0L612.3 210.0L615.0 210.0L617.6 210.0" fill="none" stroke="#2d0b22" stroke-width="3.500" stroke-linejoin="round"/><text x="94.72" y="180" text-anchor="middle" font-size="15" font-weight="600" fill="#2d0b22">P</text><text x="225.72" y="78" text-anchor="middle" font-size="15" font-weight="600" fill="#2d0b22">R</text><text x="175.4" y="236" text-anchor="middle" font-size="15" font-weight="600" fill="#2d0b22">Q</text><text x="243.52" y="252" text-anchor="middle" font-size="15" font-weight="600" fill="#2d0b22">S</text><text x="389.6" y="162" text-anchor="middle" font-size="15" font-weight="600" fill="#2d0b22">T</text><text x="518.8" y="196" text-anchor="middle" font-size="13" font-weight="600" fill="#2d0b22">U</text><circle cx="245.20000000000002" cy="210" r="5.500" fill="#c81550"/><path d="M245.20000000000002 202L268 140" stroke="#c81550" stroke-width="1.500"/><text x="272" y="134" text-anchor="middle" font-size="14" font-weight="600" fill="#c81550">J point</text><text x="279.4" y="226" text-anchor="middle" font-size="14" font-weight="600" fill="#2d0b22">ST</text><path d="M55.2 276v12M176.79999999999998 276v12M55.2 282H176.79999999999998" stroke="#0a7f78" stroke-width="2.500" fill="none"/><text x="116" y="302" text-anchor="middle" font-size="15" font-weight="700" fill="#0a7f78">PR interval</text><path d="M176.79999999999998 276v12M245.20000000000002 276v12M176.79999999999998 282H245.20000000000002" stroke="#c81550" stroke-width="2.500" fill="none"/><text x="211" y="302" text-anchor="middle" font-size="15" font-weight="700" fill="#c81550">QRS</text><path d="M176.79999999999998 14v12M461.8 14v12M176.79999999999998 20H461.8" stroke="#2d0b22" stroke-width="2.500" fill="none"/><text x="319.3" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#2d0b22">QT interval</text></svg><p>A <strong>segment</strong> is a flat piece between two waves. An <strong>interval</strong> includes at least one wave. So the PR interval contains the P wave, but the PR segment does not.</p>'],["What each part tells you",'<div class="tw"><table class="tb"><thead><tr><th scope="col">Part</th><th scope="col">Meaning</th><th scope="col">Ask yourself</th></tr></thead><tbody><tr><th scope="row">P wave</th><td>Atria switch on</td><td>Is there one? Is it up in lead II?</td></tr><tr><th scope="row">PR interval</th><td>Atria plus the wait in the AV node</td><td>Too long, too short, or changing?</td></tr><tr><th scope="row">QRS</th><td>Ventricles switch on</td><td>Narrow or wide? Tall or small?</td></tr><tr><th scope="row">ST segment</th><td>All of the ventricles are switched on</td><td>On the line, up or down?</td></tr><tr><th scope="row">T wave</th><td>Ventricles recharge</td><td>Pointed, flat or upside down?</td></tr><tr><th scope="row">QT interval</th><td>Switching on plus recharging</td><td>Too long is dangerous</td></tr></tbody></table></div>'],["How to name a QRS",'<div class="minis" style="--n:6"><figure><svg class="sch" viewBox="0 0 40 150" aria-hidden="true"><rect x="0" y="0" width="40" height="150" fill="#fff7f8"/><path d="M8 0v150M16 0v150M24 0v150M32 0v150M0 8h40M0 16h40M0 24h40M0 32h40M0 48h40M0 56h40M0 64h40M0 72h40M0 88h40M0 96h40M0 104h40M0 112h40M0 128h40M0 136h40M0 144h40" stroke="#fcdfe5" stroke-width=".8"/><path d="M0 0v150M40 0v150M0 0h40M0 40h40M0 80h40M0 120h40" stroke="#f3b3c1"/><path d="M0.0 82.5L0.2 82.5L0.4 82.5L0.5 82.5L0.7 82.5L0.9 82.5L1.1 82.5L1.3 82.5L1.5 82.5L1.6 82.5L1.8 82.5L2.0 82.5L2.2 82.5L2.4 82.5L2.5 82.5L2.7 82.5L2.9 82.5L3.1 82.5L3.3 82.5L3.5 82.5L3.6 82.5L3.8 82.5L4.0 82.5L4.2 82.5L4.4 82.5L4.5 82.5L4.7 82.5L4.9 82.5L5.1 82.5L5.3 82.5L5.5 82.5L5.6 82.5L5.8 82.5L6.0 82.5L6.2 82.5L6.4 82.5L6.5 82.5L6.7 82.5L6.9 82.5L7.1 82.5L7.3 82.5L7.5 82.5L7.6 82.5L7.8 82.5L8.0 82.5L8.2 82.5L8.4 82.5L8.5 82.5L8.7 82.5L8.9 82.5L9.1 82.5L9.3 82.5L9.5 82.5L9.6 82.5L9.8 82.5L10.0 82.5L10.2 82.5L10.4 82.5L10.5 82.5L10.7 82.5L10.9 82.5L11.1 82.5L11.3 82.5L11.5 82.5L11.6 82.5L11.8 82.5L12.0 82.5L12.2 82.4L12.4 82.4L12.5 82.4L12.7 82.4L12.9 82.3L13.1 82.3L13.3 82.2L13.5 82.1L13.6 81.9L13.8 81.8L14.0 81.6L14.2 81.3L14.4 81.0L14.5 80.6L14.7 80.2L14.9 79.6L15.1 79.0L15.3 78.2L15.5 77.3L15.6 76.2L15.8 75.0L16.0 73.6L16.2 72.1L16.4 70.4L16.5 68.4L16.7 66.3L16.9 64.1L17.1 61.7L17.3 59.1L17.5 56.4L17.6 53.6L17.8 50.8L18.0 47.9L18.2 45.1L18.4 42.3L18.5 39.7L18.7 37.2L18.9 35.0L19.1 33.0L19.3 31.3L19.5 29.9L19.6 28.9L19.8 28.3L20.0 28.1L20.2 28.3L20.4 28.9L20.5 29.9L20.7 31.3L20.9 33.0L21.1 35.0L21.3 37.2L21.5 39.7L21.6 42.3L21.8 45.1L22.0 47.9L22.2 50.8L22.4 53.6L22.5 56.4L22.7 59.1L22.9 61.7L23.1 64.1L23.3 66.3L23.5 68.4L23.6 70.4L23.8 72.1L24.0 73.6L24.2 75.0L24.4 76.2L24.5 77.3L24.7 78.2L24.9 79.0L25.1 79.6L25.3 80.2L25.5 80.6L25.6 81.0L25.8 81.3L26.0 81.6L26.2 81.8L26.4 81.9L26.5 82.1L26.7 82.2L26.9 82.3L27.1 82.3L27.3 82.4L27.5 82.4L27.6 82.4L27.8 82.4L28.0 82.5L28.2 82.5L28.4 82.5L28.5 82.5L28.7 82.5L28.9 82.5L29.1 82.5L29.3 82.5L29.5 82.5L29.6 82.5L29.8 82.5L30.0 82.5L30.2 82.5L30.4 82.5L30.5 82.5L30.7 82.5L30.9 82.5L31.1 82.5L31.3 82.5L31.5 82.5L31.6 82.5L31.8 82.5L32.0 82.5L32.2 82.5L32.4 82.5L32.5 82.5L32.7 82.5L32.9 82.5L33.1 82.5L33.3 82.5L33.5 82.5L33.6 82.5L33.8 82.5L34.0 82.5L34.2 82.5L34.4 82.5L34.5 82.5L34.7 82.5L34.9 82.5L35.1 82.5L35.3 82.5L35.5 82.5L35.6 82.5L35.8 82.5L36.0 82.5L36.2 82.5L36.4 82.5L36.5 82.5L36.7 82.5L36.9 82.5L37.1 82.5L37.3 82.5L37.5 82.5L37.6 82.5L37.8 82.5L38.0 82.5L38.2 82.5L38.4 82.5L38.5 82.5L38.7 82.5L38.9 82.5L39.1 82.5L39.3 82.5L39.5 82.5L39.6 82.5L39.8 82.5L40.0 82.5" fill="none" stroke="#2d0b22" stroke-width="2.600" stroke-linejoin="round"/></svg><figcaption><strong>R</strong> only one bump up</figcaption></figure><figure><svg class="sch" viewBox="0 0 40 150" aria-hidden="true"><rect x="0" y="0" width="40" height="150" fill="#fff7f8"/><path d="M8 0v150M16 0v150M24 0v150M32 0v150M0 8h40M0 16h40M0 24h40M0 32h40M0 48h40M0 56h40M0 64h40M0 72h40M0 88h40M0 96h40M0 104h40M0 112h40M0 128h40M0 136h40M0 144h40" stroke="#fcdfe5" stroke-width=".8"/><path d="M0 0v150M40 0v150M0 0h40M0 40h40M0 80h40M0 120h40" stroke="#f3b3c1"/><path d="M0.0 82.5L0.2 82.5L0.4 82.5L0.5 82.5L0.7 82.5L0.9 82.5L1.1 82.5L1.3 82.5L1.5 82.5L1.6 82.5L1.8 82.5L2.0 82.5L2.2 82.5L2.4 82.5L2.5 82.5L2.7 82.5L2.9 82.5L3.1 82.5L3.3 82.5L3.5 82.5L3.6 82.5L3.8 82.5L4.0 82.5L4.2 82.5L4.4 82.5L4.5 82.5L4.7 82.5L4.9 82.5L5.1 82.5L5.3 82.5L5.5 82.5L5.6 82.5L5.8 82.5L6.0 82.5L6.2 82.5L6.4 82.5L6.5 82.5L6.7 82.5L6.9 82.5L7.1 82.5L7.3 82.6L7.5 82.6L7.6 82.6L7.8 82.6L8.0 82.6L8.2 82.7L8.4 82.7L8.5 82.8L8.7 82.9L8.9 83.0L9.1 83.1L9.3 83.2L9.5 83.3L9.6 83.5L9.8 83.7L10.0 83.9L10.2 84.2L10.4 84.4L10.5 84.7L10.7 85.1L10.9 85.4L11.1 85.8L11.3 86.2L11.5 86.7L11.6 87.1L11.8 87.5L12.0 88.0L12.2 88.4L12.4 88.9L12.5 89.2L12.7 89.6L12.9 89.9L13.1 90.2L13.3 90.4L13.5 90.5L13.6 90.5L13.8 90.5L14.0 90.3L14.2 90.0L14.4 89.6L14.5 89.1L14.7 88.4L14.9 87.5L15.1 86.6L15.3 85.4L15.5 84.1L15.6 82.6L15.8 81.0L16.0 79.2L16.2 77.2L16.4 75.0L16.5 72.6L16.7 70.1L16.9 67.4L17.1 64.6L17.3 61.7L17.5 58.7L17.6 55.6L17.8 52.5L18.0 49.4L18.2 46.3L18.4 43.3L18.5 40.5L18.7 37.9L18.9 35.5L19.1 33.4L19.3 31.6L19.5 30.2L19.6 29.1L19.8 28.5L20.0 28.2L20.2 28.4L20.4 29.0L20.5 30.0L20.7 31.3L20.9 33.0L21.1 35.0L21.3 37.2L21.5 39.7L21.6 42.4L21.8 45.1L22.0 47.9L22.2 50.8L22.4 53.6L22.5 56.4L22.7 59.1L22.9 61.7L23.1 64.1L23.3 66.3L23.5 68.4L23.6 70.4L23.8 72.1L24.0 73.6L24.2 75.0L24.4 76.2L24.5 77.3L24.7 78.2L24.9 79.0L25.1 79.6L25.3 80.2L25.5 80.6L25.6 81.0L25.8 81.3L26.0 81.6L26.2 81.8L26.4 81.9L26.5 82.1L26.7 82.2L26.9 82.3L27.1 82.3L27.3 82.4L27.5 82.4L27.6 82.4L27.8 82.4L28.0 82.5L28.2 82.5L28.4 82.5L28.5 82.5L28.7 82.5L28.9 82.5L29.1 82.5L29.3 82.5L29.5 82.5L29.6 82.5L29.8 82.5L30.0 82.5L30.2 82.5L30.4 82.5L30.5 82.5L30.7 82.5L30.9 82.5L31.1 82.5L31.3 82.5L31.5 82.5L31.6 82.5L31.8 82.5L32.0 82.5L32.2 82.5L32.4 82.5L32.5 82.5L32.7 82.5L32.9 82.5L33.1 82.5L33.3 82.5L33.5 82.5L33.6 82.5L33.8 82.5L34.0 82.5L34.2 82.5L34.4 82.5L34.5 82.5L34.7 82.5L34.9 82.5L35.1 82.5L35.3 82.5L35.5 82.5L35.6 82.5L35.8 82.5L36.0 82.5L36.2 82.5L36.4 82.5L36.5 82.5L36.7 82.5L36.9 82.5L37.1 82.5L37.3 82.5L37.5 82.5L37.6 82.5L37.8 82.5L38.0 82.5L38.2 82.5L38.4 82.5L38.5 82.5L38.7 82.5L38.9 82.5L39.1 82.5L39.3 82.5L39.5 82.5L39.6 82.5L39.8 82.5L40.0 82.5" fill="none" stroke="#2d0b22" stroke-width="2.600" stroke-linejoin="round"/></svg><figcaption><strong>qR</strong> small down first</figcaption></figure><figure><svg class="sch" viewBox="0 0 40 150" aria-hidden="true"><rect x="0" y="0" width="40" height="150" fill="#fff7f8"/><path d="M8 0v150M16 0v150M24 0v150M32 0v150M0 8h40M0 16h40M0 24h40M0 32h40M0 48h40M0 56h40M0 64h40M0 72h40M0 88h40M0 96h40M0 104h40M0 112h40M0 128h40M0 136h40M0 144h40" stroke="#fcdfe5" stroke-width=".8"/><path d="M0 0v150M40 0v150M0 0h40M0 40h40M0 80h40M0 120h40" stroke="#f3b3c1"/><path d="M0.0 82.5L0.2 82.5L0.4 82.5L0.5 82.5L0.7 82.5L0.9 82.5L1.1 82.5L1.3 82.5L1.5 82.5L1.6 82.5L1.8 82.5L2.0 82.5L2.2 82.5L2.4 82.5L2.5 82.5L2.7 82.5L2.9 82.5L3.1 82.5L3.3 82.5L3.5 82.5L3.6 82.5L3.8 82.5L4.0 82.5L4.2 82.5L4.4 82.5L4.5 82.5L4.7 82.5L4.9 82.5L5.1 82.5L5.3 82.5L5.5 82.5L5.6 82.5L5.8 82.5L6.0 82.5L6.2 82.5L6.4 82.5L6.5 82.5L6.7 82.5L6.9 82.5L7.1 82.4L7.3 82.4L7.5 82.4L7.6 82.4L7.8 82.3L8.0 82.3L8.2 82.2L8.4 82.1L8.5 82.0L8.7 81.9L8.9 81.8L9.1 81.6L9.3 81.4L9.5 81.2L9.6 80.9L9.8 80.6L10.0 80.3L10.2 79.9L10.4 79.5L10.5 79.0L10.7 78.5L10.9 77.9L11.1 77.3L11.3 76.7L11.5 76.0L11.6 75.3L11.8 74.6L12.0 73.9L12.2 73.2L12.4 72.5L12.5 71.9L12.7 71.3L12.9 70.8L13.1 70.3L13.3 70.0L13.5 69.8L13.6 69.6L13.8 69.6L14.0 69.8L14.2 70.1L14.4 70.5L14.5 71.1L14.7 71.9L14.9 72.9L15.1 74.0L15.3 75.3L15.5 76.8L15.6 78.4L15.8 80.3L16.0 82.3L16.2 84.5L16.4 86.8L16.5 89.3L16.7 92.0L16.9 94.8L17.1 97.7L17.3 100.7L17.5 103.8L17.6 106.9L17.8 110.0L18.0 113.1L18.2 116.2L18.4 119.1L18.5 121.9L18.7 124.4L18.9 126.8L19.1 128.8L19.3 130.6L19.5 132.0L19.6 133.0L19.8 133.7L20.0 134.0L20.2 133.8L20.4 133.3L20.5 132.4L20.7 131.1L20.9 129.5L21.1 127.6L21.3 125.5L21.5 123.1L21.6 120.6L21.8 118.0L22.0 115.3L22.2 112.6L22.4 109.9L22.5 107.3L22.7 104.7L22.9 102.3L23.1 100.0L23.3 97.8L23.5 95.9L23.6 94.0L23.8 92.4L24.0 90.9L24.2 89.6L24.4 88.5L24.5 87.5L24.7 86.6L24.9 85.9L25.1 85.2L25.3 84.7L25.5 84.3L25.6 83.9L25.8 83.6L26.0 83.4L26.2 83.2L26.4 83.0L26.5 82.9L26.7 82.8L26.9 82.7L27.1 82.7L27.3 82.6L27.5 82.6L27.6 82.6L27.8 82.6L28.0 82.5L28.2 82.5L28.4 82.5L28.5 82.5L28.7 82.5L28.9 82.5L29.1 82.5L29.3 82.5L29.5 82.5L29.6 82.5L29.8 82.5L30.0 82.5L30.2 82.5L30.4 82.5L30.5 82.5L30.7 82.5L30.9 82.5L31.1 82.5L31.3 82.5L31.5 82.5L31.6 82.5L31.8 82.5L32.0 82.5L32.2 82.5L32.4 82.5L32.5 82.5L32.7 82.5L32.9 82.5L33.1 82.5L33.3 82.5L33.5 82.5L33.6 82.5L33.8 82.5L34.0 82.5L34.2 82.5L34.4 82.5L34.5 82.5L34.7 82.5L34.9 82.5L35.1 82.5L35.3 82.5L35.5 82.5L35.6 82.5L35.8 82.5L36.0 82.5L36.2 82.5L36.4 82.5L36.5 82.5L36.7 82.5L36.9 82.5L37.1 82.5L37.3 82.5L37.5 82.5L37.6 82.5L37.8 82.5L38.0 82.5L38.2 82.5L38.4 82.5L38.5 82.5L38.7 82.5L38.9 82.5L39.1 82.5L39.3 82.5L39.5 82.5L39.6 82.5L39.8 82.5L40.0 82.5" fill="none" stroke="#2d0b22" stroke-width="2.600" stroke-linejoin="round"/></svg><figcaption><strong>rS</strong> small up, big down</figcaption></figure><figure><svg class="sch" viewBox="0 0 40 150" aria-hidden="true"><rect x="0" y="0" width="40" height="150" fill="#fff7f8"/><path d="M8 0v150M16 0v150M24 0v150M32 0v150M0 8h40M0 16h40M0 24h40M0 32h40M0 48h40M0 56h40M0 64h40M0 72h40M0 88h40M0 96h40M0 104h40M0 112h40M0 128h40M0 136h40M0 144h40" stroke="#fcdfe5" stroke-width=".8"/><path d="M0 0v150M40 0v150M0 0h40M0 40h40M0 80h40M0 120h40" stroke="#f3b3c1"/><path d="M0.0 82.5L0.2 82.5L0.4 82.5L0.5 82.5L0.7 82.5L0.9 82.5L1.1 82.5L1.3 82.5L1.5 82.5L1.6 82.5L1.8 82.5L2.0 82.5L2.2 82.5L2.4 82.5L2.5 82.5L2.7 82.5L2.9 82.5L3.1 82.5L3.3 82.5L3.5 82.5L3.6 82.5L3.8 82.5L4.0 82.5L4.2 82.5L4.4 82.5L4.5 82.5L4.7 82.5L4.9 82.5L5.1 82.5L5.3 82.5L5.5 82.5L5.6 82.5L5.8 82.5L6.0 82.5L6.2 82.5L6.4 82.5L6.5 82.5L6.7 82.5L6.9 82.5L7.1 82.5L7.3 82.5L7.5 82.5L7.6 82.5L7.8 82.5L8.0 82.5L8.2 82.6L8.4 82.6L8.5 82.6L8.7 82.6L8.9 82.6L9.1 82.7L9.3 82.7L9.5 82.7L9.6 82.8L9.8 82.8L10.0 82.9L10.2 83.0L10.4 83.1L10.5 83.2L10.7 83.3L10.9 83.4L11.1 83.6L11.3 83.8L11.5 84.0L11.6 84.2L11.8 84.5L12.0 84.8L12.2 85.1L12.4 85.5L12.5 85.9L12.7 86.4L12.9 86.9L13.1 87.5L13.3 88.2L13.5 88.9L13.6 89.7L13.8 90.5L14.0 91.4L14.2 92.4L14.4 93.5L14.5 94.6L14.7 95.8L14.9 97.1L15.1 98.4L15.3 99.9L15.5 101.3L15.6 102.9L15.8 104.5L16.0 106.2L16.2 107.9L16.4 109.6L16.5 111.4L16.7 113.1L16.9 114.9L17.1 116.7L17.3 118.4L17.5 120.2L17.6 121.8L17.8 123.5L18.0 125.0L18.2 126.5L18.4 127.8L18.5 129.1L18.7 130.2L18.9 131.3L19.1 132.1L19.3 132.9L19.5 133.4L19.6 133.8L19.8 134.1L20.0 134.2L20.2 134.1L20.4 133.8L20.5 133.4L20.7 132.9L20.9 132.1L21.1 131.3L21.3 130.2L21.5 129.1L21.6 127.8L21.8 126.5L22.0 125.0L22.2 123.5L22.4 121.8L22.5 120.2L22.7 118.4L22.9 116.7L23.1 114.9L23.3 113.1L23.5 111.4L23.6 109.6L23.8 107.9L24.0 106.2L24.2 104.5L24.4 102.9L24.5 101.3L24.7 99.9L24.9 98.4L25.1 97.1L25.3 95.8L25.5 94.6L25.6 93.5L25.8 92.4L26.0 91.4L26.2 90.5L26.4 89.7L26.5 88.9L26.7 88.2L26.9 87.5L27.1 86.9L27.3 86.4L27.5 85.9L27.6 85.5L27.8 85.1L28.0 84.8L28.2 84.5L28.4 84.2L28.5 84.0L28.7 83.8L28.9 83.6L29.1 83.4L29.3 83.3L29.5 83.2L29.6 83.1L29.8 83.0L30.0 82.9L30.2 82.8L30.4 82.8L30.5 82.7L30.7 82.7L30.9 82.7L31.1 82.6L31.3 82.6L31.5 82.6L31.6 82.6L31.8 82.6L32.0 82.5L32.2 82.5L32.4 82.5L32.5 82.5L32.7 82.5L32.9 82.5L33.1 82.5L33.3 82.5L33.5 82.5L33.6 82.5L33.8 82.5L34.0 82.5L34.2 82.5L34.4 82.5L34.5 82.5L34.7 82.5L34.9 82.5L35.1 82.5L35.3 82.5L35.5 82.5L35.6 82.5L35.8 82.5L36.0 82.5L36.2 82.5L36.4 82.5L36.5 82.5L36.7 82.5L36.9 82.5L37.1 82.5L37.3 82.5L37.5 82.5L37.6 82.5L37.8 82.5L38.0 82.5L38.2 82.5L38.4 82.5L38.5 82.5L38.7 82.5L38.9 82.5L39.1 82.5L39.3 82.5L39.5 82.5L39.6 82.5L39.8 82.5L40.0 82.5" fill="none" stroke="#2d0b22" stroke-width="2.600" stroke-linejoin="round"/></svg><figcaption><strong>QS</strong> only down</figcaption></figure><figure><svg class="sch" viewBox="0 0 40 150" aria-hidden="true"><rect x="0" y="0" width="40" height="150" fill="#fff7f8"/><path d="M8 0v150M16 0v150M24 0v150M32 0v150M0 8h40M0 16h40M0 24h40M0 32h40M0 48h40M0 56h40M0 64h40M0 72h40M0 88h40M0 96h40M0 104h40M0 112h40M0 128h40M0 136h40M0 144h40" stroke="#fcdfe5" stroke-width=".8"/><path d="M0 0v150M40 0v150M0 0h40M0 40h40M0 80h40M0 120h40" stroke="#f3b3c1"/><path d="M0.0 82.5L0.2 82.5L0.4 82.5L0.5 82.5L0.7 82.5L0.9 82.5L1.1 82.5L1.3 82.5L1.5 82.5L1.6 82.5L1.8 82.5L2.0 82.5L2.2 82.5L2.4 82.5L2.5 82.5L2.7 82.5L2.9 82.5L3.1 82.5L3.3 82.5L3.5 82.5L3.6 82.5L3.8 82.4L4.0 82.4L4.2 82.4L4.4 82.3L4.5 82.3L4.7 82.2L4.9 82.1L5.1 82.0L5.3 81.8L5.5 81.6L5.6 81.3L5.8 81.0L6.0 80.6L6.2 80.1L6.4 79.6L6.5 78.9L6.7 78.2L6.9 77.4L7.1 76.4L7.3 75.4L7.5 74.3L7.6 73.1L7.8 71.8L8.0 70.4L8.2 69.1L8.4 67.7L8.5 66.4L8.7 65.1L8.9 64.0L9.1 62.9L9.3 62.0L9.5 61.3L9.6 60.9L9.8 60.6L10.0 60.6L10.2 60.9L10.4 61.4L10.5 62.2L10.7 63.2L10.9 64.5L11.1 66.0L11.3 67.6L11.5 69.5L11.6 71.5L11.8 73.5L12.0 75.7L12.2 78.0L12.4 80.3L12.5 82.6L12.7 85.0L12.9 87.3L13.1 89.6L13.3 91.8L13.5 94.0L13.6 96.1L13.8 98.0L14.0 99.9L14.2 101.6L14.4 103.1L14.5 104.5L14.7 105.7L14.9 106.6L15.1 107.3L15.3 107.7L15.5 107.8L15.6 107.7L15.8 107.4L16.0 106.7L16.2 105.8L16.4 104.7L16.5 103.4L16.7 101.8L16.9 100.1L17.1 98.2L17.3 96.2L17.5 94.0L17.6 91.8L17.8 89.6L18.0 87.3L18.2 85.0L18.4 82.7L18.5 80.4L18.7 78.2L18.9 76.0L19.1 73.8L19.3 71.6L19.5 69.5L19.6 67.5L19.8 65.4L20.0 63.4L20.2 61.5L20.4 59.6L20.5 57.7L20.7 55.8L20.9 54.0L21.1 52.2L21.3 50.5L21.5 48.8L21.6 47.1L21.8 45.5L22.0 44.0L22.2 42.5L22.4 41.1L22.5 39.8L22.7 38.6L22.9 37.5L23.1 36.5L23.3 35.6L23.5 34.8L23.6 34.1L23.8 33.6L24.0 33.2L24.2 33.0L24.4 32.9L24.5 32.9L24.7 33.1L24.9 33.5L25.1 33.9L25.3 34.5L25.5 35.2L25.6 36.1L25.8 37.0L26.0 38.1L26.2 39.3L26.4 40.5L26.5 41.9L26.7 43.3L26.9 44.7L27.1 46.2L27.3 47.8L27.5 49.4L27.6 51.0L27.8 52.6L28.0 54.2L28.2 55.8L28.4 57.4L28.5 58.9L28.7 60.4L28.9 61.9L29.1 63.4L29.3 64.7L29.5 66.1L29.6 67.3L29.8 68.6L30.0 69.7L30.2 70.8L30.4 71.8L30.5 72.8L30.7 73.7L30.9 74.6L31.1 75.3L31.3 76.1L31.5 76.7L31.6 77.3L31.8 77.9L32.0 78.4L32.2 78.9L32.4 79.3L32.5 79.7L32.7 80.0L32.9 80.3L33.1 80.6L33.3 80.9L33.5 81.1L33.6 81.3L33.8 81.4L34.0 81.6L34.2 81.7L34.4 81.8L34.5 81.9L34.7 82.0L34.9 82.1L35.1 82.1L35.3 82.2L35.5 82.2L35.6 82.3L35.8 82.3L36.0 82.4L36.2 82.4L36.4 82.4L36.5 82.4L36.7 82.4L36.9 82.4L37.1 82.5L37.3 82.5L37.5 82.5L37.6 82.5L37.8 82.5L38.0 82.5L38.2 82.5L38.4 82.5L38.5 82.5L38.7 82.5L38.9 82.5L39.1 82.5L39.3 82.5L39.5 82.5L39.6 82.5L39.8 82.5L40.0 82.5" fill="none" stroke="#2d0b22" stroke-width="2.600" stroke-linejoin="round"/></svg><figcaption><strong>rSR\u2032</strong> up, down, up again</figcaption></figure><figure><svg class="sch" viewBox="0 0 40 150" aria-hidden="true"><rect x="0" y="0" width="40" height="150" fill="#fff7f8"/><path d="M8 0v150M16 0v150M24 0v150M32 0v150M0 8h40M0 16h40M0 24h40M0 32h40M0 48h40M0 56h40M0 64h40M0 72h40M0 88h40M0 96h40M0 104h40M0 112h40M0 128h40M0 136h40M0 144h40" stroke="#fcdfe5" stroke-width=".8"/><path d="M0 0v150M40 0v150M0 0h40M0 40h40M0 80h40M0 120h40" stroke="#f3b3c1"/><path d="M0.0 82.5L0.2 82.5L0.4 82.5L0.5 82.5L0.7 82.5L0.9 82.5L1.1 82.5L1.3 82.5L1.5 82.5L1.6 82.5L1.8 82.5L2.0 82.5L2.2 82.5L2.4 82.5L2.5 82.5L2.7 82.5L2.9 82.5L3.1 82.5L3.3 82.5L3.5 82.5L3.6 82.5L3.8 82.5L4.0 82.5L4.2 82.5L4.4 82.5L4.5 82.5L4.7 82.5L4.9 82.5L5.1 82.5L5.3 82.5L5.5 82.5L5.6 82.5L5.8 82.5L6.0 82.5L6.2 82.5L6.4 82.5L6.5 82.5L6.7 82.5L6.9 82.5L7.1 82.5L7.3 82.5L7.5 82.6L7.6 82.6L7.8 82.6L8.0 82.6L8.2 82.7L8.4 82.7L8.5 82.8L8.7 82.8L8.9 82.9L9.1 83.0L9.3 83.1L9.5 83.2L9.6 83.4L9.8 83.5L10.0 83.7L10.2 84.0L10.4 84.2L10.5 84.5L10.7 84.8L10.9 85.1L11.1 85.4L11.3 85.8L11.5 86.1L11.6 86.5L11.8 86.9L12.0 87.3L12.2 87.7L12.4 88.0L12.5 88.4L12.7 88.7L12.9 89.0L13.1 89.2L13.3 89.4L13.5 89.4L13.6 89.5L13.8 89.4L14.0 89.2L14.2 88.9L14.4 88.5L14.5 88.0L14.7 87.3L14.9 86.6L15.1 85.6L15.3 84.5L15.5 83.3L15.6 81.8L15.8 80.2L16.0 78.5L16.2 76.5L16.4 74.4L16.5 72.1L16.7 69.6L16.9 67.0L17.1 64.2L17.3 61.4L17.5 58.4L17.6 55.3L17.8 52.3L18.0 49.2L18.2 46.2L18.4 43.2L18.5 40.5L18.7 37.9L18.9 35.5L19.1 33.4L19.3 31.7L19.5 30.3L19.6 29.3L19.8 28.7L20.0 28.5L20.2 28.7L20.4 29.4L20.5 30.5L20.7 32.0L20.9 33.8L21.1 36.0L21.3 38.5L21.5 41.2L21.6 44.1L21.8 47.2L22.0 50.4L22.2 53.7L22.4 57.0L22.5 60.3L22.7 63.6L22.9 66.8L23.1 69.9L23.3 72.9L23.5 75.7L23.6 78.4L23.8 81.0L24.0 83.3L24.2 85.5L24.4 87.5L24.5 89.3L24.7 90.9L24.9 92.3L25.1 93.5L25.3 94.5L25.5 95.4L25.6 96.0L25.8 96.5L26.0 96.8L26.2 97.0L26.4 97.0L26.5 96.8L26.7 96.5L26.9 96.1L27.1 95.6L27.3 95.0L27.5 94.4L27.6 93.7L27.8 92.9L28.0 92.1L28.2 91.4L28.4 90.6L28.5 89.8L28.7 89.0L28.9 88.3L29.1 87.7L29.3 87.0L29.5 86.4L29.6 85.9L29.8 85.4L30.0 85.0L30.2 84.6L30.4 84.3L30.5 84.0L30.7 83.7L30.9 83.5L31.1 83.3L31.3 83.2L31.5 83.0L31.6 82.9L31.8 82.8L32.0 82.8L32.2 82.7L32.4 82.7L32.5 82.6L32.7 82.6L32.9 82.6L33.1 82.6L33.3 82.5L33.5 82.5L33.6 82.5L33.8 82.5L34.0 82.5L34.2 82.5L34.4 82.5L34.5 82.5L34.7 82.5L34.9 82.5L35.1 82.5L35.3 82.5L35.5 82.5L35.6 82.5L35.8 82.5L36.0 82.5L36.2 82.5L36.4 82.5L36.5 82.5L36.7 82.5L36.9 82.5L37.1 82.5L37.3 82.5L37.5 82.5L37.6 82.5L37.8 82.5L38.0 82.5L38.2 82.5L38.4 82.5L38.5 82.5L38.7 82.5L38.9 82.5L39.1 82.5L39.3 82.5L39.5 82.5L39.6 82.5L39.8 82.5L40.0 82.5" fill="none" stroke="#2d0b22" stroke-width="2.600" stroke-linejoin="round"/></svg><figcaption><strong>qRs</strong> all three</figcaption></figure></div><p>The first wave down, before any wave up, is Q. Every wave up is R. A wave down after an R is S. A second wave up is R\u2032, called R prime. Small letters mean small waves.</p>'],["Why T is normally up","<p>Switching on goes from the inner layer to the outer layer. Recharging goes the other way, because the outer cells finish first. Two opposites cancel out, so the T wave points the same way as the QRS in most leads.</p>"]],key:["P: atria on. QRS: ventricles on. T: ventricles recharge","The atria recharge too, but the QRS hides it","T usually points the same way as the QRS"],trap:"An upside-down T wave is normal in aVR and often in V1 and III. Look at the neighbours before you worry.",qs:[["What is the heart doing during the QRS?",["The ventricles are switching on","The atria are switching on","The ventricles are recharging","Nothing at all"],"QRS is the ventricles switching on. The P wave is the atria, and the T wave is the ventricles recharging."],["A QRS goes a little down, then a lot up. What is its name?",["qR","rS","QS","rSR\u2032"],"Down first is q. Up is R. The small letter shows that the first wave is small."],["Where should the ST segment sit?",["On the baseline","1 mm above it","1 mm below it","Anywhere"],"All of the muscle is switched on, so there is no difference in voltage and the line is flat."]]},{id:"paper",g:"Foundations",t:"Reading the paper",s:"Squares, seconds and height",w:"paper",in:"The paper is a ruler. Left to right is time, up and down is strength. Drag the two green handles to measure anything.",parts:[["The numbers to know by heart",'<div class="tw"><table class="tb"><tbody><tr><th scope="row">1 small square across</th><td>0.04 s</td></tr><tr><th scope="row">1 big square across</th><td>0.20 s</td></tr><tr><th scope="row">5 big squares across</th><td>1 second</td></tr><tr><th scope="row">1 small square up</th><td>0.1 mV</td></tr><tr><th scope="row">10 small squares up</th><td>1 mV</td></tr></tbody></table></div>'],["Always check two things first","<p>At the edge of the paper look for <strong>25 mm/s</strong> and <strong>10 mm/mV</strong>. The small box at the start or end should be 10 mm tall and 5 mm wide.</p><p>If the machine runs at 50 mm/s, everything looks twice as wide and the rate looks half as fast. If it is set to 5 mm/mV, everything looks half as tall and you can miss an ST change.</p>"],["Where to measure from","<p>Height and depth: from the baseline, which is the flat line just before the P wave or the PR segment. Width: from where the line first leaves the baseline to where it comes back. For ST, measure at the J point, the corner where the QRS ends.</p>"]],key:["Small square 0.04 s, big square 0.20 s","10 mm up is 1 mV","Check 25 mm/s and 10 mm/mV before anything else"],trap:"A \u201Cslow, wide\u201D ECG can be a perfectly normal one printed at 50 mm/s.",qs:[["How long is one big square?",["0.20 seconds","0.04 seconds","1 second","0.10 seconds"],"One small square is 0.04 s. Five of them make 0.20 s."],["A QRS is 4 small squares wide. How long is that?",["0.16 s, too wide","0.04 s, normal","0.08 s, normal","0.40 s, too wide"],"4 times 0.04 is 0.16 s. The limit is 0.12 s."],["The paper says 5 mm/mV. What happens to the waves?",["They look half as tall","They look twice as tall","They look wider","Nothing"],"Half the scale, half the height. ST changes are easy to miss."]]},{id:"leads12",g:"Foundations",t:"Where the 12 leads come from",s:"10 stickers, 12 views",in:"Ten electrodes make twelve pictures. Each lead looks at the heart from its own side. Tap a lead to see its direction.",lock:1,h:["The limb leads: a triangle","The chest leads: a slice","Up or down: one rule"]},{id:"rate",g:"Reading a rhythm",t:"Finding the rate",s:"Three ways, for every situation",in:"Count the big squares between two R waves and divide 300 by that number. Move the slider and see how the gap changes.",lock:1,h:["The countdown","Which method when?","Is it too fast or too slow for this patient?"]},{id:"rhythm",g:"Reading a rhythm",t:"Any rhythm in four questions",s:"With two decision paths",in:"Ask the same four questions every time, in the same order. Try them on these rhythms.",lock:1,h:["Fast: over 100 a minute","Slow, or missing beats","Where do fast rhythms start?","The rule of 150"]},{id:"pwave",g:"Reading the waves",t:"P wave and PR interval",s:"Atria and AV node",in:"Change the PR interval and the QRS width, and watch the beat and the numbers.",lock:1,h:["Four P waves","Three PR intervals","What changes the PR"]},{id:"qrs",g:"Reading the waves",t:"The QRS complex",s:"Width, height, Q waves and bundle blocks",in:"Block a cable and watch the wave cross the ventricles. A late area makes a wide QRS.",lock:1,h:["Three widths","Right or left bundle?","R waves should grow from V1 to V5","When is a Q a scar?","Too tall?"]},{id:"axis",g:"Reading the waves",t:"The axis, made simple",s:"Two leads and two thumbs",in:"The axis is the main direction of the electricity. Look at the QRS in lead I and aVF. Is each one mostly up or mostly down?",lock:1,h:["The table","What moves it","More exact in ten seconds"]},{id:"st",g:"Reading the waves",t:"The ST segment",s:"When is it a heart attack?",in:"ST should sit on the baseline. Slide it up and down, and change the lead and the patient, to see when it counts.",lock:1,h:["Six shapes to know","The limits for STEMI","The mirror image","ST down"]},{id:"twave",g:"Reading the waves",t:"T wave, QT and U",s:"Recharging and its dangers",in:"Change the rate and the QT, and see the corrected value.",lock:1,h:["Six T waves","Measuring the QT","The limits","A long QT: what do I check?"]},{id:"coronary",g:"Heart attacks",t:"The coronary arteries",s:"On a real heart",in:"This heart comes from a real body scan. Turn it, and tap an artery to see the muscle it feeds.",lock:1,h:["Three arteries, three jobs","Who feeds the lower wall?","Who feeds the wiring?","When does the heart muscle get blood?"]},{id:"leads",g:"Heart attacks",t:"From lead to wall to artery",s:"The map behind every heart attack",in:"Each lead is a camera pointing at one part of the left ventricle. Tap a wall to see its cameras.",lock:1,h:["The map","Neighbours matter","How high in the artery?"]},{id:"evo",g:"Heart attacks",t:"A STEMI over time",s:"From the first minute to the scar",in:"Move through the first weeks after an artery closes and stays closed.",lock:1,h:["Five stages","Why it changes in this order","If the artery opens in time","Time is muscle"]},{id:"equiv",g:"Heart attacks",t:"Heart attacks that hide, and look-alikes",s:"What the simple rule misses",in:"About a quarter of patients labelled \u201Cnot a STEMI\u201D turn out to have a fully blocked artery. Learn these faces. Tap one.",lock:1,h:["As urgent as a STEMI","High risk, but not a STEMI","Look-alikes"]},{id:"order",g:"Put it together",t:"The 10-step read",s:"The same order, every time",in:"Read this ECG in order. Say each answer out loud, then check it. Then ask for another one.",lock:1,h:["The ten steps","One good sentence","Normal values on one page"]}];var xc={sinus:["The sinus node fires, the wave runs down and to the left through the atria, waits in the AV node, then spreads through the fast fibres.",[["Rate","60 to 100"],["PR","0.12 to 0.20 s"],["QRS","under 0.12 s"],["QTc","up to 450 ms men, 460 ms women"],["Axis","\u221230\xB0 to +90\xB0"]],"A healthy conduction system."],brady:["The node fires slowly. Everything after it is normal.",[["Rate","under 60"],["P to QRS","always 1 to 1"]],"Fitness, sleep, beta-blockers, low thyroid, cold, inferior heart attack."],tachy:["Adrenaline makes the node\u2019s slow climb steeper, so it fires sooner.",[["Rate","100 to about 220 minus age"],["P wave","up in II"]],"Pain, fever, low blood volume, low oxygen, anaemia, overactive thyroid, lung clot."],pvc:["A ventricular cell fires early. The wave crawls from muscle cell to muscle cell, so the QRS is wide and the T points the other way.",[["QRS","0.12 s or more"],["Pause","the beat before plus the beat after equals two normal gaps"]],"Often a healthy heart. Also low potassium or magnesium, scars, stimulants."],af:["Many small waves wander through the atria, 350 to 600 a minute. The AV node lets some through at random.",[["Atrial waves","350 to 600 a minute"],["Ventricles, untreated","often 110 to 160"],["To name it","30 s on an ECG"]],"High blood pressure, age, valve disease, alcohol, overactive thyroid, obesity, sleep apnoea."],vt:["A loop around a scar, or one angry spot, drives the ventricles directly.",[["Rate","100 to 250"],["QRS","0.12 s or more, often over 0.14"],["Proof","P waves that ignore the QRS, capture beats or fusion beats"]],"Old heart attack, weak heart muscle, low potassium."],avb1:["The AV node conducts, but slowly.",[["PR","over 0.20 s"],["Missing beats","none"]],"Fitness, age, beta-blockers, inferior heart attack, Lyme disease."],inf:["Injured cells leak current, which points towards the leads above them. The opposite side sees the mirror image.",[["Leads","II, III, aVF: 1 mm or more in two"],["Right coronary","III higher than II, ST down in I and aVL"],["Right ventricle","ST up in V1 or V4R"]],"Right coronary in about 8 of 10 patients, otherwise the circumflex."]};var Pu="https://farhanchaudhary3.gumroad.com/l/my-first-ecg",i_={leads:["Four more labs in the full guide",["Place all ten electrodes yourself","Spot swapped cables on a 12-lead ECG","Right-side and back leads: V4R and V7 to V9","Cable colours in Europe and America"],0],phys:["Physiology",["Follow the signal through a real 3D heart, millisecond by millisecond","Block a cable and watch the QRS change","One heart cell: its five phases, high potassium, drugs","Pressures, volumes, heart sounds and ECG in one moving picture"],"phys"],mi:["Localize the MI",["Block one of 11 places and see the damage on a real 3D heart","Mark the leads from your own ECG, and get the likely wall and artery","Test yourself on eight patients","Learn the ECGs that only look like a heart attack"],"mi"],study:["Study",["7 days to read any basic ECG","3 days before the exam","30 days, about 15 to 20 minutes a day","Your own plan, built around your exam date and days off"],"study"],atlas:["60 more ECGs in the full Atlas",["Every rhythm, block, heart attack and look-alike you meet as a student","Each with the numbers, the reason, the causes and what to do next","Tap any lead to enlarge it"],"atlas"],practice:["The rest of Practice",["Three more quizzes that never repeat","Seven more patients who need your decision","A review that brings back what you got wrong"],0],lesson:["",[],0],have:["Open your copy",[],0]},s_='<form class="have"><label for="kc">Already bought it? Paste the access key from your receipt.</label><div><input id="kc" autocomplete="off" spellcheck="false" placeholder="ECG-XXXXX-XXXXX-XXXXX" required><button class="btn alt">Open</button></div><p role="status"></p></form>';function Sn(i,t,e,n){let[s,r,a]=i_[t],o=n?n.t:s,l=n?n.h:r;i.innerHTML=(e?`<a class="back" href="#learn">Back to the free lessons</a><h1 class="sm">${o}</h1>`:"")+(t==="have"?"":`<section class="offer">${e?"":`<h2>${o}</h2>`}${n?`<p class="lead">${n.in}</p><p><strong>In this lesson</strong></p>`:""}${a?`<img src="shot-${a}.jpg" alt="" width="1200" height="750" loading="lazy">`:""}<ul class="clues">${l.map(h=>`<li>${h}</li>`).join("")}</ul><div class="row"><a class="btn" href="${Pu}">Get the full guide, $6</a></div><p>One payment. 16 lessons, 68 ECGs, all labs, 8 patients and study plans. Works on your phone and computer, and you can keep it as an offline file.</p></section>`)+(e?s_:"");let c=i.querySelector(".have");if(c){let h=c.querySelector("p");window.__bad&&(h.textContent=window.__bad===1?"That key did not work. Copy it again from your receipt.":"Could not load the guide. Check your internet and try again."),c.onsubmit=async u=>{u.preventDefault(),h.textContent="Checking\u2026";try{await window.__unlock(c.querySelector("input").value.trim()),location.hash="#learn",location.reload()}catch(d){h.textContent=d&&d.name==="OperationError"?"That key did not work. Copy it again from your receipt.":"Could not load the guide. Check your internet and try again."}}}}function Nu(){let i=document.createElement("a");i.className="buy",i.href=Pu,i.textContent="Full guide $6",document.querySelector(".top b").after(i),window.__bad&&(location.hash="#have")}var Zn="#2d0b22",je="#c81550",ci="#0a7f78",r_="#ffd23f",_e=(i={})=>t=>{let{p:e=.14,q:n=-.08,r:s=1,s:r=-.22,T:a=.28,st:o=0,tp:l=.44,tw:c=.045,qw:h=1,pr:u=.16,u:d=0,add:f}=i,p=t-.02;return e*qt(p,.05,.021)+n*qt(p,u+.014*h,.007*h)+s*qt(p,u+.042*h,.0115*h)+r*qt(p,u+.072*h,.0105*h)+o*en((p-u-.085*h)/.006)*en((l+.04-p)/.03)+a*qt(p,l,c)+d*qt(p,l+.17,.035)+(f?f(p,u,l):0)},Du=(i,t,e,n,s,r,a,o=220)=>{let l="";for(let c=0;c<=o;c++){let h=r+(a-r)*c/o;l+=(c?"L":"M")+(t+(h-r)*n).toFixed(1)+" "+(e-i(h)*s).toFixed(1)}return l},yc=(i,t,e,n,s)=>{let r="",a="";for(let o=0;o*s<=e+.1;o++)o%5?r+=`M${i+o*s} ${t}v${n}`:a+=`M${i+o*s} ${t}v${n}`;for(let o=0;o*s<=n+.1;o++)o%5?r+=`M${i} ${t+o*s}h${e}`:a+=`M${i} ${t+o*s}h${e}`;return`<rect x="${i}" y="${t}" width="${e}" height="${n}" fill="#fff7f8"/><path d="${r}" stroke="#fcdfe5" stroke-width=".8"/><path d="${a}" stroke="#f3b3c1"/>`},br=(i,t,e,n)=>`<svg class="sch" viewBox="0 0 ${i} ${t}" role="img" aria-label="${n}">${e}</svg>`,me=(i,t,e,n={})=>`<text x="${i}" y="${t}" text-anchor="${n.a||"middle"}" font-size="${n.z||15}" font-weight="${n.w||600}" fill="${n.c||Zn}">${e}</text>`,vc=(i,t,e,n,s=ci,r)=>`<path d="M${i} ${e-6}v12M${t} ${e-6}v12M${i} ${e}H${t}" stroke="${s}" stroke-width="2.500" fill="none"/>${me((i+t)/2,r?e-10:e+20,n,{c:s,w:700})}`;function li(i,t={}){let e=i.length;return`<div class="minis" style="--n:${t.n||Math.min(e,4)}">${i.map(([n,s,r,a])=>{let o=t.a??0,l=t.b??.72,c=(l-o)*25*8,h=t.h||128,u=(t.z??.66)*h;return`<figure><svg class="sch" viewBox="0 0 ${c} ${h}" aria-hidden="true">${yc(0,0,c,h,8)}${a?a(d=>(d-o)*200,d=>u-d*80):""}<path d="${Du(s,0,u,200,80,o,l)}" fill="none" stroke="${Zn}" stroke-width="2.600" stroke-linejoin="round"/></svg><figcaption><strong>${n}</strong>${r?" "+r:""}</figcaption></figure>`}).join("")}</div>`}var Uu={parts(){let i=_e({u:.05}),t=n=>40+n*760,e=n=>210-n*125;return br(640,330,yc(40,30,580,230,30.4/2)+`<rect x="${t(.02)}" y="30" width="${t(.12)-t(.02)}" height="230" fill="#0a7f7822"/><rect x="${t(.175)}" y="30" width="${t(.265)-t(.175)}" height="230" fill="#c8155022"/><rect x="${t(.265)}" y="30" width="${t(.355)-t(.265)}" height="230" fill="#ffd23f55"/><path d="${Du(i,40,210,760,125,0,.76)}" fill="none" stroke="${Zn}" stroke-width="3.500" stroke-linejoin="round"/>`+me(t(.072),180,"P")+me(t(.222)+17,78,"R")+me(t(.19)-9,236,"Q")+me(t(.252)+12,252,"S")+me(t(.46),162,"T")+me(t(.63),196,"U",{z:13})+`<circle cx="${t(.27)}" cy="${e(0)}" r="5.500" fill="${je}"/><path d="M${t(.27)} ${e(0)-8}L${t(.3)} 140" stroke="${je}" stroke-width="1.500"/>`+me(t(.3)+4,134,"J point",{c:je,z:14})+me(t(.315),226,"ST",{z:14})+vc(t(.02),t(.18),282,"PR interval")+vc(t(.18),t(.27),282,"QRS",je)+vc(t(.18),t(.555),20,"QT interval",Zn,0),"One heartbeat with every part named")},names(){let i=t=>e=>{let n=0;return t.forEach(([s,r],a)=>n+=.68*s*qt(e,.07+a*.03,r||.0105)),n};return li([["R","only one bump up",i([[0],[1]])],["qR","small down first",i([[-.16],[1]])],["rS","small up, big down",i([[.25],[-.95]])],["QS","only down",i([[0],[-.95,.016]])],["rSR\u2032","up, down, up again",t=>.28*qt(t,.05,.009)-.34*qt(t,.078,.01)+.62*qt(t,.122,.017)],["qRs","all three",i([[-.14],[1],[-.28]])]].map(([t,e,n])=>[t,n,e]),{b:.2,n:6,h:150,z:.55})},pwave(){let i=t=>e=>t(e)+.9*qt(e,.262,.012)-.2*qt(e,.292,.011);return li([["Normal",i(t=>.15*qt(t,.09,.024)),"smooth, under 2.5 mm"],["Right atrium big",i(t=>.33*qt(t,.085,.021)),"tall and pointed"],["Left atrium big",i(t=>.16*qt(t,.07,.02)+.17*qt(t,.125,.021)),"wide, two humps"],["From below",i(t=>-.14*qt(t,.15,.021)),"upside down in II"]],{b:.4,h:150})},pr(){let i=e=>_e({pr:e,tp:e+.29}),t=e=>(n,s)=>`<rect x="${n(.02)}" y="0" width="${n(e+.02)-n(.02)}" height="128" fill="#0a7f7826"/>`;return li([["Short","",.09],["Normal","",.16],["Long","",.28]].map(([e,,n])=>[e,n===.09?_e({pr:.1,tp:.4,add:(s,r)=>s<r+.048&&s>r-.02?.3*(s-r+.02)/.068:.3*qt(s,r+.048,.009)*(s>=r+.048)}):i(n),{Short:"under 0.12 s, here with a delta wave",Normal:"0.12 to 0.20 s",Long:"over 0.20 s"}[e],t(n)]),{n:3})},bbb(){let i=e=>e+0,t={r1:e=>.3*qt(e,.1,.01)-.42*qt(e,.13,.012)+.9*qt(e,.19,.02)-.24*qt(e,.4,.045),r6:e=>-.07*qt(e,.09,.007)+.9*qt(e,.12,.012)-.42*qt(e,.18,.026)+.25*qt(e,.41,.045),l1:e=>.1*qt(e,.1,.009)-1*qt(e,.155,.027)+.33*qt(e,.41,.055),l6:e=>.75*qt(e,.12,.018)+.72*qt(e,.175,.02)-.22*qt(e,.41,.05)};return li([["RBBB, V1",t.r1,"up, down, up"],["RBBB, V6",t.r6,"wide S"],["LBBB, V1",t.l1,"deep and wide"],["LBBB, V6",t.l6,"wide, notched R"]],{b:.58,h:170,z:.55})},rprog(){return li([[.2,-.95,-.05],[.42,-1.2,.35],[.8,-.85,.42],[1.2,-.45,.4],[1.12,-.22,.32],[.9,-.1,.26]].map(([t,e,n],s)=>["V"+(s+1),_e({r:t,s:e,T:n,q:s>3?-.08:0,p:.07}),s===2?"R and S about equal here or in V4":""]),{n:6,h:240,z:.52,a:.1,b:.62})},st(){let i=(t,e,n)=>0;return li([["Curved like a smile",_e({st:.2,T:.35}),"often harmless or pericarditis"],["Straight or a frown",_e({T:0,add:(t,e,n)=>.42*en((t-e-.07)/.008)*en((n+.03-t)/.03)+.1*qt(t,.36,.06)}),"think heart attack"],["Flat, down",_e({st:-.2,T:.12}),"ischaemia"],["Sloping down",_e({T:-.16,add:(t,e,n)=>-(.08+.9*Math.max(0,t-e-.08))*en((t-e-.085)/.006)*en((n-.02-t)/.02)}),"ischaemia, most worrying"],["Sloping up",_e({T:.25,add:(t,e,n)=>-(.22-1.5*Math.max(0,t-e-.08))*en((t-e-.085)/.006)*en((e+.21-t)/.006)}),"often just a fast rate"],["Scooped",_e({T:.08,add:(t,e,n)=>-.2*Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,(t-e-.08)/.2))))}),"digoxin"]],{n:3,h:150})},tw(){return li([["Normal",_e({}),"slow up, fast down"],["Pointed",_e({T:.85,tw:.026}),"high potassium"],["Huge and broad",_e({T:.95,tw:.062}),"first minutes of a heart attack"],["Upside down",_e({T:-.35,tw:.04}),"ischaemia, strain, lung clot"],["Up then down",_e({T:0,add:(i,t,e)=>.24*qt(i,e-.05,.035)-.34*qt(i,e+.035,.028)}),"Wellens"],["Flat with a U",_e({T:.05,u:.14}),"low potassium"]],{n:3,b:.8,h:160})},qs(){return li([["Normal q",_e({q:-.1}),"thin and shallow"],["Scar",_e({q:0,r:.6,T:-.15,add:(i,t)=>-.5*qt(i,t+.018,.015)}),"0.03 s wide, 1 mm deep or more"],["Digoxin and fast rates",_e({q:0,r:.9,st:-.08}),"no Q: do not mistake a sinking ST for one"]].slice(0,2),{n:3,h:150,z:.6})},evo(){return li([["First minutes",_e({T:.8,tw:.06}),"tall, broad T"],["Hours",_e({T:.1,add:(i,t,e)=>.55*en((i-t-.065)/.009)*en((e+.03-i)/.03)}),"ST climbs"],["Half a day",_e({r:.5,q:0,T:-.12,add:(i,t,e)=>-.4*qt(i,t+.016,.014)+.3*en((i-t-.08)/.007)*en((e-.02-i)/.03)}),"Q appears, T turns over"],["Days",_e({r:.4,q:0,s:-.05,T:-.4,add:(i,t)=>-.55*qt(i,t+.016,.015)}),"ST back down, T deeply down"],["Weeks",_e({r:.5,q:0,s:-.05,T:.2,add:(i,t)=>-.55*qt(i,t+.016,.015)}),"often only the Q stays"]],{n:5,h:160})},rates(){return br(640,150,yc(20,20,600,90,8)+[300,150,100,75,60,50].map((t,e)=>`<path d="M${20+(e+1)*40*1} 20v90" stroke="${je}" stroke-width="3"/>`+me(20+(e+1)*40,136,t,{w:800,z:16,c:je})).join("")+`<path d="M6 84h5l3 8 6-66 6 74 4-16h8" fill="none" stroke="${Zn}" stroke-width="3"/>`+me(460,60,"Start on an R wave.",{a:"middle"})+me(460,82,"Count down at each thick line.",{a:"middle"}),"Counting down 300, 150, 100, 75, 60, 50 at each thick line")},tri(){return br(420,350,`<path d="M210 28c-22 0-34 18-30 40 2 14 12 20 12 32-26 8-62 10-78 30L70 210M210 28c22 0 34 18 30 40-2 14-12 20-12 32 26 8 62 10 78 30l44 80M130 160v120l-6 60M290 160v120l6 60" fill="none" stroke="#eab3c3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M92 130H328L210 310z" fill="#fff" fill-opacity=".75" stroke="${Zn}" stroke-width="3"/>`+["M112 130H300","M106 148L196 288","M314 148L224 288"].map((i,t)=>`<path d="${i}" stroke="${[je,ci,"#7a3fc4"][t]}" stroke-width="6" marker-end="url(#ar${t})"/><defs><marker id="ar${t}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${[je,ci,"#7a3fc4"][t]}"/></marker></defs>`).join("")+me(210,118,"Lead I",{c:je,w:800,z:18})+me(112,232,"Lead II",{c:ci,w:800,z:18})+me(312,232,"Lead III",{c:"#7a3fc4",w:800,z:18})+[[82,122,"RA"],[338,122,"LA"],[210,334,"LL"]].map(([i,t,e])=>`<circle cx="${i}" cy="${t}" r="19" fill="${Zn}"/>`+me(i,t+5,e,{c:"#fff",w:800})).join(""),"Einthoven triangle: lead I from right arm to left arm, lead II from right arm to left leg, lead III from left arm to left leg")},cross(){let i=[205,150],t=[["V1",118,"#d1174f"],["V2",96],["V3",74],["V4",52],["V5",26],["V6",2]].map(([e,n])=>{let s=n*Math.PI/180;return[e,i[0]+Math.cos(s)*172,i[1]+Math.sin(s)*118,Math.cos(s),Math.sin(s)]});return br(430,310,'<ellipse cx="205" cy="150" rx="180" ry="124" fill="#ffdfe6" stroke="#d59bad" stroke-width="4"/><ellipse cx="100" cy="140" rx="62" ry="82" fill="#fff" opacity=".7"/><ellipse cx="322" cy="136" rx="52" ry="78" fill="#fff" opacity=".7"/><circle cx="205" cy="46" r="17" fill="#eab3c3"/><path d="M182 262h46" stroke="#eab3c3" stroke-width="12" stroke-linecap="round"/><path d="M160 178c-6-36 20-58 52-50 40 6 66 30 58 56-8 28-40 40-66 34-24-4-40-16-44-40z" fill="#ee7f99"/><path d="M196 166c12-26 42-22 52 0 4 20-14 34-32 30-14-4-24-14-20-30z" fill="#c81550"/><path d="M188 146c-8 24 0 48 20 66" stroke="#7a1140" stroke-width="8" fill="none"/>'+t.map(([e,n,s,r,a])=>`<path d="M${n} ${s}L${n-r*70} ${s-a*60}" stroke="${ci}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${n}" cy="${s}" r="16" fill="${ci}"/>`+me(n,s+5,e,{c:"#fff",w:800,z:13})).join("")+me(205,20,"Back",{z:13})+me(205,304,"Front",{z:13})+me(172,206,"RV",{z:12,c:"#fff"})+me(222,180,"LV",{z:12,c:"#fff"}),"Slice through the chest seen from above, front at the bottom: V1 and V2 face the right ventricle and septum, V3 and V4 the front wall, V5 and V6 the side wall")},loops(){let i=(e,n,s)=>`<figure><svg class="sch" viewBox="0 0 200 190" aria-hidden="true"><path d="M58 30c-26 4-34 30-24 54h132c10-26 0-52-26-54-16-4-26 6-41 6s-26-10-41-6z" fill="#ffd3de" stroke="#d59bad" stroke-width="3"/><path d="M36 90h128c2 40-24 72-62 90-40-18-66-50-66-90z" fill="#ffe7ec" stroke="#d59bad" stroke-width="3"/><circle cx="100" cy="86" r="7" fill="${Zn}"/><path d="M100 92v22M100 114l-22 36M100 114l24 36" stroke="${Zn}" stroke-width="3" fill="none"/>${e}</svg><figcaption><strong>${n}</strong> ${s}</figcaption></figure>`,t=(e,n=je)=>`<path d="${e}" fill="none" stroke="${n}" stroke-width="5" stroke-linecap="round" marker-end="url(#h)"/>`;return`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="h" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.600" markerHeight="3.600" orient="auto"><path d="M0 0L10 5L0 10z" fill="${je}"/></marker></defs></svg><div class="minis" style="--n:4">${i(t("M56 46q12-10 20 2")+t("M120 44q18-4 20 12")+t("M92 62q-14 6-24-4")+t("M132 74q-12-12-24-4")+t("M46 70q2-10 12-10"),"AF","many small waves, no order")}${i(t("M72 40a22 18 0 1 0 6 2"),"Flutter","one big loop in the right atrium")}${i(t("M92 78a16 16 0 1 0 14-2"),"AVNRT","a tiny loop at the AV node")}${i(t("M106 92q6 40 40 40")+t("M158 116q14-30-4-52")+t("M140 54q-20 6-32 22")+`<path d="M164 72v32" stroke="${r_}" stroke-width="9"/>`,"AVRT","a loop through an extra cable (yellow)")}</div>`},charge(){let i=(t,e)=>`<g transform="translate(${t} 92)"><rect width="56" height="40" rx="12" fill="${e?"#ffd23f":"#fff"}" stroke="${Zn}" stroke-width="2"/>${me(28,-6,e?"\u2212":"+",{w:800,z:18})}${me(28,26,e?"+":"\u2212",{w:800,z:18})}</g>`;return br(600,190,[0,1,2,3,4,5,6].map(t=>i(60+t*60,t<4)).join("")+`<path d="M100 164h230" stroke="${je}" stroke-width="6" marker-end="url(#hc)"/><defs><marker id="hc" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.600" markerHeight="3.600" orient="auto"><path d="M0 0L10 5L0 10z" fill="${je}"/></marker></defs>`+me(215,186,"the wave moves this way",{c:je,z:14})+[[30,"Electrode A: goes down"],[540,"Electrode B: goes up"]].map(([t,e],n)=>`<circle cx="${t}" cy="112" r="14" fill="${ci}"/>`+me(n?500:112,42,e,{c:ci})+`<path d="M${t} 98V52" stroke="${ci}" stroke-width="2" stroke-dasharray="4 4"/>`).join(""),"A row of heart cells: switched-on cells are negative outside, resting cells positive outside")}};var Fu=(i,t)=>`<div class="tw"><table class="tb">${t?`<thead><tr>${t.map(e=>`<th scope="col">${e}</th>`).join("")}</tr></thead>`:""}<tbody>${i.map(e=>`<tr>${e.map((n,s)=>s?`<td>${n}</td>`:`<th scope="row">${n}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;var ys={I:["Right arm to left arm","Looks at the side wall from the left.",0],II:["Right arm to left leg","Looks along the heart\u2019s own direction, so it is usually the tallest.",60],III:["Left arm to left leg","Looks at the lower wall from the right.",120],aVR:["The right arm","Looks from the right shoulder. Everything moves away from it, so it should point down.",-150],aVL:["The left arm","Looks at the high side wall.",-30],aVF:["The left leg","Looks straight up at the lower wall.",90],V1:["4th rib space, right edge of the breastbone","Looks at the septum and the right ventricle."],V2:["4th rib space, left edge of the breastbone","Looks at the septum."],V3:["Halfway between V2 and V4","Looks at the front wall."],V4:["5th rib space, on the line down from the middle of the collarbone","Looks at the front wall and the tip."],V5:["Same level as V4, at the front fold of the armpit","Looks at the side wall."],V6:["Same level as V4, in the middle of the armpit","Looks at the side wall."]},a_={V1:[139,166],V2:[165,166],V3:[181,181],V4:[199,196],V5:[222,196],V6:[245,196]},o_={RA:[53,242],LA:[251,242],RL:[118,336],LL:[186,336]};function Ou(i,t={}){let e=[0,1,2,3,4,5].map(s=>{let r=98+s*30;return`<path d="M146 ${r}C120 ${r-8} 92 ${r+4} 78 ${r+28}M158 ${r}C184 ${r-8} 212 ${r+4} 226 ${r+28}"/>`}).join(""),n=(s,[r,a],o=11)=>`<g class="el ${i.includes(s)?"on":""}" ${t.tap?`data-l="${s}"`:""}><circle cx="${r}" cy="${a}" r="${o}"/><text x="${r}" y="${a+4}">${s}</text></g>`;return`<svg class="torso" viewBox="20 0 264 350" role="img" aria-label="Chest with electrode positions"><path class="skin" d="M126 8h52v34c4 14 26 18 48 26 20 7 30 24 34 48l16 116c2 12-18 16-22 4l-20-88-4 72 8 130H66l8-130-4-72-20 88c-4 12-24 8-22-4l16-116c4-24 14-41 34-48 22-8 44-12 48-26z"/><g class="ribs">${e}<path d="M146 78v150c0 14 12 14 12 0V78z" class="st"/><path d="M144 76C120 66 96 70 80 82M160 76c24-10 48-6 64 6" class="cl"/></g><path class="mid" d="M199 74v176"/>${t.heart===!1?"":'<path class="hrt" d="M150 140c-16-14-32 2-26 20 6 22 38 40 62 48 8-22 14-48 2-62-10-12-28-14-38-6z"/>'}${t.extra||""}${t.noV?"":Object.entries(a_).map(([s,r])=>n(s,r)).join("")}${t.limb===!1?"":Object.entries(o_).map(([s,r])=>n(s,r,13)).join("")}</svg>`}var Bu={I:["RA","LA"],II:["RA","LL"],III:["LA","LL"],aVR:["RA"],aVL:["LA"],aVF:["LL"]};function ku(i,t,e,n,s){let r=Kn(i,s,s),a=s/2,o=a-30,l=Math.max(0,Math.min(t.v.I.length-1,Math.round(n*t.fs))),c=t.v.I[l],h=t.v.aVF[l]*1.1547,u=ys[e][2]*Math.PI/180,d=o*.92;r.clearRect(0,0,s,s),r.fillStyle="#fff",r.beginPath(),r.arc(a,a,o,0,7),r.fill(),r.font="800 14px Gabarito,sans-serif",r.textAlign="center",r.textBaseline="middle";for(let[y,m]of Object.entries(ys)){if(m[2]==null)continue;let g=m[2]*Math.PI/180,b=y===e;r.strokeStyle=b?"#0a7f78":"#dfb9c6",r.lineWidth=b?4:1.5,r.beginPath(),r.moveTo(a-(b?Math.cos(g)*o:0),a-(b?Math.sin(g)*o:0)),r.lineTo(a+Math.cos(g)*o,a+Math.sin(g)*o),r.stroke(),r.fillStyle=b?"#075e59":dn.ink,r.fillText(y,a+Math.cos(g)*(o+17),a+Math.sin(g)*(o+17))}r.strokeStyle="#f3a0b6",r.lineWidth=2,r.beginPath();for(let y=Math.max(0,l-90);y<=l;y++){let m=a+t.v.I[y]*d,g=a+t.v.aVF[y]*1.1547*d;y===Math.max(0,l-90)?r.moveTo(m,g):r.lineTo(m,g)}r.stroke();let f=c*Math.cos(u)+h*Math.sin(u);r.strokeStyle="#0a7f7899",r.setLineDash([4,4]),r.beginPath(),r.moveTo(a+c*d,a+h*d),r.lineTo(a+Math.cos(u)*f*d,a+Math.sin(u)*f*d),r.stroke(),r.setLineDash([]);let p=Math.hypot(c,h)*d;if(p>5){let y=Math.atan2(h,c);r.strokeStyle=r.fillStyle="#d1174f",r.lineWidth=6,r.lineCap="round",r.beginPath(),r.moveTo(a,a),r.lineTo(a+Math.cos(y)*(p-8),a+Math.sin(y)*(p-8)),r.stroke(),r.save(),r.translate(a+c*d,a+h*d),r.rotate(y);let m=Math.min(13,p*.6);r.beginPath(),r.moveTo(4,0),r.lineTo(-m,-m*.75),r.lineTo(-m,m*.75),r.fill(),r.restore()}return r.fillStyle="#0a7f78",r.beginPath(),r.arc(a+Math.cos(u)*f*d,a+Math.sin(u)*f*d,6,0,7),r.fill(),f}var l_="https://farhanchaudhary3.gumroad.com/l/my-first-ecg",Q=(i,t=document)=>t.querySelector(i),un=(i,t=document)=>[...t.querySelectorAll(i)],Ne=Q("#app"),Jn=matchMedia("(prefers-reduced-motion:reduce)").matches,Wu="fd-ecg",Te={les:[],cases:{},card:{},seen:0,right:0};try{let i=JSON.parse(localStorage.getItem(Wu));if(i&&typeof i=="object"){i.plan&&Array.isArray(i.plan.days)&&Array.isArray(i.plan.off)&&/^\d{4}-\d\d-\d\d$/.test(i.plan.start)&&(Te.plan=i.plan);for(let t of["les","cases","card","seen","right"])typeof i[t]==typeof Te[t]&&Array.isArray(i[t])===Array.isArray(Te[t])&&(Te[t]=i[t])}}catch{}var Go=()=>{try{localStorage.setItem(Wu,JSON.stringify(Te))}catch{}},c_=864e5,Xu=()=>{let i=new Date;return Math.floor((i-i.getTimezoneOffset()*6e4)/c_)},h_=[0,1,3,7,16,35];function u_(i,t){let e=Te.card[i]||{b:0,n:0,r:0};e.n++,t?(e.r++,e.b=Math.min(5,e.b+1)):e.b=0,e.d=Xu()+h_[e.b],Te.card[i]=e,Te.seen++,t&&Te.right++,Go(),$u()}var qu=()=>fn.filter(i=>{let t=Te.card[i.id];return t&&t.d<=Xu()}).map(i=>i.id),$u=()=>{let i=qu().length,t=Q("#due");t.textContent=i||"",t.hidden=!i},Ut=null;try{Ut=Cu()}catch(i){console.warn("3D is off",i)}var zu=()=>innerWidth<720,Re=[],d_=performance.now(),f_=0,Vu=i=>i.chaos?.5:i.q.some(t=>t.k!=="n")?.52:.62;function tn(i,t,e={}){let n=()=>e.t0??(a.sig.p.length||a.sig.chaos||a.sig.flat?0:1),s=document.createElement("canvas");s.className="ecg",s.setAttribute("role","img"),s.setAttribute("aria-label",e.label||"ECG rhythm strip"),i.append(s);let r=document.createElement("canvas"),a={sig:t,o:e,cv:s,t:0,start:null,layout(){let o=Math.floor(i.clientWidth);if(!o)return;let l=e.mm||(o<520?3.7:4),c=Math.floor(o/(l*5))*l*5,h=e.h||(t.chaos?30:25),u=Math.ceil(c/(25*l)*100)/100,d=e.rows||Math.max(1,Math.ceil((e.dur||6)/u-.15));Object.assign(this,{w:c,mm:l,rowT:c/(25*l),rows:d,h:h*l,dur:d*c/(25*l)});let f=Kn(r,c,d*(h*l+8)-8);f.clearRect(0,0,c,9999);for(let p=0;p<d;p++){let y=p*(h*l+8),m=y+(e.z||Vu(t))*h*l;f.save(),f.beginPath(),f.rect(0,y,c,h*l),f.clip(),$o(f,0,y,c,h*l,l);let g=n()+p*this.rowT;this.marks&&p_(f,this,g,y,m),Pr(f,this.sig,e.lead||"II",0,m,c,l,g,{lw:o<520?1.9:2.2}),f.restore()}Kn(s,c,d*(h*l+8)-8),this.paint()},paint(){if(!this.w)return;let o=s.width/this.w,l=s.getContext("2d");if(l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,s.width,s.height),l.drawImage(r,0,0),l.setTransform(o,0,0,o,0,0),e.still)return;let c=Math.min(this.rows-1,Math.floor(this.t/this.rowT)),h=(this.t-c*this.rowT)*25*this.mm,u=c*(this.h+8),d=u+(e.z||Vu(this.sig))*this.h,f=this.sig.v[e.lead||"II"],p=f[Math.min(f.length-1,Math.round((n()+this.t)*this.sig.fs))]||0;l.fillStyle="#0a7f7822",l.fillRect(Math.max(0,h-16),u,Math.min(16,h),this.h),l.strokeStyle="#0a7f78",l.lineWidth=2,l.beginPath(),l.moveTo(h,u),l.lineTo(h,u+this.h),l.stroke(),l.fillStyle="#0a7f78",l.beginPath(),l.arc(h,Math.max(u+6,Math.min(u+this.h-6,d-p*10*this.mm)),5.5,0,7),l.fill()},tick(o){e.manual||(this.start??=o,this.t=Jn?.45:(o-this.start)/1e3*(e.speed||1)%this.dur,this.paint())},now(){return n()+this.t}};return a.layout(),Re.push(a),a}function p_(i,t,e,n,s){let r=a=>(a-e)*25*t.mm;i.font="800 13px Gabarito,sans-serif",i.textAlign="center";for(let a of t.sig.p){let o=r(a.t+.05);o>-9&&o<t.w+9&&(i.fillStyle=a.q==null?"#ffd23f":"#bfeae5",i.fillRect(r(a.t),n,.105*25*t.mm,t.h),i.fillStyle="#075e59",i.fillText("P",o,n+15))}for(let a of t.sig.q){let o=a.k!=="n",l=o?.14:.09,c=r(a.t+l/2);c>-9&&c<t.w+9&&(i.fillStyle=o?"#ffc2a1":"#ffd0dc",i.fillRect(r(a.t),n,l*25*t.mm,t.h),i.fillStyle="#9c0f3a",i.fillText("QRS",c,n+t.h-6))}}function Tr(i,t,e={}){let n=document.createElement("canvas");n.className="ecg",n.setAttribute("role","img"),n.setAttribute("aria-label","12-lead ECG"),i.append(n);let s=document.createElement("canvas"),r={sig:t,o:e,cv:n,hi:e.hi||[],t:0,start:null,layout(){let a=i.clientWidth;if(!a)return;let o=a<620,l=o?2:4,c=o?a/(l*2.35*25):a/(l*2.5*25),h=a/l,u=(o?22:24)*c,d=o?[0,6,1,7,2,8,3,9,4,10,5,11]:[0,3,6,9,1,4,7,10,2,5,8,11],f=12/l;Object.assign(this,{w:a,mm:c,yR:f*u,rh:u,dur:a/(25*c)});let p=Kn(s,a,(f+1)*u);$o(p,0,0,a,(f+1)*u,c),p.font=`800 ${o?14:15}px Gabarito,sans-serif`,p.textAlign="left";let y=m=>d.forEach((g,b)=>m(Ir[g],b%l*h,(b/l|0)*u,b%l));this.hit=(m,g)=>{let b=Math.floor(m/h),A=Math.floor(g/u),T=A*l+b;return A<f&&Ir[d[T]]},y((m,g,b)=>{this.hi.includes(m)&&(p.fillStyle="#ffd23f55",p.fillRect(g+1,b+1,h-2,u-2))}),y((m,g,b,A)=>{p.save(),p.beginPath(),p.rect(g,b-u*.5,h,u*1.75),p.clip(),Pr(p,t,m,g,b+u*.6,h,c,o?0:A*2.5,{lw:o?1.5:1.7}),p.restore()}),y((m,g,b,A)=>{p.fillStyle="#fff7f8dd",p.fillRect(g+3,b+3,p.measureText(m).width+8,19),p.fillStyle=this.hi.includes(m)?"#9c0f3a":dn.ink,p.fillText(m,g+7,b+18),A&&(p.strokeStyle="#c98a9a",p.lineWidth=1,p.beginPath(),p.moveTo(g,b+u*.35),p.lineTo(g,b+u*.7),p.stroke())}),p.save(),p.beginPath(),p.rect(0,this.yR,a,u),p.clip(),Pr(p,t,"II",0,this.yR+u*.6,a,c,0,{lw:o?1.5:1.7}),p.restore(),p.fillStyle=dn.ink,p.fillText("II",7,this.yR+18),Kn(n,a,(f+1)*u),this.paint()},paint(){if(!this.w)return;let a=n.width/this.w,o=n.getContext("2d");o.setTransform(1,0,0,1,0,0),o.drawImage(s,0,0),o.setTransform(a,0,0,a,0,0);let l=this.t*25*this.mm;o.strokeStyle="#0a7f78",o.lineWidth=2,o.beginPath(),o.moveTo(l,this.yR+2),o.lineTo(l,this.yR+this.rh-2),o.stroke()},tick(a){this.start??=a,this.t=Jn?.45:(a-this.start)/1e3%this.dur,this.paint()},now(){return this.t}};return r.layout(),Re.push(r),r}function Yu(i){if(f_=requestAnimationFrame(Yu),document.hidden)return;for(let e of Re)e.tick(i);let t=Re.find(e=>!e.o.quiet);Ut&&Ut.el.isConnected&&Ut.draw(t&&t.sig,t?t.now():0,(i-d_)/1e3,Jn,t&&t.tq?t.tq():null)}function bn(i="face",t={}){typeof t=="string"&&(t={});let e=Q(".hbox");!Ut||!e||(Ut.own=0,Ut.pr=160,Ut.glow=!1,Ut.wire=!1,Ut.scenario("norm"),Ut.map(0),e.append(Ut.el,Ut.over),Ut.mode(i),Ut.label(t.label||null),Ut.view(t.view||"front"),Ut.spin(t.view?0:1),Ut.size())}function m_(i,t={}){let e=document.createElement("div");e.className="htools";let n=(s,r,a)=>{let o=document.createElement("div");o.className="seg",s.forEach(([l,c])=>{let h=document.createElement("button");h.textContent=c,h.setAttribute("aria-pressed",l===r),h.onclick=()=>{un("button",o).forEach(u=>u.setAttribute("aria-pressed",u===h)),a(l)},o.append(h)}),e.append(o)};return t.layers&&n([["face","Outside"],["vessels","Arteries"],["cut","Cut open"],["wires","Wiring"]],t.cur||"face",s=>{Ut.mode(s),Ut.label({face:"out",vessels:"ves",cut:"cut",wires:"wire"}[s]),Ut.size()}),n([["front","Front"],["left","Left"],["back","Back"],["below","Below"]],t.v??"front",s=>Ut.view(s)),i.append(e),e}var Ss=(i,t=Math.random)=>{i=[...i];for(let e=i.length-1;e>0;e--){let n=t()*(e+1)|0;[i[e],i[n]]=[i[n],i[e]]}return i};function Mc(i,{q:t,a:e,why:n},s){let r=document.createElement("div");r.className="ask";let a=document.createElement("h3");a.textContent=t;let o=document.createElement("div");o.className="opts";let l=document.createElement("div");return l.className="fb",l.setAttribute("role","status"),r.append(a,o,l),i.append(r),Ss(e).forEach(c=>{let h=document.createElement("button");h.textContent=c,h.onclick=()=>{let u=c===e[0];un("button",o).forEach(d=>{d.disabled=!0,d.textContent===e[0]?d.classList.add("ok"):d===h&&d.classList.add("no")}),l.className="fb "+(u?"good":"bad"),l.innerHTML=`<strong>${u?"Right!":"Not this time."}</strong> <span></span>`,Q("span",l).textContent=n,Ut&&(Ut.mood=u?"happy":"sad"),s&&s(u,l)},o.append(h)}),r}var wr=(i,t,e)=>{let n=document.createElement("button");return n.className="btn "+(t||""),n.textContent=i,n.onclick=e,n},Vo=(i="")=>`<div class="hbox ${i}"></div>`,wn={};wn.learn=i=>{let t=Yn.find(l=>l.id===i);if(t&&t.lock){Sn(Ne,"lesson",1,t);return}if(!t){let l=Yn.find(h=>!h.lock&&!Te.les.includes(h.id)),c=[...new Set(Yn.map(h=>h.g))];Ne.innerHTML=`<section class="hero"><div><h1>Read an ECG without panic</h1><p>From the first wave to the blocked artery. The heart beside you is a real one, from a body scan, and it beats exactly like the ECG.</p><a class="btn" href="#learn/${(l||Yn[0]).id}">${Te.les.length?l?"Next lesson: "+l.t:"Repeat the lessons":"Start free with lesson 1"}</a><a class="btn alt" href="${l_}">Get the full guide, $6</a><p class="fine">Free to try: 3 lessons, part of the Lead Lab, 8 ECGs, a quiz and one patient. <a href="#have">I already bought it</a></p></div><div><div class="hbox big"></div><div id="ht"></div></div></section><div class="card flush" id="hs"></div>${c.map(h=>`<h2>${h}</h2><ol class="path">${Yn.filter(u=>u.g===h).map(u=>{let d=Yn.indexOf(u);return`<li class="${Te.les.includes(u.id)?"done":u.lock?"lock":""}"><a href="#learn/${u.id}"><i>${Te.les.includes(u.id)?'<svg viewBox="0 0 24 24"><path d="M5 13l5 5L20 7"/></svg><span class="sr">Done</span>':u.lock?'<svg viewBox="0 0 24 24" class="lk"><path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3"/></svg><span class="sr">In the full guide</span>':d+1}</i><span><strong>${u.t}</strong>${u.s}</span></a></li>`}).join("")}</ol>`).join("")}`,tn(Q("#hs"),ge(Ie.sinus,3),{dur:5,label:"Normal heartbeat on ECG paper"}),bn("face",{label:innerWidth>560?"out":null}),Ut&&m_(Q("#ht"),{layers:1});return}let e=Yn.indexOf(t),n=Yn[e+1],s=Yn[e-1];Ne.innerHTML=`<a class="back" href="#learn">All lessons</a><h1 class="sm">${e+1}. ${t.t}</h1><p class="lead">${t.in}</p><div id="w"></div><div class="book"><nav class="toc" aria-label="In this lesson"><strong>In this lesson</strong>${t.parts.map((l,c)=>`<button data-j="p${c}">${l[0]}</button>`).join("")}<button data-j="keys">Remember</button><button data-j="chk">Check yourself</button></nav><div class="text">${t.parts.map((l,c)=>`<section id="p${c}"><h2>${l[0]}</h2>${l[1]}</section>`).join("")}<section class="keys" id="keys"><h2>Remember</h2><ul class="clues">${t.key.map(l=>`<li>${l}</li>`).join("")}</ul><p class="trap"><strong>Common mistake.</strong> ${t.trap}</p>${t.more?`<a class="btn alt" href="${t.more[0]}">${t.more[1]}</a>`:""}</section></div></div><div class="card" id="chk"><h2>Check yourself</h2></div><div class="row pn">${s?`<a class="btn alt" href="#learn/${s.id}">Back: ${s.t}</a>`:""}</div>`,un(".toc button").forEach(l=>l.onclick=()=>Q("#"+l.dataset.j).scrollIntoView({behavior:Jn?"auto":"smooth",block:"start"})),Ar[t.w](Q("#w"));let r=0,a=0,o=()=>{Mc(Q("#chk"),{q:`${r+1}. ${t.qs[r][0]}`,a:t.qs[r][1],why:t.qs[r][2]},(l,c)=>{if(l&&a++,r++,r<t.qs.length)o();else{Ho("les:"+t.id),Te.les.includes(t.id)||(Te.les.push(t.id),Go());let h=document.createElement("div");h.className="card done",h.innerHTML=`<h3>${a} of ${t.qs.length} right. Lesson done.</h3><a class="btn" href="${n?"#learn/"+n.id:"#practice"}">${n?"Next: "+n.t:"All lessons done. Go to practice"}</a>`,Q("#chk").append(h)}})};o()};var Ms=i=>`<div class="two">${Vo()}<div>${i}</div></div>`,Li=(i,t,e,n,s,r=1)=>`<label class="rng"><span>${t}</span><output id="${i}o"></output><input type="range" id="${i}" min="${e}" max="${n}" value="${s}" step="${r}"></label>`,Ar={beat(i){i.innerHTML=Ms(`<div class="card flush" id="s"></div>${Li("t","Move through the beat",0,100,0)}<div class="row"><button class="btn alt" id="pl">Pause</button></div><p class="say" id="say" role="status"></p>`);let t=ge(pn(60,{pr:.18,jit:0}),1),e=tn(Q("#s"),t,{rows:1,mm:Math.min(11,Q("#s").clientWidth/(25*.95)),h:20,z:.68,t0:.02,manual:!0,label:"One heartbeat, enlarged"}),n=.35,s=[[0,.13,"Waiting","Nothing is happening yet. The heart is full of blood and ready."],[.13,.3,"P wave","The sinus node fires, and the atria switch on and squeeze."],[.3,.345,"PR segment","The signal waits in the AV node. This gives the ventricles time to fill."],[.345,.44,"QRS","The signal races down the wiring. The big ventricles switch on, so the wave is tall."],[.44,.54,"ST segment","All of the ventricle is switched on. The line should be flat here."],[.54,.78,"T wave","The ventricles recharge and get ready for the next beat."],[.78,9,"Rest","Everything is recharged. The heart relaxes and fills again."]],r=!Jn,a=0,o=0,l=Q("#t"),c=()=>{e.t=a*e.dur,e.paint(),l.value=a*100;let h=e.now(),u=s.find(d=>h<d[1]);Q("#to").textContent=u[2],Q("#say").textContent=u[3]};e.tick=h=>{let u=Math.min(.05,(h-o)/1e3);o=h,r&&(a=(a+u/6)%1,c())},l.oninput=()=>{r=!1,Q("#pl").textContent="Play",a=l.value/100,c()},Q("#pl").onclick=()=>{r=!r,Q("#pl").textContent=r?"Pause":"Play"},r||(Q("#pl").textContent="Play"),c(),bn("wires")},paper(i){i.innerHTML='<div class="card flush" id="s"></div><div class="nums"><p><b id="n1"></b>small squares</p><p><b id="n2"></b>big squares</p><p><b id="n3"></b>seconds</p></div><p class="say">Try this: measure from the start of the P wave to the start of the QRS. In this beat it is 4 small squares, 0.16 s.</p>';let t=Q("#s").clientWidth,e=t<520?7.4:9,n=ge(pn(75,{pr:.16,jit:0}),1),s=tn(Q("#s"),n,{rows:1,mm:e,h:26,quiet:!0,manual:!0,still:!0}),r=.35-.16,a=.35,o=s.cv;o.tabIndex=0,o.setAttribute("aria-label","Measuring ruler. Use the left and right arrow keys to move the second handle."),o.style.touchAction="pan-y";let l=p=>p*25*e,c=p=>Math.round(p*100)/100,h=()=>{s.paint();let p=o.getContext("2d");p.fillStyle="#0a7f7826",p.fillRect(l(Math.min(r,a)),0,Math.abs(l(a)-l(r)),s.h);for(let m of[r,a])p.strokeStyle=p.fillStyle="#0a7f78",p.lineWidth=2.5,p.beginPath(),p.moveTo(l(m),0),p.lineTo(l(m),s.h),p.stroke(),p.beginPath(),p.arc(l(m),s.h-17,13,0,7),p.fill(),p.fillStyle="#fff",p.fillRect(l(m)-4,s.h-22,2.5,10),p.fillRect(l(m)+1.5,s.h-22,2.5,10);let y=Math.abs(a-r);Q("#n1").textContent=(y/.04).toFixed(1).replace(".0",""),Q("#n2").textContent=(y/.2).toFixed(1).replace(".0",""),Q("#n3").textContent=y.toFixed(2)},u=0,d=p=>(p.clientX-o.getBoundingClientRect().left)/(25*e);o.onpointerdown=p=>{let y=d(p);u=Math.abs(y-r)<Math.abs(y-a)?1:2,o.setPointerCapture(p.pointerId),f(p)};let f=p=>{if(!u)return;let y=c(Math.max(0,Math.min(s.rowT,d(p))));u===1?r=y:a=y,h()};o.onpointermove=f,o.onpointerup=o.onpointercancel=()=>u=0,o.onkeydown=p=>{let y={ArrowLeft:-.02,ArrowRight:.02}[p.key];y&&(p.preventDefault(),a=c(Math.max(0,Math.min(s.rowT,a+y))),h())},s.after=h,h()},rate(i){i.innerHTML=Ms(`<div class="card flush" id="s"></div>${Li("r","Heart rate",35,190,75)}<p class="say" id="say" role="status"></p><p>Irregular rhythm? Count the QRS complexes in 10 seconds and multiply by 6.</p>`);let t,e=()=>{let n=+Q("#r").value;Q("#ro").textContent=n+" a minute";let s=300/n;Q("#say").textContent=`${s.toFixed(1)} big squares between two R waves. 300 divided by ${s.toFixed(1)} is ${n}. ${n<60?"Under 60 is slow.":n>100?"Over 100 is fast.":"60 to 100 is normal."}`;let r=ge(pn(n,{pr:Math.min(.16,.3*60/n),jit:0}),1);t?(t.sig=r,t.layout()):t=tn(Q("#s"),r,{dur:4})};Q("#r").oninput=e,e(),bn("face")},rhythm(i){let t=["sinus","af","svt","vt","mob1"],e={sinus:["Yes","Yes, all the same","Yes","Narrow"],af:["No, no pattern","No","There is no P","Narrow"],svt:["Yes, very fast","Hidden","Cannot see it","Narrow"],vt:["Yes","Not clear","No","Wide"],mob1:["No, but in groups","Yes","No, some P are alone","Narrow"]};i.innerHTML=`<div class="chips">${t.map((r,a)=>`<button data-k="${r}" aria-pressed="${!a}">Rhythm ${a+1}</button>`).join("")}</div>`+Ms('<div class="card flush" id="s"></div><label class="sw"><input type="checkbox" id="mk"><span>Show the P and QRS</span></label>')+'<ol class="four" id="f"></ol>';let n,s=r=>{un(".chips button",i).forEach(o=>o.setAttribute("aria-pressed",o.dataset.k===r));let a=ge(Ie[r],5);n?(n.sig=a,n.start=null,n.layout()):n=tn(Q("#s"),a,{dur:6}),Q("#f").innerHTML=["Is it regular?","Can you see P waves?","Is there one P for every QRS?","Is the QRS narrow or wide?"].map((o,l)=>`<li><details><summary>${o}</summary><p>${e[r][l]}</p></details></li>`).join("")+`<li><details><summary>So what is it?</summary><p><a href="#atlas/${r}">${Ie[r].name}</a></p></details></li>`};un(".chips button",i).forEach(r=>r.onclick=()=>s(r.dataset.k)),Q("#mk").onchange=r=>{n.marks=r.target.checked,n.layout()},s(t[0]),bn("face")},intervals(i){i.innerHTML=Ms(`<div class="card flush" id="s"></div>${Li("p","PR interval",10,36,16)}${Li("q","QRS width",7,18,9)}<div class="nums"><p><b>0.12 to 0.20 s</b>normal PR</p><p><b>under 0.12 s</b>normal QRS</p></div><p class="say" id="say" role="status"></p><p><strong>QT</strong> goes from the start of the QRS to the end of the T wave. It changes with the rate, so we use the corrected QTc. As a guide, over 450 ms in men and 460 ms in women is long. Over 500 ms is dangerous.</p>`);let t,e=()=>{let n=+Q("#p").value/100,s=+Q("#q").value/100;Q("#po").textContent=n.toFixed(2)+" s",Q("#qo").textContent=s.toFixed(2)+" s",Q("#say").textContent=`${n>.2?"PR is long: the AV node is slow.":n<.12?"PR is short: the signal may be using a shortcut around the AV node.":"PR is normal."} ${s>=.12?"QRS is wide: the signal is travelling through muscle, not the fast wiring.":s>.1?"QRS is slightly wide.":"QRS is normal."}`;let r=pn(68,{pr:n,jit:0});r.mod={qw:s/.09};let a=ge(r,1),o=Q("#s").clientWidth;t?(t.sig=a,t.layout()):t=tn(Q("#s"),a,{rows:1,mm:o<520?6:8,h:24}),t.marks=!1};Q("#p").oninput=Q("#q").oninput=e,e(),bn("wires")},axis(i){i.innerHTML=`<div class="axis"><canvas id="ax" class="dial" role="img" aria-label="Axis dial"></canvas><div>${Li("a","Axis",-170,180,50,5)}<div class="nums" id="th"></div><p class="say" id="say" role="status"></p></div></div>`;let t=()=>{let e=+Q("#a").value,n=e*Math.PI/180,s=Math.cos(n),r=Math.sin(n);Q("#ao").textContent=e+"\xB0";let a=e>=-30&&e<=90?"Normal axis":e<-30&&e>=-90?"Left axis":e>90?"Right axis":"Extreme axis";Q("#th").innerHTML=[["Lead I",s],["aVF",r]].map(([d,f])=>`<p><b>${Math.abs(f)<.1?"Half and half":f>0?"Mostly up":"Mostly down"}</b>${d}</p>`).join(""),Q("#say").textContent=a+(e<0&&e>=-30?". aVF is a little down, but as long as lead II is up this is still normal.":e>=-30&&e<=90?". Both leads look happy.":".");let o=Math.min(330,Q(".axis").clientWidth),l=Kn(Q("#ax"),o,o),c=o/2,h=c-34;l.clearRect(0,0,o,o);let u=(d,f,p)=>{l.fillStyle=p,l.beginPath(),l.moveTo(c,c),l.arc(c,c,h,d*Math.PI/180,f*Math.PI/180),l.fill()};u(-30,90,"#bfeae5"),u(-90,-30,"#ffe08a"),u(90,180,"#ffc2a1"),u(180,270,"#f3b3c1"),l.font="800 15px Gabarito,sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=dn.ink;for(let[d,f]of[["I",0],["aVF",90],["II",60],["aVL",-30],["III",120],["aVR",-150]]){let p=f*Math.PI/180;l.strokeStyle="#2d0b2255",l.lineWidth=d==="I"||d==="aVF"?2.5:1,l.beginPath(),l.moveTo(c,c),l.lineTo(c+Math.cos(p)*h,c+Math.sin(p)*h),l.stroke(),l.fillText(d,c+Math.cos(p)*(h+18),c+Math.sin(p)*(h+18))}l.strokeStyle=l.fillStyle="#d1174f",l.lineWidth=7,l.lineCap="round",l.beginPath(),l.moveTo(c,c),l.lineTo(c+s*h*.72,c+r*h*.72),l.stroke(),l.save(),l.translate(c+s*h*.86,c+r*h*.86),l.rotate(n),l.beginPath(),l.moveTo(8,0),l.lineTo(-13,-12),l.lineTo(-13,12),l.fill(),l.restore()};Q("#a").oninput=t,t(),addEventListener("resize",()=>Q("#ax")&&t(),{once:!0})},leads(i){let t={Inferior:["inf","The lower wall. Usually fed by the right coronary artery."],Anterior:["ant","The front wall and septum. Fed by the left anterior descending artery."],Lateral:["lat","The side wall. Often fed by the circumflex artery."]};i.innerHTML=`<div class="chips">${Object.keys(t).map((s,r)=>`<button data-k="${s}" aria-pressed="${!r}">${s}</button>`).join("")}</div><p class="say" id="say" role="status"></p><label class="sw"><input type="checkbox" id="mi"><span>Block this artery</span></label><div class="card flush" id="s"></div>`;let e="Inferior",n=()=>{un(".chips button",i).forEach(r=>r.setAttribute("aria-pressed",r.dataset.k===e));let s=Ie[t[e][0]];Q("#say").textContent=`${s.look.join(", ")}. ${t[e][1]}`,Re=[],Q("#s").innerHTML="",Tr(Q("#s"),ge(Q("#mi").checked?s:Ie.sinus,2),{hi:s.look})};un(".chips button",i).forEach(s=>s.onclick=()=>{e=s.dataset.k,n()}),Q("#mi").onchange=n,n()},st(i){i.innerHTML=Ms(`<div class="card flush" id="s"></div>${Li("e","ST level",-2,4,0,.5)}<div class="chips" id="ld"><button data-l="V2" aria-pressed="true">Leads V2 and V3</button><button data-l="II" aria-pressed="false">Leads II and III</button></div><div class="chips" id="pt"><button data-m="2" aria-pressed="true">Man, 40 or older</button><button data-m="2.5" aria-pressed="false">Man under 40</button><button data-m="1.5" aria-pressed="false">Woman</button></div><p class="say" id="say" role="status"></p>`);let t="V2",e=2,n,s=()=>{let r=+Q("#e").value;Q("#eo").textContent=(r>0?"+":"")+r+" mm";let a=t==="V2"?e:1;Q("#say").textContent=r>=a?`This counts. The limit here is ${a} mm. If it is new and in two neighbouring leads, treat it as a STEMI.`:r>0?`Below the limit of ${a} mm. Do not relax: with chest pain, repeat the ECG in a few minutes.`:r<=-.5?"ST depression of 0.5 mm or more in two neighbouring leads can mean the heart is short of blood. It can also be the mirror image of ST elevation somewhere else.":"Flat, on the baseline. This is normal.";let o=pn(74,{jit:0});o.mod={st:{[t]:r/10}};let l=ge(o,1),c=Q("#s").clientWidth;n&&(Re=Re.filter(h=>h!==n),n.cv.remove()),n=tn(Q("#s"),l,{rows:1,lead:t,mm:c<520?6:8,h:26,z:t==="V2"?.45:.66}),Ut&&(Ut.mood=r>=a?"worry":"")};Q("#e").oninput=s;for(let[r,a]of[["#ld",o=>t=o.dataset.l],["#pt",o=>e=+o.dataset.m]])un(r+" button").forEach(o=>o.onclick=()=>{un(r+" button").forEach(l=>l.setAttribute("aria-pressed",l===o)),a(o),s()});bn("face"),s()},order(i){let t=["Name, date and reason","Paper speed and size","Rate","Rhythm","Axis","P wave and PR","QRS","ST segments, wall by wall","T wave and QT","Compare, then one sentence"],e=["sinus","inf","ant","rbbb","lbbb","hyperk","lat","lvh","longqt","post","lafb","peri"],n=0;i.innerHTML='<div class="card flush" id="s"></div><div id="zm"></div><ol class="four" id="f"></ol><div class="row"></div>';let s=()=>{let r=Ie[e[n%e.length]],a=["rbbb","lbbb","hyperk"].includes(r.id),o=(xc[r.id]||["",[]])[1];Re=[],Q("#s").innerHTML="",ju(Tr(Q("#s"),ge(r,n+2)),Q("#zm"));let l=r.id==="lafb"?"I is up, aVF and II are down: left axis.":r.id==="lbbb"?"I is up, aVF is nearly flat, II is up: normal, close to the left limit.":r.id==="lvh"?"I and II are up: normal, a little to the left.":"I and aVF are both up: normal.",c=["Practice ECG, no name. On a real one, always check.","25 mm/s and 10 mm/mV.",`About ${r.rate} a minute.`,r.id==="hyperk"?"Regular, but the P waves are almost gone.":"Sinus rhythm: a P before every QRS.",l,r.id==="hyperk"?"P is flat and PR is long, about 0.21 s.":r.id==="peri"?"PR is normal in length, but the segment is pressed down.":"Both normal.",a?"Wide. "+(r.id==="rbbb"?"V1 ends up: right bundle.":r.id==="lbbb"?"V1 goes down: left bundle.":"Think of potassium."):r.id==="lvh"?"Narrow, but very tall in V5 and very deep in V1.":r.id==="post"?"Narrow, with tall R waves already in V1 to V3.":"Narrow, normal growth of R.",r.wall||r.id==="peri"?r.clues[0]+". "+r.clues[1]+".":r.id==="lvh"?"Down in V5 and V6, opposite to the QRS.":a&&r.id!=="hyperk"?"Follows the wide QRS in the opposite direction. That is expected.":"On the line in every wall.",r.id==="hyperk"?"Tall, pointed T waves.":r.id==="longqt"?"QT is long: T ends after the middle of the two R waves.":r.id==="lvh"?"Upside down in V5 and V6.":"Nothing more to add.",r.name+"."];Q("#f").innerHTML=t.map((h,u)=>`<li><details><summary>${h}</summary><p>${c[u]}</p></details></li>`).join("")};Q(".row",i).append(wr("Another ECG","alt",()=>{n++,s()})),s()}};wn.atlas=i=>{let t=Ie[i];if(i&&!t){Sn(Ne,"atlas",1);return}if(!t){let c=["All",...new Set(fn.map(f=>f.grp))],h="All";Ne.innerHTML=`<h1 class="sm">Atlas</h1><p class="lead">These ${fn.length} are free to try. The full Atlas has 68, from normal to deadly.</p><label class="find"><span>Search</span><input type="search" id="fi" placeholder="Try \u201Cwide\u201D or \u201Cpotassium\u201D"></label><div id="gs"></div><div class="tiles" id="ti"></div><p id="no" role="status" hidden>Not in the free part. The full Atlas has 68 ECGs.</p><div id="lk"></div>`,Sn(Q("#lk"),"atlas");let u=fn.map(f=>{let p=document.createElement("a");return p.href="#atlas/"+f.id,p.innerHTML=`<span></span><strong>${f.name}</strong>`,Q("#ti").append(p),tn(p.firstChild,ge(f,5),{rows:1,h:22,mm:3.2,still:!0,quiet:!0,manual:!0,lead:f.look?f.look[0]:"II",z:f.look&&/V[123]/.test(f.look[0])?.42:.6}).cv.setAttribute("aria-hidden","true"),[p,f]});Re=[];let d=()=>{let f=Q("#fi").value.trim().toLowerCase(),p=0;u.forEach(([y,m])=>{let g=(h==="All"||m.grp===h)&&(!f||[m.name,m.say,m.grp,...m.clues].join(" ").toLowerCase().includes(f));y.hidden=!g,p+=g}),Q("#no").hidden=!!p};Q("#fi").oninput=d,Ku(Q("#gs"),c.map(f=>[f,f]),"All",f=>{h=f,d()});return}Ho("at:"+t.id);let e=fn.indexOf(t),n=fn[(e+1)%fn.length],[s,r,a]=xc[t.id]||["",[],""];Ne.innerHTML=`<a class="back" href="#atlas">All patterns</a><p class="tag">${t.grp}${t.danger?' <span class="dng">Needs action</span>':""}</p><h1 class="sm">${t.name}</h1><p class="lead">${t.say}</p><div class="card flush" id="s"></div><div class="row"><label class="sw"><input type="checkbox" id="hi"><span>${t.lead12?"Show me where to look":"Show the P and QRS"}</span></label></div><div id="zm"></div><div class="two"><div><div class="hbox"></div><label class="sw"><input type="checkbox" id="wi"><span>See the wiring</span></label></div><div class="text"><section><h2>How to recognise it</h2><ul class="clues">${t.clues.map(c=>`<li>${c}</li>`).join("")}</ul></section><section><h2>The numbers</h2>${Fu(r)}</section><section><h2>Why it looks like this</h2><p>${s}</p></section></div></div><div class="pair"><div class="card"><h3>What causes it?</h3><p>${a}</p></div><div class="card"><h3>Easy to confuse with</h3><p>${t.mix}</p></div><div class="card"><h3>What next?</h3><p>${t.then}</p></div></div><div class="row"><a class="btn" href="#atlas/${n.id}">Next: ${n.name}</a></div>`;let o=ge(t,5),l=t.lead12?Tr(Q("#s"),o):tn(Q("#s"),o,{dur:7});t.lead12&&ju(l,Q("#zm")),Q("#hi").onchange=c=>{t.lead12?l.hi=c.target.checked?t.look||["II"]:[]:l.marks=c.target.checked,l.layout()},Q("#wi").onchange=c=>{Ut&&(Ut.mode(c.target.checked?"wires":"face"),Ut.scenario({rbbb:"rbbb",mob2:"rbbb",bifas:"rbbb",lbbb:"lbbb",sgar:"lbbb",lafb:"lafb",pvc:"norm",wpw:"wpw",vt:"pvc",ivr:"pvc",aivr:"pvc"}[t.id]||"norm"))},["vf","asystole","tdp","pmvt"].includes(t.id)&&(Q("#hi").closest("label").hidden=!0),bn("face")};function Zu(i,t){let e=Math.random,n=c=>c[e()*c.length|0],s=1+(e()*1e6|0);if(i=i==="mix"?n(["name","name","name","rate","wall","measure"]):i,t&&(i="name"),i==="rate"){let c=n([50,60,75,100,150]),h=[c,...Ss([50,60,75,100,150].filter(u=>u!==c)).slice(0,3)];return{tag:"Rate",sig:ge(pn(c,{pr:Math.min(.16,18/c),jit:0}),s),q:"What is the heart rate?",a:h.map(u=>u+" a minute"),why:`There are ${300/c} big squares between two R waves. 300 divided by ${300/c} is ${c}.`}}if(i==="measure"){let c=e()<.5,h=n(c?[.24,.28,.32]:[.14,.16,.18]),u=pn(66,{pr:h,jit:0});return{tag:"Measure",zoom:1,sig:ge(u,s),q:"Is the PR interval normal?",a:c?["No, it is too long","Yes, it is normal","No, it is too short"]:["Yes, it is normal","No, it is too long","No, it is too short"],why:`It is ${h.toFixed(2)} s, which is ${Math.round(h/.04*10)/10} small squares. Normal is 0.12 to 0.20 s, or 3 to 5 small squares.`}}if(i==="wall"){let c=n([Ie.inf,Ie.ant,Ie.lat,Ie.post]),h=["Inferior","Anterior","Lateral","Posterior"];return{tag:"Which wall?",id:c.id,twelve:1,look:c.look,sig:ge(c,s),q:"Which wall is having the heart attack?",a:[c.wall,...h.filter(u=>u!==c.wall),"None, this is normal"],why:`${c.clues[0]}. ${c.clues[1]}.`}}let r=fn.filter(c=>!c.wall),a=t?Ie[t]:n(r);if(a.wall)return{...Zu("wall"),sig:ge(a,s),id:a.id,look:a.look,a:[a.wall,...["Inferior","Anterior","Lateral","Posterior"].filter(c=>c!==a.wall),"None, this is normal"],why:`${a.clues[0]}. ${a.clues[1]}.`};let o=r.filter(c=>c!==a&&c.grp===a.grp),l=r.filter(c=>c!==a&&c.grp!==a.grp);return{tag:a.lead12?"12-lead":"Rhythm",id:a.id,twelve:a.lead12,look:a.look,sig:ge(a,s),q:a.lead12?"What does this ECG show?":"What is this rhythm?",a:[a.name,...Ss([...Ss(o).slice(0,2),...Ss(l)]).slice(0,3).map(c=>c.name)],why:`${a.clues.join(". ")}.`}}function Ju(i){let t=i==="due"?Ss(qu()).slice(0,10):null,e=t?t.length:10,n=0,s=0,r=[],a=()=>{if(Re=[],n>=e){Ho("quiz:"+i);let c=[...new Set(r)];Ne.innerHTML=`<section class="hero end"><div><h1>${s} out of ${e}</h1><p>${s===e?"Perfect. Come back tomorrow and prove it again.":s>=e*.7?"Strong. Look at the ones you missed, then try again.":"This is how everyone starts. The ones you missed will come back in your review."}</p><div class="row"></div></div>${Vo("big")}</section>${c.length?`<h2>Look at these again</h2><div class="tiles">${c.map(h=>`<a href="#atlas/${h}"><strong>${Ie[h].name}</strong></a>`).join("")}</div>`:""}`,Q(".row").append(wr("Ten more","",()=>i==="due"?location.replace("#practice"):Ju(i)),wr("Back to practice","alt",()=>location.hash="#practice")),bn("face"),Re.push(Object.assign({o:{},sig:ge(Ie.sinus,1),t:0,tick(h){this.t=Jn?.4:h/1e3%8},now(){return this.t},layout(){}})),scrollTo(0,0);return}let o=Zu(i==="due"?"name":i,t&&t[n]);Ne.innerHTML=`<div class="bar"><i style="width:${n/e*100}%"></i></div><p class="tag">Question ${n+1} of ${e}. ${o.tag}</p><div class="card flush" id="s"></div><div class="two q">${Vo()}<div id="q"></div></div>`;let l=o.twelve?Tr(Q("#s"),o.sig):tn(Q("#s"),o.sig,o.zoom?{rows:1,mm:innerWidth<560?6.5:8.5,h:24}:{dur:7});bn("face"),Mc(Q("#q"),o,(c,h)=>{c&&s++,o.id?(u_(o.id,c),c||r.push(o.id)):(Te.seen++,c&&Te.right++,Go()),o.twelve?l.hi=o.look||[]:l.marks=!o.sig.chaos&&!o.sig.flat,l.layout();let u=wr(n+1<e?"Next question":"See my score","",()=>{n++,a()});h.append(u),u.focus({preventScroll:!0})}),scrollTo(0,0)};a()}wn.cases=i=>{let t=ko.find(o=>o.id===i);if(!t||t.lock){Sn(Ne,"practice",1);return}let e=0,n=0;Ne.innerHTML=`<a class="back" href="#practice">All practice</a><h1 class="sm">${t.t}</h1><div class="two pt">${Vo()}<div><p class="lead">${t.who}</p><ul class="vit">${t.vit.map(o=>`<li>${o}</li>`).join("")}</ul></div></div><div class="card flush" id="s"></div><div id="q"></div>`;let s=Ie[t.ecg],r=ge(s,9);s.lead12?Tr(Q("#s"),r):tn(Q("#s"),r,{dur:7}),bn("face");let a=()=>{let o=t.steps[e];Mc(Q("#q"),o,(c,h)=>{if(c&&n++,e++,e<t.steps.length)h.append(wr("Go on","",u=>{u.target.remove(),Ut&&(Ut.mood=""),a(),Q("#q").lastChild.scrollIntoView({behavior:Jn?"auto":"smooth",block:"start"})}));else{Te.cases[t.id]>=n||(Te.cases[t.id]=n),Go(),Ho("case:"+t.id);let u={id:"next",t:ko[1].t},d=document.createElement("div");d.className="card done",d.innerHTML=`<h2>${n===t.steps.length?"Well done, doctor.":`You got ${n} of ${t.steps.length}.`}</h2><p>The ECG was <a href="#atlas/${s.id}">${s.name}</a>.</p><a class="btn" href="#cases/${u.id}">Next patient: ${u.t}</a>`,Q("#q").append(d)}}).classList.add("card")};a()};var Ku=(i,t,e,n)=>{let s=document.createElement("div");return s.className="chips",t.forEach(([r,a])=>{let o=document.createElement("button");o.textContent=a,o.dataset.k=r,o.setAttribute("aria-pressed",r===e),o.onclick=()=>{un("button",s).forEach(l=>l.setAttribute("aria-pressed",l===o)),s.scrollWidth>s.clientWidth&&s.scrollTo({left:o.offsetLeft-s.offsetLeft-60,behavior:Jn?"auto":"smooth"}),n(r)},s.append(o)}),i.append(s),s},zo={norm:["Normal",{pr:.16},"The signal uses the fast cables. Both ventricles are switched on in about 0.09 s."],avb1:["Slow AV node",{pr:.3},"The signal waits too long in the AV node. The PR is long, everything after it is normal."],stop:["Sinus node stops",{p:!1},"The junction takes over. No P wave, but still a narrow QRS, because the cables below are fine.",{own:1}],rbbb:["Right bundle blocked",{pr:.16,k:"r"},"The left ventricle is on time. The right one is reached late, through muscle. That late wave comes towards V1."],lbbb:["Left bundle blocked",{pr:.16,k:"l"},"The right side is first. The wave then crawls through the septum to the left ventricle, away from V1."],lafb:["Front left branch blocked",{pr:.16},"The upper front of the left ventricle is last. The QRS stays narrow, but the axis turns left.",{mod:"lafb"}],pvc:["Beat from the ventricle",{p:!1,k:"v"},"It starts in the muscle and never uses the cables. The whole QRS is slow and wide.",{own:2}],wpw:["Extra cable",{pr:.105},"One spot at the edge of the left ventricle is switched on early. That is the delta wave.",{mod:"wpw"}]};function Qu(i,t,e={}){i.innerHTML='<div id="cs"></div><div class="cond"><div class="hbox tall"></div><div><div class="card flush"><canvas id="ct" class="ecg" role="img" aria-label="Leads II, V1 and V6 with a time line of the conduction system"></canvas></div><p class="say" id="say" role="status"></p></div></div><div class="ctl"><button class="btn alt" id="pl"></button><label class="rng"><span id="wh"></span><output id="to"></output><input type="range" id="t" min="0" max="700" value="0" aria-label="Time in milliseconds"></label><div class="seg" id="sp"></div></div><div class="row" id="ex"></div>';let n="norm",s=0,r=!Jn,a=.12,o=0,l,c=160,h=90,u=0,d=()=>-c-30,f=700,p=()=>{let[,A,T,L={}]=zo[n];c=A.p===!1?160:A.pr*1e3;let w=L.mod&&Ie[L.mod].mod;l=ge({...pn(60,{...A,jit:0}),mod:w},1),Q("#say").textContent=T,Ut&&(Ut.pr=c,Ut.own=L.own||0,Ut.scenario({rbbb:"rbbb",lbbb:"lbbb",lafb:"lafb",pvc:"pvc",wpw:"wpw"}[n]||"norm")),h=Ut&&Ut.end||90,m()},y=()=>{let A=Ut&&Ut.own||zo[n][3]&&zo[n][3].own||0,T=n==="rbbb"||n==="lbbb"||n==="pvc"?140:n==="wpw"?115:88,L=[];return A?L.push(["Sinus node"],["Atria"],["AV node"]):L.push(["Sinus node",-c-12,-c+4],["Atria",-c,-c+95],["AV node",-c+45,-38]),A===2?L.push(["Bundles"],["Purkinje"]):L.push(["Bundles",-38,14],["Purkinje",0,38]),L.push(["Ventricles",0,T],["Recharge",T+30,T>100?400:345]),L},m=()=>{let A=Q("#ct");if(!A)return;let T=A.parentNode.clientWidth-(zu()?16:28),L=74,w=y(),_=22,M=Kn(A,T,L*3+w.length*_+16),P=zu()?82:96,R=C=>P+(C-d())/f*(T-P-4);M.clearRect(0,0,T,999);let F=(T-P-4)/f*40;M.fillStyle="#fff7f8",M.fillRect(P,0,T-P,L*3),M.strokeStyle="#f8d3dc",M.lineWidth=1,M.beginPath();for(let C=P;C<T;C+=F*(F<6?5:1))M.moveTo(C,0),M.lineTo(C,L*3);for(let C=0;C<L*3;C+=F*(F<6?5:1))M.moveTo(P,C),M.lineTo(T,C);M.stroke(),M.font="700 15px Gabarito,sans-serif",M.textBaseline="middle",["II","V1","V6"].forEach((C,k)=>{let q=L*k+L*(C==="V1"?.42:.64),et=l.v[C];M.fillStyle=dn.ink,M.fillText(C,8,q),M.save(),M.beginPath(),M.rect(P,L*k,T-P,L),M.clip(),M.strokeStyle=dn.ink,M.lineWidth=2.4,M.lineJoin="round",M.beginPath();for(let z=0;z<=f;z+=4){let it=.35+(d()+z)/1e3,J=it*250,j=Math.floor(J),yt=(et[Math.max(0,j)]||0)*(1-J+j)+(et[Math.max(0,j+1)]||0)*(J-j);z?M.lineTo(R(d()+z),q-yt*42):M.moveTo(R(d()+z),q-yt*42)}M.stroke(),M.restore()}),M.font="600 14px Gabarito,sans-serif",w.forEach(([C,k,q],et)=>{let z=L*3+14+et*_;M.fillStyle=s>=k&&s<=q?"#9c0f3a":"#6a4259",M.fillText(C,4,z+8),M.fillStyle="#f7dbe3",M.fillRect(P,z,T-P,_-6),k!=null?(M.fillStyle=s>=k&&s<=q?"#e0a800":C==="Recharge"?"#7fbfb9":"#c98a9d",M.fillRect(R(k),z,Math.max(3,R(q)-R(k)),_-6)):(M.fillStyle="#6a4259",M.fillText("not used",P+8,z+8))}),M.strokeStyle="#0a7f78",M.lineWidth=2,M.beginPath(),M.moveTo(R(s),0),M.lineTo(R(s),999),M.stroke();let Y=w.filter(([C,k,q])=>s>=k&&s<=q).map(C=>C[0]).pop();Q("#wh").textContent=Y||"Resting",Q("#to").textContent=`${Math.round(s-d()-30)} ms`,Q("#t").value=s-d()};Re.push({o:{},sig:null,tq:()=>s,now:()=>0,tick(A){let T=Math.min(60,A-o);o=A,r&&(s+=T*a,s>d()+f&&(s=d()),m())},layout:m});let g=Q("#pl"),b=()=>g.textContent=r?"Pause":"Play";if(b(),g.onclick=()=>{r=!r,b()},Q("#t").oninput=A=>{r=!1,b(),s=d()+ +A.target.value,m()},[[.04,"Very slow"],[.12,"Slow"],[1,"Real time"]].forEach(([A,T])=>{let L=document.createElement("button");L.textContent=T,L.setAttribute("aria-pressed",A===a),L.onclick=()=>{a=A,r=!0,b(),un("#sp button").forEach(w=>w.setAttribute("aria-pressed",w===L))},Q("#sp").append(L)}),Ut){let A=(T,L,w)=>{let _=document.createElement("label");_.className="sw",_.innerHTML=`<input type="checkbox" ${L?"checked":""}><span>${T}</span>`,Q("input",_).onchange=M=>w(M.target.checked),Q("#ex").append(_)};A("Names on the heart",innerWidth>700,T=>{Ut.label(T?"wire":null),Ut.size()}),e.map&&A("Colour by time: yellow is first, blue is last",0,T=>{Ut.map(T?1:0)})}t.length>1&&Ku(Q("#cs"),t.map(A=>[A,zo[A][0]]),"norm",A=>{n=A,s=d(),p()}),bn("wires",{label:innerWidth>700?"wire":null,view:"front"}),s=d(),p(),Ut&&Ut.ready(p)}Ar.signal=i=>Qu(i,["norm","avb1","stop","rbbb","lbbb"]);Ar.qrs=i=>Qu(i,["norm","rbbb","lbbb","lafb","pvc","wpw"],{map:1});Ar.leads12=i=>{i.innerHTML="",td.see(i)};Ar.qt=i=>{i.innerHTML=Ms(`<div class="card flush" id="s"></div>${Li("r","Heart rate",45,120,70)}${Li("q","QT interval",300,600,390,10)}<div class="nums"><p><b id="n1"></b>QTc, Bazett</p><p><b id="n2"></b>QTc, Fridericia</p></div><p class="say" id="say" role="status"></p>`);let t,e=()=>{let n=+Q("#r").value,s=+Q("#q").value,r=60/n,a=s/Math.sqrt(r),o=s/Math.cbrt(r);Q("#ro").textContent=n+" a minute",Q("#qo").textContent=s+" ms",Q("#n1").textContent=Math.round(a)+" ms",Q("#n2").textContent=Math.round(o)+" ms";let l=n>100||n<60?o:a;Q("#say").textContent=l>500?"Over 500 ms: a red flag. Stop the drugs that lengthen QT, check potassium and magnesium, and monitor.":l>460?"Long for men and women.":l>450?"Long for a man, still normal for a woman.":l<350?"Short. Think of high calcium, digoxin or an inherited short QT.":"Normal.";let c=pn(n,{jit:0}),h=.3*Math.sqrt(Math.min(1.25,Math.max(.32,r)));c.mod={qt:Math.max(.5,(s/1e3-.085)/h)};let u=ge(c,1),d=Q("#s").clientWidth;t?(t.sig=u,t.layout()):t=tn(Q("#s"),u,{rows:1,mm:d<520?6:8,h:24})};Q("#r").oninput=Q("#q").oninput=e,e(),bn("face")};function ju(i,t){i.cv.style.cursor="zoom-in",i.cv.title="Tap a lead to enlarge it";let e=n=>{t.innerHTML=`<div class="card flush zoom"><p><strong>${n}</strong> enlarged</p><div id="zs"></div></div>`;let s=Q("#zs").clientWidth;Re=Re.filter(o=>!o.zoom);let a=tn(Q("#zs"),i.sig,{rows:1,lead:n,mm:s<520?8:11,h:24,z:["V1","V2","V3","aVR"].includes(n)?.45:.66,quiet:!0,still:!0,manual:!0});a.zoom=1};return i.cv.addEventListener("click",n=>{let s=i.cv.getBoundingClientRect(),r=i.hit(n.clientX-s.left,n.clientY-s.top);r&&e(r)}),t.innerHTML='<p class="hint">Tap any lead on the ECG to see it big.</p>',e}var td={see(i){i.innerHTML=`<div class="lab2"><div class="card flush tor" id="to"></div><div><div class="card flush" id="s"></div><p class="say" id="say" role="status"></p><div class="dw" id="dw"><canvas id="ax" class="dial" role="img" aria-label="Direction of the electricity"></canvas><p>The red arrow is the direction of the electricity right now. When it points <strong>towards</strong> the lead, the line goes up. When it points <strong>away</strong>, the line goes down. The dashed line shows how much of the arrow this lead can see.</p></div><div class="card" id="cx">${Uu.cross()}</div></div></div>`;let t=document.createElement("div");t.className="chips lc",i.prepend(t);let e=ge(pn(64,{jit:0}),1),n="II",s,r=a=>{n=a,Re=Re.filter(u=>u!==s),Q("#s").innerHTML="";let o=ys[a][2]!=null;Q("#to").innerHTML=Ou(o?Bu[a]:[a]),un("button",t).forEach(u=>u.setAttribute("aria-pressed",u.dataset.k===a));let l=Q("#s").clientWidth;s=tn(Q("#s"),e,{rows:1,lead:a,mm:l<520?7:9,h:24,z:["V1","V2","V3","aVR"].includes(a)?.42:.68,speed:Jn?1:.3,t0:0,label:"Lead "+a}),Q("#say").textContent=`${a}: ${ys[a][0]}. ${ys[a][1]}`,Q("#dw").hidden=!o,Q("#cx").hidden=o;let c=Math.min(300,Q("#dw").clientWidth||300),h=s.tick.bind(s);s.tick=u=>{h(u),Q("#ax")&&o&&ku(Q("#ax"),e,n,s.now(),c)}};Ir.forEach(a=>{let o=document.createElement("button");o.textContent=a,o.dataset.k=a,o.onclick=()=>r(a),t.append(o)}),r("II")}};wn.leads=()=>{Ne.innerHTML='<h1 class="sm">Lead Lab</h1><p class="lead">Ten stickers, twelve views. Tap a lead to see through it.</p><div id="w"></div><div id="lk"></div>',td.see(Q("#w")),Sn(Q("#lk"),"leads")};wn.phys=()=>Sn(Ne,"phys",1);wn.mi=()=>Sn(Ne,"mi",1);wn.study=()=>Sn(Ne,"study",1);var Ho=()=>{};wn.practice=i=>{if(i==="rate"){Ju(i);return}if(i){Sn(Ne,"practice",1);return}let t=ko[0];Ne.innerHTML=`<h1 class="sm">Practice</h1><p class="lead">Every ECG is drawn fresh, so you can\u2019t learn the pictures by heart. Try one quiz and one patient for free.</p><div class="modes"><button data-k="rate"><strong>Count the rate</strong>Ten questions, free</button></div><div class="cases"><a href="#cases/c1"><strong>${t.t}</strong><span>${t.who}</span><em>Free patient</em></a></div><div id="lk"></div>`,Q(".modes button").onclick=()=>location.hash="#practice/rate",Sn(Q("#lk"),"practice")};wn.have=()=>Sn(Ne,"have",1);var g_={patterns:"atlas",quiz:"practice",progress:"study"};function Lr(){let[i,t]=(location.hash.slice(1)||"learn").split("/");i=g_[i]||i,i==="labs"&&(i={leads:"leads",cell:"phys",mi:"mi"}[t]||"leads",t=""),i==="newplan"&&(i="study"),Re=[],Ut&&(Ut.mood=""),(wn[i]||wn.learn)(t);let e=i==="cases"?"practice":i==="have"?"":i==="cases"?"practice":wn[i]?i:"learn";un(".tabs a").forEach(a=>a.getAttribute("href")==="#"+e?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")),scrollTo(0,0);let n=Q(".tabs"),s=Q(".tabs [aria-current]");s&&n.scrollWidth>n.clientWidth&&(n.scrollLeft=s.offsetLeft-n.clientWidth/2+35);let r=Q("h1",Ne);r&&Lr.on&&(r.tabIndex=-1,r.focus({preventScroll:!0})),Lr.on=1}addEventListener("hashchange",Lr);Q(".tabs").addEventListener("click",i=>{let t=i.target.closest("a");t&&(location.hash||"#learn").startsWith(t.getAttribute("href"))&&(i.preventDefault(),Lr())});var Gu;addEventListener("resize",()=>{clearTimeout(Gu),Gu=setTimeout(()=>{Re.forEach(i=>{i.layout(),i.after&&i.after()}),Ut&&Ut.size()},120)});Q("#src").innerHTML=Iu.map(([i,t])=>`<li><a href="${t}">${i}</a></li>`).join("");window.__e={P:Ie,build:ge,get live(){return Re},heart:Ut};var Hu=()=>{Nu(),$u(),Lr(),requestAnimationFrame(Yu)};Promise.race([document.fonts?document.fonts.load("800 15px Gabarito"):0,new Promise(i=>setTimeout(i,1500))]).then(Hu,Hu);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
