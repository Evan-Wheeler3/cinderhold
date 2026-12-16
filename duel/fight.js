var Eg=Object.defineProperty;var h=(i,t)=>Eg(i,"name",{value:t,configurable:!0});var X0=0,_f=1,q0=2;var br=1,Y0=2,ma=3,os=0,Tn=1,Ie=2,hi=0,ls=1,An=2,vf=3,yf=4,Z0=5;var Us=100,$0=101,J0=102,K0=103,Q0=104,j0=200,tp=201,ep=202,np=203,lc=204,cc=205,ip=206,sp=207,rp=208,ap=209,op=210,lp=211,cp=212,hp=213,up=214,hc=0,uc=1,fc=2,dr=3,dc=4,pc=5,mc=6,gc=7,Jc=0,fp=1,dp=2,Si=0,Fo=1,Bo=2,Oo=3,Sr=4,zo=5,ko=6,Vo=7,sf="attached",pp="detached",Mf=300,Xs=301,wr=302,Kc=303,Qc=304,Go=306,ea=1e3,Ui=1001,xc=1002,yn=1003,mp=1004;var Ho=1005;var pn=1006,jc=1007;var Oi=1008;var Hn=1009,bf=1010,Sf=1011,ga=1012,th=1013,wi=1014,jn=1015,Mn=1016,eh=1017,nh=1018,xa=1020,wf=35902,Tf=35899,Af=1021,Ef=1022,ti=1023,Fi=1026,qs=1027,ih=1028,sh=1029,Ys=1030,rh=1031;var ah=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,oh=35840,lh=35841,ch=35842,hh=35843,uh=36196,fh=37492,dh=37496,ph=37488,mh=37489,Zo=37490,gh=37491,xh=37808,_h=37809,vh=37810,yh=37811,Mh=37812,bh=37813,Sh=37814,wh=37815,Th=37816,Ah=37817,Eh=37818,Ch=37819,Rh=37820,Ph=37821,Ih=36492,Lh=36494,Dh=36495,Uh=36283,Nh=36284,$o=36285,Fh=36286;var so=2300,_c=2301,oc=2302,rf=2303,af=2400,of=2401,lf=2402;var gp=3200;var Jo=0,xp=1,ds="",qe="srgb",ro="srgb-linear",ao="linear",Ee="srgb";var ur=7680;var cf=519,_p=512,vp=513,yp=514,Bh=515,Mp=516,bp=517,Oh=518,Sp=519,vc=35044,Ko=35048;var Cf="300 es",vi=2e3,na=2001;function Cg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}h(Cg,"arrayNeedsUint32");function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}h(Rg,"isTypedArray");function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}h(oo,"createElementNS");function wp(){let i=oo("canvas");return i.style.display="block",i}h(wp,"createCanvasElement");var s0={},ia=null;function lo(...i){let t="THREE."+i.shift();ia?ia("log",t,...i):console.log(t,...i)}h(lo,"log");function Tp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}h(Tp,"enhanceLogMessage");function qt(...i){i=Tp(i);let t="THREE."+i.shift();if(ia)ia("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}h(qt,"warn");function $t(...i){i=Tp(i);let t="THREE."+i.shift();if(ia)ia("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}h($t,"error");function yc(...i){let t=i.join(" ");t in s0||(s0[t]=!0,qt(...i))}h(yc,"warnOnce");function Ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}h(r,"probe"),setTimeout(r,e)})}h(Ap,"probeAsync");var Ep={[hc]:uc,[fc]:mc,[dc]:gc,[dr]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:dr},Bi=class{static{h(this,"EventDispatcher")}addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Au=Math.PI/180,Mc=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}h(Ni,"generateUUID");function ve(i,t,e){return Math.max(t,Math.min(e,i))}h(ve,"clamp");function Pg(i,t){return(i%t+t)%t}h(Pg,"euclideanModulo");function Eu(i,t,e){return(1-e)*i+e*t}h(Eu,"lerp");function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}h(Di,"denormalize");function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}h(Fe,"normalize");var nt=class i{static{h(this,"Vector2")}static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{static{h(this,"Quaternion")}constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==p||u!==x){let g=l*d+c*p+u*x+f*_;g<0&&(d=-d,p=-p,x=-x,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+d*o,c=c*m+p*o,u=u*m+x*o,f=f*m+_*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+x*o,f=f*m+_*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*p-c*d,t[e+1]=l*x+u*d+c*f-o*p,t[e+2]=c*x+u*p+o*d-l*f,t[e+3]=u*x-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{static{h(this,"Vector3")}static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(r0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(r0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cu.copy(this).projectOnVector(t),this.sub(Cu)}reflect(t){return this.sub(Cu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cu=new U,r0=new an,oe=class i{static{h(this,"Matrix3")}static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],x=n[8],_=s[0],g=s[3],m=s[6],y=s[1],b=s[4],w=s[7],S=s[2],M=s[5],R=s[8];return r[0]=a*_+o*y+l*S,r[3]=a*g+o*b+l*M,r[6]=a*m+o*w+l*R,r[1]=c*_+u*y+f*S,r[4]=c*g+u*b+f*M,r[7]=c*m+u*w+f*R,r[2]=d*_+p*y+x*S,r[5]=d*g+p*b+x*M,r[8]=d*m+p*w+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,x=e*f+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ru.makeScale(t,e)),this}rotate(t){return this.premultiply(Ru.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new oe,a0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ig(){let i={enabled:!0,workingColorSpace:ro,spaces:{},convert:h(function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},"convert"),workingToColorSpace:h(function(s,r){return this.convert(s,this.workingColorSpace,r)},"workingToColorSpace"),colorSpaceToWorking:h(function(s,r){return this.convert(s,r,this.workingColorSpace)},"colorSpaceToWorking"),getPrimaries:h(function(s){return this.spaces[s].primaries},"getPrimaries"),getTransfer:h(function(s){return s===ds?ao:this.spaces[s].transfer},"getTransfer"),getToneMappingMode:h(function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},"getToneMappingMode"),getLuminanceCoefficients:h(function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},"getLuminanceCoefficients"),define:h(function(s){Object.assign(this.spaces,s)},"define"),_getMatrix:h(function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},"_getMatrix"),_getDrawingBufferColorSpace:h(function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},"_getDrawingBufferColorSpace"),_getUnpackColorSpace:h(function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},"_getUnpackColorSpace"),fromWorkingColorSpace:h(function(s,r){return yc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},"fromWorkingColorSpace"),toWorkingColorSpace:h(function(s,r){return yc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)},"toWorkingColorSpace")},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ro]:{primaries:t,whitePoint:n,transfer:ao,toXYZ:a0,fromXYZ:o0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:a0,fromXYZ:o0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}h(Ig,"createColorManagement");var _e=Ig();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}h(as,"SRGBToLinear");function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}h(ta,"LinearToSRGB");var Br,bc=class{static{h(this,"ImageUtils")}static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Br===void 0&&(Br=oo("canvas")),Br.width=t.width,Br.height=t.height;let s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,sa=class{static{h(this,"Source")}constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pu(s[a].image)):r.push(Pu(s[a]))}else r=Pu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}h(Pu,"serializeImage");var Dg=0,Iu=new U,On=class i extends Bi{static{h(this,"Texture")}constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=pn,a=Oi,o=ti,l=Hn,c=i.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Ni(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Iu).x}get height(){return this.source.getSize(Iu).y}get depth(){return this.source.getSize(Iu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Mf;On.DEFAULT_ANISOTROPY=1;var Be=class i{static{h(this,"Vector4")}static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,w=(p+1)/2,S=(m+1)/2,M=(u+d)/4,R=(f+_)/4,v=(x+g)/4;return b>w&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=R/n):w>S?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(f-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends Bi{static{h(this,"RenderTarget")}constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new On(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Sc{static{h(this,"WebGLRenderTarget")}constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends On{static{h(this,"DataArrayTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends On{static{h(this,"Data3DTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class i{static{h(this,"Matrix4")}static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,d,p,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,p,x,_,g)}set(t,e,n,s,r,a,o,l,c,u,f,d,p,x,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=p,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*f,x=o*u,_=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,x=c*u,_=c*f;e[0]=d+_*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,x=c*u,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*f,x=o*u,_=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*u,e[4]=_-d*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+_,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ug,t,Ng)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Cs.crossVectors(n,qn),Cs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Cs.crossVectors(n,qn)),Cs.normalize(),Pl.crossVectors(qn,Cs),s[0]=Cs.x,s[4]=Pl.x,s[8]=qn.x,s[1]=Cs.y,s[5]=Pl.y,s[9]=qn.y,s[2]=Cs.z,s[6]=Pl.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],x=n[2],_=n[6],g=n[10],m=n[14],y=n[3],b=n[7],w=n[11],S=n[15],M=s[0],R=s[4],v=s[8],E=s[12],I=s[1],L=s[5],F=s[9],q=s[13],X=s[2],B=s[6],V=s[10],H=s[14],ct=s[3],ht=s[7],bt=s[11],Pt=s[15];return r[0]=a*M+o*I+l*X+c*ct,r[4]=a*R+o*L+l*B+c*ht,r[8]=a*v+o*F+l*V+c*bt,r[12]=a*E+o*q+l*H+c*Pt,r[1]=u*M+f*I+d*X+p*ct,r[5]=u*R+f*L+d*B+p*ht,r[9]=u*v+f*F+d*V+p*bt,r[13]=u*E+f*q+d*H+p*Pt,r[2]=x*M+_*I+g*X+m*ct,r[6]=x*R+_*L+g*B+m*ht,r[10]=x*v+_*F+g*V+m*bt,r[14]=x*E+_*q+g*H+m*Pt,r[3]=y*M+b*I+w*X+S*ct,r[7]=y*R+b*L+w*B+S*ht,r[11]=y*v+b*F+w*V+S*bt,r[15]=y*E+b*q+w*H+S*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],x=t[3],_=t[7],g=t[11],m=t[15],y=l*p-c*d,b=o*p-c*f,w=o*d-l*f,S=a*p-c*u,M=a*d-l*u,R=a*f-o*u;return e*(_*y-g*b+m*w)-n*(x*y-g*S+m*M)+s*(x*b-_*S+m*R)-r*(x*w-_*M+g*R)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],x=t[12],_=t[13],g=t[14],m=t[15],y=e*o-n*a,b=e*l-s*a,w=e*c-r*a,S=n*l-s*o,M=n*c-r*o,R=s*c-r*l,v=u*_-f*x,E=u*g-d*x,I=u*m-p*x,L=f*g-d*_,F=f*m-p*_,q=d*m-p*g,X=y*q-b*F+w*L+S*I-M*E+R*v;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/X;return t[0]=(o*q-l*F+c*L)*B,t[1]=(s*F-n*q-r*L)*B,t[2]=(_*R-g*M+m*S)*B,t[3]=(d*M-f*R-p*S)*B,t[4]=(l*I-a*q-c*E)*B,t[5]=(e*q-s*I+r*E)*B,t[6]=(g*w-x*R-m*b)*B,t[7]=(u*R-d*w+p*b)*B,t[8]=(a*F-o*I+c*v)*B,t[9]=(n*I-e*F-r*v)*B,t[10]=(x*M-_*w+m*y)*B,t[11]=(f*w-u*M-p*y)*B,t[12]=(o*E-a*L-l*v)*B,t[13]=(e*L-n*E+s*v)*B,t[14]=(_*b-x*S-g*y)*B,t[15]=(u*S-f*b+d*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,x=r*f,_=a*u,g=a*f,m=o*f,y=l*c,b=l*u,w=l*f,S=n.x,M=n.y,R=n.z;return s[0]=(1-(_+m))*S,s[1]=(p+w)*S,s[2]=(x-b)*S,s[3]=0,s[4]=(p-w)*M,s[5]=(1-(d+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(x+b)*R,s[9]=(g-y)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,u=1/o,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=vi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===vi)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===na)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vi,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===vi)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===na)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new U,gi=new Ot,Ug=new U(0,0,0),Ng=new U(1,1,1),Cs=new U,Pl=new U,qn=new U,l0=new Ot,c0=new an,Zn=class i{static{h(this,"Euler")}constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return l0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(l0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return c0.setFromEuler(this),this.setFromQuaternion(c0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var co=class{static{h(this,"Layers")}constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fg=0,h0=new U,zr=new an,ts=new Ot,Il=new U,Wa=new U,Bg=new U,Og=new an,u0=new U(1,0,0),f0=new U(0,1,0),d0=new U(0,0,1),p0={type:"added"},zg={type:"removed"},kr={type:"childadded",child:null},Lu={type:"childremoved",child:null},on=class i extends Bi{static{h(this,"Object3D")}constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Zn,n=new an,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}h(r,"onRotationChange");function a(){e.setFromQuaternion(n,void 0,!1)}h(a,"onQuaternionChange"),e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new oe}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(u0,t)}rotateY(t){return this.rotateOnAxis(f0,t)}rotateZ(t){return this.rotateOnAxis(d0,t)}translateOnAxis(t,e){return h0.copy(t).applyQuaternion(this.quaternion),this.position.add(h0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(u0,t)}translateY(t){return this.translateOnAxis(f0,t)}translateZ(t){return this.translateOnAxis(d0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Il.copy(t):Il.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Wa,Il,this.up):ts.lookAt(Il,Wa,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(ts),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(p0),kr.child=t,this.dispatchEvent(kr),kr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zg),Lu.child=t,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(p0),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,Bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(h(r,"serialize"),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}h(a,"extractFromCache")}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new U(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var He=class extends on{static{h(this,"Group")}constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},ra=class{static{h(this,"WebXRController")}constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function Du(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}h(Du,"hue2rgb");var at=class{static{h(this,"Color")}constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Pg(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Du(a,r,t+1/3),this.g=Du(a,r,t),this.b=Du(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}h(n,"handleAlpha");let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=ta(t.r),this.g=ta(t.g),this.b=ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return _e.workingToColorSpace(In.copy(this),t),Math.round(ve(In.r*255,0,255))*65536+Math.round(ve(In.g*255,0,255))*256+Math.round(ve(In.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=qe){_e.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(Ll);let n=Eu(Rs.h,Ll.h,e),s=Eu(Rs.s,Ll.s,e),r=Eu(Rs.l,Ll.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new at;at.NAMES=Cp;var ho=class i{static{h(this,"FogExp2")}constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mr=class extends on{static{h(this,"Scene")}constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new U,es=new U,Uu=new U,ns=new U,Vr=new U,Gr=new U,m0=new U,Nu=new U,Fu=new U,Bu=new U,Ou=new Be,zu=new Be,ku=new Be,rs=class i{static{h(this,"Triangle")}constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),es.subVectors(n,e),Uu.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(es),l=xi.dot(Uu),c=es.dot(es),u=es.dot(Uu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ou.setScalar(0),zu.setScalar(0),ku.setScalar(0),Ou.fromBufferAttribute(t,e),zu.fromBufferAttribute(t,n),ku.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ou,r.x),a.addScaledVector(zu,r.y),a.addScaledVector(ku,r.z),a}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),es.subVectors(t,e),xi.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vr.subVectors(s,n),Gr.subVectors(r,n),Nu.subVectors(t,n);let l=Vr.dot(Nu),c=Gr.dot(Nu);if(l<=0&&c<=0)return e.copy(n);Fu.subVectors(t,s);let u=Vr.dot(Fu),f=Gr.dot(Fu);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Vr,a);Bu.subVectors(t,r);let p=Vr.dot(Bu),x=Gr.dot(Bu);if(x>=0&&p<=x)return e.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Gr,o);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return m0.subVectors(r,s),o=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(m0,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(Vr,a).addScaledVector(Gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{static{h(this,"Box3")}constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox)),Dl.applyMatrix4(t.matrixWorld),this.union(Dl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xa),Ul.subVectors(this.max,Xa),Hr.subVectors(t.a,Xa),Wr.subVectors(t.b,Xa),Xr.subVectors(t.c,Xa),Ps.subVectors(Wr,Hr),Is.subVectors(Xr,Wr),or.subVectors(Hr,Xr);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-or.z,or.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,or.z,0,-or.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-or.y,or.x,0];return!Vu(e,Hr,Wr,Xr,Ul)||(e=[1,0,0,0,1,0,0,0,1],!Vu(e,Hr,Wr,Xr,Ul))?!1:(Nl.crossVectors(Ps,Is),e=[Nl.x,Nl.y,Nl.z],Vu(e,Hr,Wr,Xr,Ul))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new U,new U,new U,new U,new U,new U,new U,new U],_i=new U,Dl=new yi,Hr=new U,Wr=new U,Xr=new U,Ps=new U,Is=new U,or=new U,Xa=new U,Ul=new U,Nl=new U,lr=new U;function Vu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){lr.fromArray(i,r);let o=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=t.dot(lr),c=e.dot(lr),u=n.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}h(Vu,"satForAxes");var rn=new U,Fl=new nt,Vg=0,ne=class extends Bi{static{h(this,"BufferAttribute")}constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fl.fromBufferAttribute(this,e),Fl.applyMatrix3(t),this.setXY(e,Fl.x,Fl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var uo=class extends ne{static{h(this,"Uint16BufferAttribute")}constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends ne{static{h(this,"Uint32BufferAttribute")}constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends ne{static{h(this,"Float32BufferAttribute")}constructor(t,e,n){super(new Float32Array(t),e,n)}},Gg=new yi,qa=new U,Gu=new U,ai=class{static{h(this,"Sphere")}constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qa.subVectors(t,this.center);let e=qa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qa.copy(t.center).add(Gu)),this.expandByPoint(qa.copy(t.center).sub(Gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hg=0,ri=new Ot,Hu=new on,qr=new U,Yn=new yi,Ya=new yi,vn=new U,he=class i extends Bi{static{h(this,"BufferGeometry")}constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cg(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Hu.lookAt(t),Hu.updateMatrix(),this.applyMatrix4(Hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Yn.min,Ya.min),Yn.expandByPoint(vn),vn.addVectors(Yn.max,Ya.max),Yn.expandByPoint(vn)):(Yn.expandByPoint(Ya.min),Yn.expandByPoint(Ya.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(qr.fromBufferAttribute(t,c),vn.add(qr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new U,l[v]=new U;let c=new U,u=new U,f=new U,d=new nt,p=new nt,x=new nt,_=new U,g=new U;function m(v,E,I){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,v),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,I),u.sub(c),f.sub(c),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),o[v].add(_),o[E].add(_),o[I].add(_),l[v].add(g),l[E].add(g),l[I].add(g))}h(m,"handleTriangle");let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let v=0,E=y.length;v<E;++v){let I=y[v],L=I.start,F=I.count;for(let q=L,X=L+F;q<X;q+=3)m(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new U,w=new U,S=new U,M=new U;function R(v){S.fromBufferAttribute(s,v),M.copy(S);let E=o[v];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),w.crossVectors(M,E);let L=w.dot(l[v])<0?-1:1;a.setXYZW(v,b.x,b.y,b.z,L)}h(R,"handleVertex");for(let v=0,E=y.length;v<E;++v){let I=y[v],L=I.start,F=I.count;for(let q=L,X=L+F;q<X;q+=3)R(t.getX(q+0)),R(t.getX(q+1)),R(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)d[x++]=c[p++]}return new ne(d,u,f)}if(h(t,"convertBufferAttribute"),this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},aa=class{static{h(this,"InterleavedBuffer")}constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new U,gr=class i{static{h(this,"InterleavedBufferAttribute")}constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wg=0,oi=class extends Bi{static{h(this,"Material")}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=ls,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lc&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(h(s,"extractFromCache"),e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$n=class extends oi{static{h(this,"SpriteMaterial")}constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yr,Za=new U,Zr=new U,$r=new U,Jr=new nt,$a=new nt,Rp=new Ot,Bl=new U,Ja=new U,Ol=new U,g0=new nt,Wu=new nt,x0=new nt,li=class extends on{static{h(this,"Sprite")}constructor(t=new $n){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new aa(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new gr(n,3,0,!1)),Yr.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),Rp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;zl(Bl.set(-.5,-.5,0),$r,a,Zr,s,r),zl(Ja.set(.5,-.5,0),$r,a,Zr,s,r),zl(Ol.set(.5,.5,0),$r,a,Zr,s,r),g0.set(0,0),Wu.set(1,0),x0.set(1,1);let o=t.ray.intersectTriangle(Bl,Ja,Ol,!1,Za);if(o===null&&(zl(Ja.set(-.5,.5,0),$r,a,Zr,s,r),Wu.set(0,1),o=t.ray.intersectTriangle(Bl,Ol,Ja,!1,Za),o===null))return;let l=t.ray.origin.distanceTo(Za);l<t.near||l>t.far||e.push({distance:l,point:Za.clone(),uv:rs.getInterpolation(Za,Bl,Ja,Ol,g0,Wu,x0,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function zl(i,t,e,n,s,r){Jr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($a.x=r*Jr.x-s*Jr.y,$a.y=s*Jr.x+r*Jr.y):$a.copy(Jr),i.copy(t),i.x+=$a.x,i.y+=$a.y,i.applyMatrix4(Rp)}h(zl,"transformVertex");var ss=new U,Xu=new U,kl=new U,Ls=new U,qu=new U,Vl=new U,Yu=new U,xr=class{static{h(this,"Ray")}constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xu.copy(t).add(e).multiplyScalar(.5),kl.copy(e).sub(t).normalize(),Ls.copy(this.origin).sub(Xu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(kl),o=Ls.dot(this.direction),l=-Ls.dot(kl),c=Ls.lengthSq(),u=Math.abs(1-a*a),f,d,p,x;if(u>0)if(f=a*l-o,d=a*o-l,x=r*u,f>=0)if(d>=-x)if(d<=x){let _=1/u;f*=_,d*=_,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xu).addScaledVector(kl,d),p}intersectSphere(t,e){ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){qu.subVectors(e,t),Vl.subVectors(n,t),Yu.crossVectors(qu,Vl);let a=this.direction.dot(Yu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ls.subVectors(this.origin,t);let l=o*this.direction.dot(Vl.crossVectors(Ls,Vl));if(l<0)return null;let c=o*this.direction.dot(qu.cross(Ls));if(c<0||l+c>a)return null;let u=-o*Ls.dot(Yu);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends oi{static{h(this,"MeshBasicMaterial")}constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_0=new Ot,cr=new xr,Gl=new ai,v0=new U,Hl=new U,Wl=new U,Xl=new U,Zu=new U,ql=new U,y0=new U,Yl=new U,Ht=class extends on{static{h(this,"Mesh")}constructor(t=new he,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ql.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Zu.fromBufferAttribute(f,t),a?ql.addScaledVector(Zu,u):ql.addScaledVector(Zu.sub(e),u))}e.add(ql)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(Gl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Gl,v0)===null||cr.origin.distanceToSquared(v0)>(t.far-t.near)**2))&&(_0.copy(r).invert(),cr.copy(t.ray).applyMatrix4(_0),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let w=y,S=b;w<S;w+=3){let M=o.getX(w),R=o.getX(w+1),v=o.getX(w+2);s=Zl(this,m,t,n,c,u,f,M,R,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let y=o.getX(g),b=o.getX(g+1),w=o.getX(g+2);s=Zl(this,a,t,n,c,u,f,y,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=y,S=b;w<S;w+=3){let M=w,R=w+1,v=w+2;s=Zl(this,m,t,n,c,u,f,M,R,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let y=g,b=g+1,w=g+2;s=Zl(this,a,t,n,c,u,f,y,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Xg(i,t,e,n,s,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;Yl.copy(o),Yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yl);return c<e.near||c>e.far?null:{distance:c,point:Yl.clone(),object:i}}h(Xg,"checkIntersection$1");function Zl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Hl),i.getVertexPosition(l,Wl),i.getVertexPosition(c,Xl);let u=Xg(i,t,e,n,Hl,Wl,Xl,y0);if(u){let f=new U;rs.getBarycoord(y0,Hl,Wl,Xl,f),s&&(u.uv=rs.getInterpolatedAttribute(s,o,l,c,f,new nt)),r&&(u.uv1=rs.getInterpolatedAttribute(r,o,l,c,f,new nt)),a&&(u.normal=rs.getInterpolatedAttribute(a,o,l,c,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};rs.getNormal(Hl,Wl,Xl,d.normal),u.face=d,u.barycoord=f}return u}h(Zl,"checkGeometryIntersection");var Ka=new Be,M0=new Be,b0=new Be,qg=new Be,S0=new Ot,$l=new U,$u=new ai,w0=new Ot,Ju=new xr,po=class extends Ht{static{h(this,"SkinnedMesh")}constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$l),this.boundingBox.expandByPoint($l)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$l),this.boundingSphere.expandByPoint($l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$u.copy(this.boundingSphere),$u.applyMatrix4(s),t.ray.intersectsSphere($u)!==!1&&(w0.copy(s).invert(),Ju.copy(t.ray).applyMatrix4(w0),!(this.boundingBox!==null&&Ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ju)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;M0.fromBufferAttribute(s.attributes.skinIndex,t),b0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ka.copy(e),e.set(0,0,0,0)):(Ka.set(...e,1),e.set(0,0,0)),Ka.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=b0.getComponent(r);if(a!==0){let o=M0.getComponent(r);S0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(qg.copy(Ka).applyMatrix4(S0),a)}}return e.isVector4&&(e.w=Ka.w),e.applyMatrix4(this.bindMatrixInverse)}},oa=class extends on{static{h(this,"Bone")}constructor(){super(),this.isBone=!0,this.type="Bone"}},la=class extends On{static{h(this,"DataTexture")}constructor(t=null,e=1,n=1,s,r,a,o,l,c=yn,u=yn,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},T0=new Ot,Yg=new Ot,mo=class i{static{h(this,"Skeleton")}constructor(t=[],e=[]){this.uuid=Ni(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Yg;T0.multiplyMatrices(o,e[r]),T0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new la(e,t,t,ti,jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(qt("Skeleton: No bone found with UUID:",r),a=new oa),this.bones.push(a),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},go=class extends ne{static{h(this,"InstancedBufferAttribute")}constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new Ot,A0=new Ot,Jl=[],E0=new yi,Zg=new Ot,Qa=new Ht,ja=new ai,Ns=class extends Ht{static{h(this,"InstancedMesh")}constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new go(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),E0.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(E0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),ja.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(ja)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(n),t.ray.intersectsSphere(ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),A0.multiplyMatrices(n,Kr),Qa.matrixWorld=A0,Qa.raycast(t,Jl);for(let a=0,o=Jl.length;a<o;a++){let l=Jl[a];l.instanceId=r,l.object=this,e.push(l)}Jl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(s*this.count),s,this.count,ih,jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ku=new U,$g=new U,Jg=new oe,Li=class{static{h(this,"Plane")}constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ku.subVectors(n,e).cross($g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ku),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jg.getNormalMatrix(t),s=this.coplanarPoint(Ku).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new ai,Kg=new nt(.5,.5),Kl=new U,ca=class{static{h(this,"Frustum")}constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],x=r[8],_=r[9],g=r[10],m=r[11],y=r[12],b=r[13],w=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,m-x,S-y).normalize(),s[1].setComponents(c+a,p+u,m+x,S+y).normalize(),s[2].setComponents(c+o,p+f,m+_,S+b).normalize(),s[3].setComponents(c-o,p-f,m-_,S-b).normalize(),n)s[4].setComponents(l,d,g,w).normalize(),s[5].setComponents(c-l,p-d,m-g,S-w).normalize();else if(s[4].setComponents(c-l,p-d,m-g,S-w).normalize(),e===vi)s[5].setComponents(c+l,p+d,m+g,S+w).normalize();else if(e===na)s[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=Kg.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Kl.x=s.normal.x>0?t.max.x:t.min.x,Kl.y=s.normal.y>0?t.max.y:t.min.y,Kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ha=class extends oi{static{h(this,"LineBasicMaterial")}constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tc=new U,Ac=new U,C0=new Ot,to=new xr,Ql=new ai,Qu=new U,R0=new U,Ec=class extends on{static{h(this,"Line")}constructor(t=new he,e=new ha){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tc.fromBufferAttribute(e,s-1),Ac.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tc.distanceTo(Ac);t.setAttribute("lineDistance",new Zt(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;C0.copy(s).invert(),to.copy(t.ray).applyMatrix4(C0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=p,g=x-1;_<g;_+=c){let m=u.getX(_),y=u.getX(_+1),b=jl(this,t,to,l,m,y,_);b&&e.push(b)}if(this.isLineLoop){let _=u.getX(x-1),g=u.getX(p),m=jl(this,t,to,l,_,g,x-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let _=p,g=x-1;_<g;_+=c){let m=jl(this,t,to,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=jl(this,t,to,l,x-1,p,x-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Tc.fromBufferAttribute(o,s),Ac.fromBufferAttribute(o,r),e.distanceSqToSegment(Tc,Ac,Qu,R0)>n)return;Qu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qu);if(!(c<t.near||c>t.far))return{distance:c,point:R0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}h(jl,"checkIntersection");var P0=new U,I0=new U,xo=class extends Ec{static{h(this,"LineSegments")}constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)P0.fromBufferAttribute(e,s),I0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+P0.distanceTo(I0);t.setAttribute("lineDistance",new Zt(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cc=class extends oi{static{h(this,"PointsMaterial")}constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},L0=new Ot,hf=new xr,tc=new ai,ec=new U,_r=class extends on{static{h(this,"Points")}constructor(t=new he,e=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;L0.copy(s).invert(),hf.copy(t.ray).applyMatrix4(L0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,_=p;x<_;x++){let g=c.getX(x);ec.fromBufferAttribute(f,g),D0(ec,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,_=p;x<_;x++)ec.fromBufferAttribute(f,x),D0(ec,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function D0(i,t,e,n,s,r,a){let o=hf.distanceSqToPoint(i);if(o<e){let l=new U;hf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}h(D0,"testPoint");var _o=class extends On{static{h(this,"CubeTexture")}constructor(t=[],e=Xs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$e=class extends On{static{h(this,"CanvasTexture")}constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends On{static{h(this,"DepthTexture")}constructor(t,e,n=wi,s,r,a,o=yn,l=yn,c,u=Fi,f=1){if(u!==Fi&&u!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rc=class extends cs{static{h(this,"CubeDepthTexture")}constructor(t,e=wi,n=Xs,s,r,a=yn,o=yn,l,c=Fi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vo=class extends On{static{h(this,"ExternalTexture")}constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class i extends he{static{h(this,"BoxGeometry")}constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function x(_,g,m,y,b,w,S,M,R,v,E){let I=w/R,L=S/v,F=w/2,q=S/2,X=M/2,B=R+1,V=v+1,H=0,ct=0,ht=new U;for(let bt=0;bt<V;bt++){let Pt=bt*L-q;for(let Bt=0;Bt<B;Bt++){let fe=Bt*I-F;ht[_]=fe*y,ht[g]=Pt*b,ht[m]=X,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[g]=0,ht[m]=M>0?1:-1,u.push(ht.x,ht.y,ht.z),f.push(Bt/R),f.push(1-bt/v),H+=1}}for(let bt=0;bt<v;bt++)for(let Pt=0;Pt<R;Pt++){let Bt=d+Pt+B*bt,fe=d+Pt+B*(bt+1),Se=d+(Pt+1)+B*(bt+1),se=d+(Pt+1)+B*bt;l.push(Bt,fe,se),l.push(fe,Se,se),ct+=6}o.addGroup(p,ct,E),p+=ct,d+=H}h(x,"buildPlane")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fs=class i extends he{static{h(this,"CircleGeometry")}constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ln=class i extends he{static{h(this,"CylinderGeometry")}constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],x=0,_=[],g=n/2,m=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function y(){let w=new U,S=new U,M=0,R=(e-t)/n;for(let v=0;v<=r;v++){let E=[],I=v/r,L=I*(e-t)+t;for(let F=0;F<=s;F++){let q=F/s,X=q*l+o,B=Math.sin(X),V=Math.cos(X);S.x=L*B,S.y=-I*n+g,S.z=L*V,f.push(S.x,S.y,S.z),w.set(B,R,V).normalize(),d.push(w.x,w.y,w.z),p.push(q,1-I),E.push(x++)}_.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let I=_[E][v],L=_[E+1][v],F=_[E+1][v+1],q=_[E][v+1];(t>0||E!==0)&&(u.push(I,L,q),M+=3),(e>0||E!==r-1)&&(u.push(L,F,q),M+=3)}c.addGroup(m,M,0),m+=M}h(y,"generateTorso");function b(w){let S=x,M=new nt,R=new U,v=0,E=w===!0?t:e,I=w===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),x++;let L=x;for(let F=0;F<=s;F++){let X=F/s*l+o,B=Math.cos(X),V=Math.sin(X);R.x=E*V,R.y=g*I,R.z=E*B,f.push(R.x,R.y,R.z),d.push(0,I,0),M.x=B*.5+.5,M.y=V*.5*I+.5,p.push(M.x,M.y),x++}for(let F=0;F<s;F++){let q=S+F,X=L+F;w===!0?u.push(X,X+1,q):u.push(X+1,X,q),v+=3}c.addGroup(m,v,w===!0?1:2),m+=v}h(b,"generateCap")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ci=class i extends ln{static{h(this,"ConeGeometry")}constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yo=class i extends he{static{h(this,"PolyhedronGeometry")}constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new U,w=new U,S=new U;for(let M=0;M<e.length;M+=3)p(e[M+0],b),p(e[M+1],w),p(e[M+2],S),l(b,w,S,y)}h(o,"subdivide");function l(y,b,w,S){let M=S+1,R=[];for(let v=0;v<=M;v++){R[v]=[];let E=y.clone().lerp(w,v/M),I=b.clone().lerp(w,v/M),L=M-v;for(let F=0;F<=L;F++)F===0&&v===M?R[v][F]=E:R[v][F]=E.clone().lerp(I,F/L)}for(let v=0;v<M;v++)for(let E=0;E<2*(M-v)-1;E++){let I=Math.floor(E/2);E%2===0?(d(R[v][I+1]),d(R[v+1][I]),d(R[v][I])):(d(R[v][I+1]),d(R[v+1][I+1]),d(R[v+1][I]))}}h(l,"subdivideFace");function c(y){let b=new U;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(y),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}h(c,"applyRadius");function u(){let y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let w=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(w,1-S)}x(),f()}h(u,"generateUVs");function f(){for(let y=0;y<a.length;y+=6){let b=a[y+0],w=a[y+2],S=a[y+4],M=Math.max(b,w,S),R=Math.min(b,w,S);M>.9&&R<.1&&(b<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}h(f,"correctSeam");function d(y){r.push(y.x,y.y,y.z)}h(d,"pushVertex");function p(y,b){let w=y*3;b.x=t[w+0],b.y=t[w+1],b.z=t[w+2]}h(p,"getVertexByIndex");function x(){let y=new U,b=new U,w=new U,S=new U,M=new nt,R=new nt,v=new nt;for(let E=0,I=0;E<r.length;E+=9,I+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),w.set(r[E+6],r[E+7],r[E+8]),M.set(a[I+0],a[I+1]),R.set(a[I+2],a[I+3]),v.set(a[I+4],a[I+5]),S.copy(y).add(b).add(w).divideScalar(3);let L=g(S);_(M,I+0,y,L),_(R,I+2,b,L),_(v,I+4,w,L)}}h(x,"correctUVs");function _(y,b,w,S){S<0&&y.x===1&&(a[b]=y.x-1),w.x===0&&w.z===0&&(a[b]=S/2/Math.PI+.5)}h(_,"correctUV");function g(y){return Math.atan2(y.z,-y.x)}h(g,"azimuth");function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}h(m,"inclination")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Mo=class i extends yo{static{h(this,"DodecahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Jn=class{static{h(this,"Curve")}constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Ot;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ve(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ve(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ua=class extends Jn{static{h(this,"EllipseCurve")}constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends ua{static{h(this,"ArcCurve")}constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return h(s,"init"),{initCatmullRom:h(function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},"initCatmullRom"),initNonuniformCatmullRom:h(function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,s(a,o,d,p)},"initNonuniformCatmullRom"),calc:h(function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o},"calc")}}h(Rf,"CubicPoly");var U0=new U,N0=new U,ju=new Rf,tf=new Rf,ef=new Rf,bi=class extends Jn{static{h(this,"CatmullRomCurve3")}constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(N0.subVectors(s[0],s[1]).add(s[0]),c=N0);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(U0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=U0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),ju.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,_,g),tf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,_,g),ef.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,_,g)}else this.curveType==="catmullrom"&&(ju.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),tf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),ef.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(ju.calc(l),tf.calc(l),ef.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function F0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}h(F0,"CatmullRom");function Qg(i,t){let e=1-i;return e*e*t}h(Qg,"QuadraticBezierP0");function jg(i,t){return 2*(1-i)*i*t}h(jg,"QuadraticBezierP1");function t1(i,t){return i*i*t}h(t1,"QuadraticBezierP2");function no(i,t,e,n){return Qg(i,t)+jg(i,e)+t1(i,n)}h(no,"QuadraticBezier");function e1(i,t){let e=1-i;return e*e*e*t}h(e1,"CubicBezierP0");function n1(i,t){let e=1-i;return 3*e*e*i*t}h(n1,"CubicBezierP1");function i1(i,t){return 3*(1-i)*i*i*t}h(i1,"CubicBezierP2");function s1(i,t){return i*i*i*t}h(s1,"CubicBezierP3");function io(i,t,e,n,s){return e1(i,t)+n1(i,e)+i1(i,n)+s1(i,s)}h(io,"CubicBezier");var bo=class extends Jn{static{h(this,"CubicBezierCurve")}constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends Jn{static{h(this,"CubicBezierCurve3")}constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(io(t,s.x,r.x,a.x,o.x),io(t,s.y,r.y,a.y,o.y),io(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},So=class extends Jn{static{h(this,"LineCurve")}constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends Jn{static{h(this,"LineCurve3")}constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends Jn{static{h(this,"QuadraticBezierCurve")}constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Jn{static{h(this,"QuadraticBezierCurve3")}constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y),no(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Jn{static{h(this,"SplineCurve")}constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(F0(o,l.x,c.x,u.x,f.x),F0(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Dc=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:bi,CubicBezierCurve:bo,CubicBezierCurve3:Ic,EllipseCurve:ua,LineCurve:So,LineCurve3:Lc,QuadraticBezierCurve:wo,QuadraticBezierCurve3:To,SplineCurve:Ao}),Uc=class extends Jn{static{h(this,"CurvePath")}constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dc[s.type]().fromJSON(s))}return this}},hs=class extends Uc{static{h(this,"Path")}constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new So(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wo(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new bo(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ua(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},us=class extends hs{static{h(this,"Shape")}constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new hs().fromJSON(s))}return this}};function r1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=h1(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let d=e;d<s;d+=e){let p=i[d],x=i[d+1];p<o&&(o=p),x<l&&(l=x),p>u&&(u=p),x>f&&(f=x)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Eo(r,a,e,o,l,c,0),a}h(r1,"earcut");function Pp(i,t,e,n,s){let r;if(s===M1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=B0(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=B0(a/n|0,i[a],i[a+1],r);return r&&fa(r,r.next)&&(Ro(r),r=r.next),r}h(Pp,"linkedList");function vr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fa(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}h(vr,"filterPoints");function Eo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&m1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?o1(i,n,s,r):a1(i)){t.push(l.i,i.i,c.i),Ro(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=l1(vr(i),t),Eo(i,t,e,n,s,r,2)):a===2&&c1(i,t,e,n,s,r):Eo(vr(i),t,e,n,s,r,1);break}}}h(Eo,"earcutLinked");function a1(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=p&&eo(s,o,r,l,a,c,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}h(a1,"isEar");function o1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,p=Math.min(o,l,c),x=Math.min(u,f,d),_=Math.max(o,l,c),g=Math.max(u,f,d),m=uf(p,x,t,e,n),y=uf(_,g,t,e,n),b=i.prevZ,w=i.nextZ;for(;b&&b.z>=m&&w&&w.z<=y;){if(b.x>=p&&b.x<=_&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&eo(o,u,l,f,c,d,b.x,b.y)&&Ye(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=p&&w.x<=_&&w.y>=x&&w.y<=g&&w!==s&&w!==a&&eo(o,u,l,f,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=m;){if(b.x>=p&&b.x<=_&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&eo(o,u,l,f,c,d,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=y;){if(w.x>=p&&w.x<=_&&w.y>=x&&w.y<=g&&w!==s&&w!==a&&eo(o,u,l,f,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}h(o1,"isEarHashed");function l1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fa(n,s)&&Lp(n,e,e.next,s)&&Co(n,s)&&Co(s,n)&&(t.push(n.i,e.i,s.i),Ro(e),Ro(e.next),e=i=s),e=e.next}while(e!==i);return vr(e)}h(l1,"cureLocalIntersections");function c1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_1(a,o)){let l=Dp(a,o);a=vr(a,a.next),l=vr(l,l.next),Eo(a,t,e,n,s,r,0),Eo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}h(c1,"splitEarcut");function h1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(x1(c))}s.sort(u1);for(let r=0;r<s.length;r++)e=f1(s[r],e);return e}h(h1,"eliminateHoles");function u1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}h(u1,"compareXYSlope");function f1(i,t){let e=d1(i,t);if(!e)return t;let n=Dp(e,i);return vr(n,n.next),vr(e,e.next)}h(f1,"eliminateHole");function d1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(fa(i,e))return e;do{if(fa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Co(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&p1(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}h(d1,"findHoleBridge");function p1(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}h(p1,"sectorContainsSector");function m1(i,t,e,n){let s=i;do s.z===0&&(s.z=uf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,g1(s)}h(m1,"indexCurve");function g1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}h(g1,"sortLinked");function uf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}h(uf,"zOrder");function x1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}h(x1,"getLeftmost");function Ip(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}h(Ip,"pointInTriangle");function eo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ip(i,t,e,n,s,r,a,o)}h(eo,"pointInTriangleExceptFirst");function _1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!v1(i,t)&&(Co(i,t)&&Co(t,i)&&y1(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||fa(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}h(_1,"isValidDiagonal");function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}h(Ye,"area");function fa(i,t){return i.x===t.x&&i.y===t.y}h(fa,"equals");function Lp(i,t,e,n){let s=ic(Ye(i,t,e)),r=ic(Ye(i,t,n)),a=ic(Ye(e,n,i)),o=ic(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&nc(i,e,t)||r===0&&nc(i,n,t)||a===0&&nc(e,i,n)||o===0&&nc(e,t,n))}h(Lp,"intersects");function nc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}h(nc,"onSegment");function ic(i){return i>0?1:i<0?-1:0}h(ic,"sign");function v1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}h(v1,"intersectsPolygon");function Co(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}h(Co,"locallyInside");function y1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}h(y1,"middleInside");function Dp(i,t){let e=ff(i.i,i.x,i.y),n=ff(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}h(Dp,"splitPolygon");function B0(i,t,e,n){let s=ff(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}h(B0,"insertNode");function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}h(Ro,"removeNode");function ff(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}h(ff,"createNode");function M1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}h(M1,"signedArea");var df=class{static{h(this,"Earcut")}static triangulate(t,e,n=2){return r1(t,e,n)}},fr=class i{static{h(this,"ShapeUtils")}static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];O0(t),z0(n,t);let a=t.length;e.forEach(O0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,z0(n,e[l]);let o=df.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function O0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}h(O0,"removeDupEndPts");function z0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}h(z0,"addContour");var Bs=class i extends he{static{h(this,"ExtrudeGeometry")}constructor(t=new us([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:b1,b,w=!1,S,M,R,v;if(m){b=m.getSpacedPoints(u),w=!0,d=!1;let it=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(u,it),M=new U,R=new U,v=new U}d||(g=0,p=0,x=0,_=0);let E=o.extractPoints(c),I=E.shape,L=E.holes;if(!fr.isClockWise(I)){I=I.reverse();for(let it=0,ut=L.length;it<ut;it++){let st=L[it];fr.isClockWise(st)&&(L[it]=st.reverse())}}function q(it){let st=10000000000000001e-36,At=it[0];for(let Mt=1;Mt<=it.length;Mt++){let te=Mt%it.length,N=it[te],re=N.x-At.x,zt=N.y-At.y,ee=re*re+zt*zt,ft=Math.max(Math.abs(N.x),Math.abs(N.y),Math.abs(At.x),Math.abs(At.y)),Re=st*ft*ft;if(ee<=Re){it.splice(te,1),Mt--;continue}At=N}}h(q,"mergeOverlappingPoints"),q(I),L.forEach(q);let X=L.length,B=I;for(let it=0;it<X;it++){let ut=L[it];I=I.concat(ut)}function V(it,ut,st){return ut||$t("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ut,st)}h(V,"scalePt2");let H=I.length;function ct(it,ut,st){let At,Mt,te,N=it.x-ut.x,re=it.y-ut.y,zt=st.x-it.x,ee=st.y-it.y,ft=N*N+re*re,Re=N*ee-re*zt;if(Math.abs(Re)>Number.EPSILON){let P=Math.sqrt(ft),T=Math.sqrt(zt*zt+ee*ee),G=ut.x-re/P,j=ut.y+N/P,rt=st.x-ee/T,dt=st.y+zt/T,xt=((rt-G)*ee-(dt-j)*zt)/(N*ee-re*zt);At=G+N*xt-it.x,Mt=j+re*xt-it.y;let J=At*At+Mt*Mt;if(J<=2)return new nt(At,Mt);te=Math.sqrt(J/2)}else{let P=!1;N>Number.EPSILON?zt>Number.EPSILON&&(P=!0):N<-Number.EPSILON?zt<-Number.EPSILON&&(P=!0):Math.sign(re)===Math.sign(ee)&&(P=!0),P?(At=-re,Mt=N,te=Math.sqrt(ft)):(At=N,Mt=re,te=Math.sqrt(ft/2))}return new nt(At/te,Mt/te)}h(ct,"getBevelVec");let ht=[];for(let it=0,ut=B.length,st=ut-1,At=it+1;it<ut;it++,st++,At++)st===ut&&(st=0),At===ut&&(At=0),ht[it]=ct(B[it],B[st],B[At]);let bt=[],Pt,Bt=ht.concat();for(let it=0,ut=X;it<ut;it++){let st=L[it];Pt=[];for(let At=0,Mt=st.length,te=Mt-1,N=At+1;At<Mt;At++,te++,N++)te===Mt&&(te=0),N===Mt&&(N=0),Pt[At]=ct(st[At],st[te],st[N]);bt.push(Pt),Bt=Bt.concat(Pt)}let fe;if(g===0)fe=fr.triangulateShape(B,L);else{let it=[],ut=[];for(let st=0;st<g;st++){let At=st/g,Mt=p*Math.cos(At*Math.PI/2),te=x*Math.sin(At*Math.PI/2)+_;for(let N=0,re=B.length;N<re;N++){let zt=V(B[N],ht[N],te);Vt(zt.x,zt.y,-Mt),At===0&&it.push(zt)}for(let N=0,re=X;N<re;N++){let zt=L[N];Pt=bt[N];let ee=[];for(let ft=0,Re=zt.length;ft<Re;ft++){let P=V(zt[ft],Pt[ft],te);Vt(P.x,P.y,-Mt),At===0&&ee.push(P)}At===0&&ut.push(ee)}}fe=fr.triangulateShape(it,ut)}let Se=fe.length,se=x+_;for(let it=0;it<H;it++){let ut=d?V(I[it],Bt[it],se):I[it];w?(R.copy(S.normals[0]).multiplyScalar(ut.x),M.copy(S.binormals[0]).multiplyScalar(ut.y),v.copy(b[0]).add(R).add(M),Vt(v.x,v.y,v.z)):Vt(ut.x,ut.y,0)}for(let it=1;it<=u;it++)for(let ut=0;ut<H;ut++){let st=d?V(I[ut],Bt[ut],se):I[ut];w?(R.copy(S.normals[it]).multiplyScalar(st.x),M.copy(S.binormals[it]).multiplyScalar(st.y),v.copy(b[it]).add(R).add(M),Vt(v.x,v.y,v.z)):Vt(st.x,st.y,f/u*it)}for(let it=g-1;it>=0;it--){let ut=it/g,st=p*Math.cos(ut*Math.PI/2),At=x*Math.sin(ut*Math.PI/2)+_;for(let Mt=0,te=B.length;Mt<te;Mt++){let N=V(B[Mt],ht[Mt],At);Vt(N.x,N.y,f+st)}for(let Mt=0,te=L.length;Mt<te;Mt++){let N=L[Mt];Pt=bt[Mt];for(let re=0,zt=N.length;re<zt;re++){let ee=V(N[re],Pt[re],At);w?Vt(ee.x,ee.y+b[u-1].y,b[u-1].x+st):Vt(ee.x,ee.y,f+st)}}}et(),wt();function et(){let it=s.length/3;if(d){let ut=0,st=H*ut;for(let At=0;At<Se;At++){let Mt=fe[At];Qt(Mt[2]+st,Mt[1]+st,Mt[0]+st)}ut=u+g*2,st=H*ut;for(let At=0;At<Se;At++){let Mt=fe[At];Qt(Mt[0]+st,Mt[1]+st,Mt[2]+st)}}else{for(let ut=0;ut<Se;ut++){let st=fe[ut];Qt(st[2],st[1],st[0])}for(let ut=0;ut<Se;ut++){let st=fe[ut];Qt(st[0]+H*u,st[1]+H*u,st[2]+H*u)}}n.addGroup(it,s.length/3-it,0)}h(et,"buildLidFaces");function wt(){let it=s.length/3,ut=0;pt(B,ut),ut+=B.length;for(let st=0,At=L.length;st<At;st++){let Mt=L[st];pt(Mt,ut),ut+=Mt.length}n.addGroup(it,s.length/3-it,1)}h(wt,"buildSideFaces");function pt(it,ut){let st=it.length;for(;--st>=0;){let At=st,Mt=st-1;Mt<0&&(Mt=it.length-1);for(let te=0,N=u+g*2;te<N;te++){let re=H*te,zt=H*(te+1),ee=ut+At+re,ft=ut+Mt+re,Re=ut+Mt+zt,P=ut+At+zt;Jt(ee,ft,Re,P)}}}h(pt,"sidewalls");function Vt(it,ut,st){l.push(it),l.push(ut),l.push(st)}h(Vt,"v");function Qt(it,ut,st){we(it),we(ut),we(st);let At=s.length/3,Mt=y.generateTopUV(n,s,At-3,At-2,At-1);jt(Mt[0]),jt(Mt[1]),jt(Mt[2])}h(Qt,"f3");function Jt(it,ut,st,At){we(it),we(ut),we(At),we(ut),we(st),we(At);let Mt=s.length/3,te=y.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);jt(te[0]),jt(te[1]),jt(te[3]),jt(te[1]),jt(te[2]),jt(te[3])}h(Jt,"f4");function we(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}h(we,"addVertex");function jt(it){r.push(it.x),r.push(it.y)}h(jt,"addUV")}h(a,"addShape")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return S1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dc[s.type]().fromJSON(s)),new i(n,t.options)}},b1={generateTopUV:h(function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,u)]},"generateTopUV"),generateSideWallUV:h(function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-f),new nt(d,1-x),new nt(_,1-m)]:[new nt(o,1-l),new nt(u,1-f),new nt(p,1-x),new nt(g,1-m)]},"generateSideWallUV")};function S1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}h(S1,"toJSON$1");var Os=class i extends yo{static{h(this,"IcosahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Po=class i extends he{static{h(this,"LatheGeometry")}constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new U,d=new nt,p=new U,x=new U,_=new U,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(x)}for(let y=0;y<=e;y++){let b=n+y*u*s,w=Math.sin(b),S=Math.cos(b);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*w,f.y=t[M].y,f.z=t[M].x*S,a.push(f.x,f.y,f.z),d.x=y/e,d.y=M/(t.length-1),o.push(d.x,d.y);let R=l[3*M+0]*w,v=l[3*M+1],E=l[3*M+0]*S;c.push(R,v,E)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let w=b+y*t.length,S=w,M=w+t.length,R=w+t.length+1,v=w+1;r.push(S,M,v),r.push(R,v,M)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var cn=class i extends he{static{h(this,"PlaneGeometry")}constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,p=[],x=[],_=[],g=[];for(let m=0;m<u;m++){let y=m*d-a;for(let b=0;b<c;b++){let w=b*f-r;x.push(w,-y,0),_.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let b=y+c*m,w=y+c*(m+1),S=y+1+c*(m+1),M=y+1+c*m;p.push(b,w,M),p.push(w,S,M)}this.setIndex(p),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zs=class i extends he{static{h(this,"RingGeometry")}constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,p=new U,x=new nt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let y=m+g,b=y,w=y+n+1,S=y+n+2,M=y+1;o.push(b,w,M),o.push(w,S,M)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Kn=class i extends he{static{h(this,"SphereGeometry")}constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new U,d=new U,p=[],x=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],b=m/n,w=0;m===0&&a===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let S=0;S<=e;S++){let M=S/e;f.x=-t*Math.cos(s+M*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+M*r)*Math.sin(a+b*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(M+w,1-b),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let b=u[m][y+1],w=u[m][y],S=u[m+1][y],M=u[m+1][y+1];(m!==0||a>0)&&p.push(b,w,M),(m!==n-1||l<Math.PI)&&p.push(w,S,M)}this.setIndex(p),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ks=class i extends he{static{h(this,"TorusGeometry")}constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new U,p=new U,x=new U;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),x.subVectors(p,d).normalize(),u.push(x.x,x.y,x.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,w=(s+1)*_+g;l.push(m,y,w),l.push(y,b,w)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fs=class i extends he{static{h(this,"TubeGeometry")}constructor(t=new To(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new nt,u=new U,f=[],d=[],p=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function _(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),y(),m()}h(_,"generateBufferData");function g(b){u=t.getPointAt(b/e,u);let w=a.normals[b],S=a.binormals[b];for(let M=0;M<=s;M++){let R=M/s*Math.PI*2,v=Math.sin(R),E=-Math.cos(R);l.x=E*w.x+v*S.x,l.y=E*w.y+v*S.y,l.z=E*w.z+v*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}h(g,"generateSegment");function m(){for(let b=1;b<=e;b++)for(let w=1;w<=s;w++){let S=(s+1)*(b-1)+(w-1),M=(s+1)*b+(w-1),R=(s+1)*b+w,v=(s+1)*(b-1)+w;x.push(S,M,v),x.push(M,R,v)}}h(m,"generateIndices");function y(){for(let b=0;b<=e;b++)for(let w=0;w<=s;w++)c.x=b/e,c.y=w/s,p.push(c.x,c.y)}h(y,"generateUVs")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Dc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(k0(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(k0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}h(Tr,"cloneUniforms");function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let s in n)t[s]=n[s]}return t}h(Ln,"mergeUniforms");function k0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}h(k0,"isThreeObject");function w1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}h(w1,"cloneUniformsGroups");function Pf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}h(Pf,"getUnlitUniformColorSpace");var ps={clone:Tr,merge:Ln},T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends oi{static{h(this,"ShaderMaterial")}constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=w1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},da=class extends Ce{static{h(this,"RawShaderMaterial")}constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends oi{static{h(this,"MeshStandardMaterial")}constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Io=class extends oi{static{h(this,"MeshPhongMaterial")}constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new at(16777215),this.specular=new at(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Jc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nc=class extends oi{static{h(this,"MeshDepthMaterial")}constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fc=class extends oi{static{h(this,"MeshDistanceMaterial")}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}h(sc,"convertArray");var Vs=class{static{h(this,"Interpolant")}constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends Vs{static{h(this,"CubicInterpolant")}constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case of:r=t,o=2*e-n;break;case lf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case of:a=t,l=2*n-e;break;case lf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),_=x*x,g=_*x,m=-d*g+2*d*_-d*x,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*x+1,b=(-1-p)*g+(1.5+p)*_+.5*x,w=p*g-p*_;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+y*a[c+S]+b*a[l+S]+w*a[f+S];return r}},Oc=class extends Vs{static{h(this,"LinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},zc=class extends Vs{static{h(this,"DiscreteInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kc=class extends Vs{static{h(this,"BezierInterpolant")}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.settings||this.DefaultSettings_,f=u.inTangents,d=u.outTangents;if(!f||!d){let _=(n-e)/(s-e),g=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*_;return r}let p=o*2,x=t-1;for(let _=0;_!==o;++_){let g=a[c+_],m=a[l+_],y=x*p+_*2,b=d[y],w=d[y+1],S=t*p+_*2,M=f[S],R=f[S+1],v=(n-e)/(s-e),E,I,L,F,q;for(let X=0;X<8;X++){E=v*v,I=E*v,L=1-v,F=L*L,q=F*L;let V=q*e+3*F*v*b+3*L*E*M+I*s-n;if(Math.abs(V)<1e-10)break;let H=3*F*(b-e)+6*L*v*(M-b)+3*E*(s-M);if(Math.abs(H)<1e-10)break;v=v-V/H,v=Math.max(0,Math.min(1,v))}r[_]=q*g+3*F*v*w+3*L*E*R+I*m}return r}},Qn=class{static{h(this,"KeyframeTrack")}constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sc(e,this.TimeBufferType),this.values=sc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sc(t.times,Array),values:sc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case _c:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case rf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return rf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[d+x]||_!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=_c;var Gs=class extends Qn{static{h(this,"BooleanKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=so;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Qn{static{h(this,"ColorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};Vc.prototype.ValueTypeName="color";var Gc=class extends Qn{static{h(this,"NumberKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};Gc.prototype.ValueTypeName="number";var Hc=class extends Vs{static{h(this,"QuaternionLinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lo=class extends Qn{static{h(this,"QuaternionKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Qn{static{h(this,"StringKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=so;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Qn{static{h(this,"VectorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};Wc.prototype.ValueTypeName="vector";var Xc=class{static{h(this,"LoadingManager")}constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Up=new Xc,qc=class{static{h(this,"Loader")}constructor(t){this.manager=t!==void 0?t:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends on{static{h(this,"Light")}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new at(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Do=class extends pa{static{h(this,"HemisphereLight")}constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nf=new Ot,V0=new U,G0=new U,Yc=class{static{h(this,"LightShadow")}constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;V0.setFromMatrixPosition(t.matrixWorld),e.position.copy(V0),G0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(G0),e.updateMatrixWorld(),nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nf,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===na||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rc=new U,ac=new an,Ii=new U,Uo=class extends on{static{h(this,"Camera")}constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rc,ac,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(rc,ac,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new U,H0=new nt,W0=new nt,wn=class extends Uo{static{h(this,"PerspectiveCamera")}constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,H0,W0),e.subVectors(W0,H0)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Au*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pf=class extends Yc{static{h(this,"PointLightShadow")}constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},yr=class extends pa{static{h(this,"PointLight")}constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ws=class extends Uo{static{h(this,"OrthographicCamera")}constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mf=class extends Yc{static{h(this,"DirectionalLightShadow")}constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends pa{static{h(this,"DirectionalLight")}constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new mf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qr=-90,jr=1,Zc=class extends on{static{h(this,"CubeCamera")}constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Qr,jr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Qr,jr,t,e);r.layers=this.layers,this.add(r);let a=new wn(Qr,jr,t,e);a.layers=this.layers,this.add(a);let o=new wn(Qr,jr,t,e);o.layers=this.layers,this.add(o);let l=new wn(Qr,jr,t,e);l.layers=this.layers,this.add(l);let c=new wn(Qr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},$c=class extends wn{static{h(this,"ArrayCamera")}constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},No=class{static{h(this,"Timer")}constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=E1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function E1(){this._document.hidden===!1&&this.reset()}h(E1,"handleVisibilityChange");var If="\\[\\]\\.:\\/",C1=new RegExp("["+If+"]","g"),Lf="[^"+If+"]",R1="[^"+If.replace("\\.","")+"]",P1=/((?:WC+[\/:])*)/.source.replace("WC",Lf),I1=/(WCOD+)?/.source.replace("WCOD",R1),L1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),D1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),U1=new RegExp("^"+P1+I1+L1+D1+"$"),N1=["material","materials","bones","map"],gf=class{static{h(this,"Composite")}constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{static{h(this,"PropertyBinding")}constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C1,"")}static parseTrackName(t){let e=U1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);N1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=h(function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},"searchNodeSubtree"),s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=gf;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var xf=class i{static{h(this,"Matrix2")}static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Df(i,t,e,n){let s=F1(n);switch(e){case Af:return i*t;case ih:return i*t/s.components*s.byteLength;case sh:return i*t/s.components*s.byteLength;case Ys:return i*t*2/s.components*s.byteLength;case rh:return i*t*2/s.components*s.byteLength;case Ef:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case ah:return i*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:case hh:return Math.max(i,16)*Math.max(t,8)/4;case oh:case ch:return Math.max(i,8)*Math.max(t,8)/2;case uh:case fh:case ph:case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dh:case Zo:case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ih:case Lh:case Dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uh:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $o:case Fh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}h(Df,"getByteLength");function F1(i){switch(i){case Hn:case bf:return{byteLength:1,components:1};case ga:case Sf:case Mn:return{byteLength:2,components:1};case eh:case nh:return{byteLength:2,components:4};case wi:case th:case jn:return{byteLength:4,components:1};case wf:case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}h(F1,"getTextureTypeByteLength");typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function im(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return h(s,"onAnimationFrame"),{start:h(function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},"start"),stop:h(function(){i!==null&&i.cancelAnimationFrame(n),t=!1},"stop"),setAnimationLoop:h(function(r){e=r},"setAnimationLoop"),setContext:h(function(r){i=r},"setContext")}}h(im,"WebGLAnimation");function O1(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}h(e,"createBuffer");function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<f.length;p++){let x=f[d],_=f[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let _=f[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}h(n,"updateBuffer");function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}h(s,"get");function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}h(r,"remove");function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return h(a,"update"),{get:s,remove:r,update:a}}h(O1,"WebGLAttributes");var z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k1=`#ifdef USE_ALPHAHASH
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
#endif`,V1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X1=`#ifdef USE_AOMAP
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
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
#endif`,Z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hx=`vec3 transformedNormal = objectNormal;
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
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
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
}`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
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
#endif`,Bx=`uniform sampler2D dfgLUT;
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
}`,Ox=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define MATCAP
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
}`,sv=`#define MATCAP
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
}`,rv=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,ov=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,cv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,uv=`#define TOON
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
}`,fv=`#define TOON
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
}`,dv=`uniform float size;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 color;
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
}`,xv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:z1,alphahash_pars_fragment:k1,alphamap_fragment:V1,alphamap_pars_fragment:G1,alphatest_fragment:H1,alphatest_pars_fragment:W1,aomap_fragment:X1,aomap_pars_fragment:q1,batching_pars_vertex:Y1,batching_vertex:Z1,begin_vertex:$1,beginnormal_vertex:J1,bsdfs:K1,iridescence_fragment:Q1,bumpmap_pars_fragment:j1,clipping_planes_fragment:tx,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,cube_uv_reflection_fragment:cx,defaultnormal_vertex:hx,displacementmap_pars_vertex:ux,displacementmap_vertex:fx,emissivemap_fragment:dx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:xx,envmap_common_pars_fragment:_x,envmap_pars_fragment:vx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Ix,envmap_vertex:Mx,fog_vertex:bx,fog_pars_vertex:Sx,fog_fragment:wx,fog_pars_fragment:Tx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Ex,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Rx,lights_pars_begin:Px,lights_toon_fragment:Lx,lights_toon_pars_fragment:Dx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Nx,lights_physical_fragment:Fx,lights_physical_pars_fragment:Bx,lights_fragment_begin:Ox,lights_fragment_maps:zx,lights_fragment_end:kx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:qx,map_pars_fragment:Yx,map_particle_fragment:Zx,map_particle_pars_fragment:$x,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Qx,morphcolor_vertex:jx,morphnormal_vertex:t_,morphtarget_pars_vertex:e_,morphtarget_vertex:n_,normal_fragment_begin:i_,normal_fragment_maps:s_,normal_pars_fragment:r_,normal_pars_vertex:a_,normal_vertex:o_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:f_,opaque_fragment:d_,packing:p_,premultiplied_alpha_fragment:m_,project_vertex:g_,dithering_fragment:x_,dithering_pars_fragment:__,roughnessmap_fragment:v_,roughnessmap_pars_fragment:y_,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:b_,shadowmap_vertex:S_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:E_,skinnormal_vertex:C_,specularmap_fragment:R_,specularmap_pars_fragment:P_,tonemapping_fragment:I_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:N_,uv_pars_vertex:F_,uv_vertex:B_,worldpos_vertex:O_,background_vert:z_,background_frag:k_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:H_,cube_frag:W_,depth_vert:X_,depth_frag:q_,distance_vert:Y_,distance_frag:Z_,equirect_vert:$_,equirect_frag:J_,linedashed_vert:K_,linedashed_frag:Q_,meshbasic_vert:j_,meshbasic_frag:tv,meshlambert_vert:ev,meshlambert_frag:nv,meshmatcap_vert:iv,meshmatcap_frag:sv,meshnormal_vert:rv,meshnormal_frag:av,meshphong_vert:ov,meshphong_frag:lv,meshphysical_vert:cv,meshphysical_frag:hv,meshtoon_vert:uv,meshtoon_frag:fv,points_vert:dv,points_frag:pv,shadow_vert:mv,shadow_frag:gv,sprite_vert:xv,sprite_frag:_v},St={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ki={basic:{uniforms:Ln([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Ln([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Ln([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Ln([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Ln([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new at(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Ln([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Ln([St.points,St.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Ln([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Ln([St.common,St.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Ln([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Ln([St.sprite,St.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Ln([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Ln([St.lights,St.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ki.physical={uniforms:Ln([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var zh={r:0,b:0,g:0},vv=new Ot,sm=new oe;sm.set(-1,0,0,0,1,0,0,0,1);function yv(i,t,e,n,s,r){let a=new at(0),o=s===!0?0:1,l,c,u=null,f=0,d=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let w=y.backgroundBlurriness>0;b=t.get(b,w)}return b}h(p,"getBackground");function x(y){let b=!1,w=p(y);w===null?g(a,o):w&&w.isColor&&(g(w,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}h(x,"render");function _(y,b){let w=p(b);w&&(w.isCubeTexture||w.mapping===Go)?(c===void 0&&(c=new Ht(new Mi(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Tr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:h(function(){return this.uniforms.envMap.value},"get")}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(b.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sm),c.material.toneMapped=_e.getTransfer(w.colorSpace)!==Ee,(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ht(new cn(2,2),new Ce({name:"BackgroundMaterial",uniforms:Tr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:h(function(){return this.uniforms.t2D.value},"get")}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(w.colorSpace)!==Ee,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}h(_,"addToRenderList");function g(y,b){y.getRGB(zh,Pf(i)),e.buffers.color.setClear(zh.r,zh.g,zh.b,b,r)}h(g,"setClear");function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return h(m,"dispose"),{getClearColor:h(function(){return a},"getClearColor"),setClearColor:h(function(y,b=1){a.set(y),o=b,g(a,o)},"setClearColor"),getClearAlpha:h(function(){return o},"getClearAlpha"),setClearAlpha:h(function(y){o=y,g(a,o)},"setClearAlpha"),render:x,addToRenderList:_,dispose:m}}h(yv,"WebGLBackground");function Mv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,F,q,X,B){let V=!1,H=f(L,X,q,F);r!==H&&(r=H,c(r.object)),V=p(L,X,q,B),V&&x(L,X,q,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(L,F,q,X),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}h(o,"setup");function l(){return i.createVertexArray()}h(l,"createVertexArrayObject");function c(L){return i.bindVertexArray(L)}h(c,"bindVertexArrayObject");function u(L){return i.deleteVertexArray(L)}h(u,"deleteVertexArrayObject");function f(L,F,q,X){let B=X.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let H=L.isInstancedMesh===!0?L.id:0,ct=V[H];ct===void 0&&(ct={},V[H]=ct);let ht=ct[q.id];ht===void 0&&(ht={},ct[q.id]=ht);let bt=ht[B];return bt===void 0&&(bt=d(l()),ht[B]=bt),bt}h(f,"getBindingState");function d(L){let F=[],q=[],X=[];for(let B=0;B<e;B++)F[B]=0,q[B]=0,X[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:X,object:L,attributes:{},index:null}}h(d,"createBindingState");function p(L,F,q,X){let B=r.attributes,V=F.attributes,H=0,ct=q.getAttributes();for(let ht in ct)if(ct[ht].location>=0){let Pt=B[ht],Bt=V[ht];if(Bt===void 0&&(ht==="instanceMatrix"&&L.instanceMatrix&&(Bt=L.instanceMatrix),ht==="instanceColor"&&L.instanceColor&&(Bt=L.instanceColor)),Pt===void 0||Pt.attribute!==Bt||Bt&&Pt.data!==Bt.data)return!0;H++}return r.attributesNum!==H||r.index!==X}h(p,"needsUpdate");function x(L,F,q,X){let B={},V=F.attributes,H=0,ct=q.getAttributes();for(let ht in ct)if(ct[ht].location>=0){let Pt=V[ht];Pt===void 0&&(ht==="instanceMatrix"&&L.instanceMatrix&&(Pt=L.instanceMatrix),ht==="instanceColor"&&L.instanceColor&&(Pt=L.instanceColor));let Bt={};Bt.attribute=Pt,Pt&&Pt.data&&(Bt.data=Pt.data),B[ht]=Bt,H++}r.attributes=B,r.attributesNum=H,r.index=X}h(x,"saveCache");function _(){let L=r.newAttributes;for(let F=0,q=L.length;F<q;F++)L[F]=0}h(_,"initAttributes");function g(L){m(L,0)}h(g,"enableAttribute");function m(L,F){let q=r.newAttributes,X=r.enabledAttributes,B=r.attributeDivisors;q[L]=1,X[L]===0&&(i.enableVertexAttribArray(L),X[L]=1),B[L]!==F&&(i.vertexAttribDivisor(L,F),B[L]=F)}h(m,"enableAttributeAndDivisor");function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let q=0,X=F.length;q<X;q++)F[q]!==L[q]&&(i.disableVertexAttribArray(q),F[q]=0)}h(y,"disableUnusedAttributes");function b(L,F,q,X,B,V,H){H===!0?i.vertexAttribIPointer(L,F,q,B,V):i.vertexAttribPointer(L,F,q,X,B,V)}h(b,"vertexAttribPointer");function w(L,F,q,X){_();let B=X.attributes,V=q.getAttributes(),H=F.defaultAttributeValues;for(let ct in V){let ht=V[ct];if(ht.location>=0){let bt=B[ct];if(bt===void 0&&(ct==="instanceMatrix"&&L.instanceMatrix&&(bt=L.instanceMatrix),ct==="instanceColor"&&L.instanceColor&&(bt=L.instanceColor)),bt!==void 0){let Pt=bt.normalized,Bt=bt.itemSize,fe=t.get(bt);if(fe===void 0)continue;let Se=fe.buffer,se=fe.type,et=fe.bytesPerElement,wt=se===i.INT||se===i.UNSIGNED_INT||bt.gpuType===th;if(bt.isInterleavedBufferAttribute){let pt=bt.data,Vt=pt.stride,Qt=bt.offset;if(pt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<ht.locationSize;Jt++)m(ht.location+Jt,pt.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Jt=0;Jt<ht.locationSize;Jt++)g(ht.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let Jt=0;Jt<ht.locationSize;Jt++)b(ht.location+Jt,Bt/ht.locationSize,se,Pt,Vt*et,(Qt+Bt/ht.locationSize*Jt)*et,wt)}else{if(bt.isInstancedBufferAttribute){for(let pt=0;pt<ht.locationSize;pt++)m(ht.location+pt,bt.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let pt=0;pt<ht.locationSize;pt++)g(ht.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let pt=0;pt<ht.locationSize;pt++)b(ht.location+pt,Bt/ht.locationSize,se,Pt,Bt*et,Bt/ht.locationSize*pt*et,wt)}}else if(H!==void 0){let Pt=H[ct];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(ht.location,Pt);break;case 3:i.vertexAttrib3fv(ht.location,Pt);break;case 4:i.vertexAttrib4fv(ht.location,Pt);break;default:i.vertexAttrib1fv(ht.location,Pt)}}}}y()}h(w,"setupVertexAttributes");function S(){E();for(let L in n){let F=n[L];for(let q in F){let X=F[q];for(let B in X){let V=X[B];for(let H in V)u(V[H].object),delete V[H];delete X[B]}}delete n[L]}}h(S,"dispose");function M(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let q in F){let X=F[q];for(let B in X){let V=X[B];for(let H in V)u(V[H].object),delete V[H];delete X[B]}}delete n[L.id]}h(M,"releaseStatesOfGeometry");function R(L){for(let F in n){let q=n[F];for(let X in q){let B=q[X];if(B[L.id]===void 0)continue;let V=B[L.id];for(let H in V)u(V[H].object),delete V[H];delete B[L.id]}}}h(R,"releaseStatesOfProgram");function v(L){for(let F in n){let q=n[F],X=L.isInstancedMesh===!0?L.id:0,B=q[X];if(B!==void 0){for(let V in B){let H=B[V];for(let ct in H)u(H[ct].object),delete H[ct];delete B[V]}delete q[X],Object.keys(q).length===0&&delete n[F]}}}h(v,"releaseStatesOfObject");function E(){I(),a=!0,r!==s&&(r=s,c(r.object))}h(E,"reset");function I(){s.geometry=null,s.program=null,s.wireframe=!1}return h(I,"resetDefaultState"),{setup:o,reset:E,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}h(Mv,"WebGLBindingStates");function bv(i,t,e){let n;function s(l){n=l}h(s,"setMode");function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}h(r,"render");function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}h(a,"renderInstances");function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}h(o,"renderMultiDraw"),this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}h(bv,"WebGLBufferRenderer");function Sv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}h(r,"getMaxAnisotropy");function a(R){return!(R!==ti&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}h(a,"textureFormatReadable");function o(R){let v=R===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==jn&&!v)}h(o,"textureTypeReadable");function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}h(l,"getMaxPrecision");let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:w,maxSamples:S,samples:M}}h(Sv,"WebGLCapabilities");function wv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,b=y*4,w=m.clippingState||null;l.value=w,w=u(x,d,b,p);for(let S=0;S!==b;++S)w[S]=e[S];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}h(c,"resetGlobalState");function u(f,d,p,x){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,w=p;b!==_;++b,w+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}h(u,"projectPlanes")}h(wv,"WebGLClipping");var Zs=4,Np=[.125,.215,.35,.446,.526,.582],Ar=20,Tv=256,Qo=new Ws,Fp=new at,Uf=null,Nf=0,Ff=0,Bf=!1,Av=new U,ya=class{static{h(this,"PMREMGenerator")}constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Av}=r;Uf=this._renderer.getRenderTarget(),Nf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Uf,Nf,Ff),this._renderer.xr.enabled=Bf,t.scissorTest=!1,_a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uf=this._renderer.getRenderTarget(),Nf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Mn,format:ti,colorSpace:ro,depthBuffer:!1},s=Bp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ev(r)),this._blurMaterial=Rv(r,t,e),this._ggxMaterial=Cv(r,t,e)}return s}_compileMaterial(t){let e=new Ht(new he,t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,n,s,r){let l=new wn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Fp),f.toneMapping=Si,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new Mi,new Ze({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,g=_.material,m=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,m=!0):(g.color.copy(Fp),m=!0);for(let b=0;b<6;b++){let w=b%3;w===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):w===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let S=this._cubeSize;_a(s,w*S,b>2?S:0,S,S),f.setRenderTarget(s),m&&f.render(_,l),f.render(t,l)}f.toneMapping=p,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xs||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;_a(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Qo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),d=0+c*1.25,p=f*d,{_lodMax:x}=this,_=this._sizeLods[n],g=3*_*(n>x-Zs?n-x+Zs:0),m=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,_a(r,g,m,3*_,2*_),s.setRenderTarget(r),s.render(o,Qo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,_a(t,g,m,3*_,2*_),s.setRenderTarget(t),s.render(o,Qo)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&$t("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=c;let d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ar-1),_=r/x,g=isFinite(r)?1+Math.floor(u*_):Ar;g>Ar&&qt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ar}`);let m=[],y=0;for(let R=0;R<Ar;++R){let v=R/_,E=Math.exp(-v*v/2);m.push(E),R===0?y+=E:R<g&&(y+=2*E)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-n;let w=this._sizeLods[s],S=3*w*(s>b-Zs?s-b+Zs:0),M=4*(this._cubeSize-w);_a(e,S,M,3*w,2*w),l.setRenderTarget(e),l.render(f,Qo)}};function Ev(i){let t=[],e=[],n=[],s=i,r=i-Zs+1+Np.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Zs?l=Np[a-i+Zs-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,_=3,g=2,m=1,y=new Float32Array(_*x*p),b=new Float32Array(g*x*p),w=new Float32Array(m*x*p);for(let M=0;M<p;M++){let R=M%3*2/3-1,v=M>2?0:-1,E=[R,v,0,R+2/3,v,0,R+2/3,v+1,0,R,v,0,R+2/3,v+1,0,R,v+1,0];y.set(E,_*x*M),b.set(d,g*x*M);let I=[M,M,M,M,M,M];w.set(I,m*x*M)}let S=new he;S.setAttribute("position",new ne(y,_)),S.setAttribute("uv",new ne(b,g)),S.setAttribute("faceIndex",new ne(w,m)),n.push(new Ht(S,null)),s>Zs&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}h(Ev,"_createPlanes");function Bp(i,t,e){let n=new nn(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}h(Bp,"_createRenderTarget");function _a(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}h(_a,"_setViewport");function Cv(i,t,e){return new Ce({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}h(Cv,"_getGGXShader");function Rv(i,t,e){let n=new Float32Array(Ar),s=new U(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}h(Rv,"_getBlurShader");function Op(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}h(Op,"_getEquirectMaterial");function zp(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}h(zp,"_getCubemapMaterial");function Hh(){return`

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
	`}h(Hh,"_getCommonVertexShader");var Vh=class extends nn{static{h(this,"WebGLCubeRenderTarget")}constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:hi});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=pn),new Zc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Pv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}h(s,"get");function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Kc||p===Qc)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new Vh(x.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}h(r,"getCube");function a(d){if(d&&d.isTexture){let p=d.mapping,x=p===Kc||p===Qc,_=p===Xs||p===wr;if(x||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ya(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return x&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new ya(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}h(a,"getPMREM");function o(d,p){return p===Kc?d.mapping=Xs:p===Qc&&(d.mapping=wr),d}h(o,"mapTextureMapping");function l(d){let p=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&p++;return p===x}h(l,"isCubeTextureComplete");function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}h(c,"onCubemapDispose");function u(d){let p=d.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}h(u,"onPMREMDispose");function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return h(f,"dispose"),{get:s,dispose:f}}h(Pv,"WebGLEnvironments");function Iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return h(e,"getExtension"),{has:h(function(n){return e(n)!==null},"has"),init:h(function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},"init"),get:h(function(n){let s=e(n);return s===null&&yc("WebGLRenderer: "+n+" extension not supported."),s},"get")}}h(Iv,"WebGLExtensions");function Lv(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}h(a,"onGeometryDispose");function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}h(o,"get");function l(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}h(l,"update");function c(f){let d=[],p=f.index,x=f.attributes.position,_=0;if(x===void 0)return;if(p!==null){let y=p.array;_=p.version;for(let b=0,w=y.length;b<w;b+=3){let S=y[b+0],M=y[b+1],R=y[b+2];d.push(S,M,M,R,R,S)}}else{let y=x.array;_=x.version;for(let b=0,w=y.length/3-1;b<w;b+=3){let S=b+0,M=b+1,R=b+2;d.push(S,M,M,R,R,S)}}let g=new(x.count>=65535?fo:uo)(d,1);g.version=_;let m=r.get(f);m&&t.remove(m),r.set(f,g)}h(c,"updateWireframeAttribute");function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return h(u,"getWireframeAttribute"),{get:o,update:l,getWireframeAttribute:u}}h(Lv,"WebGLGeometries");function Dv(i,t,e){let n;function s(f){n=f}h(s,"setMode");let r,a;function o(f){r=f.type,a=f.bytesPerElement}h(o,"setIndex");function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}h(l,"render");function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}h(c,"renderInstances");function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let _=0;for(let g=0;g<p;g++)_+=d[g];e.update(_,n,1)}h(u,"renderMultiDraw"),this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}h(Dv,"WebGLIndexedBufferRenderer");function Uv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}h(n,"update");function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return h(s,"reset"),{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}h(Uv,"WebGLInfo");function Nv(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h(E,"disposeTexture"),d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let w=o.attributes.position.count*b,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*S*4*f),R=new pr(M,w,S,f);R.type=jn,R.needsUpdate=!0;let v=b*4;for(let I=0;I<f;I++){let L=g[I],F=m[I],q=y[I],X=w*S*4*I;for(let B=0;B<L.count;B++){let V=B*v;p===!0&&(s.fromBufferAttribute(L,B),M[X+V+0]=s.x,M[X+V+1]=s.y,M[X+V+2]=s.z,M[X+V+3]=0),x===!0&&(s.fromBufferAttribute(F,B),M[X+V+4]=s.x,M[X+V+5]=s.y,M[X+V+6]=s.z,M[X+V+7]=0),_===!0&&(s.fromBufferAttribute(q,B),M[X+V+8]=s.x,M[X+V+9]=s.y,M[X+V+10]=s.z,M[X+V+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new nt(w,S)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return h(r,"update"),{update:r}}h(Nv,"WebGLMorphtargets");function Fv(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}h(a,"update");function o(){r=new WeakMap}h(o,"dispose");function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return h(l,"onInstancedMeshDispose"),{update:a,dispose:o}}h(Fv,"WebGLObjects");var Bv={[Fo]:"LINEAR_TONE_MAPPING",[Bo]:"REINHARD_TONE_MAPPING",[Oo]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[ko]:"AGX_TONE_MAPPING",[Vo]:"NEUTRAL_TONE_MAPPING",[zo]:"CUSTOM_TONE_MAPPING"};function Ov(i,t,e,n,s){let r=new nn(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new cs(t,e):void 0}),a=new nn(t,e,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),o=new he;o.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let l=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ht(o,l),u=new Ws(-1,1,1,-1,0,1),f=null,d=null,p=!1,x,_=null,g=[],m=!1;this.setSize=function(y,b){r.setSize(y,b),a.setSize(y,b);for(let w=0;w<g.length;w++){let S=g[w];S.setSize&&S.setSize(y,b)}},this.setEffects=function(y){g=y,m=g.length>0&&g[0].isRenderPass===!0;let b=r.width,w=r.height;for(let S=0;S<g.length;S++){let M=g[S];M.setSize&&M.setSize(b,w)}},this.begin=function(y,b){if(p||y.toneMapping===Si&&g.length===0)return!1;if(_=b,b!==null){let w=b.width,S=b.height;(r.width!==w||r.height!==S)&&this.setSize(w,S)}return m===!1&&y.setRenderTarget(r),x=y.toneMapping,y.toneMapping=Si,!0},this.hasRenderPass=function(){return m},this.end=function(y,b){y.toneMapping=x,p=!0;let w=r,S=a;for(let M=0;M<g.length;M++){let R=g[M];if(R.enabled!==!1&&(R.render(y,S,w,b),R.needsSwap!==!1)){let v=w;w=S,S=v}}if(f!==y.outputColorSpace||d!==y.toneMapping){f=y.outputColorSpace,d=y.toneMapping,l.defines={},_e.getTransfer(f)===Ee&&(l.defines.SRGB_TRANSFER="");let M=Bv[d];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(_),y.render(c,u),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}h(Ov,"WebGLOutput");var rm=new On,kf=new cs(1,1),am=new pr,om=new wc,lm=new _o,kp=[],Vp=[],Gp=new Float32Array(16),Hp=new Float32Array(9),Wp=new Float32Array(4);function Ma(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kp[s];if(r===void 0&&(r=new Float32Array(s),kp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}h(Ma,"flatten");function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}h(mn,"arraysEqual");function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}h(gn,"copyArray");function Wh(i,t){let e=Vp[t];e===void 0&&(e=new Int32Array(t),Vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}h(Wh,"allocTexUnits");function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}h(zv,"setValueV1f");function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}h(kv,"setValueV2f");function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}h(Vv,"setValueV3f");function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}h(Gv,"setValueV4f");function Hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Wp.set(n),i.uniformMatrix2fv(this.addr,!1,Wp),gn(e,n)}}h(Hv,"setValueM2");function Wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Hp.set(n),i.uniformMatrix3fv(this.addr,!1,Hp),gn(e,n)}}h(Wv,"setValueM3");function Xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),gn(e,n)}}h(Xv,"setValueM4");function qv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}h(qv,"setValueV1i");function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}h(Yv,"setValueV2i");function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}h(Zv,"setValueV3i");function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}h($v,"setValueV4i");function Jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}h(Jv,"setValueV1ui");function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}h(Kv,"setValueV2ui");function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}h(Qv,"setValueV3ui");function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}h(jv,"setValueV4ui");function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kf.compareFunction=e.isReversedDepthBuffer()?Oh:Bh,r=kf):r=rm,e.setTexture2D(t||r,s)}h(ty,"setValueT1");function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||om,s)}h(ey,"setValueT3D1");function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lm,s)}h(ny,"setValueT6");function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||am,s)}h(iy,"setValueT2DArray1");function sy(i){switch(i){case 5126:return zv;case 35664:return kv;case 35665:return Vv;case 35666:return Gv;case 35674:return Hv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Jv;case 36294:return Kv;case 36295:return Qv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}h(sy,"getSingularSetter");function ry(i,t){i.uniform1fv(this.addr,t)}h(ry,"setValueV1fArray");function ay(i,t){let e=Ma(t,this.size,2);i.uniform2fv(this.addr,e)}h(ay,"setValueV2fArray");function oy(i,t){let e=Ma(t,this.size,3);i.uniform3fv(this.addr,e)}h(oy,"setValueV3fArray");function ly(i,t){let e=Ma(t,this.size,4);i.uniform4fv(this.addr,e)}h(ly,"setValueV4fArray");function cy(i,t){let e=Ma(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}h(cy,"setValueM2Array");function hy(i,t){let e=Ma(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}h(hy,"setValueM3Array");function uy(i,t){let e=Ma(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}h(uy,"setValueM4Array");function fy(i,t){i.uniform1iv(this.addr,t)}h(fy,"setValueV1iArray");function dy(i,t){i.uniform2iv(this.addr,t)}h(dy,"setValueV2iArray");function py(i,t){i.uniform3iv(this.addr,t)}h(py,"setValueV3iArray");function my(i,t){i.uniform4iv(this.addr,t)}h(my,"setValueV4iArray");function gy(i,t){i.uniform1uiv(this.addr,t)}h(gy,"setValueV1uiArray");function xy(i,t){i.uniform2uiv(this.addr,t)}h(xy,"setValueV2uiArray");function _y(i,t){i.uniform3uiv(this.addr,t)}h(_y,"setValueV3uiArray");function vy(i,t){i.uniform4uiv(this.addr,t)}h(vy,"setValueV4uiArray");function yy(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kf:a=rm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}h(yy,"setValueT1Array");function My(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||om,r[a])}h(My,"setValueT3DArray");function by(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lm,r[a])}h(by,"setValueT6Array");function Sy(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||am,r[a])}h(Sy,"setValueT2DArrayArray");function wy(i){switch(i){case 5126:return ry;case 35664:return ay;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return _y;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}h(wy,"getPureArraySetter");var Vf=class{static{h(this,"SingleUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},Gf=class{static{h(this,"PureArrayUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},Hf=class{static{h(this,"StructuredUniform")}constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function Xp(i,t){i.seq.push(t),i.map[t.id]=t}h(Xp,"addUniform");function Ty(i,t,e){let n=i.name,s=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),a=Of.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xp(e,c===void 0?new Vf(o,i,t):new Gf(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Hf(o),Xp(e,f)),e=f}}}h(Ty,"parseUniform");var va=class{static{h(this,"WebGLUniforms")}constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ty(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}h(qp,"WebGLShader");var Ay=37297,Ey=0;function Cy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}h(Cy,"handleSource");var Yp=new oe;function Ry(i){_e._getMatrix(Yp,_e.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case ao:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}h(Ry,"getEncodingComponents");function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(t),o)}else return r}h(Zp,"getShaderErrors");function Py(i,t){let e=Ry(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}h(Py,"getTexelEncodingFunction");var Iy={[Fo]:"Linear",[Bo]:"Reinhard",[Oo]:"Cineon",[Sr]:"ACESFilmic",[ko]:"AgX",[Vo]:"Neutral",[zo]:"Custom"};function Ly(i,t){let e=Iy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}h(Ly,"getToneMappingFunction");var kh=new U;function Dy(){_e.getLuminanceCoefficients(kh);let i=kh.x.toFixed(4),t=kh.y.toFixed(4),e=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}h(Dy,"getLuminanceFunction");function Uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}h(Uy,"generateVertexExtensions");function Ny(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}h(Ny,"generateDefines");function Fy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}h(Fy,"fetchAttributeLocations");function tl(i){return i!==""}h(tl,"filterEmptyLine");function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}h($p,"replaceLightNums");function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}h(Jp,"replaceClippingPlaneNums");var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(i){return i.replace(By,zy)}h(Wf,"resolveIncludes");var Oy=new Map;function zy(i,t){let e=ge[t];if(e===void 0){let n=Oy.get(t);if(n!==void 0)e=ge[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wf(e)}h(zy,"includeReplacer");var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(ky,Vy)}h(Kp,"unrollLoops");function Vy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}h(Vy,"loopReplacer");function Qp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}h(Qp,"generatePrecision");var Gy={[br]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function Hy(i){return Gy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}h(Hy,"generateShadowMapTypeDefine");var Wy={[Xs]:"ENVMAP_TYPE_CUBE",[wr]:"ENVMAP_TYPE_CUBE",[Go]:"ENVMAP_TYPE_CUBE_UV"};function Xy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Wy[i.envMapMode]||"ENVMAP_TYPE_CUBE"}h(Xy,"generateEnvMapTypeDefine");var qy={[wr]:"ENVMAP_MODE_REFRACTION"};function Yy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}h(Yy,"generateEnvMapModeDefine");var Zy={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function $y(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zy[i.combine]||"ENVMAP_BLENDING_NONE"}h($y,"generateEnvMapBlendingDefine");function Jy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}h(Jy,"generateCubeUVSize");function Ky(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hy(e),c=Xy(e),u=Yy(e),f=$y(e),d=Jy(e),p=Uy(e),x=Ny(r),_=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(tl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(tl).join(`
`),m.length>0&&(m+=`
`)):(g=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),m=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?ge.tonemapping_pars_fragment:"",e.toneMapping!==Si?Ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Py("linearToOutputTexel",e.outputColorSpace),Dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tl).join(`
`)),a=Wf(a),a=$p(a,e),a=Jp(a,e),o=Wf(o),o=$p(o,e),o=Jp(o,e),a=Kp(a),o=Kp(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+g+a,w=y+m+o,S=qp(s,s.VERTEX_SHADER,b),M=qp(s,s.FRAGMENT_SHADER,w);s.attachShader(_,S),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",q=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(M)||"",B=F.trim(),V=q.trim(),H=X.trim(),ct=!0,ht=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{let bt=Zp(s,S,"vertex"),Pt=Zp(s,M,"fragment");$t("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+bt+`
`+Pt)}else B!==""?qt("WebGLProgram: Program Info Log:",B):(V===""||H==="")&&(ht=!1);ht&&(L.diagnostics={runnable:ct,programLog:B,vertexShader:{log:V,prefix:g},fragmentShader:{log:H,prefix:m}})}s.deleteShader(S),s.deleteShader(M),v=new va(s,_),E=Fy(s,_)}h(R,"onFirstUse");let v;this.getUniforms=function(){return v===void 0&&R(this),v};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,Ay)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}h(Ky,"WebGLProgram");var Qy=0,Xf=class{static{h(this,"WebGLShaderCache")}constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qf(t),e.set(t,n)),n}},qf=class{static{h(this,"WebGLShaderStage")}constructor(t){this.id=Qy++,this.code=t,this.usedTimes=0}};function jy(i){return i===Ys||i===Zo||i===$o}h(jy,"isPackedRGFormat");function t2(i,t,e,n,s,r){let a=new co,o=new Xf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}h(x,"getChannel");function _(v,E,I,L,F,q){let X=L.fog,B=F.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ct=t.get(v.envMap||V,H),ht=ct&&ct.mapping===Go?ct.image.height:null,bt=p[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Pt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Bt=Pt!==void 0?Pt.length:0,fe=0;B.morphAttributes.position!==void 0&&(fe=1),B.morphAttributes.normal!==void 0&&(fe=2),B.morphAttributes.color!==void 0&&(fe=3);let Se,se,et,wt;if(bt){let le=ki[bt];Se=le.vertexShader,se=le.fragmentShader}else Se=v.vertexShader,se=v.fragmentShader,o.update(v),et=o.getVertexShaderID(v),wt=o.getFragmentShaderID(v);let pt=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),Qt=F.isInstancedMesh===!0,Jt=F.isBatchedMesh===!0,we=!!v.map,jt=!!v.matcap,it=!!ct,ut=!!v.aoMap,st=!!v.lightMap,At=!!v.bumpMap,Mt=!!v.normalMap,te=!!v.displacementMap,N=!!v.emissiveMap,re=!!v.metalnessMap,zt=!!v.roughnessMap,ee=v.anisotropy>0,ft=v.clearcoat>0,Re=v.dispersion>0,P=v.iridescence>0,T=v.sheen>0,G=v.transmission>0,j=ee&&!!v.anisotropyMap,rt=ft&&!!v.clearcoatMap,dt=ft&&!!v.clearcoatNormalMap,xt=ft&&!!v.clearcoatRoughnessMap,J=P&&!!v.iridescenceMap,tt=P&&!!v.iridescenceThicknessMap,Rt=T&&!!v.sheenColorMap,Ut=T&&!!v.sheenRoughnessMap,vt=!!v.specularMap,mt=!!v.specularColorMap,ae=!!v.specularIntensityMap,de=G&&!!v.transmissionMap,Ae=G&&!!v.thicknessMap,O=!!v.gradientMap,gt=!!v.alphaMap,Q=v.alphaTest>0,It=!!v.alphaHash,yt=!!v.extensions,lt=Si;v.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Gt={shaderID:bt,shaderType:v.type,shaderName:v.name,vertexShader:Se,fragmentShader:se,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Jt,batchingColor:Jt&&F._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&F.instanceColor!==null,instancingMorph:Qt&&F.morphTexture!==null,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:jt,envMap:it,envMapMode:it&&ct.mapping,envMapCubeUVHeight:ht,aoMap:ut,lightMap:st,bumpMap:At,normalMap:Mt,displacementMap:te,emissiveMap:N,normalMapObjectSpace:Mt&&v.normalMapType===xp,normalMapTangentSpace:Mt&&v.normalMapType===Jo,packedNormalMap:Mt&&v.normalMapType===Jo&&jy(v.normalMap.format),metalnessMap:re,roughnessMap:zt,anisotropy:ee,anisotropyMap:j,clearcoat:ft,clearcoatMap:rt,clearcoatNormalMap:dt,clearcoatRoughnessMap:xt,dispersion:Re,iridescence:P,iridescenceMap:J,iridescenceThicknessMap:tt,sheen:T,sheenColorMap:Rt,sheenRoughnessMap:Ut,specularMap:vt,specularColorMap:mt,specularIntensityMap:ae,transmission:G,transmissionMap:de,thicknessMap:Ae,gradientMap:O,opaque:v.transparent===!1&&v.blending===ls&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:Q,alphaHash:It,combine:v.combine,mapUv:we&&x(v.map.channel),aoMapUv:ut&&x(v.aoMap.channel),lightMapUv:st&&x(v.lightMap.channel),bumpMapUv:At&&x(v.bumpMap.channel),normalMapUv:Mt&&x(v.normalMap.channel),displacementMapUv:te&&x(v.displacementMap.channel),emissiveMapUv:N&&x(v.emissiveMap.channel),metalnessMapUv:re&&x(v.metalnessMap.channel),roughnessMapUv:zt&&x(v.roughnessMap.channel),anisotropyMapUv:j&&x(v.anisotropyMap.channel),clearcoatMapUv:rt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(v.sheenRoughnessMap.channel),specularMapUv:vt&&x(v.specularMap.channel),specularColorMapUv:mt&&x(v.specularColorMap.channel),specularIntensityMapUv:ae&&x(v.specularIntensityMap.channel),transmissionMapUv:de&&x(v.transmissionMap.channel),thicknessMapUv:Ae&&x(v.thicknessMap.channel),alphaMapUv:gt&&x(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Mt||ee),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(we||gt),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Vt,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:fe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Ee,decodeVideoTextureEmissive:N&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ie,flipSided:v.side===Tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:yt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&v.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}h(_,"getParameters");function g(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)E.push(I),E.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(E,v),y(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}h(g,"getProgramCacheKey");function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}h(m,"getProgramCacheKeyParameters");function y(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),v.push(a.mask)}h(y,"getProgramCacheKeyBooleans");function b(v){let E=p[v.type],I;if(E){let L=ki[E];I=ps.clone(L.uniforms)}else I=v.uniforms;return I}h(b,"getUniforms");function w(v,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new Ky(i,E,v,s),c.push(I),u.set(E,I)),I}h(w,"acquireProgram");function S(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}h(S,"releaseProgram");function M(v){o.remove(v)}h(M,"releaseShaderCache");function R(){o.dispose()}return h(R,"dispose"),{getParameters:_,getProgramCacheKey:g,getUniforms:b,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:R}}h(t2,"WebGLPrograms");function e2(){let i=new WeakMap;function t(a){return i.has(a)}h(t,"has");function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}h(e,"get");function n(a){i.delete(a)}h(n,"remove");function s(a,o,l){i.get(a)[o]=l}h(s,"update");function r(){i=new WeakMap}return h(r,"dispose"),{has:t,get:e,remove:n,update:s,dispose:r}}h(e2,"WebGLProperties");function n2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}h(n2,"painterSortStable");function jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}h(jp,"reversePainterSortStable");function tm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}h(r,"init");function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}h(a,"materialVariant");function o(d,p,x,_,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=x,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}h(o,"getNextRenderItem");function l(d,p,x,_,g,m){let y=o(d,p,x,_,g,m);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):e.push(y)}h(l,"push");function c(d,p,x,_,g,m){let y=o(d,p,x,_,g,m);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}h(c,"unshift");function u(d,p){e.length>1&&e.sort(d||n2),n.length>1&&n.sort(p||jp),s.length>1&&s.sort(p||jp)}h(u,"sort");function f(){for(let d=t,p=i.length;d<p;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return h(f,"finish"),{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}h(tm,"WebGLRenderList");function i2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new tm,i.set(n,[a])):s>=r.length?(a=new tm,r.push(a)):a=r[s],a}h(t,"get");function e(){i=new WeakMap}return h(e,"dispose"),{get:t,dispose:e}}h(i2,"WebGLRenderLists");function s2(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new at};break;case"SpotLight":e={position:new U,direction:new U,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new at,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new at,groundColor:new at};break;case"RectAreaLight":e={color:new at,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e},"get")}}h(s2,"UniformsCache");function r2(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e},"get")}}h(r2,"ShadowUniformsCache");var a2=0;function o2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}h(o2,"shadowCastingAndTexturingLightsFirst");function l2(i){let t=new s2,e=r2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Ot,a=new Ot;function o(c){let u=0,f=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,x=0,_=0,g=0,m=0,y=0,b=0,w=0,S=0,M=0,R=0;c.sort(o2);for(let E=0,I=c.length;E<I;E++){let L=c[E],F=L.color,q=L.intensity,X=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ys?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*q,f+=F.g*q,d+=F.b*q;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],q);R++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,ct=e.get(L);ct.shadowIntensity=H.intensity,ct.shadowBias=H.bias,ct.shadowNormalBias=H.normalBias,ct.shadowRadius=H.radius,ct.shadowMapSize=H.mapSize,n.directionalShadow[p]=ct,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=V,p++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(F).multiplyScalar(q),V.distance=X,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[_]=V;let H=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,H.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[_]=H.matrix,L.castShadow){let ct=e.get(L);ct.shadowIntensity=H.intensity,ct.shadowBias=H.bias,ct.shadowNormalBias=H.normalBias,ct.shadowRadius=H.radius,ct.shadowMapSize=H.mapSize,n.spotShadow[_]=ct,n.spotShadowMap[_]=B,w++}_++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(F).multiplyScalar(q),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=V,g++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let H=L.shadow,ct=e.get(L);ct.shadowIntensity=H.intensity,ct.shadowBias=H.bias,ct.shadowNormalBias=H.normalBias,ct.shadowRadius=H.radius,ct.shadowMapSize=H.mapSize,ct.shadowCameraNear=H.camera.near,ct.shadowCameraFar=H.camera.far,n.pointShadow[x]=ct,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=L.shadow.matrix,b++}n.point[x]=V,x++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(q),V.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[m]=V,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let v=n.hash;(v.directionalLength!==p||v.pointLength!==x||v.spotLength!==_||v.rectAreaLength!==g||v.hemiLength!==m||v.numDirectionalShadows!==y||v.numPointShadows!==b||v.numSpotShadows!==w||v.numSpotMaps!==S||v.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=w+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,v.directionalLength=p,v.pointLength=x,v.spotLength=_,v.rectAreaLength=g,v.hemiLength=m,v.numDirectionalShadows=y,v.numPointShadows=b,v.numSpotShadows=w,v.numSpotMaps=S,v.numLightProbes=R,n.version=a2++)}h(o,"setup");function l(c,u){let f=0,d=0,p=0,x=0,_=0,g=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let b=c[m];if(b.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(b.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=n.hemi[_];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),_++}}}return h(l,"setupView"),{setup:o,setupView:l,state:n}}h(l2,"WebGLLights");function em(i){let t=new l2(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}h(r,"init");function a(d){e.push(d)}h(a,"pushLight");function o(d){n.push(d)}h(o,"pushShadow");function l(d){s.push(d)}h(l,"pushLightProbeGrid");function c(){t.setup(e)}h(c,"setupLights");function u(d){t.setupView(e,d)}h(u,"setupLightsView");let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}h(em,"WebGLRenderState");function c2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new em(i),t.set(s,[o])):r>=a.length?(o=new em(i),a.push(o)):o=a[r],o}h(e,"get");function n(){t=new WeakMap}return h(n,"dispose"),{get:e,dispose:n}}h(c2,"WebGLRenderStates");var h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u2=`uniform sampler2D shadow_pass;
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
}`,f2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],d2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],nm=new Ot,jo=new U,zf=new U;function p2(i,t,e){let n=new ca,s=new nt,r=new nt,a=new Be,o=new Nc,l=new Fc,c={},u=e.maxTextureSize,f={[os]:Tn,[Tn]:os,[Ie]:Ie},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:h2,fragmentShader:u2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new he;x.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let m=this.type;this.render=function(M,R,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Y0&&(qt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=br);let E=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let q=m!==this.type;q&&R.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(B=>B.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,B=M.length;X<B;X++){let V=M[X],H=V.shadow;if(H===void 0){qt("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ct=H.getFrameExtents();s.multiply(ct),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,H.mapSize.y=r.y));let ht=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ht,H.map===null||q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ma){if(V.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new nn(s.x,s.y,{format:Ys,type:Mn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new cs(s.x,s.y,jn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Fi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn}else V.isPointLight?(H.map=new Vh(s.x),H.map.depthTexture=new Rc(s.x,wi)):(H.map=new nn(s.x,s.y),H.map.depthTexture=new cs(s.x,s.y,wi)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Fi,this.type===br?(H.map.depthTexture.compareFunction=ht?Oh:Bh,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn);H.camera.updateProjectionMatrix()}let bt=H.map.isWebGLCubeRenderTarget?6:1;for(let Pt=0;Pt<bt;Pt++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(H.map),i.clear());let Bt=H.getViewport(Pt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),F.viewport(a)}if(V.isPointLight){let Bt=H.camera,fe=H.matrix,Se=V.distance||Bt.far;Se!==Bt.far&&(Bt.far=Se,Bt.updateProjectionMatrix()),jo.setFromMatrixPosition(V.matrixWorld),Bt.position.copy(jo),zf.copy(Bt.position),zf.add(f2[Pt]),Bt.up.copy(d2[Pt]),Bt.lookAt(zf),Bt.updateMatrixWorld(),fe.makeTranslation(-jo.x,-jo.y,-jo.z),nm.multiplyMatrices(Bt.projectionMatrix,Bt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(nm,Bt.coordinateSystem,Bt.reversedDepth)}else H.updateMatrices(V);n=H.getFrustum(),w(R,v,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===ma&&y(H,v),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,I,L)};function y(M,R){let v=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new nn(s.x,s.y,{format:Ys,type:Mn})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(R,null,v,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(R,null,v,p,_,null)}h(y,"VSMPass");function b(M,R,v,E){let I=null,L=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)I=L;else if(I=v.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=I.uuid,q=R.uuid,X=c[F];X===void 0&&(X={},c[F]=X);let B=X[q];B===void 0&&(B=I.clone(),X[q]=B,R.addEventListener("dispose",S)),I=B}if(I.visible=R.visible,I.wireframe=R.wireframe,E===ma?I.side=R.shadowSide!==null?R.shadowSide:R.side:I.side=R.shadowSide!==null?R.shadowSide:f[R.side],I.alphaMap=R.alphaMap,I.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,I.map=R.map,I.clipShadows=R.clipShadows,I.clippingPlanes=R.clippingPlanes,I.clipIntersection=R.clipIntersection,I.displacementMap=R.displacementMap,I.displacementScale=R.displacementScale,I.displacementBias=R.displacementBias,I.wireframeLinewidth=R.wireframeLinewidth,I.linewidth=R.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=i.properties.get(I);F.light=v}return I}h(b,"getDepthMaterial");function w(M,R,v,E,I){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===ma)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let q=t.update(M),X=M.material;if(Array.isArray(X)){let B=q.groups;for(let V=0,H=B.length;V<H;V++){let ct=B[V],ht=X[ct.materialIndex];if(ht&&ht.visible){let bt=b(M,ht,E,I);M.onBeforeShadow(i,M,R,v,q,bt,ct),i.renderBufferDirect(v,null,q,bt,M,ct),M.onAfterShadow(i,M,R,v,q,bt,ct)}}}else if(X.visible){let B=b(M,X,E,I);M.onBeforeShadow(i,M,R,v,q,B,null),i.renderBufferDirect(v,null,q,B,M,null),M.onAfterShadow(i,M,R,v,q,B,null)}}let F=M.children;for(let q=0,X=F.length;q<X;q++)w(F[q],R,v,E,I)}h(w,"renderObject");function S(M){M.target.removeEventListener("dispose",S);for(let v in c){let E=c[v],I=M.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}h(S,"onMaterialDispose")}h(p2,"WebGLShadowMap");function m2(i,t){function e(){let O=!1,gt=new Be,Q=null,It=new Be(0,0,0,0);return{setMask:h(function(yt){Q!==yt&&!O&&(i.colorMask(yt,yt,yt,yt),Q=yt)},"setMask"),setLocked:h(function(yt){O=yt},"setLocked"),setClear:h(function(yt,lt,Gt,le,je){je===!0&&(yt*=le,lt*=le,Gt*=le),gt.set(yt,lt,Gt,le),It.equals(gt)===!1&&(i.clearColor(yt,lt,Gt,le),It.copy(gt))},"setClear"),reset:h(function(){O=!1,Q=null,It.set(-1,0,0,0)},"reset")}}h(e,"ColorBuffer");function n(){let O=!1,gt=!1,Q=null,It=null,yt=null;return{setReversed:h(function(lt){if(gt!==lt){let Gt=t.get("EXT_clip_control");lt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),gt=lt;let le=yt;yt=null,this.setClear(le)}},"setReversed"),getReversed:h(function(){return gt},"getReversed"),setTest:h(function(lt){lt?pt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},"setTest"),setMask:h(function(lt){Q!==lt&&!O&&(i.depthMask(lt),Q=lt)},"setMask"),setFunc:h(function(lt){if(gt&&(lt=Ep[lt]),It!==lt){switch(lt){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=lt}},"setFunc"),setLocked:h(function(lt){O=lt},"setLocked"),setClear:h(function(lt){yt!==lt&&(yt=lt,gt&&(lt=1-lt),i.clearDepth(lt))},"setClear"),reset:h(function(){O=!1,Q=null,It=null,yt=null,gt=!1},"reset")}}h(n,"DepthBuffer");function s(){let O=!1,gt=null,Q=null,It=null,yt=null,lt=null,Gt=null,le=null,je=null;return{setTest:h(function(Ue){O||(Ue?pt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},"setTest"),setMask:h(function(Ue){gt!==Ue&&!O&&(i.stencilMask(Ue),gt=Ue)},"setMask"),setFunc:h(function(Ue,ji,Ri){(Q!==Ue||It!==ji||yt!==Ri)&&(i.stencilFunc(Ue,ji,Ri),Q=Ue,It=ji,yt=Ri)},"setFunc"),setOp:h(function(Ue,ji,Ri){(lt!==Ue||Gt!==ji||le!==Ri)&&(i.stencilOp(Ue,ji,Ri),lt=Ue,Gt=ji,le=Ri)},"setOp"),setLocked:h(function(Ue){O=Ue},"setLocked"),setClear:h(function(Ue){je!==Ue&&(i.clearStencil(Ue),je=Ue)},"setClear"),reset:h(function(){O=!1,gt=null,Q=null,It=null,yt=null,lt=null,Gt=null,le=null,je=null},"reset")}}h(s,"StencilBuffer");let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},d={},p=new WeakMap,x=[],_=null,g=!1,m=null,y=null,b=null,w=null,S=null,M=null,R=null,v=new at(0,0,0),E=0,I=!1,L=null,F=null,q=null,X=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ct=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(ht)[1]),H=ct>=1):ht.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),H=ct>=2);let bt=null,Pt={},Bt=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Se=new Be().fromArray(Bt),se=new Be().fromArray(fe);function et(O,gt,Q,It){let yt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(O,lt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Q;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(gt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return lt}h(et,"createTexture");let wt={};wt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(dr),At(!1),Mt(_f),pt(i.CULL_FACE),ut(hi);function pt(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}h(pt,"enable");function Vt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}h(Vt,"disable");function Qt(O,gt){return d[O]!==gt?(i.bindFramebuffer(O,gt),d[O]=gt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=gt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=gt),!0):!1}h(Qt,"bindFramebuffer");function Jt(O,gt){let Q=x,It=!1;if(O){Q=p.get(gt),Q===void 0&&(Q=[],p.set(gt,Q));let yt=O.textures;if(Q.length!==yt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Gt=yt.length;lt<Gt;lt++)Q[lt]=i.COLOR_ATTACHMENT0+lt;Q.length=yt.length,It=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,It=!0);It&&i.drawBuffers(Q)}h(Jt,"drawBuffers");function we(O){return _!==O?(i.useProgram(O),_=O,!0):!1}h(we,"useProgram");let jt={[Us]:i.FUNC_ADD,[$0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};jt[K0]=i.MIN,jt[Q0]=i.MAX;let it={[j0]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[lc]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(O,gt,Q,It,yt,lt,Gt,le,je,Ue){if(O===hi){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),O!==Z0){if(O!==m||Ue!==I){if((y!==Us||S!==Us)&&(i.blendEquation(i.FUNC_ADD),y=Us,S=Us),Ue)switch(O){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case An:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",O);break}else switch(O){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case An:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yf:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",O);break}b=null,w=null,M=null,R=null,v.set(0,0,0),E=0,m=O,I=Ue}return}yt=yt||gt,lt=lt||Q,Gt=Gt||It,(gt!==y||yt!==S)&&(i.blendEquationSeparate(jt[gt],jt[yt]),y=gt,S=yt),(Q!==b||It!==w||lt!==M||Gt!==R)&&(i.blendFuncSeparate(it[Q],it[It],it[lt],it[Gt]),b=Q,w=It,M=lt,R=Gt),(le.equals(v)===!1||je!==E)&&(i.blendColor(le.r,le.g,le.b,je),v.copy(le),E=je),m=O,I=!1}h(ut,"setBlending");function st(O,gt){O.side===Ie?Vt(i.CULL_FACE):pt(i.CULL_FACE);let Q=O.side===Tn;gt&&(Q=!Q),At(Q),O.blending===ls&&O.transparent===!1?ut(hi):ut(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let It=O.stencilWrite;o.setTest(It),It&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),N(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}h(st,"setMaterial");function At(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}h(At,"setFlipSided");function Mt(O){O!==X0?(pt(i.CULL_FACE),O!==F&&(O===_f?i.cullFace(i.BACK):O===q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),F=O}h(Mt,"setCullFace");function te(O){O!==q&&(H&&i.lineWidth(O),q=O)}h(te,"setLineWidth");function N(O,gt,Q){O?(pt(i.POLYGON_OFFSET_FILL),(X!==gt||B!==Q)&&(X=gt,B=Q,a.getReversed()&&(gt=-gt),i.polygonOffset(gt,Q))):Vt(i.POLYGON_OFFSET_FILL)}h(N,"setPolygonOffset");function re(O){O?pt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}h(re,"setScissorTest");function zt(O){O===void 0&&(O=i.TEXTURE0+V-1),bt!==O&&(i.activeTexture(O),bt=O)}h(zt,"activeTexture");function ee(O,gt,Q){Q===void 0&&(bt===null?Q=i.TEXTURE0+V-1:Q=bt);let It=Pt[Q];It===void 0&&(It={type:void 0,texture:void 0},Pt[Q]=It),(It.type!==O||It.texture!==gt)&&(bt!==Q&&(i.activeTexture(Q),bt=Q),i.bindTexture(O,gt||wt[O]),It.type=O,It.texture=gt)}h(ee,"bindTexture");function ft(){let O=Pt[bt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}h(ft,"unbindTexture");function Re(){try{i.compressedTexImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}h(Re,"compressedTexImage2D");function P(){try{i.compressedTexImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}h(P,"compressedTexImage3D");function T(){try{i.texSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}h(T,"texSubImage2D");function G(){try{i.texSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}h(G,"texSubImage3D");function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}h(j,"compressedTexSubImage2D");function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}h(rt,"compressedTexSubImage3D");function dt(){try{i.texStorage2D(...arguments)}catch(O){$t("WebGLState:",O)}}h(dt,"texStorage2D");function xt(){try{i.texStorage3D(...arguments)}catch(O){$t("WebGLState:",O)}}h(xt,"texStorage3D");function J(){try{i.texImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}h(J,"texImage2D");function tt(){try{i.texImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}h(tt,"texImage3D");function Rt(O){return f[O]!==void 0?f[O]:i.getParameter(O)}h(Rt,"getParameter");function Ut(O,gt){f[O]!==gt&&(i.pixelStorei(O,gt),f[O]=gt)}h(Ut,"pixelStorei");function vt(O){Se.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Se.copy(O))}h(vt,"scissor");function mt(O){se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),se.copy(O))}h(mt,"viewport");function ae(O,gt){let Q=c.get(gt);Q===void 0&&(Q=new WeakMap,c.set(gt,Q));let It=Q.get(O);It===void 0&&(It=i.getUniformBlockIndex(gt,O.name),Q.set(O,It))}h(ae,"updateUBOMapping");function de(O,gt){let It=c.get(gt).get(O);l.get(gt)!==It&&(i.uniformBlockBinding(gt,It,O.__bindingPointIndex),l.set(gt,It))}h(de,"uniformBlockBinding");function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},bt=null,Pt={},d={},p=new WeakMap,x=[],_=null,g=!1,m=null,y=null,b=null,w=null,S=null,M=null,R=null,v=new at(0,0,0),E=0,I=!1,L=null,F=null,q=null,X=null,B=null,Se.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return h(Ae,"reset"),{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Vt,bindFramebuffer:Qt,drawBuffers:Jt,useProgram:we,setBlending:ut,setMaterial:st,setFlipSided:At,setCullFace:Mt,setLineWidth:te,setPolygonOffset:N,setScissorTest:re,activeTexture:zt,bindTexture:ee,unbindTexture:ft,compressedTexImage2D:Re,compressedTexImage3D:P,texImage2D:J,texImage3D:tt,pixelStorei:Ut,getParameter:Rt,updateUBOMapping:ae,uniformBlockBinding:de,texStorage2D:dt,texStorage3D:xt,texSubImage2D:T,texSubImage3D:G,compressedTexSubImage2D:j,compressedTexSubImage3D:rt,scissor:vt,viewport:mt,reset:Ae}}h(m2,"WebGLState");function g2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,f=new Set,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return x?new OffscreenCanvas(P,T):oo("canvas")}h(_,"createCanvas");function g(P,T,G){let j=1,rt=Re(P);if((rt.width>G||rt.height>G)&&(j=G/Math.max(rt.width,rt.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let dt=Math.floor(j*rt.width),xt=Math.floor(j*rt.height);d===void 0&&(d=_(dt,xt));let J=T?_(dt,xt):d;return J.width=dt,J.height=xt,J.getContext("2d").drawImage(P,0,0,dt,xt),qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+xt+")."),J}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}h(g,"resizeImage");function m(P){return P.generateMipmaps}h(m,"textureNeedsGenerateMipmaps");function y(P){i.generateMipmap(P)}h(y,"generateMipmap");function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}h(b,"getTargetType");function w(P,T,G,j,rt,dt=!1){if(P!==null){if(i[P]!==void 0)return i[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;j&&(xt=t.get("EXT_texture_norm16"),xt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),G===i.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),T===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),G===i.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),G===i.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let tt=dt?ao:_e.getTransfer(rt);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),G===i.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}h(w,"getInternalFormat");function S(P,T){let G;return P?T===null||T===wi||T===xa?G=i.DEPTH24_STENCIL8:T===jn?G=i.DEPTH32F_STENCIL8:T===ga&&(G=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===xa?G=i.DEPTH_COMPONENT24:T===jn?G=i.DEPTH_COMPONENT32F:T===ga&&(G=i.DEPTH_COMPONENT16),G}h(S,"getInternalDepthFormat");function M(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==pn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}h(M,"getMipLevels");function R(P){let T=P.target;T.removeEventListener("dispose",R),E(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}h(R,"onTextureDispose");function v(P){let T=P.target;T.removeEventListener("dispose",v),L(T)}h(v,"onRenderTargetDispose");function E(P){let T=n.get(P);if(T.__webglInit===void 0)return;let G=P.source,j=p.get(G);if(j){let rt=j[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&I(P),Object.keys(j).length===0&&p.delete(G)}n.remove(P)}h(E,"deallocateTexture");function I(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let G=P.source,j=p.get(G);delete j[T.__cacheKey],a.memory.textures--}h(I,"deleteTexture");function L(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let rt=0;rt<T.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=P.textures;for(let j=0,rt=G.length;j<rt;j++){let dt=n.get(G[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(G[j])}n.remove(P)}h(L,"deallocateRenderTarget");let F=0;function q(){F=0}h(q,"resetTextureUnits");function X(){return F}h(X,"getTextureUnits");function B(P){F=P}h(B,"setTextureUnits");function V(){let P=F;return P>=s.maxTextures&&qt("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}h(V,"allocateTextureUnit");function H(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}h(H,"getTextureCacheKey");function ct(P,T){let G=n.get(P);if(P.isVideoTexture&&ee(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let j=P.image;if(j===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}h(ct,"setTexture2D");function ht(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Vt(G,P,T);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}h(ht,"setTexture2DArray");function bt(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Vt(G,P,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}h(bt,"setTexture3D");function Pt(P,T){let G=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){Qt(G,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}h(Pt,"setTextureCube");let Bt={[ea]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},fe={[yn]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[Ho]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[jc]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Se={[_p]:i.NEVER,[Sp]:i.ALWAYS,[vp]:i.LESS,[Bh]:i.LEQUAL,[yp]:i.EQUAL,[Oh]:i.GEQUAL,[Mp]:i.GREATER,[bp]:i.NOTEQUAL};function se(P,T){if(T.type===jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===pn||T.magFilter===jc||T.magFilter===Ho||T.magFilter===Oi||T.minFilter===pn||T.minFilter===jc||T.minFilter===Ho||T.minFilter===Oi)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Bt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Bt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Bt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==Ho&&T.minFilter!==Oi||T.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}h(se,"setTextureParameters");function et(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R));let j=T.source,rt=p.get(j);rt===void 0&&(rt={},p.set(j,rt));let dt=H(T);if(dt!==P.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),rt[dt].usedTimes++;let xt=rt[P.__cacheKey];xt!==void 0&&(rt[P.__cacheKey].usedTimes--,xt.usedTimes===0&&I(T)),P.__cacheKey=dt,P.__webglTexture=rt[dt].texture}return G}h(et,"initTexture");function wt(P,T,G){return Math.floor(Math.floor(P/G)/T)}h(wt,"getRow");function pt(P,T,G,j){let dt=P.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,j,T.data);else{dt.sort((Ut,vt)=>Ut.start-vt.start);let xt=0;for(let Ut=1;Ut<dt.length;Ut++){let vt=dt[xt],mt=dt[Ut],ae=vt.start+vt.count,de=wt(mt.start,T.width,4),Ae=wt(vt.start,T.width,4);mt.start<=ae+1&&de===Ae&&wt(mt.start+mt.count-1,T.width,4)===de?vt.count=Math.max(vt.count,mt.start+mt.count-vt.start):(++xt,dt[xt]=mt)}dt.length=xt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ut=0,vt=dt.length;Ut<vt;Ut++){let mt=dt[Ut],ae=Math.floor(mt.start/4),de=Math.ceil(mt.count/4),Ae=ae%T.width,O=Math.floor(ae/T.width),gt=de,Q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),e.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Ae,O,gt,Q,G,j,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}h(pt,"updateTexture");function Vt(P,T,G){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);let rt=et(P,T),dt=T.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+G);let xt=n.get(dt);if(dt.version!==xt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Q=_e.getPrimaries(_e.workingColorSpace),It=T.colorSpace===ds?null:_e.getPrimaries(T.colorSpace),yt=T.colorSpace===ds||Q===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=g(T.image,!1,s.maxTextureSize);tt=ft(T,tt);let Rt=r.convert(T.format,T.colorSpace),Ut=r.convert(T.type),vt=w(T.internalFormat,Rt,Ut,T.normalized,T.colorSpace,T.isVideoTexture);se(j,T);let mt,ae=T.mipmaps,de=T.isVideoTexture!==!0,Ae=xt.__version===void 0||rt===!0,O=dt.dataReady,gt=M(T,tt);if(T.isDepthTexture)vt=S(T.format===qs,T.type),Ae&&(de?e.texStorage2D(i.TEXTURE_2D,1,vt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,vt,tt.width,tt.height,0,Rt,Ut,null));else if(T.isDataTexture)if(ae.length>0){de&&Ae&&e.texStorage2D(i.TEXTURE_2D,gt,vt,ae[0].width,ae[0].height);for(let Q=0,It=ae.length;Q<It;Q++)mt=ae[Q],de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,mt.width,mt.height,Rt,Ut,mt.data):e.texImage2D(i.TEXTURE_2D,Q,vt,mt.width,mt.height,0,Rt,Ut,mt.data);T.generateMipmaps=!1}else de?(Ae&&e.texStorage2D(i.TEXTURE_2D,gt,vt,tt.width,tt.height),O&&pt(T,tt,Rt,Ut)):e.texImage2D(i.TEXTURE_2D,0,vt,tt.width,tt.height,0,Rt,Ut,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,vt,ae[0].width,ae[0].height,tt.depth);for(let Q=0,It=ae.length;Q<It;Q++)if(mt=ae[Q],T.format!==ti)if(Rt!==null)if(de){if(O)if(T.layerUpdates.size>0){let yt=Df(mt.width,mt.height,T.format,T.type);for(let lt of T.layerUpdates){let Gt=mt.data.subarray(lt*yt/mt.data.BYTES_PER_ELEMENT,(lt+1)*yt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,lt,mt.width,mt.height,1,Rt,Gt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,mt.width,mt.height,tt.depth,Rt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,vt,mt.width,mt.height,tt.depth,0,mt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,mt.width,mt.height,tt.depth,Rt,Ut,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,vt,mt.width,mt.height,tt.depth,0,Rt,Ut,mt.data)}else{de&&Ae&&e.texStorage2D(i.TEXTURE_2D,gt,vt,ae[0].width,ae[0].height);for(let Q=0,It=ae.length;Q<It;Q++)mt=ae[Q],T.format!==ti?Rt!==null?de?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,mt.width,mt.height,Rt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,vt,mt.width,mt.height,0,mt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,mt.width,mt.height,Rt,Ut,mt.data):e.texImage2D(i.TEXTURE_2D,Q,vt,mt.width,mt.height,0,Rt,Ut,mt.data)}else if(T.isDataArrayTexture)if(de){if(Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,vt,tt.width,tt.height,tt.depth),O)if(T.layerUpdates.size>0){let Q=Df(tt.width,tt.height,T.format,T.type);for(let It of T.layerUpdates){let yt=tt.data.subarray(It*Q/tt.data.BYTES_PER_ELEMENT,(It+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,tt.width,tt.height,1,Rt,Ut,yt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Rt,Ut,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,tt.width,tt.height,tt.depth,0,Rt,Ut,tt.data);else if(T.isData3DTexture)de?(Ae&&e.texStorage3D(i.TEXTURE_3D,gt,vt,tt.width,tt.height,tt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Rt,Ut,tt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,tt.width,tt.height,tt.depth,0,Rt,Ut,tt.data);else if(T.isFramebufferTexture){if(Ae)if(de)e.texStorage2D(i.TEXTURE_2D,gt,vt,tt.width,tt.height);else{let Q=tt.width,It=tt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(i.TEXTURE_2D,yt,vt,Q,It,0,Rt,Ut,null),Q>>=1,It>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),tt.parentNode!==Q){Q.appendChild(tt),f.add(T),Q.onpaint=le=>{let je=le.changedElements;for(let Ue of f)je.includes(Ue.image)&&(Ue.needsUpdate=!0)},Q.requestPaint();return}let It=0,yt=i.RGBA,lt=i.RGBA,Gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,It,yt,lt,Gt,tt),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(de&&Ae){let Q=Re(ae[0]);e.texStorage2D(i.TEXTURE_2D,gt,vt,Q.width,Q.height)}for(let Q=0,It=ae.length;Q<It;Q++)mt=ae[Q],de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Rt,Ut,mt):e.texImage2D(i.TEXTURE_2D,Q,vt,Rt,Ut,mt);T.generateMipmaps=!1}else if(de){if(Ae){let Q=Re(tt);e.texStorage2D(i.TEXTURE_2D,gt,vt,Q.width,Q.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Ut,tt)}else e.texImage2D(i.TEXTURE_2D,0,vt,Rt,Ut,tt);m(T)&&y(j),xt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}h(Vt,"uploadTexture");function Qt(P,T,G){if(T.image.length!==6)return;let j=et(P,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let dt=n.get(rt);if(rt.version!==dt.__version||j===!0){e.activeTexture(i.TEXTURE0+G);let xt=_e.getPrimaries(_e.workingColorSpace),J=T.colorSpace===ds?null:_e.getPrimaries(T.colorSpace),tt=T.colorSpace===ds||xt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Rt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ut=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let lt=0;lt<6;lt++)!Rt&&!Ut?vt[lt]=g(T.image[lt],!0,s.maxCubemapSize):vt[lt]=Ut?T.image[lt].image:T.image[lt],vt[lt]=ft(T,vt[lt]);let mt=vt[0],ae=r.convert(T.format,T.colorSpace),de=r.convert(T.type),Ae=w(T.internalFormat,ae,de,T.normalized,T.colorSpace),O=T.isVideoTexture!==!0,gt=dt.__version===void 0||j===!0,Q=rt.dataReady,It=M(T,mt);se(i.TEXTURE_CUBE_MAP,T);let yt;if(Rt){O&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Ae,mt.width,mt.height);for(let lt=0;lt<6;lt++){yt=vt[lt].mipmaps;for(let Gt=0;Gt<yt.length;Gt++){let le=yt[Gt];T.format!==ti?ae!==null?O?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt,0,0,le.width,le.height,ae,le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt,Ae,le.width,le.height,0,le.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt,0,0,le.width,le.height,ae,de,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt,Ae,le.width,le.height,0,ae,de,le.data)}}}else{if(yt=T.mipmaps,O&&gt){yt.length>0&&It++;let lt=Re(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Ae,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(Ut){O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,vt[lt].width,vt[lt].height,ae,de,vt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ae,vt[lt].width,vt[lt].height,0,ae,de,vt[lt].data);for(let Gt=0;Gt<yt.length;Gt++){let je=yt[Gt].image[lt].image;O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt+1,0,0,je.width,je.height,ae,de,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt+1,Ae,je.width,je.height,0,ae,de,je.data)}}else{O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,ae,de,vt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ae,ae,de,vt[lt]);for(let Gt=0;Gt<yt.length;Gt++){let le=yt[Gt];O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt+1,0,0,ae,de,le.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Gt+1,Ae,ae,de,le.image[lt])}}}m(T)&&y(i.TEXTURE_CUBE_MAP),dt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}h(Qt,"uploadCubeTexture");function Jt(P,T,G,j,rt,dt){let xt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),tt=w(G.internalFormat,xt,J,G.normalized,G.colorSpace),Rt=n.get(T),Ut=n.get(G);if(Ut.__renderTarget=T,!Rt.__hasExternalTextures){let vt=Math.max(1,T.width>>dt),mt=Math.max(1,T.height>>dt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,tt,vt,mt,T.depth,0,xt,J,null):e.texImage2D(rt,dt,tt,vt,mt,0,xt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),zt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,rt,Ut.__webglTexture,0,re(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,rt,Ut.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}h(Jt,"setupFrameBufferTexture");function we(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let j=T.depthTexture,rt=j&&j.isDepthTexture?j.type:null,dt=S(T.stencilBuffer,rt),xt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(T),dt,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(T),dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,P)}else{let j=T.textures;for(let rt=0;rt<j.length;rt++){let dt=j[rt],xt=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),tt=w(dt.internalFormat,xt,J,dt.normalized,dt.colorSpace);zt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(T),tt,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}h(we,"setupRenderBufferStorage");function jt(P,T,G){let j=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(T.depthTexture);if(rt.__renderTarget=T,(!rt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j){if(rt.__webglInit===void 0&&(rt.__webglInit=!0,T.depthTexture.addEventListener("dispose",R)),rt.__webglTexture===void 0){rt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),se(i.TEXTURE_CUBE_MAP,T.depthTexture);let Rt=r.convert(T.depthTexture.format),Ut=r.convert(T.depthTexture.type),vt;T.depthTexture.format===Fi?vt=i.DEPTH_COMPONENT24:T.depthTexture.format===qs&&(vt=i.DEPTH24_STENCIL8);for(let mt=0;mt<6;mt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,vt,T.width,T.height,0,Rt,Ut,null)}}else ct(T.depthTexture,0);let dt=rt.__webglTexture,xt=re(T),J=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,tt=T.depthTexture.format===qs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)zt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,dt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,dt,0);else if(T.depthTexture.format===qs)zt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,dt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,dt,0);else throw new Error("Unknown depthTexture format")}h(jt,"setupDepthTexture");function it(P){let T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let rt=h(()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",rt)},"disposeEvent");j.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=j}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let j=0;j<6;j++)jt(T.__webglFramebuffer[j],P,j);else{let j=P.texture.mipmaps;j&&j.length>0?jt(T.__webglFramebuffer[0],P,0):jt(T.__webglFramebuffer,P,0)}else if(G){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),we(T.__webglDepthbuffer[j],P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,dt)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),we(T.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,dt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}h(it,"setupDepthRenderbuffer");function ut(P,T,G){let j=n.get(P);T!==void 0&&Jt(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&it(P)}h(ut,"rebindTextures");function st(P){let T=P.texture,G=n.get(P),j=n.get(T);P.addEventListener("dispose",v);let rt=P.textures,dt=P.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,a.memory.textures++),dt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let tt=0;tt<T.mipmaps.length;tt++)G.__webglFramebuffer[J][tt]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xt)for(let J=0,tt=rt.length;J<tt;J++){let Rt=n.get(rt[J]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&zt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<rt.length;J++){let tt=rt[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let Rt=r.convert(tt.format,tt.colorSpace),Ut=r.convert(tt.type),vt=w(tt.internalFormat,Rt,Ut,tt.normalized,tt.colorSpace,P.isXRRenderTarget===!0),mt=re(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),we(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),se(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Jt(G.__webglFramebuffer[J][tt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else Jt(G.__webglFramebuffer[J],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(T)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let J=0,tt=rt.length;J<tt;J++){let Rt=rt[J],Ut=n.get(Rt),vt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Ut.__webglTexture),se(vt,Rt),Jt(G.__webglFramebuffer,P,Rt,i.COLOR_ATTACHMENT0+J,vt,0),m(Rt)&&y(vt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,j.__webglTexture),se(J,T),T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Jt(G.__webglFramebuffer[tt],P,T,i.COLOR_ATTACHMENT0,J,tt);else Jt(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,J,0);m(T)&&y(J),e.unbindTexture()}P.depthBuffer&&it(P)}h(st,"setupRenderTarget");function At(P){let T=P.textures;for(let G=0,j=T.length;G<j;G++){let rt=T[G];if(m(rt)){let dt=b(P),xt=n.get(rt).__webglTexture;e.bindTexture(dt,xt),y(dt),e.unbindTexture()}}}h(At,"updateRenderTargetMipmap");let Mt=[],te=[];function N(P){if(P.samples>0){if(zt(P)===!1){let T=P.textures,G=P.width,j=P.height,rt=i.COLOR_BUFFER_BIT,dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(P),J=T.length>1;if(J)for(let Rt=0;Rt<T.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let tt=P.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Rt=0;Rt<T.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Rt]);let Ut=n.get(T[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,rt,i.NEAREST),l===!0&&(Mt.length=0,te.length=0,Mt.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Mt.push(dt),te.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let Rt=0;Rt<T.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Rt]);let Ut=n.get(T[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}h(N,"updateMultisampleRenderTarget");function re(P){return Math.min(s.maxSamples,P.samples)}h(re,"getRenderTargetSamples");function zt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}h(zt,"useMultisampledRTT");function ee(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}h(ee,"updateVideoTexture");function ft(P,T){let G=P.colorSpace,j=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ro&&G!==ds&&(_e.getTransfer(G)===Ee?(j!==ti||rt!==Hn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",G)),T}h(ft,"verifyColorSpace");function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}h(Re,"getDimensions"),this.allocateTextureUnit=V,this.resetTextureUnits=q,this.getTextureUnits=X,this.setTextureUnits=B,this.setTexture2D=ct,this.setTexture2DArray=ht,this.setTexture3D=bt,this.setTextureCube=Pt,this.rebindTextures=ut,this.setupRenderTarget=st,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=zt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}h(g2,"WebGLTextures");function x2(i,t){function e(n,s=ds){let r,a=_e.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bf)return i.BYTE;if(n===Sf)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===th)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Af)return i.ALPHA;if(n===Ef)return i.RGB;if(n===ti)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===qs)return i.DEPTH_STENCIL;if(n===ih)return i.RED;if(n===sh)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===rh)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===Wo||n===Xo||n===qo||n===Yo)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===lh||n===ch||n===hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uh||n===fh||n===dh||n===ph||n===mh||n===Zo||n===gh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uh||n===fh)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ph)return r.COMPRESSED_R11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zo)return r.COMPRESSED_RG11_EAC;if(n===gh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xh||n===_h||n===vh||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===Ch||n===Rh||n===Ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_h)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Th)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ah)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ch)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ph)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Lh||n===Dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ih)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Nh||n===$o||n===Fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return h(e,"convert"),{convert:e}}h(x2,"WebGLUtils");var _2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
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

}`,Yf=class{static{h(this,"WebXRDepthSensing")}constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:_2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends Bi{static{h(this,"WebXRManager")}constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,_=typeof XRWebGLBinding<"u",g=new Yf,m={},y=e.getContextAttributes(),b=null,w=null,S=[],M=[],R=new nt,v=null,E=new wn;E.viewport=new Be;let I=new wn;I.viewport=new Be;let L=[E,I],F=new $c,q=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let wt=S[et];return wt===void 0&&(wt=new ra,S[et]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(et){let wt=S[et];return wt===void 0&&(wt=new ra,S[et]=wt),wt.getGripSpace()},this.getHand=function(et){let wt=S[et];return wt===void 0&&(wt=new ra,S[et]=wt),wt.getHandSpace()};function B(et){let wt=M.indexOf(et.inputSource);if(wt===-1)return;let pt=S[wt];pt!==void 0&&(pt.update(et.inputSource,et.frame,c||a),pt.dispatchEvent({type:et.type,data:et.inputSource}))}h(B,"onSessionEvent");function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let et=0;et<S.length;et++){let wt=M[et];wt!==null&&(M[et]=null,S[et].disconnect(wt))}q=null,X=null,g.reset();for(let et in m)delete m[et];t.setRenderTarget(b),p=null,d=null,f=null,s=null,w=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}h(V,"onSessionEnd"),this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Vt=null,Qt=null;y.depth&&(Qt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?qs:Fi,Vt=y.stencil?xa:wi);let Jt={colorFormat:e.RGBA8,depthFormat:Qt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new nn(d.textureWidth,d.textureHeight,{format:ti,type:Hn,depthTexture:new cs(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new nn(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(et){for(let wt=0;wt<et.removed.length;wt++){let pt=et.removed[wt],Vt=M.indexOf(pt);Vt>=0&&(M[Vt]=null,S[Vt].disconnect(pt))}for(let wt=0;wt<et.added.length;wt++){let pt=et.added[wt],Vt=M.indexOf(pt);if(Vt===-1){for(let Jt=0;Jt<S.length;Jt++)if(Jt>=M.length){M.push(pt),Vt=Jt;break}else if(M[Jt]===null){M[Jt]=pt,Vt=Jt;break}if(Vt===-1)break}let Qt=S[Vt];Qt&&Qt.connect(pt)}}h(H,"onInputSourcesChange");let ct=new U,ht=new U;function bt(et,wt,pt){ct.setFromMatrixPosition(wt.matrixWorld),ht.setFromMatrixPosition(pt.matrixWorld);let Vt=ct.distanceTo(ht),Qt=wt.projectionMatrix.elements,Jt=pt.projectionMatrix.elements,we=Qt[14]/(Qt[10]-1),jt=Qt[14]/(Qt[10]+1),it=(Qt[9]+1)/Qt[5],ut=(Qt[9]-1)/Qt[5],st=(Qt[8]-1)/Qt[0],At=(Jt[8]+1)/Jt[0],Mt=we*st,te=we*At,N=Vt/(-st+At),re=N*-st;if(wt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(re),et.translateZ(N),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Qt[10]===-1)et.projectionMatrix.copy(wt.projectionMatrix),et.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{let zt=we+N,ee=jt+N,ft=Mt-re,Re=te+(Vt-re),P=it*jt/ee*zt,T=ut*jt/ee*zt;et.projectionMatrix.makePerspective(ft,Re,P,T,zt,ee),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}h(bt,"setProjectionFromUnion");function Pt(et,wt){wt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(wt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}h(Pt,"updateCamera"),this.updateCamera=function(et){if(s===null)return;let wt=et.near,pt=et.far;g.texture!==null&&(g.depthNear>0&&(wt=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),F.near=I.near=E.near=wt,F.far=I.far=E.far=pt,(q!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,X=F.far),F.layers.mask=et.layers.mask|6,E.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let Vt=et.parent,Qt=F.cameras;Pt(F,Vt);for(let Jt=0;Jt<Qt.length;Jt++)Pt(Qt[Jt],Vt);Qt.length===2?bt(F,E,I):F.projectionMatrix.copy(E.projectionMatrix),Bt(et,F,Vt)};function Bt(et,wt,pt){pt===null?et.matrix.copy(wt.matrixWorld):(et.matrix.copy(pt.matrixWorld),et.matrix.invert(),et.matrix.multiply(wt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(wt.projectionMatrix),et.projectionMatrixInverse.copy(wt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Mc*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}h(Bt,"updateUserCamera"),this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(et){return m[et]};let fe=null;function Se(et,wt){if(u=wt.getViewerPose(c||a),x=wt,u!==null){let pt=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Vt=!1;pt.length!==F.cameras.length&&(F.cameras.length=0,Vt=!0);for(let jt=0;jt<pt.length;jt++){let it=pt[jt],ut=null;if(p!==null)ut=p.getViewport(it);else{let At=f.getViewSubImage(d,it);ut=At.viewport,jt===0&&(t.setRenderTargetTextures(w,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(w))}let st=L[jt];st===void 0&&(st=new wn,st.layers.enable(jt),st.viewport=new Be,L[jt]=st),st.matrix.fromArray(it.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(it.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ut.x,ut.y,ut.width,ut.height),jt===0&&(F.matrix.copy(st.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Vt===!0&&F.cameras.push(st)}let Qt=s.enabledFeatures;if(Qt&&Qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let jt=f.getDepthInformation(pt[0]);jt&&jt.isValid&&jt.texture&&g.init(jt,s.renderState)}if(Qt&&Qt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let jt=0;jt<pt.length;jt++){let it=pt[jt].camera;if(it){let ut=m[it];ut||(ut=new vo,m[it]=ut);let st=f.getCameraImage(it);ut.sourceTexture=st}}}}for(let pt=0;pt<S.length;pt++){let Vt=M[pt],Qt=S[pt];Vt!==null&&Qt!==void 0&&Qt.update(Vt,wt,c||a)}fe&&fe(et,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),x=null}h(Se,"onAnimationFrame");let se=new im;se.setAnimationLoop(Se),this.setAnimationLoop=function(et){fe=et},this.dispose=function(){}}},y2=new Ot,cm=new oe;cm.set(-1,0,0,0,1,0,0,0,1);function M2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}h(e,"refreshTransformUniform");function n(g,m){m.color.getRGB(g.fogColor.value,Pf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}h(n,"refreshFogUniforms");function s(g,m,y,b,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}h(s,"refreshMaterialUniforms");function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),b=y.envMap,w=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(y2.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}h(r,"refreshUniformsCommon");function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}h(a,"refreshUniformsLine");function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}h(o,"refreshUniformsDash");function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}h(l,"refreshUniformsPoints");function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}h(c,"refreshUniformsSprites");function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}h(u,"refreshUniformsPhong");function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}h(f,"refreshUniformsToon");function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}h(d,"refreshUniformsStandard");function p(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}h(p,"refreshUniformsPhysical");function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}h(x,"refreshUniformsMatcap");function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return h(_,"refreshUniformsDistance"),{refreshFogUniforms:n,refreshMaterialUniforms:s}}h(M2,"WebGLMaterials");function b2(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let w=b.program;n.uniformBlockBinding(y,w)}h(l,"bind");function c(y,b){let w=s[y.id];w===void 0&&(x(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let M=t.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}h(c,"update");function u(y){let b=f();y.__bindingPointIndex=b;let w=i.createBuffer(),S=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,w),w}h(u,"createBuffer");function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return $t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}h(f,"allocateBindingPointIndex");function d(y){let b=s[y.id],w=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,R=w.length;M<R;M++){let v=Array.isArray(w[M])?w[M]:[w[M]];for(let E=0,I=v.length;E<I;E++){let L=v[E];if(p(L,M,E,S)===!0){let F=L.__offset,q=Array.isArray(L.value)?L.value:[L.value],X=0;for(let B=0;B<q.length;B++){let V=q[B],H=_(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+X,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):ArrayBuffer.isView(V)?L.__data.set(new V.constructor(V.buffer,V.byteOffset,L.__data.length)):(V.toArray(L.__data,X),X+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}h(d,"updateBufferData");function p(y,b,w,S){let M=y.value,R=b+"_"+w;if(S[R]===void 0)return typeof M=="number"||typeof M=="boolean"?S[R]=M:ArrayBuffer.isView(M)?S[R]=M.slice():S[R]=M.clone(),!0;{let v=S[R];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return S[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(v.equals(M)===!1)return v.copy(M),!0}}return!1}h(p,"hasUniformChanged");function x(y){let b=y.uniforms,w=0,S=16;for(let R=0,v=b.length;R<v;R++){let E=Array.isArray(b[R])?b[R]:[b[R]];for(let I=0,L=E.length;I<L;I++){let F=E[I],q=Array.isArray(F.value)?F.value:[F.value];for(let X=0,B=q.length;X<B;X++){let V=q[X],H=_(V),ct=w%S,ht=ct%H.boundary,bt=ct+ht;w+=ht,bt!==0&&S-bt<H.storage&&(w+=S-bt),F.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=w,w+=H.storage}}}let M=w%S;return M>0&&(w+=S-M),y.__size=w,y.__cache={},this}h(x,"prepareUniformsGroup");function _(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),b}h(_,"getUniformSize");function g(y){let b=y.target;b.removeEventListener("dispose",g);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}h(g,"onUniformsGroupsDispose");function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return h(m,"dispose"),{bind:l,update:c,dispose:m}}h(b2,"WebGLUniformsGroups");var S2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function w2(){return zi===null&&(zi=new la(S2,16,16,Ys,Mn),zi.name="DFG_LUT",zi.minFilter=pn,zi.magFilter=pn,zi.wrapS=Ui,zi.wrapT=Ui,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}h(w2,"getDFGLUT");var Gh=class{static{h(this,"WebGLRenderer")}constructor(t={}){let{canvas:e=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Hn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=p,g=new Set([ah,rh,sh]),m=new Set([Hn,wi,ga,xa,eh,nh]),y=new Uint32Array(4),b=new Int32Array(4),w=new U,S=null,M=null,R=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,F=null;this._outputColorSpace=qe;let q=0,X=0,B=null,V=-1,H=null,ct=new Be,ht=new Be,bt=null,Pt=new at(0),Bt=0,fe=e.width,Se=e.height,se=1,et=null,wt=null,pt=new Be(0,0,fe,Se),Vt=new Be(0,0,fe,Se),Qt=!1,Jt=new ca,we=!1,jt=!1,it=new Ot,ut=new U,st=new Be,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function te(){return B===null?se:1}h(te,"getTargetPixelRatio");let N=n;function re(C,z){return e.getContext(C,z)}h(re,"getContext");try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"184"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",le,!1),N===null){let z="webgl2";if(N=re(z,C),N===null)throw re(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw $t("WebGLRenderer: "+C.message),C}let zt,ee,ft,Re,P,T,G,j,rt,dt,xt,J,tt,Rt,Ut,vt,mt,ae,de,Ae,O,gt,Q;function It(){zt=new Iv(N),zt.init(),O=new x2(N,zt),ee=new Sv(N,zt,t,O),ft=new m2(N,zt),ee.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Re=new Uv(N),P=new e2,T=new g2(N,zt,ft,P,ee,O,Re),G=new Pv(I),j=new O1(N),gt=new Mv(N,j),rt=new Lv(N,j,Re,gt),dt=new Fv(N,rt,j,gt,Re),ae=new Nv(N,ee,T),Ut=new wv(P),xt=new t2(I,G,zt,ee,gt,Ut),J=new M2(I,P),tt=new i2,Rt=new c2(zt),mt=new yv(I,G,ft,dt,x,l),vt=new p2(I,dt,ee),Q=new b2(N,Re,ee,ft),de=new bv(N,zt,Re),Ae=new Dv(N,zt,Re),Re.programs=xt.programs,I.capabilities=ee,I.extensions=zt,I.properties=P,I.renderLists=tt,I.shadowMap=vt,I.state=ft,I.info=Re}h(It,"initGLContext"),It(),_!==Hn&&(E=new Ov(_,e.width,e.height,s,r));let yt=new Zf(I,N);this.xr=yt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=zt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=zt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(C){C!==void 0&&(se=C,this.setSize(fe,Se,!1))},this.getSize=function(C){return C.set(fe,Se)},this.setSize=function(C,z,$=!0){if(yt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=C,Se=z,e.width=Math.floor(C*se),e.height=Math.floor(z*se),$===!0&&(e.style.width=C+"px",e.style.height=z+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(fe*se,Se*se).floor()},this.setDrawingBufferSize=function(C,z,$){fe=C,Se=z,se=$,e.width=Math.floor(C*$),e.height=Math.floor(z*$),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(_===Hn){$t("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){qt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ct)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,z,$,Y){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,z,$,Y),ft.viewport(ct.copy(pt).multiplyScalar(se).round())},this.getScissor=function(C){return C.copy(Vt)},this.setScissor=function(C,z,$,Y){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,z,$,Y),ft.scissor(ht.copy(Vt).multiplyScalar(se).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(C){ft.setScissorTest(Qt=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){wt=C},this.getClearColor=function(C){return C.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,$=!0){let Y=0;if(C){let Z=!1;if(B!==null){let Et=B.texture.format;Z=g.has(Et)}if(Z){let Et=B.texture.type,Nt=m.has(Et),Tt=mt.getClearColor(),kt=mt.getClearAlpha(),Wt=Tt.r,ce=Tt.g,xe=Tt.b;Nt?(y[0]=Wt,y[1]=ce,y[2]=xe,y[3]=kt,N.clearBufferuiv(N.COLOR,0,y)):(b[0]=Wt,b[1]=ce,b[2]=xe,b[3]=kt,N.clearBufferiv(N.COLOR,0,b))}else Y|=N.COLOR_BUFFER_BIT}z&&(Y|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",le,!1),mt.dispose(),tt.dispose(),Rt.dispose(),P.dispose(),G.dispose(),dt.dispose(),gt.dispose(),Q.dispose(),xt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Jd),yt.removeEventListener("sessionend",Kd),ar.stop()};function lt(C){C.preventDefault(),lo("WebGLRenderer: Context Lost."),L=!0}h(lt,"onContextLost");function Gt(){lo("WebGLRenderer: Context Restored."),L=!1;let C=Re.autoReset,z=vt.enabled,$=vt.autoUpdate,Y=vt.needsUpdate,Z=vt.type;It(),Re.autoReset=C,vt.enabled=z,vt.autoUpdate=$,vt.needsUpdate=Y,vt.type=Z}h(Gt,"onContextRestore");function le(C){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}h(le,"onContextCreationError");function je(C){let z=C.target;z.removeEventListener("dispose",je),Ue(z)}h(je,"onMaterialDispose");function Ue(C){ji(C),P.remove(C)}h(Ue,"deallocateMaterial");function ji(C){let z=P.get(C).programs;z!==void 0&&(z.forEach(function($){xt.releaseProgram($)}),C.isShaderMaterial&&xt.releaseShaderCache(C))}h(ji,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(C,z,$,Y,Z,Et){z===null&&(z=At);let Nt=Z.isMesh&&Z.matrixWorld.determinant()<0,Tt=Mg(C,z,$,Y,Z);ft.setMaterial(Y,Nt);let kt=$.index,Wt=1;if(Y.wireframe===!0){if(kt=rt.getWireframeAttribute($),kt===void 0)return;Wt=2}let ce=$.drawRange,xe=$.attributes.position,Xt=ce.start*Wt,Ne=(ce.start+ce.count)*Wt;Et!==null&&(Xt=Math.max(Xt,Et.start*Wt),Ne=Math.min(Ne,(Et.start+Et.count)*Wt)),kt!==null?(Xt=Math.max(Xt,0),Ne=Math.min(Ne,kt.count)):xe!=null&&(Xt=Math.max(Xt,0),Ne=Math.min(Ne,xe.count));let tn=Ne-Xt;if(tn<0||tn===1/0)return;gt.setup(Z,Y,Tt,$,kt);let Je,ze=de;if(kt!==null&&(Je=j.get(kt),ze=Ae,ze.setIndex(Je)),Z.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*te()),ze.setMode(N.LINES)):ze.setMode(N.TRIANGLES);else if(Z.isLine){let Rn=Y.linewidth;Rn===void 0&&(Rn=1),ft.setLineWidth(Rn*te()),Z.isLineSegments?ze.setMode(N.LINES):Z.isLineLoop?ze.setMode(N.LINE_LOOP):ze.setMode(N.LINE_STRIP)}else Z.isPoints?ze.setMode(N.POINTS):Z.isSprite&&ze.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))ze.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Rn=Z._multiDrawStarts,Dt=Z._multiDrawCounts,Xn=Z._multiDrawCount,Te=kt?j.get(kt).bytesPerElement:1,si=P.get(Y).currentProgram.getUniforms();for(let Pi=0;Pi<Xn;Pi++)si.setValue(N,"_gl_DrawID",Pi),ze.render(Rn[Pi]/Te,Dt[Pi])}else if(Z.isInstancedMesh)ze.renderInstances(Xt,tn,Z.count);else if($.isInstancedBufferGeometry){let Rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Dt=Math.min($.instanceCount,Rn);ze.renderInstances(Xt,tn,Dt)}else ze.render(Xt,tn)};function Ri(C,z,$){C.transparent===!0&&C.side===Ie&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,Rl(C,z,$),C.side=os,C.needsUpdate=!0,Rl(C,z,$),C.side=Ie):Rl(C,z,$)}h(Ri,"prepareMaterial"),this.compile=function(C,z,$=null){$===null&&($=C),M=Rt.get($),M.init(z),v.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),C!==$&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights();let Y=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Nt=0;Nt<Et.length;Nt++){let Tt=Et[Nt];Ri(Tt,$,Z),Y.add(Tt)}else Ri(Et,$,Z),Y.add(Et)}),M=v.pop(),Y},this.compileAsync=function(C,z,$=null){let Y=this.compile(C,z,$);return new Promise(Z=>{function Et(){if(Y.forEach(function(Nt){P.get(Nt).currentProgram.isReady()&&Y.delete(Nt)}),Y.size===0){Z(C);return}setTimeout(Et,10)}h(Et,"checkMaterialsReady"),zt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let wu=null;function vg(C){wu&&wu(C)}h(vg,"onAnimationFrame");function Jd(){ar.stop()}h(Jd,"onXRSessionStart");function Kd(){ar.start()}h(Kd,"onXRSessionEnd");let ar=new im;ar.setAnimationLoop(vg),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(C){wu=C,yt.setAnimationLoop(C),C===null?ar.stop():ar.start()},yt.addEventListener("sessionstart",Jd),yt.addEventListener("sessionend",Kd),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(C,z);let $=yt.enabled===!0&&yt.isPresenting===!0,Y=E!==null&&(B===null||$)&&E.begin(I,B);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,z,B),M=Rt.get(C,v.length),M.init(z),M.state.textureUnits=T.getTextureUnits(),v.push(M),it.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Jt.setFromProjectionMatrix(it,vi,z.reversedDepth),jt=this.localClippingEnabled,we=Ut.init(this.clippingPlanes,jt),S=tt.get(C,R.length),S.init(),R.push(S),yt.enabled===!0&&yt.isPresenting===!0){let Nt=I.xr.getDepthSensingMesh();Nt!==null&&Tu(Nt,z,-1/0,I.sortObjects)}Tu(C,z,0,I.sortObjects),S.finish(),I.sortObjects===!0&&S.sort(et,wt),Mt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Mt&&mt.addToRenderList(S,C),this.info.render.frame++,we===!0&&Ut.beginShadows();let Z=M.state.shadowsArray;if(vt.render(Z,C,z),we===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&E.hasRenderPass())===!1){let Nt=S.opaque,Tt=S.transmissive;if(M.setupLights(),z.isArrayCamera){let kt=z.cameras;if(Tt.length>0)for(let Wt=0,ce=kt.length;Wt<ce;Wt++){let xe=kt[Wt];jd(Nt,Tt,C,xe)}Mt&&mt.render(C);for(let Wt=0,ce=kt.length;Wt<ce;Wt++){let xe=kt[Wt];Qd(S,C,xe,xe.viewport)}}else Tt.length>0&&jd(Nt,Tt,C,z),Mt&&mt.render(C),Qd(S,C,z)}B!==null&&X===0&&(T.updateMultisampleRenderTarget(B),T.updateRenderTargetMipmap(B)),Y&&E.end(I),C.isScene===!0&&C.onAfterRender(I,C,z),gt.resetDefaultState(),V=-1,H=null,v.pop(),v.length>0?(M=v[v.length-1],T.setTextureUnits(M.state.textureUnits),we===!0&&Ut.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,R.pop(),R.length>0?S=R[R.length-1]:S=null,F!==null&&F.renderEnd()};function Tu(C,z,$,Y){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLightProbeGrid)M.pushLightProbeGrid(C);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Jt.intersectsSprite(C)){Y&&st.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);let Nt=dt.update(C),Tt=C.material;Tt.visible&&S.push(C,Nt,Tt,$,st.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Jt.intersectsObject(C))){let Nt=dt.update(C),Tt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),st.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),st.copy(Nt.boundingSphere.center)),st.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Tt)){let kt=Nt.groups;for(let Wt=0,ce=kt.length;Wt<ce;Wt++){let xe=kt[Wt],Xt=Tt[xe.materialIndex];Xt&&Xt.visible&&S.push(C,Nt,Xt,$,st.z,xe)}}else Tt.visible&&S.push(C,Nt,Tt,$,st.z,null)}}let Et=C.children;for(let Nt=0,Tt=Et.length;Nt<Tt;Nt++)Tu(Et[Nt],z,$,Y)}h(Tu,"projectObject");function Qd(C,z,$,Y){let{opaque:Z,transmissive:Et,transparent:Nt}=C;M.setupLightsView($),we===!0&&Ut.setGlobalState(I.clippingPlanes,$),Y&&ft.viewport(ct.copy(Y)),Z.length>0&&Cl(Z,z,$),Et.length>0&&Cl(Et,z,$),Nt.length>0&&Cl(Nt,z,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}h(Qd,"renderScene");function jd(C,z,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Xt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new nn(1,1,{generateMipmaps:!0,type:Xt?Mn:Hn,minFilter:Oi,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Et=M.state.transmissionRenderTarget[Y.id],Nt=Y.viewport||ct;Et.setSize(Nt.z*I.transmissionResolutionScale,Nt.w*I.transmissionResolutionScale);let Tt=I.getRenderTarget(),kt=I.getActiveCubeFace(),Wt=I.getActiveMipmapLevel();I.setRenderTarget(Et),I.getClearColor(Pt),Bt=I.getClearAlpha(),Bt<1&&I.setClearColor(16777215,.5),I.clear(),Mt&&mt.render($);let ce=I.toneMapping;I.toneMapping=Si;let xe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),we===!0&&Ut.setGlobalState(I.clippingPlanes,Y),Cl(C,$,Y),T.updateMultisampleRenderTarget(Et),T.updateRenderTargetMipmap(Et),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ne=0,tn=z.length;Ne<tn;Ne++){let Je=z[Ne],{object:ze,geometry:Rn,material:Dt,group:Xn}=Je;if(Dt.side===Ie&&ze.layers.test(Y.layers)){let Te=Dt.side;Dt.side=Tn,Dt.needsUpdate=!0,t0(ze,$,Y,Rn,Dt,Xn),Dt.side=Te,Dt.needsUpdate=!0,Xt=!0}}Xt===!0&&(T.updateMultisampleRenderTarget(Et),T.updateRenderTargetMipmap(Et))}I.setRenderTarget(Tt,kt,Wt),I.setClearColor(Pt,Bt),xe!==void 0&&(Y.viewport=xe),I.toneMapping=ce}h(jd,"renderTransmissionPass");function Cl(C,z,$){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Et=C.length;Z<Et;Z++){let Nt=C[Z],{object:Tt,geometry:kt,group:Wt}=Nt,ce=Nt.material;ce.allowOverride===!0&&Y!==null&&(ce=Y),Tt.layers.test($.layers)&&t0(Tt,z,$,kt,ce,Wt)}}h(Cl,"renderObjects");function t0(C,z,$,Y,Z,Et){C.onBeforeRender(I,z,$,Y,Z,Et),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(I,z,$,Y,C,Et),Z.transparent===!0&&Z.side===Ie&&Z.forceSinglePass===!1?(Z.side=Tn,Z.needsUpdate=!0,I.renderBufferDirect($,z,Y,Z,C,Et),Z.side=os,Z.needsUpdate=!0,I.renderBufferDirect($,z,Y,Z,C,Et),Z.side=Ie):I.renderBufferDirect($,z,Y,Z,C,Et),C.onAfterRender(I,z,$,Y,Z,Et)}h(t0,"renderObject");function Rl(C,z,$){z.isScene!==!0&&(z=At);let Y=P.get(C),Z=M.state.lights,Et=M.state.shadowsArray,Nt=Z.state.version,Tt=xt.getParameters(C,Z.state,Et,z,$,M.state.lightProbeGridArray),kt=xt.getProgramCacheKey(Tt),Wt=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ce=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=G.get(C.envMap||Y.environment,ce),Y.envMapRotation=Y.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",je),Wt=new Map,Y.programs=Wt);let xe=Wt.get(kt);if(xe!==void 0){if(Y.currentProgram===xe&&Y.lightsStateVersion===Nt)return n0(C,Tt),xe}else Tt.uniforms=xt.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,$,Tt),C.onBeforeCompile(Tt,I),xe=xt.acquireProgram(Tt,kt),Wt.set(kt,xe),Y.uniforms=Tt.uniforms;let Xt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=Ut.uniform),n0(C,Tt),Y.needsLights=Sg(C),Y.lightsStateVersion=Nt,Y.needsLights&&(Xt.ambientLightColor.value=Z.state.ambient,Xt.lightProbe.value=Z.state.probe,Xt.directionalLights.value=Z.state.directional,Xt.directionalLightShadows.value=Z.state.directionalShadow,Xt.spotLights.value=Z.state.spot,Xt.spotLightShadows.value=Z.state.spotShadow,Xt.rectAreaLights.value=Z.state.rectArea,Xt.ltc_1.value=Z.state.rectAreaLTC1,Xt.ltc_2.value=Z.state.rectAreaLTC2,Xt.pointLights.value=Z.state.point,Xt.pointLightShadows.value=Z.state.pointShadow,Xt.hemisphereLights.value=Z.state.hemi,Xt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xt.spotLightMatrix.value=Z.state.spotLightMatrix,Xt.spotLightMap.value=Z.state.spotLightMap,Xt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.lightProbeGrid=M.state.lightProbeGridArray.length>0,Y.currentProgram=xe,Y.uniformsList=null,xe}h(Rl,"getProgram");function e0(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=va.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}h(e0,"getUniformList");function n0(C,z){let $=P.get(C);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}h(n0,"updateCommonMaterialProperties");function yg(C,z){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;w.setFromMatrixPosition(z.matrixWorld);for(let $=0,Y=C.length;$<Y;$++){let Z=C[$];if(Z.texture!==null&&Z.boundingBox.containsPoint(w))return Z}return null}h(yg,"findLightProbeGrid");function Mg(C,z,$,Y,Z){z.isScene!==!0&&(z=At),T.resetTextureUnits();let Et=z.fog,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Tt=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:_e.workingColorSpace,kt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Wt=G.get(Y.envMap||Nt,kt),ce=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xe=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xt=!!$.morphAttributes.position,Ne=!!$.morphAttributes.normal,tn=!!$.morphAttributes.color,Je=Si;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Je=I.toneMapping);let ze=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rn=ze!==void 0?ze.length:0,Dt=P.get(Y),Xn=M.state.lights;if(we===!0&&(jt===!0||C!==H)){let Ge=C===H&&Y.id===V;Ut.setState(Y,C,Ge)}let Te=!1;Y.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Xn.state.version||Dt.outputColorSpace!==Tt||Z.isBatchedMesh&&Dt.batching===!1||!Z.isBatchedMesh&&Dt.batching===!0||Z.isBatchedMesh&&Dt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Dt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Dt.instancing===!1||!Z.isInstancedMesh&&Dt.instancing===!0||Z.isSkinnedMesh&&Dt.skinning===!1||!Z.isSkinnedMesh&&Dt.skinning===!0||Z.isInstancedMesh&&Dt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Dt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Dt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Dt.instancingMorph===!1&&Z.morphTexture!==null||Dt.envMap!==Wt||Y.fog===!0&&Dt.fog!==Et||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Ut.numPlanes||Dt.numIntersection!==Ut.numIntersection)||Dt.vertexAlphas!==ce||Dt.vertexTangents!==xe||Dt.morphTargets!==Xt||Dt.morphNormals!==Ne||Dt.morphColors!==tn||Dt.toneMapping!==Je||Dt.morphTargetsCount!==Rn||!!Dt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Te=!0):(Te=!0,Dt.__version=Y.version);let si=Dt.currentProgram;Te===!0&&(si=Rl(Y,z,Z),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,si,Dt));let Pi=!1,Ts=!1,Nr=!1,ke=si.getUniforms(),en=Dt.uniforms;if(ft.useProgram(si.program)&&(Pi=!0,Ts=!0,Nr=!0),Y.id!==V&&(V=Y.id,Ts=!0),Dt.needsLights){let Ge=yg(M.state.lightProbeGridArray,Z);Dt.lightProbeGrid!==Ge&&(Dt.lightProbeGrid=Ge,Ts=!0)}if(Pi||H!==C){ft.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ke.setValue(N,"projectionMatrix",C.projectionMatrix),ke.setValue(N,"viewMatrix",C.matrixWorldInverse);let Es=ke.map.cameraPosition;Es!==void 0&&Es.setValue(N,ut.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&ke.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ke.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,Ts=!0,Nr=!0)}if(Dt.needsLights&&(Xn.state.directionalShadowMap.length>0&&ke.setValue(N,"directionalShadowMap",Xn.state.directionalShadowMap,T),Xn.state.spotShadowMap.length>0&&ke.setValue(N,"spotShadowMap",Xn.state.spotShadowMap,T),Xn.state.pointShadowMap.length>0&&ke.setValue(N,"pointShadowMap",Xn.state.pointShadowMap,T)),Z.isSkinnedMesh){ke.setOptional(N,Z,"bindMatrix"),ke.setOptional(N,Z,"bindMatrixInverse");let Ge=Z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ke.setValue(N,"boneTexture",Ge.boneTexture,T))}Z.isBatchedMesh&&(ke.setOptional(N,Z,"batchingTexture"),ke.setValue(N,"batchingTexture",Z._matricesTexture,T),ke.setOptional(N,Z,"batchingIdTexture"),ke.setValue(N,"batchingIdTexture",Z._indirectTexture,T),ke.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ke.setValue(N,"batchingColorTexture",Z._colorsTexture,T));let As=$.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&ae.update(Z,$,si),(Ts||Dt.receiveShadow!==Z.receiveShadow)&&(Dt.receiveShadow=Z.receiveShadow,ke.setValue(N,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(en.envMapIntensity.value=z.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=w2()),Ts){if(ke.setValue(N,"toneMappingExposure",I.toneMappingExposure),Dt.needsLights&&bg(en,Nr),Et&&Y.fog===!0&&J.refreshFogUniforms(en,Et),J.refreshMaterialUniforms(en,Y,se,Se,M.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.lightProbeGrid){let Ge=Dt.lightProbeGrid;en.probesSH.value=Ge.texture,en.probesMin.value.copy(Ge.boundingBox.min),en.probesMax.value.copy(Ge.boundingBox.max),en.probesResolution.value.copy(Ge.resolution)}va.upload(N,e0(Dt),en,T)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(va.upload(N,e0(Dt),en,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ke.setValue(N,"center",Z.center),ke.setValue(N,"modelViewMatrix",Z.modelViewMatrix),ke.setValue(N,"normalMatrix",Z.normalMatrix),ke.setValue(N,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ge=Y.uniformsGroups;for(let Es=0,Fr=Ge.length;Es<Fr;Es++){let i0=Ge[Es];Q.update(i0,si),Q.bind(i0,si)}}return si}h(Mg,"setProgram");function bg(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}h(bg,"markUniformsLightsNeedsUpdate");function Sg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}h(Sg,"materialNeedsLights"),this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,z,$){let Y=P.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),P.get(C.texture).__webglTexture=z,P.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let $=P.get(C);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0};let wg=N.createFramebuffer();this.setRenderTarget=function(C,z=0,$=0){B=C,q=z,X=$;let Y=null,Z=!1,Et=!1;if(C){let Tt=P.get(C);if(Tt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,Tt.__webglFramebuffer),ct.copy(C.viewport),ht.copy(C.scissor),bt=C.scissorTest,ft.viewport(ct),ft.scissor(ht),ft.setScissorTest(bt),V=-1;return}else if(Tt.__webglFramebuffer===void 0)T.setupRenderTarget(C);else if(Tt.__hasExternalTextures)T.rebindTextures(C,P.get(C.texture).__webglTexture,P.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ce=C.depthTexture;if(Tt.__boundDepthTexture!==ce){if(ce!==null&&P.has(ce)&&(C.width!==ce.image.width||C.height!==ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(C)}}let kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Et=!0);let Wt=P.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?Y=Wt[z][$]:Y=Wt[z],Z=!0):C.samples>0&&T.useMultisampledRTT(C)===!1?Y=P.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?Y=Wt[$]:Y=Wt,ct.copy(C.viewport),ht.copy(C.scissor),bt=C.scissorTest}else ct.copy(pt).multiplyScalar(se).floor(),ht.copy(Vt).multiplyScalar(se).floor(),bt=Qt;if($!==0&&(Y=wg),ft.bindFramebuffer(N.FRAMEBUFFER,Y)&&ft.drawBuffers(C,Y),ft.viewport(ct),ft.scissor(ht),ft.setScissorTest(bt),Z){let Tt=P.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Tt.__webglTexture,$)}else if(Et){let Tt=z;for(let kt=0;kt<C.textures.length;kt++){let Wt=P.get(C.textures[kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+kt,Wt.__webglTexture,$,Tt)}}else if(C!==null&&$!==0){let Tt=P.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tt.__webglTexture,$)}V=-1},this.readRenderTargetPixels=function(C,z,$,Y,Z,Et,Nt,Tt=0){if(!(C&&C.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){ft.bindFramebuffer(N.FRAMEBUFFER,kt);try{let Wt=C.textures[Tt],ce=Wt.format,xe=Wt.type;if(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Tt),!ee.textureFormatReadable(ce)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(xe)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-Y&&$>=0&&$<=C.height-Z&&N.readPixels(z,$,Y,Z,O.convert(ce),O.convert(xe),Et)}finally{let Wt=B!==null?P.get(B).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,z,$,Y,Z,Et,Nt,Tt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt)if(z>=0&&z<=C.width-Y&&$>=0&&$<=C.height-Z){ft.bindFramebuffer(N.FRAMEBUFFER,kt);let Wt=C.textures[Tt],ce=Wt.format,xe=Wt.type;if(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Tt),!ee.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.bufferData(N.PIXEL_PACK_BUFFER,Et.byteLength,N.STREAM_READ),N.readPixels(z,$,Y,Z,O.convert(ce),O.convert(xe),0);let Ne=B!==null?P.get(B).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Ne);let tn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ap(N,tn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Et),N.deleteBuffer(Xt),N.deleteSync(tn),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(C.image.width*Y),Et=Math.floor(C.image.height*Y),Nt=z!==null?z.x:0,Tt=z!==null?z.y:0;T.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Nt,Tt,Z,Et),ft.unbindTexture()};let Tg=N.createFramebuffer(),Ag=N.createFramebuffer();this.copyTextureToTexture=function(C,z,$=null,Y=null,Z=0,Et=0){let Nt,Tt,kt,Wt,ce,xe,Xt,Ne,tn,Je=C.isCompressedTexture?C.mipmaps[Et]:C.image;if($!==null)Nt=$.max.x-$.min.x,Tt=$.max.y-$.min.y,kt=$.isBox3?$.max.z-$.min.z:1,Wt=$.min.x,ce=$.min.y,xe=$.isBox3?$.min.z:0;else{let en=Math.pow(2,-Z);Nt=Math.floor(Je.width*en),Tt=Math.floor(Je.height*en),C.isDataArrayTexture?kt=Je.depth:C.isData3DTexture?kt=Math.floor(Je.depth*en):kt=1,Wt=0,ce=0,xe=0}Y!==null?(Xt=Y.x,Ne=Y.y,tn=Y.z):(Xt=0,Ne=0,tn=0);let ze=O.convert(z.format),Rn=O.convert(z.type),Dt;z.isData3DTexture?(T.setTexture3D(z,0),Dt=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(T.setTexture2DArray(z,0),Dt=N.TEXTURE_2D_ARRAY):(T.setTexture2D(z,0),Dt=N.TEXTURE_2D),ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let Xn=ft.getParameter(N.UNPACK_ROW_LENGTH),Te=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),si=ft.getParameter(N.UNPACK_SKIP_PIXELS),Pi=ft.getParameter(N.UNPACK_SKIP_ROWS),Ts=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,Je.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),ft.pixelStorei(N.UNPACK_SKIP_ROWS,ce),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,xe);let Nr=C.isDataArrayTexture||C.isData3DTexture,ke=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let en=P.get(C),As=P.get(z),Ge=P.get(en.__renderTarget),Es=P.get(As.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Ge.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Es.__webglFramebuffer);for(let Fr=0;Fr<kt;Fr++)Nr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,P.get(C).__webglTexture,Z,xe+Fr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,P.get(z).__webglTexture,Et,tn+Fr)),N.blitFramebuffer(Wt,ce,Nt,Tt,Xt,Ne,Nt,Tt,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||P.has(C)){let en=P.get(C),As=P.get(z);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Tg),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ag);for(let Ge=0;Ge<kt;Ge++)Nr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,en.__webglTexture,Z,xe+Ge):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,en.__webglTexture,Z),ke?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,As.__webglTexture,Et,tn+Ge):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,As.__webglTexture,Et),Z!==0?N.blitFramebuffer(Wt,ce,Nt,Tt,Xt,Ne,Nt,Tt,N.COLOR_BUFFER_BIT,N.NEAREST):ke?N.copyTexSubImage3D(Dt,Et,Xt,Ne,tn+Ge,Wt,ce,Nt,Tt):N.copyTexSubImage2D(Dt,Et,Xt,Ne,Wt,ce,Nt,Tt);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ke?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Dt,Et,Xt,Ne,tn,Nt,Tt,kt,ze,Rn,Je.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,Et,Xt,Ne,tn,Nt,Tt,kt,ze,Je.data):N.texSubImage3D(Dt,Et,Xt,Ne,tn,Nt,Tt,kt,ze,Rn,Je):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Et,Xt,Ne,Nt,Tt,ze,Rn,Je.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Et,Xt,Ne,Je.width,Je.height,ze,Je.data):N.texSubImage2D(N.TEXTURE_2D,Et,Xt,Ne,Nt,Tt,ze,Rn,Je);ft.pixelStorei(N.UNPACK_ROW_LENGTH,Xn),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,si),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Pi),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,Ts),Et===0&&z.generateMipmaps&&N.generateMipmap(Dt),ft.unbindTexture()},this.initRenderTarget=function(C){P.get(C).__webglFramebuffer===void 0&&T.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?T.setTextureCube(C,0):C.isData3DTexture?T.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?T.setTexture2DArray(C,0):T.setTexture2D(C,0),ft.unbindTexture()},this.resetState=function(){q=0,X=0,B=null,ft.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var D=h((i=0,t=0,e=0)=>new U(i,t,e),"V"),Vi;async function um(){let i=new Image;i.src="d/tex.webp",await i.decode();let t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0}),s=10,r=new Uint8Array(t*t*4*s);for(let a=0;a<s;a++)n.drawImage(i,0,-a*t),r.set(n.getImageData(0,0,t,t).data,a*t*t*4);return Vi=new pr(r,t,t,s),Vi.wrapS=Vi.wrapT=ea,Vi.minFilter=Oi,Vi.magFilter=pn,Vi.generateMipmaps=!0,Vi.anisotropy=4,Vi.needsUpdate=!0,Vi}h(um,"loadTex");var T2=h(i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e},"b64");async function Xh(i){let t=await new Response(new Blob([T2(i.z)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=i.nv,n=0,s=new Uint16Array(t,n,e*3);n+=e*6;let r=new Int16Array(t,n,e*2);n+=e*4;let a=e>=65536,o=a?new Uint32Array(t.slice(n,n+i.nt*12)):new Uint16Array(t,n,i.nt*3);n+=i.nt*(a?12:6);let l=new Int8Array(t,n,e*3);n+=e*3;let c=new Uint8Array(t,n,e*4);n+=e*4;let u=new Float32Array(e*3),f=new Float32Array(e*2);for(let _=0;_<e*3;_++)u[_]=i.lo[_%3]+s[_]/65535*i.sc;for(let _=0;_<e*2;_++)f[_]=r[_]/32767*i.ul;let d=new he;d.setAttribute("position",new ne(u,3));let p=new Int8Array(e*4);for(let _=0;_<e;_++)p[_*4]=l[_*3],p[_*4+1]=l[_*3+1],p[_*4+2]=l[_*3+2];d.setAttribute("normal",new gr(new aa(p,4),3,0,!0)),d.setAttribute("duv",new ne(f,2));let x=new Float32Array(e*4);for(let _=0;_<e*4;_++)x[_]=_%4<2?c[_]/255:c[_];return d.setAttribute("aux",new ne(x,4)),i.sk&&(d.setAttribute("skinIndex",new ne(new Uint8Array(t,n,e*4),4)),n+=e*4,d.setAttribute("skinWeight",new ne(new Uint8Array(t,n,e*4),4,!0))),d.setIndex(new ne(o,1)),d}h(Xh,"unpack");var A2=[1,1,0,0,1,0,0,0],hm=[.44,.36,.72,.95,.6,.62,.95,.5],E2=[3.1,3.4,5.5,9,8.6,5,3,1],$f={t:{value:0},glow:{value:1}};function Er(i,t={}){let e=[i.ham?1:0,i.eng?2:0,4,5,3,t.ex??(i.wood?6:7),0,0],n=[...E2];i.eng&&(n[1]=9),i.wood&&(n[5]=2.6),t.ex===8&&(n[5]=5);let s=[...i.c];for(;s.length<8;)s.push(s.length===6?"#050505":"#ffffff");let r=s.map(l=>new at(l));r[7].multiplyScalar(2.1);let a=new Ve({side:Ie}),o={uT:{value:Vi},uC:{value:r},uM:{value:A2},uR:{value:t.skin?hm.map((l,c)=>c===6?.18:.6):hm},uS:{value:n},uB:{value:t.bump||[i.ham?.08:.2,i.eng?.55:.25,.5,.42,.8,.45,.2,0]},uL:{value:e},uRust:{value:i.rust||0},uGr:{value:i.grime||0},uBl:{value:0},uPulse:$f.glow};return a.userData.u=o,a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 duv;attribute vec4 aux;varying vec2 vD;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=duv;vA=aux;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform vec3 uC[8];uniform float uB[8],uM[8],uR[8],uS[8],uL[8],uRust,uGr,uBl,uPulse;varying vec2 vD;varying vec4 vA;float gM,gR;vec3 gN;`).replace("#include <color_fragment>",`int k=int(vA.z+.5);vec2 q=vD*uS[k];vec3 d=texture(uT,vec3(q,uL[k])).rgb;vec3 w1=texture(uT,vec3(vD*1.7+.31,0.)).rgb;vec3 w2=texture(uT,vec3(vD*.83+vec2(.6,.13),8.)).rgb;gN=d;
float ao=vA.x,cav=1.-ao;float met=uM[k];vec3 c=uC[k]*mix(.62,1.22,d.b);
float edge=vA.y*smoothstep(.25,.6,w1.b+.15);c=mix(c,c*1.7+.10*met,edge*(met>.5?.75:.25));
float gr=clamp((cav*1.25+w2.b*.55-.42)*1.5,0.,1.)*uGr;c=mix(c,vec3(.018,.014,.011),gr*.86);
float ru=met>.5?smoothstep(1.02-uRust*.42,1.20-uRust*.42,w1.b*.62+w2.b*.55+cav*.30):0.;vec3 rc=mix(vec3(.16,.055,.022),vec3(.30,.12,.045),d.b);c=mix(c,rc*(.55+.5*w2.b),ru*.9);
float far=smoothstep(.25,.95,max(length(dFdx(q)),length(dFdy(q)))*16.);if(k==4)c*=mix(.8,.42,far);gM=met*(1.-.85*ru)*(1.-.55*gr);gR=clamp(uR[k]+(.5-d.b)*.34+(k==0?.10*w2.b:0.)+gr*.28+ru*.42-edge*.10+(w2.b-.5)*.18,.12,1.);if(k==4)gR=mix(gR,.86,far);if(uBl>.001){vec3 b1=texture(uT,vec3(vD*.37+vec2(.13,.71),8.)).rgb;vec3 b2=texture(uT,vec3(vD*1.15+vec2(.4,.2),0.)).rgb;float b=b1.b*.75+w2.b*.35+b2.b*.22+cav*.15;float th=mix(1.12,.52,uBl);float bl=smoothstep(th,th+.07,b);c=mix(c,mix(vec3(.095,.004,.003),vec3(.028,.002,.002),smoothstep(th+.05,th+.3,b)),bl*.96);gM*=1.-bl;gR=mix(gR,.30+.28*b2.b,bl);}
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","{vec2 p=q;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=gN*2.-1.;n.xy*=uB[k];vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*max(n.z,.3);float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}").replace("#include <aomap_fragment>","{float o=mix(.10,1.,pow(vA.x,1.35));reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o*(.35+.65*vA.x);reflectedLight.directSpecular*=mix(.35,1.,vA.x);reflectedLight.directDiffuse*=mix(.55,1.,vA.x);}").replace("#include <opaque_fragment>",`if(!(dot(outgoingLight,vec3(1.))<400.))outgoingLight=vec3(.02);
#include <opaque_fragment>`).replace("#include <emissivemap_fragment>","if(k==7)totalEmissiveRadiance+=uC[7]*uPulse;")},a.customProgramCacheKey=()=>"forge",a}h(Er,"forge");var ei=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new $e(i)})();var Pe=h((i,t,e,n,s,r,a,o,l,c,u={})=>({n:i,l:t,w:e,f:n,sh:s,col:r,p:a,a:o,b:l,c,...u}),"C"),Jf=[Pe("Burial Shroud",1.15,.17,.5,"tatter",0,"plain","#4a4338","#2b261f","#6b6250"),Pe("Road Cloak",.95,.18,.6,"full",0,"hem","#3b2f22","#1f1812","#5a4a34"),Pe("Levy Half-Cape",.8,.12,.5,"half",0,"stripe","#4d1a15","#25100d","#7a6a50"),Pe("Bandit Strips",1,.18,.5,"strips",0,"plain","#3a3d34","#1d1f1a","#56584a"),Pe("Wolfhide",.85,.19,.5,"round","fur","fur","#4a3b2c","#241b13","#7a6750",{fb:4}),Pe("Gallows Red",1.22,.18,.65,"tatter",0,"plain","#5a1712","#210a08","#7d2a20"),Pe("Mail Mantle",.6,.2,.5,"round",0,"mail","#6b6f73","#33363a","#8a8e92",{fb:3,m:1}),Pe("Tanner's Hide",1.02,.18,.45,"swallow","mantle","patch","#4a2f1e","#24160d","#6b4a30",{fb:4}),Pe("Penitent Cross",1.2,.18,.6,"full",0,"emblem","#2c2b29","#141312","#8d8470",{e:"cross"}),Pe("Bear of Karth",1.2,.2,.55,"tatter","fur","fur","#2d231b","#130e0a","#5a4836",{fb:4}),Pe("Ashfall",1.28,.18,.7,"tatter",0,"burn","#1c1b1e","#09090a","#ff5a1c",{g:1}),Pe("Raven Feathers",1.1,.2,.55,"round","feather","feather","#17181f","#08080c","#39405a"),Pe("Split Night",1.34,.18,.6,"split",0,"hem","#131218","#060608","#4a4256"),Pe("Bone Banner",1.25,.17,.5,"tatter","spikes","emblem","#1d1714","#0c0908","#a89a7c",{e:"skull"}),Pe("Widow's Web",1.3,.18,.8,"lace",0,"web","#1c1524","#0a070e","#6a5484"),Pe("Drake Wing",1.15,.21,.75,"wing","scale","vein","#2b1512","#120706","#6e2c1c",{fb:4}),Pe("Blood Oath",1.36,.19,.75,"full","mantle","rune","#3b090d","#150305","#ff2a3a",{g:1}),Pe("Plague Wrap",1.2,.18,.5,"strips","hood","patch","#2f3426","#14170f","#5b6444"),Pe("Starless",1.4,.2,.85,"full","spikes","stars","#0c0d18","#040409","#8a8fd0",{g:1}),Pe("Dread Pall",1.42,.21,.9,"tatter","feather","burn","#0e0c12","#040306","#8a5cff",{g:1}),Pe("Banneret Blue",1.1,.18,.6,"full",0,"hem","#1d4152","#0e222c","#c09a48"),Pe("Vale Checker",1.2,.18,.65,"full",0,"check","#7a1f1a","#c9bd9c","#b08a3e"),Pe("Lion Standard",1.3,.19,.7,"full","mantle","emblem","#6b1512","#2c0907","#d0a24c",{e:"lion"}),Pe("Storm Pennon",1.34,.18,.7,"split",0,"chevron","#14304a","#0a1824","#b9c9d4"),Pe("Tidecaller",1.3,.2,.75,"round","scale","scale","#17525a","#08242a","#7fd0c8"),Pe("Ermine Mantle",1.36,.2,.8,"full","ermine","emblem","#4a0d1c","#1f050b","#d8b45c",{e:"crown"}),Pe("Sunburst",1.36,.2,.8,"full","mantle","sun","#8a5a1c","#4a2c0c","#f0cf7c"),Pe("Choir White",1.44,.2,.95,"full",0,"rune","#cfc8b4","#8f8872","#ffd36a",{g:1}),Pe("Seraph Plumes",1.4,.22,.9,"wing","feather","feather","#d4cfc0","#8d8674","#f4e4b0",{lt:1}),Pe("The Last Train",1.46,.23,1.25,"full","ermine","royal","#3a0d16","#160408","#e0b452",{g:1,e:"crown"})],el=h(i=>()=>(i=i*16807%2147483647)/2147483647,"rng");function qh(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.fillStyle=i.strokeStyle=r,i.lineWidth=.12,i.lineCap="round",i.lineJoin="round";let a=h((...o)=>{i.beginPath(),o.forEach(([l,c],u)=>u?i.lineTo(l,c):i.moveTo(l,c)),i.closePath(),i.fill()},"P");if(t==="cross"&&a([-.12,-1],[.12,-1],[.16,-.25],[.62,-.32],[.62,-.02],[.16,-.08],[.12,1.1],[-.12,1.1],[-.16,-.08],[-.62,-.02],[-.62,-.32],[-.16,-.25]),t==="skull"){i.beginPath(),i.arc(0,-.15,.62,0,7),i.fill(),i.fillRect(-.34,.2,.68,.55),i.fillStyle=i.strokeStyle="#0c0907";for(let o of[-1,1])i.beginPath(),i.arc(o*.25,-.08,.17,0,7),i.fill();a([0,.12],[.09,.32],[-.09,.32]);for(let o of[-.17,0,.17])i.lineWidth=.05,i.beginPath(),i.moveTo(o,.48),i.lineTo(o,.78),i.stroke()}if(t==="crown"){a([-.8,.45],[-.9,-.45],[-.45,0],[0,-.75],[.45,0],[.9,-.45],[.8,.45]);for(let o of[-.9,0,.9])i.beginPath(),i.arc(o,o?-.55:-.86,.12,0,7),i.fill();i.fillRect(-.8,.55,1.6,.16)}if(t==="lion"){for(let o=0;o<16;o++){let l=o/16*6.283;a([Math.cos(l-.2)*.55,Math.sin(l-.2)*.55],[Math.cos(l)*1,Math.sin(l)*1],[Math.cos(l+.2)*.55,Math.sin(l+.2)*.55])}i.beginPath(),i.arc(0,0,.6,0,7),i.fill(),i.fillStyle=i.strokeStyle="#1a0805";for(let o of[-1,1])a([o*.12,-.12],[o*.38,-.24],[o*.34,-.06]);a([-.14,.1],[.14,.1],[0,.26]),i.lineWidth=.06,i.beginPath(),i.moveTo(0,.26),i.lineTo(0,.4),i.moveTo(-.25,.42),i.quadraticCurveTo(0,.56,.25,.42),i.stroke()}i.restore()}h(qh,"emblem");function C2(i,t){let s=document.createElement("canvas");s.width=384,s.height=640;let r=document.createElement("canvas");r.width=384/2,r.height=640/2;let a=s.getContext("2d"),o=el(977+t*131),l=a.createLinearGradient(0,0,0,640);l.addColorStop(0,i.a),l.addColorStop(.55,i.a),l.addColorStop(1,i.b),a.fillStyle=l,a.fillRect(0,0,384,640);let c=h((S,M=10)=>{a.strokeStyle=i.c,a.lineWidth=S,a.strokeRect(M,-40,384-2*M,680-M)},"hem"),u=h((S,M,R)=>{for(let v=S;v>=0;v--)for(let E=-1;E<=M;E++)R((E+(v%2?.5:0)+.5)/M*384,v/S*640,384/M,640/S,o())},"row");if(i.p==="hem"&&(c(12,14),c(3,30)),i.p==="stripe"){a.fillStyle=i.c;for(let S=0;S<3;S++)a.fillRect(384*(.2+.28*S),0,14,640)}if((i.p==="emblem"||i.p==="royal")&&(c(10,14),c(3,28),qh(a,i.e,384/2,640*.36,384*.24,i.c)),i.p==="royal"&&(a.globalAlpha=.55,u(9,5,(S,M)=>{Math.hypot(S-384/2,(M-640*.36)*.9)>384*.36&&qh(a,"cross",S,M,13,i.c)}),a.globalAlpha=1),i.p==="check"){for(let M=0;M<384/48;M++)for(let R=0;R<640/48;R++)(M+R)%2&&(a.fillStyle=i.b,a.fillRect(M*48,R*48,48,48));c(12,8)}if(i.p==="chevron"){a.strokeStyle=i.c,a.lineWidth=20;for(let S=0;S<5;S++)a.beginPath(),a.moveTo(-10,90+S*125),a.lineTo(384/2,160+S*125),a.lineTo(394,90+S*125),a.stroke();c(5,8)}if(i.p==="fur")for(let S=0;S<5200;S++){let M=o()*384,R=o()*640;a.strokeStyle=o()<.35?i.c:o()<.5?i.b:i.a,a.globalAlpha=.55,a.lineWidth=1.4,a.beginPath(),a.moveTo(M,R),a.quadraticCurveTo(M+(o()-.5)*8,R+10,M+(o()-.5)*12,R+16+o()*12),a.stroke()}if(a.globalAlpha=1,i.p==="mail"&&(a.fillStyle=i.b,a.globalAlpha=.25,a.fillRect(0,0,384,640),a.globalAlpha=1),i.p==="patch")for(let S=0;S<16;S++){let M=o()*384,R=o()*640,v=50+o()*80,E=50+o()*80;a.save(),a.translate(M,R),a.rotate((o()-.5)*.6),a.fillStyle=o()<.5?i.c:i.b,a.globalAlpha=.6,a.fillRect(-v/2,-E/2,v,E),a.globalAlpha=1,a.strokeStyle="#0b0806",a.lineWidth=2.5,a.setLineDash([7,6]),a.strokeRect(-v/2+5,-E/2+5,v-10,E-10),a.restore()}if(i.p==="feather"&&u(13,8,(S,M,R,v,E)=>{let I=a.createLinearGradient(S-R/2,0,S+R/2,0);I.addColorStop(0,i.b),I.addColorStop(.5,E<.3?i.c:i.a),I.addColorStop(1,i.b),a.fillStyle=I,a.beginPath(),a.moveTo(S-R*.46,M-v*.4),a.quadraticCurveTo(S-R*.5,M+v*.9,S,M+v*1.5),a.quadraticCurveTo(S+R*.5,M+v*.9,S+R*.46,M-v*.4),a.fill(),a.strokeStyle="#0006",a.lineWidth=2,a.stroke(),a.strokeStyle=i.c,a.globalAlpha=.6,a.beginPath(),a.moveTo(S,M-v*.3),a.lineTo(S,M+v*1.3),a.stroke(),a.globalAlpha=1}),i.p==="scale"&&u(20,10,(S,M,R,v,E)=>{let I=a.createRadialGradient(S,M,2,S,M+v*.3,R*.8);I.addColorStop(0,E<.2?i.c:i.a),I.addColorStop(1,i.b),a.fillStyle=I,a.beginPath(),a.arc(S,M,R*.56,0,7),a.fill(),a.strokeStyle="#0009",a.lineWidth=2,a.stroke()}),i.p==="web"){a.strokeStyle=i.c,a.lineWidth=3;for(let S=0;S<14;S++){let M=Math.PI*(S/13);a.beginPath(),a.moveTo(384/2,0),a.lineTo(384/2+Math.cos(M)*900,Math.sin(M)*900),a.stroke()}for(let S=1;S<13;S++){a.beginPath();for(let M=0;M<14;M++){let R=Math.PI*(M/13),v=S*56*(M%1,1),E=384/2+Math.cos(R)*v,I=Math.sin(R)*v;if(!M)a.moveTo(E,I);else{let L=Math.PI*((M-.5)/13);a.quadraticCurveTo(384/2+Math.cos(L)*v*.86,Math.sin(L)*v*.86,E,I)}}a.stroke()}}if(i.p==="vein"){a.strokeStyle=i.c;for(let S=0;S<5;S++){a.lineWidth=12,a.beginPath(),a.moveTo(384/2+(S-2)*18,0),a.quadraticCurveTo(384*(.1+.2*S),640*.4,384*(.02+.24*S),640),a.stroke(),a.lineWidth=3;for(let M=0;M<9;M++){let R=384*(.08+.21*S),v=640*(.2+M*.09);a.beginPath(),a.moveTo(R,v),a.quadraticCurveTo(R+30,v+20,R+60,v+50*o()),a.stroke()}}}if(i.p==="sun"){a.strokeStyle=a.fillStyle=i.c,a.save(),a.translate(384/2,640*.34);for(let S=0;S<28;S++){let M=S/28*6.283;a.beginPath(),a.moveTo(Math.cos(M-.06)*62,Math.sin(M-.06)*62),a.lineTo(Math.cos(M)*(S%2?150:330),Math.sin(M)*(S%2?150:330)),a.lineTo(Math.cos(M+.06)*62,Math.sin(M+.06)*62),a.fill()}a.beginPath(),a.arc(0,0,54,0,7),a.fill(),a.restore(),c(12,12)}if(i.p==="stars"){for(let S=0;S<240;S++){a.fillStyle=i.c,a.globalAlpha=.3+o()*.7;let M=o()**3*4+1;a.fillRect(o()*384,o()*640,M,M)}a.globalAlpha=1,c(5,12)}let f=r.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,384/2,640/2),f.scale(.5,.5);let d=h((S,M)=>{S.strokeStyle=i.c,S.globalAlpha=M,S.lineWidth=5;let R=el(55+t);for(let v of[26,358])for(let E=50;E<600;E+=44){S.beginPath();for(let I=0;I<3;I++)S.moveTo(v+(R()-.5)*24,E+(R()-.5)*28),S.lineTo(v+(R()-.5)*24,E+(R()-.5)*28);S.moveTo(v,E-14),S.lineTo(v,E+14),S.stroke()}for(let v=60;v<334;v+=44){S.beginPath(),S.moveTo(v,588),S.lineTo(v,616);for(let E=0;E<2;E++)S.moveTo(v+(R()-.5)*24,602+(R()-.5)*26),S.lineTo(v+(R()-.5)*24,602+(R()-.5)*26);S.stroke()}S.globalAlpha=1},"runes");if((i.p==="rune"||i.p==="royal")&&(i.p==="rune"&&d(a,1),d(f,i.p==="royal"?0:.85)),i.p==="stars")for(let S=0;S<90;S++){f.fillStyle=i.c;let M=o()**3*5+1;f.globalAlpha=o(),f.fillRect(o()*384,o()*640,M,M)}let p=i.lt||i.n==="Choir White"?.35:.75;for(let S=0;S<60;S++){let M=o()*384,R=640*(.25+.8*o()),v=20+o()*80,E=a.createRadialGradient(M,R,0,M,R,v);E.addColorStop(0,`rgba(8,6,4,${.22*p})`),E.addColorStop(1,"rgba(8,6,4,0)"),a.fillStyle=E,a.fillRect(0,0,384,640)}let x=a.createLinearGradient(0,640*.72,0,640);x.addColorStop(0,"rgba(10,7,5,0)"),x.addColorStop(1,`rgba(10,7,5,${.75*p})`),a.fillStyle=x,a.fillRect(0,0,384,640),a.globalCompositeOperation="saturation",a.globalAlpha=.26,a.fillStyle="#808080",a.fillRect(0,0,384,640),a.globalCompositeOperation="multiply",a.globalAlpha=1,a.fillStyle=i.lt?"#d6cfc2":"#ddd5c9",a.fillRect(0,0,384,640),a.globalCompositeOperation="destination-out",a.fillStyle="#000";let _=h(S=>{a.beginPath(),a.moveTo(-5,645);for(let M=0;M<=384;M+=4)a.lineTo(M,Math.min(644,S(M/384)));a.lineTo(389,645),a.fill()},"cut"),g=el(31+t),m=[...Array(120)].map(()=>g()),y=h((S,M)=>{let R=S*M,v=Math.floor(R),E=R-v;return m[v%120]*(1-E)+m[(v+1)%120]*E},"nz");if(i.sh==="tatter"&&_(S=>640*(1-.05-.26*Math.pow(y(S,11),1.7)-.06*y(S,37))),i.sh==="round"&&_(S=>640*(1-.3*Math.pow(Math.abs(S*2-1),2.4)-.02*y(S,24))),i.sh==="swallow"&&_(S=>640*(1-.3*(1-Math.abs(S*2-1)))),i.sh==="wing"&&_(S=>640*(1-.2*Math.abs(Math.sin(S*Math.PI*4))**1.4*.9-0)),i.sh==="lace"&&_(S=>640*(1-.07*Math.abs(Math.sin(S*Math.PI*9)))),i.sh==="half"&&_(S=>640*(1-.3*S-.03*y(S,20))),i.sh==="split"&&(a.beginPath(),a.moveTo(384/2,640*.22),a.lineTo(384/2-26,645),a.lineTo(384/2+26,645),a.fill()),i.sh==="strips"){for(let S=1;S<7;S++){let M=384*S/7+(g()-.5)*16;a.beginPath(),a.moveTo(M,640*(.16+.22*g())),a.lineTo(M-4-g()*10,645),a.lineTo(M+4+g()*10,645),a.fill()}_(S=>640*(1-.28*m[Math.floor(S*7)%120]-.05*y(S,30)))}if(i.sh==="tatter")for(let S=0;S<9;S++){let M=g()*384,R=640*(.5+.42*g()),v=4+g()*13;a.beginPath(),a.ellipse(M,R,v*.6,v*1.6,g()-.5,0,7),a.fill()}if(i.sh==="lace"){let S=el(5);for(let M=0;M<70;M++)a.beginPath(),a.ellipse(S()*384,640*(.55+.4*S()),5,9,S()*3,0,7),a.fill()}if(a.globalCompositeOperation="source-over",i.p==="burn"){let S=a.getImageData(0,0,384,640),M=S.data,R=(f.createImageData,0),v=h((E,I)=>E<0||I<0||E>=384?255:I>=640?0:M[(I*384+E)*4+3],"at");f.globalCompositeOperation="lighter",f.fillStyle=i.c;for(let E=0;E<640;E+=3)for(let I=0;I<384;I+=3)if(v(I,E)>200){let L=0;for(let[F,q]of[[5,0],[-5,0],[0,5],[0,-5],[3,3],[-3,3],[0,10]])v(I+F,E+q)<100&&L++;L&&(f.globalAlpha=Math.min(1,L*.3),f.fillRect(I-1,E-1,5,5))}f.globalAlpha=1}let b=new $e(s),w=new $e(r);return b.colorSpace=w.colorSpace=qe,b.anisotropy=4,[b,w]}h(C2,"paint");var Le=15,ui=19,nl=class{static{h(this,"Cape")}constructor(t,e,n,s={}){this.k=s.k||1,this.f=s.f||1,this.q=s.q||7,this.b=n,this.tex=e;let r=Le*ui;this.p=new Float32Array(r*3),this.o=new Float32Array(r*3);let a=this.g=new he;a.setAttribute("position",new ne(this.p,3).setUsage(Ko)),a.setAttribute("normal",new ne(new Float32Array(r*3),3));let o=[],l=[];for(let c=0;c<ui;c++)for(let u=0;u<Le;u++)if(o.push(u/(Le-1),1-c/(ui-1)),u<Le-1&&c<ui-1){let f=c*Le+u;l.push(f,f+Le,f+1,f+1,f+Le,f+Le+1)}a.setAttribute("uv",new Zt(o,2)),a.setIndex(l),this.m=new Ve({side:Ie,roughness:.94,alphaTest:.5,emissive:"#fff",emissiveIntensity:1.6}),this.u={uT:{value:e},uF:{value:5},uK:{value:new nt(5,8)}},this.m.onBeforeCompile=c=>{Object.assign(c.uniforms,this.u),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform float uF;uniform vec2 uK;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 dt=texture(uT,vec3(vMapUv*uK,uF)).rgb;diffuseColor.rgb*=mix(.55,1.3,dt.b);`).replace("#include <normal_fragment_maps>","{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 a=cross(q1,normal),b=cross(normal,q0);vec3 tg=a*s0.x+b*s1.x,bt=a*s0.y+b*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=dt*2.-1.;vec3 nn=tg*n.x*sc*.45+bt*n.y*sc*.45+normal;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}")},this.mesh=new Ht(a,this.m),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,t.add(this.mesh),this.col=new He,n.chest.add(this.col),this.t=0,this.cache={}}anchor(t,e){let n=this.s,s=t/(Le-1)*2-1,r=n.sh==="half",a=r?.03+.185*(s+1)/2:.205*s,o=Math.abs(a)/.205;return e.set(a,1.552-.05*o*o,-.132+.072*o*o*o+(r?.012:.02)*Math.cos(t*Math.PI/2+.5)*(1-.4*o)),e.sub(this.c0).applyMatrix4(this.b.chest.matrixWorld)}set(t){let e=this.s=Jf[t];this.c0=this.b.chest.userData.rest,this.cache[t]||(this.cache[t]=C2(e,t));let[n,s]=this.cache[t];this.m.map=n,this.m.emissiveMap=s,this.m.emissiveIntensity=e.g?1.7:0,this.m.metalness=e.m?.35:0,this.m.roughness=e.m?.72:.94,this.u.uF.value=e.fb||5,this.u.uK.value.set(e.fb===3?5:e.fb?3:7,e.fb===3?10:e.fb?5:12),this.m.needsUpdate=!0,this.reset(),this.collar(e)}restW(t){let e=this.s,n=t/(ui-1);return(e.sh==="half"?.195:.43*e.w/.18)*(1+.28*Math.min(1,n*3)+e.f*n)/(Le-1)*this.k}reset(){let t=D();this.b.chest.updateWorldMatrix(!0,!1);for(let e=0;e<ui;e++)for(let n=0;n<Le;n++){this.anchor(n,t);let s=e/(ui-1),r=(e*Le+n)*3,a=n/(Le-1)*2-1;this.p[r]=t.x+a*.1*this.s.f*s,this.p[r+1]=Math.max(.02,t.y-this.s.l*this.k*s),this.p[r+2]=t.z-(.1+.22*s)*this.f+Math.cos(n*Math.PI/2+.5)*(.02+.05*s),this.o.set(this.p.subarray(r,r+3),r)}for(let e=0;e<50;e++)this.step(1/60)}step(t){let{p:e,o:n,s}=this,r=D();this.t+=t;let a=Le*ui,o=-9.8*t*t,l=this.t,c=this.b,u=h(M=>D().setFromMatrixPosition(c[M].matrixWorld),"W"),f=u("pelvis"),d=u("chest"),p=u("neck"),x=u("lpd"),_=u("rpd"),g=[[f.clone().setY(f.y-.08),d,.185],[d,p.clone().setY(p.y-.08),.185],[x,_,.125]];for(let M of"lr")g.push([u(M+"th"),u(M+"sh"),.13],[u(M+"sh"),u(M+"ft"),.1],[u(M+"ua"),u(M+"fa"),.098],[u(M+"fa"),u(M+"ha"),.082]);for(let M of g)M[2]*=this.k;let m=.35+.3*Math.sin(l*.7)+.2*Math.sin(l*1.9);for(let M=Le*3;M<a*3;M+=3){let R=M/3%Le,v=M/3/Le|0,E=(e[M]-n[M])*.965,I=(e[M+1]-n[M+1])*.965,L=(e[M+2]-n[M+2])*.965;n[M]=e[M],n[M+1]=e[M+1],n[M+2]=e[M+2],e[M]+=E+Math.sin(l*1.3+v*.4)*.35*t*t*m,e[M+1]+=I+o,e[M+2]+=L-this.f*(1.1*m+.5*Math.sin(l*2.3+R*.7-v*.5))*t*t}let y=s.l*this.k/(ui-1),b=h((M,R,v,E)=>{let I=e[R]-e[M],L=e[R+1]-e[M+1],F=e[R+2]-e[M+2],q=Math.sqrt(I*I+L*L+F*F)||1e-6,X=(q-v)/q*E,B=M<Le*3?0:R<Le*3?1:.5,V=R<Le*3?0:M<Le*3?1:.5;e[M]+=I*X*B,e[M+1]+=L*X*B,e[M+2]+=F*X*B,e[R]-=I*X*V,e[R+1]-=L*X*V,e[R+2]-=F*X*V},"link");for(let M=0;M<Le;M++)this.anchor(M,r),e[M*3]=r.x,e[M*3+1]=r.y,e[M*3+2]=r.z;let w=D(),S=D();for(let M=0;M<this.q;M++){for(let R=0;R<ui;R++){let v=this.restW(R);for(let E=0;E<Le;E++){let I=(R*Le+E)*3;R<ui-1&&b(I,I+Le*3,y,1),E<Le-1&&R&&b(I,I+3,v,.9),R<ui-2&&b(I,I+Le*6,y*2,.18),E<Le-2&&R&&b(I,I+6,v*2,.22)}}if(M%2===0||M===this.q-1)for(let R=Le*3;R<a*3;R+=3){for(let[v,E,I]of g){w.subVectors(E,v),S.set(e[R]-v.x,e[R+1]-v.y,e[R+2]-v.z);let L=Math.max(0,Math.min(1,S.dot(w)/w.lengthSq())),F=S.x-w.x*L,q=S.y-w.y*L,X=S.z-w.z*L,B=Math.sqrt(F*F+q*q+X*X);if(B<I){let V=(I-B)/(B||1);e[R]+=F*V,e[R+1]+=q*V,e[R+2]+=X*V}}e[R+1]<.008&&(e[R+1]=.008,n[R]=e[R]-(e[R]-n[R])*.4,n[R+2]=e[R+2]-(e[R+2]-n[R+2])*.4)}}}update(t){if(!(!this.s||!this.mesh.visible)){for(this.acc=Math.min(.05,(this.acc||0)+t);this.acc>=1/60;)this.step(1/60),this.acc-=1/60;this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}}collar(t){if(this.col.clear(),!t.col)return;let e=el(9),n=this.c0,s=[],r=h((f,d)=>{let p=Math.sin(f)*(.15+.1*d),x=-.01-Math.cos(f)*(.148+.045*d);return D(p,1.592-.072*d-.1*d*d*Math.abs(Math.sin(f))*.5,x-0)},"R"),a=h((f,d,p)=>{let x=new Ns(f,d,p.length),_=new an,g=new Ot;p.forEach(([m,y,b,w],S)=>{_.setFromUnitVectors(D(0,1,0),y.normalize()),g.compose(m.sub(n),_,D(w,b,w)),x.setMatrixAt(S,g),x.userData,x.setColorAt(S,new at(t.a).lerp(new at(t.c),e()*.7).multiplyScalar(.7+e()*.6))}),x.castShadow=!0,x.frustumCulled=!1,this.col.add(x)},"add"),o=h((f={})=>new Ve({roughness:.9,side:Ie,...f}),"mat"),l=new ci(1,1,4,1,!0).translate(0,.5,0),c=[],u=2.35;if(t.col==="fur"||t.col==="ermine"){for(let f=0;f<900;f++){let d=(e()*2-1)*u,p=e(),x=r(d,p),_=D(Math.sin(d)+(e()-.5)*.7,.15-.9*p+(e()-.5)*.6,-Math.cos(d)+(e()-.5)*.7);c.push([x,_,.045+.045*e(),.006+.004*e()])}if(t.col==="ermine"){let f=t.a,d=t.c;t={...t,a:"#cfc6b2",c:"#f1ead8"},a(l,o(),c);let p=[];for(let x=0;x<46;x++){let _=(e()*2-1)*u,g=.2+.7*e();p.push([r(_,g).add(D(Math.sin(_)*.03,0,-Math.cos(_)*.03)),D(Math.sin(_)*.4,-1,-Math.cos(_)*.4),.045,.008])}t={...t,a:"#0c0a09",c:"#0c0a09"},a(l,o(),p)}else a(l,o(),c)}if(t.col==="feather"){let f=new ci(1,1,2,1,!0).scale(1,1,.25).translate(0,.5,0);for(let d=0;d<150;d++){let p=Math.floor(d/30)/5,x=((d%30+.5*(p*5%2))/29*2-1)*u;c.push([r(x,p*.9),D(Math.sin(x)*.8,-.1-.9*p+(e()-.5)*.15,-Math.cos(x)*.8),.1+.03*e(),.022])}a(f,o({roughness:.6}),c)}if(t.col==="scale"){let f=new ci(1,1,4,1).scale(1,1,.3).translate(0,.5,0);for(let d=0;d<132;d++){let p=Math.floor(d/33)/4,x=((d%33+.5*(p*4%2))/32*2-1)*u;c.push([r(x,p),D(Math.sin(x)*.6,-.9,-Math.cos(x)*.6),.062,.018])}a(f,o({roughness:.4,metalness:.5}),c)}if(t.col==="spikes"){for(let f=0;f<15;f++){let d=(f/14*2-1)*2;c.push([r(d,.15),D(Math.sin(d)*.45,1,-Math.cos(d)*.45),.11+.07*Math.cos(d*.5),.011])}a(new ci(1,1,6).translate(0,.5,0),o({metalness:.9,roughness:.4}),c)}if(t.col==="mantle"||t.col==="hood"||t.col==="spikes"||t.col==="fur"||t.col==="ermine"||t.col==="feather"||t.col==="scale"){let f=[],d=[];for(let m=0;m<=5;m++)for(let y=0;y<=28;y++){let b=(y/28*2-1)*u,w=r(b,m/5).sub(n);if(w.x+=Math.sin(b)*.004,w.y+=.006*Math.sin(y*1.9)*(m/5),f.push(w.x,w.y,w.z),y<28&&m<5){let S=m*29+y;d.push(S,S+28+1,S+1,S+1,S+28+1,S+28+2)}}let _=new he;_.setAttribute("position",new Zt(f,3)),_.setIndex(d),_.computeVertexNormals();let g=new Ht(_,o({color:t.col==="mantle"&&!t.g?t.c:t.a,roughness:.9}));t.col==="mantle"&&g.material.color.multiplyScalar(.7),g.castShadow=!0,this.col.add(g)}if(t.col==="hood"){let f=new Kn(.135,18,10,Math.PI*.95,Math.PI*1.1,.5,1.5).scale(1.05,.75,.9),d=new Ht(f,o({color:t.a}));d.position.copy(D(0,1.565,-.115).sub(n)),d.rotation.x=.5,d.castShadow=!0,this.col.add(d)}}show(t){this.mesh.visible=t,this.col.visible=t}};var Zh=[{k:"ember",a:"#ff6a1c",b:"#ffd27a",d:"#5a1204"},{k:"frost",a:"#58c8ff",b:"#e6fbff",d:"#0c3a5a"},{k:"storm",a:"#7f9cff",b:"#f2f6ff",d:"#1a1c5a"},{k:"dawn",a:"#ffcf6a",b:"#fffbe8",d:"#5a3a0c"},{k:"blood",a:"#ff1f3a",b:"#ff9a9a",d:"#3a0208"},{k:"void",a:"#a050ff",b:"#f0d8ff",d:"#14032a"}],R2=[["Coal Band","Rime Loop","Copper Coil","Votive Ring","Leech Ring","Hollow Band"],["Cinder Signet","Icicle Signet","Thunder Signet","Pilgrim Signet","Thorn Signet","Whisper Signet"],["Ring of Pyres","Ring of Winter Graves","Ring of the Gale","Ring of Pillars","Ring of Impalers","Ring of Open Graves"],["Wrath of Karth","Breath of the Marsh","Crown of Storms","Choir of Ode","The Red Rain","The Starless Eye"],["Sunfall","The Last Winter","Heaven's Verdict","Daybreak","Heart of the Tyrant","The Unmaking"]],P2=[["Hurls a fireball","Looses an ice shard","Throws a lightning bolt","Sends a mote of light","Fires a blood dart","Casts a shadow orb"],["Five homing embers","Five seeking icicles","Five chained bolts","Five rays of light","Five barbed thorns","Five hungry shades"],["Fire erupts along the ground","Ice spikes race to the target","Lightning walks forward","Pillars of light rise in a line","Blood spears burst upward","Rifts tear open in a line"],["A rain of fire","A hailstorm of ice spears","A thunderstorm","A hail of holy lances","A downpour of blood blades","A swarm of falling stars"],["A falling sun crushes the field","A glacier erupts and shatters","A pillar of endless lightning","A sunrise burns everything away","A blood moon detonates","A black hole devours the target"]],Hi=[];for(let i=0;i<5;i++)for(let t=0;t<6;t++)Hi.push({n:R2[i][t],d:P2[i][t],t:i,e:t,time:[.7,1.1,1.6,2.2,3][i]});var ot=Math.random,Gi=h(i=>({blending:An,transparent:!0,depthWrite:!1,...i}),"add"),Kf="float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}";function fm(i,t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.translate(256,256),n.strokeStyle=n.fillStyle="#fff";let s=t*77+13,r=h(()=>(s=s*16807%2147483647)/2147483647,"r"),a=h((c,u)=>{n.lineWidth=u,n.beginPath(),n.arc(0,0,c,0,7),n.stroke()},"ci");a(244,5),a(212,2),a(120,3);let o=[3,4,5,6,8][i],l=o>4?2:1;for(let c of o===6?[0,1]:[0]){n.lineWidth=4,n.beginPath();for(let u=0;u<=o;u++){let f=(u*l+c)/o*6.283-1.57;n[u?"lineTo":"moveTo"](Math.cos(f)*212,Math.sin(f)*212)}n.stroke()}for(let c=0;c<o*4;c++){n.save(),n.rotate(c/(o*4)*6.283),n.translate(0,-228),n.lineWidth=3,n.beginPath();for(let u=0;u<3;u++)n.moveTo((r()-.5)*18,(r()-.5)*20),n.lineTo((r()-.5)*18,(r()-.5)*20);n.stroke(),n.restore()}for(let c=0;c<o;c++){let u=c/o*6.283-1.57;n.beginPath(),n.arc(Math.cos(u)*166,Math.sin(u)*166,18,0,7),n.lineWidth=3,n.stroke()}return new $e(e)}h(fm,"sigil");var Yh=class{static{h(this,"Magic")}constructor(t,e){this.s=t,this.sfx=e,this.live=[];let n=this.n=900;this.P=[...Array(n)].map(()=>({l:0,p:D(),v:D()})),this.i=0;let s=this.g=new he;for(let[r,a]of[["position",3],["color",3],["size",1]])s.setAttribute(r,new ne(new Float32Array(n*a),a).setUsage(Ko));this.pts=new _r(s,new Ce(Gi({uniforms:{m:{value:ei},h:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*h/max(.1,-p.z);}",fragmentShader:"uniform sampler2D m;varying vec3 c;void main(){gl_FragColor=vec4(c*pow(texture2D(m,gl_PointCoord).r,1.5),1.);}"}))),this.pts.frustumCulled=!1,t.add(this.pts),this.light=new yr("#fff",0,9,1.6),t.add(this.light),this.shake=0,this.flash=0,this.lv=0,this.z=1,this.b=1}puff(t,e,n,s,r,a=0,o=0){let l=this.P[this.i=(this.i+1)%this.n];return l.p.copy(t),l.v.copy(e),l.l=l.m=r,l.s=s*this.z,l.g=a,l.k=o,l.c=n,l.to=null,l}burst(t,e,n,s,r=.12,a=.7,o=2,l=.2){for(let c=0;c<e;c++)this.puff(t,D(ot()-.5,ot()-.5+l,ot()-.5).normalize().multiplyScalar(s*(.3+ot())),c%3?n.a:n.b,r*(.4+ot()),a*(.5+ot()*.7),o,1.5)}fx(t,e,n){let s={t:0,d:t,up:e,end:n,o:new He};return this.s.add(s.o),this.live.push(s),s}orb(t,e){return new Ht(new Kn(1,28,18),new Ce({transparent:!0,depthWrite:!!e,blending:e?ls:An,uniforms:{a:{value:new at(t.a)},b:{value:new at(t.b)},t:{value:0},k:{value:1},dk:{value:e?1:0}},vertexShader:"varying vec3 n,p,w;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:Kf+"varying vec3 n,p,w;uniform vec3 a,b;uniform float t,k,dk;void main(){float f=1.-abs(dot(normalize(n),w));if(!(f<2.))discard;float q=fb(p*3.2+vec3(0,-t*1.6,t*.5));vec3 c=mix(a,b,smoothstep(.45,.75,q)*1.0)*(1.2+q*2.2);if(dk>.5){float r=smoothstep(.45,1.,f);gl_FragColor=vec4(mix(vec3(0.),c*2.4,r*r),k);}else gl_FragColor=vec4(c*k*(1.1-f*.7),1.);}"}))}beam(t,e){return new Ht(new ln(1,1,1,24,1,!0).translate(0,.5,0),new Ce(Gi({side:Ie,uniforms:{a:{value:new at(t.a)},b:{value:new at(t.b)},t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:Kf+"varying vec2 u;varying float f;uniform vec3 a,b;uniform float t,k;void main(){float q=fb(vec3(u.x*9.,u.y*5.-t*5.,t));float m=pow(max(f,1e-4),1.6)*(.5+q);if(!(m<50.))discard;gl_FragColor=vec4(mix(a,b,f*f)*m*k*1.5*(1.-smoothstep(.7,1.,u.y)),1.);}"})))}ring(t){return new Ht(new cn(2,2).rotateX(-Math.PI/2),new Ce(Gi({side:Ie,uniforms:{a:{value:new at(t.a)},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 a;uniform float k;void main(){float r=length(u);float m=smoothstep(.55,.96,r)*(1.-smoothstep(.96,1.,r));gl_FragColor=vec4(a*m*k*2.4,1.);}"})))}shock(t,e,n,s=.7){let r=this.fx(s,(o,l)=>{a.scale.setScalar(.2+n*(1-(1-l)**2.4)),a.material.uniforms.k.value=(1-l)**1.5}),a=this.ring(e);r.o.add(a),a.position.copy(t).setY(.03)}bolt(t,e,n,s=.02,r=.18,a=.16){let o=this.fx(r,(l,c)=>{if(o.n!==Math.floor(l*28)){o.n=Math.floor(l*28),o.o.clear();for(let u=0;u<2;u++){let f=[];for(let x=0;x<=13;x++){let _=x/13,g=Math.sin(_*Math.PI)*a*t.distanceTo(e)*.28;f.push(t.clone().lerp(e,_).add(D((ot()-.5)*g*2,(ot()-.5)*g*2,(ot()-.5)*g*2)))}let p=new fs(new bi(f,!1,"catmullrom",.02),26,s*(u?.5:1),4);o.o.add(new Ht(p,new Ze(Gi({color:new at(u?n.a:n.b).multiplyScalar(2.6)}))))}}o.o.children.forEach(u=>u.material.opacity=1-c*c)})}spike(t,e,n,s,r,a=0,o=1.2,l=.25){let c=new ci(s,n,r===4?7:5,5).translate(0,n/2,0),u=c.attributes.position;for(let p=0;p<u.count;p++){let x=u.getY(p)/n;u.setX(p,u.getX(p)*(1+(ot()-.5)*.3)+(r===4?Math.sin(x*2.2)*.16*n:0)),u.setZ(p,u.getZ(p)*(1+(ot()-.5)*.3))}c.computeVertexNormals();let f=new Ht(c,new Ve({color:r===1?"#9fd8f0":r===4?"#4a0410":e.d,emissive:e.a,emissiveIntensity:r===1?.35:.6,roughness:.12,metalness:.1,flatShading:!0,transparent:!0})),d=this.fx(o+a,p=>{let x=p-a;if(f.visible=x>0,x>0){d.hit||(d.hit=1,this.burst(t.clone().setY(.1),7,e,2.2,.12,.5,4,.6));let _=Math.min(1,x/.1);f.scale.set(_,1-(1-_)**3,_),f.material.opacity=Math.min(1,(o-x)*4),f.material.emissiveIntensity=.35+1.6*Math.max(0,1-x*4)}});f.rotation.set((ot()-.5)*l*2,ot()*6,(ot()-.5)*l*2),f.position.copy(t).setY(-.05),f.castShadow=!0,d.o.add(f)}column(t,e,n,s,r,a=0,o=1){let l=this.beam(e),c=this.fx(o+a,u=>{let f=u-a;if(l.visible=f>0,f>0){c.hit||(c.hit=1,this.burst(t.clone().setY(.1),r===0?20:8,e,r===0?3.5:2,.2,.6,-1,1),this.shake=Math.max(this.shake,.12)),r===0&&ot()<.7&&this.puff(t.clone().add(D((ot()-.5)*s,ot()*.4,(ot()-.5)*s)),D((ot()-.5)*.6,2.5+ot()*3,(ot()-.5)*.6),ot()<.5?e.a:e.b,.35+ot()*.3,.5,-1,0);let d=Math.max(0,1-f/o),p=Math.min(1,f/.12);l.scale.set(s*(.5+.5*d),Math.max(.001,n*p),s*(.5+.5*d)),l.material.uniforms.k.value=d*d*1.6*this.b,l.material.uniforms.t.value=u}});l.position.copy(t).setY(0),c.o.add(l)}impact(t,e,n,s=1){if(this.burst(t,Math.round(34*s),e,4*s,.16*s,.7),this.shock(t,e,1.3*s),this.shake=Math.max(this.shake,.16*s),this.flashAt(t,e,26*s),this.sfx.boom(s,n),n===2)for(let r=0;r<4;r++)this.bolt(t,t.clone().add(D((ot()-.5)*1.8*s,(ot()-.3)*1.4*s,(ot()-.5)*1.8*s)),e,.012,.22);if(n===1)for(let r=0;r<5*s;r++)this.spike(t.clone().add(D((ot()-.5)*.7*s,0,(ot()-.5)*.7*s)),e,.35*s+ot()*.3*s,.07*s,1,0,.9,.5)}flashAt(t,e,n){n*=this.b,this.light.position.copy(t).add(D(0,.4,-.5)),this.light.color.set(e.a),this.lv=Math.max(this.lv,n)}proj(t,e,n,s,r,a,o,l=0,c){let u=s===1?new Ht(new ci(.32,3.4,6).rotateX(Math.PI/2),new Ve({color:"#bfe8f8",emissive:n.a,emissiveIntensity:.9,roughness:.1,flatShading:!0})):s===4?new Ht(new ci(.34,3.6,5).rotateX(Math.PI/2),new Ve({color:"#50040e",emissive:n.a,emissiveIntensity:1.1,roughness:.2,flatShading:!0})):this.orb(n,s===5),f=t.distanceTo(e)/a,d=t.clone(),p=this.fx(f+l,x=>{let _=(x-l)/f;if(u.visible=_>0,_<=0)return;let g=t.clone().lerp(e,_).add(o.clone().multiplyScalar(Math.sin(_*Math.PI)));u.position.copy(g),u.lookAt(g.clone().add(g.clone().sub(d))),d.copy(g),u.material.uniforms&&(u.material.uniforms.t.value=x*3);for(let m=0;m<2;m++)this.puff(g.clone().add(D((ot()-.5)*r,(ot()-.5)*r,(ot()-.5)*r)),D((ot()-.5)*.5,(ot()-.5)*.5+(s===0?.8:0),(ot()-.5)*.5),ot()<.6?n.a:n.b,r*2.2*(.4+ot()),.35+ot()*.3);this.flashAt(g,n,9)},()=>c(e));u.scale.setScalar(r),s===2&&(u.visible=!1),p.o.add(u)}begin(t){this.stopCharge();let e=Zh[t.e];if(this.c={ring:t,c:e,k:0,o:this.orb(e,t.e===5),g:new li(new $n(Gi({map:ei,color:e.a})))},this.s.add(this.c.o,this.c.g),t.t>0){let n=this.c.s=new Ht(new cn(2,2).rotateX(-Math.PI/2),new Ze(Gi({map:fm(t.t,t.e+1),color:new at(e.a).multiplyScalar(1.5)})));n.position.y=.012,this.s.add(n)}if(t.t>2){let n=this.c.s2=new Ht(new cn(2,2),this.c.s.material.clone());this.s.add(n)}}stopCharge(){let t=this.c;if(t){for(let e of[t.o,t.g,t.s,t.s2])e&&e.removeFromParent();this.c=null}}charge(t,e,n,s){let r=this.c;if(!r)return;r.k=e;let a=r.ring.t,o=(.035+.055*a*.6)*(.25+e*.95);r.o.position.copy(n),r.o.scale.setScalar(o*(1+.06*Math.sin(this.T*30))),r.o.material.uniforms.t.value=this.T*2,r.g.position.copy(n),r.g.scale.setScalar(o*(7+e*3)),r.g.material.opacity=.5+.4*e,this.flashAt(n,r.c,(3+a*3)*e+1);let l=1+Math.round(e*(1+a*1.1));for(let c=0;c<l;c++){let u=D(ot()-.5,ot()-.5,ot()-.5).normalize().multiplyScalar(.35+ot()*(.4+a*.22)),f=this.puff(n.clone().add(u),D(),ot()<.65?r.c.a:r.c.b,.035+.03*ot()+.008*a,.45);f.to=n.clone(),f.sp=ot()<.5?1:-1}if(r.ring.e===2&&ot()<.12+e*.3&&this.bolt(n,n.clone().add(D(ot()-.5,ot()-.5,ot()-.5).multiplyScalar(.4+.3*a)),r.c,.006,.12),r.s){let c=(.55+.32*a)*Math.min(1,e*1.5);r.s.position.copy(s).setY(.012),r.s.scale.setScalar(Math.max(.01,c)),r.s.rotation.y=this.T*(.5+a*.15),r.s.material.opacity=e*.9}r.s2&&(r.s2.position.copy(n).add(D(0,0,.16)),r.s2.scale.setScalar(.05+.36*e),r.s2.rotation.z=-this.T*1.4,r.s2.material.opacity=e),a>1&&ot()<e*.7&&this.puff(s.clone().add(D((ot()-.5)*1.6,.02,(ot()-.5)*1.6)),D(0,.8+ot()*1.5*e,0),r.c.a,.05+.04*ot(),.9,-.5)}release(t,e){let n=this.c;if(!n)return;let{ring:s,c:r}=n,a=n.k,o=s.t,l=s.e;this.stopCharge(),this.burst(t,16+o*8,r,2+o*.5,.09,.5,0),this.sfx.cast(o,l);let c=e.clone().setY(1.15),u=.45+.55*a,f=h((d,p,x,_=D(),g=0,m=1)=>{if(l===2){let y=this.fx(g+.02,()=>{},()=>{this.bolt(d,p,r,.022*m,.28,.2),this.impact(p,r,l,m)})}else this.proj(d,p,r,l,x,7.5,_,g,y=>this.impact(y,r,l,m))},"go");if(o===0&&f(t,c,.1*u+.03,D(),0,.7+.3*a),o===1){let d=Math.max(2,Math.round(5*a));for(let p=0;p<d;p++){let x=(p/(d-1||1)-.5)*2;f(t,c.clone().add(D(x*.25,p%2*.3-.1,0)),.085,D(x*1.1,.7-Math.abs(x)*.4,0),p*.1,.55)}}if(o===2){let d=Math.round(4+6*a),p=t.clone().setY(0);for(let _=1;_<=d;_++){let g=p.clone().lerp(e,_/d).add(D((ot()-.5)*.35,0,0)),m=.6+.7*_/d;if(l===1||l===4)for(let y=0;y<3;y++)this.spike(g.clone().add(D((ot()-.5)*.4,0,(ot()-.5)*.3)),r,(.8+ot()*.7)*m,.11*m,l,_*.06+y*.02,1.3);else if(l===2){let y=this.fx(_*.07,()=>{},()=>{this.bolt(g.clone().setY(5.5),g,r,.028,.25,.1),this.impact(g.clone().setY(.1),r,2,.5)})}else if(l===5){let y=this.orb(r,1),b=this.fx(_*.06+.8,w=>{let S=w-_*.06;y.visible=S>0,S>0&&y.scale.setScalar(.42*m*Math.sin(Math.min(1,S/.8)*Math.PI)),y.material.uniforms.t.value=w*3,S>0&&ot()<.5&&this.puff(g.clone().setY(.4),D((ot()-.5)*2,1.5+ot()*2,(ot()-.5)*2),r.a,.14,.5)});y.position.copy(g).setY(.35),b.o.add(y)}else this.column(g,r,2.4*m+(l===3?3:0),.26*m,l,_*.06,l===3?1:.8)}let x=this.fx(d*.065,()=>{},()=>this.impact(c,r,l,1.2))}if(o===3){let d=Math.round(8+16*a),p=new Ht(new cn(5,5).rotateX(-Math.PI/2),new Ze(Gi({map:fm(3,l+1),color:new at(r.a).multiplyScalar(1.4)}))),x=this.fx(d*.11+1,(g,m)=>{p.rotation.y=g,p.material.opacity=Math.min(1,g*4)*Math.min(1,(1-m)*5)});p.position.copy(e).setY(.015),x.o.add(p);let _=p.clone();_.position.y=5.2,x.o.add(_);for(let g=0;g<d;g++){let m=ot()*6.28,y=Math.sqrt(ot())*1.7,b=e.clone().add(D(Math.cos(m)*y,0,Math.sin(m)*y)),w=b.clone().add(D(-.8,5.4,-1.2)),S=.25+g*.11;l===2?this.fx(S,()=>{},()=>{this.bolt(w,b,r,.035,.26,.12),this.impact(b.clone().setY(.1),r,2,.6)}):l===3?(this.column(b,r,6,.16,3,S,.7),this.fx(S,()=>{},()=>this.sfx.boom(.4,3))):this.proj(w,b.clone().setY(.1),r,l,l===0?.16:.13,11,D(),S,M=>{this.impact(M,r,l,.55),l===0&&this.column(M,r,1.3,.3,0,0,.5)})}}o===4&&this.ultimate(e,r,l,a)}ultimate(t,e,n,s){let r=.65+.35*s,a=t.clone().setY(6.5),o=t.clone().setY(.1),l=h(c=>this.fx(c,()=>{},()=>{this.flash=1,this.shake=.9*r;for(let u=0;u<3;u++)this.fx(u*.12,()=>{},()=>this.shock(o,e,3+u*1.6,1.1));this.burst(o.clone().setY(.6),190,e,10*r,.22,1.3,3,.3),this.flashAt(o.clone().setY(1.4),e,120),this.sfx.boom(2.4,n)}),"big");if(n===0||n===4){let c=this.orb(e),u=new li(new $n(Gi({map:ei,color:e.a}))),f=n===4?1.5:1.1;this.fx(f+.45,p=>{let x=Math.max(0,(p-f)/.45),_=n===4?3.6-.6*x:6.2-5.6*x*x,g=(n===4?Math.min(1,p/1.2)*.9*(1-.55*x)*(1+.08*Math.sin(p*18*(1+p))):.5+Math.min(1,p)*.65)*r;c.position.copy(t).setY(_),c.scale.setScalar(Math.max(.01,g)),c.material.uniforms.t.value=p*1.5,u.position.copy(c.position),u.scale.setScalar(g*6),this.flashAt(c.position,e,30+p*20),this.shake=Math.max(this.shake,.08+p*.06);for(let m=0;m<5;m++)if(n===4){let y=this.puff(t.clone().add(D((ot()-.5)*5,ot()*.5,(ot()-.5)*5)),D(),e.a,.16,.7);y.to=c.position.clone(),y.sp=1}else this.puff(c.position.clone().add(D((ot()-.5)*g*1.6,(ot()-.5)*g,(ot()-.5)*g*1.6)),D(ot()-.5,1.5+ot()*2,ot()-.5),ot()<.6?e.a:e.b,.4,.7,-1)}).o.add(c,u),l(f+.45);for(let p=0;p<16;p++){let x=p/16*6.28,_=o.clone().add(D(Math.cos(x)*(1+ot()),0,Math.sin(x)*(1+ot())));n===0?this.column(_,e,2.5+ot()*2,.35,0,f+.5+ot()*.35,1.1):this.spike(_,e,1.8+ot()*1.4,.16,4,f+.5+ot()*.2,1.7,.5)}}if(n===1){for(let c=0;c<46;c++){let u=ot()*6.28,f=Math.sqrt(ot())*2,d=(3.6-f*1.25)*(.7+.5*ot())*r;this.spike(o.clone().add(D(Math.cos(u)*f,0,Math.sin(u)*f)),e,d,.13+d*.07,1,.2+f*.32,2.3-f*.32,.16+f*.12)}for(let c=0;c<60;c++)this.fx(ot()*1.6,()=>{},()=>this.puff(o.clone().add(D((ot()-.5)*5,ot()*3.5,(ot()-.5)*5)),D(.8,-.3,.3),e.b,.07,1.4));l(2.45)}if(n===2){for(let f=0;f<26;f++)this.fx(.1+f*.085,()=>{},()=>{let d=ot()*6.28,p=f%3?ot()*1.9:0,x=o.clone().add(D(Math.cos(d)*p,0,Math.sin(d)*p));this.bolt(a.clone().add(D((ot()-.5)*1.4,0,(ot()-.5)*1.4)),x,e,.03+f*.0016,.24,.1),this.impact(x,e,2,.35),this.flash=Math.max(this.flash,.3)});let c=this.beam(e),u=this.fx(3.3,f=>{let d=Math.max(0,f-2.3);c.visible=d>0,c.scale.set(Math.max(.001,.75*r*(1-d)),8,Math.max(.001,.75*r*(1-d))),c.material.uniforms.t.value=f*2,c.material.uniforms.k.value=2.6*(1-d)*this.b});c.position.copy(o),u.o.add(c),l(2.35)}if(n===3){let c=this.beam(e),u=this.beam(e),f=new li(new $n(Gi({map:ei,color:e.b})));this.fx(3.4,p=>{let x=p<1.7?Math.min(1,p/1.2):1,_=p>2.3?Math.max(0,1-(p-2.3)/1.1):1,g=p<1.7?.1+.1*p:.28+1.1*Math.min(1,(p-1.7)/.18);for(let[m,y]of[[c,1],[u,.45]])m.position.copy(o),m.scale.set(Math.max(.001,g*y*r),8,Math.max(.001,g*y*r)),m.material.uniforms.t.value=p*(y>.9?1:1.7),m.material.uniforms.k.value=_*x*.75*this.b;f.position.copy(o).setY(1.3),f.scale.setScalar(Math.max(.001,(1+g*4)*x)),f.material.opacity=_*.8,ot()<.8&&this.puff(o.clone().add(D((ot()-.5)*2*g*2,ot()*.3,(ot()-.5)*2)),D(0,3+ot()*3,0),e.b,.1,1,-1),this.flashAt(o.clone().setY(1.5),e,(p<1.7?16:90)*_)}).o.add(c,u,f);for(let p=0;p<12;p++){let x=p/12*6.28;this.column(o.clone().add(D(Math.cos(x)*1.7,0,Math.sin(x)*1.7)),e,6,.14,3,.2+p*.11,2-p*.06)}l(1.75)}if(n===5){let c=this.orb(e,1),u=new Ht(new zs(1.25,2.7,64,1),new Ce(Gi({side:Ie,uniforms:{t:{value:0},k:{value:1},a:{value:new at(e.a)},b:{value:new at(e.b)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Kf+"varying vec2 p;uniform float t,k;uniform vec3 a,b;void main(){float r=length(p),g=atan(p.y,p.x);float q=fb(vec3(cos(g-t*5./r)*3.,sin(g-t*5./r)*3.,r*3.));gl_FragColor=vec4(mix(a,b,(1.-smoothstep(1.25,1.9,r)))*q*2.8*k*(1.-smoothstep(1.7,2.7,r))*smoothstep(1.2,1.35,r),1.);}"})));this.fx(3,d=>{let p=(d<2.4?.15+.62*Math.min(1,d/1.6):.77*Math.max(0,1-(d-2.4)/.18))*r;c.position.copy(t).setY(1.9),c.scale.setScalar(Math.max(.001,p)),c.material.uniforms.t.value=d,u.position.copy(c.position),u.scale.setScalar(Math.max(.001,p)),u.rotation.set(-1.15,.25,0),u.material.uniforms.t.value=d,this.shake=Math.max(this.shake,.1+d*.1);for(let x=0;x<7&&d<2.4;x++){let _=ot()*6.28,g=this.puff(c.position.clone().add(D(Math.cos(_)*(2+ot()*2),(ot()-.5)*2,Math.sin(_)*(2+ot()*2))),D(),ot()<.6?e.a:e.b,.1,.9);g.to=c.position.clone(),g.sp=2.5}this.flashAt(c.position,e,24)}).o.add(c,u),l(2.58)}}update(t){this.T=(this.T||0)+t,this.shake*=Math.exp(-t*3.4),this.flash*=Math.exp(-t*5),this.lv*=Math.exp(-t*7),this.light.intensity=this.lv;for(let a of[...this.live])a.t+=t,a.up(a.t,Math.min(1,a.t/a.d)),a.t>=a.d&&(a.end&&a.end(),a.o.traverse(o=>{o.geometry&&!o.isSprite&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.o.removeFromParent(),this.live.splice(this.live.indexOf(a),1));let e=this.g.attributes.position.array,n=this.g.attributes.color.array,s=this.g.attributes.size.array,r=this.cc||(this.cc={});this.P.forEach((a,o)=>{if(a.l>0){if(a.l-=t,a.to){let f=a.to.clone().sub(a.p),d=f.length(),p=1-Math.max(0,a.l/a.m);a.v.copy(f).multiplyScalar(5*p+1.5).add(D(-f.z,0,f.x).multiplyScalar(a.sp*2.2))}else a.v.y-=a.g*t,a.k&&a.v.multiplyScalar(Math.exp(-a.k*t));a.p.addScaledVector(a.v,t);let l=Math.max(0,a.l/a.m),c=r[a.c]||(r[a.c]=new at(a.c));e[o*3]=a.p.x,e[o*3+1]=a.p.y,e[o*3+2]=a.p.z;let u=l*this.b;n[o*3]=c.r*u,n[o*3+1]=c.g*u,n[o*3+2]=c.b*u,s[o]=a.s*(.5+.5*l)}else s[o]=0});for(let a of["position","color","size"])this.g.attributes[a].needsUpdate=!0}};var xn,Cr,Qf=!1,jf=null;var gm=!1,dm,Rr={},pm={},mm={};fetch("d/snd.json").then(i=>i.json()).then(i=>{jf=i,xn&&xm()}).catch(()=>{});var I2=h(()=>xn&&xn.state==="running"&&!Qf,"on");async function xm(){let i=jf;if(i){jf=null;for(let t of Object.keys(i).sort((e,n)=>(e==="hall")-(n==="hall"))){Rr[t]=[];for(let e of i[t])try{let n=Uint8Array.from(atob(e),o=>o.charCodeAt(0)).buffer,s=await new Promise((o,l)=>{let c=xn.decodeAudioData(n,o,l);c&&c.catch(l)}),r=s.getChannelData(0),a=0;for(;a<r.length&&Math.abs(r[a])<.03;)a++;Rr[t].push({a:s,o:Math.max(0,a/s.sampleRate-.001)})}catch{}}_m()}}h(xm,"decode");function _m(){if(!gm||dm||!Rr.hall?.[0])return;let i=Rr.hall[0].a,t=xn.createBufferSource(),e=xn.createGain();t.buffer=i,t.loop=!0,t.loopStart=.1,t.loopEnd=Math.min(9.1,i.duration-.01),e.gain.value=0,e.gain.setTargetAtTime(.3,xn.currentTime,1.2),t.connect(e),e.connect(Cr),t.start(),dm=t}h(_m,"wind");var Ti={start(){if(!xn)try{xn=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Cr=xn.createGain(),Cr.gain.value=Qf?0:.85;let i=xn.createDynamicsCompressor();i.threshold.value=-15,i.ratio.value=7,i.attack.value=.002,i.release.value=.14,i.knee.value=6;let t=xn.createGain();t.gain.value=1.25,Cr.connect(i),i.connect(t),t.connect(xn.destination),xm()}catch{return}xn.state!=="running"&&xn.resume().catch(()=>{})},mute(i){Qf=i,Cr&&(Cr.gain.value=i?0:.85)},get n(){return Object.keys(Rr).length}};for(let i of["pointerup","click","touchend"])addEventListener(i,()=>Ti.start(),{passive:!0});var td=[];function Me(i,t=1,e=1,n=0,s=.05){if(navigator.webdriver&&td.push(i),!I2()||!Rr[i]?.length)return;let r=xn.currentTime;if(r-(mm[i]||0)<.035&&!n)return;mm[i]=r;let a=Rr[i],o=Math.random()*a.length|0;o===pm[i]&&a.length>1&&(o=(o+1)%a.length),pm[i]=o;let l=xn.createBufferSource(),c=xn.createGain();l.buffer=a[o].a,l.playbackRate.value=e*(1-s+Math.random()*2*s),c.gain.value=t*(.92+Math.random()*.16),l.connect(c),c.connect(Cr),l.start(r+n,a[o].o)}h(Me,"play");var Ft={play:Me,drone(){gm=!0,xn&&_m()},whoosh(i=1){Me("cut",.5,i)},heavy(){Me("heavy",.85)},wind(i){i?Me("growl",.95):Math.random()<.35&&Me("effort",.35,.92)},glint(){Me("glint",.5,1,0,.02)},clash(i){Me(i?"perfect":"clash",i?1:.9),Me("armor",.25,1,.05)},guard(){Me("guard",1),Me("armor",.3,.9,.06)},block(){Me("block",1),Me("armor",.35,1,.07)},flesh(i){Me(i?"hitbig":"hit",i?1:.95)},grunt(i=.6){Me("grunt",i)},effort(i=.5){Me("effort",i)},hurt(){Me("hurt",1),Me("armor",.4,.85,.1)},brk(){Me("break",1),Me("grunt",.8,.85,.15)},roar(){Me("roar",1)},slam(){Me("slam",1)},boom(){Me("boom",1)},stab(){Me("stab",1),Me("dying",.8,1,.2)},fall(){Me("fall",1)},die(){Me("fall",1,.95,.25),Me("drum",.9,.8)},magic(){Me("magic",.75)},combo(){Me("drum",.75,1.1)},heart(){Me("drum",.3,1.5),Me("drum",.22,1.35,.2)},step(i=.35){Me("step",i)},armor(i=.3){Me("armor",i)},drum(){Me("drum",.9)}};var il=h(()=>new an,"Q"),ba=Math.PI/180,ed=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),L2=new Ot,D2=D(),vm=D();function Sa(i,t,e=il()){let n=i.clone().normalize(),s=D2.copy(t).addScaledVector(n,-n.dot(t)).normalize().clone();return e.setFromRotationMatrix(L2.makeBasis(n,s,vm.crossVectors(n,s)))}h(Sa,"frame");var id={root:[3,[0,-.095,0]],pel:[3,[0,-24,0]],spi:[3,[4,-6,0]],che:[3,[3,-10,0]],nec:[3,[0,16,0]],hea:[3,[3,18,0]],lc:[3,[0,0,4]],rc:[3,[0,0,-6]],lf:[3,[.16,.077,.26]],lfp:[3,[.25,0,1]],lt:[3,[0,2,0]],rf:[3,[-.22,.085,-.24]],rfp:[3,[-.7,0,.8]],rt:[3,[0,-52,0]],rh:[3,[-.5,1.27,.1]],rp:[3,[-.8,-.6,-.4]],d:[3,[-.36,.58,.73]],ed:[3,[0,0,0]],lh:[3,[.1,1.27,.45]],lp:[3,[.8,-.6,0]],n:[3,[.18,.1,1]],open:[1,[0]],two:[1,[0]],tw:[1,[0]]},ym=Object.keys(id),nd=0,_n={};for(let i of ym)_n[i]=nd,nd+=id[i][0];var zn=nd,sl=h((i,t)=>{let e=new Float32Array(zn);if(t)e.set(t);else for(let n of ym)e.set(id[n][1],_n[n]);for(let n in i){if(_n[n]===void 0)throw Error("channel "+n);e.set(typeof i[n]=="number"?[i[n]]:i[n],_n[n])}return e},"pack");function sd(i,t,e={}){let n=t,s=i.map(([a,o,l])=>(n=sl(o,e.abs?t:n),{t:a,p:n,s:l})),r=s.length;return s.forEach((a,o)=>{if(a.m=new Float32Array(zn),a.s||o===0||o===r-1)return;let l=s[o-1],c=s[o+1],u=a.t-l.t,f=c.t-a.t;for(let d=0;d<zn;d++){let p=(a.p[d]-l.p[d])/u,x=(c.p[d]-a.p[d])/f;a.m[d]=p*x<=0?0:(p*f+x*u)/(u+f)}}),{K:s,len:s[r-1].t,...e}}h(sd,"clip");function Jh(i,t,e){let n=i.K;if(t<=n[0].t)return e.set(n[0].p),e;if(t>=i.len)return e.set(n[n.length-1].p),e;let s=0;for(;n[s+1].t<t;)s++;let r=n[s],a=n[s+1],o=a.t-r.t,l=(t-r.t)/o,c=l*l,u=c*l,f=2*u-3*c+1,d=(u-2*c+l)*o,p=-2*u+3*c,x=(u-c)*o;for(let _=0;_<zn;_++)e[_]=f*r.p[_]+d*r.m[_]+p*a.p[_]+x*a.m[_];return e}h(Jh,"sample");var $h=class{static{h(this,"Body")}constructor(t,e=1){this.s=e,this.root=new He,this.g=new He,this.root.add(this.g),this.root.scale.setScalar(e);let n=this.b={},s=this.l=t.bones.map(([o,l,c])=>{let u=new oa;return u.name=o,u.userData.rest=D(...c),n[o]=u,u});t.bones.forEach(([o,l,c],u)=>{(l<0?this.g:s[l]).add(s[u]),s[u].position.copy(s[u].userData.rest),l>=0&&s[u].position.sub(s[l].userData.rest)}),this.root.updateMatrixWorld(!0),this.skel=new mo(s,s.map(o=>new Ot().makeTranslation(...o.userData.rest.clone().negate().toArray())));let r=h(o=>n[o].userData.rest,"H");this.H=r,this.hand=t.hand,this.W={},this.O={};for(let o of s)this.W[o.name]=il(),this.O[o.name]=D();this.par={},t.bones.forEach(([o,l])=>this.par[o]=l<0?null:t.bones[l][0]);let a=this.L={};for(let o of["l","r"])for(let[l,c,u,f,d]of[["arm","ua","fa","ha",D(0,0,1)],["leg","th","sh","ft",D(0,0,-1)]]){let p=r(o+c),x=r(o+u),_=r(o+f),g=x.clone().sub(p),m=_.clone().sub(x),y=D().crossVectors(g,d).normalize();a[o+l]={a:o+c,b:o+u,c:o+f,l1:g.length(),l2:m.length(),iu:Sa(g,y).invert(),il:Sa(m,y).invert(),df:m.normalize()}}for(let o of["l","r"]){let l=t.hand[o],c=D(...l.a),u=D(...l.fd),f=a[o+"arm"].df,d=D(...l.palm).negate();l.ax=c,l.ih=Sa(c,u).invert(),l.ctr=D(...l.c).sub(r(o+"ha")),l.dor=d.addScaledVector(f,-d.dot(f)).normalize(),l.perp=D().crossVectors(f,D(.2,.9,.3)).normalize();for(let p of["grip","open"])l[p]=Object.fromEntries(Object.entries(l[p]).map(([x,_])=>[x,new an(..._)]))}this.ang={l:0,r:0},this.sword=new He,this.sword.position.set(...t.sword[0]),this.sword.quaternion.set(...t.sword[1]),n.rha.add(this.sword),this.shield=new He,n.lfa.add(this.shield),this.add=[D(),D(),D()],this.av=[D(),D(),D()]}knock(t,e,n,s=1){this.av[0].add(D(t,e,n).multiplyScalar(.35*s)),this.av[1].add(D(t,e,n).multiplyScalar(s)),this.av[2].add(D(t,e,n).multiplyScalar(1.5*s))}springs(t){let e=[190,150,120],n=[17,14,11];for(let s=0;s<3;s++){let r=this.add[s],a=this.av[s];for(let o=0;o<2;o++)a.addScaledVector(r,-e[s]*t/2).multiplyScalar(Math.exp(-n[s]*t/2)),r.addScaledVector(a,t/2)}}solve(t){let e=h(b=>D(t[_n[b]],t[_n[b]+1],t[_n[b]+2]),"g"),{W:n,O:s,H:r,L:a}=this,o=h((b,w)=>{let S=w===void 0?null:this.add[w],M=t[_n[b]]+(S?S.x:0),R=t[_n[b]+1]+(S?S.y:0),v=t[_n[b]+2]+(S?S.z:0);return il().setFromEuler(new Zn(M*ba,R*ba,v*ba,"YXZ"))},"eu"),l=e("root");s.pelvis.copy(r("pelvis")).add(l),n.pelvis.copy(o("pel",0));let c=h((b,w)=>{let S=this.par[b];n[b].copy(n[S]).multiply(w),s[b].copy(r(b)).sub(r(S)).applyQuaternion(n[S]).add(s[S])},"ch");c("spine",o("spi")),c("chest",o("che",1)),c("neck",o("nec")),c("head",o("hea",2)),c("lclav",o("lc")),c("rclav",o("rc"));let u=h(b=>{let w=this.par[b];s[b].copy(r(b)).sub(r(w)).applyQuaternion(n[w]).add(s[w])},"pl0");for(let b of"lr")u(b+"ua"),u(b+"th");let f=h((b,w,S)=>{let M=a[b],R=s[M.a],v=w.clone().sub(R),E=M.l1+M.l2,I=ed(v.length(),.12,E*.992);v.normalize();let L=ed((M.l1*M.l1+I*I-M.l2*M.l2)/(2*M.l1*I),-1,1),F=S.clone().addScaledVector(v,-S.dot(v)).normalize(),q=R.clone().addScaledVector(v,L*M.l1).addScaledVector(F,Math.sqrt(1-L*L)*M.l1),X=R.clone().addScaledVector(v,I),B=q.clone().sub(R).normalize(),V=X.clone().sub(q).normalize(),H=D().crossVectors(B,V);return H.lengthSq()<1e-7&&H.crossVectors(F,B).negate(),H.normalize(),n[M.a].copy(Sa(B,H)).multiply(M.iu),n[M.b].copy(Sa(V,H)).multiply(M.il),s[M.b].copy(q),s[M.c].copy(X),V},"limb"),d=D(0,-.095,0),p=l.clone().sub(d);p.y*=.85;for(let b of["l","r"])f(b+"leg",e(b+"f"),e(b+"fp")),n[b+"ft"].copy(il().setFromEuler(new Zn(t[_n[b+"t"]]*ba,t[_n[b+"t"]+1]*ba,t[_n[b+"t"]+2]*ba,"YXZ")));let x=h((b,w,S,M,R)=>{let v=this.hand[b],E=M.clone().normalize(),I=f(b+"arm",w,S),L;for(let F=0;F<2;F++){let X=E.dot(I);if(Math.abs(X)>.9){let B=E.clone().addScaledVector(I,-X).normalize();E.copy(I).multiplyScalar(Math.sign(X)*.9).addScaledVector(B,Math.sqrt(1-.9*.9))}if(L=Sa(E,I.clone().add(R)).multiply(v.ih),F===0){let B=v.ctr.clone().applyQuaternion(L);I=f(b+"arm",w.clone().sub(B),S)}}return this.roll(b,I,v.perp.clone().applyQuaternion(n[b+"fa"]),v.perp.clone().applyQuaternion(L),.72),n[b+"ha"].copy(L),E},"held"),_=x("r",e("rh").add(p),e("rp"),e("d"),e("ed").multiplyScalar(1.6));if(this.D=_,t[_n.two]>.5){let b=this.hand.r,w=s.rha.clone().add(b.ctr.clone().applyQuaternion(n.rha));x("l",w.addScaledVector(_,-.15),e("lp"),_,D())}else{let b=this.hand.l,w=f("larm",e("lh").add(p),e("lp"));this.roll("l",w,b.dor.clone().applyQuaternion(n.lfa),e("n"),1),n.lha.copy(n.lfa)}let m=this.b,y=h(b=>{let w=this.par[b];m[b].quaternion.copy(w?n[w].clone().invert().multiply(n[b]):n[b])},"loc");for(let b of["pelvis","spine","chest","neck","head"])y(b);for(let b of"lr"){for(let R of["clav","ua","fa","ha","th","sh","ft"])y(b+R);let w=h((R,v,E)=>m[b+R].quaternion.identity().slerp(m[b+v].quaternion,E),"hf");w("pd","ua",.52),w("el","fa",.5),w("kn","sh",.5),w("ts","th",.62);let S=this.hand[b],M=b==="l"?ed(t[_n.open],0,1):0;for(let R in S.grip)m[R].quaternion.copy(S.grip[R]),M&&m[R].quaternion.slerp(S.open[R],M)}m.pelvis.position.copy(s.pelvis)}roll(t,e,n,s,r){n.addScaledVector(e,-n.dot(e)).normalize(),s=s.clone().addScaledVector(e,-s.dot(e)).normalize();let a=Math.atan2(vm.crossVectors(n,s).dot(e),n.dot(s));for(;a-this.ang[t]>Math.PI;)a-=2*Math.PI;for(;a-this.ang[t]<-Math.PI;)a+=2*Math.PI;Math.abs(a)>4.2&&(a-=Math.sign(a)*2*Math.PI),this.ang[t]=a,this.W[t+"fa"].premultiply(il().setFromAxisAngle(e,a*r))}mountShield(t,e=D(-.15,1,0)){let n=this.hand.l,s=this.L.larm,r=s.df,a=n.dor,o=s.l2,l=t.R,c=t.d,u=l<.24,f=n.ctr.clone().addScaledVector(r,o),d=u?f.dot(r):o*.8,p=Math.min(.95,(d-.06)/l),x=.074-(u?c-.012:c*(1-p*p)*.9),_=r.clone().multiplyScalar(d).addScaledVector(a,f.dot(a)*0+x),g=D().crossVectors(a,r);_.addScaledVector(g,f.dot(g)*.5);let m=(this.upL||D().crossVectors(r,a).multiplyScalar(-1)).clone();m.addScaledVector(a,-m.dot(a)).normalize(),this.shield.position.copy(_),this.shield.quaternion.setFromRotationMatrix(new Ot().makeBasis(D().crossVectors(m,a),m,a)),this.arme&&this.arme.removeFromParent();let y=this.arme=new He,b=new Ve({color:"#2e1c12",roughness:.8}),w=new Ve({color:"#6b675f",roughness:.45,metalness:.9}),S=h((v,E,I,L)=>{let F=new fs(new bi(v),24,E,7),q=new Ht(F,I);y.add(q)},"tb"),M=n.ax.clone(),R=h(v=>{let E=v.clone().sub(_),I=E.dot(a),L=Math.hypot(E.dot(m),E.dot(D().crossVectors(m,a)))/l;return c*(1-Math.min(1,L*L))+.004-I},"back");for(let v of[-1,1]){let E=f.clone().addScaledVector(M,v*.066),I=E.clone().addScaledVector(a,Math.max(.02,R(E)));S([E.clone().addScaledVector(M,-v*.02),E,E.clone().lerp(I,.5).addScaledVector(M,v*.012),I.clone().addScaledVector(M,v*.014)],.0062,w)}if(S([f.clone().addScaledVector(M,-.066),f,f.clone().addScaledVector(M,.066)],.0165,b),!u)for(let v of[.36]){let E=r.clone().multiplyScalar(o*v),I=[];for(let L=0;L<=14;L++){let F=L/14*Math.PI,q=Math.cos(F),X=-Math.sin(F),B=E.clone().addScaledVector(g,q*.069).addScaledVector(a,X*.069);I.push(B)}for(let L of[0,14]){let F=I[L].clone();F.addScaledVector(a,Math.max(.015,R(F))),L?I.push(F):I.unshift(F)}for(let L of[-.012,0,.012])S(I.map(F=>F.clone().addScaledVector(r,L)),.0068,b)}this.b.lfa.add(y),y.traverse(v=>{v.isMesh&&(v.castShadow=!0)})}};function Mm(i,t=1.12){let e=i.attributes.position;for(let n=0;n<e.count;n++)if(e.getY(n)<.064){let s=e.getY(n),r=1+(t-1)*Math.min(1,(.064-s)/.02);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r)}return e.needsUpdate=!0,i}h(Mm,"fatGrip");var U2=sl({}),Wi={lh:[.34,1.24,.24],n:[.75,.1,.65]},hn=h((i,t)=>sd(i,U2,t),"P"),k=1,$s={stand:hn([[0,{root:[0,-.012,0],pel:[0,-4,0],spi:[0,0,0],che:[-2,-6,0],nec:[0,4,0],hea:[2,8,0],lf:[.15,.077,.07],rf:[-.17,.085,-.06],rt:[0,-26,0],lt:[0,12,0],rfp:[-.35,0,1],rh:[-.42,.93,.14],d:[-.26,-.6,.76],rp:[-.7,-.3,-.8],lh:[.44,.98,.12],n:[1,.08,.3],lp:[.8,-.2,-.8]},k],[1.9,{root:[.004,-.018,0],che:[0,-6,0]},k],[3.8,{root:[0,-.012,0],che:[-2,-6,0]},k]],{loop:1}),guard:hn([[0,{},k],[1.5,{root:[.008,-.104,.004],rh:[-.505,1.258,.105],lh:[.105,1.262,.452],che:[4,-9,0]},k],[3,{},k]].map(([i,t,e])=>[i,{...i===1.5?{}:{root:[0,-.095,0],rh:[-.5,1.27,.1],lh:[.1,1.27,.45],che:[3,-10,0]},...t},e]),{loop:1}),L:hn([[0,{}],[.11,{che:[2,-38,4],pel:[0,-34,0],rh:[-.5,1.44,-.1],d:[-.5,.62,-.6],...Wi,root:[-.02,-.1,-.04]},k],[.185,{che:[5,-8,0],rh:[-.5,1.38,.22],d:[-.93,.22,.3],ed:[0,0,1],root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[7,14,-2],pel:[0,-8,0],rh:[-.14,1.3,.53],d:[-.15,.05,.99],ed:[1,0,0],root:[.02,-.14,.2],lf:[.17,.077,.47],nec:[0,8,0],hea:[3,-2,0]}],[.29,{che:[7,30,-4],pel:[0,0,0],rh:[.22,1.2,.42],d:[.9,-.16,.4],ed:[.4,0,-.9],hea:[3,-14,0]}],[.38,{che:[6,36,-4],rh:[.32,1.14,.24],d:[.8,-.3,-.52]},k],[.66,{},k]].map((i,t)=>t===6?[i[0],Wn(),k]:i),{hit:.235}),R:hn([[0,{}],[.11,{che:[4,30,-4],pel:[0,-4,0],nec:[0,4,0],hea:[3,-12,0],rh:[.26,1.4,.26],d:[.62,.52,-.58],...Wi,rp:[-.5,-.5,.5],root:[.02,-.1,-.02]},k],[.185,{che:[5,12,0],rh:[.14,1.36,.44],d:[.93,.2,.3],ed:[-.2,0,1],root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[6,-14,3],pel:[0,-20,0],nec:[0,12,0],hea:[3,10,0],rh:[-.16,1.3,.54],d:[.1,.05,.99],ed:[-1,0,0],root:[-.02,-.14,.2],lf:[.17,.077,.47]}],[.29,{che:[5,-34,5],pel:[0,-30,0],hea:[3,26,0],rh:[-.5,1.24,.32],d:[-.92,-.1,.36],ed:[-.4,0,-.9]}],[.38,{che:[4,-42,6],rh:[-.6,1.2,.08],d:[-.78,-.22,-.58],rp:[-.7,-.8,-.3]},k],[.66,Wn(),k]],{hit:.235}),D:hn([[0,{}],[.13,{che:[-12,-22,0],pel:[0,-26,0],hea:[8,16,0],rc:[0,0,-22],rh:[-.24,1.82,0],d:[.12,.42,-.9],rp:[-1,.1,.4],...Wi,root:[0,-.07,-.05]},k],[.2,{che:[2,-8,0],rh:[-.2,1.82,.28],d:[.06,.96,.28],ed:[0,0,1],root:[0,-.11,.1],lf:[.17,.13,.38]}],[.25,{che:[14,4,0],pel:[4,-12,0],rc:[0,0,-8],rh:[-.12,1.42,.56],d:[.03,.22,.97],ed:[0,-1,.2],root:[0,-.17,.21],lf:[.17,.077,.48]}],[.3,{che:[22,12,0],rh:[-.02,1.06,.48],d:[.05,-.55,.83],ed:[0,-.8,-.5]}],[.39,{che:[24,16,0],rh:[.06,.96,.36],d:[.14,-.82,.55],root:[0,-.21,.2]},k],[.7,Wn(),k]],{hit:.25}),U:hn([[0,{}],[.12,{che:[14,-34,8],pel:[2,-32,0],hea:[-4,22,0],rh:[-.42,1.02,-.06],d:[-.4,-.74,-.54],...Wi,root:[-.03,-.2,-.02]},k],[.185,{che:[10,-16,4],rh:[-.34,1.02,.28],d:[-.28,-.7,.66],ed:[0,.2,1],root:[0,-.18,.1],lf:[.17,.12,.38]}],[.235,{che:[-2,4,0],pel:[0,-12,0],rh:[-.14,1.3,.55],d:[-.05,.1,.99],ed:[0,1,0],root:[0,-.11,.19],lf:[.17,.077,.47]}],[.29,{che:[-12,16,-4],rc:[0,0,-18],rh:[-.02,1.64,.44],d:[.14,.86,.48],ed:[0,.5,-.9],root:[0,-.07,.2]}],[.38,{che:[-15,20,-4],rh:[.02,1.76,.26],d:[.24,.93,-.26],rp:[-1,-.2,.3]},k],[.68,Wn(),k]],{hit:.235}),pL:hn([[0,{}],[.07,{che:[3,14,0],rh:[-.02,1.42,.46],d:[.42,.86,.28],ed:[1,0,.3],...Wi,root:[.03,-.12,.04]},k],[.2,{rh:[.04,1.42,.44],root:[.04,-.12,0]},k],[.46,Wn(),k]],{hit:.07}),pR:hn([[0,{}],[.07,{che:[3,-30,0],rh:[-.42,1.42,.42],d:[-.34,.88,.3],ed:[-1,0,.3],...Wi,root:[-.03,-.12,.04]},k],[.2,{rh:[-.46,1.41,.38],root:[-.04,-.12,0]},k],[.46,Wn(),k]],{hit:.07}),pU:hn([[0,{}],[.07,{che:[-8,-8,0],rc:[0,0,-16],rh:[-.32,1.74,.34],d:[.94,.2,.26],ed:[0,1,.2],rp:[-1,-.4,.1],...Wi,root:[0,-.16,.02]},k],[.2,{rh:[-.3,1.64,.32],root:[0,-.21,-.01]},k],[.46,Wn(),k]],{hit:.07}),pD:hn([[0,{}],[.07,{che:[12,-12,0],rh:[-.36,1.16,.44],d:[.74,-.62,.28],ed:[0,-1,.2],...Wi,root:[0,-.17,.04]},k],[.2,{rh:[-.34,1.22,.4],root:[0,-.15,0]},k],[.46,Wn(),k]],{hit:.07}),bounce:hn([[0,{}],[.06,{che:[-8,-30,4],hea:[-4,24,0],root:[0,-.08,-.14],rh:[-.58,1.4,-.04],d:[-.66,.74,-.1],...Wi},k],[.17,{root:[-.02,-.13,-.19],rf:[-.24,.085,-.4],che:[4,-24,2]},k],[.46,Wn(),k]]),block:hn([[0,{}],[.1,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],nec:[2,10,0],hea:[6,12,0],rh:[-.46,1.22,-.02],d:[-.12,.62,.76]},k]],{hold:1}),blockHit:hn([[0,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0]}],[.06,{lh:[-.02,1.34,.34],n:[.1,.34,1],root:[0,-.22,-.17],che:[12,-8,0],hea:[12,12,0]},k],[.3,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],hea:[6,12,0]},k]]),dL:hn([[0,{}],[.07,{root:[.1,-.24,0],che:[10,-14,-10],lf:[.44,.2,.2],lh:[.12,1.22,.4]}],[.2,{root:[.64,-.27,-.06],che:[14,-20,-16],pel:[0,-30,0],lf:[.88,.077,.16],rf:[.2,.16,-.22],rh:[-.4,1.2,.14],d:[-.1,.55,.83]}],[.3,{root:[.8,-.22,-.06],che:[8,-14,-6],rf:[.5,.085,-.26]},k],[.4,{root:[.74,-.16,-.04],lf:[.7,.16,.22]}],[.54,{root:[.18,-.15,0],che:[5,-8,6],lf:[.22,.077,.26],rf:[.1,.15,-.24]}],[.66,Wn(),k]],{iv:[.02,.46]}),dR:hn([[0,{}],[.07,{root:[-.1,-.24,0],che:[10,-6,10],rf:[-.48,.2,-.16],lh:[.1,1.24,.42]}],[.2,{root:[-.64,-.27,-.06],che:[14,4,16],pel:[0,-16,0],rf:[-.92,.085,-.16],lf:[-.22,.16,.24],rh:[-.42,1.22,.1],d:[-.2,.55,.8]}],[.3,{root:[-.8,-.22,-.06],che:[8,0,6],lf:[-.52,.077,.22]},k],[.4,{root:[-.74,-.16,-.04],rf:[-.78,.16,-.2]}],[.54,{root:[-.18,-.15,0],che:[5,-10,-6],rf:[-.28,.085,-.24],lf:[-.06,.14,.26]}],[.66,Wn(),k]],{iv:[.02,.46]}),hurt:hn([[0,{}],[.07,{che:[-22,10,8],nec:[-8,14,0],hea:[-16,20,6],root:[.02,-.1,-.2],rh:[-.62,1.3,-.06],d:[-.62,.5,.5],lh:[.4,1.2,.28],n:[.8,.1,.5]},k],[.2,{root:[0,-.2,-.3],che:[16,-4,0],nec:[6,14,0],hea:[14,14,0],rf:[-.24,.085,-.46]}],[.52,Wn(),k]]),cast:hn([[0,{}],[.22,{che:[-4,10,0],pel:[0,-10,0],lh:[.28,1.16,.16],n:[1,0,.3],rh:[-.48,1.18,-.08],d:[-.3,.2,.92],root:[0,-.16,-.06]},k],[.4,{che:[4,-30,0],pel:[0,-26,0],nec:[0,20,0],hea:[3,24,0],lc:[0,-6,6],lh:[.1,1.5,.56],n:[.96,.2,.25],root:[0,-.12,.12],lf:[.16,.077,.36]},k],[.75,{lh:[.1,1.52,.57]},k],[1.05,Wn(),k]],{hit:.4}),kill:hn([[0,{}],[.3,{che:[-6,-40,0],pel:[0,-38,0],hea:[4,34,0],rh:[-.42,1.4,-.22],d:[.14,-.1,.98],ed:[0,-1,0],rp:[-.8,.2,-.6],...Wi,root:[0,-.14,-.08]},k],[.5,{rh:[-.42,1.4,-.24],root:[0,-.14,-.09]},k],[.6,{che:[10,6,0],pel:[0,-6,0],hea:[3,0,0],rh:[-.1,1.26,.56],d:[.02,-.3,.95],root:[0,-.22,.34],lf:[.17,.077,.62],rf:[-.2,.12,-.14],rt:[18,-30,0]},k],[1.35,{che:[12,10,0],rh:[-.1,1.24,.6],root:[0,-.24,.38]},k],[1.55,{che:[4,-34,4],pel:[0,-30,0],hea:[3,28,0],rh:[-.56,1.28,.06],d:[-.62,.1,.78],root:[0,-.12,.1]}],[1.8,{che:[2,-44,4],rh:[-.66,1.16,-.06],d:[-.7,-.5,.5],rf:[-.22,.085,-.24],rt:[0,-52,0],lf:[.16,.077,.3]},k],[2.12,{che:[4,-54,2],pel:[0,-42,0],nec:[0,18,0],hea:[4,38,0],rh:[-.6,1.46,-.18],d:[-.6,.42,-.68],rp:[-.8,-.1,-.6],root:[0,-.13,-.04]},k],[2.5,{che:[4,-58,2],rh:[-.6,1.48,-.22],root:[0,-.15,-.06]},k],[2.6,{che:[6,-12,0],pel:[0,-22,0],hea:[4,10,0],rh:[-.46,1.38,.24],d:[-.91,.04,.4],ed:[0,0,1],root:[0,-.16,.26],lf:[.17,.12,.5]}],[2.66,{che:[7,14,0],pel:[0,-8,0],hea:[4,-4,0],rh:[-.12,1.35,.55],d:[-.1,0,.99],ed:[1,0,0],root:[0,-.18,.32],lf:[.17,.077,.58]}],[2.73,{che:[7,34,0],hea:[6,-16,0],rh:[.26,1.31,.4],d:[.9,-.06,.42],ed:[.4,0,-.9]}],[2.88,{che:[6,44,0],rh:[.38,1.24,.18],d:[.78,-.2,-.58]},k],[3.5,{che:[7,40,0],root:[0,-.15,.3]},k],[4.5,{ed:[0,0,0],che:[8,-12,0],pel:[0,-14,0],root:[0,-.05,0],lf:[.15,.077,.1],rf:[-.17,.085,-.1],rh:[-.44,.98,.1],d:[-.22,-.66,.72],lh:[.34,1.06,.14],n:[1,.1,.4],nec:[4,6,0],hea:[10,8,0],rp:[-.7,-.4,-.6]},k]],{hit:.6,cut:2.655,hold:1}),die:hn([[0,{}],[.1,{che:[-18,0,6],hea:[-18,8,0],root:[0,-.12,-.16],rh:[-.6,1.24,0],d:[-.6,.3,.7],lh:[.44,1.1,.2],n:[.9,.1,.3]},k],[.5,{root:[0,-.5,-.06],che:[18,-6,0],pel:[8,-12,0],hea:[24,0,0],lf:[.16,.077,.22],lfp:[.2,0,1],rf:[-.18,.12,-.5],rt:[60,-10,0],rfp:[-.1,-.6,1],rh:[-.46,.98,.16],d:[-.25,-.5,.82],lh:[.36,.96,.28]}],[.95,{root:[0,-.53,-.04],che:[26,-6,0],hea:[30,0,0]},k],[1.45,{root:[.04,-.8,.26],pel:[66,-10,0],che:[12,-4,0],spi:[6,0,0],nec:[-6,10,0],hea:[-4,30,0],lf:[.2,.09,-.4],lt:[70,10,0],lfp:[.5,-.4,.6],rf:[-.22,.09,-.62],rt:[75,-10,0],rh:[-.52,.8,.62],d:[-.5,-.02,.86],lh:[.46,.78,.5],n:[.2,1,.1]},k]],{hold:1}),salute:hn([[0,{}],[.6,{root:[0,-.02,0],pel:[0,-6,0],che:[-4,-6,0],nec:[0,4,0],hea:[-4,6,0],lf:[.15,.077,.08],rf:[-.17,.085,-.08],rh:[-.18,1.4,.34],d:[.04,1,.06],lh:[.34,1.1,.16],n:[1,.1,.4]},k],[1.5,{},k],[2.1,Wn(),k]])};function Wn(){return Object.fromEntries(Object.entries({root:[0,-.095,0],pel:[0,-24,0],spi:[4,-6,0],che:[3,-10,0],nec:[0,16,0],hea:[3,18,0],lc:[0,0,4],rc:[0,0,-6],lf:[.16,.077,.26],lfp:[.25,0,1],lt:[0,2,0],rf:[-.22,.085,-.24],rfp:[-.7,0,.8],rt:[0,-52,0],rh:[-.5,1.27,.1],rp:[-.8,-.6,-.4],d:[-.36,.58,.73],ed:[0,0,0],lh:[.1,1.27,.45],lp:[.8,-.6,0],n:[.18,.1,1]}))}h(Wn,"base");var bm={two:1,root:[0,-.07,0],pel:[0,-20,0],spi:[6,-6,0],che:[8,-12,0],nec:[-4,18,0],hea:[4,16,0],lf:[.2,.077,.24],lfp:[.35,0,1],lt:[0,10,0],rf:[-.26,.085,-.24],rfp:[-.8,0,.7],rt:[0,-50,0],rh:[-.24,1.06,.32],rp:[-1,-.3,-.3],lp:[1,-.4,-.2],d:[-.34,-.52,.78],ed:[0,0,0]},N2=sl(bm),Oe=h((i,t)=>sd(i,N2,t),"Bc"),En=h(()=>({...bm,two:1}),"rest"),rd=h((i,t,e={})=>Oe([[0,{}],[.09,{che:[-16,0,0],hea:[-8,16,0],root:[0,-.06,-.14],rh:i,d:t,rp:[-1,-.2,0],...e},k],[.34,{root:[0,-.1,-.1]},k]],{hold:1}),"rec");function F2(){let i=h((t,e)=>Oe([[0,{}],[.13,t],[.2,t,k],[.27,{...t,...e},k],[.5,{...t},k],[.85,En(),k]],{hit:.2}),"w");return{gL:i({che:[4,10,-4],pel:[0,-6,0],hea:[4,-4,0],rh:[.16,1.06,.42],d:[.16,.97,.12],rp:[-.6,-.6,.5],root:[.03,-.12,.02]},{che:[-4,-6,4],rh:[.06,1.08,.3],d:[-.1,.98,-.06],root:[-.05,-.12,-.12]}),gR:i({che:[4,-28,4],pel:[0,-26,0],hea:[4,24,0],rh:[-.36,1.06,.38],d:[-.18,.97,.12],root:[-.03,-.12,.02]},{che:[-4,-12,-4],rh:[-.28,1.08,.28],d:[.1,.98,-.06],root:[.05,-.12,-.12]}),gD:i({che:[-6,-8,0],hea:[-6,10,0],rc:[0,0,-18],lc:[0,0,16],rh:[-.34,1.62,.38],d:[.96,.14,.22],rp:[-1,-.1,.2],lp:[1,0,.2],root:[0,-.1,.02]},{che:[8,-8,0],rh:[-.32,1.46,.32],d:[.94,.02,.3],root:[0,-.24,-.06]}),gU:i({che:[14,-14,0],hea:[-4,14,0],rh:[-.26,1.12,.42],d:[.56,-.78,.26],root:[0,-.16,.02]},{che:[0,-10,0],rh:[-.24,1.26,.34],d:[.62,-.66,.4],root:[0,-.08,-.12]})}}h(F2,"wards");function B2(){let i={},t=h(f=>[[.56,{che:[20,-14+f*14,f*-5],pel:[3,-18,0],nec:[2,10,0],hea:[12,10,f*-4],rc:[0,0,-6],lc:[0,0,4],spi:[6,-6,0],root:[f*.08,-.21,-.18],rh:[-.28,1.02,.32],d:[-.34,-.52,.78],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.85,{che:[15,-12+f*6,f*3],hea:[4,12,0],root:[f*.02,-.17,-.14]},k],[1.15,{che:[21,-16,f*-2],root:[f*.05,-.2,-.17],rh:[-.27,.99,.34]},k],[1.6,{che:[14,-12,0],hea:[2,14,0],root:[0,-.15,-.12]},k]],"off"),e={che:[-8,-50,16],pel:[-4,-38,6],nec:[-6,2,8],hea:[-10,-18,18],root:[-.11,-.09,-.15],rh:[-.48,1.14,.18],d:[-.9,-.04,.42]},n={che:[-8,36,-16],pel:[-4,8,-6],nec:[-6,6,-8],hea:[-10,34,-18],root:[.11,-.09,-.15],rh:[.12,1.16,.3],d:[.8,.06,.58],rp:[-.6,-.5,.5]},s={che:[40,-8,0],pel:[10,-16,0],spi:[12,-6,0],nec:[10,6,0],hea:[30,8,0],root:[0,-.28,-.06],rh:[-.2,.86,.4],d:[-.16,-.74,.64]},r={che:[-32,-6,5],pel:[-6,-16,0],spi:[-8,-4,0],nec:[-16,8,0],hea:[-30,8,6],root:[0,-.03,-.2],rh:[-.36,1.42,.12],d:[-.64,.74,.1],rp:[-1,-.2,0]},a=h((f,d,p,x)=>Oe([[0,{}],[.065,f,k],[.17,{...f,...x}],[.27,p],...t(d)],{hold:1}),"hit");i.hL=a(e,-1,{rf:[-.42,.085,-.46],root:[-.17,-.18,-.22]},{rf:[-.36,.17,-.38],che:[4,-52,18],root:[-.16,-.14,-.21],hea:[6,-26,16]}),i.hR=a(n,1,{rf:[-.12,.085,-.5],root:[.17,-.18,-.22]},{rf:[-.18,.17,-.4],lf:[.3,.077,.2],che:[4,40,-18],root:[.16,-.14,-.21],hea:[6,38,-16]}),i.hD=a(s,0,{rf:[-.28,.085,-.4],root:[0,-.34,-.14]},{rf:[-.27,.13,-.32],che:[46,-8,2],root:[0,-.36,-.1]}),i.hU=a(r,0,{rf:[-.28,.085,-.54],root:[0,-.14,-.3]},{rf:[-.28,.18,-.44],che:[-26,-8,5],root:[0,-.07,-.29]}),i.stum=Oe([[0,{}],[.07,{...r,che:[-36,14,-10],hea:[-34,20,-10],root:[.03,-.05,-.22],rh:[-.52,1.34,0],d:[-.92,.3,.1]},k],[.2,{rf:[-.32,.2,-.52],root:[.05,-.1,-.36],che:[-24,18,-12]}],[.3,{rf:[-.34,.085,-.68],root:[.05,-.18,-.46]}],[.42,{lf:[.28,.17,-.02],che:[8,6,-6],hea:[10,10,0],root:[.03,-.22,-.5]}],[.54,{lf:[.3,.077,-.14],root:[.02,-.26,-.5],che:[26,-6,0],pel:[4,-16,0],spi:[6,-6,0],nec:[4,8,0],hea:[16,8,0],rh:[-.34,.98,.26],d:[-.56,-.56,.6]}],[.9,{che:[18,-12,2],root:[0,-.2,-.46]},k],[1.25,{che:[25,-10,-2],root:[.02,-.24,-.48]},k],[1.7,{che:[16,-12,0],hea:[4,12,0],root:[0,-.17,-.44]},k]],{hold:1});let o=h((f,d,p,x={})=>Oe([[0,{}],[.085,{che:[-20,p*26-8,p*-8],pel:[-4,p*10-16,0],hea:[-14,10-p*10,p*-8],root:[p*.04,-.06,-.18],rh:f,d,rp:[-1,-.2,0],...x},k],[.22,{rf:[-.3,.19,-.44],root:[p*.08,-.12,-.3],che:[-10,p*34-8,p*-10]}],[.33,{rf:[-.31,.085,-.56],root:[p*.08,-.2,-.34]}],[.6,{che:[22,-6+p*12,p*-4],pel:[3,-16,0],nec:[2,8,0],hea:[14,8,0],rc:[0,0,-6],lc:[0,0,4],root:[p*.05,-.24,-.28],rh:[-.3,1,.28],d:[-.44,-.58,.68],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.95,{che:[15,-12,p*3],root:[0,-.18,-.22],hea:[6,12,0]},k],[1.3,{che:[22,-10,p*-2],root:[p*.03,-.22,-.25]},k],[1.8,{che:[13,-12,0],hea:[2,14,0],root:[0,-.15,-.18]},k]],{hold:1}),"rl");i.reL=o([-.4,1.42,.1],[-.76,.62,-.18],-1),i.reR=o([.28,1.42,.16],[.76,.62,-.18],1,{rp:[-.6,-.5,.6]}),i.reD=o([-.08,1.76,.06],[.1,.72,-.68],0,{rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),i.reU=o([-.3,.98,.16],[-.58,-.62,.52],-.6,{che:[10,-30,8]}),i.over=Oe([[0,{}],[.16,{che:[30,20,-8],pel:[6,4,0],hea:[14,-6,0],root:[.1,-.22,.1],rh:[.16,.94,.4],d:[.6,-.58,.55],rp:[-.8,-.4,.3]}],[.34,{rf:[-.06,.15,.16],root:[.14,-.28,.14],che:[36,26,-10]}],[.46,{rf:[0,.085,.3],root:[.12,-.3,.16]}],[.8,{che:[26,8,-4],pel:[4,-4,0],hea:[6,4,0],root:[.06,-.24,.08],rh:[-.04,.98,.36],d:[.18,-.66,.73]},k],[1.15,{rf:[-.18,.15,-.06],che:[20,-4,0],root:[.02,-.2,0]}],[1.3,{rf:[-.26,.085,-.22],root:[0,-.18,-.04]}],[1.9,{che:[13,-12,0],root:[0,-.14,-.04],rh:[-.22,1.04,.32],d:[-.24,-.5,.83]},k]],{hold:1});let l={root:[0,-.4,.1],che:[34,0,0],pel:[8,-6,0],hea:[-6,4,0],rh:[-.03,.92,.44],d:[0,-.62,.78],lf:[.22,.077,.4],rf:[-.28,.085,-.16]};i.stuck=Oe([[0,l],[.3,{root:[-.02,-.3,-.02],che:[22,-8,4],hea:[6,8,0]},k],[.46,{root:[0,-.36,.06],che:[33,2,-2]}],[.72,{root:[.03,-.27,-.06],che:[18,8,-5],hea:[8,0,0]},k],[.88,{root:[0,-.35,.04],che:[32,0,2]}],[1.18,{root:[-.02,-.26,-.08],che:[14,-8,4],hea:[4,10,0]},k],[1.34,{root:[0,-.14,-.2],che:[-14,-14,0],hea:[-6,12,0],rh:[-.2,1.24,.26],d:[-.3,.3,.9],rf:[-.28,.085,-.36]},k],[1.8,En(),k]],{hold:1}),i.regain=Oe([[0,{root:[0,-.19,-.16],che:[18,-12,0],hea:[8,12,0],rh:[-.28,1,.32],d:[-.34,-.52,.78],rf:[-.3,.085,-.42]}],[.16,{rf:[-.28,.14,-.32],root:[0,-.14,-.08],che:[4,-18,0],rh:[-.34,1.16,.28],d:[-.62,.3,.72]}],[.3,{rf:[-.26,.085,-.24],root:[0,-.1,.02],che:[2,-16,0],hea:[-4,16,0],rh:[-.26,1.14,.38],d:[-.1,.86,.5]},k],[.55,{},k],[.9,En(),k]]);let c={root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},u=h(f=>Oe([[0,c],[.065,f,k],[.22,{...f,hea:c.hea,root:[f.root[0]*1.2,-.54,f.root[2]-.04]}],[.52,c,k],[1,{...c,che:[28,0,0],root:[0,-.52,-.1]},k],[1.5,c,k]],{hold:1}),"kn");return i.kL=u({...c,che:[4,-38,20],nec:[0,-6,10],hea:[-4,-34,20],root:[-.12,-.48,-.16]}),i.kR=u({...c,che:[4,36,-22],nec:[0,8,-10],hea:[-4,36,-20],root:[.12,-.48,-.16]}),i.kD=u({...c,che:[46,0,0],nec:[16,4,0],hea:[34,4,0],root:[0,-.6,-.06]}),i.kU=u({...c,che:[-22,4,4],nec:[-14,4,0],hea:[-32,4,6],root:[0,-.44,-.22],rh:[-.34,1.02,.3],d:[-.44,-.62,.64]}),i}h(B2,"reels");var Xi={recR:rd([.28,1.42,.2],[.72,.66,-.12],{che:[-14,28,-6],hea:[-6,-18,0],rp:[-.6,-.5,.6]}),recD:rd([-.06,1.76,.1],[.1,.8,-.55],{che:[-22,-8,0],rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),recU:rd([-.24,1.02,.22],[-.5,-.5,.7],{che:[14,-24,8],root:[0,-.2,-.16]}),guard:Oe([[0,En(),k],[.3,{lf:[.29,.125,.28],root:[.03,-.08,.01],che:[9,-9,1]}],[.55,{lf:[.36,.077,.29],root:[.09,-.105,.02],rh:[-.2,1.09,.34],d:[-.26,-.4,.88]}],[.85,{rf:[-.16,.14,-.2],root:[.14,-.085,.02],che:[7,-7,2]}],[1.1,{rf:[-.09,.085,-.22],root:[.15,-.105,.02],rh:[-.18,1.13,.33],d:[-.3,-.28,.91]}],[1.6,{root:[.13,-.09,.03],che:[10,-10,0]},k],[1.95,{rf:[-.2,.14,-.21],root:[.08,-.08,.02]}],[2.2,{rf:[-.28,.085,-.24],root:[.03,-.105,.01],rh:[-.22,1.1,.33],d:[-.36,-.4,.84]}],[2.55,{lf:[.26,.13,.26],root:[-.01,-.085,0],che:[8,-13,-1]}],[2.8,{lf:[.2,.077,.24],root:[-.02,-.1,0],rh:[-.25,1.04,.32],d:[-.36,-.54,.76]}],[3.4,En(),k]],{loop:1}),...F2(),...B2(),L:Oe([[0,{}],[.55,{che:[4,-44,5],pel:[0,-38,0],hea:[2,38,0],rh:[-.38,1.34,-.06],d:[-.52,.46,-.72],root:[-.04,-.1,-.1]},k],[.8,{che:[4,-48,5],rh:[-.39,1.36,-.09],root:[-.05,-.12,-.13]},k],[.91,{che:[7,-16,0],pel:[0,-24,0],hea:[3,18,0],rh:[-.36,1.28,.28],d:[-.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,10,-3],pel:[0,-6,0],hea:[3,0,0],rh:[-.06,1.22,.5],d:[-.12,0,.99],ed:[1,0,0],root:[.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,30,-5],pel:[0,8,0],hea:[3,-18,0],rh:[.26,1.18,.4],d:[.9,-.08,.42],ed:[.4,0,-.9],lp:[1,-.2,-.5]}],[1.18,{che:[8,40,-6],rh:[.36,1.16,.14],d:[.74,.02,-.67]},k],[1.7,En(),k]],{hit:.97,wind:.8}),R:Oe([[0,{}],[.55,{che:[4,36,-5],pel:[0,14,0],hea:[2,-26,0],rh:[.26,1.36,.14],d:[.58,.46,-.67],rp:[-.6,-.5,.6],lp:[1,-.2,-.6],root:[.04,-.1,-.1]},k],[.8,{che:[4,40,-5],rh:[.28,1.38,.11],root:[.05,-.12,-.13]},k],[.91,{che:[7,12,0],pel:[0,4,0],hea:[3,-8,0],rh:[.26,1.28,.34],d:[.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,-12,3],pel:[0,-12,0],hea:[3,10,0],rh:[-.04,1.22,.5],d:[.12,0,.99],ed:[-1,0,0],root:[-.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,-32,5],pel:[0,-28,0],hea:[3,28,0],rh:[-.34,1.18,.34],d:[-.92,-.06,.38],ed:[-.4,0,-.9],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[1.18,{che:[8,-44,6],rh:[-.42,1.16,.06],d:[-.72,.02,-.69]},k],[1.7,En(),k]],{hit:.97,wind:.8}),D:Oe([[0,{}],[.6,{che:[-14,-10,0],pel:[-4,-14,0],hea:[12,10,0],rc:[0,0,-20],lc:[0,0,20],rh:[-.08,1.8,.08],d:[.06,.36,-.93],rp:[-1,.1,.5],lp:[1,.1,.5],root:[0,-.04,-.1]},k],[.86,{che:[-17,-10,0],rh:[-.08,1.82,.05],root:[0,-.03,-.13]},k],[.95,{che:[4,-4,0],rh:[-.07,1.78,.32],d:[.02,.96,.28],ed:[0,0,1],root:[0,-.1,.1],lf:[.2,.14,.38]}],[1,{che:[16,2,0],pel:[6,-8,0],hea:[-2,6,0],rc:[0,0,-6],lc:[0,0,6],rh:[-.05,1.38,.52],d:[.01,.18,.98],ed:[0,-1,.2],root:[0,-.18,.22],lf:[.2,.077,.48]}],[1.05,{che:[28,4,0],rh:[-.03,.98,.46],d:[0,-.5,.87],ed:[0,-.8,-.5],root:[0,-.24,.24]}],[1.22,{che:[30,4,0],rh:[-.03,.92,.44],d:[0,-.6,.8],root:[0,-.27,.24]},k],[1.45,{},k],[1.95,En(),k]],{hit:1,wind:.86,slam:1.06}),U:Oe([[0,{}],[.55,{che:[20,-38,10],pel:[4,-36,0],hea:[-8,30,0],rh:[-.34,.98,0],d:[-.5,-.52,-.69],root:[-.04,-.24,-.06]},k],[.8,{che:[22,-42,10],rh:[-.35,.96,-.04],root:[-.05,-.27,-.09]},k],[.91,{che:[12,-18,4],pel:[2,-24,0],rh:[-.28,1,.3],d:[-.4,-.62,.68],ed:[0,.2,1],root:[0,-.2,.12],lf:[.2,.14,.38]}],[.97,{che:[0,2,0],pel:[0,-10,0],hea:[2,8,0],rh:[-.06,1.26,.52],d:[-.05,.08,.99],ed:[0,1,0],root:[0,-.12,.21],lf:[.2,.077,.48]}],[1.03,{che:[-10,14,-4],rc:[0,0,-16],lc:[0,0,14],rh:[.04,1.62,.4],d:[.18,.86,.48],ed:[0,.5,-.9],root:[0,-.06,.22],rp:[-1,-.2,.3],lp:[1,-.2,.3]}],[1.18,{che:[-14,20,-4],rh:[.06,1.74,.18],d:[.26,.9,-.35]},k],[1.75,En(),k]],{hit:.97,wind:.8}),slam:Oe([[0,{}],[.45,{root:[0,-.34,-.1],che:[20,-12,0],hea:[-10,12,0],rh:[-.22,1.1,.3],d:[-.3,.6,.74]},k],[.7,{root:[0,-.38,-.14],che:[24,-12,0]},k],[.88,{root:[0,.3,.1],che:[-16,-6,0],hea:[14,6,0],rc:[0,0,-22],lc:[0,0,22],rh:[-.06,1.8,.05],d:[.04,.4,-.91],rp:[-1,.1,.5],lp:[1,.1,.5],lf:[.18,.55,.14],lt:[30,6,0],rf:[-.22,.48,-.16],rt:[40,-30,0]}],[1.04,{root:[0,.36,.34],che:[-12,-4,0],rh:[-.06,1.82,.14],d:[.02,.8,-.6],lf:[.18,.5,.46]}],[1.14,{root:[0,-.16,.46],che:[18,0,0],hea:[-4,4,0],rh:[-.04,1.36,.5],d:[0,.12,.99],ed:[0,-1,.2],lf:[.22,.077,.74],lt:[0,8,0],rf:[-.28,.085,.1],rt:[0,-40,0]}],[1.19,{root:[0,-.42,.5],che:[36,0,0],rh:[-.03,.94,.46],d:[0,-.52,.85]}],[1.6,{root:[0,-.4,.48],che:[34,0,0]},k],[2.3,En(),k]],{hit:1.15,wind:.7,slam:1.19,red:1}),spin:Oe([[0,{}],[.5,{che:[10,-46,6],pel:[0,-44,0],hea:[2,44,0],rh:[-.4,1.14,-.06],d:[-.72,.1,-.68],root:[-.04,-.22,-.08]},k],[.78,{che:[10,-50,6],rh:[-.41,1.14,-.09]},k],[.9,{tw:60,che:[10,-20,0],pel:[0,-20,0],hea:[2,16,0],rh:[-.36,1.2,.26],d:[-.94,.04,.32],ed:[0,0,1],root:[0,-.16,.06]}],[1.06,{tw:220,rh:[-.34,1.22,.28],d:[-.94,.02,.34],root:[0,-.14,.18],lf:[.24,.12,.1],rf:[-.26,.1,-.06]}],[1.18,{tw:350,che:[10,4,0],pel:[0,-6,0],rh:[-.08,1.22,.5],d:[-.14,0,.99],ed:[1,0,0],root:[0,-.16,.26],lf:[.22,.077,.46],rf:[-.28,.085,-.18]}],[1.25,{tw:360,che:[10,30,-5],rh:[.26,1.18,.38],d:[.9,-.08,.42],hea:[3,-18,0]}],[1.45,{tw:360,che:[10,40,-6],rh:[.36,1.14,.12],d:[.74,0,-.67]},k],[2.1,{...En(),tw:360},k]],{hit:1.18,wind:.78,red:1}),kick:Oe([[0,{}],[.35,{root:[.1,-.1,-.06],che:[-4,14,0],pel:[0,10,0],rf:[-.12,.5,0],rt:[30,-10,0],rfp:[-.2,.2,1],rh:[-.1,1.3,.28],d:[.5,.8,.3]},k],[.52,{root:[.11,-.1,-.1],rf:[-.1,.62,.02]},k],[.62,{root:[.1,-.08,.26],che:[-16,-6,0],pel:[-10,-10,0],rf:[-.06,1,.98],rt:[-30,0,0]},k],[.74,{},k],[.98,{root:[.04,-.14,.1],rf:[-.22,.1,.16],rt:[0,-20,0],che:[8,-12,0],pel:[0,-16,0]}],[1.45,En(),k]],{hit:.61,wind:.52,red:1}),parried:Oe([[0,{}],[.09,{che:[-16,-26,6],hea:[-8,24,0],root:[-.03,-.06,-.14],rh:[-.36,1.4,.16],d:[-.7,.66,-.1],rp:[-1,-.2,0]},k],[.34,{che:[4,-22,2],root:[-.02,-.1,-.1],rh:[-.36,1.28,.14],d:[-.66,.5,.3]},k]],{hold:1}),open:Oe([[0,{}],[.28,{root:[0,-.2,-.1],che:[26,-6,0],pel:[4,-16,0],nec:[8,8,0],hea:[16,8,0],rh:[-.16,.96,.4],d:[-.12,-.62,.77]},k],[1,{root:[0,-.23,-.1],che:[29,-5,2]},k],[1.8,{root:[0,-.2,-.1],che:[26,-6,0]},k]],{hold:1}),broken:Oe([[0,{}],[.1,{che:[-26,8,6],hea:[-22,0,8],root:[.02,-.1,-.22],rh:[-.5,1.3,.04],d:[-.8,.1,.55]},k],[.5,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},k],[1.3,{root:[0,-.52,-.1],che:[28,0,-1]},k],[2.1,{root:[0,-.5,-.1],che:[24,0,-3]},k]],{hold:1}),rise:Oe([[0,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],hea:[18,4,0],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]}],[.55,En(),k]]),roar:Oe([[0,{}],[.45,{root:[0,-.22,-.04],che:[30,-6,0],hea:[20,6,0],rh:[-.16,1.06,.36],d:[-.1,-.5,.86]},k],[.8,{two:1,root:[0,-.02,.04],che:[-26,0,0],spi:[-8,0,0],nec:[-12,4,0],hea:[-22,4,0],rh:[-.44,1.36,.2],d:[-.62,.76,.18],rp:[-1,-.2,-.2]},k],[1.9,{che:[-30,4,0],hea:[-26,0,0]},k],[2.4,En(),k]],{hit:.8}),lunge:Oe([[0,{}],[.45,{two:0,che:[6,-50,4],pel:[2,-44,0],hea:[2,44,0],rh:[-.46,1.22,-.16],d:[.1,.02,.99],ed:[0,-1,0],rp:[-.9,-.1,-.5],root:[-.02,-.22,-.16],rf:[-.28,.085,-.36]},k],[.72,{che:[6,-54,4],rh:[-.47,1.24,-.2],root:[-.02,-.25,-.2]},k],[.8,{root:[0,-.2,.16],lf:[.2,.17,.5],che:[8,-26,0],pel:[2,-24,0],rh:[-.34,1.26,.2]}],[.87,{che:[14,20,0],pel:[4,2,0],hea:[2,-16,0],rh:[-.08,1.3,.66],d:[.04,.04,.99],root:[.02,-.26,.42],lf:[.2,.077,.7],rf:[-.26,.1,-.1],rt:[24,-40,0]}],[1.1,{che:[16,24,0],root:[.02,-.28,.44]},k],[1.65,{...En(),two:0},k]],{hit:.87,wind:.72,red:1}),maim:Oe([[0,{two:0}],[.08,{two:0,che:[-22,42,-16],pel:[-4,10,-6],hea:[-22,34,-16],root:[.07,-.08,-.2],rh:[-.52,1.22,.08],d:[-.82,.12,.55],lh:[.66,1.4,-.14],lp:[.8,-.3,-.4]},k],[.24,{rf:[-.31,.19,-.44],root:[.06,-.15,-.32],che:[4,30,-10]}],[.36,{rf:[-.32,.085,-.56],root:[.03,-.26,-.34]}],[.72,{che:[34,14,-4],pel:[4,-6,0],spi:[8,0,0],hea:[18,34,-8],nec:[6,12,0],root:[0,-.32,-.26],rh:[-.46,.92,.1],d:[-.44,-.8,.4],lh:[.36,1.06,.4],lp:[.9,-.2,-.3]},k],[1.25,{che:[29,18,-6],hea:[14,40,-8],lh:[.37,1.14,.4],root:[0,-.29,-.24]},k],[1.55,{che:[26,2,-2],hea:[-6,10,0],root:[0,-.26,-.18]}],[1.85,{che:[-26,2,0],spi:[-8,0,0],pel:[0,-14,0],nec:[-10,4,0],hea:[-24,4,0],root:[0,-.06,.06],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12],rp:[-1,-.2,-.2],lh:[.62,1.04,-.2]},k],[2.7,{che:[-29,5,0],hea:[-27,0,0]},k],[3.15,{...En(),two:0},k]],{hit:1.88,own:1}),bare:Oe([[0,{two:0}],[.07,{two:0,che:[-20,-34,12],nec:[-10,-20,12],hea:[-24,-46,22],pel:[-4,-26,0],root:[-.08,-.07,-.2],rh:[-.5,1.3,.06],d:[-.8,.4,.3]},k],[.24,{rf:[-.34,.19,-.46],root:[-.1,-.16,-.32],che:[4,-44,12]}],[.36,{rf:[-.36,.085,-.56],root:[-.08,-.26,-.34]}],[.75,{che:[30,-40,8],spi:[8,-6,0],nec:[8,-12,4],hea:[18,-34,8],root:[-.05,-.3,-.28],rh:[-.44,.94,.12],d:[-.46,-.78,.42]},k],[1.15,{che:[27,-38,7],hea:[16,-30,8]},k],[1.7,{che:[20,-6,2],nec:[-2,16,0],hea:[-13,30,4],root:[0,-.22,-.2],pel:[0,-14,0]},k],[2.35,{che:[18,-5,1],hea:[-15,31,7],nec:[-3,17,1]},k],[2.65,{che:[-24,0,0],spi:[-8,0,0],nec:[-8,4,0],hea:[-18,6,0],root:[0,-.06,.04],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12]},k],[3.3,{che:[-27,3,0],hea:[-20,2,0]},k],[3.7,{...En(),two:0},k]],{hit:2.66}),kneel:Oe([[0,{}],[.12,{che:[-22,6,6],hea:[-20,0,6],root:[.02,-.12,-.18]},k],[.6,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]},k],[1.4,{che:[26,0,2],root:[0,-.54,-.04]},k],[2.2,{che:[20,0,0],root:[0,-.52,-.04]},k]],{hold:1}),impaled:Oe([[0,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]}],[.07,{che:[-20,0,0],nec:[-12,0,0],hea:[-26,0,0],root:[0,-.46,-.14],rh:[-.36,1,.3],d:[-.55,-.6,.58]},k],[.75,{che:[-13,0,0],hea:[-6,0,0],root:[0,-.5,-.12]},k],[1.15,{che:[16,0,3],hea:[20,0,0],root:[0,-.54,-.05]},k],[1.75,{che:[2,0,0],nec:[-6,0,0],hea:[-12,4,0],root:[0,-.51,-.08]},k],[2.6,{che:[5,0,0],hea:[-9,4,0]},k]],{hold:1}),topple:Oe([[0,{root:[0,-.51,-.08],pel:[4,-6,0],che:[4,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.36,1,.3],d:[-.55,-.6,.58]}],[.1,{che:[-6,8,-6],root:[.02,-.5,-.1]},k],[.55,{che:[3,2,3],root:[0,-.53,-.07]},k],[1,{root:[.04,-.6,.04],che:[24,0,0]}],[1.5,{root:[.06,-.84,.4],pel:[74,-6,0],che:[10,0,0],spi:[4,0,0],nec:[-4,10,0],hea:[-4,34,0],lf:[.26,.09,-.42],lt:[75,10,0],lfp:[.6,-.4,.6],rf:[-.26,.09,-.6],rt:[78,-10,0],rh:[-.34,.72,.72],d:[-.3,-.02,.95]},k]],{hold:1})};function O2(i={}){let t=i.T??1,e=i.L??.66,n=i.B??.6,s=i.lift??.085,r=32,a=Math.PI*2,o=h(p=>p*p*(3-2*p),"ss"),l=h((p,x,_)=>Math.max(x,Math.min(_,p)),"cl"),c=h(p=>{p=(p%1+1)%1;let x=e*.47,_=-e*.53;if(p<n){let y=p/n,b=x+(_-x)*y,w=o(l((y-.72)/.28,0,1)),S=1-o(l(y/.16,0,1));return[b,.077+w*.05,-11*S+30*w]}let g=(p-n)/(1-n),m=o(o(g)*.75+g*.25);return[_+(x-_)*m,.077+.05*(1-o(l(g/.3,0,1)))+s*Math.sin(Math.PI*Math.min(1,g*1.1))**1.4,30*(1-o(l(g/.45,0,1)))-12*o(l((g-.55)/.45,0,1))]},"foot"),u=h(p=>{let x=p/t,[_,g,m]=c(x),[y,b,w]=c(x+.5),S=n/2,M=Math.cos(a*2*(x-S)),R=Math.cos(a*(x-S)),v=Math.sin(a*x+.4);return{root:[.022*R,-.058+.024*M,.012*M],pel:[2+1.5*M,-7*v,-3*R],spi:[3,3*v,1.2*R],che:[2,6*v-2,1.5*R],nec:[0,-1.5*v,0],hea:[1-1.2*M,1.5*v+2,-1.5*R],lf:[.115,g,_],lfp:[.18,0,1],lt:[m,7,0],rf:[-.125,b,y],rfp:[-.18,0,1],rt:[w,-9,0],rh:[-.4,.93+.012*M,.12+.1*v],rp:[-.7,-.35,-.7],d:[-.24,-.62,.74+.14*v],lh:[.41,.99+.01*M,.12-.05*v],lp:[.8,-.25,-.75],n:[1,.1,.28]}},"pose"),f=h(p=>sl(u(p)),"at"),d=[];for(let p=0;p<=r;p++){let x=p/r*t,_=f(x),g=f(x-.001),m=f(x+.001),y=new Float32Array(_.length);for(let b=0;b<_.length;b++)y[b]=(m[b]-g[b])/.002;d.push({t:x,p:_,m:y})}return{K:d,len:t,loop:1,speed:e/(n*t)}}h(O2,"gait");$s.walk=O2();function Sm(i,t){let e=new mr;e.background=new at("#1b2123");let n=h((s,r,a,o,l,c,u)=>{let f=new Ht(new cn(s,r),new Ze({color:new at(c).multiplyScalar(u),side:Ie}));f.position.set(a,o,l),f.lookAt(0,0,0),e.add(f)},"P");n(5,7,5,4,-6,"#ffe6cc",5),n(3,9,-7,3,-2,"#cfe2e8",3.4),n(8,9,0,2,9,"#b4c8cc",3.4),n(1.4,8,8,1,2,"#d8e6ea",4),n(1.4,8,-8,1,3,"#ffb070",3),n(12,12,0,-6,0,"#1c1712",1),n(9,3,0,9,0,"#7f8f94",1.6);for(let s=0;s<7;s++)n(.8,9,Math.sin(s*.9+.4)*8,1,Math.cos(s*.9+.4)*8,"#05070a",.1);t.environment=new ya(i).fromScene(e,.025).texture,t.environmentIntensity=.95}h(Sm,"env");var ye=Math.PI,pe=ye/2,gs=h((i,t,e,n,s,r=1)=>i.box(t,.3,e,n,-.3,s,0,r),"slab");function Js(i,t,e,n=1.7,s=2.8,r={}){let a=e-t,o=(t+e)/2;for(let u of[-1,1])i.box(.55,s,a,u*(n+.27),0,o);let l=new ln(n+.25,n+.25,a,18,1,!0,pe,ye).rotateX(pe).translate(0,s,o);i.add(l,5,{ao:.7});let c=new ln(n+.8,n+.8,a,18,1,!0,pe,ye).rotateX(pe).translate(0,s,o);i.add(c,5,{ao:.7}),r.floor!==0&&gs(i,n*2+1.1,a,0,o);for(let u=t+.4;u<e;u+=r.rib??2.4)i.arch(n-.05,.22,.32,0,s,u,0)}h(Js,"vault");var Kh={build(i){i.box(40,.3,54,0,-.3,3,0,6),i.box(3.4,.06,30,0,-.04,1,0,1),i.wall(32,7.4,2.2,0,17.1,0,[[0,3.4,3]]),i.merlons(31,7.4,16.25),i.merlons(31,7.4,17.95);for(let e of[-1,1]){i.box(4.4,12,4.8,e*4.3,0,16.6),i.merlons(4.6,12,14.4,e*4.3),i.merlons(4.6,12,18.8,e*4.3);for(let n of[4.2,7.6,10.2])i.box(.16,.7,.05,e*4.3,n,14.18,0,7);i.box(4.8,.35,5.2,e*4.3,0,16.6),i.banner(e*4.3,8.8,14.1,ye,1.4,3.6,{bg:"#2a1412",fg:"#9a7a40",e:e>0?"lion":"star"}),i.brazier(e*2.7,14.6,1.15,16);for(let n of[18.4,21.4])i.torch(e*1.6,2.2,n,e>0?-pe:pe,7)}for(let e=-1.5;e<=1.51;e+=.3)i.box(.06,1.5,.06,e,3.35,15.85,0,0,{edge:.4});for(let e of[3.55,4.1])i.box(3.2,.07,.07,0,e,15.85,0,0);Js(i,16.2,23.2,1.55,3,{floor:0}),i.box(3.6,.06,7,0,-.04,19.7,0,1);for(let e of[-1,1])i.wall(24,4.6,.9,e*11.5,4,pe,[],5,i.broken(24,4.6,12,2.4)),i.wall(9,2.8,.9,e*8.5,-17,0,[],5,i.broken(9,2.8,7,1.8)),i.box(1.2,i.R(2.6,4.2),1.2,e*3.6,0,-17);i.cyl(2.3,2.1,5.2,-9.2,0,3.2,14),i.rubble(26,-8.4,3.6,2.6,2.8,.15,.55),i.rubble(18,0,6,7,8,.06,.2);for(let e=0;e<22;e++){let n=(e%3?1:-1)*i.R(2.6,10),s=e%3?i.R(-14,11):i.R(-14,-4),r=i.R(-.25,.25);i.r()<.5?i.box(.55,i.R(.55,.95),.16,n,-.05,s,r,5):(i.box(.13,1.15,.13,n,-.05,s,r,5),i.box(.62,.13,.13,n,.72,s,r,5)),i.box(.6,.08,1.4,n,-.02,s-.8,r,6)}return i.tree(6.4,1.2,5.4),i.tree(-5.6,10.5,4.4),i.tree(-7.8,-5.5,3.8),i.tree(4.8,-11,5.2),i.tree(-3.4,-14,4.2),i.rubble(16,0,-16,9,1.5,.12,.5),i.box(1.4,.5,2.2,-3.8,0,3.6,.4,2),i.add(new ln(.5,.5,.1,14).rotateZ(pe).translate(-4.7,.5,3.2),2),i.mist(0,.8,4,16,3.5,ye,"#7d8f9c",.22),i.mist(2,1.3,10,14,4,ye,"#7d8f9c",.2),i.mist(-2,.6,-3,16,3,ye,"#7d8f9c",.2),i.backdrop(0,9,-46,140,34,0,"#1a2430","hills"),i.backdrop(-30,7,-38,80,22,.5,"#202c38","hills"),i.mist(0,.7,-10,22,3,ye,"#7d8f9c",.24),i.backdrop(0,15,48,90,34,ye,"#141c24","spires"),{name:"The Outer Yard",c:["#2c2a28","#4d4a44","#3c2c1e","#d6caa8","#3a3836","#55524c","#3a3128","#ffb060"],rect:[-12,12,-17,23.2],amb:{fog:"#273440",den:.032,key:"#a9bdd6",ki:2.4,rimA:"#9fc0dc",rai:2.2,rimB:"#ff9a50",rbi:1.4,hs:"#6a8094",hg:"#262220",hi:.8,exp:1.22,zen:"#05080e",cc:"#2c3844",moon:1,dust:"#a8bccc"},path:[[0,0],[0,3],[.3,8],[0,13],[0,16.2],[0,20],[0,23.2]],exit:[0,23.2,0]}}},z2={fight:1,build(i){for(let a of[-1,1])for(let o=-2;o<=3;o++){let l=o*3.4+1.2+12,c=a*3.5;a>0&&o===2?(i.box(.95,1.5,.95,c,0,l),i.box(.9,.9,.9,c-.5,0,l-1.1,.5),i.box(.6,.5,.7,c-1.1,0,l-.3,1.1)):(i.box(.95,3.7,.95,c,0,l),i.box(1.2,.25,1.2,c,3.55,l)),i.box(1.3,.36,1.3,c,0,l),i.box(.6,9,2.6,a*5.8,0,l+1.7)}for(let a=-2;a<=3;a++)a!==2&&i.arch(3.05,.9,.8,0,3.8,a*3.4+1.2+12);i.wall(13,9.5,1,0,4.6,0,[[0,3,2.6]]),Js(i,0,4.1,1.5,2.6);for(let a of[-1,1])i.box(.6,9,2.2,a*5.8,0,5.8);i.wall(18,12,1,0,25.9,0,[[0,3.8,3.2]]),Js(i,26.4,29.4,1.7,3.1);for(let a of[6.4,13.1,19.8]){let o=a!==13.1&&i.r()<.5;i.limb(D(-6,9,a),o?D(1.5,7.6,a+.4):D(6,9,a),.16,.15,2)}i.limb(D(6,9,19.2),D(2.2,.15,17.8),.15,.14,2);let e=5.9,n=13.1;i.add(new ks(1.05,.05,6,28).rotateX(pe).translate(0,e,n),0,{edge:.5});for(let a=0;a<3;a++){let o=a/3*ye*2;i.chain(D(Math.cos(o)*1.05,e,n+Math.sin(o)*1.05),D(0,9,n),.05,.02,0)}for(let a=0;a<10;a++){let o=a/10*ye*2;i.candle(Math.cos(o)*1.05,e+.04,n+Math.sin(o)*1.05,i.R(.08,.2))}i.chain(D(0,9,n),D(0,9.4,n),0,.03,0);for(let a=0;a<26;a++){let o=i.R(0,6.28),l=i.R(2.9,5.3),c=i.R(.1,.32),u=Math.cos(o)*Math.min(l,3);Math.abs(u)<1.7||i.box(c*1.4,c,c,u,0,Math.sin(o)*l+2+12,i.R(0,3))}i.rubble(14,4.4,20,1,1.5,.1,.4),gs(i,13,22,0,15.2);for(let a of[-1,1])ad(i,a*4.95,10.5+7*(a>0?0:1)-0,1.3,-a*pe);for(let[a,o]of[[-2.9,4.6],[2.9,4.6],[-2.6,13.2],[2.6,13.2]])i.banner(a,3,o+12,ye);for(let[a,o,l]of[[-2.25,3.3,14],[2.25,3.3,14],[-1.9,9.6,10],[1.9,9.6,10]])i.brazier(a,o+12,1,l);i.torch(-1.4,2,25.3,ye,6),i.torch(1.4,2,25.3,ye,6);let s=[];for(let a of[4.6,6.8,9.5,12])for(let o=0;o<2;o++)s.push(i.mist((o-.5)*3,1.2+.5*o,a+12,11,5));let r=i.halo(0,2.6,27.6,9,"#a9bec0",.3);return{name:"The Hall of Pillars",title:"The Hollow Crown",c:["#2d2723","#48433c","#4a3624","#d6caa8","#3a3633","#4c4740","#3a3128","#ff7a30"],rect:[-6.2,6.2,0,29.4],amb:{fog:"#34403f",den:.045,key:"#ffe0bf",ki:3.3,rimA:"#bfe0e6",rai:3,rimB:"#ffc48a",rbi:1.9,hs:"#9fb2b4",hg:"#33281f",hi:.95,exp:1.16,zen:"#121819",cc:"#3a4446",moon:.25,dust:"#c8b8a0"},path:[[0,0],[0,4.4],[0,8],[0,10.6],[0,12],[0,12.7],[.95,13.9],[1.2,15.7],[.6,18.5],[0,22],[0,25.9],[0,29.4]],fight:[0,12],exit:[0,29.4,0],update(a,o,l){r.material.color.set("#a9bec0").lerp(new at("#ff5a24"),l);for(let c of s)c.material.color.set("#8fa1a4").lerp(new at("#a04a30"),l)}}}},k2={fight:1,build(i){i.wall(8.4,9,1,0,.5,0,[[0,3,2.8]]),i.merlons(8.2,9,.5),Js(i,.5,4.2,1.5,2.8);for(let n of[-1,1])i.box(2.4,9,3.7,n*3,0,2.35);i.wall(8.4,9,.8,0,4.1,0,[[0,3,2.8]]),i.box(8.4,.5,4.2,0,9,2.35);for(let[n,s,r,a]of[[-3,-4,1.5,4.6],[3.5,-5,.5,5],[0,-9,-1,6],[-5,-14,2,6],[4,-18,0,7],[0,-2.5,3.2,2.6]])i.rock(a,n,s,r,1.3);i.box(3.4,1,39.6,0,-1,24.2,0,1);for(let n of[-1,1])for(let s=4.4;s<43.6;){let r=i.R(1.6,5),a=i.r()<.3?i.R(.6,2.2):0,o=s,l=Math.min(s+r,43.8);o<26.8&&l>15.2||(i.box(.34,i.R(.55,.95),l-o,n*1.86,0,(o+l)/2),i.box(.48,.12,l-o,n*1.86,-.12,(o+l)/2)),s=l+a}for(let n of[10,32])i.box(2.8,46,2.8,0,-47,n),i.box(3.4,1.2,3.4,0,-2.2,n);i.arch(2.6,1,3,0,-3.7,7.3,pe),i.arch(4.5,1.3,3,0,-6.6,38,pe),i.arch(9.6,1.4,3,0,-14.6,21,pe,1.25),i.cyl(5.4,5.4,1.2,0,-1.2,21,28,1),i.add(new ln(5.4,1.6,9,20,1,!0).translate(0,-5.7,21),5,{ao:.6}),i.box(3.2,40,3.2,0,-50,21);for(let n=0;n<26;n++){let s=n/26*ye*2+.06;if(Math.abs(Math.sin(s))>.9)continue;let r=Math.cos(s)*5.15,a=21+Math.sin(s)*5.15;i.r()<.82&&i.box(.5,i.R(.4,.9),1,r,0,a,-s)}for(let n of[.55,2.55,3.75,5.7]){let s=Math.cos(n)*4.7,r=21+Math.sin(n)*4.7;i.col(s,r,i.R(2.6,5.2),.32),i.rubble(5,s,r,.8,.8,.1,.35)}i.brazier(3.6,21,1.15,15),i.brazier(-3.6,21,1.15,15),i.chain(D(4.9,-1,18),D(13,-15,12),3,.06),i.chain(D(-4.9,-1,24),D(-12,-20,30),4,.06),i.wall(9,16,1.2,0,44.6,0,[[0,3,2.9]]),i.wall(9,16,1.2,0,50.4,0,[[0,3,2.9]]);for(let n of[-1,1])i.box(1.2,16,6.9,n*3.9,0,47.5);i.merlons(9,16,44.4),gs(i,7,6,0,47.5);for(let n of[6,9.5,12.5])for(let s of[-2.4,2.4])i.box(.18,.8,.05,s,n,43.95,0,7);i.torch(1.3,2.3,44,ye,7),i.torch(-1.3,2.3,44,ye,7),i.torch(1.3,2.3,0,ye,7),i.torch(-1.3,2.3,0,ye,7),i.rock(6,0,-9,47.5,1.2),i.banner(0,7.4,43.9,ye,1.6,4.2,{bg:"#1c1018",fg:"#8a5cff",e:"crown"});for(let[n,s]of[[-6,33],[6.5,31],[-5.5,9]])i.rock(3,n,-32,s,6);for(let[n,s,r]of[[17,12,20],[-18,30,26],[-15,6,14],[21,38,30]]){i.box(6,70,6,n,-70+r,s),i.merlons(6,r,s-3,n),i.merlons(6,r,s+3,n);for(let a=r-6;a>r-24;a-=5)i.box(.2,.9,.05,n,a,s-3.03,0,7)}i.backdrop(-70,8,25,140,50,pe,"#2a1614","spires"),i.backdrop(70,6,25,140,44,-pe,"#2a1614","spires"),i.backdrop(0,5,95,160,40,ye,"#2a1614","spires");let t=new Ht(new Fs(160,40).rotateX(-pe),new Ze({map:X2(),color:"#c8501e",fog:!1,transparent:!0,opacity:.85,depthWrite:!1}));t.position.set(0,-60,24),t.renderOrder=-3,i.g.add(t);let e=[];for(let[n,s]of[[-5,.28],[-13,.32]]){let r=new Ht(new cn(120,120).rotateX(-pe),new Ze({map:q2(),color:"#c06a40",transparent:!0,opacity:s,depthWrite:!1}));r.position.set(0,n,24),i.g.add(r),e.push(r)}return i.embers(-14,14,-22,1,2,46,34,{up:.9}),i.embers(-4,4,-1,3,15,27,5,{up:.5}),{name:"The Ember Bridge",title:"Keeper of the Span",c:["#2a2420","#4e4641","#3a2a1c","#d6caa8","#2a2624","#56504a","#3a3128","#ff6a20"],rect:[-5.5,5.5,0,50.4],amb:{fog:"#2b1b17",den:.026,key:"#ffd2a8",ki:2.7,rimA:"#ff7a3a",rai:2.8,rimB:"#9fb0ff",rbi:1,hs:"#4a3a40",hg:"#7a3418",hi:.95,exp:1.18,zen:"#0a0608",cc:"#3a2020",moon:.25,dust:"#ffb080"},path:[[0,0],[0,4.4],[0,12],[0,18.6],[0,20],[0,20.7],[.95,21.9],[1.05,23.5],[.35,25.5],[0,28],[0,40],[0,50.6]],fight:[0,20],exit:[0,50.6,0],cams:[{p:[-4.5,2.2,9],r:7}],update(n,s){e[0].position.x=Math.sin(s*.05)*6,e[1].position.x=Math.cos(s*.04)*8}}}},V2={fight:1,build(i){Js(i,0,5.6,1.5,2.6),Js(i,21.4,25.6,1.5,2.6),gs(i,17,17,0,13.5);for(let s=0;s<22;s++){let r=s/22*ye*2,a=Math.cos(r)*8.3,o=13.5+Math.sin(r)*8.3;if(Math.abs(Math.cos(r))<.2)continue;let l=-r+pe;i.box(2.5,7.2,.8,a,0,o,l);let c=D(-Math.cos(r),0,-Math.sin(r));for(let u of[.9,1.8,2.7,3.6]){let f=a+c.x*.45,d=o+c.z*.45;i.box(2.3,.08,.36,f,u-.08,d,l,5);for(let p=0;p<6;p++){let x=(p-2.5)*.36,_=f+Math.cos(l)*x,g=d-Math.sin(l)*x;i.r()<.86&&i.skull(_,u,g,i.R(.85,1.1),l+ye+i.R(-.4,.4))}}}for(let s of[-1,1])i.wall(5,7.2,.8,0,13.5+s*8.2,0,[[0,3,2.6]]);let n=new Kn(8.7,28,10,0,ye*2,.22,pe-.22).scale(1,.5,1).translate(0,7.1,13.5);i.add(n,5,{ao:.6}),i.add(new ks(1.9,.18,6,24).rotateX(pe).translate(0,7.1+4.24,13.5),5);for(let s=0;s<8;s++){let r=s/8*ye*2+ye/8,a=Math.cos(r)*6.1,o=13.5+Math.sin(r)*6.1;i.col(a,o,7.1,.3)}for(let s of[.62,2.52,3.76,5.66]){let r=Math.cos(s)*4.7,a=13.5+Math.sin(s)*4.7,o=-s;i.box(.95,.75,2.2,r,0,a,o),i.box(1.1,.16,2.35,r,.75,a,o),i.box(.12,.05,1.2,r,.91,a,o),i.candles(4,r,.91,a,.3,.3),i.bones(4,r,0,a,1,1)}for(let s=0;s<8;s++){let r=i.R(0,ye*2),a=i.R(6.6,7.4);Math.abs(Math.cos(r))<.3||(i.bones(6,Math.cos(r)*a,0,13.5+Math.sin(r)*a,.5,.5),i.candles(3,Math.cos(r)*(a-.4),0,13.5+Math.sin(r)*(a-.4),.3,.3))}i.add(new zs(2.9,3.05,48).rotateX(-pe).translate(0,.012,13.5),7),i.add(new zs(3.4,3.46,48).rotateX(-pe).translate(0,.012,13.5),7);for(let s=0;s<12;s++){let r=s/12*ye*2;i.box(.08,.02,.36,Math.cos(r)*3.22,0,13.5+Math.sin(r)*3.22,-r,7)}return i.brazier(5.3,13.5,1,12),i.brazier(-5.3,13.5,1,12),i.torch(-1.2,2,5.55,0,6),i.torch(1.2,2,21.45,ye,6),i.shaft(0,11.3,13.5,1.55,2.9,"#b8cce0",.2),i.halo(0,11.3,13.5,4,"#c8d8e8",.25),{name:"The Ossuary",title:"Warden of the Bones",c:["#2a2724","#46413b","#3a2a1c","#e0d4b4","#2e2b28","#4a443d","#b4a68a","#b08aff"],mo:{l6:7,s6:3,r6:.7},rect:[-8.5,8.5,0,25.6],amb:{fog:"#1c1916",den:.05,key:"#d6dee6",ki:2.9,rimA:"#ffb070",rai:2.2,rimB:"#8090b0",rbi:1.3,hs:"#4a4440",hg:"#1a1410",hi:.8,exp:1.22,zen:"#0a0c10",cc:"#30343a",moon:.6,dust:"#d0d8e0"},path:[[0,0],[0,4],[0,8.5],[0,11.2],[0,12.4],[0,13.1],[.95,14.3],[1.1,16],[.4,18.3],[0,21],[0,25.6]],fight:[0,12.4],exit:[0,25.6,0]}}},G2={fight:1,build(i){gs(i,12.8,37,0,20),i.wall(13.2,15,1,0,2,0,[[0,3.2,3.4,1.4],[0,2.6,9.4,1.5,7]]);{let n=new us;n.moveTo(-6.6,0),n.lineTo(6.6,0),n.lineTo(6.6,13),n.lineTo(0,17.5),n.lineTo(-6.6,13),n.closePath();let s=new hs;s.absarc(0,10,3,0,ye*2,!0),n.holes.push(s),i.add(new Bs(n,{depth:1,bevelEnabled:!1,curveSegments:28}).translate(0,0,38),5),i.add(new ks(3,.16,6,36).translate(0,10,38),5);for(let a=0;a<12;a++){let o=a/12*ye*2;i.limb(D(0,10,38.1),D(Math.cos(o)*3,10+Math.sin(o)*3,38.1),.06,.06,5,5)}let r=new Ht(new Fs(3.05,36),new Ze({map:Y2(),fog:!1}));r.position.set(0,10,38.7),r.rotation.y=ye,i.g.add(r),i.halo(0,10,37.6,11,"#ff7a3a",.35)}i.box(5,.25,3,0,0,35.6),i.box(4,.25,2.4,0,.25,35.8),i.box(2.4,1,1,0,.5,36.2),i.candles(9,0,1.5,36.2,1.1,.35);let e=[6,10,14,18,22,26,30,34];for(let n of[-1,1]){for(let o of e)i.col(n*3.6,o,5.2,.36);for(let o=0;o<e.length-1;o++)i.arch(1.6,.4,.55,n*3.6,5,e[o]+2,pe,1.4);let s=[];for(let o=8;o<34;o+=4)s.push([20-o,1.2,1.5,1.4,.5]);let r=11-7.6;i.wall(30,r,.6,n*3.6,20,pe,s,5,i.broken(30,r,14,1.2).map(([o,l])=>[o,Math.max(l,2.7)]),7.6);let a=[];for(let o=6;o<36;o+=4)(n>0||Math.abs(o-26)>1.5)&&a.push([20-o,1.5,4.6,1.4,1.6]);n<0&&a.push([-6,2.6,2.6,1.4]),i.wall(36,7.4,.8,n*6.4,20,pe,a),i.box(2.8,.4,36,n*5,7,20,0,2)}for(let n of[10,30])i.arch(3.4,.38,.5,0,11-.4,n,0,1.6);i.limb(D(-3.6,11,14.5),D(1.5,1.6,15.4),.2,.18,2),i.limb(D(3.6,10,25),D(4.8,.2,21),.18,.16,2),i.add(new ln(.36,.36,4.6,10).rotateZ(pe).rotateY(.5).translate(4.6,.36,12.2),5),i.rubble(22,4.8,12,1.4,2,.12,.5),i.rubble(16,-4.6,31,1.2,1.6,.12,.45);for(let n of[-1,1])for(let s of[6,23])for(let r=0;r<4;r++){let a=s+r*1.6+i.R(-.1,.1),o=n*2.1,l=i.r()<.25?i.R(-.6,.6):i.R(-.05,.05);if(!(i.r()<.15)){i.box(2,.08,.42,o,.42,a,l,2),i.box(2,.5,.07,o,.5,a+.22,l,2);for(let c of[-.92,.92])i.box(.07,.46,.42,o+Math.cos(l)*c,0,a-Math.sin(l)*c,l,2)}}for(let[n,s,r]of[[4.8,9,1.1],[-4.6,31.5,.9],[-1.8,34,.6],[4.4,26.5,.7]])i.rubble(6,n,s,.5,.5,.1,.25,2),i.fire(n,.25,s,{s:r,i:13*r,r:9});i.torch(-1.4,2.3,2.6,0,6),i.torch(1.4,2.3,2.6,0,6);for(let n of[12,28])for(let s of[-1,1])i.banner(s*3.25,7.4,n,s*-pe,1.1,3.2,{bg:"#5a1a14",fg:"#d0a24c",e:"cross"});return gs(i,3.6,3.2,-8,26),i.embers(-6,6,0,10,4,36,24,{up:.7}),i.embers(-6,6,9,12,4,36,10,{up:-.3,c:"#ffa050"}),i.backdrop(0,18,80,140,50,ye,"#3a1412","spires"),{name:"The Burning Chapel",title:"The Unhallowed",c:["#2a2420","#4c443d","#3a2616","#e6dcc0","#2a2624","#58504a","#3a3128","#ff7a30"],rect:[-6.5,6.5,0,38],amb:{fog:"#3a201a",den:.03,key:"#ffbe8a",ki:3,rimA:"#ff6a3a",rai:2.6,rimB:"#9ab0ff",rbi:1.4,hs:"#7a4a40",hg:"#2a1612",hi:.9,exp:1.15,zen:"#14060a",cc:"#6a2416",moon:.4,dust:"#ffb890"},path:[[0,0],[0,2.4],[0,8],[0,16.8],[0,18],[0,18.7],[-.95,19.9],[-1.6,21.6],[-2.8,24.2],[-4.6,26],[-6.4,26],[-9.6,26]],fight:[0,18],exit:[-9.6,26,-pe]}}};function ad(i,t,e,n,s,r=1){i.push(t,e,s);let a=h((l,c,u,f)=>i.limb(D(l[0]*n,l[1]*n,l[2]*n),D(c[0]*n,c[1]*n,c[2]*n),u*n,f*n,r,8),"L");i.box(1.5*n,.5*n,1.3*n,0,0,0,0,r),i.box(1.25*n,.25*n,1.05*n,0,.5*n,0,0,0);let o=.75;for(let l of[-1,1])a([l*.2,o,-.05],[l*.22,o+.9,0],.13,.16),a([l*.22,o+.9,0],[l*.18,o+1.75,.02],.16,.19),i.box(.26*n,.12*n,.4*n,l*.2*n,o*n,.05*n,0,r);i.box(.62*n,.6*n,.4*n,0,(o+1.6)*n,0,0,r),i.box(.72*n,.62*n,.44*n,0,(o+2.15)*n,0,0,r),i.box(.9*n,.14*n,.5*n,0,(o+2.7)*n,0,0,r);for(let l of[-1,1])i.cyl(.2*n,.24*n,.26*n,l*.46*n,(o+2.6)*n,0,10,r),a([l*.46,o+2.65,0],[l*.3,o+2.05,.34],.1,.12),a([l*.3,o+2.05,.34],[l*.06,o+1.95,.5],.09,.1);i.cyl(.17*n,.17*n,.32*n,0,(o+2.86)*n,0,10,r),i.cyl(.18*n,.13*n,.12*n,0,(o+3.18)*n,0,10,r),i.box(.12*n,1.9*n,.04*n,0,.6*n,.5*n,0,0),i.box(.6*n,.07*n,.08*n,0,2.5*n,.5*n,0,0),i.cyl(.035*n,.035*n,.4*n,0,2.57*n,.5*n,6,0),i.pop()}h(ad,"statue");var wm={fight:1,build(i){gs(i,15,42,0,20),i.wall(16,13,1.1,0,.6,0,[[0,3.2,3]]),i.wall(16,13,1.1,0,39.6,0,[[0,3,2.8,1]]);for(let n of[-1,1])i.box(.9,13,40,n*7.6,0,20);for(let n=4;n<=36;n+=4){for(let s of[-1,1])i.col(s*4.4,n,7.6,.42,{seg:12});if(n<36)for(let s of[-1,1])i.arch(1.55,.35,.6,s*4.4,7.3,n+2,pe,5,1)}for(let n=4;n<=36;n+=4)i.arch(3.95,.4,.7,0,7.3,n,0,5,1);i.box(15,.6,40,0,12.4,20),i.box(2.2,.02,25,0,0,14.5,0,3);for(let n of[-1,1])i.box(.1,.025,25,n*1.12,0,14.5,0,0);i.box(6.4,.25,8.4,0,0,31.2),i.box(5.6,.25,7.6,0,.25,31.4),i.box(4.8,.25,6.4,0,.5,31.8,0,0),i.box(1.7,.6,1.3,0,.75,32.4),i.box(1.8,3.6,.35,0,.75,33.1);for(let n of[-1,1])i.box(.25,1.1,1.3,n*.85,.75,32.4,0,0),i.cyl(.14,.1,.9,n*.8,4.3,33.1,8,0);i.arch(.55,.12,.4,0,4.15,33.1,0,0,1);for(let n of[8,20])for(let s of[-1,1])ad(i,s*6.1,n,1.55,-s*pe);for(let n of[-1,1])ad(i,n*5.7,33.5,1.9,-n*.5+ye);for(let n of[-1,1])i.brazier(n*2.2,29.6,1.15,16);for(let n of[6,14,22])for(let s of[-1,1])i.brazier(s*3.3,n,.95,11);for(let n=4;n<=36;n+=8)for(let s of[-1,1])i.torch(s*4,3.4,n,s>0?-pe:pe,5);i.wall(4.6,9,.4,0,39,0,[[0,2.2,4.5,1,4.5]]);let t=i.halo(0,8,39.4,9,"#ff8a3a",.45);i.shaft(0,9,34,1.2,3.6,"#ffb070",.12);for(let n of[10,18,26])for(let s of[-1,1])i.banner(s*7,7.5,n,s>0?-pe:pe,1.4,5,{bg:"#4a0e08",fg:"#c8962e",e:"crown"});i.banner(0,7.6,33.3,ye,1.6,3.6,{bg:"#3a0a06",fg:"#d8a63a",e:"crown"}),i.candles(26,0,.75,30.6,2.2,.5),i.rubble(10,-5.6,26,1.2,4,.1,.4),i.bones(10,3.6,0,12,1.5,5),i.embers(-6,6,.2,9,2,38,28);let e=[];for(let n of[10,18,26,34])e.push(i.mist(0,1.4,n,13,5,ye,"#a0563a",.18));return{name:"The Throne of Cinders",title:"The Cinder King",c:["#a07a34","#3e3732","#3a2414","#7a1a10","#2a2624","#5a524a","#3a3128","#ffa030"],rect:[-7.6,7.6,.6,40],amb:{fog:"#3a1e14",den:.028,key:"#ffc890",ki:3.4,rimA:"#ff8a40",rai:2.8,rimB:"#ffd8a0",rbi:1.8,hs:"#8a5a40",hg:"#2a1610",hi:.95,exp:1.18,zen:"#120604",cc:"#7a2a10",moon:.1,dust:"#ffc890"},path:[[0,0],[0,3],[0,9],[0,15],[0,16],[0,16.7],[.95,17.9],[2.6,21],[3,26],[3,34],[1.4,37.6],[0,39.6],[0,41.4]],fight:[0,16],exit:[0,41.4,0],update(n,s,r){t.material.opacity=.4+.08*Math.sin(s*1.3)}}}},H2={build(i){gs(i,4.4,13.4,0,6.4),gs(i,12,4.4,7.5,10.8),i.box(12,.3,10,7.8,-.32,3.6,0,6),i.box(.6,4.8,13.6,-2.4,0,6.5),i.box(15.6,4.8,.6,5.6,0,13.3);let e=[.4,2.6,4.8,7],n=[4.2,6.4,8.6,10.8,13];for(let s of e)i.col(2.1,s,3.4,.2,{seg:8});for(let s of n)i.col(s,8.6,3.4,.2,{seg:8});i.col(2.1,8.6,3.4,.24);for(let s=0;s<e.length;s++){let r=e[s],a=e[s+1]??8.6;i.arch((a-r)/2-.2,.22,.4,2.1,3.2,(r+a)/2,pe),i.box(.36,.6,a-r-.4,2.1,0,(r+a)/2)}for(let s=0;s<n.length;s++){let r=s?n[s-1]:2.1,a=n[s];i.arch((a-r)/2-.2,.22,.4,(r+a)/2,3.2,8.6,0),i.box(a-r-.4,.6,.36,(r+a)/2,0,8.6)}i.box(.5,.6,9.6,2.1,3.4,4.2),i.box(11.4,.6,.5,7.6,3.4,8.6);for(let s=-.6;s<13;s+=1.2)i.r()<.18||(i.limb(D(-2.2,4.8,s),D(2.4,4,s),.08,.08,2,5),i.box(4.8,.06,1.1,.1,4.45,s,0,2));for(let s=2.6;s<13.4;s+=1.2)i.r()<.18||i.limb(D(s,4.8,13.1),D(s,4,8.4),.08,.08,2,5);return i.cyl(.85,.85,.8,8.4,0,2.8,14),i.add(new ks(.85,.12,6,18).rotateX(pe).translate(8.4,.8,2.8),5),i.limb(D(7.6,.8,2.8),D(7.6,2.4,2.8),.05,.05,2),i.limb(D(9.2,.8,2.8),D(9.2,2.4,2.8),.05,.05,2),i.limb(D(7.5,2.4,2.8),D(9.3,2.4,2.8),.05,.05,2),i.tree(5.6,4.4,4.6),i.rubble(14,9,5,3,3,.08,.3,6),i.torch(-2.08,2.2,3.2,pe,7),i.torch(-2.08,2.2,9.8,pe,6),i.torch(7.2,2.2,12.98,ye,7),i.mist(8,.8,3,9,3,ye,"#8094a0",.2),i.backdrop(8,14,-40,90,34,0,"#1a2228","spires"),{name:"The Cloister",c:["#2a2622","#4a463f","#3e2e20","#d6caa8","#3a3633","#524d46","#33302a","#ff7a30"],rect:[-2.6,13.6,-.5,13.6],amb:{fog:"#28322f",den:.045,key:"#c8d4dc",ki:2.2,rimA:"#b0ccd8",rai:2,rimB:"#ffb070",rbi:1.6,hs:"#7a8c90",hg:"#2a241c",hi:.85,exp:1.2,zen:"#080c10",cc:"#30393c",moon:.8,dust:"#b8c4c8"},path:[[0,0],[0,5],[.4,8.4],[2.6,10.5],[6,10.8],[13.6,10.8]],exit:[13.6,10.8,pe]}}},W2={build(i){Js(i,0,8.4,1.5,2.6),i.push(0,8.2,.45),Js(i,0,9,1.5,2.6);for(let n of[-1,1])for(let s=1;s<8.6;s+=2.2)i.box(.36,.06,1.6,n*1.5,1.1,s,0,2),i.bones(3,n*1.48,1.14,s,.08,.6),i.r()<.7&&i.candle(n*1.45,1.14,s+i.R(-.6,.6),i.R(.08,.2));i.torch(-1.53,2,5,pe,5),i.pop(),i.box(.9,2.6,1.2,-1.95,0,8.7);for(let n of[-1,1])for(let s=1.2;s<7.6;s+=2.2)i.box(.36,.06,1.6,n*1.5,1.1,s,0,2),i.bones(3,n*1.48,1.14,s,.08,.6),i.r()<.7&&i.candle(n*1.45,1.14,s+i.R(-.6,.6),i.R(.08,.2));i.torch(1.53,2,3.5,-pe,5),i.push(-1.4,.3,-1.9);for(let n=.1;n<1.5;n+=.22)i.box(.05,2.4,.05,n,0,0,0,0,{edge:.4});for(let n of[.3,1.2,2.2])i.box(1.5,.06,.06,.75,n,0,0,0);i.pop();let e=D(Math.sin(.45)*9,0,8.2+Math.cos(.45)*9);return{name:"The Crypt Stair",c:["#2a2622","#3e3a34","#3a2a1c","#e0d4b4","#2a2624","#44403a","#b4a68a","#ff7a30"],mo:{l6:7,s6:3,r6:.7},rect:[-1.8,5.5,0,16.5],amb:{fog:"#15120f",den:.07,key:"#c9a888",ki:1.2,rimA:"#ffb070",rai:1.4,rimB:"#8a6a50",rbi:.6,hs:"#3a3028",hg:"#140e0a",hi:.6,exp:1.28,zen:"#050404",cc:"#15120f",moon:0,dust:"#d8b890"},path:[[0,0],[0,4],[0,7.4],[Math.sin(.45)*1.2,8.2+Math.cos(.45)*1.2],[Math.sin(.45)*5,8.2+Math.cos(.45)*5],[e.x,e.z]],exit:[e.x,e.z,.45]}}},od=[z2,k2,V2,G2];var ld=[H2,W2];function X2(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,190,120,1)"),e.addColorStop(.15,"rgba(255,110,40,.8)"),e.addColorStop(.5,"rgba(120,30,10,.35)"),e.addColorStop(1,"rgba(20,4,2,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<60;s++){t.strokeStyle=`rgba(255,${140+Math.random()*80},60,${Math.random()*.35})`,t.lineWidth=1+Math.random()*3,t.beginPath();let r=128+(Math.random()-.5)*160,a=128+(Math.random()-.5)*160;t.moveTo(r,a);for(let o=0;o<6;o++)t.lineTo(r+=(Math.random()-.5)*30,a+=(Math.random()-.5)*30);t.stroke()}let n=new $e(i);return n.colorSpace=qe,n}h(X2,"deep");function q2(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");for(let n=0;n<70;n++){let s=Math.random()*256,r=Math.random()*256,a=20+Math.random()*60,o=t.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256)}let e=t.createRadialGradient(128,128,60,128,128,128);return e.addColorStop(0,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=e,t.fillRect(0,0,256,256),new $e(i)}h(q2,"mistDeep");function Y2(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=256,n=["#ff5a2a","#ffb040","#c02818","#ff8a3a","#7a1a40","#ffd070"];t.fillStyle="#180604",t.fillRect(0,0,512,512);for(let r=0;r<3;r++){let a=[6,12,24][r],o=[40,110,180][r],l=[100,170,250][r];for(let c=0;c<a;c++){let u=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,d=(u+f)/2;t.fillStyle=n[(c+r*2)%n.length],t.globalAlpha=.65+Math.random()*.35,t.beginPath(),t.arc(e+Math.cos(d)*(o+l)*.5,e+Math.sin(d)*(o+l)*.5,(l-o)*.42,0,7),t.fill()}}t.globalAlpha=1,t.fillStyle="#ffd070",t.beginPath(),t.arc(e,e,34,0,7),t.fill(),t.strokeStyle="#140504",t.lineWidth=9;for(let r of[38,106,176,250])t.beginPath(),t.arc(e,e,r,0,7),t.stroke();for(let r=0;r<24;r++){let a=r/24*Math.PI*2;t.beginPath(),t.moveTo(e+Math.cos(a)*(r%2?106:38),e+Math.sin(a)*(r%2?106:38)),t.lineTo(e+Math.cos(a)*250,e+Math.sin(a)*250),t.stroke()}let s=new $e(i);return s.colorSpace=qe,s}h(Y2,"roseTex");var Ta=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),qi=h((i,t,e)=>i+(t-i)*e,"lerp"),cd=h(i=>i*i*(3-2*i),"ss"),tu=h(i=>(i=(i>>>0)%2147483646||1,()=>(i=i*16807%2147483647)/2147483647),"rng"),ud=class{static{h(this,"Bake")}constructor(){this.P=[],this.N=[],this.U=[],this.A=[]}add(t,e=5,n={}){t=t.index?t.toNonIndexed():t,(n.flat||!t.attributes.normal)&&t.computeVertexNormals();let s=t.attributes.position,r=t.attributes.normal,a=n.ao??1,o=n.edge??0,l=n.us??1;for(let c=0;c<s.count;c++){let u=s.getX(c),f=s.getY(c),d=s.getZ(c),p=r.getX(c),x=r.getY(c),_=r.getZ(c),g=Math.abs(p),m=Math.abs(x),y=Math.abs(_);this.P.push(u,f,d),this.N.push(p,x,_),m>g&&m>y?this.U.push(u*l,d*l):g>y?this.U.push(d*l,f*l):this.U.push(u*l,f*l);let b=m>g&&m>y,w=b?x>0?f<.3&&f>-.3?.95:.82:.5:Math.min(1,.44+Ta(f,0,6)*.16);this.A.push(Ta(w*a,.05,1),o,e,0)}return this}mesh(t){let e=new he;e.setAttribute("position",new Zt(this.P,3)),e.setAttribute("normal",new Zt(this.N,3)),e.setAttribute("duv",new Zt(this.U,2)),e.setAttribute("aux",new Zt(this.A,4)),e.computeBoundingSphere();let n=new Ht(e,t);return n.receiveShadow=!0,n}};function Z2(i,t={}){let e=Er({c:i,rust:t.rust??.15,grime:t.grime??.8},{ex:9}),n=e.userData.u;return n.uL.value=[1,9,6,5,3,9,t.l6??8,0],n.uM.value=[1,0,0,0,1,0,0,0],n.uR.value=[.55,.46,.82,.95,.5,.9,t.r6??.95,.5],n.uS.value=[1.6,.5,1.1,3,4,.42,t.s6??.55,1],n.uB.value=[.35,.5,.55,.4,.6,.6,.55,0],e}h(Z2,"stone");var fd=class{static{h(this,"Kit")}constructor(t){this.r=tu(t),this.b=new ud,this.g=new He,this.fires=[],this.glows=[],this.anims=[],this.em=[],this.halos=[]}push(t,e,n){this.T=new Ot().makeTranslation(t,0,e).multiply(new Ot().makeRotationY(n))}pop(){this.T=null}add(t,e,n){this.T&&t.applyMatrix4(this.T),this.b.add(t,e,n)}tp(t){return this.T?t.applyMatrix4(this.T):t}R(t=0,e=1){return t+(e-t)*this.r()}tf(t,e=0,n=0,s=0,r=0,a=0,o=0){return o&&t.rotateZ(o),a&&t.rotateX(a),r&&t.rotateY(r),t.translate(e,n,s)}box(t,e,n,s,r,a,o=0,l=5,c){this.add(this.tf(new Mi(t,e,n).translate(0,e/2,0),s,r,a,o),l,c)}cyl(t,e,n,s,r,a,o=12,l=5,c){this.add(this.tf(new ln(e,t,n,o).translate(0,n/2,0),s,r,a),l,c)}limb(t,e,n,s,r=2,a=7){let o=D().subVectors(e,t),l=o.length(),c=new ln(s,n,l,a).translate(0,l/2,0);c.applyQuaternion(new an().setFromUnitVectors(D(0,1,0),o.normalize())),this.add(c.translate(t.x,t.y,t.z),r)}col(t,e,n,s=.34,r={}){let a=r.k??5;this.box(s*2.9,.34,s*2.9,t,0,e,0,a),this.box(s*2.4,.16,s*2.4,t,.34,e,0,a),this.cyl(s,s*.9,n-.9,t,.5,e,r.seg??10,a),this.box(s*2.5,.22,s*2.5,t,n-.4,e,0,a),this.box(s*3,.18,s*3,t,n-.18,e,0,a)}arch(t,e,n,s,r,a,o=0,l=5,c=0){let u=new us;if(!c)u.moveTo(-t-e,0),u.absarc(0,0,t+e,Math.PI,0,!0),u.lineTo(t,0),u.absarc(0,0,t,0,Math.PI,!1);else{let d=Qh(t+e,c),p=Qh(t,c);d.forEach(([x,_],g)=>g?u.lineTo(x,_):u.moveTo(x,_));for(let[x,_]of p.reverse())u.lineTo(x,_)}let f=new Bs(u,{depth:n,bevelEnabled:!1,curveSegments:14}).translate(0,0,-n/2);this.add(this.tf(f,s,r,a,o),l)}wall(t,e,n,s,r,a=0,o=[],l=5,c=null,u=0){let f=new us;f.moveTo(-t/2,0);let d=o.filter(x=>!x[4]).sort((x,_)=>x[0]-_[0]);for(let[x,_,g,m]of d){f.lineTo(x-_/2,0);let y=m?Qh(_/2,m):Tm(_/2);for(let[b,w]of y)f.lineTo(x+b,g+w);f.lineTo(x+_/2,0)}if(f.lineTo(t/2,0),c)for(let[x,_]of c)f.lineTo(x,_);else f.lineTo(t/2,e),f.lineTo(-t/2,e);f.closePath();for(let[x,_,g,m,y]of o.filter(b=>b[4])){let b=new hs,w=m?Qh(_/2,m):Tm(_/2);b.moveTo(x-_/2,y);for(let[S,M]of w)b.lineTo(x+S,g+M);b.lineTo(x+_/2,y),b.closePath(),f.holes.push(b)}let p=new Bs(f,{depth:n,bevelEnabled:!1,curveSegments:12}).translate(0,u,-n/2);this.add(this.tf(p,s,0,r,a),l)}broken(t,e,n=9,s=1.4){let r=[];for(let a=0;a<=n;a++)r.push([t/2-a/n*t,Math.max(.6,e-this.R(0,s)*(a%2?1:.4))]);return r}merlons(t,e,n,s=0,r=0,a=.7){let o=Math.floor(t/1.1);for(let l=0;l<o;l++)if(l%2===0&&this.r()>.12){let c=-t/2+.3+(l+.5)*(t/o),u=Math.cos(r),f=Math.sin(r);this.box(.62,.75,a,s+c*u,e,n-c*f,r)}}rubble(t,e,n,s,r,a=.08,o=.3,l=5){for(let c=0;c<t;c++){let u=this.R(a,o),f=new Mo(u,0).scale(this.R(.8,1.6),this.R(.5,.9),this.R(.8,1.4));f.rotateY(this.R(0,6.3)),f.rotateX(this.R(-.3,.3)),this.add(f.translate(e+this.R(-s,s),u*.3,n+this.R(-r,r)),l,{flat:1})}}rock(t,e,n,s,r=1,a=5,o={}){let l=new Os(t,o.det??1),c=l.attributes.position,u=h((d,p,x)=>{let _=Math.sin(d*12.9898+p*78.233+x*37.719)*43758.5453;return _-Math.floor(_)},"h"),f=this.R(0,99);for(let d=0;d<c.count;d++){let p=c.getX(d),x=c.getY(d),_=c.getZ(d),g=.72+.5*u(Math.round(p*40)+f,Math.round(x*40),Math.round(_*40));c.setXYZ(d,p*g,x*g*r,_*g)}l.rotateY(this.R(0,6.3)),this.add(l.translate(e,n,s),a,{flat:1,ao:o.ao??.85})}tree(t,e,n=4.5,s=2){let r=h((a,o,l,c,u)=>{let f=a.clone().addScaledVector(o,l);if(this.limb(a,f,c,c*.62,s),u<=0||c<.025)return;let d=u>2||this.r()<.6?2:1;for(let p=0;p<d;p++){let x=o.clone().add(D(this.R(-.9,.9),this.R(-.1,.5),this.R(-.9,.9))).normalize();r(f,x,l*this.R(.55,.8),c*.62,u-1)}},"grow");r(D(t,-.2,e),D(this.R(-.15,.15),1,this.R(-.15,.15)).normalize(),n*.42,n*.045,4)}chain(t,e,n=1,s=.045,r=4){let a=[];for(let o=0;o<=16;o++){let l=o/16;a.push(t.clone().lerp(e,l).add(D(0,-n*4*l*(1-l),0)))}this.add(new fs(new bi(a),40,s,6),r,{us:3})}skull(t,e,n,s=1,r=0){let a=new Os(.1*s,1).scale(.85,.9,1);this.add(this.tf(a,t,e+.09*s,n,r),6,{flat:1}),this.add(this.tf(new Mi(.1*s,.06*s,.09*s),t,e+.03*s,n+.03*s,r),6)}bones(t,e,n,s,r,a){for(let o=0;o<t;o++)if(this.r()<.45)this.skull(e+this.R(-r,r),n,s+this.R(-a,a),this.R(.8,1.1),this.R(0,6.3));else{let l=D(e+this.R(-r,r),n+.02,s+this.R(-a,a)),c=D(this.R(-1,1),0,this.R(-1,1)).normalize();this.limb(l,l.clone().addScaledVector(c,this.R(.25,.42)),.018,.016,6,5)}}fire(t,e,n,s={}){this.fires.push({p:this.tp(D(t,e,n)),s:s.s??1,c:new at(s.c??"#ff7a2c"),i:s.i??12,r:s.r??9,t:s.t??"f",ph:this.R(0,9)})}candle(t,e,n,s=.18){this.cyl(.024,.022,s,t,e,n,6,3),this.glows.push({p:this.tp(D(t,e+s+.035,n)),c:new at("#ffb25a"),s:.16,ph:this.R(0,9)})}candles(t,e,n,s,r,a){for(let o=0;o<t;o++)this.candle(e+this.R(-r,r),n,s+this.R(-a,a),this.R(.08,.3))}brazier(t,e,n=1,s=14){let r=[[.02,0],[.22,.02],[.06,.1],[.05,.95],[.12,1],[.3,1.22],[.28,1.24],[.1,1.05]].map(([a,o])=>new nt(a*n,o*n));this.add(new Po(r,12).translate(t,0,e),0,{edge:.4}),this.add(new ln(.24*n,.24*n,.03,10).translate(t,1.19*n,e),7),this.fire(t,1.22*n,e,{s:n,i:s})}torch(t,e,n,s=0,r=8){let a=D(Math.sin(s),0,Math.cos(s)),o=D(t,e,n),l=o.clone().addScaledVector(a,.32).add(D(0,.22,0));this.limb(o,l,.03,.03,0,6),this.cyl(.07,.05,.18,l.x,l.y-.05,l.z,8,0),this.fire(l.x,l.y+.12,l.z,{s:.45,i:r,r:7,t:"t"})}banner(t,e,n,s,r=1,a=2.8,o={}){let l=J2(o.bg??"#3d100d",o.fg??"#8a6a34",o.e??"star",this.R(0,999)),c=new Ht(new cn(r,a,1,14),l);c.position.set(t,e,n),c.rotation.y=s,this.g.add(c),this.anims.push(u=>l.userData.t.value=u)}mist(t,e,n,s,r,a=Math.PI,o="#8fa1a4",l=.26){let c=new Ht(new cn(s,r).rotateY(a),new Ze({map:$2(),color:o,transparent:!0,opacity:l,depthWrite:!1}));c.position.set(t,e,n);let u=t,f=this.R(.08,.2),d=this.R(0,9),p=D(Math.cos(a),0,-Math.sin(a));return this.g.add(c),this.anims.push(x=>c.position.set(u,e,n).addScaledVector(p,Math.sin(x*f+d)*1.2)),c}halo(t,e,n,s,r,a=.4){let o=new li(new $n({map:ei,color:r,transparent:!0,opacity:a,depthWrite:!1,blending:An}));return o.scale.set(s,s,1),o.position.set(t,e,n),this.g.add(o),this.halos.push({sp:o,o:a,r:s*.6}),o}shaft(t,e,n,s,r,a,o=.22){let l=new ln(s,r,e,24,1,!0).translate(t,e/2,n),c=new Ce({uniforms:{c:{value:new at(a)},o:{value:o}},vertexShader:"varying float vy,vf;void main(){vy=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);vf=abs(dot(n,normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform vec3 c;uniform float o;varying float vy,vf;void main(){gl_FragColor=vec4(c*o*pow(vf,2.5)*(.25+.75*vy),1.);}",blending:An,transparent:!0,depthWrite:!1,side:Ie}),u=new Ht(l,c);return this.g.add(u),u}backdrop(t,e,n,s,r,a,o,l="spires",c=!1){let u=new Ht(new cn(s,r).rotateY(a),new Ze({map:K2(l,this.R(0,999)),color:o,transparent:!0,fog:c,depthWrite:!1}));return u.position.set(t,e,n),u.renderOrder=-2,this.g.add(u),u}embers(t,e,n,s,r,a,o=20,l={}){this.em.push({a:D(t,n,r),b:D(e,s,a),rate:o,up:l.up??.5,c:new at(l.c??"#ff8a3a"),acc:0})}},Tm=h(i=>{let t=[];for(let e=0;e<=14;e++){let n=Math.PI-e/14*Math.PI;t.push([Math.cos(n)*i,Math.sin(n)*i])}return t},"semi");function Qh(i,t=1.5){let e=i*t,n=e-i,s=Math.acos(n/e),r=[];for(let a=0;a<=8;a++){let o=Math.PI-a/8*(Math.PI-(Math.PI-s));r.push([n+Math.cos(o)*e,Math.sin(o)*e])}for(let a=7;a>=0;a--)r.push([-r[a][0],r[a][1]]);return r}h(Qh,"gothic");var rl;function $2(){if(rl)return rl;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=tu(7);for(let n=0;n<46;n++){let s=40+e()*176,r=70+e()*120,a=24+e()*52,o=t.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.09)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256)}return rl=new $e(i),rl.userData.keep=1,rl}h($2,"mistTex");function J2(i,t,e,n){let s=document.createElement("canvas"),r=tu(n+3);s.width=128,s.height=320;let a=s.getContext("2d");if(a.fillStyle=i,a.fillRect(0,0,128,320),a.strokeStyle=t,a.lineWidth=5,a.strokeRect(9,-10,110,322),e==="star"){a.fillStyle=t,a.beginPath();for(let c=0;c<16;c++){let u=c/16*6.283,f=c%2?18:40;a.lineTo(64+Math.sin(u)*f,110-Math.cos(u)*f)}a.fill()}else qh(a,e,64,110,36,t);for(let c=0;c<40;c++)a.fillStyle=`rgba(6,4,3,${r()*.3})`,a.beginPath(),a.arc(r()*128,r()*320,8+r()*40,0,7),a.fill();a.globalCompositeOperation="destination-out",a.beginPath(),a.moveTo(0,322);for(let c=0;c<=128;c+=6)a.lineTo(c,320-r()*70);a.lineTo(128,322),a.fill();let o=new $e(s);o.colorSpace=qe;let l=new Ve({map:o,alphaTest:.5,side:Ie,roughness:.95});return l.userData.t={value:0},l.onBeforeCompile=c=>{c.uniforms.t=l.userData.t,c.vertexShader=`uniform float t;
`+c.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;transformed.z+=sin(t*1.5+uv.y*5.+position.x)*.12*(1.-uv.y);")},l}h(J2,"bannerMat");var hd={};function K2(i,t){let e=i+(t*7|0)%3;if(hd[e])return hd[e];let n=document.createElement("canvas"),s=tu(t+11);n.width=512,n.height=256;let r=n.getContext("2d");if(i==="spires")for(let[l,c,u]of[[0,.55,70],[1,1,50]]){r.fillStyle=`rgba(255,255,255,${c})`;for(let f=0;f<22;f++){let d=f*24+l*11+s()*8,p=7+s()*14,x=u+s()*90;r.fillRect(d,256-x,p,x),r.beginPath(),r.moveTo(d-3,256-x),r.lineTo(d+p/2,256-x-20-s()*40),r.lineTo(d+p+3,256-x),r.fill(),s()<.4&&r.fillRect(d-6,256-x*.5,p+12,6)}}else for(let[l,c,u]of[[.5,120,50],[.8,160,40],[1,200,30]]){r.fillStyle=`rgba(255,255,255,${l})`,r.beginPath(),r.moveTo(0,256);let f=c;for(let d=0;d<=512;d+=8)f=Ta(f+(s()-.5)*14,c-u,c+u*.6),r.lineTo(d,f);r.lineTo(512,256),r.fill()}let a=r.createLinearGradient(0,160,0,256);r.globalCompositeOperation="destination-out",a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,.5)"),r.fillStyle=a,r.fillRect(0,0,512,256);let o=new $e(n);return o.colorSpace=qe,o.userData.keep=1,hd[e]=o}h(K2,"skyline");var wa=900,dd=class{static{h(this,"Sparks")}constructor(t){let e=new he;this.p=new Float32Array(wa*3),this.c=new Float32Array(wa*3),this.z=new Float32Array(wa),e.setAttribute("position",new ne(this.p,3)),e.setAttribute("col",new ne(this.c,3)),e.setAttribute("sz",new ne(this.z,1)),this.u={map:{value:ei},sc:{value:400},fd:{value:.04}},this.m=new Ce({uniforms:this.u,vertexShader:"attribute float sz;attribute vec3 col;varying vec3 vc;uniform float sc,fd;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float d=max(-mv.z,.05);gl_PointSize=min(sz*sc/d,256.);vc=col*exp(-fd*fd*d*d);}",fragmentShader:"uniform sampler2D map;varying vec3 vc;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vc*t.a,1.);}",blending:An,transparent:!0,depthWrite:!1}),this.o=new _r(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=3,t.add(this.o),this.q=[...Array(wa)].map(()=>({l:0,m:1,p:D(),v:D(),c:new at,c2:new at,s0:0,s1:0,k:0})),this.i=0}add(t,e,n,s,r,a,o,l=0){let c=this.q[this.i=(this.i+1)%wa];c.l=c.m=n,c.p.copy(t),c.v.copy(e),c.s0=s,c.s1=r,c.c.copy(a),c.c2.copy(o||a),c.k=l}update(t,e){let{p:n,c:s,z:r}=this;for(let o=0;o<wa;o++){let l=this.q[o];if(l.l<=0){r[o]&&(r[o]=0);continue}l.l-=t;let c=1-Math.max(0,l.l)/l.m;l.k===1&&(l.v.x+=Math.sin(e*2+o)*t*.4),l.p.addScaledVector(l.v,t),n[o*3]=l.p.x,n[o*3+1]=l.p.y,n[o*3+2]=l.p.z;let u=l.k===2?1:l.k===1?Math.min(1,c*8)*(1-c)*(.6+.4*Math.sin(e*13+o*3)):Math.min(1,c*7)*(1-c)**1.3;s[o*3]=qi(l.c.r,l.c2.r,c)*u,s[o*3+1]=qi(l.c.g,l.c2.g,c)*u,s[o*3+2]=qi(l.c.b,l.c2.b,c)*u,r[o]=qi(l.s0,l.s1,c)}let a=this.o.geometry.attributes;a.position.needsUpdate=a.col.needsUpdate=a.sz.needsUpdate=!0}};function Q2(){let i={zen:{value:new at("#0d1216")},hor:{value:new at("#34403f")},cc:{value:new at("#3a4446")},md:{value:D(.28,.26,-.92).normalize()},moon:{value:0},t:{value:0}},t=new Ce({uniforms:i,vertexShader:"varying vec3 vd;void main(){vd=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform vec3 zen,hor,cc,md;uniform float moon,t;varying vec3 vd;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){vec3 d=normalize(vd);float y=d.y;vec3 c=mix(hor,zen,pow(clamp(y,0.,1.),.6));
float md2=dot(d,md);vec3 mc=vec3(.9,.95,1.)*moon;c+=mc*(pow(max(md2,0.),40.)*.25+pow(max(md2,0.),400.)*.4);
if(y>0.){vec2 q=d.xz/(y+.18)*1.4+vec2(t*.01,t*.004);float k=smoothstep(.45,.85,fb(q));float lit=pow(max(md2,0.),6.)*moon;c=mix(c,cc*(1.+lit*1.5),k*.8*smoothstep(0.,.25,y));}
float disc=smoothstep(.99955,.99975,md2)*moon;c=mix(c,vec3(.92,.93,.88),disc);
if(y<0.)c=hor;gl_FragColor=vec4(c,1.);}`,depthWrite:!1,depthTest:!1,side:Tn,fog:!1}),e=new Ht(new Kn(80,32,16),t);return e.renderOrder=-10,e.frustumCulled=!1,e}h(Q2,"sky");var pd=["fog","key","rimA","rimB","hs","hg","zen","hor","cc","dust"];function j2(i){let t={};for(let e of pd)t[e]=new at(i[e]??"#ffffff");for(let e of["den","ki","rai","rbi","hi","moon","exp"])t[e]=i[e];return t}h(j2,"amb");var tM=4,jh=class{static{h(this,"World")}constructor(t,e){this.sc=t,this.L=e,this.root=new He,this.root.matrixAutoUpdate=!1,t.add(this.root),this.sky=Q2(),t.add(this.sky),this.fx=new dd(this.root),this.pl=[...Array(tM)].map(()=>{let s=new yr("#ff7a34",0,9,1.7);return t.add(s),s}),this.zones=[],this.legs=[],this.pts=[],this.n=0,this.pose={x:0,z:0,h:0,mx:1},this.leg=0,this.u=0,this.heat=0,this.t=0,this.H=new Ot,this.Hi=new Ot,this.dust=0;let n=this.add(Kh);this.a={};for(let s in n.amb)this.a[s]=n.amb[s].clone?n.amb[s].clone():n.amb[s];this.ensure(),this.place()}add(t){let e=this.n++,n=t.fight||t===Kh?1:this.flip=-(this.flip||-1),s=new fd(1e3+e*7919),r=t.build(s,e),{x:a,z:o,h:l}=this.pose,c=new Ot().makeTranslation(a,0,o).multiply(new Ot().makeRotationY(l)).multiply(new Ot().makeScale(n,1,1));s.g.add(s.b.mesh(Z2(r.c,r.mo))),s.g.matrixAutoUpdate=!1,s.g.matrix.copy(c),this.root.add(s.g);let u=h(y=>D(y[0],y[1]??0,y[2]??y[1]).applyMatrix4(c),"W"),f=h(([y,b])=>D(y,0,b).applyMatrix4(c),"w2"),d=h(y=>l+n*y,"hw"),p={i:e,name:r.name,g:s.g,M:c,Mi:c.clone().invert(),rect:r.rect,amb:j2(r.amb),fires:s.fires.map(y=>({...y,w:y.p.clone().applyMatrix4(c)})),glows:s.glows.map(y=>({...y,w:y.p.clone().applyMatrix4(c)})),embers:s.em.map(y=>({...y,wa:y.a.clone().applyMatrix4(c),wb:y.b.clone().applyMatrix4(c)})),anims:s.anims,halos:s.halos,upd:r.update,cams:(r.cams||[]).map(y=>({...y,w:u(y.p),lw:y.l?u(y.l):null}))};this.zones.push(p);let x=r.path.map(f),_=r.fight?r.path.findIndex(y=>y[0]===r.fight[0]&&y[1]===r.fight[1]):-1;x.forEach((y,b)=>{let w=this.pts[this.pts.length-1];if((!w||w.distanceTo(y)>.25)&&this.pts.push(y),b===_){let S=new bi(this.pts,!1,"centripetal"),M=S.getLength();S.arcLengthDivisions=Math.ceil(M*24),S.updateArcLengths();let R=d(r.fh||0),v=new Ot().makeTranslation(y.x,0,y.z).multiply(new Ot().makeRotationY(R));this.legs.push({c:S,len:S.getLength(),F:v,fh:R,zone:p,title:r.title}),this.pts=[y]}});let g=r.exit,m=D(g[0],0,g[1]).applyMatrix4(c);return this.pose={x:m.x,z:m.z,h:d(g[2])},p}ensure(){for(;this.legs.length<this.leg+3;){let e=this.nf||0,n=e%8===7?wm:od[e%od.length];this.lastF!==void 0&&this.add(ld[(this.np=(this.np||0)+1)%ld.length]),this.add(n),this.lastF=e,this.nf=e+1}let t=this.legs[Math.max(0,this.leg-1)].zone.i-2;this.zones=this.zones.filter(e=>e.i>=t?!0:(e.g.removeFromParent(),e.g.traverse(n=>{if(n.geometry&&n.geometry.dispose(),n.material){let s=n.material.map;s&&s!==ei&&!s.userData.keep&&s.dispose(),n.material.dispose()}}),!1))}restart(t=0){for(let e of this.zones)e.g.removeFromParent(),e.g.traverse(n=>{if(n.geometry&&n.geometry.dispose(),n.material){let s=n.material.map;s&&s!==ei&&!s.userData.keep&&s.dispose(),n.material.dispose()}});this.zones=[],this.legs=[],this.pts=[],this.n=0,this.pose={x:0,z:0,h:0,mx:1},this.leg=0,this.u=0,this.flip=void 0,this.np=this.lastF=void 0,this.nf=t,this.add(Kh),this.ensure(),this.place()}get cur(){return this.legs[this.leg]}at(t=this.u,e=this.cur){let n=Ta(t/e.len,0,1),s=e.c.getPointAt(n),r=e.c.getTangentAt(n),a=Math.atan2(r.x,r.z);if(e.len-t<1.2){let o=e.fh-a;o=Math.atan2(Math.sin(o),Math.cos(o)),a+=o*cd(1-(e.len-t)/1.2)}return{p:s,h:a}}place(){let{p:t,h:e}=this.at();this.hx=t,this.hh=e,this.H.makeTranslation(t.x,0,t.z).multiply(new Ot().makeRotationY(e)),this.Hi.copy(this.H).invert(),this.root.matrix.copy(this.Hi),this.root.matrixWorldNeedsUpdate=!0,this.root.updateMatrixWorld(!0),this.sky.quaternion.setFromRotationMatrix(this.Hi)}frame(t,e=new Ot){return e.multiplyMatrices(this.Hi,t.F)}toHero(t,e=D()){return e.copy(t).applyMatrix4(this.Hi)}update(t,e){let n=this.t+=t,s=this.heat,r=this.hx,a=this.a,o=0,l={};for(let g of this.zones){let m=r.clone().applyMatrix4(g.Mi),[y,b,w,S]=g.rect,M=Math.max(y-m.x,0,m.x-b),R=Math.max(w-m.z,0,m.z-S),v=Math.hypot(M,R),E=Math.pow(1-cd(Ta(v/5,0,1)),2)+1e-4*Math.exp(-v*.05);if(g.near=v,!(E<1e-6)){o+=E;for(let I of pd)(l[I]||=new at(0,0,0)).add(g.amb[I].clone().multiplyScalar(E));for(let I of["den","ki","rai","rbi","hi","moon","exp"])l["_"+I]=(l["_"+I]||0)+g.amb[I]*E}}if(o>0){let g=1-Math.exp(-t*3);for(let m of pd)a[m].lerp(l[m].multiplyScalar(1/o),g);for(let m of["den","ki","rai","rbi","hi","moon","exp"])a[m]=qi(a[m],l["_"+m]/o,g)}let c=a.fog.clone().lerp(new at("#3a1710"),s),u=this.sc;u.fog.color.copy(c),u.fog.density=a.den,u.background.copy(c);let f=this.L;f.key.color.copy(a.key).lerp(new at("#ff9a60"),s*.6),f.key.intensity=a.ki,f.rimA.color.copy(a.rimA).lerp(new at("#ff6a30"),s*.8),f.rimA.intensity=a.rai,f.rimB.color.copy(a.rimB),f.rimB.intensity=a.rbi,f.hemi.color.copy(a.hs),f.hemi.groundColor.copy(a.hg),f.hemi.intensity=a.hi,f.gl.toneMappingExposure=a.exp;let d=this.sky.material.uniforms;d.zen.value.copy(a.zen).lerp(new at("#2a0a04"),s),d.hor.value.copy(c),d.cc.value.copy(a.cc).lerp(new at("#5a2010"),s),d.moon.value=a.moon*(1-s),d.t.value=n,this.sky.position.copy(e.position),this.fx.u.fd.value=a.den;for(let g of this.zones){let m=g.near<70;if(g.g.visible=m,!!m){for(let y of g.anims)y(n);for(let y of g.halos){let b=y.sp.getWorldPosition(D()).distanceTo(e.position);y.sp.material.opacity=y.o*cd(Ta((b-y.r*.4)/(y.r*1.2),0,1))}g.upd&&g.upd(g,n,s)}}let p=this.fx,x=[],_=this.hx;for(let g of this.zones)if(!(g.near>45)){for(let m of g.fires){if(m.w.distanceTo(_)>40)continue;for(m.acc=(m.acc||0)+t*(m.t==="t"?16:26)*Math.min(1.5,m.s+.3);m.acc>1;){m.acc--;let w=.09*m.s;p.add(D(m.w.x+(Math.random()-.5)*w*2,m.w.y+Math.random()*.05,m.w.z+(Math.random()-.5)*w*2),D((Math.random()-.5)*.12,(.55+Math.random()*.5)*(.6+m.s*.4)*(1+s*.4),(Math.random()-.5)*.12),.4+Math.random()*.45,.42*m.s*(1+s*.3),.06*m.s,eM,nM),Math.random()<.05&&p.add(m.w.clone().add(D(0,.2*m.s,0)),D((Math.random()-.5)*.5,.8+Math.random(),(Math.random()-.5)*.5),1.4+Math.random(),.035,.02,iM,Am,1)}let b=this.toHero(m.w);x.push({f:m,s:m.i/(1+Math.pow(b.distanceTo(D(0,1,2.2))/m.r,2)*3),hv:b})}for(let m of g.glows){if(m.w.distanceTo(_)>30)continue;let y=.75+.25*Math.sin(n*9+m.ph)*Math.sin(n*5.3+m.ph*2);p.add(m.w,D(0,0,0),t*1.01+.001,m.s*y,m.s*y,m.c.clone().multiplyScalar(.9),null,2)}for(let m of g.embers)if(!(g.near>25))for(m.acc+=t*m.rate;m.acc>1;){m.acc--;let y=D(qi(m.wa.x,m.wb.x,Math.random()),qi(m.wa.y,m.wb.y,Math.random()),qi(m.wa.z,m.wb.z,Math.random()));p.add(y,D((Math.random()-.5)*.3,m.up*(.6+Math.random()*.8),(Math.random()-.5)*.3),3+Math.random()*4,.045,.03,m.c,Am,1)}}for(x.sort((g,m)=>m.s-g.s),this.pl.forEach((g,m)=>{let y=x[m];if(!y){g.intensity=qi(g.intensity,0,1-Math.exp(-t*6));return}let b=y.f,w=1+Math.sin(n*11+b.ph*4)*.17+Math.sin(n*23+b.ph)*.13;g.userData.f!==b&&(g.userData.f=b,g.intensity*=.5),g.position.copy(y.hv).add(D(0,.35*b.s,0)),g.color.copy(b.c),g.distance=b.r,g.intensity=qi(g.intensity,b.i*w*(1+s*.8),1-Math.exp(-t*10))}),this.dust+=t*22;this.dust>1;){this.dust--;let g=this.toHeroInv(D((Math.random()-.5)*7,Math.random()*3.6,Math.random()*9-2.5));p.add(g,D((Math.random()-.5)*.08,.04+Math.random()*.1,(Math.random()-.5)*.08),4+Math.random()*3,.03,.03,a.dust.clone().multiplyScalar(.35+s),null,1)}p.update(t,n)}toHeroInv(t){return t.applyMatrix4(this.H)}},eM=new at("#ffc070").multiplyScalar(1.4),nM=new at("#ff3a08").multiplyScalar(.7),iM=new at("#ffb060").multiplyScalar(1.6),Am=new at("#ff4010");var Em=[["hp","Health","More life to lose"],["atk","Attack","Harder cuts"],["sh","Shield","Blocks drain less"],["mg","Magic","Rings charge faster and burn hotter"]],md={armor:4,helm:4,sword:4,shield:9,cape:5,ring:0},sM=50;function al(i,t){return i==="ring"?Hi[t].t/4+Hi[t].e/5*.08:t<20?t/19:.3+(t-20)/9*.7}h(al,"tier");function ol(i,t){let e=al(i,t),n={armor:1,helm:.7,sword:1.1,shield:.7,cape:.35,ring:.9}[i];return Math.round((100+9e3*Math.pow(e,1.7))*n/10)*10}h(ol,"price");function gd(i,t){let e=al(i,t);switch(i){case"armor":return{hp:Math.round(10+70*e)};case"helm":return{hp:Math.round(5+35*e),mg:Math.round(2+10*e)};case"sword":return{atk:Math.round(14+60*e)};case"shield":return{sh:Math.round(10+60*e)};case"ring":return{mg:Math.round(4+26*e)};default:return{xp:Math.round(5+20*e)}}}h(gd,"gearStat");var Cm=h((i,t)=>Object.entries(gd(i,t)).map(([e,n])=>`+${n} ${{hp:"health",atk:"attack",sh:"shield",mg:"magic",xp:"% XP"}[e]}`).join(" \xB7 "),"statText"),rM=h((i,t)=>Math.round((250+3200*al(i,t))/10)*10,"masterNeed");function Rm(i){let t={lv:1,xp:0,pts:0,st:{hp:0,atk:0,sh:0,mg:0},gold:300,own:null,mx:{},rb:0,deep:0,far:0,kills:0,pot:1};for(let e in t)i[e]===void 0&&(i[e]=t[e]);if(!i.own){i.own={};for(let e in md)i.own[e]=[...new Set([md[e],i[e]??md[e]])]}return i}h(Rm,"fresh");var ll=h((i,t,e)=>i.own[t].includes(e),"owns"),Aa=h((i,t,e)=>Math.min(1,(i.mx[t+e]||0)/rM(t,e)),"mastery"),Pr=h(i=>Math.round(220*Math.pow(i,1.55)),"xpNeed");function eu(i){let t={};for(let e of["armor","helm","sword","shield","ring","cape"])for(let[n,s]of Object.entries(gd(e,i[e])))t[n]=(t[n]||0)+s;for(let e of["armor","helm","sword","shield","ring"])if(Aa(i,e,i[e])>=1)for(let[n,s]of Object.entries(gd(e,i[e])))t[n]+=Math.round(s*.2);return{hp:80+14*i.st.hp+(t.hp||0),atk:(1+.07*i.st.atk)*(.35+(t.atk||0)/40),sh:60+12*i.st.sh+(t.sh||0),mg:1+.1*i.st.mg+(t.mg||0)/40,xp:1+(t.xp||0)/100}}h(eu,"hero");function xd(i,t){let e=Math.max(1,Math.round(1+t*1.6+i.rb*1.2+(i.lv-1)*.35));return{lv:e,hp:Math.round(1500*(1+.17*(e-1))),dmg:.8+.07*(e-1),speed:Math.min(1.18,1+.012*(e-1))}}h(xd,"foe");function Pm(i,t,e){let n=eu(i),r=(80+55*t.lv)*(e?1:.35)+t.parry*8+t.perf*14+t.hits*3;r=Math.round(r*n.xp);let a=Math.round(e?90+65*t.lv+Math.random()*30*t.lv:10*t.lv);return{xp:r,gold:a}}h(Pm,"reward");function Im(i,t){let e={lv0:i.lv,mastered:[],pts:0};for(i.gold+=t.gold,i.xp+=t.xp;i.lv<sM&&i.xp>=Pr(i.lv);)i.xp-=Pr(i.lv),i.lv++,i.pts++,e.pts++;for(let n of["armor","helm","sword","shield","ring"]){let s=n+i[n];Aa(i,n,i[n])>=1||(i.mx[s]=(i.mx[s]||0)+t.xp,Aa(i,n,i[n])>=1&&(e.mastered.push(n),i.pts++,e.pts++))}return e}h(Im,"pay");var be=Math.random,Lm=.012,Dm=new Ot,Ea=new an,_d=D(0,1,0),vd=D(),nu=new Ot().makeScale(0,0,0);function oM(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=i,s=h(()=>(n=n*16807%2147483647)/2147483647,"r");e.fillStyle="#fff";let r=h((a,o,l)=>{e.beginPath(),e.arc(a,o,l,0,7),e.fill()},"b");for(let a=0;a<14;a++)r(64+(s()-.5)*26,64+(s()-.5)*26,7+s()*9);for(let a=0;a<17;a++){let o=s()*6.28,l=18+s()*40,c=1+s()*3.4;e.beginPath(),e.moveTo(64+Math.cos(o-.12)*14,64+Math.sin(o-.12)*14),e.quadraticCurveTo(64+Math.cos(o)*l*.6,64+Math.sin(o)*l*.6,64+Math.cos(o)*l,64+Math.sin(o)*l),e.lineTo(64+Math.cos(o+.12)*14,64+Math.sin(o+.12)*14),e.fill(),r(64+Math.cos(o)*l,64+Math.sin(o)*l,c)}for(let a=0;a<20;a++){let o=s()*6.28,l=34+s()*27;r(64+Math.cos(o)*l,64+Math.sin(o)*l,.6+s()*1.8)}return new $e(t)}h(oM,"splatTex");var iu=class{static{h(this,"Gore")}constructor(t,e){this.sc=t,this.sfx=e,this.on=!0;let n=this.N=460;this.d=[...Array(n)].map(()=>({l:0,p:D(),v:D(),s:1})),this.i=0;let s=this.mat=new Ve({color:"#640505",roughness:.34,metalness:0,envMapIntensity:.6});this.im=new Ns(new Os(1,1),s,n),this.im.frustumCulled=!1,this.im.count=1,this.im.setMatrixAt(0,nu),t.add(this.im),this.M=54,this.dec=[3,11,29,71].map((r,a)=>{let o=new Ns(new cn(1,1).rotateX(-Math.PI/2),new Io({color:"#4d0303",specular:"#1c0e0c",shininess:70,alphaMap:oM(r*991),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-a,polygonOffsetUnits:-2}),this.M);return o.frustumCulled=!1,o.count=1,o.setMatrixAt(0,nu),o.receiveShadow=!0,o.renderOrder=1,o.n=0,o.g=[],t.add(o),o}),this.dk=0,this.chunks=[],this.em=[],this.sn=[]}drop(t,e,n=1){if(!this.on)return;let s=this.d[this.i=(this.i+1)%this.N];s.l=1.6,s.p.copy(t),s.v.copy(e),s.s=n,s.h=be()<.5}spray(t,e,n,s=3,r=1){for(let a=0;a<e;a++){let o=.25+be()*1;this.drop(t.clone().add(D((be()-.5)*.08,(be()-.5)*.08,(be()-.5)*.08)),n.clone().multiplyScalar(s*o).add(D((be()-.5)*s*.55,(be()-.3)*s*.5,(be()-.5)*s*.55)),r*(.35+be()*be()*1.5))}}splat(t,e,n,s=0){if(!this.on)return;let r=this.dec[this.dk=(this.dk+1)%4],a=r.n=(r.n+1)%this.M;r.count=Math.max(r.count,a+1);let o=be()*6.28,l=n*(.8+be()*.5),c=h(u=>{r.setMatrixAt(a,Dm.compose(vd.set(t,Lm,e),Ea.setFromAxisAngle(_d,o),D(l*u,1,n*u))),r.instanceMatrix.needsUpdate=!0},"put");s&&r.g.push({t:0,d:s,put:c}),c(s?.15:1)}emit(t,e,n,s,r){this.em.push({f:t,rate:e,l:n,m:n,sp:s,dir:r,a:0,t:0})}sinew(t,e,n,s=9){if(this.on)for(let r=0;r<s;r++){let a=new Ht(new ln(.0022+be()*.004,.0022+be()*.004,1,5),this.mat),o=h(()=>D((be()-.5)*n*1.5,(be()-.5)*n*1.5,(be()-.5)*n*1.5),"f");this.sc.add(a),this.sn.push({o:a,a:t,b:e,fa:o(),fb:o(),m:.1+be()*.26})}}chunk(t,e,n,s,{r=.08,axis:a=null,bleed:o=0,snd:l="fall",cut:c=null}={}){t.position.copy(e),this.sc.add(t),t.castShadow=!0,this.chunks.push({o:t,v:n.clone(),w:s.clone(),r,axis:a,bleed:o,snd:l,cut:c,b:0,rest:!1,e:0})}reset(){for(let t of this.sn)t.o.removeFromParent();this.sn=[];for(let t of this.chunks)t.o.removeFromParent(),t.o.traverse(e=>e.geometry&&e.geometry.dispose());this.chunks=[],this.em=[];for(let t of this.d)t.l=0;for(let t of this.dec)t.g=[],t.n=0,t.count=1,t.setMatrixAt(0,nu),t.instanceMatrix.needsUpdate=!0}update(t){let e=0;for(let n of this.d){if(n.l<=0)continue;if(n.l-=t,n.v.y-=9.8*t,n.v.multiplyScalar(Math.exp(-t*.5)),n.p.addScaledVector(n.v,t),n.p.y<Lm){n.l=0,(n.h||n.s>.7)&&this.splat(n.p.x,n.p.z,(.07+.15*n.s)*(.8+be()*.6));continue}if(this.eye&&n.p.distanceToSquared(this.eye)<.16)continue;let s=n.v.length(),r=this.eye?.0042*Math.min(1.9,n.s):.007*n.s;Ea.setFromUnitVectors(_d,vd.copy(n.v).multiplyScalar(1/Math.max(.01,s))),this.im.setMatrixAt(e++,Dm.compose(n.p,Ea,this.eye?D(r*.72,r*(1.05+s*1.5*(n.h?1:.35)),r*.72):D(r*.8,r*(1.1+s*1.15),r*.8)))}e||this.im.setMatrixAt(e++,nu),this.im.count=e,this.im.instanceMatrix.needsUpdate=!0;for(let n of this.dec)n.g=n.g.filter(s=>{s.t+=t;let r=Math.min(1,s.t/s.d);return s.put(.15+.85*(1-(1-r)**2)),r<1});this.em=this.em.filter(n=>{n.l-=t,n.t+=t;let s=Math.max(0,n.l/n.m),r=.25+.75*Math.pow(Math.max(0,Math.sin(n.t*8.5)),2);for(n.a+=n.rate*s*r*t;n.a>1;){n.a--;let a=n.f(),o=n.dir();this.drop(a,o.multiplyScalar(n.sp*(.35+.65*s)*r*(.7+be()*.5)).add(D((be()-.5)*.5,(be()-.5)*.5,(be()-.5)*.5)),.5+be()*.9)}return n.l>0}),this.sn=this.sn.filter(n=>{let s=n.a().add(n.fa),r=n.b().add(n.fb),a=r.clone().sub(s),o=a.length();if(o>n.m||!this.on){n.o.removeFromParent();for(let c=0;c<5;c++)this.drop(s.clone().lerp(r,c/4),D((be()-.5)*.5,be()*.4,(be()-.5)*.5),.4+be()*.6);return!1}n.o.position.copy(s).lerp(r,.5),n.o.quaternion.setFromUnitVectors(_d,a.multiplyScalar(1/Math.max(o,1e-4)));let l=1.3-.9*o/n.m;return n.o.scale.set(l,o,l),!0});for(let n of this.chunks){if(n.rest)continue;let s=n.o;n.v.y-=9.8*t,s.position.addScaledVector(n.v,t);let r=n.w.length()*t;if(r>1e-5&&s.quaternion.premultiply(Ea.setFromAxisAngle(vd.copy(n.w).normalize(),r)),n.bleed&&this.on&&!n.b&&be()<t*70&&this.drop(n.cut?s.localToWorld(n.cut.clone()):s.position.clone(),n.v.clone().multiplyScalar(.4).add(D(be()-.5,be()*.6,be()-.5)),.5+be()),s.position.y<n.r){if(s.position.y=n.r,n.v.y<-.5){n.b++;let a=Math.min(1,-n.v.y/4);this.sfx.play(n.snd,n.b>1?.35*a+.1:.9*a+.1,n.b>1?1.15:1),this.sfx.play("gore",n.bleed?.5*a:0),n.bleed&&this.splat(s.position.x,s.position.z,.22+.16*be())}n.v.y*=-.3,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55)}if(s.position.y<=n.r+.002){let a=Math.exp(-t*5);if(n.v.x*=a,n.v.z*=a,n.w.multiplyScalar(a),n.axis){let o=n.axis.clone().applyQuaternion(s.quaternion),l=o.clone().setY(0).normalize();Ea.setFromUnitVectors(o,l);let c=Ea.clone();s.quaternion.premultiply(new an().slerp(c,1-Math.exp(-t*9)))}if(Math.hypot(n.v.x,n.v.z)<.05&&Math.abs(n.v.y)<.3&&n.w.length()<.25&&(n.e+=t)>.35&&(n.rest=!0,n.bleed)){let o=n.cut?s.localToWorld(n.cut.clone()):s.position;this.splat(o.x,o.z,.55*n.bleed,5),this.splat(o.x+.06,o.z-.05,.4*n.bleed,7)}}}}};function Ra(i,t,e,n){let s=i.attributes.skinIndex,r=i.attributes.skinWeight,a=i.attributes.position,o=new Set(e.map(x=>t.findIndex(_=>_.name===x))),l=a.count,c=new Uint8Array(l);for(let x=0;x<l;x++){let _=0;for(let g=0;g<4;g++)o.has(s.getComponent(x,g))&&(_+=r.getComponent(x,g));c[x]=_>.5&&(!n||n(a.getX(x),a.getY(x),a.getZ(x)))?1:0}let u=[],f=[],d=i.index.array;for(let x=0;x<d.length;x+=3)(c[d[x]]+c[d[x+1]]+c[d[x+2]]>1?f:u).push(d[x],d[x+1],d[x+2]);let p=h(x=>{let _=new he;for(let g in i.attributes)_.setAttribute(g,i.attributes[g]);return _.setIndex(x),_},"mk");return{keep:p(u),cut:p(f)}}h(Ra,"split");function su(i,t,e,n){let s=t.index.array,r=new Map,a=[],o=[];for(let p of s)r.has(p)||(r.set(p,a.length),a.push(p)),o.push(r.get(p));let l=new Float32Array(a.length*3),c=D();i.updateMatrixWorld(!0),i.skeleton.update();let u=i.geometry.attributes;a.forEach((p,x)=>{c.fromBufferAttribute(u.position,p),i.applyBoneTransform(p,c),c.applyMatrix4(i.matrixWorld).sub(e).toArray(l,x*3)});let f=new he;f.setAttribute("position",new ne(l,3));for(let p of["duv","aux","uv"])if(u[p]){let x=u[p].itemSize,_=new Float32Array(a.length*x);a.forEach((g,m)=>{for(let y=0;y<x;y++)_[m*x+y]=u[p].getComponent(g,y)}),f.setAttribute(p,new ne(_,x))}f.setIndex(o),f.computeVertexNormals();let d=new Ht(f,n);return d.receiveShadow=!0,d}h(su,"freeze");function cl(i,t=1,e=.34){let n=t*7919,s=h(()=>(n=n*16807%2147483647)/2147483647,"rn"),r=new Kn(i,22,12,0,7,0,Math.PI*.62),a=r.attributes.position,o=new Float32Array(a.count*3),l=new at,c=[...Array(7)].map(()=>[s()*6.28,2+s()*5|0,s()]);for(let d=0;d<a.count;d++){let p=a.getX(d),x=a.getY(d),_=a.getZ(d),g=Math.atan2(_,p),m=Math.hypot(p,_)/i,y=0;for(let[b,w,S]of c)y+=Math.sin(g*w+b+m*9*S)*.14*S;a.setY(d,x*.3+y*i*.55*(1-m*m*.5)+(m>.8?(s()-.2)*i*.35:0)),l.set(m>.86?"#6b2a1c":y>.12?"#7c1410":y<-.12?"#2a0304":"#4e0907"),o.set([l.r,l.g,l.b],d*3)}r.setAttribute("color",new ne(o,3)),r.computeVertexNormals();let u=new He,f=new Ht(r,new Ve({vertexColors:!0,roughness:.2,side:Ie,emissive:"#160000"}));u.add(f);for(let d of e>.3?[-.22,.26]:[0]){let p=new Ht(new ln(i*.17,i*.19,i*.55,9),new Ve({color:"#b39c7c",roughness:.5}));p.position.set(d*i*1.1,i*.32,0),p.rotation.z=(s()-.5)*.4,u.add(p);let x=new Ht(new Fs(i*.11,8).rotateX(-Math.PI/2),new Ve({color:"#4a0d0a",roughness:.4}));x.position.set(d*i*1.1-Math.sin(p.rotation.z)*i*.28,i*.32+i*.283,0),x.rotation.z=p.rotation.z,u.add(x)}return u}h(cl,"stump");var Ca=h((i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},"un");async function Um(){let[i,t]=await Promise.all([fetch("d/face.json").then(a=>a.json()),(async()=>{let a=new Image;return a.src="d/face.webp",await a.decode(),a})()]),e=new he,n=Ca(i.r,Int8Array),s=new Float32Array(n.length);for(let a=0;a<n.length;a++)s[a]=n[a]/127;e.setAttribute("position",new ne(Ca(i.p,Float32Array),3)),e.setAttribute("normal",new ne(s,3)),e.setAttribute("uv",new ne(Ca(i.u,Float32Array),2)),e.setAttribute("skinIndex",new ne(Ca(i.s,Uint8Array),4)),e.setAttribute("skinWeight",new ne(Ca(i.w,Uint8Array),4,!0)),e.setIndex(new ne(Ca(i.i,Uint16Array),1));let r=h((a,o)=>{let l=document.createElement("canvas");l.width=t.width/2,l.height=t.height,l.getContext("2d").drawImage(t,-a*t.width/2,0);let c=new $e(l);return c.flipY=!1,c.anisotropy=4,o&&(c.colorSpace=qe),c},"half");return{g:e,m:new Ve({map:r(0,1),normalMap:r(1),color:"#a39a94",envMapIntensity:.55,normalScale:new nt(.75,-.75),roughness:.56,metalness:0,side:Ie})}}h(Um,"loadFace");var Pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ni=class{static{h(this,"Pass")}constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lM=new Ws(-1,1,1,-1,0,1),yd=class extends he{static{h(this,"FullscreenTriangleGeometry")}constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},cM=new yd,Ks=class{static{h(this,"FullScreenQuad")}constructor(t){this._mesh=new Ht(cM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ia=class extends ni{static{h(this,"ShaderPass")}constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ps.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ks(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hl=class extends ni{static{h(this,"MaskPass")}constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ru=class extends ni{static{h(this,"ClearMaskPass")}constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var au=class{static{h(this,"EffectComposer")}constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ia(Pa),this.copyPass.material.blending=hi,this.timer=new No}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hl!==void 0&&(a instanceof hl?n=!0:a instanceof ru&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ou=class extends ni{static{h(this,"RenderPass")}constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new at}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Nm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var La=class i extends ni{static{h(this,"UnrealBloomPass")}constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new at(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,a,{type:Mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new nn(r,a,{type:Mn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new nn(r,a,{type:Mn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Nm;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ps.clone(Pa.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,premultipliedAlpha:!0,blending:An,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new at,this._oldClearAlpha=1,this._basic=new Ze,this._fsQuad=new Ks(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}};La.BlurDirectionX=new nt(1,0);La.BlurDirectionY=new nt(0,1);var ul={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lu=class extends ni{static{h(this,"OutputPass")}constructor(){super(),this.isOutputPass=!0,this.uniforms=ps.clone(ul.uniforms),this.material=new da({name:ul.name,uniforms:this.uniforms,vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader}),this._fsQuad=new Ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},_e.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ct=h(i=>document.querySelector(i),"$"),fn=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),We=h((i,t,e)=>i+(t-i)*e,"lerp"),Yt=Math.random,Fm=h(i=>i[Math.floor(Yt()*i.length)],"pick"),Qs=h(i=>i*i*(3-2*i),"sm"),hM=[["hero","Hero"],["armor","Armor"],["helm","Helmets"],["sword","Swords"],["shield","Shields"],["cape","Capes"],["ring","Rings"]],qm={},Ym="cinderhold.duel1",K={armor:4,helm:4,sword:4,shield:9,cape:5,ring:0,hints:1,snd:1,gore:1,seen:0,wins:0,best:0};try{K={...K,...JSON.parse(localStorage.getItem(Ym)||"{}")}}catch{}Rm(K);var Ci=h(()=>{try{localStorage.setItem(Ym,JSON.stringify(K))}catch{}},"save"),Nn=new Gh({canvas:Ct("#gl"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!navigator.webdriver});Nn.toneMapping=Sr;Nn.toneMappingExposure=1.16;Nn.shadowMap.enabled=!0;Nn.shadowMap.type=br;var Cn=new mr,Sn=new wn(50,1,.08,90);Cn.fog=new ho("#34403f",.045);Cn.background=new at("#34403f");var Zm=new nn(4,4,{type:Mn,samples:4}),Dr=new au(Nn,Zm);Dr.addPass(new ou(Cn,Sn));var Nd=new La(new nt(128,128),.3,.55,1.15);Dr.addPass(Nd);Dr.addPass(new lu);var dl=new Ia({uniforms:{tDiffuse:{value:null},t:{value:0},f:{value:0},h:{value:0},z:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,f,h,z;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 q=u-.5;vec3 c=texture2D(tDiffuse,u).rgb;if(z>.004){for(int i=1;i<5;i++)c+=texture2D(tDiffuse,u-q*z*float(i)*.06).rgb;c/=5.;}float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.88-h*.45);c=mix(c*vec3(.93,1.,1.04),c*vec3(1.06,1.,.92),smoothstep(.1,.7,l));c=(c-.5)*1.09+.5;float v=dot(q,q);c*=1.-v*1.05;c=mix(c,vec3(.30,.02,.0),h*smoothstep(.12,.5,v)*.8);c+=(n(u*917.+t)-.5)*.035;gl_FragColor=vec4(c+f,1.);}"});Dr.addPass(dl);var Vn=1,Gn=1,vs=Math.min(devicePixelRatio||1,2),Un=!0,Cd=!0;function gu(){Vn=innerWidth||1,Gn=innerHeight||1,Un=Gn>Vn*.95,Nn.setPixelRatio(vs),Nn.setSize(Vn,Gn,!1),Dr.setPixelRatio(vs),Dr.setSize(Vn,Gn),Nd.setSize(Vn*vs*.5,Gn*vs*.5),Sn.aspect=Vn/Gn}h(gu,"size");addEventListener("resize",gu);var mi=new Mr("#ffe0bf",3.3);mi.position.set(2.8,5,-2.6);mi.target.position.set(0,.9,1);mi.castShadow=!0;mi.shadow.mapSize.set(1024,1024);Object.assign(mi.shadow.camera,{left:-3,right:3,top:3,bottom:-2.4,near:.5,far:13});mi.shadow.bias=-.0012;mi.shadow.normalBias=.03;mi.shadow.radius=3;var Fd=new Mr("#bfe0e6",3);Fd.position.set(-3.2,3,5);var Bd=new Mr("#ffc48a",1.9);Bd.position.set(3.6,2.4,5);var $m=new Do("#9fb2b4","#33281f",.95);Cn.add(mi,mi.target,Fd,Bd,$m);var Ua,ue,_t,W,un,Md,bd,js=new He;js.matrixAutoUpdate=!1;Cn.add(js);var Ur=null,rr=!1,pl=!0,Rd=!1,Od=!1,xu=0,Bm=0,Om=null,Ir=new Map,Sd={},Da=h(i=>fetch("d/"+i+".json").then(t=>{if(!t.ok)throw Error(i);return t.json()}),"J"),uM=h(i=>Sd[i]||(Sd[i]=Da(i).catch(t=>{throw delete Sd[i],t})),"pk");async function fM(i,t){let e=i+t;if(!Ir.has(e)){let n=(async()=>{let r=i==="armor"?await Da("fa"+t):(await uM(i+"_"+(t/10|0)))[t%10];return{j:r,g:await Xh(r)}})();Ir.set(e,n),n.catch(()=>Ir.delete(e));let s=[...Ir.keys()].filter(r=>r.startsWith("armor")&&r!=="armor19");if(s.length>4)for(let r of s.slice(0,-3))Ir.get(r).then(a=>a.g.dispose()),Ir.delete(r)}return Ir.get(e)}h(fM,"asset");var dM=_n.lf+1,pM=_n.rf+1,_u=class extends $h{static{h(this,"Fighter")}constructor(t,e,n,s){super(JSON.parse(JSON.stringify(t)),e),this.set=n,this.p=new Float32Array(zn),this.fr=new Float32Array(zn),this.sm=new Float32Array(zn),this.on={},this.mats=[],Jh(n.guard,0,this.p),this.root.rotation.y=s,Cn.add(this.root),this.hist=[],this.play("guard",{fade:0})}play(t,e={}){if(!this.set[t])throw Error(t);this.c=this.set[t],this.n=t,this.t=e.at||0,this.fd=e.fade??.1,this.sp=e.speed||1,this.warp=e.warp||0,this.then=e.then||null,this.tr=0,Jh(this.c,this.t,this.sm);let n=zn-1,s=this.pd||.016;this.ft=0,this.off||(this.off=new Float32Array(zn),this.vel=new Float32Array(zn),this.pp=new Float32Array(zn));for(let a=0;a<zn;a++)this.off[a]=this.p[a]-this.sm[a],this.vel[a]=this.ran>1&&this.fd?fn((this.p[a]-this.pp[a])/s,-700,700)*.8:0;let r=this.off[n];Math.abs(r)>180&&(this.off[n]=r-360*Math.sign(r)),this.vel[n]=0}anim(t){if(t<=0)return;let e=this.c,n=t*this.sp;if(this.warp&&this.t<e.wind?(n=t*e.wind/this.warp,this.t=this.t+n>e.wind?e.wind+(this.t+n-e.wind)*this.warp/e.wind:this.t+n):this.t+=n,this.t>=e.len){if(e.loop)this.t%=e.len;else if(!e.hold){let a=this.then;this.play("guard",{fade:.26}),a&&a()}}this.ft+=t,this.pp.set(this.p),this.pd=t,this.ran=(this.ran||0)+1,Jh(this.c,Math.min(this.t,this.c.len),this.sm);let s=this.fd?5.6/this.fd:0,r=s?Math.exp(-s*this.ft):0;for(let a=0;a<zn;a++)this.p[a]=this.sm[a]+(r>1e-4?r*(this.off[a]+(this.vel[a]+s*this.off[a])*this.ft):0);this.maim&&this.lame(),this.springs(t),this.solve(this.p),this.g.rotation.y=this.p[zn-1]*Math.PI/180,this.root.updateMatrixWorld(!0);for(let a of[dM,pM]){let o=this.p[a];o>.118?this["u"+a]=1:this["u"+a]&&o<.095&&(this["u"+a]=0,this.foot&&this.foot())}}toHit(){let t=this.c;return this.t<t.wind&&this.warp?(t.wind-this.t)/t.wind*this.warp+(t.hit-t.wind):t.hit-this.t}lame(){let t=this.p,e=_n;if(t[e.two]=0,t[e.che+2]+=4,this.c.own&&this.ft>.1)return;let n=this.c.own?this.ft*10:1,s=e.rh,r=[.47-(t[s]+.24)*.18,1.12+(t[s+1]-1.06)*.28,.04-(t[s+2]-.3)*.75],a=[.7,-.35,-.55],o=[1,0,.3];for(let l=0;l<3;l++)t[e.lh+l]=We(r[l],t[e.lh+l],this.c.own?n:0),t[e.lp+l]=a[l],t[e.n+l]=o[l]}at(t,e=0){let n=D();return this.b[t].getWorldPosition(n),n.y+=e,n}blade(t){let e=D(0,.078+t*this.len,0);return this.sword.localToWorld(e)}skin(t,e,n){let s=new po(t,e);return s.frustumCulled=!1,s.castShadow=!!n,s.receiveShadow=!0,this.g.add(s),s.bind(this.skel,new Ot),s}async wear(t,e,n){let s=this.on["_"+t]=(this.on["_"+t]||0)+1,r=await fM(t,e);if(s!==this.on["_"+t])return;let a=n?{...r.j,...n(r.j)}:r.j,o=Er(a),l;a.sk?l=this.skin(r.g,o,t==="helm"):(l=new Ht(t==="sword"&&!r.g.userData.fat?(r.g.userData.fat=1,Mm(r.g)):r.g,o),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,(t==="sword"?this.sword:this.shield).add(l)),this.on[t]&&(this.on[t].removeFromParent(),this.on[t].material.dispose()),this.on[t]=l,l.userData.j=a,t==="sword"&&(r.g.computeBoundingBox(),this.len=r.g.boundingBox.max.y-.078),t==="shield"&&this.mountShield(a)}},vu=class{static{h(this,"Trail")}constructor(t){this.N=44;let e=this.N,n=new he;this.P=new Float32Array(e*6),this.C=new Float32Array(e*6),n.setAttribute("position",new ne(this.P,3)),n.setAttribute("color",new ne(this.C,3));let s=[];for(let r=0;r<e-1;r++)s.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);n.setIndex(s),this.m=new Ht(n,new Ze({vertexColors:!0,blending:An,side:Ie,transparent:!0,depthWrite:!1})),this.m.frustumCulled=!1,Cn.add(this.m),this.h=[],this.col=new at(t),this.k=0}step(t,e,n){let s=t.blade(0),r=t.blade(1).sub(s),a=r.length();r.normalize(),this.k=We(this.k,e?1:0,1-Math.exp(-n*(e?45:16)));let o=this.h[0],l=h((u,f,d)=>this.h.unshift([u.clone().addScaledVector(f,a*.35),u.clone(),u.clone().addScaledVector(f,a),d,f.clone()]),"put");if(o){let u=o[4].angleTo(r),f=Math.min(14,Math.ceil(u/.1)),d=D().crossVectors(o[4],r);if(d.lengthSq()>1e-8){d.normalize();for(let p=1;p<f;p++){let x=p/f;l(o[1].clone().lerp(s,x),o[4].clone().applyAxisAngle(d,u*x),this.k)}}}for(l(s,r,this.k),this.acc=(this.acc||0)+n;this.acc>1/60;)this.acc-=1/60,this.h.length>3&&!e&&(this.h.length=Math.max(2,this.h.length-3));this.h.length=Math.min(this.h.length,this.N);let c=this.col;for(let u=0;u<this.N;u++){let f=this.h[Math.min(u,this.h.length-1)],d=u>=this.h.length?0:f[3]*Math.pow(1-u/this.N,1.6)*.62;f[0].toArray(this.P,u*6),f[2].toArray(this.P,u*6+3),this.C.set([0,0,0,c.r*d,c.g*d,c.b*d],u*6)}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.color.needsUpdate=!0}},Jm,er,yl=320,xl=new he,Km=new Float32Array(yl*6),fu=new Float32Array(yl*6),Qm=[...Array(yl)].map(()=>({l:0,p:D(),v:D(),c:new at,m:1}));xl.setAttribute("position",new ne(Km,3));xl.setAttribute("color",new ne(fu,3));var jm=new xo(xl,new ha({vertexColors:!0,blending:An,transparent:!0,depthWrite:!1}));jm.frustumCulled=!1;Cn.add(jm);var zm=0;function Ei(i,t,e,n,s,r=9){let a=new at(e);for(let o=0;o<t;o++){let l=Qm[zm=(zm+1)%yl];l.l=l.m=.22+Yt()*.5,l.g=r,l.p.copy(i),l.v.set(Yt()-.5,Yt()-.3,Yt()-.5).normalize().multiplyScalar(n*(.25+Yt())),s&&l.v.addScaledVector(s,n*(.4+Yt()*.8)),l.c.copy(a).multiplyScalar(1.5+Yt()*2.5)}}h(Ei,"sparks");function mM(i){for(let t=0;t<yl;t++){let e=Qm[t],n=t*6;if(e.l>0){e.l-=i,e.v.y-=e.g*i,e.p.addScaledVector(e.v,i),e.p.y<.015&&(e.p.y=.015,e.v.y*=-.35,e.v.x*=.6,e.v.z*=.6);let s=Math.max(0,e.l/e.m);Km.set([e.p.x,e.p.y,e.p.z,e.p.x-e.v.x*.028,e.p.y-e.v.y*.028,e.p.z-e.v.z*.028],n),fu.set([e.c.r*s,e.c.g*s,e.c.b*s,e.c.r*s*.1,e.c.g*s*.06,e.c.b*s*.04],n)}else fu[n]&&fu.fill(0,n,n+6)}xl.attributes.position.needsUpdate=xl.attributes.color.needsUpdate=!0}h(mM,"stepSparks");var Pd=[];function Ki(i,t,e,n=.14){let s=Pd.find(r=>r.l<=0);s||(s={s:new li(new $n({map:ei,blending:An,depthWrite:!1,depthTest:!1,transparent:!0}))},Cn.add(s.s),Pd.push(s)),s.s.position.copy(i),s.s.material.color.set(e),s.l=s.m=n,s.z=t,s.s.visible=!0}h(Ki,"flash");var Id=h((i,t,e)=>{for(let n=0;n<t;n++)un.puff(i.clone().add(D((Yt()-.5)*.2,(Yt()-.5)*.2,(Yt()-.5)*.2)),D((Yt()-.5)*1.4,.3+Yt()*1.3,(Yt()-.5)*1.4).add(e||D()),Yt()<.5?"#ff7a30":"#ffb468",.028+.035*Yt(),.5+Yt()*.6,1.2,1.5)},"ash"),$i=2.12,Lt="load",A=null,De=0,Ji=0,du=0,tg=1,Ke=0,tr=D(),cu=0,nr=0,Ml=!1,Qi=h(i=>{try{navigator.vibrate&&K.snd&&navigator.vibrate(i)}catch{}},"buzz"),gM=[[["L"],["R"],["D"],["L","R"],["kick"],["U","D"],["L","R","D"]],[["L","R","L"],["R","U","R"],["L","lunge"],["U","spin"],["R","kick","L"],["lunge","L","R"]],[["L","R","L","R"],["lunge","R","lunge"],["spin","L","R"],["D","U","D"],["R","lunge","spin"],["U","D","lunge"],["kick","D","L"]]],xM=[[1.12,.86],[1,.76],[.9,.68]],Na=.42,_M=.54,vM=.15,eg=[6,6,5],yu=[2,2,1],yM=[1.75,1.6,1.5],zd={L:"L",R:"R",D:"U",U:"D"},ng={L:"parried",R:"recR",D:"recD",U:"recU"};var MM=[{s:"LRL",n:"Crosswind",m:1.8},{s:"RLR",n:"Riptide",m:1.8},{s:"UDU",n:"Hammerfall",m:2.1},{s:"LRD",n:"Guillotine",m:2.4},{s:"RLU",n:"Skybreaker",m:2.4},{s:"LRUD",n:"Requiem",m:3.4}],Fn=h((i,t="",e=900)=>{let n=Ct("#msg");n.textContent=i,n.className="on "+t,clearTimeout(Fn.t),Fn.t=setTimeout(()=>n.className="",e)},"msg"),ii=h(i=>{let t=Ct("#hint");i&&t.textContent!==i&&(t.textContent=i),t.classList.toggle("on",!!i)},"hint"),ig=h(i=>{let t=i.clone().project(Sn);return[(t.x*.5+.5)*Vn,(-t.y*.5+.5)*Gn]},"proj");function ys(i,t,e=""){let[n,s]=ig(i),r=document.createElement("b");r.className="num "+e,r.textContent=t,r.style.left=fn(n+(Yt()-.5)*60,44,Vn-44)+"px",r.style.top=fn(s-20-Yt()*36,70,Gn-200)+"px",Ct("#nums").append(r),setTimeout(()=>r.remove(),900)}h(ys,"num");function sg(i){let t=eu(K),e=xd(K,K.deep);e.hp=Math.round(e.hp*(Qe.hp||1)),A={H:t,F:e,hmax:t.hp,gmax:t.sh,bmax:e.hp,hp:t.hp,g:t.sh,mg:.35,bhp:e.hp,ph:0,poise:0,st:"intro",t:0,q:[],at:null,dodge:-9,block:!1,lock:0,par:null,seq:"",seqT:0,next:null,busy:0,blk:0,oh:0,def:0,push:0,parry:0,perf:0,hits:0,took:0,time:0,last:null},e.speed*=Qe.sp,e.dmg*=Qe.dm,Ct("#top b").textContent=Qe.n+", "+(Qe.t||Ur?.title||"The Hollow Crown").replace(/^The /,"the "),Ct("#lvb").textContent="Level "+e.lv,_t.root.position.set(0,0,0),W.root.position.set(0,0,$i);for(let n of[_t,W])n.add.forEach(s=>s.set(0,0,0)),n.av.forEach(s=>s.set(0,0,0));i||(_t.play("guard",{fade:0}),W.play("guard",{fade:0})),bl(!1),Ua.heat=0,za=0,Vd(),Ss()}h(sg,"reset");var za=0,Ms=!1,kd=[],dn=null,Mu=h(i=>{kd=i,dn=null,rg(),Ct("#hud").classList.add("cine")},"play3");function rg(){let i=kd.shift();if(!i){dn=null,Lt==="fight"&&Ct("#hud").classList.remove("cine");return}dn={d:i[0],k:i[1],f:i[2],c:i[3],l:i[4],on:i[5],t:0,new:1},i[5]&&i[5]()}h(rg,"nextShot");var me,ie=null,Fa=0,bs="";var bM=h(async()=>{let i=W,t=["lfa","lha",...[1,2,3,4,5].flatMap(r=>[1,2,3].map(a=>`lf${r}${a}`))],e=i.l,n=await Um();ie={arm:Ra(i.on.armor.geometry,e,t),armFull:i.on.armor.geometry,helmG:i.on.helm.geometry,px:Ra(i.prox.geometry,e,t),pxFull:i.prox.geometry},ie.pxHead=Ra(i.prox.geometry,e,["head"]),ie.face=i.skin(n.g,n.m,!0),ie.faceHead=Ra(n.g,e,["head"]),ie.face.visible=!1,ie.st=cl(.05,3);let s=i.L.larm.df;ie.st.position.copy(s).multiplyScalar(.03),ie.st.quaternion.setFromUnitVectors(D(0,1,0),s),i.b.lfa.add(ie.st),ie.nk=cl(.058,5,.2),ie.nk.position.set(0,.045,.002),i.b.neck.add(ie.nk),ie.st.visible=ie.nk.visible=!1},"prep");function Vd(){ie&&(me.reset(),kd=[],dn=null,W.maim=0,W.on.armor.geometry=ie.armFull,W.on.helm.visible=!0,W.prox.geometry=ie.pxFull,ie.face.visible=ie.st.visible=ie.nk.visible=!1,ie.face.geometry=ie.faceFull||(ie.faceFull=ie.face.geometry),Ha(),ir=pi=ka=0,bs="",Fa=0)}h(Vd,"whole");var _s=h(()=>W.b.lfa.localToWorld(W.L.larm.df.clone().multiplyScalar(.05)),"elbow"),ml=h(()=>W.L.larm.df.clone().transformDirection(W.b.lfa.matrixWorld),"outw");function pu(i){if(W.maim)return;let t=W.on.armor,e=_s(),n=ml(),s=Er(t.userData.j);s.userData.u.uC.value[7].set("#050308"),s.userData.u.uBl.value=K.gore?.5:0;let r=su(t,ie.arm.cut,e,s),a=cl(.047,9);if(a.quaternion.setFromUnitVectors(D(0,1,0),n.clone().negate()),a.scale.setScalar(1.22),r.add(a),W.maim=1,W.on.armor.geometry=ie.arm.keep,W.prox.geometry=ie.px.keep,ie.st.visible=!0,me.chunk(r,e,i?D(-.6,1,0):D(-1.5,3.1,-.9),i?D(2,1,3):D(-5,3,9),{r:.075,axis:n,bleed:1,snd:"fall",cut:n.clone().multiplyScalar(-.02)}),me.emit(()=>W.b.lfa.localToWorld(W.L.larm.df.clone().multiplyScalar(.06)),330,i?1.2:3.4,2.7,()=>ml().add(D(0,.25,-.1))),!i){let o=me.chunks[me.chunks.length-1],l=h(()=>o.o.localToWorld(o.cut.clone()),"cu");me.sinew(_s,l,.045,12),me.spray(e,150,D(-.4,.5,-.35),2.6,1.2),me.spray(e,14,D(-.4,.8,-.2),2,3.2),me.emit(_s,900,.5,2.4,()=>ml().add(D(0,.5,-.1))),Mu([[2.3,.085,30,u=>e.clone().add(D(-.5+.12*u,.2-.08*u,-1.12+.16*u)),h(()=>_s().lerp(l(),.45),"mid")],[1.5,.26,36,u=>o.o.position.clone().add(D(-.62,.26,-1)),()=>o.o.position],[1.7,.55,36,u=>_s().add(D(-.42+.1*u,-.02,-1.12)),()=>_s().lerp(W.at("head",.02),.4)]]),ir=Math.max(ir,.42),pi+=.12}}h(pu,"loseArm");function Ld(i){if(!W.on.helm.visible)return;let t=W.on.helm,e=W.at("head",.09),n=Er(t.userData.j),s=su(t,t.geometry,e,n);if(t.visible=!1,ie.face.visible=!0,me.chunk(s,e,i?D(.9,1.2,.4):D(1.9,3.4,.5),i?D(1,2,3):D(3,4,-11),{r:.13,bleed:0,snd:"helm"}),!i){let r=me.chunks[me.chunks.length-1],a=h(()=>W.at("head",.08),"hd");me.spray(e.clone().add(D(0,.02,-.1)),70,D(.7,.5,-.3),2.4,.9),me.emit(()=>a().add(D(0,.02,-.12)),300,.5,1.4,()=>D(.6,.4,-.4)),Mu([[1.9,.09,30,o=>e.clone().add(D(-.62+.16*o,.02,-1.1)),()=>a().lerp(r.o.position,Math.max(.12,.45-dn.t*.2))],[1.5,.3,38,o=>r.o.position.clone().add(D(-.6,.14,-.95)),()=>r.o.position]])}}h(Ld,"loseHelm");function ag(){let i=W.at("head",.06);ie.face.updateMatrixWorld(!0);let t=su(ie.face,ie.faceHead.cut,i,ie.face.material),e=cl(.056,13,.2);e.position.set(0,-.085,0),e.rotation.x=Math.PI,e.scale.setScalar(1.2),t.add(e),ie.face.geometry=ie.faceHead.keep,W.prox.geometry=ie.pxHead.keep,ie.nk.visible=!0,me.chunk(t,i,D(.85,1.75,-.5),D(-2.5,2,-5),{r:.115,bleed:1,snd:"step",cut:D(0,-.09,0)});let n=me.chunks[me.chunks.length-1],s=h(()=>W.b.neck.localToWorld(D(0,.055,.002)),"nk"),r=h(()=>n.o.localToWorld(n.cut.clone()),"cu");me.sinew(s,r,.06,14),me.spray(s(),150,D(.6,.4,-.15),2.6,1.2),me.spray(s(),14,D(.5,.8,0),1.8,3.2),me.emit(s,900,.5,2.4,()=>D(.25,1,-.1)),Mu([[2.7,.075,30,a=>s().add(D(-.86+.18*a,.16-.06*a,-.84)),()=>s().lerp(r(),.5).add(D(0,.03,0))],[1.7,.26,36,a=>n.o.position.clone().add(D(-.66,.05,-.8)),()=>n.o.position],[1.9,.9,50,a=>D(-1.9,.95,.15),()=>D(.05,.55,$i-.25)],[2.2,1,30,a=>n.o.position.clone().add(D(.98-.12*a,.2,.36)),()=>n.o.position.clone().add(D(0,.02,0))]]),me.emit(()=>W.b.neck.localToWorld(D(0,.07,0)),320,2.6,3,()=>D(0,1,.1).transformDirection(W.b.neck.matrixWorld)),Ft.play("sever",1,.95)}h(ag,"loseHead");var ir=0,pi=0,ka=0;function Ha(){let i=K.gore?1:0,t=h((e,n,s)=>{let r=e.on[n];r&&(r.material.userData.u.uBl.value=s*i)},"u");t(W,"armor",Math.min(.8,ir)),t(W,"helm",Math.min(.6,ir*.8)),t(W,"sword",Math.min(.7,(A?A.took:0)*.09)),t(_t,"armor",Math.min(.55,pi*.8)),t(_t,"helm",Math.min(.45,pi*.5)),t(_t,"sword",Math.min(.85,ka)),t(_t,"shield",Math.min(.4,pi*.5))}h(Ha,"soak");var SM=h((i,t,e,n)=>{K.gore&&(me.spray(i,t,e.clone().normalize(),n?4.4:3.1,n?1.15:.85),ir=Math.min(.8,ir+(n?.035:.014)),ka=Math.min(.85,ka+.045),pi=Math.min(.7,pi+.008),Ha(),Ft.play("gore",n?.8:.5))},"bleed"),Dd={"The Hollow Crown":{n:"Oblivion",g:[19,19,19,19],glow:"#8a5cff",trail:"#b9a8e8",sp:1,dm:1},"Keeper of the Span":{n:"Vharun",g:[15,15,15,15],glow:"#ff7a24",trail:"#ffc08a",sp:1.05,dm:1,pat:[[["lunge"],["L","lunge"]],[["lunge","lunge"],["spin","R"]],[["lunge","spin","lunge"]]]},"Warden of the Bones":{n:"Mordeth",g:[12,12,13,12],glow:"#6fe8c0",trail:"#b8f0dc",sp:.93,dm:1.18,size:1.09,pat:[[["D","D"],["kick","D"]],[["U","D","kick"],["D","U","D"]],[["kick","D","D"],["D","spin"]]]},"The Unhallowed":{n:"Sereth",g:[17,17,18,17],glow:"#ff2a54",trail:"#ff9ab0",sp:1.1,dm:.92,size:.95,pat:[[["L","R","L"]],[["R","L","R","L"],["L","R","U"]],[["L","R","L","R","D"],["R","L","U","D"]]]}},wM={"The Hollow Crown":[16,16,16,16],"Keeper of the Span":[13,13,14,13],"Warden of the Bones":[10,10,10,10],"The Unhallowed":[18,18,17,18]},TM={n:"Ashkar",t:"The Cinder King",g:[29,29,29,29],glow:"#ffb020",trail:"#ffe0a0",sp:1.12,dm:1.2,size:1.1,hp:1.6,king:1,pat:[[["L","lunge"],["R","spin"]],[["L","R","lunge","spin"],["kick","D","U"]],[["L","R","L","R","lunge"],["spin","D","U","D"]]]};function AM(i){let t=Dd[i.title]||Dd["The Hollow Crown"];return K.deep%8===7?TM:Math.floor(K.deep/4)%2===1?{...t,g:wM[i.title]||t.g,t:(i.title||"")+", Risen"}:t}h(AM,"whoFor");var Qe=Dd["The Hollow Crown"],mu=null,Ba=h(i=>t=>({c:["#54525a","#a08a60","#241c1a","#241412","#48474d","#6a5846","#000000",i],rust:.1,grime:.45}),"dark");async function EM(i){let t=i.g.join();if(mu!==t&&(mu=t,await Promise.all([W.wear("armor",i.g[0],Ba(i.glow)),W.wear("helm",i.g[1],Ba(i.glow)),W.wear("sword",i.g[2],Ba(i.glow))]),mu===t)){if(W.cape.set(i.g[3]),ie){let e=["lfa","lha",...[1,2,3,4,5].flatMap(n=>[1,2,3].map(s=>`lf${n}${s}`))];ie.armFull=W.on.armor.geometry,ie.arm=Ra(ie.armFull,W.l,e),ie.helmG=W.on.helm.geometry}bl(Ms),sr(0)}}h(EM,"rearm");function bl(i){Ms=i;let t=i?"#ff5a18":Qe.glow;for(let e of["armor","helm","sword"])W.on[e]?.material.userData.u.uC.value[7].set(t).multiplyScalar(i?3.4:2.2);er.col.set(i?"#ff7a30":Qe.trail)}h(bl,"ignite");function Ss(){if(!A)return;Ct("#hp i").style.width=fn(A.hp/A.hmax*100,0,100)+"%",Ct("#gd i").style.width=fn(A.g/A.gmax*100,0,100)+"%",Ct("#bhp i").style.width=Ct("#bhp u").style.width=fn(A.bhp/A.bmax*100,0,100)+"%",Ct("#bpo i").style.width=fn(A.poise/8*100,0,100)+"%";let i=Ct("#bPot");i.dataset.n=K.pot,i.classList.toggle("off",!K.pot);let t=Ct("#bMag");t.style.setProperty("--k",A.mg),t.classList.toggle("rdy",A.mg>=1)}h(Ss,"hud");function bu(i){for(let t of["hud","menu","end"])Ct("#"+t).hidden=t!==i}h(bu,"show");function Su(i){Ur=i,Vd(),W.root.position.set(0,0,$i),W.add.forEach(e=>e.set(0,0,0)),W.av.forEach(e=>e.set(0,0,0)),bl(!1),W.play("kneel",{fade:0,at:Xi.kneel.len}),Sl(),W.anim(1/60),W.root.updateMatrixWorld(!0),W.cape.reset(),Qe=AM(i);let t=1.22*(Qe.size||1);W.root.scale.setScalar(t),W.s=t,W.cape&&(W.cape.k=t),Ct("#name h2").textContent=Qe.n,Ct("#name p").textContent=Qe.t||i.title||"The Hollow Crown",W.on.armor&&(W.ready=EM(Qe))}h(Su,"wait");function Sl(){Ur&&(ue.frame(Ur,js.matrix),js.matrixWorldNeedsUpdate=!0,js.updateMatrixWorld(!0))}h(Sl,"placeStage");function Gd(){ue.u>=ue.cur.len-.01&&(ue.leg++,ue.u=Math.max(0,_t.root.position.z),ue.ensure()),_t.root.position.set(0,0,0),ue.place(),Sl(),Lt="walk",De=0,rr=!1,A=null,bu("hud"),Ct("#hud").classList.add("cine"),ii(""),Fn("","",1),_t.play("walk",{fade:.45,speed:.01}),OM(ue.cur),pl=Ur===ue.cur,Rd=!1,me.em=[];for(let i of me.sn)i.o.removeFromParent();me.sn=[],Ft.drone(0)}h(Gd,"walk");function CM(){let i=ue.cur;ue.u=i.len,ue.place(),Sl(),Ci(),sg(!0),Lt="intro",De=.5,_t.play("guard",{fade:.5}),W.n==="kneel"&&W.play("rise",{fade:.2}),Ct("#hud").classList.add("cine"),Ct("#name").className="",Ft.drone(4)}h(CM,"arrive");function og(){Ci(),bu("hud");let i=ue.cur;Ur!==i&&Su(i),ue.u=i.len,ue.place(),Sl(),rr=!1,sg(),Lt="intro",De=0,Ct("#hud").classList.add("cine"),Fn("","",1),Ct("#name").className="",Ft.drone(4)}h(og,"start");function Hd(){Lt==="intro"&&(Lt="fight",De=0,Ct("#hud").classList.remove("cine"),Ct("#name").className="",W.n==="roar"||W.play("guard",{fade:.3}),A.st="idle",A.t=.9,RM=.35,A.t=1.1,K.seen||ii("A slash of light shows which way to swipe."))}h(Hd,"begin");var RM=0;function km(i){let t=gM[A.ph].concat(Qe.pat?.[A.ph]||[],Qe.pat?.[A.ph]||[]),e;do e=Fm(t);while(e===A.last&&t.length>1);A.last=e,A.q=[...e],A.first=1,A.rip=i,A.blk=0,A.fl=0,!K.seen&&A.parry<2&&(A.q=[Fm(["L","R"])]),Wd()}h(km,"combo");function Wd(){if(!A.q.length)return;let i=A.q.shift(),t=Xi[i],e=xM[A.ph][A.first&&!A.rip?0:1]*(t.red?1.15:1)*(K.seen?1:1.2)/A.F.speed;A.first=A.rip=0,A.at=i,A.red=!!t.red,A.par=null,A.st="wind",A.fired=A.gl=A.ex=0,A.wt=e+(t.hit-t.wind),W.play(i,{warp:e,fade:.24}),WM(i,t.red),Ft.wind(t.red),Ft.armor(),sr(t.red)}h(Wd,"attack");function hu(i){if(Ga(),sr(0),Ss(),A.poise>=8)return IM();if(A.q.length){A.st="rec",A.t=i?.3:.16,A.red&&(A.t=Math.max(.12,Xi[A.at].len-W.t-.55));return}if(!A.def){A.st="idle",A.t=[.75,.5,.35][A.ph],A.settle=1;return}let t=A.def,e=t==="dodge"?A.at==="slam"||A.at==="D"?"stuck":"over":"re"+(ng[A.at]?A.at:"D");Xd(e,yM[A.ph]+(t==="perf"?.45:t==="parry"?.1:t==="dodge"?.15:-.45),t==="dodge"?.14:.05)}h(hu,"after");function Xd(i,t,e=.08){A.st="open",A.t=t,A.oh=0,A.blk=0,W.play(i,{fade:e}),K.seen||ii("Off balance! Swipe to strike!")}h(Xd,"openUp");function PM(){ii(""),A.st="idle",A.t=.8-A.ph*.1,A.blk=yu[A.ph]-1,A.settle=0,W.play("regain",{fade:.12}),Ft.effort(.45),Ft.armor(.35),A.parry>=3&&!K.seen&&(K.seen=1,Ci())}h(PM,"regain");function IM(i="Guard broken"){A.poise=0,A.q=[],A.st="broken",A.t=3.6,Ga(),sr(0),W.play("broken",{fade:.06}),Ft.brk(),Fn(i,"good",1200),Va(.5,.3),Ke=.5,nr=1,Ki(W.at("chest"),3.4,"#ffd9a0",.3),Ss()}h(IM,"breakB");var Vm=new at;function sr(i){Vm.set(i?"#ff2008":Ms?"#ff5a18":Qe.glow),W.on.sword?.material.userData.u.uC.value[7].copy(Vm).multiplyScalar(i?6:Ms?3.4:2.2),er.col.set(i?"#ff4020":Ms?"#ff7a30":Qe.trail),Ct("#hud").classList.toggle("dng",!!i)}h(sr,"edge");var Va=h((i,t)=>{du=i,tg=t},"slow"),LM=h(()=>W.blade(.45).lerp(_t.blade(.6),.5),"mid");function DM(){let i=Xi[A.at],t=(i.red?A.at==="slam"?21:18:11+A.ph*1.25)*A.F.dmg,e=W.blade(.8).sub(er.h[3]?.[2]||W.blade(.8)).normalize();if(A.fired=1,A.def=0,De-A.dodge<.5&&De-A.dodge>=.03)return A.def="dodge",A.poise+=.8,A.mg=Math.min(1,A.mg+.04),ys(_t.at("head",.2),"Dodged","soft"),De-A.dodge<.2&&(Va(.28,.35),A.poise+=.6),hu();if(A.par&&!i.red){let r=A.par.perf,a=LM();A.def=r?"perf":"parry",Hm(1),A.parry++,r&&A.perf++,A.poise+=r?2.3:1.35,A.mg=Math.min(1,A.mg+(r?.12:.07)),Ei(a,r?80:46,r?"#ffe3a0":"#ffb066",r?8:6),Ki(a,r?2.2:1.3,r?"#fff0c8":"#ffb27a",.13),un.flashAt(a,{a:"#ffc080"},r?34:20),Ft.clash(r),Ji=r?.1:.055,Ke=r?.42:.28,nr=r?.7:.35,Qi(r?[18,20,22]:16),ys(a,r?"Perfect":"Parry",r?"crit":"");let o={L:1,R:-1,D:0,U:0}[A.at];return _t.knock(-60,o*70,o*-40,r?.5:1),tr.set(-o*.05,.02,-.03),W.play(ng[A.at],{fade:.05}),r&&Va(.22,.4),hu(1)}if(A.block&&A.g>0&&!i.red){A.def="block",A.g-=24*A.F.dmg,A.hp-=t*.08,A.poise+=.45,_t.play("blockHit",{fade:.03,then:h(()=>A.block&&_t.play("block",{fade:.05}),"then")});let r=_t.shield.getWorldPosition(D()).add(D(0,0,.14));return Ei(r,36,"#ffcf9a",5,D(0,.2,-.3)),Ki(r,1.2,"#ffc890"),Ft.block(),Ji=.05,Ke=.36,Qi(18),tr.set(0,-.03,-.07),A.busy=.22,A.g<=0&&(A.def=0,A.g=0,A.block=!1,_t.play("hurt",{fade:.05}),A.busy=.8,Fn("Shield thrown wide","bad"),Ct("#bBlk").classList.remove("dn")),hu()}A.hp-=t,A.took++,A.seq="",A.next=null,A.block=!1,Ct("#bBlk").classList.remove("dn");let n=_t.at("chest");ys(n,"-"+Math.round(t),"bad"),Ft.hurt(),Hm(0),Ei(n,14,"#ffb070",5,e),K.gore&&me.spray(n,20,e.clone().multiplyScalar(.6).add(D(0,.3,.2)),2.8,.8),pi=Math.min(.7,pi+.05),Ha(),Ki(n,1.6,"#ff6a3a"),Ji=.08,Ke=.62,Qi(50);let s={L:1,R:-1}[A.at]||0;if(_t.knock(-180,s*160,s*90),tr.set(-s*.12,0,-.12),Ud=1,_t.play("hurt",{fade:.04,speed:1.15}),A.busy=.46,A.hp<=0)return FM();hu()}h(DM,"impact");var Ud=0;function qd(i){if(!dn){if(Lt==="kneel")return hg();if(Lt==="fight"){if(Ti.start(),A.st==="wind"){if(A.lock>De||A.block||A.par)return;let t=W.toHit();if(A.red){A.lock=De+.3,ys(_t.at("head",.2),"Dodge it","soft");return}if(t<.015)return;let e=i===zd[A.at];e&&t<=_M?(A.par={perf:t<vM},_t.play("p"+i,{fade:.07,speed:fn(.07/Math.max(.03,t),.3,1.6)}),A.busy=.2,Ft.whoosh(1.2)):(_t.play(i,{fade:.07,speed:1.25}),Ft.whoosh(1.05),A.lock=De+.3,A.busy=.34,ys(_t.at("head",.2),e?"Too early":"Wrong way","soft"));return}if(!A.block){if(A.busy>.1){A.busy<.34&&(A.next=i);return}lg(i)}}}}h(qd,"swipe");function lg(i){A.next=null,_t.play(i,{fade:_t.n==="guard"?.08:.11,speed:1.18}),A.busy=.37,A.land=i,Ft.whoosh(1),A.st==="idle"&&W.maim&&i==="L"&&!A.fl?(A.fl=1,A.st="open",A.t=.5,A.oh=eg[A.ph]-2,W.play("gR",{fade:.16})):A.st==="idle"&&W.n!=="roar"&&(A.st="ward",A.t=.62,W.play("g"+i,{fade:.09}),Ft.armor(.25))}h(lg,"cutNow");function UM(i){if(A.land=null,!["idle","rec","ward","open","broken"].includes(A.st))return;let t=A.st==="open"||A.st==="broken",e={L:D(1,.1,.2),R:D(-1,.1,.2),D:D(0,-.8,.2),U:D(0,1,.2)}[i];if(!t){let f=A.st==="ward"?W.blade(.42).lerp(_t.blade(.75),.5):W.at("chest",.05).lerp(_t.blade(.8),.45);Ft.guard(),Ei(f,48,"#ffc890",6,D(0,.2,-.8)),Ki(f,1.2,"#ffcf98",.1),_t.play("bounce",{fade:.04}),_t.knock(-70,0,0),A.busy=.34,A.next=null,Ji=.05,Ke=.3,Qi(14),tr.set(0,.01,-.05),A.seq="",A.push+=.05,ys(f,"Blocked","soft"),A.st==="ward"&&(A.blk++,A.blk>=yu[A.ph]&&(A.t=.16),K.seen||ii("It is blocking. Wait for its swing, then parry!"));return}let n=W.at("chest",.05).lerp(_t.blade(.8),.45);De-A.seqT>1.2&&(A.seq=""),A.seqT=De,A.seq=(A.seq+i).slice(-4);let s=MM.filter(f=>A.seq.endsWith(f.s)).sort((f,d)=>d.s.length-f.s.length)[0],r=Yt()<.1,a=(s?s.m:1)*(r?1.7:1)*(A.st==="broken"?1.4:1),o=A.ph===2&&i==="D";o&&(a*=1.6),s&&(Fn(s.n,"combo",850),A.seq="",Ft.combo()),A.hits++,A.oh++;let l=s||r;if(SM(n,l?46:18,e.clone().add(D(0,.15,-.35)),l),o){let f=W.at("head",.08);me.spray(f,K.gore?16:0,D(0,.3,-1),2.6,.7)}Ji=l?.09:.045,Ke=l?.5:.26,nr=l?.6:.2,Qi(l?28:10),Ft.flesh(l),(l||Yt()<.4)&&Ft.grunt(l?.8:.5),Ei(n,l?34:13,Ms?"#ff9a4a":"#ffd2a0",l?8:5.5,e),K.gore||Id(n,l?34:14,e.clone().multiplyScalar(1.6)),Ki(n,l?1.8:.9,"#ffdcb0",.1),W.play(A.st==="broken"?"k"+i:l?"stum":"h"+i,{fade:.045});let c={L:-1,R:1}[i]||0,u={D:120,U:-140}[i]||-40;W.knock(u,c*120,c*-60,l?1.2:.8),A.push+=l?.16:.07,tr.set(c*.03,i==="D"?-.03:i==="U"?.03:0,.05),A.mg=Math.min(1,A.mg+.022),A.st==="open"&&(A.t=Math.max(A.t,.42),A.oh>=eg[A.ph]&&(A.t=l?.5:.26)),Yd(17*a*A.H.atk*(.92+Yt()*.16),n,l||o?"crit":"")}h(UM,"land");function Yd(i,t,e){if(Lt!=="fight")return;if(A.bhp-=i,ys(t,Math.max(1,Math.round(i)),e),Ss(),A.bhp<=0){A.bhp=0,Ss(),pu(1),Ld(1),Lt="kneel",De=0,Ga(),sr(0),W.play("kneel",{fade:.08}),Ft.brk(),Va(.8,.25),Ke=.5,Fn("Finish it","good",1600),ii("Swipe any way to end it"),_t.play("guard",{fade:.3});return}let n=A.bhp<A.bmax*.34?2:A.bhp<A.bmax*.67?1:0;n>A.ph&&(A.ph=n,A.q=[],A.st="roar",A.t=2.5,A.poise=0,A.shout=0,Ga(),sr(0),ii(""),A.busy=Math.min(A.busy,.3),n===1?(pu(),W.play("maim",{fade:.05}),bs="arm",Fa=0,Ft.play("sever",1),Ft.play("grunt",1,.72,.12),Fn("Arm severed","bad",1700)):(pu(1),Ld(),W.play("bare",{fade:.05}),bs="helm",Fa=9,Ft.play("perfect",.9,.8),Ft.play("sever",.6,1.2),Fn("")),A.t=W.c.len-.15,Ji=0,Ke=.25,nr=.3,Qi([30,40,60]))}h(Yd,"hitB");function _l(i){dn||Lt!=="fight"||A.busy>.16||De-A.dodge<.55||(Ti.start(),A.block&&ws(!1),A.dodge=De,A.busy=.5,A.next=null,A.land=null,_t.play(i<0?"dL":"dR",{fade:.04,speed:1.08}),Ft.whoosh(.8),Ft.armor(.4),Qi(6))}h(_l,"dodge");function ws(i){Lt!=="fight"||!A||i===A.block||i&&(A.g<=4||A.busy>.22)||(A.block=i,Ct("#bBlk").classList.toggle("dn",i),_t.play(i?"block":"guard",{fade:i?.07:.14}),i&&Ft.armor())}h(ws,"block");function cg(){if(dn||Lt!=="fight"||!K.pot||A.busy>.2||A.st==="wind"||A.hp>=A.hmax)return;A.block&&ws(!1),K.pot--,Ci(),A.heal=A.hmax*.4,A.busy=.6,_t.play("cast",{fade:.08,speed:1.4}),Ft.magic();let i=_t.at("chest");Ei(i,30,"#8affb0",3,D(0,1,0)),Ki(i,1.2,"#7dffa8",.3),ys(i,"+"+Math.round(A.heal),"heal"),Ss()}h(cg,"drink");function Zd(){dn||Lt!=="fight"||A.mg<1||A.busy>.2||["roar"].includes(A.st)||(A.block&&ws(!1),A.mg=0,A.busy=.95,A.cast=0,_t.play("cast",{fade:.07}),un.begin(Hi[K.ring]),Ft.magic(),Ss())}h(Zd,"cast");var NM=h(()=>_t.hand?_t.b.lha.localToWorld(_t.hand.l.ctr.clone()).add(D(0,.05,.1)):D(),"fist");function hg(){Lt!=="kneel"||De<.35||(Lt="kill",De=0,ii(""),Ct("#hud").classList.add("cine"),_t.play("kill",{fade:.12}),Zi=0,Ft.whoosh(.6))}h(hg,"finish");var Zi=0;function FM(){Lt="dead",De=0,Ss(),Ga(),sr(0),ii(""),_t.play("die",{fade:.06}),W.play("guard",{fade:.4}),Ft.die(),Va(1.1,.35),Ct("#hud").classList.add("cine")}h(FM,"die");function Gm(i){Lt="end",bu("end");let t=Math.round(A.time),e=A.F.lv;i&&(K.wins++,K.kills++,K.seen=1,(!K.best||t<K.best)&&(K.best=t));let n=Pm(K,{lv:e,parry:A.parry,perf:A.perf,hits:A.hits},i),s=i&&Qe.king;s&&(n.xp=Math.round(n.xp*2.5),n.gold=Math.round(n.gold*2.5));let r=K.xp,a=K.lv,o=Im(K,n);i&&(K.deep++,K.far=Math.max(K.far,K.deep)),Ci(),Ct("#end h2").textContent=s?"The King falls":i?"Victory":"You fell",Ct("#sub").textContent=i?`Won in ${Math.floor(t/60)}:${String(t%60).padStart(2,"0")} \xB7 Level ${e} foe`:`It had ${Math.ceil(A.bhp/A.bmax*100)}% left. You rise again at the gate, stronger.`,Ct("#stats").innerHTML=[["Parries",A.parry],["Perfect",A.perf],["Hits landed",A.hits],["Hits taken",A.took]].map(([u,f])=>`<div><b>${f}</b><span>${u}</span></div>`).join("");let l=o.mastered.map(u=>`<p class="mst">${Al(u,K[u])} mastered \xB7 +1 point</p>`).join("");Ct("#gain").innerHTML=`<div class="gl"><span>+${n.xp} XP</span><span class="gold">+${n.gold} gold</span></div><div class="xb"><i style="width:${r/Pr(a)*100}%"></i></div><p class="lvl">Level <b>${K.lv}</b>${K.lv>a?" <em>Level up!</em>":""}</p>`+l+(K.pts?`<p class="pts">${K.pts} point${K.pts>1?"s":""} to spend</p>`:"");let c=Ct("#gain .xb i");setTimeout(()=>{c.style.width=(K.lv>a?100:K.xp/Pr(K.lv)*100)+"%",K.lv>a&&setTimeout(()=>(c.style.transition="none",c.style.width="0",setTimeout(()=>(c.style.transition="",c.style.width=K.xp/Pr(K.lv)*100+"%"),40)),900)},250),rr=!!i&&!s,s&&(Ct("#sub").textContent="The hold is yours, until the fires wake it again. A new age begins, and they return stronger."),Ct("#again").textContent=s?"Begin a new age":i?"Onward":"Rise again",Ct("#toMenu").textContent=K.pts?"Spend points & gear":"Change gear"}h(Gm,"end");function ug(){K.rb++,K.deep=0,Ci(),ue.restart(),Su(ue.cur),rr=!1,El()}h(ug,"rebirth");var Ai=0;function fg(i){let t=Math.min(i,.05);if(W.root.visible=Lt!=="menu",er.m.visible=Lt!=="menu"&&Lt!=="walk",W.cape.show(Lt!=="menu"),Ji>0&&(Ji-=i,t*=.03),du>0&&(du-=i,t*=tg),dn){Ji=du=0;let s=Math.min(1,dn.t/.1);t=Math.min(i,.05)*dn.k}if(De+=t,Ai+=t,A&&Lt==="fight"){if(A.time+=t,A.busy=Math.max(0,A.busy-t),A.mg=Math.min(1,A.mg+t*.022*A.H.mg),A.heal>0){let s=Math.min(A.heal,t*A.hmax*.4);A.heal-=s,A.hp=Math.min(A.hmax,A.hp+s),Ss()}A.block||(A.g=Math.min(A.gmax,A.g+t*9*(A.gmax/100)))}if(_t.anim(t),W.anim(t),Lt==="intro"&&(De>1.7&&!A.r1&&(A.r1=1,W.play("roar",{fade:.3})),De>2.5&&!A.r2&&(A.r2=1,Ft.roar(),Ke=.7,Ct("#name").className="on"),De>4.6&&Hd()),Lt==="fight"&&GM(t),Lt==="kill"){if(!Zi&&_t.t>=$s.kill.hit){Zi=1;let s=W.at("chest",-.05);W.play("impaled",{fade:.04}),K.gore&&me.spray(W.at("chest",-.05),50,D(0,.1,1),4,1),K.gore&&me.spray(W.at("chest",-.05),16,D(0,.2,-1),2.5,.8),ka=.85,pi=Math.min(.7,pi+.12),Ha(),Ft.stab(),Ei(s,90,"#ffb060",7,D(0,.3,1.2)),K.gore||Id(s,60,D(0,.5,2)),Ki(s,2.6,"#ffd0a0",.2),Ke=.4,Ji=0,Mu([[1.7,.14,32,r=>W.at("chest",-.02).add(D(-1.22+.16*r,.12,-.62)),()=>W.at("chest",-.04).add(D(0,0,-.1))]]),Qi(60)}if(Zi===1&&_t.t>1.45){Zi=2,me.emit(()=>W.at("chest",-.05).add(D(0,0,-.16)),260,1,1.6,()=>D(-.3,.2,-1));let s=W.at("chest");Ft.play("grunt",.8,.75,.1),Ei(s,16,"#ffc890",5,D(-1,.4,-.4)),K.gore||Id(s,50,D(-1,.6,-.6)),Ft.play("hit",.9,.8)}if(Zi===2&&_t.t>=$s.kill.cut&&(Zi=2.5,W.play("topple",{fade:.05}),ag(),Ft.play("hitbig",.8,.8),Ke=.3,Qi([40,30,70])),Zi===2.5&&W.t>1.4){if(Zi=3,K.gore){let s=W.b.neck.localToWorld(D(0,.1,0));me.splat(s.x,s.z,1.1,6),me.splat(s.x+.2,s.z-.12,.8,8),me.splat(s.x-.15,s.z+.1,.7,7)}Ft.fall(),Ft.play("slam",.6),Ke=.6,za=0,bl(!1);for(let s of["armor","helm","sword"])W.on[s].material.userData.u.uC.value[7].set("#1a0a06");for(let s=0;s<40;s++)un.puff(D((Yt()-.5)*1,.05,$i-.4+(Yt()-.5)*1.6),D((Yt()-.5)*1.5,.4+Yt(),(Yt()-.5)*1.5),"#8a7a68",.22,1.1,.3,1.5)}Zi===3&&!dn&&Gm(!0)}if(Lt==="dead"&&De>2.1&&Gm(!1),A&&(Lt==="fight"||Lt==="kneel"||Lt==="kill"||Lt==="intro")){let s=Lt==="fight"&&(A.st==="open"||A.st==="broken"),r=Lt==="kill"?.5:Lt==="kneel"?.16:s?.3:0;A.push=Math.min(A.push,s?.42:.2),A.push*=Math.exp(-t*(s?.7:Lt==="fight"?2.4:7)),W.root.position.z=We(W.root.position.z,$i+A.push,1-Math.exp(-t*16)),_t.root.position.z=We(_t.root.position.z,r+(s?A.push*.9:0),1-Math.exp(-t*(Lt==="kill"?9:6.5)))}if(A&&A.cast!=null){let s=A.cast;A.cast+=t;let r=NM();if(un.c&&un.charge(t,fn(A.cast/.36,0,1),r,_t.root.position.clone()),s<.4&&A.cast>=.4){let a=W.root.position.clone();a.y=0,un.release(r,a);let o=Hi[K.ring].t;A.cw=[.35,.5,.7,1.3,2.4][o],Ke=.3}if(A.cw!=null&&A.cast>.4+A.cw){let a=A.cw;if(A.cw=null,A.cast=null,Lt==="fight"){let o=[90,120,155,190,250][Hi[K.ring].t]*A.H.mg*(A.bmax/2200)*1.4;W.knock(-240,60,0,1.3),Yd(o,W.at("chest",.2),"crit"),Lt==="fight"&&A.st!=="broken"&&A.st!=="roar"&&(A.q=[],Ga(),sr(0),Xd("stum",1.9,.05),Ft.grunt(.8),A.push+=.2)}}}Jm.step(_t,["L","R","D","U","kill"].includes(_t.n)&&_t.n!=="kill"&&_t.t>.14&&_t.t<.36,t);let e=W.t-(W.c.wind||9);er.step(W,e>0&&e<.4,t),Ms&&Yt()<t*60&&un.puff(W.blade(Yt()),D((Yt()-.5)*.3,.5+Yt()*.8,(Yt()-.5)*.3),Yt()<.6?"#ff6a1c":"#ffc070",.09+.1*Yt(),.45,-.6),_t.cape.update(t),W.cape.update(t),Ua.heat=We(Ua.heat,za,1-Math.exp(-i*1.4)),Lt==="walk"&&VM(t),kM(t),Sl(),Ua.update(t,Sn),$f.glow.value=.9+.25*Math.sin(Ai*2.4),un.update(t),mM(t),me.on=!!K.gore,me.eye=dn?Sn.position:null,Nd.strength=dn?.1:.3,me.update(t),W.maim&&K.gore&&Lt==="fight"&&Yt()<t*9&&(me.drop(_s(),ml().multiplyScalar(.4),.5+Yt()*.6),Yt()<.25&&Ft.play("spurt",.18)),Fa>0&&(Fa-=i,bs==="arm"&&Fa<=0&&(bs=""));for(let s of Pd)if(s.l>0){s.l-=i;let r=s.l/s.m,a=s.s.position.distanceTo(Sn.position);s.s.scale.setScalar(s.z*.8*Math.min(1,a/2.6)*(1.25-r*.5)),s.s.material.opacity=r*r*.7,s.s.visible=s.l>0}dg(i),ue.sky.position.copy(Sn.position),XM(),dl.uniforms.t.value=Ai%7,Ud*=Math.exp(-i*3.2);let n=A&&Lt==="fight"&&A.hp<30;n&&(A.hb=(A.hb||0)-i,A.hb<0&&(A.hb=1,Ft.heart())),dl.uniforms.h.value=Math.max(Ud,n?.28+.12*Math.sin(Ai*6):0),dl.uniforms.f.value=un.flash*.16,dl.uniforms.z.value=Math.max(0,nr-.32)*.85}h(fg,"step");var BM=$s.walk.speed,$d=(()=>{let i=new He,t=(()=>{let l=document.createElement("canvas");l.width=128,l.height=128;let c=l.getContext("2d");c.fillStyle="#86593a",c.fillRect(0,0,128,128);for(let f=0;f<260;f++)c.fillStyle=`rgba(${Yt()<.5?"20,10,4":"120,80,45"},${.08+Yt()*.15})`,c.fillRect(0,Yt()*128,128,1+Yt()*2);for(let f=0;f<128;f+=32)c.fillStyle="#1a0e06",c.fillRect(0,f,128,2);let u=new $e(l);return u.colorSpace=qe,u})(),e=new Ve({map:t,roughness:.8}),n=new Ve({color:"#3a3836",roughness:.45,metalness:.85}),s=new Ve({color:"#d6a640",emissive:"#c08020",emissiveIntensity:.6,roughness:.3,metalness:1}),r=h((l,c,u,f,d,p,x,_=i)=>{let g=new Ht(new Mi(l,c,u),f);return g.position.set(d,p,x),g.castShadow=!0,_.add(g),g},"B");r(.72,.4,.46,e,0,.2,0);for(let l of[-.3,.3])r(.05,.42,.48,n,l,.2,0);r(.66,.06,.4,s,0,.39,0);let a=new He;a.position.set(0,.4,-.24),i.add(a),r(.74,.13,.49,e,0,.065,.24,a);for(let l of[-.3,.3])r(.05,.15,.51,n,l,.065,.24,a);r(.1,.13,.03,s,0,0,.5,a);let o=new li(new $n({map:ei,color:"#ffc35a",blending:An,depthWrite:!1,transparent:!0,opacity:0}));return o.scale.setScalar(1.6),o.position.y=.5,i.add(o),i.visible=!1,{g:i,lid:a,glow:o,u:-1,open:0,t:0,side:1}})();function OM(i){let t=$d;if(t.open=0,t.t=0,t.lid.rotation.x=0,t.g.visible=!1,t.u=-1,!i||i.len<14)return;t.u=i.len*(.4+Yt()*.15),t.side=-t.side;let{p:e,h:n}=ue.at(t.u,i),s=Math.cos(n),r=-Math.sin(n);t.g.position.set(e.x+s*1.05*t.side,0,e.z+r*1.05*t.side),t.g.rotation.y=n-t.side*Math.PI/2,ue.root.add(t.g),t.g.visible=!0}h(OM,"layChest");function zM(){let i=$d;if(Lt!=="walk"||i.open||i.u<0||Math.abs(ue.u-i.u)>3.2)return;i.open=1,i.t=0,Ti.start();let t=i.g.getWorldPosition(D()).add(D(0,.55,0)),e=Yt(),n,s=Math.min(29,3+K.far*2+K.rb),r=["armor","helm","sword","shield","cape","ring"],a=r[Math.floor(Yt()*r.length)],o=[...Array(30).keys()].filter(l=>!ll(K,a,l)&&al(a,l)<=s/29+.05);if(e<.14&&o.length){let l=o[Math.floor(Yt()*o.length)];K.own[a].push(l),n="Found "+Al(a,l),Fn(n,"good",2200)}else if(e<.36&&K.pot<3)K.pot++,n="+1 draught";else{let l=Math.round((40+28*xd(K,K.deep).lv)*(.8+Yt()*.5));K.gold+=l,n="+"+l+" gold"}Ci(),Ei(t,60,"#ffd070",5,D(0,1,0)),Ki(t,1.6,"#ffd890",.25),ys(t,n,"crit"),Ft.combo(),Ft.play("perfect",.5,1.4),Qi([12,30,12]),Ct("#bChest").hidden=!0}h(zM,"openChest");function kM(i){let t=$d;if(!t.g.visible)return;t.t+=i,t.open&&(t.lid.rotation.x=-1.9*Qs(fn(t.t/.45,0,1)));let e=ue.u-t.u,n=Lt==="walk"&&!t.open&&Math.abs(e)<3.2;t.glow.material.opacity=t.open?Math.max(0,.9-t.t):.35+.2*Math.sin(Ai*5),Ct("#bChest").hidden=!n}h(kM,"chestStep");function VM(i){let t=ue.cur,e=t.len-ue.u,n=Qs(fn(De/.9,0,1)),s=Math.min(1,Math.sqrt(Math.max(0,e)/1.6)),r=Math.max(.14,n*s)*(Od&&e>3?1.45:1);_t.sp=We(_t.sp,r,1-Math.exp(-i*8)),ue.u=Math.min(t.len,ue.u+BM*_t.sp*i),ue.place();let a=ue.hh-Bm;if(a=Math.atan2(Math.sin(a),Math.cos(a)),Bm=ue.hh,xu=We(xu,fn(a/Math.max(i,.001),-1.2,1.2),1-Math.exp(-i*3)),!pl){let l=D(0,0,$i).applyMatrix4(js.matrix);(l.length()>16&&l.z<-1||e<26)&&(pl=!0,Su(t))}pl&&!Rd&&e<4.6&&(Rd=!0,W.play("rise",{fade:.25}),Ft.armor());let o=ue.zones.find(l=>l.near<.01);o&&o!==Om&&(Om=o,De>.5&&Fn(o.name,"place",2600)),e<=.002&&CM()}h(VM,"roam");function GM(i){if(A.land&&_t.n===A.land&&_t.t>=$s[A.land].hit&&UM(A.land),Lt!=="fight")return;if(A.next&&A.busy<=.1&&lg(A.next),A.t-=i,A.st==="idle")A.settle&&W.t>=W.c.len-.5&&!W.c.loop&&(A.settle=0),A.t<=0&&km(A.blk>0);else if(A.st==="ward")A.t<=0&&(A.blk>=yu[A.ph]?(Ft.effort(.6),km(1)):(A.st="idle",A.t=.45-A.ph*.1));else if(A.st==="wind"){let e=A.at,n=Xi[e],s=W.toHit();!A.wh&&W.t>=n.wind&&(A.wh=1,Ft.heavy()),!A.gl&&s<=Na&&!n.red&&(A.gl=1,Ft.glint(),Ki(W.blade(.8),.55,"#fff1d0",.22),Ei(W.blade(.8),10,"#fff0d0",2.2)),!A.ex&&s<.3&&(A.ex=1,Yt()<.6&&Ft.effort(.4)),!K.seen&&!n.red&&s<Na-.03&&s>.03&&!A.par&&A.parry<3&&(Va(.03,.25),ii("Swipe now, along the slash!")),n.red&&!K.seen&&ii("Red blade: it can\u2019t be blocked. Tap a dodge button!"),W.t>=n.hit&&!A.fired&&(A.wh=0,DM())}else A.st==="rec"?A.t<=0&&Wd():A.st==="open"||A.st==="broken"?A.t<=0&&(A.st==="broken"?(W.play("rise",{fade:.12}),A.st="idle",A.t=.85,A.blk=yu[A.ph]-1):PM()):A.st==="roar"&&(bs==="helm"&&W.t>.95&&!A.look&&(A.look=1,Ft.play("growl",.5,1.1),Ft.play("drum",.6,.8)),!A.shout&&W.t>=W.c.hit&&(A.shout=1,bs="",Ft.roar(),Ke=1,nr=1,za=A.ph===2?.6:.2,Fn(A.ph===2?Qe.n+", unmasked":"He fights on","bad",1500),_t.knock(-120,0,0),A["h"+A.ph]||(A["h"+A.ph]=1,ii(A.ph===2?"His head is bare: swipe down at it":"No arm, no guard: swipe left"),setTimeout(()=>ii(""),5200)),K.gore&&me.spray(_s(),30,ml(),3,1)),A.t<=0&&(A.st="idle",A.t=.4));let t=Xi[W.n];if(t?.slam&&W.t>=t.slam&&!W.tr&&(W.n==="slam"||W.n==="D")){W.tr=1;let e=W.root.position.clone().add(D(0,.02,W.n==="slam"?-1.75:-1.6)),n=W.n==="slam";if(n||W.n==="D"&&A.st!=="broken"){Ft.slam(),Ke=Math.max(Ke,n?.85:.4),un.shock(e,Ms?Zh[0]:{a:"#c8b090"},n?2.6:1.2,.6),Ei(e.clone().setY(.06),n?70:30,"#ffc080",n?7:5);for(let s=0;s<(n?26:10);s++)un.puff(e.clone().add(D((Yt()-.5)*.6,.05,(Yt()-.5)*.6)),D((Yt()-.5)*3,.5+Yt()*1.6,(Yt()-.5)*3),"#6b6157",.2+.15*Yt(),.8,1.5,2);if(n&&Ms)for(let s=0;s<7;s++)un.column(e.clone().add(D((s-3)*.42,0,-.1-Math.abs(s-3)*.1)),Zh[0],1.5,.22,0,s%4*.05,.8)}}}h(GM,"think");var wd=D(0,1.4,-3),Td=D(0,1.3,2),sn=D(),Dn=D(),fl=50,uu=0;function dg(i){let t=7,e=Un?56:44,n=_t.p[0],s=_t.root.position.z;if(Lt==="menu"||Lt==="load"){let o=.35+Math.sin(Ai*.12)*.25,l=Un?0:1,c=Un?5.9:4;sn.set(Math.sin(o)*c,1.35,Math.cos(o)*c),Dn.set(0,.97,0),e=Un?42:34;let u=Ct("#sheet").getBoundingClientRect();Sn.setViewOffset(Vn,Gn,Un?0:Vn*.2,Un?u.height*.5-10:0,Vn,Gn),t=4}else if(Sn.clearViewOffset(),Lt==="intro"){let o=Qs(fn(De/4.4,0,1));sn.set(We(1.9,-.8,o),We(.45,1.95,o),We($i-1.9,-2.5,o)),Dn.set(We(0,-.05,o),We(1.75,1.35,o),$i-.2),e=Un?50:40,t=5}else if(Lt==="walk"){let o=ue.cur,l=o.len-ue.u,c=1-Qs(fn(De/1.8,0,1));sn.set(-.62-xu*.6-c*1.6,1.8+c*.5,-2.6+c*1.2),Dn.set(.08+xu*1.8,1.34,3.2),e=Un?58:46,t=2.2;for(let u of ue.zones)for(let f of u.cams){let d=ue.toHero(f.w),p=Math.hypot(d.x,d.z);if(p<f.r){let x=Qs(1-p/f.r);sn.lerp(d,x),Dn.lerp(D(0,1.15,.6),x)}}if(pl&&l<11){let u=Qs(fn((11-l)/8,0,1));sn.lerp(D(2.15,1.15,-1.7+u*.6),u),Dn.lerp(D(0,1.75,l+$i),u),e=We(e,Un?52:40,u)}}else if(Lt==="kill"){let o=Qs(fn(De/3.6,0,1));sn.set(We(-2.3,-2.2,o),We(1.15,1.3,o),We(.6,-.25,o)),Dn.set(We(0,-.15,o),We(1.15,.62,o),We(1.55,1.45,o)),e=Un?58:42,t=5}else if(Lt==="dead"||Lt==="end"&&A.hp<=0)sn.set(-1.7,.75,-1.5),Dn.set(0,.7,.7),t=1.8,e=Un?58:44;else if(Lt==="end")sn.set(-1.5,1.3,2.9),Dn.set(0,1.2,.3),t=1.4,e=Un?54:40;else{let o=W.at("head").y;if(uu=We(uu,n,1-Math.exp(-i*2.2)),sn.set(-.8+uu*.5,1.92,-2.35+s*.5),Dn.set(-.02+uu*.22,1.22+(o-1.9)*.16,1.5),A.st==="wind"){let l=Xi[A.at],c=fn(W.t/(l.wind||1),0,1);sn.z+=.16*c,sn.y-=.06*c,(A.at==="slam"||A.at==="D")&&(Dn.y+=.14*c)}if(bs==="arm"){let l=_s();sn.set(-1.3,1.6,-.75),Dn.set(We(0,l.x,.55),We(1.5,l.y,.5),$i-.15),e-=10,t=11}else if(bs==="helm"&&W.t>.5){let l=W.at("head",.08);sn.set(l.x-.4,l.y+.02,l.z-1.02),Dn.set(l.x+.03,l.y-.05,l.z),e=Un?42:30,t=4.2}else(A.st==="open"||A.st==="broken"||Lt==="kneel")&&(sn.z+=.16,sn.x-=.36,sn.y-=.1,Dn.x-=.02,e-=2)}if(dn){let o=dn;o.t+=i;let l=Qs(fn(o.t/o.d,0,1));sn.copy(o.c(l)),sn.y=Math.max(sn.y,.1),Dn.copy(o.l(l)),e=o.f*(Un?1.22:1)-3*l,o.new&&(o.new=0,wd.copy(sn),Td.copy(Dn),fl=e),t=9,o.t>=o.d&&(rg(),dn||(fl=60))}let r=1-Math.exp(-i*t);wd.lerp(sn,r),Td.lerp(Dn,r),fl=We(fl,e-nr*3.2,1-Math.exp(-i*14)),nr*=Math.exp(-i*7),tr.multiplyScalar(Math.exp(-i*9)),Ke=Math.max(0,Ke-i*1.5);let a=(Ke*Ke+un.shake*un.shake*.5)*.07;Sn.position.copy(wd).add(tr).add(D(Math.sin(Ai*71)*a,Math.sin(Ai*83+1)*a,Math.sin(Ai*67+2)*a*.5)).add(D(Math.sin(Ai*.9)*.012,Math.sin(Ai*1.3)*.01,0)),cu=We(cu,Lt==="fight"?_t.p[0]*-.05+tr.x*.5:0,1-Math.exp(-i*9)),Sn.up.set(Math.sin(cu),Math.cos(cu),0),Sn.lookAt(Td),_t.root.visible=!(dn&&Lt==="fight"),Sn.fov=fl,Sn.updateProjectionMatrix(),un.pts.material.uniforms.h.value=ue.fx.u.sc.value=Gn*vs/(2*Math.tan(Sn.fov*Math.PI/360))}h(dg,"camera");var Kt={a:0,on:0,p:0},HM={L:Math.PI,R:0,U:-Math.PI/2,D:Math.PI/2};function WM(i,t){Kt.on=!t&&K.hints,Kt.red=t,Kt.d=zd[i],Kt.p=0,Kt.now=0,Kt.nt=0,Kt.f=0,Kt.on&&(Kt.a=0)}h(WM,"cueOn");function Ga(){Kt.on=0}h(Ga,"cueOff");function Hm(i){K.hints&&!Kt.red&&(Kt.f=1,Kt.ok=i,Kt.on=0)}h(Hm,"cueHit");function XM(){if(A&&A.st==="wind"&&Lt==="fight"){let e=W.toHit();Kt.p=fn(1-(e-Na)/Math.max(.1,A.wt-Na),0,1),Kt.now=e<=Na,Kt.to=e,A.par&&(Kt.now=2)}let[i,t]=ig(W.at("chest",.02));Kt.x==null||Kt.a<.05?(Kt.x=i,Kt.y=t):(Kt.x=We(Kt.x,i,.12),Kt.y=We(Kt.y,t,.12))}h(XM,"tele");function xs(i,t,e,n,s){let a=[],o=[];for(let l=0;l<=26;l++){let c=t+(e-t)*l/26,u=n*Math.pow(Math.sin(Math.PI*Math.pow(c,.78)),.85)*(.45+.55*c),f=(c-.5)*s,d=-Math.sin(Math.PI*c)*s*.085;a.push([f,d-u*.62]),o.push([f,d+u*.38])}i.beginPath(),a.forEach((l,c)=>c?i.lineTo(...l):i.moveTo(...l));for(let l of o.reverse())i.lineTo(...l);i.closePath()}h(xs,"stroke");function qM(i,t){if(Kt.a=fn(Kt.a+(Kt.on?t/.14:-t/.12),0,1),Kt.now&&(Kt.nt+=t),Kt.f>0&&(Kt.f-=t/.26),Kt.a<=0&&Kt.f<=0)return!1;let e=Math.min(Vn,Gn)*(Un?.62:.58),n=e*.052,s=Kt.a*Kt.a*(3-2*Kt.a);i.save(),i.translate(Kt.x,Kt.y),i.rotate(HM[Kt.d]),Kt.d==="L"&&i.scale(1,-1);let r=h((a,o,l)=>{let c=i.createLinearGradient((a-.5)*e,0,(o-.5)*e,0);for(let[u,f]of l)c.addColorStop(u,f);return c},"gr");if(Kt.f>0){let a=Kt.f,o=1-a;i.globalAlpha=a*a,Kt.ok?(i.fillStyle="rgba(255,214,140,.35)",xs(i,0,1,n*(2.2+o*4),e*(1+o*.5)),i.fill(),i.fillStyle="#fffaf0",xs(i,o*.6,1,n*(1.3-o*.7),e*(1+o*.5)),i.fill()):(i.fillStyle="#7d1a10",xs(i,0,1,n*1.2,e),i.fill())}else{let a=.04+.96*Kt.p,o=Kt.now?Math.min(1,Kt.nt/.07):0;if(i.globalAlpha=s,i.fillStyle="rgba(8,7,6,.50)",xs(i,0,1,n*2.1,e*1.04),i.fill(),i.fillStyle="rgba(224,216,200,.30)",xs(i,0,1,n,e),i.fill(),a>.05&&(i.fillStyle=r(Math.max(0,a-.75),a,[[0,"rgba(196,186,168,0)"],[.6,"rgba(226,216,196,.75)"],[1,"#fff6e2"]]),xs(i,0,a,n*1.05,e),i.fill()),o){let d=Math.max(0,1-Kt.nt/.3);i.globalAlpha=s*.45*d,i.fillStyle="#ffcf7a",xs(i,0,1,n*(1.6+(1-d)*4.5),e*(1+(1-d)*.16)),i.fill(),i.globalAlpha=s*o,i.fillStyle="rgba(255,190,96,.35)",xs(i,0,1,n*2.3,e*1.03),i.fill(),i.fillStyle=r(0,1,[[0,"rgba(255,200,120,.10)"],[.5,"#ffd78c"],[1,"#fffdf6"]]),xs(i,0,1,n*1.25,e),i.fill()}let l=(a-.5)*e,c=-Math.sin(Math.PI*a)*e*.085,u=n*(o?3.4:2.1);i.globalAlpha=s*(o?1:.85);let f=i.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"rgba(255,250,236,.95)"),f.addColorStop(.25,"rgba(255,220,150,.45)"),f.addColorStop(1,"rgba(255,190,100,0)"),i.fillStyle=f,i.fillRect(l-u,c-u,u*2,u*2)}return i.restore(),!0}h(qM,"drawCue");var fi=null,kn=[],YM=h(i=>i.target.closest("button,.panel,dialog"),"ui");addEventListener("pointerdown",i=>{if(Ti.start(),!YM(i)){if(Lt==="intro"&&De>.4){Hd();return}Lt==="walk"&&(Od=!0),fi={x:i.clientX,y:i.clientY,id:i.pointerId,last:null},kn=[[i.clientX,i.clientY,performance.now()]]}},{passive:!0});addEventListener("pointermove",i=>{if(!fi||i.pointerId!==fi.id)return;kn.push([i.clientX,i.clientY,performance.now()]);let t=i.clientX-fi.x,e=i.clientY-fi.y;if(Math.hypot(t,e)>Math.min(Vn,Gn)*.085){let n=Math.abs(t)>Math.abs(e)?t>0?"R":"L":e>0?"D":"U";n!==fi.last&&(fi.last=n,qd(n)),fi.x=i.clientX,fi.y=i.clientY}},{passive:!0});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{fi&&t.pointerId===fi.id&&(fi=null),Od=!1});document.addEventListener("touchmove",i=>{i.target.closest(".scr")||i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());var Lr=Ct("#trail"),Yi=Lr.getContext("2d"),Wm=0;function gl(){let i=performance.now(),t=Math.min(.05,(i-Wm)/1e3);Wm=i;let e=Math.min(2,devicePixelRatio||1);if(kn=kn.filter(n=>i-n[2]<170),(Lr.width!==Vn*e|0||Lr.height!==Gn*e|0)&&(Lr.width=Vn*e|0,Lr.height=Gn*e|0),Yi.setTransform(1,0,0,1,0,0),gl.d&&Yi.clearRect(0,0,Lr.width,Lr.height),Yi.setTransform(e,0,0,e,0,0),gl.d=Lt==="fight"&&!Ml?qM(Yi,t):!1,kn.length>2){gl.d=!0;for(let[n,s,r]of[[11,.16,"255,190,120"],[4.5,.75,"255,244,226"]]){let a=[],o=[];for(let l=0;l<kn.length;l++){let c=kn[Math.max(0,l-1)],u=kn[Math.min(kn.length-1,l+1)],f=u[0]-c[0],d=u[1]-c[1],p=Math.hypot(f,d)||1,x=1-(i-kn[l][2])/170,_=n*x*Math.min(1,(kn.length-1-l)/2+.15);a.push([kn[l][0]-d/p*_,kn[l][1]+f/p*_]),o.push([kn[l][0]+d/p*_,kn[l][1]-f/p*_])}Yi.fillStyle=`rgba(${r},${s})`,Yi.beginPath(),a.forEach((l,c)=>c?Yi.lineTo(...l):Yi.moveTo(...l));for(let l of o.reverse())Yi.lineTo(...l);Yi.fill()}}}h(gl,"drawTrail");var wl=h((i,t,e)=>{let n=Ct(i);if(n.addEventListener("pointerdown",s=>{if(t(),e)try{n.setPointerCapture(s.pointerId)}catch{}}),e)for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,e)},"dn");wl("#bL",()=>_l(-1));wl("#bR",()=>_l(1));wl("#bBlk",()=>ws(!0),()=>ws(!1));wl("#bMag",Zd);wl("#bPot",cg);addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase();t==="a"&&_l(-1),t==="d"&&_l(1),t==="s"&&ws(!0),t==="e"&&Zd(),t==="q"&&cg(),t==="escape"&&Tl(!Ml);let e={arrowup:"U",arrowdown:"D",arrowleft:"L",arrowright:"R"}[t];e&&A&&Lt!=="menu"&&(i.preventDefault(),qd(e))});addEventListener("keyup",i=>{i.key.toLowerCase()==="s"&&ws(!1)});function Tl(i){["fight","kneel","intro"].includes(Lt)&&(Ml=i,i?Ct("#pause").showModal():Ct("#pause").close(),ws(!1))}h(Tl,"pause");Ct("#bPause").onclick=()=>Tl(!0);Ct("#resume").onclick=()=>Tl(!1);Ct("#pause").addEventListener("cancel",()=>Ml=!1);document.addEventListener("visibilitychange",()=>{document.hidden&&Tl(!0)});Ct("#quit").onclick=()=>{Tl(!1),El()};Ct("#bChest").onclick=zM;Ct("#again").onclick=()=>rr?Gd():ug();Ct("#toMenu").onclick=()=>rr||Lt!=="end"?El():ug();Ct("#go").onclick=()=>{Ti.start(),mg(),rr||Ur!==ue.cur||ue.u<ue.cur.len-.01?Gd():og()};var pg=h(()=>{for(let i of document.querySelectorAll("[data-o=gore]"))i.textContent=K.gore?"Blood on":"Blood off";for(let i of document.querySelectorAll("[data-o=hints]"))i.textContent=K.hints?"Parry cue on":"Parry cue off";for(let i of document.querySelectorAll("[data-o=snd]"))i.textContent=K.snd?"Sound on":"Sound off"},"tg");document.addEventListener("click",i=>{let t=i.target.dataset?.o;t&&(K[t]=K[t]?0:1,t==="gore"&&A&&Ha(),t==="snd"&&(Ti.start(),Ti.mute(!K.snd)),Ci(),pg())});var bn="armor",Al=h((i,t)=>i==="cape"?Jf[t].n:i==="ring"?Hi[t].n:qm[i][t],"nm");function El(){Lt="menu",A=null,rr||Vd(),K.pts&&(bn="hero"),bu("menu"),Ct("#hud").classList.remove("cine"),W.root.visible=!1,_t.root.position.set(0,0,0),_t.play("stand",{fade:.2}),za=0,W.cape.show(!1),er.m.visible=!1,Oa(),Ft.drone(0)}h(El,"menu");var di=null;function mg(){if(di){let[i]=di;di=null,vl(i,K[i])}}h(mg,"unpeek");function ZM(i,t){let e=ll(K,i,t),n=Aa(K,i,t),s=Cm(i,t)+(i==="ring"?" \xB7 "+Hi[t].d:"");Ct("#nm").textContent=Al(i,t),Ct("#sb").innerHTML=e?`${s}<br><span class="mb"><i style="width:${n*100}%"></i></span> ${n>=1?'<b class="ms">Mastered</b>':"Mastery "+Math.floor(n*100)+"%"}`:`${s}<br><button id="buy" class="${K.gold>=ol(i,t)?"":"no"}">Buy \xB7 ${ol(i,t)} gold</button>`}h(ZM,"info");function $M(){let i=eu(K),t=Pr(K.lv);Ct("#nm").textContent=`Level ${K.lv}`,Ct("#sb").innerHTML=`<span class="gold">${K.gold} gold</span> \xB7 Life ${K.rb+1} \xB7 Deepest ${K.far}`,Ct("#grid").innerHTML=`<div class="hp"><div class="xb"><i style="width:${K.xp/t*100}%"></i></div><p>${K.xp} / ${t} XP${K.pts?` \xB7 <b>${K.pts} point${K.pts>1?"s":""} to spend</b>`:""}</p>`+Em.map(([e,n,s])=>`<div class="st"><div><b>${n}</b> <span>${K.st[e]}</span><small>${s}</small></div><button data-s="${e}" ${K.pts?"":"disabled"} aria-label="Raise ${n}">+</button></div>`).join("")+`<p class="sum">Health ${i.hp} \xB7 Attack ${Math.round(i.atk*100)} \xB7 Shield ${i.sh} \xB7 Magic ${Math.round(i.mg*100)}</p></div>`}h($M,"heroPane");function Oa(){if(Ct("#tabs").innerHTML=hM.map(([i,t])=>`<button role="tab" aria-selected="${i===bn}" data-t="${i}">${t}${i==="hero"&&K.pts?' <i class="dot"></i>':""}</button>`).join(""),Ct("#go").textContent=K.deep?"Onward":K.rb?"Rise and enter":"Enter the hall",bn==="hero")return $M();ZM(bn,di?di[1]:K[bn]),Ct("#grid").innerHTML=[...Array(30)].map((i,t)=>{let e=ll(K,bn,t),n=Aa(K,bn,t);return`<button class="it${t===K[bn]?" on":""}${e?"":" lk"}${di&&di[1]===t?" pk":""}" data-i="${t}" aria-label="${Al(bn,t)}" style="background-image:url(d/th_${bn}.webp);background-position:${t%10/9*100}% ${Math.floor(t/10)/2*100}%">${e?n>=1?"<em>\u2605</em>":n>0?`<u style="width:${n*100}%"></u>`:"":`<s>${ol(bn,t)}</s>`}</button>`}).join("")}h(Oa,"draw");async function vl(i,t){if(i==="cape"){_t.cape.set(t);return}if(i!=="ring"){try{await _t.wear(i,t)}catch{Fn("That piece did not load. Tap it again.","bad",1600);return}i==="helm"&&(_t.on.head.visible=!0)}}h(vl,"gear");Ct("#tabs").onclick=i=>{let t=i.target.closest("[data-t]")?.dataset.t;t&&(mg(),bn=t,Oa(),Ct("#grid").scrollTop=0,Ct("#grid .on")?.scrollIntoView({block:"nearest"}),Ct("#tabs [aria-selected=true]").scrollIntoView({inline:"center",block:"nearest"}))};Ct("#grid").onclick=i=>{let t=i.target.closest("[data-s]");if(t){K.pts>0&&(K.pts--,K.st[t.dataset.s]++,Ci(),Ft.combo(),Oa());return}let e=i.target.closest(".it");if(!e)return;let n=+e.dataset.i;if(!ll(K,bn,n)){di=[bn,n],vl(bn,n),Ft.armor(.5),Oa();return}di=null,K[bn]=n,Ci(),vl(bn,K[bn]),Ft.armor(),Oa()};Ct("#hd").onclick=i=>{if(i.target.id!=="buy"||!di)return;let[t,e]=di,n=ol(t,e);if(K.gold<n){Fn("Not enough gold","bad",1100);return}K.gold-=n,K.own[t].push(e),K[t]=e,di=null,Ci(),Ft.combo(),Fn("Bought "+Al(t,e),"good",1200),Oa()};var Xm=0,Ad=0,Ed=0,gg=!1,xg=h(()=>Cd?Dr.render():Nn.render(Cn,Sn),"render");function _g(i){if(gg)return;requestAnimationFrame(_g);let t=(i-Xm)/1e3;if(Xm=i,Ml||(fg(Math.min(.05,t||.016)),xg()),gl(),!document.hidden&&t<.5&&(Ad+=t,++Ed>=70)){let e=Ad/Ed;Ad=Ed=0,e>1/40&&(vs>1.25?(vs-=.25,gu()):Cd&&e>1/32?Cd=!1:vs>.9?(vs=.85,gu()):Nn.shadowMap.enabled&&e>1/26&&(Nn.shadowMap.enabled=!1,mi.castShadow=!1,Cn.traverse(n=>n.material&&(n.material.needsUpdate=!0))))}}h(_g,"frame");window.__d={get sh(){return dn},gore:h(()=>me,"gore"),get K(){return ie},loseArm:pu,loseHelm:Ld,loseHead:ag,set bl(i){ir=pi=ka=i,Ha()},log:td,audio:Ti,cue:Kt,drawTrail:gl,openUp:Xd,CUE:Na,step:h((i=1,t=1/60)=>{for(let e=0;e<i;e++)fg(t)},"step"),render:h(()=>xg(),"render"),get G(){return A},get mode(){return Lt},S:K,swipe:qd,dodge:_l,block:ws,cast:Zd,start:og,begin:Hd,menu:El,finish:hg,get hero(){return _t},get boss(){return W},NEED:zd,stop(){gg=!0},BO:Xi,PL:$s,gl:Nn,attackN(i){A.q=[i],Wd()},hitB:Yd,set ph(i){A.ph=i},ignite:bl,heat(i){za=i,Ua.heat=i},gear:vl,cam:Sn,walk:Gd,get world(){return ue},show(i){W.root.visible=i,W.cape.show(i),er.m.visible=i}};(async()=>{try{gu(),Sm(Nn,Cn);let i=h(s=>Ct("#load i").style.width=s+"%","bar");[bd,qm,Md]=await Promise.all([Da("rig"),Da("index"),um()]),i(30),Ua=ue=new jh(Cn,{key:mi,rimA:Fd,rimB:Bd,hemi:$m,gl:Nn}),K.deep&&ue.restart(K.deep),_t=new _u(bd,1,$s,0),W=new _u(bd,1.22,Xi,Math.PI),js.add(W.root),_t.len=W.len=1,_t.foot=()=>(Lt==="fight"||Lt==="walk")&&Ft.step(Lt==="walk"?.16:.22),W.foot=()=>Lt!=="menu"&&(Ft.step(.5),Ke=Math.max(Ke,.1)),un=new Yh(Cn,Ft),un.z=.62,un.b=.27,un.sfx={boom:h((s,r)=>Ft.boom(),"boom"),cast:h(()=>Ft.magic(),"cast"),hum(){}},Jm=new vu("#dfe9ee"),er=new vu("#b9a8e8");let t=await Da("proxy"),e=await Da("head");for(let s of[_t,W]){let r=await Xh(t),a=new Ze({colorWrite:!1,depthWrite:!1}),o=s.skin(r,a,!0);o.receiveShadow=!1,o.renderOrder=-5,s.prox=o}me=new iu(js,Ft),_t.on.head=_t.skin(await Xh(e),Er(e,{ex:8,skin:1})),_t.solve(_t.p),W.solve(W.p),_t.root.updateMatrixWorld(!0),W.root.updateMatrixWorld(!0),_t.cape=new nl(Cn,Md,_t.b),W.cape=new nl(Cn,Md,W.b,{k:1.22,f:-1,q:4}),i(45);let n=0;await Promise.all([...["armor","helm","sword","shield"].map(s=>vl(s,K[s])),W.wear("armor",19,Ba(Qe.glow)),W.wear("helm",19,Ba(Qe.glow)),W.wear("sword",19,Ba(Qe.glow))].map(s=>s.then(()=>i(45+7*++n)))),_t.cape.set(K.cape),W.cape.set(19),mu=Qe.g.join(),Ti.mute(!K.snd),pg(),await bM(),Su(ue.cur),ie.face.visible=ie.st.visible=ie.nk.visible=!0,Nn.setRenderTarget(Zm),Nn.compile(Cn,Sn),Nn.setRenderTarget(null),El();for(let s=0;s<40;s++)dg(.1);Ct("#load").remove(),requestAnimationFrame(_g)}catch(i){console.error(i.stack||i),Ct("#load p").textContent="This device could not start the 3D view. Close other tabs and reload."}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
