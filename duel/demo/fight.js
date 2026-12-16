var Yg=Object.defineProperty;var h=(i,t)=>Yg(i,"name",{value:t,configurable:!0});var cp=0,Ff=1,hp=2;var Rr=1,up=2,ba=3,bi=0,An=1,Le=2,fi=0,us=1,En=2,Bf=3,Of=4,fp=5;var Os=100,dp=101,pp=102,mp=103,gp=104,xp=200,_p=201,vp=202,yp=203,bc=204,Sc=205,Mp=206,bp=207,Sp=208,wp=209,Tp=210,Ap=211,Ep=212,Cp=213,Rp=214,wc=0,Tc=1,Ac=2,vr=3,Ec=4,Cc=5,Rc=6,Pc=7,hh=0,Pp=1,Ip=2,Ai=0,Xo=1,qo=2,Yo=3,Pr=4,Zo=5,$o=6,Jo=7,yf="attached",Lp="detached",zf=300,Ks=301,Ir=302,Sa=303,uh=304,Ko=306,zs=1e3,oi=1001,Ic=1002,Mn=1003,Dp=1004;var Qo=1005;var Ge=1006,fh=1007;var ti=1008;var Xn=1009,kf=1010,Vf=1011,wa=1012,dh=1013,Ei=1014,Cn=1015,Ke=1016,ph=1017,mh=1018,Ta=1020,Gf=35902,Hf=35899,Wf=1021,Xf=1022,ei=1023,zi=1026,Qs=1027,gh=1028,xh=1029,js=1030,_h=1031;var vh=1033,jo=33776,tl=33777,el=33778,nl=33779,yh=35840,Mh=35841,bh=35842,Sh=35843,wh=36196,Th=37492,Ah=37496,Eh=37488,Ch=37489,il=37490,Rh=37491,Ph=37808,Ih=37809,Lh=37810,Dh=37811,Uh=37812,Nh=37813,Fh=37814,Bh=37815,Oh=37816,zh=37817,kh=37818,Vh=37819,Gh=37820,Hh=37821,Wh=36492,Xh=36494,qh=36495,Yh=36283,Zh=36284,sl=36285,$h=36286;var fo=2300,Lc=2301,Mc=2302,Mf=2303,bf=2400,Sf=2401,wf=2402;var Up=3200;var rl=0,Np=1,xs="",We="srgb",yr="srgb-linear",po="linear",Ee="srgb";var xr=7680;var Tf=519,Fp=512,Bp=513,Op=514,Jh=515,zp=516,kp=517,Kh=518,Vp=519,Dc=35044,al=35048;var qf="300 es",Mi=2e3,ca=2001;function Zg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}h(Zg,"arrayNeedsUint32");function $g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}h($g,"isTypedArray");function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}h(mo,"createElementNS");function Gp(){let i=mo("canvas");return i.style.display="block",i}h(Gp,"createCanvasElement");var M0={},ha=null;function go(...i){let t="THREE."+i.shift();ha?ha("log",t,...i):console.log(t,...i)}h(go,"log");function Hp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}h(Hp,"enhanceLogMessage");function Ht(...i){i=Hp(i);let t="THREE."+i.shift();if(ha)ha("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}h(Ht,"warn");function Zt(...i){i=Hp(i);let t="THREE."+i.shift();if(ha)ha("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}h(Zt,"error");function Uc(...i){let t=i.join(" ");t in M0||(M0[t]=!0,Ht(...i))}h(Uc,"warnOnce");function Wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}h(r,"probe"),setTimeout(r,e)})}h(Wp,"probeAsync");var Xp={[wc]:Tc,[Ac]:Rc,[Ec]:Pc,[vr]:Cc,[Tc]:wc,[Rc]:Ac,[Pc]:Ec,[Cc]:vr},ki=class{static{h(this,"EventDispatcher")}addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gu=Math.PI/180,Nc=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}h(Oi,"generateUUID");function ge(i,t,e){return Math.max(t,Math.min(e,i))}h(ge,"clamp");function Jg(i,t){return(i%t+t)%t}h(Jg,"euclideanModulo");function Hu(i,t,e){return(1-e)*i+e*t}h(Hu,"lerp");function Bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}h(Bi,"denormalize");function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}h(Fe,"normalize");var et=class i{static{h(this,"Vector2")}static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{static{h(this,"Quaternion")}constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(f!==v||l!==d||c!==p||u!==x){let g=l*d+c*p+u*x+f*v;g<0&&(d=-d,p=-p,x=-x,v=-v,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+d*o,c=c*m+p*o,u=u*m+x*o,f=f*m+v*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+x*o,f=f*m+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*p-c*d,t[e+1]=l*x+u*d+c*f-o*p,t[e+2]=c*x+u*p+o*d-l*f,t[e+3]=u*x-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{static{h(this,"Vector3")}static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(b0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(b0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wu.copy(this).projectOnVector(t),this.sub(Wu)}reflect(t){return this.sub(Wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new U,b0=new ln,le=class i{static{h(this,"Matrix3")}static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],x=n[8],v=s[0],g=s[3],m=s[6],y=s[1],b=s[4],w=s[7],S=s[2],M=s[5],C=s[8];return r[0]=a*v+o*y+l*S,r[3]=a*g+o*b+l*M,r[6]=a*m+o*w+l*C,r[1]=c*v+u*y+f*S,r[4]=c*g+u*b+f*M,r[7]=c*m+u*w+f*C,r[2]=d*v+p*y+x*S,r[5]=d*g+p*b+x*M,r[8]=d*m+p*w+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,x=e*f+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xu.makeScale(t,e)),this}rotate(t){return this.premultiply(Xu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new le,S0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),w0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:h(function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},"convert"),workingToColorSpace:h(function(s,r){return this.convert(s,this.workingColorSpace,r)},"workingToColorSpace"),colorSpaceToWorking:h(function(s,r){return this.convert(s,r,this.workingColorSpace)},"colorSpaceToWorking"),getPrimaries:h(function(s){return this.spaces[s].primaries},"getPrimaries"),getTransfer:h(function(s){return s===xs?po:this.spaces[s].transfer},"getTransfer"),getToneMappingMode:h(function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},"getToneMappingMode"),getLuminanceCoefficients:h(function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},"getLuminanceCoefficients"),define:h(function(s){Object.assign(this.spaces,s)},"define"),_getMatrix:h(function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},"_getMatrix"),_getDrawingBufferColorSpace:h(function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},"_getDrawingBufferColorSpace"),_getUnpackColorSpace:h(function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},"_getUnpackColorSpace"),fromWorkingColorSpace:h(function(s,r){return Uc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},"fromWorkingColorSpace"),toWorkingColorSpace:h(function(s,r){return Uc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)},"toWorkingColorSpace")},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:t,whitePoint:n,transfer:po,toXYZ:S0,fromXYZ:w0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:S0,fromXYZ:w0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}h(Kg,"createColorManagement");var ve=Kg();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}h(hs,"SRGBToLinear");function la(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}h(la,"LinearToSRGB");var Xr,Fc=class{static{h(this,"ImageUtils")}static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xr===void 0&&(Xr=mo("canvas")),Xr.width=t.width,Xr.height=t.height;let s=Xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qg=0,ua=class{static{h(this,"Source")}constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qu(s[a].image)):r.push(qu(s[a]))}else r=qu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}h(qu,"serializeImage");var jg=0,Yu=new U,kn=class i extends ki{static{h(this,"Texture")}constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=Ge,a=ti,o=ei,l=Xn,c=i.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Oi(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=zf;kn.DEFAULT_ANISOTROPY=1;var Be=class i{static{h(this,"Vector4")}static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,w=(p+1)/2,S=(m+1)/2,M=(u+d)/4,C=(f+v)/4,_=(x+g)/4;return b>w&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=C/n):w>S?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-x)*(g-x)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(f-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends ki{static{h(this,"RenderTarget")}constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new kn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ua(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Bc{static{h(this,"WebGLRenderTarget")}constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fs=class extends kn{static{h(this,"DataArrayTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends kn{static{h(this,"Data3DTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class i{static{h(this,"Matrix4")}static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,d,p,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,p,x,v,g)}set(t,e,n,s,r,a,o,l,c,u,f,d,p,x,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),a=1/qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*f,x=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,x=c*u,v=c*f;e[0]=d+v*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,x=c*u,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*f,x=o*u,v=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,x=o*l,v=o*c;e[0]=l*u,e[4]=v-d*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,p=a*c,x=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+v,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t1,t,e1)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ls.crossVectors(n,Zn),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ls.crossVectors(n,Zn)),Ls.normalize(),Wl.crossVectors(Zn,Ls),s[0]=Ls.x,s[4]=Wl.x,s[8]=Zn.x,s[1]=Ls.y,s[5]=Wl.y,s[9]=Zn.y,s[2]=Ls.z,s[6]=Wl.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],x=n[2],v=n[6],g=n[10],m=n[14],y=n[3],b=n[7],w=n[11],S=n[15],M=s[0],C=s[4],_=s[8],A=s[12],P=s[1],L=s[5],N=s[9],G=s[13],k=s[2],B=s[6],z=s[10],X=s[14],rt=s[3],ct=s[7],dt=s[11],Pt=s[15];return r[0]=a*M+o*P+l*k+c*rt,r[4]=a*C+o*L+l*B+c*ct,r[8]=a*_+o*N+l*z+c*dt,r[12]=a*A+o*G+l*X+c*Pt,r[1]=u*M+f*P+d*k+p*rt,r[5]=u*C+f*L+d*B+p*ct,r[9]=u*_+f*N+d*z+p*dt,r[13]=u*A+f*G+d*X+p*Pt,r[2]=x*M+v*P+g*k+m*rt,r[6]=x*C+v*L+g*B+m*ct,r[10]=x*_+v*N+g*z+m*dt,r[14]=x*A+v*G+g*X+m*Pt,r[3]=y*M+b*P+w*k+S*rt,r[7]=y*C+b*L+w*B+S*ct,r[11]=y*_+b*N+w*z+S*dt,r[15]=y*A+b*G+w*X+S*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],x=t[3],v=t[7],g=t[11],m=t[15],y=l*p-c*d,b=o*p-c*f,w=o*d-l*f,S=a*p-c*u,M=a*d-l*u,C=a*f-o*u;return e*(v*y-g*b+m*w)-n*(x*y-g*S+m*M)+s*(x*b-v*S+m*C)-r*(x*w-v*M+g*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],x=t[12],v=t[13],g=t[14],m=t[15],y=e*o-n*a,b=e*l-s*a,w=e*c-r*a,S=n*l-s*o,M=n*c-r*o,C=s*c-r*l,_=u*v-f*x,A=u*g-d*x,P=u*m-p*x,L=f*g-d*v,N=f*m-p*v,G=d*m-p*g,k=y*G-b*N+w*L+S*P-M*A+C*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/k;return t[0]=(o*G-l*N+c*L)*B,t[1]=(s*N-n*G-r*L)*B,t[2]=(v*C-g*M+m*S)*B,t[3]=(d*M-f*C-p*S)*B,t[4]=(l*P-a*G-c*A)*B,t[5]=(e*G-s*P+r*A)*B,t[6]=(g*w-x*C-m*b)*B,t[7]=(u*C-d*w+p*b)*B,t[8]=(a*N-o*P+c*_)*B,t[9]=(n*P-e*N-r*_)*B,t[10]=(x*M-v*w+m*y)*B,t[11]=(f*w-u*M-p*y)*B,t[12]=(o*A-a*L-l*_)*B,t[13]=(e*L-n*A+s*_)*B,t[14]=(v*b-x*S-g*y)*B,t[15]=(u*S-f*b+d*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,x=r*f,v=a*u,g=a*f,m=o*f,y=l*c,b=l*u,w=l*f,S=n.x,M=n.y,C=n.z;return s[0]=(1-(v+m))*S,s[1]=(p+w)*S,s[2]=(x-b)*S,s[3]=0,s[4]=(p-w)*M,s[5]=(1-(d+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(x+b)*C,s[9]=(g-y)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let c=1/a,u=1/o,f=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,e.setFromRotationMatrix(_i),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Mi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Mi)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ca)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mi,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Mi)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===ca)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qr=new U,_i=new Ot,t1=new U(0,0,0),e1=new U(1,1,1),Ls=new U,Wl=new U,Zn=new U,T0=new Ot,A0=new ln,Vn=class i{static{h(this,"Euler")}constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return T0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(T0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return A0.setFromEuler(this),this.setFromQuaternion(A0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var xo=class{static{h(this,"Layers")}constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n1=0,E0=new U,Yr=new ln,ns=new Ot,Xl=new U,Qa=new U,i1=new U,s1=new ln,C0=new U(1,0,0),R0=new U(0,1,0),P0=new U(0,0,1),I0={type:"added"},r1={type:"removed"},Zr={type:"childadded",child:null},Zu={type:"childremoved",child:null},cn=class i extends ki{static{h(this,"Object3D")}constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Vn,n=new ln,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}h(r,"onRotationChange");function a(){e.setFromQuaternion(n,void 0,!1)}h(a,"onQuaternionChange"),e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new le}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(C0,t)}rotateY(t){return this.rotateOnAxis(R0,t)}rotateZ(t){return this.rotateOnAxis(P0,t)}translateOnAxis(t,e){return E0.copy(t).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(C0,t)}translateY(t){return this.translateOnAxis(R0,t)}translateZ(t){return this.translateOnAxis(P0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xl.copy(t):Xl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Qa,Xl,this.up):ns.lookAt(Xl,Qa,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(ns),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(I0),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r1),Zu.child=t,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(I0),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,i1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,s1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(h(r,"serialize"),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}h(a,"extractFromCache")}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new U(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends cn{static{h(this,"Group")}constructor(){super(),this.isGroup=!0,this.type="Group"}},a1={type:"move"},fa=class{static{h(this,"WebXRController")}constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},ql={h:0,s:0,l:0};function $u(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}h($u,"hue2rgb");var it=class{static{h(this,"Color")}constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Jg(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$u(a,r,t+1/3),this.g=$u(a,r,t),this.b=$u(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}h(n,"handleAlpha");let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ve.workingToColorSpace(Dn.copy(this),t),Math.round(ge(Dn.r*255,0,255))*65536+Math.round(ge(Dn.g*255,0,255))*256+Math.round(ge(Dn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=We){ve.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(ql);let n=Hu(Ds.h,ql.h,e),s=Hu(Ds.s,ql.s,e),r=Hu(Ds.l,ql.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new it;it.NAMES=qp;var _o=class i{static{h(this,"FogExp2")}constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends cn{static{h(this,"Scene")}constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new U,is=new U,Ju=new U,ss=new U,$r=new U,Jr=new U,L0=new U,Ku=new U,Qu=new U,ju=new U,tf=new Be,ef=new Be,nf=new Be,ls=class i{static{h(this,"Triangle")}constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),is.subVectors(n,e),Ju.subVectors(t,e);let a=vi.dot(vi),o=vi.dot(is),l=vi.dot(Ju),c=is.dot(is),u=is.dot(Ju),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tf.setScalar(0),ef.setScalar(0),nf.setScalar(0),tf.fromBufferAttribute(t,e),ef.fromBufferAttribute(t,n),nf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tf,r.x),a.addScaledVector(ef,r.y),a.addScaledVector(nf,r.z),a}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),is.subVectors(t,e),vi.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),vi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$r.subVectors(s,n),Jr.subVectors(r,n),Ku.subVectors(t,n);let l=$r.dot(Ku),c=Jr.dot(Ku);if(l<=0&&c<=0)return e.copy(n);Qu.subVectors(t,s);let u=$r.dot(Qu),f=Jr.dot(Qu);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector($r,a);ju.subVectors(t,r);let p=$r.dot(ju),x=Jr.dot(ju);if(x>=0&&p<=x)return e.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Jr,o);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return L0.subVectors(r,s),o=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(L0,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(n).addScaledVector($r,a).addScaledVector(Jr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{static{h(this,"Box3")}constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yl.copy(n.boundingBox)),Yl.applyMatrix4(t.matrixWorld),this.union(Yl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ja),Zl.subVectors(this.max,ja),Kr.subVectors(t.a,ja),Qr.subVectors(t.b,ja),jr.subVectors(t.c,ja),Us.subVectors(Qr,Kr),Ns.subVectors(jr,Qr),dr.subVectors(Kr,jr);let e=[0,-Us.z,Us.y,0,-Ns.z,Ns.y,0,-dr.z,dr.y,Us.z,0,-Us.x,Ns.z,0,-Ns.x,dr.z,0,-dr.x,-Us.y,Us.x,0,-Ns.y,Ns.x,0,-dr.y,dr.x,0];return!sf(e,Kr,Qr,jr,Zl)||(e=[1,0,0,0,1,0,0,0,1],!sf(e,Kr,Qr,jr,Zl))?!1:($l.crossVectors(Us,Ns),e=[$l.x,$l.y,$l.z],sf(e,Kr,Qr,jr,Zl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new U,new U,new U,new U,new U,new U,new U,new U],yi=new U,Yl=new Si,Kr=new U,Qr=new U,jr=new U,Us=new U,Ns=new U,dr=new U,ja=new U,Zl=new U,$l=new U,pr=new U;function sf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pr.fromArray(i,r);let o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=t.dot(pr),c=e.dot(pr),u=n.dot(pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}h(sf,"satForAxes");var cs=o1();function o1(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}h(o1,"_generateTables");function l1(i){Math.abs(i)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),i=ge(i,-65504,65504),cs.floatView[0]=i;let t=cs.uint32View[0],e=t>>23&511;return cs.baseTable[e]+((t&8388607)>>cs.shiftTable[e])}h(l1,"toHalfFloat");function c1(i){let t=i>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[t]+(i&1023)]+cs.exponentTable[t],cs.floatView[0]}h(c1,"fromHalfFloat");var ks=class{static{h(this,"DataUtils")}static toHalfFloat(t){return l1(t)}static fromHalfFloat(t){return c1(t)}},on=new U,Jl=new et,h1=0,ie=class extends ki{static{h(this,"BufferAttribute")}constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jl.fromBufferAttribute(this,e),Jl.applyMatrix3(t),this.setXY(e,Jl.x,Jl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var vo=class extends ie{static{h(this,"Uint16BufferAttribute")}constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yo=class extends ie{static{h(this,"Uint32BufferAttribute")}constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends ie{static{h(this,"Float32BufferAttribute")}constructor(t,e,n){super(new Float32Array(t),e,n)}},u1=new Si,to=new U,rf=new U,li=class{static{h(this,"Sphere")}constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):u1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(rf)),this.expandByPoint(to.copy(t.center).sub(rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},f1=0,ai=new Ot,af=new cn,ta=new U,$n=new Si,eo=new Si,yn=new U,ue=class i extends ki{static{h(this,"BufferGeometry")}constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zg(t)?yo:vo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return af.lookAt(t),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors($n.min,eo.min),$n.expandByPoint(yn),yn.addVectors($n.max,eo.max),$n.expandByPoint(yn)):($n.expandByPoint(eo.min),$n.expandByPoint(eo.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(ta.fromBufferAttribute(t,c),yn.add(ta)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new U,l[_]=new U;let c=new U,u=new U,f=new U,d=new et,p=new et,x=new et,v=new U,g=new U;function m(_,A,P){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,_),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(c),f.sub(c),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),o[_].add(v),o[A].add(v),o[P].add(v),l[_].add(g),l[A].add(g),l[P].add(g))}h(m,"handleTriangle");let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,A=y.length;_<A;++_){let P=y[_],L=P.start,N=P.count;for(let G=L,k=L+N;G<k;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new U,w=new U,S=new U,M=new U;function C(_){S.fromBufferAttribute(s,_),M.copy(S);let A=o[_];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),w.crossVectors(M,A);let L=w.dot(l[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,L)}h(C,"handleVertex");for(let _=0,A=y.length;_<A;++_){let P=y[_],L=P.start,N=P.count;for(let G=L,k=L+N;G<k;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let m=0;m<u;m++)d[x++]=c[p++]}return new ie(d,u,f)}if(h(t,"convertBufferAttribute"),this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{static{h(this,"InterleavedBuffer")}constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new U,br=class i{static{h(this,"InterleavedBufferAttribute")}constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},d1=0,ci=class extends ki{static{h(this,"Material")}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=us,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Sc&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(h(s,"extractFromCache"),e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jn=class extends ci{static{h(this,"SpriteMaterial")}constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ea,no=new U,na=new U,ia=new U,sa=new et,io=new et,Yp=new Ot,Kl=new U,so=new U,Ql=new U,D0=new et,of=new et,U0=new et,hi=class extends cn{static{h(this,"Sprite")}constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new da(e,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new br(n,3,0,!1)),ea.setAttribute("uv",new br(n,2,3,!1))}this.geometry=ea,this.material=t,this.center=new et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),Yp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;jl(Kl.set(-.5,-.5,0),ia,a,na,s,r),jl(so.set(.5,-.5,0),ia,a,na,s,r),jl(Ql.set(.5,.5,0),ia,a,na,s,r),D0.set(0,0),of.set(1,0),U0.set(1,1);let o=t.ray.intersectTriangle(Kl,so,Ql,!1,no);if(o===null&&(jl(so.set(-.5,.5,0),ia,a,na,s,r),of.set(0,1),o=t.ray.intersectTriangle(Kl,Ql,so,!1,no),o===null))return;let l=t.ray.origin.distanceTo(no);l<t.near||l>t.far||e.push({distance:l,point:no.clone(),uv:ls.getInterpolation(no,Kl,so,Ql,D0,of,U0,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jl(i,t,e,n,s,r){sa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(io.x=r*sa.x-s*sa.y,io.y=s*sa.x+r*sa.y):io.copy(sa),i.copy(t),i.x+=io.x,i.y+=io.y,i.applyMatrix4(Yp)}h(jl,"transformVertex");var as=new U,lf=new U,tc=new U,Fs=new U,cf=new U,ec=new U,hf=new U,Sr=class{static{h(this,"Ray")}constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lf.copy(t).add(e).multiplyScalar(.5),tc.copy(e).sub(t).normalize(),Fs.copy(this.origin).sub(lf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(tc),o=Fs.dot(this.direction),l=-Fs.dot(tc),c=Fs.lengthSq(),u=Math.abs(1-a*a),f,d,p,x;if(u>0)if(f=a*l-o,d=a*o-l,x=r*u,f>=0)if(d>=-x)if(d<=x){let v=1/u;f*=v,d*=v,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lf).addScaledVector(tc,d),p}intersectSphere(t,e){as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){cf.subVectors(e,t),ec.subVectors(n,t),hf.crossVectors(cf,ec);let a=this.direction.dot(hf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fs.subVectors(this.origin,t);let l=o*this.direction.dot(ec.crossVectors(Fs,ec));if(l<0)return null;let c=o*this.direction.dot(cf.cross(Fs));if(c<0||l+c>a)return null;let u=-o*Fs.dot(hf);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends ci{static{h(this,"MeshBasicMaterial")}constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},N0=new Ot,mr=new Sr,nc=new li,F0=new U,ic=new U,sc=new U,rc=new U,uf=new U,ac=new U,B0=new U,oc=new U,Wt=class extends cn{static{h(this,"Mesh")}constructor(t=new ue,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ac.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(uf.fromBufferAttribute(f,t),a?ac.addScaledVector(uf,u):ac.addScaledVector(uf.sub(e),u))}e.add(ac)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),mr.copy(t.ray).recast(t.near),!(nc.containsPoint(mr.origin)===!1&&(mr.intersectSphere(nc,F0)===null||mr.origin.distanceToSquared(F0)>(t.far-t.near)**2))&&(N0.copy(r).invert(),mr.copy(t.ray).applyMatrix4(N0),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let w=y,S=b;w<S;w+=3){let M=o.getX(w),C=o.getX(w+1),_=o.getX(w+2);s=lc(this,m,t,n,c,u,f,M,C,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let y=o.getX(g),b=o.getX(g+1),w=o.getX(g+2);s=lc(this,a,t,n,c,u,f,y,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=y,S=b;w<S;w+=3){let M=w,C=w+1,_=w+2;s=lc(this,m,t,n,c,u,f,M,C,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let y=g,b=g+1,w=g+2;s=lc(this,a,t,n,c,u,f,y,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function p1(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===bi,o),l===null)return null;oc.copy(o),oc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oc);return c<e.near||c>e.far?null:{distance:c,point:oc.clone(),object:i}}h(p1,"checkIntersection$1");function lc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ic),i.getVertexPosition(l,sc),i.getVertexPosition(c,rc);let u=p1(i,t,e,n,ic,sc,rc,B0);if(u){let f=new U;ls.getBarycoord(B0,ic,sc,rc,f),s&&(u.uv=ls.getInterpolatedAttribute(s,o,l,c,f,new et)),r&&(u.uv1=ls.getInterpolatedAttribute(r,o,l,c,f,new et)),a&&(u.normal=ls.getInterpolatedAttribute(a,o,l,c,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};ls.getNormal(ic,sc,rc,d.normal),u.face=d,u.barycoord=f}return u}h(lc,"checkGeometryIntersection");var ro=new Be,O0=new Be,z0=new Be,m1=new Be,k0=new Ot,cc=new U,ff=new li,V0=new Ot,df=new Sr,Mo=class extends Wt{static{h(this,"SkinnedMesh")}constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yf,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cc),this.boundingSphere.expandByPoint(cc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ff.copy(this.boundingSphere),ff.applyMatrix4(s),t.ray.intersectsSphere(ff)!==!1&&(V0.copy(s).invert(),df.copy(t.ray).applyMatrix4(V0),!(this.boundingBox!==null&&df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,df)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;O0.fromBufferAttribute(s.attributes.skinIndex,t),z0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ro.copy(e),e.set(0,0,0,0)):(ro.set(...e,1),e.set(0,0,0)),ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=z0.getComponent(r);if(a!==0){let o=O0.getComponent(r);k0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(m1.copy(ro).applyMatrix4(k0),a)}}return e.isVector4&&(e.w=ro.w),e.applyMatrix4(this.bindMatrixInverse)}},pa=class extends cn{static{h(this,"Bone")}constructor(){super(),this.isBone=!0,this.type="Bone"}},wr=class extends kn{static{h(this,"DataTexture")}constructor(t=null,e=1,n=1,s,r,a,o,l,c=Mn,u=Mn,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G0=new Ot,g1=new Ot,bo=class i{static{h(this,"Skeleton")}constructor(t=[],e=[]){this.uuid=Oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:g1;G0.multiplyMatrices(o,e[r]),G0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new wr(e,t,t,ei,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ht("Skeleton: No bone found with UUID:",r),a=new pa),this.bones.push(a),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},So=class extends ie{static{h(this,"InstancedBufferAttribute")}constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ra=new Ot,H0=new Ot,hc=[],W0=new Si,x1=new Ot,ao=new Wt,oo=new li,Vs=class extends Wt{static{h(this,"InstancedMesh")}constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new So(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ra),W0.copy(t.boundingBox).applyMatrix4(ra),this.boundingBox.union(W0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ra),oo.copy(t.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),t.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),H0.multiplyMatrices(n,ra),ao.matrixWorld=H0,ao.raycast(t,hc);for(let a=0,o=hc.length;a<o;a++){let l=hc[a];l.instanceId=r,l.object=this,e.push(l)}hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new So(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,gh,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pf=new U,_1=new U,v1=new le,Fi=class{static{h(this,"Plane")}constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pf.subVectors(n,e).cross(_1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||v1.getNormalMatrix(t),s=this.coplanarPoint(pf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new li,y1=new et(.5,.5),uc=new U,ma=class{static{h(this,"Frustum")}constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],x=r[8],v=r[9],g=r[10],m=r[11],y=r[12],b=r[13],w=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,m-x,S-y).normalize(),s[1].setComponents(c+a,p+u,m+x,S+y).normalize(),s[2].setComponents(c+o,p+f,m+v,S+b).normalize(),s[3].setComponents(c-o,p-f,m-v,S-b).normalize(),n)s[4].setComponents(l,d,g,w).normalize(),s[5].setComponents(c-l,p-d,m-g,S-w).normalize();else if(s[4].setComponents(c-l,p-d,m-g,S-w).normalize(),e===Mi)s[5].setComponents(c+l,p+d,m+g,S+w).normalize();else if(e===ca)s[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){gr.center.set(0,0,0);let e=y1.distanceTo(t.center);return gr.radius=.7071067811865476+e,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uc.x=s.normal.x>0?t.max.x:t.min.x,uc.y=s.normal.y>0?t.max.y:t.min.y,uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ga=class extends ci{static{h(this,"LineBasicMaterial")}constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zc=new U,kc=new U,X0=new Ot,lo=new Sr,fc=new li,mf=new U,q0=new U,Vc=class extends cn{static{h(this,"Line")}constructor(t=new ue,e=new ga){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zc.fromBufferAttribute(e,s-1),kc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zc.distanceTo(kc);t.setAttribute("lineDistance",new $t(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,t.ray.intersectsSphere(fc)===!1)return;X0.copy(s).invert(),lo.copy(t.ray).applyMatrix4(X0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=c){let m=u.getX(v),y=u.getX(v+1),b=dc(this,t,lo,l,m,y,v);b&&e.push(b)}if(this.isLineLoop){let v=u.getX(x-1),g=u.getX(p),m=dc(this,t,lo,l,v,g,x-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=c){let m=dc(this,t,lo,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=dc(this,t,lo,l,x-1,p,x-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(zc.fromBufferAttribute(o,s),kc.fromBufferAttribute(o,r),e.distanceSqToSegment(zc,kc,mf,q0)>n)return;mf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mf);if(!(c<t.near||c>t.far))return{distance:c,point:q0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}h(dc,"checkIntersection");var Y0=new U,Z0=new U,wo=class extends Vc{static{h(this,"LineSegments")}constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Y0.fromBufferAttribute(e,s),Z0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Y0.distanceTo(Z0);t.setAttribute("lineDistance",new $t(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gc=class extends ci{static{h(this,"PointsMaterial")}constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$0=new Ot,Af=new Sr,pc=new li,mc=new U,Tr=class extends cn{static{h(this,"Points")}constructor(t=new ue,e=new Gc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,t.ray.intersectsSphere(pc)===!1)return;$0.copy(s).invert(),Af.copy(t.ray).applyMatrix4($0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,v=p;x<v;x++){let g=c.getX(x);mc.fromBufferAttribute(f,g),J0(mc,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,v=p;x<v;x++)mc.fromBufferAttribute(f,x),J0(mc,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function J0(i,t,e,n,s,r,a){let o=Af.distanceSqToPoint(i);if(o<e){let l=new U;Af.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}h(J0,"testPoint");var To=class extends kn{static{h(this,"CubeTexture")}constructor(t=[],e=Ks,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Je=class extends kn{static{h(this,"CanvasTexture")}constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends kn{static{h(this,"DepthTexture")}constructor(t,e,n=Ei,s,r,a,o=Mn,l=Mn,c,u=zi,f=1){if(u!==zi&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hc=class extends ds{static{h(this,"CubeDepthTexture")}constructor(t,e=Ei,n=Ks,s,r,a=Mn,o=Mn,l,c=zi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ao=class extends kn{static{h(this,"ExternalTexture")}constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wi=class i extends ue{static{h(this,"BoxGeometry")}constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function x(v,g,m,y,b,w,S,M,C,_,A){let P=w/C,L=S/_,N=w/2,G=S/2,k=M/2,B=C+1,z=_+1,X=0,rt=0,ct=new U;for(let dt=0;dt<z;dt++){let Pt=dt*L-G;for(let Lt=0;Lt<B;Lt++){let Jt=Lt*P-N;ct[v]=Jt*y,ct[g]=Pt*b,ct[m]=k,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[g]=0,ct[m]=M>0?1:-1,u.push(ct.x,ct.y,ct.z),f.push(Lt/C),f.push(1-dt/_),X+=1}}for(let dt=0;dt<_;dt++)for(let Pt=0;Pt<C;Pt++){let Lt=d+Pt+B*dt,Jt=d+Pt+B*(dt+1),Me=d+(Pt+1)+B*(dt+1),re=d+(Pt+1)+B*dt;l.push(Lt,Jt,re),l.push(Jt,Me,re),rt+=6}o.addGroup(p,rt,A),p+=rt,d+=X}h(x,"buildPlane")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gs=class i extends ue{static{h(this,"CircleGeometry")}constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class i extends ue{static{h(this,"CylinderGeometry")}constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],x=0,v=[],g=n/2,m=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function y(){let w=new U,S=new U,M=0,C=(e-t)/n;for(let _=0;_<=r;_++){let A=[],P=_/r,L=P*(e-t)+t;for(let N=0;N<=s;N++){let G=N/s,k=G*l+o,B=Math.sin(k),z=Math.cos(k);S.x=L*B,S.y=-P*n+g,S.z=L*z,f.push(S.x,S.y,S.z),w.set(B,C,z).normalize(),d.push(w.x,w.y,w.z),p.push(G,1-P),A.push(x++)}v.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let P=v[A][_],L=v[A+1][_],N=v[A+1][_+1],G=v[A][_+1];(t>0||A!==0)&&(u.push(P,L,G),M+=3),(e>0||A!==r-1)&&(u.push(L,N,G),M+=3)}c.addGroup(m,M,0),m+=M}h(y,"generateTorso");function b(w){let S=x,M=new et,C=new U,_=0,A=w===!0?t:e,P=w===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*P,0),d.push(0,P,0),p.push(.5,.5),x++;let L=x;for(let N=0;N<=s;N++){let k=N/s*l+o,B=Math.cos(k),z=Math.sin(k);C.x=A*z,C.y=g*P,C.z=A*B,f.push(C.x,C.y,C.z),d.push(0,P,0),M.x=B*.5+.5,M.y=z*.5*P+.5,p.push(M.x,M.y),x++}for(let N=0;N<s;N++){let G=S+N,k=L+N;w===!0?u.push(k,k+1,G):u.push(k+1,k,G),_+=3}c.addGroup(m,_,w===!0?1:2),m+=_}h(b,"generateCap")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class i extends hn{static{h(this,"ConeGeometry")}constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class i extends ue{static{h(this,"PolyhedronGeometry")}constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new U,w=new U,S=new U;for(let M=0;M<e.length;M+=3)p(e[M+0],b),p(e[M+1],w),p(e[M+2],S),l(b,w,S,y)}h(o,"subdivide");function l(y,b,w,S){let M=S+1,C=[];for(let _=0;_<=M;_++){C[_]=[];let A=y.clone().lerp(w,_/M),P=b.clone().lerp(w,_/M),L=M-_;for(let N=0;N<=L;N++)N===0&&_===M?C[_][N]=A:C[_][N]=A.clone().lerp(P,N/L)}for(let _=0;_<M;_++)for(let A=0;A<2*(M-_)-1;A++){let P=Math.floor(A/2);A%2===0?(d(C[_][P+1]),d(C[_+1][P]),d(C[_][P])):(d(C[_][P+1]),d(C[_+1][P+1]),d(C[_+1][P]))}}h(l,"subdivideFace");function c(y){let b=new U;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(y),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}h(c,"applyRadius");function u(){let y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let w=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(w,1-S)}x(),f()}h(u,"generateUVs");function f(){for(let y=0;y<a.length;y+=6){let b=a[y+0],w=a[y+2],S=a[y+4],M=Math.max(b,w,S),C=Math.min(b,w,S);M>.9&&C<.1&&(b<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}h(f,"correctSeam");function d(y){r.push(y.x,y.y,y.z)}h(d,"pushVertex");function p(y,b){let w=y*3;b.x=t[w+0],b.y=t[w+1],b.z=t[w+2]}h(p,"getVertexByIndex");function x(){let y=new U,b=new U,w=new U,S=new U,M=new et,C=new et,_=new et;for(let A=0,P=0;A<r.length;A+=9,P+=6){y.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),w.set(r[A+6],r[A+7],r[A+8]),M.set(a[P+0],a[P+1]),C.set(a[P+2],a[P+3]),_.set(a[P+4],a[P+5]),S.copy(y).add(b).add(w).divideScalar(3);let L=g(S);v(M,P+0,y,L),v(C,P+2,b,L),v(_,P+4,w,L)}}h(x,"correctUVs");function v(y,b,w,S){S<0&&y.x===1&&(a[b]=y.x-1),w.x===0&&w.z===0&&(a[b]=S/2/Math.PI+.5)}h(v,"correctUV");function g(y){return Math.atan2(y.z,-y.x)}h(g,"azimuth");function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}h(m,"inclination")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Co=class i extends Eo{static{h(this,"DodecahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Kn=class{static{h(this,"Curve")}constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Ot;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xa=class extends Kn{static{h(this,"EllipseCurve")}constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wc=class extends xa{static{h(this,"ArcCurve")}constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return h(s,"init"),{initCatmullRom:h(function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},"initCatmullRom"),initNonuniformCatmullRom:h(function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,s(a,o,d,p)},"initNonuniformCatmullRom"),calc:h(function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o},"calc")}}h(Yf,"CubicPoly");var K0=new U,Q0=new U,gf=new Yf,xf=new Yf,_f=new Yf,Ti=class extends Kn{static{h(this,"CatmullRomCurve3")}constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Q0.subVectors(s[0],s[1]).add(s[0]),c=Q0);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(K0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=K0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),gf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,v,g),xf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,v,g),_f.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,v,g)}else this.curveType==="catmullrom"&&(gf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),xf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),_f.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(gf.calc(l),xf.calc(l),_f.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function j0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}h(j0,"CatmullRom");function M1(i,t){let e=1-i;return e*e*t}h(M1,"QuadraticBezierP0");function b1(i,t){return 2*(1-i)*i*t}h(b1,"QuadraticBezierP1");function S1(i,t){return i*i*t}h(S1,"QuadraticBezierP2");function ho(i,t,e,n){return M1(i,t)+b1(i,e)+S1(i,n)}h(ho,"QuadraticBezier");function w1(i,t){let e=1-i;return e*e*e*t}h(w1,"CubicBezierP0");function T1(i,t){let e=1-i;return 3*e*e*i*t}h(T1,"CubicBezierP1");function A1(i,t){return 3*(1-i)*i*i*t}h(A1,"CubicBezierP2");function E1(i,t){return i*i*i*t}h(E1,"CubicBezierP3");function uo(i,t,e,n,s){return w1(i,t)+T1(i,e)+A1(i,n)+E1(i,s)}h(uo,"CubicBezier");var Ro=class extends Kn{static{h(this,"CubicBezierCurve")}constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(uo(t,s.x,r.x,a.x,o.x),uo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xc=class extends Kn{static{h(this,"CubicBezierCurve3")}constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(uo(t,s.x,r.x,a.x,o.x),uo(t,s.y,r.y,a.y,o.y),uo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Kn{static{h(this,"LineCurve")}constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Kn{static{h(this,"LineCurve3")}constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Kn{static{h(this,"QuadraticBezierCurve")}constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(t,s.x,r.x,a.x),ho(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Kn{static{h(this,"QuadraticBezierCurve3")}constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(t,s.x,r.x,a.x),ho(t,s.y,r.y,a.y),ho(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Kn{static{h(this,"SplineCurve")}constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(j0(o,l.x,c.x,u.x,f.x),j0(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},Yc=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:Ti,CubicBezierCurve:Ro,CubicBezierCurve3:Xc,EllipseCurve:xa,LineCurve:Po,LineCurve3:qc,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Lo,SplineCurve:Do}),Zc=class extends Kn{static{h(this,"CurvePath")}constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yc[s.type]().fromJSON(s))}return this}},ps=class extends Zc{static{h(this,"Path")}constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Po(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Io(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ro(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Do(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new xa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ms=class extends ps{static{h(this,"Shape")}constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ps().fromJSON(s))}return this}};function C1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=D1(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let d=e;d<s;d+=e){let p=i[d],x=i[d+1];p<o&&(o=p),x<l&&(l=x),p>u&&(u=p),x>f&&(f=x)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Uo(r,a,e,o,l,c,0),a}h(C1,"earcut");function Zp(i,t,e,n,s){let r;if(s===W1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=tp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=tp(a/n|0,i[a],i[a+1],r);return r&&_a(r,r.next)&&(Fo(r),r=r.next),r}h(Zp,"linkedList");function Ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}h(Ar,"filterPoints");function Uo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&O1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?P1(i,n,s,r):R1(i)){t.push(l.i,i.i,c.i),Fo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=I1(Ar(i),t),Uo(i,t,e,n,s,r,2)):a===2&&L1(i,t,e,n,s,r):Uo(Ar(i),t,e,n,s,r,1);break}}}h(Uo,"earcutLinked");function R1(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=p&&co(s,o,r,l,a,c,x.x,x.y)&&Ze(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}h(R1,"isEar");function P1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,p=Math.min(o,l,c),x=Math.min(u,f,d),v=Math.max(o,l,c),g=Math.max(u,f,d),m=Ef(p,x,t,e,n),y=Ef(v,g,t,e,n),b=i.prevZ,w=i.nextZ;for(;b&&b.z>=m&&w&&w.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&co(o,u,l,f,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=p&&w.x<=v&&w.y>=x&&w.y<=g&&w!==s&&w!==a&&co(o,u,l,f,c,d,w.x,w.y)&&Ze(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=m;){if(b.x>=p&&b.x<=v&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&co(o,u,l,f,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=y;){if(w.x>=p&&w.x<=v&&w.y>=x&&w.y<=g&&w!==s&&w!==a&&co(o,u,l,f,c,d,w.x,w.y)&&Ze(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}h(P1,"isEarHashed");function I1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_a(n,s)&&Jp(n,e,e.next,s)&&No(n,s)&&No(s,n)&&(t.push(n.i,e.i,s.i),Fo(e),Fo(e.next),e=i=s),e=e.next}while(e!==i);return Ar(e)}h(I1,"cureLocalIntersections");function L1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&V1(a,o)){let l=Kp(a,o);a=Ar(a,a.next),l=Ar(l,l.next),Uo(a,t,e,n,s,r,0),Uo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}h(L1,"splitEarcut");function D1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Zp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(k1(c))}s.sort(U1);for(let r=0;r<s.length;r++)e=N1(s[r],e);return e}h(D1,"eliminateHoles");function U1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}h(U1,"compareXYSlope");function N1(i,t){let e=F1(i,t);if(!e)return t;let n=Kp(e,i);return Ar(n,n.next),Ar(e,e.next)}h(N1,"eliminateHole");function F1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(_a(i,e))return e;do{if(_a(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$p(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);No(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&B1(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}h(F1,"findHoleBridge");function B1(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}h(B1,"sectorContainsSector");function O1(i,t,e,n){let s=i;do s.z===0&&(s.z=Ef(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z1(s)}h(O1,"indexCurve");function z1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}h(z1,"sortLinked");function Ef(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}h(Ef,"zOrder");function k1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}h(k1,"getLeftmost");function $p(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}h($p,"pointInTriangle");function co(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&$p(i,t,e,n,s,r,a,o)}h(co,"pointInTriangleExceptFirst");function V1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!G1(i,t)&&(No(i,t)&&No(t,i)&&H1(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||_a(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}h(V1,"isValidDiagonal");function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}h(Ze,"area");function _a(i,t){return i.x===t.x&&i.y===t.y}h(_a,"equals");function Jp(i,t,e,n){let s=xc(Ze(i,t,e)),r=xc(Ze(i,t,n)),a=xc(Ze(e,n,i)),o=xc(Ze(e,n,t));return!!(s!==r&&a!==o||s===0&&gc(i,e,t)||r===0&&gc(i,n,t)||a===0&&gc(e,i,n)||o===0&&gc(e,t,n))}h(Jp,"intersects");function gc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}h(gc,"onSegment");function xc(i){return i>0?1:i<0?-1:0}h(xc,"sign");function G1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}h(G1,"intersectsPolygon");function No(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}h(No,"locallyInside");function H1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}h(H1,"middleInside");function Kp(i,t){let e=Cf(i.i,i.x,i.y),n=Cf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}h(Kp,"splitPolygon");function tp(i,t,e,n){let s=Cf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}h(tp,"insertNode");function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}h(Fo,"removeNode");function Cf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}h(Cf,"createNode");function W1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}h(W1,"signedArea");var Rf=class{static{h(this,"Earcut")}static triangulate(t,e,n=2){return C1(t,e,n)}},_r=class i{static{h(this,"ShapeUtils")}static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ep(t),np(n,t);let a=t.length;e.forEach(ep);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,np(n,e[l]);let o=Rf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ep(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}h(ep,"removeDupEndPts");function np(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}h(np,"addContour");var Hs=class i extends ue{static{h(this,"ExtrudeGeometry")}constructor(t=new ms([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:X1,b,w=!1,S,M,C,_;if(m){b=m.getSpacedPoints(u),w=!0,d=!1;let st=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(u,st),M=new U,C=new U,_=new U}d||(g=0,p=0,x=0,v=0);let A=o.extractPoints(c),P=A.shape,L=A.holes;if(!_r.isClockWise(P)){P=P.reverse();for(let st=0,ut=L.length;st<ut;st++){let at=L[st];_r.isClockWise(at)&&(L[st]=at.reverse())}}function G(st){let at=10000000000000001e-36,At=st[0];for(let bt=1;bt<=st.length;bt++){let ee=bt%st.length,F=st[ee],ae=F.x-At.x,zt=F.y-At.y,ne=ae*ae+zt*zt,ft=Math.max(Math.abs(F.x),Math.abs(F.y),Math.abs(At.x),Math.abs(At.y)),Pe=at*ft*ft;if(ne<=Pe){st.splice(ee,1),bt--;continue}At=F}}h(G,"mergeOverlappingPoints"),G(P),L.forEach(G);let k=L.length,B=P;for(let st=0;st<k;st++){let ut=L[st];P=P.concat(ut)}function z(st,ut,at){return ut||Zt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ut,at)}h(z,"scalePt2");let X=P.length;function rt(st,ut,at){let At,bt,ee,F=st.x-ut.x,ae=st.y-ut.y,zt=at.x-st.x,ne=at.y-st.y,ft=F*F+ae*ae,Pe=F*ne-ae*zt;if(Math.abs(Pe)>Number.EPSILON){let I=Math.sqrt(ft),T=Math.sqrt(zt*zt+ne*ne),W=ut.x-ae/I,j=ut.y+F/I,ot=at.x-ne/T,pt=at.y+zt/T,_t=((ot-W)*ne-(pt-j)*zt)/(F*ne-ae*zt);At=W+F*_t-st.x,bt=j+ae*_t-st.y;let J=At*At+bt*bt;if(J<=2)return new et(At,bt);ee=Math.sqrt(J/2)}else{let I=!1;F>Number.EPSILON?zt>Number.EPSILON&&(I=!0):F<-Number.EPSILON?zt<-Number.EPSILON&&(I=!0):Math.sign(ae)===Math.sign(ne)&&(I=!0),I?(At=-ae,bt=F,ee=Math.sqrt(ft)):(At=F,bt=ae,ee=Math.sqrt(ft/2))}return new et(At/ee,bt/ee)}h(rt,"getBevelVec");let ct=[];for(let st=0,ut=B.length,at=ut-1,At=st+1;st<ut;st++,at++,At++)at===ut&&(at=0),At===ut&&(At=0),ct[st]=rt(B[st],B[at],B[At]);let dt=[],Pt,Lt=ct.concat();for(let st=0,ut=k;st<ut;st++){let at=L[st];Pt=[];for(let At=0,bt=at.length,ee=bt-1,F=At+1;At<bt;At++,ee++,F++)ee===bt&&(ee=0),F===bt&&(F=0),Pt[At]=rt(at[At],at[ee],at[F]);dt.push(Pt),Lt=Lt.concat(Pt)}let Jt;if(g===0)Jt=_r.triangulateShape(B,L);else{let st=[],ut=[];for(let at=0;at<g;at++){let At=at/g,bt=p*Math.cos(At*Math.PI/2),ee=x*Math.sin(At*Math.PI/2)+v;for(let F=0,ae=B.length;F<ae;F++){let zt=z(B[F],ct[F],ee);Vt(zt.x,zt.y,-bt),At===0&&st.push(zt)}for(let F=0,ae=k;F<ae;F++){let zt=L[F];Pt=dt[F];let ne=[];for(let ft=0,Pe=zt.length;ft<Pe;ft++){let I=z(zt[ft],Pt[ft],ee);Vt(I.x,I.y,-bt),At===0&&ne.push(I)}At===0&&ut.push(ne)}}Jt=_r.triangulateShape(st,ut)}let Me=Jt.length,re=x+v;for(let st=0;st<X;st++){let ut=d?z(P[st],Lt[st],re):P[st];w?(C.copy(S.normals[0]).multiplyScalar(ut.x),M.copy(S.binormals[0]).multiplyScalar(ut.y),_.copy(b[0]).add(C).add(M),Vt(_.x,_.y,_.z)):Vt(ut.x,ut.y,0)}for(let st=1;st<=u;st++)for(let ut=0;ut<X;ut++){let at=d?z(P[ut],Lt[ut],re):P[ut];w?(C.copy(S.normals[st]).multiplyScalar(at.x),M.copy(S.binormals[st]).multiplyScalar(at.y),_.copy(b[st]).add(C).add(M),Vt(_.x,_.y,_.z)):Vt(at.x,at.y,f/u*st)}for(let st=g-1;st>=0;st--){let ut=st/g,at=p*Math.cos(ut*Math.PI/2),At=x*Math.sin(ut*Math.PI/2)+v;for(let bt=0,ee=B.length;bt<ee;bt++){let F=z(B[bt],ct[bt],At);Vt(F.x,F.y,f+at)}for(let bt=0,ee=L.length;bt<ee;bt++){let F=L[bt];Pt=dt[bt];for(let ae=0,zt=F.length;ae<zt;ae++){let ne=z(F[ae],Pt[ae],At);w?Vt(ne.x,ne.y+b[u-1].y,b[u-1].x+at):Vt(ne.x,ne.y,f+at)}}}nt(),wt();function nt(){let st=s.length/3;if(d){let ut=0,at=X*ut;for(let At=0;At<Me;At++){let bt=Jt[At];jt(bt[2]+at,bt[1]+at,bt[0]+at)}ut=u+g*2,at=X*ut;for(let At=0;At<Me;At++){let bt=Jt[At];jt(bt[0]+at,bt[1]+at,bt[2]+at)}}else{for(let ut=0;ut<Me;ut++){let at=Jt[ut];jt(at[2],at[1],at[0])}for(let ut=0;ut<Me;ut++){let at=Jt[ut];jt(at[0]+X*u,at[1]+X*u,at[2]+X*u)}}n.addGroup(st,s.length/3-st,0)}h(nt,"buildLidFaces");function wt(){let st=s.length/3,ut=0;mt(B,ut),ut+=B.length;for(let at=0,At=L.length;at<At;at++){let bt=L[at];mt(bt,ut),ut+=bt.length}n.addGroup(st,s.length/3-st,1)}h(wt,"buildSideFaces");function mt(st,ut){let at=st.length;for(;--at>=0;){let At=at,bt=at-1;bt<0&&(bt=st.length-1);for(let ee=0,F=u+g*2;ee<F;ee++){let ae=X*ee,zt=X*(ee+1),ne=ut+At+ae,ft=ut+bt+ae,Pe=ut+bt+zt,I=ut+At+zt;Kt(ne,ft,Pe,I)}}}h(mt,"sidewalls");function Vt(st,ut,at){l.push(st),l.push(ut),l.push(at)}h(Vt,"v");function jt(st,ut,at){we(st),we(ut),we(at);let At=s.length/3,bt=y.generateTopUV(n,s,At-3,At-2,At-1);te(bt[0]),te(bt[1]),te(bt[2])}h(jt,"f3");function Kt(st,ut,at,At){we(st),we(ut),we(At),we(ut),we(at),we(At);let bt=s.length/3,ee=y.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);te(ee[0]),te(ee[1]),te(ee[3]),te(ee[1]),te(ee[2]),te(ee[3])}h(Kt,"f4");function we(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}h(we,"addVertex");function te(st){r.push(st.x),r.push(st.y)}h(te,"addUV")}h(a,"addShape")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return q1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yc[s.type]().fromJSON(s)),new i(n,t.options)}},X1={generateTopUV:h(function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,u)]},"generateTopUV"),generateSideWallUV:h(function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-f),new et(d,1-x),new et(v,1-m)]:[new et(o,1-l),new et(u,1-f),new et(p,1-x),new et(g,1-m)]},"generateSideWallUV")};function q1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}h(q1,"toJSON$1");var Ws=class i extends Eo{static{h(this,"IcosahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Bo=class i extends ue{static{h(this,"LatheGeometry")}constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new U,d=new et,p=new U,x=new U,v=new U,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let y=0;y<=e;y++){let b=n+y*u*s,w=Math.sin(b),S=Math.cos(b);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*w,f.y=t[M].y,f.z=t[M].x*S,a.push(f.x,f.y,f.z),d.x=y/e,d.y=M/(t.length-1),o.push(d.x,d.y);let C=l[3*M+0]*w,_=l[3*M+1],A=l[3*M+0]*S;c.push(C,_,A)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let w=b+y*t.length,S=w,M=w+t.length,C=w+t.length+1,_=w+1;r.push(S,M,_),r.push(C,_,M)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var un=class i extends ue{static{h(this,"PlaneGeometry")}constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,p=[],x=[],v=[],g=[];for(let m=0;m<u;m++){let y=m*d-a;for(let b=0;b<c;b++){let w=b*f-r;x.push(w,-y,0),v.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let b=y+c*m,w=y+c*(m+1),S=y+1+c*(m+1),M=y+1+c*m;p.push(b,w,M),p.push(w,S,M)}this.setIndex(p),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xs=class i extends ue{static{h(this,"RingGeometry")}constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,p=new U,x=new et;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=d}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let y=m+g,b=y,w=y+n+1,S=y+n+2,M=y+1;o.push(b,w,M),o.push(w,S,M)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qn=class i extends ue{static{h(this,"SphereGeometry")}constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new U,d=new U,p=[],x=[],v=[],g=[];for(let m=0;m<=n;m++){let y=[],b=m/n,w=0;m===0&&a===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let S=0;S<=e;S++){let M=S/e;f.x=-t*Math.cos(s+M*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+M*r)*Math.sin(a+b*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(M+w,1-b),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let b=u[m][y+1],w=u[m][y],S=u[m+1][y],M=u[m+1][y+1];(m!==0||a>0)&&p.push(b,w,M),(m!==n-1||l<Math.PI)&&p.push(w,S,M)}this.setIndex(p),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class i extends ue{static{h(this,"TorusGeometry")}constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new U,p=new U,x=new U;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),x.subVectors(p,d).normalize(),u.push(x.x,x.y,x.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,y=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,w=(s+1)*v+g;l.push(m,y,w),l.push(y,b,w)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var gs=class i extends ue{static{h(this,"TubeGeometry")}constructor(t=new Lo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new et,u=new U,f=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function v(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),y(),m()}h(v,"generateBufferData");function g(b){u=t.getPointAt(b/e,u);let w=a.normals[b],S=a.binormals[b];for(let M=0;M<=s;M++){let C=M/s*Math.PI*2,_=Math.sin(C),A=-Math.cos(C);l.x=A*w.x+_*S.x,l.y=A*w.y+_*S.y,l.z=A*w.z+_*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}h(g,"generateSegment");function m(){for(let b=1;b<=e;b++)for(let w=1;w<=s;w++){let S=(s+1)*(b-1)+(w-1),M=(s+1)*b+(w-1),C=(s+1)*b+w,_=(s+1)*(b-1)+w;x.push(S,M,_),x.push(M,C,_)}}h(m,"generateIndices");function y(){for(let b=0;b<=e;b++)for(let w=0;w<=s;w++)c.x=b/e,c.y=w/s,p.push(c.x,c.y)}h(y,"generateUVs")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ip(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ip(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}h(Lr,"cloneUniforms");function Un(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}h(Un,"mergeUniforms");function ip(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}h(ip,"isThreeObject");function Y1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}h(Y1,"cloneUniformsGroups");function Zf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}h(Zf,"getUnlitUniformColorSpace");var _s={clone:Lr,merge:Un},Z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends ci{static{h(this,"ShaderMaterial")}constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Y1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},va=class extends Ce{static{h(this,"RawShaderMaterial")}constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends ci{static{h(this,"MeshStandardMaterial")}constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oo=class extends Oe{static{h(this,"MeshPhysicalMaterial")}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:h(function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},"get"),set:h(function(e){this.ior=(1+.4*e)/(1-.4*e)},"set")}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},zo=class extends ci{static{h(this,"MeshPhongMaterial")}constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new it(16777215),this.specular=new it(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=hh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $c=class extends ci{static{h(this,"MeshDepthMaterial")}constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends ci{static{h(this,"MeshDistanceMaterial")}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _c(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}h(_c,"convertArray");var Ys=class{static{h(this,"Interpolant")}constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends Ys{static{h(this,"CubicInterpolant")}constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,o=2*e-n;break;case wf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:a=t,l=2*n-e;break;case wf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),v=x*x,g=v*x,m=-d*g+2*d*v-d*x,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*x+1,b=(-1-p)*g+(1.5+p)*v+.5*x,w=p*g-p*v;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+y*a[c+S]+b*a[l+S]+w*a[f+S];return r}},Qc=class extends Ys{static{h(this,"LinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},jc=class extends Ys{static{h(this,"DiscreteInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},th=class extends Ys{static{h(this,"BezierInterpolant")}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.settings||this.DefaultSettings_,f=u.inTangents,d=u.outTangents;if(!f||!d){let v=(n-e)/(s-e),g=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*v;return r}let p=o*2,x=t-1;for(let v=0;v!==o;++v){let g=a[c+v],m=a[l+v],y=x*p+v*2,b=d[y],w=d[y+1],S=t*p+v*2,M=f[S],C=f[S+1],_=(n-e)/(s-e),A,P,L,N,G;for(let k=0;k<8;k++){A=_*_,P=A*_,L=1-_,N=L*L,G=N*L;let z=G*e+3*N*_*b+3*L*A*M+P*s-n;if(Math.abs(z)<1e-10)break;let X=3*N*(b-e)+6*L*_*(M-b)+3*A*(s-M);if(Math.abs(X)<1e-10)break;_=_-z/X,_=Math.max(0,Math.min(1,_))}r[v]=G*g+3*N*_*w+3*L*A*C+P*m}return r}},jn=class{static{h(this,"KeyframeTrack")}constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_c(e,this.TimeBufferType),this.values=_c(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_c(t.times,Array),values:_c(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new th(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case Lc:e=this.InterpolantFactoryMethodLinear;break;case Mc:e=this.InterpolantFactoryMethodSmooth;break;case Mf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return Mc;case this.InterpolantFactoryMethodBezier:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$g(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let x=0;x!==n;++x){let v=e[f+x];if(v!==e[d+x]||v!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Lc;var Zs=class extends jn{static{h(this,"BooleanKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=fo;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends jn{static{h(this,"ColorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};eh.prototype.ValueTypeName="color";var nh=class extends jn{static{h(this,"NumberKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="number";var ih=class extends Ys{static{h(this,"QuaternionLinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},ko=class extends jn{static{h(this,"QuaternionKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends jn{static{h(this,"StringKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=fo;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends jn{static{h(this,"VectorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};sh.prototype.ValueTypeName="vector";var Pf={enabled:!1,files:{},add:h(function(i,t){this.enabled!==!1&&(sp(i)||(this.files[i]=t))},"add"),get:h(function(i){if(this.enabled!==!1&&!sp(i))return this.files[i]},"get"),remove:h(function(i){delete this.files[i]},"remove"),clear:h(function(){this.files={}},"clear")};function sp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}h(sp,"isBlobURL");var rh=class{static{h(this,"LoadingManager")}constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qp=new rh,ya=class{static{h(this,"Loader")}constructor(t){this.manager=t!==void 0?t:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},If=class extends Error{static{h(this,"HttpError")}constructor(t,e){super(t),this.response=e}},ah=class extends ya{static{h(this,"FileLoader")}constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Pf.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(os[t]!==void 0){os[t].push({onLoad:e,onProgress:n,onError:s});return}os[t]=[],os[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ht("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=os[t],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,x=p!==0,v=0,g=new ReadableStream({start(m){y();function y(){f.read().then(({done:b,value:w})=>{if(b)m.close();else{v+=w.byteLength;let S=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:p});for(let M=0,C=u.length;M<C;M++){let _=u[M];_.onProgress&&_.onProgress(S)}m.enqueue(w),y()}},b=>{m.error(b)})}h(y,"readData")}});return new Response(g)}else throw new If(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{Pf.add(`file:${t}`,c);let u=os[t];delete os[t];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=os[t];if(u===void 0)throw this.manager.itemError(t),c;delete os[t];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vo=class extends ya{static{h(this,"DataTextureLoader")}constructor(t){super(t)}load(t,e,n,s){let r=this,a=new wr,o=new ah(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(u){s!==void 0?s(u):Zt(u);return}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:oi,a.wrapT=c.wrapT!==void 0?c.wrapT:oi,a.magFilter=c.magFilter!==void 0?c.magFilter:Ge,a.minFilter=c.minFilter!==void 0?c.minFilter:Ge,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=ti),c.mipmapCount===1&&(a.minFilter=Ge),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,s),a}};var Ma=class extends cn{static{h(this,"Light")}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Go=class extends Ma{static{h(this,"HemisphereLight")}constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vf=new Ot,rp=new U,ap=new U,oh=class{static{h(this,"LightShadow")}constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(rp),ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ap),e.updateMatrixWorld(),vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===ca||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vc=new U,yc=new ln,Ni=new U,Ho=class extends cn{static{h(this,"Camera")}constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vc,yc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(vc,yc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new U,op=new et,lp=new et,Tn=class extends Ho{static{h(this,"PerspectiveCamera")}constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nc*2*Math.atan(Math.tan(Gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,op,lp),e.subVectors(lp,op)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lf=class extends oh{static{h(this,"PointLightShadow")}constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Er=class extends Ma{static{h(this,"PointLight")}constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Js=class extends Ho{static{h(this,"OrthographicCamera")}constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Df=class extends oh{static{h(this,"DirectionalLightShadow")}constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Ma{static{h(this,"DirectionalLight")}constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var aa=-90,oa=1,lh=class extends cn{static{h(this,"CubeCamera")}constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(aa,oa,t,e);s.layers=this.layers,this.add(s);let r=new Tn(aa,oa,t,e);r.layers=this.layers,this.add(r);let a=new Tn(aa,oa,t,e);a.layers=this.layers,this.add(a);let o=new Tn(aa,oa,t,e);o.layers=this.layers,this.add(o);let l=new Tn(aa,oa,t,e);l.layers=this.layers,this.add(l);let c=new Tn(aa,oa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ch=class extends Tn{static{h(this,"ArrayCamera")}constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Wo=class{static{h(this,"Timer")}constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=J1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function J1(){this._document.hidden===!1&&this.reset()}h(J1,"handleVisibilityChange");var $f="\\[\\]\\.:\\/",K1=new RegExp("["+$f+"]","g"),Jf="[^"+$f+"]",Q1="[^"+$f.replace("\\.","")+"]",j1=/((?:WC+[\/:])*)/.source.replace("WC",Jf),tx=/(WCOD+)?/.source.replace("WCOD",Q1),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jf),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jf),ix=new RegExp("^"+j1+tx+ex+nx+"$"),sx=["material","materials","bones","map"],Uf=class{static{h(this,"Composite")}constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{static{h(this,"PropertyBinding")}constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=h(function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},"searchNodeSubtree"),s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Uf;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sb=new Float32Array(1);var Nf=class i{static{h(this,"Matrix2")}static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Kf(i,t,e,n){let s=rx(n);switch(e){case Wf:return i*t;case gh:return i*t/s.components*s.byteLength;case xh:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case Xf:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case vh:return i*t*4/s.components*s.byteLength;case jo:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mh:case Sh:return Math.max(i,16)*Math.max(t,8)/4;case yh:case bh:return Math.max(i,8)*Math.max(t,8)/2;case wh:case Th:case Eh:case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ah:case il:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wh:case Xh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yh:case Zh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sl:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}h(Kf,"getByteLength");function rx(i){switch(i){case Xn:case kf:return{byteLength:1,components:1};case wa:case Vf:case Ke:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case Ei:case dh:case Cn:return{byteLength:4,components:1};case Gf:case Hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}h(rx,"getTextureTypeByteLength");typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Mm(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return h(s,"onAnimationFrame"),{start:h(function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},"start"),stop:h(function(){i!==null&&i.cancelAnimationFrame(n),t=!1},"stop"),setAnimationLoop:h(function(r){e=r},"setAnimationLoop"),setContext:h(function(r){i=r},"setContext")}}h(Mm,"WebGLAnimation");function ox(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}h(e,"createBuffer");function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<f.length;p++){let x=f[d],v=f[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let v=f[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}h(n,"updateBuffer");function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}h(s,"get");function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}h(r,"remove");function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return h(a,"update"),{get:s,remove:r,update:a}}h(ox,"WebGLAttributes");var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mx=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Lx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,t_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,e_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,a_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,o_=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,__=`#if defined( USE_POINTS_UV )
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
#endif`,v_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`#ifdef USE_MORPHTARGETS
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
#endif`,T_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Y_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,J_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,Q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,xv=`#define DISTANCE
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
void main () {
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Av=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Cv=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,Uv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Fv=`uniform float size;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,zv=`uniform vec3 color;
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
}`,kv=`uniform float rotation;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:fx,alphatest_pars_fragment:dx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:xx,begin_vertex:_x,beginnormal_vertex:vx,bsdfs:yx,iridescence_fragment:Mx,bumpmap_pars_fragment:bx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ax,color_fragment:Ex,color_pars_fragment:Cx,color_pars_vertex:Rx,color_vertex:Px,common:Ix,cube_uv_reflection_fragment:Lx,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Nx,emissivemap_fragment:Fx,emissivemap_pars_fragment:Bx,colorspace_fragment:Ox,colorspace_pars_fragment:zx,envmap_fragment:kx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Gx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:t_,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Qx,lights_pars_begin:jx,lights_toon_fragment:e_,lights_toon_pars_fragment:n_,lights_phong_fragment:i_,lights_phong_pars_fragment:s_,lights_physical_fragment:r_,lights_physical_pars_fragment:a_,lights_fragment_begin:o_,lights_fragment_maps:l_,lights_fragment_end:c_,lightprobes_pars_fragment:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:x_,map_particle_pars_fragment:__,metalnessmap_fragment:v_,metalnessmap_pars_fragment:y_,morphinstance_vertex:M_,morphcolor_vertex:b_,morphnormal_vertex:S_,morphtarget_pars_vertex:w_,morphtarget_vertex:T_,normal_fragment_begin:A_,normal_fragment_maps:E_,normal_pars_fragment:C_,normal_pars_vertex:R_,normal_vertex:P_,normalmap_pars_fragment:I_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:N_,opaque_fragment:F_,packing:B_,premultiplied_alpha_fragment:O_,project_vertex:z_,dithering_fragment:k_,dithering_pars_fragment:V_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:Z_,skinning_pars_vertex:$_,skinning_vertex:J_,skinnormal_vertex:K_,specularmap_fragment:Q_,specularmap_pars_fragment:j_,tonemapping_fragment:tv,tonemapping_pars_fragment:ev,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:av,worldpos_vertex:ov,background_vert:lv,background_frag:cv,backgroundCube_vert:hv,backgroundCube_frag:uv,cube_vert:fv,cube_frag:dv,depth_vert:pv,depth_frag:mv,distance_vert:gv,distance_frag:xv,equirect_vert:_v,equirect_frag:vv,linedashed_vert:yv,linedashed_frag:Mv,meshbasic_vert:bv,meshbasic_frag:Sv,meshlambert_vert:wv,meshlambert_frag:Tv,meshmatcap_vert:Av,meshmatcap_frag:Ev,meshnormal_vert:Cv,meshnormal_frag:Rv,meshphong_vert:Pv,meshphong_frag:Iv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Uv,meshtoon_frag:Nv,points_vert:Fv,points_frag:Bv,shadow_vert:Ov,shadow_frag:zv,sprite_vert:kv,sprite_frag:Vv},St={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Gi={basic:{uniforms:Un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Un([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Un([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new it(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Un([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Un([St.points,St.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Un([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Un([St.common,St.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Un([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Un([St.sprite,St.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Un([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Un([St.lights,St.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Gi.physical={uniforms:Un([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Qh={r:0,b:0,g:0},Gv=new Ot,bm=new le;bm.set(-1,0,0,0,1,0,0,0,1);function Hv(i,t,e,n,s,r){let a=new it(0),o=s===!0?0:1,l,c,u=null,f=0,d=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let w=y.backgroundBlurriness>0;b=t.get(b,w)}return b}h(p,"getBackground");function x(y){let b=!1,w=p(y);w===null?g(a,o):w&&w.isColor&&(g(w,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}h(x,"render");function v(y,b){let w=p(b);w&&(w.isCubeTexture||w.mapping===Ko)?(c===void 0&&(c=new Wt(new wi(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Lr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:h(function(){return this.uniforms.envMap.value},"get")}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(b.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bm),c.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ee,(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Wt(new un(2,2),new Ce({name:"BackgroundMaterial",uniforms:Lr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:h(function(){return this.uniforms.t2D.value},"get")}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ee,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}h(v,"addToRenderList");function g(y,b){y.getRGB(Qh,Zf(i)),e.buffers.color.setClear(Qh.r,Qh.g,Qh.b,b,r)}h(g,"setClear");function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return h(m,"dispose"),{getClearColor:h(function(){return a},"getClearColor"),setClearColor:h(function(y,b=1){a.set(y),o=b,g(a,o)},"setClearColor"),getClearAlpha:h(function(){return o},"getClearAlpha"),setClearAlpha:h(function(y){o=y,g(a,o)},"setClearAlpha"),render:x,addToRenderList:v,dispose:m}}h(Hv,"WebGLBackground");function Wv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,N,G,k,B){let z=!1,X=f(L,k,G,N);r!==X&&(r=X,c(r.object)),z=p(L,k,G,B),z&&x(L,k,G,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,w(L,N,G,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}h(o,"setup");function l(){return i.createVertexArray()}h(l,"createVertexArrayObject");function c(L){return i.bindVertexArray(L)}h(c,"bindVertexArrayObject");function u(L){return i.deleteVertexArray(L)}h(u,"deleteVertexArrayObject");function f(L,N,G,k){let B=k.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let X=L.isInstancedMesh===!0?L.id:0,rt=z[X];rt===void 0&&(rt={},z[X]=rt);let ct=rt[G.id];ct===void 0&&(ct={},rt[G.id]=ct);let dt=ct[B];return dt===void 0&&(dt=d(l()),ct[B]=dt),dt}h(f,"getBindingState");function d(L){let N=[],G=[],k=[];for(let B=0;B<e;B++)N[B]=0,G[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:k,object:L,attributes:{},index:null}}h(d,"createBindingState");function p(L,N,G,k){let B=r.attributes,z=N.attributes,X=0,rt=G.getAttributes();for(let ct in rt)if(rt[ct].location>=0){let Pt=B[ct],Lt=z[ct];if(Lt===void 0&&(ct==="instanceMatrix"&&L.instanceMatrix&&(Lt=L.instanceMatrix),ct==="instanceColor"&&L.instanceColor&&(Lt=L.instanceColor)),Pt===void 0||Pt.attribute!==Lt||Lt&&Pt.data!==Lt.data)return!0;X++}return r.attributesNum!==X||r.index!==k}h(p,"needsUpdate");function x(L,N,G,k){let B={},z=N.attributes,X=0,rt=G.getAttributes();for(let ct in rt)if(rt[ct].location>=0){let Pt=z[ct];Pt===void 0&&(ct==="instanceMatrix"&&L.instanceMatrix&&(Pt=L.instanceMatrix),ct==="instanceColor"&&L.instanceColor&&(Pt=L.instanceColor));let Lt={};Lt.attribute=Pt,Pt&&Pt.data&&(Lt.data=Pt.data),B[ct]=Lt,X++}r.attributes=B,r.attributesNum=X,r.index=k}h(x,"saveCache");function v(){let L=r.newAttributes;for(let N=0,G=L.length;N<G;N++)L[N]=0}h(v,"initAttributes");function g(L){m(L,0)}h(g,"enableAttribute");function m(L,N){let G=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;G[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),B[L]!==N&&(i.vertexAttribDivisor(L,N),B[L]=N)}h(m,"enableAttributeAndDivisor");function y(){let L=r.newAttributes,N=r.enabledAttributes;for(let G=0,k=N.length;G<k;G++)N[G]!==L[G]&&(i.disableVertexAttribArray(G),N[G]=0)}h(y,"disableUnusedAttributes");function b(L,N,G,k,B,z,X){X===!0?i.vertexAttribIPointer(L,N,G,B,z):i.vertexAttribPointer(L,N,G,k,B,z)}h(b,"vertexAttribPointer");function w(L,N,G,k){v();let B=k.attributes,z=G.getAttributes(),X=N.defaultAttributeValues;for(let rt in z){let ct=z[rt];if(ct.location>=0){let dt=B[rt];if(dt===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),dt!==void 0){let Pt=dt.normalized,Lt=dt.itemSize,Jt=t.get(dt);if(Jt===void 0)continue;let Me=Jt.buffer,re=Jt.type,nt=Jt.bytesPerElement,wt=re===i.INT||re===i.UNSIGNED_INT||dt.gpuType===dh;if(dt.isInterleavedBufferAttribute){let mt=dt.data,Vt=mt.stride,jt=dt.offset;if(mt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<ct.locationSize;Kt++)m(ct.location+Kt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Kt=0;Kt<ct.locationSize;Kt++)g(ct.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Kt=0;Kt<ct.locationSize;Kt++)b(ct.location+Kt,Lt/ct.locationSize,re,Pt,Vt*nt,(jt+Lt/ct.locationSize*Kt)*nt,wt)}else{if(dt.isInstancedBufferAttribute){for(let mt=0;mt<ct.locationSize;mt++)m(ct.location+mt,dt.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let mt=0;mt<ct.locationSize;mt++)g(ct.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let mt=0;mt<ct.locationSize;mt++)b(ct.location+mt,Lt/ct.locationSize,re,Pt,Lt*nt,Lt/ct.locationSize*mt*nt,wt)}}else if(X!==void 0){let Pt=X[rt];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(ct.location,Pt);break;case 3:i.vertexAttrib3fv(ct.location,Pt);break;case 4:i.vertexAttrib4fv(ct.location,Pt);break;default:i.vertexAttrib1fv(ct.location,Pt)}}}}y()}h(w,"setupVertexAttributes");function S(){A();for(let L in n){let N=n[L];for(let G in N){let k=N[G];for(let B in k){let z=k[B];for(let X in z)u(z[X].object),delete z[X];delete k[B]}}delete n[L]}}h(S,"dispose");function M(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let G in N){let k=N[G];for(let B in k){let z=k[B];for(let X in z)u(z[X].object),delete z[X];delete k[B]}}delete n[L.id]}h(M,"releaseStatesOfGeometry");function C(L){for(let N in n){let G=n[N];for(let k in G){let B=G[k];if(B[L.id]===void 0)continue;let z=B[L.id];for(let X in z)u(z[X].object),delete z[X];delete B[L.id]}}}h(C,"releaseStatesOfProgram");function _(L){for(let N in n){let G=n[N],k=L.isInstancedMesh===!0?L.id:0,B=G[k];if(B!==void 0){for(let z in B){let X=B[z];for(let rt in X)u(X[rt].object),delete X[rt];delete B[z]}delete G[k],Object.keys(G).length===0&&delete n[N]}}}h(_,"releaseStatesOfObject");function A(){P(),a=!0,r!==s&&(r=s,c(r.object))}h(A,"reset");function P(){s.geometry=null,s.program=null,s.wireframe=!1}return h(P,"resetDefaultState"),{setup:o,reset:A,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}h(Wv,"WebGLBindingStates");function Xv(i,t,e){let n;function s(l){n=l}h(s,"setMode");function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}h(r,"render");function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}h(a,"renderInstances");function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}h(o,"renderMultiDraw"),this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}h(Xv,"WebGLBufferRenderer");function qv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}h(r,"getMaxAnisotropy");function a(C){return!(C!==ei&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}h(a,"textureFormatReadable");function o(C){let _=C===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Cn&&!_)}h(o,"textureTypeReadable");function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}h(l,"getMaxPrecision");let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:w,maxSamples:S,samples:M}}h(qv,"WebGLCapabilities");function Yv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fi,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,b=y*4,w=m.clippingState||null;l.value=w,w=u(x,d,b,p);for(let S=0;S!==b;++S)w[S]=e[S];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}h(c,"resetGlobalState");function u(f,d,p,x){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,w=p;b!==v;++b,w+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}h(u,"projectPlanes")}h(Yv,"WebGLClipping");var tr=4,jp=[.125,.215,.35,.446,.526,.582],Dr=20,Zv=256,ol=new Js,tm=new it,Qf=null,jf=0,td=0,ed=!1,$v=new U,Ur=class{static{h(this,"PMREMGenerator")}constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$v}=r;Qf=this._renderer.getRenderTarget(),jf=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Qf,jf,td),this._renderer.xr.enabled=ed,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qf=this._renderer.getRenderTarget(),jf=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Ke,format:ei,colorSpace:yr,depthBuffer:!1},s=em(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=em(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jv(r)),this._blurMaterial=Qv(r,t,e),this._ggxMaterial=Kv(r,t,e)}return s}_compileMaterial(t){let e=new Wt(new ue,t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,n,s,r){let l=new Tn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(tm),f.toneMapping=Ai,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Wt(new wi,new $e({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,m=!0):(g.color.copy(tm),m=!0);for(let b=0;b<6;b++){let w=b%3;w===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):w===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let S=this._cubeSize;Aa(s,w*S,b>2?S:0,S,S),f.setRenderTarget(s),m&&f.render(v,l),f.render(t,l)}f.toneMapping=p,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ks||t.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ol)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),d=0+c*1.25,p=f*d,{_lodMax:x}=this,v=this._sizeLods[n],g=3*v*(n>x-tr?n-x+tr:0),m=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,Aa(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(o,ol),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,Aa(t,g,m,3*v,2*v),s.setRenderTarget(t),s.render(o,ol)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Zt("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=c;let d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Dr-1),v=r/x,g=isFinite(r)?1+Math.floor(u*v):Dr;g>Dr&&Ht(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Dr}`);let m=[],y=0;for(let C=0;C<Dr;++C){let _=C/v,A=Math.exp(-_*_/2);m.push(A),C===0?y+=A:C<g&&(y+=2*A)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-n;let w=this._sizeLods[s],S=3*w*(s>b-tr?s-b+tr:0),M=4*(this._cubeSize-w);Aa(e,S,M,3*w,2*w),l.setRenderTarget(e),l.render(f,ol)}};function Jv(i){let t=[],e=[],n=[],s=i,r=i-tr+1+jp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-tr?l=jp[a-i+tr-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,v=3,g=2,m=1,y=new Float32Array(v*x*p),b=new Float32Array(g*x*p),w=new Float32Array(m*x*p);for(let M=0;M<p;M++){let C=M%3*2/3-1,_=M>2?0:-1,A=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];y.set(A,v*x*M),b.set(d,g*x*M);let P=[M,M,M,M,M,M];w.set(P,m*x*M)}let S=new ue;S.setAttribute("position",new ie(y,v)),S.setAttribute("uv",new ie(b,g)),S.setAttribute("faceIndex",new ie(w,m)),n.push(new Wt(S,null)),s>tr&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}h(Jv,"_createPlanes");function em(i,t,e){let n=new rn(i,t,e);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}h(em,"_createRenderTarget");function Aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}h(Aa,"_setViewport");function Kv(i,t,e){return new Ce({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}h(Kv,"_getGGXShader");function Qv(i,t,e){let n=new Float32Array(Dr),s=new U(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}h(Qv,"_getBlurShader");function nm(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}h(nm,"_getEquirectMaterial");function im(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}h(im,"_getCubemapMaterial");function nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}h(nu,"_getCommonVertexShader");var tu=class extends rn{static{h(this,"WebGLCubeRenderTarget")}constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:fi});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=Ge),new lh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function jv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}h(s,"get");function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Sa||p===uh)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new tu(x.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}h(r,"getCube");function a(d){if(d&&d.isTexture){let p=d.mapping,x=p===Sa||p===uh,v=p===Ks||p===Ir;if(x||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ur(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return x&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ur(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}h(a,"getPMREM");function o(d,p){return p===Sa?d.mapping=Ks:p===uh&&(d.mapping=Ir),d}h(o,"mapTextureMapping");function l(d){let p=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&p++;return p===x}h(l,"isCubeTextureComplete");function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}h(c,"onCubemapDispose");function u(d){let p=d.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}h(u,"onPMREMDispose");function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return h(f,"dispose"),{get:s,dispose:f}}h(jv,"WebGLEnvironments");function ty(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return h(e,"getExtension"),{has:h(function(n){return e(n)!==null},"has"),init:h(function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},"init"),get:h(function(n){let s=e(n);return s===null&&Uc("WebGLRenderer: "+n+" extension not supported."),s},"get")}}h(ty,"WebGLExtensions");function ey(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}h(a,"onGeometryDispose");function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}h(o,"get");function l(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}h(l,"update");function c(f){let d=[],p=f.index,x=f.attributes.position,v=0;if(x===void 0)return;if(p!==null){let y=p.array;v=p.version;for(let b=0,w=y.length;b<w;b+=3){let S=y[b+0],M=y[b+1],C=y[b+2];d.push(S,M,M,C,C,S)}}else{let y=x.array;v=x.version;for(let b=0,w=y.length/3-1;b<w;b+=3){let S=b+0,M=b+1,C=b+2;d.push(S,M,M,C,C,S)}}let g=new(x.count>=65535?yo:vo)(d,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}h(c,"updateWireframeAttribute");function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return h(u,"getWireframeAttribute"),{get:o,update:l,getWireframeAttribute:u}}h(ey,"WebGLGeometries");function ny(i,t,e){let n;function s(f){n=f}h(s,"setMode");let r,a;function o(f){r=f.type,a=f.bytesPerElement}h(o,"setIndex");function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}h(l,"render");function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}h(c,"renderInstances");function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];e.update(v,n,1)}h(u,"renderMultiDraw"),this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}h(ny,"WebGLIndexedBufferRenderer");function iy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}h(n,"update");function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return h(s,"reset"),{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}h(iy,"WebGLInfo");function sy(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let A=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h(A,"disposeTexture"),d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),v===!0&&(b=3);let w=o.attributes.position.count*b,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*S*4*f),C=new fs(M,w,S,f);C.type=Cn,C.needsUpdate=!0;let _=b*4;for(let P=0;P<f;P++){let L=g[P],N=m[P],G=y[P],k=w*S*4*P;for(let B=0;B<L.count;B++){let z=B*_;p===!0&&(s.fromBufferAttribute(L,B),M[k+z+0]=s.x,M[k+z+1]=s.y,M[k+z+2]=s.z,M[k+z+3]=0),x===!0&&(s.fromBufferAttribute(N,B),M[k+z+4]=s.x,M[k+z+5]=s.y,M[k+z+6]=s.z,M[k+z+7]=0),v===!0&&(s.fromBufferAttribute(G,B),M[k+z+8]=s.x,M[k+z+9]=s.y,M[k+z+10]=s.z,M[k+z+11]=G.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new et(w,S)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return h(r,"update"),{update:r}}h(sy,"WebGLMorphtargets");function ry(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}h(a,"update");function o(){r=new WeakMap}h(o,"dispose");function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return h(l,"onInstancedMeshDispose"),{update:a,dispose:o}}h(ry,"WebGLObjects");var ay={[Xo]:"LINEAR_TONE_MAPPING",[qo]:"REINHARD_TONE_MAPPING",[Yo]:"CINEON_TONE_MAPPING",[Pr]:"ACES_FILMIC_TONE_MAPPING",[$o]:"AGX_TONE_MAPPING",[Jo]:"NEUTRAL_TONE_MAPPING",[Zo]:"CUSTOM_TONE_MAPPING"};function oy(i,t,e,n,s){let r=new rn(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new ds(t,e):void 0}),a=new rn(t,e,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),o=new ue;o.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new $t([0,2,0,0,2,0],2));let l=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Wt(o,l),u=new Js(-1,1,1,-1,0,1),f=null,d=null,p=!1,x,v=null,g=[],m=!1;this.setSize=function(y,b){r.setSize(y,b),a.setSize(y,b);for(let w=0;w<g.length;w++){let S=g[w];S.setSize&&S.setSize(y,b)}},this.setEffects=function(y){g=y,m=g.length>0&&g[0].isRenderPass===!0;let b=r.width,w=r.height;for(let S=0;S<g.length;S++){let M=g[S];M.setSize&&M.setSize(b,w)}},this.begin=function(y,b){if(p||y.toneMapping===Ai&&g.length===0)return!1;if(v=b,b!==null){let w=b.width,S=b.height;(r.width!==w||r.height!==S)&&this.setSize(w,S)}return m===!1&&y.setRenderTarget(r),x=y.toneMapping,y.toneMapping=Ai,!0},this.hasRenderPass=function(){return m},this.end=function(y,b){y.toneMapping=x,p=!0;let w=r,S=a;for(let M=0;M<g.length;M++){let C=g[M];if(C.enabled!==!1&&(C.render(y,S,w,b),C.needsSwap!==!1)){let _=w;w=S,S=_}}if(f!==y.outputColorSpace||d!==y.toneMapping){f=y.outputColorSpace,d=y.toneMapping,l.defines={},ve.getTransfer(f)===Ee&&(l.defines.SRGB_TRANSFER="");let M=ay[d];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(v),y.render(c,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}h(oy,"WebGLOutput");var Sm=new kn,sd=new ds(1,1),wm=new fs,Tm=new Oc,Am=new To,sm=[],rm=[],am=new Float32Array(16),om=new Float32Array(9),lm=new Float32Array(4);function Ca(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}h(Ca,"flatten");function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}h(xn,"arraysEqual");function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}h(_n,"copyArray");function iu(i,t){let e=rm[t];e===void 0&&(e=new Int32Array(t),rm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}h(iu,"allocTexUnits");function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}h(ly,"setValueV1f");function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}h(cy,"setValueV2f");function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}h(hy,"setValueV3f");function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}h(uy,"setValueV4f");function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;lm.set(n),i.uniformMatrix2fv(this.addr,!1,lm),_n(e,n)}}h(fy,"setValueM2");function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),_n(e,n)}}h(dy,"setValueM3");function py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;am.set(n),i.uniformMatrix4fv(this.addr,!1,am),_n(e,n)}}h(py,"setValueM4");function my(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}h(my,"setValueV1i");function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}h(gy,"setValueV2i");function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}h(xy,"setValueV3i");function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}h(_y,"setValueV4i");function vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}h(vy,"setValueV1ui");function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}h(yy,"setValueV2ui");function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}h(My,"setValueV3ui");function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}h(by,"setValueV4ui");function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=e.isReversedDepthBuffer()?Kh:Jh,r=sd):r=Sm,e.setTexture2D(t||r,s)}h(Sy,"setValueT1");function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tm,s)}h(wy,"setValueT3D1");function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Am,s)}h(Ty,"setValueT6");function Ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wm,s)}h(Ay,"setValueT2DArray1");function Ey(i){switch(i){case 5126:return ly;case 35664:return cy;case 35665:return hy;case 35666:return uy;case 35674:return fy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return _y;case 5125:return vy;case 36294:return yy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}h(Ey,"getSingularSetter");function Cy(i,t){i.uniform1fv(this.addr,t)}h(Cy,"setValueV1fArray");function Ry(i,t){let e=Ca(t,this.size,2);i.uniform2fv(this.addr,e)}h(Ry,"setValueV2fArray");function Py(i,t){let e=Ca(t,this.size,3);i.uniform3fv(this.addr,e)}h(Py,"setValueV3fArray");function Iy(i,t){let e=Ca(t,this.size,4);i.uniform4fv(this.addr,e)}h(Iy,"setValueV4fArray");function Ly(i,t){let e=Ca(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}h(Ly,"setValueM2Array");function Dy(i,t){let e=Ca(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}h(Dy,"setValueM3Array");function Uy(i,t){let e=Ca(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}h(Uy,"setValueM4Array");function Ny(i,t){i.uniform1iv(this.addr,t)}h(Ny,"setValueV1iArray");function Fy(i,t){i.uniform2iv(this.addr,t)}h(Fy,"setValueV2iArray");function By(i,t){i.uniform3iv(this.addr,t)}h(By,"setValueV3iArray");function Oy(i,t){i.uniform4iv(this.addr,t)}h(Oy,"setValueV4iArray");function zy(i,t){i.uniform1uiv(this.addr,t)}h(zy,"setValueV1uiArray");function ky(i,t){i.uniform2uiv(this.addr,t)}h(ky,"setValueV2uiArray");function Vy(i,t){i.uniform3uiv(this.addr,t)}h(Vy,"setValueV3uiArray");function Gy(i,t){i.uniform4uiv(this.addr,t)}h(Gy,"setValueV4uiArray");function Hy(i,t,e){let n=this.cache,s=t.length,r=iu(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sd:a=Sm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}h(Hy,"setValueT1Array");function Wy(i,t,e){let n=this.cache,s=t.length,r=iu(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tm,r[a])}h(Wy,"setValueT3DArray");function Xy(i,t,e){let n=this.cache,s=t.length,r=iu(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Am,r[a])}h(Xy,"setValueT6Array");function qy(i,t,e){let n=this.cache,s=t.length,r=iu(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wm,r[a])}h(qy,"setValueT2DArrayArray");function Yy(i){switch(i){case 5126:return Cy;case 35664:return Ry;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Uy;case 5124:case 35670:return Ny;case 35667:case 35671:return Fy;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return ky;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}h(Yy,"getPureArraySetter");var rd=class{static{h(this,"SingleUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}},ad=class{static{h(this,"PureArrayUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},od=class{static{h(this,"StructuredUniform")}constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function cm(i,t){i.seq.push(t),i.map[t.id]=t}h(cm,"addUniform");function Zy(i,t,e){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),a=nd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cm(e,c===void 0?new rd(o,i,t):new ad(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new od(o),cm(e,f)),e=f}}}h(Zy,"parseUniform");var Ea=class{static{h(this,"WebGLUniforms")}constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Zy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}h(hm,"WebGLShader");var $y=37297,Jy=0;function Ky(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}h(Ky,"handleSource");var um=new le;function Qy(i){ve._getMatrix(um,ve.workingColorSpace,i);let t=`mat3( ${um.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}h(Qy,"getEncodingComponents");function fm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ky(i.getShaderSource(t),o)}else return r}h(fm,"getShaderErrors");function jy(i,t){let e=Qy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}h(jy,"getTexelEncodingFunction");var t2={[Xo]:"Linear",[qo]:"Reinhard",[Yo]:"Cineon",[Pr]:"ACESFilmic",[$o]:"AgX",[Jo]:"Neutral",[Zo]:"Custom"};function e2(i,t){let e=t2[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}h(e2,"getToneMappingFunction");var jh=new U;function n2(){ve.getLuminanceCoefficients(jh);let i=jh.x.toFixed(4),t=jh.y.toFixed(4),e=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}h(n2,"getLuminanceFunction");function i2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}h(i2,"generateVertexExtensions");function s2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}h(s2,"generateDefines");function r2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}h(r2,"fetchAttributeLocations");function cl(i){return i!==""}h(cl,"filterEmptyLine");function dm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}h(dm,"replaceLightNums");function pm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}h(pm,"replaceClippingPlaneNums");var a2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(a2,l2)}h(ld,"resolveIncludes");var o2=new Map;function l2(i,t){let e=xe[t];if(e===void 0){let n=o2.get(t);if(n!==void 0)e=xe[n],Ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ld(e)}h(l2,"includeReplacer");var c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(i){return i.replace(c2,h2)}h(mm,"unrollLoops");function h2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}h(h2,"loopReplacer");function gm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}h(gm,"generatePrecision");var u2={[Rr]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function f2(i){return u2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}h(f2,"generateShadowMapTypeDefine");var d2={[Ks]:"ENVMAP_TYPE_CUBE",[Ir]:"ENVMAP_TYPE_CUBE",[Ko]:"ENVMAP_TYPE_CUBE_UV"};function p2(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":d2[i.envMapMode]||"ENVMAP_TYPE_CUBE"}h(p2,"generateEnvMapTypeDefine");var m2={[Ir]:"ENVMAP_MODE_REFRACTION"};function g2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}h(g2,"generateEnvMapModeDefine");var x2={[hh]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function _2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x2[i.combine]||"ENVMAP_BLENDING_NONE"}h(_2,"generateEnvMapBlendingDefine");function v2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}h(v2,"generateCubeUVSize");function y2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f2(e),c=p2(e),u=g2(e),f=_2(e),d=v2(e),p=i2(e),x=s2(r),v=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cl).join(`
`),m.length>0&&(m+=`
`)):(g=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),m=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ai?e2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,jy("linearToOutputTexel",e.outputColorSpace),n2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cl).join(`
`)),a=ld(a),a=dm(a,e),a=pm(a,e),o=ld(o),o=dm(o,e),o=pm(o,e),a=mm(a),o=mm(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+g+a,w=y+m+o,S=hm(s,s.VERTEX_SHADER,b),M=hm(s,s.FRAGMENT_SHADER,w);s.attachShader(v,S),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(M)||"",B=N.trim(),z=G.trim(),X=k.trim(),rt=!0,ct=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,M);else{let dt=fm(s,S,"vertex"),Pt=fm(s,M,"fragment");Zt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+dt+`
`+Pt)}else B!==""?Ht("WebGLProgram: Program Info Log:",B):(z===""||X==="")&&(ct=!1);ct&&(L.diagnostics={runnable:rt,programLog:B,vertexShader:{log:z,prefix:g},fragmentShader:{log:X,prefix:m}})}s.deleteShader(S),s.deleteShader(M),_=new Ea(s,v),A=r2(s,v)}h(C,"onFirstUse");let _;this.getUniforms=function(){return _===void 0&&C(this),_};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,$y)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}h(y2,"WebGLProgram");var M2=0,cd=class{static{h(this,"WebGLShaderCache")}constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hd(t),e.set(t,n)),n}},hd=class{static{h(this,"WebGLShaderStage")}constructor(t){this.id=M2++,this.code=t,this.usedTimes=0}};function b2(i){return i===js||i===il||i===sl}h(b2,"isPackedRGFormat");function S2(i,t,e,n,s,r){let a=new xo,o=new cd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}h(x,"getChannel");function v(_,A,P,L,N,G){let k=L.fog,B=N.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,rt=t.get(_.envMap||z,X),ct=rt&&rt.mapping===Ko?rt.image.height:null,dt=p[_.type];_.precision!==null&&(d=n.getMaxPrecision(_.precision),d!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let Pt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Lt=Pt!==void 0?Pt.length:0,Jt=0;B.morphAttributes.position!==void 0&&(Jt=1),B.morphAttributes.normal!==void 0&&(Jt=2),B.morphAttributes.color!==void 0&&(Jt=3);let Me,re,nt,wt;if(dt){let ce=Gi[dt];Me=ce.vertexShader,re=ce.fragmentShader}else Me=_.vertexShader,re=_.fragmentShader,o.update(_),nt=o.getVertexShaderID(_),wt=o.getFragmentShaderID(_);let mt=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),jt=N.isInstancedMesh===!0,Kt=N.isBatchedMesh===!0,we=!!_.map,te=!!_.matcap,st=!!rt,ut=!!_.aoMap,at=!!_.lightMap,At=!!_.bumpMap,bt=!!_.normalMap,ee=!!_.displacementMap,F=!!_.emissiveMap,ae=!!_.metalnessMap,zt=!!_.roughnessMap,ne=_.anisotropy>0,ft=_.clearcoat>0,Pe=_.dispersion>0,I=_.iridescence>0,T=_.sheen>0,W=_.transmission>0,j=ne&&!!_.anisotropyMap,ot=ft&&!!_.clearcoatMap,pt=ft&&!!_.clearcoatNormalMap,_t=ft&&!!_.clearcoatRoughnessMap,J=I&&!!_.iridescenceMap,tt=I&&!!_.iridescenceThicknessMap,It=T&&!!_.sheenColorMap,Nt=T&&!!_.sheenRoughnessMap,yt=!!_.specularMap,gt=!!_.specularColorMap,oe=!!_.specularIntensityMap,de=W&&!!_.transmissionMap,Ae=W&&!!_.thicknessMap,O=!!_.gradientMap,xt=!!_.alphaMap,Q=_.alphaTest>0,Dt=!!_.alphaHash,Mt=!!_.extensions,ht=Ai;_.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Gt={shaderID:dt,shaderType:_.type,shaderName:_.name,vertexShader:Me,fragmentShader:re,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Kt,batchingColor:Kt&&N._colorsTexture!==null,instancing:jt,instancingColor:jt&&N.instanceColor!==null,instancingMorph:jt&&N.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:we,matcap:te,envMap:st,envMapMode:st&&rt.mapping,envMapCubeUVHeight:ct,aoMap:ut,lightMap:at,bumpMap:At,normalMap:bt,displacementMap:ee,emissiveMap:F,normalMapObjectSpace:bt&&_.normalMapType===Np,normalMapTangentSpace:bt&&_.normalMapType===rl,packedNormalMap:bt&&_.normalMapType===rl&&b2(_.normalMap.format),metalnessMap:ae,roughnessMap:zt,anisotropy:ne,anisotropyMap:j,clearcoat:ft,clearcoatMap:ot,clearcoatNormalMap:pt,clearcoatRoughnessMap:_t,dispersion:Pe,iridescence:I,iridescenceMap:J,iridescenceThicknessMap:tt,sheen:T,sheenColorMap:It,sheenRoughnessMap:Nt,specularMap:yt,specularColorMap:gt,specularIntensityMap:oe,transmission:W,transmissionMap:de,thicknessMap:Ae,gradientMap:O,opaque:_.transparent===!1&&_.blending===us&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:Q,alphaHash:Dt,combine:_.combine,mapUv:we&&x(_.map.channel),aoMapUv:ut&&x(_.aoMap.channel),lightMapUv:at&&x(_.lightMap.channel),bumpMapUv:At&&x(_.bumpMap.channel),normalMapUv:bt&&x(_.normalMap.channel),displacementMapUv:ee&&x(_.displacementMap.channel),emissiveMapUv:F&&x(_.emissiveMap.channel),metalnessMapUv:ae&&x(_.metalnessMap.channel),roughnessMapUv:zt&&x(_.roughnessMap.channel),anisotropyMapUv:j&&x(_.anisotropyMap.channel),clearcoatMapUv:ot&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(_.sheenRoughnessMap.channel),specularMapUv:yt&&x(_.specularMap.channel),specularColorMapUv:gt&&x(_.specularColorMap.channel),specularIntensityMapUv:oe&&x(_.specularIntensityMap.channel),transmissionMapUv:de&&x(_.transmissionMap.channel),thicknessMapUv:Ae&&x(_.thicknessMap.channel),alphaMapUv:xt&&x(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(bt||ne),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(we||xt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Vt,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Jt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:we&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Ee,decodeVideoTextureEmissive:F&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&_.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}h(v,"getParameters");function g(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)A.push(P),A.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(A,_),y(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}h(g,"getProgramCacheKey");function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}h(m,"getProgramCacheKeyParameters");function y(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}h(y,"getProgramCacheKeyBooleans");function b(_){let A=p[_.type],P;if(A){let L=Gi[A];P=_s.clone(L.uniforms)}else P=_.uniforms;return P}h(b,"getUniforms");function w(_,A){let P=u.get(A);return P!==void 0?++P.usedTimes:(P=new y2(i,A,_,s),c.push(P),u.set(A,P)),P}h(w,"acquireProgram");function S(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}h(S,"releaseProgram");function M(_){o.remove(_)}h(M,"releaseShaderCache");function C(){o.dispose()}return h(C,"dispose"),{getParameters:v,getProgramCacheKey:g,getUniforms:b,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:C}}h(S2,"WebGLPrograms");function w2(){let i=new WeakMap;function t(a){return i.has(a)}h(t,"has");function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}h(e,"get");function n(a){i.delete(a)}h(n,"remove");function s(a,o,l){i.get(a)[o]=l}h(s,"update");function r(){i=new WeakMap}return h(r,"dispose"),{has:t,get:e,remove:n,update:s,dispose:r}}h(w2,"WebGLProperties");function T2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}h(T2,"painterSortStable");function xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}h(xm,"reversePainterSortStable");function _m(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}h(r,"init");function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}h(a,"materialVariant");function o(d,p,x,v,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=x,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}h(o,"getNextRenderItem");function l(d,p,x,v,g,m){let y=o(d,p,x,v,g,m);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):e.push(y)}h(l,"push");function c(d,p,x,v,g,m){let y=o(d,p,x,v,g,m);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}h(c,"unshift");function u(d,p){e.length>1&&e.sort(d||T2),n.length>1&&n.sort(p||xm),s.length>1&&s.sort(p||xm)}h(u,"sort");function f(){for(let d=t,p=i.length;d<p;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return h(f,"finish"),{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}h(_m,"WebGLRenderList");function A2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _m,i.set(n,[a])):s>=r.length?(a=new _m,r.push(a)):a=r[s],a}h(t,"get");function e(){i=new WeakMap}return h(e,"dispose"),{get:t,dispose:e}}h(A2,"WebGLRenderLists");function E2(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new it};break;case"SpotLight":e={position:new U,direction:new U,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e},"get")}}h(E2,"UniformsCache");function C2(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e},"get")}}h(C2,"ShadowUniformsCache");var R2=0;function P2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}h(P2,"shadowCastingAndTexturingLightsFirst");function I2(i){let t=new E2,e=C2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Ot,a=new Ot;function o(c){let u=0,f=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,x=0,v=0,g=0,m=0,y=0,b=0,w=0,S=0,M=0,C=0;c.sort(P2);for(let A=0,P=c.length;A<P;A++){let L=c[A],N=L.color,G=L.intensity,k=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===js?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*G,f+=N.g*G,d+=N.b*G;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],G);C++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,rt=e.get(L);rt.shadowIntensity=X.intensity,rt.shadowBias=X.bias,rt.shadowNormalBias=X.normalBias,rt.shadowRadius=X.radius,rt.shadowMapSize=X.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=z,p++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(N).multiplyScalar(G),z.distance=k,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[v]=z;let X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[v]=X.matrix,L.castShadow){let rt=e.get(L);rt.shadowIntensity=X.intensity,rt.shadowBias=X.bias,rt.shadowNormalBias=X.normalBias,rt.shadowRadius=X.radius,rt.shadowMapSize=X.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=B,w++}v++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(N).multiplyScalar(G),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=z,g++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let X=L.shadow,rt=e.get(L);rt.shadowIntensity=X.intensity,rt.shadowBias=X.bias,rt.shadowNormalBias=X.normalBias,rt.shadowRadius=X.radius,rt.shadowMapSize=X.mapSize,rt.shadowCameraNear=X.camera.near,rt.shadowCameraFar=X.camera.far,n.pointShadow[x]=rt,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=L.shadow.matrix,b++}n.point[x]=z,x++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(G),z.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[m]=z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let _=n.hash;(_.directionalLength!==p||_.pointLength!==x||_.spotLength!==v||_.rectAreaLength!==g||_.hemiLength!==m||_.numDirectionalShadows!==y||_.numPointShadows!==b||_.numSpotShadows!==w||_.numSpotMaps!==S||_.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=w+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,_.directionalLength=p,_.pointLength=x,_.spotLength=v,_.rectAreaLength=g,_.hemiLength=m,_.numDirectionalShadows=y,_.numPointShadows=b,_.numSpotShadows=w,_.numSpotMaps=S,_.numLightProbes=C,n.version=R2++)}h(o,"setup");function l(c,u){let f=0,d=0,p=0,x=0,v=0,g=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let b=c[m];if(b.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(b.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=n.hemi[v];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),v++}}}return h(l,"setupView"),{setup:o,setupView:l,state:n}}h(I2,"WebGLLights");function vm(i){let t=new I2(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}h(r,"init");function a(d){e.push(d)}h(a,"pushLight");function o(d){n.push(d)}h(o,"pushShadow");function l(d){s.push(d)}h(l,"pushLightProbeGrid");function c(){t.setup(e)}h(c,"setupLights");function u(d){t.setupView(e,d)}h(u,"setupLightsView");let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}h(vm,"WebGLRenderState");function L2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vm(i),t.set(s,[o])):r>=a.length?(o=new vm(i),a.push(o)):o=a[r],o}h(e,"get");function n(){t=new WeakMap}return h(n,"dispose"),{get:e,dispose:n}}h(L2,"WebGLRenderStates");var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,N2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],F2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ym=new Ot,ll=new U,id=new U;function B2(i,t,e){let n=new ma,s=new et,r=new et,a=new Be,o=new $c,l=new Jc,c={},u=e.maxTextureSize,f={[bi]:An,[An]:bi,[Le]:Le},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:D2,fragmentShader:U2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ue;x.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Wt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let m=this.type;this.render=function(M,C,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===up&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Rr);let A=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=m!==this.type;G&&C.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(B=>B.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,B=M.length;k<B;k++){let z=M[k],X=z.shadow;if(X===void 0){Ht("WebGLShadowMap:",z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let rt=X.getFrameExtents();s.multiply(rt),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,X.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=ct,X.map===null||G===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ba){if(z.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new rn(s.x,s.y,{format:js,type:Ke,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),X.map.texture.name=z.name+".shadowMap",X.map.depthTexture=new ds(s.x,s.y,Cn),X.map.depthTexture.name=z.name+".shadowMapDepth",X.map.depthTexture.format=zi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Mn,X.map.depthTexture.magFilter=Mn}else z.isPointLight?(X.map=new tu(s.x),X.map.depthTexture=new Hc(s.x,Ei)):(X.map=new rn(s.x,s.y),X.map.depthTexture=new ds(s.x,s.y,Ei)),X.map.depthTexture.name=z.name+".shadowMap",X.map.depthTexture.format=zi,this.type===Rr?(X.map.depthTexture.compareFunction=ct?Kh:Jh,X.map.depthTexture.minFilter=Ge,X.map.depthTexture.magFilter=Ge):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Mn,X.map.depthTexture.magFilter=Mn);X.camera.updateProjectionMatrix()}let dt=X.map.isWebGLCubeRenderTarget?6:1;for(let Pt=0;Pt<dt;Pt++){if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(X.map),i.clear());let Lt=X.getViewport(Pt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),N.viewport(a)}if(z.isPointLight){let Lt=X.camera,Jt=X.matrix,Me=z.distance||Lt.far;Me!==Lt.far&&(Lt.far=Me,Lt.updateProjectionMatrix()),ll.setFromMatrixPosition(z.matrixWorld),Lt.position.copy(ll),id.copy(Lt.position),id.add(N2[Pt]),Lt.up.copy(F2[Pt]),Lt.lookAt(id),Lt.updateMatrixWorld(),Jt.makeTranslation(-ll.x,-ll.y,-ll.z),ym.multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ym,Lt.coordinateSystem,Lt.reversedDepth)}else X.updateMatrices(z);n=X.getFrustum(),w(C,_,X.camera,z,this.type)}X.isPointLightShadow!==!0&&this.type===ba&&y(X,_),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,P,L)};function y(M,C){let _=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new rn(s.x,s.y,{format:js,type:Ke})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,_,d,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,_,p,v,null)}h(y,"VSMPass");function b(M,C,_,A){let P=null,L=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)P=L;else if(P=_.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=P.uuid,G=C.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let B=k[G];B===void 0&&(B=P.clone(),k[G]=B,C.addEventListener("dispose",S)),P=B}if(P.visible=C.visible,P.wireframe=C.wireframe,A===ba?P.side=C.shadowSide!==null?C.shadowSide:C.side:P.side=C.shadowSide!==null?C.shadowSide:f[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=_}return P}h(b,"getDepthMaterial");function w(M,C,_,A,P){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===ba)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let G=t.update(M),k=M.material;if(Array.isArray(k)){let B=G.groups;for(let z=0,X=B.length;z<X;z++){let rt=B[z],ct=k[rt.materialIndex];if(ct&&ct.visible){let dt=b(M,ct,A,P);M.onBeforeShadow(i,M,C,_,G,dt,rt),i.renderBufferDirect(_,null,G,dt,M,rt),M.onAfterShadow(i,M,C,_,G,dt,rt)}}}else if(k.visible){let B=b(M,k,A,P);M.onBeforeShadow(i,M,C,_,G,B,null),i.renderBufferDirect(_,null,G,B,M,null),M.onAfterShadow(i,M,C,_,G,B,null)}}let N=M.children;for(let G=0,k=N.length;G<k;G++)w(N[G],C,_,A,P)}h(w,"renderObject");function S(M){M.target.removeEventListener("dispose",S);for(let _ in c){let A=c[_],P=M.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}h(S,"onMaterialDispose")}h(B2,"WebGLShadowMap");function O2(i,t){function e(){let O=!1,xt=new Be,Q=null,Dt=new Be(0,0,0,0);return{setMask:h(function(Mt){Q!==Mt&&!O&&(i.colorMask(Mt,Mt,Mt,Mt),Q=Mt)},"setMask"),setLocked:h(function(Mt){O=Mt},"setLocked"),setClear:h(function(Mt,ht,Gt,ce,en){en===!0&&(Mt*=ce,ht*=ce,Gt*=ce),xt.set(Mt,ht,Gt,ce),Dt.equals(xt)===!1&&(i.clearColor(Mt,ht,Gt,ce),Dt.copy(xt))},"setClear"),reset:h(function(){O=!1,Q=null,Dt.set(-1,0,0,0)},"reset")}}h(e,"ColorBuffer");function n(){let O=!1,xt=!1,Q=null,Dt=null,Mt=null;return{setReversed:h(function(ht){if(xt!==ht){let Gt=t.get("EXT_clip_control");ht?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),xt=ht;let ce=Mt;Mt=null,this.setClear(ce)}},"setReversed"),getReversed:h(function(){return xt},"getReversed"),setTest:h(function(ht){ht?mt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},"setTest"),setMask:h(function(ht){Q!==ht&&!O&&(i.depthMask(ht),Q=ht)},"setMask"),setFunc:h(function(ht){if(xt&&(ht=Xp[ht]),Dt!==ht){switch(ht){case wc:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=ht}},"setFunc"),setLocked:h(function(ht){O=ht},"setLocked"),setClear:h(function(ht){Mt!==ht&&(Mt=ht,xt&&(ht=1-ht),i.clearDepth(ht))},"setClear"),reset:h(function(){O=!1,Q=null,Dt=null,Mt=null,xt=!1},"reset")}}h(n,"DepthBuffer");function s(){let O=!1,xt=null,Q=null,Dt=null,Mt=null,ht=null,Gt=null,ce=null,en=null;return{setTest:h(function(Ue){O||(Ue?mt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},"setTest"),setMask:h(function(Ue){xt!==Ue&&!O&&(i.stencilMask(Ue),xt=Ue)},"setMask"),setFunc:h(function(Ue,es,Di){(Q!==Ue||Dt!==es||Mt!==Di)&&(i.stencilFunc(Ue,es,Di),Q=Ue,Dt=es,Mt=Di)},"setFunc"),setOp:h(function(Ue,es,Di){(ht!==Ue||Gt!==es||ce!==Di)&&(i.stencilOp(Ue,es,Di),ht=Ue,Gt=es,ce=Di)},"setOp"),setLocked:h(function(Ue){O=Ue},"setLocked"),setClear:h(function(Ue){en!==Ue&&(i.clearStencil(Ue),en=Ue)},"setClear"),reset:h(function(){O=!1,xt=null,Q=null,Dt=null,Mt=null,ht=null,Gt=null,ce=null,en=null},"reset")}}h(s,"StencilBuffer");let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},d={},p=new WeakMap,x=[],v=null,g=!1,m=null,y=null,b=null,w=null,S=null,M=null,C=null,_=new it(0,0,0),A=0,P=!1,L=null,N=null,G=null,k=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,rt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),X=rt>=1):ct.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),X=rt>=2);let dt=null,Pt={},Lt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),Me=new Be().fromArray(Lt),re=new Be().fromArray(Jt);function nt(O,xt,Q,Dt){let Mt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(O,ht),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Q;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(xt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return ht}h(nt,"createTexture");let wt={};wt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(vr),At(!1),bt(Ff),mt(i.CULL_FACE),ut(fi);function mt(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}h(mt,"enable");function Vt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}h(Vt,"disable");function jt(O,xt){return d[O]!==xt?(i.bindFramebuffer(O,xt),d[O]=xt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xt),!0):!1}h(jt,"bindFramebuffer");function Kt(O,xt){let Q=x,Dt=!1;if(O){Q=p.get(xt),Q===void 0&&(Q=[],p.set(xt,Q));let Mt=O.textures;if(Q.length!==Mt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Gt=Mt.length;ht<Gt;ht++)Q[ht]=i.COLOR_ATTACHMENT0+ht;Q.length=Mt.length,Dt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Q)}h(Kt,"drawBuffers");function we(O){return v!==O?(i.useProgram(O),v=O,!0):!1}h(we,"useProgram");let te={[Os]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[pp]:i.FUNC_REVERSE_SUBTRACT};te[mp]=i.MIN,te[gp]=i.MAX;let st={[xp]:i.ZERO,[_p]:i.ONE,[vp]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[Sp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[bp]:i.ONE_MINUS_DST_ALPHA,[Ap]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Cp]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(O,xt,Q,Dt,Mt,ht,Gt,ce,en,Ue){if(O===fi){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),O!==fp){if(O!==m||Ue!==P){if((y!==Os||S!==Os)&&(i.blendEquation(i.FUNC_ADD),y=Os,S=Os),Ue)switch(O){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case Bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Of:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",O);break}else switch(O){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bf:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Of:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",O);break}b=null,w=null,M=null,C=null,_.set(0,0,0),A=0,m=O,P=Ue}return}Mt=Mt||xt,ht=ht||Q,Gt=Gt||Dt,(xt!==y||Mt!==S)&&(i.blendEquationSeparate(te[xt],te[Mt]),y=xt,S=Mt),(Q!==b||Dt!==w||ht!==M||Gt!==C)&&(i.blendFuncSeparate(st[Q],st[Dt],st[ht],st[Gt]),b=Q,w=Dt,M=ht,C=Gt),(ce.equals(_)===!1||en!==A)&&(i.blendColor(ce.r,ce.g,ce.b,en),_.copy(ce),A=en),m=O,P=!1}h(ut,"setBlending");function at(O,xt){O.side===Le?Vt(i.CULL_FACE):mt(i.CULL_FACE);let Q=O.side===An;xt&&(Q=!Q),At(Q),O.blending===us&&O.transparent===!1?ut(fi):ut(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Dt=O.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),F(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}h(at,"setMaterial");function At(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}h(At,"setFlipSided");function bt(O){O!==cp?(mt(i.CULL_FACE),O!==N&&(O===Ff?i.cullFace(i.BACK):O===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),N=O}h(bt,"setCullFace");function ee(O){O!==G&&(X&&i.lineWidth(O),G=O)}h(ee,"setLineWidth");function F(O,xt,Q){O?(mt(i.POLYGON_OFFSET_FILL),(k!==xt||B!==Q)&&(k=xt,B=Q,a.getReversed()&&(xt=-xt),i.polygonOffset(xt,Q))):Vt(i.POLYGON_OFFSET_FILL)}h(F,"setPolygonOffset");function ae(O){O?mt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}h(ae,"setScissorTest");function zt(O){O===void 0&&(O=i.TEXTURE0+z-1),dt!==O&&(i.activeTexture(O),dt=O)}h(zt,"activeTexture");function ne(O,xt,Q){Q===void 0&&(dt===null?Q=i.TEXTURE0+z-1:Q=dt);let Dt=Pt[Q];Dt===void 0&&(Dt={type:void 0,texture:void 0},Pt[Q]=Dt),(Dt.type!==O||Dt.texture!==xt)&&(dt!==Q&&(i.activeTexture(Q),dt=Q),i.bindTexture(O,xt||wt[O]),Dt.type=O,Dt.texture=xt)}h(ne,"bindTexture");function ft(){let O=Pt[dt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}h(ft,"unbindTexture");function Pe(){try{i.compressedTexImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(Pe,"compressedTexImage2D");function I(){try{i.compressedTexImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(I,"compressedTexImage3D");function T(){try{i.texSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(T,"texSubImage2D");function W(){try{i.texSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(W,"texSubImage3D");function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(j,"compressedTexSubImage2D");function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(ot,"compressedTexSubImage3D");function pt(){try{i.texStorage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(pt,"texStorage2D");function _t(){try{i.texStorage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(_t,"texStorage3D");function J(){try{i.texImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(J,"texImage2D");function tt(){try{i.texImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(tt,"texImage3D");function It(O){return f[O]!==void 0?f[O]:i.getParameter(O)}h(It,"getParameter");function Nt(O,xt){f[O]!==xt&&(i.pixelStorei(O,xt),f[O]=xt)}h(Nt,"pixelStorei");function yt(O){Me.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Me.copy(O))}h(yt,"scissor");function gt(O){re.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),re.copy(O))}h(gt,"viewport");function oe(O,xt){let Q=c.get(xt);Q===void 0&&(Q=new WeakMap,c.set(xt,Q));let Dt=Q.get(O);Dt===void 0&&(Dt=i.getUniformBlockIndex(xt,O.name),Q.set(O,Dt))}h(oe,"updateUBOMapping");function de(O,xt){let Dt=c.get(xt).get(O);l.get(xt)!==Dt&&(i.uniformBlockBinding(xt,Dt,O.__bindingPointIndex),l.set(xt,Dt))}h(de,"uniformBlockBinding");function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},dt=null,Pt={},d={},p=new WeakMap,x=[],v=null,g=!1,m=null,y=null,b=null,w=null,S=null,M=null,C=null,_=new it(0,0,0),A=0,P=!1,L=null,N=null,G=null,k=null,B=null,Me.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return h(Ae,"reset"),{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Vt,bindFramebuffer:jt,drawBuffers:Kt,useProgram:we,setBlending:ut,setMaterial:at,setFlipSided:At,setCullFace:bt,setLineWidth:ee,setPolygonOffset:F,setScissorTest:ae,activeTexture:zt,bindTexture:ne,unbindTexture:ft,compressedTexImage2D:Pe,compressedTexImage3D:I,texImage2D:J,texImage3D:tt,pixelStorei:Nt,getParameter:It,updateUBOMapping:oe,uniformBlockBinding:de,texStorage2D:pt,texStorage3D:_t,texSubImage2D:T,texSubImage3D:W,compressedTexSubImage2D:j,compressedTexSubImage3D:ot,scissor:yt,viewport:gt,reset:Ae}}h(O2,"WebGLState");function z2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap,f=new Set,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,T){return x?new OffscreenCanvas(I,T):mo("canvas")}h(v,"createCanvas");function g(I,T,W){let j=1,ot=Pe(I);if((ot.width>W||ot.height>W)&&(j=W/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pt=Math.floor(j*ot.width),_t=Math.floor(j*ot.height);d===void 0&&(d=v(pt,_t));let J=T?v(pt,_t):d;return J.width=pt,J.height=_t,J.getContext("2d").drawImage(I,0,0,pt,_t),Ht("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+pt+"x"+_t+")."),J}else return"data"in I&&Ht("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}h(g,"resizeImage");function m(I){return I.generateMipmaps}h(m,"textureNeedsGenerateMipmaps");function y(I){i.generateMipmap(I)}h(y,"generateMipmap");function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}h(b,"getTargetType");function w(I,T,W,j,ot,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;j&&(_t=t.get("EXT_texture_norm16"),_t||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&_t&&(J=_t.R16_EXT),W===i.SHORT&&_t&&(J=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),T===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&_t&&(J=_t.RG16_EXT),W===i.SHORT&&_t&&(J=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&_t&&(J=_t.RGB16_EXT),W===i.SHORT&&_t&&(J=_t.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let tt=pt?po:ve.getTransfer(ot);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_t&&(J=_t.RGBA16_EXT),W===i.SHORT&&_t&&(J=_t.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}h(w,"getInternalFormat");function S(I,T){let W;return I?T===null||T===Ei||T===Ta?W=i.DEPTH24_STENCIL8:T===Cn?W=i.DEPTH32F_STENCIL8:T===wa&&(W=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===Ta?W=i.DEPTH_COMPONENT24:T===Cn?W=i.DEPTH_COMPONENT32F:T===wa&&(W=i.DEPTH_COMPONENT16),W}h(S,"getInternalDepthFormat");function M(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Ge?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}h(M,"getMipLevels");function C(I){let T=I.target;T.removeEventListener("dispose",C),A(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}h(C,"onTextureDispose");function _(I){let T=I.target;T.removeEventListener("dispose",_),L(T)}h(_,"onRenderTargetDispose");function A(I){let T=n.get(I);if(T.__webglInit===void 0)return;let W=I.source,j=p.get(W);if(j){let ot=j[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&P(I),Object.keys(j).length===0&&p.delete(W)}n.remove(I)}h(A,"deallocateTexture");function P(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let W=I.source,j=p.get(W);delete j[T.__cacheKey],a.memory.textures--}h(P,"deleteTexture");function L(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let ot=0;ot<T.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=I.textures;for(let j=0,ot=W.length;j<ot;j++){let pt=n.get(W[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(W[j])}n.remove(I)}h(L,"deallocateRenderTarget");let N=0;function G(){N=0}h(G,"resetTextureUnits");function k(){return N}h(k,"getTextureUnits");function B(I){N=I}h(B,"setTextureUnits");function z(){let I=N;return I>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}h(z,"allocateTextureUnit");function X(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}h(X,"getTextureCacheKey");function rt(I,T){let W=n.get(I);if(I.isVideoTexture&&ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let j=I.image;if(j===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(W,I,T);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}h(rt,"setTexture2D");function ct(I,T){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Vt(W,I,T);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}h(ct,"setTexture2DArray");function dt(I,T){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Vt(W,I,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}h(dt,"setTexture3D");function Pt(I,T){let W=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&W.__version!==I.version){jt(W,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}h(Pt,"setTextureCube");let Lt={[zs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Ic]:i.MIRRORED_REPEAT},Jt={[Mn]:i.NEAREST,[Dp]:i.NEAREST_MIPMAP_NEAREST,[Qo]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Me={[Fp]:i.NEVER,[Vp]:i.ALWAYS,[Bp]:i.LESS,[Jh]:i.LEQUAL,[Op]:i.EQUAL,[Kh]:i.GEQUAL,[zp]:i.GREATER,[kp]:i.NOTEQUAL};function re(I,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ge||T.magFilter===fh||T.magFilter===Qo||T.magFilter===ti||T.minFilter===Ge||T.minFilter===fh||T.minFilter===Qo||T.minFilter===ti)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Jt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Jt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Me[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==Qo&&T.minFilter!==ti||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}h(re,"setTextureParameters");function nt(I,T){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C));let j=T.source,ot=p.get(j);ot===void 0&&(ot={},p.set(j,ot));let pt=X(T);if(pt!==I.__cacheKey){ot[pt]===void 0&&(ot[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[pt].usedTimes++;let _t=ot[I.__cacheKey];_t!==void 0&&(ot[I.__cacheKey].usedTimes--,_t.usedTimes===0&&P(T)),I.__cacheKey=pt,I.__webglTexture=ot[pt].texture}return W}h(nt,"initTexture");function wt(I,T,W){return Math.floor(Math.floor(I/W)/T)}h(wt,"getRow");function mt(I,T,W,j){let pt=I.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,j,T.data);else{pt.sort((Nt,yt)=>Nt.start-yt.start);let _t=0;for(let Nt=1;Nt<pt.length;Nt++){let yt=pt[_t],gt=pt[Nt],oe=yt.start+yt.count,de=wt(gt.start,T.width,4),Ae=wt(yt.start,T.width,4);gt.start<=oe+1&&de===Ae&&wt(gt.start+gt.count-1,T.width,4)===de?yt.count=Math.max(yt.count,gt.start+gt.count-yt.start):(++_t,pt[_t]=gt)}pt.length=_t+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Nt=0,yt=pt.length;Nt<yt;Nt++){let gt=pt[Nt],oe=Math.floor(gt.start/4),de=Math.ceil(gt.count/4),Ae=oe%T.width,O=Math.floor(oe/T.width),xt=de,Q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),e.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Ae,O,xt,Q,W,j,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}h(mt,"updateTexture");function Vt(I,T,W){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);let ot=nt(I,T),pt=T.source;e.bindTexture(j,I.__webglTexture,i.TEXTURE0+W);let _t=n.get(pt);if(pt.version!==_t.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Q=ve.getPrimaries(ve.workingColorSpace),Dt=T.colorSpace===xs?null:ve.getPrimaries(T.colorSpace),Mt=T.colorSpace===xs||Q===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=g(T.image,!1,s.maxTextureSize);tt=ft(T,tt);let It=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),yt=w(T.internalFormat,It,Nt,T.normalized,T.colorSpace,T.isVideoTexture);re(j,T);let gt,oe=T.mipmaps,de=T.isVideoTexture!==!0,Ae=_t.__version===void 0||ot===!0,O=pt.dataReady,xt=M(T,tt);if(T.isDepthTexture)yt=S(T.format===Qs,T.type),Ae&&(de?e.texStorage2D(i.TEXTURE_2D,1,yt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,yt,tt.width,tt.height,0,It,Nt,null));else if(T.isDataTexture)if(oe.length>0){de&&Ae&&e.texStorage2D(i.TEXTURE_2D,xt,yt,oe[0].width,oe[0].height);for(let Q=0,Dt=oe.length;Q<Dt;Q++)gt=oe[Q],de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,gt.width,gt.height,It,Nt,gt.data):e.texImage2D(i.TEXTURE_2D,Q,yt,gt.width,gt.height,0,It,Nt,gt.data);T.generateMipmaps=!1}else de?(Ae&&e.texStorage2D(i.TEXTURE_2D,xt,yt,tt.width,tt.height),O&&mt(T,tt,It,Nt)):e.texImage2D(i.TEXTURE_2D,0,yt,tt.width,tt.height,0,It,Nt,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,yt,oe[0].width,oe[0].height,tt.depth);for(let Q=0,Dt=oe.length;Q<Dt;Q++)if(gt=oe[Q],T.format!==ei)if(It!==null)if(de){if(O)if(T.layerUpdates.size>0){let Mt=Kf(gt.width,gt.height,T.format,T.type);for(let ht of T.layerUpdates){let Gt=gt.data.subarray(ht*Mt/gt.data.BYTES_PER_ELEMENT,(ht+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ht,gt.width,gt.height,1,It,Gt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,gt.width,gt.height,tt.depth,It,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,yt,gt.width,gt.height,tt.depth,0,gt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,gt.width,gt.height,tt.depth,It,Nt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,yt,gt.width,gt.height,tt.depth,0,It,Nt,gt.data)}else{de&&Ae&&e.texStorage2D(i.TEXTURE_2D,xt,yt,oe[0].width,oe[0].height);for(let Q=0,Dt=oe.length;Q<Dt;Q++)gt=oe[Q],T.format!==ei?It!==null?de?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,gt.width,gt.height,It,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,yt,gt.width,gt.height,0,gt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,gt.width,gt.height,It,Nt,gt.data):e.texImage2D(i.TEXTURE_2D,Q,yt,gt.width,gt.height,0,It,Nt,gt.data)}else if(T.isDataArrayTexture)if(de){if(Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,yt,tt.width,tt.height,tt.depth),O)if(T.layerUpdates.size>0){let Q=Kf(tt.width,tt.height,T.format,T.type);for(let Dt of T.layerUpdates){let Mt=tt.data.subarray(Dt*Q/tt.data.BYTES_PER_ELEMENT,(Dt+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,tt.width,tt.height,1,It,Nt,Mt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,It,Nt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,tt.width,tt.height,tt.depth,0,It,Nt,tt.data);else if(T.isData3DTexture)de?(Ae&&e.texStorage3D(i.TEXTURE_3D,xt,yt,tt.width,tt.height,tt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,It,Nt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,tt.width,tt.height,tt.depth,0,It,Nt,tt.data);else if(T.isFramebufferTexture){if(Ae)if(de)e.texStorage2D(i.TEXTURE_2D,xt,yt,tt.width,tt.height);else{let Q=tt.width,Dt=tt.height;for(let Mt=0;Mt<xt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,yt,Q,Dt,0,It,Nt,null),Q>>=1,Dt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),tt.parentNode!==Q){Q.appendChild(tt),f.add(T),Q.onpaint=ce=>{let en=ce.changedElements;for(let Ue of f)en.includes(Ue.image)&&(Ue.needsUpdate=!0)},Q.requestPaint();return}let Dt=0,Mt=i.RGBA,ht=i.RGBA,Gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Dt,Mt,ht,Gt,tt),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&Ae){let Q=Pe(oe[0]);e.texStorage2D(i.TEXTURE_2D,xt,yt,Q.width,Q.height)}for(let Q=0,Dt=oe.length;Q<Dt;Q++)gt=oe[Q],de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It,Nt,gt):e.texImage2D(i.TEXTURE_2D,Q,yt,It,Nt,gt);T.generateMipmaps=!1}else if(de){if(Ae){let Q=Pe(tt);e.texStorage2D(i.TEXTURE_2D,xt,yt,Q.width,Q.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Nt,tt)}else e.texImage2D(i.TEXTURE_2D,0,yt,It,Nt,tt);m(T)&&y(j),_t.__version=pt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}h(Vt,"uploadTexture");function jt(I,T,W){if(T.image.length!==6)return;let j=nt(I,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let pt=n.get(ot);if(ot.version!==pt.__version||j===!0){e.activeTexture(i.TEXTURE0+W);let _t=ve.getPrimaries(ve.workingColorSpace),J=T.colorSpace===xs?null:ve.getPrimaries(T.colorSpace),tt=T.colorSpace===xs||_t===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let It=T.isCompressedTexture||T.image[0].isCompressedTexture,Nt=T.image[0]&&T.image[0].isDataTexture,yt=[];for(let ht=0;ht<6;ht++)!It&&!Nt?yt[ht]=g(T.image[ht],!0,s.maxCubemapSize):yt[ht]=Nt?T.image[ht].image:T.image[ht],yt[ht]=ft(T,yt[ht]);let gt=yt[0],oe=r.convert(T.format,T.colorSpace),de=r.convert(T.type),Ae=w(T.internalFormat,oe,de,T.normalized,T.colorSpace),O=T.isVideoTexture!==!0,xt=pt.__version===void 0||j===!0,Q=ot.dataReady,Dt=M(T,gt);re(i.TEXTURE_CUBE_MAP,T);let Mt;if(It){O&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ae,gt.width,gt.height);for(let ht=0;ht<6;ht++){Mt=yt[ht].mipmaps;for(let Gt=0;Gt<Mt.length;Gt++){let ce=Mt[Gt];T.format!==ei?oe!==null?O?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,0,0,ce.width,ce.height,oe,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,Ae,ce.width,ce.height,0,ce.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,0,0,ce.width,ce.height,oe,de,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,Ae,ce.width,ce.height,0,oe,de,ce.data)}}}else{if(Mt=T.mipmaps,O&&xt){Mt.length>0&&Dt++;let ht=Pe(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ae,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Nt){O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,yt[ht].width,yt[ht].height,oe,de,yt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ae,yt[ht].width,yt[ht].height,0,oe,de,yt[ht].data);for(let Gt=0;Gt<Mt.length;Gt++){let en=Mt[Gt].image[ht].image;O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,0,0,en.width,en.height,oe,de,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,Ae,en.width,en.height,0,oe,de,en.data)}}else{O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,oe,de,yt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ae,oe,de,yt[ht]);for(let Gt=0;Gt<Mt.length;Gt++){let ce=Mt[Gt];O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,0,0,oe,de,ce.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,Ae,oe,de,ce.image[ht])}}}m(T)&&y(i.TEXTURE_CUBE_MAP),pt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}h(jt,"uploadCubeTexture");function Kt(I,T,W,j,ot,pt){let _t=r.convert(W.format,W.colorSpace),J=r.convert(W.type),tt=w(W.internalFormat,_t,J,W.normalized,W.colorSpace),It=n.get(T),Nt=n.get(W);if(Nt.__renderTarget=T,!It.__hasExternalTextures){let yt=Math.max(1,T.width>>pt),gt=Math.max(1,T.height>>pt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,pt,tt,yt,gt,T.depth,0,_t,J,null):e.texImage2D(ot,pt,tt,yt,gt,0,_t,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),zt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ot,Nt.__webglTexture,0,ae(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ot,Nt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}h(Kt,"setupFrameBufferTexture");function we(I,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let j=T.depthTexture,ot=j&&j.isDepthTexture?j.type:null,pt=S(T.stencilBuffer,ot),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(T),pt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(T),pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,I)}else{let j=T.textures;for(let ot=0;ot<j.length;ot++){let pt=j[ot],_t=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),tt=w(pt.internalFormat,_t,J,pt.normalized,pt.colorSpace);zt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(T),tt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}h(we,"setupRenderBufferStorage");function te(I,T,W){let j=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(T.depthTexture);if(ot.__renderTarget=T,(!ot.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j){if(ot.__webglInit===void 0&&(ot.__webglInit=!0,T.depthTexture.addEventListener("dispose",C)),ot.__webglTexture===void 0){ot.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),re(i.TEXTURE_CUBE_MAP,T.depthTexture);let It=r.convert(T.depthTexture.format),Nt=r.convert(T.depthTexture.type),yt;T.depthTexture.format===zi?yt=i.DEPTH_COMPONENT24:T.depthTexture.format===Qs&&(yt=i.DEPTH24_STENCIL8);for(let gt=0;gt<6;gt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,yt,T.width,T.height,0,It,Nt,null)}}else rt(T.depthTexture,0);let pt=ot.__webglTexture,_t=ae(T),J=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,tt=T.depthTexture.format===Qs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===zi)zt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,pt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,pt,0);else if(T.depthTexture.format===Qs)zt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,pt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,pt,0);else throw new Error("Unknown depthTexture format")}h(te,"setupDepthTexture");function st(I){let T=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let ot=h(()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",ot)},"disposeEvent");j.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=j}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let j=0;j<6;j++)te(T.__webglFramebuffer[j],I,j);else{let j=I.texture.mipmaps;j&&j.length>0?te(T.__webglFramebuffer[0],I,0):te(T.__webglFramebuffer,I,0)}else if(W){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),we(T.__webglDepthbuffer[j],I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}}else{let j=I.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),we(T.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}h(st,"setupDepthRenderbuffer");function ut(I,T,W){let j=n.get(I);T!==void 0&&Kt(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&st(I)}h(ut,"rebindTextures");function at(I){let T=I.texture,W=n.get(I),j=n.get(T);I.addEventListener("dispose",_);let ot=I.textures,pt=I.isWebGLCubeRenderTarget===!0,_t=ot.length>1;if(_t||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,a.memory.textures++),pt){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let tt=0;tt<T.mipmaps.length;tt++)W.__webglFramebuffer[J][tt]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_t)for(let J=0,tt=ot.length;J<tt;J++){let It=n.get(ot[J]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&zt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<ot.length;J++){let tt=ot[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let It=r.convert(tt.format,tt.colorSpace),Nt=r.convert(tt.type),yt=w(tt.internalFormat,It,Nt,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),gt=ae(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),we(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),re(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Kt(W.__webglFramebuffer[J][tt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else Kt(W.__webglFramebuffer[J],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(T)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let J=0,tt=ot.length;J<tt;J++){let It=ot[J],Nt=n.get(It),yt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Nt.__webglTexture),re(yt,It),Kt(W.__webglFramebuffer,I,It,i.COLOR_ATTACHMENT0+J,yt,0),m(It)&&y(yt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,j.__webglTexture),re(J,T),T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Kt(W.__webglFramebuffer[tt],I,T,i.COLOR_ATTACHMENT0,J,tt);else Kt(W.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,J,0);m(T)&&y(J),e.unbindTexture()}I.depthBuffer&&st(I)}h(at,"setupRenderTarget");function At(I){let T=I.textures;for(let W=0,j=T.length;W<j;W++){let ot=T[W];if(m(ot)){let pt=b(I),_t=n.get(ot).__webglTexture;e.bindTexture(pt,_t),y(pt),e.unbindTexture()}}}h(At,"updateRenderTargetMipmap");let bt=[],ee=[];function F(I){if(I.samples>0){if(zt(I)===!1){let T=I.textures,W=I.width,j=I.height,ot=i.COLOR_BUFFER_BIT,pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(I),J=T.length>1;if(J)for(let It=0;It<T.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let tt=I.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let It=0;It<T.length;It++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[It]);let Nt=n.get(T[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,ot,i.NEAREST),l===!0&&(bt.length=0,ee.length=0,bt.push(i.COLOR_ATTACHMENT0+It),I.depthBuffer&&I.resolveDepthBuffer===!1&&(bt.push(pt),ee.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let It=0;It<T.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,_t.__webglColorRenderbuffer[It]);let Nt=n.get(T[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}h(F,"updateMultisampleRenderTarget");function ae(I){return Math.min(s.maxSamples,I.samples)}h(ae,"getRenderTargetSamples");function zt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}h(zt,"useMultisampledRTT");function ne(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}h(ne,"updateVideoTexture");function ft(I,T){let W=I.colorSpace,j=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==yr&&W!==xs&&(ve.getTransfer(W)===Ee?(j!==ei||ot!==Xn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",W)),T}h(ft,"verifyColorSpace");function Pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}h(Pe,"getDimensions"),this.allocateTextureUnit=z,this.resetTextureUnits=G,this.getTextureUnits=k,this.setTextureUnits=B,this.setTexture2D=rt,this.setTexture2DArray=ct,this.setTexture3D=dt,this.setTextureCube=Pt,this.rebindTextures=ut,this.setupRenderTarget=at,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=zt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}h(z2,"WebGLTextures");function k2(i,t){function e(n,s=xs){let r,a=ve.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return i.BYTE;if(n===Vf)return i.SHORT;if(n===wa)return i.UNSIGNED_SHORT;if(n===dh)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===Wf)return i.ALPHA;if(n===Xf)return i.RGB;if(n===ei)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===xh)return i.RED_INTEGER;if(n===js)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===vh)return i.RGBA_INTEGER;if(n===jo||n===tl||n===el||n===nl)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===Mh||n===bh||n===Sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===Th||n===Ah||n===Eh||n===Ch||n===il||n===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wh||n===Th)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ah)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eh)return r.COMPRESSED_R11_EAC;if(n===Ch)return r.COMPRESSED_SIGNED_R11_EAC;if(n===il)return r.COMPRESSED_RG11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Nh||n===Fh||n===Bh||n===Oh||n===zh||n===kh||n===Vh||n===Gh||n===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ph)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wh||n===Xh||n===qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wh)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yh||n===Zh||n===sl||n===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return h(e,"convert"),{convert:e}}h(k2,"WebGLUtils");var V2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G2=`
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

}`,ud=class{static{h(this,"WebXRDepthSensing")}constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:V2,fragmentShader:G2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends ki{static{h(this,"WebXRManager")}constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",g=new ud,m={},y=e.getContextAttributes(),b=null,w=null,S=[],M=[],C=new et,_=null,A=new Tn;A.viewport=new Be;let P=new Tn;P.viewport=new Be;let L=[A,P],N=new ch,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let wt=S[nt];return wt===void 0&&(wt=new fa,S[nt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(nt){let wt=S[nt];return wt===void 0&&(wt=new fa,S[nt]=wt),wt.getGripSpace()},this.getHand=function(nt){let wt=S[nt];return wt===void 0&&(wt=new fa,S[nt]=wt),wt.getHandSpace()};function B(nt){let wt=M.indexOf(nt.inputSource);if(wt===-1)return;let mt=S[wt];mt!==void 0&&(mt.update(nt.inputSource,nt.frame,c||a),mt.dispatchEvent({type:nt.type,data:nt.inputSource}))}h(B,"onSessionEvent");function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let nt=0;nt<S.length;nt++){let wt=M[nt];wt!==null&&(M[nt]=null,S[nt].disconnect(wt))}G=null,k=null,g.reset();for(let nt in m)delete m[nt];t.setRenderTarget(b),p=null,d=null,f=null,s=null,w=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}h(z,"onSessionEnd"),this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Vt=null,jt=null;y.depth&&(jt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?Qs:zi,Vt=y.stencil?Ta:Ei);let Kt={colorFormat:e.RGBA8,depthFormat:jt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new rn(d.textureWidth,d.textureHeight,{format:ei,type:Xn,depthTexture:new ds(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new rn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(nt){for(let wt=0;wt<nt.removed.length;wt++){let mt=nt.removed[wt],Vt=M.indexOf(mt);Vt>=0&&(M[Vt]=null,S[Vt].disconnect(mt))}for(let wt=0;wt<nt.added.length;wt++){let mt=nt.added[wt],Vt=M.indexOf(mt);if(Vt===-1){for(let Kt=0;Kt<S.length;Kt++)if(Kt>=M.length){M.push(mt),Vt=Kt;break}else if(M[Kt]===null){M[Kt]=mt,Vt=Kt;break}if(Vt===-1)break}let jt=S[Vt];jt&&jt.connect(mt)}}h(X,"onInputSourcesChange");let rt=new U,ct=new U;function dt(nt,wt,mt){rt.setFromMatrixPosition(wt.matrixWorld),ct.setFromMatrixPosition(mt.matrixWorld);let Vt=rt.distanceTo(ct),jt=wt.projectionMatrix.elements,Kt=mt.projectionMatrix.elements,we=jt[14]/(jt[10]-1),te=jt[14]/(jt[10]+1),st=(jt[9]+1)/jt[5],ut=(jt[9]-1)/jt[5],at=(jt[8]-1)/jt[0],At=(Kt[8]+1)/Kt[0],bt=we*at,ee=we*At,F=Vt/(-at+At),ae=F*-at;if(wt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ae),nt.translateZ(F),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),jt[10]===-1)nt.projectionMatrix.copy(wt.projectionMatrix),nt.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{let zt=we+F,ne=te+F,ft=bt-ae,Pe=ee+(Vt-ae),I=st*te/ne*zt,T=ut*te/ne*zt;nt.projectionMatrix.makePerspective(ft,Pe,I,T,zt,ne),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}h(dt,"setProjectionFromUnion");function Pt(nt,wt){wt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(wt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}h(Pt,"updateCamera"),this.updateCamera=function(nt){if(s===null)return;let wt=nt.near,mt=nt.far;g.texture!==null&&(g.depthNear>0&&(wt=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),N.near=P.near=A.near=wt,N.far=P.far=A.far=mt,(G!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,k=N.far),N.layers.mask=nt.layers.mask|6,A.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Vt=nt.parent,jt=N.cameras;Pt(N,Vt);for(let Kt=0;Kt<jt.length;Kt++)Pt(jt[Kt],Vt);jt.length===2?dt(N,A,P):N.projectionMatrix.copy(A.projectionMatrix),Lt(nt,N,Vt)};function Lt(nt,wt,mt){mt===null?nt.matrix.copy(wt.matrixWorld):(nt.matrix.copy(mt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(wt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(wt.projectionMatrix),nt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Nc*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}h(Lt,"updateUserCamera"),this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(nt){return m[nt]};let Jt=null;function Me(nt,wt){if(u=wt.getViewerPose(c||a),x=wt,u!==null){let mt=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Vt=!1;mt.length!==N.cameras.length&&(N.cameras.length=0,Vt=!0);for(let te=0;te<mt.length;te++){let st=mt[te],ut=null;if(p!==null)ut=p.getViewport(st);else{let At=f.getViewSubImage(d,st);ut=At.viewport,te===0&&(t.setRenderTargetTextures(w,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(w))}let at=L[te];at===void 0&&(at=new Tn,at.layers.enable(te),at.viewport=new Be,L[te]=at),at.matrix.fromArray(st.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(st.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ut.x,ut.y,ut.width,ut.height),te===0&&(N.matrix.copy(at.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Vt===!0&&N.cameras.push(at)}let jt=s.enabledFeatures;if(jt&&jt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let te=f.getDepthInformation(mt[0]);te&&te.isValid&&te.texture&&g.init(te,s.renderState)}if(jt&&jt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let te=0;te<mt.length;te++){let st=mt[te].camera;if(st){let ut=m[st];ut||(ut=new Ao,m[st]=ut);let at=f.getCameraImage(st);ut.sourceTexture=at}}}}for(let mt=0;mt<S.length;mt++){let Vt=M[mt],jt=S[mt];Vt!==null&&jt!==void 0&&jt.update(Vt,wt,c||a)}Jt&&Jt(nt,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),x=null}h(Me,"onAnimationFrame");let re=new Mm;re.setAnimationLoop(Me),this.setAnimationLoop=function(nt){Jt=nt},this.dispose=function(){}}},H2=new Ot,Em=new le;Em.set(-1,0,0,0,1,0,0,0,1);function W2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}h(e,"refreshTransformUniform");function n(g,m){m.color.getRGB(g.fogColor.value,Zf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}h(n,"refreshFogUniforms");function s(g,m,y,b,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}h(s,"refreshMaterialUniforms");function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),b=y.envMap,w=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(H2.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Em),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}h(r,"refreshUniformsCommon");function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}h(a,"refreshUniformsLine");function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}h(o,"refreshUniformsDash");function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}h(l,"refreshUniformsPoints");function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}h(c,"refreshUniformsSprites");function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}h(u,"refreshUniformsPhong");function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}h(f,"refreshUniformsToon");function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}h(d,"refreshUniformsStandard");function p(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}h(p,"refreshUniformsPhysical");function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}h(x,"refreshUniformsMatcap");function v(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return h(v,"refreshUniformsDistance"),{refreshFogUniforms:n,refreshMaterialUniforms:s}}h(W2,"WebGLMaterials");function X2(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let w=b.program;n.uniformBlockBinding(y,w)}h(l,"bind");function c(y,b){let w=s[y.id];w===void 0&&(x(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let M=t.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}h(c,"update");function u(y){let b=f();y.__bindingPointIndex=b;let w=i.createBuffer(),S=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,w),w}h(u,"createBuffer");function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}h(f,"allocateBindingPointIndex");function d(y){let b=s[y.id],w=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,C=w.length;M<C;M++){let _=Array.isArray(w[M])?w[M]:[w[M]];for(let A=0,P=_.length;A<P;A++){let L=_[A];if(p(L,M,A,S)===!0){let N=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],k=0;for(let B=0;B<G.length;B++){let z=G[B],X=v(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+k,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):ArrayBuffer.isView(z)?L.__data.set(new z.constructor(z.buffer,z.byteOffset,L.__data.length)):(z.toArray(L.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}h(d,"updateBufferData");function p(y,b,w,S){let M=y.value,C=b+"_"+w;if(S[C]===void 0)return typeof M=="number"||typeof M=="boolean"?S[C]=M:ArrayBuffer.isView(M)?S[C]=M.slice():S[C]=M.clone(),!0;{let _=S[C];if(typeof M=="number"||typeof M=="boolean"){if(_!==M)return S[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(_.equals(M)===!1)return _.copy(M),!0}}return!1}h(p,"hasUniformChanged");function x(y){let b=y.uniforms,w=0,S=16;for(let C=0,_=b.length;C<_;C++){let A=Array.isArray(b[C])?b[C]:[b[C]];for(let P=0,L=A.length;P<L;P++){let N=A[P],G=Array.isArray(N.value)?N.value:[N.value];for(let k=0,B=G.length;k<B;k++){let z=G[k],X=v(z),rt=w%S,ct=rt%X.boundary,dt=rt+ct;w+=ct,dt!==0&&S-dt<X.storage&&(w+=S-dt),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=X.storage}}}let M=w%S;return M>0&&(w+=S-M),y.__size=w,y.__cache={},this}h(x,"prepareUniformsGroup");function v(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",y),b}h(v,"getUniformSize");function g(y){let b=y.target;b.removeEventListener("dispose",g);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}h(g,"onUniformsGroupsDispose");function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return h(m,"dispose"),{bind:l,update:c,dispose:m}}h(X2,"WebGLUniformsGroups");var q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function Y2(){return Vi===null&&(Vi=new wr(q2,16,16,js,Ke),Vi.name="DFG_LUT",Vi.minFilter=Ge,Vi.magFilter=Ge,Vi.wrapS=oi,Vi.wrapT=oi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}h(Y2,"getDFGLUT");var eu=class{static{h(this,"WebGLRenderer")}constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Xn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=p,g=new Set([vh,_h,xh]),m=new Set([Xn,Ei,wa,Ta,ph,mh]),y=new Uint32Array(4),b=new Int32Array(4),w=new U,S=null,M=null,C=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,N=null;this._outputColorSpace=We;let G=0,k=0,B=null,z=-1,X=null,rt=new Be,ct=new Be,dt=null,Pt=new it(0),Lt=0,Jt=e.width,Me=e.height,re=1,nt=null,wt=null,mt=new Be(0,0,Jt,Me),Vt=new Be(0,0,Jt,Me),jt=!1,Kt=new ma,we=!1,te=!1,st=new Ot,ut=new U,at=new Be,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function ee(){return B===null?re:1}h(ee,"getTargetPixelRatio");let F=n;function ae(R,V){return e.getContext(R,V)}h(ae,"getContext");try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"184"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",ce,!1),F===null){let V="webgl2";if(F=ae(V,R),F===null)throw ae(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Zt("WebGLRenderer: "+R.message),R}let zt,ne,ft,Pe,I,T,W,j,ot,pt,_t,J,tt,It,Nt,yt,gt,oe,de,Ae,O,xt,Q;function Dt(){zt=new ty(F),zt.init(),O=new k2(F,zt),ne=new qv(F,zt,t,O),ft=new O2(F,zt),ne.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Pe=new iy(F),I=new w2,T=new z2(F,zt,ft,I,ne,O,Pe),W=new jv(P),j=new ox(F),xt=new Wv(F,j),ot=new ey(F,j,Pe,xt),pt=new ry(F,ot,j,xt,Pe),oe=new sy(F,ne,T),Nt=new Yv(I),_t=new S2(P,W,zt,ne,xt,Nt),J=new W2(P,I),tt=new A2,It=new L2(zt),gt=new Hv(P,W,ft,pt,x,l),yt=new B2(P,pt,ne),Q=new X2(F,Pe,ne,ft),de=new Xv(F,zt,Pe),Ae=new ny(F,zt,Pe),Pe.programs=_t.programs,P.capabilities=ne,P.extensions=zt,P.properties=I,P.renderLists=tt,P.shadowMap=yt,P.state=ft,P.info=Pe}h(Dt,"initGLContext"),Dt(),v!==Xn&&(A=new oy(v,e.width,e.height,s,r));let Mt=new fd(P,F);this.xr=Mt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(R){R!==void 0&&(re=R,this.setSize(Jt,Me,!1))},this.getSize=function(R){return R.set(Jt,Me)},this.setSize=function(R,V,$=!0){if(Mt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Jt=R,Me=V,e.width=Math.floor(R*re),e.height=Math.floor(V*re),$===!0&&(e.style.width=R+"px",e.style.height=V+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(Jt*re,Me*re).floor()},this.setDrawingBufferSize=function(R,V,$){Jt=R,Me=V,re=$,e.width=Math.floor(R*$),e.height=Math.floor(V*$),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v===Xn){Zt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Ht("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(rt)},this.getViewport=function(R){return R.copy(mt)},this.setViewport=function(R,V,$,Y){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,V,$,Y),ft.viewport(rt.copy(mt).multiplyScalar(re).round())},this.getScissor=function(R){return R.copy(Vt)},this.setScissor=function(R,V,$,Y){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,V,$,Y),ft.scissor(ct.copy(Vt).multiplyScalar(re).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){ft.setScissorTest(jt=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){wt=R},this.getClearColor=function(R){return R.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,$=!0){let Y=0;if(R){let Z=!1;if(B!==null){let Et=B.texture.format;Z=g.has(Et)}if(Z){let Et=B.texture.type,Ft=m.has(Et),Tt=gt.getClearColor(),kt=gt.getClearAlpha(),qt=Tt.r,he=Tt.g,_e=Tt.b;Ft?(y[0]=qt,y[1]=he,y[2]=_e,y[3]=kt,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=qt,b[1]=he,b[2]=_e,b[3]=kt,F.clearBufferiv(F.COLOR,0,b))}else Y|=F.COLOR_BUFFER_BIT}V&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",ce,!1),gt.dispose(),tt.dispose(),It.dispose(),I.dispose(),W.dispose(),pt.dispose(),xt.dispose(),Q.dispose(),_t.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",d0),Mt.removeEventListener("sessionend",p0),fr.stop()};function ht(R){R.preventDefault(),go("WebGLRenderer: Context Lost."),L=!0}h(ht,"onContextLost");function Gt(){go("WebGLRenderer: Context Restored."),L=!1;let R=Pe.autoReset,V=yt.enabled,$=yt.autoUpdate,Y=yt.needsUpdate,Z=yt.type;Dt(),Pe.autoReset=R,yt.enabled=V,yt.autoUpdate=$,yt.needsUpdate=Y,yt.type=Z}h(Gt,"onContextRestore");function ce(R){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}h(ce,"onContextCreationError");function en(R){let V=R.target;V.removeEventListener("dispose",en),Ue(V)}h(en,"onMaterialDispose");function Ue(R){es(R),I.remove(R)}h(Ue,"deallocateMaterial");function es(R){let V=I.get(R).programs;V!==void 0&&(V.forEach(function($){_t.releaseProgram($)}),R.isShaderMaterial&&_t.releaseShaderCache(R))}h(es,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(R,V,$,Y,Z,Et){V===null&&(V=At);let Ft=Z.isMesh&&Z.matrixWorld.determinant()<0,Tt=Vg(R,V,$,Y,Z);ft.setMaterial(Y,Ft);let kt=$.index,qt=1;if(Y.wireframe===!0){if(kt=ot.getWireframeAttribute($),kt===void 0)return;qt=2}let he=$.drawRange,_e=$.attributes.position,Yt=he.start*qt,Ne=(he.start+he.count)*qt;Et!==null&&(Yt=Math.max(Yt,Et.start*qt),Ne=Math.min(Ne,(Et.start+Et.count)*qt)),kt!==null?(Yt=Math.max(Yt,0),Ne=Math.min(Ne,kt.count)):_e!=null&&(Yt=Math.max(Yt,0),Ne=Math.min(Ne,_e.count));let nn=Ne-Yt;if(nn<0||nn===1/0)return;xt.setup(Z,Y,Tt,$,kt);let Qe,ke=de;if(kt!==null&&(Qe=j.get(kt),ke=Ae,ke.setIndex(Qe)),Z.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*ee()),ke.setMode(F.LINES)):ke.setMode(F.TRIANGLES);else if(Z.isLine){let In=Y.linewidth;In===void 0&&(In=1),ft.setLineWidth(In*ee()),Z.isLineSegments?ke.setMode(F.LINES):Z.isLineLoop?ke.setMode(F.LINE_LOOP):ke.setMode(F.LINE_STRIP)}else Z.isPoints?ke.setMode(F.POINTS):Z.isSprite&&ke.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))ke.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let In=Z._multiDrawStarts,Ut=Z._multiDrawCounts,Yn=Z._multiDrawCount,Te=kt?j.get(kt).bytesPerElement:1,ri=I.get(Y).currentProgram.getUniforms();for(let Ui=0;Ui<Yn;Ui++)ri.setValue(F,"_gl_DrawID",Ui),ke.render(In[Ui]/Te,Ut[Ui])}else if(Z.isInstancedMesh)ke.renderInstances(Yt,nn,Z.count);else if($.isInstancedBufferGeometry){let In=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ut=Math.min($.instanceCount,In);ke.renderInstances(Yt,nn,Ut)}else ke.render(Yt,nn)};function Di(R,V,$){R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,Hl(R,V,$),R.side=bi,R.needsUpdate=!0,Hl(R,V,$),R.side=Le):Hl(R,V,$)}h(Di,"prepareMaterial"),this.compile=function(R,V,$=null){$===null&&($=R),M=It.get($),M.init(V),_.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights();let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let Tt=Et[Ft];Di(Tt,$,Z),Y.add(Tt)}else Di(Et,$,Z),Y.add(Et)}),M=_.pop(),Y},this.compileAsync=function(R,V,$=null){let Y=this.compile(R,V,$);return new Promise(Z=>{function Et(){if(Y.forEach(function(Ft){I.get(Ft).currentProgram.isReady()&&Y.delete(Ft)}),Y.size===0){Z(R);return}setTimeout(Et,10)}h(Et,"checkMaterialsReady"),zt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ku=null;function zg(R){ku&&ku(R)}h(zg,"onAnimationFrame");function d0(){fr.stop()}h(d0,"onXRSessionStart");function p0(){fr.start()}h(p0,"onXRSessionEnd");let fr=new Mm;fr.setAnimationLoop(zg),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(R){ku=R,Mt.setAnimationLoop(R),R===null?fr.stop():fr.start()},Mt.addEventListener("sessionstart",d0),Mt.addEventListener("sessionend",p0),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(R,V);let $=Mt.enabled===!0&&Mt.isPresenting===!0,Y=A!==null&&(B===null||$)&&A.begin(P,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(V),V=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,V,B),M=It.get(R,_.length),M.init(V),M.state.textureUnits=T.getTextureUnits(),_.push(M),st.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Kt.setFromProjectionMatrix(st,Mi,V.reversedDepth),te=this.localClippingEnabled,we=Nt.init(this.clippingPlanes,te),S=tt.get(R,C.length),S.init(),C.push(S),Mt.enabled===!0&&Mt.isPresenting===!0){let Ft=P.xr.getDepthSensingMesh();Ft!==null&&Vu(Ft,V,-1/0,P.sortObjects)}Vu(R,V,0,P.sortObjects),S.finish(),P.sortObjects===!0&&S.sort(nt,wt),bt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,bt&&gt.addToRenderList(S,R),this.info.render.frame++,we===!0&&Nt.beginShadows();let Z=M.state.shadowsArray;if(yt.render(Z,R,V),we===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&A.hasRenderPass())===!1){let Ft=S.opaque,Tt=S.transmissive;if(M.setupLights(),V.isArrayCamera){let kt=V.cameras;if(Tt.length>0)for(let qt=0,he=kt.length;qt<he;qt++){let _e=kt[qt];g0(Ft,Tt,R,_e)}bt&&gt.render(R);for(let qt=0,he=kt.length;qt<he;qt++){let _e=kt[qt];m0(S,R,_e,_e.viewport)}}else Tt.length>0&&g0(Ft,Tt,R,V),bt&&gt.render(R),m0(S,R,V)}B!==null&&k===0&&(T.updateMultisampleRenderTarget(B),T.updateRenderTargetMipmap(B)),Y&&A.end(P),R.isScene===!0&&R.onAfterRender(P,R,V),xt.resetDefaultState(),z=-1,X=null,_.pop(),_.length>0?(M=_[_.length-1],T.setTextureUnits(M.state.textureUnits),we===!0&&Nt.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,N!==null&&N.renderEnd()};function Vu(R,V,$,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLightProbeGrid)M.pushLightProbeGrid(R);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Kt.intersectsSprite(R)){Y&&at.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);let Ft=pt.update(R),Tt=R.material;Tt.visible&&S.push(R,Ft,Tt,$,at.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Kt.intersectsObject(R))){let Ft=pt.update(R),Tt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),at.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),at.copy(Ft.boundingSphere.center)),at.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Tt)){let kt=Ft.groups;for(let qt=0,he=kt.length;qt<he;qt++){let _e=kt[qt],Yt=Tt[_e.materialIndex];Yt&&Yt.visible&&S.push(R,Ft,Yt,$,at.z,_e)}}else Tt.visible&&S.push(R,Ft,Tt,$,at.z,null)}}let Et=R.children;for(let Ft=0,Tt=Et.length;Ft<Tt;Ft++)Vu(Et[Ft],V,$,Y)}h(Vu,"projectObject");function m0(R,V,$,Y){let{opaque:Z,transmissive:Et,transparent:Ft}=R;M.setupLightsView($),we===!0&&Nt.setGlobalState(P.clippingPlanes,$),Y&&ft.viewport(rt.copy(Y)),Z.length>0&&Gl(Z,V,$),Et.length>0&&Gl(Et,V,$),Ft.length>0&&Gl(Ft,V,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}h(m0,"renderScene");function g0(R,V,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Yt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new rn(1,1,{generateMipmaps:!0,type:Yt?Ke:Xn,minFilter:ti,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Et=M.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||rt;Et.setSize(Ft.z*P.transmissionResolutionScale,Ft.w*P.transmissionResolutionScale);let Tt=P.getRenderTarget(),kt=P.getActiveCubeFace(),qt=P.getActiveMipmapLevel();P.setRenderTarget(Et),P.getClearColor(Pt),Lt=P.getClearAlpha(),Lt<1&&P.setClearColor(16777215,.5),P.clear(),bt&&gt.render($);let he=P.toneMapping;P.toneMapping=Ai;let _e=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),we===!0&&Nt.setGlobalState(P.clippingPlanes,Y),Gl(R,$,Y),T.updateMultisampleRenderTarget(Et),T.updateRenderTargetMipmap(Et),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ne=0,nn=V.length;Ne<nn;Ne++){let Qe=V[Ne],{object:ke,geometry:In,material:Ut,group:Yn}=Qe;if(Ut.side===Le&&ke.layers.test(Y.layers)){let Te=Ut.side;Ut.side=An,Ut.needsUpdate=!0,x0(ke,$,Y,In,Ut,Yn),Ut.side=Te,Ut.needsUpdate=!0,Yt=!0}}Yt===!0&&(T.updateMultisampleRenderTarget(Et),T.updateRenderTargetMipmap(Et))}P.setRenderTarget(Tt,kt,qt),P.setClearColor(Pt,Lt),_e!==void 0&&(Y.viewport=_e),P.toneMapping=he}h(g0,"renderTransmissionPass");function Gl(R,V,$){let Y=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,Et=R.length;Z<Et;Z++){let Ft=R[Z],{object:Tt,geometry:kt,group:qt}=Ft,he=Ft.material;he.allowOverride===!0&&Y!==null&&(he=Y),Tt.layers.test($.layers)&&x0(Tt,V,$,kt,he,qt)}}h(Gl,"renderObjects");function x0(R,V,$,Y,Z,Et){R.onBeforeRender(P,V,$,Y,Z,Et),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(P,V,$,Y,R,Et),Z.transparent===!0&&Z.side===Le&&Z.forceSinglePass===!1?(Z.side=An,Z.needsUpdate=!0,P.renderBufferDirect($,V,Y,Z,R,Et),Z.side=bi,Z.needsUpdate=!0,P.renderBufferDirect($,V,Y,Z,R,Et),Z.side=Le):P.renderBufferDirect($,V,Y,Z,R,Et),R.onAfterRender(P,V,$,Y,Z,Et)}h(x0,"renderObject");function Hl(R,V,$){V.isScene!==!0&&(V=At);let Y=I.get(R),Z=M.state.lights,Et=M.state.shadowsArray,Ft=Z.state.version,Tt=_t.getParameters(R,Z.state,Et,V,$,M.state.lightProbeGridArray),kt=_t.getProgramCacheKey(Tt),qt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let he=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=W.get(R.envMap||Y.environment,he),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",en),qt=new Map,Y.programs=qt);let _e=qt.get(kt);if(_e!==void 0){if(Y.currentProgram===_e&&Y.lightsStateVersion===Ft)return v0(R,Tt),_e}else Tt.uniforms=_t.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,$,Tt),R.onBeforeCompile(Tt,P),_e=_t.acquireProgram(Tt,kt),qt.set(kt,_e),Y.uniforms=Tt.uniforms;let Yt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Yt.clippingPlanes=Nt.uniform),v0(R,Tt),Y.needsLights=Hg(R),Y.lightsStateVersion=Ft,Y.needsLights&&(Yt.ambientLightColor.value=Z.state.ambient,Yt.lightProbe.value=Z.state.probe,Yt.directionalLights.value=Z.state.directional,Yt.directionalLightShadows.value=Z.state.directionalShadow,Yt.spotLights.value=Z.state.spot,Yt.spotLightShadows.value=Z.state.spotShadow,Yt.rectAreaLights.value=Z.state.rectArea,Yt.ltc_1.value=Z.state.rectAreaLTC1,Yt.ltc_2.value=Z.state.rectAreaLTC2,Yt.pointLights.value=Z.state.point,Yt.pointLightShadows.value=Z.state.pointShadow,Yt.hemisphereLights.value=Z.state.hemi,Yt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Yt.spotLightMatrix.value=Z.state.spotLightMatrix,Yt.spotLightMap.value=Z.state.spotLightMap,Yt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.lightProbeGrid=M.state.lightProbeGridArray.length>0,Y.currentProgram=_e,Y.uniformsList=null,_e}h(Hl,"getProgram");function _0(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Ea.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}h(_0,"getUniformList");function v0(R,V){let $=I.get(R);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}h(v0,"updateCommonMaterialProperties");function kg(R,V){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;w.setFromMatrixPosition(V.matrixWorld);for(let $=0,Y=R.length;$<Y;$++){let Z=R[$];if(Z.texture!==null&&Z.boundingBox.containsPoint(w))return Z}return null}h(kg,"findLightProbeGrid");function Vg(R,V,$,Y,Z){V.isScene!==!0&&(V=At),T.resetTextureUnits();let Et=V.fog,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Tt=B===null?P.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ve.workingColorSpace,kt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qt=W.get(Y.envMap||Ft,kt),he=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_e=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Yt=!!$.morphAttributes.position,Ne=!!$.morphAttributes.normal,nn=!!$.morphAttributes.color,Qe=Ai;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Qe=P.toneMapping);let ke=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,In=ke!==void 0?ke.length:0,Ut=I.get(Y),Yn=M.state.lights;if(we===!0&&(te===!0||R!==X)){let He=R===X&&Y.id===z;Nt.setState(Y,R,He)}let Te=!1;Y.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Yn.state.version||Ut.outputColorSpace!==Tt||Z.isBatchedMesh&&Ut.batching===!1||!Z.isBatchedMesh&&Ut.batching===!0||Z.isBatchedMesh&&Ut.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ut.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ut.instancing===!1||!Z.isInstancedMesh&&Ut.instancing===!0||Z.isSkinnedMesh&&Ut.skinning===!1||!Z.isSkinnedMesh&&Ut.skinning===!0||Z.isInstancedMesh&&Ut.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ut.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ut.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ut.instancingMorph===!1&&Z.morphTexture!==null||Ut.envMap!==qt||Y.fog===!0&&Ut.fog!==Et||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Nt.numPlanes||Ut.numIntersection!==Nt.numIntersection)||Ut.vertexAlphas!==he||Ut.vertexTangents!==_e||Ut.morphTargets!==Yt||Ut.morphNormals!==Ne||Ut.morphColors!==nn||Ut.toneMapping!==Qe||Ut.morphTargetsCount!==In||!!Ut.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Te=!0):(Te=!0,Ut.__version=Y.version);let ri=Ut.currentProgram;Te===!0&&(ri=Hl(Y,V,Z),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,ri,Ut));let Ui=!1,Rs=!1,Hr=!1,Ve=ri.getUniforms(),sn=Ut.uniforms;if(ft.useProgram(ri.program)&&(Ui=!0,Rs=!0,Hr=!0),Y.id!==z&&(z=Y.id,Rs=!0),Ut.needsLights){let He=kg(M.state.lightProbeGridArray,Z);Ut.lightProbeGrid!==He&&(Ut.lightProbeGrid=He,Rs=!0)}if(Ui||X!==R){ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ve.setValue(F,"projectionMatrix",R.projectionMatrix),Ve.setValue(F,"viewMatrix",R.matrixWorldInverse);let Is=Ve.map.cameraPosition;Is!==void 0&&Is.setValue(F,ut.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&Ve.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ve.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,Rs=!0,Hr=!0)}if(Ut.needsLights&&(Yn.state.directionalShadowMap.length>0&&Ve.setValue(F,"directionalShadowMap",Yn.state.directionalShadowMap,T),Yn.state.spotShadowMap.length>0&&Ve.setValue(F,"spotShadowMap",Yn.state.spotShadowMap,T),Yn.state.pointShadowMap.length>0&&Ve.setValue(F,"pointShadowMap",Yn.state.pointShadowMap,T)),Z.isSkinnedMesh){Ve.setOptional(F,Z,"bindMatrix"),Ve.setOptional(F,Z,"bindMatrixInverse");let He=Z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ve.setValue(F,"boneTexture",He.boneTexture,T))}Z.isBatchedMesh&&(Ve.setOptional(F,Z,"batchingTexture"),Ve.setValue(F,"batchingTexture",Z._matricesTexture,T),Ve.setOptional(F,Z,"batchingIdTexture"),Ve.setValue(F,"batchingIdTexture",Z._indirectTexture,T),Ve.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ve.setValue(F,"batchingColorTexture",Z._colorsTexture,T));let Ps=$.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0)&&oe.update(Z,$,ri),(Rs||Ut.receiveShadow!==Z.receiveShadow)&&(Ut.receiveShadow=Z.receiveShadow,Ve.setValue(F,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(sn.envMapIntensity.value=V.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Y2()),Rs){if(Ve.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ut.needsLights&&Gg(sn,Hr),Et&&Y.fog===!0&&J.refreshFogUniforms(sn,Et),J.refreshMaterialUniforms(sn,Y,re,Me,M.state.transmissionRenderTarget[R.id]),Ut.needsLights&&Ut.lightProbeGrid){let He=Ut.lightProbeGrid;sn.probesSH.value=He.texture,sn.probesMin.value.copy(He.boundingBox.min),sn.probesMax.value.copy(He.boundingBox.max),sn.probesResolution.value.copy(He.resolution)}Ea.upload(F,_0(Ut),sn,T)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ea.upload(F,_0(Ut),sn,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ve.setValue(F,"center",Z.center),Ve.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Ve.setValue(F,"normalMatrix",Z.normalMatrix),Ve.setValue(F,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let He=Y.uniformsGroups;for(let Is=0,Wr=He.length;Is<Wr;Is++){let y0=He[Is];Q.update(y0,ri),Q.bind(y0,ri)}}return ri}h(Vg,"setProgram");function Gg(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}h(Gg,"markUniformsLightsNeedsUpdate");function Hg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}h(Hg,"materialNeedsLights"),this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,V,$){let Y=I.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),I.get(R.texture).__webglTexture=V,I.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let $=I.get(R);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let Wg=F.createFramebuffer();this.setRenderTarget=function(R,V=0,$=0){B=R,G=V,k=$;let Y=null,Z=!1,Et=!1;if(R){let Tt=I.get(R);if(Tt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(F.FRAMEBUFFER,Tt.__webglFramebuffer),rt.copy(R.viewport),ct.copy(R.scissor),dt=R.scissorTest,ft.viewport(rt),ft.scissor(ct),ft.setScissorTest(dt),z=-1;return}else if(Tt.__webglFramebuffer===void 0)T.setupRenderTarget(R);else if(Tt.__hasExternalTextures)T.rebindTextures(R,I.get(R.texture).__webglTexture,I.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(Tt.__boundDepthTexture!==he){if(he!==null&&I.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Et=!0);let qt=I.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?Y=qt[V][$]:Y=qt[V],Z=!0):R.samples>0&&T.useMultisampledRTT(R)===!1?Y=I.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[$]:Y=qt,rt.copy(R.viewport),ct.copy(R.scissor),dt=R.scissorTest}else rt.copy(mt).multiplyScalar(re).floor(),ct.copy(Vt).multiplyScalar(re).floor(),dt=jt;if($!==0&&(Y=Wg),ft.bindFramebuffer(F.FRAMEBUFFER,Y)&&ft.drawBuffers(R,Y),ft.viewport(rt),ft.scissor(ct),ft.setScissorTest(dt),Z){let Tt=I.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,$)}else if(Et){let Tt=V;for(let kt=0;kt<R.textures.length;kt++){let qt=I.get(R.textures[kt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+kt,qt.__webglTexture,$,Tt)}}else if(R!==null&&$!==0){let Tt=I.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,$)}z=-1},this.readRenderTargetPixels=function(R,V,$,Y,Z,Et,Ft,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=I.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),kt){ft.bindFramebuffer(F.FRAMEBUFFER,kt);try{let qt=R.textures[Tt],he=qt.format,_e=qt.type;if(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt),!ne.textureFormatReadable(he)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(_e)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&$>=0&&$<=R.height-Z&&F.readPixels(V,$,Y,Z,O.convert(he),O.convert(_e),Et)}finally{let qt=B!==null?I.get(B).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,V,$,Y,Z,Et,Ft,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=I.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),kt)if(V>=0&&V<=R.width-Y&&$>=0&&$<=R.height-Z){ft.bindFramebuffer(F.FRAMEBUFFER,kt);let qt=R.textures[Tt],he=qt.format,_e=qt.type;if(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt),!ne.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),F.readPixels(V,$,Y,Z,O.convert(he),O.convert(_e),0);let Ne=B!==null?I.get(B).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,Ne);let nn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Wp(F,nn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.deleteBuffer(Yt),F.deleteSync(nn),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(R.image.width*Y),Et=Math.floor(R.image.height*Y),Ft=V!==null?V.x:0,Tt=V!==null?V.y:0;T.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ft,Tt,Z,Et),ft.unbindTexture()};let Xg=F.createFramebuffer(),qg=F.createFramebuffer();this.copyTextureToTexture=function(R,V,$=null,Y=null,Z=0,Et=0){let Ft,Tt,kt,qt,he,_e,Yt,Ne,nn,Qe=R.isCompressedTexture?R.mipmaps[Et]:R.image;if($!==null)Ft=$.max.x-$.min.x,Tt=$.max.y-$.min.y,kt=$.isBox3?$.max.z-$.min.z:1,qt=$.min.x,he=$.min.y,_e=$.isBox3?$.min.z:0;else{let sn=Math.pow(2,-Z);Ft=Math.floor(Qe.width*sn),Tt=Math.floor(Qe.height*sn),R.isDataArrayTexture?kt=Qe.depth:R.isData3DTexture?kt=Math.floor(Qe.depth*sn):kt=1,qt=0,he=0,_e=0}Y!==null?(Yt=Y.x,Ne=Y.y,nn=Y.z):(Yt=0,Ne=0,nn=0);let ke=O.convert(V.format),In=O.convert(V.type),Ut;V.isData3DTexture?(T.setTexture3D(V,0),Ut=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(T.setTexture2DArray(V,0),Ut=F.TEXTURE_2D_ARRAY):(T.setTexture2D(V,0),Ut=F.TEXTURE_2D),ft.activeTexture(F.TEXTURE0),ft.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),ft.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ft.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let Yn=ft.getParameter(F.UNPACK_ROW_LENGTH),Te=ft.getParameter(F.UNPACK_IMAGE_HEIGHT),ri=ft.getParameter(F.UNPACK_SKIP_PIXELS),Ui=ft.getParameter(F.UNPACK_SKIP_ROWS),Rs=ft.getParameter(F.UNPACK_SKIP_IMAGES);ft.pixelStorei(F.UNPACK_ROW_LENGTH,Qe.width),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe.height),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),ft.pixelStorei(F.UNPACK_SKIP_ROWS,he),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,_e);let Hr=R.isDataArrayTexture||R.isData3DTexture,Ve=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let sn=I.get(R),Ps=I.get(V),He=I.get(sn.__renderTarget),Is=I.get(Ps.__renderTarget);ft.bindFramebuffer(F.READ_FRAMEBUFFER,He.__webglFramebuffer),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,Is.__webglFramebuffer);for(let Wr=0;Wr<kt;Wr++)Hr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,I.get(R).__webglTexture,Z,_e+Wr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,I.get(V).__webglTexture,Et,nn+Wr)),F.blitFramebuffer(qt,he,Ft,Tt,Yt,Ne,Ft,Tt,F.DEPTH_BUFFER_BIT,F.NEAREST);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||I.has(R)){let sn=I.get(R),Ps=I.get(V);ft.bindFramebuffer(F.READ_FRAMEBUFFER,Xg),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,qg);for(let He=0;He<kt;He++)Hr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,Z,_e+He):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,Z),Ve?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ps.__webglTexture,Et,nn+He):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ps.__webglTexture,Et),Z!==0?F.blitFramebuffer(qt,he,Ft,Tt,Yt,Ne,Ft,Tt,F.COLOR_BUFFER_BIT,F.NEAREST):Ve?F.copyTexSubImage3D(Ut,Et,Yt,Ne,nn+He,qt,he,Ft,Tt):F.copyTexSubImage2D(Ut,Et,Yt,Ne,qt,he,Ft,Tt);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ve?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Ut,Et,Yt,Ne,nn,Ft,Tt,kt,ke,In,Qe.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,Et,Yt,Ne,nn,Ft,Tt,kt,ke,Qe.data):F.texSubImage3D(Ut,Et,Yt,Ne,nn,Ft,Tt,kt,ke,In,Qe):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,Yt,Ne,Ft,Tt,ke,In,Qe.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,Yt,Ne,Qe.width,Qe.height,ke,Qe.data):F.texSubImage2D(F.TEXTURE_2D,Et,Yt,Ne,Ft,Tt,ke,In,Qe);ft.pixelStorei(F.UNPACK_ROW_LENGTH,Yn),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,ri),ft.pixelStorei(F.UNPACK_SKIP_ROWS,Ui),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,Rs),Et===0&&V.generateMipmaps&&F.generateMipmap(Ut),ft.unbindTexture()},this.initRenderTarget=function(R){I.get(R).__webglFramebuffer===void 0&&T.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){G=0,k=0,B=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var D=h((i=0,t=0,e=0)=>new U(i,t,e),"V"),Hi;async function Rm(i="d/tex.webp"){let t=new Image;t.src=i,await t.decode();let e=512,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d",{willReadFrequently:!0}),r=10,a=new Uint8Array(e*e*4*r);for(let o=0;o<r;o++)s.drawImage(t,0,-o*e),a.set(s.getImageData(0,0,e,e).data,o*e*e*4);return Hi=new fs(a,e,e,r),Hi.wrapS=Hi.wrapT=zs,Hi.minFilter=ti,Hi.magFilter=Ge,Hi.generateMipmaps=!0,Hi.anisotropy=4,Hi.needsUpdate=!0,Hi}h(Rm,"loadTex");var Z2=h(i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e},"b64");async function su(i){let t=await new Response(new Blob([Z2(i.z)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=i.nv,n=0,s=new Uint16Array(t,n,e*3);n+=e*6;let r=new Int16Array(t,n,e*2);n+=e*4;let a=e>=65536,o=a?new Uint32Array(t.slice(n,n+i.nt*12)):new Uint16Array(t,n,i.nt*3);n+=i.nt*(a?12:6);let l=new Int8Array(t,n,e*3);n+=e*3;let c=new Uint8Array(t,n,e*4);n+=e*4;let u=new Float32Array(e*3),f=new Float32Array(e*2);for(let v=0;v<e*3;v++)u[v]=i.lo[v%3]+s[v]/65535*i.sc;for(let v=0;v<e*2;v++)f[v]=r[v]/32767*i.ul;let d=new ue;d.setAttribute("position",new ie(u,3));let p=new Int8Array(e*4);for(let v=0;v<e;v++)p[v*4]=l[v*3],p[v*4+1]=l[v*3+1],p[v*4+2]=l[v*3+2];d.setAttribute("normal",new br(new da(p,4),3,0,!0)),d.setAttribute("duv",new ie(f,2));let x=new Float32Array(e*4);for(let v=0;v<e*4;v++)x[v]=v%4<2?c[v]/255:c[v];return d.setAttribute("aux",new ie(x,4)),i.sk&&(d.setAttribute("skinIndex",new ie(new Uint8Array(t,n,e*4),4)),n+=e*4,d.setAttribute("skinWeight",new ie(new Uint8Array(t,n,e*4),4,!0))),d.setIndex(new ie(o,1)),d}h(su,"unpack");var $2=[1,1,0,0,1,0,0,0],Cm=[.44,.36,.72,.95,.6,.62,.95,.5],J2=[3.1,3.4,5.5,9,8.6,5,3,1],hl={t:{value:0},glow:{value:1}};function Nr(i,t={}){let e=[i.ham?1:0,i.eng?2:0,4,5,3,t.ex??(i.wood?6:7),0,0],n=[...J2];i.eng&&(n[1]=9),i.wood&&(n[5]=2.6),t.ex===8&&(n[5]=5);let s=[...i.c];for(;s.length<8;)s.push(s.length===6?"#050505":"#ffffff");let r=s.map(l=>new it(l));r[7].multiplyScalar(2.1);let a=new Oe({side:Le}),o={uT:{value:Hi},uC:{value:r},uM:{value:$2},uR:{value:t.skin?Cm.map((l,c)=>c===6?.18:.6):Cm},uS:{value:n},uB:{value:t.bump||[i.ham?.08:.2,i.eng?.55:.25,.5,.42,.8,.45,.2,0]},uL:{value:e},uRust:{value:i.rust||0},uGr:{value:i.grime||0},uBl:{value:0},uPulse:hl.glow};return a.userData.u=o,a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 duv;attribute vec4 aux;varying vec2 vD;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=duv;vA=aux;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform vec3 uC[8];uniform float uB[8],uM[8],uR[8],uS[8],uL[8],uRust,uGr,uBl,uPulse;varying vec2 vD;varying vec4 vA;float gM,gR;vec3 gN;`).replace("#include <color_fragment>",`int k=int(vA.z+.5);vec2 q=vD*uS[k];vec3 d=texture(uT,vec3(q,uL[k])).rgb;vec3 w1=texture(uT,vec3(vD*1.7+.31,0.)).rgb;vec3 w2=texture(uT,vec3(vD*.83+vec2(.6,.13),8.)).rgb;gN=d;
float ao=vA.x,cav=1.-ao;float met=uM[k];vec3 c=uC[k]*mix(.62,1.22,d.b);
float edge=vA.y*smoothstep(.25,.6,w1.b+.15);c=mix(c,c*1.7+.10*met,edge*(met>.5?.75:.25));
float gr=clamp((cav*1.25+w2.b*.55-.42)*1.5,0.,1.)*uGr;c=mix(c,vec3(.018,.014,.011),gr*.86);
float ru=met>.5?smoothstep(1.02-uRust*.42,1.20-uRust*.42,w1.b*.62+w2.b*.55+cav*.30):0.;vec3 rc=mix(vec3(.16,.055,.022),vec3(.30,.12,.045),d.b);c=mix(c,rc*(.55+.5*w2.b),ru*.9);
float far=smoothstep(.25,.95,max(length(dFdx(q)),length(dFdy(q)))*16.);if(k==4)c*=mix(.8,.42,far);gM=met*(1.-.85*ru)*(1.-.55*gr);gR=clamp(uR[k]+(.5-d.b)*.34+(k==0?.10*w2.b:0.)+gr*.28+ru*.42-edge*.10+(w2.b-.5)*.18,.12,1.);if(k==4)gR=mix(gR,.86,far);if(uBl>.001){vec3 b1=texture(uT,vec3(vD*.37+vec2(.13,.71),8.)).rgb;vec3 b2=texture(uT,vec3(vD*1.15+vec2(.4,.2),0.)).rgb;float b=b1.b*.75+w2.b*.35+b2.b*.22+cav*.15;float th=mix(1.12,.52,uBl);float bl=smoothstep(th,th+.07,b);c=mix(c,mix(vec3(.095,.004,.003),vec3(.028,.002,.002),smoothstep(th+.05,th+.3,b)),bl*.96);gM*=1.-bl;gR=mix(gR,.30+.28*b2.b,bl);}
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","{vec2 p=q;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=gN*2.-1.;n.xy*=uB[k];vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*max(n.z,.3);float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}").replace("#include <aomap_fragment>","{float o=mix(.10,1.,pow(vA.x,1.35));reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o*(.35+.65*vA.x);reflectedLight.directSpecular*=mix(.35,1.,vA.x);reflectedLight.directDiffuse*=mix(.55,1.,vA.x);}").replace("#include <opaque_fragment>",`if(!(dot(outgoingLight,vec3(1.))<400.))outgoingLight=vec3(.02);
#include <opaque_fragment>`).replace("#include <emissivemap_fragment>","if(k==7)totalEmissiveRadiance+=uC[7]*uPulse;")},a.customProgramCacheKey=()=>"forge",a}h(Nr,"forge");var ni=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Je(i)})();var Ie=h((i,t,e,n,s,r,a,o,l,c,u={})=>({n:i,l:t,w:e,f:n,sh:s,col:r,p:a,a:o,b:l,c,...u}),"C"),dd=[Ie("Burial Shroud",1.15,.17,.5,"tatter",0,"plain","#4a4338","#2b261f","#6b6250"),Ie("Road Cloak",.95,.18,.6,"full",0,"hem","#3b2f22","#1f1812","#5a4a34"),Ie("Levy Half-Cape",.8,.12,.5,"half",0,"stripe","#4d1a15","#25100d","#7a6a50"),Ie("Bandit Strips",1,.18,.5,"strips",0,"plain","#3a3d34","#1d1f1a","#56584a"),Ie("Wolfhide",.85,.19,.5,"round","fur","fur","#4a3b2c","#241b13","#7a6750",{fb:4}),Ie("Gallows Red",1.22,.18,.65,"tatter",0,"plain","#5a1712","#210a08","#7d2a20"),Ie("Mail Mantle",.6,.2,.5,"round",0,"mail","#6b6f73","#33363a","#8a8e92",{fb:3,m:1}),Ie("Tanner's Hide",1.02,.18,.45,"swallow","mantle","patch","#4a2f1e","#24160d","#6b4a30",{fb:4}),Ie("Penitent Cross",1.2,.18,.6,"full",0,"emblem","#2c2b29","#141312","#8d8470",{e:"cross"}),Ie("Bear of Karth",1.2,.2,.55,"tatter","fur","fur","#2d231b","#130e0a","#5a4836",{fb:4}),Ie("Ashfall",1.28,.18,.7,"tatter",0,"burn","#1c1b1e","#09090a","#ff5a1c",{g:1}),Ie("Raven Feathers",1.1,.2,.55,"round","feather","feather","#17181f","#08080c","#39405a"),Ie("Split Night",1.34,.18,.6,"split",0,"hem","#131218","#060608","#4a4256"),Ie("Bone Banner",1.25,.17,.5,"tatter","spikes","emblem","#1d1714","#0c0908","#a89a7c",{e:"skull"}),Ie("Widow's Web",1.3,.18,.8,"lace",0,"web","#1c1524","#0a070e","#6a5484"),Ie("Drake Wing",1.15,.21,.75,"wing","scale","vein","#2b1512","#120706","#6e2c1c",{fb:4}),Ie("Blood Oath",1.36,.19,.75,"full","mantle","rune","#3b090d","#150305","#ff2a3a",{g:1}),Ie("Plague Wrap",1.2,.18,.5,"strips","hood","patch","#2f3426","#14170f","#5b6444"),Ie("Starless",1.4,.2,.85,"full","spikes","stars","#0c0d18","#040409","#8a8fd0",{g:1}),Ie("Dread Pall",1.42,.21,.9,"tatter","feather","burn","#0e0c12","#040306","#8a5cff",{g:1}),Ie("Banneret Blue",1.1,.18,.6,"full",0,"hem","#1d4152","#0e222c","#c09a48"),Ie("Vale Checker",1.2,.18,.65,"full",0,"check","#7a1f1a","#c9bd9c","#b08a3e"),Ie("Lion Standard",1.3,.19,.7,"full","mantle","emblem","#6b1512","#2c0907","#d0a24c",{e:"lion"}),Ie("Storm Pennon",1.34,.18,.7,"split",0,"chevron","#14304a","#0a1824","#b9c9d4"),Ie("Tidecaller",1.3,.2,.75,"round","scale","scale","#17525a","#08242a","#7fd0c8"),Ie("Ermine Mantle",1.36,.2,.8,"full","ermine","emblem","#4a0d1c","#1f050b","#d8b45c",{e:"crown"}),Ie("Sunburst",1.36,.2,.8,"full","mantle","sun","#8a5a1c","#4a2c0c","#f0cf7c"),Ie("Choir White",1.44,.2,.95,"full",0,"rune","#cfc8b4","#8f8872","#ffd36a",{g:1}),Ie("Seraph Plumes",1.4,.22,.9,"wing","feather","feather","#d4cfc0","#8d8674","#f4e4b0",{lt:1}),Ie("The Last Train",1.46,.23,1.25,"full","ermine","royal","#3a0d16","#160408","#e0b452",{g:1,e:"crown"})],ul=h(i=>()=>(i=i*16807%2147483647)/2147483647,"rng");function ru(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.fillStyle=i.strokeStyle=r,i.lineWidth=.12,i.lineCap="round",i.lineJoin="round";let a=h((...o)=>{i.beginPath(),o.forEach(([l,c],u)=>u?i.lineTo(l,c):i.moveTo(l,c)),i.closePath(),i.fill()},"P");if(t==="cross"&&a([-.12,-1],[.12,-1],[.16,-.25],[.62,-.32],[.62,-.02],[.16,-.08],[.12,1.1],[-.12,1.1],[-.16,-.08],[-.62,-.02],[-.62,-.32],[-.16,-.25]),t==="skull"){i.beginPath(),i.arc(0,-.15,.62,0,7),i.fill(),i.fillRect(-.34,.2,.68,.55),i.fillStyle=i.strokeStyle="#0c0907";for(let o of[-1,1])i.beginPath(),i.arc(o*.25,-.08,.17,0,7),i.fill();a([0,.12],[.09,.32],[-.09,.32]);for(let o of[-.17,0,.17])i.lineWidth=.05,i.beginPath(),i.moveTo(o,.48),i.lineTo(o,.78),i.stroke()}if(t==="crown"){a([-.8,.45],[-.9,-.45],[-.45,0],[0,-.75],[.45,0],[.9,-.45],[.8,.45]);for(let o of[-.9,0,.9])i.beginPath(),i.arc(o,o?-.55:-.86,.12,0,7),i.fill();i.fillRect(-.8,.55,1.6,.16)}if(t==="lion"){for(let o=0;o<16;o++){let l=o/16*6.283;a([Math.cos(l-.2)*.55,Math.sin(l-.2)*.55],[Math.cos(l)*1,Math.sin(l)*1],[Math.cos(l+.2)*.55,Math.sin(l+.2)*.55])}i.beginPath(),i.arc(0,0,.6,0,7),i.fill(),i.fillStyle=i.strokeStyle="#1a0805";for(let o of[-1,1])a([o*.12,-.12],[o*.38,-.24],[o*.34,-.06]);a([-.14,.1],[.14,.1],[0,.26]),i.lineWidth=.06,i.beginPath(),i.moveTo(0,.26),i.lineTo(0,.4),i.moveTo(-.25,.42),i.quadraticCurveTo(0,.56,.25,.42),i.stroke()}i.restore()}h(ru,"emblem");function K2(i,t){let s=document.createElement("canvas");s.width=384,s.height=640;let r=document.createElement("canvas");r.width=384/2,r.height=640/2;let a=s.getContext("2d"),o=ul(977+t*131),l=a.createLinearGradient(0,0,0,640);l.addColorStop(0,i.a),l.addColorStop(.55,i.a),l.addColorStop(1,i.b),a.fillStyle=l,a.fillRect(0,0,384,640);let c=h((S,M=10)=>{a.strokeStyle=i.c,a.lineWidth=S,a.strokeRect(M,-40,384-2*M,680-M)},"hem"),u=h((S,M,C)=>{for(let _=S;_>=0;_--)for(let A=-1;A<=M;A++)C((A+(_%2?.5:0)+.5)/M*384,_/S*640,384/M,640/S,o())},"row");if(i.p==="hem"&&(c(12,14),c(3,30)),i.p==="stripe"){a.fillStyle=i.c;for(let S=0;S<3;S++)a.fillRect(384*(.2+.28*S),0,14,640)}if((i.p==="emblem"||i.p==="royal")&&(c(10,14),c(3,28),ru(a,i.e,384/2,640*.36,384*.24,i.c)),i.p==="royal"&&(a.globalAlpha=.55,u(9,5,(S,M)=>{Math.hypot(S-384/2,(M-640*.36)*.9)>384*.36&&ru(a,"cross",S,M,13,i.c)}),a.globalAlpha=1),i.p==="check"){for(let M=0;M<384/48;M++)for(let C=0;C<640/48;C++)(M+C)%2&&(a.fillStyle=i.b,a.fillRect(M*48,C*48,48,48));c(12,8)}if(i.p==="chevron"){a.strokeStyle=i.c,a.lineWidth=20;for(let S=0;S<5;S++)a.beginPath(),a.moveTo(-10,90+S*125),a.lineTo(384/2,160+S*125),a.lineTo(394,90+S*125),a.stroke();c(5,8)}if(i.p==="fur")for(let S=0;S<5200;S++){let M=o()*384,C=o()*640;a.strokeStyle=o()<.35?i.c:o()<.5?i.b:i.a,a.globalAlpha=.55,a.lineWidth=1.4,a.beginPath(),a.moveTo(M,C),a.quadraticCurveTo(M+(o()-.5)*8,C+10,M+(o()-.5)*12,C+16+o()*12),a.stroke()}if(a.globalAlpha=1,i.p==="mail"&&(a.fillStyle=i.b,a.globalAlpha=.25,a.fillRect(0,0,384,640),a.globalAlpha=1),i.p==="patch")for(let S=0;S<16;S++){let M=o()*384,C=o()*640,_=50+o()*80,A=50+o()*80;a.save(),a.translate(M,C),a.rotate((o()-.5)*.6),a.fillStyle=o()<.5?i.c:i.b,a.globalAlpha=.6,a.fillRect(-_/2,-A/2,_,A),a.globalAlpha=1,a.strokeStyle="#0b0806",a.lineWidth=2.5,a.setLineDash([7,6]),a.strokeRect(-_/2+5,-A/2+5,_-10,A-10),a.restore()}if(i.p==="feather"&&u(13,8,(S,M,C,_,A)=>{let P=a.createLinearGradient(S-C/2,0,S+C/2,0);P.addColorStop(0,i.b),P.addColorStop(.5,A<.3?i.c:i.a),P.addColorStop(1,i.b),a.fillStyle=P,a.beginPath(),a.moveTo(S-C*.46,M-_*.4),a.quadraticCurveTo(S-C*.5,M+_*.9,S,M+_*1.5),a.quadraticCurveTo(S+C*.5,M+_*.9,S+C*.46,M-_*.4),a.fill(),a.strokeStyle="#0006",a.lineWidth=2,a.stroke(),a.strokeStyle=i.c,a.globalAlpha=.6,a.beginPath(),a.moveTo(S,M-_*.3),a.lineTo(S,M+_*1.3),a.stroke(),a.globalAlpha=1}),i.p==="scale"&&u(20,10,(S,M,C,_,A)=>{let P=a.createRadialGradient(S,M,2,S,M+_*.3,C*.8);P.addColorStop(0,A<.2?i.c:i.a),P.addColorStop(1,i.b),a.fillStyle=P,a.beginPath(),a.arc(S,M,C*.56,0,7),a.fill(),a.strokeStyle="#0009",a.lineWidth=2,a.stroke()}),i.p==="web"){a.strokeStyle=i.c,a.lineWidth=3;for(let S=0;S<14;S++){let M=Math.PI*(S/13);a.beginPath(),a.moveTo(384/2,0),a.lineTo(384/2+Math.cos(M)*900,Math.sin(M)*900),a.stroke()}for(let S=1;S<13;S++){a.beginPath();for(let M=0;M<14;M++){let C=Math.PI*(M/13),_=S*56*(M%1,1),A=384/2+Math.cos(C)*_,P=Math.sin(C)*_;if(!M)a.moveTo(A,P);else{let L=Math.PI*((M-.5)/13);a.quadraticCurveTo(384/2+Math.cos(L)*_*.86,Math.sin(L)*_*.86,A,P)}}a.stroke()}}if(i.p==="vein"){a.strokeStyle=i.c;for(let S=0;S<5;S++){a.lineWidth=12,a.beginPath(),a.moveTo(384/2+(S-2)*18,0),a.quadraticCurveTo(384*(.1+.2*S),640*.4,384*(.02+.24*S),640),a.stroke(),a.lineWidth=3;for(let M=0;M<9;M++){let C=384*(.08+.21*S),_=640*(.2+M*.09);a.beginPath(),a.moveTo(C,_),a.quadraticCurveTo(C+30,_+20,C+60,_+50*o()),a.stroke()}}}if(i.p==="sun"){a.strokeStyle=a.fillStyle=i.c,a.save(),a.translate(384/2,640*.34);for(let S=0;S<28;S++){let M=S/28*6.283;a.beginPath(),a.moveTo(Math.cos(M-.06)*62,Math.sin(M-.06)*62),a.lineTo(Math.cos(M)*(S%2?150:330),Math.sin(M)*(S%2?150:330)),a.lineTo(Math.cos(M+.06)*62,Math.sin(M+.06)*62),a.fill()}a.beginPath(),a.arc(0,0,54,0,7),a.fill(),a.restore(),c(12,12)}if(i.p==="stars"){for(let S=0;S<240;S++){a.fillStyle=i.c,a.globalAlpha=.3+o()*.7;let M=o()**3*4+1;a.fillRect(o()*384,o()*640,M,M)}a.globalAlpha=1,c(5,12)}let f=r.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,384/2,640/2),f.scale(.5,.5);let d=h((S,M)=>{S.strokeStyle=i.c,S.globalAlpha=M,S.lineWidth=5;let C=ul(55+t);for(let _ of[26,358])for(let A=50;A<600;A+=44){S.beginPath();for(let P=0;P<3;P++)S.moveTo(_+(C()-.5)*24,A+(C()-.5)*28),S.lineTo(_+(C()-.5)*24,A+(C()-.5)*28);S.moveTo(_,A-14),S.lineTo(_,A+14),S.stroke()}for(let _=60;_<334;_+=44){S.beginPath(),S.moveTo(_,588),S.lineTo(_,616);for(let A=0;A<2;A++)S.moveTo(_+(C()-.5)*24,602+(C()-.5)*26),S.lineTo(_+(C()-.5)*24,602+(C()-.5)*26);S.stroke()}S.globalAlpha=1},"runes");if((i.p==="rune"||i.p==="royal")&&(i.p==="rune"&&d(a,1),d(f,i.p==="royal"?0:.85)),i.p==="stars")for(let S=0;S<90;S++){f.fillStyle=i.c;let M=o()**3*5+1;f.globalAlpha=o(),f.fillRect(o()*384,o()*640,M,M)}let p=i.lt||i.n==="Choir White"?.35:.75;for(let S=0;S<60;S++){let M=o()*384,C=640*(.25+.8*o()),_=20+o()*80,A=a.createRadialGradient(M,C,0,M,C,_);A.addColorStop(0,`rgba(8,6,4,${.22*p})`),A.addColorStop(1,"rgba(8,6,4,0)"),a.fillStyle=A,a.fillRect(0,0,384,640)}let x=a.createLinearGradient(0,640*.72,0,640);x.addColorStop(0,"rgba(10,7,5,0)"),x.addColorStop(1,`rgba(10,7,5,${.75*p})`),a.fillStyle=x,a.fillRect(0,0,384,640),a.globalCompositeOperation="saturation",a.globalAlpha=.26,a.fillStyle="#808080",a.fillRect(0,0,384,640),a.globalCompositeOperation="multiply",a.globalAlpha=1,a.fillStyle=i.lt?"#d6cfc2":"#ddd5c9",a.fillRect(0,0,384,640),a.globalCompositeOperation="destination-out",a.fillStyle="#000";let v=h(S=>{a.beginPath(),a.moveTo(-5,645);for(let M=0;M<=384;M+=4)a.lineTo(M,Math.min(644,S(M/384)));a.lineTo(389,645),a.fill()},"cut"),g=ul(31+t),m=[...Array(120)].map(()=>g()),y=h((S,M)=>{let C=S*M,_=Math.floor(C),A=C-_;return m[_%120]*(1-A)+m[(_+1)%120]*A},"nz");if(i.sh==="tatter"&&v(S=>640*(1-.05-.26*Math.pow(y(S,11),1.7)-.06*y(S,37))),i.sh==="round"&&v(S=>640*(1-.3*Math.pow(Math.abs(S*2-1),2.4)-.02*y(S,24))),i.sh==="swallow"&&v(S=>640*(1-.3*(1-Math.abs(S*2-1)))),i.sh==="wing"&&v(S=>640*(1-.2*Math.abs(Math.sin(S*Math.PI*4))**1.4*.9-0)),i.sh==="lace"&&v(S=>640*(1-.07*Math.abs(Math.sin(S*Math.PI*9)))),i.sh==="half"&&v(S=>640*(1-.3*S-.03*y(S,20))),i.sh==="split"&&(a.beginPath(),a.moveTo(384/2,640*.22),a.lineTo(384/2-26,645),a.lineTo(384/2+26,645),a.fill()),i.sh==="strips"){for(let S=1;S<7;S++){let M=384*S/7+(g()-.5)*16;a.beginPath(),a.moveTo(M,640*(.16+.22*g())),a.lineTo(M-4-g()*10,645),a.lineTo(M+4+g()*10,645),a.fill()}v(S=>640*(1-.28*m[Math.floor(S*7)%120]-.05*y(S,30)))}if(i.sh==="tatter")for(let S=0;S<9;S++){let M=g()*384,C=640*(.5+.42*g()),_=4+g()*13;a.beginPath(),a.ellipse(M,C,_*.6,_*1.6,g()-.5,0,7),a.fill()}if(i.sh==="lace"){let S=ul(5);for(let M=0;M<70;M++)a.beginPath(),a.ellipse(S()*384,640*(.55+.4*S()),5,9,S()*3,0,7),a.fill()}if(a.globalCompositeOperation="source-over",i.p==="burn"){let S=a.getImageData(0,0,384,640),M=S.data,C=(f.createImageData,0),_=h((A,P)=>A<0||P<0||A>=384?255:P>=640?0:M[(P*384+A)*4+3],"at");f.globalCompositeOperation="lighter",f.fillStyle=i.c;for(let A=0;A<640;A+=3)for(let P=0;P<384;P+=3)if(_(P,A)>200){let L=0;for(let[N,G]of[[5,0],[-5,0],[0,5],[0,-5],[3,3],[-3,3],[0,10]])_(P+N,A+G)<100&&L++;L&&(f.globalAlpha=Math.min(1,L*.3),f.fillRect(P-1,A-1,5,5))}f.globalAlpha=1}let b=new Je(s),w=new Je(r);return b.colorSpace=w.colorSpace=We,b.anisotropy=4,[b,w]}h(K2,"paint");var De=15,di=19,fl=class{static{h(this,"Cape")}constructor(t,e,n,s={}){this.k=s.k||1,this.f=s.f||1,this.q=s.q||7,this.b=n,this.tex=e;let r=De*di;this.p=new Float32Array(r*3),this.o=new Float32Array(r*3);let a=this.g=new ue;a.setAttribute("position",new ie(this.p,3).setUsage(al)),a.setAttribute("normal",new ie(new Float32Array(r*3),3));let o=[],l=[];for(let c=0;c<di;c++)for(let u=0;u<De;u++)if(o.push(u/(De-1),1-c/(di-1)),u<De-1&&c<di-1){let f=c*De+u;l.push(f,f+De,f+1,f+1,f+De,f+De+1)}a.setAttribute("uv",new $t(o,2)),a.setIndex(l),this.m=new Oo({sheen:.55,sheenRoughness:.5,sheenColor:new it("#403830"),side:Le,roughness:.94,alphaTest:.5,emissive:"#fff",emissiveIntensity:1.6}),this.u={uT:{value:e},uF:{value:5},uK:{value:new et(5,8)}},this.m.onBeforeCompile=c=>{Object.assign(c.uniforms,this.u),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform float uF;uniform vec2 uK;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 dt=texture(uT,vec3(vMapUv*uK,uF)).rgb;diffuseColor.rgb*=mix(.55,1.3,dt.b);`).replace("#include <normal_fragment_maps>","{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 a=cross(q1,normal),b=cross(normal,q0);vec3 tg=a*s0.x+b*s1.x,bt=a*s0.y+b*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=dt*2.-1.;vec3 nn=tg*n.x*sc*.45+bt*n.y*sc*.45+normal;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}")},this.mesh=new Wt(a,this.m),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,t.add(this.mesh),this.col=new Xe,n.chest.add(this.col),this.t=0,this.cache={}}anchor(t,e){let n=this.s,s=t/(De-1)*2-1,r=n.sh==="half",a=r?.03+.185*(s+1)/2:.205*s,o=Math.abs(a)/.205;return e.set(a,1.552-.05*o*o,-.132+.072*o*o*o+(r?.012:.02)*Math.cos(t*Math.PI/2+.5)*(1-.4*o)),e.sub(this.c0).applyMatrix4(this.b.chest.matrixWorld)}set(t){let e=this.s=dd[t];this.c0=this.b.chest.userData.rest,this.cache[t]||(this.cache[t]=K2(e,t));let[n,s]=this.cache[t];this.m.map=n,this.m.emissiveMap=s,this.m.emissiveIntensity=e.g?1.7:0,this.m.metalness=e.m?.35:0,this.m.roughness=e.m?.72:.94,this.m.sheenColor.set(e.a).multiplyScalar(1.5),this.u.uF.value=e.fb||5,this.u.uK.value.set(e.fb===3?5:e.fb?3:7,e.fb===3?10:e.fb?5:12),this.m.needsUpdate=!0,this.reset(),this.collar(e)}restW(t){let e=this.s,n=t/(di-1);return(e.sh==="half"?.195:.43*e.w/.18)*(1+.28*Math.min(1,n*3)+e.f*n)/(De-1)*this.k}reset(){let t=D();this.b.chest.updateWorldMatrix(!0,!1);for(let e=0;e<di;e++)for(let n=0;n<De;n++){this.anchor(n,t);let s=e/(di-1),r=(e*De+n)*3,a=n/(De-1)*2-1;this.p[r]=t.x+a*.1*this.s.f*s,this.p[r+1]=Math.max(.02,t.y-this.s.l*this.k*s),this.p[r+2]=t.z-(.1+.22*s)*this.f+Math.cos(n*Math.PI/2+.5)*(.02+.05*s),this.o.set(this.p.subarray(r,r+3),r)}for(let e=0;e<50;e++)this.step(1/60)}step(t){let{p:e,o:n,s}=this,r=D();this.t+=t;let a=De*di,o=-9.8*t*t,l=this.t,c=this.b,u=h(M=>D().setFromMatrixPosition(c[M].matrixWorld),"W"),f=u("pelvis"),d=u("chest"),p=u("neck"),x=u("lpd"),v=u("rpd"),g=[[f.clone().setY(f.y-.08),d,.185],[d,p.clone().setY(p.y-.08),.185],[x,v,.125]];for(let M of"lr")g.push([u(M+"th"),u(M+"sh"),.13],[u(M+"sh"),u(M+"ft"),.1],[u(M+"ua"),u(M+"fa"),.098],[u(M+"fa"),u(M+"ha"),.082]);for(let M of g)M[2]*=this.k;let m=.35+.3*Math.sin(l*.7)+.2*Math.sin(l*1.9);for(let M=De*3;M<a*3;M+=3){let C=M/3%De,_=M/3/De|0,A=(e[M]-n[M])*.965,P=(e[M+1]-n[M+1])*.965,L=(e[M+2]-n[M+2])*.965;n[M]=e[M],n[M+1]=e[M+1],n[M+2]=e[M+2],e[M]+=A+Math.sin(l*1.3+_*.4)*.35*t*t*m,e[M+1]+=P+o,e[M+2]+=L-this.f*(1.1*m+.5*Math.sin(l*2.3+C*.7-_*.5))*t*t}let y=s.l*this.k/(di-1),b=h((M,C,_,A)=>{let P=e[C]-e[M],L=e[C+1]-e[M+1],N=e[C+2]-e[M+2],G=Math.sqrt(P*P+L*L+N*N)||1e-6,k=(G-_)/G*A,B=M<De*3?0:C<De*3?1:.5,z=C<De*3?0:M<De*3?1:.5;e[M]+=P*k*B,e[M+1]+=L*k*B,e[M+2]+=N*k*B,e[C]-=P*k*z,e[C+1]-=L*k*z,e[C+2]-=N*k*z},"link");for(let M=0;M<De;M++)this.anchor(M,r),e[M*3]=r.x,e[M*3+1]=r.y,e[M*3+2]=r.z;let w=D(),S=D();for(let M=0;M<this.q;M++){for(let C=0;C<di;C++){let _=this.restW(C);for(let A=0;A<De;A++){let P=(C*De+A)*3;C<di-1&&b(P,P+De*3,y,1),A<De-1&&C&&b(P,P+3,_,.9),C<di-2&&b(P,P+De*6,y*2,.18),A<De-2&&C&&b(P,P+6,_*2,.22)}}if(M%2===0||M===this.q-1)for(let C=De*3;C<a*3;C+=3){for(let[_,A,P]of g){w.subVectors(A,_),S.set(e[C]-_.x,e[C+1]-_.y,e[C+2]-_.z);let L=Math.max(0,Math.min(1,S.dot(w)/w.lengthSq())),N=S.x-w.x*L,G=S.y-w.y*L,k=S.z-w.z*L,B=Math.sqrt(N*N+G*G+k*k);if(B<P){let z=(P-B)/(B||1);e[C]+=N*z,e[C+1]+=G*z,e[C+2]+=k*z}}e[C+1]<.008&&(e[C+1]=.008,n[C]=e[C]-(e[C]-n[C])*.4,n[C+2]=e[C+2]-(e[C+2]-n[C+2])*.4)}}}update(t){if(!(!this.s||!this.mesh.visible)){for(this.acc=Math.min(.05,(this.acc||0)+t);this.acc>=1/60;)this.step(1/60),this.acc-=1/60;this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}}collar(t){if(this.col.clear(),!t.col)return;let e=ul(9),n=this.c0,s=[],r=h((f,d)=>{let p=Math.sin(f)*(.15+.1*d),x=-.01-Math.cos(f)*(.148+.045*d);return D(p,1.592-.072*d-.1*d*d*Math.abs(Math.sin(f))*.5,x-0)},"R"),a=h((f,d,p)=>{let x=new Vs(f,d,p.length),v=new ln,g=new Ot;p.forEach(([m,y,b,w],S)=>{v.setFromUnitVectors(D(0,1,0),y.normalize()),g.compose(m.sub(n),v,D(w,b,w)),x.setMatrixAt(S,g),x.userData,x.setColorAt(S,new it(t.a).lerp(new it(t.c),e()*.7).multiplyScalar(.7+e()*.6))}),x.castShadow=!0,x.frustumCulled=!1,this.col.add(x)},"add"),o=h((f={})=>new Oe({roughness:.9,side:Le,...f}),"mat"),l=new ui(1,1,4,1,!0).translate(0,.5,0),c=[],u=2.35;if(t.col==="fur"||t.col==="ermine"){for(let f=0;f<900;f++){let d=(e()*2-1)*u,p=e(),x=r(d,p),v=D(Math.sin(d)+(e()-.5)*.7,.15-.9*p+(e()-.5)*.6,-Math.cos(d)+(e()-.5)*.7);c.push([x,v,.045+.045*e(),.006+.004*e()])}if(t.col==="ermine"){let f=t.a,d=t.c;t={...t,a:"#cfc6b2",c:"#f1ead8"},a(l,o(),c);let p=[];for(let x=0;x<46;x++){let v=(e()*2-1)*u,g=.2+.7*e();p.push([r(v,g).add(D(Math.sin(v)*.03,0,-Math.cos(v)*.03)),D(Math.sin(v)*.4,-1,-Math.cos(v)*.4),.045,.008])}t={...t,a:"#0c0a09",c:"#0c0a09"},a(l,o(),p)}else a(l,o(),c)}if(t.col==="feather"){let f=new ui(1,1,2,1,!0).scale(1,1,.25).translate(0,.5,0);for(let d=0;d<150;d++){let p=Math.floor(d/30)/5,x=((d%30+.5*(p*5%2))/29*2-1)*u;c.push([r(x,p*.9),D(Math.sin(x)*.8,-.1-.9*p+(e()-.5)*.15,-Math.cos(x)*.8),.1+.03*e(),.022])}a(f,o({roughness:.6}),c)}if(t.col==="scale"){let f=new ui(1,1,4,1).scale(1,1,.3).translate(0,.5,0);for(let d=0;d<132;d++){let p=Math.floor(d/33)/4,x=((d%33+.5*(p*4%2))/32*2-1)*u;c.push([r(x,p),D(Math.sin(x)*.6,-.9,-Math.cos(x)*.6),.062,.018])}a(f,o({roughness:.4,metalness:.5}),c)}if(t.col==="spikes"){for(let f=0;f<15;f++){let d=(f/14*2-1)*2;c.push([r(d,.15),D(Math.sin(d)*.45,1,-Math.cos(d)*.45),.11+.07*Math.cos(d*.5),.011])}a(new ui(1,1,6).translate(0,.5,0),o({metalness:.9,roughness:.4}),c)}if(t.col==="mantle"||t.col==="hood"||t.col==="spikes"||t.col==="fur"||t.col==="ermine"||t.col==="feather"||t.col==="scale"){let f=[],d=[];for(let m=0;m<=5;m++)for(let y=0;y<=28;y++){let b=(y/28*2-1)*u,w=r(b,m/5).sub(n);if(w.x+=Math.sin(b)*.004,w.y+=.006*Math.sin(y*1.9)*(m/5),f.push(w.x,w.y,w.z),y<28&&m<5){let S=m*29+y;d.push(S,S+28+1,S+1,S+1,S+28+1,S+28+2)}}let v=new ue;v.setAttribute("position",new $t(f,3)),v.setIndex(d),v.computeVertexNormals();let g=new Wt(v,o({color:t.col==="mantle"&&!t.g?t.c:t.a,roughness:.9}));t.col==="mantle"&&g.material.color.multiplyScalar(.7),g.castShadow=!0,this.col.add(g)}if(t.col==="hood"){let f=new Qn(.135,18,10,Math.PI*.95,Math.PI*1.1,.5,1.5).scale(1.05,.75,.9),d=new Wt(f,o({color:t.a}));d.position.copy(D(0,1.565,-.115).sub(n)),d.rotation.x=.5,d.castShadow=!0,this.col.add(d)}}show(t){this.mesh.visible=t,this.col.visible=t}};var ou=[{k:"ember",a:"#ff6a1c",b:"#ffd27a",d:"#5a1204"},{k:"frost",a:"#58c8ff",b:"#e6fbff",d:"#0c3a5a"},{k:"storm",a:"#7f9cff",b:"#f2f6ff",d:"#1a1c5a"},{k:"dawn",a:"#ffcf6a",b:"#fffbe8",d:"#5a3a0c"},{k:"blood",a:"#ff1f3a",b:"#ff9a9a",d:"#3a0208"},{k:"void",a:"#a050ff",b:"#f0d8ff",d:"#14032a"}],Q2=[["Coal Band","Rime Loop","Copper Coil","Votive Ring","Leech Ring","Hollow Band"],["Cinder Signet","Icicle Signet","Thunder Signet","Pilgrim Signet","Thorn Signet","Whisper Signet"],["Ring of Pyres","Ring of Winter Graves","Ring of the Gale","Ring of Pillars","Ring of Impalers","Ring of Open Graves"],["Wrath of Karth","Breath of the Marsh","Crown of Storms","Choir of Ode","The Red Rain","The Starless Eye"],["Sunfall","The Last Winter","Heaven's Verdict","Daybreak","Heart of the Tyrant","The Unmaking"]],j2=[["Hurls a fireball","Looses an ice shard","Throws a lightning bolt","Sends a mote of light","Fires a blood dart","Casts a shadow orb"],["Five homing embers","Five seeking icicles","Five chained bolts","Five rays of light","Five barbed thorns","Five hungry shades"],["Fire erupts along the ground","Ice spikes race to the target","Lightning walks forward","Pillars of light rise in a line","Blood spears burst upward","Rifts tear open in a line"],["A rain of fire","A hailstorm of ice spears","A thunderstorm","A hail of holy lances","A downpour of blood blades","A swarm of falling stars"],["A falling sun crushes the field","A glacier erupts and shatters","A pillar of endless lightning","A sunrise burns everything away","A blood moon detonates","A black hole devours the target"]],Xi=[];for(let i=0;i<5;i++)for(let t=0;t<6;t++)Xi.push({n:Q2[i][t],d:j2[i][t],t:i,e:t,time:[.7,1.1,1.6,2.2,3][i]});var lt=Math.random,Wi=h(i=>({blending:En,transparent:!0,depthWrite:!1,...i}),"add"),pd="float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}";function Pm(i,t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.translate(256,256),n.strokeStyle=n.fillStyle="#fff";let s=t*77+13,r=h(()=>(s=s*16807%2147483647)/2147483647,"r"),a=h((c,u)=>{n.lineWidth=u,n.beginPath(),n.arc(0,0,c,0,7),n.stroke()},"ci");a(244,5),a(212,2),a(120,3);let o=[3,4,5,6,8][i],l=o>4?2:1;for(let c of o===6?[0,1]:[0]){n.lineWidth=4,n.beginPath();for(let u=0;u<=o;u++){let f=(u*l+c)/o*6.283-1.57;n[u?"lineTo":"moveTo"](Math.cos(f)*212,Math.sin(f)*212)}n.stroke()}for(let c=0;c<o*4;c++){n.save(),n.rotate(c/(o*4)*6.283),n.translate(0,-228),n.lineWidth=3,n.beginPath();for(let u=0;u<3;u++)n.moveTo((r()-.5)*18,(r()-.5)*20),n.lineTo((r()-.5)*18,(r()-.5)*20);n.stroke(),n.restore()}for(let c=0;c<o;c++){let u=c/o*6.283-1.57;n.beginPath(),n.arc(Math.cos(u)*166,Math.sin(u)*166,18,0,7),n.lineWidth=3,n.stroke()}return new Je(e)}h(Pm,"sigil");var au=class{static{h(this,"Magic")}constructor(t,e){this.s=t,this.sfx=e,this.live=[];let n=this.n=900;this.P=[...Array(n)].map(()=>({l:0,p:D(),v:D()})),this.i=0;let s=this.g=new ue;for(let[r,a]of[["position",3],["color",3],["size",1]])s.setAttribute(r,new ie(new Float32Array(n*a),a).setUsage(al));this.pts=new Tr(s,new Ce(Wi({uniforms:{m:{value:ni},h:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*h/max(.1,-p.z);}",fragmentShader:"uniform sampler2D m;varying vec3 c;void main(){gl_FragColor=vec4(c*pow(texture2D(m,gl_PointCoord).r,1.5),1.);}"}))),this.pts.frustumCulled=!1,t.add(this.pts),this.light=new Er("#fff",0,9,1.6),t.add(this.light),this.shake=0,this.flash=0,this.lv=0,this.z=1,this.b=1}puff(t,e,n,s,r,a=0,o=0){let l=this.P[this.i=(this.i+1)%this.n];return l.p.copy(t),l.v.copy(e),l.l=l.m=r,l.s=s*this.z,l.g=a,l.k=o,l.c=n,l.to=null,l}burst(t,e,n,s,r=.12,a=.7,o=2,l=.2){for(let c=0;c<e;c++)this.puff(t,D(lt()-.5,lt()-.5+l,lt()-.5).normalize().multiplyScalar(s*(.3+lt())),c%3?n.a:n.b,r*(.4+lt()),a*(.5+lt()*.7),o,1.5)}fx(t,e,n){let s={t:0,d:t,up:e,end:n,o:new Xe};return this.s.add(s.o),this.live.push(s),s}orb(t,e){return new Wt(new Qn(1,28,18),new Ce({transparent:!0,depthWrite:!!e,blending:e?us:En,uniforms:{a:{value:new it(t.a)},b:{value:new it(t.b)},t:{value:0},k:{value:1},dk:{value:e?1:0}},vertexShader:"varying vec3 n,p,w;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:pd+"varying vec3 n,p,w;uniform vec3 a,b;uniform float t,k,dk;void main(){float f=1.-abs(dot(normalize(n),w));if(!(f<2.))discard;float q=fb(p*3.2+vec3(0,-t*1.6,t*.5));vec3 c=mix(a,b,smoothstep(.45,.75,q)*1.0)*(1.2+q*2.2);if(dk>.5){float r=smoothstep(.45,1.,f);gl_FragColor=vec4(mix(vec3(0.),c*2.4,r*r),k);}else gl_FragColor=vec4(c*k*(1.1-f*.7),1.);}"}))}beam(t,e){return new Wt(new hn(1,1,1,24,1,!0).translate(0,.5,0),new Ce(Wi({side:Le,uniforms:{a:{value:new it(t.a)},b:{value:new it(t.b)},t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:pd+"varying vec2 u;varying float f;uniform vec3 a,b;uniform float t,k;void main(){float q=fb(vec3(u.x*9.,u.y*5.-t*5.,t));float m=pow(max(f,1e-4),1.6)*(.5+q);if(!(m<50.))discard;gl_FragColor=vec4(mix(a,b,f*f)*m*k*1.5*(1.-smoothstep(.7,1.,u.y)),1.);}"})))}ring(t){return new Wt(new un(2,2).rotateX(-Math.PI/2),new Ce(Wi({side:Le,uniforms:{a:{value:new it(t.a)},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 a;uniform float k;void main(){float r=length(u);float m=smoothstep(.55,.96,r)*(1.-smoothstep(.96,1.,r));gl_FragColor=vec4(a*m*k*2.4,1.);}"})))}shock(t,e,n,s=.7){let r=this.fx(s,(o,l)=>{a.scale.setScalar(.2+n*(1-(1-l)**2.4)),a.material.uniforms.k.value=(1-l)**1.5}),a=this.ring(e);r.o.add(a),a.position.copy(t).setY(.03)}bolt(t,e,n,s=.02,r=.18,a=.16){let o=this.fx(r,(l,c)=>{if(o.n!==Math.floor(l*28)){o.n=Math.floor(l*28),o.o.clear();for(let u=0;u<2;u++){let f=[];for(let x=0;x<=13;x++){let v=x/13,g=Math.sin(v*Math.PI)*a*t.distanceTo(e)*.28;f.push(t.clone().lerp(e,v).add(D((lt()-.5)*g*2,(lt()-.5)*g*2,(lt()-.5)*g*2)))}let p=new gs(new Ti(f,!1,"catmullrom",.02),26,s*(u?.5:1),4);o.o.add(new Wt(p,new $e(Wi({color:new it(u?n.a:n.b).multiplyScalar(2.6)}))))}}o.o.children.forEach(u=>u.material.opacity=1-c*c)})}spike(t,e,n,s,r,a=0,o=1.2,l=.25){let c=new ui(s,n,r===4?7:5,5).translate(0,n/2,0),u=c.attributes.position;for(let p=0;p<u.count;p++){let x=u.getY(p)/n;u.setX(p,u.getX(p)*(1+(lt()-.5)*.3)+(r===4?Math.sin(x*2.2)*.16*n:0)),u.setZ(p,u.getZ(p)*(1+(lt()-.5)*.3))}c.computeVertexNormals();let f=new Wt(c,new Oe({color:r===1?"#9fd8f0":r===4?"#4a0410":e.d,emissive:e.a,emissiveIntensity:r===1?.35:.6,roughness:.12,metalness:.1,flatShading:!0,transparent:!0})),d=this.fx(o+a,p=>{let x=p-a;if(f.visible=x>0,x>0){d.hit||(d.hit=1,this.burst(t.clone().setY(.1),7,e,2.2,.12,.5,4,.6));let v=Math.min(1,x/.1);f.scale.set(v,1-(1-v)**3,v),f.material.opacity=Math.min(1,(o-x)*4),f.material.emissiveIntensity=.35+1.6*Math.max(0,1-x*4)}});f.rotation.set((lt()-.5)*l*2,lt()*6,(lt()-.5)*l*2),f.position.copy(t).setY(-.05),f.castShadow=!0,d.o.add(f)}column(t,e,n,s,r,a=0,o=1){let l=this.beam(e),c=this.fx(o+a,u=>{let f=u-a;if(l.visible=f>0,f>0){c.hit||(c.hit=1,this.burst(t.clone().setY(.1),r===0?20:8,e,r===0?3.5:2,.2,.6,-1,1),this.shake=Math.max(this.shake,.12)),r===0&&lt()<.7&&this.puff(t.clone().add(D((lt()-.5)*s,lt()*.4,(lt()-.5)*s)),D((lt()-.5)*.6,2.5+lt()*3,(lt()-.5)*.6),lt()<.5?e.a:e.b,.35+lt()*.3,.5,-1,0);let d=Math.max(0,1-f/o),p=Math.min(1,f/.12);l.scale.set(s*(.5+.5*d),Math.max(.001,n*p),s*(.5+.5*d)),l.material.uniforms.k.value=d*d*1.6*this.b,l.material.uniforms.t.value=u}});l.position.copy(t).setY(0),c.o.add(l)}impact(t,e,n,s=1){if(this.burst(t,Math.round(34*s),e,4*s,.16*s,.7),this.shock(t,e,1.3*s),this.shake=Math.max(this.shake,.16*s),this.flashAt(t,e,26*s),this.sfx.boom(s,n),n===2)for(let r=0;r<4;r++)this.bolt(t,t.clone().add(D((lt()-.5)*1.8*s,(lt()-.3)*1.4*s,(lt()-.5)*1.8*s)),e,.012,.22);if(n===1)for(let r=0;r<5*s;r++)this.spike(t.clone().add(D((lt()-.5)*.7*s,0,(lt()-.5)*.7*s)),e,.35*s+lt()*.3*s,.07*s,1,0,.9,.5)}flashAt(t,e,n){n*=this.b,this.light.position.copy(t).add(D(0,.4,-.5)),this.light.color.set(e.a),this.lv=Math.max(this.lv,n)}proj(t,e,n,s,r,a,o,l=0,c){let u=s===1?new Wt(new ui(.32,3.4,6).rotateX(Math.PI/2),new Oe({color:"#bfe8f8",emissive:n.a,emissiveIntensity:.9,roughness:.1,flatShading:!0})):s===4?new Wt(new ui(.34,3.6,5).rotateX(Math.PI/2),new Oe({color:"#50040e",emissive:n.a,emissiveIntensity:1.1,roughness:.2,flatShading:!0})):this.orb(n,s===5),f=t.distanceTo(e)/a,d=t.clone(),p=this.fx(f+l,x=>{let v=(x-l)/f;if(u.visible=v>0,v<=0)return;let g=t.clone().lerp(e,v).add(o.clone().multiplyScalar(Math.sin(v*Math.PI)));u.position.copy(g),u.lookAt(g.clone().add(g.clone().sub(d))),d.copy(g),u.material.uniforms&&(u.material.uniforms.t.value=x*3);for(let m=0;m<2;m++)this.puff(g.clone().add(D((lt()-.5)*r,(lt()-.5)*r,(lt()-.5)*r)),D((lt()-.5)*.5,(lt()-.5)*.5+(s===0?.8:0),(lt()-.5)*.5),lt()<.6?n.a:n.b,r*2.2*(.4+lt()),.35+lt()*.3);this.flashAt(g,n,9)},()=>c(e));u.scale.setScalar(r),s===2&&(u.visible=!1),p.o.add(u)}begin(t){this.stopCharge();let e=ou[t.e];if(this.c={ring:t,c:e,k:0,o:this.orb(e,t.e===5),g:new hi(new Jn(Wi({map:ni,color:e.a})))},this.s.add(this.c.o,this.c.g),t.t>0){let n=this.c.s=new Wt(new un(2,2).rotateX(-Math.PI/2),new $e(Wi({map:Pm(t.t,t.e+1),color:new it(e.a).multiplyScalar(1.5)})));n.position.y=.012,this.s.add(n)}if(t.t>2){let n=this.c.s2=new Wt(new un(2,2),this.c.s.material.clone());this.s.add(n)}}stopCharge(){let t=this.c;if(t){for(let e of[t.o,t.g,t.s,t.s2])e&&e.removeFromParent();this.c=null}}charge(t,e,n,s){let r=this.c;if(!r)return;r.k=e;let a=r.ring.t,o=(.035+.055*a*.6)*(.25+e*.95);r.o.position.copy(n),r.o.scale.setScalar(o*(1+.06*Math.sin(this.T*30))),r.o.material.uniforms.t.value=this.T*2,r.g.position.copy(n),r.g.scale.setScalar(o*(7+e*3)),r.g.material.opacity=.5+.4*e,this.flashAt(n,r.c,(3+a*3)*e+1);let l=1+Math.round(e*(1+a*1.1));for(let c=0;c<l;c++){let u=D(lt()-.5,lt()-.5,lt()-.5).normalize().multiplyScalar(.35+lt()*(.4+a*.22)),f=this.puff(n.clone().add(u),D(),lt()<.65?r.c.a:r.c.b,.035+.03*lt()+.008*a,.45);f.to=n.clone(),f.sp=lt()<.5?1:-1}if(r.ring.e===2&&lt()<.12+e*.3&&this.bolt(n,n.clone().add(D(lt()-.5,lt()-.5,lt()-.5).multiplyScalar(.4+.3*a)),r.c,.006,.12),r.s){let c=(.55+.32*a)*Math.min(1,e*1.5);r.s.position.copy(s).setY(.012),r.s.scale.setScalar(Math.max(.01,c)),r.s.rotation.y=this.T*(.5+a*.15),r.s.material.opacity=e*.9}r.s2&&(r.s2.position.copy(n).add(D(0,0,.16)),r.s2.scale.setScalar(.05+.36*e),r.s2.rotation.z=-this.T*1.4,r.s2.material.opacity=e),a>1&&lt()<e*.7&&this.puff(s.clone().add(D((lt()-.5)*1.6,.02,(lt()-.5)*1.6)),D(0,.8+lt()*1.5*e,0),r.c.a,.05+.04*lt(),.9,-.5)}release(t,e){let n=this.c;if(!n)return;let{ring:s,c:r}=n,a=n.k,o=s.t,l=s.e;this.stopCharge(),this.burst(t,16+o*8,r,2+o*.5,.09,.5,0),this.sfx.cast(o,l);let c=e.clone().setY(1.15),u=.45+.55*a,f=h((d,p,x,v=D(),g=0,m=1)=>{if(l===2){let y=this.fx(g+.02,()=>{},()=>{this.bolt(d,p,r,.022*m,.28,.2),this.impact(p,r,l,m)})}else this.proj(d,p,r,l,x,7.5,v,g,y=>this.impact(y,r,l,m))},"go");if(o===0&&f(t,c,.1*u+.03,D(),0,.7+.3*a),o===1){let d=Math.max(2,Math.round(5*a));for(let p=0;p<d;p++){let x=(p/(d-1||1)-.5)*2;f(t,c.clone().add(D(x*.25,p%2*.3-.1,0)),.085,D(x*1.1,.7-Math.abs(x)*.4,0),p*.1,.55)}}if(o===2){let d=Math.round(4+6*a),p=t.clone().setY(0);for(let v=1;v<=d;v++){let g=p.clone().lerp(e,v/d).add(D((lt()-.5)*.35,0,0)),m=.6+.7*v/d;if(l===1||l===4)for(let y=0;y<3;y++)this.spike(g.clone().add(D((lt()-.5)*.4,0,(lt()-.5)*.3)),r,(.8+lt()*.7)*m,.11*m,l,v*.06+y*.02,1.3);else if(l===2){let y=this.fx(v*.07,()=>{},()=>{this.bolt(g.clone().setY(5.5),g,r,.028,.25,.1),this.impact(g.clone().setY(.1),r,2,.5)})}else if(l===5){let y=this.orb(r,1),b=this.fx(v*.06+.8,w=>{let S=w-v*.06;y.visible=S>0,S>0&&y.scale.setScalar(.42*m*Math.sin(Math.min(1,S/.8)*Math.PI)),y.material.uniforms.t.value=w*3,S>0&&lt()<.5&&this.puff(g.clone().setY(.4),D((lt()-.5)*2,1.5+lt()*2,(lt()-.5)*2),r.a,.14,.5)});y.position.copy(g).setY(.35),b.o.add(y)}else this.column(g,r,2.4*m+(l===3?3:0),.26*m,l,v*.06,l===3?1:.8)}let x=this.fx(d*.065,()=>{},()=>this.impact(c,r,l,1.2))}if(o===3){let d=Math.round(8+16*a),p=new Wt(new un(5,5).rotateX(-Math.PI/2),new $e(Wi({map:Pm(3,l+1),color:new it(r.a).multiplyScalar(1.4)}))),x=this.fx(d*.11+1,(g,m)=>{p.rotation.y=g,p.material.opacity=Math.min(1,g*4)*Math.min(1,(1-m)*5)});p.position.copy(e).setY(.015),x.o.add(p);let v=p.clone();v.position.y=5.2,x.o.add(v);for(let g=0;g<d;g++){let m=lt()*6.28,y=Math.sqrt(lt())*1.7,b=e.clone().add(D(Math.cos(m)*y,0,Math.sin(m)*y)),w=b.clone().add(D(-.8,5.4,-1.2)),S=.25+g*.11;l===2?this.fx(S,()=>{},()=>{this.bolt(w,b,r,.035,.26,.12),this.impact(b.clone().setY(.1),r,2,.6)}):l===3?(this.column(b,r,6,.16,3,S,.7),this.fx(S,()=>{},()=>this.sfx.boom(.4,3))):this.proj(w,b.clone().setY(.1),r,l,l===0?.16:.13,11,D(),S,M=>{this.impact(M,r,l,.55),l===0&&this.column(M,r,1.3,.3,0,0,.5)})}}o===4&&this.ultimate(e,r,l,a)}ultimate(t,e,n,s){let r=.65+.35*s,a=t.clone().setY(6.5),o=t.clone().setY(.1),l=h(c=>this.fx(c,()=>{},()=>{this.flash=1,this.shake=.9*r;for(let u=0;u<3;u++)this.fx(u*.12,()=>{},()=>this.shock(o,e,3+u*1.6,1.1));this.burst(o.clone().setY(.6),190,e,10*r,.22,1.3,3,.3),this.flashAt(o.clone().setY(1.4),e,120),this.sfx.boom(2.4,n)}),"big");if(n===0||n===4){let c=this.orb(e),u=new hi(new Jn(Wi({map:ni,color:e.a}))),f=n===4?1.5:1.1;this.fx(f+.45,p=>{let x=Math.max(0,(p-f)/.45),v=n===4?3.6-.6*x:6.2-5.6*x*x,g=(n===4?Math.min(1,p/1.2)*.9*(1-.55*x)*(1+.08*Math.sin(p*18*(1+p))):.5+Math.min(1,p)*.65)*r;c.position.copy(t).setY(v),c.scale.setScalar(Math.max(.01,g)),c.material.uniforms.t.value=p*1.5,u.position.copy(c.position),u.scale.setScalar(g*6),this.flashAt(c.position,e,30+p*20),this.shake=Math.max(this.shake,.08+p*.06);for(let m=0;m<5;m++)if(n===4){let y=this.puff(t.clone().add(D((lt()-.5)*5,lt()*.5,(lt()-.5)*5)),D(),e.a,.16,.7);y.to=c.position.clone(),y.sp=1}else this.puff(c.position.clone().add(D((lt()-.5)*g*1.6,(lt()-.5)*g,(lt()-.5)*g*1.6)),D(lt()-.5,1.5+lt()*2,lt()-.5),lt()<.6?e.a:e.b,.4,.7,-1)}).o.add(c,u),l(f+.45);for(let p=0;p<16;p++){let x=p/16*6.28,v=o.clone().add(D(Math.cos(x)*(1+lt()),0,Math.sin(x)*(1+lt())));n===0?this.column(v,e,2.5+lt()*2,.35,0,f+.5+lt()*.35,1.1):this.spike(v,e,1.8+lt()*1.4,.16,4,f+.5+lt()*.2,1.7,.5)}}if(n===1){for(let c=0;c<46;c++){let u=lt()*6.28,f=Math.sqrt(lt())*2,d=(3.6-f*1.25)*(.7+.5*lt())*r;this.spike(o.clone().add(D(Math.cos(u)*f,0,Math.sin(u)*f)),e,d,.13+d*.07,1,.2+f*.32,2.3-f*.32,.16+f*.12)}for(let c=0;c<60;c++)this.fx(lt()*1.6,()=>{},()=>this.puff(o.clone().add(D((lt()-.5)*5,lt()*3.5,(lt()-.5)*5)),D(.8,-.3,.3),e.b,.07,1.4));l(2.45)}if(n===2){for(let f=0;f<26;f++)this.fx(.1+f*.085,()=>{},()=>{let d=lt()*6.28,p=f%3?lt()*1.9:0,x=o.clone().add(D(Math.cos(d)*p,0,Math.sin(d)*p));this.bolt(a.clone().add(D((lt()-.5)*1.4,0,(lt()-.5)*1.4)),x,e,.03+f*.0016,.24,.1),this.impact(x,e,2,.35),this.flash=Math.max(this.flash,.3)});let c=this.beam(e),u=this.fx(3.3,f=>{let d=Math.max(0,f-2.3);c.visible=d>0,c.scale.set(Math.max(.001,.75*r*(1-d)),8,Math.max(.001,.75*r*(1-d))),c.material.uniforms.t.value=f*2,c.material.uniforms.k.value=2.6*(1-d)*this.b});c.position.copy(o),u.o.add(c),l(2.35)}if(n===3){let c=this.beam(e),u=this.beam(e),f=new hi(new Jn(Wi({map:ni,color:e.b})));this.fx(3.4,p=>{let x=p<1.7?Math.min(1,p/1.2):1,v=p>2.3?Math.max(0,1-(p-2.3)/1.1):1,g=p<1.7?.1+.1*p:.28+1.1*Math.min(1,(p-1.7)/.18);for(let[m,y]of[[c,1],[u,.45]])m.position.copy(o),m.scale.set(Math.max(.001,g*y*r),8,Math.max(.001,g*y*r)),m.material.uniforms.t.value=p*(y>.9?1:1.7),m.material.uniforms.k.value=v*x*.75*this.b;f.position.copy(o).setY(1.3),f.scale.setScalar(Math.max(.001,(1+g*4)*x)),f.material.opacity=v*.8,lt()<.8&&this.puff(o.clone().add(D((lt()-.5)*2*g*2,lt()*.3,(lt()-.5)*2)),D(0,3+lt()*3,0),e.b,.1,1,-1),this.flashAt(o.clone().setY(1.5),e,(p<1.7?16:90)*v)}).o.add(c,u,f);for(let p=0;p<12;p++){let x=p/12*6.28;this.column(o.clone().add(D(Math.cos(x)*1.7,0,Math.sin(x)*1.7)),e,6,.14,3,.2+p*.11,2-p*.06)}l(1.75)}if(n===5){let c=this.orb(e,1),u=new Wt(new Xs(1.25,2.7,64,1),new Ce(Wi({side:Le,uniforms:{t:{value:0},k:{value:1},a:{value:new it(e.a)},b:{value:new it(e.b)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:pd+"varying vec2 p;uniform float t,k;uniform vec3 a,b;void main(){float r=length(p),g=atan(p.y,p.x);float q=fb(vec3(cos(g-t*5./r)*3.,sin(g-t*5./r)*3.,r*3.));gl_FragColor=vec4(mix(a,b,(1.-smoothstep(1.25,1.9,r)))*q*2.8*k*(1.-smoothstep(1.7,2.7,r))*smoothstep(1.2,1.35,r),1.);}"})));this.fx(3,d=>{let p=(d<2.4?.15+.62*Math.min(1,d/1.6):.77*Math.max(0,1-(d-2.4)/.18))*r;c.position.copy(t).setY(1.9),c.scale.setScalar(Math.max(.001,p)),c.material.uniforms.t.value=d,u.position.copy(c.position),u.scale.setScalar(Math.max(.001,p)),u.rotation.set(-1.15,.25,0),u.material.uniforms.t.value=d,this.shake=Math.max(this.shake,.1+d*.1);for(let x=0;x<7&&d<2.4;x++){let v=lt()*6.28,g=this.puff(c.position.clone().add(D(Math.cos(v)*(2+lt()*2),(lt()-.5)*2,Math.sin(v)*(2+lt()*2))),D(),lt()<.6?e.a:e.b,.1,.9);g.to=c.position.clone(),g.sp=2.5}this.flashAt(c.position,e,24)}).o.add(c,u),l(2.58)}}update(t){this.T=(this.T||0)+t,this.shake*=Math.exp(-t*3.4),this.flash*=Math.exp(-t*5),this.lv*=Math.exp(-t*7),this.light.intensity=this.lv;for(let a of[...this.live])a.t+=t,a.up(a.t,Math.min(1,a.t/a.d)),a.t>=a.d&&(a.end&&a.end(),a.o.traverse(o=>{o.geometry&&!o.isSprite&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.o.removeFromParent(),this.live.splice(this.live.indexOf(a),1));let e=this.g.attributes.position.array,n=this.g.attributes.color.array,s=this.g.attributes.size.array,r=this.cc||(this.cc={});this.P.forEach((a,o)=>{if(a.l>0){if(a.l-=t,a.to){let f=a.to.clone().sub(a.p),d=f.length(),p=1-Math.max(0,a.l/a.m);a.v.copy(f).multiplyScalar(5*p+1.5).add(D(-f.z,0,f.x).multiplyScalar(a.sp*2.2))}else a.v.y-=a.g*t,a.k&&a.v.multiplyScalar(Math.exp(-a.k*t));a.p.addScaledVector(a.v,t);let l=Math.max(0,a.l/a.m),c=r[a.c]||(r[a.c]=new it(a.c));e[o*3]=a.p.x,e[o*3+1]=a.p.y,e[o*3+2]=a.p.z;let u=l*this.b;n[o*3]=c.r*u,n[o*3+1]=c.g*u,n[o*3+2]=c.b*u,s[o]=a.s*(.5+.5*l)}else s[o]=0});for(let a of["position","color","size"])this.g.attributes[a].needsUpdate=!0}};var vn,Fr,md=!1,gd=null;var Um=!1,Im,Br={},Lm={},Dm={};fetch("d/snd.json").then(i=>i.json()).then(i=>{gd=i,vn&&Nm()}).catch(()=>{});var tM=h(()=>vn&&vn.state==="running"&&!md,"on");async function Nm(){let i=gd;if(i){gd=null;for(let t of Object.keys(i).sort((e,n)=>(e==="hall")-(n==="hall"))){Br[t]=[];for(let e of i[t])try{let n=Uint8Array.from(atob(e),o=>o.charCodeAt(0)).buffer,s=await new Promise((o,l)=>{let c=vn.decodeAudioData(n,o,l);c&&c.catch(l)}),r=s.getChannelData(0),a=0;for(;a<r.length&&Math.abs(r[a])<.03;)a++;Br[t].push({a:s,o:Math.max(0,a/s.sampleRate-.001)})}catch{}}Fm()}}h(Nm,"decode");function Fm(){if(!Um||Im||!Br.hall?.[0])return;let i=Br.hall[0].a,t=vn.createBufferSource(),e=vn.createGain();t.buffer=i,t.loop=!0,t.loopStart=.1,t.loopEnd=Math.min(9.1,i.duration-.01),e.gain.value=0,e.gain.setTargetAtTime(.3,vn.currentTime,1.2),t.connect(e),e.connect(Fr),t.start(),Im=t}h(Fm,"wind");var Ci={start(){if(!vn)try{vn=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Fr=vn.createGain(),Fr.gain.value=md?0:.85;let i=vn.createDynamicsCompressor();i.threshold.value=-15,i.ratio.value=7,i.attack.value=.002,i.release.value=.14,i.knee.value=6;let t=vn.createGain();t.gain.value=1.25,Fr.connect(i),i.connect(t),t.connect(vn.destination),Nm()}catch{return}vn.state!=="running"&&vn.resume().catch(()=>{})},mute(i){md=i,Fr&&(Fr.gain.value=i?0:.85)},get n(){return Object.keys(Br).length}};for(let i of["pointerup","click","touchend"])addEventListener(i,()=>Ci.start(),{passive:!0});var xd=[];function be(i,t=1,e=1,n=0,s=.05){if(navigator.webdriver&&xd.push(i),!tM()||!Br[i]?.length)return;let r=vn.currentTime;if(r-(Dm[i]||0)<.035&&!n)return;Dm[i]=r;let a=Br[i],o=Math.random()*a.length|0;o===Lm[i]&&a.length>1&&(o=(o+1)%a.length),Lm[i]=o;let l=vn.createBufferSource(),c=vn.createGain();l.buffer=a[o].a,l.playbackRate.value=e*(1-s+Math.random()*2*s),c.gain.value=t*(.92+Math.random()*.16),l.connect(c),c.connect(Fr),l.start(r+n,a[o].o)}h(be,"play");var Bt={play:be,drone(){Um=!0,vn&&Fm()},whoosh(i=1){be("cut",.5,i)},heavy(){be("heavy",.85)},wind(i){i?be("growl",.95):Math.random()<.35&&be("effort",.35,.92)},glint(){be("glint",.5,1,0,.02)},clash(i){be(i?"perfect":"clash",i?1:.9),be("armor",.25,1,.05)},guard(){be("guard",1),be("armor",.3,.9,.06)},block(){be("block",1),be("armor",.35,1,.07)},flesh(i){be(i?"hitbig":"hit",i?1:.95)},grunt(i=.6){be("grunt",i)},effort(i=.5){be("effort",i)},hurt(){be("hurt",1),be("armor",.4,.85,.1)},brk(){be("break",1),be("grunt",.8,.85,.15)},roar(){be("roar",1)},slam(){be("slam",1)},boom(){be("boom",1)},stab(){be("stab",1),be("dying",.8,1,.2)},fall(){be("fall",1)},die(){be("fall",1,.95,.25),be("drum",.9,.8)},magic(){be("magic",.75)},combo(){be("drum",.75,1.1)},heart(){be("drum",.3,1.5),be("drum",.22,1.35,.2)},step(i=.35){be("step",i)},armor(i=.3){be("armor",i)},drum(){be("drum",.9)}};var dl=h(()=>new ln,"Q"),Ra=Math.PI/180,_d=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),eM=new Ot,nM=D(),Bm=D();function Pa(i,t,e=dl()){let n=i.clone().normalize(),s=nM.copy(t).addScaledVector(n,-n.dot(t)).normalize().clone();return e.setFromRotationMatrix(eM.makeBasis(n,s,Bm.crossVectors(n,s)))}h(Pa,"frame");var yd={root:[3,[0,-.095,0]],pel:[3,[0,-24,0]],spi:[3,[4,-6,0]],che:[3,[3,-10,0]],nec:[3,[0,16,0]],hea:[3,[3,18,0]],lc:[3,[0,0,4]],rc:[3,[0,0,-6]],lf:[3,[.16,.077,.26]],lfp:[3,[.25,0,1]],lt:[3,[0,2,0]],rf:[3,[-.22,.085,-.24]],rfp:[3,[-.7,0,.8]],rt:[3,[0,-52,0]],rh:[3,[-.5,1.27,.1]],rp:[3,[-.8,-.6,-.4]],d:[3,[-.36,.58,.73]],ed:[3,[0,0,0]],lh:[3,[.1,1.27,.45]],lp:[3,[.8,-.6,0]],n:[3,[.18,.1,1]],open:[1,[0]],two:[1,[0]],tw:[1,[0]]},Om=Object.keys(yd),vd=0,fn={};for(let i of Om)fn[i]=vd,vd+=yd[i][0];var Nn=vd,pl=h((i,t)=>{let e=new Float32Array(Nn);if(t)e.set(t);else for(let n of Om)e.set(yd[n][1],fn[n]);for(let n in i){if(fn[n]===void 0)throw Error("channel "+n);e.set(typeof i[n]=="number"?[i[n]]:i[n],fn[n])}return e},"pack");function Md(i,t,e={}){let n=t,s=i.map(([a,o,l])=>(n=pl(o,e.abs?t:n),{t:a,p:n,s:l})),r=s.length;return s.forEach((a,o)=>{if(a.m=new Float32Array(Nn),a.s||o===0||o===r-1)return;let l=s[o-1],c=s[o+1],u=a.t-l.t,f=c.t-a.t;for(let d=0;d<Nn;d++){let p=(a.p[d]-l.p[d])/u,x=(c.p[d]-a.p[d])/f;a.m[d]=p*x<=0?0:(p*f+x*u)/(u+f)}}),{K:s,len:s[r-1].t,...e}}h(Md,"clip");function ml(i,t,e){let n=i.K;if(t<=n[0].t)return e.set(n[0].p),e;if(t>=i.len)return e.set(n[n.length-1].p),e;let s=0;for(;n[s+1].t<t;)s++;let r=n[s],a=n[s+1],o=a.t-r.t,l=(t-r.t)/o,c=l*l,u=c*l,f=2*u-3*c+1,d=(u-2*c+l)*o,p=-2*u+3*c,x=(u-c)*o;for(let v=0;v<Nn;v++)e[v]=f*r.p[v]+d*r.m[v]+p*a.p[v]+x*a.m[v];return e}h(ml,"sample");var lu=class{static{h(this,"Body")}constructor(t,e=1){this.s=e,this.root=new Xe,this.g=new Xe,this.root.add(this.g),this.root.scale.setScalar(e);let n=this.b={},s=this.l=t.bones.map(([o,l,c])=>{let u=new pa;return u.name=o,u.userData.rest=D(...c),n[o]=u,u});t.bones.forEach(([o,l,c],u)=>{(l<0?this.g:s[l]).add(s[u]),s[u].position.copy(s[u].userData.rest),l>=0&&s[u].position.sub(s[l].userData.rest)}),this.root.updateMatrixWorld(!0),this.skel=new bo(s,s.map(o=>new Ot().makeTranslation(...o.userData.rest.clone().negate().toArray())));let r=h(o=>n[o].userData.rest,"H");this.H=r,this.hand=t.hand,this.W={},this.O={};for(let o of s)this.W[o.name]=dl(),this.O[o.name]=D();this.par={},t.bones.forEach(([o,l])=>this.par[o]=l<0?null:t.bones[l][0]);let a=this.L={};for(let o of["l","r"])for(let[l,c,u,f,d]of[["arm","ua","fa","ha",D(0,0,1)],["leg","th","sh","ft",D(0,0,-1)]]){let p=r(o+c),x=r(o+u),v=r(o+f),g=x.clone().sub(p),m=v.clone().sub(x),y=D().crossVectors(g,d).normalize();a[o+l]={a:o+c,b:o+u,c:o+f,l1:g.length(),l2:m.length(),iu:Pa(g,y).invert(),il:Pa(m,y).invert(),df:m.normalize()}}for(let o of["l","r"]){let l=t.hand[o],c=D(...l.a),u=D(...l.fd),f=a[o+"arm"].df,d=D(...l.palm).negate();l.ax=c,l.ih=Pa(c,u).invert(),l.ctr=D(...l.c).sub(r(o+"ha")),l.dor=d.addScaledVector(f,-d.dot(f)).normalize(),l.perp=D().crossVectors(f,D(.2,.9,.3)).normalize();for(let p of["grip","open"])l[p]=Object.fromEntries(Object.entries(l[p]).map(([x,v])=>[x,new ln(...v)]))}this.ang={l:0,r:0},this.sword=new Xe,this.sword.position.set(...t.sword[0]),this.sword.quaternion.set(...t.sword[1]),n.rha.add(this.sword),this.shield=new Xe,n.lfa.add(this.shield),this.add=[D(),D(),D()],this.av=[D(),D(),D()]}knock(t,e,n,s=1){this.av[0].add(D(t,e,n).multiplyScalar(.35*s)),this.av[1].add(D(t,e,n).multiplyScalar(s)),this.av[2].add(D(t,e,n).multiplyScalar(1.5*s))}springs(t){let e=[190,150,120],n=[17,14,11];for(let s=0;s<3;s++){let r=this.add[s],a=this.av[s];for(let o=0;o<2;o++)a.addScaledVector(r,-e[s]*t/2).multiplyScalar(Math.exp(-n[s]*t/2)),r.addScaledVector(a,t/2)}}solve(t){let e=h(b=>D(t[fn[b]],t[fn[b]+1],t[fn[b]+2]),"g"),{W:n,O:s,H:r,L:a}=this,o=h((b,w)=>{let S=w===void 0?null:this.add[w],M=t[fn[b]]+(S?S.x:0),C=t[fn[b]+1]+(S?S.y:0),_=t[fn[b]+2]+(S?S.z:0);return dl().setFromEuler(new Vn(M*Ra,C*Ra,_*Ra,"YXZ"))},"eu"),l=e("root");s.pelvis.copy(r("pelvis")).add(l),n.pelvis.copy(o("pel",0));let c=h((b,w)=>{let S=this.par[b];n[b].copy(n[S]).multiply(w),s[b].copy(r(b)).sub(r(S)).applyQuaternion(n[S]).add(s[S])},"ch");c("spine",o("spi")),c("chest",o("che",1)),c("neck",o("nec")),c("head",o("hea",2)),c("lclav",o("lc")),c("rclav",o("rc"));let u=h(b=>{let w=this.par[b];s[b].copy(r(b)).sub(r(w)).applyQuaternion(n[w]).add(s[w])},"pl0");for(let b of"lr")u(b+"ua"),u(b+"th");let f=h((b,w,S)=>{let M=a[b],C=s[M.a],_=w.clone().sub(C),A=M.l1+M.l2,P=_d(_.length(),.12,A*.992);_.normalize();let L=_d((M.l1*M.l1+P*P-M.l2*M.l2)/(2*M.l1*P),-1,1),N=S.clone().addScaledVector(_,-S.dot(_)).normalize(),G=C.clone().addScaledVector(_,L*M.l1).addScaledVector(N,Math.sqrt(1-L*L)*M.l1),k=C.clone().addScaledVector(_,P),B=G.clone().sub(C).normalize(),z=k.clone().sub(G).normalize(),X=D().crossVectors(B,z);return X.lengthSq()<1e-7&&X.crossVectors(N,B).negate(),X.normalize(),n[M.a].copy(Pa(B,X)).multiply(M.iu),n[M.b].copy(Pa(z,X)).multiply(M.il),s[M.b].copy(G),s[M.c].copy(k),z},"limb"),d=D(0,-.095,0),p=l.clone().sub(d);p.y*=.85;for(let b of["l","r"])f(b+"leg",e(b+"f"),e(b+"fp")),n[b+"ft"].copy(dl().setFromEuler(new Vn(t[fn[b+"t"]]*Ra,t[fn[b+"t"]+1]*Ra,t[fn[b+"t"]+2]*Ra,"YXZ")));let x=h((b,w,S,M,C)=>{let _=this.hand[b],A=M.clone().normalize(),P=f(b+"arm",w,S),L;for(let N=0;N<2;N++){let k=A.dot(P);if(Math.abs(k)>.9){let B=A.clone().addScaledVector(P,-k).normalize();A.copy(P).multiplyScalar(Math.sign(k)*.9).addScaledVector(B,Math.sqrt(1-.9*.9))}if(L=Pa(A,P.clone().add(C)).multiply(_.ih),N===0){let B=_.ctr.clone().applyQuaternion(L);P=f(b+"arm",w.clone().sub(B),S)}}return this.roll(b,P,_.perp.clone().applyQuaternion(n[b+"fa"]),_.perp.clone().applyQuaternion(L),.72),n[b+"ha"].copy(L),A},"held"),v=x("r",e("rh").add(p),e("rp"),e("d"),e("ed").multiplyScalar(1.6));if(this.D=v,t[fn.two]>.5){let b=this.hand.r,w=s.rha.clone().add(b.ctr.clone().applyQuaternion(n.rha));x("l",w.addScaledVector(v,-.15),e("lp"),v,D())}else{let b=this.hand.l,w=f("larm",e("lh").add(p),e("lp"));this.roll("l",w,b.dor.clone().applyQuaternion(n.lfa),e("n"),1),n.lha.copy(n.lfa)}let m=this.b,y=h(b=>{let w=this.par[b];m[b].quaternion.copy(w?n[w].clone().invert().multiply(n[b]):n[b])},"loc");for(let b of["pelvis","spine","chest","neck","head"])y(b);for(let b of"lr"){for(let C of["clav","ua","fa","ha","th","sh","ft"])y(b+C);let w=h((C,_,A)=>m[b+C].quaternion.identity().slerp(m[b+_].quaternion,A),"hf");w("pd","ua",.52),w("el","fa",.5),w("kn","sh",.5),w("ts","th",.62);let S=this.hand[b],M=b==="l"?_d(t[fn.open],0,1):0;for(let C in S.grip)m[C].quaternion.copy(S.grip[C]),M&&m[C].quaternion.slerp(S.open[C],M)}m.pelvis.position.copy(s.pelvis)}roll(t,e,n,s,r){n.addScaledVector(e,-n.dot(e)).normalize(),s=s.clone().addScaledVector(e,-s.dot(e)).normalize();let a=Math.atan2(Bm.crossVectors(n,s).dot(e),n.dot(s));for(;a-this.ang[t]>Math.PI;)a-=2*Math.PI;for(;a-this.ang[t]<-Math.PI;)a+=2*Math.PI;Math.abs(a)>4.2&&(a-=Math.sign(a)*2*Math.PI),this.ang[t]=a,this.W[t+"fa"].premultiply(dl().setFromAxisAngle(e,a*r))}mountShield(t,e=D(-.15,1,0)){let n=this.hand.l,s=this.L.larm,r=s.df,a=n.dor,o=s.l2,l=t.R,c=t.d,u=l<.24,f=n.ctr.clone().addScaledVector(r,o),d=u?f.dot(r):o*.8,p=Math.min(.95,(d-.06)/l),x=.074-(u?c-.012:c*(1-p*p)*.9),v=r.clone().multiplyScalar(d).addScaledVector(a,f.dot(a)*0+x),g=D().crossVectors(a,r);v.addScaledVector(g,f.dot(g)*.5);let m=(this.upL||D().crossVectors(r,a).multiplyScalar(-1)).clone();m.addScaledVector(a,-m.dot(a)).normalize(),this.shield.position.copy(v),this.shield.quaternion.setFromRotationMatrix(new Ot().makeBasis(D().crossVectors(m,a),m,a)),this.arme&&this.arme.removeFromParent();let y=this.arme=new Xe,b=new Oe({color:"#2e1c12",roughness:.8}),w=new Oe({color:"#6b675f",roughness:.45,metalness:.9}),S=h((_,A,P,L)=>{let N=new gs(new Ti(_),24,A,7),G=new Wt(N,P);y.add(G)},"tb"),M=n.ax.clone(),C=h(_=>{let A=_.clone().sub(v),P=A.dot(a),L=Math.hypot(A.dot(m),A.dot(D().crossVectors(m,a)))/l;return c*(1-Math.min(1,L*L))+.004-P},"back");for(let _ of[-1,1]){let A=f.clone().addScaledVector(M,_*.066),P=A.clone().addScaledVector(a,Math.max(.02,C(A)));S([A.clone().addScaledVector(M,-_*.02),A,A.clone().lerp(P,.5).addScaledVector(M,_*.012),P.clone().addScaledVector(M,_*.014)],.0062,w)}if(S([f.clone().addScaledVector(M,-.066),f,f.clone().addScaledVector(M,.066)],.0165,b),!u)for(let _ of[.36]){let A=r.clone().multiplyScalar(o*_),P=[];for(let L=0;L<=14;L++){let N=L/14*Math.PI,G=Math.cos(N),k=-Math.sin(N),B=A.clone().addScaledVector(g,G*.069).addScaledVector(a,k*.069);P.push(B)}for(let L of[0,14]){let N=P[L].clone();N.addScaledVector(a,Math.max(.015,C(N))),L?P.push(N):P.unshift(N)}for(let L of[-.012,0,.012])S(P.map(N=>N.clone().addScaledVector(r,L)),.0068,b)}this.b.lfa.add(y),y.traverse(_=>{_.isMesh&&(_.castShadow=!0)})}};function zm(i,t=1.12){let e=i.attributes.position;for(let n=0;n<e.count;n++)if(e.getY(n)<.064){let s=e.getY(n),r=1+(t-1)*Math.min(1,(.064-s)/.02);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r)}return e.needsUpdate=!0,i}h(zm,"fatGrip");var iM=pl({}),qi={lh:[.34,1.24,.24],n:[.75,.1,.65]},dn=h((i,t)=>Md(i,iM,t),"P"),H=1,er={stand:dn([[0,{root:[0,-.012,0],pel:[0,-4,0],spi:[0,0,0],che:[-2,-6,0],nec:[0,4,0],hea:[2,8,0],lf:[.15,.077,.07],rf:[-.17,.085,-.06],rt:[0,-26,0],lt:[0,12,0],rfp:[-.35,0,1],rh:[-.42,.93,.14],d:[-.26,-.6,.76],rp:[-.7,-.3,-.8],lh:[.44,.98,.12],n:[1,.08,.3],lp:[.8,-.2,-.8]},H],[1.9,{root:[.004,-.018,0],che:[0,-6,0]},H],[3.8,{root:[0,-.012,0],che:[-2,-6,0]},H]],{loop:1}),guard:dn([[0,{},H],[1.5,{root:[.008,-.104,.004],rh:[-.505,1.258,.105],lh:[.105,1.262,.452],che:[4,-9,0]},H],[3,{},H]].map(([i,t,e])=>[i,{...i===1.5?{}:{root:[0,-.095,0],rh:[-.5,1.27,.1],lh:[.1,1.27,.45],che:[3,-10,0]},...t},e]),{loop:1}),L:dn([[0,{}],[.11,{che:[2,-38,4],pel:[0,-34,0],rh:[-.5,1.44,-.1],d:[-.5,.62,-.6],...qi,root:[-.02,-.1,-.04]},H],[.185,{che:[5,-8,0],rh:[-.5,1.38,.22],d:[-.93,.22,.3],ed:[0,0,1],root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[7,14,-2],pel:[0,-8,0],rh:[-.14,1.3,.53],d:[-.15,.05,.99],ed:[1,0,0],root:[.02,-.14,.2],lf:[.17,.077,.47],nec:[0,8,0],hea:[3,-2,0]}],[.29,{che:[7,30,-4],pel:[0,0,0],rh:[.22,1.2,.42],d:[.9,-.16,.4],ed:[.4,0,-.9],hea:[3,-14,0]}],[.38,{che:[6,36,-4],rh:[.32,1.14,.24],d:[.8,-.3,-.52]},H],[.66,{},H]].map((i,t)=>t===6?[i[0],qn(),H]:i),{hit:.235}),R:dn([[0,{}],[.11,{che:[4,30,-4],pel:[0,-4,0],nec:[0,4,0],hea:[3,-12,0],rh:[.26,1.4,.26],d:[.62,.52,-.58],...qi,rp:[-.5,-.5,.5],root:[.02,-.1,-.02]},H],[.185,{che:[5,12,0],rh:[.14,1.36,.44],d:[.93,.2,.3],ed:[-.2,0,1],root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[6,-14,3],pel:[0,-20,0],nec:[0,12,0],hea:[3,10,0],rh:[-.16,1.3,.54],d:[.1,.05,.99],ed:[-1,0,0],root:[-.02,-.14,.2],lf:[.17,.077,.47]}],[.29,{che:[5,-34,5],pel:[0,-30,0],hea:[3,26,0],rh:[-.5,1.24,.32],d:[-.92,-.1,.36],ed:[-.4,0,-.9]}],[.38,{che:[4,-42,6],rh:[-.6,1.2,.08],d:[-.78,-.22,-.58],rp:[-.7,-.8,-.3]},H],[.66,qn(),H]],{hit:.235}),D:dn([[0,{}],[.13,{che:[-12,-22,0],pel:[0,-26,0],hea:[8,16,0],rc:[0,0,-22],rh:[-.24,1.82,0],d:[.12,.42,-.9],rp:[-1,.1,.4],...qi,root:[0,-.07,-.05]},H],[.2,{che:[2,-8,0],rh:[-.2,1.82,.28],d:[.06,.96,.28],ed:[0,0,1],root:[0,-.11,.1],lf:[.17,.13,.38]}],[.25,{che:[14,4,0],pel:[4,-12,0],rc:[0,0,-8],rh:[-.12,1.42,.56],d:[.03,.22,.97],ed:[0,-1,.2],root:[0,-.17,.21],lf:[.17,.077,.48]}],[.3,{che:[22,12,0],rh:[-.02,1.06,.48],d:[.05,-.55,.83],ed:[0,-.8,-.5]}],[.39,{che:[24,16,0],rh:[.06,.96,.36],d:[.14,-.82,.55],root:[0,-.21,.2]},H],[.7,qn(),H]],{hit:.25}),U:dn([[0,{}],[.12,{che:[14,-34,8],pel:[2,-32,0],hea:[-4,22,0],rh:[-.42,1.02,-.06],d:[-.4,-.74,-.54],...qi,root:[-.03,-.2,-.02]},H],[.185,{che:[10,-16,4],rh:[-.34,1.02,.28],d:[-.28,-.7,.66],ed:[0,.2,1],root:[0,-.18,.1],lf:[.17,.12,.38]}],[.235,{che:[-2,4,0],pel:[0,-12,0],rh:[-.14,1.3,.55],d:[-.05,.1,.99],ed:[0,1,0],root:[0,-.11,.19],lf:[.17,.077,.47]}],[.29,{che:[-12,16,-4],rc:[0,0,-18],rh:[-.02,1.64,.44],d:[.14,.86,.48],ed:[0,.5,-.9],root:[0,-.07,.2]}],[.38,{che:[-15,20,-4],rh:[.02,1.76,.26],d:[.24,.93,-.26],rp:[-1,-.2,.3]},H],[.68,qn(),H]],{hit:.235}),pL:dn([[0,{}],[.07,{che:[3,14,0],rh:[-.02,1.42,.46],d:[.42,.86,.28],ed:[1,0,.3],...qi,root:[.03,-.12,.04]},H],[.2,{rh:[.04,1.42,.44],root:[.04,-.12,0]},H],[.46,qn(),H]],{hit:.07}),pR:dn([[0,{}],[.07,{che:[3,-30,0],rh:[-.42,1.42,.42],d:[-.34,.88,.3],ed:[-1,0,.3],...qi,root:[-.03,-.12,.04]},H],[.2,{rh:[-.46,1.41,.38],root:[-.04,-.12,0]},H],[.46,qn(),H]],{hit:.07}),pU:dn([[0,{}],[.07,{che:[-8,-8,0],rc:[0,0,-16],rh:[-.32,1.74,.34],d:[.94,.2,.26],ed:[0,1,.2],rp:[-1,-.4,.1],...qi,root:[0,-.16,.02]},H],[.2,{rh:[-.3,1.64,.32],root:[0,-.21,-.01]},H],[.46,qn(),H]],{hit:.07}),pD:dn([[0,{}],[.07,{che:[12,-12,0],rh:[-.36,1.16,.44],d:[.74,-.62,.28],ed:[0,-1,.2],...qi,root:[0,-.17,.04]},H],[.2,{rh:[-.34,1.22,.4],root:[0,-.15,0]},H],[.46,qn(),H]],{hit:.07}),bounce:dn([[0,{}],[.06,{che:[-8,-30,4],hea:[-4,24,0],root:[0,-.08,-.14],rh:[-.58,1.4,-.04],d:[-.66,.74,-.1],...qi},H],[.17,{root:[-.02,-.13,-.19],rf:[-.24,.085,-.4],che:[4,-24,2]},H],[.46,qn(),H]]),block:dn([[0,{}],[.1,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],nec:[2,10,0],hea:[6,12,0],rh:[-.46,1.22,-.02],d:[-.12,.62,.76]},H]],{hold:1}),blockHit:dn([[0,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0]}],[.06,{lh:[-.02,1.34,.34],n:[.1,.34,1],root:[0,-.22,-.17],che:[12,-8,0],hea:[12,12,0]},H],[.3,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],hea:[6,12,0]},H]]),dL:dn([[0,{}],[.07,{root:[.1,-.24,0],che:[10,-14,-10],lf:[.44,.2,.2],lh:[.12,1.22,.4]}],[.2,{root:[.64,-.27,-.06],che:[14,-20,-16],pel:[0,-30,0],lf:[.88,.077,.16],rf:[.2,.16,-.22],rh:[-.4,1.2,.14],d:[-.1,.55,.83]}],[.3,{root:[.8,-.22,-.06],che:[8,-14,-6],rf:[.5,.085,-.26]},H],[.4,{root:[.74,-.16,-.04],lf:[.7,.16,.22]}],[.54,{root:[.18,-.15,0],che:[5,-8,6],lf:[.22,.077,.26],rf:[.1,.15,-.24]}],[.66,qn(),H]],{iv:[.02,.46]}),dR:dn([[0,{}],[.07,{root:[-.1,-.24,0],che:[10,-6,10],rf:[-.48,.2,-.16],lh:[.1,1.24,.42]}],[.2,{root:[-.64,-.27,-.06],che:[14,4,16],pel:[0,-16,0],rf:[-.92,.085,-.16],lf:[-.22,.16,.24],rh:[-.42,1.22,.1],d:[-.2,.55,.8]}],[.3,{root:[-.8,-.22,-.06],che:[8,0,6],lf:[-.52,.077,.22]},H],[.4,{root:[-.74,-.16,-.04],rf:[-.78,.16,-.2]}],[.54,{root:[-.18,-.15,0],che:[5,-10,-6],rf:[-.28,.085,-.24],lf:[-.06,.14,.26]}],[.66,qn(),H]],{iv:[.02,.46]}),hurt:dn([[0,{}],[.07,{che:[-22,10,8],nec:[-8,14,0],hea:[-16,20,6],root:[.02,-.1,-.2],rh:[-.62,1.3,-.06],d:[-.62,.5,.5],lh:[.4,1.2,.28],n:[.8,.1,.5]},H],[.2,{root:[0,-.2,-.3],che:[16,-4,0],nec:[6,14,0],hea:[14,14,0],rf:[-.24,.085,-.46]}],[.52,qn(),H]]),cast:dn([[0,{}],[.22,{che:[-4,10,0],pel:[0,-10,0],lh:[.28,1.16,.16],n:[1,0,.3],rh:[-.48,1.18,-.08],d:[-.3,.2,.92],root:[0,-.16,-.06]},H],[.4,{che:[4,-30,0],pel:[0,-26,0],nec:[0,20,0],hea:[3,24,0],lc:[0,-6,6],lh:[.1,1.5,.56],n:[.96,.2,.25],root:[0,-.12,.12],lf:[.16,.077,.36]},H],[.75,{lh:[.1,1.52,.57]},H],[1.05,qn(),H]],{hit:.4}),kill:dn([[0,{}],[.3,{che:[-6,-40,0],pel:[0,-38,0],hea:[4,34,0],rh:[-.42,1.4,-.22],d:[.14,-.1,.98],ed:[0,-1,0],rp:[-.8,.2,-.6],...qi,root:[0,-.14,-.08]},H],[.5,{rh:[-.42,1.4,-.24],root:[0,-.14,-.09]},H],[.6,{che:[10,6,0],pel:[0,-6,0],hea:[3,0,0],rh:[-.1,1.26,.56],d:[.02,-.3,.95],root:[0,-.22,.34],lf:[.17,.077,.62],rf:[-.2,.12,-.14],rt:[18,-30,0]},H],[1.35,{che:[12,10,0],rh:[-.1,1.24,.6],root:[0,-.24,.38]},H],[1.55,{che:[4,-34,4],pel:[0,-30,0],hea:[3,28,0],rh:[-.56,1.28,.06],d:[-.62,.1,.78],root:[0,-.12,.1]}],[1.8,{che:[2,-44,4],rh:[-.66,1.16,-.06],d:[-.7,-.5,.5],rf:[-.22,.085,-.24],rt:[0,-52,0],lf:[.16,.077,.3]},H],[2.12,{che:[4,-54,2],pel:[0,-42,0],nec:[0,18,0],hea:[4,38,0],rh:[-.6,1.46,-.18],d:[-.6,.42,-.68],rp:[-.8,-.1,-.6],root:[0,-.13,-.04]},H],[2.5,{che:[4,-58,2],rh:[-.6,1.48,-.22],root:[0,-.15,-.06]},H],[2.6,{che:[6,-12,0],pel:[0,-22,0],hea:[4,10,0],rh:[-.46,1.38,.24],d:[-.91,.04,.4],ed:[0,0,1],root:[0,-.16,.26],lf:[.17,.12,.5]}],[2.66,{che:[7,14,0],pel:[0,-8,0],hea:[4,-4,0],rh:[-.12,1.35,.55],d:[-.1,0,.99],ed:[1,0,0],root:[0,-.18,.32],lf:[.17,.077,.58]}],[2.73,{che:[7,34,0],hea:[6,-16,0],rh:[.26,1.31,.4],d:[.9,-.06,.42],ed:[.4,0,-.9]}],[2.88,{che:[6,44,0],rh:[.38,1.24,.18],d:[.78,-.2,-.58]},H],[3.5,{che:[7,40,0],root:[0,-.15,.3]},H],[4.5,{ed:[0,0,0],che:[8,-12,0],pel:[0,-14,0],root:[0,-.05,0],lf:[.15,.077,.1],rf:[-.17,.085,-.1],rh:[-.44,.98,.1],d:[-.22,-.66,.72],lh:[.34,1.06,.14],n:[1,.1,.4],nec:[4,6,0],hea:[10,8,0],rp:[-.7,-.4,-.6]},H]],{hit:.6,cut:2.655,hold:1}),die:dn([[0,{}],[.1,{che:[-18,0,6],hea:[-18,8,0],root:[0,-.12,-.16],rh:[-.6,1.24,0],d:[-.6,.3,.7],lh:[.44,1.1,.2],n:[.9,.1,.3]},H],[.5,{root:[0,-.5,-.06],che:[18,-6,0],pel:[8,-12,0],hea:[24,0,0],lf:[.16,.077,.22],lfp:[.2,0,1],rf:[-.18,.12,-.5],rt:[60,-10,0],rfp:[-.1,-.6,1],rh:[-.46,.98,.16],d:[-.25,-.5,.82],lh:[.36,.96,.28]}],[.95,{root:[0,-.53,-.04],che:[26,-6,0],hea:[30,0,0]},H],[1.45,{root:[.04,-.8,.26],pel:[66,-10,0],che:[12,-4,0],spi:[6,0,0],nec:[-6,10,0],hea:[-4,30,0],lf:[.2,.09,-.4],lt:[70,10,0],lfp:[.5,-.4,.6],rf:[-.22,.09,-.62],rt:[75,-10,0],rh:[-.52,.8,.62],d:[-.5,-.02,.86],lh:[.46,.78,.5],n:[.2,1,.1]},H]],{hold:1}),salute:dn([[0,{}],[.6,{root:[0,-.02,0],pel:[0,-6,0],che:[-4,-6,0],nec:[0,4,0],hea:[-4,6,0],lf:[.15,.077,.08],rf:[-.17,.085,-.08],rh:[-.18,1.4,.34],d:[.04,1,.06],lh:[.34,1.1,.16],n:[1,.1,.4]},H],[1.5,{},H],[2.1,qn(),H]])};function qn(){return Object.fromEntries(Object.entries({root:[0,-.095,0],pel:[0,-24,0],spi:[4,-6,0],che:[3,-10,0],nec:[0,16,0],hea:[3,18,0],lc:[0,0,4],rc:[0,0,-6],lf:[.16,.077,.26],lfp:[.25,0,1],lt:[0,2,0],rf:[-.22,.085,-.24],rfp:[-.7,0,.8],rt:[0,-52,0],rh:[-.5,1.27,.1],rp:[-.8,-.6,-.4],d:[-.36,.58,.73],ed:[0,0,0],lh:[.1,1.27,.45],lp:[.8,-.6,0],n:[.18,.1,1]}))}h(qn,"base");var km={two:1,root:[0,-.07,0],pel:[0,-20,0],spi:[6,-6,0],che:[8,-12,0],nec:[-4,18,0],hea:[4,16,0],lf:[.2,.077,.24],lfp:[.35,0,1],lt:[0,10,0],rf:[-.26,.085,-.24],rfp:[-.8,0,.7],rt:[0,-50,0],rh:[-.24,1.06,.32],rp:[-1,-.3,-.3],lp:[1,-.4,-.2],d:[-.34,-.52,.78],ed:[0,0,0]},sM=pl(km),ze=h((i,t)=>Md(i,sM,t),"Bc"),Rn=h(()=>({...km,two:1}),"rest"),bd=h((i,t,e={})=>ze([[0,{}],[.09,{che:[-16,0,0],hea:[-8,16,0],root:[0,-.06,-.14],rh:i,d:t,rp:[-1,-.2,0],...e},H],[.34,{root:[0,-.1,-.1]},H]],{hold:1}),"rec");function rM(){let i=h((t,e)=>ze([[0,{}],[.13,t],[.2,t,H],[.27,{...t,...e},H],[.5,{...t},H],[.85,Rn(),H]],{hit:.2}),"w");return{gL:i({che:[4,10,-4],pel:[0,-6,0],hea:[4,-4,0],rh:[.16,1.06,.42],d:[.16,.97,.12],rp:[-.6,-.6,.5],root:[.03,-.12,.02]},{che:[-4,-6,4],rh:[.06,1.08,.3],d:[-.1,.98,-.06],root:[-.05,-.12,-.12]}),gR:i({che:[4,-28,4],pel:[0,-26,0],hea:[4,24,0],rh:[-.36,1.06,.38],d:[-.18,.97,.12],root:[-.03,-.12,.02]},{che:[-4,-12,-4],rh:[-.28,1.08,.28],d:[.1,.98,-.06],root:[.05,-.12,-.12]}),gD:i({che:[-6,-8,0],hea:[-6,10,0],rc:[0,0,-18],lc:[0,0,16],rh:[-.34,1.62,.38],d:[.96,.14,.22],rp:[-1,-.1,.2],lp:[1,0,.2],root:[0,-.1,.02]},{che:[8,-8,0],rh:[-.32,1.46,.32],d:[.94,.02,.3],root:[0,-.24,-.06]}),gU:i({che:[14,-14,0],hea:[-4,14,0],rh:[-.26,1.12,.42],d:[.56,-.78,.26],root:[0,-.16,.02]},{che:[0,-10,0],rh:[-.24,1.26,.34],d:[.62,-.66,.4],root:[0,-.08,-.12]})}}h(rM,"wards");function aM(){let i={},t=h(f=>[[.56,{che:[20,-14+f*14,f*-5],pel:[3,-18,0],nec:[2,10,0],hea:[12,10,f*-4],rc:[0,0,-6],lc:[0,0,4],spi:[6,-6,0],root:[f*.08,-.21,-.18],rh:[-.28,1.02,.32],d:[-.34,-.52,.78],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.85,{che:[15,-12+f*6,f*3],hea:[4,12,0],root:[f*.02,-.17,-.14]},H],[1.15,{che:[21,-16,f*-2],root:[f*.05,-.2,-.17],rh:[-.27,.99,.34]},H],[1.6,{che:[14,-12,0],hea:[2,14,0],root:[0,-.15,-.12]},H]],"off"),e={che:[-8,-50,16],pel:[-4,-38,6],nec:[-6,2,8],hea:[-10,-18,18],root:[-.11,-.09,-.15],rh:[-.48,1.14,.18],d:[-.9,-.04,.42]},n={che:[-8,36,-16],pel:[-4,8,-6],nec:[-6,6,-8],hea:[-10,34,-18],root:[.11,-.09,-.15],rh:[.12,1.16,.3],d:[.8,.06,.58],rp:[-.6,-.5,.5]},s={che:[40,-8,0],pel:[10,-16,0],spi:[12,-6,0],nec:[10,6,0],hea:[30,8,0],root:[0,-.28,-.06],rh:[-.2,.86,.4],d:[-.16,-.74,.64]},r={che:[-32,-6,5],pel:[-6,-16,0],spi:[-8,-4,0],nec:[-16,8,0],hea:[-30,8,6],root:[0,-.03,-.2],rh:[-.36,1.42,.12],d:[-.64,.74,.1],rp:[-1,-.2,0]},a=h((f,d,p,x)=>ze([[0,{}],[.065,f,H],[.17,{...f,...x}],[.27,p],...t(d)],{hold:1}),"hit");i.hL=a(e,-1,{rf:[-.42,.085,-.46],root:[-.17,-.18,-.22]},{rf:[-.36,.17,-.38],che:[4,-52,18],root:[-.16,-.14,-.21],hea:[6,-26,16]}),i.hR=a(n,1,{rf:[-.12,.085,-.5],root:[.17,-.18,-.22]},{rf:[-.18,.17,-.4],lf:[.3,.077,.2],che:[4,40,-18],root:[.16,-.14,-.21],hea:[6,38,-16]}),i.hD=a(s,0,{rf:[-.28,.085,-.4],root:[0,-.34,-.14]},{rf:[-.27,.13,-.32],che:[46,-8,2],root:[0,-.36,-.1]}),i.hU=a(r,0,{rf:[-.28,.085,-.54],root:[0,-.14,-.3]},{rf:[-.28,.18,-.44],che:[-26,-8,5],root:[0,-.07,-.29]}),i.stum=ze([[0,{}],[.07,{...r,che:[-36,14,-10],hea:[-34,20,-10],root:[.03,-.05,-.22],rh:[-.52,1.34,0],d:[-.92,.3,.1]},H],[.2,{rf:[-.32,.2,-.52],root:[.05,-.1,-.36],che:[-24,18,-12]}],[.3,{rf:[-.34,.085,-.68],root:[.05,-.18,-.46]}],[.42,{lf:[.28,.17,-.02],che:[8,6,-6],hea:[10,10,0],root:[.03,-.22,-.5]}],[.54,{lf:[.3,.077,-.14],root:[.02,-.26,-.5],che:[26,-6,0],pel:[4,-16,0],spi:[6,-6,0],nec:[4,8,0],hea:[16,8,0],rh:[-.34,.98,.26],d:[-.56,-.56,.6]}],[.9,{che:[18,-12,2],root:[0,-.2,-.46]},H],[1.25,{che:[25,-10,-2],root:[.02,-.24,-.48]},H],[1.7,{che:[16,-12,0],hea:[4,12,0],root:[0,-.17,-.44]},H]],{hold:1});let o=h((f,d,p,x={})=>ze([[0,{}],[.085,{che:[-20,p*26-8,p*-8],pel:[-4,p*10-16,0],hea:[-14,10-p*10,p*-8],root:[p*.04,-.06,-.18],rh:f,d,rp:[-1,-.2,0],...x},H],[.22,{rf:[-.3,.19,-.44],root:[p*.08,-.12,-.3],che:[-10,p*34-8,p*-10]}],[.33,{rf:[-.31,.085,-.56],root:[p*.08,-.2,-.34]}],[.6,{che:[22,-6+p*12,p*-4],pel:[3,-16,0],nec:[2,8,0],hea:[14,8,0],rc:[0,0,-6],lc:[0,0,4],root:[p*.05,-.24,-.28],rh:[-.3,1,.28],d:[-.44,-.58,.68],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.95,{che:[15,-12,p*3],root:[0,-.18,-.22],hea:[6,12,0]},H],[1.3,{che:[22,-10,p*-2],root:[p*.03,-.22,-.25]},H],[1.8,{che:[13,-12,0],hea:[2,14,0],root:[0,-.15,-.18]},H]],{hold:1}),"rl");i.reL=o([-.4,1.42,.1],[-.76,.62,-.18],-1),i.reR=o([.28,1.42,.16],[.76,.62,-.18],1,{rp:[-.6,-.5,.6]}),i.reD=o([-.08,1.76,.06],[.1,.72,-.68],0,{rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),i.reU=o([-.3,.98,.16],[-.58,-.62,.52],-.6,{che:[10,-30,8]}),i.over=ze([[0,{}],[.16,{che:[30,20,-8],pel:[6,4,0],hea:[14,-6,0],root:[.1,-.22,.1],rh:[.16,.94,.4],d:[.6,-.58,.55],rp:[-.8,-.4,.3]}],[.34,{rf:[-.06,.15,.16],root:[.14,-.28,.14],che:[36,26,-10]}],[.46,{rf:[0,.085,.3],root:[.12,-.3,.16]}],[.8,{che:[26,8,-4],pel:[4,-4,0],hea:[6,4,0],root:[.06,-.24,.08],rh:[-.04,.98,.36],d:[.18,-.66,.73]},H],[1.15,{rf:[-.18,.15,-.06],che:[20,-4,0],root:[.02,-.2,0]}],[1.3,{rf:[-.26,.085,-.22],root:[0,-.18,-.04]}],[1.9,{che:[13,-12,0],root:[0,-.14,-.04],rh:[-.22,1.04,.32],d:[-.24,-.5,.83]},H]],{hold:1});let l={root:[0,-.4,.1],che:[34,0,0],pel:[8,-6,0],hea:[-6,4,0],rh:[-.03,.92,.44],d:[0,-.62,.78],lf:[.22,.077,.4],rf:[-.28,.085,-.16]};i.stuck=ze([[0,l],[.3,{root:[-.02,-.3,-.02],che:[22,-8,4],hea:[6,8,0]},H],[.46,{root:[0,-.36,.06],che:[33,2,-2]}],[.72,{root:[.03,-.27,-.06],che:[18,8,-5],hea:[8,0,0]},H],[.88,{root:[0,-.35,.04],che:[32,0,2]}],[1.18,{root:[-.02,-.26,-.08],che:[14,-8,4],hea:[4,10,0]},H],[1.34,{root:[0,-.14,-.2],che:[-14,-14,0],hea:[-6,12,0],rh:[-.2,1.24,.26],d:[-.3,.3,.9],rf:[-.28,.085,-.36]},H],[1.8,Rn(),H]],{hold:1}),i.regain=ze([[0,{root:[0,-.19,-.16],che:[18,-12,0],hea:[8,12,0],rh:[-.28,1,.32],d:[-.34,-.52,.78],rf:[-.3,.085,-.42]}],[.16,{rf:[-.28,.14,-.32],root:[0,-.14,-.08],che:[4,-18,0],rh:[-.34,1.16,.28],d:[-.62,.3,.72]}],[.3,{rf:[-.26,.085,-.24],root:[0,-.1,.02],che:[2,-16,0],hea:[-4,16,0],rh:[-.26,1.14,.38],d:[-.1,.86,.5]},H],[.55,{},H],[.9,Rn(),H]]);let c={root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},u=h(f=>ze([[0,c],[.065,f,H],[.22,{...f,hea:c.hea,root:[f.root[0]*1.2,-.54,f.root[2]-.04]}],[.52,c,H],[1,{...c,che:[28,0,0],root:[0,-.52,-.1]},H],[1.5,c,H]],{hold:1}),"kn");return i.kL=u({...c,che:[4,-38,20],nec:[0,-6,10],hea:[-4,-34,20],root:[-.12,-.48,-.16]}),i.kR=u({...c,che:[4,36,-22],nec:[0,8,-10],hea:[-4,36,-20],root:[.12,-.48,-.16]}),i.kD=u({...c,che:[46,0,0],nec:[16,4,0],hea:[34,4,0],root:[0,-.6,-.06]}),i.kU=u({...c,che:[-22,4,4],nec:[-14,4,0],hea:[-32,4,6],root:[0,-.44,-.22],rh:[-.34,1.02,.3],d:[-.44,-.62,.64]}),i}h(aM,"reels");var Yi={recR:bd([.28,1.42,.2],[.72,.66,-.12],{che:[-14,28,-6],hea:[-6,-18,0],rp:[-.6,-.5,.6]}),recD:bd([-.06,1.76,.1],[.1,.8,-.55],{che:[-22,-8,0],rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),recU:bd([-.24,1.02,.22],[-.5,-.5,.7],{che:[14,-24,8],root:[0,-.2,-.16]}),guard:ze([[0,Rn(),H],[.3,{lf:[.29,.125,.28],root:[.03,-.08,.01],che:[9,-9,1]}],[.55,{lf:[.36,.077,.29],root:[.09,-.105,.02],rh:[-.2,1.09,.34],d:[-.26,-.4,.88]}],[.85,{rf:[-.16,.14,-.2],root:[.14,-.085,.02],che:[7,-7,2]}],[1.1,{rf:[-.09,.085,-.22],root:[.15,-.105,.02],rh:[-.18,1.13,.33],d:[-.3,-.28,.91]}],[1.6,{root:[.13,-.09,.03],che:[10,-10,0]},H],[1.95,{rf:[-.2,.14,-.21],root:[.08,-.08,.02]}],[2.2,{rf:[-.28,.085,-.24],root:[.03,-.105,.01],rh:[-.22,1.1,.33],d:[-.36,-.4,.84]}],[2.55,{lf:[.26,.13,.26],root:[-.01,-.085,0],che:[8,-13,-1]}],[2.8,{lf:[.2,.077,.24],root:[-.02,-.1,0],rh:[-.25,1.04,.32],d:[-.36,-.54,.76]}],[3.4,Rn(),H]],{loop:1}),...rM(),...aM(),L:ze([[0,{}],[.55,{che:[4,-44,5],pel:[0,-38,0],hea:[2,38,0],rh:[-.38,1.34,-.06],d:[-.52,.46,-.72],root:[-.04,-.1,-.1]},H],[.8,{che:[4,-48,5],rh:[-.39,1.36,-.09],root:[-.05,-.12,-.13]},H],[.91,{che:[7,-16,0],pel:[0,-24,0],hea:[3,18,0],rh:[-.36,1.28,.28],d:[-.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,10,-3],pel:[0,-6,0],hea:[3,0,0],rh:[-.06,1.22,.5],d:[-.12,0,.99],ed:[1,0,0],root:[.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,30,-5],pel:[0,8,0],hea:[3,-18,0],rh:[.26,1.18,.4],d:[.9,-.08,.42],ed:[.4,0,-.9],lp:[1,-.2,-.5]}],[1.18,{che:[8,40,-6],rh:[.36,1.16,.14],d:[.74,.02,-.67]},H],[1.7,Rn(),H]],{hit:.97,wind:.8}),R:ze([[0,{}],[.55,{che:[4,36,-5],pel:[0,14,0],hea:[2,-26,0],rh:[.26,1.36,.14],d:[.58,.46,-.67],rp:[-.6,-.5,.6],lp:[1,-.2,-.6],root:[.04,-.1,-.1]},H],[.8,{che:[4,40,-5],rh:[.28,1.38,.11],root:[.05,-.12,-.13]},H],[.91,{che:[7,12,0],pel:[0,4,0],hea:[3,-8,0],rh:[.26,1.28,.34],d:[.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,-12,3],pel:[0,-12,0],hea:[3,10,0],rh:[-.04,1.22,.5],d:[.12,0,.99],ed:[-1,0,0],root:[-.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,-32,5],pel:[0,-28,0],hea:[3,28,0],rh:[-.34,1.18,.34],d:[-.92,-.06,.38],ed:[-.4,0,-.9],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[1.18,{che:[8,-44,6],rh:[-.42,1.16,.06],d:[-.72,.02,-.69]},H],[1.7,Rn(),H]],{hit:.97,wind:.8}),D:ze([[0,{}],[.6,{che:[-14,-10,0],pel:[-4,-14,0],hea:[12,10,0],rc:[0,0,-20],lc:[0,0,20],rh:[-.08,1.8,.08],d:[.06,.36,-.93],rp:[-1,.1,.5],lp:[1,.1,.5],root:[0,-.04,-.1]},H],[.86,{che:[-17,-10,0],rh:[-.08,1.82,.05],root:[0,-.03,-.13]},H],[.95,{che:[4,-4,0],rh:[-.07,1.78,.32],d:[.02,.96,.28],ed:[0,0,1],root:[0,-.1,.1],lf:[.2,.14,.38]}],[1,{che:[16,2,0],pel:[6,-8,0],hea:[-2,6,0],rc:[0,0,-6],lc:[0,0,6],rh:[-.05,1.38,.52],d:[.01,.18,.98],ed:[0,-1,.2],root:[0,-.18,.22],lf:[.2,.077,.48]}],[1.05,{che:[28,4,0],rh:[-.03,.98,.46],d:[0,-.5,.87],ed:[0,-.8,-.5],root:[0,-.24,.24]}],[1.22,{che:[30,4,0],rh:[-.03,.92,.44],d:[0,-.6,.8],root:[0,-.27,.24]},H],[1.45,{},H],[1.95,Rn(),H]],{hit:1,wind:.86,slam:1.06}),U:ze([[0,{}],[.55,{che:[20,-38,10],pel:[4,-36,0],hea:[-8,30,0],rh:[-.34,.98,0],d:[-.5,-.52,-.69],root:[-.04,-.24,-.06]},H],[.8,{che:[22,-42,10],rh:[-.35,.96,-.04],root:[-.05,-.27,-.09]},H],[.91,{che:[12,-18,4],pel:[2,-24,0],rh:[-.28,1,.3],d:[-.4,-.62,.68],ed:[0,.2,1],root:[0,-.2,.12],lf:[.2,.14,.38]}],[.97,{che:[0,2,0],pel:[0,-10,0],hea:[2,8,0],rh:[-.06,1.26,.52],d:[-.05,.08,.99],ed:[0,1,0],root:[0,-.12,.21],lf:[.2,.077,.48]}],[1.03,{che:[-10,14,-4],rc:[0,0,-16],lc:[0,0,14],rh:[.04,1.62,.4],d:[.18,.86,.48],ed:[0,.5,-.9],root:[0,-.06,.22],rp:[-1,-.2,.3],lp:[1,-.2,.3]}],[1.18,{che:[-14,20,-4],rh:[.06,1.74,.18],d:[.26,.9,-.35]},H],[1.75,Rn(),H]],{hit:.97,wind:.8}),slam:ze([[0,{}],[.45,{root:[0,-.34,-.1],che:[20,-12,0],hea:[-10,12,0],rh:[-.22,1.1,.3],d:[-.3,.6,.74]},H],[.7,{root:[0,-.38,-.14],che:[24,-12,0]},H],[.88,{root:[0,.3,.1],che:[-16,-6,0],hea:[14,6,0],rc:[0,0,-22],lc:[0,0,22],rh:[-.06,1.8,.05],d:[.04,.4,-.91],rp:[-1,.1,.5],lp:[1,.1,.5],lf:[.18,.55,.14],lt:[30,6,0],rf:[-.22,.48,-.16],rt:[40,-30,0]}],[1.04,{root:[0,.36,.34],che:[-12,-4,0],rh:[-.06,1.82,.14],d:[.02,.8,-.6],lf:[.18,.5,.46]}],[1.14,{root:[0,-.16,.46],che:[18,0,0],hea:[-4,4,0],rh:[-.04,1.36,.5],d:[0,.12,.99],ed:[0,-1,.2],lf:[.22,.077,.74],lt:[0,8,0],rf:[-.28,.085,.1],rt:[0,-40,0]}],[1.19,{root:[0,-.42,.5],che:[36,0,0],rh:[-.03,.94,.46],d:[0,-.52,.85]}],[1.6,{root:[0,-.4,.48],che:[34,0,0]},H],[2.3,Rn(),H]],{hit:1.15,wind:.7,slam:1.19,red:1}),spin:ze([[0,{}],[.5,{che:[10,-46,6],pel:[0,-44,0],hea:[2,44,0],rh:[-.4,1.14,-.06],d:[-.72,.1,-.68],root:[-.04,-.22,-.08]},H],[.78,{che:[10,-50,6],rh:[-.41,1.14,-.09]},H],[.9,{tw:60,che:[10,-20,0],pel:[0,-20,0],hea:[2,16,0],rh:[-.36,1.2,.26],d:[-.94,.04,.32],ed:[0,0,1],root:[0,-.16,.06]}],[1.06,{tw:220,rh:[-.34,1.22,.28],d:[-.94,.02,.34],root:[0,-.14,.18],lf:[.24,.12,.1],rf:[-.26,.1,-.06]}],[1.18,{tw:350,che:[10,4,0],pel:[0,-6,0],rh:[-.08,1.22,.5],d:[-.14,0,.99],ed:[1,0,0],root:[0,-.16,.26],lf:[.22,.077,.46],rf:[-.28,.085,-.18]}],[1.25,{tw:360,che:[10,30,-5],rh:[.26,1.18,.38],d:[.9,-.08,.42],hea:[3,-18,0]}],[1.45,{tw:360,che:[10,40,-6],rh:[.36,1.14,.12],d:[.74,0,-.67]},H],[2.1,{...Rn(),tw:360},H]],{hit:1.18,wind:.78,red:1}),kick:ze([[0,{}],[.35,{root:[.1,-.1,-.06],che:[-4,14,0],pel:[0,10,0],rf:[-.12,.5,0],rt:[30,-10,0],rfp:[-.2,.2,1],rh:[-.1,1.3,.28],d:[.5,.8,.3]},H],[.52,{root:[.11,-.1,-.1],rf:[-.1,.62,.02]},H],[.62,{root:[.1,-.08,.26],che:[-16,-6,0],pel:[-10,-10,0],rf:[-.06,1,.98],rt:[-30,0,0]},H],[.74,{},H],[.98,{root:[.04,-.14,.1],rf:[-.22,.1,.16],rt:[0,-20,0],che:[8,-12,0],pel:[0,-16,0]}],[1.45,Rn(),H]],{hit:.61,wind:.52,red:1}),parried:ze([[0,{}],[.09,{che:[-16,-26,6],hea:[-8,24,0],root:[-.03,-.06,-.14],rh:[-.36,1.4,.16],d:[-.7,.66,-.1],rp:[-1,-.2,0]},H],[.34,{che:[4,-22,2],root:[-.02,-.1,-.1],rh:[-.36,1.28,.14],d:[-.66,.5,.3]},H]],{hold:1}),open:ze([[0,{}],[.28,{root:[0,-.2,-.1],che:[26,-6,0],pel:[4,-16,0],nec:[8,8,0],hea:[16,8,0],rh:[-.16,.96,.4],d:[-.12,-.62,.77]},H],[1,{root:[0,-.23,-.1],che:[29,-5,2]},H],[1.8,{root:[0,-.2,-.1],che:[26,-6,0]},H]],{hold:1}),broken:ze([[0,{}],[.1,{che:[-26,8,6],hea:[-22,0,8],root:[.02,-.1,-.22],rh:[-.5,1.3,.04],d:[-.8,.1,.55]},H],[.5,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},H],[1.3,{root:[0,-.52,-.1],che:[28,0,-1]},H],[2.1,{root:[0,-.5,-.1],che:[24,0,-3]},H]],{hold:1}),rise:ze([[0,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],hea:[18,4,0],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]}],[.55,Rn(),H]]),roar:ze([[0,{}],[.45,{root:[0,-.22,-.04],che:[30,-6,0],hea:[20,6,0],rh:[-.16,1.06,.36],d:[-.1,-.5,.86]},H],[.8,{two:1,root:[0,-.02,.04],che:[-26,0,0],spi:[-8,0,0],nec:[-12,4,0],hea:[-22,4,0],rh:[-.44,1.36,.2],d:[-.62,.76,.18],rp:[-1,-.2,-.2]},H],[1.9,{che:[-30,4,0],hea:[-26,0,0]},H],[2.4,Rn(),H]],{hit:.8}),lunge:ze([[0,{}],[.45,{two:0,che:[6,-50,4],pel:[2,-44,0],hea:[2,44,0],rh:[-.46,1.22,-.16],d:[.1,.02,.99],ed:[0,-1,0],rp:[-.9,-.1,-.5],root:[-.02,-.22,-.16],rf:[-.28,.085,-.36]},H],[.72,{che:[6,-54,4],rh:[-.47,1.24,-.2],root:[-.02,-.25,-.2]},H],[.8,{root:[0,-.2,.16],lf:[.2,.17,.5],che:[8,-26,0],pel:[2,-24,0],rh:[-.34,1.26,.2]}],[.87,{che:[14,20,0],pel:[4,2,0],hea:[2,-16,0],rh:[-.08,1.3,.66],d:[.04,.04,.99],root:[.02,-.26,.42],lf:[.2,.077,.7],rf:[-.26,.1,-.1],rt:[24,-40,0]}],[1.1,{che:[16,24,0],root:[.02,-.28,.44]},H],[1.65,{...Rn(),two:0},H]],{hit:.87,wind:.72,red:1}),maim:ze([[0,{two:0}],[.08,{two:0,che:[-22,42,-16],pel:[-4,10,-6],hea:[-22,34,-16],root:[.07,-.08,-.2],rh:[-.52,1.22,.08],d:[-.82,.12,.55],lh:[.66,1.4,-.14],lp:[.8,-.3,-.4]},H],[.24,{rf:[-.31,.19,-.44],root:[.06,-.15,-.32],che:[4,30,-10]}],[.36,{rf:[-.32,.085,-.56],root:[.03,-.26,-.34]}],[.72,{che:[34,14,-4],pel:[4,-6,0],spi:[8,0,0],hea:[18,34,-8],nec:[6,12,0],root:[0,-.32,-.26],rh:[-.46,.92,.1],d:[-.44,-.8,.4],lh:[.36,1.06,.4],lp:[.9,-.2,-.3]},H],[1.25,{che:[29,18,-6],hea:[14,40,-8],lh:[.37,1.14,.4],root:[0,-.29,-.24]},H],[1.55,{che:[26,2,-2],hea:[-6,10,0],root:[0,-.26,-.18]}],[1.85,{che:[-26,2,0],spi:[-8,0,0],pel:[0,-14,0],nec:[-10,4,0],hea:[-24,4,0],root:[0,-.06,.06],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12],rp:[-1,-.2,-.2],lh:[.62,1.04,-.2]},H],[2.7,{che:[-29,5,0],hea:[-27,0,0]},H],[3.15,{...Rn(),two:0},H]],{hit:1.88,own:1}),bare:ze([[0,{two:0}],[.07,{two:0,che:[-20,-34,12],nec:[-10,-20,12],hea:[-24,-46,22],pel:[-4,-26,0],root:[-.08,-.07,-.2],rh:[-.5,1.3,.06],d:[-.8,.4,.3]},H],[.24,{rf:[-.34,.19,-.46],root:[-.1,-.16,-.32],che:[4,-44,12]}],[.36,{rf:[-.36,.085,-.56],root:[-.08,-.26,-.34]}],[.75,{che:[30,-40,8],spi:[8,-6,0],nec:[8,-12,4],hea:[18,-34,8],root:[-.05,-.3,-.28],rh:[-.44,.94,.12],d:[-.46,-.78,.42]},H],[1.15,{che:[27,-38,7],hea:[16,-30,8]},H],[1.7,{che:[20,-6,2],nec:[-2,16,0],hea:[-13,30,4],root:[0,-.22,-.2],pel:[0,-14,0]},H],[2.35,{che:[18,-5,1],hea:[-15,31,7],nec:[-3,17,1]},H],[2.65,{che:[-24,0,0],spi:[-8,0,0],nec:[-8,4,0],hea:[-18,6,0],root:[0,-.06,.04],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12]},H],[3.3,{che:[-27,3,0],hea:[-20,2,0]},H],[3.7,{...Rn(),two:0},H]],{hit:2.66}),kneel:ze([[0,{}],[.12,{che:[-22,6,6],hea:[-20,0,6],root:[.02,-.12,-.18]},H],[.6,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]},H],[1.4,{che:[26,0,2],root:[0,-.54,-.04]},H],[2.2,{che:[20,0,0],root:[0,-.52,-.04]},H]],{hold:1}),impaled:ze([[0,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]}],[.07,{che:[-20,0,0],nec:[-12,0,0],hea:[-26,0,0],root:[0,-.46,-.14],rh:[-.36,1,.3],d:[-.55,-.6,.58]},H],[.75,{che:[-13,0,0],hea:[-6,0,0],root:[0,-.5,-.12]},H],[1.15,{che:[16,0,3],hea:[20,0,0],root:[0,-.54,-.05]},H],[1.75,{che:[2,0,0],nec:[-6,0,0],hea:[-12,4,0],root:[0,-.51,-.08]},H],[2.6,{che:[5,0,0],hea:[-9,4,0]},H]],{hold:1}),topple:ze([[0,{root:[0,-.51,-.08],pel:[4,-6,0],che:[4,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.36,1,.3],d:[-.55,-.6,.58]}],[.1,{che:[-6,8,-6],root:[.02,-.5,-.1]},H],[.55,{che:[3,2,3],root:[0,-.53,-.07]},H],[1,{root:[.04,-.6,.04],che:[24,0,0]}],[1.5,{root:[.06,-.84,.4],pel:[74,-6,0],che:[10,0,0],spi:[4,0,0],nec:[-4,10,0],hea:[-4,34,0],lf:[.26,.09,-.42],lt:[75,10,0],lfp:[.6,-.4,.6],rf:[-.26,.09,-.6],rt:[78,-10,0],rh:[-.34,.72,.72],d:[-.3,-.02,.95]},H]],{hold:1})};function oM(i={}){let t=i.T??1,e=i.L??.66,n=i.B??.6,s=i.lift??.085,r=32,a=Math.PI*2,o=h(p=>p*p*(3-2*p),"ss"),l=h((p,x,v)=>Math.max(x,Math.min(v,p)),"cl"),c=h(p=>{p=(p%1+1)%1;let x=e*.47,v=-e*.53;if(p<n){let y=p/n,b=x+(v-x)*y,w=o(l((y-.72)/.28,0,1)),S=1-o(l(y/.16,0,1));return[b,.077+w*.05,-11*S+30*w]}let g=(p-n)/(1-n),m=o(o(g)*.75+g*.25);return[v+(x-v)*m,.077+.05*(1-o(l(g/.3,0,1)))+s*Math.sin(Math.PI*Math.min(1,g*1.1))**1.4,30*(1-o(l(g/.45,0,1)))-12*o(l((g-.55)/.45,0,1))]},"foot"),u=h(p=>{let x=p/t,[v,g,m]=c(x),[y,b,w]=c(x+.5),S=n/2,M=Math.cos(a*2*(x-S)),C=Math.cos(a*(x-S)),_=Math.sin(a*x+.4);return{root:[.022*C,-.058+.024*M,.012*M],pel:[2+1.5*M,-7*_,-3*C],spi:[3,3*_,1.2*C],che:[2,6*_-2,1.5*C],nec:[0,-1.5*_,0],hea:[1-1.2*M,1.5*_+2,-1.5*C],lf:[.115,g,v],lfp:[.18,0,1],lt:[m,7,0],rf:[-.125,b,y],rfp:[-.18,0,1],rt:[w,-9,0],rh:[-.4,.93+.012*M,.12+.1*_],rp:[-.7,-.35,-.7],d:[-.24,-.62,.74+.14*_],lh:[.41,.99+.01*M,.12-.05*_],lp:[.8,-.25,-.75],n:[1,.1,.28]}},"pose"),f=h(p=>pl(u(p)),"at"),d=[];for(let p=0;p<=r;p++){let x=p/r*t,v=f(x),g=f(x-.001),m=f(x+.001),y=new Float32Array(v.length);for(let b=0;b<v.length;b++)y[b]=(m[b]-g[b])/.002;d.push({t:x,p:v,m:y})}return{K:d,len:t,loop:1,speed:e/(n*t)}}h(oM,"gait");er.walk=oM();var cu=class extends Vo{static{h(this,"HDRLoader")}constructor(t){super(t),this.type=Ke}parse(t){let a=h(function(_,A){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},"rgbe_error"),o=1,l=2,c=4,u=`
`,f=h(function(_,A,P){A=A||1024;let N=_.pos,G=-1,k=0,B="",z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(N,N+128)));for(;0>(G=z.indexOf(u))&&k<A&&N<_.byteLength;)B+=z,k+=z.length,N+=128,z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(N,N+128)));return-1<G?(P!==!1&&(_.pos+=k+G+1),B+z.slice(0,G)):!1},"fgets"),d=h(function(_){let A=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,G=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,k={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},B,z;for((_.pos>=_.byteLength||!(B=f(_)))&&a(1,"no header found"),(z=B.match(A))||a(3,"bad initial token"),k.valid|=o,k.programtype=z[1],k.string+=B+`
`;B=f(_),B!==!1;){if(k.string+=B+`
`,B.charAt(0)==="#"){k.comments+=B+`
`;continue}if((z=B.match(P))&&(k.gamma=parseFloat(z[1])),(z=B.match(L))&&(k.exposure=parseFloat(z[1])),(z=B.match(N))&&(k.valid|=l,k.format=z[1]),(z=B.match(G))&&(k.valid|=c,k.height=parseInt(z[1],10),k.width=parseInt(z[2],10)),k.valid&l&&k.valid&c)break}return k.valid&l||a(3,"missing format specifier"),k.valid&c||a(3,"missing image size specifier"),k},"RGBE_ReadHeader"),p=h(function(_,A,P){let L=A;if(L<8||L>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);L!==(_[2]<<8|_[3])&&a(3,"wrong scanline width");let N=new Uint8Array(4*A*P);N.length||a(4,"unable to allocate buffer space");let G=0,k=0,B=4*L,z=new Uint8Array(4),X=new Uint8Array(B),rt=P;for(;rt>0&&k<_.byteLength;){k+4>_.byteLength&&a(1),z[0]=_[k++],z[1]=_[k++],z[2]=_[k++],z[3]=_[k++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=L)&&a(3,"bad rgbe scanline format");let ct=0,dt;for(;ct<B&&k<_.byteLength;){dt=_[k++];let Lt=dt>128;if(Lt&&(dt-=128),(dt===0||ct+dt>B)&&a(3,"bad scanline data"),Lt){let Jt=_[k++];for(let Me=0;Me<dt;Me++)X[ct++]=Jt}else X.set(_.subarray(k,k+dt),ct),ct+=dt,k+=dt}let Pt=L;for(let Lt=0;Lt<Pt;Lt++){let Jt=0;N[G]=X[Lt+Jt],Jt+=L,N[G+1]=X[Lt+Jt],Jt+=L,N[G+2]=X[Lt+Jt],Jt+=L,N[G+3]=X[Lt+Jt],G+=4}rt--}return N},"RGBE_ReadPixels_RLE"),x=h(function(_,A,P,L){let N=_[A+3],G=Math.pow(2,N-128)/255;P[L+0]=_[A+0]*G,P[L+1]=_[A+1]*G,P[L+2]=_[A+2]*G,P[L+3]=1},"RGBEByteToRGBFloat"),v=h(function(_,A,P,L){let N=_[A+3],G=Math.pow(2,N-128)/255;P[L+0]=ks.toHalfFloat(Math.min(_[A+0]*G,65504)),P[L+1]=ks.toHalfFloat(Math.min(_[A+1]*G,65504)),P[L+2]=ks.toHalfFloat(Math.min(_[A+2]*G,65504)),P[L+3]=ks.toHalfFloat(1)},"RGBEByteToRGBHalf"),g=new Uint8Array(t);g.pos=0;let m=d(g),y=m.width,b=m.height,w=p(g.subarray(g.pos),y,b),S,M,C;switch(this.type){case Cn:C=w.length/4;let _=new Float32Array(C*4);for(let P=0;P<C;P++)x(w,P*4,_,P*4);S=_,M=Cn;break;case Ke:C=w.length/4;let A=new Uint16Array(C*4);for(let P=0;P<C;P++)v(w,P*4,A,P*4);S=A,M=Ke;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:b,data:S,header:m.string,gamma:m.gamma,exposure:m.exposure,type:M}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(a,o){switch(a.type){case Cn:case Ke:a.colorSpace=yr,a.minFilter=Ge,a.magFilter=Ge,a.generateMipmaps=!1,a.flipY=!0;break}e&&e(a,o)}return h(r,"onLoadCallback"),super.load(t,r,n,s)}};function Vm(i,t){let e=new Mr;e.background=new it("#1b2123");let n=h((s,r,a,o,l,c,u)=>{let f=new Wt(new un(s,r),new $e({color:new it(c).multiplyScalar(u),side:Le}));f.position.set(a,o,l),f.lookAt(0,0,0),e.add(f)},"P");n(5,7,5,4,-6,"#ffe6cc",5),n(3,9,-7,3,-2,"#cfe2e8",3.4),n(8,9,0,2,9,"#b4c8cc",3.4),n(1.4,8,8,1,2,"#d8e6ea",4),n(1.4,8,-8,1,3,"#ffb070",3),n(12,12,0,-6,0,"#1c1712",1),n(9,3,0,9,0,"#7f8f94",1.6);for(let s=0;s<7;s++)n(.8,9,Math.sin(s*.9+.4)*8,1,Math.cos(s*.9+.4)*8,"#05070a",.1);t.environment=new Ur(i).fromScene(e,.025).texture,t.environmentIntensity=.95}h(Vm,"env");async function Gm(i,t,e="d/refl.hdr",n=.75){let s=await new cu().loadAsync(e);s.mapping=Sa;let r=new Ur(i);t.environment=r.fromEquirectangular(s).texture,t.environmentIntensity=n,t.environmentRotation=new Vn(0,2.2,0),s.dispose(),r.dispose()}h(Gm,"envScan");var ye=Math.PI,pe=ye/2,ys=h((i,t,e,n,s,r=1)=>i.box(t,.3,e,n,-.3,s,0,r),"slab");function nr(i,t,e,n=1.7,s=2.8,r={}){let a=e-t,o=(t+e)/2;for(let u of[-1,1])i.box(.55,s,a,u*(n+.27),0,o);let l=new hn(n+.25,n+.25,a,18,1,!0,pe,ye).rotateX(pe).translate(0,s,o);i.add(l,5,{ao:.7});let c=new hn(n+.8,n+.8,a,18,1,!0,pe,ye).rotateX(pe).translate(0,s,o);i.add(c,5,{ao:.7}),r.floor!==0&&ys(i,n*2+1.1,a,0,o);for(let u=t+.4;u<e;u+=r.rib??2.4)i.arch(n-.05,.22,.32,0,s,u,0)}h(nr,"vault");var hu={build(i){i.box(40,.3,54,0,-.3,3,0,6),i.box(3.4,.06,30,0,-.04,1,0,1),i.wall(32,7.4,2.2,0,17.1,0,[[0,3.4,3]]),i.merlons(31,7.4,16.25),i.merlons(31,7.4,17.95);for(let e of[-1,1]){i.box(4.4,12,4.8,e*4.3,0,16.6),i.merlons(4.6,12,14.4,e*4.3),i.merlons(4.6,12,18.8,e*4.3);for(let n of[4.2,7.6,10.2])i.box(.16,.7,.05,e*4.3,n,14.18,0,7);i.box(4.8,.35,5.2,e*4.3,0,16.6),i.banner(e*4.3,8.8,14.1,ye,1.4,3.6,{bg:"#2a1412",fg:"#9a7a40",e:e>0?"lion":"star"}),i.brazier(e*2.7,14.6,1.15,16);for(let n of[18.4,21.4])i.torch(e*1.6,2.2,n,e>0?-pe:pe,7)}for(let e=-1.5;e<=1.51;e+=.3)i.box(.06,1.5,.06,e,3.35,15.85,0,0,{edge:.4});for(let e of[3.55,4.1])i.box(3.2,.07,.07,0,e,15.85,0,0);nr(i,16.2,23.2,1.55,3,{floor:0}),i.box(3.6,.06,7,0,-.04,19.7,0,1);for(let e of[-1,1])i.wall(24,4.6,.9,e*11.5,4,pe,[],5,i.broken(24,4.6,12,2.4)),i.wall(9,2.8,.9,e*8.5,-17,0,[],5,i.broken(9,2.8,7,1.8)),i.box(1.2,i.R(2.6,4.2),1.2,e*3.6,0,-17);i.cyl(2.3,2.1,5.2,-9.2,0,3.2,14),i.rubble(26,-8.4,3.6,2.6,2.8,.15,.55),i.rubble(18,0,6,7,8,.06,.2);for(let e=0;e<22;e++){let n=(e%3?1:-1)*i.R(2.6,10),s=e%3?i.R(-14,11):i.R(-14,-4),r=i.R(-.25,.25);i.r()<.5?i.box(.55,i.R(.55,.95),.16,n,-.05,s,r,5):(i.box(.13,1.15,.13,n,-.05,s,r,5),i.box(.62,.13,.13,n,.72,s,r,5)),i.box(.6,.08,1.4,n,-.02,s-.8,r,6)}return i.tree(6.4,1.2,5.4),i.tree(-5.6,10.5,4.4),i.tree(-7.8,-5.5,3.8),i.tree(4.8,-11,5.2),i.tree(-3.4,-14,4.2),i.rubble(16,0,-16,9,1.5,.12,.5),i.box(1.4,.5,2.2,-3.8,0,3.6,.4,2),i.add(new hn(.5,.5,.1,14).rotateZ(pe).translate(-4.7,.5,3.2),2),i.mist(0,.8,4,16,3.5,ye,"#7d8f9c",.22),i.mist(2,1.3,10,14,4,ye,"#7d8f9c",.2),i.mist(-2,.6,-3,16,3,ye,"#7d8f9c",.2),i.backdrop(0,9,-46,140,34,0,"#1a2430","hills"),i.backdrop(-30,7,-38,80,22,.5,"#202c38","hills"),i.mist(0,.7,-10,22,3,ye,"#7d8f9c",.24),i.backdrop(0,15,48,90,34,ye,"#141c24","spires"),{name:"The Outer Yard",c:["#2c2a28","#4d4a44","#3c2c1e","#d6caa8","#3a3836","#55524c","#3a3128","#ffb060"],rect:[-12,12,-17,23.2],amb:{fog:"#273440",den:.032,key:"#a9bdd6",ki:2.4,rimA:"#9fc0dc",rai:2.2,rimB:"#ff9a50",rbi:1.4,hs:"#6a8094",hg:"#262220",hi:.8,exp:1.22,zen:"#05080e",cc:"#2c3844",moon:1,dust:"#a8bccc"},path:[[0,0],[0,3],[.3,8],[0,13],[0,16.2],[0,20],[0,23.2]],exit:[0,23.2,0]}}},lM={fight:1,build(i){for(let a of[-1,1])for(let o=-2;o<=3;o++){let l=o*3.4+1.2+12,c=a*3.5;a>0&&o===2?(i.box(.95,1.5,.95,c,0,l),i.box(.9,.9,.9,c-.5,0,l-1.1,.5),i.box(.6,.5,.7,c-1.1,0,l-.3,1.1)):(i.box(.95,3.7,.95,c,0,l),i.box(1.2,.25,1.2,c,3.55,l)),i.box(1.3,.36,1.3,c,0,l),i.box(.6,9,2.6,a*5.8,0,l+1.7)}for(let a=-2;a<=3;a++)a!==2&&i.arch(3.05,.9,.8,0,3.8,a*3.4+1.2+12);i.wall(13,9.5,1,0,4.6,0,[[0,3,2.6]]),nr(i,0,4.1,1.5,2.6);for(let a of[-1,1])i.box(.6,9,2.2,a*5.8,0,5.8);i.wall(18,12,1,0,25.9,0,[[0,3.8,3.2]]),nr(i,26.4,29.4,1.7,3.1);for(let a of[6.4,13.1,19.8]){let o=a!==13.1&&i.r()<.5;i.limb(D(-6,9,a),o?D(1.5,7.6,a+.4):D(6,9,a),.16,.15,2)}i.limb(D(6,9,19.2),D(2.2,.15,17.8),.15,.14,2);let e=5.9,n=13.1;i.add(new qs(1.05,.05,6,28).rotateX(pe).translate(0,e,n),0,{edge:.5});for(let a=0;a<3;a++){let o=a/3*ye*2;i.chain(D(Math.cos(o)*1.05,e,n+Math.sin(o)*1.05),D(0,9,n),.05,.02,0)}for(let a=0;a<10;a++){let o=a/10*ye*2;i.candle(Math.cos(o)*1.05,e+.04,n+Math.sin(o)*1.05,i.R(.08,.2))}i.chain(D(0,9,n),D(0,9.4,n),0,.03,0);for(let a=0;a<26;a++){let o=i.R(0,6.28),l=i.R(2.9,5.3),c=i.R(.1,.32),u=Math.cos(o)*Math.min(l,3);Math.abs(u)<1.7||i.box(c*1.4,c,c,u,0,Math.sin(o)*l+2+12,i.R(0,3))}i.rubble(14,4.4,20,1,1.5,.1,.4),ys(i,13,22,0,15.2);for(let a of[-1,1])Sd(i,a*4.95,10.5+7*(a>0?0:1)-0,1.3,-a*pe);for(let[a,o]of[[-2.9,4.6],[2.9,4.6],[-2.6,13.2],[2.6,13.2]])i.banner(a,3,o+12,ye);for(let[a,o,l]of[[-2.25,3.3,14],[2.25,3.3,14],[-1.9,9.6,10],[1.9,9.6,10]])i.brazier(a,o+12,1,l);i.torch(-1.4,2,25.3,ye,6),i.torch(1.4,2,25.3,ye,6);let s=[];for(let a of[4.6,6.8,9.5,12])for(let o=0;o<2;o++)s.push(i.mist((o-.5)*3,1.2+.5*o,a+12,11,5));let r=i.halo(0,2.6,27.6,9,"#a9bec0",.3);return{name:"The Hall of Pillars",title:"The Hollow Crown",c:["#2d2723","#48433c","#4a3624","#d6caa8","#3a3633","#4c4740","#3a3128","#ff7a30"],rect:[-6.2,6.2,0,29.4],amb:{fog:"#34403f",den:.045,key:"#ffe0bf",ki:3.3,rimA:"#bfe0e6",rai:3,rimB:"#ffc48a",rbi:1.9,hs:"#9fb2b4",hg:"#33281f",hi:.95,exp:1.16,zen:"#121819",cc:"#3a4446",moon:.25,dust:"#c8b8a0"},path:[[0,0],[0,4.4],[0,8],[0,10.6],[0,12],[0,12.7],[.95,13.9],[1.2,15.7],[.6,18.5],[0,22],[0,25.9],[0,29.4]],fight:[0,12],exit:[0,29.4,0],update(a,o,l){r.material.color.set("#a9bec0").lerp(new it("#ff5a24"),l);for(let c of s)c.material.color.set("#8fa1a4").lerp(new it("#a04a30"),l)}}}},cM={fight:1,build(i){i.wall(8.4,9,1,0,.5,0,[[0,3,2.8]]),i.merlons(8.2,9,.5),nr(i,.5,4.2,1.5,2.8);for(let n of[-1,1])i.box(2.4,9,3.7,n*3,0,2.35);i.wall(8.4,9,.8,0,4.1,0,[[0,3,2.8]]),i.box(8.4,.5,4.2,0,9,2.35);for(let[n,s,r,a]of[[-3,-4,1.5,4.6],[3.5,-5,.5,5],[0,-9,-1,6],[-5,-14,2,6],[4,-18,0,7],[0,-2.5,3.2,2.6]])i.rock(a,n,s,r,1.3);i.box(3.4,1,39.6,0,-1,24.2,0,1);for(let n of[-1,1])for(let s=4.4;s<43.6;){let r=i.R(1.6,5),a=i.r()<.3?i.R(.6,2.2):0,o=s,l=Math.min(s+r,43.8);o<26.8&&l>15.2||(i.box(.34,i.R(.55,.95),l-o,n*1.86,0,(o+l)/2),i.box(.48,.12,l-o,n*1.86,-.12,(o+l)/2)),s=l+a}for(let n of[10,32])i.box(2.8,46,2.8,0,-47,n),i.box(3.4,1.2,3.4,0,-2.2,n);i.arch(2.6,1,3,0,-3.7,7.3,pe),i.arch(4.5,1.3,3,0,-6.6,38,pe),i.arch(9.6,1.4,3,0,-14.6,21,pe,1.25),i.cyl(5.4,5.4,1.2,0,-1.2,21,28,1),i.add(new hn(5.4,1.6,9,20,1,!0).translate(0,-5.7,21),5,{ao:.6}),i.box(3.2,40,3.2,0,-50,21);for(let n=0;n<26;n++){let s=n/26*ye*2+.06;if(Math.abs(Math.sin(s))>.9)continue;let r=Math.cos(s)*5.15,a=21+Math.sin(s)*5.15;i.r()<.82&&i.box(.5,i.R(.4,.9),1,r,0,a,-s)}for(let n of[.55,2.55,3.75,5.7]){let s=Math.cos(n)*4.7,r=21+Math.sin(n)*4.7;i.col(s,r,i.R(2.6,5.2),.32),i.rubble(5,s,r,.8,.8,.1,.35)}i.brazier(3.6,21,1.15,15),i.brazier(-3.6,21,1.15,15),i.chain(D(4.9,-1,18),D(13,-15,12),3,.06),i.chain(D(-4.9,-1,24),D(-12,-20,30),4,.06),i.wall(9,16,1.2,0,44.6,0,[[0,3,2.9]]),i.wall(9,16,1.2,0,50.4,0,[[0,3,2.9]]);for(let n of[-1,1])i.box(1.2,16,6.9,n*3.9,0,47.5);i.merlons(9,16,44.4),ys(i,7,6,0,47.5);for(let n of[6,9.5,12.5])for(let s of[-2.4,2.4])i.box(.18,.8,.05,s,n,43.95,0,7);i.torch(1.3,2.3,44,ye,7),i.torch(-1.3,2.3,44,ye,7),i.torch(1.3,2.3,0,ye,7),i.torch(-1.3,2.3,0,ye,7),i.rock(6,0,-9,47.5,1.2),i.banner(0,7.4,43.9,ye,1.6,4.2,{bg:"#1c1018",fg:"#8a5cff",e:"crown"});for(let[n,s]of[[-6,33],[6.5,31],[-5.5,9]])i.rock(3,n,-32,s,6);for(let[n,s,r]of[[17,12,20],[-18,30,26],[-15,6,14],[21,38,30]]){i.box(6,70,6,n,-70+r,s),i.merlons(6,r,s-3,n),i.merlons(6,r,s+3,n);for(let a=r-6;a>r-24;a-=5)i.box(.2,.9,.05,n,a,s-3.03,0,7)}i.backdrop(-70,8,25,140,50,pe,"#2a1614","spires"),i.backdrop(70,6,25,140,44,-pe,"#2a1614","spires"),i.backdrop(0,5,95,160,40,ye,"#2a1614","spires");let t=new Wt(new Gs(160,40).rotateX(-pe),new $e({map:pM(),color:"#c8501e",fog:!1,transparent:!0,opacity:.85,depthWrite:!1}));t.position.set(0,-60,24),t.renderOrder=-3,i.g.add(t);let e=[];for(let[n,s]of[[-5,.28],[-13,.32]]){let r=new Wt(new un(120,120).rotateX(-pe),new $e({map:mM(),color:"#c06a40",transparent:!0,opacity:s,depthWrite:!1}));r.position.set(0,n,24),i.g.add(r),e.push(r)}return i.embers(-14,14,-22,1,2,46,34,{up:.9}),i.embers(-4,4,-1,3,15,27,5,{up:.5}),{name:"The Ember Bridge",title:"Keeper of the Span",c:["#2a2420","#4e4641","#3a2a1c","#d6caa8","#2a2624","#56504a","#3a3128","#ff6a20"],rect:[-5.5,5.5,0,50.4],amb:{fog:"#2b1b17",den:.026,key:"#ffd2a8",ki:2.7,rimA:"#ff7a3a",rai:2.8,rimB:"#9fb0ff",rbi:1,hs:"#4a3a40",hg:"#7a3418",hi:.95,exp:1.18,zen:"#0a0608",cc:"#3a2020",moon:.25,dust:"#ffb080"},path:[[0,0],[0,4.4],[0,12],[0,18.6],[0,20],[0,20.7],[.95,21.9],[1.05,23.5],[.35,25.5],[0,28],[0,40],[0,50.6]],fight:[0,20],exit:[0,50.6,0],cams:[{p:[-4.5,2.2,9],r:7}],update(n,s){e[0].position.x=Math.sin(s*.05)*6,e[1].position.x=Math.cos(s*.04)*8}}}},hM={fight:1,build(i){nr(i,0,5.6,1.5,2.6),nr(i,21.4,25.6,1.5,2.6),ys(i,17,17,0,13.5);for(let s=0;s<22;s++){let r=s/22*ye*2,a=Math.cos(r)*8.3,o=13.5+Math.sin(r)*8.3;if(Math.abs(Math.cos(r))<.2)continue;let l=-r+pe;i.box(2.5,7.2,.8,a,0,o,l);let c=D(-Math.cos(r),0,-Math.sin(r));for(let u of[.9,1.8,2.7,3.6]){let f=a+c.x*.45,d=o+c.z*.45;i.box(2.3,.08,.36,f,u-.08,d,l,5);for(let p=0;p<6;p++){let x=(p-2.5)*.36,v=f+Math.cos(l)*x,g=d-Math.sin(l)*x;i.r()<.86&&i.skull(v,u,g,i.R(.85,1.1),l+ye+i.R(-.4,.4))}}}for(let s of[-1,1])i.wall(5,7.2,.8,0,13.5+s*8.2,0,[[0,3,2.6]]);let n=new Qn(8.7,28,10,0,ye*2,.22,pe-.22).scale(1,.5,1).translate(0,7.1,13.5);i.add(n,5,{ao:.6}),i.add(new qs(1.9,.18,6,24).rotateX(pe).translate(0,7.1+4.24,13.5),5);for(let s=0;s<8;s++){let r=s/8*ye*2+ye/8,a=Math.cos(r)*6.1,o=13.5+Math.sin(r)*6.1;i.col(a,o,7.1,.3)}for(let s of[.62,2.52,3.76,5.66]){let r=Math.cos(s)*4.7,a=13.5+Math.sin(s)*4.7,o=-s;i.box(.95,.75,2.2,r,0,a,o),i.box(1.1,.16,2.35,r,.75,a,o),i.box(.12,.05,1.2,r,.91,a,o),i.candles(4,r,.91,a,.3,.3),i.bones(4,r,0,a,1,1)}for(let s=0;s<8;s++){let r=i.R(0,ye*2),a=i.R(6.6,7.4);Math.abs(Math.cos(r))<.3||(i.bones(6,Math.cos(r)*a,0,13.5+Math.sin(r)*a,.5,.5),i.candles(3,Math.cos(r)*(a-.4),0,13.5+Math.sin(r)*(a-.4),.3,.3))}i.add(new Xs(2.9,3.05,48).rotateX(-pe).translate(0,.012,13.5),7),i.add(new Xs(3.4,3.46,48).rotateX(-pe).translate(0,.012,13.5),7);for(let s=0;s<12;s++){let r=s/12*ye*2;i.box(.08,.02,.36,Math.cos(r)*3.22,0,13.5+Math.sin(r)*3.22,-r,7)}return i.brazier(5.3,13.5,1,12),i.brazier(-5.3,13.5,1,12),i.torch(-1.2,2,5.55,0,6),i.torch(1.2,2,21.45,ye,6),i.shaft(0,11.3,13.5,1.55,2.9,"#b8cce0",.2),i.halo(0,11.3,13.5,4,"#c8d8e8",.25),{name:"The Ossuary",title:"Warden of the Bones",c:["#2a2724","#46413b","#3a2a1c","#e0d4b4","#2e2b28","#4a443d","#b4a68a","#b08aff"],mo:{l6:7,s6:3,r6:.7},rect:[-8.5,8.5,0,25.6],amb:{fog:"#1c1916",den:.05,key:"#d6dee6",ki:2.9,rimA:"#ffb070",rai:2.2,rimB:"#8090b0",rbi:1.3,hs:"#4a4440",hg:"#1a1410",hi:.8,exp:1.22,zen:"#0a0c10",cc:"#30343a",moon:.6,dust:"#d0d8e0"},path:[[0,0],[0,4],[0,8.5],[0,11.2],[0,12.4],[0,13.1],[.95,14.3],[1.1,16],[.4,18.3],[0,21],[0,25.6]],fight:[0,12.4],exit:[0,25.6,0]}}},uM={fight:1,build(i){ys(i,12.8,37,0,20),i.wall(13.2,15,1,0,2,0,[[0,3.2,3.4,1.4],[0,2.6,9.4,1.5,7]]);{let n=new ms;n.moveTo(-6.6,0),n.lineTo(6.6,0),n.lineTo(6.6,13),n.lineTo(0,17.5),n.lineTo(-6.6,13),n.closePath();let s=new ps;s.absarc(0,10,3,0,ye*2,!0),n.holes.push(s),i.add(new Hs(n,{depth:1,bevelEnabled:!1,curveSegments:28}).translate(0,0,38),5),i.add(new qs(3,.16,6,36).translate(0,10,38),5);for(let a=0;a<12;a++){let o=a/12*ye*2;i.limb(D(0,10,38.1),D(Math.cos(o)*3,10+Math.sin(o)*3,38.1),.06,.06,5,5)}let r=new Wt(new Gs(3.05,36),new $e({map:gM(),fog:!1}));r.position.set(0,10,38.7),r.rotation.y=ye,i.g.add(r),i.halo(0,10,37.6,11,"#ff7a3a",.35)}i.box(5,.25,3,0,0,35.6),i.box(4,.25,2.4,0,.25,35.8),i.box(2.4,1,1,0,.5,36.2),i.candles(9,0,1.5,36.2,1.1,.35);let e=[6,10,14,18,22,26,30,34];for(let n of[-1,1]){for(let o of e)i.col(n*3.6,o,5.2,.36);for(let o=0;o<e.length-1;o++)i.arch(1.6,.4,.55,n*3.6,5,e[o]+2,pe,1.4);let s=[];for(let o=8;o<34;o+=4)s.push([20-o,1.2,1.5,1.4,.5]);let r=11-7.6;i.wall(30,r,.6,n*3.6,20,pe,s,5,i.broken(30,r,14,1.2).map(([o,l])=>[o,Math.max(l,2.7)]),7.6);let a=[];for(let o=6;o<36;o+=4)(n>0||Math.abs(o-26)>1.5)&&a.push([20-o,1.5,4.6,1.4,1.6]);n<0&&a.push([-6,2.6,2.6,1.4]),i.wall(36,7.4,.8,n*6.4,20,pe,a),i.box(2.8,.4,36,n*5,7,20,0,2)}for(let n of[10,30])i.arch(3.4,.38,.5,0,11-.4,n,0,1.6);i.limb(D(-3.6,11,14.5),D(1.5,1.6,15.4),.2,.18,2),i.limb(D(3.6,10,25),D(4.8,.2,21),.18,.16,2),i.add(new hn(.36,.36,4.6,10).rotateZ(pe).rotateY(.5).translate(4.6,.36,12.2),5),i.rubble(22,4.8,12,1.4,2,.12,.5),i.rubble(16,-4.6,31,1.2,1.6,.12,.45);for(let n of[-1,1])for(let s of[6,23])for(let r=0;r<4;r++){let a=s+r*1.6+i.R(-.1,.1),o=n*2.1,l=i.r()<.25?i.R(-.6,.6):i.R(-.05,.05);if(!(i.r()<.15)){i.box(2,.08,.42,o,.42,a,l,2),i.box(2,.5,.07,o,.5,a+.22,l,2);for(let c of[-.92,.92])i.box(.07,.46,.42,o+Math.cos(l)*c,0,a-Math.sin(l)*c,l,2)}}for(let[n,s,r]of[[4.8,9,1.1],[-4.6,31.5,.9],[-1.8,34,.6],[4.4,26.5,.7]])i.rubble(6,n,s,.5,.5,.1,.25,2),i.fire(n,.25,s,{s:r,i:13*r,r:9});i.torch(-1.4,2.3,2.6,0,6),i.torch(1.4,2.3,2.6,0,6);for(let n of[12,28])for(let s of[-1,1])i.banner(s*3.25,7.4,n,s*-pe,1.1,3.2,{bg:"#5a1a14",fg:"#d0a24c",e:"cross"});return ys(i,3.6,3.2,-8,26),i.embers(-6,6,0,10,4,36,24,{up:.7}),i.embers(-6,6,9,12,4,36,10,{up:-.3,c:"#ffa050"}),i.backdrop(0,18,80,140,50,ye,"#3a1412","spires"),{name:"The Burning Chapel",title:"The Unhallowed",c:["#2a2420","#4c443d","#3a2616","#e6dcc0","#2a2624","#58504a","#3a3128","#ff7a30"],rect:[-6.5,6.5,0,38],amb:{fog:"#3a201a",den:.03,key:"#ffbe8a",ki:3,rimA:"#ff6a3a",rai:2.6,rimB:"#9ab0ff",rbi:1.4,hs:"#7a4a40",hg:"#2a1612",hi:.9,exp:1.15,zen:"#14060a",cc:"#6a2416",moon:.4,dust:"#ffb890"},path:[[0,0],[0,2.4],[0,8],[0,16.8],[0,18],[0,18.7],[-.95,19.9],[-1.6,21.6],[-2.8,24.2],[-4.6,26],[-6.4,26],[-9.6,26]],fight:[0,18],exit:[-9.6,26,-pe]}}};function Sd(i,t,e,n,s,r=1){i.push(t,e,s);let a=h((l,c,u,f)=>i.limb(D(l[0]*n,l[1]*n,l[2]*n),D(c[0]*n,c[1]*n,c[2]*n),u*n,f*n,r,8),"L");i.box(1.5*n,.5*n,1.3*n,0,0,0,0,r),i.box(1.25*n,.25*n,1.05*n,0,.5*n,0,0,0);let o=.75;for(let l of[-1,1])a([l*.2,o,-.05],[l*.22,o+.9,0],.13,.16),a([l*.22,o+.9,0],[l*.18,o+1.75,.02],.16,.19),i.box(.26*n,.12*n,.4*n,l*.2*n,o*n,.05*n,0,r);i.box(.62*n,.6*n,.4*n,0,(o+1.6)*n,0,0,r),i.box(.72*n,.62*n,.44*n,0,(o+2.15)*n,0,0,r),i.box(.9*n,.14*n,.5*n,0,(o+2.7)*n,0,0,r);for(let l of[-1,1])i.cyl(.2*n,.24*n,.26*n,l*.46*n,(o+2.6)*n,0,10,r),a([l*.46,o+2.65,0],[l*.3,o+2.05,.34],.1,.12),a([l*.3,o+2.05,.34],[l*.06,o+1.95,.5],.09,.1);i.cyl(.17*n,.17*n,.32*n,0,(o+2.86)*n,0,10,r),i.cyl(.18*n,.13*n,.12*n,0,(o+3.18)*n,0,10,r),i.box(.12*n,1.9*n,.04*n,0,.6*n,.5*n,0,0),i.box(.6*n,.07*n,.08*n,0,2.5*n,.5*n,0,0),i.cyl(.035*n,.035*n,.4*n,0,2.57*n,.5*n,6,0),i.pop()}h(Sd,"statue");var Hm={fight:1,build(i){ys(i,15,42,0,20),i.wall(16,13,1.1,0,.6,0,[[0,3.2,3]]),i.wall(16,13,1.1,0,39.6,0,[[0,3,2.8,1]]);for(let n of[-1,1])i.box(.9,13,40,n*7.6,0,20);for(let n=4;n<=36;n+=4){for(let s of[-1,1])i.col(s*4.4,n,7.6,.42,{seg:12});if(n<36)for(let s of[-1,1])i.arch(1.55,.35,.6,s*4.4,7.3,n+2,pe,5,1)}for(let n=4;n<=36;n+=4)i.arch(3.95,.4,.7,0,7.3,n,0,5,1);i.box(15,.6,40,0,12.4,20),i.box(2.2,.02,25,0,0,14.5,0,3);for(let n of[-1,1])i.box(.1,.025,25,n*1.12,0,14.5,0,0);i.box(6.4,.25,8.4,0,0,31.2),i.box(5.6,.25,7.6,0,.25,31.4),i.box(4.8,.25,6.4,0,.5,31.8,0,0),i.box(1.7,.6,1.3,0,.75,32.4),i.box(1.8,3.6,.35,0,.75,33.1);for(let n of[-1,1])i.box(.25,1.1,1.3,n*.85,.75,32.4,0,0),i.cyl(.14,.1,.9,n*.8,4.3,33.1,8,0);i.arch(.55,.12,.4,0,4.15,33.1,0,0,1);for(let n of[8,20])for(let s of[-1,1])Sd(i,s*6.1,n,1.55,-s*pe);for(let n of[-1,1])Sd(i,n*5.7,33.5,1.9,-n*.5+ye);for(let n of[-1,1])i.brazier(n*2.2,29.6,1.15,16);for(let n of[6,14,22])for(let s of[-1,1])i.brazier(s*3.3,n,.95,11);for(let n=4;n<=36;n+=8)for(let s of[-1,1])i.torch(s*4,3.4,n,s>0?-pe:pe,5);i.wall(4.6,9,.4,0,39,0,[[0,2.2,4.5,1,4.5]]);let t=i.halo(0,8,39.4,9,"#ff8a3a",.45);i.shaft(0,9,34,1.2,3.6,"#ffb070",.12);for(let n of[10,18,26])for(let s of[-1,1])i.banner(s*7,7.5,n,s>0?-pe:pe,1.4,5,{bg:"#4a0e08",fg:"#c8962e",e:"crown"});i.banner(0,7.6,33.3,ye,1.6,3.6,{bg:"#3a0a06",fg:"#d8a63a",e:"crown"}),i.candles(26,0,.75,30.6,2.2,.5),i.rubble(10,-5.6,26,1.2,4,.1,.4),i.bones(10,3.6,0,12,1.5,5),i.embers(-6,6,.2,9,2,38,28);let e=[];for(let n of[10,18,26,34])e.push(i.mist(0,1.4,n,13,5,ye,"#a0563a",.18));return{name:"The Throne of Cinders",title:"The Cinder King",c:["#a07a34","#3e3732","#3a2414","#7a1a10","#2a2624","#5a524a","#3a3128","#ffa030"],rect:[-7.6,7.6,.6,40],amb:{fog:"#3a1e14",den:.028,key:"#ffc890",ki:3.4,rimA:"#ff8a40",rai:2.8,rimB:"#ffd8a0",rbi:1.8,hs:"#8a5a40",hg:"#2a1610",hi:.95,exp:1.18,zen:"#120604",cc:"#7a2a10",moon:.1,dust:"#ffc890"},path:[[0,0],[0,3],[0,9],[0,15],[0,16],[0,16.7],[.95,17.9],[2.6,21],[3,26],[3,34],[1.4,37.6],[0,39.6],[0,41.4]],fight:[0,16],exit:[0,41.4,0],update(n,s,r){t.material.opacity=.4+.08*Math.sin(s*1.3)}}}},fM={build(i){ys(i,4.4,13.4,0,6.4),ys(i,12,4.4,7.5,10.8),i.box(12,.3,10,7.8,-.32,3.6,0,6),i.box(.6,4.8,13.6,-2.4,0,6.5),i.box(15.6,4.8,.6,5.6,0,13.3);let e=[.4,2.6,4.8,7],n=[4.2,6.4,8.6,10.8,13];for(let s of e)i.col(2.1,s,3.4,.2,{seg:8});for(let s of n)i.col(s,8.6,3.4,.2,{seg:8});i.col(2.1,8.6,3.4,.24);for(let s=0;s<e.length;s++){let r=e[s],a=e[s+1]??8.6;i.arch((a-r)/2-.2,.22,.4,2.1,3.2,(r+a)/2,pe),i.box(.36,.6,a-r-.4,2.1,0,(r+a)/2)}for(let s=0;s<n.length;s++){let r=s?n[s-1]:2.1,a=n[s];i.arch((a-r)/2-.2,.22,.4,(r+a)/2,3.2,8.6,0),i.box(a-r-.4,.6,.36,(r+a)/2,0,8.6)}i.box(.5,.6,9.6,2.1,3.4,4.2),i.box(11.4,.6,.5,7.6,3.4,8.6);for(let s=-.6;s<13;s+=1.2)i.r()<.18||(i.limb(D(-2.2,4.8,s),D(2.4,4,s),.08,.08,2,5),i.box(4.8,.06,1.1,.1,4.45,s,0,2));for(let s=2.6;s<13.4;s+=1.2)i.r()<.18||i.limb(D(s,4.8,13.1),D(s,4,8.4),.08,.08,2,5);return i.cyl(.85,.85,.8,8.4,0,2.8,14),i.add(new qs(.85,.12,6,18).rotateX(pe).translate(8.4,.8,2.8),5),i.limb(D(7.6,.8,2.8),D(7.6,2.4,2.8),.05,.05,2),i.limb(D(9.2,.8,2.8),D(9.2,2.4,2.8),.05,.05,2),i.limb(D(7.5,2.4,2.8),D(9.3,2.4,2.8),.05,.05,2),i.tree(5.6,4.4,4.6),i.rubble(14,9,5,3,3,.08,.3,6),i.torch(-2.08,2.2,3.2,pe,7),i.torch(-2.08,2.2,9.8,pe,6),i.torch(7.2,2.2,12.98,ye,7),i.mist(8,.8,3,9,3,ye,"#8094a0",.2),i.backdrop(8,14,-40,90,34,0,"#1a2228","spires"),{name:"The Cloister",c:["#2a2622","#4a463f","#3e2e20","#d6caa8","#3a3633","#524d46","#33302a","#ff7a30"],rect:[-2.6,13.6,-.5,13.6],amb:{fog:"#28322f",den:.045,key:"#c8d4dc",ki:2.2,rimA:"#b0ccd8",rai:2,rimB:"#ffb070",rbi:1.6,hs:"#7a8c90",hg:"#2a241c",hi:.85,exp:1.2,zen:"#080c10",cc:"#30393c",moon:.8,dust:"#b8c4c8"},path:[[0,0],[0,5],[.4,8.4],[2.6,10.5],[6,10.8],[13.6,10.8]],exit:[13.6,10.8,pe]}}},dM={build(i){nr(i,0,8.4,1.5,2.6),i.push(0,8.2,.45),nr(i,0,9,1.5,2.6);for(let n of[-1,1])for(let s=1;s<8.6;s+=2.2)i.box(.36,.06,1.6,n*1.5,1.1,s,0,2),i.bones(3,n*1.48,1.14,s,.08,.6),i.r()<.7&&i.candle(n*1.45,1.14,s+i.R(-.6,.6),i.R(.08,.2));i.torch(-1.53,2,5,pe,5),i.pop(),i.box(.9,2.6,1.2,-1.95,0,8.7);for(let n of[-1,1])for(let s=1.2;s<7.6;s+=2.2)i.box(.36,.06,1.6,n*1.5,1.1,s,0,2),i.bones(3,n*1.48,1.14,s,.08,.6),i.r()<.7&&i.candle(n*1.45,1.14,s+i.R(-.6,.6),i.R(.08,.2));i.torch(1.53,2,3.5,-pe,5),i.push(-1.4,.3,-1.9);for(let n=.1;n<1.5;n+=.22)i.box(.05,2.4,.05,n,0,0,0,0,{edge:.4});for(let n of[.3,1.2,2.2])i.box(1.5,.06,.06,.75,n,0,0,0);i.pop();let e=D(Math.sin(.45)*9,0,8.2+Math.cos(.45)*9);return{name:"The Crypt Stair",c:["#2a2622","#3e3a34","#3a2a1c","#e0d4b4","#2a2624","#44403a","#b4a68a","#ff7a30"],mo:{l6:7,s6:3,r6:.7},rect:[-1.8,5.5,0,16.5],amb:{fog:"#15120f",den:.07,key:"#c9a888",ki:1.2,rimA:"#ffb070",rai:1.4,rimB:"#8a6a50",rbi:.6,hs:"#3a3028",hg:"#140e0a",hi:.6,exp:1.28,zen:"#050404",cc:"#15120f",moon:0,dust:"#d8b890"},path:[[0,0],[0,4],[0,7.4],[Math.sin(.45)*1.2,8.2+Math.cos(.45)*1.2],[Math.sin(.45)*5,8.2+Math.cos(.45)*5],[e.x,e.z]],exit:[e.x,e.z,.45]}}},wd=[lM,cM,hM,uM];var Td=[fM,dM];function pM(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,190,120,1)"),e.addColorStop(.15,"rgba(255,110,40,.8)"),e.addColorStop(.5,"rgba(120,30,10,.35)"),e.addColorStop(1,"rgba(20,4,2,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<60;s++){t.strokeStyle=`rgba(255,${140+Math.random()*80},60,${Math.random()*.35})`,t.lineWidth=1+Math.random()*3,t.beginPath();let r=128+(Math.random()-.5)*160,a=128+(Math.random()-.5)*160;t.moveTo(r,a);for(let o=0;o<6;o++)t.lineTo(r+=(Math.random()-.5)*30,a+=(Math.random()-.5)*30);t.stroke()}let n=new Je(i);return n.colorSpace=We,n}h(pM,"deep");function mM(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");for(let n=0;n<70;n++){let s=Math.random()*256,r=Math.random()*256,a=20+Math.random()*60,o=t.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256)}let e=t.createRadialGradient(128,128,60,128,128,128);return e.addColorStop(0,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=e,t.fillRect(0,0,256,256),new Je(i)}h(mM,"mistDeep");function gM(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=256,n=["#ff5a2a","#ffb040","#c02818","#ff8a3a","#7a1a40","#ffd070"];t.fillStyle="#180604",t.fillRect(0,0,512,512);for(let r=0;r<3;r++){let a=[6,12,24][r],o=[40,110,180][r],l=[100,170,250][r];for(let c=0;c<a;c++){let u=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,d=(u+f)/2;t.fillStyle=n[(c+r*2)%n.length],t.globalAlpha=.65+Math.random()*.35,t.beginPath(),t.arc(e+Math.cos(d)*(o+l)*.5,e+Math.sin(d)*(o+l)*.5,(l-o)*.42,0,7),t.fill()}}t.globalAlpha=1,t.fillStyle="#ffd070",t.beginPath(),t.arc(e,e,34,0,7),t.fill(),t.strokeStyle="#140504",t.lineWidth=9;for(let r of[38,106,176,250])t.beginPath(),t.arc(e,e,r,0,7),t.stroke();for(let r=0;r<24;r++){let a=r/24*Math.PI*2;t.beginPath(),t.moveTo(e+Math.cos(a)*(r%2?106:38),e+Math.sin(a)*(r%2?106:38)),t.lineTo(e+Math.cos(a)*250,e+Math.sin(a)*250),t.stroke()}let s=new Je(i);return s.colorSpace=We,s}h(gM,"roseTex");var La=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),Zi=h((i,t,e)=>i+(t-i)*e,"lerp"),Ad=h(i=>i*i*(3-2*i),"ss"),du=h(i=>(i=(i>>>0)%2147483646||1,()=>(i=i*16807%2147483647)/2147483647),"rng"),Rd=class{static{h(this,"Bake")}constructor(){this.P=[],this.N=[],this.U=[],this.A=[]}add(t,e=5,n={}){t=t.index?t.toNonIndexed():t,(n.flat||!t.attributes.normal)&&t.computeVertexNormals();let s=t.attributes.position,r=t.attributes.normal,a=n.ao??1,o=n.edge??0,l=n.us??1;for(let c=0;c<s.count;c++){let u=s.getX(c),f=s.getY(c),d=s.getZ(c),p=r.getX(c),x=r.getY(c),v=r.getZ(c),g=Math.abs(p),m=Math.abs(x),y=Math.abs(v);this.P.push(u,f,d),this.N.push(p,x,v),m>g&&m>y?this.U.push(u*l,d*l):g>y?this.U.push(d*l,f*l):this.U.push(u*l,f*l);let b=m>g&&m>y,w=b?x>0?f<.3&&f>-.3?.95:.82:.5:Math.min(1,.44+La(f,0,6)*.16);this.A.push(La(w*a,.05,1),o,e,0)}return this}mesh(t){let e=new ue;e.setAttribute("position",new $t(this.P,3)),e.setAttribute("normal",new $t(this.N,3)),e.setAttribute("duv",new $t(this.U,2)),e.setAttribute("aux",new $t(this.A,4)),e.computeBoundingSphere();let n=new Wt(e,t);return n.receiveShadow=!0,n}},_l=null,Ym=null,Ed=7;async function Wm(i,t){let e=new Image;e.src=i,await e.decode();let n=e.width,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(n*n*4*Ed);for(let l=0;l<Ed;l++)r.clearRect(0,0,n,n),r.drawImage(e,0,-l*n),a.set(r.getImageData(0,0,n,n).data,l*n*n*4);let o=new fs(a,n,n,Ed);return o.wrapS=o.wrapT=zs,o.minFilter=ti,o.magFilter=Ge,o.generateMipmaps=!0,o.anisotropy=8,t&&(o.colorSpace=We),o.needsUpdate=!0,o}h(Wm,"layers");async function Zm(){[_l,Ym]=await Promise.all([Wm("d/env_a.webp",1),Wm("d/env_n.webp",0)])}h(Zm,"loadEnv");var gl={L:[0,1,2,3,4,5,6,0],S:[.9,1.7,1.3,.7,2,2.4,2,1],B:[1,1.25,1,.8,1.3,1.35,1.1,0],R:[.9,1,1,1,1,1,1,1],M:[.7,0,0,0,0,0,0,0]};function xM(i,t={}){if(!_l)return _M(i,t);let e=new Oe({side:bi}),s=i.map(a=>new it(a)).map((a,o)=>{if(o===7)return a.clone().multiplyScalar(2.1);let l=a.r*.3+a.g*.59+a.b*.11;return new it(l,l,l).lerp(a,.35).multiplyScalar(1/.27)}),r={eA:{value:_l},eN:{value:Ym},uC:{value:s},uL:{value:gl.L},uS:{value:gl.S},uB:{value:gl.B},uR:{value:gl.R},uM:{value:gl.M},uPulse:hl.glow};return e.userData.u=r,e.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 duv;attribute vec4 aux;varying vec2 vD;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=duv;vA=aux;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray eA,eN;uniform vec3 uC[8];uniform float uL[8],uS[8],uB[8],uR[8],uM[8],uPulse;varying vec2 vD;varying vec4 vA;float gM,gR,gO;vec2 gN;int gK;
// two samplings at different scales and turns, mixed by a slow noise, so tiling never shows
void env(int k,out vec4 a,out vec4 n){float L=uL[k];vec2 q=vD/uS[k];vec2 q2=q+vec2(.37,.5);
vec4 a1=texture(eA,vec3(q,L)),a2=texture(eA,vec3(q2,L));vec4 n1=texture(eN,vec3(q,L)),n2=texture(eN,vec3(q2,L));
float lo=(texture(eN,vec3(vD*.045+.2,L)).a*.6+texture(eN,vec3(vD*.11+.7,L)).a*.4)*1.186-.186;float w=smoothstep(.38,.62,lo+(n2.a-n1.a)*.35);
a=mix(a1,a2,w);n=mix(n1,n2,w);a.a=(a.a*255.-40.)/215.;n.a=(n.a*255.-40.)/215.;}`).replace("#include <color_fragment>",`int k=int(vA.z+.5);gK=k;vec4 ta,tn;env(k,ta,tn);
vec3 c=ta.rgb*uC[k];
// dirt gathers low on walls and in hollows: the vertex occlusion and the scan's own cavities
float cav=1.-vA.x;float hh=tn.a;c*=mix(1.,.55+.45*hh,.55);c=mix(c,c*vec3(.55,.5,.46),clamp(cav*1.4-.1,0.,1.)*.6);
gR=clamp(ta.a*uR[k]+cav*.08,.08,1.);gM=uM[k]*smoothstep(.25,.6,ta.a*-1.+1.2);gO=tn.b;gN=(tn.xy*2.-1.)*uB[k];
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","{vec2 p=vD/uS[gK];vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=vec3(gN,sqrt(max(.05,1.-dot(gN,gN))));vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*n.z;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}").replace("#include <aomap_fragment>","{float o=mix(.12,1.,pow(vA.x,1.3))*mix(.35,1.,gO);reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o;reflectedLight.directDiffuse*=mix(.6,1.,gO);reflectedLight.directSpecular*=mix(.3,1.,gO*vA.x);}").replace("#include <emissivemap_fragment>","if(gK==7)totalEmissiveRadiance+=uC[7]*uPulse;")},e.customProgramCacheKey=()=>"scan",e}h(xM,"stone");function _M(i,t={}){let e=Nr({c:i,rust:t.rust??.15,grime:t.grime??.8},{ex:9}),n=e.userData.u;return n.uL.value=[1,9,6,5,3,9,t.l6??8,0],n.uM.value=[1,0,0,0,1,0,0,0],n.uR.value=[.55,.46,.82,.95,.5,.9,t.r6??.95,.5],n.uS.value=[1.6,.5,1.1,3,4,.42,t.s6??.55,1],n.uB.value=[.35,.5,.55,.4,.6,.6,.55,0],e}h(_M,"stoneOld");var Pd=class{static{h(this,"Kit")}constructor(t){this.r=du(t),this.b=new Rd,this.g=new Xe,this.fires=[],this.glows=[],this.anims=[],this.em=[],this.halos=[]}push(t,e,n){this.T=new Ot().makeTranslation(t,0,e).multiply(new Ot().makeRotationY(n))}pop(){this.T=null}add(t,e,n){this.T&&t.applyMatrix4(this.T),this.b.add(t,e,n)}tp(t){return this.T?t.applyMatrix4(this.T):t}R(t=0,e=1){return t+(e-t)*this.r()}tf(t,e=0,n=0,s=0,r=0,a=0,o=0){return o&&t.rotateZ(o),a&&t.rotateX(a),r&&t.rotateY(r),t.translate(e,n,s)}box(t,e,n,s,r,a,o=0,l=5,c){this.add(this.tf(new wi(t,e,n).translate(0,e/2,0),s,r,a,o),l,c)}cyl(t,e,n,s,r,a,o=12,l=5,c){this.add(this.tf(new hn(e,t,n,o).translate(0,n/2,0),s,r,a),l,c)}limb(t,e,n,s,r=2,a=7){let o=D().subVectors(e,t),l=o.length(),c=new hn(s,n,l,a).translate(0,l/2,0);c.applyQuaternion(new ln().setFromUnitVectors(D(0,1,0),o.normalize())),this.add(c.translate(t.x,t.y,t.z),r)}col(t,e,n,s=.34,r={}){let a=r.k??5;this.box(s*2.9,.34,s*2.9,t,0,e,0,a),this.box(s*2.4,.16,s*2.4,t,.34,e,0,a),this.cyl(s,s*.9,n-.9,t,.5,e,r.seg??10,a),this.box(s*2.5,.22,s*2.5,t,n-.4,e,0,a),this.box(s*3,.18,s*3,t,n-.18,e,0,a)}arch(t,e,n,s,r,a,o=0,l=5,c=0){let u=new ms;if(!c)u.moveTo(-t-e,0),u.absarc(0,0,t+e,Math.PI,0,!0),u.lineTo(t,0),u.absarc(0,0,t,0,Math.PI,!1);else{let d=uu(t+e,c),p=uu(t,c);d.forEach(([x,v],g)=>g?u.lineTo(x,v):u.moveTo(x,v));for(let[x,v]of p.reverse())u.lineTo(x,v)}let f=new Hs(u,{depth:n,bevelEnabled:!1,curveSegments:14}).translate(0,0,-n/2);this.add(this.tf(f,s,r,a,o),l)}wall(t,e,n,s,r,a=0,o=[],l=5,c=null,u=0){let f=new ms;f.moveTo(-t/2,0);let d=o.filter(x=>!x[4]).sort((x,v)=>x[0]-v[0]);for(let[x,v,g,m]of d){f.lineTo(x-v/2,0);let y=m?uu(v/2,m):Xm(v/2);for(let[b,w]of y)f.lineTo(x+b,g+w);f.lineTo(x+v/2,0)}if(f.lineTo(t/2,0),c)for(let[x,v]of c)f.lineTo(x,v);else f.lineTo(t/2,e),f.lineTo(-t/2,e);f.closePath();for(let[x,v,g,m,y]of o.filter(b=>b[4])){let b=new ps,w=m?uu(v/2,m):Xm(v/2);b.moveTo(x-v/2,y);for(let[S,M]of w)b.lineTo(x+S,g+M);b.lineTo(x+v/2,y),b.closePath(),f.holes.push(b)}let p=new Hs(f,{depth:n,bevelEnabled:!1,curveSegments:12}).translate(0,u,-n/2);this.add(this.tf(p,s,0,r,a),l)}broken(t,e,n=9,s=1.4){let r=[];for(let a=0;a<=n;a++)r.push([t/2-a/n*t,Math.max(.6,e-this.R(0,s)*(a%2?1:.4))]);return r}merlons(t,e,n,s=0,r=0,a=.7){let o=Math.floor(t/1.1);for(let l=0;l<o;l++)if(l%2===0&&this.r()>.12){let c=-t/2+.3+(l+.5)*(t/o),u=Math.cos(r),f=Math.sin(r);this.box(.62,.75,a,s+c*u,e,n-c*f,r)}}rubble(t,e,n,s,r,a=.08,o=.3,l=5){for(let c=0;c<t;c++){let u=this.R(a,o),f=new Co(u,0).scale(this.R(.8,1.6),this.R(.5,.9),this.R(.8,1.4));f.rotateY(this.R(0,6.3)),f.rotateX(this.R(-.3,.3)),this.add(f.translate(e+this.R(-s,s),u*.3,n+this.R(-r,r)),l,{flat:1})}}rock(t,e,n,s,r=1,a=5,o={}){let l=new Ws(t,o.det??1),c=l.attributes.position,u=h((d,p,x)=>{let v=Math.sin(d*12.9898+p*78.233+x*37.719)*43758.5453;return v-Math.floor(v)},"h"),f=this.R(0,99);for(let d=0;d<c.count;d++){let p=c.getX(d),x=c.getY(d),v=c.getZ(d),g=.72+.5*u(Math.round(p*40)+f,Math.round(x*40),Math.round(v*40));c.setXYZ(d,p*g,x*g*r,v*g)}l.rotateY(this.R(0,6.3)),this.add(l.translate(e,n,s),a,{flat:1,ao:o.ao??.85})}tree(t,e,n=4.5,s=2){let r=h((a,o,l,c,u)=>{let f=a.clone().addScaledVector(o,l);if(this.limb(a,f,c,c*.62,s),u<=0||c<.025)return;let d=u>2||this.r()<.6?2:1;for(let p=0;p<d;p++){let x=o.clone().add(D(this.R(-.9,.9),this.R(-.1,.5),this.R(-.9,.9))).normalize();r(f,x,l*this.R(.55,.8),c*.62,u-1)}},"grow");r(D(t,-.2,e),D(this.R(-.15,.15),1,this.R(-.15,.15)).normalize(),n*.42,n*.045,4)}chain(t,e,n=1,s=.045,r=4){let a=[];for(let o=0;o<=16;o++){let l=o/16;a.push(t.clone().lerp(e,l).add(D(0,-n*4*l*(1-l),0)))}this.add(new gs(new Ti(a),40,s,6),r,{us:3})}skull(t,e,n,s=1,r=0){let a=new Ws(.1*s,1).scale(.85,.9,1);this.add(this.tf(a,t,e+.09*s,n,r),6,{flat:1}),this.add(this.tf(new wi(.1*s,.06*s,.09*s),t,e+.03*s,n+.03*s,r),6)}bones(t,e,n,s,r,a){for(let o=0;o<t;o++)if(this.r()<.45)this.skull(e+this.R(-r,r),n,s+this.R(-a,a),this.R(.8,1.1),this.R(0,6.3));else{let l=D(e+this.R(-r,r),n+.02,s+this.R(-a,a)),c=D(this.R(-1,1),0,this.R(-1,1)).normalize();this.limb(l,l.clone().addScaledVector(c,this.R(.25,.42)),.018,.016,6,5)}}fire(t,e,n,s={}){this.fires.push({p:this.tp(D(t,e,n)),s:s.s??1,c:new it(s.c??"#ff7a2c"),i:s.i??12,r:s.r??9,t:s.t??"f",ph:this.R(0,9)})}candle(t,e,n,s=.18){this.cyl(.024,.022,s,t,e,n,6,3),this.glows.push({p:this.tp(D(t,e+s+.035,n)),c:new it("#ffb25a"),s:.16,ph:this.R(0,9)})}candles(t,e,n,s,r,a){for(let o=0;o<t;o++)this.candle(e+this.R(-r,r),n,s+this.R(-a,a),this.R(.08,.3))}brazier(t,e,n=1,s=14){let r=[[.02,0],[.22,.02],[.06,.1],[.05,.95],[.12,1],[.3,1.22],[.28,1.24],[.1,1.05]].map(([a,o])=>new et(a*n,o*n));this.add(new Bo(r,12).translate(t,0,e),0,{edge:.4}),this.add(new hn(.24*n,.24*n,.03,10).translate(t,1.19*n,e),7),this.fire(t,1.22*n,e,{s:n,i:s})}torch(t,e,n,s=0,r=8){let a=D(Math.sin(s),0,Math.cos(s)),o=D(t,e,n),l=o.clone().addScaledVector(a,.32).add(D(0,.22,0));this.limb(o,l,.03,.03,0,6),this.cyl(.07,.05,.18,l.x,l.y-.05,l.z,8,0),this.fire(l.x,l.y+.12,l.z,{s:.45,i:r,r:7,t:"t"})}banner(t,e,n,s,r=1,a=2.8,o={}){let l=yM(o.bg??"#3d100d",o.fg??"#8a6a34",o.e??"star",this.R(0,999)),c=new Wt(new un(r,a,1,14),l);c.position.set(t,e,n),c.rotation.y=s,this.g.add(c),this.anims.push(u=>l.userData.t.value=u)}mist(t,e,n,s,r,a=Math.PI,o="#8fa1a4",l=.26){_l&&(l*=.55);let c=new Wt(new un(s,r).rotateY(a),new $e({map:vM(),color:o,transparent:!0,opacity:l,depthWrite:!1}));c.position.set(t,e,n);let u=t,f=this.R(.08,.2),d=this.R(0,9),p=D(Math.cos(a),0,-Math.sin(a));return this.g.add(c),this.anims.push(x=>c.position.set(u,e,n).addScaledVector(p,Math.sin(x*f+d)*1.2)),c}halo(t,e,n,s,r,a=.4){let o=new hi(new Jn({map:ni,color:r,transparent:!0,opacity:a,depthWrite:!1,blending:En}));return o.scale.set(s,s,1),o.position.set(t,e,n),this.g.add(o),this.halos.push({sp:o,o:a,r:s*.6}),o}shaft(t,e,n,s,r,a,o=.22){let l=new hn(s,r,e,24,1,!0).translate(t,e/2,n),c=new Ce({uniforms:{c:{value:new it(a)},o:{value:o}},vertexShader:"varying float vy,vf;void main(){vy=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);vf=abs(dot(n,normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform vec3 c;uniform float o;varying float vy,vf;void main(){gl_FragColor=vec4(c*o*pow(vf,2.5)*(.25+.75*vy),1.);}",blending:En,transparent:!0,depthWrite:!1,side:Le}),u=new Wt(l,c);return this.g.add(u),u}backdrop(t,e,n,s,r,a,o,l="spires",c=!1){let u=new Wt(new un(s,r).rotateY(a),new $e({map:MM(l,this.R(0,999)),color:o,transparent:!0,fog:c,depthWrite:!1}));return u.position.set(t,e,n),u.renderOrder=-2,this.g.add(u),u}embers(t,e,n,s,r,a,o=20,l={}){this.em.push({a:D(t,n,r),b:D(e,s,a),rate:o,up:l.up??.5,c:new it(l.c??"#ff8a3a"),acc:0})}},Xm=h(i=>{let t=[];for(let e=0;e<=14;e++){let n=Math.PI-e/14*Math.PI;t.push([Math.cos(n)*i,Math.sin(n)*i])}return t},"semi");function uu(i,t=1.5){let e=i*t,n=e-i,s=Math.acos(n/e),r=[];for(let a=0;a<=8;a++){let o=Math.PI-a/8*(Math.PI-(Math.PI-s));r.push([n+Math.cos(o)*e,Math.sin(o)*e])}for(let a=7;a>=0;a--)r.push([-r[a][0],r[a][1]]);return r}h(uu,"gothic");var xl;function vM(){if(xl)return xl;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=du(7);for(let n=0;n<46;n++){let s=40+e()*176,r=70+e()*120,a=24+e()*52,o=t.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.09)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256)}return xl=new Je(i),xl.userData.keep=1,xl}h(vM,"mistTex");function yM(i,t,e,n){let s=document.createElement("canvas"),r=du(n+3);s.width=128,s.height=320;let a=s.getContext("2d");if(a.fillStyle=i,a.fillRect(0,0,128,320),a.strokeStyle=t,a.lineWidth=5,a.strokeRect(9,-10,110,322),e==="star"){a.fillStyle=t,a.beginPath();for(let c=0;c<16;c++){let u=c/16*6.283,f=c%2?18:40;a.lineTo(64+Math.sin(u)*f,110-Math.cos(u)*f)}a.fill()}else ru(a,e,64,110,36,t);for(let c=0;c<40;c++)a.fillStyle=`rgba(6,4,3,${r()*.3})`,a.beginPath(),a.arc(r()*128,r()*320,8+r()*40,0,7),a.fill();a.globalCompositeOperation="destination-out",a.beginPath(),a.moveTo(0,322);for(let c=0;c<=128;c+=6)a.lineTo(c,320-r()*70);a.lineTo(128,322),a.fill();let o=new Je(s);o.colorSpace=We;let l=new Oe({map:o,alphaTest:.5,side:Le,roughness:.95});return l.userData.t={value:0},l.onBeforeCompile=c=>{c.uniforms.t=l.userData.t,c.vertexShader=`uniform float t;
`+c.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;transformed.z+=sin(t*1.5+uv.y*5.+position.x)*.12*(1.-uv.y);")},l}h(yM,"bannerMat");var Cd={};function MM(i,t){let e=i+(t*7|0)%3;if(Cd[e])return Cd[e];let n=document.createElement("canvas"),s=du(t+11);n.width=512,n.height=256;let r=n.getContext("2d");if(i==="spires")for(let[l,c,u]of[[0,.55,70],[1,1,50]]){r.fillStyle=`rgba(255,255,255,${c})`;for(let f=0;f<22;f++){let d=f*24+l*11+s()*8,p=7+s()*14,x=u+s()*90;r.fillRect(d,256-x,p,x),r.beginPath(),r.moveTo(d-3,256-x),r.lineTo(d+p/2,256-x-20-s()*40),r.lineTo(d+p+3,256-x),r.fill(),s()<.4&&r.fillRect(d-6,256-x*.5,p+12,6)}}else for(let[l,c,u]of[[.5,120,50],[.8,160,40],[1,200,30]]){r.fillStyle=`rgba(255,255,255,${l})`,r.beginPath(),r.moveTo(0,256);let f=c;for(let d=0;d<=512;d+=8)f=La(f+(s()-.5)*14,c-u,c+u*.6),r.lineTo(d,f);r.lineTo(512,256),r.fill()}let a=r.createLinearGradient(0,160,0,256);r.globalCompositeOperation="destination-out",a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,.5)"),r.fillStyle=a,r.fillRect(0,0,512,256);let o=new Je(n);return o.colorSpace=We,o.userData.keep=1,Cd[e]=o}h(MM,"skyline");var Ia=900,Id=class{static{h(this,"Sparks")}constructor(t){let e=new ue;this.p=new Float32Array(Ia*3),this.c=new Float32Array(Ia*3),this.z=new Float32Array(Ia),e.setAttribute("position",new ie(this.p,3)),e.setAttribute("col",new ie(this.c,3)),e.setAttribute("sz",new ie(this.z,1)),this.u={map:{value:ni},sc:{value:400},fd:{value:.04}},this.m=new Ce({uniforms:this.u,vertexShader:"attribute float sz;attribute vec3 col;varying vec3 vc;uniform float sc,fd;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float d=max(-mv.z,.05);gl_PointSize=min(sz*sc/d,256.);vc=col*exp(-fd*fd*d*d);}",fragmentShader:"uniform sampler2D map;varying vec3 vc;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vc*t.a,1.);}",blending:En,transparent:!0,depthWrite:!1}),this.o=new Tr(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=3,t.add(this.o),this.q=[...Array(Ia)].map(()=>({l:0,m:1,p:D(),v:D(),c:new it,c2:new it,s0:0,s1:0,k:0})),this.i=0}add(t,e,n,s,r,a,o,l=0){let c=this.q[this.i=(this.i+1)%Ia];c.l=c.m=n,c.p.copy(t),c.v.copy(e),c.s0=s,c.s1=r,c.c.copy(a),c.c2.copy(o||a),c.k=l}update(t,e){let{p:n,c:s,z:r}=this;for(let o=0;o<Ia;o++){let l=this.q[o];if(l.l<=0){r[o]&&(r[o]=0);continue}l.l-=t;let c=1-Math.max(0,l.l)/l.m;l.k===1&&(l.v.x+=Math.sin(e*2+o)*t*.4),l.p.addScaledVector(l.v,t),n[o*3]=l.p.x,n[o*3+1]=l.p.y,n[o*3+2]=l.p.z;let u=l.k===2?1:l.k===1?Math.min(1,c*8)*(1-c)*(.6+.4*Math.sin(e*13+o*3)):Math.min(1,c*7)*(1-c)**1.3;s[o*3]=Zi(l.c.r,l.c2.r,c)*u,s[o*3+1]=Zi(l.c.g,l.c2.g,c)*u,s[o*3+2]=Zi(l.c.b,l.c2.b,c)*u,r[o]=Zi(l.s0,l.s1,c)}let a=this.o.geometry.attributes;a.position.needsUpdate=a.col.needsUpdate=a.sz.needsUpdate=!0}};function bM(){let i={zen:{value:new it("#0d1216")},hor:{value:new it("#34403f")},cc:{value:new it("#3a4446")},md:{value:D(.28,.26,-.92).normalize()},moon:{value:0},t:{value:0}},t=new Ce({uniforms:i,vertexShader:"varying vec3 vd;void main(){vd=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform vec3 zen,hor,cc,md;uniform float moon,t;varying vec3 vd;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){vec3 d=normalize(vd);float y=d.y;vec3 c=mix(hor,zen,pow(clamp(y,0.,1.),.6));
float md2=dot(d,md);vec3 mc=vec3(.9,.95,1.)*moon;c+=mc*(pow(max(md2,0.),40.)*.25+pow(max(md2,0.),400.)*.4);
if(y>0.){vec2 q=d.xz/(y+.18)*1.4+vec2(t*.01,t*.004);float k=smoothstep(.45,.85,fb(q));float lit=pow(max(md2,0.),6.)*moon;c=mix(c,cc*(1.+lit*1.5),k*.8*smoothstep(0.,.25,y));}
float disc=smoothstep(.99955,.99975,md2)*moon;c=mix(c,vec3(.92,.93,.88),disc);
if(y<0.)c=hor;gl_FragColor=vec4(c,1.);}`,depthWrite:!1,depthTest:!1,side:An,fog:!1}),e=new Wt(new Qn(80,32,16),t);return e.renderOrder=-10,e.frustumCulled=!1,e}h(bM,"sky");var Ld=["fog","key","rimA","rimB","hs","hg","zen","hor","cc","dust"];function SM(i){let t={};for(let e of Ld)t[e]=new it(i[e]??"#ffffff");for(let e of["den","ki","rai","rbi","hi","moon","exp"])t[e]=i[e];return t}h(SM,"amb");var wM=4,fu=class{static{h(this,"World")}constructor(t,e){this.sc=t,this.L=e,this.root=new Xe,this.root.matrixAutoUpdate=!1,t.add(this.root),this.sky=bM(),t.add(this.sky),this.fx=new Id(this.root),this.pl=[...Array(wM)].map(()=>{let s=new Er("#ff7a34",0,9,1.7);return t.add(s),s}),this.zones=[],this.legs=[],this.pts=[],this.n=0,this.pose={x:0,z:0,h:0,mx:1},this.leg=0,this.u=0,this.heat=0,this.t=0,this.H=new Ot,this.Hi=new Ot,this.dust=0;let n=this.add(hu);this.a={};for(let s in n.amb)this.a[s]=n.amb[s].clone?n.amb[s].clone():n.amb[s];this.ensure(),this.place()}add(t){let e=this.n++,n=t.fight||t===hu?1:this.flip=-(this.flip||-1),s=new Pd(1e3+e*7919),r=t.build(s,e),{x:a,z:o,h:l}=this.pose,c=new Ot().makeTranslation(a,0,o).multiply(new Ot().makeRotationY(l)).multiply(new Ot().makeScale(n,1,1));s.g.add(s.b.mesh(xM(r.c,r.mo))),s.g.matrixAutoUpdate=!1,s.g.matrix.copy(c),this.root.add(s.g);let u=h(y=>D(y[0],y[1]??0,y[2]??y[1]).applyMatrix4(c),"W"),f=h(([y,b])=>D(y,0,b).applyMatrix4(c),"w2"),d=h(y=>l+n*y,"hw"),p={i:e,name:r.name,g:s.g,M:c,Mi:c.clone().invert(),rect:r.rect,amb:SM(r.amb),fires:s.fires.map(y=>({...y,w:y.p.clone().applyMatrix4(c)})),glows:s.glows.map(y=>({...y,w:y.p.clone().applyMatrix4(c)})),embers:s.em.map(y=>({...y,wa:y.a.clone().applyMatrix4(c),wb:y.b.clone().applyMatrix4(c)})),anims:s.anims,halos:s.halos,upd:r.update,cams:(r.cams||[]).map(y=>({...y,w:u(y.p),lw:y.l?u(y.l):null}))};this.zones.push(p);let x=r.path.map(f),v=r.fight?r.path.findIndex(y=>y[0]===r.fight[0]&&y[1]===r.fight[1]):-1;x.forEach((y,b)=>{let w=this.pts[this.pts.length-1];if((!w||w.distanceTo(y)>.25)&&this.pts.push(y),b===v){let S=new Ti(this.pts,!1,"centripetal"),M=S.getLength();S.arcLengthDivisions=Math.ceil(M*24),S.updateArcLengths();let C=d(r.fh||0),_=new Ot().makeTranslation(y.x,0,y.z).multiply(new Ot().makeRotationY(C));this.legs.push({c:S,len:S.getLength(),F:_,fh:C,zone:p,title:r.title}),this.pts=[y]}});let g=r.exit,m=D(g[0],0,g[1]).applyMatrix4(c);return this.pose={x:m.x,z:m.z,h:d(g[2])},p}ensure(){for(;this.legs.length<this.leg+3;){let e=this.nf||0,n=e%8===7?Hm:wd[e%wd.length];this.lastF!==void 0&&this.add(Td[(this.np=(this.np||0)+1)%Td.length]),this.add(n),this.lastF=e,this.nf=e+1}let t=this.legs[Math.max(0,this.leg-1)].zone.i-2;this.zones=this.zones.filter(e=>e.i>=t?!0:(e.g.removeFromParent(),e.g.traverse(n=>{if(n.geometry&&n.geometry.dispose(),n.material){let s=n.material.map;s&&s!==ni&&!s.userData.keep&&s.dispose(),n.material.dispose()}}),!1))}restart(t=0){for(let e of this.zones)e.g.removeFromParent(),e.g.traverse(n=>{if(n.geometry&&n.geometry.dispose(),n.material){let s=n.material.map;s&&s!==ni&&!s.userData.keep&&s.dispose(),n.material.dispose()}});this.zones=[],this.legs=[],this.pts=[],this.n=0,this.pose={x:0,z:0,h:0,mx:1},this.leg=0,this.u=0,this.flip=void 0,this.np=this.lastF=void 0,this.nf=t,this.add(hu),this.ensure(),this.place()}get cur(){return this.legs[this.leg]}at(t=this.u,e=this.cur){let n=La(t/e.len,0,1),s=e.c.getPointAt(n),r=e.c.getTangentAt(n),a=Math.atan2(r.x,r.z);if(e.len-t<1.2){let o=e.fh-a;o=Math.atan2(Math.sin(o),Math.cos(o)),a+=o*Ad(1-(e.len-t)/1.2)}return{p:s,h:a}}place(){let{p:t,h:e}=this.at();this.hx=t,this.hh=e,this.H.makeTranslation(t.x,0,t.z).multiply(new Ot().makeRotationY(e)),this.Hi.copy(this.H).invert(),this.root.matrix.copy(this.Hi),this.root.matrixWorldNeedsUpdate=!0,this.root.updateMatrixWorld(!0),this.sky.quaternion.setFromRotationMatrix(this.Hi)}frame(t,e=new Ot){return e.multiplyMatrices(this.Hi,t.F)}toHero(t,e=D()){return e.copy(t).applyMatrix4(this.Hi)}update(t,e){let n=this.t+=t,s=this.heat,r=this.hx,a=this.a,o=0,l={};for(let g of this.zones){let m=r.clone().applyMatrix4(g.Mi),[y,b,w,S]=g.rect,M=Math.max(y-m.x,0,m.x-b),C=Math.max(w-m.z,0,m.z-S),_=Math.hypot(M,C),A=Math.pow(1-Ad(La(_/5,0,1)),2)+1e-4*Math.exp(-_*.05);if(g.near=_,!(A<1e-6)){o+=A;for(let P of Ld)(l[P]||=new it(0,0,0)).add(g.amb[P].clone().multiplyScalar(A));for(let P of["den","ki","rai","rbi","hi","moon","exp"])l["_"+P]=(l["_"+P]||0)+g.amb[P]*A}}if(o>0){let g=1-Math.exp(-t*3);for(let m of Ld)a[m].lerp(l[m].multiplyScalar(1/o),g);for(let m of["den","ki","rai","rbi","hi","moon","exp"])a[m]=Zi(a[m],l["_"+m]/o,g)}let c=a.fog.clone().lerp(new it("#3a1710"),s),u=this.sc;u.fog.color.copy(c),u.fog.density=a.den*(_l?.55:1),u.background.copy(c);let f=this.L;f.key.color.copy(a.key).lerp(new it("#ff9a60"),s*.6),f.key.intensity=a.ki,f.rimA.color.copy(a.rimA).lerp(new it("#ff6a30"),s*.8),f.rimA.intensity=a.rai,f.rimB.color.copy(a.rimB),f.rimB.intensity=a.rbi,f.hemi.color.copy(a.hs),f.hemi.groundColor.copy(a.hg),f.hemi.intensity=a.hi,f.gl.toneMappingExposure=a.exp;let d=this.sky.material.uniforms;d.zen.value.copy(a.zen).lerp(new it("#2a0a04"),s),d.hor.value.copy(c),d.cc.value.copy(a.cc).lerp(new it("#5a2010"),s),d.moon.value=a.moon*(1-s),d.t.value=n,this.sky.position.copy(e.position),this.fx.u.fd.value=a.den;for(let g of this.zones){let m=g.near<70;if(g.g.visible=m,!!m){for(let y of g.anims)y(n);for(let y of g.halos){let b=y.sp.getWorldPosition(D()).distanceTo(e.position);y.sp.material.opacity=y.o*Ad(La((b-y.r*.4)/(y.r*1.2),0,1))}g.upd&&g.upd(g,n,s)}}let p=this.fx,x=[],v=this.hx;for(let g of this.zones)if(!(g.near>45)){for(let m of g.fires){if(m.w.distanceTo(v)>40)continue;for(m.acc=(m.acc||0)+t*(m.t==="t"?16:26)*Math.min(1.5,m.s+.3);m.acc>1;){m.acc--;let w=.09*m.s;p.add(D(m.w.x+(Math.random()-.5)*w*2,m.w.y+Math.random()*.05,m.w.z+(Math.random()-.5)*w*2),D((Math.random()-.5)*.12,(.55+Math.random()*.5)*(.6+m.s*.4)*(1+s*.4),(Math.random()-.5)*.12),.4+Math.random()*.45,.42*m.s*(1+s*.3),.06*m.s,TM,AM),Math.random()<.05&&p.add(m.w.clone().add(D(0,.2*m.s,0)),D((Math.random()-.5)*.5,.8+Math.random(),(Math.random()-.5)*.5),1.4+Math.random(),.035,.02,EM,qm,1)}let b=this.toHero(m.w);x.push({f:m,s:m.i/(1+Math.pow(b.distanceTo(D(0,1,2.2))/m.r,2)*3),hv:b})}for(let m of g.glows){if(m.w.distanceTo(v)>30)continue;let y=.75+.25*Math.sin(n*9+m.ph)*Math.sin(n*5.3+m.ph*2);p.add(m.w,D(0,0,0),t*1.01+.001,m.s*y,m.s*y,m.c.clone().multiplyScalar(.9),null,2)}for(let m of g.embers)if(!(g.near>25))for(m.acc+=t*m.rate;m.acc>1;){m.acc--;let y=D(Zi(m.wa.x,m.wb.x,Math.random()),Zi(m.wa.y,m.wb.y,Math.random()),Zi(m.wa.z,m.wb.z,Math.random()));p.add(y,D((Math.random()-.5)*.3,m.up*(.6+Math.random()*.8),(Math.random()-.5)*.3),3+Math.random()*4,.045,.03,m.c,qm,1)}}for(x.sort((g,m)=>m.s-g.s),this.pl.forEach((g,m)=>{let y=x[m];if(!y){g.intensity=Zi(g.intensity,0,1-Math.exp(-t*6));return}let b=y.f,w=1+Math.sin(n*11+b.ph*4)*.17+Math.sin(n*23+b.ph)*.13;g.userData.f!==b&&(g.userData.f=b,g.intensity*=.5),g.position.copy(y.hv).add(D(0,.35*b.s,0)),g.color.copy(b.c),g.distance=b.r,g.intensity=Zi(g.intensity,b.i*w*(1+s*.8),1-Math.exp(-t*10))}),this.dust+=t*22;this.dust>1;){this.dust--;let g=this.toHeroInv(D((Math.random()-.5)*7,Math.random()*3.6,Math.random()*9-2.5));p.add(g,D((Math.random()-.5)*.08,.04+Math.random()*.1,(Math.random()-.5)*.08),4+Math.random()*3,.03,.03,a.dust.clone().multiplyScalar(.35+s),null,1)}p.update(t,n)}toHeroInv(t){return t.applyMatrix4(this.H)}},TM=new it("#ffc070").multiplyScalar(1.4),AM=new it("#ff3a08").multiplyScalar(.7),EM=new it("#ffb060").multiplyScalar(1.6),qm=new it("#ff4010");var $m=[["hp","Health","More life to lose"],["atk","Attack","Harder cuts"],["sh","Shield","Blocks drain less"],["mg","Magic","Rings charge faster and burn hotter"]],Dd={armor:4,helm:4,sword:4,shield:9,cape:5,ring:0},CM=50;function vl(i,t){return i==="ring"?Xi[t].t/4+Xi[t].e/5*.08:t<20?t/19:.3+(t-20)/9*.7}h(vl,"tier");function yl(i,t){let e=vl(i,t),n={armor:1,helm:.7,sword:1.1,shield:.7,cape:.35,ring:.9}[i];return Math.round((100+9e3*Math.pow(e,1.7))*n/10)*10}h(yl,"price");function Ud(i,t){let e=vl(i,t);switch(i){case"armor":return{hp:Math.round(10+70*e)};case"helm":return{hp:Math.round(5+35*e),mg:Math.round(2+10*e)};case"sword":return{atk:Math.round(14+60*e)};case"shield":return{sh:Math.round(10+60*e)};case"ring":return{mg:Math.round(4+26*e)};default:return{xp:Math.round(5+20*e)}}}h(Ud,"gearStat");var Jm=h((i,t)=>Object.entries(Ud(i,t)).map(([e,n])=>`+${n} ${{hp:"health",atk:"attack",sh:"shield",mg:"magic",xp:"% XP"}[e]}`).join(" \xB7 "),"statText"),RM=h((i,t)=>Math.round((250+3200*vl(i,t))/10)*10,"masterNeed");function Km(i){let t={lv:1,xp:0,pts:0,st:{hp:0,atk:0,sh:0,mg:0},gold:300,own:null,mx:{},rb:0,deep:0,far:0,kills:0,pot:1};for(let e in t)i[e]===void 0&&(i[e]=t[e]);if(!i.own){i.own={};for(let e in Dd)i.own[e]=[...new Set([Dd[e],i[e]??Dd[e]])]}return i}h(Km,"fresh");var Ml=h((i,t,e)=>i.own[t].includes(e),"owns"),Da=h((i,t,e)=>Math.min(1,(i.mx[t+e]||0)/RM(t,e)),"mastery"),Or=h(i=>Math.round(220*Math.pow(i,1.55)),"xpNeed");function pu(i){let t={};for(let e of["armor","helm","sword","shield","ring","cape"])for(let[n,s]of Object.entries(Ud(e,i[e])))t[n]=(t[n]||0)+s;for(let e of["armor","helm","sword","shield","ring"])if(Da(i,e,i[e])>=1)for(let[n,s]of Object.entries(Ud(e,i[e])))t[n]+=Math.round(s*.2);return{hp:80+14*i.st.hp+(t.hp||0),atk:(1+.07*i.st.atk)*(.35+(t.atk||0)/40),sh:60+12*i.st.sh+(t.sh||0),mg:1+.1*i.st.mg+(t.mg||0)/40,xp:1+(t.xp||0)/100}}h(pu,"hero");function Nd(i,t){let e=Math.max(1,Math.round(1+t*1.6+i.rb*1.2+(i.lv-1)*.35));return{lv:e,hp:Math.round(1500*(1+.17*(e-1))),dmg:.8+.07*(e-1),speed:Math.min(1.18,1+.012*(e-1))}}h(Nd,"foe");function Qm(i,t,e){let n=pu(i),r=(80+55*t.lv)*(e?1:.35)+t.parry*8+t.perf*14+t.hits*3;r=Math.round(r*n.xp);let a=Math.round(e?90+65*t.lv+Math.random()*30*t.lv:10*t.lv);return{xp:r,gold:a}}h(Qm,"reward");function jm(i,t){let e={lv0:i.lv,mastered:[],pts:0};for(i.gold+=t.gold,i.xp+=t.xp;i.lv<CM&&i.xp>=Or(i.lv);)i.xp-=Or(i.lv),i.lv++,i.pts++,e.pts++;for(let n of["armor","helm","sword","shield","ring"]){let s=n+i[n];Da(i,n,i[n])>=1||(i.mx[s]=(i.mx[s]||0)+t.xp,Da(i,n,i[n])>=1&&(e.mastered.push(n),i.pts++,e.pts++))}return e}h(jm,"pay");var Se=Math.random,tg=.012,eg=new Ot,Ua=new ln,Fd=D(0,1,0),Bd=D(),mu=new Ot().makeScale(0,0,0);function IM(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=i,s=h(()=>(n=n*16807%2147483647)/2147483647,"r");e.fillStyle="#fff";let r=h((a,o,l)=>{e.beginPath(),e.arc(a,o,l,0,7),e.fill()},"b");for(let a=0;a<14;a++)r(64+(s()-.5)*26,64+(s()-.5)*26,7+s()*9);for(let a=0;a<17;a++){let o=s()*6.28,l=18+s()*40,c=1+s()*3.4;e.beginPath(),e.moveTo(64+Math.cos(o-.12)*14,64+Math.sin(o-.12)*14),e.quadraticCurveTo(64+Math.cos(o)*l*.6,64+Math.sin(o)*l*.6,64+Math.cos(o)*l,64+Math.sin(o)*l),e.lineTo(64+Math.cos(o+.12)*14,64+Math.sin(o+.12)*14),e.fill(),r(64+Math.cos(o)*l,64+Math.sin(o)*l,c)}for(let a=0;a<20;a++){let o=s()*6.28,l=34+s()*27;r(64+Math.cos(o)*l,64+Math.sin(o)*l,.6+s()*1.8)}return new Je(t)}h(IM,"splatTex");var gu=class{static{h(this,"Gore")}constructor(t,e){this.sc=t,this.sfx=e,this.on=!0;let n=this.N=460;this.d=[...Array(n)].map(()=>({l:0,p:D(),v:D(),s:1})),this.i=0;let s=this.mat=new Oe({color:"#640505",roughness:.34,metalness:0,envMapIntensity:.6});this.im=new Vs(new Ws(1,1),s,n),this.im.frustumCulled=!1,this.im.count=1,this.im.setMatrixAt(0,mu),t.add(this.im),this.M=54,this.dec=[3,11,29,71].map((r,a)=>{let o=new Vs(new un(1,1).rotateX(-Math.PI/2),new zo({color:"#4d0303",specular:"#1c0e0c",shininess:70,alphaMap:IM(r*991),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-a,polygonOffsetUnits:-2}),this.M);return o.frustumCulled=!1,o.count=1,o.setMatrixAt(0,mu),o.receiveShadow=!0,o.renderOrder=1,o.n=0,o.g=[],t.add(o),o}),this.dk=0,this.chunks=[],this.em=[],this.sn=[]}drop(t,e,n=1){if(!this.on)return;let s=this.d[this.i=(this.i+1)%this.N];s.l=1.6,s.p.copy(t),s.v.copy(e),s.s=n,s.h=Se()<.5}spray(t,e,n,s=3,r=1){for(let a=0;a<e;a++){let o=.25+Se()*1;this.drop(t.clone().add(D((Se()-.5)*.08,(Se()-.5)*.08,(Se()-.5)*.08)),n.clone().multiplyScalar(s*o).add(D((Se()-.5)*s*.55,(Se()-.3)*s*.5,(Se()-.5)*s*.55)),r*(.35+Se()*Se()*1.5))}}splat(t,e,n,s=0){if(!this.on)return;let r=this.dec[this.dk=(this.dk+1)%4],a=r.n=(r.n+1)%this.M;r.count=Math.max(r.count,a+1);let o=Se()*6.28,l=n*(.8+Se()*.5),c=h(u=>{r.setMatrixAt(a,eg.compose(Bd.set(t,tg,e),Ua.setFromAxisAngle(Fd,o),D(l*u,1,n*u))),r.instanceMatrix.needsUpdate=!0},"put");s&&r.g.push({t:0,d:s,put:c}),c(s?.15:1)}emit(t,e,n,s,r){this.em.push({f:t,rate:e,l:n,m:n,sp:s,dir:r,a:0,t:0})}sinew(t,e,n,s=9){if(this.on)for(let r=0;r<s;r++){let a=new Wt(new hn(.0022+Se()*.004,.0022+Se()*.004,1,5),this.mat),o=h(()=>D((Se()-.5)*n*1.5,(Se()-.5)*n*1.5,(Se()-.5)*n*1.5),"f");this.sc.add(a),this.sn.push({o:a,a:t,b:e,fa:o(),fb:o(),m:.1+Se()*.26})}}chunk(t,e,n,s,{r=.08,axis:a=null,bleed:o=0,snd:l="fall",cut:c=null}={}){t.position.copy(e),this.sc.add(t),t.castShadow=!0,this.chunks.push({o:t,v:n.clone(),w:s.clone(),r,axis:a,bleed:o,snd:l,cut:c,b:0,rest:!1,e:0})}reset(){for(let t of this.sn)t.o.removeFromParent();this.sn=[];for(let t of this.chunks)t.o.removeFromParent(),t.o.traverse(e=>e.geometry&&e.geometry.dispose());this.chunks=[],this.em=[];for(let t of this.d)t.l=0;for(let t of this.dec)t.g=[],t.n=0,t.count=1,t.setMatrixAt(0,mu),t.instanceMatrix.needsUpdate=!0}update(t){let e=0;for(let n of this.d){if(n.l<=0)continue;if(n.l-=t,n.v.y-=9.8*t,n.v.multiplyScalar(Math.exp(-t*.5)),n.p.addScaledVector(n.v,t),n.p.y<tg){n.l=0,(n.h||n.s>.7)&&this.splat(n.p.x,n.p.z,(.07+.15*n.s)*(.8+Se()*.6));continue}if(this.eye&&n.p.distanceToSquared(this.eye)<.16)continue;let s=n.v.length(),r=this.eye?.0042*Math.min(1.9,n.s):.007*n.s;Ua.setFromUnitVectors(Fd,Bd.copy(n.v).multiplyScalar(1/Math.max(.01,s))),this.im.setMatrixAt(e++,eg.compose(n.p,Ua,this.eye?D(r*.72,r*(1.05+s*1.5*(n.h?1:.35)),r*.72):D(r*.8,r*(1.1+s*1.15),r*.8)))}e||this.im.setMatrixAt(e++,mu),this.im.count=e,this.im.instanceMatrix.needsUpdate=!0;for(let n of this.dec)n.g=n.g.filter(s=>{s.t+=t;let r=Math.min(1,s.t/s.d);return s.put(.15+.85*(1-(1-r)**2)),r<1});this.em=this.em.filter(n=>{n.l-=t,n.t+=t;let s=Math.max(0,n.l/n.m),r=.25+.75*Math.pow(Math.max(0,Math.sin(n.t*8.5)),2);for(n.a+=n.rate*s*r*t;n.a>1;){n.a--;let a=n.f(),o=n.dir();this.drop(a,o.multiplyScalar(n.sp*(.35+.65*s)*r*(.7+Se()*.5)).add(D((Se()-.5)*.5,(Se()-.5)*.5,(Se()-.5)*.5)),.5+Se()*.9)}return n.l>0}),this.sn=this.sn.filter(n=>{let s=n.a().add(n.fa),r=n.b().add(n.fb),a=r.clone().sub(s),o=a.length();if(o>n.m||!this.on){n.o.removeFromParent();for(let c=0;c<5;c++)this.drop(s.clone().lerp(r,c/4),D((Se()-.5)*.5,Se()*.4,(Se()-.5)*.5),.4+Se()*.6);return!1}n.o.position.copy(s).lerp(r,.5),n.o.quaternion.setFromUnitVectors(Fd,a.multiplyScalar(1/Math.max(o,1e-4)));let l=1.3-.9*o/n.m;return n.o.scale.set(l,o,l),!0});for(let n of this.chunks){if(n.rest)continue;let s=n.o;n.v.y-=9.8*t,s.position.addScaledVector(n.v,t);let r=n.w.length()*t;if(r>1e-5&&s.quaternion.premultiply(Ua.setFromAxisAngle(Bd.copy(n.w).normalize(),r)),n.bleed&&this.on&&!n.b&&Se()<t*70&&this.drop(n.cut?s.localToWorld(n.cut.clone()):s.position.clone(),n.v.clone().multiplyScalar(.4).add(D(Se()-.5,Se()*.6,Se()-.5)),.5+Se()),s.position.y<n.r){if(s.position.y=n.r,n.v.y<-.5){n.b++;let a=Math.min(1,-n.v.y/4);this.sfx.play(n.snd,n.b>1?.35*a+.1:.9*a+.1,n.b>1?1.15:1),this.sfx.play("gore",n.bleed?.5*a:0),n.bleed&&this.splat(s.position.x,s.position.z,.22+.16*Se())}n.v.y*=-.3,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55)}if(s.position.y<=n.r+.002){let a=Math.exp(-t*5);if(n.v.x*=a,n.v.z*=a,n.w.multiplyScalar(a),n.axis){let o=n.axis.clone().applyQuaternion(s.quaternion),l=o.clone().setY(0).normalize();Ua.setFromUnitVectors(o,l);let c=Ua.clone();s.quaternion.premultiply(new ln().slerp(c,1-Math.exp(-t*9)))}if(Math.hypot(n.v.x,n.v.z)<.05&&Math.abs(n.v.y)<.3&&n.w.length()<.25&&(n.e+=t)>.35&&(n.rest=!0,n.bleed)){let o=n.cut?s.localToWorld(n.cut.clone()):s.position;this.splat(o.x,o.z,.55*n.bleed,5),this.splat(o.x+.06,o.z-.05,.4*n.bleed,7)}}}}};function Fa(i,t,e,n){let s=i.attributes.skinIndex,r=i.attributes.skinWeight,a=i.attributes.position,o=new Set(e.map(x=>t.findIndex(v=>v.name===x))),l=a.count,c=new Uint8Array(l);for(let x=0;x<l;x++){let v=0;for(let g=0;g<4;g++)o.has(s.getComponent(x,g))&&(v+=r.getComponent(x,g));c[x]=v>.5&&(!n||n(a.getX(x),a.getY(x),a.getZ(x)))?1:0}let u=[],f=[],d=i.index.array;for(let x=0;x<d.length;x+=3)(c[d[x]]+c[d[x+1]]+c[d[x+2]]>1?f:u).push(d[x],d[x+1],d[x+2]);let p=h(x=>{let v=new ue;for(let g in i.attributes)v.setAttribute(g,i.attributes[g]);return v.setIndex(x),v},"mk");return{keep:p(u),cut:p(f)}}h(Fa,"split");function xu(i,t,e,n){let s=t.index.array,r=new Map,a=[],o=[];for(let p of s)r.has(p)||(r.set(p,a.length),a.push(p)),o.push(r.get(p));let l=new Float32Array(a.length*3),c=D();i.updateMatrixWorld(!0),i.skeleton.update();let u=i.geometry.attributes;a.forEach((p,x)=>{c.fromBufferAttribute(u.position,p),i.applyBoneTransform(p,c),c.applyMatrix4(i.matrixWorld).sub(e).toArray(l,x*3)});let f=new ue;f.setAttribute("position",new ie(l,3));for(let p of["duv","aux","uv"])if(u[p]){let x=u[p].itemSize,v=new Float32Array(a.length*x);a.forEach((g,m)=>{for(let y=0;y<x;y++)v[m*x+y]=u[p].getComponent(g,y)}),f.setAttribute(p,new ie(v,x))}f.setIndex(o),f.computeVertexNormals();let d=new Wt(f,n);return d.receiveShadow=!0,d}h(xu,"freeze");function bl(i,t=1,e=.34){let n=t*7919,s=h(()=>(n=n*16807%2147483647)/2147483647,"rn"),r=new Qn(i,22,12,0,7,0,Math.PI*.62),a=r.attributes.position,o=new Float32Array(a.count*3),l=new it,c=[...Array(7)].map(()=>[s()*6.28,2+s()*5|0,s()]);for(let d=0;d<a.count;d++){let p=a.getX(d),x=a.getY(d),v=a.getZ(d),g=Math.atan2(v,p),m=Math.hypot(p,v)/i,y=0;for(let[b,w,S]of c)y+=Math.sin(g*w+b+m*9*S)*.14*S;a.setY(d,x*.3+y*i*.55*(1-m*m*.5)+(m>.8?(s()-.2)*i*.35:0)),l.set(m>.86?"#6b2a1c":y>.12?"#7c1410":y<-.12?"#2a0304":"#4e0907"),o.set([l.r,l.g,l.b],d*3)}r.setAttribute("color",new ie(o,3)),r.computeVertexNormals();let u=new Xe,f=new Wt(r,new Oe({vertexColors:!0,roughness:.2,side:Le,emissive:"#160000"}));u.add(f);for(let d of e>.3?[-.22,.26]:[0]){let p=new Wt(new hn(i*.17,i*.19,i*.55,9),new Oe({color:"#b39c7c",roughness:.5}));p.position.set(d*i*1.1,i*.32,0),p.rotation.z=(s()-.5)*.4,u.add(p);let x=new Wt(new Gs(i*.11,8).rotateX(-Math.PI/2),new Oe({color:"#4a0d0a",roughness:.4}));x.position.set(d*i*1.1-Math.sin(p.rotation.z)*i*.28,i*.32+i*.283,0),x.rotation.z=p.rotation.z,u.add(x)}return u}h(bl,"stump");var Na=h((i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},"un");async function ng(){let[i,t]=await Promise.all([fetch("d/face.json").then(a=>a.json()),(async()=>{let a=new Image;return a.src="d/face.webp",await a.decode(),a})()]),e=new ue,n=Na(i.r,Int8Array),s=new Float32Array(n.length);for(let a=0;a<n.length;a++)s[a]=n[a]/127;e.setAttribute("position",new ie(Na(i.p,Float32Array),3)),e.setAttribute("normal",new ie(s,3)),e.setAttribute("uv",new ie(Na(i.u,Float32Array),2)),e.setAttribute("skinIndex",new ie(Na(i.s,Uint8Array),4)),e.setAttribute("skinWeight",new ie(Na(i.w,Uint8Array),4,!0)),e.setIndex(new ie(Na(i.i,Uint16Array),1));let r=h((a,o)=>{let l=document.createElement("canvas");l.width=t.width/2,l.height=t.height,l.getContext("2d").drawImage(t,-a*t.width/2,0);let c=new Je(l);return c.flipY=!1,c.anisotropy=4,o&&(c.colorSpace=We),c},"half");return{g:e,m:new Oe({map:r(0,1),normalMap:r(1),color:"#a39a94",envMapIntensity:.55,normalScale:new et(.75,-.75),roughness:.56,metalness:0,side:Le})}}h(ng,"loadFace");var Ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ii=class{static{h(this,"Pass")}constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},LM=new Js(-1,1,1,-1,0,1),Od=class extends ue{static{h(this,"FullscreenTriangleGeometry")}constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},DM=new Od,ir=class{static{h(this,"FullScreenQuad")}constructor(t){this._mesh=new Wt(DM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,LM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Oa=class extends ii{static{h(this,"ShaderPass")}constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_s.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ir(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sl=class extends ii{static{h(this,"MaskPass")}constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_u=class extends ii{static{h(this,"ClearMaskPass")}constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vu=class{static{h(this,"EffectComposer")}constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new et);this._width=n.width,this._height=n.height,e=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oa(Ba),this.copyPass.material.blending=fi,this.timer=new Wo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sl!==void 0&&(a instanceof Sl?n=!0:a instanceof _u&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yu=class extends ii{static{h(this,"RenderPass")}constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new it}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var ig={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var za=class i extends ii{static{h(this,"UnrealBloomPass")}constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new it(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:Ke}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new rn(r,a,{type:Ke});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new rn(r,a,{type:Ke});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=ig;this.highPassUniforms=_s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_s.clone(Ba.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,premultipliedAlpha:!0,blending:En,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new it,this._oldClearAlpha=1,this._basic=new $e,this._fsQuad=new ir(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};za.BlurDirectionX=new et(1,0);za.BlurDirectionY=new et(0,1);var wl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Mu=class extends ii{static{h(this,"OutputPass")}constructor(){super(),this.isOutputPass=!0,this.uniforms=_s.clone(wl.uniforms),this.material=new va({name:wl.name,uniforms:this.uniforms,vertexShader:wl.vertexShader,fragmentShader:wl.fragmentShader}),this._fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Zo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rt=h(i=>document.querySelector(i),"$"),mn=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),qe=h((i,t,e)=>i+(t-i)*e,"lerp"),Xt=Math.random,sg=h(i=>i[Math.floor(Xt()*i.length)],"pick"),sr=h(i=>i*i*(3-2*i),"sm"),UM=[["hero","Hero"],["armor","Armor"],["helm","Helmets"],["sword","Swords"],["shield","Shields"],["cape","Capes"],["ring","Rings"]],pg={},mg="cinderhold.duel1",Pl=new URLSearchParams(location.search).get("demo"),K={armor:4,helm:4,sword:4,shield:9,cape:5,ring:0,hints:1,snd:1,gore:1,seen:0,wins:0,best:0};try{Pl===null&&(K={...K,...JSON.parse(localStorage.getItem(mg)||"{}")})}catch{}Km(K);var Li=h(()=>{if(Pl!==null){K.deep=0;return}try{localStorage.setItem(mg,JSON.stringify(K))}catch{}},"save"),Pn=new eu({canvas:Rt("#gl"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!navigator.webdriver});Pn.toneMapping=Pr;Pn.toneMappingExposure=1.16;Pn.shadowMap.enabled=!0;Pn.shadowMap.type=Rr;var wn=new Mr,Sn=new Tn(50,1,.08,90);wn.fog=new _o("#34403f",.045);wn.background=new it("#34403f");var gg=new rn(4,4,{type:Ke,samples:4}),Vr=new vu(Pn,gg);Vr.addPass(new yu(wn,Sn));var t0=new za(new et(128,128),.3,.55,1.15);Vr.addPass(t0);Vr.addPass(new Mu);var Al=new Oa({uniforms:{tDiffuse:{value:null},t:{value:0},f:{value:0},h:{value:0},z:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,f,h,z;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 q=u-.5;vec3 c=texture2D(tDiffuse,u).rgb;if(z>.004){for(int i=1;i<5;i++)c+=texture2D(tDiffuse,u-q*z*float(i)*.06).rgb;c/=5.;}float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.88-h*.45);c=mix(c*vec3(.93,1.,1.04),c*vec3(1.06,1.,.92),smoothstep(.1,.7,l));c=(c-.5)*1.09+.5;float v=dot(q,q);c*=1.-v*1.05;c=mix(c,vec3(.30,.02,.0),h*smoothstep(.12,.5,v)*.8);c+=(n(u*917.+t)-.5)*.035;gl_FragColor=vec4(c+f,1.);}"});Vr.addPass(Al);var Hn=1,Wn=1,Ss=Math.min(devicePixelRatio||1,2),Bn=!0,Yd=!0;function Ru(){Hn=innerWidth||1,Wn=innerHeight||1,Bn=Wn>Hn*.95,Pn.setPixelRatio(Ss),Pn.setSize(Hn,Wn,!1),Vr.setPixelRatio(Ss),Vr.setSize(Hn,Wn),t0.setSize(Hn*Ss*.5,Wn*Ss*.5),Sn.aspect=Hn/Wn}h(Ru,"size");addEventListener("resize",Ru);var xi=new Cr("#ffe0bf",3.3);xi.position.set(2.8,5,-2.6);xi.target.position.set(0,.9,1);xi.castShadow=!0;xi.shadow.mapSize.set(1024,1024);Object.assign(xi.shadow.camera,{left:-3,right:3,top:3,bottom:-2.4,near:.5,far:13});xi.shadow.bias=-.0012;xi.shadow.normalBias=.03;xi.shadow.radius=3;var e0=new Cr("#bfe0e6",3);e0.position.set(-3.2,3,5);var n0=new Cr("#ffc48a",1.9);n0.position.set(3.6,2.4,5);var xg=new Go("#9fb2b4","#33281f",.95);wn.add(xi,xi.target,e0,n0,xg);var Va,fe,vt,q,pn,zd,kd,rr=new Xe;rr.matrixAutoUpdate=!1;wn.add(rr);var Gr=null,ur=!1,El=!0,Zd=!1,i0=!1,Pu=0,rg=0,ag=null,zr=new Map,Vd={},ka=h(i=>fetch("d/"+i+".json").then(t=>{if(!t.ok)throw Error(i);return t.json()}),"J"),NM=h(i=>Vd[i]||(Vd[i]=ka(i).catch(t=>{throw delete Vd[i],t})),"pk");async function FM(i,t){let e=i+t;if(!zr.has(e)){let n=(async()=>{let r=i==="armor"?await ka("fa"+t):(await NM(i+"_"+(t/10|0)))[t%10];return{j:r,g:await su(r)}})();zr.set(e,n),n.catch(()=>zr.delete(e));let s=[...zr.keys()].filter(r=>r.startsWith("armor")&&r!=="armor19");if(s.length>4)for(let r of s.slice(0,-3))zr.get(r).then(a=>a.g.dispose()),zr.delete(r)}return zr.get(e)}h(FM,"asset");var BM=fn.lf+1,OM=fn.rf+1,Gd={spi:.014,che:.028,nec:.045,hea:.06,lc:.03,rc:.03,rh:.024,rp:.03,d:.024,ed:.024,lh:.024,lp:.03,n:.03},zM=[...new Set(Object.values(Gd))].map(i=>({l:i,ch:Object.keys(Gd).filter(t=>Gd[t]===i),buf:new Float32Array(Nn)})),Iu=class extends lu{static{h(this,"Fighter")}constructor(t,e,n,s){super(JSON.parse(JSON.stringify(t)),e),this.set=n,this.p=new Float32Array(Nn),this.fr=new Float32Array(Nn),this.sm=new Float32Array(Nn),this.on={},this.mats=[],ml(n.guard,0,this.p),this.root.rotation.y=s,wn.add(this.root),this.hist=[],this.play("guard",{fade:0})}play(t,e={}){if(!this.set[t])throw Error(t);this.c=this.set[t],this.n=t,this.t=e.at||0,this.fd=e.fade??.1,this.sp=e.speed||1,this.warp=e.warp||0,this.then=e.then||null,this.tr=0,ml(this.c,this.t,this.sm);let n=Nn-1,s=this.pd||.016;this.ft=0,this.off||(this.off=new Float32Array(Nn),this.vel=new Float32Array(Nn),this.pp=new Float32Array(Nn));for(let a=0;a<Nn;a++)this.off[a]=this.p[a]-this.sm[a],this.vel[a]=this.ran>1&&this.fd?mn((this.p[a]-this.pp[a])/s,-700,700)*.8:0;let r=this.off[n];Math.abs(r)>180&&(this.off[n]=r-360*Math.sign(r)),this.vel[n]=0}anim(t){if(t<=0)return;let e=this.c,n=t*this.sp;if(this.warp&&this.t<e.wind?(n=t*e.wind/this.warp,this.t=this.t+n>e.wind?e.wind+(this.t+n-e.wind)*this.warp/e.wind:this.t+n):this.t+=n,this.t>=e.len){if(e.loop)this.t%=e.len;else if(!e.hold){let o=this.then;this.play("guard",{fade:.26}),o&&o()}}this.ft+=t,this.pp.set(this.p),this.pd=t,this.ran=(this.ran||0)+1;let s=Math.min(this.t,this.c.len);if(ml(this.c,s,this.sm),this.lag!==0)for(let o of zM){let l=s-o.l*(this.lag||1);l<0&&(l=this.c.loop?l+this.c.len:0),ml(this.c,l,o.buf);for(let c of o.ch){let u=fn[c];this.sm[u]=o.buf[u],this.sm[u+1]=o.buf[u+1],this.sm[u+2]=o.buf[u+2]}}let r=this.fd?5.6/this.fd:0,a=r?Math.exp(-r*this.ft):0;for(let o=0;o<Nn;o++)this.p[o]=this.sm[o]+(a>1e-4?a*(this.off[o]+(this.vel[o]+r*this.off[o])*this.ft):0);this.maim&&this.lame(),this.springs(t),this.solve(this.p),this.g.rotation.y=this.p[Nn-1]*Math.PI/180,this.root.updateMatrixWorld(!0);for(let o of[BM,OM]){let l=this.p[o];l>.118?this["u"+o]=1:this["u"+o]&&l<.095&&(this["u"+o]=0,this.foot&&this.foot())}}toHit(){let t=this.c;return this.t<t.wind&&this.warp?(t.wind-this.t)/t.wind*this.warp+(t.hit-t.wind):t.hit-this.t}lame(){let t=this.p,e=fn;if(t[e.two]=0,t[e.che+2]+=4,this.c.own&&this.ft>.1)return;let n=this.c.own?this.ft*10:1,s=e.rh,r=[.47-(t[s]+.24)*.18,1.12+(t[s+1]-1.06)*.28,.04-(t[s+2]-.3)*.75],a=[.7,-.35,-.55],o=[1,0,.3];for(let l=0;l<3;l++)t[e.lh+l]=qe(r[l],t[e.lh+l],this.c.own?n:0),t[e.lp+l]=a[l],t[e.n+l]=o[l]}at(t,e=0){let n=D();return this.b[t].getWorldPosition(n),n.y+=e,n}blade(t){let e=D(0,.078+t*this.len,0);return this.sword.localToWorld(e)}skin(t,e,n){let s=new Mo(t,e);return s.frustumCulled=!1,s.castShadow=!!n,s.receiveShadow=!0,this.g.add(s),s.bind(this.skel,new Ot),s}async wear(t,e,n){let s=this.on["_"+t]=(this.on["_"+t]||0)+1,r=await FM(t,e);if(s!==this.on["_"+t])return;let a=n?{...r.j,...n(r.j)}:r.j,o=Nr(a),l;a.sk?l=this.skin(r.g,o,t==="helm"):(l=new Wt(t==="sword"&&!r.g.userData.fat?(r.g.userData.fat=1,zm(r.g)):r.g,o),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,(t==="sword"?this.sword:this.shield).add(l)),this.on[t]&&(this.on[t].removeFromParent(),this.on[t].material.dispose()),this.on[t]=l,l.userData.j=a,t==="sword"&&(r.g.computeBoundingBox(),this.len=r.g.boundingBox.max.y-.078),t==="shield"&&this.mountShield(a)}},Lu=class{static{h(this,"Trail")}constructor(t){this.N=44;let e=this.N,n=new ue;this.P=new Float32Array(e*6),this.C=new Float32Array(e*6),n.setAttribute("position",new ie(this.P,3)),n.setAttribute("color",new ie(this.C,3));let s=[];for(let r=0;r<e-1;r++)s.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);n.setIndex(s),this.m=new Wt(n,new $e({vertexColors:!0,blending:En,side:Le,transparent:!0,depthWrite:!1})),this.m.frustumCulled=!1,wn.add(this.m),this.h=[],this.col=new it(t),this.k=0}step(t,e,n){let s=t.blade(0),r=t.blade(1).sub(s),a=r.length();r.normalize(),this.k=qe(this.k,e?1:0,1-Math.exp(-n*(e?45:16)));let o=this.h[0],l=h((u,f,d)=>this.h.unshift([u.clone().addScaledVector(f,a*.35),u.clone(),u.clone().addScaledVector(f,a),d,f.clone()]),"put");if(o){let u=o[4].angleTo(r),f=Math.min(14,Math.ceil(u/.1)),d=D().crossVectors(o[4],r);if(d.lengthSq()>1e-8){d.normalize();for(let p=1;p<f;p++){let x=p/f;l(o[1].clone().lerp(s,x),o[4].clone().applyAxisAngle(d,u*x),this.k)}}}for(l(s,r,this.k),this.acc=(this.acc||0)+n;this.acc>1/60;)this.acc-=1/60,this.h.length>3&&!e&&(this.h.length=Math.max(2,this.h.length-3));this.h.length=Math.min(this.h.length,this.N);let c=this.col;for(let u=0;u<this.N;u++){let f=this.h[Math.min(u,this.h.length-1)],d=u>=this.h.length?0:f[3]*Math.pow(1-u/this.N,1.6)*.62;f[0].toArray(this.P,u*6),f[2].toArray(this.P,u*6+3),this.C.set([0,0,0,c.r*d,c.g*d,c.b*d],u*6)}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.color.needsUpdate=!0}},_g,or,Ul=320,Il=new ue,vg=new Float32Array(Ul*6),Tu=new Float32Array(Ul*6),yg=[...Array(Ul)].map(()=>({l:0,p:D(),v:D(),c:new it,m:1}));Il.setAttribute("position",new ie(vg,3));Il.setAttribute("color",new ie(Tu,3));var Mg=new wo(Il,new ga({vertexColors:!0,blending:En,transparent:!0,depthWrite:!1}));Mg.frustumCulled=!1;wn.add(Mg);var og=0;function Ii(i,t,e,n,s,r=9){let a=new it(e);for(let o=0;o<t;o++){let l=yg[og=(og+1)%Ul];l.l=l.m=.22+Xt()*.5,l.g=r,l.p.copy(i),l.v.set(Xt()-.5,Xt()-.3,Xt()-.5).normalize().multiplyScalar(n*(.25+Xt())),s&&l.v.addScaledVector(s,n*(.4+Xt()*.8)),l.c.copy(a).multiplyScalar(1.5+Xt()*2.5)}}h(Ii,"sparks");function kM(i){for(let t=0;t<Ul;t++){let e=yg[t],n=t*6;if(e.l>0){e.l-=i,e.v.y-=e.g*i,e.p.addScaledVector(e.v,i),e.p.y<.015&&(e.p.y=.015,e.v.y*=-.35,e.v.x*=.6,e.v.z*=.6);let s=Math.max(0,e.l/e.m);vg.set([e.p.x,e.p.y,e.p.z,e.p.x-e.v.x*.028,e.p.y-e.v.y*.028,e.p.z-e.v.z*.028],n),Tu.set([e.c.r*s,e.c.g*s,e.c.b*s,e.c.r*s*.1,e.c.g*s*.06,e.c.b*s*.04],n)}else Tu[n]&&Tu.fill(0,n,n+6)}Il.attributes.position.needsUpdate=Il.attributes.color.needsUpdate=!0}h(kM,"stepSparks");var $d=[];function ji(i,t,e,n=.14){let s=$d.find(r=>r.l<=0);s||(s={s:new hi(new Jn({map:ni,blending:En,depthWrite:!1,depthTest:!1,transparent:!0}))},wn.add(s.s),$d.push(s)),s.s.position.copy(i),s.s.material.color.set(e),s.l=s.m=n,s.z=t,s.s.visible=!0}h(ji,"flash");var Jd=h((i,t,e)=>{for(let n=0;n<t;n++)pn.puff(i.clone().add(D((Xt()-.5)*.2,(Xt()-.5)*.2,(Xt()-.5)*.2)),D((Xt()-.5)*1.4,.3+Xt()*1.3,(Xt()-.5)*1.4).add(e||D()),Xt()<.5?"#ff7a30":"#ffb468",.028+.035*Xt(),.5+Xt()*.6,1.2,1.5)},"ash"),Ki=2.12,Ct="load",E=null,Re=0,Qi=0,Au=0,bg=1,je=0,ar=D(),bu=0,lr=0,Nl=!1,ts=h(i=>{try{navigator.vibrate&&K.snd&&navigator.vibrate(i)}catch{}},"buzz"),VM=[[["L"],["R"],["D"],["L","R"],["kick"],["U","D"],["L","R","D"]],[["L","R","L"],["R","U","R"],["L","lunge"],["U","spin"],["R","kick","L"],["lunge","L","R"]],[["L","R","L","R"],["lunge","R","lunge"],["spin","L","R"],["D","U","D"],["R","lunge","spin"],["U","D","lunge"],["kick","D","L"]]],GM=[[1.12,.86],[1,.76],[.9,.68]],Ga=.42,HM=.54,WM=.15,Sg=[6,6,5],Du=[2,2,1],XM=[1.75,1.6,1.5],Uu={L:"L",R:"R",D:"U",U:"D"},wg={L:"parried",R:"recR",D:"recD",U:"recU"};var qM=[{s:"LRL",n:"Crosswind",m:1.8},{s:"RLR",n:"Riptide",m:1.8},{s:"UDU",n:"Hammerfall",m:2.1},{s:"LRD",n:"Guillotine",m:2.4},{s:"RLU",n:"Skybreaker",m:2.4},{s:"LRUD",n:"Requiem",m:3.4}],On=h((i,t="",e=900)=>{let n=Rt("#msg");n.textContent=i,n.className="on "+t,clearTimeout(On.t),On.t=setTimeout(()=>n.className="",e)},"msg"),si=h(i=>{let t=Rt("#hint");i&&t.textContent!==i&&(t.textContent=i),t.classList.toggle("on",!!i)},"hint"),Tg=h(i=>{let t=i.clone().project(Sn);return[(t.x*.5+.5)*Hn,(-t.y*.5+.5)*Wn]},"proj");function ws(i,t,e=""){let[n,s]=Tg(i),r=document.createElement("b");r.className="num "+e,r.textContent=t,r.style.left=mn(n+(Xt()-.5)*60,44,Hn-44)+"px",r.style.top=mn(s-20-Xt()*36,70,Wn-200)+"px",Rt("#nums").append(r),setTimeout(()=>r.remove(),900)}h(ws,"num");function Ag(i){let t=pu(K),e=Nd(K,K.deep);e.hp=Math.round(e.hp*(tn.hp||1)),E={H:t,F:e,hmax:t.hp,gmax:t.sh,bmax:e.hp,hp:t.hp,g:t.sh,mg:.35,bhp:e.hp,ph:0,poise:0,st:"intro",t:0,q:[],at:null,dodge:-9,block:!1,lock:0,par:null,seq:"",seqT:0,next:null,busy:0,blk:0,oh:0,def:0,push:0,parry:0,perf:0,hits:0,took:0,time:0,last:null},e.speed*=tn.sp,e.dmg*=tn.dm,Rt("#top b").textContent=tn.n+", "+(tn.t||Gr?.title||"The Hollow Crown").replace(/^The /,"the "),Rt("#lvb").textContent="Level "+e.lv,vt.root.position.set(0,0,0),q.root.position.set(0,0,Ki);for(let n of[vt,q])n.add.forEach(s=>s.set(0,0,0)),n.av.forEach(s=>s.set(0,0,0));i||(vt.play("guard",{fade:0}),q.play("guard",{fade:0})),Fl(!1),Va.heat=0,qa=0,r0(),Es()}h(Ag,"reset");var qa=0,Ts=!1,s0=[],gn=null,Nu=h(i=>{s0=i,gn=null,Eg(),Rt("#hud").classList.add("cine")},"play3");function Eg(){let i=s0.shift();if(!i){gn=null,Ct==="fight"&&Rt("#hud").classList.remove("cine");return}gn={d:i[0],k:i[1],f:i[2],c:i[3],l:i[4],on:i[5],t:0,new:1},i[5]&&i[5]()}h(Eg,"nextShot");var me,se=null,Ha=0,As="";var YM=h(async()=>{let i=q,t=["lfa","lha",...[1,2,3,4,5].flatMap(r=>[1,2,3].map(a=>`lf${r}${a}`))],e=i.l,n=await ng();se={arm:Fa(i.on.armor.geometry,e,t),armFull:i.on.armor.geometry,helmG:i.on.helm.geometry,px:Fa(i.prox.geometry,e,t),pxFull:i.prox.geometry},se.pxHead=Fa(i.prox.geometry,e,["head"]),se.face=i.skin(n.g,n.m,!0),se.faceHead=Fa(n.g,e,["head"]),se.face.visible=!1,se.st=bl(.05,3);let s=i.L.larm.df;se.st.position.copy(s).multiplyScalar(.03),se.st.quaternion.setFromUnitVectors(D(0,1,0),s),i.b.lfa.add(se.st),se.nk=bl(.058,5,.2),se.nk.position.set(0,.045,.002),i.b.neck.add(se.nk),se.st.visible=se.nk.visible=!1},"prep");function r0(){se&&(me.reset(),s0=[],gn=null,q.maim=0,q.on.armor.geometry=se.armFull,q.on.helm.visible=!0,q.prox.geometry=se.pxFull,se.face.visible=se.st.visible=se.nk.visible=!1,se.face.geometry=se.faceFull||(se.faceFull=se.face.geometry),Ka(),cr=gi=Ya=0,As="",Ha=0)}h(r0,"whole");var bs=h(()=>q.b.lfa.localToWorld(q.L.larm.df.clone().multiplyScalar(.05)),"elbow"),Cl=h(()=>q.L.larm.df.clone().transformDirection(q.b.lfa.matrixWorld),"outw");function Eu(i){if(q.maim)return;let t=q.on.armor,e=bs(),n=Cl(),s=Nr(t.userData.j);s.userData.u.uC.value[7].set("#050308"),s.userData.u.uBl.value=K.gore?.5:0;let r=xu(t,se.arm.cut,e,s),a=bl(.047,9);if(a.quaternion.setFromUnitVectors(D(0,1,0),n.clone().negate()),a.scale.setScalar(1.22),r.add(a),q.maim=1,q.on.armor.geometry=se.arm.keep,q.prox.geometry=se.px.keep,se.st.visible=!0,me.chunk(r,e,i?D(-.6,1,0):D(-1.5,3.1,-.9),i?D(2,1,3):D(-5,3,9),{r:.075,axis:n,bleed:1,snd:"fall",cut:n.clone().multiplyScalar(-.02)}),me.emit(()=>q.b.lfa.localToWorld(q.L.larm.df.clone().multiplyScalar(.06)),330,i?1.2:3.4,2.7,()=>Cl().add(D(0,.25,-.1))),!i){let o=me.chunks[me.chunks.length-1],l=h(()=>o.o.localToWorld(o.cut.clone()),"cu");me.sinew(bs,l,.045,12),me.spray(e,150,D(-.4,.5,-.35),2.6,1.2),me.spray(e,14,D(-.4,.8,-.2),2,3.2),me.emit(bs,900,.5,2.4,()=>Cl().add(D(0,.5,-.1))),Nu([[2.3,.085,30,u=>e.clone().add(D(-.5+.12*u,.2-.08*u,-1.12+.16*u)),h(()=>bs().lerp(l(),.45),"mid")],[1.5,.26,36,u=>o.o.position.clone().add(D(-.62,.26,-1)),()=>o.o.position],[1.7,.55,36,u=>bs().add(D(-.42+.1*u,-.02,-1.12)),()=>bs().lerp(q.at("head",.02),.4)]]),cr=Math.max(cr,.42),gi+=.12}}h(Eu,"loseArm");function Kd(i){if(!q.on.helm.visible)return;let t=q.on.helm,e=q.at("head",.09),n=Nr(t.userData.j),s=xu(t,t.geometry,e,n);if(t.visible=!1,se.face.visible=!0,me.chunk(s,e,i?D(.9,1.2,.4):D(1.9,3.4,.5),i?D(1,2,3):D(3,4,-11),{r:.13,bleed:0,snd:"helm"}),!i){let r=me.chunks[me.chunks.length-1],a=h(()=>q.at("head",.08),"hd");me.spray(e.clone().add(D(0,.02,-.1)),70,D(.7,.5,-.3),2.4,.9),me.emit(()=>a().add(D(0,.02,-.12)),300,.5,1.4,()=>D(.6,.4,-.4)),Nu([[1.9,.09,30,o=>e.clone().add(D(-.62+.16*o,.02,-1.1)),()=>a().lerp(r.o.position,Math.max(.12,.45-gn.t*.2))],[1.5,.3,38,o=>r.o.position.clone().add(D(-.6,.14,-.95)),()=>r.o.position]])}}h(Kd,"loseHelm");function Cg(){let i=q.at("head",.06);se.face.updateMatrixWorld(!0);let t=xu(se.face,se.faceHead.cut,i,se.face.material),e=bl(.056,13,.2);e.position.set(0,-.085,0),e.rotation.x=Math.PI,e.scale.setScalar(1.2),t.add(e),se.face.geometry=se.faceHead.keep,q.prox.geometry=se.pxHead.keep,se.nk.visible=!0,me.chunk(t,i,D(.85,1.75,-.5),D(-2.5,2,-5),{r:.115,bleed:1,snd:"step",cut:D(0,-.09,0)});let n=me.chunks[me.chunks.length-1],s=h(()=>q.b.neck.localToWorld(D(0,.055,.002)),"nk"),r=h(()=>n.o.localToWorld(n.cut.clone()),"cu");me.sinew(s,r,.06,14),me.spray(s(),150,D(.6,.4,-.15),2.6,1.2),me.spray(s(),14,D(.5,.8,0),1.8,3.2),me.emit(s,900,.5,2.4,()=>D(.25,1,-.1)),Nu([[2.7,.075,30,a=>s().add(D(-.86+.18*a,.16-.06*a,-.84)),()=>s().lerp(r(),.5).add(D(0,.03,0))],[1.7,.26,36,a=>n.o.position.clone().add(D(-.66,.05,-.8)),()=>n.o.position],[1.9,.9,50,a=>D(-1.9,.95,.15),()=>D(.05,.55,Ki-.25)],[2.2,1,30,a=>n.o.position.clone().add(D(.98-.12*a,.2,.36)),()=>n.o.position.clone().add(D(0,.02,0))]]),me.emit(()=>q.b.neck.localToWorld(D(0,.07,0)),320,2.6,3,()=>D(0,1,.1).transformDirection(q.b.neck.matrixWorld)),Bt.play("sever",1,.95)}h(Cg,"loseHead");var cr=0,gi=0,Ya=0;function Ka(){let i=K.gore?1:0,t=h((e,n,s)=>{let r=e.on[n];r&&(r.material.userData.u.uBl.value=s*i)},"u");t(q,"armor",Math.min(.8,cr)),t(q,"helm",Math.min(.6,cr*.8)),t(q,"sword",Math.min(.7,(E?E.took:0)*.09)),t(vt,"armor",Math.min(.55,gi*.8)),t(vt,"helm",Math.min(.45,gi*.5)),t(vt,"sword",Math.min(.85,Ya)),t(vt,"shield",Math.min(.4,gi*.5))}h(Ka,"soak");var ZM=h((i,t,e,n)=>{K.gore&&(me.spray(i,t,e.clone().normalize(),n?4.4:3.1,n?1.15:.85),cr=Math.min(.8,cr+(n?.035:.014)),Ya=Math.min(.85,Ya+.045),gi=Math.min(.7,gi+.008),Ka(),Bt.play("gore",n?.8:.5))},"bleed"),Qd={"The Hollow Crown":{n:"Oblivion",g:[19,19,19,19],glow:"#8a5cff",trail:"#b9a8e8",sp:1,dm:1},"Keeper of the Span":{n:"Vharun",g:[15,15,15,15],glow:"#ff7a24",trail:"#ffc08a",sp:1.05,dm:1,pat:[[["lunge"],["L","lunge"]],[["lunge","lunge"],["spin","R"]],[["lunge","spin","lunge"]]]},"Warden of the Bones":{n:"Mordeth",g:[12,12,13,12],glow:"#6fe8c0",trail:"#b8f0dc",sp:.93,dm:1.18,size:1.09,pat:[[["D","D"],["kick","D"]],[["U","D","kick"],["D","U","D"]],[["kick","D","D"],["D","spin"]]]},"The Unhallowed":{n:"Sereth",g:[17,17,18,17],glow:"#ff2a54",trail:"#ff9ab0",sp:1.1,dm:.92,size:.95,pat:[[["L","R","L"]],[["R","L","R","L"],["L","R","U"]],[["L","R","L","R","D"],["R","L","U","D"]]]}},$M={"The Hollow Crown":[16,16,16,16],"Keeper of the Span":[13,13,14,13],"Warden of the Bones":[10,10,10,10],"The Unhallowed":[18,18,17,18]},JM={n:"Ashkar",t:"The Cinder King",g:[29,29,29,29],glow:"#ffb020",trail:"#ffe0a0",sp:1.12,dm:1.2,size:1.1,hp:1.6,king:1,pat:[[["L","lunge"],["R","spin"]],[["L","R","lunge","spin"],["kick","D","U"]],[["L","R","L","R","lunge"],["spin","D","U","D"]]]};function KM(i){let t=Qd[i.title]||Qd["The Hollow Crown"];return K.deep%8===7?JM:Math.floor(K.deep/4)%2===1?{...t,g:$M[i.title]||t.g,t:(i.title||"")+", Risen"}:t}h(KM,"whoFor");var tn=Qd["The Hollow Crown"],Cu=null,Wa=h(i=>t=>({c:["#54525a","#a08a60","#241c1a","#241412","#48474d","#6a5846","#000000",i],rust:.1,grime:.45}),"dark");async function QM(i){let t=i.g.join();if(Cu!==t&&(Cu=t,await Promise.all([q.wear("armor",i.g[0],Wa(i.glow)),q.wear("helm",i.g[1],Wa(i.glow)),q.wear("sword",i.g[2],Wa(i.glow))]),Cu===t)){if(q.cape.set(i.g[3]),se){let e=["lfa","lha",...[1,2,3,4,5].flatMap(n=>[1,2,3].map(s=>`lf${n}${s}`))];se.armFull=q.on.armor.geometry,se.arm=Fa(se.armFull,q.l,e),se.helmG=q.on.helm.geometry}Fl(Ts),hr(0)}}h(QM,"rearm");function Fl(i){Ts=i;let t=i?"#ff5a18":tn.glow;for(let e of["armor","helm","sword"])q.on[e]?.material.userData.u.uC.value[7].set(t).multiplyScalar(i?3.4:2.2);or.col.set(i?"#ff7a30":tn.trail)}h(Fl,"ignite");function Es(){if(!E)return;Rt("#hp i").style.width=mn(E.hp/E.hmax*100,0,100)+"%",Rt("#gd i").style.width=mn(E.g/E.gmax*100,0,100)+"%",Rt("#bhp i").style.width=Rt("#bhp u").style.width=mn(E.bhp/E.bmax*100,0,100)+"%",Rt("#bpo i").style.width=mn(E.poise/8*100,0,100)+"%";let i=Rt("#bPot");i.dataset.n=K.pot,i.classList.toggle("off",!K.pot);let t=Rt("#bMag");t.style.setProperty("--k",E.mg),t.classList.toggle("rdy",E.mg>=1)}h(Es,"hud");function Fu(i){for(let t of["hud","menu","end"])Rt("#"+t).hidden=t!==i}h(Fu,"show");function Bu(i){Gr=i,r0(),q.root.position.set(0,0,Ki),q.add.forEach(e=>e.set(0,0,0)),q.av.forEach(e=>e.set(0,0,0)),Fl(!1),q.play("kneel",{fade:0,at:Yi.kneel.len}),Bl(),q.anim(1/60),q.root.updateMatrixWorld(!0),q.cape.reset(),tn=KM(i);let t=1.22*(tn.size||1);q.root.scale.setScalar(t),q.s=t,q.cape&&(q.cape.k=t),Rt("#name h2").textContent=tn.n,Rt("#name p").textContent=tn.t||i.title||"The Hollow Crown",q.on.armor&&(q.ready=QM(tn))}h(Bu,"wait");function Bl(){Gr&&(fe.frame(Gr,rr.matrix),rr.matrixWorldNeedsUpdate=!0,rr.updateMatrixWorld(!0))}h(Bl,"placeStage");function a0(){fe.u>=fe.cur.len-.01&&(fe.leg++,fe.u=Math.max(0,vt.root.position.z),fe.ensure()),vt.root.position.set(0,0,0),fe.place(),Bl(),Ct="walk",Re=0,ur=!1,E=null,Fu("hud"),Rt("#hud").classList.add("cine"),si(""),On("","",1),vt.play("walk",{fade:.45,speed:.01}),hb(fe.cur),El=Gr===fe.cur,Zd=!1,me.em=[];for(let i of me.sn)i.o.removeFromParent();me.sn=[],Bt.drone(0)}h(a0,"walk");function jM(){let i=fe.cur;fe.u=i.len,fe.place(),Bl(),Li(),Ag(!0),Ct="intro",Re=.5,vt.play("guard",{fade:.5}),q.n==="kneel"&&q.play("rise",{fade:.2}),Rt("#hud").classList.add("cine"),Rt("#name").className="",Bt.drone(4)}h(jM,"arrive");function Ou(){Li(),Fu("hud");let i=fe.cur;Gr!==i&&Bu(i),fe.u=i.len,fe.place(),Bl(),ur=!1,Ag(),Ct="intro",Re=0,Rt("#hud").classList.add("cine"),On("","",1),Rt("#name").className="",Bt.drone(4)}h(Ou,"start");function zu(){Ct==="intro"&&(Ct="fight",Re=0,Rt("#hud").classList.remove("cine"),Rt("#name").className="",q.n==="roar"||q.play("guard",{fade:.3}),E.st="idle",E.t=.9,tb=.35,E.t=1.1,K.seen||si("A slash of light shows which way to swipe."))}h(zu,"begin");var tb=0;function lg(i){let t=VM[E.ph].concat(tn.pat?.[E.ph]||[],tn.pat?.[E.ph]||[]),e;do e=sg(t);while(e===E.last&&t.length>1);E.last=e,E.q=[...e],E.first=1,E.rip=i,E.blk=0,E.fl=0,!K.seen&&E.parry<2&&(E.q=[sg(["L","R"])]),o0()}h(lg,"combo");function o0(){if(!E.q.length)return;let i=E.q.shift(),t=Yi[i],e=GM[E.ph][E.first&&!E.rip?0:1]*(t.red?1.15:1)*(K.seen?1:1.2)/E.F.speed;E.first=E.rip=0,E.at=i,E.red=!!t.red,E.par=null,E.st="wind",E.fired=E.gl=E.ex=0,E.wt=e+(t.hit-t.wind),q.play(i,{warp:e,fade:.24}),gb(i,t.red),Bt.wind(t.red),Bt.armor(),hr(t.red)}h(o0,"attack");function Su(i){if(Ja(),hr(0),Es(),E.poise>=8)return nb();if(E.q.length){E.st="rec",E.t=i?.3:.16,E.red&&(E.t=Math.max(.12,Yi[E.at].len-q.t-.55));return}if(!E.def){E.st="idle",E.t=[.75,.5,.35][E.ph],E.settle=1;return}let t=E.def,e=t==="dodge"?E.at==="slam"||E.at==="D"?"stuck":"over":"re"+(wg[E.at]?E.at:"D");l0(e,XM[E.ph]+(t==="perf"?.45:t==="parry"?.1:t==="dodge"?.15:-.45),t==="dodge"?.14:.05)}h(Su,"after");function l0(i,t,e=.08){E.st="open",E.t=t,E.oh=0,E.blk=0,q.play(i,{fade:e}),K.seen||si("Off balance! Swipe to strike!")}h(l0,"openUp");function eb(){si(""),E.st="idle",E.t=.8-E.ph*.1,E.blk=Du[E.ph]-1,E.settle=0,q.play("regain",{fade:.12}),Bt.effort(.45),Bt.armor(.35),E.parry>=3&&!K.seen&&(K.seen=1,Li())}h(eb,"regain");function nb(i="Guard broken"){E.poise=0,E.q=[],E.st="broken",E.t=3.6,Ja(),hr(0),q.play("broken",{fade:.06}),Bt.brk(),On(i,"good",1200),Za(.5,.3),je=.5,lr=1,ji(q.at("chest"),3.4,"#ffd9a0",.3),Es()}h(nb,"breakB");var cg=new it;function hr(i){cg.set(i?"#ff2008":Ts?"#ff5a18":tn.glow),q.on.sword?.material.userData.u.uC.value[7].copy(cg).multiplyScalar(i?6:Ts?3.4:2.2),or.col.set(i?"#ff4020":Ts?"#ff7a30":tn.trail),Rt("#hud").classList.toggle("dng",!!i)}h(hr,"edge");var Za=h((i,t)=>{Au=i,bg=t},"slow"),ib=h(()=>q.blade(.45).lerp(vt.blade(.6),.5),"mid");function sb(){let i=Yi[E.at],t=(i.red?E.at==="slam"?21:18:11+E.ph*1.25)*E.F.dmg,e=q.blade(.8).sub(or.h[3]?.[2]||q.blade(.8)).normalize();if(E.fired=1,E.def=0,Re-E.dodge<.5&&Re-E.dodge>=.03)return E.def="dodge",E.poise+=.8,E.mg=Math.min(1,E.mg+.04),ws(vt.at("head",.2),"Dodged","soft"),Re-E.dodge<.2&&(Za(.28,.35),E.poise+=.6),Su();if(E.par&&!i.red){let r=E.par.perf,a=ib();E.def=r?"perf":"parry",ug(1),E.parry++,r&&E.perf++,E.poise+=r?2.3:1.35,E.mg=Math.min(1,E.mg+(r?.12:.07)),Ii(a,r?80:46,r?"#ffe3a0":"#ffb066",r?8:6),ji(a,r?2.2:1.3,r?"#fff0c8":"#ffb27a",.13),pn.flashAt(a,{a:"#ffc080"},r?34:20),Bt.clash(r),Qi=r?.1:.055,je=r?.42:.28,lr=r?.7:.35,ts(r?[18,20,22]:16),ws(a,r?"Perfect":"Parry",r?"crit":"");let o={L:1,R:-1,D:0,U:0}[E.at];return vt.knock(-60,o*70,o*-40,r?.5:1),ar.set(-o*.05,.02,-.03),q.play(wg[E.at],{fade:.05}),r&&Za(.22,.4),Su(1)}if(E.block&&E.g>0&&!i.red){E.def="block",E.g-=24*E.F.dmg,E.hp-=t*.08,E.poise+=.45,vt.play("blockHit",{fade:.03,then:h(()=>E.block&&vt.play("block",{fade:.05}),"then")});let r=vt.shield.getWorldPosition(D()).add(D(0,0,.14));return Ii(r,36,"#ffcf9a",5,D(0,.2,-.3)),ji(r,1.2,"#ffc890"),Bt.block(),Qi=.05,je=.36,ts(18),ar.set(0,-.03,-.07),E.busy=.22,E.g<=0&&(E.def=0,E.g=0,E.block=!1,vt.play("hurt",{fade:.05}),E.busy=.8,On("Shield thrown wide","bad"),Rt("#bBlk").classList.remove("dn")),Su()}E.hp-=t,E.took++,E.seq="",E.next=null,E.block=!1,Rt("#bBlk").classList.remove("dn");let n=vt.at("chest");ws(n,"-"+Math.round(t),"bad"),Bt.hurt(),ug(0),Ii(n,14,"#ffb070",5,e),K.gore&&me.spray(n,20,e.clone().multiplyScalar(.6).add(D(0,.3,.2)),2.8,.8),gi=Math.min(.7,gi+.05),Ka(),ji(n,1.6,"#ff6a3a"),Qi=.08,je=.62,ts(50);let s={L:1,R:-1}[E.at]||0;if(vt.knock(-180,s*160,s*90),ar.set(-s*.12,0,-.12),jd=1,vt.play("hurt",{fade:.04,speed:1.15}),E.busy=.46,E.hp<=0)return ob();Su()}h(sb,"impact");var jd=0;function Ll(i){if(!gn){if(Ct==="kneel")return u0();if(Ct==="fight"){if(Ci.start(),E.st==="wind"){if(E.lock>Re||E.block||E.par)return;let t=q.toHit();if(E.red){E.lock=Re+.3,ws(vt.at("head",.2),"Dodge it","soft");return}if(t<.015)return;let e=i===Uu[E.at];e&&t<=HM?(E.par={perf:t<WM},vt.play("p"+i,{fade:.07,speed:mn(.07/Math.max(.03,t),.3,1.6)}),E.busy=.2,Bt.whoosh(1.2)):(vt.play(i,{fade:.07,speed:1.25}),Bt.whoosh(1.05),E.lock=Re+.3,E.busy=.34,ws(vt.at("head",.2),e?"Too early":"Wrong way","soft"));return}if(!E.block){if(E.busy>.1){E.busy<.34&&(E.next=i);return}Rg(i)}}}}h(Ll,"swipe");function Rg(i){E.next=null,vt.play(i,{fade:vt.n==="guard"?.08:.11,speed:1.18}),E.busy=.37,E.land=i,Bt.whoosh(1),E.st==="idle"&&q.maim&&i==="L"&&!E.fl?(E.fl=1,E.st="open",E.t=.5,E.oh=Sg[E.ph]-2,q.play("gR",{fade:.16})):E.st==="idle"&&q.n!=="roar"&&(E.st="ward",E.t=.62,q.play("g"+i,{fade:.09}),Bt.armor(.25))}h(Rg,"cutNow");function rb(i){if(E.land=null,!["idle","rec","ward","open","broken"].includes(E.st))return;let t=E.st==="open"||E.st==="broken",e={L:D(1,.1,.2),R:D(-1,.1,.2),D:D(0,-.8,.2),U:D(0,1,.2)}[i];if(!t){let f=E.st==="ward"?q.blade(.42).lerp(vt.blade(.75),.5):q.at("chest",.05).lerp(vt.blade(.8),.45);Bt.guard(),Ii(f,48,"#ffc890",6,D(0,.2,-.8)),ji(f,1.2,"#ffcf98",.1),vt.play("bounce",{fade:.04}),vt.knock(-70,0,0),E.busy=.34,E.next=null,Qi=.05,je=.3,ts(14),ar.set(0,.01,-.05),E.seq="",E.push+=.05,ws(f,"Blocked","soft"),E.st==="ward"&&(E.blk++,E.blk>=Du[E.ph]&&(E.t=.16),K.seen||si("It is blocking. Wait for its swing, then parry!"));return}let n=q.at("chest",.05).lerp(vt.blade(.8),.45);Re-E.seqT>1.2&&(E.seq=""),E.seqT=Re,E.seq=(E.seq+i).slice(-4);let s=qM.filter(f=>E.seq.endsWith(f.s)).sort((f,d)=>d.s.length-f.s.length)[0],r=Xt()<.1,a=(s?s.m:1)*(r?1.7:1)*(E.st==="broken"?1.4:1),o=E.ph===2&&i==="D";o&&(a*=1.6),s&&(On(s.n,"combo",850),E.seq="",Bt.combo()),E.hits++,E.oh++;let l=s||r;if(ZM(n,l?46:18,e.clone().add(D(0,.15,-.35)),l),o){let f=q.at("head",.08);me.spray(f,K.gore?16:0,D(0,.3,-1),2.6,.7)}Qi=l?.09:.045,je=l?.5:.26,lr=l?.6:.2,ts(l?28:10),Bt.flesh(l),(l||Xt()<.4)&&Bt.grunt(l?.8:.5),Ii(n,l?34:13,Ts?"#ff9a4a":"#ffd2a0",l?8:5.5,e),K.gore||Jd(n,l?34:14,e.clone().multiplyScalar(1.6)),ji(n,l?1.8:.9,"#ffdcb0",.1),q.play(E.st==="broken"?"k"+i:l?"stum":"h"+i,{fade:.045});let c={L:-1,R:1}[i]||0,u={D:120,U:-140}[i]||-40;q.knock(u,c*120,c*-60,l?1.2:.8),E.push+=l?.16:.07,ar.set(c*.03,i==="D"?-.03:i==="U"?.03:0,.05),E.mg=Math.min(1,E.mg+.022),E.st==="open"&&(E.t=Math.max(E.t,.42),E.oh>=Sg[E.ph]&&(E.t=l?.5:.26)),c0(17*a*E.H.atk*(.92+Xt()*.16),n,l||o?"crit":"")}h(rb,"land");function c0(i,t,e){if(Ct!=="fight")return;if(E.bhp-=i,ws(t,Math.max(1,Math.round(i)),e),Es(),E.bhp<=0){E.bhp=0,Es(),Eu(1),Kd(1),Ct="kneel",Re=0,Ja(),hr(0),q.play("kneel",{fade:.08}),Bt.brk(),Za(.8,.25),je=.5,On("Finish it","good",1600),si("Swipe any way to end it"),vt.play("guard",{fade:.3});return}let n=E.bhp<E.bmax*.34?2:E.bhp<E.bmax*.67?1:0;n>E.ph&&(E.ph=n,E.q=[],E.st="roar",E.t=2.5,E.poise=0,E.shout=0,Ja(),hr(0),si(""),E.busy=Math.min(E.busy,.3),n===1?(Eu(),q.play("maim",{fade:.05}),As="arm",Ha=0,Bt.play("sever",1),Bt.play("grunt",1,.72,.12),On("Arm severed","bad",1700)):(Eu(1),Kd(),q.play("bare",{fade:.05}),As="helm",Ha=9,Bt.play("perfect",.9,.8),Bt.play("sever",.6,1.2),On("")),E.t=q.c.len-.15,Qi=0,je=.25,lr=.3,ts([30,40,60]))}h(c0,"hitB");function $a(i){gn||Ct!=="fight"||E.busy>.16||Re-E.dodge<.55||(Ci.start(),E.block&&Cs(!1),E.dodge=Re,E.busy=.5,E.next=null,E.land=null,vt.play(i<0?"dL":"dR",{fade:.04,speed:1.08}),Bt.whoosh(.8),Bt.armor(.4),ts(6))}h($a,"dodge");function Cs(i){Ct!=="fight"||!E||i===E.block||i&&(E.g<=4||E.busy>.22)||(E.block=i,Rt("#bBlk").classList.toggle("dn",i),vt.play(i?"block":"guard",{fade:i?.07:.14}),i&&Bt.armor())}h(Cs,"block");function Pg(){if(gn||Ct!=="fight"||!K.pot||E.busy>.2||E.st==="wind"||E.hp>=E.hmax)return;E.block&&Cs(!1),K.pot--,Li(),E.heal=E.hmax*.4,E.busy=.6,vt.play("cast",{fade:.08,speed:1.4}),Bt.magic();let i=vt.at("chest");Ii(i,30,"#8affb0",3,D(0,1,0)),ji(i,1.2,"#7dffa8",.3),ws(i,"+"+Math.round(E.heal),"heal"),Es()}h(Pg,"drink");function h0(){gn||Ct!=="fight"||E.mg<1||E.busy>.2||["roar"].includes(E.st)||(E.block&&Cs(!1),E.mg=0,E.busy=.95,E.cast=0,vt.play("cast",{fade:.07}),pn.begin(Xi[K.ring]),Bt.magic(),Es())}h(h0,"cast");var ab=h(()=>vt.hand?vt.b.lha.localToWorld(vt.hand.l.ctr.clone()).add(D(0,.05,.1)):D(),"fist");function u0(){Ct!=="kneel"||Re<.35||(Ct="kill",Re=0,si(""),Rt("#hud").classList.add("cine"),vt.play("kill",{fade:.12}),Ji=0,Bt.whoosh(.6))}h(u0,"finish");var Ji=0;function ob(){Ct="dead",Re=0,Es(),Ja(),hr(0),si(""),vt.play("die",{fade:.06}),q.play("guard",{fade:.4}),Bt.die(),Za(1.1,.35),Rt("#hud").classList.add("cine")}h(ob,"die");function hg(i){Ct="end",Fu("end");let t=Math.round(E.time),e=E.F.lv;i&&(K.wins++,K.kills++,K.seen=1,(!K.best||t<K.best)&&(K.best=t));let n=Qm(K,{lv:e,parry:E.parry,perf:E.perf,hits:E.hits},i),s=i&&tn.king;s&&(n.xp=Math.round(n.xp*2.5),n.gold=Math.round(n.gold*2.5));let r=K.xp,a=K.lv,o=jm(K,n);i&&(K.deep++,K.far=Math.max(K.far,K.deep)),Li(),Rt("#end h2").textContent=s?"The King falls":i?"Victory":"You fell",Rt("#sub").textContent=i?`Won in ${Math.floor(t/60)}:${String(t%60).padStart(2,"0")} \xB7 Level ${e} foe`:`It had ${Math.ceil(E.bhp/E.bmax*100)}% left. You rise again at the gate, stronger.`,Rt("#stats").innerHTML=[["Parries",E.parry],["Perfect",E.perf],["Hits landed",E.hits],["Hits taken",E.took]].map(([u,f])=>`<div><b>${f}</b><span>${u}</span></div>`).join("");let l=o.mastered.map(u=>`<p class="mst">${kl(u,K[u])} mastered \xB7 +1 point</p>`).join("");Rt("#gain").innerHTML=`<div class="gl"><span>+${n.xp} XP</span><span class="gold">+${n.gold} gold</span></div><div class="xb"><i style="width:${r/Or(a)*100}%"></i></div><p class="lvl">Level <b>${K.lv}</b>${K.lv>a?" <em>Level up!</em>":""}</p>`+l+(K.pts?`<p class="pts">${K.pts} point${K.pts>1?"s":""} to spend</p>`:"");let c=Rt("#gain .xb i");setTimeout(()=>{c.style.width=(K.lv>a?100:K.xp/Or(K.lv)*100)+"%",K.lv>a&&setTimeout(()=>(c.style.transition="none",c.style.width="0",setTimeout(()=>(c.style.transition="",c.style.width=K.xp/Or(K.lv)*100+"%"),40)),900)},250),ur=!!i&&!s,s&&(Rt("#sub").textContent="The hold is yours, until the fires wake it again. A new age begins, and they return stronger."),Rt("#again").textContent=s?"Begin a new age":i?"Onward":"Rise again",Rt("#toMenu").textContent=K.pts?"Spend points & gear":"Change gear"}h(hg,"end");function Ig(){K.rb++,K.deep=0,Li(),fe.restart(),Bu(fe.cur),ur=!1,Vl()}h(Ig,"rebirth");var Ri={k:null,ok:1,w:.1,t:0};function lb(i){if(Pl==="auto"&&(Ri.t+=i,Ct==="intro"&&Re>3.2&&zu(),Ct==="kneel"&&Re>.8&&u0(),Ct==="end"&&Ri.t>4&&(Ri.t=0,Ou()),Ct!=="end"&&(Ri.t=Math.min(Ri.t,0)),Ct==="fight"))if(E.st==="wind"){let t=q.toHit(),e=E.wt+E.parry*9+E.took*99;Ri.k!==e&&(Ri.k=e,Ri.ok=Xt()<.85,Ri.w=.06+Xt()*.22),Ri.ok&&t<Ri.w&&t>.03&&(E.red?t<.2&&$a(Xt()<.5?1:-1):E.par||Ll(Uu[E.at]))}else(E.st==="open"||E.st==="broken")&&E.busy<.1&&Xt()<i*9&&Ll("LRUD"[Xt()*4|0])}h(lb,"autoplay");var Pi=0;function Lg(i){let t=Math.min(i,.05);if(q.root.visible=Ct!=="menu",or.m.visible=Ct!=="menu"&&Ct!=="walk",q.cape.show(Ct!=="menu"),Qi>0&&(Qi-=i,t*=.03),Au>0&&(Au-=i,t*=bg),gn){Qi=Au=0;let s=Math.min(1,gn.t/.1);t=Math.min(i,.05)*gn.k}if(Re+=t,Pi+=t,E&&Ct==="fight"){if(E.time+=t,E.busy=Math.max(0,E.busy-t),E.mg=Math.min(1,E.mg+t*.022*E.H.mg),E.heal>0){let s=Math.min(E.heal,t*E.hmax*.4);E.heal-=s,E.hp=Math.min(E.hmax,E.hp+s),Es()}E.block||(E.g=Math.min(E.gmax,E.g+t*9*(E.gmax/100)))}if(vt.anim(t),q.anim(t),Ct==="intro"&&(Re>1.7&&!E.r1&&(E.r1=1,q.play("roar",{fade:.3})),Re>2.5&&!E.r2&&(E.r2=1,Bt.roar(),je=.7,Rt("#name").className="on"),Re>4.6&&zu()),Ct==="fight"&&pb(t),Ct==="kill"){if(!Ji&&vt.t>=er.kill.hit){Ji=1;let s=q.at("chest",-.05);q.play("impaled",{fade:.04}),K.gore&&me.spray(q.at("chest",-.05),50,D(0,.1,1),4,1),K.gore&&me.spray(q.at("chest",-.05),16,D(0,.2,-1),2.5,.8),Ya=.85,gi=Math.min(.7,gi+.12),Ka(),Bt.stab(),Ii(s,90,"#ffb060",7,D(0,.3,1.2)),K.gore||Jd(s,60,D(0,.5,2)),ji(s,2.6,"#ffd0a0",.2),je=.4,Qi=0,Nu([[1.7,.14,32,r=>q.at("chest",-.02).add(D(-1.22+.16*r,.12,-.62)),()=>q.at("chest",-.04).add(D(0,0,-.1))]]),ts(60)}if(Ji===1&&vt.t>1.45){Ji=2,me.emit(()=>q.at("chest",-.05).add(D(0,0,-.16)),260,1,1.6,()=>D(-.3,.2,-1));let s=q.at("chest");Bt.play("grunt",.8,.75,.1),Ii(s,16,"#ffc890",5,D(-1,.4,-.4)),K.gore||Jd(s,50,D(-1,.6,-.6)),Bt.play("hit",.9,.8)}if(Ji===2&&vt.t>=er.kill.cut&&(Ji=2.5,q.play("topple",{fade:.05}),Cg(),Bt.play("hitbig",.8,.8),je=.3,ts([40,30,70])),Ji===2.5&&q.t>1.4){if(Ji=3,K.gore){let s=q.b.neck.localToWorld(D(0,.1,0));me.splat(s.x,s.z,1.1,6),me.splat(s.x+.2,s.z-.12,.8,8),me.splat(s.x-.15,s.z+.1,.7,7)}Bt.fall(),Bt.play("slam",.6),je=.6,qa=0,Fl(!1);for(let s of["armor","helm","sword"])q.on[s].material.userData.u.uC.value[7].set("#1a0a06");for(let s=0;s<40;s++)pn.puff(D((Xt()-.5)*1,.05,Ki-.4+(Xt()-.5)*1.6),D((Xt()-.5)*1.5,.4+Xt(),(Xt()-.5)*1.5),"#8a7a68",.22,1.1,.3,1.5)}Ji===3&&!gn&&hg(!0)}if(Ct==="dead"&&Re>2.1&&hg(!1),E&&(Ct==="fight"||Ct==="kneel"||Ct==="kill"||Ct==="intro")){let s=Ct==="fight"&&(E.st==="open"||E.st==="broken"),r=Ct==="kill"?.5:Ct==="kneel"?.16:s?.3:0;E.push=Math.min(E.push,s?.42:.2),E.push*=Math.exp(-t*(s?.7:Ct==="fight"?2.4:7)),q.root.position.z=qe(q.root.position.z,Ki+E.push,1-Math.exp(-t*16)),vt.root.position.z=qe(vt.root.position.z,r+(s?E.push*.9:0),1-Math.exp(-t*(Ct==="kill"?9:6.5)))}if(E&&E.cast!=null){let s=E.cast;E.cast+=t;let r=ab();if(pn.c&&pn.charge(t,mn(E.cast/.36,0,1),r,vt.root.position.clone()),s<.4&&E.cast>=.4){let a=q.root.position.clone();a.y=0,pn.release(r,a);let o=Xi[K.ring].t;E.cw=[.35,.5,.7,1.3,2.4][o],je=.3}if(E.cw!=null&&E.cast>.4+E.cw){let a=E.cw;if(E.cw=null,E.cast=null,Ct==="fight"){let o=[90,120,155,190,250][Xi[K.ring].t]*E.H.mg*(E.bmax/2200)*1.4;q.knock(-240,60,0,1.3),c0(o,q.at("chest",.2),"crit"),Ct==="fight"&&E.st!=="broken"&&E.st!=="roar"&&(E.q=[],Ja(),hr(0),l0("stum",1.9,.05),Bt.grunt(.8),E.push+=.2)}}}_g.step(vt,["L","R","D","U","kill"].includes(vt.n)&&vt.n!=="kill"&&vt.t>.14&&vt.t<.36,t);let e=q.t-(q.c.wind||9);or.step(q,e>0&&e<.4,t),Ts&&Xt()<t*60&&pn.puff(q.blade(Xt()),D((Xt()-.5)*.3,.5+Xt()*.8,(Xt()-.5)*.3),Xt()<.6?"#ff6a1c":"#ffc070",.09+.1*Xt(),.45,-.6),vt.cape.update(t),q.cape.update(t),Va.heat=qe(Va.heat,qa,1-Math.exp(-i*1.4)),Ct==="walk"&&db(t),lb(t),fb(t),Bl(),Va.update(t,Sn),hl.glow.value=.9+.25*Math.sin(Pi*2.4),pn.update(t),kM(t),me.on=!!K.gore,me.eye=gn?Sn.position:null,t0.strength=gn?.1:.3,me.update(t),q.maim&&K.gore&&Ct==="fight"&&Xt()<t*9&&(me.drop(bs(),Cl().multiplyScalar(.4),.5+Xt()*.6),Xt()<.25&&Bt.play("spurt",.18)),Ha>0&&(Ha-=i,As==="arm"&&Ha<=0&&(As=""));for(let s of $d)if(s.l>0){s.l-=i;let r=s.l/s.m,a=s.s.position.distanceTo(Sn.position);s.s.scale.setScalar(s.z*.8*Math.min(1,a/2.6)*(1.25-r*.5)),s.s.material.opacity=r*r*.7,s.s.visible=s.l>0}Dg(i),fe.sky.position.copy(Sn.position),xb(),Al.uniforms.t.value=Pi%7,jd*=Math.exp(-i*3.2);let n=E&&Ct==="fight"&&E.hp<30;n&&(E.hb=(E.hb||0)-i,E.hb<0&&(E.hb=1,Bt.heart())),Al.uniforms.h.value=Math.max(jd,n?.28+.12*Math.sin(Pi*6):0),Al.uniforms.f.value=pn.flash*.16,Al.uniforms.z.value=Math.max(0,lr-.32)*.85}h(Lg,"step");var cb=er.walk.speed,f0=(()=>{let i=new Xe,t=(()=>{let l=document.createElement("canvas");l.width=128,l.height=128;let c=l.getContext("2d");c.fillStyle="#86593a",c.fillRect(0,0,128,128);for(let f=0;f<260;f++)c.fillStyle=`rgba(${Xt()<.5?"20,10,4":"120,80,45"},${.08+Xt()*.15})`,c.fillRect(0,Xt()*128,128,1+Xt()*2);for(let f=0;f<128;f+=32)c.fillStyle="#1a0e06",c.fillRect(0,f,128,2);let u=new Je(l);return u.colorSpace=We,u})(),e=new Oe({map:t,roughness:.8}),n=new Oe({color:"#3a3836",roughness:.45,metalness:.85}),s=new Oe({color:"#d6a640",emissive:"#c08020",emissiveIntensity:.6,roughness:.3,metalness:1}),r=h((l,c,u,f,d,p,x,v=i)=>{let g=new Wt(new wi(l,c,u),f);return g.position.set(d,p,x),g.castShadow=!0,v.add(g),g},"B");r(.72,.4,.46,e,0,.2,0);for(let l of[-.3,.3])r(.05,.42,.48,n,l,.2,0);r(.66,.06,.4,s,0,.39,0);let a=new Xe;a.position.set(0,.4,-.24),i.add(a),r(.74,.13,.49,e,0,.065,.24,a);for(let l of[-.3,.3])r(.05,.15,.51,n,l,.065,.24,a);r(.1,.13,.03,s,0,0,.5,a);let o=new hi(new Jn({map:ni,color:"#ffc35a",blending:En,depthWrite:!1,transparent:!0,opacity:0}));return o.scale.setScalar(1.6),o.position.y=.5,i.add(o),i.visible=!1,{g:i,lid:a,glow:o,u:-1,open:0,t:0,side:1}})();function hb(i){let t=f0;if(t.open=0,t.t=0,t.lid.rotation.x=0,t.g.visible=!1,t.u=-1,!i||i.len<14)return;t.u=i.len*(.4+Xt()*.15),t.side=-t.side;let{p:e,h:n}=fe.at(t.u,i),s=Math.cos(n),r=-Math.sin(n);t.g.position.set(e.x+s*1.05*t.side,0,e.z+r*1.05*t.side),t.g.rotation.y=n-t.side*Math.PI/2,fe.root.add(t.g),t.g.visible=!0}h(hb,"layChest");function ub(){let i=f0;if(Ct!=="walk"||i.open||i.u<0||Math.abs(fe.u-i.u)>3.2)return;i.open=1,i.t=0,Ci.start();let t=i.g.getWorldPosition(D()).add(D(0,.55,0)),e=Xt(),n,s=Math.min(29,3+K.far*2+K.rb),r=["armor","helm","sword","shield","cape","ring"],a=r[Math.floor(Xt()*r.length)],o=[...Array(30).keys()].filter(l=>!Ml(K,a,l)&&vl(a,l)<=s/29+.05);if(e<.14&&o.length){let l=o[Math.floor(Xt()*o.length)];K.own[a].push(l),n="Found "+kl(a,l),On(n,"good",2200)}else if(e<.36&&K.pot<3)K.pot++,n="+1 draught";else{let l=Math.round((40+28*Nd(K,K.deep).lv)*(.8+Xt()*.5));K.gold+=l,n="+"+l+" gold"}Li(),Ii(t,60,"#ffd070",5,D(0,1,0)),ji(t,1.6,"#ffd890",.25),ws(t,n,"crit"),Bt.combo(),Bt.play("perfect",.5,1.4),ts([12,30,12]),Rt("#bChest").hidden=!0}h(ub,"openChest");function fb(i){let t=f0;if(!t.g.visible)return;t.t+=i,t.open&&(t.lid.rotation.x=-1.9*sr(mn(t.t/.45,0,1)));let e=fe.u-t.u,n=Ct==="walk"&&!t.open&&Math.abs(e)<3.2;t.glow.material.opacity=t.open?Math.max(0,.9-t.t):.35+.2*Math.sin(Pi*5),Rt("#bChest").hidden=!n}h(fb,"chestStep");function db(i){let t=fe.cur,e=t.len-fe.u,n=sr(mn(Re/.9,0,1)),s=Math.min(1,Math.sqrt(Math.max(0,e)/1.6)),r=Math.max(.14,n*s)*(i0&&e>3?1.45:1);vt.sp=qe(vt.sp,r,1-Math.exp(-i*8)),fe.u=Math.min(t.len,fe.u+cb*vt.sp*i),fe.place();let a=fe.hh-rg;if(a=Math.atan2(Math.sin(a),Math.cos(a)),rg=fe.hh,Pu=qe(Pu,mn(a/Math.max(i,.001),-1.2,1.2),1-Math.exp(-i*3)),!El){let l=D(0,0,Ki).applyMatrix4(rr.matrix);(l.length()>16&&l.z<-1||e<26)&&(El=!0,Bu(t))}El&&!Zd&&e<4.6&&(Zd=!0,q.play("rise",{fade:.25}),Bt.armor());let o=fe.zones.find(l=>l.near<.01);o&&o!==ag&&(ag=o,Re>.5&&On(o.name,"place",2600)),e<=.002&&jM()}h(db,"roam");function pb(i){if(E.land&&vt.n===E.land&&vt.t>=er[E.land].hit&&rb(E.land),Ct!=="fight")return;if(E.next&&E.busy<=.1&&Rg(E.next),E.t-=i,E.st==="idle")E.settle&&q.t>=q.c.len-.5&&!q.c.loop&&(E.settle=0),E.t<=0&&lg(E.blk>0);else if(E.st==="ward")E.t<=0&&(E.blk>=Du[E.ph]?(Bt.effort(.6),lg(1)):(E.st="idle",E.t=.45-E.ph*.1));else if(E.st==="wind"){let e=E.at,n=Yi[e],s=q.toHit();!E.wh&&q.t>=n.wind&&(E.wh=1,Bt.heavy()),!E.gl&&s<=Ga&&!n.red&&(E.gl=1,Bt.glint(),ji(q.blade(.8),.55,"#fff1d0",.22),Ii(q.blade(.8),10,"#fff0d0",2.2)),!E.ex&&s<.3&&(E.ex=1,Xt()<.6&&Bt.effort(.4)),!K.seen&&!n.red&&s<Ga-.03&&s>.03&&!E.par&&E.parry<3&&(Za(.03,.25),si("Swipe now, along the slash!")),n.red&&!K.seen&&si("Red blade: it can\u2019t be blocked. Tap a dodge button!"),q.t>=n.hit&&!E.fired&&(E.wh=0,sb())}else E.st==="rec"?E.t<=0&&o0():E.st==="open"||E.st==="broken"?E.t<=0&&(E.st==="broken"?(q.play("rise",{fade:.12}),E.st="idle",E.t=.85,E.blk=Du[E.ph]-1):eb()):E.st==="roar"&&(As==="helm"&&q.t>.95&&!E.look&&(E.look=1,Bt.play("growl",.5,1.1),Bt.play("drum",.6,.8)),!E.shout&&q.t>=q.c.hit&&(E.shout=1,As="",Bt.roar(),je=1,lr=1,qa=E.ph===2?.6:.2,On(E.ph===2?tn.n+", unmasked":"He fights on","bad",1500),vt.knock(-120,0,0),E["h"+E.ph]||(E["h"+E.ph]=1,si(E.ph===2?"His head is bare: swipe down at it":"No arm, no guard: swipe left"),setTimeout(()=>si(""),5200)),K.gore&&me.spray(bs(),30,Cl(),3,1)),E.t<=0&&(E.st="idle",E.t=.4));let t=Yi[q.n];if(t?.slam&&q.t>=t.slam&&!q.tr&&(q.n==="slam"||q.n==="D")){q.tr=1;let e=q.root.position.clone().add(D(0,.02,q.n==="slam"?-1.75:-1.6)),n=q.n==="slam";if(n||q.n==="D"&&E.st!=="broken"){Bt.slam(),je=Math.max(je,n?.85:.4),pn.shock(e,Ts?ou[0]:{a:"#c8b090"},n?2.6:1.2,.6),Ii(e.clone().setY(.06),n?70:30,"#ffc080",n?7:5);for(let s=0;s<(n?26:10);s++)pn.puff(e.clone().add(D((Xt()-.5)*.6,.05,(Xt()-.5)*.6)),D((Xt()-.5)*3,.5+Xt()*1.6,(Xt()-.5)*3),"#6b6157",.2+.15*Xt(),.8,1.5,2);if(n&&Ts)for(let s=0;s<7;s++)pn.column(e.clone().add(D((s-3)*.42,0,-.1-Math.abs(s-3)*.1)),ou[0],1.5,.22,0,s%4*.05,.8)}}}h(pb,"think");var Hd=D(0,1.4,-3),Wd=D(0,1.3,2),an=D(),Fn=D(),Tl=50,wu=0;function Dg(i){let t=7,e=Bn?56:44,n=vt.p[0],s=vt.root.position.z;if(Ct==="menu"||Ct==="load"){let o=.35+Math.sin(Pi*.12)*.25,l=Bn?0:1,c=Bn?5.9:4;an.set(Math.sin(o)*c,1.35,Math.cos(o)*c),Fn.set(0,.97,0),e=Bn?42:34;let u=Rt("#sheet").getBoundingClientRect();Sn.setViewOffset(Hn,Wn,Bn?0:Hn*.2,Bn?u.height*.5-10:0,Hn,Wn),t=4}else if(Sn.clearViewOffset(),Ct==="intro"){let o=sr(mn(Re/4.4,0,1));an.set(qe(1.9,-.8,o),qe(.45,1.95,o),qe(Ki-1.9,-2.5,o)),Fn.set(qe(0,-.05,o),qe(1.75,1.35,o),Ki-.2),e=Bn?50:40,t=5}else if(Ct==="walk"){let o=fe.cur,l=o.len-fe.u,c=1-sr(mn(Re/1.8,0,1));an.set(-.62-Pu*.6-c*1.6,1.8+c*.5,-2.6+c*1.2),Fn.set(.08+Pu*1.8,1.34,3.2),e=Bn?58:46,t=2.2;for(let u of fe.zones)for(let f of u.cams){let d=fe.toHero(f.w),p=Math.hypot(d.x,d.z);if(p<f.r){let x=sr(1-p/f.r);an.lerp(d,x),Fn.lerp(D(0,1.15,.6),x)}}if(El&&l<11){let u=sr(mn((11-l)/8,0,1));an.lerp(D(2.15,1.15,-1.7+u*.6),u),Fn.lerp(D(0,1.75,l+Ki),u),e=qe(e,Bn?52:40,u)}}else if(Ct==="kill"){let o=sr(mn(Re/3.6,0,1));an.set(qe(-2.3,-2.2,o),qe(1.15,1.3,o),qe(.6,-.25,o)),Fn.set(qe(0,-.15,o),qe(1.15,.62,o),qe(1.55,1.45,o)),e=Bn?58:42,t=5}else if(Ct==="dead"||Ct==="end"&&E.hp<=0)an.set(-1.7,.75,-1.5),Fn.set(0,.7,.7),t=1.8,e=Bn?58:44;else if(Ct==="end")an.set(-1.5,1.3,2.9),Fn.set(0,1.2,.3),t=1.4,e=Bn?54:40;else{let o=q.at("head").y;if(wu=qe(wu,n,1-Math.exp(-i*2.2)),an.set(-.8+wu*.5,1.92,-2.35+s*.5),Fn.set(-.02+wu*.22,1.22+(o-1.9)*.16,1.5),E.st==="wind"){let l=Yi[E.at],c=mn(q.t/(l.wind||1),0,1);an.z+=.16*c,an.y-=.06*c,(E.at==="slam"||E.at==="D")&&(Fn.y+=.14*c)}if(As==="arm"){let l=bs();an.set(-1.3,1.6,-.75),Fn.set(qe(0,l.x,.55),qe(1.5,l.y,.5),Ki-.15),e-=10,t=11}else if(As==="helm"&&q.t>.5){let l=q.at("head",.08);an.set(l.x-.4,l.y+.02,l.z-1.02),Fn.set(l.x+.03,l.y-.05,l.z),e=Bn?42:30,t=4.2}else(E.st==="open"||E.st==="broken"||Ct==="kneel")&&(an.z+=.16,an.x-=.36,an.y-=.1,Fn.x-=.02,e-=2)}if(gn){let o=gn;o.t+=i;let l=sr(mn(o.t/o.d,0,1));an.copy(o.c(l)),an.y=Math.max(an.y,.1),Fn.copy(o.l(l)),e=o.f*(Bn?1.22:1)-3*l,o.new&&(o.new=0,Hd.copy(an),Wd.copy(Fn),Tl=e),t=9,o.t>=o.d&&(Eg(),gn||(Tl=60))}let r=1-Math.exp(-i*t);Hd.lerp(an,r),Wd.lerp(Fn,r),Tl=qe(Tl,e-lr*3.2,1-Math.exp(-i*14)),lr*=Math.exp(-i*7),ar.multiplyScalar(Math.exp(-i*9)),je=Math.max(0,je-i*1.5);let a=(je*je+pn.shake*pn.shake*.5)*.07;Sn.position.copy(Hd).add(ar).add(D(Math.sin(Pi*71)*a,Math.sin(Pi*83+1)*a,Math.sin(Pi*67+2)*a*.5)).add(D(Math.sin(Pi*.9)*.012,Math.sin(Pi*1.3)*.01,0)),bu=qe(bu,Ct==="fight"?vt.p[0]*-.05+ar.x*.5:0,1-Math.exp(-i*9)),Sn.up.set(Math.sin(bu),Math.cos(bu),0),Sn.lookAt(Wd),vt.root.visible=!(gn&&Ct==="fight"),Sn.fov=Tl,Sn.updateProjectionMatrix(),pn.pts.material.uniforms.h.value=fe.fx.u.sc.value=Wn*Ss/(2*Math.tan(Sn.fov*Math.PI/360))}h(Dg,"camera");var Qt={a:0,on:0,p:0},mb={L:Math.PI,R:0,U:-Math.PI/2,D:Math.PI/2};function gb(i,t){Qt.on=!t&&K.hints,Qt.red=t,Qt.d=Uu[i],Qt.p=0,Qt.now=0,Qt.nt=0,Qt.f=0,Qt.on&&(Qt.a=0)}h(gb,"cueOn");function Ja(){Qt.on=0}h(Ja,"cueOff");function ug(i){K.hints&&!Qt.red&&(Qt.f=1,Qt.ok=i,Qt.on=0)}h(ug,"cueHit");function xb(){if(E&&E.st==="wind"&&Ct==="fight"){let e=q.toHit();Qt.p=mn(1-(e-Ga)/Math.max(.1,E.wt-Ga),0,1),Qt.now=e<=Ga,Qt.to=e,E.par&&(Qt.now=2)}let[i,t]=Tg(q.at("chest",.02));Qt.x==null||Qt.a<.05?(Qt.x=i,Qt.y=t):(Qt.x=qe(Qt.x,i,.12),Qt.y=qe(Qt.y,t,.12))}h(xb,"tele");function Ms(i,t,e,n,s){let a=[],o=[];for(let l=0;l<=26;l++){let c=t+(e-t)*l/26,u=n*Math.pow(Math.sin(Math.PI*Math.pow(c,.78)),.85)*(.45+.55*c),f=(c-.5)*s,d=-Math.sin(Math.PI*c)*s*.085;a.push([f,d-u*.62]),o.push([f,d+u*.38])}i.beginPath(),a.forEach((l,c)=>c?i.lineTo(...l):i.moveTo(...l));for(let l of o.reverse())i.lineTo(...l);i.closePath()}h(Ms,"stroke");function _b(i,t){if(Qt.a=mn(Qt.a+(Qt.on?t/.14:-t/.12),0,1),Qt.now&&(Qt.nt+=t),Qt.f>0&&(Qt.f-=t/.26),Qt.a<=0&&Qt.f<=0)return!1;let e=Math.min(Hn,Wn)*(Bn?.62:.58),n=e*.052,s=Qt.a*Qt.a*(3-2*Qt.a);i.save(),i.translate(Qt.x,Qt.y),i.rotate(mb[Qt.d]),Qt.d==="L"&&i.scale(1,-1);let r=h((a,o,l)=>{let c=i.createLinearGradient((a-.5)*e,0,(o-.5)*e,0);for(let[u,f]of l)c.addColorStop(u,f);return c},"gr");if(Qt.f>0){let a=Qt.f,o=1-a;i.globalAlpha=a*a,Qt.ok?(i.fillStyle="rgba(255,214,140,.35)",Ms(i,0,1,n*(2.2+o*4),e*(1+o*.5)),i.fill(),i.fillStyle="#fffaf0",Ms(i,o*.6,1,n*(1.3-o*.7),e*(1+o*.5)),i.fill()):(i.fillStyle="#7d1a10",Ms(i,0,1,n*1.2,e),i.fill())}else{let a=.04+.96*Qt.p,o=Qt.now?Math.min(1,Qt.nt/.07):0;if(i.globalAlpha=s,i.fillStyle="rgba(8,7,6,.50)",Ms(i,0,1,n*2.1,e*1.04),i.fill(),i.fillStyle="rgba(224,216,200,.30)",Ms(i,0,1,n,e),i.fill(),a>.05&&(i.fillStyle=r(Math.max(0,a-.75),a,[[0,"rgba(196,186,168,0)"],[.6,"rgba(226,216,196,.75)"],[1,"#fff6e2"]]),Ms(i,0,a,n*1.05,e),i.fill()),o){let d=Math.max(0,1-Qt.nt/.3);i.globalAlpha=s*.45*d,i.fillStyle="#ffcf7a",Ms(i,0,1,n*(1.6+(1-d)*4.5),e*(1+(1-d)*.16)),i.fill(),i.globalAlpha=s*o,i.fillStyle="rgba(255,190,96,.35)",Ms(i,0,1,n*2.3,e*1.03),i.fill(),i.fillStyle=r(0,1,[[0,"rgba(255,200,120,.10)"],[.5,"#ffd78c"],[1,"#fffdf6"]]),Ms(i,0,1,n*1.25,e),i.fill()}let l=(a-.5)*e,c=-Math.sin(Math.PI*a)*e*.085,u=n*(o?3.4:2.1);i.globalAlpha=s*(o?1:.85);let f=i.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"rgba(255,250,236,.95)"),f.addColorStop(.25,"rgba(255,220,150,.45)"),f.addColorStop(1,"rgba(255,190,100,0)"),i.fillStyle=f,i.fillRect(l-u,c-u,u*2,u*2)}return i.restore(),!0}h(_b,"drawCue");var pi=null,Gn=[],vb=h(i=>i.target.closest("button,.panel,dialog"),"ui");addEventListener("pointerdown",i=>{if(Ci.start(),!vb(i)){if(Ct==="intro"&&Re>.4){zu();return}Ct==="walk"&&(i0=!0),pi={x:i.clientX,y:i.clientY,id:i.pointerId,last:null},Gn=[[i.clientX,i.clientY,performance.now()]]}},{passive:!0});addEventListener("pointermove",i=>{if(!pi||i.pointerId!==pi.id)return;Gn.push([i.clientX,i.clientY,performance.now()]);let t=i.clientX-pi.x,e=i.clientY-pi.y;if(Math.hypot(t,e)>Math.min(Hn,Wn)*.085){let n=Math.abs(t)>Math.abs(e)?t>0?"R":"L":e>0?"D":"U";n!==pi.last&&(pi.last=n,Ll(n)),pi.x=i.clientX,pi.y=i.clientY}},{passive:!0});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{pi&&t.pointerId===pi.id&&(pi=null),i0=!1});document.addEventListener("touchmove",i=>{i.target.closest(".scr")||i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());var kr=Rt("#trail"),$i=kr.getContext("2d"),fg=0;function Rl(){let i=performance.now(),t=Math.min(.05,(i-fg)/1e3);fg=i;let e=Math.min(2,devicePixelRatio||1);if(Gn=Gn.filter(n=>i-n[2]<170),(kr.width!==Hn*e|0||kr.height!==Wn*e|0)&&(kr.width=Hn*e|0,kr.height=Wn*e|0),$i.setTransform(1,0,0,1,0,0),Rl.d&&$i.clearRect(0,0,kr.width,kr.height),$i.setTransform(e,0,0,e,0,0),Rl.d=Ct==="fight"&&!Nl?_b($i,t):!1,Gn.length>2){Rl.d=!0;for(let[n,s,r]of[[11,.16,"255,190,120"],[4.5,.75,"255,244,226"]]){let a=[],o=[];for(let l=0;l<Gn.length;l++){let c=Gn[Math.max(0,l-1)],u=Gn[Math.min(Gn.length-1,l+1)],f=u[0]-c[0],d=u[1]-c[1],p=Math.hypot(f,d)||1,x=1-(i-Gn[l][2])/170,v=n*x*Math.min(1,(Gn.length-1-l)/2+.15);a.push([Gn[l][0]-d/p*v,Gn[l][1]+f/p*v]),o.push([Gn[l][0]+d/p*v,Gn[l][1]-f/p*v])}$i.fillStyle=`rgba(${r},${s})`,$i.beginPath(),a.forEach((l,c)=>c?$i.lineTo(...l):$i.moveTo(...l));for(let l of o.reverse())$i.lineTo(...l);$i.fill()}}}h(Rl,"drawTrail");var Ol=h((i,t,e)=>{let n=Rt(i);if(n.addEventListener("pointerdown",s=>{if(t(),e)try{n.setPointerCapture(s.pointerId)}catch{}}),e)for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,e)},"dn");Ol("#bL",()=>$a(-1));Ol("#bR",()=>$a(1));Ol("#bBlk",()=>Cs(!0),()=>Cs(!1));Ol("#bMag",h0);Ol("#bPot",Pg);addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase();t==="a"&&$a(-1),t==="d"&&$a(1),t==="s"&&Cs(!0),t==="e"&&h0(),t==="q"&&Pg(),t==="escape"&&zl(!Nl);let e={arrowup:"U",arrowdown:"D",arrowleft:"L",arrowright:"R"}[t];e&&E&&Ct!=="menu"&&(i.preventDefault(),Ll(e))});addEventListener("keyup",i=>{i.key.toLowerCase()==="s"&&Cs(!1)});function zl(i){["fight","kneel","intro"].includes(Ct)&&(Nl=i,i?Rt("#pause").showModal():Rt("#pause").close(),Cs(!1))}h(zl,"pause");Rt("#bPause").onclick=()=>zl(!0);Rt("#resume").onclick=()=>zl(!1);Rt("#pause").addEventListener("cancel",()=>Nl=!1);document.addEventListener("visibilitychange",()=>{document.hidden&&zl(!0)});Rt("#quit").onclick=()=>{zl(!1),Vl()};Rt("#bChest").onclick=ub;Rt("#again").onclick=()=>ur?a0():Ig();Rt("#toMenu").onclick=()=>ur||Ct!=="end"?Vl():Ig();Rt("#go").onclick=()=>{Ci.start(),Ng(),ur||Gr!==fe.cur||fe.u<fe.cur.len-.01?a0():Ou()};var Ug=h(()=>{for(let i of document.querySelectorAll("[data-o=gore]"))i.textContent=K.gore?"Blood on":"Blood off";for(let i of document.querySelectorAll("[data-o=hints]"))i.textContent=K.hints?"Parry cue on":"Parry cue off";for(let i of document.querySelectorAll("[data-o=snd]"))i.textContent=K.snd?"Sound on":"Sound off"},"tg");document.addEventListener("click",i=>{let t=i.target.dataset?.o;t&&(K[t]=K[t]?0:1,t==="gore"&&E&&Ka(),t==="snd"&&(Ci.start(),Ci.mute(!K.snd)),Li(),Ug())});var bn="armor",kl=h((i,t)=>i==="cape"?dd[t].n:i==="ring"?Xi[t].n:pg[i][t],"nm");function Vl(){Ct="menu",E=null,ur||r0(),K.pts&&(bn="hero"),Fu("menu"),Rt("#hud").classList.remove("cine"),q.root.visible=!1,vt.root.position.set(0,0,0),vt.play("stand",{fade:.2}),qa=0,q.cape.show(!1),or.m.visible=!1,Xa(),Bt.drone(0)}h(Vl,"menu");var mi=null;function Ng(){if(mi){let[i]=mi;mi=null,Dl(i,K[i])}}h(Ng,"unpeek");function yb(i,t){let e=Ml(K,i,t),n=Da(K,i,t),s=Jm(i,t)+(i==="ring"?" \xB7 "+Xi[t].d:"");Rt("#nm").textContent=kl(i,t),Rt("#sb").innerHTML=e?`${s}<br><span class="mb"><i style="width:${n*100}%"></i></span> ${n>=1?'<b class="ms">Mastered</b>':"Mastery "+Math.floor(n*100)+"%"}`:`${s}<br><button id="buy" class="${K.gold>=yl(i,t)?"":"no"}">Buy \xB7 ${yl(i,t)} gold</button>`}h(yb,"info");function Mb(){let i=pu(K),t=Or(K.lv);Rt("#nm").textContent=`Level ${K.lv}`,Rt("#sb").innerHTML=`<span class="gold">${K.gold} gold</span> \xB7 Life ${K.rb+1} \xB7 Deepest ${K.far}`,Rt("#grid").innerHTML=`<div class="hp"><div class="xb"><i style="width:${K.xp/t*100}%"></i></div><p>${K.xp} / ${t} XP${K.pts?` \xB7 <b>${K.pts} point${K.pts>1?"s":""} to spend</b>`:""}</p>`+$m.map(([e,n,s])=>`<div class="st"><div><b>${n}</b> <span>${K.st[e]}</span><small>${s}</small></div><button data-s="${e}" ${K.pts?"":"disabled"} aria-label="Raise ${n}">+</button></div>`).join("")+`<p class="sum">Health ${i.hp} \xB7 Attack ${Math.round(i.atk*100)} \xB7 Shield ${i.sh} \xB7 Magic ${Math.round(i.mg*100)}</p></div>`}h(Mb,"heroPane");function Xa(){if(Rt("#tabs").innerHTML=UM.map(([i,t])=>`<button role="tab" aria-selected="${i===bn}" data-t="${i}">${t}${i==="hero"&&K.pts?' <i class="dot"></i>':""}</button>`).join(""),Rt("#go").textContent=K.deep?"Onward":K.rb?"Rise and enter":"Enter the hall",bn==="hero")return Mb();yb(bn,mi?mi[1]:K[bn]),Rt("#grid").innerHTML=[...Array(30)].map((i,t)=>{let e=Ml(K,bn,t),n=Da(K,bn,t);return`<button class="it${t===K[bn]?" on":""}${e?"":" lk"}${mi&&mi[1]===t?" pk":""}" data-i="${t}" aria-label="${kl(bn,t)}" style="background-image:url(d/th_${bn}.webp);background-position:${t%10/9*100}% ${Math.floor(t/10)/2*100}%">${e?n>=1?"<em>\u2605</em>":n>0?`<u style="width:${n*100}%"></u>`:"":`<s>${yl(bn,t)}</s>`}</button>`}).join("")}h(Xa,"draw");async function Dl(i,t){if(i==="cape"){vt.cape.set(t);return}if(i!=="ring"){try{await vt.wear(i,t)}catch{On("That piece did not load. Tap it again.","bad",1600);return}i==="helm"&&(vt.on.head.visible=!0)}}h(Dl,"gear");Rt("#tabs").onclick=i=>{let t=i.target.closest("[data-t]")?.dataset.t;t&&(Ng(),bn=t,Xa(),Rt("#grid").scrollTop=0,Rt("#grid .on")?.scrollIntoView({block:"nearest"}),Rt("#tabs [aria-selected=true]").scrollIntoView({inline:"center",block:"nearest"}))};Rt("#grid").onclick=i=>{let t=i.target.closest("[data-s]");if(t){K.pts>0&&(K.pts--,K.st[t.dataset.s]++,Li(),Bt.combo(),Xa());return}let e=i.target.closest(".it");if(!e)return;let n=+e.dataset.i;if(!Ml(K,bn,n)){mi=[bn,n],Dl(bn,n),Bt.armor(.5),Xa();return}mi=null,K[bn]=n,Li(),Dl(bn,K[bn]),Bt.armor(),Xa()};Rt("#hd").onclick=i=>{if(i.target.id!=="buy"||!mi)return;let[t,e]=mi,n=yl(t,e);if(K.gold<n){On("Not enough gold","bad",1100);return}K.gold-=n,K.own[t].push(e),K[t]=e,mi=null,Li(),Bt.combo(),On("Bought "+kl(t,e),"good",1200),Xa()};var dg=0,Xd=0,qd=0,Fg=!1,Bg=h(()=>Yd?Vr.render():Pn.render(wn,Sn),"render");function Og(i){if(Fg)return;requestAnimationFrame(Og);let t=(i-dg)/1e3;if(dg=i,Nl||(Lg(Math.min(.05,t||.016)),Bg()),Rl(),!document.hidden&&t<.5&&(Xd+=t,++qd>=70)){let e=Xd/qd;Xd=qd=0,e>1/40&&(Ss>1.25?(Ss-=.25,Ru()):Yd&&e>1/32?Yd=!1:Ss>.9?(Ss=.85,Ru()):Pn.shadowMap.enabled&&e>1/26&&(Pn.shadowMap.enabled=!1,xi.castShadow=!1,wn.traverse(n=>n.material&&(n.material.needsUpdate=!0))))}}h(Og,"frame");window.__d={get sh(){return gn},gore:h(()=>me,"gore"),get K(){return se},loseArm:Eu,loseHelm:Kd,loseHead:Cg,set bl(i){cr=gi=Ya=i,Ka()},log:xd,audio:Ci,cue:Qt,drawTrail:Rl,openUp:l0,CUE:Ga,step:h((i=1,t=1/60)=>{for(let e=0;e<i;e++)Lg(t)},"step"),render:h(()=>Bg(),"render"),get G(){return E},get mode(){return Ct},S:K,swipe:Ll,dodge:$a,block:Cs,cast:h0,start:Ou,begin:zu,menu:Vl,finish:u0,get hero(){return vt},get boss(){return q},NEED:Uu,stop(){Fg=!0},BO:Yi,PL:er,gl:Pn,attackN(i){E.q=[i],o0()},hitB:c0,set ph(i){E.ph=i},ignite:Fl,heat(i){qa=i,Va.heat=i},gear:Dl,cam:Sn,walk:a0,get world(){return fe},show(i){q.root.visible=i,q.cape.show(i),or.m.visible=i}};(async()=>{try{Ru(),Vm(Pn,wn),Gm(Pn,wn).catch(s=>console.warn("refl",s));let i=h(s=>Rt("#load i").style.width=s+"%","bar");[kd,pg,zd]=await Promise.all([ka("rig"),ka("index"),Rm(Pl!==null?"d/tex2.webp":"d/tex.webp"),Zm().catch(s=>console.warn("env",s))]),i(30),Va=fe=new fu(wn,{key:xi,rimA:e0,rimB:n0,hemi:xg,gl:Pn}),K.deep&&fe.restart(K.deep),vt=new Iu(kd,1,er,0),q=new Iu(kd,1.22,Yi,Math.PI),rr.add(q.root),vt.len=q.len=1,vt.foot=()=>(Ct==="fight"||Ct==="walk")&&Bt.step(Ct==="walk"?.16:.22),q.foot=()=>Ct!=="menu"&&(Bt.step(.5),je=Math.max(je,.1)),pn=new au(wn,Bt),pn.z=.62,pn.b=.27,pn.sfx={boom:h((s,r)=>Bt.boom(),"boom"),cast:h(()=>Bt.magic(),"cast"),hum(){}},_g=new Lu("#dfe9ee"),or=new Lu("#b9a8e8");let t=await ka("proxy"),e=await ka("head");for(let s of[vt,q]){let r=await su(t),a=new $e({colorWrite:!1,depthWrite:!1}),o=s.skin(r,a,!0);o.receiveShadow=!1,o.renderOrder=-5,s.prox=o}me=new gu(rr,Bt),vt.on.head=vt.skin(await su(e),Nr(e,{ex:8,skin:1})),vt.solve(vt.p),q.solve(q.p),vt.root.updateMatrixWorld(!0),q.root.updateMatrixWorld(!0),vt.cape=new fl(wn,zd,vt.b),q.cape=new fl(wn,zd,q.b,{k:1.22,f:-1,q:4}),i(45);let n=0;await Promise.all([...["armor","helm","sword","shield"].map(s=>Dl(s,K[s])),q.wear("armor",19,Wa(tn.glow)),q.wear("helm",19,Wa(tn.glow)),q.wear("sword",19,Wa(tn.glow))].map(s=>s.then(()=>i(45+7*++n)))),vt.cape.set(K.cape),q.cape.set(19),Cu=tn.g.join(),Ci.mute(!K.snd),Ug(),await YM(),Bu(fe.cur),se.face.visible=se.st.visible=se.nk.visible=!0,Pn.setRenderTarget(gg),Pn.compile(wn,Sn),Pn.setRenderTarget(null),Vl();for(let s=0;s<40;s++)Dg(.1);Rt("#load").remove(),Pl!==null&&(K.seen=1,Ou()),requestAnimationFrame(Og)}catch(i){console.error(i.stack||i),Rt("#load p").textContent="This device could not start the 3D view. Close other tabs and reload."}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
