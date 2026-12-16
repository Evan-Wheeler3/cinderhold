var e1=Object.defineProperty;var h=(i,t)=>e1(i,"name",{value:t,configurable:!0});var mp=0,kf=1,gp=2;var Ir=1,xp=2,Ta=3,Ti=0,Rn=1,De=2,mi=0,ds=1,Pn=2,Vf=3,Gf=4,_p=5;var Vs=100,vp=101,yp=102,Mp=103,bp=104,Sp=200,wp=201,Tp=202,Ap=203,Tc=204,Ac=205,Ep=206,Cp=207,Rp=208,Pp=209,Ip=210,Lp=211,Dp=212,Up=213,Np=214,Ec=0,Cc=1,Rc=2,br=3,Pc=4,Ic=5,Lc=6,Dc=7,dh=0,Fp=1,Bp=2,Ri=0,Zo=1,$o=2,Jo=3,Lr=4,Ko=5,Qo=6,jo=7,Sf="attached",Op="detached",Hf=300,er=301,Dr=302,Aa=303,ph=304,tl=306,Gs=1e3,hi=1001,Uc=1002,Sn=1003,zp=1004;var el=1005;var He=1006,mh=1007;var ii=1008;var Yn=1009,Wf=1010,Xf=1011,Ea=1012,gh=1013,Pi=1014,In=1015,tn=1016,xh=1017,_h=1018,Ca=1020,qf=35902,Yf=35899,Zf=1021,$f=1022,si=1023,Gi=1026,nr=1027,vh=1028,yh=1029,ir=1030,Mh=1031;var bh=1033,nl=33776,il=33777,sl=33778,rl=33779,Sh=35840,wh=35841,Th=35842,Ah=35843,Eh=36196,Ch=37492,Rh=37496,Ph=37488,Ih=37489,al=37490,Lh=37491,Dh=37808,Uh=37809,Nh=37810,Fh=37811,Bh=37812,Oh=37813,zh=37814,kh=37815,Vh=37816,Gh=37817,Hh=37818,Wh=37819,Xh=37820,qh=37821,Yh=36492,Zh=36494,$h=36495,Jh=36283,Kh=36284,ol=36285,Qh=36286;var go=2300,Nc=2301,wc=2302,wf=2303,Tf=2400,Af=2401,Ef=2402;var kp=3200;var ll=0,Vp=1,vs="",Xe="srgb",Sr="srgb-linear",xo="linear",Ce="srgb";var yr=7680;var Cf=519,Gp=512,Hp=513,Wp=514,jh=515,Xp=516,qp=517,tu=518,Yp=519,Fc=35044,cl=35048;var Jf="300 es",wi=2e3,ua=2001;function n1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}h(n1,"arrayNeedsUint32");function i1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}h(i1,"isTypedArray");function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}h(_o,"createElementNS");function Zp(){let i=_o("canvas");return i.style.display="block",i}h(Zp,"createCanvasElement");var T0={},fa=null;function vo(...i){let t="THREE."+i.shift();fa?fa("log",t,...i):console.log(t,...i)}h(vo,"log");function $p(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}h($p,"enhanceLogMessage");function Wt(...i){i=$p(i);let t="THREE."+i.shift();if(fa)fa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}h(Wt,"warn");function Zt(...i){i=$p(i);let t="THREE."+i.shift();if(fa)fa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}h(Zt,"error");function Bc(...i){let t=i.join(" ");t in T0||(T0[t]=!0,Wt(...i))}h(Bc,"warnOnce");function Jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}h(r,"probe"),setTimeout(r,e)})}h(Jp,"probeAsync");var Kp={[Ec]:Cc,[Rc]:Lc,[Pc]:Dc,[br]:Ic,[Cc]:Ec,[Lc]:Rc,[Dc]:Pc,[Ic]:br},Hi=class{static{h(this,"EventDispatcher")}addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xu=Math.PI/180,Oc=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}h(Vi,"generateUUID");function ge(i,t,e){return Math.max(t,Math.min(e,i))}h(ge,"clamp");function s1(i,t){return(i%t+t)%t}h(s1,"euclideanModulo");function qu(i,t,e){return(1-e)*i+e*t}h(qu,"lerp");function ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}h(ki,"denormalize");function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}h(Be,"normalize");var et=class i{static{h(this,"Vector2")}static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{static{h(this,"Quaternion")}constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==d||c!==p||u!==g){let m=l*d+c*p+u*g+f*v;m<0&&(d=-d,p=-p,g=-g,v=-v,m=-m);let x=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);x=Math.sin(x*y)/M,o=Math.sin(o*y)/M,l=l*x+d*o,c=c*x+p*o,u=u*x+g*o,f=f*x+v*o}else{l=l*x+d*o,c=c*x+p*o,u=u*x+g*o,f=f*x+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*f+l*p-c*d,t[e+1]=l*g+u*d+c*f-o*p,t[e+2]=c*g+u*p+o*d-l*f,t[e+3]=u*g-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"YZX":this._x=d*u*f+c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f-d*p*g;break;case"XZY":this._x=d*u*f-c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f+d*p*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{static{h(this,"Vector3")}static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(A0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(A0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yu.copy(this).projectOnVector(t),this.sub(Yu)}reflect(t){return this.sub(Yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new N,A0=new $e,le=class i{static{h(this,"Matrix3")}static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],x=s[6],y=s[1],M=s[4],w=s[7],S=s[2],b=s[5],C=s[8];return r[0]=a*v+o*y+l*S,r[3]=a*m+o*M+l*b,r[6]=a*x+o*w+l*C,r[1]=c*v+u*y+f*S,r[4]=c*m+u*M+f*b,r[7]=c*x+u*w+f*C,r[2]=d*v+p*y+g*S,r[5]=d*m+p*M+g*b,r[8]=d*x+p*w+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zu.makeScale(t,e)),this}rotate(t){return this.premultiply(Zu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new le,E0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:h(function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b))),s},"convert"),workingToColorSpace:h(function(s,r){return this.convert(s,this.workingColorSpace,r)},"workingToColorSpace"),colorSpaceToWorking:h(function(s,r){return this.convert(s,r,this.workingColorSpace)},"colorSpaceToWorking"),getPrimaries:h(function(s){return this.spaces[s].primaries},"getPrimaries"),getTransfer:h(function(s){return s===vs?xo:this.spaces[s].transfer},"getTransfer"),getToneMappingMode:h(function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},"getToneMappingMode"),getLuminanceCoefficients:h(function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},"getLuminanceCoefficients"),define:h(function(s){Object.assign(this.spaces,s)},"define"),_getMatrix:h(function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},"_getMatrix"),_getDrawingBufferColorSpace:h(function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},"_getDrawingBufferColorSpace"),_getUnpackColorSpace:h(function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},"_getUnpackColorSpace"),fromWorkingColorSpace:h(function(s,r){return Bc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},"fromWorkingColorSpace"),toWorkingColorSpace:h(function(s,r){return Bc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)},"toWorkingColorSpace")},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:xo,toXYZ:E0,fromXYZ:C0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:E0,fromXYZ:C0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}h(r1,"createColorManagement");var ve=r1();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}h(fs,"SRGBToLinear");function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}h(ha,"LinearToSRGB");var Yr,zc=class{static{h(this,"ImageUtils")}static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yr===void 0&&(Yr=_o("canvas")),Yr.width=t.width,Yr.height=t.height;let s=Yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a1=0,da=class{static{h(this,"Source")}constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($u(s[a].image)):r.push($u(s[a]))}else r=$u(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}h($u,"serializeImage");var o1=0,Ju=new N,Gn=class i extends Hi{static{h(this,"Texture")}constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=He,a=ii,o=si,l=Yn,c=i.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Vi(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Hf;Gn.DEFAULT_ANISOTROPY=1;var Oe=class i{static{h(this,"Vector4")}static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,w=(p+1)/2,S=(x+1)/2,b=(u+d)/4,C=(f+v)/4,_=(g+m)/4;return M>w&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=C/n):w>S?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Hi{static{h(this,"RenderTarget")}constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Gn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new da(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends kc{static{h(this,"WebGLRenderTarget")}constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ps=class extends Gn{static{h(this,"DataArrayTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends Gn{static{h(this,"Data3DTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class i{static{h(this,"Matrix4")}static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,d,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,u,f,d,p,g,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=d,x[3]=p,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*f,g=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,g=c*u,v=c*f;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,g=c*u,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*f,g=o*u,v=o*f;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-d*f,e[8]=g*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+v,e[5]=a*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l1,t,c1)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ns.crossVectors(n,Kn),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ns.crossVectors(n,Kn)),Ns.normalize(),Yl.crossVectors(Kn,Ns),s[0]=Ns.x,s[4]=Yl.x,s[8]=Kn.x,s[1]=Ns.y,s[5]=Yl.y,s[9]=Kn.y,s[2]=Ns.z,s[6]=Yl.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],x=n[14],y=n[3],M=n[7],w=n[11],S=n[15],b=s[0],C=s[4],_=s[8],A=s[12],P=s[1],I=s[5],U=s[9],G=s[13],k=s[2],F=s[6],z=s[10],H=s[14],rt=s[3],ct=s[7],dt=s[11],Pt=s[15];return r[0]=a*b+o*P+l*k+c*rt,r[4]=a*C+o*I+l*F+c*ct,r[8]=a*_+o*U+l*z+c*dt,r[12]=a*A+o*G+l*H+c*Pt,r[1]=u*b+f*P+d*k+p*rt,r[5]=u*C+f*I+d*F+p*ct,r[9]=u*_+f*U+d*z+p*dt,r[13]=u*A+f*G+d*H+p*Pt,r[2]=g*b+v*P+m*k+x*rt,r[6]=g*C+v*I+m*F+x*ct,r[10]=g*_+v*U+m*z+x*dt,r[14]=g*A+v*G+m*H+x*Pt,r[3]=y*b+M*P+w*k+S*rt,r[7]=y*C+M*I+w*F+S*ct,r[11]=y*_+M*U+w*z+S*dt,r[15]=y*A+M*G+w*H+S*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],x=t[15],y=l*p-c*d,M=o*p-c*f,w=o*d-l*f,S=a*p-c*u,b=a*d-l*u,C=a*f-o*u;return e*(v*y-m*M+x*w)-n*(g*y-m*S+x*b)+s*(g*M-v*S+x*C)-r*(g*w-v*b+m*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],x=t[15],y=e*o-n*a,M=e*l-s*a,w=e*c-r*a,S=n*l-s*o,b=n*c-r*o,C=s*c-r*l,_=u*v-f*g,A=u*m-d*g,P=u*x-p*g,I=f*m-d*v,U=f*x-p*v,G=d*x-p*m,k=y*G-M*U+w*I+S*P-b*A+C*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/k;return t[0]=(o*G-l*U+c*I)*F,t[1]=(s*U-n*G-r*I)*F,t[2]=(v*C-m*b+x*S)*F,t[3]=(d*b-f*C-p*S)*F,t[4]=(l*P-a*G-c*A)*F,t[5]=(e*G-s*P+r*A)*F,t[6]=(m*w-g*C-x*M)*F,t[7]=(u*C-d*w+p*M)*F,t[8]=(a*U-o*P+c*_)*F,t[9]=(n*P-e*U-r*_)*F,t[10]=(g*b-v*w+x*y)*F,t[11]=(f*w-u*b-p*y)*F,t[12]=(o*A-a*I-l*_)*F,t[13]=(e*I-n*A+s*_)*F,t[14]=(v*M-g*S-m*y)*F,t[15]=(u*S-f*M+d*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,g=r*f,v=a*u,m=a*f,x=o*f,y=l*c,M=l*u,w=l*f,S=n.x,b=n.y,C=n.z;return s[0]=(1-(v+x))*S,s[1]=(p+w)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(p-w)*b,s[5]=(1-(d+x))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+M)*C,s[9]=(m-y)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zr.set(s[0],s[1],s[2]).length(),o=Zr.set(s[4],s[5],s[6]).length(),l=Zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,u=1/o,f=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,e.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===wi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ua)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wi,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===wi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ua)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new N,Mi=new zt,l1=new N(0,0,0),c1=new N(1,1,1),Ns=new N,Yl=new N,Kn=new N,R0=new zt,P0=new $e,Hn=class i{static{h(this,"Euler")}constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return R0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(R0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return P0.setFromEuler(this),this.setFromQuaternion(P0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var pa=class{static{h(this,"Layers")}constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},h1=0,I0=new N,$r=new $e,ss=new zt,Zl=new N,eo=new N,u1=new N,f1=new $e,L0=new N(1,0,0),D0=new N(0,1,0),U0=new N(0,0,1),N0={type:"added"},d1={type:"removed"},Jr={type:"childadded",child:null},Ku={type:"childremoved",child:null},un=class i extends Hi{static{h(this,"Object3D")}constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Hn,n=new $e,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}h(r,"onRotationChange");function a(){e.setFromQuaternion(n,void 0,!1)}h(a,"onQuaternionChange"),e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new le}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(L0,t)}rotateY(t){return this.rotateOnAxis(D0,t)}rotateZ(t){return this.rotateOnAxis(U0,t)}translateOnAxis(t,e){return I0.copy(t).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(L0,t)}translateY(t){return this.translateOnAxis(D0,t)}translateZ(t){return this.translateOnAxis(U0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zl.copy(t):Zl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(eo,Zl,this.up):ss.lookAt(Zl,eo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(ss),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(N0),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d1),Ku.child=t,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(N0),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,u1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,f1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(h(r,"serialize"),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}h(a,"extractFromCache")}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new N(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends un{static{h(this,"Group")}constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},ma=class{static{h(this,"WebXRController")}constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Qu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}h(Qu,"hue2rgb");var it=class{static{h(this,"Color")}constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=s1(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Qu(a,r,t+1/3),this.g=Qu(a,r,t),this.b=Qu(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}h(n,"handleAlpha");let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=ha(t.r),this.g=ha(t.g),this.b=ha(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ve.workingToColorSpace(Fn.copy(this),t),Math.round(ge(Fn.r*255,0,255))*65536+Math.round(ge(Fn.g*255,0,255))*256+Math.round(ge(Fn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Xe){ve.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fs),this.setHSL(Fs.h+t,Fs.s+e,Fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fs),t.getHSL($l);let n=qu(Fs.h,$l.h,e),s=qu(Fs.s,$l.s,e),r=qu(Fs.l,$l.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new it;it.NAMES=Qp;var yo=class i{static{h(this,"FogExp2")}constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wr=class extends un{static{h(this,"Scene")}constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new N,rs=new N,ju=new N,as=new N,Kr=new N,Qr=new N,F0=new N,tf=new N,ef=new N,nf=new N,sf=new Oe,rf=new Oe,af=new Oe,hs=class i{static{h(this,"Triangle")}constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),rs.subVectors(n,e),ju.subVectors(t,e);let a=bi.dot(bi),o=bi.dot(rs),l=bi.dot(ju),c=rs.dot(rs),u=rs.dot(ju),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sf.setScalar(0),rf.setScalar(0),af.setScalar(0),sf.fromBufferAttribute(t,e),rf.fromBufferAttribute(t,n),af.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sf,r.x),a.addScaledVector(rf,r.y),a.addScaledVector(af,r.z),a}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),rs.subVectors(t,e),bi.cross(rs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),bi.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Kr.subVectors(s,n),Qr.subVectors(r,n),tf.subVectors(t,n);let l=Kr.dot(tf),c=Qr.dot(tf);if(l<=0&&c<=0)return e.copy(n);ef.subVectors(t,s);let u=Kr.dot(ef),f=Qr.dot(ef);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Kr,a);nf.subVectors(t,r);let p=Kr.dot(nf),g=Qr.dot(nf);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Qr,o);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return F0.subVectors(r,s),o=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(F0,o);let x=1/(m+v+d);return a=v*x,o=d*x,e.copy(n).addScaledVector(Kr,a).addScaledVector(Qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{static{h(this,"Box3")}constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jl.copy(n.boundingBox)),Jl.applyMatrix4(t.matrixWorld),this.union(Jl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),Kl.subVectors(this.max,no),jr.subVectors(t.a,no),ta.subVectors(t.b,no),ea.subVectors(t.c,no),Bs.subVectors(ta,jr),Os.subVectors(ea,ta),gr.subVectors(jr,ea);let e=[0,-Bs.z,Bs.y,0,-Os.z,Os.y,0,-gr.z,gr.y,Bs.z,0,-Bs.x,Os.z,0,-Os.x,gr.z,0,-gr.x,-Bs.y,Bs.x,0,-Os.y,Os.x,0,-gr.y,gr.x,0];return!of(e,jr,ta,ea,Kl)||(e=[1,0,0,0,1,0,0,0,1],!of(e,jr,ta,ea,Kl))?!1:(Ql.crossVectors(Bs,Os),e=[Ql.x,Ql.y,Ql.z],of(e,jr,ta,ea,Kl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new N,new N,new N,new N,new N,new N,new N,new N],Si=new N,Jl=new Ai,jr=new N,ta=new N,ea=new N,Bs=new N,Os=new N,gr=new N,no=new N,Kl=new N,Ql=new N,xr=new N;function of(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xr.fromArray(i,r);let o=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=t.dot(xr),c=e.dot(xr),u=n.dot(xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}h(of,"satForAxes");var us=m1();function m1(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}h(m1,"_generateTables");function g1(i){Math.abs(i)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),i=ge(i,-65504,65504),us.floatView[0]=i;let t=us.uint32View[0],e=t>>23&511;return us.baseTable[e]+((t&8388607)>>us.shiftTable[e])}h(g1,"toHalfFloat");function x1(i){let t=i>>10;return us.uint32View[0]=us.mantissaTable[us.offsetTable[t]+(i&1023)]+us.exponentTable[t],us.floatView[0]}h(x1,"fromHalfFloat");var Hs=class{static{h(this,"DataUtils")}static toHalfFloat(t){return g1(t)}static fromHalfFloat(t){return x1(t)}},hn=new N,jl=new et,_1=0,ie=class extends Hi{static{h(this,"BufferAttribute")}constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jl.fromBufferAttribute(this,e),jl.applyMatrix3(t),this.setXY(e,jl.x,jl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var Mo=class extends ie{static{h(this,"Uint16BufferAttribute")}constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bo=class extends ie{static{h(this,"Uint32BufferAttribute")}constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends ie{static{h(this,"Float32BufferAttribute")}constructor(t,e,n){super(new Float32Array(t),e,n)}},v1=new Ai,io=new N,lf=new N,ui=class{static{h(this,"Sphere")}constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):v1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(lf)),this.expandByPoint(io.copy(t.center).sub(lf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},y1=0,ci=new zt,cf=new un,na=new N,Qn=new Ai,so=new Ai,bn=new N,ue=class i extends Hi{static{h(this,"BufferGeometry")}constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n1(t)?bo:Mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return cf.lookAt(t),cf.updateMatrix(),this.applyMatrix4(cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];so.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Qn.min,so.min),Qn.expandByPoint(bn),bn.addVectors(Qn.max,so.max),Qn.expandByPoint(bn)):(Qn.expandByPoint(so.min),Qn.expandByPoint(so.max))}Qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bn.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(t,c),bn.add(na)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new N,l[_]=new N;let c=new N,u=new N,f=new N,d=new et,p=new et,g=new et,v=new N,m=new N;function x(_,A,P){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,_),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,P),u.sub(c),f.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),o[_].add(v),o[A].add(v),o[P].add(v),l[_].add(m),l[A].add(m),l[P].add(m))}h(x,"handleTriangle");let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,A=y.length;_<A;++_){let P=y[_],I=P.start,U=P.count;for(let G=I,k=I+U;G<k;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new N,w=new N,S=new N,b=new N;function C(_){S.fromBufferAttribute(s,_),b.copy(S);let A=o[_];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),w.crossVectors(b,A);let I=w.dot(l[_])<0?-1:1;a.setXYZW(_,M.x,M.y,M.z,I)}h(C,"handleVertex");for(let _=0,A=y.length;_<A;++_){let P=y[_],I=P.start,U=P.count;for(let G=I,k=I+U;G<k;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let x=0;x<u;x++)d[g++]=c[p++]}return new ie(d,u,f)}if(h(t,"convertBufferAttribute"),this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{static{h(this,"InterleavedBuffer")}constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new N,Tr=class i{static{h(this,"InterleavedBufferAttribute")}constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ki(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},M1=0,fi=class extends Hi{static{h(this,"Material")}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=ds,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==Vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(h(s,"extractFromCache"),e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jn=class extends fi{static{h(this,"SpriteMaterial")}constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ia,ro=new N,sa=new N,ra=new N,aa=new et,ao=new et,jp=new zt,tc=new N,oo=new N,ec=new N,B0=new et,hf=new et,O0=new et,di=class extends un{static{h(this,"Sprite")}constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ga(e,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Tr(n,3,0,!1)),ia.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=ia,this.material=t,this.center=new et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),jp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;nc(tc.set(-.5,-.5,0),ra,a,sa,s,r),nc(oo.set(.5,-.5,0),ra,a,sa,s,r),nc(ec.set(.5,.5,0),ra,a,sa,s,r),B0.set(0,0),hf.set(1,0),O0.set(1,1);let o=t.ray.intersectTriangle(tc,oo,ec,!1,ro);if(o===null&&(nc(oo.set(-.5,.5,0),ra,a,sa,s,r),hf.set(0,1),o=t.ray.intersectTriangle(tc,ec,oo,!1,ro),o===null))return;let l=t.ray.origin.distanceTo(ro);l<t.near||l>t.far||e.push({distance:l,point:ro.clone(),uv:hs.getInterpolation(ro,tc,oo,ec,B0,hf,O0,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function nc(i,t,e,n,s,r){aa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ao.x=r*aa.x-s*aa.y,ao.y=s*aa.x+r*aa.y):ao.copy(aa),i.copy(t),i.x+=ao.x,i.y+=ao.y,i.applyMatrix4(jp)}h(nc,"transformVertex");var ls=new N,uf=new N,ic=new N,zs=new N,ff=new N,sc=new N,df=new N,Ws=class{static{h(this,"Ray")}constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uf.copy(t).add(e).multiplyScalar(.5),ic.copy(e).sub(t).normalize(),zs.copy(this.origin).sub(uf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ic),o=zs.dot(this.direction),l=-zs.dot(ic),c=zs.lengthSq(),u=Math.abs(1-a*a),f,d,p,g;if(u>0)if(f=a*l-o,d=a*o-l,g=r*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uf).addScaledVector(ic,d),p}intersectSphere(t,e){ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){ff.subVectors(e,t),sc.subVectors(n,t),df.crossVectors(ff,sc);let a=this.direction.dot(df),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zs.subVectors(this.origin,t);let l=o*this.direction.dot(sc.crossVectors(zs,sc));if(l<0)return null;let c=o*this.direction.dot(ff.cross(zs));if(c<0||l+c>a)return null;let u=-o*zs.dot(df);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends fi{static{h(this,"MeshBasicMaterial")}constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},z0=new zt,_r=new Ws,rc=new ui,k0=new N,ac=new N,oc=new N,lc=new N,pf=new N,cc=new N,V0=new N,hc=new N,Xt=class extends un{static{h(this,"Mesh")}constructor(t=new ue,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){cc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(pf.fromBufferAttribute(f,t),a?cc.addScaledVector(pf,u):cc.addScaledVector(pf.sub(e),u))}e.add(cc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(rc.containsPoint(_r.origin)===!1&&(_r.intersectSphere(rc,k0)===null||_r.origin.distanceToSquared(k0)>(t.far-t.near)**2))&&(z0.copy(r).invert(),_r.copy(t.ray).applyMatrix4(z0),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],x=a[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,S=M;w<S;w+=3){let b=o.getX(w),C=o.getX(w+1),_=o.getX(w+2);s=uc(this,x,t,n,c,u,f,b,C,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let y=o.getX(m),M=o.getX(m+1),w=o.getX(m+2);s=uc(this,a,t,n,c,u,f,y,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],x=a[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,S=M;w<S;w+=3){let b=w,C=w+1,_=w+2;s=uc(this,x,t,n,c,u,f,b,C,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let y=m,M=m+1,w=m+2;s=uc(this,a,t,n,c,u,f,y,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function b1(i,t,e,n,s,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ti,o),l===null)return null;hc.copy(o),hc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hc);return c<e.near||c>e.far?null:{distance:c,point:hc.clone(),object:i}}h(b1,"checkIntersection$1");function uc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ac),i.getVertexPosition(l,oc),i.getVertexPosition(c,lc);let u=b1(i,t,e,n,ac,oc,lc,V0);if(u){let f=new N;hs.getBarycoord(V0,ac,oc,lc,f),s&&(u.uv=hs.getInterpolatedAttribute(s,o,l,c,f,new et)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,l,c,f,new et)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,l,c,f,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};hs.getNormal(ac,oc,lc,d.normal),u.face=d,u.barycoord=f}return u}h(uc,"checkGeometryIntersection");var lo=new Oe,G0=new Oe,H0=new Oe,S1=new Oe,W0=new zt,fc=new N,mf=new ui,X0=new zt,gf=new Ws,So=class extends Xt{static{h(this,"SkinnedMesh")}constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sf,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fc),this.boundingSphere.expandByPoint(fc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mf.copy(this.boundingSphere),mf.applyMatrix4(s),t.ray.intersectsSphere(mf)!==!1&&(X0.copy(s).invert(),gf.copy(t.ray).applyMatrix4(X0),!(this.boundingBox!==null&&gf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Oe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;G0.fromBufferAttribute(s.attributes.skinIndex,t),H0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(lo.copy(e),e.set(0,0,0,0)):(lo.set(...e,1),e.set(0,0,0)),lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=H0.getComponent(r);if(a!==0){let o=G0.getComponent(r);W0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(S1.copy(lo).applyMatrix4(W0),a)}}return e.isVector4&&(e.w=lo.w),e.applyMatrix4(this.bindMatrixInverse)}},xa=class extends un{static{h(this,"Bone")}constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends Gn{static{h(this,"DataTexture")}constructor(t=null,e=1,n=1,s,r,a,o,l,c=Sn,u=Sn,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},q0=new zt,w1=new zt,wo=class i{static{h(this,"Skeleton")}constructor(t=[],e=[]){this.uuid=Vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:w1;q0.multiplyMatrices(o,e[r]),q0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ar(e,t,t,si,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Wt("Skeleton: No bone found with UUID:",r),a=new xa),this.bones.push(a),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},To=class extends ie{static{h(this,"InstancedBufferAttribute")}constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oa=new zt,Y0=new zt,dc=[],Z0=new Ai,T1=new zt,co=new Xt,ho=new ui,Xs=class extends Xt{static{h(this,"InstancedMesh")}constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,T1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),Z0.copy(t.boundingBox).applyMatrix4(oa),this.boundingBox.union(Z0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),ho.copy(t.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),Y0.multiplyMatrices(n,oa),co.matrixWorld=Y0,co.raycast(t,dc);for(let a=0,o=dc.length;a<o;a++){let l=dc[a];l.instanceId=r,l.object=this,e.push(l)}dc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,vh,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xf=new N,A1=new N,E1=new le,zi=class{static{h(this,"Plane")}constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xf.subVectors(n,e).cross(A1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||E1.getNormalMatrix(t),s=this.coplanarPoint(xf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new ui,C1=new et(.5,.5),pc=new N,_a=class{static{h(this,"Frustum")}constructor(t=new zi,e=new zi,n=new zi,s=new zi,r=new zi,a=new zi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],g=r[8],v=r[9],m=r[10],x=r[11],y=r[12],M=r[13],w=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,x-g,S-y).normalize(),s[1].setComponents(c+a,p+u,x+g,S+y).normalize(),s[2].setComponents(c+o,p+f,x+v,S+M).normalize(),s[3].setComponents(c-o,p-f,x-v,S-M).normalize(),n)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,p-d,x-m,S-w).normalize();else if(s[4].setComponents(c-l,p-d,x-m,S-w).normalize(),e===wi)s[5].setComponents(c+l,p+d,x+m,S+w).normalize();else if(e===ua)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(t){vr.center.set(0,0,0);let e=C1.distanceTo(t.center);return vr.radius=.7071067811865476+e,vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pc.x=s.normal.x>0?t.max.x:t.min.x,pc.y=s.normal.y>0?t.max.y:t.min.y,pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var va=class extends fi{static{h(this,"LineBasicMaterial")}constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gc=new N,Hc=new N,$0=new zt,uo=new Ws,mc=new ui,_f=new N,J0=new N,Wc=class extends un{static{h(this,"Line")}constructor(t=new ue,e=new va){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Gc.fromBufferAttribute(e,s-1),Hc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Gc.distanceTo(Hc);t.setAttribute("lineDistance",new $t(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,t.ray.intersectsSphere(mc)===!1)return;$0.copy(s).invert(),uo.copy(t.ray).applyMatrix4($0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=u.getX(v),y=u.getX(v+1),M=gc(this,t,uo,l,x,y,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),x=gc(this,t,uo,l,v,m,g-1);x&&e.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let x=gc(this,t,uo,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=gc(this,t,uo,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Gc.fromBufferAttribute(o,s),Hc.fromBufferAttribute(o,r),e.distanceSqToSegment(Gc,Hc,_f,J0)>n)return;_f.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_f);if(!(c<t.near||c>t.far))return{distance:c,point:J0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}h(gc,"checkIntersection");var K0=new N,Q0=new N,Ao=class extends Wc{static{h(this,"LineSegments")}constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)K0.fromBufferAttribute(e,s),Q0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+K0.distanceTo(Q0);t.setAttribute("lineDistance",new $t(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xc=class extends fi{static{h(this,"PointsMaterial")}constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},j0=new zt,Rf=new Ws,xc=new ui,_c=new N,Er=class extends un{static{h(this,"Points")}constructor(t=new ue,e=new Xc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,t.ray.intersectsSphere(xc)===!1)return;j0.copy(s).invert(),Rf.copy(t.ray).applyMatrix4(j0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){let m=c.getX(g);_c.fromBufferAttribute(f,m),tp(_c,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,v=p;g<v;g++)_c.fromBufferAttribute(f,g),tp(_c,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tp(i,t,e,n,s,r,a){let o=Rf.distanceSqToPoint(i);if(o<e){let l=new N;Rf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}h(tp,"testPoint");var Eo=class extends Gn{static{h(this,"CubeTexture")}constructor(t=[],e=er,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},je=class extends Gn{static{h(this,"CanvasTexture")}constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends Gn{static{h(this,"DepthTexture")}constructor(t,e,n=Pi,s,r,a,o=Sn,l=Sn,c,u=Gi,f=1){if(u!==Gi&&u!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new da(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qc=class extends ms{static{h(this,"CubeDepthTexture")}constructor(t,e=Pi,n=er,s,r,a=Sn,o=Sn,l,c=Gi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Co=class extends Gn{static{h(this,"ExternalTexture")}constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ei=class i extends ue{static{h(this,"BoxGeometry")}constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function g(v,m,x,y,M,w,S,b,C,_,A){let P=w/C,I=S/_,U=w/2,G=S/2,k=b/2,F=C+1,z=_+1,H=0,rt=0,ct=new N;for(let dt=0;dt<z;dt++){let Pt=dt*I-G;for(let Lt=0;Lt<F;Lt++){let Jt=Lt*P-U;ct[v]=Jt*y,ct[m]=Pt*M,ct[x]=k,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[x]=b>0?1:-1,u.push(ct.x,ct.y,ct.z),f.push(Lt/C),f.push(1-dt/_),H+=1}}for(let dt=0;dt<_;dt++)for(let Pt=0;Pt<C;Pt++){let Lt=d+Pt+F*dt,Jt=d+Pt+F*(dt+1),be=d+(Pt+1)+F*(dt+1),re=d+(Pt+1)+F*dt;l.push(Lt,Jt,re),l.push(Jt,be,re),rt+=6}o.addGroup(p,rt,A),p+=rt,d+=H}h(g,"buildPlane")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class i extends ue{static{h(this,"CircleGeometry")}constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,u=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fn=class i extends ue{static{h(this,"CylinderGeometry")}constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],g=0,v=[],m=n/2,x=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function y(){let w=new N,S=new N,b=0,C=(e-t)/n;for(let _=0;_<=r;_++){let A=[],P=_/r,I=P*(e-t)+t;for(let U=0;U<=s;U++){let G=U/s,k=G*l+o,F=Math.sin(k),z=Math.cos(k);S.x=I*F,S.y=-P*n+m,S.z=I*z,f.push(S.x,S.y,S.z),w.set(F,C,z).normalize(),d.push(w.x,w.y,w.z),p.push(G,1-P),A.push(g++)}v.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let P=v[A][_],I=v[A+1][_],U=v[A+1][_+1],G=v[A][_+1];(t>0||A!==0)&&(u.push(P,I,G),b+=3),(e>0||A!==r-1)&&(u.push(I,U,G),b+=3)}c.addGroup(x,b,0),x+=b}h(y,"generateTorso");function M(w){let S=g,b=new et,C=new N,_=0,A=w===!0?t:e,P=w===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let k=U/s*l+o,F=Math.cos(k),z=Math.sin(k);C.x=A*z,C.y=m*P,C.z=A*F,f.push(C.x,C.y,C.z),d.push(0,P,0),b.x=F*.5+.5,b.y=z*.5*P+.5,p.push(b.x,b.y),g++}for(let U=0;U<s;U++){let G=S+U,k=I+U;w===!0?u.push(k,k+1,G):u.push(k+1,k,G),_+=3}c.addGroup(x,_,w===!0?1:2),x+=_}h(M,"generateCap")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pi=class i extends fn{static{h(this,"ConeGeometry")}constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class i extends ue{static{h(this,"PolyhedronGeometry")}constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new N,w=new N,S=new N;for(let b=0;b<e.length;b+=3)p(e[b+0],M),p(e[b+1],w),p(e[b+2],S),l(M,w,S,y)}h(o,"subdivide");function l(y,M,w,S){let b=S+1,C=[];for(let _=0;_<=b;_++){C[_]=[];let A=y.clone().lerp(w,_/b),P=M.clone().lerp(w,_/b),I=b-_;for(let U=0;U<=I;U++)U===0&&_===b?C[_][U]=A:C[_][U]=A.clone().lerp(P,U/I)}for(let _=0;_<b;_++)for(let A=0;A<2*(b-_)-1;A++){let P=Math.floor(A/2);A%2===0?(d(C[_][P+1]),d(C[_+1][P]),d(C[_][P])):(d(C[_][P+1]),d(C[_+1][P+1]),d(C[_+1][P]))}}h(l,"subdivideFace");function c(y){let M=new N;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(y),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}h(c,"applyRadius");function u(){let y=new N;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let w=m(y)/2/Math.PI+.5,S=x(y)/Math.PI+.5;a.push(w,1-S)}g(),f()}h(u,"generateUVs");function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],w=a[y+2],S=a[y+4],b=Math.max(M,w,S),C=Math.min(M,w,S);b>.9&&C<.1&&(M<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}h(f,"correctSeam");function d(y){r.push(y.x,y.y,y.z)}h(d,"pushVertex");function p(y,M){let w=y*3;M.x=t[w+0],M.y=t[w+1],M.z=t[w+2]}h(p,"getVertexByIndex");function g(){let y=new N,M=new N,w=new N,S=new N,b=new et,C=new et,_=new et;for(let A=0,P=0;A<r.length;A+=9,P+=6){y.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),w.set(r[A+6],r[A+7],r[A+8]),b.set(a[P+0],a[P+1]),C.set(a[P+2],a[P+3]),_.set(a[P+4],a[P+5]),S.copy(y).add(M).add(w).divideScalar(3);let I=m(S);v(b,P+0,y,I),v(C,P+2,M,I),v(_,P+4,w,I)}}h(g,"correctUVs");function v(y,M,w,S){S<0&&y.x===1&&(a[M]=y.x-1),w.x===0&&w.z===0&&(a[M]=S/2/Math.PI+.5)}h(v,"correctUV");function m(y){return Math.atan2(y.z,-y.x)}h(m,"azimuth");function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}h(x,"inclination")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Po=class i extends Ro{static{h(this,"DodecahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class{static{h(this,"Curve")}constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new zt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ya=class extends ti{static{h(this,"EllipseCurve")}constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends ya{static{h(this,"ArcCurve")}constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return h(s,"init"),{initCatmullRom:h(function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},"initCatmullRom"),initNonuniformCatmullRom:h(function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,s(a,o,d,p)},"initNonuniformCatmullRom"),calc:h(function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o},"calc")}}h(Kf,"CubicPoly");var ep=new N,np=new N,vf=new Kf,yf=new Kf,Mf=new Kf,Ci=class extends ti{static{h(this,"CatmullRomCurve3")}constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(np.subVectors(s[0],s[1]).add(s[0]),c=np);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),vf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,g,v,m),yf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,g,v,m),Mf.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),yf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Mf.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(vf.calc(l),yf.calc(l),Mf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ip(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}h(ip,"CatmullRom");function R1(i,t){let e=1-i;return e*e*t}h(R1,"QuadraticBezierP0");function P1(i,t){return 2*(1-i)*i*t}h(P1,"QuadraticBezierP1");function I1(i,t){return i*i*t}h(I1,"QuadraticBezierP2");function po(i,t,e,n){return R1(i,t)+P1(i,e)+I1(i,n)}h(po,"QuadraticBezier");function L1(i,t){let e=1-i;return e*e*e*t}h(L1,"CubicBezierP0");function D1(i,t){let e=1-i;return 3*e*e*i*t}h(D1,"CubicBezierP1");function U1(i,t){return 3*(1-i)*i*i*t}h(U1,"CubicBezierP2");function N1(i,t){return i*i*i*t}h(N1,"CubicBezierP3");function mo(i,t,e,n,s){return L1(i,t)+D1(i,e)+U1(i,n)+N1(i,s)}h(mo,"CubicBezier");var Io=class extends ti{static{h(this,"CubicBezierCurve")}constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(t,s.x,r.x,a.x,o.x),mo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends ti{static{h(this,"CubicBezierCurve3")}constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(t,s.x,r.x,a.x,o.x),mo(t,s.y,r.y,a.y,o.y),mo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends ti{static{h(this,"LineCurve")}constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends ti{static{h(this,"LineCurve3")}constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends ti{static{h(this,"QuadraticBezierCurve")}constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(po(t,s.x,r.x,a.x),po(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends ti{static{h(this,"QuadraticBezierCurve3")}constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(po(t,s.x,r.x,a.x),po(t,s.y,r.y,a.y),po(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends ti{static{h(this,"SplineCurve")}constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ip(o,l.x,c.x,u.x,f.x),ip(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Ci,CubicBezierCurve:Io,CubicBezierCurve3:Zc,EllipseCurve:ya,LineCurve:Lo,LineCurve3:$c,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Uo,SplineCurve:No}),Kc=class extends ti{static{h(this,"CurvePath")}constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jc[s.type]().fromJSON(s))}return this}},gs=class extends Kc{static{h(this,"Path")}constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lo(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Do(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Io(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new No(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ya(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xs=class extends gs{static{h(this,"Shape")}constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gs().fromJSON(s))}return this}};function F1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=V1(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let d=e;d<s;d+=e){let p=i[d],g=i[d+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Fo(r,a,e,o,l,c,0),a}h(F1,"earcut");function tm(i,t,e,n,s){let r;if(s===Q1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=sp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=sp(a/n|0,i[a],i[a+1],r);return r&&Ma(r,r.next)&&(Oo(r),r=r.next),r}h(tm,"linkedList");function Cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ma(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}h(Cr,"filterPoints");function Fo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&q1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?O1(i,n,s,r):B1(i)){t.push(l.i,i.i,c.i),Oo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=z1(Cr(i),t),Fo(i,t,e,n,s,r,2)):a===2&&k1(i,t,e,n,s,r):Fo(Cr(i),t,e,n,s,r,1);break}}}h(Fo,"earcutLinked");function B1(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=p&&fo(s,o,r,l,a,c,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}h(B1,"isEar");function O1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(u,f,d),v=Math.max(o,l,c),m=Math.max(u,f,d),x=Pf(p,g,t,e,n),y=Pf(v,m,t,e,n),M=i.prevZ,w=i.nextZ;for(;M&&M.z>=x&&w&&w.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&fo(o,u,l,f,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=p&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&fo(o,u,l,f,c,d,w.x,w.y)&&Ke(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=x;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&fo(o,u,l,f,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=y;){if(w.x>=p&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&fo(o,u,l,f,c,d,w.x,w.y)&&Ke(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}h(O1,"isEarHashed");function z1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ma(n,s)&&nm(n,e,e.next,s)&&Bo(n,s)&&Bo(s,n)&&(t.push(n.i,e.i,s.i),Oo(e),Oo(e.next),e=i=s),e=e.next}while(e!==i);return Cr(e)}h(z1,"cureLocalIntersections");function k1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$1(a,o)){let l=im(a,o);a=Cr(a,a.next),l=Cr(l,l.next),Fo(a,t,e,n,s,r,0),Fo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}h(k1,"splitEarcut");function V1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=tm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Z1(c))}s.sort(G1);for(let r=0;r<s.length;r++)e=H1(s[r],e);return e}h(V1,"eliminateHoles");function G1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}h(G1,"compareXYSlope");function H1(i,t){let e=W1(i,t);if(!e)return t;let n=im(e,i);return Cr(n,n.next),Cr(e,e.next)}h(H1,"eliminateHole");function W1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ma(i,e))return e;do{if(Ma(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&em(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Bo(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&X1(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}h(W1,"findHoleBridge");function X1(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}h(X1,"sectorContainsSector");function q1(i,t,e,n){let s=i;do s.z===0&&(s.z=Pf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y1(s)}h(q1,"indexCurve");function Y1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}h(Y1,"sortLinked");function Pf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}h(Pf,"zOrder");function Z1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}h(Z1,"getLeftmost");function em(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}h(em,"pointInTriangle");function fo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&em(i,t,e,n,s,r,a,o)}h(fo,"pointInTriangleExceptFirst");function $1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!J1(i,t)&&(Bo(i,t)&&Bo(t,i)&&K1(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Ma(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}h($1,"isValidDiagonal");function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}h(Ke,"area");function Ma(i,t){return i.x===t.x&&i.y===t.y}h(Ma,"equals");function nm(i,t,e,n){let s=yc(Ke(i,t,e)),r=yc(Ke(i,t,n)),a=yc(Ke(e,n,i)),o=yc(Ke(e,n,t));return!!(s!==r&&a!==o||s===0&&vc(i,e,t)||r===0&&vc(i,n,t)||a===0&&vc(e,i,n)||o===0&&vc(e,t,n))}h(nm,"intersects");function vc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}h(vc,"onSegment");function yc(i){return i>0?1:i<0?-1:0}h(yc,"sign");function J1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}h(J1,"intersectsPolygon");function Bo(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}h(Bo,"locallyInside");function K1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}h(K1,"middleInside");function im(i,t){let e=If(i.i,i.x,i.y),n=If(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}h(im,"splitPolygon");function sp(i,t,e,n){let s=If(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}h(sp,"insertNode");function Oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}h(Oo,"removeNode");function If(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}h(If,"createNode");function Q1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}h(Q1,"signedArea");var Lf=class{static{h(this,"Earcut")}static triangulate(t,e,n=2){return F1(t,e,n)}},Mr=class i{static{h(this,"ShapeUtils")}static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rp(t),ap(n,t);let a=t.length;e.forEach(rp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ap(n,e[l]);let o=Lf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}h(rp,"removeDupEndPts");function ap(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}h(ap,"addContour");var Ys=class i extends ue{static{h(this,"ExtrudeGeometry")}constructor(t=new xs([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:j1,M,w=!1,S,b,C,_;if(x){M=x.getSpacedPoints(u),w=!0,d=!1;let st=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(u,st),b=new N,C=new N,_=new N}d||(m=0,p=0,g=0,v=0);let A=o.extractPoints(c),P=A.shape,I=A.holes;if(!Mr.isClockWise(P)){P=P.reverse();for(let st=0,ut=I.length;st<ut;st++){let at=I[st];Mr.isClockWise(at)&&(I[st]=at.reverse())}}function G(st){let at=10000000000000001e-36,At=st[0];for(let bt=1;bt<=st.length;bt++){let ee=bt%st.length,B=st[ee],ae=B.x-At.x,kt=B.y-At.y,ne=ae*ae+kt*kt,ft=Math.max(Math.abs(B.x),Math.abs(B.y),Math.abs(At.x),Math.abs(At.y)),Ie=at*ft*ft;if(ne<=Ie){st.splice(ee,1),bt--;continue}At=B}}h(G,"mergeOverlappingPoints"),G(P),I.forEach(G);let k=I.length,F=P;for(let st=0;st<k;st++){let ut=I[st];P=P.concat(ut)}function z(st,ut,at){return ut||Zt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ut,at)}h(z,"scalePt2");let H=P.length;function rt(st,ut,at){let At,bt,ee,B=st.x-ut.x,ae=st.y-ut.y,kt=at.x-st.x,ne=at.y-st.y,ft=B*B+ae*ae,Ie=B*ne-ae*kt;if(Math.abs(Ie)>Number.EPSILON){let L=Math.sqrt(ft),T=Math.sqrt(kt*kt+ne*ne),X=ut.x-ae/L,j=ut.y+B/L,ot=at.x-ne/T,pt=at.y+kt/T,vt=((ot-X)*ne-(pt-j)*kt)/(B*ne-ae*kt);At=X+B*vt-st.x,bt=j+ae*vt-st.y;let J=At*At+bt*bt;if(J<=2)return new et(At,bt);ee=Math.sqrt(J/2)}else{let L=!1;B>Number.EPSILON?kt>Number.EPSILON&&(L=!0):B<-Number.EPSILON?kt<-Number.EPSILON&&(L=!0):Math.sign(ae)===Math.sign(ne)&&(L=!0),L?(At=-ae,bt=B,ee=Math.sqrt(ft)):(At=B,bt=ae,ee=Math.sqrt(ft/2))}return new et(At/ee,bt/ee)}h(rt,"getBevelVec");let ct=[];for(let st=0,ut=F.length,at=ut-1,At=st+1;st<ut;st++,at++,At++)at===ut&&(at=0),At===ut&&(At=0),ct[st]=rt(F[st],F[at],F[At]);let dt=[],Pt,Lt=ct.concat();for(let st=0,ut=k;st<ut;st++){let at=I[st];Pt=[];for(let At=0,bt=at.length,ee=bt-1,B=At+1;At<bt;At++,ee++,B++)ee===bt&&(ee=0),B===bt&&(B=0),Pt[At]=rt(at[At],at[ee],at[B]);dt.push(Pt),Lt=Lt.concat(Pt)}let Jt;if(m===0)Jt=Mr.triangulateShape(F,I);else{let st=[],ut=[];for(let at=0;at<m;at++){let At=at/m,bt=p*Math.cos(At*Math.PI/2),ee=g*Math.sin(At*Math.PI/2)+v;for(let B=0,ae=F.length;B<ae;B++){let kt=z(F[B],ct[B],ee);Gt(kt.x,kt.y,-bt),At===0&&st.push(kt)}for(let B=0,ae=k;B<ae;B++){let kt=I[B];Pt=dt[B];let ne=[];for(let ft=0,Ie=kt.length;ft<Ie;ft++){let L=z(kt[ft],Pt[ft],ee);Gt(L.x,L.y,-bt),At===0&&ne.push(L)}At===0&&ut.push(ne)}}Jt=Mr.triangulateShape(st,ut)}let be=Jt.length,re=g+v;for(let st=0;st<H;st++){let ut=d?z(P[st],Lt[st],re):P[st];w?(C.copy(S.normals[0]).multiplyScalar(ut.x),b.copy(S.binormals[0]).multiplyScalar(ut.y),_.copy(M[0]).add(C).add(b),Gt(_.x,_.y,_.z)):Gt(ut.x,ut.y,0)}for(let st=1;st<=u;st++)for(let ut=0;ut<H;ut++){let at=d?z(P[ut],Lt[ut],re):P[ut];w?(C.copy(S.normals[st]).multiplyScalar(at.x),b.copy(S.binormals[st]).multiplyScalar(at.y),_.copy(M[st]).add(C).add(b),Gt(_.x,_.y,_.z)):Gt(at.x,at.y,f/u*st)}for(let st=m-1;st>=0;st--){let ut=st/m,at=p*Math.cos(ut*Math.PI/2),At=g*Math.sin(ut*Math.PI/2)+v;for(let bt=0,ee=F.length;bt<ee;bt++){let B=z(F[bt],ct[bt],At);Gt(B.x,B.y,f+at)}for(let bt=0,ee=I.length;bt<ee;bt++){let B=I[bt];Pt=dt[bt];for(let ae=0,kt=B.length;ae<kt;ae++){let ne=z(B[ae],Pt[ae],At);w?Gt(ne.x,ne.y+M[u-1].y,M[u-1].x+at):Gt(ne.x,ne.y,f+at)}}}nt(),wt();function nt(){let st=s.length/3;if(d){let ut=0,at=H*ut;for(let At=0;At<be;At++){let bt=Jt[At];jt(bt[2]+at,bt[1]+at,bt[0]+at)}ut=u+m*2,at=H*ut;for(let At=0;At<be;At++){let bt=Jt[At];jt(bt[0]+at,bt[1]+at,bt[2]+at)}}else{for(let ut=0;ut<be;ut++){let at=Jt[ut];jt(at[2],at[1],at[0])}for(let ut=0;ut<be;ut++){let at=Jt[ut];jt(at[0]+H*u,at[1]+H*u,at[2]+H*u)}}n.addGroup(st,s.length/3-st,0)}h(nt,"buildLidFaces");function wt(){let st=s.length/3,ut=0;gt(F,ut),ut+=F.length;for(let at=0,At=I.length;at<At;at++){let bt=I[at];gt(bt,ut),ut+=bt.length}n.addGroup(st,s.length/3-st,1)}h(wt,"buildSideFaces");function gt(st,ut){let at=st.length;for(;--at>=0;){let At=at,bt=at-1;bt<0&&(bt=st.length-1);for(let ee=0,B=u+m*2;ee<B;ee++){let ae=H*ee,kt=H*(ee+1),ne=ut+At+ae,ft=ut+bt+ae,Ie=ut+bt+kt,L=ut+At+kt;Kt(ne,ft,Ie,L)}}}h(gt,"sidewalls");function Gt(st,ut,at){l.push(st),l.push(ut),l.push(at)}h(Gt,"v");function jt(st,ut,at){Te(st),Te(ut),Te(at);let At=s.length/3,bt=y.generateTopUV(n,s,At-3,At-2,At-1);te(bt[0]),te(bt[1]),te(bt[2])}h(jt,"f3");function Kt(st,ut,at,At){Te(st),Te(ut),Te(At),Te(ut),Te(at),Te(At);let bt=s.length/3,ee=y.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);te(ee[0]),te(ee[1]),te(ee[3]),te(ee[1]),te(ee[2]),te(ee[3])}h(Kt,"f4");function Te(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}h(Te,"addVertex");function te(st){r.push(st.x),r.push(st.y)}h(te,"addUV")}h(a,"addShape")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jc[s.type]().fromJSON(s)),new i(n,t.options)}},j1={generateTopUV:h(function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,u)]},"generateTopUV"),generateSideWallUV:h(function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-f),new et(d,1-g),new et(v,1-x)]:[new et(o,1-l),new et(u,1-f),new et(p,1-g),new et(m,1-x)]},"generateSideWallUV")};function tx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}h(tx,"toJSON$1");var Zs=class i extends Ro{static{h(this,"IcosahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},zo=class i extends ue{static{h(this,"LatheGeometry")}constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new N,d=new et,p=new N,g=new N,v=new N,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,p.x=x*1,p.y=-m,p.z=x*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,p.x=x*1,p.y=-m,p.z=x*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=e;y++){let M=n+y*u*s,w=Math.sin(M),S=Math.cos(M);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*w,f.y=t[b].y,f.z=t[b].x*S,a.push(f.x,f.y,f.z),d.x=y/e,d.y=b/(t.length-1),o.push(d.x,d.y);let C=l[3*b+0]*w,_=l[3*b+1],A=l[3*b+0]*S;c.push(C,_,A)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let w=M+y*t.length,S=w,b=w+t.length,C=w+t.length+1,_=w+1;r.push(S,b,_),r.push(C,_,b)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var dn=class i extends ue{static{h(this,"PlaneGeometry")}constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let x=0;x<u;x++){let y=x*d-a;for(let M=0;M<c;M++){let w=M*f-r;g.push(w,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let M=y+c*x,w=y+c*(x+1),S=y+1+c*(x+1),b=y+1+c*x;p.push(M,w,b),p.push(w,S,b)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$s=class i extends ue{static{h(this,"RingGeometry")}constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,p=new N,g=new et;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let x=r+m/n*a;p.x=f*Math.cos(x),p.y=f*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}f+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let x=0;x<n;x++){let y=x+m,M=y,w=y+n+1,S=y+n+2,b=y+1;o.push(M,w,b),o.push(w,S,b)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ei=class i extends ue{static{h(this,"SphereGeometry")}constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new N,d=new N,p=[],g=[],v=[],m=[];for(let x=0;x<=n;x++){let y=[],M=x/n,w=0;x===0&&a===0?w=.5/e:x===n&&l===Math.PI&&(w=-.5/e);for(let S=0;S<=e;S++){let b=S/e;f.x=-t*Math.cos(s+b*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+b*r)*Math.sin(a+M*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(b+w,1-M),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let M=u[x][y+1],w=u[x][y],S=u[x+1][y],b=u[x+1][y+1];(x!==0||a>0)&&p.push(M,w,b),(x!==n-1||l<Math.PI)&&p.push(w,S,b)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Js=class i extends ue{static{h(this,"TorusGeometry")}constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new N,p=new N,g=new N;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let x=0;x<=s;x++){let y=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),f.push(x/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,w=(s+1)*v+m;l.push(x,y,w),l.push(y,M,w)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _s=class i extends ue{static{h(this,"TubeGeometry")}constructor(t=new Uo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new et,u=new N,f=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),x()}h(v,"generateBufferData");function m(M){u=t.getPointAt(M/e,u);let w=a.normals[M],S=a.binormals[M];for(let b=0;b<=s;b++){let C=b/s*Math.PI*2,_=Math.sin(C),A=-Math.cos(C);l.x=A*w.x+_*S.x,l.y=A*w.y+_*S.y,l.z=A*w.z+_*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}h(m,"generateSegment");function x(){for(let M=1;M<=e;M++)for(let w=1;w<=s;w++){let S=(s+1)*(M-1)+(w-1),b=(s+1)*M+(w-1),C=(s+1)*M+w,_=(s+1)*(M-1)+w;g.push(S,b,_),g.push(b,C,_)}}h(x,"generateIndices");function y(){for(let M=0;M<=e;M++)for(let w=0;w<=s;w++)c.x=M/e,c.y=w/s,p.push(c.x,c.y)}h(y,"generateUVs")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(op(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}h(Ur,"cloneUniforms");function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ur(i[e]);for(let s in n)t[s]=n[s]}return t}h(Bn,"mergeUniforms");function op(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}h(op,"isThreeObject");function ex(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}h(ex,"cloneUniformsGroups");function Qf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}h(Qf,"getUnlitUniformColorSpace");var ys={clone:Ur,merge:Bn},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends fi{static{h(this,"ShaderMaterial")}constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=ex(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ba=class extends Re{static{h(this,"RawShaderMaterial")}constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends fi{static{h(this,"MeshStandardMaterial")}constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ko=class extends ze{static{h(this,"MeshPhysicalMaterial")}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:h(function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},"get"),set:h(function(e){this.ior=(1+.4*e)/(1-.4*e)},"set")}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Vo=class extends fi{static{h(this,"MeshPhongMaterial")}constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new it(16777215),this.specular=new it(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=dh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qc=class extends fi{static{h(this,"MeshDepthMaterial")}constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jc=class extends fi{static{h(this,"MeshDistanceMaterial")}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}h(Mc,"convertArray");var Ks=class{static{h(this,"Interpolant")}constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends Ks{static{h(this,"CubicInterpolant")}constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Af:r=t,o=2*e-n;break;case Ef:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Af:a=t,l=2*n-e;break;case Ef:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,x=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-p)*m+(1.5+p)*v+.5*g,w=p*m-p*v;for(let S=0;S!==o;++S)r[S]=x*a[u+S]+y*a[c+S]+M*a[l+S]+w*a[f+S];return r}},eh=class extends Ks{static{h(this,"LinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},nh=class extends Ks{static{h(this,"DiscreteInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ih=class extends Ks{static{h(this,"BezierInterpolant")}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.settings||this.DefaultSettings_,f=u.inTangents,d=u.outTangents;if(!f||!d){let v=(n-e)/(s-e),m=1-v;for(let x=0;x!==o;++x)r[x]=a[c+x]*m+a[l+x]*v;return r}let p=o*2,g=t-1;for(let v=0;v!==o;++v){let m=a[c+v],x=a[l+v],y=g*p+v*2,M=d[y],w=d[y+1],S=t*p+v*2,b=f[S],C=f[S+1],_=(n-e)/(s-e),A,P,I,U,G;for(let k=0;k<8;k++){A=_*_,P=A*_,I=1-_,U=I*I,G=U*I;let z=G*e+3*U*_*M+3*I*A*b+P*s-n;if(Math.abs(z)<1e-10)break;let H=3*U*(M-e)+6*I*_*(b-M)+3*A*(s-b);if(Math.abs(H)<1e-10)break;_=_-z/H,_=Math.max(0,Math.min(1,_))}r[v]=G*m+3*U*_*w+3*I*A*C+P*x}return r}},ni=class{static{h(this,"KeyframeTrack")}constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mc(e,this.TimeBufferType),this.values=Mc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mc(t.times,Array),values:Mc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ih(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case Nc:e=this.InterpolantFactoryMethodLinear;break;case wc:e=this.InterpolantFactoryMethodSmooth;break;case wf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return Nc;case this.InterpolantFactoryMethodSmooth:return wc;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&i1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Nc;var Qs=class extends ni{static{h(this,"BooleanKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=go;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends ni{static{h(this,"ColorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};sh.prototype.ValueTypeName="color";var rh=class extends ni{static{h(this,"NumberKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="number";var ah=class extends Ks{static{h(this,"QuaternionLinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},Go=class extends ni{static{h(this,"QuaternionKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends ni{static{h(this,"StringKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=go;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends ni{static{h(this,"VectorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};oh.prototype.ValueTypeName="vector";var Df={enabled:!1,files:{},add:h(function(i,t){this.enabled!==!1&&(lp(i)||(this.files[i]=t))},"add"),get:h(function(i){if(this.enabled!==!1&&!lp(i))return this.files[i]},"get"),remove:h(function(i){delete this.files[i]},"remove"),clear:h(function(){this.files={}},"clear")};function lp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}h(lp,"isBlobURL");var lh=class{static{h(this,"LoadingManager")}constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sm=new lh,Sa=class{static{h(this,"Loader")}constructor(t){this.manager=t!==void 0?t:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},Uf=class extends Error{static{h(this,"HttpError")}constructor(t,e){super(t),this.response=e}},ch=class extends Sa{static{h(this,"FileLoader")}constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Df.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(cs[t]!==void 0){cs[t].push({onLoad:e,onProgress:n,onError:s});return}cs[t]=[],cs[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Wt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=cs[t],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,v=0,m=new ReadableStream({start(x){y();function y(){f.read().then(({done:M,value:w})=>{if(M)x.close();else{v+=w.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let b=0,C=u.length;b<C;b++){let _=u[b];_.onProgress&&_.onProgress(S)}x.enqueue(w),y()}},M=>{x.error(M)})}h(y,"readData")}});return new Response(m)}else throw new Uf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Df.add(`file:${t}`,c);let u=cs[t];delete cs[t];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=cs[t];if(u===void 0)throw this.manager.itemError(t),c;delete cs[t];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ho=class extends Sa{static{h(this,"DataTextureLoader")}constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Ar,o=new ch(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(u){s!==void 0?s(u):Zt(u);return}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:hi,a.wrapT=c.wrapT!==void 0?c.wrapT:hi,a.magFilter=c.magFilter!==void 0?c.magFilter:He,a.minFilter=c.minFilter!==void 0?c.minFilter:He,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=ii),c.mipmapCount===1&&(a.minFilter=He),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,s),a}};var wa=class extends un{static{h(this,"Light")}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wo=class extends wa{static{h(this,"HemisphereLight")}constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bf=new zt,cp=new N,hp=new N,hh=class{static{h(this,"LightShadow")}constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _a,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hp),e.updateMatrixWorld(),bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===ua||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bc=new N,Sc=new $e,Oi=new N,Xo=class extends un{static{h(this,"Camera")}constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bc,Sc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Sc,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(bc,Sc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Sc,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new N,up=new et,fp=new et,Cn=class extends Xo{static{h(this,"PerspectiveCamera")}constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,up,fp),e.subVectors(fp,up)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nf=class extends hh{static{h(this,"PointLightShadow")}constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends wa{static{h(this,"PointLight")}constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},tr=class extends Xo{static{h(this,"OrthographicCamera")}constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ff=class extends hh{static{h(this,"DirectionalLightShadow")}constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends wa{static{h(this,"DirectionalLight")}constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Ff}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var la=-90,ca=1,uh=class extends un{static{h(this,"CubeCamera")}constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(la,ca,t,e);s.layers=this.layers,this.add(s);let r=new Cn(la,ca,t,e);r.layers=this.layers,this.add(r);let a=new Cn(la,ca,t,e);a.layers=this.layers,this.add(a);let o=new Cn(la,ca,t,e);o.layers=this.layers,this.add(o);let l=new Cn(la,ca,t,e);l.layers=this.layers,this.add(l);let c=new Cn(la,ca,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fh=class extends Cn{static{h(this,"ArrayCamera")}constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},qo=class{static{h(this,"Timer")}constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=sx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function sx(){this._document.hidden===!1&&this.reset()}h(sx,"handleVisibilityChange");var jf="\\[\\]\\.:\\/",rx=new RegExp("["+jf+"]","g"),td="[^"+jf+"]",ax="[^"+jf.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",td),lx=/(WCOD+)?/.source.replace("WCOD",ax),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),ux=new RegExp("^"+ox+lx+cx+hx+"$"),fx=["material","materials","bones","map"],Bf=class{static{h(this,"Composite")}constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{static{h(this,"PropertyBinding")}constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(t){let e=ux.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=h(function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},"searchNodeSubtree"),s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Bf;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Db=new Float32Array(1);var dp=new zt,Yo=class{static{h(this,"Raycaster")}constructor(t,e,n=0,s=1/0){this.ray=new Ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dp),this}intersectObject(t,e=!0,n=[]){return Of(t,this,n,e),n.sort(pp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Of(t[s],this,n,e);return n.sort(pp),n}};function pp(i,t){return i.distance-t.distance}h(pp,"ascSort");function Of(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Of(r[a],t,e,!0)}}h(Of,"intersect");var zf=class i{static{h(this,"Matrix2")}static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ed(i,t,e,n){let s=dx(n);switch(e){case Zf:return i*t;case vh:return i*t/s.components*s.byteLength;case yh:return i*t/s.components*s.byteLength;case ir:return i*t*2/s.components*s.byteLength;case Mh:return i*t*2/s.components*s.byteLength;case $f:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case bh:return i*t*4/s.components*s.byteLength;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:case Ah:return Math.max(i,16)*Math.max(t,8)/4;case Sh:case Th:return Math.max(i,8)*Math.max(t,8)/2;case Eh:case Ch:case Ph:case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rh:case al:case Lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yh:case Zh:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jh:case Kh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}h(ed,"getByteLength");function dx(i){switch(i){case Yn:case Wf:return{byteLength:1,components:1};case Ea:case Xf:case tn:return{byteLength:2,components:1};case xh:case _h:return{byteLength:2,components:4};case Pi:case gh:case In:return{byteLength:4,components:1};case qf:case Yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}h(dx,"getTextureTypeByteLength");typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Em(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return h(s,"onAnimationFrame"),{start:h(function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},"start"),stop:h(function(){i!==null&&i.cancelAnimationFrame(n),t=!1},"stop"),setAnimationLoop:h(function(r){e=r},"setAnimationLoop"),setContext:h(function(r){i=r},"setContext")}}h(Em,"WebGLAnimation");function mx(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}h(e,"createBuffer");function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}h(n,"updateBuffer");function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}h(s,"get");function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}h(r,"remove");function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return h(a,"update"),{get:s,remove:r,update:a}}h(mx,"WebGLAttributes");var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i_=`#ifdef USE_GRADIENTMAP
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
}`,s_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d_=`PhysicalMaterial material;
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
#endif`,p_=`uniform sampler2D dfgLUT;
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
}`,m_=`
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,__=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A_=`#if defined( USE_POINTS_UV )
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
#endif`,E_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`#ifdef USE_MORPHTARGETS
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
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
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
#endif`,k_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Tv=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Hv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,$v=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:gx,alphahash_pars_fragment:xx,alphamap_fragment:_x,alphamap_pars_fragment:vx,alphatest_fragment:yx,alphatest_pars_fragment:Mx,aomap_fragment:bx,aomap_pars_fragment:Sx,batching_pars_vertex:wx,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Ex,bsdfs:Cx,iridescence_fragment:Rx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Ux,color_fragment:Nx,color_pars_fragment:Fx,color_pars_vertex:Bx,color_vertex:Ox,common:zx,cube_uv_reflection_fragment:kx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Hx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:Zx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Jx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:l_,envmap_vertex:Qx,fog_vertex:jx,fog_pars_vertex:t_,fog_fragment:e_,fog_pars_fragment:n_,gradientmap_pars_fragment:i_,lightmap_pars_fragment:s_,lights_lambert_fragment:r_,lights_lambert_pars_fragment:a_,lights_pars_begin:o_,lights_toon_fragment:c_,lights_toon_pars_fragment:h_,lights_phong_fragment:u_,lights_phong_pars_fragment:f_,lights_physical_fragment:d_,lights_physical_pars_fragment:p_,lights_fragment_begin:m_,lights_fragment_maps:g_,lights_fragment_end:x_,lightprobes_pars_fragment:__,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:M_,logdepthbuf_vertex:b_,map_fragment:S_,map_pars_fragment:w_,map_particle_fragment:T_,map_particle_pars_fragment:A_,metalnessmap_fragment:E_,metalnessmap_pars_fragment:C_,morphinstance_vertex:R_,morphcolor_vertex:P_,morphnormal_vertex:I_,morphtarget_pars_vertex:L_,morphtarget_vertex:D_,normal_fragment_begin:U_,normal_fragment_maps:N_,normal_pars_fragment:F_,normal_pars_vertex:B_,normal_vertex:O_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:k_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:G_,iridescence_pars_fragment:H_,opaque_fragment:W_,packing:X_,premultiplied_alpha_fragment:q_,project_vertex:Y_,dithering_fragment:Z_,dithering_pars_fragment:$_,roughnessmap_fragment:J_,roughnessmap_pars_fragment:K_,shadowmap_pars_fragment:Q_,shadowmap_pars_vertex:j_,shadowmap_vertex:tv,shadowmask_pars_fragment:ev,skinbase_vertex:nv,skinning_pars_vertex:iv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:av,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:hv,transmission_pars_fragment:uv,uv_pars_fragment:fv,uv_pars_vertex:dv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:xv,backgroundCube_vert:_v,backgroundCube_frag:vv,cube_vert:yv,cube_frag:Mv,depth_vert:bv,depth_frag:Sv,distance_vert:wv,distance_frag:Tv,equirect_vert:Av,equirect_frag:Ev,linedashed_vert:Cv,linedashed_frag:Rv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Dv,meshmatcap_vert:Uv,meshmatcap_frag:Nv,meshnormal_vert:Fv,meshnormal_frag:Bv,meshphong_vert:Ov,meshphong_frag:zv,meshphysical_vert:kv,meshphysical_frag:Vv,meshtoon_vert:Gv,meshtoon_frag:Hv,points_vert:Wv,points_frag:Xv,shadow_vert:qv,shadow_frag:Yv,sprite_vert:Zv,sprite_frag:$v},St={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Xi={basic:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Bn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Bn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new it(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Bn([St.points,St.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Bn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Bn([St.common,St.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Bn([St.sprite,St.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Bn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Bn([St.lights,St.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Xi.physical={uniforms:Bn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var eu={r:0,b:0,g:0},Jv=new zt,Cm=new le;Cm.set(-1,0,0,0,1,0,0,0,1);function Kv(i,t,e,n,s,r){let a=new it(0),o=s===!0?0:1,l,c,u=null,f=0,d=null;function p(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let w=y.backgroundBlurriness>0;M=t.get(M,w)}return M}h(p,"getBackground");function g(y){let M=!1,w=p(y);w===null?m(a,o):w&&w.isColor&&(m(w,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}h(g,"render");function v(y,M){let w=p(M);w&&(w.isCubeTexture||w.mapping===tl)?(c===void 0&&(c=new Xt(new Ei(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ur(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:h(function(){return this.uniforms.envMap.value},"get")}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(M.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cm),c.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ce,(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Xt(new dn(2,2),new Re({name:"BackgroundMaterial",uniforms:Ur(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:h(function(){return this.uniforms.t2D.value},"get")}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ce,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}h(v,"addToRenderList");function m(y,M){y.getRGB(eu,Qf(i)),e.buffers.color.setClear(eu.r,eu.g,eu.b,M,r)}h(m,"setClear");function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return h(x,"dispose"),{getClearColor:h(function(){return a},"getClearColor"),setClearColor:h(function(y,M=1){a.set(y),o=M,m(a,o)},"setClearColor"),getClearAlpha:h(function(){return o},"getClearAlpha"),setClearAlpha:h(function(y){o=y,m(a,o)},"setClearAlpha"),render:g,addToRenderList:v,dispose:x}}h(Kv,"WebGLBackground");function Qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,U,G,k,F){let z=!1,H=f(I,k,G,U);r!==H&&(r=H,c(r.object)),z=p(I,k,G,F),z&&g(I,k,G,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,w(I,U,G,k),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}h(o,"setup");function l(){return i.createVertexArray()}h(l,"createVertexArrayObject");function c(I){return i.bindVertexArray(I)}h(c,"bindVertexArrayObject");function u(I){return i.deleteVertexArray(I)}h(u,"deleteVertexArrayObject");function f(I,U,G,k){let F=k.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let H=I.isInstancedMesh===!0?I.id:0,rt=z[H];rt===void 0&&(rt={},z[H]=rt);let ct=rt[G.id];ct===void 0&&(ct={},rt[G.id]=ct);let dt=ct[F];return dt===void 0&&(dt=d(l()),ct[F]=dt),dt}h(f,"getBindingState");function d(I){let U=[],G=[],k=[];for(let F=0;F<e;F++)U[F]=0,G[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:k,object:I,attributes:{},index:null}}h(d,"createBindingState");function p(I,U,G,k){let F=r.attributes,z=U.attributes,H=0,rt=G.getAttributes();for(let ct in rt)if(rt[ct].location>=0){let Pt=F[ct],Lt=z[ct];if(Lt===void 0&&(ct==="instanceMatrix"&&I.instanceMatrix&&(Lt=I.instanceMatrix),ct==="instanceColor"&&I.instanceColor&&(Lt=I.instanceColor)),Pt===void 0||Pt.attribute!==Lt||Lt&&Pt.data!==Lt.data)return!0;H++}return r.attributesNum!==H||r.index!==k}h(p,"needsUpdate");function g(I,U,G,k){let F={},z=U.attributes,H=0,rt=G.getAttributes();for(let ct in rt)if(rt[ct].location>=0){let Pt=z[ct];Pt===void 0&&(ct==="instanceMatrix"&&I.instanceMatrix&&(Pt=I.instanceMatrix),ct==="instanceColor"&&I.instanceColor&&(Pt=I.instanceColor));let Lt={};Lt.attribute=Pt,Pt&&Pt.data&&(Lt.data=Pt.data),F[ct]=Lt,H++}r.attributes=F,r.attributesNum=H,r.index=k}h(g,"saveCache");function v(){let I=r.newAttributes;for(let U=0,G=I.length;U<G;U++)I[U]=0}h(v,"initAttributes");function m(I){x(I,0)}h(m,"enableAttribute");function x(I,U){let G=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;G[I]=1,k[I]===0&&(i.enableVertexAttribArray(I),k[I]=1),F[I]!==U&&(i.vertexAttribDivisor(I,U),F[I]=U)}h(x,"enableAttributeAndDivisor");function y(){let I=r.newAttributes,U=r.enabledAttributes;for(let G=0,k=U.length;G<k;G++)U[G]!==I[G]&&(i.disableVertexAttribArray(G),U[G]=0)}h(y,"disableUnusedAttributes");function M(I,U,G,k,F,z,H){H===!0?i.vertexAttribIPointer(I,U,G,F,z):i.vertexAttribPointer(I,U,G,k,F,z)}h(M,"vertexAttribPointer");function w(I,U,G,k){v();let F=k.attributes,z=G.getAttributes(),H=U.defaultAttributeValues;for(let rt in z){let ct=z[rt];if(ct.location>=0){let dt=F[rt];if(dt===void 0&&(rt==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),rt==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor)),dt!==void 0){let Pt=dt.normalized,Lt=dt.itemSize,Jt=t.get(dt);if(Jt===void 0)continue;let be=Jt.buffer,re=Jt.type,nt=Jt.bytesPerElement,wt=re===i.INT||re===i.UNSIGNED_INT||dt.gpuType===gh;if(dt.isInterleavedBufferAttribute){let gt=dt.data,Gt=gt.stride,jt=dt.offset;if(gt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<ct.locationSize;Kt++)x(ct.location+Kt,gt.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Kt=0;Kt<ct.locationSize;Kt++)m(ct.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Kt=0;Kt<ct.locationSize;Kt++)M(ct.location+Kt,Lt/ct.locationSize,re,Pt,Gt*nt,(jt+Lt/ct.locationSize*Kt)*nt,wt)}else{if(dt.isInstancedBufferAttribute){for(let gt=0;gt<ct.locationSize;gt++)x(ct.location+gt,dt.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let gt=0;gt<ct.locationSize;gt++)m(ct.location+gt);i.bindBuffer(i.ARRAY_BUFFER,be);for(let gt=0;gt<ct.locationSize;gt++)M(ct.location+gt,Lt/ct.locationSize,re,Pt,Lt*nt,Lt/ct.locationSize*gt*nt,wt)}}else if(H!==void 0){let Pt=H[rt];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(ct.location,Pt);break;case 3:i.vertexAttrib3fv(ct.location,Pt);break;case 4:i.vertexAttrib4fv(ct.location,Pt);break;default:i.vertexAttrib1fv(ct.location,Pt)}}}}y()}h(w,"setupVertexAttributes");function S(){A();for(let I in n){let U=n[I];for(let G in U){let k=U[G];for(let F in k){let z=k[F];for(let H in z)u(z[H].object),delete z[H];delete k[F]}}delete n[I]}}h(S,"dispose");function b(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let G in U){let k=U[G];for(let F in k){let z=k[F];for(let H in z)u(z[H].object),delete z[H];delete k[F]}}delete n[I.id]}h(b,"releaseStatesOfGeometry");function C(I){for(let U in n){let G=n[U];for(let k in G){let F=G[k];if(F[I.id]===void 0)continue;let z=F[I.id];for(let H in z)u(z[H].object),delete z[H];delete F[I.id]}}}h(C,"releaseStatesOfProgram");function _(I){for(let U in n){let G=n[U],k=I.isInstancedMesh===!0?I.id:0,F=G[k];if(F!==void 0){for(let z in F){let H=F[z];for(let rt in H)u(H[rt].object),delete H[rt];delete F[z]}delete G[k],Object.keys(G).length===0&&delete n[U]}}}h(_,"releaseStatesOfObject");function A(){P(),a=!0,r!==s&&(r=s,c(r.object))}h(A,"reset");function P(){s.geometry=null,s.program=null,s.wireframe=!1}return h(P,"resetDefaultState"),{setup:o,reset:A,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}h(Qv,"WebGLBindingStates");function jv(i,t,e){let n;function s(l){n=l}h(s,"setMode");function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}h(r,"render");function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}h(a,"renderInstances");function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}h(o,"renderMultiDraw"),this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}h(jv,"WebGLBufferRenderer");function ty(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}h(r,"getMaxAnisotropy");function a(C){return!(C!==si&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}h(a,"textureFormatReadable");function o(C){let _=C===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==In&&!_)}h(o,"textureTypeReadable");function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}h(l,"getMaxPrecision");let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:w,maxSamples:S,samples:b}}h(ty,"WebGLCapabilities");function ey(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zi,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,M=y*4,w=x.clippingState||null;l.value=w,w=u(g,d,M,p);for(let S=0;S!==M;++S)w[S]=e[S];x.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}h(c,"resetGlobalState");function u(f,d,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let x=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let M=0,w=p;M!==v;++M,w+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}h(u,"projectPlanes")}h(ey,"WebGLClipping");var sr=4,rm=[.125,.215,.35,.446,.526,.582],Nr=20,ny=256,hl=new tr,am=new it,nd=null,id=0,sd=0,rd=!1,iy=new N,Fr=class{static{h(this,"PMREMGenerator")}constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=iy}=r;nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nd,id,sd),this._renderer.xr.enabled=rd,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:tn,format:si,colorSpace:Sr,depthBuffer:!1},s=om(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=om(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=sy(r)),this._blurMaterial=ay(r,t,e),this._ggxMaterial=ry(r,t,e)}return s}_compileMaterial(t){let e=new Xt(new ue,t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,n,s,r){let l=new Cn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(am),f.toneMapping=Ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xt(new Ei,new Qe({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,x=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,x=!0):(m.color.copy(am),x=!0);for(let M=0;M<6;M++){let w=M%3;w===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):w===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let S=this._cubeSize;Ra(s,w*S,M>2?S:0,S,S),f.setRenderTarget(s),x&&f.render(v,l),f.render(t,l)}f.toneMapping=p,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,hl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),d=0+c*1.25,p=f*d,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-sr?n-g+sr:0),x=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-e,Ra(r,m,x,3*v,2*v),s.setRenderTarget(r),s.render(o,hl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Ra(t,m,x,3*v,2*v),s.setRenderTarget(t),s.render(o,hl)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Zt("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=c;let d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Nr-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Nr;m>Nr&&Wt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Nr}`);let x=[],y=0;for(let C=0;C<Nr;++C){let _=C/v,A=Math.exp(-_*_/2);x.push(A),C===0?y+=A:C<m&&(y+=2*A)}for(let C=0;C<x.length;C++)x[C]=x[C]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=x,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let w=this._sizeLods[s],S=3*w*(s>M-sr?s-M+sr:0),b=4*(this._cubeSize-w);Ra(e,S,b,3*w,2*w),l.setRenderTarget(e),l.render(f,hl)}};function sy(i){let t=[],e=[],n=[],s=i,r=i-sr+1+rm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-sr?l=rm[a-i+sr-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,v=3,m=2,x=1,y=new Float32Array(v*g*p),M=new Float32Array(m*g*p),w=new Float32Array(x*g*p);for(let b=0;b<p;b++){let C=b%3*2/3-1,_=b>2?0:-1,A=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];y.set(A,v*g*b),M.set(d,m*g*b);let P=[b,b,b,b,b,b];w.set(P,x*g*b)}let S=new ue;S.setAttribute("position",new ie(y,v)),S.setAttribute("uv",new ie(M,m)),S.setAttribute("faceIndex",new ie(w,x)),n.push(new Xt(S,null)),s>sr&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}h(sy,"_createPlanes");function om(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}h(om,"_createRenderTarget");function Ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}h(Ra,"_setViewport");function ry(i,t,e){return new Re({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ny,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ru(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}h(ry,"_getGGXShader");function ay(i,t,e){let n=new Float32Array(Nr),s=new N(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}h(ay,"_getBlurShader");function lm(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}h(lm,"_getEquirectMaterial");function cm(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}h(cm,"_getCubemapMaterial");function ru(){return`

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
	`}h(ru,"_getCommonVertexShader");var iu=class extends ln{static{h(this,"WebGLCubeRenderTarget")}constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:mi});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=He),new uh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function oy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}h(s,"get");function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Aa||p===ph)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new iu(g.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}h(r,"getCube");function a(d){if(d&&d.isTexture){let p=d.mapping,g=p===Aa||p===ph,v=p===er||p===Dr;if(g||v){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Fr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Fr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}h(a,"getPMREM");function o(d,p){return p===Aa?d.mapping=er:p===ph&&(d.mapping=Dr),d}h(o,"mapTextureMapping");function l(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}h(l,"isCubeTextureComplete");function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}h(c,"onCubemapDispose");function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}h(u,"onPMREMDispose");function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return h(f,"dispose"),{get:s,dispose:f}}h(oy,"WebGLEnvironments");function ly(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return h(e,"getExtension"),{has:h(function(n){return e(n)!==null},"has"),init:h(function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},"init"),get:h(function(n){let s=e(n);return s===null&&Bc("WebGLRenderer: "+n+" extension not supported."),s},"get")}}h(ly,"WebGLExtensions");function cy(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}h(a,"onGeometryDispose");function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}h(o,"get");function l(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}h(l,"update");function c(f){let d=[],p=f.index,g=f.attributes.position,v=0;if(g===void 0)return;if(p!==null){let y=p.array;v=p.version;for(let M=0,w=y.length;M<w;M+=3){let S=y[M+0],b=y[M+1],C=y[M+2];d.push(S,b,b,C,C,S)}}else{let y=g.array;v=g.version;for(let M=0,w=y.length/3-1;M<w;M+=3){let S=M+0,b=M+1,C=M+2;d.push(S,b,b,C,C,S)}}let m=new(g.count>=65535?bo:Mo)(d,1);m.version=v;let x=r.get(f);x&&t.remove(x),r.set(f,m)}h(c,"updateWireframeAttribute");function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return h(u,"getWireframeAttribute"),{get:o,update:l,getWireframeAttribute:u}}h(cy,"WebGLGeometries");function hy(i,t,e){let n;function s(f){n=f}h(s,"setMode");let r,a;function o(f){r=f.type,a=f.bytesPerElement}h(o,"setIndex");function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}h(l,"render");function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}h(c,"renderInstances");function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,n,1)}h(u,"renderMultiDraw"),this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}h(hy,"WebGLIndexedBufferRenderer");function uy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}h(n,"update");function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return h(s,"reset"),{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}h(uy,"WebGLInfo");function fy(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let A=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h(A,"disposeTexture"),d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let w=o.attributes.position.count*M,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*S*4*f),C=new ps(b,w,S,f);C.type=In,C.needsUpdate=!0;let _=M*4;for(let P=0;P<f;P++){let I=m[P],U=x[P],G=y[P],k=w*S*4*P;for(let F=0;F<I.count;F++){let z=F*_;p===!0&&(s.fromBufferAttribute(I,F),b[k+z+0]=s.x,b[k+z+1]=s.y,b[k+z+2]=s.z,b[k+z+3]=0),g===!0&&(s.fromBufferAttribute(U,F),b[k+z+4]=s.x,b[k+z+5]=s.y,b[k+z+6]=s.z,b[k+z+7]=0),v===!0&&(s.fromBufferAttribute(G,F),b[k+z+8]=s.x,b[k+z+9]=s.y,b[k+z+10]=s.z,b[k+z+11]=G.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new et(w,S)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return h(r,"update"),{update:r}}h(fy,"WebGLMorphtargets");function dy(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}h(a,"update");function o(){r=new WeakMap}h(o,"dispose");function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return h(l,"onInstancedMeshDispose"),{update:a,dispose:o}}h(dy,"WebGLObjects");var py={[Zo]:"LINEAR_TONE_MAPPING",[$o]:"REINHARD_TONE_MAPPING",[Jo]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[Qo]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Ko]:"CUSTOM_TONE_MAPPING"};function my(i,t,e,n,s){let r=new ln(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new ms(t,e):void 0}),a=new ln(t,e,{type:tn,depthBuffer:!1,stencilBuffer:!1}),o=new ue;o.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new $t([0,2,0,0,2,0],2));let l=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Xt(o,l),u=new tr(-1,1,1,-1,0,1),f=null,d=null,p=!1,g,v=null,m=[],x=!1;this.setSize=function(y,M){r.setSize(y,M),a.setSize(y,M);for(let w=0;w<m.length;w++){let S=m[w];S.setSize&&S.setSize(y,M)}},this.setEffects=function(y){m=y,x=m.length>0&&m[0].isRenderPass===!0;let M=r.width,w=r.height;for(let S=0;S<m.length;S++){let b=m[S];b.setSize&&b.setSize(M,w)}},this.begin=function(y,M){if(p||y.toneMapping===Ri&&m.length===0)return!1;if(v=M,M!==null){let w=M.width,S=M.height;(r.width!==w||r.height!==S)&&this.setSize(w,S)}return x===!1&&y.setRenderTarget(r),g=y.toneMapping,y.toneMapping=Ri,!0},this.hasRenderPass=function(){return x},this.end=function(y,M){y.toneMapping=g,p=!0;let w=r,S=a;for(let b=0;b<m.length;b++){let C=m[b];if(C.enabled!==!1&&(C.render(y,S,w,M),C.needsSwap!==!1)){let _=w;w=S,S=_}}if(f!==y.outputColorSpace||d!==y.toneMapping){f=y.outputColorSpace,d=y.toneMapping,l.defines={},ve.getTransfer(f)===Ce&&(l.defines.SRGB_TRANSFER="");let b=py[d];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(v),y.render(c,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}h(my,"WebGLOutput");var Rm=new Gn,ld=new ms(1,1),Pm=new ps,Im=new Vc,Lm=new Eo,hm=[],um=[],fm=new Float32Array(16),dm=new Float32Array(9),pm=new Float32Array(4);function Ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hm[s];if(r===void 0&&(r=new Float32Array(s),hm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}h(Ia,"flatten");function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}h(_n,"arraysEqual");function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}h(vn,"copyArray");function au(i,t){let e=um[t];e===void 0&&(e=new Int32Array(t),um[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}h(au,"allocTexUnits");function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}h(gy,"setValueV1f");function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}h(xy,"setValueV2f");function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}h(_y,"setValueV3f");function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}h(vy,"setValueV4f");function yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;pm.set(n),i.uniformMatrix2fv(this.addr,!1,pm),vn(e,n)}}h(yy,"setValueM2");function My(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;dm.set(n),i.uniformMatrix3fv(this.addr,!1,dm),vn(e,n)}}h(My,"setValueM3");function by(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;fm.set(n),i.uniformMatrix4fv(this.addr,!1,fm),vn(e,n)}}h(by,"setValueM4");function Sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}h(Sy,"setValueV1i");function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}h(wy,"setValueV2i");function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}h(Ty,"setValueV3i");function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}h(Ay,"setValueV4i");function Ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}h(Ey,"setValueV1ui");function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}h(Cy,"setValueV2ui");function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}h(Ry,"setValueV3ui");function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}h(Py,"setValueV4ui");function Iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ld.compareFunction=e.isReversedDepthBuffer()?tu:jh,r=ld):r=Rm,e.setTexture2D(t||r,s)}h(Iy,"setValueT1");function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Im,s)}h(Ly,"setValueT3D1");function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lm,s)}h(Dy,"setValueT6");function Uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pm,s)}h(Uy,"setValueT2DArray1");function Ny(i){switch(i){case 5126:return gy;case 35664:return xy;case 35665:return _y;case 35666:return vy;case 35674:return yy;case 35675:return My;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return wy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Cy;case 36295:return Ry;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Uy}}h(Ny,"getSingularSetter");function Fy(i,t){i.uniform1fv(this.addr,t)}h(Fy,"setValueV1fArray");function By(i,t){let e=Ia(t,this.size,2);i.uniform2fv(this.addr,e)}h(By,"setValueV2fArray");function Oy(i,t){let e=Ia(t,this.size,3);i.uniform3fv(this.addr,e)}h(Oy,"setValueV3fArray");function zy(i,t){let e=Ia(t,this.size,4);i.uniform4fv(this.addr,e)}h(zy,"setValueV4fArray");function ky(i,t){let e=Ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}h(ky,"setValueM2Array");function Vy(i,t){let e=Ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}h(Vy,"setValueM3Array");function Gy(i,t){let e=Ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}h(Gy,"setValueM4Array");function Hy(i,t){i.uniform1iv(this.addr,t)}h(Hy,"setValueV1iArray");function Wy(i,t){i.uniform2iv(this.addr,t)}h(Wy,"setValueV2iArray");function Xy(i,t){i.uniform3iv(this.addr,t)}h(Xy,"setValueV3iArray");function qy(i,t){i.uniform4iv(this.addr,t)}h(qy,"setValueV4iArray");function Yy(i,t){i.uniform1uiv(this.addr,t)}h(Yy,"setValueV1uiArray");function Zy(i,t){i.uniform2uiv(this.addr,t)}h(Zy,"setValueV2uiArray");function $y(i,t){i.uniform3uiv(this.addr,t)}h($y,"setValueV3uiArray");function Jy(i,t){i.uniform4uiv(this.addr,t)}h(Jy,"setValueV4uiArray");function Ky(i,t,e){let n=this.cache,s=t.length,r=au(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ld:a=Rm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}h(Ky,"setValueT1Array");function Qy(i,t,e){let n=this.cache,s=t.length,r=au(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Im,r[a])}h(Qy,"setValueT3DArray");function jy(i,t,e){let n=this.cache,s=t.length,r=au(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Lm,r[a])}h(jy,"setValueT6Array");function t2(i,t,e){let n=this.cache,s=t.length,r=au(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pm,r[a])}h(t2,"setValueT2DArrayArray");function e2(i){switch(i){case 5126:return Fy;case 35664:return By;case 35665:return Oy;case 35666:return zy;case 35674:return ky;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Hy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return $y;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return t2}}h(e2,"getPureArraySetter");var cd=class{static{h(this,"SingleUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ny(e.type)}},hd=class{static{h(this,"PureArrayUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e2(e.type)}},ud=class{static{h(this,"StructuredUniform")}constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ad=/(\w+)(\])?(\[|\.)?/g;function mm(i,t){i.seq.push(t),i.map[t.id]=t}h(mm,"addUniform");function n2(i,t,e){let n=i.name,s=n.length;for(ad.lastIndex=0;;){let r=ad.exec(n),a=ad.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mm(e,c===void 0?new cd(o,i,t):new hd(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ud(o),mm(e,f)),e=f}}}h(n2,"parseUniform");var Pa=class{static{h(this,"WebGLUniforms")}constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);n2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function gm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}h(gm,"WebGLShader");var i2=37297,s2=0;function r2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}h(r2,"handleSource");var xm=new le;function a2(i){ve._getMatrix(xm,ve.workingColorSpace,i);let t=`mat3( ${xm.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case xo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}h(a2,"getEncodingComponents");function _m(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+r2(i.getShaderSource(t),o)}else return r}h(_m,"getShaderErrors");function o2(i,t){let e=a2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}h(o2,"getTexelEncodingFunction");var l2={[Zo]:"Linear",[$o]:"Reinhard",[Jo]:"Cineon",[Lr]:"ACESFilmic",[Qo]:"AgX",[jo]:"Neutral",[Ko]:"Custom"};function c2(i,t){let e=l2[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}h(c2,"getToneMappingFunction");var nu=new N;function h2(){ve.getLuminanceCoefficients(nu);let i=nu.x.toFixed(4),t=nu.y.toFixed(4),e=nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}h(h2,"getLuminanceFunction");function u2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}h(u2,"generateVertexExtensions");function f2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}h(f2,"generateDefines");function d2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}h(d2,"fetchAttributeLocations");function fl(i){return i!==""}h(fl,"filterEmptyLine");function vm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}h(vm,"replaceLightNums");function ym(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}h(ym,"replaceClippingPlaneNums");var p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(i){return i.replace(p2,g2)}h(fd,"resolveIncludes");var m2=new Map;function g2(i,t){let e=xe[t];if(e===void 0){let n=m2.get(t);if(n!==void 0)e=xe[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fd(e)}h(g2,"includeReplacer");var x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(i){return i.replace(x2,_2)}h(Mm,"unrollLoops");function _2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}h(_2,"loopReplacer");function bm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}h(bm,"generatePrecision");var v2={[Ir]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function y2(i){return v2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}h(y2,"generateShadowMapTypeDefine");var M2={[er]:"ENVMAP_TYPE_CUBE",[Dr]:"ENVMAP_TYPE_CUBE",[tl]:"ENVMAP_TYPE_CUBE_UV"};function b2(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":M2[i.envMapMode]||"ENVMAP_TYPE_CUBE"}h(b2,"generateEnvMapTypeDefine");var S2={[Dr]:"ENVMAP_MODE_REFRACTION"};function w2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}h(w2,"generateEnvMapModeDefine");var T2={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function A2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T2[i.combine]||"ENVMAP_BLENDING_NONE"}h(A2,"generateEnvMapBlendingDefine");function E2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}h(E2,"generateCubeUVSize");function C2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=y2(e),c=b2(e),u=w2(e),f=A2(e),d=E2(e),p=u2(e),g=f2(r),v=s.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fl).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fl).join(`
`),x.length>0&&(x+=`
`)):(m=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),x=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ri?c2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,o2("linearToOutputTexel",e.outputColorSpace),h2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fl).join(`
`)),a=fd(a),a=vm(a,e),a=ym(a,e),o=fd(o),o=vm(o,e),o=ym(o,e),a=Mm(a),o=Mm(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=y+m+a,w=y+x+o,S=gm(s,s.VERTEX_SHADER,M),b=gm(s,s.FRAGMENT_SHADER,w);s.attachShader(v,S),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(b)||"",F=U.trim(),z=G.trim(),H=k.trim(),rt=!0,ct=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,b);else{let dt=_m(s,S,"vertex"),Pt=_m(s,b,"fragment");Zt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+dt+`
`+Pt)}else F!==""?Wt("WebGLProgram: Program Info Log:",F):(z===""||H==="")&&(ct=!1);ct&&(I.diagnostics={runnable:rt,programLog:F,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:x}})}s.deleteShader(S),s.deleteShader(b),_=new Pa(s,v),A=d2(s,v)}h(C,"onFirstUse");let _;this.getUniforms=function(){return _===void 0&&C(this),_};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,i2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=b,this}h(C2,"WebGLProgram");var R2=0,dd=class{static{h(this,"WebGLShaderCache")}constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pd(t),e.set(t,n)),n}},pd=class{static{h(this,"WebGLShaderStage")}constructor(t){this.id=R2++,this.code=t,this.usedTimes=0}};function P2(i){return i===ir||i===al||i===ol}h(P2,"isPackedRGFormat");function I2(i,t,e,n,s,r){let a=new pa,o=new dd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}h(g,"getChannel");function v(_,A,P,I,U,G){let k=I.fog,F=U.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,rt=t.get(_.envMap||z,H),ct=rt&&rt.mapping===tl?rt.image.height:null,dt=p[_.type];_.precision!==null&&(d=n.getMaxPrecision(_.precision),d!==_.precision&&Wt("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let Pt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Lt=Pt!==void 0?Pt.length:0,Jt=0;F.morphAttributes.position!==void 0&&(Jt=1),F.morphAttributes.normal!==void 0&&(Jt=2),F.morphAttributes.color!==void 0&&(Jt=3);let be,re,nt,wt;if(dt){let ce=Xi[dt];be=ce.vertexShader,re=ce.fragmentShader}else be=_.vertexShader,re=_.fragmentShader,o.update(_),nt=o.getVertexShaderID(_),wt=o.getFragmentShaderID(_);let gt=i.getRenderTarget(),Gt=i.state.buffers.depth.getReversed(),jt=U.isInstancedMesh===!0,Kt=U.isBatchedMesh===!0,Te=!!_.map,te=!!_.matcap,st=!!rt,ut=!!_.aoMap,at=!!_.lightMap,At=!!_.bumpMap,bt=!!_.normalMap,ee=!!_.displacementMap,B=!!_.emissiveMap,ae=!!_.metalnessMap,kt=!!_.roughnessMap,ne=_.anisotropy>0,ft=_.clearcoat>0,Ie=_.dispersion>0,L=_.iridescence>0,T=_.sheen>0,X=_.transmission>0,j=ne&&!!_.anisotropyMap,ot=ft&&!!_.clearcoatMap,pt=ft&&!!_.clearcoatNormalMap,vt=ft&&!!_.clearcoatRoughnessMap,J=L&&!!_.iridescenceMap,tt=L&&!!_.iridescenceThicknessMap,It=T&&!!_.sheenColorMap,Nt=T&&!!_.sheenRoughnessMap,yt=!!_.specularMap,xt=!!_.specularColorMap,oe=!!_.specularIntensityMap,de=X&&!!_.transmissionMap,Ee=X&&!!_.thicknessMap,O=!!_.gradientMap,_t=!!_.alphaMap,Q=_.alphaTest>0,Dt=!!_.alphaHash,Mt=!!_.extensions,ht=Ri;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Ht={shaderID:dt,shaderType:_.type,shaderName:_.name,vertexShader:be,fragmentShader:re,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Kt,batchingColor:Kt&&U._colorsTexture!==null,instancing:jt,instancingColor:jt&&U.instanceColor!==null,instancingMorph:jt&&U.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Te,matcap:te,envMap:st,envMapMode:st&&rt.mapping,envMapCubeUVHeight:ct,aoMap:ut,lightMap:at,bumpMap:At,normalMap:bt,displacementMap:ee,emissiveMap:B,normalMapObjectSpace:bt&&_.normalMapType===Vp,normalMapTangentSpace:bt&&_.normalMapType===ll,packedNormalMap:bt&&_.normalMapType===ll&&P2(_.normalMap.format),metalnessMap:ae,roughnessMap:kt,anisotropy:ne,anisotropyMap:j,clearcoat:ft,clearcoatMap:ot,clearcoatNormalMap:pt,clearcoatRoughnessMap:vt,dispersion:Ie,iridescence:L,iridescenceMap:J,iridescenceThicknessMap:tt,sheen:T,sheenColorMap:It,sheenRoughnessMap:Nt,specularMap:yt,specularColorMap:xt,specularIntensityMap:oe,transmission:X,transmissionMap:de,thicknessMap:Ee,gradientMap:O,opaque:_.transparent===!1&&_.blending===ds&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Q,alphaHash:Dt,combine:_.combine,mapUv:Te&&g(_.map.channel),aoMapUv:ut&&g(_.aoMap.channel),lightMapUv:at&&g(_.lightMap.channel),bumpMapUv:At&&g(_.bumpMap.channel),normalMapUv:bt&&g(_.normalMap.channel),displacementMapUv:ee&&g(_.displacementMap.channel),emissiveMapUv:B&&g(_.emissiveMap.channel),metalnessMapUv:ae&&g(_.metalnessMap.channel),roughnessMapUv:kt&&g(_.roughnessMap.channel),anisotropyMapUv:j&&g(_.anisotropyMap.channel),clearcoatMapUv:ot&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:pt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(_.sheenRoughnessMap.channel),specularMapUv:yt&&g(_.specularMap.channel),specularColorMapUv:xt&&g(_.specularColorMap.channel),specularIntensityMapUv:oe&&g(_.specularIntensityMap.channel),transmissionMapUv:de&&g(_.transmissionMap.channel),thicknessMapUv:Ee&&g(_.thicknessMap.channel),alphaMapUv:_t&&g(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(bt||ne),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Te||_t),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Gt,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Jt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Te&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:B&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===De,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&_.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}h(v,"getParameters");function m(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)A.push(P),A.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(x(A,_),y(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}h(m,"getProgramCacheKey");function x(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}h(x,"getProgramCacheKeyParameters");function y(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}h(y,"getProgramCacheKeyBooleans");function M(_){let A=p[_.type],P;if(A){let I=Xi[A];P=ys.clone(I.uniforms)}else P=_.uniforms;return P}h(M,"getUniforms");function w(_,A){let P=u.get(A);return P!==void 0?++P.usedTimes:(P=new C2(i,A,_,s),c.push(P),u.set(A,P)),P}h(w,"acquireProgram");function S(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}h(S,"releaseProgram");function b(_){o.remove(_)}h(b,"releaseShaderCache");function C(){o.dispose()}return h(C,"dispose"),{getParameters:v,getProgramCacheKey:m,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:C}}h(I2,"WebGLPrograms");function L2(){let i=new WeakMap;function t(a){return i.has(a)}h(t,"has");function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}h(e,"get");function n(a){i.delete(a)}h(n,"remove");function s(a,o,l){i.get(a)[o]=l}h(s,"update");function r(){i=new WeakMap}return h(r,"dispose"),{has:t,get:e,remove:n,update:s,dispose:r}}h(L2,"WebGLProperties");function D2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}h(D2,"painterSortStable");function Sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}h(Sm,"reversePainterSortStable");function wm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}h(r,"init");function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}h(a,"materialVariant");function o(d,p,g,v,m,x){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:x},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}h(o,"getNextRenderItem");function l(d,p,g,v,m,x){let y=o(d,p,g,v,m,x);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}h(l,"push");function c(d,p,g,v,m,x){let y=o(d,p,g,v,m,x);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}h(c,"unshift");function u(d,p){e.length>1&&e.sort(d||D2),n.length>1&&n.sort(p||Sm),s.length>1&&s.sort(p||Sm)}h(u,"sort");function f(){for(let d=t,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return h(f,"finish"),{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}h(wm,"WebGLRenderList");function U2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wm,i.set(n,[a])):s>=r.length?(a=new wm,r.push(a)):a=r[s],a}h(t,"get");function e(){i=new WeakMap}return h(e,"dispose"),{get:t,dispose:e}}h(U2,"WebGLRenderLists");function N2(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new it};break;case"SpotLight":e={position:new N,direction:new N,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e},"get")}}h(N2,"UniformsCache");function F2(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e},"get")}}h(F2,"ShadowUniformsCache");var B2=0;function O2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}h(O2,"shadowCastingAndTexturingLightsFirst");function z2(i){let t=new N2,e=F2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new zt,a=new zt;function o(c){let u=0,f=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,g=0,v=0,m=0,x=0,y=0,M=0,w=0,S=0,b=0,C=0;c.sort(O2);for(let A=0,P=c.length;A<P;A++){let I=c[A],U=I.color,G=I.intensity,k=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ir?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*G,f+=U.g*G,d+=U.b*G;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],G);C++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,rt=e.get(I);rt.shadowIntensity=H.intensity,rt.shadowBias=H.bias,rt.shadowNormalBias=H.normalBias,rt.shadowRadius=H.radius,rt.shadowMapSize=H.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=I.shadow.matrix,y++}n.directional[p]=z,p++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(U).multiplyScalar(G),z.distance=k,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[v]=z;let H=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,H.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[v]=H.matrix,I.castShadow){let rt=e.get(I);rt.shadowIntensity=H.intensity,rt.shadowBias=H.bias,rt.shadowNormalBias=H.normalBias,rt.shadowRadius=H.radius,rt.shadowMapSize=H.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=F,w++}v++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(U).multiplyScalar(G),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let H=I.shadow,rt=e.get(I);rt.shadowIntensity=H.intensity,rt.shadowBias=H.bias,rt.shadowNormalBias=H.normalBias,rt.shadowRadius=H.radius,rt.shadowMapSize=H.mapSize,rt.shadowCameraNear=H.camera.near,rt.shadowCameraFar=H.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=z,g++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(G),z.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[x]=z,x++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let _=n.hash;(_.directionalLength!==p||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==m||_.hemiLength!==x||_.numDirectionalShadows!==y||_.numPointShadows!==M||_.numSpotShadows!==w||_.numSpotMaps!==S||_.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=w+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,_.directionalLength=p,_.pointLength=g,_.spotLength=v,_.rectAreaLength=m,_.hemiLength=x,_.numDirectionalShadows=y,_.numPointShadows=M,_.numSpotShadows=w,_.numSpotMaps=S,_.numLightProbes=C,n.version=B2++)}h(o,"setup");function l(c,u){let f=0,d=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let M=c[x];if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=n.hemi[v];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),v++}}}return h(l,"setupView"),{setup:o,setupView:l,state:n}}h(z2,"WebGLLights");function Tm(i){let t=new z2(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}h(r,"init");function a(d){e.push(d)}h(a,"pushLight");function o(d){n.push(d)}h(o,"pushShadow");function l(d){s.push(d)}h(l,"pushLightProbeGrid");function c(){t.setup(e)}h(c,"setupLights");function u(d){t.setupView(e,d)}h(u,"setupLightsView");let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}h(Tm,"WebGLRenderState");function k2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tm(i),t.set(s,[o])):r>=a.length?(o=new Tm(i),a.push(o)):o=a[r],o}h(e,"get");function n(){t=new WeakMap}return h(n,"dispose"),{get:e,dispose:n}}h(k2,"WebGLRenderStates");var V2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G2=`uniform sampler2D shadow_pass;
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
}`,H2=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],W2=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Am=new zt,ul=new N,od=new N;function X2(i,t,e){let n=new _a,s=new et,r=new et,a=new Oe,o=new Qc,l=new jc,c={},u=e.maxTextureSize,f={[Ti]:Rn,[Rn]:Ti,[De]:De},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:V2,fragmentShader:G2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let x=this.type;this.render=function(b,C,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===xp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ir);let A=i.getRenderTarget(),P=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=x!==this.type;G&&C.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(F=>F.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,F=b.length;k<F;k++){let z=b[k],H=z.shadow;if(H===void 0){Wt("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let rt=H.getFrameExtents();s.multiply(rt),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,H.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ct,H.map===null||G===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ta){if(z.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ln(s.x,s.y,{format:ir,type:tn,minFilter:He,magFilter:He,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new ms(s.x,s.y,In),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Gi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Sn,H.map.depthTexture.magFilter=Sn}else z.isPointLight?(H.map=new iu(s.x),H.map.depthTexture=new qc(s.x,Pi)):(H.map=new ln(s.x,s.y),H.map.depthTexture=new ms(s.x,s.y,Pi)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Gi,this.type===Ir?(H.map.depthTexture.compareFunction=ct?tu:jh,H.map.depthTexture.minFilter=He,H.map.depthTexture.magFilter=He):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Sn,H.map.depthTexture.magFilter=Sn);H.camera.updateProjectionMatrix()}let dt=H.map.isWebGLCubeRenderTarget?6:1;for(let Pt=0;Pt<dt;Pt++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(H.map),i.clear());let Lt=H.getViewport(Pt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),U.viewport(a)}if(z.isPointLight){let Lt=H.camera,Jt=H.matrix,be=z.distance||Lt.far;be!==Lt.far&&(Lt.far=be,Lt.updateProjectionMatrix()),ul.setFromMatrixPosition(z.matrixWorld),Lt.position.copy(ul),od.copy(Lt.position),od.add(H2[Pt]),Lt.up.copy(W2[Pt]),Lt.lookAt(od),Lt.updateMatrixWorld(),Jt.makeTranslation(-ul.x,-ul.y,-ul.z),Am.multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Am,Lt.coordinateSystem,Lt.reversedDepth)}else H.updateMatrices(z);n=H.getFrustum(),w(C,_,H.camera,z,this.type)}H.isPointLightShadow!==!0&&this.type===Ta&&y(H,_),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(A,P,I)};function y(b,C){let _=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ln(s.x,s.y,{format:ir,type:tn})),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,_,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,_,p,v,null)}h(y,"VSMPass");function M(b,C,_,A){let P=null,I=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)P=I;else if(P=_.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let U=P.uuid,G=C.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let F=k[G];F===void 0&&(F=P.clone(),k[G]=F,C.addEventListener("dispose",S)),P=F}if(P.visible=C.visible,P.wireframe=C.wireframe,A===Ta?P.side=C.shadowSide!==null?C.shadowSide:C.side:P.side=C.shadowSide!==null?C.shadowSide:f[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=i.properties.get(P);U.light=_}return P}h(M,"getDepthMaterial");function w(b,C,_,A,P){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Ta)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let G=t.update(b),k=b.material;if(Array.isArray(k)){let F=G.groups;for(let z=0,H=F.length;z<H;z++){let rt=F[z],ct=k[rt.materialIndex];if(ct&&ct.visible){let dt=M(b,ct,A,P);b.onBeforeShadow(i,b,C,_,G,dt,rt),i.renderBufferDirect(_,null,G,dt,b,rt),b.onAfterShadow(i,b,C,_,G,dt,rt)}}}else if(k.visible){let F=M(b,k,A,P);b.onBeforeShadow(i,b,C,_,G,F,null),i.renderBufferDirect(_,null,G,F,b,null),b.onAfterShadow(i,b,C,_,G,F,null)}}let U=b.children;for(let G=0,k=U.length;G<k;G++)w(U[G],C,_,A,P)}h(w,"renderObject");function S(b){b.target.removeEventListener("dispose",S);for(let _ in c){let A=c[_],P=b.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}h(S,"onMaterialDispose")}h(X2,"WebGLShadowMap");function q2(i,t){function e(){let O=!1,_t=new Oe,Q=null,Dt=new Oe(0,0,0,0);return{setMask:h(function(Mt){Q!==Mt&&!O&&(i.colorMask(Mt,Mt,Mt,Mt),Q=Mt)},"setMask"),setLocked:h(function(Mt){O=Mt},"setLocked"),setClear:h(function(Mt,ht,Ht,ce,rn){rn===!0&&(Mt*=ce,ht*=ce,Ht*=ce),_t.set(Mt,ht,Ht,ce),Dt.equals(_t)===!1&&(i.clearColor(Mt,ht,Ht,ce),Dt.copy(_t))},"setClear"),reset:h(function(){O=!1,Q=null,Dt.set(-1,0,0,0)},"reset")}}h(e,"ColorBuffer");function n(){let O=!1,_t=!1,Q=null,Dt=null,Mt=null;return{setReversed:h(function(ht){if(_t!==ht){let Ht=t.get("EXT_clip_control");ht?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),_t=ht;let ce=Mt;Mt=null,this.setClear(ce)}},"setReversed"),getReversed:h(function(){return _t},"getReversed"),setTest:h(function(ht){ht?gt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},"setTest"),setMask:h(function(ht){Q!==ht&&!O&&(i.depthMask(ht),Q=ht)},"setMask"),setFunc:h(function(ht){if(_t&&(ht=Kp[ht]),Dt!==ht){switch(ht){case Ec:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=ht}},"setFunc"),setLocked:h(function(ht){O=ht},"setLocked"),setClear:h(function(ht){Mt!==ht&&(Mt=ht,_t&&(ht=1-ht),i.clearDepth(ht))},"setClear"),reset:h(function(){O=!1,Q=null,Dt=null,Mt=null,_t=!1},"reset")}}h(n,"DepthBuffer");function s(){let O=!1,_t=null,Q=null,Dt=null,Mt=null,ht=null,Ht=null,ce=null,rn=null;return{setTest:h(function(Ne){O||(Ne?gt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},"setTest"),setMask:h(function(Ne){_t!==Ne&&!O&&(i.stencilMask(Ne),_t=Ne)},"setMask"),setFunc:h(function(Ne,is,Fi){(Q!==Ne||Dt!==is||Mt!==Fi)&&(i.stencilFunc(Ne,is,Fi),Q=Ne,Dt=is,Mt=Fi)},"setFunc"),setOp:h(function(Ne,is,Fi){(ht!==Ne||Ht!==is||ce!==Fi)&&(i.stencilOp(Ne,is,Fi),ht=Ne,Ht=is,ce=Fi)},"setOp"),setLocked:h(function(Ne){O=Ne},"setLocked"),setClear:h(function(Ne){rn!==Ne&&(i.clearStencil(Ne),rn=Ne)},"setClear"),reset:h(function(){O=!1,_t=null,Q=null,Dt=null,Mt=null,ht=null,Ht=null,ce=null,rn=null},"reset")}}h(s,"StencilBuffer");let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},d={},p=new WeakMap,g=[],v=null,m=!1,x=null,y=null,M=null,w=null,S=null,b=null,C=null,_=new it(0,0,0),A=0,P=!1,I=null,U=null,G=null,k=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,rt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),H=rt>=1):ct.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),H=rt>=2);let dt=null,Pt={},Lt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),be=new Oe().fromArray(Lt),re=new Oe().fromArray(Jt);function nt(O,_t,Q,Dt){let Mt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(O,ht),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Q;Ht++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(_t+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return ht}h(nt,"createTexture");let wt={};wt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(br),At(!1),bt(kf),gt(i.CULL_FACE),ut(mi);function gt(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}h(gt,"enable");function Gt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}h(Gt,"disable");function jt(O,_t){return d[O]!==_t?(i.bindFramebuffer(O,_t),d[O]=_t,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t),!0):!1}h(jt,"bindFramebuffer");function Kt(O,_t){let Q=g,Dt=!1;if(O){Q=p.get(_t),Q===void 0&&(Q=[],p.set(_t,Q));let Mt=O.textures;if(Q.length!==Mt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ht=Mt.length;ht<Ht;ht++)Q[ht]=i.COLOR_ATTACHMENT0+ht;Q.length=Mt.length,Dt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Q)}h(Kt,"drawBuffers");function Te(O){return v!==O?(i.useProgram(O),v=O,!0):!1}h(Te,"useProgram");let te={[Vs]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[yp]:i.FUNC_REVERSE_SUBTRACT};te[Mp]=i.MIN,te[bp]=i.MAX;let st={[Sp]:i.ZERO,[wp]:i.ONE,[Tp]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Ip]:i.SRC_ALPHA_SATURATE,[Rp]:i.DST_COLOR,[Ep]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(O,_t,Q,Dt,Mt,ht,Ht,ce,rn,Ne){if(O===mi){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),O!==_p){if(O!==x||Ne!==P){if((y!==Vs||S!==Vs)&&(i.blendEquation(i.FUNC_ADD),y=Vs,S=Vs),Ne)switch(O){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",O);break}else switch(O){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vf:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",O);break}M=null,w=null,b=null,C=null,_.set(0,0,0),A=0,x=O,P=Ne}return}Mt=Mt||_t,ht=ht||Q,Ht=Ht||Dt,(_t!==y||Mt!==S)&&(i.blendEquationSeparate(te[_t],te[Mt]),y=_t,S=Mt),(Q!==M||Dt!==w||ht!==b||Ht!==C)&&(i.blendFuncSeparate(st[Q],st[Dt],st[ht],st[Ht]),M=Q,w=Dt,b=ht,C=Ht),(ce.equals(_)===!1||rn!==A)&&(i.blendColor(ce.r,ce.g,ce.b,rn),_.copy(ce),A=rn),x=O,P=!1}h(ut,"setBlending");function at(O,_t){O.side===De?Gt(i.CULL_FACE):gt(i.CULL_FACE);let Q=O.side===Rn;_t&&(Q=!Q),At(Q),O.blending===ds&&O.transparent===!1?ut(mi):ut(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Dt=O.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),B(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}h(at,"setMaterial");function At(O){I!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),I=O)}h(At,"setFlipSided");function bt(O){O!==mp?(gt(i.CULL_FACE),O!==U&&(O===kf?i.cullFace(i.BACK):O===gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),U=O}h(bt,"setCullFace");function ee(O){O!==G&&(H&&i.lineWidth(O),G=O)}h(ee,"setLineWidth");function B(O,_t,Q){O?(gt(i.POLYGON_OFFSET_FILL),(k!==_t||F!==Q)&&(k=_t,F=Q,a.getReversed()&&(_t=-_t),i.polygonOffset(_t,Q))):Gt(i.POLYGON_OFFSET_FILL)}h(B,"setPolygonOffset");function ae(O){O?gt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}h(ae,"setScissorTest");function kt(O){O===void 0&&(O=i.TEXTURE0+z-1),dt!==O&&(i.activeTexture(O),dt=O)}h(kt,"activeTexture");function ne(O,_t,Q){Q===void 0&&(dt===null?Q=i.TEXTURE0+z-1:Q=dt);let Dt=Pt[Q];Dt===void 0&&(Dt={type:void 0,texture:void 0},Pt[Q]=Dt),(Dt.type!==O||Dt.texture!==_t)&&(dt!==Q&&(i.activeTexture(Q),dt=Q),i.bindTexture(O,_t||wt[O]),Dt.type=O,Dt.texture=_t)}h(ne,"bindTexture");function ft(){let O=Pt[dt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}h(ft,"unbindTexture");function Ie(){try{i.compressedTexImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(Ie,"compressedTexImage2D");function L(){try{i.compressedTexImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(L,"compressedTexImage3D");function T(){try{i.texSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(T,"texSubImage2D");function X(){try{i.texSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(X,"texSubImage3D");function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(j,"compressedTexSubImage2D");function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(ot,"compressedTexSubImage3D");function pt(){try{i.texStorage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(pt,"texStorage2D");function vt(){try{i.texStorage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(vt,"texStorage3D");function J(){try{i.texImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(J,"texImage2D");function tt(){try{i.texImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}h(tt,"texImage3D");function It(O){return f[O]!==void 0?f[O]:i.getParameter(O)}h(It,"getParameter");function Nt(O,_t){f[O]!==_t&&(i.pixelStorei(O,_t),f[O]=_t)}h(Nt,"pixelStorei");function yt(O){be.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),be.copy(O))}h(yt,"scissor");function xt(O){re.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),re.copy(O))}h(xt,"viewport");function oe(O,_t){let Q=c.get(_t);Q===void 0&&(Q=new WeakMap,c.set(_t,Q));let Dt=Q.get(O);Dt===void 0&&(Dt=i.getUniformBlockIndex(_t,O.name),Q.set(O,Dt))}h(oe,"updateUBOMapping");function de(O,_t){let Dt=c.get(_t).get(O);l.get(_t)!==Dt&&(i.uniformBlockBinding(_t,Dt,O.__bindingPointIndex),l.set(_t,Dt))}h(de,"uniformBlockBinding");function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},dt=null,Pt={},d={},p=new WeakMap,g=[],v=null,m=!1,x=null,y=null,M=null,w=null,S=null,b=null,C=null,_=new it(0,0,0),A=0,P=!1,I=null,U=null,G=null,k=null,F=null,be.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return h(Ee,"reset"),{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Gt,bindFramebuffer:jt,drawBuffers:Kt,useProgram:Te,setBlending:ut,setMaterial:at,setFlipSided:At,setCullFace:bt,setLineWidth:ee,setPolygonOffset:B,setScissorTest:ae,activeTexture:kt,bindTexture:ne,unbindTexture:ft,compressedTexImage2D:Ie,compressedTexImage3D:L,texImage2D:J,texImage3D:tt,pixelStorei:Nt,getParameter:It,updateUBOMapping:oe,uniformBlockBinding:de,texStorage2D:pt,texStorage3D:vt,texSubImage2D:T,texSubImage3D:X,compressedTexSubImage2D:j,compressedTexSubImage3D:ot,scissor:yt,viewport:xt,reset:Ee}}h(q2,"WebGLState");function Y2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap,f=new Set,d,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,T){return g?new OffscreenCanvas(L,T):_o("canvas")}h(v,"createCanvas");function m(L,T,X){let j=1,ot=Ie(L);if((ot.width>X||ot.height>X)&&(j=X/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pt=Math.floor(j*ot.width),vt=Math.floor(j*ot.height);d===void 0&&(d=v(pt,vt));let J=T?v(pt,vt):d;return J.width=pt,J.height=vt,J.getContext("2d").drawImage(L,0,0,pt,vt),Wt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+pt+"x"+vt+")."),J}else return"data"in L&&Wt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}h(m,"resizeImage");function x(L){return L.generateMipmaps}h(x,"textureNeedsGenerateMipmaps");function y(L){i.generateMipmap(L)}h(y,"generateMipmap");function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}h(M,"getTargetType");function w(L,T,X,j,ot,pt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let vt;j&&(vt=t.get("EXT_texture_norm16"),vt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8),X===i.UNSIGNED_SHORT&&vt&&(J=vt.R16_EXT),X===i.SHORT&&vt&&(J=vt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),T===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8),X===i.UNSIGNED_SHORT&&vt&&(J=vt.RG16_EXT),X===i.SHORT&&vt&&(J=vt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&vt&&(J=vt.RGB16_EXT),X===i.SHORT&&vt&&(J=vt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let tt=pt?xo:ve.getTransfer(ot);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=tt===Ce?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&vt&&(J=vt.RGBA16_EXT),X===i.SHORT&&vt&&(J=vt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}h(w,"getInternalFormat");function S(L,T){let X;return L?T===null||T===Pi||T===Ca?X=i.DEPTH24_STENCIL8:T===In?X=i.DEPTH32F_STENCIL8:T===Ea&&(X=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pi||T===Ca?X=i.DEPTH_COMPONENT24:T===In?X=i.DEPTH_COMPONENT32F:T===Ea&&(X=i.DEPTH_COMPONENT16),X}h(S,"getInternalDepthFormat");function b(L,T){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==He?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}h(b,"getMipLevels");function C(L){let T=L.target;T.removeEventListener("dispose",C),A(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}h(C,"onTextureDispose");function _(L){let T=L.target;T.removeEventListener("dispose",_),I(T)}h(_,"onRenderTargetDispose");function A(L){let T=n.get(L);if(T.__webglInit===void 0)return;let X=L.source,j=p.get(X);if(j){let ot=j[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&P(L),Object.keys(j).length===0&&p.delete(X)}n.remove(L)}h(A,"deallocateTexture");function P(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let X=L.source,j=p.get(X);delete j[T.__cacheKey],a.memory.textures--}h(P,"deleteTexture");function I(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let ot=0;ot<T.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=L.textures;for(let j=0,ot=X.length;j<ot;j++){let pt=n.get(X[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(X[j])}n.remove(L)}h(I,"deallocateRenderTarget");let U=0;function G(){U=0}h(G,"resetTextureUnits");function k(){return U}h(k,"getTextureUnits");function F(L){U=L}h(F,"setTextureUnits");function z(){let L=U;return L>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}h(z,"allocateTextureUnit");function H(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}h(H,"getTextureCacheKey");function rt(L,T){let X=n.get(L);if(L.isVideoTexture&&ne(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let j=L.image;if(j===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(X,L,T);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}h(rt,"setTexture2D");function ct(L,T){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Gt(X,L,T);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}h(ct,"setTexture2DArray");function dt(L,T){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Gt(X,L,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}h(dt,"setTexture3D");function Pt(L,T){let X=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&X.__version!==L.version){jt(X,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}h(Pt,"setTextureCube");let Lt={[Gs]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},Jt={[Sn]:i.NEAREST,[zp]:i.NEAREST_MIPMAP_NEAREST,[el]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},be={[Gp]:i.NEVER,[Yp]:i.ALWAYS,[Hp]:i.LESS,[jh]:i.LEQUAL,[Wp]:i.EQUAL,[tu]:i.GEQUAL,[Xp]:i.GREATER,[qp]:i.NOTEQUAL};function re(L,T){if(T.type===In&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===He||T.magFilter===mh||T.magFilter===el||T.magFilter===ii||T.minFilter===He||T.minFilter===mh||T.minFilter===el||T.minFilter===ii)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Jt[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Jt[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==el&&T.minFilter!==ii||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}h(re,"setTextureParameters");function nt(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C));let j=T.source,ot=p.get(j);ot===void 0&&(ot={},p.set(j,ot));let pt=H(T);if(pt!==L.__cacheKey){ot[pt]===void 0&&(ot[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ot[pt].usedTimes++;let vt=ot[L.__cacheKey];vt!==void 0&&(ot[L.__cacheKey].usedTimes--,vt.usedTimes===0&&P(T)),L.__cacheKey=pt,L.__webglTexture=ot[pt].texture}return X}h(nt,"initTexture");function wt(L,T,X){return Math.floor(Math.floor(L/X)/T)}h(wt,"getRow");function gt(L,T,X,j){let pt=L.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,j,T.data);else{pt.sort((Nt,yt)=>Nt.start-yt.start);let vt=0;for(let Nt=1;Nt<pt.length;Nt++){let yt=pt[vt],xt=pt[Nt],oe=yt.start+yt.count,de=wt(xt.start,T.width,4),Ee=wt(yt.start,T.width,4);xt.start<=oe+1&&de===Ee&&wt(xt.start+xt.count-1,T.width,4)===de?yt.count=Math.max(yt.count,xt.start+xt.count-yt.start):(++vt,pt[vt]=xt)}pt.length=vt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Nt=0,yt=pt.length;Nt<yt;Nt++){let xt=pt[Nt],oe=Math.floor(xt.start/4),de=Math.ceil(xt.count/4),Ee=oe%T.width,O=Math.floor(oe/T.width),_t=de,Q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Ee,O,_t,Q,X,j,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}h(gt,"updateTexture");function Gt(L,T,X){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);let ot=nt(L,T),pt=T.source;e.bindTexture(j,L.__webglTexture,i.TEXTURE0+X);let vt=n.get(pt);if(pt.version!==vt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Q=ve.getPrimaries(ve.workingColorSpace),Dt=T.colorSpace===vs?null:ve.getPrimaries(T.colorSpace),Mt=T.colorSpace===vs||Q===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=m(T.image,!1,s.maxTextureSize);tt=ft(T,tt);let It=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),yt=w(T.internalFormat,It,Nt,T.normalized,T.colorSpace,T.isVideoTexture);re(j,T);let xt,oe=T.mipmaps,de=T.isVideoTexture!==!0,Ee=vt.__version===void 0||ot===!0,O=pt.dataReady,_t=b(T,tt);if(T.isDepthTexture)yt=S(T.format===nr,T.type),Ee&&(de?e.texStorage2D(i.TEXTURE_2D,1,yt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,yt,tt.width,tt.height,0,It,Nt,null));else if(T.isDataTexture)if(oe.length>0){de&&Ee&&e.texStorage2D(i.TEXTURE_2D,_t,yt,oe[0].width,oe[0].height);for(let Q=0,Dt=oe.length;Q<Dt;Q++)xt=oe[Q],de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,xt.width,xt.height,It,Nt,xt.data):e.texImage2D(i.TEXTURE_2D,Q,yt,xt.width,xt.height,0,It,Nt,xt.data);T.generateMipmaps=!1}else de?(Ee&&e.texStorage2D(i.TEXTURE_2D,_t,yt,tt.width,tt.height),O&&gt(T,tt,It,Nt)):e.texImage2D(i.TEXTURE_2D,0,yt,tt.width,tt.height,0,It,Nt,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,yt,oe[0].width,oe[0].height,tt.depth);for(let Q=0,Dt=oe.length;Q<Dt;Q++)if(xt=oe[Q],T.format!==si)if(It!==null)if(de){if(O)if(T.layerUpdates.size>0){let Mt=ed(xt.width,xt.height,T.format,T.type);for(let ht of T.layerUpdates){let Ht=xt.data.subarray(ht*Mt/xt.data.BYTES_PER_ELEMENT,(ht+1)*Mt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ht,xt.width,xt.height,1,It,Ht)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,xt.width,xt.height,tt.depth,It,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,yt,xt.width,xt.height,tt.depth,0,xt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,xt.width,xt.height,tt.depth,It,Nt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,yt,xt.width,xt.height,tt.depth,0,It,Nt,xt.data)}else{de&&Ee&&e.texStorage2D(i.TEXTURE_2D,_t,yt,oe[0].width,oe[0].height);for(let Q=0,Dt=oe.length;Q<Dt;Q++)xt=oe[Q],T.format!==si?It!==null?de?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,xt.width,xt.height,It,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,yt,xt.width,xt.height,0,xt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,xt.width,xt.height,It,Nt,xt.data):e.texImage2D(i.TEXTURE_2D,Q,yt,xt.width,xt.height,0,It,Nt,xt.data)}else if(T.isDataArrayTexture)if(de){if(Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,yt,tt.width,tt.height,tt.depth),O)if(T.layerUpdates.size>0){let Q=ed(tt.width,tt.height,T.format,T.type);for(let Dt of T.layerUpdates){let Mt=tt.data.subarray(Dt*Q/tt.data.BYTES_PER_ELEMENT,(Dt+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,tt.width,tt.height,1,It,Nt,Mt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,It,Nt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,tt.width,tt.height,tt.depth,0,It,Nt,tt.data);else if(T.isData3DTexture)de?(Ee&&e.texStorage3D(i.TEXTURE_3D,_t,yt,tt.width,tt.height,tt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,It,Nt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,tt.width,tt.height,tt.depth,0,It,Nt,tt.data);else if(T.isFramebufferTexture){if(Ee)if(de)e.texStorage2D(i.TEXTURE_2D,_t,yt,tt.width,tt.height);else{let Q=tt.width,Dt=tt.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,yt,Q,Dt,0,It,Nt,null),Q>>=1,Dt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),tt.parentNode!==Q){Q.appendChild(tt),f.add(T),Q.onpaint=ce=>{let rn=ce.changedElements;for(let Ne of f)rn.includes(Ne.image)&&(Ne.needsUpdate=!0)},Q.requestPaint();return}let Dt=0,Mt=i.RGBA,ht=i.RGBA,Ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Dt,Mt,ht,Ht,tt),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&Ee){let Q=Ie(oe[0]);e.texStorage2D(i.TEXTURE_2D,_t,yt,Q.width,Q.height)}for(let Q=0,Dt=oe.length;Q<Dt;Q++)xt=oe[Q],de?O&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It,Nt,xt):e.texImage2D(i.TEXTURE_2D,Q,yt,It,Nt,xt);T.generateMipmaps=!1}else if(de){if(Ee){let Q=Ie(tt);e.texStorage2D(i.TEXTURE_2D,_t,yt,Q.width,Q.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Nt,tt)}else e.texImage2D(i.TEXTURE_2D,0,yt,It,Nt,tt);x(T)&&y(j),vt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}h(Gt,"uploadTexture");function jt(L,T,X){if(T.image.length!==6)return;let j=nt(L,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let pt=n.get(ot);if(ot.version!==pt.__version||j===!0){e.activeTexture(i.TEXTURE0+X);let vt=ve.getPrimaries(ve.workingColorSpace),J=T.colorSpace===vs?null:ve.getPrimaries(T.colorSpace),tt=T.colorSpace===vs||vt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let It=T.isCompressedTexture||T.image[0].isCompressedTexture,Nt=T.image[0]&&T.image[0].isDataTexture,yt=[];for(let ht=0;ht<6;ht++)!It&&!Nt?yt[ht]=m(T.image[ht],!0,s.maxCubemapSize):yt[ht]=Nt?T.image[ht].image:T.image[ht],yt[ht]=ft(T,yt[ht]);let xt=yt[0],oe=r.convert(T.format,T.colorSpace),de=r.convert(T.type),Ee=w(T.internalFormat,oe,de,T.normalized,T.colorSpace),O=T.isVideoTexture!==!0,_t=pt.__version===void 0||j===!0,Q=ot.dataReady,Dt=b(T,xt);re(i.TEXTURE_CUBE_MAP,T);let Mt;if(It){O&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ee,xt.width,xt.height);for(let ht=0;ht<6;ht++){Mt=yt[ht].mipmaps;for(let Ht=0;Ht<Mt.length;Ht++){let ce=Mt[Ht];T.format!==si?oe!==null?O?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ce.width,ce.height,oe,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,Ee,ce.width,ce.height,0,ce.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ce.width,ce.height,oe,de,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,Ee,ce.width,ce.height,0,oe,de,ce.data)}}}else{if(Mt=T.mipmaps,O&&_t){Mt.length>0&&Dt++;let ht=Ie(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Ee,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Nt){O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,yt[ht].width,yt[ht].height,oe,de,yt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ee,yt[ht].width,yt[ht].height,0,oe,de,yt[ht].data);for(let Ht=0;Ht<Mt.length;Ht++){let rn=Mt[Ht].image[ht].image;O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,rn.width,rn.height,oe,de,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,Ee,rn.width,rn.height,0,oe,de,rn.data)}}else{O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,oe,de,yt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ee,oe,de,yt[ht]);for(let Ht=0;Ht<Mt.length;Ht++){let ce=Mt[Ht];O?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,oe,de,ce.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,Ee,oe,de,ce.image[ht])}}}x(T)&&y(i.TEXTURE_CUBE_MAP),pt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}h(jt,"uploadCubeTexture");function Kt(L,T,X,j,ot,pt){let vt=r.convert(X.format,X.colorSpace),J=r.convert(X.type),tt=w(X.internalFormat,vt,J,X.normalized,X.colorSpace),It=n.get(T),Nt=n.get(X);if(Nt.__renderTarget=T,!It.__hasExternalTextures){let yt=Math.max(1,T.width>>pt),xt=Math.max(1,T.height>>pt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,pt,tt,yt,xt,T.depth,0,vt,J,null):e.texImage2D(ot,pt,tt,yt,xt,0,vt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),kt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ot,Nt.__webglTexture,0,ae(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ot,Nt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}h(Kt,"setupFrameBufferTexture");function Te(L,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let j=T.depthTexture,ot=j&&j.isDepthTexture?j.type:null,pt=S(T.stencilBuffer,ot),vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;kt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(T),pt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(T),pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,L)}else{let j=T.textures;for(let ot=0;ot<j.length;ot++){let pt=j[ot],vt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),tt=w(pt.internalFormat,vt,J,pt.normalized,pt.colorSpace);kt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(T),tt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}h(Te,"setupRenderBufferStorage");function te(L,T,X){let j=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(T.depthTexture);if(ot.__renderTarget=T,(!ot.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j){if(ot.__webglInit===void 0&&(ot.__webglInit=!0,T.depthTexture.addEventListener("dispose",C)),ot.__webglTexture===void 0){ot.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),re(i.TEXTURE_CUBE_MAP,T.depthTexture);let It=r.convert(T.depthTexture.format),Nt=r.convert(T.depthTexture.type),yt;T.depthTexture.format===Gi?yt=i.DEPTH_COMPONENT24:T.depthTexture.format===nr&&(yt=i.DEPTH24_STENCIL8);for(let xt=0;xt<6;xt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,T.width,T.height,0,It,Nt,null)}}else rt(T.depthTexture,0);let pt=ot.__webglTexture,vt=ae(T),J=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,tt=T.depthTexture.format===nr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gi)kt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,pt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,pt,0);else if(T.depthTexture.format===nr)kt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,pt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,pt,0);else throw new Error("Unknown depthTexture format")}h(te,"setupDepthTexture");function st(L){let T=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let ot=h(()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",ot)},"disposeEvent");j.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=j}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let j=0;j<6;j++)te(T.__webglFramebuffer[j],L,j);else{let j=L.texture.mipmaps;j&&j.length>0?te(T.__webglFramebuffer[0],L,0):te(T.__webglFramebuffer,L,0)}else if(X){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),Te(T.__webglDepthbuffer[j],L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}}else{let j=L.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Te(T.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}h(st,"setupDepthRenderbuffer");function ut(L,T,X){let j=n.get(L);T!==void 0&&Kt(j.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&st(L)}h(ut,"rebindTextures");function at(L){let T=L.texture,X=n.get(L),j=n.get(T);L.addEventListener("dispose",_);let ot=L.textures,pt=L.isWebGLCubeRenderTarget===!0,vt=ot.length>1;if(vt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,a.memory.textures++),pt){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let tt=0;tt<T.mipmaps.length;tt++)X.__webglFramebuffer[J][tt]=i.createFramebuffer()}else X.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)X.__webglFramebuffer[J]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(vt)for(let J=0,tt=ot.length;J<tt;J++){let It=n.get(ot[J]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&kt(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<ot.length;J++){let tt=ot[J];X.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let It=r.convert(tt.format,tt.colorSpace),Nt=r.convert(tt.type),yt=w(tt.internalFormat,It,Nt,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),xt=ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,yt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,X.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),re(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Kt(X.__webglFramebuffer[J][tt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else Kt(X.__webglFramebuffer[J],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);x(T)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let J=0,tt=ot.length;J<tt;J++){let It=ot[J],Nt=n.get(It),yt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Nt.__webglTexture),re(yt,It),Kt(X.__webglFramebuffer,L,It,i.COLOR_ATTACHMENT0+J,yt,0),x(It)&&y(yt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,j.__webglTexture),re(J,T),T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Kt(X.__webglFramebuffer[tt],L,T,i.COLOR_ATTACHMENT0,J,tt);else Kt(X.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,J,0);x(T)&&y(J),e.unbindTexture()}L.depthBuffer&&st(L)}h(at,"setupRenderTarget");function At(L){let T=L.textures;for(let X=0,j=T.length;X<j;X++){let ot=T[X];if(x(ot)){let pt=M(L),vt=n.get(ot).__webglTexture;e.bindTexture(pt,vt),y(pt),e.unbindTexture()}}}h(At,"updateRenderTargetMipmap");let bt=[],ee=[];function B(L){if(L.samples>0){if(kt(L)===!1){let T=L.textures,X=L.width,j=L.height,ot=i.COLOR_BUFFER_BIT,pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(L),J=T.length>1;if(J)for(let It=0;It<T.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let tt=L.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[It]);let Nt=n.get(T[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,X,j,0,0,X,j,ot,i.NEAREST),l===!0&&(bt.length=0,ee.length=0,bt.push(i.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.resolveDepthBuffer===!1&&(bt.push(pt),ee.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let It=0;It<T.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,vt.__webglColorRenderbuffer[It]);let Nt=n.get(T[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}h(B,"updateMultisampleRenderTarget");function ae(L){return Math.min(s.maxSamples,L.samples)}h(ae,"getRenderTargetSamples");function kt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}h(kt,"useMultisampledRTT");function ne(L){let T=a.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}h(ne,"updateVideoTexture");function ft(L,T){let X=L.colorSpace,j=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Sr&&X!==vs&&(ve.getTransfer(X)===Ce?(j!==si||ot!==Yn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",X)),T}h(ft,"verifyColorSpace");function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}h(Ie,"getDimensions"),this.allocateTextureUnit=z,this.resetTextureUnits=G,this.getTextureUnits=k,this.setTextureUnits=F,this.setTexture2D=rt,this.setTexture2DArray=ct,this.setTexture3D=dt,this.setTextureCube=Pt,this.rebindTextures=ut,this.setupRenderTarget=at,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=kt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}h(Y2,"WebGLTextures");function Z2(i,t){function e(n,s=vs){let r,a=ve.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wf)return i.BYTE;if(n===Xf)return i.SHORT;if(n===Ea)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Zf)return i.ALPHA;if(n===$f)return i.RGB;if(n===si)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===yh)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Mh)return i.RG_INTEGER;if(n===bh)return i.RGBA_INTEGER;if(n===nl||n===il||n===sl||n===rl)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sh||n===wh||n===Th||n===Ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eh||n===Ch||n===Rh||n===Ph||n===Ih||n===al||n===Lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eh||n===Ch)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ph)return r.COMPRESSED_R11_EAC;if(n===Ih)return r.COMPRESSED_SIGNED_R11_EAC;if(n===al)return r.COMPRESSED_RG11_EAC;if(n===Lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dh||n===Uh||n===Nh||n===Fh||n===Bh||n===Oh||n===zh||n===kh||n===Vh||n===Gh||n===Hh||n===Wh||n===Xh||n===qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yh||n===Zh||n===$h)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yh)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jh||n===Kh||n===ol||n===Qh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ca?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return h(e,"convert"),{convert:e}}h(Z2,"WebGLUtils");var $2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`,md=class{static{h(this,"WebXRDepthSensing")}constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:$2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends Hi{static{h(this,"WebXRManager")}constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new md,x={},y=e.getContextAttributes(),M=null,w=null,S=[],b=[],C=new et,_=null,A=new Cn;A.viewport=new Oe;let P=new Cn;P.viewport=new Oe;let I=[A,P],U=new fh,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let wt=S[nt];return wt===void 0&&(wt=new ma,S[nt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(nt){let wt=S[nt];return wt===void 0&&(wt=new ma,S[nt]=wt),wt.getGripSpace()},this.getHand=function(nt){let wt=S[nt];return wt===void 0&&(wt=new ma,S[nt]=wt),wt.getHandSpace()};function F(nt){let wt=b.indexOf(nt.inputSource);if(wt===-1)return;let gt=S[wt];gt!==void 0&&(gt.update(nt.inputSource,nt.frame,c||a),gt.dispatchEvent({type:nt.type,data:nt.inputSource}))}h(F,"onSessionEvent");function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let nt=0;nt<S.length;nt++){let wt=b[nt];wt!==null&&(b[nt]=null,S[nt].disconnect(wt))}G=null,k=null,m.reset();for(let nt in x)delete x[nt];t.setRenderTarget(M),p=null,d=null,f=null,s=null,w=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}h(z,"onSessionEnd"),this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Gt=null,jt=null;y.depth&&(jt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?nr:Gi,Gt=y.stencil?Ca:Pi);let Kt={colorFormat:e.RGBA8,depthFormat:jt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ln(d.textureWidth,d.textureHeight,{format:si,type:Yn,depthTexture:new ms(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ln(p.framebufferWidth,p.framebufferHeight,{format:si,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(nt){for(let wt=0;wt<nt.removed.length;wt++){let gt=nt.removed[wt],Gt=b.indexOf(gt);Gt>=0&&(b[Gt]=null,S[Gt].disconnect(gt))}for(let wt=0;wt<nt.added.length;wt++){let gt=nt.added[wt],Gt=b.indexOf(gt);if(Gt===-1){for(let Kt=0;Kt<S.length;Kt++)if(Kt>=b.length){b.push(gt),Gt=Kt;break}else if(b[Kt]===null){b[Kt]=gt,Gt=Kt;break}if(Gt===-1)break}let jt=S[Gt];jt&&jt.connect(gt)}}h(H,"onInputSourcesChange");let rt=new N,ct=new N;function dt(nt,wt,gt){rt.setFromMatrixPosition(wt.matrixWorld),ct.setFromMatrixPosition(gt.matrixWorld);let Gt=rt.distanceTo(ct),jt=wt.projectionMatrix.elements,Kt=gt.projectionMatrix.elements,Te=jt[14]/(jt[10]-1),te=jt[14]/(jt[10]+1),st=(jt[9]+1)/jt[5],ut=(jt[9]-1)/jt[5],at=(jt[8]-1)/jt[0],At=(Kt[8]+1)/Kt[0],bt=Te*at,ee=Te*At,B=Gt/(-at+At),ae=B*-at;if(wt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ae),nt.translateZ(B),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),jt[10]===-1)nt.projectionMatrix.copy(wt.projectionMatrix),nt.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{let kt=Te+B,ne=te+B,ft=bt-ae,Ie=ee+(Gt-ae),L=st*te/ne*kt,T=ut*te/ne*kt;nt.projectionMatrix.makePerspective(ft,Ie,L,T,kt,ne),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}h(dt,"setProjectionFromUnion");function Pt(nt,wt){wt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(wt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}h(Pt,"updateCamera"),this.updateCamera=function(nt){if(s===null)return;let wt=nt.near,gt=nt.far;m.texture!==null&&(m.depthNear>0&&(wt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),U.near=P.near=A.near=wt,U.far=P.far=A.far=gt,(G!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,k=U.far),U.layers.mask=nt.layers.mask|6,A.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Gt=nt.parent,jt=U.cameras;Pt(U,Gt);for(let Kt=0;Kt<jt.length;Kt++)Pt(jt[Kt],Gt);jt.length===2?dt(U,A,P):U.projectionMatrix.copy(A.projectionMatrix),Lt(nt,U,Gt)};function Lt(nt,wt,gt){gt===null?nt.matrix.copy(wt.matrixWorld):(nt.matrix.copy(gt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(wt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(wt.projectionMatrix),nt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Oc*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}h(Lt,"updateUserCamera"),this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(nt){return x[nt]};let Jt=null;function be(nt,wt){if(u=wt.getViewerPose(c||a),g=wt,u!==null){let gt=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Gt=!1;gt.length!==U.cameras.length&&(U.cameras.length=0,Gt=!0);for(let te=0;te<gt.length;te++){let st=gt[te],ut=null;if(p!==null)ut=p.getViewport(st);else{let At=f.getViewSubImage(d,st);ut=At.viewport,te===0&&(t.setRenderTargetTextures(w,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(w))}let at=I[te];at===void 0&&(at=new Cn,at.layers.enable(te),at.viewport=new Oe,I[te]=at),at.matrix.fromArray(st.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(st.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ut.x,ut.y,ut.width,ut.height),te===0&&(U.matrix.copy(at.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Gt===!0&&U.cameras.push(at)}let jt=s.enabledFeatures;if(jt&&jt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let te=f.getDepthInformation(gt[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(jt&&jt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let te=0;te<gt.length;te++){let st=gt[te].camera;if(st){let ut=x[st];ut||(ut=new Co,x[st]=ut);let at=f.getCameraImage(st);ut.sourceTexture=at}}}}for(let gt=0;gt<S.length;gt++){let Gt=b[gt],jt=S[gt];Gt!==null&&jt!==void 0&&jt.update(Gt,wt,c||a)}Jt&&Jt(nt,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),g=null}h(be,"onAnimationFrame");let re=new Em;re.setAnimationLoop(be),this.setAnimationLoop=function(nt){Jt=nt},this.dispose=function(){}}},K2=new zt,Dm=new le;Dm.set(-1,0,0,0,1,0,0,0,1);function Q2(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}h(e,"refreshTransformUniform");function n(m,x){x.color.getRGB(m.fogColor.value,Qf(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}h(n,"refreshFogUniforms");function s(m,x,y,M,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&p(m,x,w)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,y,M):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}h(s,"refreshMaterialUniforms");function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Rn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Rn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),M=y.envMap,w=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(K2.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dm),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}h(r,"refreshUniformsCommon");function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}h(a,"refreshUniformsLine");function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}h(o,"refreshUniformsDash");function l(m,x,y,M){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=M*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}h(l,"refreshUniformsPoints");function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}h(c,"refreshUniformsSprites");function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}h(u,"refreshUniformsPhong");function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}h(f,"refreshUniformsToon");function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}h(d,"refreshUniformsStandard");function p(m,x,y){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Rn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}h(p,"refreshUniformsPhysical");function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}h(g,"refreshUniformsMatcap");function v(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return h(v,"refreshUniformsDistance"),{refreshFogUniforms:n,refreshMaterialUniforms:s}}h(Q2,"WebGLMaterials");function j2(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let w=M.program;n.uniformBlockBinding(y,w)}h(l,"bind");function c(y,M){let w=s[y.id];w===void 0&&(g(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}h(c,"update");function u(y){let M=f();y.__bindingPointIndex=M;let w=i.createBuffer(),S=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}h(u,"createBuffer");function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}h(f,"allocateBindingPointIndex");function d(y){let M=s[y.id],w=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,C=w.length;b<C;b++){let _=Array.isArray(w[b])?w[b]:[w[b]];for(let A=0,P=_.length;A<P;A++){let I=_[A];if(p(I,b,A,S)===!0){let U=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],k=0;for(let F=0;F<G.length;F++){let z=G[F],H=v(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,U+k,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):ArrayBuffer.isView(z)?I.__data.set(new z.constructor(z.buffer,z.byteOffset,I.__data.length)):(z.toArray(I.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}h(d,"updateBufferData");function p(y,M,w,S){let b=y.value,C=M+"_"+w;if(S[C]===void 0)return typeof b=="number"||typeof b=="boolean"?S[C]=b:ArrayBuffer.isView(b)?S[C]=b.slice():S[C]=b.clone(),!0;{let _=S[C];if(typeof b=="number"||typeof b=="boolean"){if(_!==b)return S[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(_.equals(b)===!1)return _.copy(b),!0}}return!1}h(p,"hasUniformChanged");function g(y){let M=y.uniforms,w=0,S=16;for(let C=0,_=M.length;C<_;C++){let A=Array.isArray(M[C])?M[C]:[M[C]];for(let P=0,I=A.length;P<I;P++){let U=A[P],G=Array.isArray(U.value)?U.value:[U.value];for(let k=0,F=G.length;k<F;k++){let z=G[k],H=v(z),rt=w%S,ct=rt%H.boundary,dt=rt+ct;w+=ct,dt!==0&&S-dt<H.storage&&(w+=S-dt),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=H.storage}}}let b=w%S;return b>0&&(w+=S-b),y.__size=w,y.__cache={},this}h(g,"prepareUniformsGroup");function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),M}h(v,"getUniformSize");function m(y){let M=y.target;M.removeEventListener("dispose",m);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}h(m,"onUniformsGroupsDispose");function x(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return h(x,"dispose"),{bind:l,update:c,dispose:x}}h(j2,"WebGLUniformsGroups");var tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function eM(){return Wi===null&&(Wi=new Ar(tM,16,16,ir,tn),Wi.name="DFG_LUT",Wi.minFilter=He,Wi.magFilter=He,Wi.wrapS=hi,Wi.wrapT=hi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}h(eM,"getDFGLUT");var su=class{static{h(this,"WebGLRenderer")}constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,m=new Set([bh,Mh,yh]),x=new Set([Yn,Pi,Ea,Ca,xh,_h]),y=new Uint32Array(4),M=new Int32Array(4),w=new N,S=null,b=null,C=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,U=null;this._outputColorSpace=Xe;let G=0,k=0,F=null,z=-1,H=null,rt=new Oe,ct=new Oe,dt=null,Pt=new it(0),Lt=0,Jt=e.width,be=e.height,re=1,nt=null,wt=null,gt=new Oe(0,0,Jt,be),Gt=new Oe(0,0,Jt,be),jt=!1,Kt=new _a,Te=!1,te=!1,st=new zt,ut=new N,at=new Oe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function ee(){return F===null?re:1}h(ee,"getTargetPixelRatio");let B=n;function ae(R,V){return e.getContext(R,V)}h(ae,"getContext");try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"184"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",ce,!1),B===null){let V="webgl2";if(B=ae(V,R),B===null)throw ae(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Zt("WebGLRenderer: "+R.message),R}let kt,ne,ft,Ie,L,T,X,j,ot,pt,vt,J,tt,It,Nt,yt,xt,oe,de,Ee,O,_t,Q;function Dt(){kt=new ly(B),kt.init(),O=new Z2(B,kt),ne=new ty(B,kt,t,O),ft=new q2(B,kt),ne.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Ie=new uy(B),L=new L2,T=new Y2(B,kt,ft,L,ne,O,Ie),X=new oy(P),j=new mx(B),_t=new Qv(B,j),ot=new cy(B,j,Ie,_t),pt=new dy(B,ot,j,_t,Ie),oe=new fy(B,ne,T),Nt=new ey(L),vt=new I2(P,X,kt,ne,_t,Nt),J=new Q2(P,L),tt=new U2,It=new k2(kt),xt=new Kv(P,X,ft,pt,g,l),yt=new X2(P,pt,ne),Q=new j2(B,Ie,ne,ft),de=new jv(B,kt,Ie),Ee=new hy(B,kt,Ie),Ie.programs=vt.programs,P.capabilities=ne,P.extensions=kt,P.properties=L,P.renderLists=tt,P.shadowMap=yt,P.state=ft,P.info=Ie}h(Dt,"initGLContext"),Dt(),v!==Yn&&(A=new my(v,e.width,e.height,s,r));let Mt=new gd(P,B);this.xr=Mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(R){R!==void 0&&(re=R,this.setSize(Jt,be,!1))},this.getSize=function(R){return R.set(Jt,be)},this.setSize=function(R,V,$=!0){if(Mt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Jt=R,be=V,e.width=Math.floor(R*re),e.height=Math.floor(V*re),$===!0&&(e.style.width=R+"px",e.style.height=V+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(Jt*re,be*re).floor()},this.setDrawingBufferSize=function(R,V,$){Jt=R,be=V,re=$,e.width=Math.floor(R*$),e.height=Math.floor(V*$),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v===Yn){Zt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Wt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(rt)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,V,$,Y){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,V,$,Y),ft.viewport(rt.copy(gt).multiplyScalar(re).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,V,$,Y){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,V,$,Y),ft.scissor(ct.copy(Gt).multiplyScalar(re).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){ft.setScissorTest(jt=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){wt=R},this.getClearColor=function(R){return R.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,$=!0){let Y=0;if(R){let Z=!1;if(F!==null){let Et=F.texture.format;Z=m.has(Et)}if(Z){let Et=F.texture.type,Ft=x.has(Et),Tt=xt.getClearColor(),Vt=xt.getClearAlpha(),qt=Tt.r,he=Tt.g,_e=Tt.b;Ft?(y[0]=qt,y[1]=he,y[2]=_e,y[3]=Vt,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=qt,M[1]=he,M[2]=_e,M[3]=Vt,B.clearBufferiv(B.COLOR,0,M))}else Y|=B.COLOR_BUFFER_BIT}V&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",ce,!1),xt.dispose(),tt.dispose(),It.dispose(),L.dispose(),X.dispose(),pt.dispose(),_t.dispose(),Q.dispose(),vt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",x0),Mt.removeEventListener("sessionend",_0),mr.stop()};function ht(R){R.preventDefault(),vo("WebGLRenderer: Context Lost."),I=!0}h(ht,"onContextLost");function Ht(){vo("WebGLRenderer: Context Restored."),I=!1;let R=Ie.autoReset,V=yt.enabled,$=yt.autoUpdate,Y=yt.needsUpdate,Z=yt.type;Dt(),Ie.autoReset=R,yt.enabled=V,yt.autoUpdate=$,yt.needsUpdate=Y,yt.type=Z}h(Ht,"onContextRestore");function ce(R){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}h(ce,"onContextCreationError");function rn(R){let V=R.target;V.removeEventListener("dispose",rn),Ne(V)}h(rn,"onMaterialDispose");function Ne(R){is(R),L.remove(R)}h(Ne,"deallocateMaterial");function is(R){let V=L.get(R).programs;V!==void 0&&(V.forEach(function($){vt.releaseProgram($)}),R.isShaderMaterial&&vt.releaseShaderCache(R))}h(is,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(R,V,$,Y,Z,Et){V===null&&(V=At);let Ft=Z.isMesh&&Z.matrixWorld.determinant()<0,Tt=$g(R,V,$,Y,Z);ft.setMaterial(Y,Ft);let Vt=$.index,qt=1;if(Y.wireframe===!0){if(Vt=ot.getWireframeAttribute($),Vt===void 0)return;qt=2}let he=$.drawRange,_e=$.attributes.position,Yt=he.start*qt,Fe=(he.start+he.count)*qt;Et!==null&&(Yt=Math.max(Yt,Et.start*qt),Fe=Math.min(Fe,(Et.start+Et.count)*qt)),Vt!==null?(Yt=Math.max(Yt,0),Fe=Math.min(Fe,Vt.count)):_e!=null&&(Yt=Math.max(Yt,0),Fe=Math.min(Fe,_e.count));let an=Fe-Yt;if(an<0||an===1/0)return;_t.setup(Z,Y,Tt,$,Vt);let en,Ve=de;if(Vt!==null&&(en=j.get(Vt),Ve=Ee,Ve.setIndex(en)),Z.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*ee()),Ve.setMode(B.LINES)):Ve.setMode(B.TRIANGLES);else if(Z.isLine){let Un=Y.linewidth;Un===void 0&&(Un=1),ft.setLineWidth(Un*ee()),Z.isLineSegments?Ve.setMode(B.LINES):Z.isLineLoop?Ve.setMode(B.LINE_LOOP):Ve.setMode(B.LINE_STRIP)}else Z.isPoints?Ve.setMode(B.POINTS):Z.isSprite&&Ve.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Un=Z._multiDrawStarts,Ut=Z._multiDrawCounts,Jn=Z._multiDrawCount,Ae=Vt?j.get(Vt).bytesPerElement:1,li=L.get(Y).currentProgram.getUniforms();for(let Bi=0;Bi<Jn;Bi++)li.setValue(B,"_gl_DrawID",Bi),Ve.render(Un[Bi]/Ae,Ut[Bi])}else if(Z.isInstancedMesh)Ve.renderInstances(Yt,an,Z.count);else if($.isInstancedBufferGeometry){let Un=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ut=Math.min($.instanceCount,Un);Ve.renderInstances(Yt,an,Ut)}else Ve.render(Yt,an)};function Fi(R,V,$){R.transparent===!0&&R.side===De&&R.forceSinglePass===!1?(R.side=Rn,R.needsUpdate=!0,ql(R,V,$),R.side=Ti,R.needsUpdate=!0,ql(R,V,$),R.side=De):ql(R,V,$)}h(Fi,"prepareMaterial"),this.compile=function(R,V,$=null){$===null&&($=R),b=It.get($),b.init(V),_.push(b),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights();let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let Tt=Et[Ft];Fi(Tt,$,Z),Y.add(Tt)}else Fi(Et,$,Z),Y.add(Et)}),b=_.pop(),Y},this.compileAsync=function(R,V,$=null){let Y=this.compile(R,V,$);return new Promise(Z=>{function Et(){if(Y.forEach(function(Ft){L.get(Ft).currentProgram.isReady()&&Y.delete(Ft)}),Y.size===0){Z(R);return}setTimeout(Et,10)}h(Et,"checkMaterialsReady"),kt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Hu=null;function Yg(R){Hu&&Hu(R)}h(Yg,"onAnimationFrame");function x0(){mr.stop()}h(x0,"onXRSessionStart");function _0(){mr.start()}h(_0,"onXRSessionEnd");let mr=new Em;mr.setAnimationLoop(Yg),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(R){Hu=R,Mt.setAnimationLoop(R),R===null?mr.stop():mr.start()},Mt.addEventListener("sessionstart",x0),Mt.addEventListener("sessionend",_0),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(R,V);let $=Mt.enabled===!0&&Mt.isPresenting===!0,Y=A!==null&&(F===null||$)&&A.begin(P,F);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(V),V=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,V,F),b=It.get(R,_.length),b.init(V),b.state.textureUnits=T.getTextureUnits(),_.push(b),st.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Kt.setFromProjectionMatrix(st,wi,V.reversedDepth),te=this.localClippingEnabled,Te=Nt.init(this.clippingPlanes,te),S=tt.get(R,C.length),S.init(),C.push(S),Mt.enabled===!0&&Mt.isPresenting===!0){let Ft=P.xr.getDepthSensingMesh();Ft!==null&&Wu(Ft,V,-1/0,P.sortObjects)}Wu(R,V,0,P.sortObjects),S.finish(),P.sortObjects===!0&&S.sort(nt,wt),bt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,bt&&xt.addToRenderList(S,R),this.info.render.frame++,Te===!0&&Nt.beginShadows();let Z=b.state.shadowsArray;if(yt.render(Z,R,V),Te===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&A.hasRenderPass())===!1){let Ft=S.opaque,Tt=S.transmissive;if(b.setupLights(),V.isArrayCamera){let Vt=V.cameras;if(Tt.length>0)for(let qt=0,he=Vt.length;qt<he;qt++){let _e=Vt[qt];y0(Ft,Tt,R,_e)}bt&&xt.render(R);for(let qt=0,he=Vt.length;qt<he;qt++){let _e=Vt[qt];v0(S,R,_e,_e.viewport)}}else Tt.length>0&&y0(Ft,Tt,R,V),bt&&xt.render(R),v0(S,R,V)}F!==null&&k===0&&(T.updateMultisampleRenderTarget(F),T.updateRenderTargetMipmap(F)),Y&&A.end(P),R.isScene===!0&&R.onAfterRender(P,R,V),_t.resetDefaultState(),z=-1,H=null,_.pop(),_.length>0?(b=_[_.length-1],T.setTextureUnits(b.state.textureUnits),Te===!0&&Nt.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,U!==null&&U.renderEnd()};function Wu(R,V,$,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLightProbeGrid)b.pushLightProbeGrid(R);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Kt.intersectsSprite(R)){Y&&at.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);let Ft=pt.update(R),Tt=R.material;Tt.visible&&S.push(R,Ft,Tt,$,at.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Kt.intersectsObject(R))){let Ft=pt.update(R),Tt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),at.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),at.copy(Ft.boundingSphere.center)),at.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Tt)){let Vt=Ft.groups;for(let qt=0,he=Vt.length;qt<he;qt++){let _e=Vt[qt],Yt=Tt[_e.materialIndex];Yt&&Yt.visible&&S.push(R,Ft,Yt,$,at.z,_e)}}else Tt.visible&&S.push(R,Ft,Tt,$,at.z,null)}}let Et=R.children;for(let Ft=0,Tt=Et.length;Ft<Tt;Ft++)Wu(Et[Ft],V,$,Y)}h(Wu,"projectObject");function v0(R,V,$,Y){let{opaque:Z,transmissive:Et,transparent:Ft}=R;b.setupLightsView($),Te===!0&&Nt.setGlobalState(P.clippingPlanes,$),Y&&ft.viewport(rt.copy(Y)),Z.length>0&&Xl(Z,V,$),Et.length>0&&Xl(Et,V,$),Ft.length>0&&Xl(Ft,V,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}h(v0,"renderScene");function y0(R,V,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Yt=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new ln(1,1,{generateMipmaps:!0,type:Yt?tn:Yn,minFilter:ii,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Et=b.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||rt;Et.setSize(Ft.z*P.transmissionResolutionScale,Ft.w*P.transmissionResolutionScale);let Tt=P.getRenderTarget(),Vt=P.getActiveCubeFace(),qt=P.getActiveMipmapLevel();P.setRenderTarget(Et),P.getClearColor(Pt),Lt=P.getClearAlpha(),Lt<1&&P.setClearColor(16777215,.5),P.clear(),bt&&xt.render($);let he=P.toneMapping;P.toneMapping=Ri;let _e=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),Te===!0&&Nt.setGlobalState(P.clippingPlanes,Y),Xl(R,$,Y),T.updateMultisampleRenderTarget(Et),T.updateRenderTargetMipmap(Et),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Fe=0,an=V.length;Fe<an;Fe++){let en=V[Fe],{object:Ve,geometry:Un,material:Ut,group:Jn}=en;if(Ut.side===De&&Ve.layers.test(Y.layers)){let Ae=Ut.side;Ut.side=Rn,Ut.needsUpdate=!0,M0(Ve,$,Y,Un,Ut,Jn),Ut.side=Ae,Ut.needsUpdate=!0,Yt=!0}}Yt===!0&&(T.updateMultisampleRenderTarget(Et),T.updateRenderTargetMipmap(Et))}P.setRenderTarget(Tt,Vt,qt),P.setClearColor(Pt,Lt),_e!==void 0&&(Y.viewport=_e),P.toneMapping=he}h(y0,"renderTransmissionPass");function Xl(R,V,$){let Y=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,Et=R.length;Z<Et;Z++){let Ft=R[Z],{object:Tt,geometry:Vt,group:qt}=Ft,he=Ft.material;he.allowOverride===!0&&Y!==null&&(he=Y),Tt.layers.test($.layers)&&M0(Tt,V,$,Vt,he,qt)}}h(Xl,"renderObjects");function M0(R,V,$,Y,Z,Et){R.onBeforeRender(P,V,$,Y,Z,Et),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(P,V,$,Y,R,Et),Z.transparent===!0&&Z.side===De&&Z.forceSinglePass===!1?(Z.side=Rn,Z.needsUpdate=!0,P.renderBufferDirect($,V,Y,Z,R,Et),Z.side=Ti,Z.needsUpdate=!0,P.renderBufferDirect($,V,Y,Z,R,Et),Z.side=De):P.renderBufferDirect($,V,Y,Z,R,Et),R.onAfterRender(P,V,$,Y,Z,Et)}h(M0,"renderObject");function ql(R,V,$){V.isScene!==!0&&(V=At);let Y=L.get(R),Z=b.state.lights,Et=b.state.shadowsArray,Ft=Z.state.version,Tt=vt.getParameters(R,Z.state,Et,V,$,b.state.lightProbeGridArray),Vt=vt.getProgramCacheKey(Tt),qt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let he=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=X.get(R.envMap||Y.environment,he),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",rn),qt=new Map,Y.programs=qt);let _e=qt.get(Vt);if(_e!==void 0){if(Y.currentProgram===_e&&Y.lightsStateVersion===Ft)return S0(R,Tt),_e}else Tt.uniforms=vt.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,$,Tt),R.onBeforeCompile(Tt,P),_e=vt.acquireProgram(Tt,Vt),qt.set(Vt,_e),Y.uniforms=Tt.uniforms;let Yt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Yt.clippingPlanes=Nt.uniform),S0(R,Tt),Y.needsLights=Kg(R),Y.lightsStateVersion=Ft,Y.needsLights&&(Yt.ambientLightColor.value=Z.state.ambient,Yt.lightProbe.value=Z.state.probe,Yt.directionalLights.value=Z.state.directional,Yt.directionalLightShadows.value=Z.state.directionalShadow,Yt.spotLights.value=Z.state.spot,Yt.spotLightShadows.value=Z.state.spotShadow,Yt.rectAreaLights.value=Z.state.rectArea,Yt.ltc_1.value=Z.state.rectAreaLTC1,Yt.ltc_2.value=Z.state.rectAreaLTC2,Yt.pointLights.value=Z.state.point,Yt.pointLightShadows.value=Z.state.pointShadow,Yt.hemisphereLights.value=Z.state.hemi,Yt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Yt.spotLightMatrix.value=Z.state.spotLightMatrix,Yt.spotLightMap.value=Z.state.spotLightMap,Yt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.lightProbeGrid=b.state.lightProbeGridArray.length>0,Y.currentProgram=_e,Y.uniformsList=null,_e}h(ql,"getProgram");function b0(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Pa.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}h(b0,"getUniformList");function S0(R,V){let $=L.get(R);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}h(S0,"updateCommonMaterialProperties");function Zg(R,V){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;w.setFromMatrixPosition(V.matrixWorld);for(let $=0,Y=R.length;$<Y;$++){let Z=R[$];if(Z.texture!==null&&Z.boundingBox.containsPoint(w))return Z}return null}h(Zg,"findLightProbeGrid");function $g(R,V,$,Y,Z){V.isScene!==!0&&(V=At),T.resetTextureUnits();let Et=V.fog,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Tt=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ve.workingColorSpace,Vt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qt=X.get(Y.envMap||Ft,Vt),he=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_e=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Yt=!!$.morphAttributes.position,Fe=!!$.morphAttributes.normal,an=!!$.morphAttributes.color,en=Ri;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(en=P.toneMapping);let Ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Un=Ve!==void 0?Ve.length:0,Ut=L.get(Y),Jn=b.state.lights;if(Te===!0&&(te===!0||R!==H)){let We=R===H&&Y.id===z;Nt.setState(Y,R,We)}let Ae=!1;Y.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Jn.state.version||Ut.outputColorSpace!==Tt||Z.isBatchedMesh&&Ut.batching===!1||!Z.isBatchedMesh&&Ut.batching===!0||Z.isBatchedMesh&&Ut.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ut.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ut.instancing===!1||!Z.isInstancedMesh&&Ut.instancing===!0||Z.isSkinnedMesh&&Ut.skinning===!1||!Z.isSkinnedMesh&&Ut.skinning===!0||Z.isInstancedMesh&&Ut.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ut.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ut.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ut.instancingMorph===!1&&Z.morphTexture!==null||Ut.envMap!==qt||Y.fog===!0&&Ut.fog!==Et||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Nt.numPlanes||Ut.numIntersection!==Nt.numIntersection)||Ut.vertexAlphas!==he||Ut.vertexTangents!==_e||Ut.morphTargets!==Yt||Ut.morphNormals!==Fe||Ut.morphColors!==an||Ut.toneMapping!==en||Ut.morphTargetsCount!==Un||!!Ut.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Ae=!0):(Ae=!0,Ut.__version=Y.version);let li=Ut.currentProgram;Ae===!0&&(li=ql(Y,V,Z),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,li,Ut));let Bi=!1,Ls=!1,Xr=!1,Ge=li.getUniforms(),on=Ut.uniforms;if(ft.useProgram(li.program)&&(Bi=!0,Ls=!0,Xr=!0),Y.id!==z&&(z=Y.id,Ls=!0),Ut.needsLights){let We=Zg(b.state.lightProbeGridArray,Z);Ut.lightProbeGrid!==We&&(Ut.lightProbeGrid=We,Ls=!0)}if(Bi||H!==R){ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ge.setValue(B,"projectionMatrix",R.projectionMatrix),Ge.setValue(B,"viewMatrix",R.matrixWorldInverse);let Us=Ge.map.cameraPosition;Us!==void 0&&Us.setValue(B,ut.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&Ge.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ge.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),H!==R&&(H=R,Ls=!0,Xr=!0)}if(Ut.needsLights&&(Jn.state.directionalShadowMap.length>0&&Ge.setValue(B,"directionalShadowMap",Jn.state.directionalShadowMap,T),Jn.state.spotShadowMap.length>0&&Ge.setValue(B,"spotShadowMap",Jn.state.spotShadowMap,T),Jn.state.pointShadowMap.length>0&&Ge.setValue(B,"pointShadowMap",Jn.state.pointShadowMap,T)),Z.isSkinnedMesh){Ge.setOptional(B,Z,"bindMatrix"),Ge.setOptional(B,Z,"bindMatrixInverse");let We=Z.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ge.setValue(B,"boneTexture",We.boneTexture,T))}Z.isBatchedMesh&&(Ge.setOptional(B,Z,"batchingTexture"),Ge.setValue(B,"batchingTexture",Z._matricesTexture,T),Ge.setOptional(B,Z,"batchingIdTexture"),Ge.setValue(B,"batchingIdTexture",Z._indirectTexture,T),Ge.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ge.setValue(B,"batchingColorTexture",Z._colorsTexture,T));let Ds=$.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&oe.update(Z,$,li),(Ls||Ut.receiveShadow!==Z.receiveShadow)&&(Ut.receiveShadow=Z.receiveShadow,Ge.setValue(B,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=eM()),Ls){if(Ge.setValue(B,"toneMappingExposure",P.toneMappingExposure),Ut.needsLights&&Jg(on,Xr),Et&&Y.fog===!0&&J.refreshFogUniforms(on,Et),J.refreshMaterialUniforms(on,Y,re,be,b.state.transmissionRenderTarget[R.id]),Ut.needsLights&&Ut.lightProbeGrid){let We=Ut.lightProbeGrid;on.probesSH.value=We.texture,on.probesMin.value.copy(We.boundingBox.min),on.probesMax.value.copy(We.boundingBox.max),on.probesResolution.value.copy(We.resolution)}Pa.upload(B,b0(Ut),on,T)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pa.upload(B,b0(Ut),on,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ge.setValue(B,"center",Z.center),Ge.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Ge.setValue(B,"normalMatrix",Z.normalMatrix),Ge.setValue(B,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let We=Y.uniformsGroups;for(let Us=0,qr=We.length;Us<qr;Us++){let w0=We[Us];Q.update(w0,li),Q.bind(w0,li)}}return li}h($g,"setProgram");function Jg(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}h(Jg,"markUniformsLightsNeedsUpdate");function Kg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}h(Kg,"materialNeedsLights"),this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,V,$){let Y=L.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),L.get(R.texture).__webglTexture=V,L.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let $=L.get(R);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let Qg=B.createFramebuffer();this.setRenderTarget=function(R,V=0,$=0){F=R,G=V,k=$;let Y=null,Z=!1,Et=!1;if(R){let Tt=L.get(R);if(Tt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),rt.copy(R.viewport),ct.copy(R.scissor),dt=R.scissorTest,ft.viewport(rt),ft.scissor(ct),ft.setScissorTest(dt),z=-1;return}else if(Tt.__webglFramebuffer===void 0)T.setupRenderTarget(R);else if(Tt.__hasExternalTextures)T.rebindTextures(R,L.get(R.texture).__webglTexture,L.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(Tt.__boundDepthTexture!==he){if(he!==null&&L.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(R)}}let Vt=R.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Et=!0);let qt=L.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?Y=qt[V][$]:Y=qt[V],Z=!0):R.samples>0&&T.useMultisampledRTT(R)===!1?Y=L.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[$]:Y=qt,rt.copy(R.viewport),ct.copy(R.scissor),dt=R.scissorTest}else rt.copy(gt).multiplyScalar(re).floor(),ct.copy(Gt).multiplyScalar(re).floor(),dt=jt;if($!==0&&(Y=Qg),ft.bindFramebuffer(B.FRAMEBUFFER,Y)&&ft.drawBuffers(R,Y),ft.viewport(rt),ft.scissor(ct),ft.setScissorTest(dt),Z){let Tt=L.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,$)}else if(Et){let Tt=V;for(let Vt=0;Vt<R.textures.length;Vt++){let qt=L.get(R.textures[Vt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Vt,qt.__webglTexture,$,Tt)}}else if(R!==null&&$!==0){let Tt=L.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,$)}z=-1},this.readRenderTargetPixels=function(R,V,$,Y,Z,Et,Ft,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=L.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){ft.bindFramebuffer(B.FRAMEBUFFER,Vt);try{let qt=R.textures[Tt],he=qt.format,_e=qt.type;if(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt),!ne.textureFormatReadable(he)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(_e)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&$>=0&&$<=R.height-Z&&B.readPixels(V,$,Y,Z,O.convert(he),O.convert(_e),Et)}finally{let qt=F!==null?L.get(F).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,V,$,Y,Z,Et,Ft,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=L.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt)if(V>=0&&V<=R.width-Y&&$>=0&&$<=R.height-Z){ft.bindFramebuffer(B.FRAMEBUFFER,Vt);let qt=R.textures[Tt],he=qt.format,_e=qt.type;if(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt),!ne.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Yt),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),B.readPixels(V,$,Y,Z,O.convert(he),O.convert(_e),0);let Fe=F!==null?L.get(F).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,Fe);let an=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Jp(B,an,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Yt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.deleteBuffer(Yt),B.deleteSync(an),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(R.image.width*Y),Et=Math.floor(R.image.height*Y),Ft=V!==null?V.x:0,Tt=V!==null?V.y:0;T.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Ft,Tt,Z,Et),ft.unbindTexture()};let jg=B.createFramebuffer(),t1=B.createFramebuffer();this.copyTextureToTexture=function(R,V,$=null,Y=null,Z=0,Et=0){let Ft,Tt,Vt,qt,he,_e,Yt,Fe,an,en=R.isCompressedTexture?R.mipmaps[Et]:R.image;if($!==null)Ft=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Vt=$.isBox3?$.max.z-$.min.z:1,qt=$.min.x,he=$.min.y,_e=$.isBox3?$.min.z:0;else{let on=Math.pow(2,-Z);Ft=Math.floor(en.width*on),Tt=Math.floor(en.height*on),R.isDataArrayTexture?Vt=en.depth:R.isData3DTexture?Vt=Math.floor(en.depth*on):Vt=1,qt=0,he=0,_e=0}Y!==null?(Yt=Y.x,Fe=Y.y,an=Y.z):(Yt=0,Fe=0,an=0);let Ve=O.convert(V.format),Un=O.convert(V.type),Ut;V.isData3DTexture?(T.setTexture3D(V,0),Ut=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(T.setTexture2DArray(V,0),Ut=B.TEXTURE_2D_ARRAY):(T.setTexture2D(V,0),Ut=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let Jn=ft.getParameter(B.UNPACK_ROW_LENGTH),Ae=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),li=ft.getParameter(B.UNPACK_SKIP_PIXELS),Bi=ft.getParameter(B.UNPACK_SKIP_ROWS),Ls=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,en.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,en.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,qt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,he),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,_e);let Xr=R.isDataArrayTexture||R.isData3DTexture,Ge=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let on=L.get(R),Ds=L.get(V),We=L.get(on.__renderTarget),Us=L.get(Ds.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,We.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,Us.__webglFramebuffer);for(let qr=0;qr<Vt;qr++)Xr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,L.get(R).__webglTexture,Z,_e+qr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,L.get(V).__webglTexture,Et,an+qr)),B.blitFramebuffer(qt,he,Ft,Tt,Yt,Fe,Ft,Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||L.has(R)){let on=L.get(R),Ds=L.get(V);ft.bindFramebuffer(B.READ_FRAMEBUFFER,jg),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,t1);for(let We=0;We<Vt;We++)Xr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,Z,_e+We):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,Z),Ge?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ds.__webglTexture,Et,an+We):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ds.__webglTexture,Et),Z!==0?B.blitFramebuffer(qt,he,Ft,Tt,Yt,Fe,Ft,Tt,B.COLOR_BUFFER_BIT,B.NEAREST):Ge?B.copyTexSubImage3D(Ut,Et,Yt,Fe,an+We,qt,he,Ft,Tt):B.copyTexSubImage2D(Ut,Et,Yt,Fe,qt,he,Ft,Tt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ge?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ut,Et,Yt,Fe,an,Ft,Tt,Vt,Ve,Un,en.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Ut,Et,Yt,Fe,an,Ft,Tt,Vt,Ve,en.data):B.texSubImage3D(Ut,Et,Yt,Fe,an,Ft,Tt,Vt,Ve,Un,en):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,Yt,Fe,Ft,Tt,Ve,Un,en.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,Yt,Fe,en.width,en.height,Ve,en.data):B.texSubImage2D(B.TEXTURE_2D,Et,Yt,Fe,Ft,Tt,Ve,Un,en);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Jn),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,li),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Bi),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,Ls),Et===0&&V.generateMipmaps&&B.generateMipmap(Ut),ft.unbindTexture()},this.initRenderTarget=function(R){L.get(R).__webglFramebuffer===void 0&&T.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){G=0,k=0,F=null,ft.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var D=h((i=0,t=0,e=0)=>new N(i,t,e),"V"),qi;async function Nm(i="d/tex.webp"){let t=new Image;t.src=i,await t.decode();let e=512,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d",{willReadFrequently:!0}),r=10,a=new Uint8Array(e*e*4*r);for(let o=0;o<r;o++)s.drawImage(t,0,-o*e),a.set(s.getImageData(0,0,e,e).data,o*e*e*4);return qi=new ps(a,e,e,r),qi.wrapS=qi.wrapT=Gs,qi.minFilter=ii,qi.magFilter=He,qi.generateMipmaps=!0,qi.anisotropy=4,qi.needsUpdate=!0,qi}h(Nm,"loadTex");var nM=h(i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e},"b64");async function ou(i){let t=await new Response(new Blob([nM(i.z)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=i.nv,n=0,s=new Uint16Array(t,n,e*3);n+=e*6;let r=new Int16Array(t,n,e*2);n+=e*4;let a=e>=65536,o=a?new Uint32Array(t.slice(n,n+i.nt*12)):new Uint16Array(t,n,i.nt*3);n+=i.nt*(a?12:6);let l=new Int8Array(t,n,e*3);n+=e*3;let c=new Uint8Array(t,n,e*4);n+=e*4;let u=new Float32Array(e*3),f=new Float32Array(e*2);for(let v=0;v<e*3;v++)u[v]=i.lo[v%3]+s[v]/65535*i.sc;for(let v=0;v<e*2;v++)f[v]=r[v]/32767*i.ul;let d=new ue;d.setAttribute("position",new ie(u,3));let p=new Int8Array(e*4);for(let v=0;v<e;v++)p[v*4]=l[v*3],p[v*4+1]=l[v*3+1],p[v*4+2]=l[v*3+2];d.setAttribute("normal",new Tr(new ga(p,4),3,0,!0)),d.setAttribute("duv",new ie(f,2));let g=new Float32Array(e*4);for(let v=0;v<e*4;v++)g[v]=v%4<2?c[v]/255:c[v];return d.setAttribute("aux",new ie(g,4)),i.sk&&(d.setAttribute("skinIndex",new ie(new Uint8Array(t,n,e*4),4)),n+=e*4,d.setAttribute("skinWeight",new ie(new Uint8Array(t,n,e*4),4,!0))),d.setIndex(new ie(o,1)),d}h(ou,"unpack");var iM=[1,1,0,0,1,0,0,0],Um=[.44,.36,.72,.95,.6,.62,.95,.5],sM=[3.1,3.4,5.5,9,8.6,5,3,1],dl={t:{value:0},glow:{value:1}};function Br(i,t={}){let e=[i.ham?1:0,i.eng?2:0,4,5,3,t.ex??(i.wood?6:7),0,0],n=[...sM];i.eng&&(n[1]=9),i.wood&&(n[5]=2.6),t.ex===8&&(n[5]=5);let s=[...i.c];for(;s.length<8;)s.push(s.length===6?"#050505":"#ffffff");let r=s.map(l=>new it(l));r[7].multiplyScalar(2.1);let a=new ze({side:De}),o={uT:{value:qi},uC:{value:r},uM:{value:iM},uR:{value:t.skin?Um.map((l,c)=>c===6?.18:.6):Um},uS:{value:n},uB:{value:t.bump||[i.ham?.08:.2,i.eng?.55:.25,.5,.42,.8,.45,.2,0]},uL:{value:e},uRust:{value:i.rust||0},uGr:{value:i.grime||0},uBl:{value:0},uPulse:dl.glow};return a.userData.u=o,a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 duv;attribute vec4 aux;varying vec2 vD;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=duv;vA=aux;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform vec3 uC[8];uniform float uB[8],uM[8],uR[8],uS[8],uL[8],uRust,uGr,uBl,uPulse;varying vec2 vD;varying vec4 vA;float gM,gR;vec3 gN;`).replace("#include <color_fragment>",`int k=int(vA.z+.5);vec2 q=vD*uS[k];vec3 d=texture(uT,vec3(q,uL[k])).rgb;vec3 w1=texture(uT,vec3(vD*1.7+.31,0.)).rgb;vec3 w2=texture(uT,vec3(vD*.83+vec2(.6,.13),8.)).rgb;gN=d;
float ao=vA.x,cav=1.-ao;float met=uM[k];vec3 c=uC[k]*mix(.62,1.22,d.b);
float edge=vA.y*smoothstep(.25,.6,w1.b+.15);c=mix(c,c*1.7+.10*met,edge*(met>.5?.75:.25));
float gr=clamp((cav*1.25+w2.b*.55-.42)*1.5,0.,1.)*uGr;c=mix(c,vec3(.018,.014,.011),gr*.86);
float ru=met>.5?smoothstep(1.02-uRust*.42,1.20-uRust*.42,w1.b*.62+w2.b*.55+cav*.30):0.;vec3 rc=mix(vec3(.16,.055,.022),vec3(.30,.12,.045),d.b);c=mix(c,rc*(.55+.5*w2.b),ru*.9);
float far=smoothstep(.25,.95,max(length(dFdx(q)),length(dFdy(q)))*16.);if(k==4)c*=mix(.8,.42,far);gM=met*(1.-.85*ru)*(1.-.55*gr);gR=clamp(uR[k]+(.5-d.b)*.34+(k==0?.10*w2.b:0.)+gr*.28+ru*.42-edge*.10+(w2.b-.5)*.18,.12,1.);if(k==4)gR=mix(gR,.86,far);if(uBl>.001){vec3 b1=texture(uT,vec3(vD*.37+vec2(.13,.71),8.)).rgb;vec3 b2=texture(uT,vec3(vD*1.15+vec2(.4,.2),0.)).rgb;float b=b1.b*.75+w2.b*.35+b2.b*.22+cav*.15;float th=mix(1.12,.52,uBl);float bl=smoothstep(th,th+.07,b);c=mix(c,mix(vec3(.095,.004,.003),vec3(.028,.002,.002),smoothstep(th+.05,th+.3,b)),bl*.96);gM*=1.-bl;gR=mix(gR,.30+.28*b2.b,bl);}
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","{vec2 p=q;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=gN*2.-1.;n.xy*=uB[k];vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*max(n.z,.3);float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}").replace("#include <aomap_fragment>","{float o=mix(.10,1.,pow(vA.x,1.35));reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o*(.35+.65*vA.x);reflectedLight.directSpecular*=mix(.35,1.,vA.x);reflectedLight.directDiffuse*=mix(.55,1.,vA.x);}").replace("#include <opaque_fragment>",`if(!(dot(outgoingLight,vec3(1.))<400.))outgoingLight=vec3(.02);
#include <opaque_fragment>`).replace("#include <emissivemap_fragment>","if(k==7)totalEmissiveRadiance+=uC[7]*uPulse;")},a.customProgramCacheKey=()=>"forge",a}h(Br,"forge");var ri=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new je(i)})();var Le=h((i,t,e,n,s,r,a,o,l,c,u={})=>({n:i,l:t,w:e,f:n,sh:s,col:r,p:a,a:o,b:l,c,...u}),"C"),xd=[Le("Burial Shroud",1.15,.17,.5,"tatter",0,"plain","#4a4338","#2b261f","#6b6250"),Le("Road Cloak",.95,.18,.6,"full",0,"hem","#3b2f22","#1f1812","#5a4a34"),Le("Levy Half-Cape",.8,.12,.5,"half",0,"stripe","#4d1a15","#25100d","#7a6a50"),Le("Bandit Strips",1,.18,.5,"strips",0,"plain","#3a3d34","#1d1f1a","#56584a"),Le("Wolfhide",.85,.19,.5,"round","fur","fur","#4a3b2c","#241b13","#7a6750",{fb:4}),Le("Gallows Red",1.22,.18,.65,"tatter",0,"plain","#5a1712","#210a08","#7d2a20"),Le("Mail Mantle",.6,.2,.5,"round",0,"mail","#6b6f73","#33363a","#8a8e92",{fb:3,m:1}),Le("Tanner's Hide",1.02,.18,.45,"swallow","mantle","patch","#4a2f1e","#24160d","#6b4a30",{fb:4}),Le("Penitent Cross",1.2,.18,.6,"full",0,"emblem","#2c2b29","#141312","#8d8470",{e:"cross"}),Le("Bear of Karth",1.2,.2,.55,"tatter","fur","fur","#2d231b","#130e0a","#5a4836",{fb:4}),Le("Ashfall",1.28,.18,.7,"tatter",0,"burn","#1c1b1e","#09090a","#ff5a1c",{g:1}),Le("Raven Feathers",1.1,.2,.55,"round","feather","feather","#17181f","#08080c","#39405a"),Le("Split Night",1.34,.18,.6,"split",0,"hem","#131218","#060608","#4a4256"),Le("Bone Banner",1.25,.17,.5,"tatter","spikes","emblem","#1d1714","#0c0908","#a89a7c",{e:"skull"}),Le("Widow's Web",1.3,.18,.8,"lace",0,"web","#1c1524","#0a070e","#6a5484"),Le("Drake Wing",1.15,.21,.75,"wing","scale","vein","#2b1512","#120706","#6e2c1c",{fb:4}),Le("Blood Oath",1.36,.19,.75,"full","mantle","rune","#3b090d","#150305","#ff2a3a",{g:1}),Le("Plague Wrap",1.2,.18,.5,"strips","hood","patch","#2f3426","#14170f","#5b6444"),Le("Starless",1.4,.2,.85,"full","spikes","stars","#0c0d18","#040409","#8a8fd0",{g:1}),Le("Dread Pall",1.42,.21,.9,"tatter","feather","burn","#0e0c12","#040306","#8a5cff",{g:1}),Le("Banneret Blue",1.1,.18,.6,"full",0,"hem","#1d4152","#0e222c","#c09a48"),Le("Vale Checker",1.2,.18,.65,"full",0,"check","#7a1f1a","#c9bd9c","#b08a3e"),Le("Lion Standard",1.3,.19,.7,"full","mantle","emblem","#6b1512","#2c0907","#d0a24c",{e:"lion"}),Le("Storm Pennon",1.34,.18,.7,"split",0,"chevron","#14304a","#0a1824","#b9c9d4"),Le("Tidecaller",1.3,.2,.75,"round","scale","scale","#17525a","#08242a","#7fd0c8"),Le("Ermine Mantle",1.36,.2,.8,"full","ermine","emblem","#4a0d1c","#1f050b","#d8b45c",{e:"crown"}),Le("Sunburst",1.36,.2,.8,"full","mantle","sun","#8a5a1c","#4a2c0c","#f0cf7c"),Le("Choir White",1.44,.2,.95,"full",0,"rune","#cfc8b4","#8f8872","#ffd36a",{g:1}),Le("Seraph Plumes",1.4,.22,.9,"wing","feather","feather","#d4cfc0","#8d8674","#f4e4b0",{lt:1}),Le("The Last Train",1.46,.23,1.25,"full","ermine","royal","#3a0d16","#160408","#e0b452",{g:1,e:"crown"})],pl=h(i=>()=>(i=i*16807%2147483647)/2147483647,"rng");function lu(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.fillStyle=i.strokeStyle=r,i.lineWidth=.12,i.lineCap="round",i.lineJoin="round";let a=h((...o)=>{i.beginPath(),o.forEach(([l,c],u)=>u?i.lineTo(l,c):i.moveTo(l,c)),i.closePath(),i.fill()},"P");if(t==="cross"&&a([-.12,-1],[.12,-1],[.16,-.25],[.62,-.32],[.62,-.02],[.16,-.08],[.12,1.1],[-.12,1.1],[-.16,-.08],[-.62,-.02],[-.62,-.32],[-.16,-.25]),t==="skull"){i.beginPath(),i.arc(0,-.15,.62,0,7),i.fill(),i.fillRect(-.34,.2,.68,.55),i.fillStyle=i.strokeStyle="#0c0907";for(let o of[-1,1])i.beginPath(),i.arc(o*.25,-.08,.17,0,7),i.fill();a([0,.12],[.09,.32],[-.09,.32]);for(let o of[-.17,0,.17])i.lineWidth=.05,i.beginPath(),i.moveTo(o,.48),i.lineTo(o,.78),i.stroke()}if(t==="crown"){a([-.8,.45],[-.9,-.45],[-.45,0],[0,-.75],[.45,0],[.9,-.45],[.8,.45]);for(let o of[-.9,0,.9])i.beginPath(),i.arc(o,o?-.55:-.86,.12,0,7),i.fill();i.fillRect(-.8,.55,1.6,.16)}if(t==="lion"){for(let o=0;o<16;o++){let l=o/16*6.283;a([Math.cos(l-.2)*.55,Math.sin(l-.2)*.55],[Math.cos(l)*1,Math.sin(l)*1],[Math.cos(l+.2)*.55,Math.sin(l+.2)*.55])}i.beginPath(),i.arc(0,0,.6,0,7),i.fill(),i.fillStyle=i.strokeStyle="#1a0805";for(let o of[-1,1])a([o*.12,-.12],[o*.38,-.24],[o*.34,-.06]);a([-.14,.1],[.14,.1],[0,.26]),i.lineWidth=.06,i.beginPath(),i.moveTo(0,.26),i.lineTo(0,.4),i.moveTo(-.25,.42),i.quadraticCurveTo(0,.56,.25,.42),i.stroke()}i.restore()}h(lu,"emblem");function rM(i,t){let s=document.createElement("canvas");s.width=384,s.height=640;let r=document.createElement("canvas");r.width=384/2,r.height=640/2;let a=s.getContext("2d"),o=pl(977+t*131),l=a.createLinearGradient(0,0,0,640);l.addColorStop(0,i.a),l.addColorStop(.55,i.a),l.addColorStop(1,i.b),a.fillStyle=l,a.fillRect(0,0,384,640);let c=h((S,b=10)=>{a.strokeStyle=i.c,a.lineWidth=S,a.strokeRect(b,-40,384-2*b,680-b)},"hem"),u=h((S,b,C)=>{for(let _=S;_>=0;_--)for(let A=-1;A<=b;A++)C((A+(_%2?.5:0)+.5)/b*384,_/S*640,384/b,640/S,o())},"row");if(i.p==="hem"&&(c(12,14),c(3,30)),i.p==="stripe"){a.fillStyle=i.c;for(let S=0;S<3;S++)a.fillRect(384*(.2+.28*S),0,14,640)}if((i.p==="emblem"||i.p==="royal")&&(c(10,14),c(3,28),lu(a,i.e,384/2,640*.36,384*.24,i.c)),i.p==="royal"&&(a.globalAlpha=.55,u(9,5,(S,b)=>{Math.hypot(S-384/2,(b-640*.36)*.9)>384*.36&&lu(a,"cross",S,b,13,i.c)}),a.globalAlpha=1),i.p==="check"){for(let b=0;b<384/48;b++)for(let C=0;C<640/48;C++)(b+C)%2&&(a.fillStyle=i.b,a.fillRect(b*48,C*48,48,48));c(12,8)}if(i.p==="chevron"){a.strokeStyle=i.c,a.lineWidth=20;for(let S=0;S<5;S++)a.beginPath(),a.moveTo(-10,90+S*125),a.lineTo(384/2,160+S*125),a.lineTo(394,90+S*125),a.stroke();c(5,8)}if(i.p==="fur")for(let S=0;S<5200;S++){let b=o()*384,C=o()*640;a.strokeStyle=o()<.35?i.c:o()<.5?i.b:i.a,a.globalAlpha=.55,a.lineWidth=1.4,a.beginPath(),a.moveTo(b,C),a.quadraticCurveTo(b+(o()-.5)*8,C+10,b+(o()-.5)*12,C+16+o()*12),a.stroke()}if(a.globalAlpha=1,i.p==="mail"&&(a.fillStyle=i.b,a.globalAlpha=.25,a.fillRect(0,0,384,640),a.globalAlpha=1),i.p==="patch")for(let S=0;S<16;S++){let b=o()*384,C=o()*640,_=50+o()*80,A=50+o()*80;a.save(),a.translate(b,C),a.rotate((o()-.5)*.6),a.fillStyle=o()<.5?i.c:i.b,a.globalAlpha=.6,a.fillRect(-_/2,-A/2,_,A),a.globalAlpha=1,a.strokeStyle="#0b0806",a.lineWidth=2.5,a.setLineDash([7,6]),a.strokeRect(-_/2+5,-A/2+5,_-10,A-10),a.restore()}if(i.p==="feather"&&u(13,8,(S,b,C,_,A)=>{let P=a.createLinearGradient(S-C/2,0,S+C/2,0);P.addColorStop(0,i.b),P.addColorStop(.5,A<.3?i.c:i.a),P.addColorStop(1,i.b),a.fillStyle=P,a.beginPath(),a.moveTo(S-C*.46,b-_*.4),a.quadraticCurveTo(S-C*.5,b+_*.9,S,b+_*1.5),a.quadraticCurveTo(S+C*.5,b+_*.9,S+C*.46,b-_*.4),a.fill(),a.strokeStyle="#0006",a.lineWidth=2,a.stroke(),a.strokeStyle=i.c,a.globalAlpha=.6,a.beginPath(),a.moveTo(S,b-_*.3),a.lineTo(S,b+_*1.3),a.stroke(),a.globalAlpha=1}),i.p==="scale"&&u(20,10,(S,b,C,_,A)=>{let P=a.createRadialGradient(S,b,2,S,b+_*.3,C*.8);P.addColorStop(0,A<.2?i.c:i.a),P.addColorStop(1,i.b),a.fillStyle=P,a.beginPath(),a.arc(S,b,C*.56,0,7),a.fill(),a.strokeStyle="#0009",a.lineWidth=2,a.stroke()}),i.p==="web"){a.strokeStyle=i.c,a.lineWidth=3;for(let S=0;S<14;S++){let b=Math.PI*(S/13);a.beginPath(),a.moveTo(384/2,0),a.lineTo(384/2+Math.cos(b)*900,Math.sin(b)*900),a.stroke()}for(let S=1;S<13;S++){a.beginPath();for(let b=0;b<14;b++){let C=Math.PI*(b/13),_=S*56*(b%1,1),A=384/2+Math.cos(C)*_,P=Math.sin(C)*_;if(!b)a.moveTo(A,P);else{let I=Math.PI*((b-.5)/13);a.quadraticCurveTo(384/2+Math.cos(I)*_*.86,Math.sin(I)*_*.86,A,P)}}a.stroke()}}if(i.p==="vein"){a.strokeStyle=i.c;for(let S=0;S<5;S++){a.lineWidth=12,a.beginPath(),a.moveTo(384/2+(S-2)*18,0),a.quadraticCurveTo(384*(.1+.2*S),640*.4,384*(.02+.24*S),640),a.stroke(),a.lineWidth=3;for(let b=0;b<9;b++){let C=384*(.08+.21*S),_=640*(.2+b*.09);a.beginPath(),a.moveTo(C,_),a.quadraticCurveTo(C+30,_+20,C+60,_+50*o()),a.stroke()}}}if(i.p==="sun"){a.strokeStyle=a.fillStyle=i.c,a.save(),a.translate(384/2,640*.34);for(let S=0;S<28;S++){let b=S/28*6.283;a.beginPath(),a.moveTo(Math.cos(b-.06)*62,Math.sin(b-.06)*62),a.lineTo(Math.cos(b)*(S%2?150:330),Math.sin(b)*(S%2?150:330)),a.lineTo(Math.cos(b+.06)*62,Math.sin(b+.06)*62),a.fill()}a.beginPath(),a.arc(0,0,54,0,7),a.fill(),a.restore(),c(12,12)}if(i.p==="stars"){for(let S=0;S<240;S++){a.fillStyle=i.c,a.globalAlpha=.3+o()*.7;let b=o()**3*4+1;a.fillRect(o()*384,o()*640,b,b)}a.globalAlpha=1,c(5,12)}let f=r.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,384/2,640/2),f.scale(.5,.5);let d=h((S,b)=>{S.strokeStyle=i.c,S.globalAlpha=b,S.lineWidth=5;let C=pl(55+t);for(let _ of[26,358])for(let A=50;A<600;A+=44){S.beginPath();for(let P=0;P<3;P++)S.moveTo(_+(C()-.5)*24,A+(C()-.5)*28),S.lineTo(_+(C()-.5)*24,A+(C()-.5)*28);S.moveTo(_,A-14),S.lineTo(_,A+14),S.stroke()}for(let _=60;_<334;_+=44){S.beginPath(),S.moveTo(_,588),S.lineTo(_,616);for(let A=0;A<2;A++)S.moveTo(_+(C()-.5)*24,602+(C()-.5)*26),S.lineTo(_+(C()-.5)*24,602+(C()-.5)*26);S.stroke()}S.globalAlpha=1},"runes");if((i.p==="rune"||i.p==="royal")&&(i.p==="rune"&&d(a,1),d(f,i.p==="royal"?0:.85)),i.p==="stars")for(let S=0;S<90;S++){f.fillStyle=i.c;let b=o()**3*5+1;f.globalAlpha=o(),f.fillRect(o()*384,o()*640,b,b)}let p=i.lt||i.n==="Choir White"?.35:.75;for(let S=0;S<60;S++){let b=o()*384,C=640*(.25+.8*o()),_=20+o()*80,A=a.createRadialGradient(b,C,0,b,C,_);A.addColorStop(0,`rgba(8,6,4,${.22*p})`),A.addColorStop(1,"rgba(8,6,4,0)"),a.fillStyle=A,a.fillRect(0,0,384,640)}let g=a.createLinearGradient(0,640*.72,0,640);g.addColorStop(0,"rgba(10,7,5,0)"),g.addColorStop(1,`rgba(10,7,5,${.75*p})`),a.fillStyle=g,a.fillRect(0,0,384,640),a.globalCompositeOperation="saturation",a.globalAlpha=.26,a.fillStyle="#808080",a.fillRect(0,0,384,640),a.globalCompositeOperation="multiply",a.globalAlpha=1,a.fillStyle=i.lt?"#d6cfc2":"#ddd5c9",a.fillRect(0,0,384,640),a.globalCompositeOperation="destination-out",a.fillStyle="#000";let v=h(S=>{a.beginPath(),a.moveTo(-5,645);for(let b=0;b<=384;b+=4)a.lineTo(b,Math.min(644,S(b/384)));a.lineTo(389,645),a.fill()},"cut"),m=pl(31+t),x=[...Array(120)].map(()=>m()),y=h((S,b)=>{let C=S*b,_=Math.floor(C),A=C-_;return x[_%120]*(1-A)+x[(_+1)%120]*A},"nz");if(i.sh==="tatter"&&v(S=>640*(1-.05-.26*Math.pow(y(S,11),1.7)-.06*y(S,37))),i.sh==="round"&&v(S=>640*(1-.3*Math.pow(Math.abs(S*2-1),2.4)-.02*y(S,24))),i.sh==="swallow"&&v(S=>640*(1-.3*(1-Math.abs(S*2-1)))),i.sh==="wing"&&v(S=>640*(1-.2*Math.abs(Math.sin(S*Math.PI*4))**1.4*.9-0)),i.sh==="lace"&&v(S=>640*(1-.07*Math.abs(Math.sin(S*Math.PI*9)))),i.sh==="half"&&v(S=>640*(1-.3*S-.03*y(S,20))),i.sh==="split"&&(a.beginPath(),a.moveTo(384/2,640*.22),a.lineTo(384/2-26,645),a.lineTo(384/2+26,645),a.fill()),i.sh==="strips"){for(let S=1;S<7;S++){let b=384*S/7+(m()-.5)*16;a.beginPath(),a.moveTo(b,640*(.16+.22*m())),a.lineTo(b-4-m()*10,645),a.lineTo(b+4+m()*10,645),a.fill()}v(S=>640*(1-.28*x[Math.floor(S*7)%120]-.05*y(S,30)))}if(i.sh==="tatter")for(let S=0;S<9;S++){let b=m()*384,C=640*(.5+.42*m()),_=4+m()*13;a.beginPath(),a.ellipse(b,C,_*.6,_*1.6,m()-.5,0,7),a.fill()}if(i.sh==="lace"){let S=pl(5);for(let b=0;b<70;b++)a.beginPath(),a.ellipse(S()*384,640*(.55+.4*S()),5,9,S()*3,0,7),a.fill()}if(a.globalCompositeOperation="source-over",i.p==="burn"){let S=a.getImageData(0,0,384,640),b=S.data,C=(f.createImageData,0),_=h((A,P)=>A<0||P<0||A>=384?255:P>=640?0:b[(P*384+A)*4+3],"at");f.globalCompositeOperation="lighter",f.fillStyle=i.c;for(let A=0;A<640;A+=3)for(let P=0;P<384;P+=3)if(_(P,A)>200){let I=0;for(let[U,G]of[[5,0],[-5,0],[0,5],[0,-5],[3,3],[-3,3],[0,10]])_(P+U,A+G)<100&&I++;I&&(f.globalAlpha=Math.min(1,I*.3),f.fillRect(P-1,A-1,5,5))}f.globalAlpha=1}let M=new je(s),w=new je(r);return M.colorSpace=w.colorSpace=Xe,M.anisotropy=4,[M,w]}h(rM,"paint");var Ue=15,gi=19,ml=class{static{h(this,"Cape")}constructor(t,e,n,s={}){this.k=s.k||1,this.f=s.f||1,this.q=s.q||7,this.b=n,this.tex=e;let r=Ue*gi;this.p=new Float32Array(r*3),this.o=new Float32Array(r*3);let a=this.g=new ue;a.setAttribute("position",new ie(this.p,3).setUsage(cl)),a.setAttribute("normal",new ie(new Float32Array(r*3),3));let o=[],l=[];for(let c=0;c<gi;c++)for(let u=0;u<Ue;u++)if(o.push(u/(Ue-1),1-c/(gi-1)),u<Ue-1&&c<gi-1){let f=c*Ue+u;l.push(f,f+Ue,f+1,f+1,f+Ue,f+Ue+1)}a.setAttribute("uv",new $t(o,2)),a.setIndex(l),this.m=new ko({sheen:.55,sheenRoughness:.5,sheenColor:new it("#403830"),side:De,roughness:.94,alphaTest:.5,emissive:"#fff",emissiveIntensity:1.6}),this.u={uT:{value:e},uF:{value:5},uK:{value:new et(5,8)}},this.m.onBeforeCompile=c=>{Object.assign(c.uniforms,this.u),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform float uF;uniform vec2 uK;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 dt=texture(uT,vec3(vMapUv*uK,uF)).rgb;diffuseColor.rgb*=mix(.55,1.3,dt.b);`).replace("#include <normal_fragment_maps>","{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 a=cross(q1,normal),b=cross(normal,q0);vec3 tg=a*s0.x+b*s1.x,bt=a*s0.y+b*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=dt*2.-1.;vec3 nn=tg*n.x*sc*.45+bt*n.y*sc*.45+normal;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}")},this.mesh=new Xt(a,this.m),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,t.add(this.mesh),this.col=new qe,n.chest.add(this.col),this.t=0,this.cache={}}anchor(t,e){let n=this.s,s=t/(Ue-1)*2-1,r=n.sh==="half",a=r?.03+.185*(s+1)/2:.205*s,o=Math.abs(a)/.205;return e.set(a,1.552-.05*o*o,-.132+.072*o*o*o+(r?.012:.02)*Math.cos(t*Math.PI/2+.5)*(1-.4*o)),e.sub(this.c0).applyMatrix4(this.b.chest.matrixWorld)}set(t){let e=this.s=xd[t];this.c0=this.b.chest.userData.rest,this.cache[t]||(this.cache[t]=rM(e,t));let[n,s]=this.cache[t];this.m.map=n,this.m.emissiveMap=s,this.m.emissiveIntensity=e.g?1.7:0,this.m.metalness=e.m?.35:0,this.m.roughness=e.m?.72:.94,this.m.sheenColor.set(e.a).multiplyScalar(1.5),this.u.uF.value=e.fb||5,this.u.uK.value.set(e.fb===3?5:e.fb?3:7,e.fb===3?10:e.fb?5:12),this.m.needsUpdate=!0,this.reset(),this.collar(e)}restW(t){let e=this.s,n=t/(gi-1);return(e.sh==="half"?.195:.43*e.w/.18)*(1+.28*Math.min(1,n*3)+e.f*n)/(Ue-1)*this.k}reset(){let t=D();this.b.chest.updateWorldMatrix(!0,!1);for(let e=0;e<gi;e++)for(let n=0;n<Ue;n++){this.anchor(n,t);let s=e/(gi-1),r=(e*Ue+n)*3,a=n/(Ue-1)*2-1;this.p[r]=t.x+a*.1*this.s.f*s,this.p[r+1]=Math.max(.02,t.y-this.s.l*this.k*s),this.p[r+2]=t.z-(.1+.22*s)*this.f+Math.cos(n*Math.PI/2+.5)*(.02+.05*s),this.o.set(this.p.subarray(r,r+3),r)}for(let e=0;e<50;e++)this.step(1/60)}step(t){let{p:e,o:n,s}=this,r=D();this.t+=t;let a=Ue*gi,o=-9.8*t*t,l=this.t,c=this.b,u=h(C=>D().setFromMatrixPosition(c[C].matrixWorld),"W"),f=u("pelvis"),d=u("chest"),p=u("neck"),g=u("lpd"),v=u("rpd"),m=[[f.clone().setY(f.y-.08),d,.185],[d,p.clone().setY(p.y-.08),.185],[g,v,.125]];for(let C of"lr")m.push([u(C+"th"),u(C+"sh"),.13],[u(C+"sh"),u(C+"ft"),.1],[u(C+"ua"),u(C+"fa"),.098],[u(C+"fa"),u(C+"ha"),.082]);for(let C of m)C[2]*=this.k;this.fit();let x=this.sp&&this.sp.length;x&&this.place();let y=.35+.3*Math.sin(l*.7)+.2*Math.sin(l*1.9);for(let C=Ue*3;C<a*3;C+=3){let _=C/3%Ue,A=C/3/Ue|0,P=(e[C]-n[C])*.965,I=(e[C+1]-n[C+1])*.965,U=(e[C+2]-n[C+2])*.965;n[C]=e[C],n[C+1]=e[C+1],n[C+2]=e[C+2],e[C]+=P+Math.sin(l*1.3+A*.4)*.35*t*t*y,e[C+1]+=I+o,e[C+2]+=U-this.f*(1.1*y+.5*Math.sin(l*2.3+_*.7-A*.5))*t*t}let M=s.l*this.k/(gi-1),w=h((C,_,A,P)=>{let I=e[_]-e[C],U=e[_+1]-e[C+1],G=e[_+2]-e[C+2],k=Math.sqrt(I*I+U*U+G*G)||1e-6,F=(k-A)/k*P,z=C<Ue*3?0:_<Ue*3?1:.5,H=_<Ue*3?0:C<Ue*3?1:.5;e[C]+=I*F*z,e[C+1]+=U*F*z,e[C+2]+=G*F*z,e[_]-=I*F*H,e[_+1]-=U*F*H,e[_+2]-=G*F*H},"link");for(let C=0;C<Ue;C++)this.anchor(C,r),e[C*3]=r.x,e[C*3+1]=r.y,e[C*3+2]=r.z;let S=D(),b=D();for(let C=0;C<this.q;C++){for(let _=0;_<gi;_++){let A=this.restW(_);for(let P=0;P<Ue;P++){let I=(_*Ue+P)*3;_<gi-1&&w(I,I+Ue*3,M,1),P<Ue-1&&_&&w(I,I+3,A,.9),_<gi-2&&w(I,I+Ue*6,M*2,.18),P<Ue-2&&_&&w(I,I+6,A*2,.22)}}if(C%2===0||C===this.q-1)for(let _=Ue*3;_<a*3;_+=3){for(let[A,P,I]of m){S.subVectors(P,A),b.set(e[_]-A.x,e[_+1]-A.y,e[_+2]-A.z);let U=Math.max(0,Math.min(1,b.dot(S)/S.lengthSq())),G=b.x-S.x*U,k=b.y-S.y*U,F=b.z-S.z*U,z=Math.sqrt(G*G+k*k+F*F);if(z<I){let H=(I-z)/(z||1);e[_]+=G*H,e[_+1]+=k*H,e[_+2]+=F*H}}x&&C>=this.q-2&&this.skinPush(_,C===this.q-1),e[_+1]<.008&&(e[_+1]=.008,n[_]=e[_]-(e[_]-n[_])*.4,n[_+2]=e[_+2]-(e[_+2]-n[_+2])*.4)}}}update(t){if(!(!this.s||!this.mesh.visible)){for(this.acc=Math.min(.05,(this.acc||0)+t);this.acc>=1/60;)this.step(1/60),this.acc-=1/60;this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}}collar(t){if(this.col.clear(),!t.col)return;let e=pl(9),n=this.c0,s=[],r=h((f,d)=>{let p=Math.sin(f)*(.15+.1*d),g=-.01-Math.cos(f)*(.148+.045*d);return D(p,1.592-.072*d-.1*d*d*Math.abs(Math.sin(f))*.5,g-0)},"R"),a=h((f,d,p)=>{let g=new Xs(f,d,p.length),v=new $e,m=new zt;p.forEach(([x,y,M,w],S)=>{v.setFromUnitVectors(D(0,1,0),y.normalize()),m.compose(x.sub(n),v,D(w,M,w)),g.setMatrixAt(S,m),g.userData,g.setColorAt(S,new it(t.a).lerp(new it(t.c),e()*.7).multiplyScalar(.7+e()*.6))}),g.castShadow=!0,g.frustumCulled=!1,this.col.add(g)},"add"),o=h((f={})=>new ze({roughness:.9,side:De,...f}),"mat"),l=new pi(1,1,4,1,!0).translate(0,.5,0),c=[],u=2.35;if(t.col==="fur"||t.col==="ermine"){for(let f=0;f<900;f++){let d=(e()*2-1)*u,p=e(),g=r(d,p),v=D(Math.sin(d)+(e()-.5)*.7,.15-.9*p+(e()-.5)*.6,-Math.cos(d)+(e()-.5)*.7);c.push([g,v,.045+.045*e(),.006+.004*e()])}if(t.col==="ermine"){let f=t.a,d=t.c;t={...t,a:"#cfc6b2",c:"#f1ead8"},a(l,o(),c);let p=[];for(let g=0;g<46;g++){let v=(e()*2-1)*u,m=.2+.7*e();p.push([r(v,m).add(D(Math.sin(v)*.03,0,-Math.cos(v)*.03)),D(Math.sin(v)*.4,-1,-Math.cos(v)*.4),.045,.008])}t={...t,a:"#0c0a09",c:"#0c0a09"},a(l,o(),p)}else a(l,o(),c)}if(t.col==="feather"){let f=new pi(1,1,2,1,!0).scale(1,1,.25).translate(0,.5,0);for(let d=0;d<150;d++){let p=Math.floor(d/30)/5,g=((d%30+.5*(p*5%2))/29*2-1)*u;c.push([r(g,p*.9),D(Math.sin(g)*.8,-.1-.9*p+(e()-.5)*.15,-Math.cos(g)*.8),.1+.03*e(),.022])}a(f,o({roughness:.6}),c)}if(t.col==="scale"){let f=new pi(1,1,4,1).scale(1,1,.3).translate(0,.5,0);for(let d=0;d<132;d++){let p=Math.floor(d/33)/4,g=((d%33+.5*(p*4%2))/32*2-1)*u;c.push([r(g,p),D(Math.sin(g)*.6,-.9,-Math.cos(g)*.6),.062,.018])}a(f,o({roughness:.4,metalness:.5}),c)}if(t.col==="spikes"){for(let f=0;f<15;f++){let d=(f/14*2-1)*2;c.push([r(d,.15),D(Math.sin(d)*.45,1,-Math.cos(d)*.45),.11+.07*Math.cos(d*.5),.011])}a(new pi(1,1,6).translate(0,.5,0),o({metalness:.9,roughness:.4}),c)}if(t.col==="mantle"||t.col==="hood"||t.col==="spikes"||t.col==="fur"||t.col==="ermine"||t.col==="feather"||t.col==="scale"){let f=[],d=[];for(let x=0;x<=5;x++)for(let y=0;y<=28;y++){let M=(y/28*2-1)*u,w=r(M,x/5).sub(n);if(w.x+=Math.sin(M)*.004,w.y+=.006*Math.sin(y*1.9)*(x/5),f.push(w.x,w.y,w.z),y<28&&x<5){let S=x*29+y;d.push(S,S+28+1,S+1,S+1,S+28+1,S+28+2)}}let v=new ue;v.setAttribute("position",new $t(f,3)),v.setIndex(d),v.computeVertexNormals();let m=new Xt(v,o({color:t.col==="mantle"&&!t.g?t.c:t.a,roughness:.9}));t.col==="mantle"&&m.material.color.multiplyScalar(.7),m.castShadow=!0,this.col.add(m)}if(t.col==="hood"){let f=new ei(.135,18,10,Math.PI*.95,Math.PI*1.1,.5,1.5).scale(1.05,.75,.9),d=new Xt(f,o({color:t.a}));d.position.copy(D(0,1.565,-.115).sub(n)),d.rotation.x=.5,d.castShadow=!0,this.col.add(d)}}fit(){let t=this.surf&&this.surf()||[],e=t.map(u=>u.id).join();if(e===this.fk)return;this.fk=e;let n=.032,s=new Map,r=D(),a=D(),o=D(),l=D(),c=D();for(let u of t){let f=u.geometry,d=f.attributes.position,p=f.attributes.normal,g=f.attributes.skinIndex,v=f.attributes.skinWeight,m=u.skeleton.bones,x=u.skeleton.boneInverses;if(!(!p||!g))for(let y=0;y<d.count;y++){if(r.fromBufferAttribute(d,y),r.z>.07||r.y<.04||r.y>1.62)continue;let M=g.getX(y),w=v.getX(y);for(let A=1;A<4;A++)v.getComponent(y,A)>w&&(w=v.getComponent(y,A),M=g.getComponent(y,A));a.fromBufferAttribute(p,y);let S=m[M],b=S.children.find(A=>A.isBone);o.copy(S.userData.rest),l.copy(b?b.userData.rest:o),c.subVectors(l,o);let C=c.lengthSq()?Math.max(0,Math.min(1,r.clone().sub(o).dot(c)/c.lengthSq())):0;if(a.dot(r.clone().sub(o.addScaledVector(c,C)))<=0)continue;let _=`${Math.round(r.x/n)},${Math.round(r.y/n)},${Math.round(r.z/n)},${M}`;s.has(_)||s.set(_,[u,M,r.clone().applyMatrix4(x[M]),a.clone().transformDirection(x[M])])}}this.sp=[...s.values()],this.sw=new Float32Array(this.sp.length*6)}place(){let{sp:t,sw:e}=this,n=D(),s=D(),r=this.grid=new Map;for(let a=0;a<t.length;a++){let[o,l,c,u]=t[a],f=o.skeleton.bones[l].matrixWorld;n.copy(c).applyMatrix4(f),s.copy(u).transformDirection(f),e.set([n.x,n.y,n.z,s.x,s.y,s.z],a*6);let d=(n.x/.06|0)*73856093^((n.y+4)/.06|0)*19349663^(n.z/.06|0)*83492791,p=r.get(d);p||r.set(d,p=[]),p.push(a)}}skinPush(t,e){let{p:n,o:s,sw:r,grid:a}=this,o=n[t],l=n[t+1],c=n[t+2],u=o/.06|0,f=(l+4)/.06|0,d=c/.06|0,p=.05*.05*this.k*this.k,g=-1;for(let M=-1;M<2;M++)for(let w=-1;w<2;w++)for(let S=-1;S<2;S++){let b=a.get((u+M)*73856093^(f+w)*19349663^(d+S)*83492791);if(b)for(let C of b){let _=o-r[C*6],A=l-r[C*6+1],P=c-r[C*6+2],I=_*_+A*A+P*P;I<p&&(p=I,g=C)}}if(g<0)return;let v=g*6,m=(o-r[v])*r[v+3]+(l-r[v+1])*r[v+4]+(c-r[v+2])*r[v+5],x=.022*this.k;if(m>=x)return;let y=x-m;n[t]+=r[v+3]*y,n[t+1]+=r[v+4]*y,n[t+2]+=r[v+5]*y,e&&(s[t]+=r[v+3]*y,s[t+1]+=r[v+4]*y,s[t+2]+=r[v+5]*y)}show(t){this.mesh.visible=t,this.col.visible=t}};var hu=[{k:"ember",a:"#ff6a1c",b:"#ffd27a",d:"#5a1204"},{k:"frost",a:"#58c8ff",b:"#e6fbff",d:"#0c3a5a"},{k:"storm",a:"#7f9cff",b:"#f2f6ff",d:"#1a1c5a"},{k:"dawn",a:"#ffcf6a",b:"#fffbe8",d:"#5a3a0c"},{k:"blood",a:"#ff1f3a",b:"#ff9a9a",d:"#3a0208"},{k:"void",a:"#a050ff",b:"#f0d8ff",d:"#14032a"}],aM=[["Coal Band","Rime Loop","Copper Coil","Votive Ring","Leech Ring","Hollow Band"],["Cinder Signet","Icicle Signet","Thunder Signet","Pilgrim Signet","Thorn Signet","Whisper Signet"],["Ring of Pyres","Ring of Winter Graves","Ring of the Gale","Ring of Pillars","Ring of Impalers","Ring of Open Graves"],["Wrath of Karth","Breath of the Marsh","Crown of Storms","Choir of Ode","The Red Rain","The Starless Eye"],["Sunfall","The Last Winter","Heaven's Verdict","Daybreak","Heart of the Tyrant","The Unmaking"]],oM=[["Hurls a fireball","Looses an ice shard","Throws a lightning bolt","Sends a mote of light","Fires a blood dart","Casts a shadow orb"],["Five homing embers","Five seeking icicles","Five chained bolts","Five rays of light","Five barbed thorns","Five hungry shades"],["Fire erupts along the ground","Ice spikes race to the target","Lightning walks forward","Pillars of light rise in a line","Blood spears burst upward","Rifts tear open in a line"],["A rain of fire","A hailstorm of ice spears","A thunderstorm","A hail of holy lances","A downpour of blood blades","A swarm of falling stars"],["A falling sun crushes the field","A glacier erupts and shatters","A pillar of endless lightning","A sunrise burns everything away","A blood moon detonates","A black hole devours the target"]],Zi=[];for(let i=0;i<5;i++)for(let t=0;t<6;t++)Zi.push({n:aM[i][t],d:oM[i][t],t:i,e:t,time:[.7,1.1,1.6,2.2,3][i]});var lt=Math.random,Yi=h(i=>({blending:Pn,transparent:!0,depthWrite:!1,...i}),"add"),_d="float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}";function Fm(i,t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.translate(256,256),n.strokeStyle=n.fillStyle="#fff";let s=t*77+13,r=h(()=>(s=s*16807%2147483647)/2147483647,"r"),a=h((c,u)=>{n.lineWidth=u,n.beginPath(),n.arc(0,0,c,0,7),n.stroke()},"ci");a(244,5),a(212,2),a(120,3);let o=[3,4,5,6,8][i],l=o>4?2:1;for(let c of o===6?[0,1]:[0]){n.lineWidth=4,n.beginPath();for(let u=0;u<=o;u++){let f=(u*l+c)/o*6.283-1.57;n[u?"lineTo":"moveTo"](Math.cos(f)*212,Math.sin(f)*212)}n.stroke()}for(let c=0;c<o*4;c++){n.save(),n.rotate(c/(o*4)*6.283),n.translate(0,-228),n.lineWidth=3,n.beginPath();for(let u=0;u<3;u++)n.moveTo((r()-.5)*18,(r()-.5)*20),n.lineTo((r()-.5)*18,(r()-.5)*20);n.stroke(),n.restore()}for(let c=0;c<o;c++){let u=c/o*6.283-1.57;n.beginPath(),n.arc(Math.cos(u)*166,Math.sin(u)*166,18,0,7),n.lineWidth=3,n.stroke()}return new je(e)}h(Fm,"sigil");var cu=class{static{h(this,"Magic")}constructor(t,e){this.s=t,this.sfx=e,this.live=[];let n=this.n=900;this.P=[...Array(n)].map(()=>({l:0,p:D(),v:D()})),this.i=0;let s=this.g=new ue;for(let[r,a]of[["position",3],["color",3],["size",1]])s.setAttribute(r,new ie(new Float32Array(n*a),a).setUsage(cl));this.pts=new Er(s,new Re(Yi({uniforms:{m:{value:ri},h:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*h/max(.1,-p.z);}",fragmentShader:"uniform sampler2D m;varying vec3 c;void main(){gl_FragColor=vec4(c*pow(texture2D(m,gl_PointCoord).r,1.5),1.);}"}))),this.pts.frustumCulled=!1,t.add(this.pts),this.light=new Rr("#fff",0,9,1.6),t.add(this.light),this.shake=0,this.flash=0,this.lv=0,this.z=1,this.b=1}puff(t,e,n,s,r,a=0,o=0){let l=this.P[this.i=(this.i+1)%this.n];return l.p.copy(t),l.v.copy(e),l.l=l.m=r,l.s=s*this.z,l.g=a,l.k=o,l.c=n,l.to=null,l}burst(t,e,n,s,r=.12,a=.7,o=2,l=.2){for(let c=0;c<e;c++)this.puff(t,D(lt()-.5,lt()-.5+l,lt()-.5).normalize().multiplyScalar(s*(.3+lt())),c%3?n.a:n.b,r*(.4+lt()),a*(.5+lt()*.7),o,1.5)}fx(t,e,n){let s={t:0,d:t,up:e,end:n,o:new qe};return this.s.add(s.o),this.live.push(s),s}orb(t,e){return new Xt(new ei(1,28,18),new Re({transparent:!0,depthWrite:!!e,blending:e?ds:Pn,uniforms:{a:{value:new it(t.a)},b:{value:new it(t.b)},t:{value:0},k:{value:1},dk:{value:e?1:0}},vertexShader:"varying vec3 n,p,w;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:_d+"varying vec3 n,p,w;uniform vec3 a,b;uniform float t,k,dk;void main(){float f=1.-abs(dot(normalize(n),w));if(!(f<2.))discard;float q=fb(p*3.2+vec3(0,-t*1.6,t*.5));vec3 c=mix(a,b,smoothstep(.45,.75,q)*1.0)*(1.2+q*2.2);if(dk>.5){float r=smoothstep(.45,1.,f);gl_FragColor=vec4(mix(vec3(0.),c*2.4,r*r),k);}else gl_FragColor=vec4(c*k*(1.1-f*.7),1.);}"}))}beam(t,e){return new Xt(new fn(1,1,1,24,1,!0).translate(0,.5,0),new Re(Yi({side:De,uniforms:{a:{value:new it(t.a)},b:{value:new it(t.b)},t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:_d+"varying vec2 u;varying float f;uniform vec3 a,b;uniform float t,k;void main(){float q=fb(vec3(u.x*9.,u.y*5.-t*5.,t));float m=pow(max(f,1e-4),1.6)*(.5+q);if(!(m<50.))discard;gl_FragColor=vec4(mix(a,b,f*f)*m*k*1.5*(1.-smoothstep(.7,1.,u.y)),1.);}"})))}ring(t){return new Xt(new dn(2,2).rotateX(-Math.PI/2),new Re(Yi({side:De,uniforms:{a:{value:new it(t.a)},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 a;uniform float k;void main(){float r=length(u);float m=smoothstep(.55,.96,r)*(1.-smoothstep(.96,1.,r));gl_FragColor=vec4(a*m*k*2.4,1.);}"})))}shock(t,e,n,s=.7){let r=this.fx(s,(o,l)=>{a.scale.setScalar(.2+n*(1-(1-l)**2.4)),a.material.uniforms.k.value=(1-l)**1.5}),a=this.ring(e);r.o.add(a),a.position.copy(t).setY(.03)}bolt(t,e,n,s=.02,r=.18,a=.16){let o=this.fx(r,(l,c)=>{if(o.n!==Math.floor(l*28)){o.n=Math.floor(l*28),o.o.clear();for(let u=0;u<2;u++){let f=[];for(let g=0;g<=13;g++){let v=g/13,m=Math.sin(v*Math.PI)*a*t.distanceTo(e)*.28;f.push(t.clone().lerp(e,v).add(D((lt()-.5)*m*2,(lt()-.5)*m*2,(lt()-.5)*m*2)))}let p=new _s(new Ci(f,!1,"catmullrom",.02),26,s*(u?.5:1),4);o.o.add(new Xt(p,new Qe(Yi({color:new it(u?n.a:n.b).multiplyScalar(2.6)}))))}}o.o.children.forEach(u=>u.material.opacity=1-c*c)})}spike(t,e,n,s,r,a=0,o=1.2,l=.25){let c=new pi(s,n,r===4?7:5,5).translate(0,n/2,0),u=c.attributes.position;for(let p=0;p<u.count;p++){let g=u.getY(p)/n;u.setX(p,u.getX(p)*(1+(lt()-.5)*.3)+(r===4?Math.sin(g*2.2)*.16*n:0)),u.setZ(p,u.getZ(p)*(1+(lt()-.5)*.3))}c.computeVertexNormals();let f=new Xt(c,new ze({color:r===1?"#9fd8f0":r===4?"#4a0410":e.d,emissive:e.a,emissiveIntensity:r===1?.35:.6,roughness:.12,metalness:.1,flatShading:!0,transparent:!0})),d=this.fx(o+a,p=>{let g=p-a;if(f.visible=g>0,g>0){d.hit||(d.hit=1,this.burst(t.clone().setY(.1),7,e,2.2,.12,.5,4,.6));let v=Math.min(1,g/.1);f.scale.set(v,1-(1-v)**3,v),f.material.opacity=Math.min(1,(o-g)*4),f.material.emissiveIntensity=.35+1.6*Math.max(0,1-g*4)}});f.rotation.set((lt()-.5)*l*2,lt()*6,(lt()-.5)*l*2),f.position.copy(t).setY(-.05),f.castShadow=!0,d.o.add(f)}column(t,e,n,s,r,a=0,o=1){let l=this.beam(e),c=this.fx(o+a,u=>{let f=u-a;if(l.visible=f>0,f>0){c.hit||(c.hit=1,this.burst(t.clone().setY(.1),r===0?20:8,e,r===0?3.5:2,.2,.6,-1,1),this.shake=Math.max(this.shake,.12)),r===0&&lt()<.7&&this.puff(t.clone().add(D((lt()-.5)*s,lt()*.4,(lt()-.5)*s)),D((lt()-.5)*.6,2.5+lt()*3,(lt()-.5)*.6),lt()<.5?e.a:e.b,.35+lt()*.3,.5,-1,0);let d=Math.max(0,1-f/o),p=Math.min(1,f/.12);l.scale.set(s*(.5+.5*d),Math.max(.001,n*p),s*(.5+.5*d)),l.material.uniforms.k.value=d*d*1.6*this.b,l.material.uniforms.t.value=u}});l.position.copy(t).setY(0),c.o.add(l)}impact(t,e,n,s=1){if(this.burst(t,Math.round(34*s),e,4*s,.16*s,.7),this.shock(t,e,1.3*s),this.shake=Math.max(this.shake,.16*s),this.flashAt(t,e,26*s),this.sfx.boom(s,n),n===2)for(let r=0;r<4;r++)this.bolt(t,t.clone().add(D((lt()-.5)*1.8*s,(lt()-.3)*1.4*s,(lt()-.5)*1.8*s)),e,.012,.22);if(n===1)for(let r=0;r<5*s;r++)this.spike(t.clone().add(D((lt()-.5)*.7*s,0,(lt()-.5)*.7*s)),e,.35*s+lt()*.3*s,.07*s,1,0,.9,.5)}flashAt(t,e,n){n*=this.b,this.light.position.copy(t).add(D(0,.4,-.5)),this.light.color.set(e.a),this.lv=Math.max(this.lv,n)}proj(t,e,n,s,r,a,o,l=0,c){let u=s===1?new Xt(new pi(.32,3.4,6).rotateX(Math.PI/2),new ze({color:"#bfe8f8",emissive:n.a,emissiveIntensity:.9,roughness:.1,flatShading:!0})):s===4?new Xt(new pi(.34,3.6,5).rotateX(Math.PI/2),new ze({color:"#50040e",emissive:n.a,emissiveIntensity:1.1,roughness:.2,flatShading:!0})):this.orb(n,s===5),f=t.distanceTo(e)/a,d=t.clone(),p=this.fx(f+l,g=>{let v=(g-l)/f;if(u.visible=v>0,v<=0)return;let m=t.clone().lerp(e,v).add(o.clone().multiplyScalar(Math.sin(v*Math.PI)));u.position.copy(m),u.lookAt(m.clone().add(m.clone().sub(d))),d.copy(m),u.material.uniforms&&(u.material.uniforms.t.value=g*3);for(let x=0;x<2;x++)this.puff(m.clone().add(D((lt()-.5)*r,(lt()-.5)*r,(lt()-.5)*r)),D((lt()-.5)*.5,(lt()-.5)*.5+(s===0?.8:0),(lt()-.5)*.5),lt()<.6?n.a:n.b,r*2.2*(.4+lt()),.35+lt()*.3);this.flashAt(m,n,9)},()=>c(e));u.scale.setScalar(r),s===2&&(u.visible=!1),p.o.add(u)}begin(t){this.stopCharge();let e=hu[t.e];if(this.c={ring:t,c:e,k:0,o:this.orb(e,t.e===5),g:new di(new jn(Yi({map:ri,color:e.a})))},this.s.add(this.c.o,this.c.g),t.t>0){let n=this.c.s=new Xt(new dn(2,2).rotateX(-Math.PI/2),new Qe(Yi({map:Fm(t.t,t.e+1),color:new it(e.a).multiplyScalar(1.5)})));n.position.y=.012,this.s.add(n)}if(t.t>2){let n=this.c.s2=new Xt(new dn(2,2),this.c.s.material.clone());this.s.add(n)}}stopCharge(){let t=this.c;if(t){for(let e of[t.o,t.g,t.s,t.s2])e&&e.removeFromParent();this.c=null}}charge(t,e,n,s){let r=this.c;if(!r)return;r.k=e;let a=r.ring.t,o=(.035+.055*a*.6)*(.25+e*.95);r.o.position.copy(n),r.o.scale.setScalar(o*(1+.06*Math.sin(this.T*30))),r.o.material.uniforms.t.value=this.T*2,r.g.position.copy(n),r.g.scale.setScalar(o*(7+e*3)),r.g.material.opacity=.5+.4*e,this.flashAt(n,r.c,(3+a*3)*e+1);let l=1+Math.round(e*(1+a*1.1));for(let c=0;c<l;c++){let u=D(lt()-.5,lt()-.5,lt()-.5).normalize().multiplyScalar(.35+lt()*(.4+a*.22)),f=this.puff(n.clone().add(u),D(),lt()<.65?r.c.a:r.c.b,.035+.03*lt()+.008*a,.45);f.to=n.clone(),f.sp=lt()<.5?1:-1}if(r.ring.e===2&&lt()<.12+e*.3&&this.bolt(n,n.clone().add(D(lt()-.5,lt()-.5,lt()-.5).multiplyScalar(.4+.3*a)),r.c,.006,.12),r.s){let c=(.55+.32*a)*Math.min(1,e*1.5);r.s.position.copy(s).setY(.012),r.s.scale.setScalar(Math.max(.01,c)),r.s.rotation.y=this.T*(.5+a*.15),r.s.material.opacity=e*.9}r.s2&&(r.s2.position.copy(n).add(D(0,0,.16)),r.s2.scale.setScalar(.05+.36*e),r.s2.rotation.z=-this.T*1.4,r.s2.material.opacity=e),a>1&&lt()<e*.7&&this.puff(s.clone().add(D((lt()-.5)*1.6,.02,(lt()-.5)*1.6)),D(0,.8+lt()*1.5*e,0),r.c.a,.05+.04*lt(),.9,-.5)}release(t,e){let n=this.c;if(!n)return;let{ring:s,c:r}=n,a=n.k,o=s.t,l=s.e;this.stopCharge(),this.burst(t,16+o*8,r,2+o*.5,.09,.5,0),this.sfx.cast(o,l);let c=e.clone().setY(1.15),u=.45+.55*a,f=h((d,p,g,v=D(),m=0,x=1)=>{if(l===2){let y=this.fx(m+.02,()=>{},()=>{this.bolt(d,p,r,.022*x,.28,.2),this.impact(p,r,l,x)})}else this.proj(d,p,r,l,g,7.5,v,m,y=>this.impact(y,r,l,x))},"go");if(o===0&&f(t,c,.1*u+.03,D(),0,.7+.3*a),o===1){let d=Math.max(2,Math.round(5*a));for(let p=0;p<d;p++){let g=(p/(d-1||1)-.5)*2;f(t,c.clone().add(D(g*.25,p%2*.3-.1,0)),.085,D(g*1.1,.7-Math.abs(g)*.4,0),p*.1,.55)}}if(o===2){let d=Math.round(4+6*a),p=t.clone().setY(0);for(let v=1;v<=d;v++){let m=p.clone().lerp(e,v/d).add(D((lt()-.5)*.35,0,0)),x=.6+.7*v/d;if(l===1||l===4)for(let y=0;y<3;y++)this.spike(m.clone().add(D((lt()-.5)*.4,0,(lt()-.5)*.3)),r,(.8+lt()*.7)*x,.11*x,l,v*.06+y*.02,1.3);else if(l===2){let y=this.fx(v*.07,()=>{},()=>{this.bolt(m.clone().setY(5.5),m,r,.028,.25,.1),this.impact(m.clone().setY(.1),r,2,.5)})}else if(l===5){let y=this.orb(r,1),M=this.fx(v*.06+.8,w=>{let S=w-v*.06;y.visible=S>0,S>0&&y.scale.setScalar(.42*x*Math.sin(Math.min(1,S/.8)*Math.PI)),y.material.uniforms.t.value=w*3,S>0&&lt()<.5&&this.puff(m.clone().setY(.4),D((lt()-.5)*2,1.5+lt()*2,(lt()-.5)*2),r.a,.14,.5)});y.position.copy(m).setY(.35),M.o.add(y)}else this.column(m,r,2.4*x+(l===3?3:0),.26*x,l,v*.06,l===3?1:.8)}let g=this.fx(d*.065,()=>{},()=>this.impact(c,r,l,1.2))}if(o===3){let d=Math.round(8+16*a),p=new Xt(new dn(5,5).rotateX(-Math.PI/2),new Qe(Yi({map:Fm(3,l+1),color:new it(r.a).multiplyScalar(1.4)}))),g=this.fx(d*.11+1,(m,x)=>{p.rotation.y=m,p.material.opacity=Math.min(1,m*4)*Math.min(1,(1-x)*5)});p.position.copy(e).setY(.015),g.o.add(p);let v=p.clone();v.position.y=5.2,g.o.add(v);for(let m=0;m<d;m++){let x=lt()*6.28,y=Math.sqrt(lt())*1.7,M=e.clone().add(D(Math.cos(x)*y,0,Math.sin(x)*y)),w=M.clone().add(D(-.8,5.4,-1.2)),S=.25+m*.11;l===2?this.fx(S,()=>{},()=>{this.bolt(w,M,r,.035,.26,.12),this.impact(M.clone().setY(.1),r,2,.6)}):l===3?(this.column(M,r,6,.16,3,S,.7),this.fx(S,()=>{},()=>this.sfx.boom(.4,3))):this.proj(w,M.clone().setY(.1),r,l,l===0?.16:.13,11,D(),S,b=>{this.impact(b,r,l,.55),l===0&&this.column(b,r,1.3,.3,0,0,.5)})}}o===4&&this.ultimate(e,r,l,a)}ultimate(t,e,n,s){let r=.65+.35*s,a=t.clone().setY(6.5),o=t.clone().setY(.1),l=h(c=>this.fx(c,()=>{},()=>{this.flash=1,this.shake=.9*r;for(let u=0;u<3;u++)this.fx(u*.12,()=>{},()=>this.shock(o,e,3+u*1.6,1.1));this.burst(o.clone().setY(.6),190,e,10*r,.22,1.3,3,.3),this.flashAt(o.clone().setY(1.4),e,120),this.sfx.boom(2.4,n)}),"big");if(n===0||n===4){let c=this.orb(e),u=new di(new jn(Yi({map:ri,color:e.a}))),f=n===4?1.5:1.1;this.fx(f+.45,p=>{let g=Math.max(0,(p-f)/.45),v=n===4?3.6-.6*g:6.2-5.6*g*g,m=(n===4?Math.min(1,p/1.2)*.9*(1-.55*g)*(1+.08*Math.sin(p*18*(1+p))):.5+Math.min(1,p)*.65)*r;c.position.copy(t).setY(v),c.scale.setScalar(Math.max(.01,m)),c.material.uniforms.t.value=p*1.5,u.position.copy(c.position),u.scale.setScalar(m*6),this.flashAt(c.position,e,30+p*20),this.shake=Math.max(this.shake,.08+p*.06);for(let x=0;x<5;x++)if(n===4){let y=this.puff(t.clone().add(D((lt()-.5)*5,lt()*.5,(lt()-.5)*5)),D(),e.a,.16,.7);y.to=c.position.clone(),y.sp=1}else this.puff(c.position.clone().add(D((lt()-.5)*m*1.6,(lt()-.5)*m,(lt()-.5)*m*1.6)),D(lt()-.5,1.5+lt()*2,lt()-.5),lt()<.6?e.a:e.b,.4,.7,-1)}).o.add(c,u),l(f+.45);for(let p=0;p<16;p++){let g=p/16*6.28,v=o.clone().add(D(Math.cos(g)*(1+lt()),0,Math.sin(g)*(1+lt())));n===0?this.column(v,e,2.5+lt()*2,.35,0,f+.5+lt()*.35,1.1):this.spike(v,e,1.8+lt()*1.4,.16,4,f+.5+lt()*.2,1.7,.5)}}if(n===1){for(let c=0;c<46;c++){let u=lt()*6.28,f=Math.sqrt(lt())*2,d=(3.6-f*1.25)*(.7+.5*lt())*r;this.spike(o.clone().add(D(Math.cos(u)*f,0,Math.sin(u)*f)),e,d,.13+d*.07,1,.2+f*.32,2.3-f*.32,.16+f*.12)}for(let c=0;c<60;c++)this.fx(lt()*1.6,()=>{},()=>this.puff(o.clone().add(D((lt()-.5)*5,lt()*3.5,(lt()-.5)*5)),D(.8,-.3,.3),e.b,.07,1.4));l(2.45)}if(n===2){for(let f=0;f<26;f++)this.fx(.1+f*.085,()=>{},()=>{let d=lt()*6.28,p=f%3?lt()*1.9:0,g=o.clone().add(D(Math.cos(d)*p,0,Math.sin(d)*p));this.bolt(a.clone().add(D((lt()-.5)*1.4,0,(lt()-.5)*1.4)),g,e,.03+f*.0016,.24,.1),this.impact(g,e,2,.35),this.flash=Math.max(this.flash,.3)});let c=this.beam(e),u=this.fx(3.3,f=>{let d=Math.max(0,f-2.3);c.visible=d>0,c.scale.set(Math.max(.001,.75*r*(1-d)),8,Math.max(.001,.75*r*(1-d))),c.material.uniforms.t.value=f*2,c.material.uniforms.k.value=2.6*(1-d)*this.b});c.position.copy(o),u.o.add(c),l(2.35)}if(n===3){let c=this.beam(e),u=this.beam(e),f=new di(new jn(Yi({map:ri,color:e.b})));this.fx(3.4,p=>{let g=p<1.7?Math.min(1,p/1.2):1,v=p>2.3?Math.max(0,1-(p-2.3)/1.1):1,m=p<1.7?.1+.1*p:.28+1.1*Math.min(1,(p-1.7)/.18);for(let[x,y]of[[c,1],[u,.45]])x.position.copy(o),x.scale.set(Math.max(.001,m*y*r),8,Math.max(.001,m*y*r)),x.material.uniforms.t.value=p*(y>.9?1:1.7),x.material.uniforms.k.value=v*g*.75*this.b;f.position.copy(o).setY(1.3),f.scale.setScalar(Math.max(.001,(1+m*4)*g)),f.material.opacity=v*.8,lt()<.8&&this.puff(o.clone().add(D((lt()-.5)*2*m*2,lt()*.3,(lt()-.5)*2)),D(0,3+lt()*3,0),e.b,.1,1,-1),this.flashAt(o.clone().setY(1.5),e,(p<1.7?16:90)*v)}).o.add(c,u,f);for(let p=0;p<12;p++){let g=p/12*6.28;this.column(o.clone().add(D(Math.cos(g)*1.7,0,Math.sin(g)*1.7)),e,6,.14,3,.2+p*.11,2-p*.06)}l(1.75)}if(n===5){let c=this.orb(e,1),u=new Xt(new $s(1.25,2.7,64,1),new Re(Yi({side:De,uniforms:{t:{value:0},k:{value:1},a:{value:new it(e.a)},b:{value:new it(e.b)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:_d+"varying vec2 p;uniform float t,k;uniform vec3 a,b;void main(){float r=length(p),g=atan(p.y,p.x);float q=fb(vec3(cos(g-t*5./r)*3.,sin(g-t*5./r)*3.,r*3.));gl_FragColor=vec4(mix(a,b,(1.-smoothstep(1.25,1.9,r)))*q*2.8*k*(1.-smoothstep(1.7,2.7,r))*smoothstep(1.2,1.35,r),1.);}"})));this.fx(3,d=>{let p=(d<2.4?.15+.62*Math.min(1,d/1.6):.77*Math.max(0,1-(d-2.4)/.18))*r;c.position.copy(t).setY(1.9),c.scale.setScalar(Math.max(.001,p)),c.material.uniforms.t.value=d,u.position.copy(c.position),u.scale.setScalar(Math.max(.001,p)),u.rotation.set(-1.15,.25,0),u.material.uniforms.t.value=d,this.shake=Math.max(this.shake,.1+d*.1);for(let g=0;g<7&&d<2.4;g++){let v=lt()*6.28,m=this.puff(c.position.clone().add(D(Math.cos(v)*(2+lt()*2),(lt()-.5)*2,Math.sin(v)*(2+lt()*2))),D(),lt()<.6?e.a:e.b,.1,.9);m.to=c.position.clone(),m.sp=2.5}this.flashAt(c.position,e,24)}).o.add(c,u),l(2.58)}}update(t){this.T=(this.T||0)+t,this.shake*=Math.exp(-t*3.4),this.flash*=Math.exp(-t*5),this.lv*=Math.exp(-t*7),this.light.intensity=this.lv;for(let a of[...this.live])a.t+=t,a.up(a.t,Math.min(1,a.t/a.d)),a.t>=a.d&&(a.end&&a.end(),a.o.traverse(o=>{o.geometry&&!o.isSprite&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.o.removeFromParent(),this.live.splice(this.live.indexOf(a),1));let e=this.g.attributes.position.array,n=this.g.attributes.color.array,s=this.g.attributes.size.array,r=this.cc||(this.cc={});this.P.forEach((a,o)=>{if(a.l>0){if(a.l-=t,a.to){let f=a.to.clone().sub(a.p),d=f.length(),p=1-Math.max(0,a.l/a.m);a.v.copy(f).multiplyScalar(5*p+1.5).add(D(-f.z,0,f.x).multiplyScalar(a.sp*2.2))}else a.v.y-=a.g*t,a.k&&a.v.multiplyScalar(Math.exp(-a.k*t));a.p.addScaledVector(a.v,t);let l=Math.max(0,a.l/a.m),c=r[a.c]||(r[a.c]=new it(a.c));e[o*3]=a.p.x,e[o*3+1]=a.p.y,e[o*3+2]=a.p.z;let u=l*this.b;n[o*3]=c.r*u,n[o*3+1]=c.g*u,n[o*3+2]=c.b*u,s[o]=a.s*(.5+.5*l)}else s[o]=0});for(let a of["position","color","size"])this.g.attributes[a].needsUpdate=!0}};var yn,Or,vd=!1,yd=null;var km=!1,Bm,zr={},Om={},zm={};fetch("d/snd.json").then(i=>i.json()).then(i=>{yd=i,yn&&Vm()}).catch(()=>{});var lM=h(()=>yn&&yn.state==="running"&&!vd,"on");async function Vm(){let i=yd;if(i){yd=null;for(let t of Object.keys(i).sort((e,n)=>(e==="hall")-(n==="hall"))){zr[t]=[];for(let e of i[t])try{let n=Uint8Array.from(atob(e),o=>o.charCodeAt(0)).buffer,s=await new Promise((o,l)=>{let c=yn.decodeAudioData(n,o,l);c&&c.catch(l)}),r=s.getChannelData(0),a=0;for(;a<r.length&&Math.abs(r[a])<.03;)a++;zr[t].push({a:s,o:Math.max(0,a/s.sampleRate-.001)})}catch{}}Gm()}}h(Vm,"decode");function Gm(){if(!km||Bm||!zr.hall?.[0])return;let i=zr.hall[0].a,t=yn.createBufferSource(),e=yn.createGain();t.buffer=i,t.loop=!0,t.loopStart=.1,t.loopEnd=Math.min(9.1,i.duration-.01),e.gain.value=0,e.gain.setTargetAtTime(.3,yn.currentTime,1.2),t.connect(e),e.connect(Or),t.start(),Bm=t}h(Gm,"wind");var Ii={start(){if(!yn)try{yn=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Or=yn.createGain(),Or.gain.value=vd?0:.85;let i=yn.createDynamicsCompressor();i.threshold.value=-15,i.ratio.value=7,i.attack.value=.002,i.release.value=.14,i.knee.value=6;let t=yn.createGain();t.gain.value=1.25,Or.connect(i),i.connect(t),t.connect(yn.destination),Vm()}catch{return}yn.state!=="running"&&yn.resume().catch(()=>{})},mute(i){vd=i,Or&&(Or.gain.value=i?0:.85)},get n(){return Object.keys(zr).length}};for(let i of["pointerup","click","touchend"])addEventListener(i,()=>Ii.start(),{passive:!0});var Md=[];function Se(i,t=1,e=1,n=0,s=.05){if(navigator.webdriver&&Md.push(i),!lM()||!zr[i]?.length)return;let r=yn.currentTime;if(r-(zm[i]||0)<.035&&!n)return;zm[i]=r;let a=zr[i],o=Math.random()*a.length|0;o===Om[i]&&a.length>1&&(o=(o+1)%a.length),Om[i]=o;let l=yn.createBufferSource(),c=yn.createGain();l.buffer=a[o].a,l.playbackRate.value=e*(1-s+Math.random()*2*s),c.gain.value=t*(.92+Math.random()*.16),l.connect(c),c.connect(Or),l.start(r+n,a[o].o)}h(Se,"play");var Bt={play:Se,drone(){km=!0,yn&&Gm()},whoosh(i=1){Se("cut",.5,i)},heavy(){Se("heavy",.85)},wind(i){i?Se("growl",.95):Math.random()<.35&&Se("effort",.35,.92)},glint(){Se("glint",.5,1,0,.02)},clash(i){Se(i?"perfect":"clash",i?1:.9),Se("armor",.25,1,.05)},guard(){Se("guard",1),Se("armor",.3,.9,.06)},block(){Se("block",1),Se("armor",.35,1,.07)},flesh(i){Se(i?"hitbig":"hit",i?1:.95)},grunt(i=.6){Se("grunt",i)},effort(i=.5){Se("effort",i)},hurt(){Se("hurt",1),Se("armor",.4,.85,.1)},brk(){Se("break",1),Se("grunt",.8,.85,.15)},roar(){Se("roar",1)},slam(){Se("slam",1)},boom(){Se("boom",1)},stab(){Se("stab",1),Se("dying",.8,1,.2)},fall(){Se("fall",1)},die(){Se("fall",1,.95,.25),Se("drum",.9,.8)},magic(){Se("magic",.75)},combo(){Se("drum",.75,1.1)},heart(){Se("drum",.3,1.5),Se("drum",.22,1.35,.2)},step(i=.35){Se("step",i)},armor(i=.3){Se("armor",i)},drum(){Se("drum",.9)}};var gl=h(()=>new $e,"Q"),La=Math.PI/180,bd=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),cM=new zt,hM=D(),Hm=D();function Da(i,t,e=gl()){let n=i.clone().normalize(),s=hM.copy(t).addScaledVector(n,-n.dot(t)).normalize().clone();return e.setFromRotationMatrix(cM.makeBasis(n,s,Hm.crossVectors(n,s)))}h(Da,"frame");var wd={root:[3,[0,-.095,0]],pel:[3,[0,-24,0]],spi:[3,[4,-6,0]],che:[3,[3,-10,0]],nec:[3,[0,16,0]],hea:[3,[3,18,0]],lc:[3,[0,0,4]],rc:[3,[0,0,-6]],lf:[3,[.16,.077,.26]],lfp:[3,[.25,0,1]],lt:[3,[0,2,0]],rf:[3,[-.22,.085,-.24]],rfp:[3,[-.7,0,.8]],rt:[3,[0,-52,0]],rh:[3,[-.5,1.27,.1]],rp:[3,[-.8,-.6,-.4]],d:[3,[-.36,.58,.73]],ed:[3,[0,0,0]],lh:[3,[.1,1.27,.45]],lp:[3,[.8,-.6,0]],n:[3,[.18,.1,1]],open:[1,[0]],two:[1,[0]],tw:[1,[0]]},Wm=Object.keys(wd),Sd=0,ye={};for(let i of Wm)ye[i]=Sd,Sd+=wd[i][0];var Je=Sd,xl=h((i,t)=>{let e=new Float32Array(Je);if(t)e.set(t);else for(let n of Wm)e.set(wd[n][1],ye[n]);for(let n in i){if(ye[n]===void 0)throw Error("channel "+n);e.set(typeof i[n]=="number"?[i[n]]:i[n],ye[n])}return e},"pack");function Td(i,t,e={}){let n=t,s=i.map(([a,o,l])=>(n=xl(o,e.abs?t:n),{t:a,p:n,s:l})),r=s.length;return s.forEach((a,o)=>{if(a.m=new Float32Array(Je),a.s||o===0||o===r-1)return;let l=s[o-1],c=s[o+1],u=a.t-l.t,f=c.t-a.t;for(let d=0;d<Je;d++){let p=(a.p[d]-l.p[d])/u,g=(c.p[d]-a.p[d])/f;a.m[d]=p*g<=0?0:(p*f+g*u)/(u+f)}}),{K:s,len:s[r-1].t,...e}}h(Td,"clip");function $i(i,t,e){let n=i.K;if(t<=n[0].t)return e.set(n[0].p),e;if(t>=i.len)return e.set(n[n.length-1].p),e;let s=0;for(;n[s+1].t<t;)s++;let r=n[s],a=n[s+1],o=a.t-r.t,l=(t-r.t)/o,c=l*l,u=c*l,f=2*u-3*c+1,d=(u-2*c+l)*o,p=-2*u+3*c,g=(u-c)*o;for(let v=0;v<Je;v++)e[v]=f*r.p[v]+d*r.m[v]+p*a.p[v]+g*a.m[v];return e}h($i,"sample");var uu=class{static{h(this,"Body")}constructor(t,e=1){this.s=e,this.root=new qe,this.g=new qe,this.root.add(this.g),this.root.scale.setScalar(e);let n=this.b={},s=this.l=t.bones.map(([o,l,c])=>{let u=new xa;return u.name=o,u.userData.rest=D(...c),n[o]=u,u});t.bones.forEach(([o,l,c],u)=>{(l<0?this.g:s[l]).add(s[u]),s[u].position.copy(s[u].userData.rest),l>=0&&s[u].position.sub(s[l].userData.rest)}),this.root.updateMatrixWorld(!0),this.skel=new wo(s,s.map(o=>new zt().makeTranslation(...o.userData.rest.clone().negate().toArray())));let r=h(o=>n[o].userData.rest,"H");this.H=r,this.hand=t.hand,this.W={},this.O={};for(let o of s)this.W[o.name]=gl(),this.O[o.name]=D();this.par={},t.bones.forEach(([o,l])=>this.par[o]=l<0?null:t.bones[l][0]);let a=this.L={};for(let o of["l","r"])for(let[l,c,u,f,d]of[["arm","ua","fa","ha",D(0,0,1)],["leg","th","sh","ft",D(0,0,-1)]]){let p=r(o+c),g=r(o+u),v=r(o+f),m=g.clone().sub(p),x=v.clone().sub(g),y=D().crossVectors(m,d).normalize();a[o+l]={a:o+c,b:o+u,c:o+f,l1:m.length(),l2:x.length(),iu:Da(m,y).invert(),il:Da(x,y).invert(),df:x.normalize()}}for(let o of["l","r"]){let l=t.hand[o],c=D(...l.a),u=D(...l.fd),f=a[o+"arm"].df,d=D(...l.palm).negate();l.ax=c,l.ih=Da(c,u).invert(),l.ctr=D(...l.c).sub(r(o+"ha")),l.dor=d.addScaledVector(f,-d.dot(f)).normalize(),l.perp=D().crossVectors(f,D(.2,.9,.3)).normalize();for(let p of["grip","open"])l[p]=Object.fromEntries(Object.entries(l[p]).map(([g,v])=>[g,new $e(...v)]))}this.ang={l:0,r:0},this.sword=new qe,this.sword.position.set(...t.sword[0]),this.sword.quaternion.set(...t.sword[1]),n.rha.add(this.sword),this.shield=new qe,n.lfa.add(this.shield),this.add=[D(),D(),D()],this.av=[D(),D(),D()]}knock(t,e,n,s=1,r=.5){let a=1.4-r,o=.6+r;this.av[0].add(D(t,e,n).multiplyScalar(.35*s*a)),this.av[1].add(D(t,e,n).multiplyScalar(s)),this.av[2].add(D(t,e,n).multiplyScalar(1.5*s*o))}springs(t){let e=[190,150,120],n=[17,14,11];for(let s=0;s<3;s++){let r=this.add[s],a=this.av[s];for(let o=0;o<2;o++)a.addScaledVector(r,-e[s]*t/2).multiplyScalar(Math.exp(-n[s]*t/2)),r.addScaledVector(a,t/2)}}solve(t){let e=h(M=>D(t[ye[M]],t[ye[M]+1],t[ye[M]+2]),"g"),{W:n,O:s,H:r,L:a}=this,o=h((M,w)=>{let S=w===void 0?null:this.add[w],b=t[ye[M]]+(S?S.x:0),C=t[ye[M]+1]+(S?S.y:0),_=t[ye[M]+2]+(S?S.z:0);return gl().setFromEuler(new Hn(b*La,C*La,_*La,"YXZ"))},"eu"),l=e("root");s.pelvis.copy(r("pelvis")).add(l),n.pelvis.copy(o("pel",0));let c=h((M,w)=>{let S=this.par[M];n[M].copy(n[S]).multiply(w),s[M].copy(r(M)).sub(r(S)).applyQuaternion(n[S]).add(s[S])},"ch");c("spine",o("spi")),c("chest",o("che",1)),c("neck",o("nec")),c("head",o("hea",2)),c("lclav",o("lc")),c("rclav",o("rc"));let u=h(M=>{let w=this.par[M];s[M].copy(r(M)).sub(r(w)).applyQuaternion(n[w]).add(s[w])},"pl0");for(let M of"lr")u(M+"ua"),u(M+"th");let f=h((M,w,S)=>{let b=a[M],C=s[b.a],_=w.clone().sub(C),A=b.l1+b.l2,P=bd(_.length(),.12,A*.992);_.normalize();let I=bd((b.l1*b.l1+P*P-b.l2*b.l2)/(2*b.l1*P),-1,1),U=S.clone().addScaledVector(_,-S.dot(_)).normalize(),G=C.clone().addScaledVector(_,I*b.l1).addScaledVector(U,Math.sqrt(1-I*I)*b.l1),k=C.clone().addScaledVector(_,P),F=G.clone().sub(C).normalize(),z=k.clone().sub(G).normalize(),H=D().crossVectors(F,z);return H.lengthSq()<1e-7&&H.crossVectors(U,F).negate(),H.normalize(),n[b.a].copy(Da(F,H)).multiply(b.iu),n[b.b].copy(Da(z,H)).multiply(b.il),s[b.b].copy(G),s[b.c].copy(k),z},"limb"),d=D(0,-.095,0),p=l.clone().sub(d);p.y*=.85;for(let M of["l","r"])f(M+"leg",e(M+"f"),e(M+"fp")),n[M+"ft"].copy(gl().setFromEuler(new Hn(t[ye[M+"t"]]*La,t[ye[M+"t"]+1]*La,t[ye[M+"t"]+2]*La,"YXZ")));let g=h((M,w,S,b,C)=>{let _=this.hand[M],A=b.clone().normalize(),P=f(M+"arm",w,S),I;for(let U=0;U<2;U++){let k=A.dot(P);if(Math.abs(k)>.9){let F=A.clone().addScaledVector(P,-k).normalize();A.copy(P).multiplyScalar(Math.sign(k)*.9).addScaledVector(F,Math.sqrt(1-.9*.9))}if(I=Da(A,P.clone().add(C)).multiply(_.ih),U===0){let F=_.ctr.clone().applyQuaternion(I);P=f(M+"arm",w.clone().sub(F),S)}}return this.roll(M,P,_.perp.clone().applyQuaternion(n[M+"fa"]),_.perp.clone().applyQuaternion(I),.72),n[M+"ha"].copy(I),A},"held"),v=g("r",e("rh").add(p),e("rp"),e("d"),e("ed").multiplyScalar(1.6));if(this.D=v,t[ye.two]>.5){let M=this.hand.r,w=s.rha.clone().add(M.ctr.clone().applyQuaternion(n.rha));g("l",w.addScaledVector(v,-.15),e("lp"),v,D())}else{let M=this.hand.l,w=f("larm",e("lh").add(p),e("lp"));this.roll("l",w,M.dor.clone().applyQuaternion(n.lfa),e("n"),1),n.lha.copy(n.lfa)}let x=this.b,y=h(M=>{let w=this.par[M];x[M].quaternion.copy(w?n[w].clone().invert().multiply(n[M]):n[M])},"loc");for(let M of["pelvis","spine","chest","neck","head"])y(M);for(let M of"lr"){for(let C of["clav","ua","fa","ha","th","sh","ft"])y(M+C);let w=h((C,_,A)=>x[M+C].quaternion.identity().slerp(x[M+_].quaternion,A),"hf");w("pd","ua",.52),w("el","fa",.5),w("kn","sh",.5),w("ts","th",.62);let S=this.hand[M],b=M==="l"?bd(t[ye.open],0,1):0;for(let C in S.grip)x[C].quaternion.copy(S.grip[C]),b&&x[C].quaternion.slerp(S.open[C],b)}x.pelvis.position.copy(s.pelvis)}roll(t,e,n,s,r){n.addScaledVector(e,-n.dot(e)).normalize(),s=s.clone().addScaledVector(e,-s.dot(e)).normalize();let a=Math.atan2(Hm.crossVectors(n,s).dot(e),n.dot(s));for(;a-this.ang[t]>Math.PI;)a-=2*Math.PI;for(;a-this.ang[t]<-Math.PI;)a+=2*Math.PI;Math.abs(a)>4.2&&(a-=Math.sign(a)*2*Math.PI),this.ang[t]=a,this.W[t+"fa"].premultiply(gl().setFromAxisAngle(e,a*r))}mountShield(t,e=D(-.15,1,0)){let n=this.hand.l,s=this.L.larm,r=s.df,a=n.dor,o=s.l2,l=t.R,c=t.d,u=l<.24,f=n.ctr.clone().addScaledVector(r,o),d=u?f.dot(r):o*.8,p=Math.min(.95,(d-.06)/l),g=.074-(u?c-.012:c*(1-p*p)*.9),v=r.clone().multiplyScalar(d).addScaledVector(a,f.dot(a)*0+g),m=D().crossVectors(a,r);v.addScaledVector(m,f.dot(m)*.5);let x=(this.upL||D().crossVectors(r,a).multiplyScalar(-1)).clone();x.addScaledVector(a,-x.dot(a)).normalize(),this.shield.position.copy(v),this.shield.quaternion.setFromRotationMatrix(new zt().makeBasis(D().crossVectors(x,a),x,a)),this.arme&&this.arme.removeFromParent();let y=this.arme=new qe,M=new ze({color:"#2e1c12",roughness:.8}),w=new ze({color:"#6b675f",roughness:.45,metalness:.9}),S=h((_,A,P,I)=>{let U=new _s(new Ci(_),24,A,7),G=new Xt(U,P);y.add(G)},"tb"),b=n.ax.clone(),C=h(_=>{let A=_.clone().sub(v),P=A.dot(a),I=Math.hypot(A.dot(x),A.dot(D().crossVectors(x,a)))/l;return c*(1-Math.min(1,I*I))+.004-P},"back");for(let _ of[-1,1]){let A=f.clone().addScaledVector(b,_*.066),P=A.clone().addScaledVector(a,Math.max(.02,C(A)));S([A.clone().addScaledVector(b,-_*.02),A,A.clone().lerp(P,.5).addScaledVector(b,_*.012),P.clone().addScaledVector(b,_*.014)],.0062,w)}if(S([f.clone().addScaledVector(b,-.066),f,f.clone().addScaledVector(b,.066)],.0165,M),!u)for(let _ of[.36]){let A=r.clone().multiplyScalar(o*_),P=[];for(let I=0;I<=14;I++){let U=I/14*Math.PI,G=Math.cos(U),k=-Math.sin(U),F=A.clone().addScaledVector(m,G*.069).addScaledVector(a,k*.069);P.push(F)}for(let I of[0,14]){let U=P[I].clone();U.addScaledVector(a,Math.max(.015,C(U))),I?P.push(U):P.unshift(U)}for(let I of[-.012,0,.012])S(P.map(U=>U.clone().addScaledVector(r,I)),.0068,M)}this.b.lfa.add(y),y.traverse(_=>{_.isMesh&&(_.castShadow=!0)})}};function Xm(i,t=1.12){let e=i.attributes.position;for(let n=0;n<e.count;n++)if(e.getY(n)<.064){let s=e.getY(n),r=1+(t-1)*Math.min(1,(.064-s)/.02);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r)}return e.needsUpdate=!0,i}h(Xm,"fatGrip");var uM=xl({}),bs={lh:[.34,1.24,.24],n:[.75,.1,.65]},qm={lh:[.06,1.3,.58],n:[.3,.1,.95]},Ym={lh:[.44,.97,.12],n:[.85,-.3,.42]},pn=h((i,t)=>Td(i,uM,t),"P"),W=1,$n={stand:pn([[0,{root:[0,-.012,0],pel:[0,-4,0],spi:[0,0,0],che:[-2,-6,0],nec:[0,4,0],hea:[2,8,0],lf:[.15,.077,.07],rf:[-.17,.085,-.06],rt:[0,-26,0],lt:[0,12,0],rfp:[-.35,0,1],rh:[-.42,.93,.14],d:[-.26,-.6,.76],rp:[-.7,-.3,-.8],lh:[.44,.98,.12],n:[1,.08,.3],lp:[.8,-.2,-.8]},W],[1.9,{root:[.004,-.018,0],che:[0,-6,0]},W],[3.8,{root:[0,-.012,0],che:[-2,-6,0]},W]],{loop:1}),guard:pn([[0,{},W],[1.5,{root:[.008,-.104,.004],rh:[-.505,1.258,.105],lh:[.105,1.262,.452],che:[4,-9,0]},W],[3,{},W]].map(([i,t,e])=>[i,{...i===1.5?{}:{root:[0,-.095,0],rh:[-.5,1.27,.1],lh:[.1,1.27,.45],che:[3,-10,0]},...t},e]),{loop:1}),L:pn([[0,{}],[.11,{che:[2,-38,4],pel:[0,-34,0],rh:[-.5,1.44,-.1],d:[-.5,.62,-.6],...bs,root:[-.02,-.1,-.04]},W],[.185,{che:[5,-8,0],rh:[-.5,1.38,.22],d:[-.93,.22,.3],ed:[0,0,1],root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[7,14,-2],pel:[0,-8,0],rh:[-.14,1.3,.53],d:[-.15,.05,.99],ed:[1,0,0],root:[.02,-.14,.2],lf:[.17,.077,.47],nec:[0,8,0],hea:[3,-2,0]}],[.29,{che:[7,30,-4],pel:[0,0,0],rh:[.22,1.2,.42],d:[.9,-.16,.4],ed:[.4,0,-.9],hea:[3,-14,0],...qm}],[.38,{che:[6,36,-4],rh:[.32,1.14,.24],d:[.8,-.3,-.52],...qm},W],[.66,{},W]].map((i,t)=>t===6?[i[0],Zn(),W]:i),{hit:.235}),R:pn([[0,{}],[.11,{che:[4,30,-4],pel:[0,-4,0],nec:[0,4,0],hea:[3,-12,0],rh:[.26,1.4,.26],d:[.62,.52,-.58],...Ym,rp:[-.5,-.5,.5],root:[.02,-.1,-.02]},W],[.185,{che:[5,12,0],rh:[.14,1.36,.44],d:[.93,.2,.3],ed:[-.2,0,1],...Ym,root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[6,-14,3],pel:[0,-20,0],nec:[0,12,0],hea:[3,10,0],rh:[-.16,1.3,.54],d:[.1,.05,.99],ed:[-1,0,0],root:[-.02,-.14,.2],lf:[.17,.077,.47]}],[.29,{che:[5,-34,5],pel:[0,-30,0],hea:[3,26,0],rh:[-.5,1.24,.32],d:[-.92,-.1,.36],ed:[-.4,0,-.9]}],[.38,{che:[4,-42,6],rh:[-.6,1.2,.08],d:[-.78,-.22,-.58],rp:[-.7,-.8,-.3]},W],[.66,Zn(),W]],{hit:.235}),D:pn([[0,{}],[.13,{che:[-12,-22,0],pel:[0,-26,0],hea:[8,16,0],rc:[0,0,-22],rh:[-.24,1.82,0],d:[.12,.42,-.9],rp:[-1,.1,.4],...bs,root:[0,-.07,-.05]},W],[.2,{che:[2,-8,0],rh:[-.2,1.82,.28],d:[.06,.96,.28],ed:[0,0,1],root:[0,-.11,.1],lf:[.17,.13,.38]}],[.25,{che:[14,4,0],pel:[4,-12,0],rc:[0,0,-8],rh:[-.12,1.42,.56],d:[.03,.22,.97],ed:[0,-1,.2],root:[0,-.17,.21],lf:[.17,.077,.48]}],[.3,{che:[22,12,0],rh:[-.02,1.06,.48],d:[.05,-.55,.83],ed:[0,-.8,-.5]}],[.39,{che:[24,16,0],rh:[.06,.96,.36],d:[.14,-.82,.55],root:[0,-.21,.2]},W],[.7,Zn(),W]],{hit:.25}),U:pn([[0,{}],[.12,{che:[14,-34,8],pel:[2,-32,0],hea:[-4,22,0],rh:[-.42,1.02,-.06],d:[-.4,-.74,-.54],...bs,root:[-.03,-.2,-.02]},W],[.185,{che:[10,-16,4],rh:[-.34,1.02,.28],d:[-.28,-.7,.66],ed:[0,.2,1],root:[0,-.18,.1],lf:[.17,.12,.38]}],[.235,{che:[-2,4,0],pel:[0,-12,0],rh:[-.14,1.3,.55],d:[-.05,.1,.99],ed:[0,1,0],root:[0,-.11,.19],lf:[.17,.077,.47]}],[.29,{che:[-12,16,-4],rc:[0,0,-18],rh:[-.02,1.64,.44],d:[.14,.86,.48],ed:[0,.5,-.9],root:[0,-.07,.2]}],[.38,{che:[-15,20,-4],rh:[.02,1.76,.26],d:[.24,.93,-.26],rp:[-1,-.2,.3]},W],[.68,Zn(),W]],{hit:.235}),pL:pn([[0,{}],[.07,{che:[3,14,0],rh:[-.02,1.42,.46],d:[.42,.86,.28],ed:[1,0,.3],...bs,root:[.03,-.12,.04]},W],[.2,{rh:[.04,1.42,.44],root:[.04,-.12,0]},W],[.46,Zn(),W]],{hit:.07}),pR:pn([[0,{}],[.07,{che:[3,-30,0],rh:[-.42,1.42,.42],d:[-.34,.88,.3],ed:[-1,0,.3],...bs,root:[-.03,-.12,.04]},W],[.2,{rh:[-.46,1.41,.38],root:[-.04,-.12,0]},W],[.46,Zn(),W]],{hit:.07}),pU:pn([[0,{}],[.07,{che:[-8,-8,0],rc:[0,0,-16],rh:[-.32,1.74,.34],d:[.94,.2,.26],ed:[0,1,.2],rp:[-1,-.4,.1],...bs,root:[0,-.16,.02]},W],[.2,{rh:[-.3,1.64,.32],root:[0,-.21,-.01]},W],[.46,Zn(),W]],{hit:.07}),pD:pn([[0,{}],[.07,{che:[12,-12,0],rh:[-.36,1.16,.44],d:[.74,-.62,.28],ed:[0,-1,.2],...bs,root:[0,-.17,.04]},W],[.2,{rh:[-.34,1.22,.4],root:[0,-.15,0]},W],[.46,Zn(),W]],{hit:.07}),bounce:pn([[0,{}],[.06,{che:[-8,-30,4],hea:[-4,24,0],root:[0,-.08,-.14],rh:[-.58,1.4,-.04],d:[-.66,.74,-.1],...bs},W],[.17,{root:[-.02,-.13,-.19],rf:[-.24,.085,-.4],che:[4,-24,2]},W],[.46,Zn(),W]]),block:pn([[0,{}],[.1,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],nec:[2,10,0],hea:[6,12,0],rh:[-.46,1.22,-.02],d:[-.12,.62,.76]},W]],{hold:1}),blockHit:pn([[0,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0]}],[.06,{lh:[-.02,1.34,.34],n:[.1,.34,1],root:[0,-.22,-.17],che:[12,-8,0],hea:[12,12,0]},W],[.3,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],hea:[6,12,0]},W]]),dL:pn([[0,{}],[.07,{root:[.1,-.24,0],che:[10,-14,-10],lf:[.44,.2,.2],lh:[.12,1.22,.4]}],[.2,{root:[.64,-.27,-.06],che:[14,-20,-16],pel:[0,-30,0],lf:[.88,.077,.16],rf:[.2,.16,-.22],rh:[-.4,1.2,.14],d:[-.1,.55,.83]}],[.3,{root:[.8,-.22,-.06],che:[8,-14,-6],rf:[.5,.085,-.26]},W],[.4,{root:[.74,-.16,-.04],lf:[.7,.16,.22]}],[.54,{root:[.18,-.15,0],che:[5,-8,6],lf:[.22,.077,.26],rf:[.1,.15,-.24]}],[.66,Zn(),W]],{iv:[.02,.46]}),dR:pn([[0,{}],[.07,{root:[-.1,-.24,0],che:[10,-6,10],rf:[-.48,.2,-.16],lh:[.1,1.24,.42]}],[.2,{root:[-.64,-.27,-.06],che:[14,4,16],pel:[0,-16,0],rf:[-.92,.085,-.16],lf:[-.22,.16,.24],rh:[-.42,1.22,.1],d:[-.2,.55,.8]}],[.3,{root:[-.8,-.22,-.06],che:[8,0,6],lf:[-.52,.077,.22]},W],[.4,{root:[-.74,-.16,-.04],rf:[-.78,.16,-.2]}],[.54,{root:[-.18,-.15,0],che:[5,-10,-6],rf:[-.28,.085,-.24],lf:[-.06,.14,.26]}],[.66,Zn(),W]],{iv:[.02,.46]}),hurt:pn([[0,{}],[.07,{che:[-22,10,8],nec:[-8,14,0],hea:[-16,20,6],root:[.02,-.1,-.2],rh:[-.62,1.3,-.06],d:[-.62,.5,.5],lh:[.4,1.2,.28],n:[.8,.1,.5]},W],[.2,{root:[0,-.2,-.3],che:[16,-4,0],nec:[6,14,0],hea:[14,14,0],rf:[-.24,.085,-.46]}],[.52,Zn(),W]]),cast:pn([[0,{}],[.22,{che:[-4,10,0],pel:[0,-10,0],lh:[.28,1.16,.16],n:[1,0,.3],rh:[-.48,1.18,-.08],d:[-.3,.2,.92],root:[0,-.16,-.06]},W],[.4,{che:[4,-30,0],pel:[0,-26,0],nec:[0,20,0],hea:[3,24,0],lc:[0,-6,6],lh:[.1,1.5,.56],n:[.96,.2,.25],root:[0,-.12,.12],lf:[.16,.077,.36]},W],[.75,{lh:[.1,1.52,.57]},W],[1.05,Zn(),W]],{hit:.4}),kill:pn([[0,{}],[.3,{che:[-6,-40,0],pel:[0,-38,0],hea:[4,34,0],rh:[-.42,1.4,-.22],d:[.14,-.1,.98],ed:[0,-1,0],rp:[-.8,.2,-.6],...bs,root:[0,-.14,-.08]},W],[.5,{rh:[-.42,1.4,-.24],root:[0,-.14,-.09]},W],[.6,{che:[10,6,0],pel:[0,-6,0],hea:[3,0,0],rh:[-.1,1.26,.56],d:[.02,-.3,.95],root:[0,-.22,.34],lf:[.17,.077,.62],rf:[-.2,.12,-.14],rt:[18,-30,0]},W],[1.35,{che:[12,10,0],rh:[-.1,1.24,.6],root:[0,-.24,.38]},W],[1.55,{che:[4,-34,4],pel:[0,-30,0],hea:[3,28,0],rh:[-.56,1.28,.06],d:[-.62,.1,.78],root:[0,-.12,.1]}],[1.8,{che:[2,-44,4],rh:[-.66,1.16,-.06],d:[-.7,-.5,.5],rf:[-.22,.085,-.24],rt:[0,-52,0],lf:[.16,.077,.3]},W],[2.12,{che:[4,-54,2],pel:[0,-42,0],nec:[0,18,0],hea:[4,38,0],rh:[-.6,1.46,-.18],d:[-.6,.42,-.68],rp:[-.8,-.1,-.6],root:[0,-.13,-.04]},W],[2.5,{che:[4,-58,2],rh:[-.6,1.48,-.22],root:[0,-.15,-.06]},W],[2.6,{che:[6,-12,0],pel:[0,-22,0],hea:[4,10,0],rh:[-.46,1.38,.24],d:[-.91,.04,.4],ed:[0,0,1],root:[0,-.16,.26],lf:[.17,.12,.5]}],[2.66,{che:[7,14,0],pel:[0,-8,0],hea:[4,-4,0],rh:[-.12,1.35,.55],d:[-.1,0,.99],ed:[1,0,0],root:[0,-.18,.32],lf:[.17,.077,.58]}],[2.73,{che:[7,34,0],hea:[6,-16,0],rh:[.26,1.31,.4],d:[.9,-.06,.42],ed:[.4,0,-.9]}],[2.88,{che:[6,44,0],rh:[.38,1.24,.18],d:[.78,-.2,-.58]},W],[3.5,{che:[7,40,0],root:[0,-.15,.3]},W],[4.5,{ed:[0,0,0],che:[8,-12,0],pel:[0,-14,0],root:[0,-.05,0],lf:[.15,.077,.1],rf:[-.17,.085,-.1],rh:[-.44,.98,.1],d:[-.22,-.66,.72],lh:[.34,1.06,.14],n:[1,.1,.4],nec:[4,6,0],hea:[10,8,0],rp:[-.7,-.4,-.6]},W]],{hit:.6,cut:2.655,hold:1}),die:pn([[0,{}],[.1,{che:[-18,0,6],hea:[-18,8,0],root:[0,-.12,-.16],rh:[-.6,1.24,0],d:[-.6,.3,.7],lh:[.44,1.1,.2],n:[.9,.1,.3]},W],[.5,{root:[0,-.5,-.06],che:[18,-6,0],pel:[8,-12,0],hea:[24,0,0],lf:[.16,.077,.22],lfp:[.2,0,1],rf:[-.18,.12,-.5],rt:[60,-10,0],rfp:[-.1,-.6,1],rh:[-.46,.98,.16],d:[-.25,-.5,.82],lh:[.36,.96,.28]}],[.95,{root:[0,-.53,-.04],che:[26,-6,0],hea:[30,0,0]},W],[1.45,{root:[.04,-.8,.26],pel:[66,-10,0],che:[12,-4,0],spi:[6,0,0],nec:[-6,10,0],hea:[-4,30,0],lf:[.2,.09,-.4],lt:[70,10,0],lfp:[.5,-.4,.6],rf:[-.22,.09,-.62],rt:[75,-10,0],rh:[-.52,.8,.62],d:[-.5,-.02,.86],lh:[.46,.78,.5],n:[.2,1,.1]},W]],{hold:1}),salute:pn([[0,{}],[.6,{root:[0,-.02,0],pel:[0,-6,0],che:[-4,-6,0],nec:[0,4,0],hea:[-4,6,0],lf:[.15,.077,.08],rf:[-.17,.085,-.08],rh:[-.18,1.4,.34],d:[.04,1,.06],lh:[.34,1.1,.16],n:[1,.1,.4]},W],[1.5,{},W],[2.1,Zn(),W]])};function Zn(){return Object.fromEntries(Object.entries({root:[0,-.095,0],pel:[0,-24,0],spi:[4,-6,0],che:[3,-10,0],nec:[0,16,0],hea:[3,18,0],lc:[0,0,4],rc:[0,0,-6],lf:[.16,.077,.26],lfp:[.25,0,1],lt:[0,2,0],rf:[-.22,.085,-.24],rfp:[-.7,0,.8],rt:[0,-52,0],rh:[-.5,1.27,.1],rp:[-.8,-.6,-.4],d:[-.36,.58,.73],ed:[0,0,0],lh:[.1,1.27,.45],lp:[.8,-.6,0],n:[.18,.1,1]}))}h(Zn,"base");var Zm={two:1,root:[0,-.07,0],pel:[0,-20,0],spi:[6,-6,0],che:[8,-12,0],nec:[-4,18,0],hea:[4,16,0],lf:[.2,.077,.24],lfp:[.35,0,1],lt:[0,10,0],rf:[-.26,.085,-.24],rfp:[-.8,0,.7],rt:[0,-50,0],rh:[-.24,1.06,.32],rp:[-1,-.3,-.3],lp:[1,-.4,-.2],d:[-.34,-.52,.78],ed:[0,0,0]},fM=xl(Zm),ke=h((i,t)=>Td(i,fM,t),"Bc"),Ln=h(()=>({...Zm,two:1}),"rest"),Ad=h((i,t,e={})=>ke([[0,{}],[.09,{che:[-16,0,0],hea:[-8,16,0],root:[0,-.06,-.14],rh:i,d:t,rp:[-1,-.2,0],...e},W],[.34,{root:[0,-.1,-.1]},W]],{hold:1}),"rec");function dM(){let i=h((t,e)=>ke([[0,{}],[.13,t],[.2,t,W],[.27,{...t,...e},W],[.5,{...t},W],[.85,Ln(),W]],{hit:.2}),"w");return{gL:i({che:[4,10,-4],pel:[0,-6,0],hea:[4,-4,0],rh:[.16,1.06,.42],d:[.16,.97,.12],rp:[-.6,-.6,.5],root:[.03,-.12,.02]},{che:[-4,-6,4],rh:[.06,1.08,.3],d:[-.1,.98,-.06],root:[-.05,-.12,-.12]}),gR:i({che:[4,-28,4],pel:[0,-26,0],hea:[4,24,0],rh:[-.36,1.06,.38],d:[-.18,.97,.12],root:[-.03,-.12,.02]},{che:[-4,-12,-4],rh:[-.28,1.08,.28],d:[.1,.98,-.06],root:[.05,-.12,-.12]}),gD:i({che:[-6,-8,0],hea:[-6,10,0],rc:[0,0,-18],lc:[0,0,16],rh:[-.34,1.62,.38],d:[.96,.14,.22],rp:[-1,-.1,.2],lp:[1,0,.2],root:[0,-.1,.02]},{che:[8,-8,0],rh:[-.32,1.46,.32],d:[.94,.02,.3],root:[0,-.24,-.06]}),gU:i({che:[14,-14,0],hea:[-4,14,0],rh:[-.26,1.12,.42],d:[.56,-.78,.26],root:[0,-.16,.02]},{che:[0,-10,0],rh:[-.24,1.26,.34],d:[.62,-.66,.4],root:[0,-.08,-.12]})}}h(dM,"wards");function pM(){let i={},t=h(f=>[[.56,{che:[20,-14+f*14,f*-5],pel:[3,-18,0],nec:[2,10,0],hea:[12,10,f*-4],rc:[0,0,-6],lc:[0,0,4],spi:[6,-6,0],root:[f*.08,-.21,-.18],rh:[-.28,1.02,.32],d:[-.34,-.52,.78],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.85,{che:[15,-12+f*6,f*3],hea:[4,12,0],root:[f*.02,-.17,-.14]},W],[1.15,{che:[21,-16,f*-2],root:[f*.05,-.2,-.17],rh:[-.27,.99,.34]},W],[1.6,{che:[14,-12,0],hea:[2,14,0],root:[0,-.15,-.12]},W]],"off"),e={che:[-8,-50,16],pel:[-4,-38,6],nec:[-6,2,8],hea:[-10,-18,18],root:[-.11,-.09,-.15],rh:[-.48,1.14,.18],d:[-.9,-.04,.42]},n={che:[-8,36,-16],pel:[-4,8,-6],nec:[-6,6,-8],hea:[-10,34,-18],root:[.11,-.09,-.15],rh:[.12,1.16,.3],d:[.8,.06,.58],rp:[-.6,-.5,.5]},s={che:[40,-8,0],pel:[10,-16,0],spi:[12,-6,0],nec:[10,6,0],hea:[30,8,0],root:[0,-.28,-.06],rh:[-.2,.86,.4],d:[-.16,-.74,.64]},r={che:[-32,-6,5],pel:[-6,-16,0],spi:[-8,-4,0],nec:[-16,8,0],hea:[-30,8,6],root:[0,-.03,-.2],rh:[-.36,1.42,.12],d:[-.64,.74,.1],rp:[-1,-.2,0]},a=h((f,d,p,g)=>ke([[0,{}],[.065,f,W],[.17,{...f,...g}],[.27,p],...t(d)],{hold:1}),"hit");i.hL=a(e,-1,{rf:[-.42,.085,-.46],root:[-.17,-.18,-.22]},{rf:[-.36,.17,-.38],che:[4,-52,18],root:[-.16,-.14,-.21],hea:[6,-26,16]}),i.hR=a(n,1,{rf:[-.12,.085,-.5],root:[.17,-.18,-.22]},{rf:[-.18,.17,-.4],lf:[.3,.077,.2],che:[4,40,-18],root:[.16,-.14,-.21],hea:[6,38,-16]}),i.hD=a(s,0,{rf:[-.28,.085,-.4],root:[0,-.34,-.14]},{rf:[-.27,.13,-.32],che:[46,-8,2],root:[0,-.36,-.1]}),i.hU=a(r,0,{rf:[-.28,.085,-.54],root:[0,-.14,-.3]},{rf:[-.28,.18,-.44],che:[-26,-8,5],root:[0,-.07,-.29]}),i.stum=ke([[0,{}],[.07,{...r,che:[-36,14,-10],hea:[-34,20,-10],root:[.03,-.05,-.22],rh:[-.52,1.34,0],d:[-.92,.3,.1]},W],[.2,{rf:[-.32,.2,-.52],root:[.05,-.1,-.36],che:[-24,18,-12]}],[.3,{rf:[-.34,.085,-.68],root:[.05,-.18,-.46]}],[.42,{lf:[.28,.17,-.02],che:[8,6,-6],hea:[10,10,0],root:[.03,-.22,-.5]}],[.54,{lf:[.3,.077,-.14],root:[.02,-.26,-.5],che:[26,-6,0],pel:[4,-16,0],spi:[6,-6,0],nec:[4,8,0],hea:[16,8,0],rh:[-.34,.98,.26],d:[-.56,-.56,.6]}],[.9,{che:[18,-12,2],root:[0,-.2,-.46]},W],[1.25,{che:[25,-10,-2],root:[.02,-.24,-.48]},W],[1.7,{che:[16,-12,0],hea:[4,12,0],root:[0,-.17,-.44]},W]],{hold:1});let o=h((f,d,p,g={})=>ke([[0,{}],[.085,{che:[-20,p*26-8,p*-8],pel:[-4,p*10-16,0],hea:[-14,10-p*10,p*-8],root:[p*.04,-.06,-.18],rh:f,d,rp:[-1,-.2,0],...g},W],[.22,{rf:[-.3,.19,-.44],root:[p*.08,-.12,-.3],che:[-10,p*34-8,p*-10]}],[.33,{rf:[-.31,.085,-.56],root:[p*.08,-.2,-.34]}],[.6,{che:[22,-6+p*12,p*-4],pel:[3,-16,0],nec:[2,8,0],hea:[14,8,0],rc:[0,0,-6],lc:[0,0,4],root:[p*.05,-.24,-.28],rh:[-.3,1,.28],d:[-.44,-.58,.68],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.95,{che:[15,-12,p*3],root:[0,-.18,-.22],hea:[6,12,0]},W],[1.3,{che:[22,-10,p*-2],root:[p*.03,-.22,-.25]},W],[1.8,{che:[13,-12,0],hea:[2,14,0],root:[0,-.15,-.18]},W]],{hold:1}),"rl");i.reL=o([-.4,1.42,.1],[-.76,.62,-.18],-1),i.reR=o([.28,1.42,.16],[.76,.62,-.18],1,{rp:[-.6,-.5,.6]}),i.reD=o([-.08,1.76,.06],[.1,.72,-.68],0,{rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),i.reU=o([-.3,.98,.16],[-.58,-.62,.52],-.6,{che:[10,-30,8]}),i.over=ke([[0,{}],[.16,{che:[30,20,-8],pel:[6,4,0],hea:[14,-6,0],root:[.1,-.22,.1],rh:[.16,.94,.4],d:[.6,-.58,.55],rp:[-.8,-.4,.3]}],[.34,{rf:[-.06,.15,.16],root:[.14,-.28,.14],che:[36,26,-10]}],[.46,{rf:[0,.085,.3],root:[.12,-.3,.16]}],[.8,{che:[26,8,-4],pel:[4,-4,0],hea:[6,4,0],root:[.06,-.24,.08],rh:[-.04,.98,.36],d:[.18,-.66,.73]},W],[1.15,{rf:[-.18,.15,-.06],che:[20,-4,0],root:[.02,-.2,0]}],[1.3,{rf:[-.26,.085,-.22],root:[0,-.18,-.04]}],[1.9,{che:[13,-12,0],root:[0,-.14,-.04],rh:[-.22,1.04,.32],d:[-.24,-.5,.83]},W]],{hold:1});let l={root:[0,-.4,.1],che:[34,0,0],pel:[8,-6,0],hea:[-6,4,0],rh:[-.03,.92,.44],d:[0,-.62,.78],lf:[.22,.077,.4],rf:[-.28,.085,-.16]};i.stuck=ke([[0,l],[.3,{root:[-.02,-.3,-.02],che:[22,-8,4],hea:[6,8,0]},W],[.46,{root:[0,-.36,.06],che:[33,2,-2]}],[.72,{root:[.03,-.27,-.06],che:[18,8,-5],hea:[8,0,0]},W],[.88,{root:[0,-.35,.04],che:[32,0,2]}],[1.18,{root:[-.02,-.26,-.08],che:[14,-8,4],hea:[4,10,0]},W],[1.34,{root:[0,-.14,-.2],che:[-14,-14,0],hea:[-6,12,0],rh:[-.2,1.24,.26],d:[-.3,.3,.9],rf:[-.28,.085,-.36]},W],[1.8,Ln(),W]],{hold:1}),i.regain=ke([[0,{root:[0,-.19,-.16],che:[18,-12,0],hea:[8,12,0],rh:[-.28,1,.32],d:[-.34,-.52,.78],rf:[-.3,.085,-.42]}],[.16,{rf:[-.28,.14,-.32],root:[0,-.14,-.08],che:[4,-18,0],rh:[-.34,1.16,.28],d:[-.62,.3,.72]}],[.3,{rf:[-.26,.085,-.24],root:[0,-.1,.02],che:[2,-16,0],hea:[-4,16,0],rh:[-.26,1.14,.38],d:[-.1,.86,.5]},W],[.55,{},W],[.9,Ln(),W]]);let c={root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},u=h(f=>ke([[0,c],[.065,f,W],[.22,{...f,hea:c.hea,root:[f.root[0]*1.2,-.54,f.root[2]-.04]}],[.52,c,W],[1,{...c,che:[28,0,0],root:[0,-.52,-.1]},W],[1.5,c,W]],{hold:1}),"kn");return i.kL=u({...c,che:[4,-38,20],nec:[0,-6,10],hea:[-4,-34,20],root:[-.12,-.48,-.16]}),i.kR=u({...c,che:[4,36,-22],nec:[0,8,-10],hea:[-4,36,-20],root:[.12,-.48,-.16]}),i.kD=u({...c,che:[46,0,0],nec:[16,4,0],hea:[34,4,0],root:[0,-.6,-.06]}),i.kU=u({...c,che:[-22,4,4],nec:[-14,4,0],hea:[-32,4,6],root:[0,-.44,-.22],rh:[-.34,1.02,.3],d:[-.44,-.62,.64]}),i}h(pM,"reels");var wn={recR:Ad([.28,1.42,.2],[.72,.66,-.12],{che:[-14,28,-6],hea:[-6,-18,0],rp:[-.6,-.5,.6]}),recD:Ad([-.06,1.76,.1],[.1,.8,-.55],{che:[-22,-8,0],rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),recU:Ad([-.24,1.02,.22],[-.5,-.5,.7],{che:[14,-24,8],root:[0,-.2,-.16]}),guard:ke([[0,Ln(),W],[.3,{lf:[.29,.125,.28],root:[.03,-.08,.01],che:[9,-9,1]}],[.55,{lf:[.36,.077,.29],root:[.09,-.105,.02],rh:[-.2,1.09,.34],d:[-.26,-.4,.88]}],[.85,{rf:[-.16,.14,-.2],root:[.14,-.085,.02],che:[7,-7,2]}],[1.1,{rf:[-.09,.085,-.22],root:[.15,-.105,.02],rh:[-.18,1.13,.33],d:[-.3,-.28,.91]}],[1.6,{root:[.13,-.09,.03],che:[10,-10,0]},W],[1.95,{rf:[-.2,.14,-.21],root:[.08,-.08,.02]}],[2.2,{rf:[-.28,.085,-.24],root:[.03,-.105,.01],rh:[-.22,1.1,.33],d:[-.36,-.4,.84]}],[2.55,{lf:[.26,.13,.26],root:[-.01,-.085,0],che:[8,-13,-1]}],[2.8,{lf:[.2,.077,.24],root:[-.02,-.1,0],rh:[-.25,1.04,.32],d:[-.36,-.54,.76]}],[3.4,Ln(),W]],{loop:1}),...dM(),...pM(),L:ke([[0,{}],[.55,{che:[4,-44,5],pel:[0,-38,0],hea:[2,38,0],rh:[-.38,1.34,-.06],d:[-.52,.46,-.72],root:[-.04,-.1,-.1]},W],[.8,{che:[4,-48,5],rh:[-.39,1.36,-.09],root:[-.05,-.12,-.13]},W],[.91,{che:[7,-16,0],pel:[0,-24,0],hea:[3,18,0],rh:[-.36,1.28,.28],d:[-.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,10,-3],pel:[0,-6,0],hea:[3,0,0],rh:[-.06,1.22,.5],d:[-.12,0,.99],ed:[1,0,0],root:[.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,30,-5],pel:[0,8,0],hea:[3,-18,0],rh:[.26,1.18,.4],d:[.9,-.08,.42],ed:[.4,0,-.9],lp:[1,-.2,-.5]}],[1.18,{che:[8,40,-6],rh:[.36,1.16,.14],d:[.74,.02,-.67]},W],[1.7,Ln(),W]],{hit:.97,wind:.8}),R:ke([[0,{}],[.55,{che:[4,36,-5],pel:[0,14,0],hea:[2,-26,0],rh:[.26,1.36,.14],d:[.58,.46,-.67],rp:[-.6,-.5,.6],lp:[1,-.2,-.6],root:[.04,-.1,-.1]},W],[.8,{che:[4,40,-5],rh:[.28,1.38,.11],root:[.05,-.12,-.13]},W],[.91,{che:[7,12,0],pel:[0,4,0],hea:[3,-8,0],rh:[.26,1.28,.34],d:[.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,-12,3],pel:[0,-12,0],hea:[3,10,0],rh:[-.04,1.22,.5],d:[.12,0,.99],ed:[-1,0,0],root:[-.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,-32,5],pel:[0,-28,0],hea:[3,28,0],rh:[-.34,1.18,.34],d:[-.92,-.06,.38],ed:[-.4,0,-.9],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[1.18,{che:[8,-44,6],rh:[-.42,1.16,.06],d:[-.72,.02,-.69]},W],[1.7,Ln(),W]],{hit:.97,wind:.8}),D:ke([[0,{}],[.6,{che:[-14,-10,0],pel:[-4,-14,0],hea:[12,10,0],rc:[0,0,-20],lc:[0,0,20],rh:[-.08,1.8,.08],d:[.06,.36,-.93],rp:[-1,.1,.5],lp:[1,.1,.5],root:[0,-.04,-.1]},W],[.86,{che:[-17,-10,0],rh:[-.08,1.82,.05],root:[0,-.03,-.13]},W],[.95,{che:[4,-4,0],rh:[-.07,1.78,.32],d:[.02,.96,.28],ed:[0,0,1],root:[0,-.1,.1],lf:[.2,.14,.38]}],[1,{che:[16,2,0],pel:[6,-8,0],hea:[-2,6,0],rc:[0,0,-6],lc:[0,0,6],rh:[-.05,1.38,.52],d:[.01,.18,.98],ed:[0,-1,.2],root:[0,-.18,.22],lf:[.2,.077,.48]}],[1.05,{che:[28,4,0],rh:[-.03,.98,.46],d:[0,-.5,.87],ed:[0,-.8,-.5],root:[0,-.24,.24]}],[1.22,{che:[30,4,0],rh:[-.03,.92,.44],d:[0,-.6,.8],root:[0,-.27,.24]},W],[1.45,{},W],[1.95,Ln(),W]],{hit:1,wind:.86,slam:1.06}),U:ke([[0,{}],[.55,{che:[20,-38,10],pel:[4,-36,0],hea:[-8,30,0],rh:[-.34,.98,0],d:[-.5,-.52,-.69],root:[-.04,-.24,-.06]},W],[.8,{che:[22,-42,10],rh:[-.35,.96,-.04],root:[-.05,-.27,-.09]},W],[.91,{che:[12,-18,4],pel:[2,-24,0],rh:[-.28,1,.3],d:[-.4,-.62,.68],ed:[0,.2,1],root:[0,-.2,.12],lf:[.2,.14,.38]}],[.97,{che:[0,2,0],pel:[0,-10,0],hea:[2,8,0],rh:[-.06,1.26,.52],d:[-.05,.08,.99],ed:[0,1,0],root:[0,-.12,.21],lf:[.2,.077,.48]}],[1.03,{che:[-10,14,-4],rc:[0,0,-16],lc:[0,0,14],rh:[.04,1.62,.4],d:[.18,.86,.48],ed:[0,.5,-.9],root:[0,-.06,.22],rp:[-1,-.2,.3],lp:[1,-.2,.3]}],[1.18,{che:[-14,20,-4],rh:[.06,1.74,.18],d:[.26,.9,-.35]},W],[1.75,Ln(),W]],{hit:.97,wind:.8}),slam:ke([[0,{}],[.45,{root:[0,-.34,-.1],che:[20,-12,0],hea:[-10,12,0],rh:[-.22,1.1,.3],d:[-.3,.6,.74]},W],[.7,{root:[0,-.38,-.14],che:[24,-12,0]},W],[.88,{root:[0,.3,.1],che:[-16,-6,0],hea:[14,6,0],rc:[0,0,-22],lc:[0,0,22],rh:[-.06,1.8,.05],d:[.04,.4,-.91],rp:[-1,.1,.5],lp:[1,.1,.5],lf:[.18,.55,.14],lt:[30,6,0],rf:[-.22,.48,-.16],rt:[40,-30,0]}],[1.04,{root:[0,.36,.34],che:[-12,-4,0],rh:[-.06,1.82,.14],d:[.02,.8,-.6],lf:[.18,.5,.46]}],[1.14,{root:[0,-.16,.46],che:[18,0,0],hea:[-4,4,0],rh:[-.04,1.36,.5],d:[0,.12,.99],ed:[0,-1,.2],lf:[.22,.077,.74],lt:[0,8,0],rf:[-.28,.085,.1],rt:[0,-40,0]}],[1.19,{root:[0,-.42,.5],che:[36,0,0],rh:[-.03,.94,.46],d:[0,-.52,.85]}],[1.6,{root:[0,-.4,.48],che:[34,0,0]},W],[2.3,Ln(),W]],{hit:1.15,wind:.7,slam:1.19,red:1}),spin:ke([[0,{}],[.5,{che:[10,-46,6],pel:[0,-44,0],hea:[2,44,0],rh:[-.4,1.14,-.06],d:[-.72,.1,-.68],root:[-.04,-.22,-.08]},W],[.78,{che:[10,-50,6],rh:[-.41,1.14,-.09]},W],[.9,{tw:60,che:[10,-20,0],pel:[0,-20,0],hea:[2,16,0],rh:[-.36,1.2,.26],d:[-.94,.04,.32],ed:[0,0,1],root:[0,-.16,.06]}],[1.06,{tw:220,rh:[-.34,1.22,.28],d:[-.94,.02,.34],root:[0,-.14,.18],lf:[.24,.12,.1],rf:[-.26,.1,-.06]}],[1.18,{tw:350,che:[10,4,0],pel:[0,-6,0],rh:[-.08,1.22,.5],d:[-.14,0,.99],ed:[1,0,0],root:[0,-.16,.26],lf:[.22,.077,.46],rf:[-.28,.085,-.18]}],[1.25,{tw:360,che:[10,30,-5],rh:[.26,1.18,.38],d:[.9,-.08,.42],hea:[3,-18,0]}],[1.45,{tw:360,che:[10,40,-6],rh:[.36,1.14,.12],d:[.74,0,-.67]},W],[2.1,{...Ln(),tw:360},W]],{hit:1.18,wind:.78,red:1}),kick:ke([[0,{}],[.35,{root:[.1,-.1,-.06],che:[-4,14,0],pel:[0,10,0],rf:[-.12,.5,0],rt:[30,-10,0],rfp:[-.2,.2,1],rh:[-.1,1.3,.28],d:[.5,.8,.3]},W],[.52,{root:[.11,-.1,-.1],rf:[-.1,.62,.02]},W],[.62,{root:[.1,-.08,.26],che:[-16,-6,0],pel:[-10,-10,0],rf:[-.06,1,.98],rt:[-30,0,0]},W],[.74,{},W],[.98,{root:[.04,-.14,.1],rf:[-.22,.1,.16],rt:[0,-20,0],che:[8,-12,0],pel:[0,-16,0]}],[1.45,Ln(),W]],{hit:.61,wind:.52,red:1}),parried:ke([[0,{}],[.09,{che:[-16,-26,6],hea:[-8,24,0],root:[-.03,-.06,-.14],rh:[-.36,1.4,.16],d:[-.7,.66,-.1],rp:[-1,-.2,0]},W],[.34,{che:[4,-22,2],root:[-.02,-.1,-.1],rh:[-.36,1.28,.14],d:[-.66,.5,.3]},W]],{hold:1}),open:ke([[0,{}],[.28,{root:[0,-.2,-.1],che:[26,-6,0],pel:[4,-16,0],nec:[8,8,0],hea:[16,8,0],rh:[-.16,.96,.4],d:[-.12,-.62,.77]},W],[1,{root:[0,-.23,-.1],che:[29,-5,2]},W],[1.8,{root:[0,-.2,-.1],che:[26,-6,0]},W]],{hold:1}),broken:ke([[0,{}],[.1,{che:[-26,8,6],hea:[-22,0,8],root:[.02,-.1,-.22],rh:[-.5,1.3,.04],d:[-.8,.1,.55]},W],[.5,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},W],[1.3,{root:[0,-.52,-.1],che:[28,0,-1]},W],[2.1,{root:[0,-.5,-.1],che:[24,0,-3]},W]],{hold:1}),rise:ke([[0,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],hea:[18,4,0],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]}],[.55,Ln(),W]]),roar:ke([[0,{}],[.45,{root:[0,-.22,-.04],che:[30,-6,0],hea:[20,6,0],rh:[-.16,1.06,.36],d:[-.1,-.5,.86]},W],[.8,{two:1,root:[0,-.02,.04],che:[-26,0,0],spi:[-8,0,0],nec:[-12,4,0],hea:[-22,4,0],rh:[-.44,1.36,.2],d:[-.62,.76,.18],rp:[-1,-.2,-.2]},W],[1.9,{che:[-30,4,0],hea:[-26,0,0]},W],[2.4,Ln(),W]],{hit:.8}),lunge:ke([[0,{}],[.45,{two:0,che:[6,-50,4],pel:[2,-44,0],hea:[2,44,0],rh:[-.46,1.22,-.16],d:[.1,.02,.99],ed:[0,-1,0],rp:[-.9,-.1,-.5],root:[-.02,-.22,-.16],rf:[-.28,.085,-.36]},W],[.72,{che:[6,-54,4],rh:[-.47,1.24,-.2],root:[-.02,-.25,-.2]},W],[.8,{root:[0,-.2,.16],lf:[.2,.17,.5],che:[8,-26,0],pel:[2,-24,0],rh:[-.34,1.26,.2]}],[.87,{che:[14,20,0],pel:[4,2,0],hea:[2,-16,0],rh:[-.08,1.3,.66],d:[.04,.04,.99],root:[.02,-.26,.42],lf:[.2,.077,.7],rf:[-.26,.1,-.1],rt:[24,-40,0]}],[1.1,{che:[16,24,0],root:[.02,-.28,.44]},W],[1.65,{...Ln(),two:0},W]],{hit:.87,wind:.72,red:1}),maim:ke([[0,{two:0}],[.08,{two:0,che:[-22,42,-16],pel:[-4,10,-6],hea:[-22,34,-16],root:[.07,-.08,-.2],rh:[-.52,1.22,.08],d:[-.82,.12,.55],lh:[.66,1.4,-.14],lp:[.8,-.3,-.4]},W],[.24,{rf:[-.31,.19,-.44],root:[.06,-.15,-.32],che:[4,30,-10]}],[.36,{rf:[-.32,.085,-.56],root:[.03,-.26,-.34]}],[.72,{che:[34,14,-4],pel:[4,-6,0],spi:[8,0,0],hea:[18,34,-8],nec:[6,12,0],root:[0,-.32,-.26],rh:[-.46,.92,.1],d:[-.44,-.8,.4],lh:[.36,1.06,.4],lp:[.9,-.2,-.3]},W],[1.25,{che:[29,18,-6],hea:[14,40,-8],lh:[.37,1.14,.4],root:[0,-.29,-.24]},W],[1.55,{che:[26,2,-2],hea:[-6,10,0],root:[0,-.26,-.18]}],[1.85,{che:[-26,2,0],spi:[-8,0,0],pel:[0,-14,0],nec:[-10,4,0],hea:[-24,4,0],root:[0,-.06,.06],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12],rp:[-1,-.2,-.2],lh:[.62,1.04,-.2]},W],[2.7,{che:[-29,5,0],hea:[-27,0,0]},W],[3.15,{...Ln(),two:0},W]],{hit:1.88,own:1}),bare:ke([[0,{two:0}],[.07,{two:0,che:[-20,-34,12],nec:[-10,-20,12],hea:[-24,-46,22],pel:[-4,-26,0],root:[-.08,-.07,-.2],rh:[-.5,1.3,.06],d:[-.8,.4,.3]},W],[.24,{rf:[-.34,.19,-.46],root:[-.1,-.16,-.32],che:[4,-44,12]}],[.36,{rf:[-.36,.085,-.56],root:[-.08,-.26,-.34]}],[.75,{che:[30,-40,8],spi:[8,-6,0],nec:[8,-12,4],hea:[18,-34,8],root:[-.05,-.3,-.28],rh:[-.44,.94,.12],d:[-.46,-.78,.42]},W],[1.15,{che:[27,-38,7],hea:[16,-30,8]},W],[1.7,{che:[20,-6,2],nec:[-2,16,0],hea:[-13,30,4],root:[0,-.22,-.2],pel:[0,-14,0]},W],[2.35,{che:[18,-5,1],hea:[-15,31,7],nec:[-3,17,1]},W],[2.65,{che:[-24,0,0],spi:[-8,0,0],nec:[-8,4,0],hea:[-18,6,0],root:[0,-.06,.04],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12]},W],[3.3,{che:[-27,3,0],hea:[-20,2,0]},W],[3.7,{...Ln(),two:0},W]],{hit:2.66}),kneel:ke([[0,{}],[.12,{che:[-22,6,6],hea:[-20,0,6],root:[.02,-.12,-.18]},W],[.6,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]},W],[1.4,{che:[26,0,2],root:[0,-.54,-.04]},W],[2.2,{che:[20,0,0],root:[0,-.52,-.04]},W]],{hold:1}),impaled:ke([[0,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]}],[.07,{che:[-20,0,0],nec:[-12,0,0],hea:[-26,0,0],root:[0,-.46,-.14],rh:[-.36,1,.3],d:[-.55,-.6,.58]},W],[.75,{che:[-13,0,0],hea:[-6,0,0],root:[0,-.5,-.12]},W],[1.15,{che:[16,0,3],hea:[20,0,0],root:[0,-.54,-.05]},W],[1.75,{che:[2,0,0],nec:[-6,0,0],hea:[-12,4,0],root:[0,-.51,-.08]},W],[2.6,{che:[5,0,0],hea:[-9,4,0]},W]],{hold:1}),topple:ke([[0,{root:[0,-.51,-.08],pel:[4,-6,0],che:[4,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.36,1,.3],d:[-.55,-.6,.58]}],[.1,{che:[-6,8,-6],root:[.02,-.5,-.1]},W],[.55,{che:[3,2,3],root:[0,-.53,-.07]},W],[1,{root:[.04,-.6,.04],che:[24,0,0]}],[1.5,{root:[.06,-.84,.4],pel:[74,-6,0],che:[10,0,0],spi:[4,0,0],nec:[-4,10,0],hea:[-4,34,0],lf:[.26,.09,-.42],lt:[75,10,0],lfp:[.6,-.4,.6],rf:[-.26,.09,-.6],rt:[78,-10,0],rh:[-.34,.72,.72],d:[-.3,-.02,.95]},W]],{hold:1})};function mM(i={}){let t=i.T??1,e=i.L??.66,n=i.B??.6,s=i.lift??.085,r=32,a=Math.PI*2,o=h(p=>p*p*(3-2*p),"ss"),l=h((p,g,v)=>Math.max(g,Math.min(v,p)),"cl"),c=h(p=>{p=(p%1+1)%1;let g=e*.47,v=-e*.53;if(p<n){let y=p/n,M=g+(v-g)*y,w=o(l((y-.72)/.28,0,1)),S=1-o(l(y/.16,0,1));return[M,.077+w*.05,-11*S+30*w]}let m=(p-n)/(1-n),x=o(o(m)*.75+m*.25);return[v+(g-v)*x,.077+.05*(1-o(l(m/.3,0,1)))+s*Math.sin(Math.PI*Math.min(1,m*1.1))**1.4,30*(1-o(l(m/.45,0,1)))-12*o(l((m-.55)/.45,0,1))]},"foot"),u=h(p=>{let g=p/t,[v,m,x]=c(g),[y,M,w]=c(g+.5),S=n/2,b=Math.cos(a*2*(g-S)),C=Math.cos(a*(g-S)),_=Math.sin(a*g+.4);return{root:[.022*C,-.058+.024*b,.012*b],pel:[2+1.5*b,-7*_,-3*C],spi:[3,3*_,1.2*C],che:[2,6*_-2,1.5*C],nec:[0,-1.5*_,0],hea:[1-1.2*b,1.5*_+2,-1.5*C],lf:[.115,m,v],lfp:[.18,0,1],lt:[x,7,0],rf:[-.125,M,y],rfp:[-.18,0,1],rt:[w,-9,0],rh:[-.4,.93+.012*b,.12+.1*_],rp:[-.7,-.35,-.7],d:[-.24,-.62,.74+.14*_],lh:[.41,.99+.01*b,.12-.05*_],lp:[.8,-.25,-.75],n:[1,.1,.28]}},"pose"),f=h(p=>xl(u(p)),"at"),d=[];for(let p=0;p<=r;p++){let g=p/r*t,v=f(g),m=f(g-.001),x=f(g+.001),y=new Float32Array(v.length);for(let M=0;M<v.length;M++)y[M]=(x[M]-m[M])/.002;d.push({t:g,p:v,m:y})}return{K:d,len:t,loop:1,speed:e/(n*t)}}h(mM,"gait");$n.walk=mM();function _l(i,t={}){let e=i.len,n=Math.max(24,Math.ceil(e*60)),s={yaw:7,chest:5,dip:.045,lean:.05,pitch:7,step:.09,...t},r=new Float32Array(Je),a=new Float32Array(Je),o=1/60,l=[];for(let g=0;g<=n;g++){let v=g/n*e;$i(i,Math.max(0,v-o),r),$i(i,Math.min(e,v+o),a);let m=(a[ye.rh]-r[ye.rh])/(2*o),x=(a[ye.rh+1]-r[ye.rh+1])/(2*o),y=(a[ye.rh+2]-r[ye.rh+2])/(2*o);l.push({vx:m,v:Math.hypot(m,x,y)})}let c=l.map((g,v)=>{let m=0,x=0,y=0;for(let M=-4;M<=4;M++){let w=l[Math.min(n,Math.max(0,v+M))],S=Math.exp(-(M*M)/8);m+=w.vx*S,x+=w.v*S,y+=S}return{vx:m/y,v:x/y}}),u=h((g,v,m)=>Math.max(v,Math.min(m,g)),"cl"),f=h(g=>g<=0?0:g>=1?1:g*g*(3-2*g),"sm1"),d=h(g=>{let v=g/n*e,m=new Float32Array(Je);$i(i,v,m);let x=i.hit??e*.4,y=v<x+.1?1:Math.max(.3,1-(v-x-.1)/.18),M=Math.min(1,v/.06,(e-v)/.12)*y,{vx:w,v:S}=c[g],b=Math.min(1,S/4.5)*M;if(s.step){let C=e-.12,_=v<x?f(v/x):v<x+.12?1:1-f((v-x-.12)/Math.max(.05,C-x-.12)),A=v<x?v/x:v>x+.12&&v<C?(v-x-.12)/(C-x-.12):-1;m[ye.lf+2]+=s.step*_,A>=0&&(m[ye.lf+1]+=.035*Math.sin(Math.PI*A)),m[ye.root+2]+=s.step*.45*_}return m[ye.pel+1]+=u(w*s.yaw,-24,24)*M,m[ye.che+1]+=u(w*s.chest,-18,18)*M,m[ye.spi+1]+=u(w*s.chest*.5,-10,10)*M,m[ye.root+1]-=s.dip*b,m[ye.root+2]+=s.lean*b,m[ye.che]+=s.pitch*b,m[ye.spi]+=s.pitch*.5*b,{t:v,p:m}},"at"),p=[];for(let g=0;g<=n;g++)p.push(d(g));for(let g=0;g<=n;g++){let v=new Float32Array(Je),m=p[Math.max(0,g-1)],x=p[Math.min(n,g+1)],y=x.t-m.t||1;for(let M=0;M<Je;M++)v[M]=(x.p[M]-m.p[M])/y;p[g].m=v}return{...i,K:p,len:e}}h(_l,"weight");for(let i of["L","R","U","D"])$n[i]=_l($n[i]);for(let i of["L","R","U","D"])wn[i]&&(wn[i]=_l(wn[i]));wn.slam=_l(wn.slam,{step:0,yaw:4,chest:4,dip:.07,pitch:10});wn.lunge=_l(wn.lunge,{step:0,yaw:3,chest:3,dip:.04,lean:.08,pitch:6});for(let i of["pL","pR","pU","pD"])$n[i]&&($n[i]=_l($n[i],{step:.04,dip:.03,yaw:5,chest:4}));function gM(i,t={}){let e=i.len,n=Math.max(24,Math.ceil(e*60)),s=e/n,r=t.thr??.03,a=t.dur??.17,o=t.lift??.05,l=[];for(let f=0;f<=n;f++){let d=new Float32Array(Je);$i(i,f*s,d),l.push(d)}let c=Math.max(2,Math.round(a/s));for(let f of["lf","rf"]){let d=ye[f],p=l[0][d+1]+.02,g=l[0][d],v=l[0][d+2],m=null;for(let x=0;x<=n;x++){let y=l[x],M=y[d+1]>p+.012;if(m){let b=(x-m.i0)/m.n,C=b*b*(3-2*b),_=m.i0+m.n;y[d]=m.x+(l[_][d]-m.x)*C,y[d+2]=m.z+(l[_][d+2]-m.z)*C,y[d+1]=Math.max(y[d+1],p-.02+m.h*Math.sin(Math.PI*b)),(b>=1||x===n)&&(g=l[_][d],v=l[_][d+2],m=null);continue}if(M){g=y[d],v=y[d+2];continue}let w=Math.hypot(y[d]-g,y[d+2]-v),S=x>=n-c&&Math.hypot(l[n][d]-g,l[n][d+2]-v)>.008;if(w>r||S){let b=Math.min(c,n-x);if(b<2){y[d]=g,y[d+2]=v;continue}let C=Math.min(n,x+b),_=Math.hypot(l[C][d]-g,l[C][d+2]-v);m={i0:x,n:b,x:g,z:v,h:Math.min(o,.015+_*.35)},x--;continue}y[d]=g,y[d+2]=v}}let u=l.map((f,d)=>({t:d*s,p:f}));for(let f=0;f<=n;f++){let d=new Float32Array(Je),p=u[Math.max(0,f-1)],g=u[Math.min(n,f+1)],v=g.t-p.t||1;for(let m=0;m<Je;m++)d[m]=(g.p[m]-p.p[m])/v;u[f].m=d}return{...i,K:u,len:e}}h(gM,"plant");for(let i of[$n,wn])for(let t in i)t!=="walk"&&i[t]&&i[t].K&&(i[t]=gM(i[t]));var fu=class extends Ho{static{h(this,"HDRLoader")}constructor(t){super(t),this.type=tn}parse(t){let a=h(function(_,A){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},"rgbe_error"),o=1,l=2,c=4,u=`
`,f=h(function(_,A,P){A=A||1024;let U=_.pos,G=-1,k=0,F="",z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(U,U+128)));for(;0>(G=z.indexOf(u))&&k<A&&U<_.byteLength;)F+=z,k+=z.length,U+=128,z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(U,U+128)));return-1<G?(P!==!1&&(_.pos+=k+G+1),F+z.slice(0,G)):!1},"fgets"),d=h(function(_){let A=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,G=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,k={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},F,z;for((_.pos>=_.byteLength||!(F=f(_)))&&a(1,"no header found"),(z=F.match(A))||a(3,"bad initial token"),k.valid|=o,k.programtype=z[1],k.string+=F+`
`;F=f(_),F!==!1;){if(k.string+=F+`
`,F.charAt(0)==="#"){k.comments+=F+`
`;continue}if((z=F.match(P))&&(k.gamma=parseFloat(z[1])),(z=F.match(I))&&(k.exposure=parseFloat(z[1])),(z=F.match(U))&&(k.valid|=l,k.format=z[1]),(z=F.match(G))&&(k.valid|=c,k.height=parseInt(z[1],10),k.width=parseInt(z[2],10)),k.valid&l&&k.valid&c)break}return k.valid&l||a(3,"missing format specifier"),k.valid&c||a(3,"missing image size specifier"),k},"RGBE_ReadHeader"),p=h(function(_,A,P){let I=A;if(I<8||I>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);I!==(_[2]<<8|_[3])&&a(3,"wrong scanline width");let U=new Uint8Array(4*A*P);U.length||a(4,"unable to allocate buffer space");let G=0,k=0,F=4*I,z=new Uint8Array(4),H=new Uint8Array(F),rt=P;for(;rt>0&&k<_.byteLength;){k+4>_.byteLength&&a(1),z[0]=_[k++],z[1]=_[k++],z[2]=_[k++],z[3]=_[k++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=I)&&a(3,"bad rgbe scanline format");let ct=0,dt;for(;ct<F&&k<_.byteLength;){dt=_[k++];let Lt=dt>128;if(Lt&&(dt-=128),(dt===0||ct+dt>F)&&a(3,"bad scanline data"),Lt){let Jt=_[k++];for(let be=0;be<dt;be++)H[ct++]=Jt}else H.set(_.subarray(k,k+dt),ct),ct+=dt,k+=dt}let Pt=I;for(let Lt=0;Lt<Pt;Lt++){let Jt=0;U[G]=H[Lt+Jt],Jt+=I,U[G+1]=H[Lt+Jt],Jt+=I,U[G+2]=H[Lt+Jt],Jt+=I,U[G+3]=H[Lt+Jt],G+=4}rt--}return U},"RGBE_ReadPixels_RLE"),g=h(function(_,A,P,I){let U=_[A+3],G=Math.pow(2,U-128)/255;P[I+0]=_[A+0]*G,P[I+1]=_[A+1]*G,P[I+2]=_[A+2]*G,P[I+3]=1},"RGBEByteToRGBFloat"),v=h(function(_,A,P,I){let U=_[A+3],G=Math.pow(2,U-128)/255;P[I+0]=Hs.toHalfFloat(Math.min(_[A+0]*G,65504)),P[I+1]=Hs.toHalfFloat(Math.min(_[A+1]*G,65504)),P[I+2]=Hs.toHalfFloat(Math.min(_[A+2]*G,65504)),P[I+3]=Hs.toHalfFloat(1)},"RGBEByteToRGBHalf"),m=new Uint8Array(t);m.pos=0;let x=d(m),y=x.width,M=x.height,w=p(m.subarray(m.pos),y,M),S,b,C;switch(this.type){case In:C=w.length/4;let _=new Float32Array(C*4);for(let P=0;P<C;P++)g(w,P*4,_,P*4);S=_,b=In;break;case tn:C=w.length/4;let A=new Uint16Array(C*4);for(let P=0;P<C;P++)v(w,P*4,A,P*4);S=A,b=tn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:M,data:S,header:x.string,gamma:x.gamma,exposure:x.exposure,type:b}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(a,o){switch(a.type){case In:case tn:a.colorSpace=Sr,a.minFilter=He,a.magFilter=He,a.generateMipmaps=!1,a.flipY=!0;break}e&&e(a,o)}return h(r,"onLoadCallback"),super.load(t,r,n,s)}};function $m(i,t){let e=new wr;e.background=new it("#1b2123");let n=h((s,r,a,o,l,c,u)=>{let f=new Xt(new dn(s,r),new Qe({color:new it(c).multiplyScalar(u),side:De}));f.position.set(a,o,l),f.lookAt(0,0,0),e.add(f)},"P");n(5,7,5,4,-6,"#ffe6cc",5),n(3,9,-7,3,-2,"#cfe2e8",3.4),n(8,9,0,2,9,"#b4c8cc",3.4),n(1.4,8,8,1,2,"#d8e6ea",4),n(1.4,8,-8,1,3,"#ffb070",3),n(12,12,0,-6,0,"#1c1712",1),n(9,3,0,9,0,"#7f8f94",1.6);for(let s=0;s<7;s++)n(.8,9,Math.sin(s*.9+.4)*8,1,Math.cos(s*.9+.4)*8,"#05070a",.1);t.environment=new Fr(i).fromScene(e,.025).texture,t.environmentIntensity=.95}h($m,"env");async function Jm(i,t,e="d/refl.hdr",n=.75){let s=await new fu().loadAsync(e);s.mapping=Aa;let r=new Fr(i);t.environment=r.fromEquirectangular(s).texture,t.environmentIntensity=n,t.environmentRotation=new Hn(0,2.2,0),s.dispose(),r.dispose()}h(Jm,"envScan");var Me=Math.PI,pe=Me/2,Ss=h((i,t,e,n,s,r=1)=>i.box(t,.3,e,n,-.3,s,0,r),"slab");function rr(i,t,e,n=1.7,s=2.8,r={}){let a=e-t,o=(t+e)/2;for(let u of[-1,1])i.box(.55,s,a,u*(n+.27),0,o);let l=new fn(n+.25,n+.25,a,18,1,!0,pe,Me).rotateX(pe).translate(0,s,o);i.add(l,5,{ao:.7});let c=new fn(n+.8,n+.8,a,18,1,!0,pe,Me).rotateX(pe).translate(0,s,o);i.add(c,5,{ao:.7}),r.floor!==0&&Ss(i,n*2+1.1,a,0,o);for(let u=t+.4;u<e;u+=r.rib??2.4)i.arch(n-.05,.22,.32,0,s,u,0)}h(rr,"vault");var du={build(i){i.box(40,.3,54,0,-.3,3,0,6),i.box(3.4,.06,30,0,-.04,1,0,1),i.wall(32,7.4,2.2,0,17.1,0,[[0,3.4,3]]),i.merlons(31,7.4,16.25),i.merlons(31,7.4,17.95);for(let e of[-1,1]){i.box(4.4,12,4.8,e*4.3,0,16.6),i.merlons(4.6,12,14.4,e*4.3),i.merlons(4.6,12,18.8,e*4.3);for(let n of[4.2,7.6,10.2])i.box(.16,.7,.05,e*4.3,n,14.18,0,7);i.box(4.8,.35,5.2,e*4.3,0,16.6),i.banner(e*4.3,8.8,14.1,Me,1.4,3.6,{bg:"#2a1412",fg:"#9a7a40",e:e>0?"lion":"star"}),i.brazier(e*2.7,14.6,1.15,16);for(let n of[18.4,21.4])i.torch(e*1.6,2.2,n,e>0?-pe:pe,7)}for(let e=-1.5;e<=1.51;e+=.3)i.box(.06,1.5,.06,e,3.35,15.85,0,0,{edge:.4});for(let e of[3.55,4.1])i.box(3.2,.07,.07,0,e,15.85,0,0);rr(i,16.2,23.2,1.55,3,{floor:0}),i.box(3.6,.06,7,0,-.04,19.7,0,1);for(let e of[-1,1])i.wall(24,4.6,.9,e*11.5,4,pe,[],5,i.broken(24,4.6,12,2.4)),i.wall(9,2.8,.9,e*8.5,-17,0,[],5,i.broken(9,2.8,7,1.8)),i.box(1.2,i.R(2.6,4.2),1.2,e*3.6,0,-17);i.cyl(2.3,2.1,5.2,-9.2,0,3.2,14),i.rubble(26,-8.4,3.6,2.6,2.8,.15,.55),i.rubble(18,0,6,7,8,.06,.2);for(let e=0;e<22;e++){let n=(e%3?1:-1)*i.R(2.6,10),s=e%3?i.R(-14,11):i.R(-14,-4),r=i.R(-.25,.25);i.r()<.5?i.box(.55,i.R(.55,.95),.16,n,-.05,s,r,5):(i.box(.13,1.15,.13,n,-.05,s,r,5),i.box(.62,.13,.13,n,.72,s,r,5)),i.box(.6,.08,1.4,n,-.02,s-.8,r,6)}return i.tree(6.4,1.2,5.4),i.tree(-5.6,10.5,4.4),i.tree(-7.8,-5.5,3.8),i.tree(4.8,-11,5.2),i.tree(-3.4,-14,4.2),i.rubble(16,0,-16,9,1.5,.12,.5),i.box(1.4,.5,2.2,-3.8,0,3.6,.4,2),i.add(new fn(.5,.5,.1,14).rotateZ(pe).translate(-4.7,.5,3.2),2),i.mist(0,.8,4,16,3.5,Me,"#7d8f9c",.22),i.mist(2,1.3,10,14,4,Me,"#7d8f9c",.2),i.mist(-2,.6,-3,16,3,Me,"#7d8f9c",.2),i.backdrop(0,9,-46,140,34,0,"#1a2430","hills"),i.backdrop(-30,7,-38,80,22,.5,"#202c38","hills"),i.mist(0,.7,-10,22,3,Me,"#7d8f9c",.24),i.backdrop(0,15,48,90,34,Me,"#141c24","spires"),{name:"The Outer Yard",c:["#2c2a28","#4d4a44","#3c2c1e","#d6caa8","#3a3836","#55524c","#3a3128","#ffb060"],rect:[-12,12,-17,23.2],amb:{fog:"#273440",den:.032,key:"#a9bdd6",ki:2.4,rimA:"#9fc0dc",rai:2.2,rimB:"#ff9a50",rbi:1.4,hs:"#6a8094",hg:"#262220",hi:.8,exp:1.22,zen:"#05080e",cc:"#2c3844",moon:1,dust:"#a8bccc"},path:[[0,0],[0,3],[.3,8],[0,13],[0,16.2],[0,20],[0,23.2]],exit:[0,23.2,0]}}},xM={fight:1,build(i){for(let a of[-1,1])for(let o=-2;o<=3;o++){let l=o*3.4+1.2+12,c=a*3.5;a>0&&o===2?(i.box(.95,1.5,.95,c,0,l),i.box(.9,.9,.9,c-.5,0,l-1.1,.5),i.box(.6,.5,.7,c-1.1,0,l-.3,1.1)):(i.box(.95,3.7,.95,c,0,l),i.box(1.2,.25,1.2,c,3.55,l)),i.box(1.3,.36,1.3,c,0,l),i.box(.6,9,2.6,a*5.8,0,l+1.7)}for(let a=-2;a<=3;a++)a!==2&&i.arch(3.05,.9,.8,0,3.8,a*3.4+1.2+12);i.wall(13,9.5,1,0,4.6,0,[[0,3,2.6]]),rr(i,0,4.1,1.5,2.6);for(let a of[-1,1])i.box(.6,9,2.2,a*5.8,0,5.8);i.wall(18,12,1,0,25.9,0,[[0,3.8,3.2]]),rr(i,26.4,29.4,1.7,3.1);for(let a of[6.4,13.1,19.8]){let o=a!==13.1&&i.r()<.5;i.limb(D(-6,9,a),o?D(1.5,7.6,a+.4):D(6,9,a),.16,.15,2)}i.limb(D(6,9,19.2),D(2.2,.15,17.8),.15,.14,2);let e=5.9,n=13.1;i.add(new Js(1.05,.05,6,28).rotateX(pe).translate(0,e,n),0,{edge:.5});for(let a=0;a<3;a++){let o=a/3*Me*2;i.chain(D(Math.cos(o)*1.05,e,n+Math.sin(o)*1.05),D(0,9,n),.05,.02,0)}for(let a=0;a<10;a++){let o=a/10*Me*2;i.candle(Math.cos(o)*1.05,e+.04,n+Math.sin(o)*1.05,i.R(.08,.2))}i.chain(D(0,9,n),D(0,9.4,n),0,.03,0);for(let a=0;a<26;a++){let o=i.R(0,6.28),l=i.R(2.9,5.3),c=i.R(.1,.32),u=Math.cos(o)*Math.min(l,3);Math.abs(u)<1.7||i.box(c*1.4,c,c,u,0,Math.sin(o)*l+2+12,i.R(0,3))}i.rubble(14,4.4,20,1,1.5,.1,.4),Ss(i,13,22,0,15.2);for(let a of[-1,1])Ed(i,a*4.95,10.5+7*(a>0?0:1)-0,1.3,-a*pe);for(let[a,o]of[[-2.9,4.6],[2.9,4.6],[-2.6,13.2],[2.6,13.2]])i.banner(a,3,o+12,Me);for(let[a,o,l]of[[-2.25,3.3,14],[2.25,3.3,14],[-1.9,9.6,10],[1.9,9.6,10]])i.brazier(a,o+12,1,l);i.torch(-1.4,2,25.3,Me,6),i.torch(1.4,2,25.3,Me,6);let s=[];for(let a of[4.6,6.8,9.5,12])for(let o=0;o<2;o++)s.push(i.mist((o-.5)*3,1.2+.5*o,a+12,11,5));let r=i.halo(0,2.6,27.6,9,"#a9bec0",.3);return{name:"The Hall of Pillars",title:"The Hollow Crown",c:["#2d2723","#48433c","#4a3624","#d6caa8","#3a3633","#4c4740","#3a3128","#ff7a30"],rect:[-6.2,6.2,0,29.4],amb:{fog:"#34403f",den:.045,key:"#ffe0bf",ki:3.3,rimA:"#bfe0e6",rai:3,rimB:"#ffc48a",rbi:1.9,hs:"#9fb2b4",hg:"#33281f",hi:.95,exp:1.16,zen:"#121819",cc:"#3a4446",moon:.25,dust:"#c8b8a0"},path:[[0,0],[0,4.4],[0,8],[0,10.6],[0,12],[0,12.7],[.95,13.9],[1.2,15.7],[.6,18.5],[0,22],[0,25.9],[0,29.4]],fight:[0,12],exit:[0,29.4,0],update(a,o,l){r.material.color.set("#a9bec0").lerp(new it("#ff5a24"),l);for(let c of s)c.material.color.set("#8fa1a4").lerp(new it("#a04a30"),l)}}}},_M={fight:1,build(i){i.wall(8.4,9,1,0,.5,0,[[0,3,2.8]]),i.merlons(8.2,9,.5),rr(i,.5,4.2,1.5,2.8);for(let n of[-1,1])i.box(2.4,9,3.7,n*3,0,2.35);i.wall(8.4,9,.8,0,4.1,0,[[0,3,2.8]]),i.box(8.4,.5,4.2,0,9,2.35);for(let[n,s,r,a]of[[-3,-4,1.5,4.6],[3.5,-5,.5,5],[0,-9,-1,6],[-5,-14,2,6],[4,-18,0,7],[0,-2.5,3.2,2.6]])i.rock(a,n,s,r,1.3);i.box(3.4,1,39.6,0,-1,24.2,0,1);for(let n of[-1,1])for(let s=4.4;s<43.6;){let r=i.R(1.6,5),a=i.r()<.3?i.R(.6,2.2):0,o=s,l=Math.min(s+r,43.8);o<26.8&&l>15.2||(i.box(.34,i.R(.55,.95),l-o,n*1.86,0,(o+l)/2),i.box(.48,.12,l-o,n*1.86,-.12,(o+l)/2)),s=l+a}for(let n of[10,32])i.box(2.8,46,2.8,0,-47,n),i.box(3.4,1.2,3.4,0,-2.2,n);i.arch(2.6,1,3,0,-3.7,7.3,pe),i.arch(4.5,1.3,3,0,-6.6,38,pe),i.arch(9.6,1.4,3,0,-14.6,21,pe,1.25),i.cyl(5.4,5.4,1.2,0,-1.2,21,28,1),i.add(new fn(5.4,1.6,9,20,1,!0).translate(0,-5.7,21),5,{ao:.6}),i.box(3.2,40,3.2,0,-50,21);for(let n=0;n<26;n++){let s=n/26*Me*2+.06;if(Math.abs(Math.sin(s))>.9)continue;let r=Math.cos(s)*5.15,a=21+Math.sin(s)*5.15;i.r()<.82&&i.box(.5,i.R(.4,.9),1,r,0,a,-s)}for(let n of[.55,2.55,3.75,5.7]){let s=Math.cos(n)*4.7,r=21+Math.sin(n)*4.7;i.col(s,r,i.R(2.6,5.2),.32),i.rubble(5,s,r,.8,.8,.1,.35)}i.brazier(3.6,21,1.15,15),i.brazier(-3.6,21,1.15,15),i.chain(D(4.9,-1,18),D(13,-15,12),3,.06),i.chain(D(-4.9,-1,24),D(-12,-20,30),4,.06),i.wall(9,16,1.2,0,44.6,0,[[0,3,2.9]]),i.wall(9,16,1.2,0,50.4,0,[[0,3,2.9]]);for(let n of[-1,1])i.box(1.2,16,6.9,n*3.9,0,47.5);i.merlons(9,16,44.4),Ss(i,7,6,0,47.5);for(let n of[6,9.5,12.5])for(let s of[-2.4,2.4])i.box(.18,.8,.05,s,n,43.95,0,7);i.torch(1.3,2.3,44,Me,7),i.torch(-1.3,2.3,44,Me,7),i.torch(1.3,2.3,0,Me,7),i.torch(-1.3,2.3,0,Me,7),i.rock(6,0,-9,47.5,1.2),i.banner(0,7.4,43.9,Me,1.6,4.2,{bg:"#1c1018",fg:"#8a5cff",e:"crown"});for(let[n,s]of[[-6,33],[6.5,31],[-5.5,9]])i.rock(3,n,-32,s,6);for(let[n,s,r]of[[17,12,20],[-18,30,26],[-15,6,14],[21,38,30]]){i.box(6,70,6,n,-70+r,s),i.merlons(6,r,s-3,n),i.merlons(6,r,s+3,n);for(let a=r-6;a>r-24;a-=5)i.box(.2,.9,.05,n,a,s-3.03,0,7)}i.backdrop(-70,8,25,140,50,pe,"#2a1614","spires"),i.backdrop(70,6,25,140,44,-pe,"#2a1614","spires"),i.backdrop(0,5,95,160,40,Me,"#2a1614","spires");let t=new Xt(new qs(160,40).rotateX(-pe),new Qe({map:SM(),color:"#c8501e",fog:!1,transparent:!0,opacity:.85,depthWrite:!1}));t.position.set(0,-60,24),t.renderOrder=-3,i.g.add(t);let e=[];for(let[n,s]of[[-5,.28],[-13,.32]]){let r=new Xt(new dn(120,120).rotateX(-pe),new Qe({map:wM(),color:"#c06a40",transparent:!0,opacity:s,depthWrite:!1}));r.position.set(0,n,24),i.g.add(r),e.push(r)}return i.embers(-14,14,-22,1,2,46,34,{up:.9}),i.embers(-4,4,-1,3,15,27,5,{up:.5}),{name:"The Ember Bridge",title:"Keeper of the Span",c:["#2a2420","#4e4641","#3a2a1c","#d6caa8","#2a2624","#56504a","#3a3128","#ff6a20"],rect:[-5.5,5.5,0,50.4],amb:{fog:"#2b1b17",den:.026,key:"#ffd2a8",ki:2.7,rimA:"#ff7a3a",rai:2.8,rimB:"#9fb0ff",rbi:1,hs:"#4a3a40",hg:"#7a3418",hi:.95,exp:1.18,zen:"#0a0608",cc:"#3a2020",moon:.25,dust:"#ffb080"},path:[[0,0],[0,4.4],[0,12],[0,18.6],[0,20],[0,20.7],[.95,21.9],[1.05,23.5],[.35,25.5],[0,28],[0,40],[0,50.6]],fight:[0,20],exit:[0,50.6,0],cams:[{p:[-4.5,2.2,9],r:7}],update(n,s){e[0].position.x=Math.sin(s*.05)*6,e[1].position.x=Math.cos(s*.04)*8}}}},vM={fight:1,build(i){rr(i,0,5.6,1.5,2.6),rr(i,21.4,25.6,1.5,2.6),Ss(i,17,17,0,13.5);for(let s=0;s<22;s++){let r=s/22*Me*2,a=Math.cos(r)*8.3,o=13.5+Math.sin(r)*8.3;if(Math.abs(Math.cos(r))<.2)continue;let l=-r+pe;i.box(2.5,7.2,.8,a,0,o,l);let c=D(-Math.cos(r),0,-Math.sin(r));for(let u of[.9,1.8,2.7,3.6]){let f=a+c.x*.45,d=o+c.z*.45;i.box(2.3,.08,.36,f,u-.08,d,l,5);for(let p=0;p<6;p++){let g=(p-2.5)*.36,v=f+Math.cos(l)*g,m=d-Math.sin(l)*g;i.r()<.86&&i.skull(v,u,m,i.R(.85,1.1),l+Me+i.R(-.4,.4))}}}for(let s of[-1,1])i.wall(5,7.2,.8,0,13.5+s*8.2,0,[[0,3,2.6]]);let n=new ei(8.7,28,10,0,Me*2,.22,pe-.22).scale(1,.5,1).translate(0,7.1,13.5);i.add(n,5,{ao:.6}),i.add(new Js(1.9,.18,6,24).rotateX(pe).translate(0,7.1+4.24,13.5),5);for(let s=0;s<8;s++){let r=s/8*Me*2+Me/8,a=Math.cos(r)*6.1,o=13.5+Math.sin(r)*6.1;i.col(a,o,7.1,.3)}for(let s of[.62,2.52,3.76,5.66]){let r=Math.cos(s)*4.7,a=13.5+Math.sin(s)*4.7,o=-s;i.box(.95,.75,2.2,r,0,a,o),i.box(1.1,.16,2.35,r,.75,a,o),i.box(.12,.05,1.2,r,.91,a,o),i.candles(4,r,.91,a,.3,.3),i.bones(4,r,0,a,1,1)}for(let s=0;s<8;s++){let r=i.R(0,Me*2),a=i.R(6.6,7.4);Math.abs(Math.cos(r))<.3||(i.bones(6,Math.cos(r)*a,0,13.5+Math.sin(r)*a,.5,.5),i.candles(3,Math.cos(r)*(a-.4),0,13.5+Math.sin(r)*(a-.4),.3,.3))}i.add(new $s(2.9,3.05,48).rotateX(-pe).translate(0,.012,13.5),7),i.add(new $s(3.4,3.46,48).rotateX(-pe).translate(0,.012,13.5),7);for(let s=0;s<12;s++){let r=s/12*Me*2;i.box(.08,.02,.36,Math.cos(r)*3.22,0,13.5+Math.sin(r)*3.22,-r,7)}return i.brazier(5.3,13.5,1,12),i.brazier(-5.3,13.5,1,12),i.torch(-1.2,2,5.55,0,6),i.torch(1.2,2,21.45,Me,6),i.shaft(0,11.3,13.5,1.55,2.9,"#b8cce0",.2),i.halo(0,11.3,13.5,4,"#c8d8e8",.25),{name:"The Ossuary",title:"Warden of the Bones",c:["#2a2724","#46413b","#3a2a1c","#e0d4b4","#2e2b28","#4a443d","#b4a68a","#b08aff"],mo:{l6:7,s6:3,r6:.7},rect:[-8.5,8.5,0,25.6],amb:{fog:"#1c1916",den:.05,key:"#d6dee6",ki:2.9,rimA:"#ffb070",rai:2.2,rimB:"#8090b0",rbi:1.3,hs:"#4a4440",hg:"#1a1410",hi:.8,exp:1.22,zen:"#0a0c10",cc:"#30343a",moon:.6,dust:"#d0d8e0"},path:[[0,0],[0,4],[0,8.5],[0,11.2],[0,12.4],[0,13.1],[.95,14.3],[1.1,16],[.4,18.3],[0,21],[0,25.6]],fight:[0,12.4],exit:[0,25.6,0]}}},yM={fight:1,build(i){Ss(i,12.8,37,0,20),i.wall(13.2,15,1,0,2,0,[[0,3.2,3.4,1.4],[0,2.6,9.4,1.5,7]]);{let n=new xs;n.moveTo(-6.6,0),n.lineTo(6.6,0),n.lineTo(6.6,13),n.lineTo(0,17.5),n.lineTo(-6.6,13),n.closePath();let s=new gs;s.absarc(0,10,3,0,Me*2,!0),n.holes.push(s),i.add(new Ys(n,{depth:1,bevelEnabled:!1,curveSegments:28}).translate(0,0,38),5),i.add(new Js(3,.16,6,36).translate(0,10,38),5);for(let a=0;a<12;a++){let o=a/12*Me*2;i.limb(D(0,10,38.1),D(Math.cos(o)*3,10+Math.sin(o)*3,38.1),.06,.06,5,5)}let r=new Xt(new qs(3.05,36),new Qe({map:TM(),fog:!1}));r.position.set(0,10,38.7),r.rotation.y=Me,i.g.add(r),i.halo(0,10,37.6,11,"#ff7a3a",.35)}i.box(5,.25,3,0,0,35.6),i.box(4,.25,2.4,0,.25,35.8),i.box(2.4,1,1,0,.5,36.2),i.candles(9,0,1.5,36.2,1.1,.35);let e=[6,10,14,18,22,26,30,34];for(let n of[-1,1]){for(let o of e)i.col(n*3.6,o,5.2,.36);for(let o=0;o<e.length-1;o++)i.arch(1.6,.4,.55,n*3.6,5,e[o]+2,pe,1.4);let s=[];for(let o=8;o<34;o+=4)s.push([20-o,1.2,1.5,1.4,.5]);let r=11-7.6;i.wall(30,r,.6,n*3.6,20,pe,s,5,i.broken(30,r,14,1.2).map(([o,l])=>[o,Math.max(l,2.7)]),7.6);let a=[];for(let o=6;o<36;o+=4)(n>0||Math.abs(o-26)>1.5)&&a.push([20-o,1.5,4.6,1.4,1.6]);n<0&&a.push([-6,2.6,2.6,1.4]),i.wall(36,7.4,.8,n*6.4,20,pe,a),i.box(2.8,.4,36,n*5,7,20,0,2)}for(let n of[10,30])i.arch(3.4,.38,.5,0,11-.4,n,0,1.6);i.limb(D(-3.6,11,14.5),D(1.5,1.6,15.4),.2,.18,2),i.limb(D(3.6,10,25),D(4.8,.2,21),.18,.16,2),i.add(new fn(.36,.36,4.6,10).rotateZ(pe).rotateY(.5).translate(4.6,.36,12.2),5),i.rubble(22,4.8,12,1.4,2,.12,.5),i.rubble(16,-4.6,31,1.2,1.6,.12,.45);for(let n of[-1,1])for(let s of[6,23])for(let r=0;r<4;r++){let a=s+r*1.6+i.R(-.1,.1),o=n*2.1,l=i.r()<.25?i.R(-.6,.6):i.R(-.05,.05);if(!(i.r()<.15)){i.box(2,.08,.42,o,.42,a,l,2),i.box(2,.5,.07,o,.5,a+.22,l,2);for(let c of[-.92,.92])i.box(.07,.46,.42,o+Math.cos(l)*c,0,a-Math.sin(l)*c,l,2)}}for(let[n,s,r]of[[4.8,9,1.1],[-4.6,31.5,.9],[-1.8,34,.6],[4.4,26.5,.7]])i.rubble(6,n,s,.5,.5,.1,.25,2),i.fire(n,.25,s,{s:r,i:13*r,r:9});i.torch(-1.4,2.3,2.6,0,6),i.torch(1.4,2.3,2.6,0,6);for(let n of[12,28])for(let s of[-1,1])i.banner(s*3.25,7.4,n,s*-pe,1.1,3.2,{bg:"#5a1a14",fg:"#d0a24c",e:"cross"});return Ss(i,3.6,3.2,-8,26),i.embers(-6,6,0,10,4,36,24,{up:.7}),i.embers(-6,6,9,12,4,36,10,{up:-.3,c:"#ffa050"}),i.backdrop(0,18,80,140,50,Me,"#3a1412","spires"),{name:"The Burning Chapel",title:"The Unhallowed",c:["#2a2420","#4c443d","#3a2616","#e6dcc0","#2a2624","#58504a","#3a3128","#ff7a30"],rect:[-6.5,6.5,0,38],amb:{fog:"#3a201a",den:.03,key:"#ffbe8a",ki:3,rimA:"#ff6a3a",rai:2.6,rimB:"#9ab0ff",rbi:1.4,hs:"#7a4a40",hg:"#2a1612",hi:.9,exp:1.15,zen:"#14060a",cc:"#6a2416",moon:.4,dust:"#ffb890"},path:[[0,0],[0,2.4],[0,8],[0,16.8],[0,18],[0,18.7],[-.95,19.9],[-1.6,21.6],[-2.8,24.2],[-4.6,26],[-6.4,26],[-9.6,26]],fight:[0,18],exit:[-9.6,26,-pe]}}};function Ed(i,t,e,n,s,r=1){i.push(t,e,s);let a=h((l,c,u,f)=>i.limb(D(l[0]*n,l[1]*n,l[2]*n),D(c[0]*n,c[1]*n,c[2]*n),u*n,f*n,r,8),"L");i.box(1.5*n,.5*n,1.3*n,0,0,0,0,r),i.box(1.25*n,.25*n,1.05*n,0,.5*n,0,0,0);let o=.75;for(let l of[-1,1])a([l*.2,o,-.05],[l*.22,o+.9,0],.13,.16),a([l*.22,o+.9,0],[l*.18,o+1.75,.02],.16,.19),i.box(.26*n,.12*n,.4*n,l*.2*n,o*n,.05*n,0,r);i.box(.62*n,.6*n,.4*n,0,(o+1.6)*n,0,0,r),i.box(.72*n,.62*n,.44*n,0,(o+2.15)*n,0,0,r),i.box(.9*n,.14*n,.5*n,0,(o+2.7)*n,0,0,r);for(let l of[-1,1])i.cyl(.2*n,.24*n,.26*n,l*.46*n,(o+2.6)*n,0,10,r),a([l*.46,o+2.65,0],[l*.3,o+2.05,.34],.1,.12),a([l*.3,o+2.05,.34],[l*.06,o+1.95,.5],.09,.1);i.cyl(.17*n,.17*n,.32*n,0,(o+2.86)*n,0,10,r),i.cyl(.18*n,.13*n,.12*n,0,(o+3.18)*n,0,10,r),i.box(.12*n,1.9*n,.04*n,0,.6*n,.5*n,0,0),i.box(.6*n,.07*n,.08*n,0,2.5*n,.5*n,0,0),i.cyl(.035*n,.035*n,.4*n,0,2.57*n,.5*n,6,0),i.pop()}h(Ed,"statue");var Km={fight:1,build(i){Ss(i,15,42,0,20),i.wall(16,13,1.1,0,.6,0,[[0,3.2,3]]),i.wall(16,13,1.1,0,39.6,0,[[0,3,2.8,1]]);for(let n of[-1,1])i.box(.9,13,40,n*7.6,0,20);for(let n=4;n<=36;n+=4){for(let s of[-1,1])i.col(s*4.4,n,7.6,.42,{seg:12});if(n<36)for(let s of[-1,1])i.arch(1.55,.35,.6,s*4.4,7.3,n+2,pe,5,1)}for(let n=4;n<=36;n+=4)i.arch(3.95,.4,.7,0,7.3,n,0,5,1);i.box(15,.6,40,0,12.4,20),i.box(2.2,.02,25,0,0,14.5,0,3);for(let n of[-1,1])i.box(.1,.025,25,n*1.12,0,14.5,0,0);i.box(6.4,.25,8.4,0,0,31.2),i.box(5.6,.25,7.6,0,.25,31.4),i.box(4.8,.25,6.4,0,.5,31.8,0,0),i.box(1.7,.6,1.3,0,.75,32.4),i.box(1.8,3.6,.35,0,.75,33.1);for(let n of[-1,1])i.box(.25,1.1,1.3,n*.85,.75,32.4,0,0),i.cyl(.14,.1,.9,n*.8,4.3,33.1,8,0);i.arch(.55,.12,.4,0,4.15,33.1,0,0,1);for(let n of[8,20])for(let s of[-1,1])Ed(i,s*6.1,n,1.55,-s*pe);for(let n of[-1,1])Ed(i,n*5.7,33.5,1.9,-n*.5+Me);for(let n of[-1,1])i.brazier(n*2.2,29.6,1.15,16);for(let n of[6,14,22])for(let s of[-1,1])i.brazier(s*3.3,n,.95,11);for(let n=4;n<=36;n+=8)for(let s of[-1,1])i.torch(s*4,3.4,n,s>0?-pe:pe,5);i.wall(4.6,9,.4,0,39,0,[[0,2.2,4.5,1,4.5]]);let t=i.halo(0,8,39.4,9,"#ff8a3a",.45);i.shaft(0,9,34,1.2,3.6,"#ffb070",.12);for(let n of[10,18,26])for(let s of[-1,1])i.banner(s*7,7.5,n,s>0?-pe:pe,1.4,5,{bg:"#4a0e08",fg:"#c8962e",e:"crown"});i.banner(0,7.6,33.3,Me,1.6,3.6,{bg:"#3a0a06",fg:"#d8a63a",e:"crown"}),i.candles(26,0,.75,30.6,2.2,.5),i.rubble(10,-5.6,26,1.2,4,.1,.4),i.bones(10,3.6,0,12,1.5,5),i.embers(-6,6,.2,9,2,38,28);let e=[];for(let n of[10,18,26,34])e.push(i.mist(0,1.4,n,13,5,Me,"#a0563a",.18));return{name:"The Throne of Cinders",title:"The Cinder King",c:["#a07a34","#3e3732","#3a2414","#7a1a10","#2a2624","#5a524a","#3a3128","#ffa030"],rect:[-7.6,7.6,.6,40],amb:{fog:"#3a1e14",den:.028,key:"#ffc890",ki:3.4,rimA:"#ff8a40",rai:2.8,rimB:"#ffd8a0",rbi:1.8,hs:"#8a5a40",hg:"#2a1610",hi:.95,exp:1.18,zen:"#120604",cc:"#7a2a10",moon:.1,dust:"#ffc890"},path:[[0,0],[0,3],[0,9],[0,15],[0,16],[0,16.7],[.95,17.9],[2.6,21],[3,26],[3,34],[1.4,37.6],[0,39.6],[0,41.4]],fight:[0,16],exit:[0,41.4,0],update(n,s,r){t.material.opacity=.4+.08*Math.sin(s*1.3)}}}},MM={build(i){Ss(i,4.4,13.4,0,6.4),Ss(i,12,4.4,7.5,10.8),i.box(12,.3,10,7.8,-.32,3.6,0,6),i.box(.6,4.8,13.6,-2.4,0,6.5),i.box(15.6,4.8,.6,5.6,0,13.3);let e=[.4,2.6,4.8,7],n=[4.2,6.4,8.6,10.8,13];for(let s of e)i.col(2.1,s,3.4,.2,{seg:8});for(let s of n)i.col(s,8.6,3.4,.2,{seg:8});i.col(2.1,8.6,3.4,.24);for(let s=0;s<e.length;s++){let r=e[s],a=e[s+1]??8.6;i.arch((a-r)/2-.2,.22,.4,2.1,3.2,(r+a)/2,pe),i.box(.36,.6,a-r-.4,2.1,0,(r+a)/2)}for(let s=0;s<n.length;s++){let r=s?n[s-1]:2.1,a=n[s];i.arch((a-r)/2-.2,.22,.4,(r+a)/2,3.2,8.6,0),i.box(a-r-.4,.6,.36,(r+a)/2,0,8.6)}i.box(.5,.6,9.6,2.1,3.4,4.2),i.box(11.4,.6,.5,7.6,3.4,8.6);for(let s=-.6;s<13;s+=1.2)i.r()<.18||(i.limb(D(-2.2,4.8,s),D(2.4,4,s),.08,.08,2,5),i.box(4.8,.06,1.1,.1,4.45,s,0,2));for(let s=2.6;s<13.4;s+=1.2)i.r()<.18||i.limb(D(s,4.8,13.1),D(s,4,8.4),.08,.08,2,5);return i.cyl(.85,.85,.8,8.4,0,2.8,14),i.add(new Js(.85,.12,6,18).rotateX(pe).translate(8.4,.8,2.8),5),i.limb(D(7.6,.8,2.8),D(7.6,2.4,2.8),.05,.05,2),i.limb(D(9.2,.8,2.8),D(9.2,2.4,2.8),.05,.05,2),i.limb(D(7.5,2.4,2.8),D(9.3,2.4,2.8),.05,.05,2),i.tree(5.6,4.4,4.6),i.rubble(14,9,5,3,3,.08,.3,6),i.torch(-2.08,2.2,3.2,pe,7),i.torch(-2.08,2.2,9.8,pe,6),i.torch(7.2,2.2,12.98,Me,7),i.mist(8,.8,3,9,3,Me,"#8094a0",.2),i.backdrop(8,14,-40,90,34,0,"#1a2228","spires"),{name:"The Cloister",c:["#2a2622","#4a463f","#3e2e20","#d6caa8","#3a3633","#524d46","#33302a","#ff7a30"],rect:[-2.6,13.6,-.5,13.6],amb:{fog:"#28322f",den:.045,key:"#c8d4dc",ki:2.2,rimA:"#b0ccd8",rai:2,rimB:"#ffb070",rbi:1.6,hs:"#7a8c90",hg:"#2a241c",hi:.85,exp:1.2,zen:"#080c10",cc:"#30393c",moon:.8,dust:"#b8c4c8"},path:[[0,0],[0,5],[.4,8.4],[2.6,10.5],[6,10.8],[13.6,10.8]],exit:[13.6,10.8,pe]}}},bM={build(i){rr(i,0,8.4,1.5,2.6),i.push(0,8.2,.45),rr(i,0,9,1.5,2.6);for(let n of[-1,1])for(let s=1;s<8.6;s+=2.2)i.box(.36,.06,1.6,n*1.5,1.1,s,0,2),i.bones(3,n*1.48,1.14,s,.08,.6),i.r()<.7&&i.candle(n*1.45,1.14,s+i.R(-.6,.6),i.R(.08,.2));i.torch(-1.53,2,5,pe,5),i.pop(),i.box(.9,2.6,1.2,-1.95,0,8.7);for(let n of[-1,1])for(let s=1.2;s<7.6;s+=2.2)i.box(.36,.06,1.6,n*1.5,1.1,s,0,2),i.bones(3,n*1.48,1.14,s,.08,.6),i.r()<.7&&i.candle(n*1.45,1.14,s+i.R(-.6,.6),i.R(.08,.2));i.torch(1.53,2,3.5,-pe,5),i.push(-1.4,.3,-1.9);for(let n=.1;n<1.5;n+=.22)i.box(.05,2.4,.05,n,0,0,0,0,{edge:.4});for(let n of[.3,1.2,2.2])i.box(1.5,.06,.06,.75,n,0,0,0);i.pop();let e=D(Math.sin(.45)*9,0,8.2+Math.cos(.45)*9);return{name:"The Crypt Stair",c:["#2a2622","#3e3a34","#3a2a1c","#e0d4b4","#2a2624","#44403a","#b4a68a","#ff7a30"],mo:{l6:7,s6:3,r6:.7},rect:[-1.8,5.5,0,16.5],amb:{fog:"#15120f",den:.07,key:"#c9a888",ki:1.2,rimA:"#ffb070",rai:1.4,rimB:"#8a6a50",rbi:.6,hs:"#3a3028",hg:"#140e0a",hi:.6,exp:1.28,zen:"#050404",cc:"#15120f",moon:0,dust:"#d8b890"},path:[[0,0],[0,4],[0,7.4],[Math.sin(.45)*1.2,8.2+Math.cos(.45)*1.2],[Math.sin(.45)*5,8.2+Math.cos(.45)*5],[e.x,e.z]],exit:[e.x,e.z,.45]}}},Cd=[xM,_M,vM,yM];var Rd=[MM,bM];function SM(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,190,120,1)"),e.addColorStop(.15,"rgba(255,110,40,.8)"),e.addColorStop(.5,"rgba(120,30,10,.35)"),e.addColorStop(1,"rgba(20,4,2,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<60;s++){t.strokeStyle=`rgba(255,${140+Math.random()*80},60,${Math.random()*.35})`,t.lineWidth=1+Math.random()*3,t.beginPath();let r=128+(Math.random()-.5)*160,a=128+(Math.random()-.5)*160;t.moveTo(r,a);for(let o=0;o<6;o++)t.lineTo(r+=(Math.random()-.5)*30,a+=(Math.random()-.5)*30);t.stroke()}let n=new je(i);return n.colorSpace=Xe,n}h(SM,"deep");function wM(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");for(let n=0;n<70;n++){let s=Math.random()*256,r=Math.random()*256,a=20+Math.random()*60,o=t.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256)}let e=t.createRadialGradient(128,128,60,128,128,128);return e.addColorStop(0,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=e,t.fillRect(0,0,256,256),new je(i)}h(wM,"mistDeep");function TM(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=256,n=["#ff5a2a","#ffb040","#c02818","#ff8a3a","#7a1a40","#ffd070"];t.fillStyle="#180604",t.fillRect(0,0,512,512);for(let r=0;r<3;r++){let a=[6,12,24][r],o=[40,110,180][r],l=[100,170,250][r];for(let c=0;c<a;c++){let u=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,d=(u+f)/2;t.fillStyle=n[(c+r*2)%n.length],t.globalAlpha=.65+Math.random()*.35,t.beginPath(),t.arc(e+Math.cos(d)*(o+l)*.5,e+Math.sin(d)*(o+l)*.5,(l-o)*.42,0,7),t.fill()}}t.globalAlpha=1,t.fillStyle="#ffd070",t.beginPath(),t.arc(e,e,34,0,7),t.fill(),t.strokeStyle="#140504",t.lineWidth=9;for(let r of[38,106,176,250])t.beginPath(),t.arc(e,e,r,0,7),t.stroke();for(let r=0;r<24;r++){let a=r/24*Math.PI*2;t.beginPath(),t.moveTo(e+Math.cos(a)*(r%2?106:38),e+Math.sin(a)*(r%2?106:38)),t.lineTo(e+Math.cos(a)*250,e+Math.sin(a)*250),t.stroke()}let s=new je(i);return s.colorSpace=Xe,s}h(TM,"roseTex");var Na=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),Ji=h((i,t,e)=>i+(t-i)*e,"lerp"),Pd=h(i=>i*i*(3-2*i),"ss"),gu=h(i=>(i=(i>>>0)%2147483646||1,()=>(i=i*16807%2147483647)/2147483647),"rng"),Dd=class{static{h(this,"Bake")}constructor(){this.P=[],this.N=[],this.U=[],this.A=[]}add(t,e=5,n={}){t=t.index?t.toNonIndexed():t,(n.flat||!t.attributes.normal)&&t.computeVertexNormals();let s=t.attributes.position,r=t.attributes.normal,a=n.ao??1,o=n.edge??0,l=n.us??1;for(let c=0;c<s.count;c++){let u=s.getX(c),f=s.getY(c),d=s.getZ(c),p=r.getX(c),g=r.getY(c),v=r.getZ(c),m=Math.abs(p),x=Math.abs(g),y=Math.abs(v);this.P.push(u,f,d),this.N.push(p,g,v),x>m&&x>y?this.U.push(u*l,d*l):m>y?this.U.push(d*l,f*l):this.U.push(u*l,f*l);let M=x>m&&x>y,w=M?g>0?f<.3&&f>-.3?.95:.82:.5:Math.min(1,.44+Na(f,0,6)*.16);this.A.push(Na(w*a,.05,1),o,e,0)}return this}mesh(t){let e=new ue;e.setAttribute("position",new $t(this.P,3)),e.setAttribute("normal",new $t(this.N,3)),e.setAttribute("duv",new $t(this.U,2)),e.setAttribute("aux",new $t(this.A,4)),e.computeBoundingSphere();let n=new Xt(e,t);return n.receiveShadow=!0,n}},Ml=null,eg=null,Id=7;async function Qm(i,t){let e=new Image;e.src=i,await e.decode();let n=e.width,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(n*n*4*Id);for(let l=0;l<Id;l++)r.clearRect(0,0,n,n),r.drawImage(e,0,-l*n),a.set(r.getImageData(0,0,n,n).data,l*n*n*4);let o=new ps(a,n,n,Id);return o.wrapS=o.wrapT=Gs,o.minFilter=ii,o.magFilter=He,o.generateMipmaps=!0,o.anisotropy=8,t&&(o.colorSpace=Xe),o.needsUpdate=!0,o}h(Qm,"layers");async function ng(){[Ml,eg]=await Promise.all([Qm("d/env_a.webp",1),Qm("d/env_n.webp",0)])}h(ng,"loadEnv");var vl={L:[0,1,2,3,4,5,6,0],S:[.9,1.7,1.3,.7,2,2.4,2,1],B:[1,1.25,1,.8,1.3,1.35,1.1,0],R:[.9,1,1,1,1,1,1,1],M:[.7,0,0,0,0,0,0,0]};function AM(i,t={}){if(!Ml)return EM(i,t);let e=new ze({side:Ti}),s=i.map(a=>new it(a)).map((a,o)=>{if(o===7)return a.clone().multiplyScalar(2.1);let l=a.r*.3+a.g*.59+a.b*.11;return new it(l,l,l).lerp(a,.35).multiplyScalar(1/.27)}),r={eA:{value:Ml},eN:{value:eg},uC:{value:s},uL:{value:vl.L},uS:{value:vl.S},uB:{value:vl.B},uR:{value:vl.R},uM:{value:vl.M},uPulse:dl.glow};return e.userData.u=r,e.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","{vec2 p=vD/uS[gK];vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=vec3(gN,sqrt(max(.05,1.-dot(gN,gN))));vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*n.z;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}").replace("#include <aomap_fragment>","{float o=mix(.12,1.,pow(vA.x,1.3))*mix(.35,1.,gO);reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o;reflectedLight.directDiffuse*=mix(.6,1.,gO);reflectedLight.directSpecular*=mix(.3,1.,gO*vA.x);}").replace("#include <emissivemap_fragment>","if(gK==7)totalEmissiveRadiance+=uC[7]*uPulse;")},e.customProgramCacheKey=()=>"scan",e}h(AM,"stone");function EM(i,t={}){let e=Br({c:i,rust:t.rust??.15,grime:t.grime??.8},{ex:9}),n=e.userData.u;return n.uL.value=[1,9,6,5,3,9,t.l6??8,0],n.uM.value=[1,0,0,0,1,0,0,0],n.uR.value=[.55,.46,.82,.95,.5,.9,t.r6??.95,.5],n.uS.value=[1.6,.5,1.1,3,4,.42,t.s6??.55,1],n.uB.value=[.35,.5,.55,.4,.6,.6,.55,0],e}h(EM,"stoneOld");var Ud=class{static{h(this,"Kit")}constructor(t){this.r=gu(t),this.b=new Dd,this.g=new qe,this.fires=[],this.glows=[],this.anims=[],this.em=[],this.halos=[]}push(t,e,n){this.T=new zt().makeTranslation(t,0,e).multiply(new zt().makeRotationY(n))}pop(){this.T=null}add(t,e,n){this.T&&t.applyMatrix4(this.T),this.b.add(t,e,n)}tp(t){return this.T?t.applyMatrix4(this.T):t}R(t=0,e=1){return t+(e-t)*this.r()}tf(t,e=0,n=0,s=0,r=0,a=0,o=0){return o&&t.rotateZ(o),a&&t.rotateX(a),r&&t.rotateY(r),t.translate(e,n,s)}box(t,e,n,s,r,a,o=0,l=5,c){this.add(this.tf(new Ei(t,e,n).translate(0,e/2,0),s,r,a,o),l,c)}cyl(t,e,n,s,r,a,o=12,l=5,c){this.add(this.tf(new fn(e,t,n,o).translate(0,n/2,0),s,r,a),l,c)}limb(t,e,n,s,r=2,a=7){let o=D().subVectors(e,t),l=o.length(),c=new fn(s,n,l,a).translate(0,l/2,0);c.applyQuaternion(new $e().setFromUnitVectors(D(0,1,0),o.normalize())),this.add(c.translate(t.x,t.y,t.z),r)}col(t,e,n,s=.34,r={}){let a=r.k??5;this.box(s*2.9,.34,s*2.9,t,0,e,0,a),this.box(s*2.4,.16,s*2.4,t,.34,e,0,a),this.cyl(s,s*.9,n-.9,t,.5,e,r.seg??10,a),this.box(s*2.5,.22,s*2.5,t,n-.4,e,0,a),this.box(s*3,.18,s*3,t,n-.18,e,0,a)}arch(t,e,n,s,r,a,o=0,l=5,c=0){let u=new xs;if(!c)u.moveTo(-t-e,0),u.absarc(0,0,t+e,Math.PI,0,!0),u.lineTo(t,0),u.absarc(0,0,t,0,Math.PI,!1);else{let d=pu(t+e,c),p=pu(t,c);d.forEach(([g,v],m)=>m?u.lineTo(g,v):u.moveTo(g,v));for(let[g,v]of p.reverse())u.lineTo(g,v)}let f=new Ys(u,{depth:n,bevelEnabled:!1,curveSegments:14}).translate(0,0,-n/2);this.add(this.tf(f,s,r,a,o),l)}wall(t,e,n,s,r,a=0,o=[],l=5,c=null,u=0){let f=new xs;f.moveTo(-t/2,0);let d=o.filter(g=>!g[4]).sort((g,v)=>g[0]-v[0]);for(let[g,v,m,x]of d){f.lineTo(g-v/2,0);let y=x?pu(v/2,x):jm(v/2);for(let[M,w]of y)f.lineTo(g+M,m+w);f.lineTo(g+v/2,0)}if(f.lineTo(t/2,0),c)for(let[g,v]of c)f.lineTo(g,v);else f.lineTo(t/2,e),f.lineTo(-t/2,e);f.closePath();for(let[g,v,m,x,y]of o.filter(M=>M[4])){let M=new gs,w=x?pu(v/2,x):jm(v/2);M.moveTo(g-v/2,y);for(let[S,b]of w)M.lineTo(g+S,m+b);M.lineTo(g+v/2,y),M.closePath(),f.holes.push(M)}let p=new Ys(f,{depth:n,bevelEnabled:!1,curveSegments:12}).translate(0,u,-n/2);this.add(this.tf(p,s,0,r,a),l)}broken(t,e,n=9,s=1.4){let r=[];for(let a=0;a<=n;a++)r.push([t/2-a/n*t,Math.max(.6,e-this.R(0,s)*(a%2?1:.4))]);return r}merlons(t,e,n,s=0,r=0,a=.7){let o=Math.floor(t/1.1);for(let l=0;l<o;l++)if(l%2===0&&this.r()>.12){let c=-t/2+.3+(l+.5)*(t/o),u=Math.cos(r),f=Math.sin(r);this.box(.62,.75,a,s+c*u,e,n-c*f,r)}}rubble(t,e,n,s,r,a=.08,o=.3,l=5){for(let c=0;c<t;c++){let u=this.R(a,o),f=new Po(u,0).scale(this.R(.8,1.6),this.R(.5,.9),this.R(.8,1.4));f.rotateY(this.R(0,6.3)),f.rotateX(this.R(-.3,.3)),this.add(f.translate(e+this.R(-s,s),u*.3,n+this.R(-r,r)),l,{flat:1})}}rock(t,e,n,s,r=1,a=5,o={}){let l=new Zs(t,o.det??1),c=l.attributes.position,u=h((d,p,g)=>{let v=Math.sin(d*12.9898+p*78.233+g*37.719)*43758.5453;return v-Math.floor(v)},"h"),f=this.R(0,99);for(let d=0;d<c.count;d++){let p=c.getX(d),g=c.getY(d),v=c.getZ(d),m=.72+.5*u(Math.round(p*40)+f,Math.round(g*40),Math.round(v*40));c.setXYZ(d,p*m,g*m*r,v*m)}l.rotateY(this.R(0,6.3)),this.add(l.translate(e,n,s),a,{flat:1,ao:o.ao??.85})}tree(t,e,n=4.5,s=2){let r=h((a,o,l,c,u)=>{let f=a.clone().addScaledVector(o,l);if(this.limb(a,f,c,c*.62,s),u<=0||c<.025)return;let d=u>2||this.r()<.6?2:1;for(let p=0;p<d;p++){let g=o.clone().add(D(this.R(-.9,.9),this.R(-.1,.5),this.R(-.9,.9))).normalize();r(f,g,l*this.R(.55,.8),c*.62,u-1)}},"grow");r(D(t,-.2,e),D(this.R(-.15,.15),1,this.R(-.15,.15)).normalize(),n*.42,n*.045,4)}chain(t,e,n=1,s=.045,r=4){let a=[];for(let o=0;o<=16;o++){let l=o/16;a.push(t.clone().lerp(e,l).add(D(0,-n*4*l*(1-l),0)))}this.add(new _s(new Ci(a),40,s,6),r,{us:3})}skull(t,e,n,s=1,r=0){let a=new Zs(.1*s,1).scale(.85,.9,1);this.add(this.tf(a,t,e+.09*s,n,r),6,{flat:1}),this.add(this.tf(new Ei(.1*s,.06*s,.09*s),t,e+.03*s,n+.03*s,r),6)}bones(t,e,n,s,r,a){for(let o=0;o<t;o++)if(this.r()<.45)this.skull(e+this.R(-r,r),n,s+this.R(-a,a),this.R(.8,1.1),this.R(0,6.3));else{let l=D(e+this.R(-r,r),n+.02,s+this.R(-a,a)),c=D(this.R(-1,1),0,this.R(-1,1)).normalize();this.limb(l,l.clone().addScaledVector(c,this.R(.25,.42)),.018,.016,6,5)}}fire(t,e,n,s={}){this.fires.push({p:this.tp(D(t,e,n)),s:s.s??1,c:new it(s.c??"#ff7a2c"),i:s.i??12,r:s.r??9,t:s.t??"f",ph:this.R(0,9)})}candle(t,e,n,s=.18){this.cyl(.024,.022,s,t,e,n,6,3),this.glows.push({p:this.tp(D(t,e+s+.035,n)),c:new it("#ffb25a"),s:.16,ph:this.R(0,9)})}candles(t,e,n,s,r,a){for(let o=0;o<t;o++)this.candle(e+this.R(-r,r),n,s+this.R(-a,a),this.R(.08,.3))}brazier(t,e,n=1,s=14){let r=[[.02,0],[.22,.02],[.06,.1],[.05,.95],[.12,1],[.3,1.22],[.28,1.24],[.1,1.05]].map(([a,o])=>new et(a*n,o*n));this.add(new zo(r,12).translate(t,0,e),0,{edge:.4}),this.add(new fn(.24*n,.24*n,.03,10).translate(t,1.19*n,e),7),this.fire(t,1.22*n,e,{s:n,i:s})}torch(t,e,n,s=0,r=8){let a=D(Math.sin(s),0,Math.cos(s)),o=D(t,e,n),l=o.clone().addScaledVector(a,.32).add(D(0,.22,0));this.limb(o,l,.03,.03,0,6),this.cyl(.07,.05,.18,l.x,l.y-.05,l.z,8,0),this.fire(l.x,l.y+.12,l.z,{s:.45,i:r,r:7,t:"t"})}banner(t,e,n,s,r=1,a=2.8,o={}){let l=RM(o.bg??"#3d100d",o.fg??"#8a6a34",o.e??"star",this.R(0,999)),c=new Xt(new dn(r,a,1,14),l);c.position.set(t,e,n),c.rotation.y=s,this.g.add(c),this.anims.push(u=>l.userData.t.value=u)}mist(t,e,n,s,r,a=Math.PI,o="#8fa1a4",l=.26){Ml&&(l*=.55);let c=new Xt(new dn(s,r).rotateY(a),new Qe({map:CM(),color:o,transparent:!0,opacity:l,depthWrite:!1}));c.position.set(t,e,n);let u=t,f=this.R(.08,.2),d=this.R(0,9),p=D(Math.cos(a),0,-Math.sin(a));return this.g.add(c),this.anims.push(g=>c.position.set(u,e,n).addScaledVector(p,Math.sin(g*f+d)*1.2)),c}halo(t,e,n,s,r,a=.4){let o=new di(new jn({map:ri,color:r,transparent:!0,opacity:a,depthWrite:!1,blending:Pn}));return o.scale.set(s,s,1),o.position.set(t,e,n),this.g.add(o),this.halos.push({sp:o,o:a,r:s*.6}),o}shaft(t,e,n,s,r,a,o=.22){let l=new fn(s,r,e,24,1,!0).translate(t,e/2,n),c=new Re({uniforms:{c:{value:new it(a)},o:{value:o}},vertexShader:"varying float vy,vf;void main(){vy=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);vf=abs(dot(n,normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform vec3 c;uniform float o;varying float vy,vf;void main(){gl_FragColor=vec4(c*o*pow(vf,2.5)*(.25+.75*vy),1.);}",blending:Pn,transparent:!0,depthWrite:!1,side:De}),u=new Xt(l,c);return this.g.add(u),u}backdrop(t,e,n,s,r,a,o,l="spires",c=!1){let u=new Xt(new dn(s,r).rotateY(a),new Qe({map:PM(l,this.R(0,999)),color:o,transparent:!0,fog:c,depthWrite:!1}));return u.position.set(t,e,n),u.renderOrder=-2,this.g.add(u),u}embers(t,e,n,s,r,a,o=20,l={}){this.em.push({a:D(t,n,r),b:D(e,s,a),rate:o,up:l.up??.5,c:new it(l.c??"#ff8a3a"),acc:0})}},jm=h(i=>{let t=[];for(let e=0;e<=14;e++){let n=Math.PI-e/14*Math.PI;t.push([Math.cos(n)*i,Math.sin(n)*i])}return t},"semi");function pu(i,t=1.5){let e=i*t,n=e-i,s=Math.acos(n/e),r=[];for(let a=0;a<=8;a++){let o=Math.PI-a/8*(Math.PI-(Math.PI-s));r.push([n+Math.cos(o)*e,Math.sin(o)*e])}for(let a=7;a>=0;a--)r.push([-r[a][0],r[a][1]]);return r}h(pu,"gothic");var yl;function CM(){if(yl)return yl;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=gu(7);for(let n=0;n<46;n++){let s=40+e()*176,r=70+e()*120,a=24+e()*52,o=t.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.09)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256)}return yl=new je(i),yl.userData.keep=1,yl}h(CM,"mistTex");function RM(i,t,e,n){let s=document.createElement("canvas"),r=gu(n+3);s.width=128,s.height=320;let a=s.getContext("2d");if(a.fillStyle=i,a.fillRect(0,0,128,320),a.strokeStyle=t,a.lineWidth=5,a.strokeRect(9,-10,110,322),e==="star"){a.fillStyle=t,a.beginPath();for(let c=0;c<16;c++){let u=c/16*6.283,f=c%2?18:40;a.lineTo(64+Math.sin(u)*f,110-Math.cos(u)*f)}a.fill()}else lu(a,e,64,110,36,t);for(let c=0;c<40;c++)a.fillStyle=`rgba(6,4,3,${r()*.3})`,a.beginPath(),a.arc(r()*128,r()*320,8+r()*40,0,7),a.fill();a.globalCompositeOperation="destination-out",a.beginPath(),a.moveTo(0,322);for(let c=0;c<=128;c+=6)a.lineTo(c,320-r()*70);a.lineTo(128,322),a.fill();let o=new je(s);o.colorSpace=Xe;let l=new ze({map:o,alphaTest:.5,side:De,roughness:.95});return l.userData.t={value:0},l.onBeforeCompile=c=>{c.uniforms.t=l.userData.t,c.vertexShader=`uniform float t;
`+c.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;transformed.z+=sin(t*1.5+uv.y*5.+position.x)*.12*(1.-uv.y);")},l}h(RM,"bannerMat");var Ld={};function PM(i,t){let e=i+(t*7|0)%3;if(Ld[e])return Ld[e];let n=document.createElement("canvas"),s=gu(t+11);n.width=512,n.height=256;let r=n.getContext("2d");if(i==="spires")for(let[l,c,u]of[[0,.55,70],[1,1,50]]){r.fillStyle=`rgba(255,255,255,${c})`;for(let f=0;f<22;f++){let d=f*24+l*11+s()*8,p=7+s()*14,g=u+s()*90;r.fillRect(d,256-g,p,g),r.beginPath(),r.moveTo(d-3,256-g),r.lineTo(d+p/2,256-g-20-s()*40),r.lineTo(d+p+3,256-g),r.fill(),s()<.4&&r.fillRect(d-6,256-g*.5,p+12,6)}}else for(let[l,c,u]of[[.5,120,50],[.8,160,40],[1,200,30]]){r.fillStyle=`rgba(255,255,255,${l})`,r.beginPath(),r.moveTo(0,256);let f=c;for(let d=0;d<=512;d+=8)f=Na(f+(s()-.5)*14,c-u,c+u*.6),r.lineTo(d,f);r.lineTo(512,256),r.fill()}let a=r.createLinearGradient(0,160,0,256);r.globalCompositeOperation="destination-out",a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,.5)"),r.fillStyle=a,r.fillRect(0,0,512,256);let o=new je(n);return o.colorSpace=Xe,o.userData.keep=1,Ld[e]=o}h(PM,"skyline");var Ua=900,Nd=class{static{h(this,"Sparks")}constructor(t){let e=new ue;this.p=new Float32Array(Ua*3),this.c=new Float32Array(Ua*3),this.z=new Float32Array(Ua),e.setAttribute("position",new ie(this.p,3)),e.setAttribute("col",new ie(this.c,3)),e.setAttribute("sz",new ie(this.z,1)),this.u={map:{value:ri},sc:{value:400},fd:{value:.04}},this.m=new Re({uniforms:this.u,vertexShader:"attribute float sz;attribute vec3 col;varying vec3 vc;uniform float sc,fd;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float d=max(-mv.z,.05);gl_PointSize=min(sz*sc/d,256.);vc=col*exp(-fd*fd*d*d);}",fragmentShader:"uniform sampler2D map;varying vec3 vc;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vc*t.a,1.);}",blending:Pn,transparent:!0,depthWrite:!1}),this.o=new Er(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=3,t.add(this.o),this.q=[...Array(Ua)].map(()=>({l:0,m:1,p:D(),v:D(),c:new it,c2:new it,s0:0,s1:0,k:0})),this.i=0}add(t,e,n,s,r,a,o,l=0){let c=this.q[this.i=(this.i+1)%Ua];c.l=c.m=n,c.p.copy(t),c.v.copy(e),c.s0=s,c.s1=r,c.c.copy(a),c.c2.copy(o||a),c.k=l}update(t,e){let{p:n,c:s,z:r}=this;for(let o=0;o<Ua;o++){let l=this.q[o];if(l.l<=0){r[o]&&(r[o]=0);continue}l.l-=t;let c=1-Math.max(0,l.l)/l.m;l.k===1&&(l.v.x+=Math.sin(e*2+o)*t*.4),l.p.addScaledVector(l.v,t),n[o*3]=l.p.x,n[o*3+1]=l.p.y,n[o*3+2]=l.p.z;let u=l.k===2?1:l.k===1?Math.min(1,c*8)*(1-c)*(.6+.4*Math.sin(e*13+o*3)):Math.min(1,c*7)*(1-c)**1.3;s[o*3]=Ji(l.c.r,l.c2.r,c)*u,s[o*3+1]=Ji(l.c.g,l.c2.g,c)*u,s[o*3+2]=Ji(l.c.b,l.c2.b,c)*u,r[o]=Ji(l.s0,l.s1,c)}let a=this.o.geometry.attributes;a.position.needsUpdate=a.col.needsUpdate=a.sz.needsUpdate=!0}};function IM(){let i={zen:{value:new it("#0d1216")},hor:{value:new it("#34403f")},cc:{value:new it("#3a4446")},md:{value:D(.28,.26,-.92).normalize()},moon:{value:0},t:{value:0}},t=new Re({uniforms:i,vertexShader:"varying vec3 vd;void main(){vd=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform vec3 zen,hor,cc,md;uniform float moon,t;varying vec3 vd;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){vec3 d=normalize(vd);float y=d.y;vec3 c=mix(hor,zen,pow(clamp(y,0.,1.),.6));
float md2=dot(d,md);vec3 mc=vec3(.9,.95,1.)*moon;c+=mc*(pow(max(md2,0.),40.)*.25+pow(max(md2,0.),400.)*.4);
if(y>0.){vec2 q=d.xz/(y+.18)*1.4+vec2(t*.01,t*.004);float k=smoothstep(.45,.85,fb(q));float lit=pow(max(md2,0.),6.)*moon;c=mix(c,cc*(1.+lit*1.5),k*.8*smoothstep(0.,.25,y));}
float disc=smoothstep(.99955,.99975,md2)*moon;c=mix(c,vec3(.92,.93,.88),disc);
if(y<0.)c=hor;gl_FragColor=vec4(c,1.);}`,depthWrite:!1,depthTest:!1,side:Rn,fog:!1}),e=new Xt(new ei(80,32,16),t);return e.renderOrder=-10,e.frustumCulled=!1,e}h(IM,"sky");var Fd=["fog","key","rimA","rimB","hs","hg","zen","hor","cc","dust"];function LM(i){let t={};for(let e of Fd)t[e]=new it(i[e]??"#ffffff");for(let e of["den","ki","rai","rbi","hi","moon","exp"])t[e]=i[e];return t}h(LM,"amb");var DM=4,mu=class{static{h(this,"World")}constructor(t,e){this.sc=t,this.L=e,this.root=new qe,this.root.matrixAutoUpdate=!1,t.add(this.root),this.sky=IM(),t.add(this.sky),this.fx=new Nd(this.root),this.pl=[...Array(DM)].map(()=>{let s=new Rr("#ff7a34",0,9,1.7);return t.add(s),s}),this.zones=[],this.legs=[],this.pts=[],this.n=0,this.pose={x:0,z:0,h:0,mx:1},this.leg=0,this.u=0,this.heat=0,this.t=0,this.H=new zt,this.Hi=new zt,this.dust=0;let n=this.add(du);this.a={};for(let s in n.amb)this.a[s]=n.amb[s].clone?n.amb[s].clone():n.amb[s];this.ensure(),this.place()}add(t){let e=this.n++,n=t.fight||t===du?1:this.flip=-(this.flip||-1),s=new Ud(1e3+e*7919),r=t.build(s,e),{x:a,z:o,h:l}=this.pose,c=new zt().makeTranslation(a,0,o).multiply(new zt().makeRotationY(l)).multiply(new zt().makeScale(n,1,1));s.g.add(s.b.mesh(AM(r.c,r.mo))),s.g.matrixAutoUpdate=!1,s.g.matrix.copy(c),this.root.add(s.g);let u=h(y=>D(y[0],y[1]??0,y[2]??y[1]).applyMatrix4(c),"W"),f=h(([y,M])=>D(y,0,M).applyMatrix4(c),"w2"),d=h(y=>l+n*y,"hw"),p={i:e,name:r.name,g:s.g,M:c,Mi:c.clone().invert(),rect:r.rect,amb:LM(r.amb),fires:s.fires.map(y=>({...y,w:y.p.clone().applyMatrix4(c)})),glows:s.glows.map(y=>({...y,w:y.p.clone().applyMatrix4(c)})),embers:s.em.map(y=>({...y,wa:y.a.clone().applyMatrix4(c),wb:y.b.clone().applyMatrix4(c)})),anims:s.anims,halos:s.halos,upd:r.update,cams:(r.cams||[]).map(y=>({...y,w:u(y.p),lw:y.l?u(y.l):null}))};this.zones.push(p);let g=r.path.map(f),v=r.fight?r.path.findIndex(y=>y[0]===r.fight[0]&&y[1]===r.fight[1]):-1;g.forEach((y,M)=>{let w=this.pts[this.pts.length-1];if((!w||w.distanceTo(y)>.25)&&this.pts.push(y),M===v){let S=new Ci(this.pts,!1,"centripetal"),b=S.getLength();S.arcLengthDivisions=Math.ceil(b*24),S.updateArcLengths();let C=d(r.fh||0),_=new zt().makeTranslation(y.x,0,y.z).multiply(new zt().makeRotationY(C));this.legs.push({c:S,len:S.getLength(),F:_,fh:C,zone:p,title:r.title}),this.pts=[y]}});let m=r.exit,x=D(m[0],0,m[1]).applyMatrix4(c);return this.pose={x:x.x,z:x.z,h:d(m[2])},p}ensure(){for(;this.legs.length<this.leg+3;){let e=this.nf||0,n=e%8===7?Km:Cd[e%Cd.length];this.lastF!==void 0&&this.add(Rd[(this.np=(this.np||0)+1)%Rd.length]),this.add(n),this.lastF=e,this.nf=e+1}let t=this.legs[Math.max(0,this.leg-1)].zone.i-2;this.zones=this.zones.filter(e=>e.i>=t?!0:(e.g.removeFromParent(),e.g.traverse(n=>{if(n.geometry&&n.geometry.dispose(),n.material){let s=n.material.map;s&&s!==ri&&!s.userData.keep&&s.dispose(),n.material.dispose()}}),!1))}restart(t=0){for(let e of this.zones)e.g.removeFromParent(),e.g.traverse(n=>{if(n.geometry&&n.geometry.dispose(),n.material){let s=n.material.map;s&&s!==ri&&!s.userData.keep&&s.dispose(),n.material.dispose()}});this.zones=[],this.legs=[],this.pts=[],this.n=0,this.pose={x:0,z:0,h:0,mx:1},this.leg=0,this.u=0,this.flip=void 0,this.np=this.lastF=void 0,this.nf=t,this.add(du),this.ensure(),this.place()}get cur(){return this.legs[this.leg]}at(t=this.u,e=this.cur){let n=Na(t/e.len,0,1),s=e.c.getPointAt(n),r=e.c.getTangentAt(n),a=Math.atan2(r.x,r.z);if(e.len-t<1.2){let o=e.fh-a;o=Math.atan2(Math.sin(o),Math.cos(o)),a+=o*Pd(1-(e.len-t)/1.2)}return{p:s,h:a}}place(){let{p:t,h:e}=this.at();this.hx=t,this.hh=e,this.H.makeTranslation(t.x,0,t.z).multiply(new zt().makeRotationY(e)),this.Hi.copy(this.H).invert(),this.root.matrix.copy(this.Hi),this.root.matrixWorldNeedsUpdate=!0,this.root.updateMatrixWorld(!0),this.sky.quaternion.setFromRotationMatrix(this.Hi)}frame(t,e=new zt){return e.multiplyMatrices(this.Hi,t.F)}toHero(t,e=D()){return e.copy(t).applyMatrix4(this.Hi)}update(t,e){let n=this.t+=t,s=this.heat,r=this.hx,a=this.a,o=0,l={};for(let m of this.zones){let x=r.clone().applyMatrix4(m.Mi),[y,M,w,S]=m.rect,b=Math.max(y-x.x,0,x.x-M),C=Math.max(w-x.z,0,x.z-S),_=Math.hypot(b,C),A=Math.pow(1-Pd(Na(_/5,0,1)),2)+1e-4*Math.exp(-_*.05);if(m.near=_,!(A<1e-6)){o+=A;for(let P of Fd)(l[P]||=new it(0,0,0)).add(m.amb[P].clone().multiplyScalar(A));for(let P of["den","ki","rai","rbi","hi","moon","exp"])l["_"+P]=(l["_"+P]||0)+m.amb[P]*A}}if(o>0){let m=1-Math.exp(-t*3);for(let x of Fd)a[x].lerp(l[x].multiplyScalar(1/o),m);for(let x of["den","ki","rai","rbi","hi","moon","exp"])a[x]=Ji(a[x],l["_"+x]/o,m)}let c=a.fog.clone().lerp(new it("#3a1710"),s),u=this.sc;u.fog.color.copy(c),u.fog.density=a.den*(Ml?.55:1),u.background.copy(c);let f=this.L;f.key.color.copy(a.key).lerp(new it("#ff9a60"),s*.6),f.key.intensity=a.ki,f.rimA.color.copy(a.rimA).lerp(new it("#ff6a30"),s*.8),f.rimA.intensity=a.rai,f.rimB.color.copy(a.rimB),f.rimB.intensity=a.rbi,f.hemi.color.copy(a.hs),f.hemi.groundColor.copy(a.hg),f.hemi.intensity=a.hi,f.gl.toneMappingExposure=a.exp;let d=this.sky.material.uniforms;d.zen.value.copy(a.zen).lerp(new it("#2a0a04"),s),d.hor.value.copy(c),d.cc.value.copy(a.cc).lerp(new it("#5a2010"),s),d.moon.value=a.moon*(1-s),d.t.value=n,this.sky.position.copy(e.position),this.fx.u.fd.value=a.den;for(let m of this.zones){let x=m.near<70;if(m.g.visible=x,!!x){for(let y of m.anims)y(n);for(let y of m.halos){let M=y.sp.getWorldPosition(D()).distanceTo(e.position);y.sp.material.opacity=y.o*Pd(Na((M-y.r*.4)/(y.r*1.2),0,1))}m.upd&&m.upd(m,n,s)}}let p=this.fx,g=[],v=this.hx;for(let m of this.zones)if(!(m.near>45)){for(let x of m.fires){if(x.w.distanceTo(v)>40)continue;for(x.acc=(x.acc||0)+t*(x.t==="t"?16:26)*Math.min(1.5,x.s+.3);x.acc>1;){x.acc--;let w=.09*x.s;p.add(D(x.w.x+(Math.random()-.5)*w*2,x.w.y+Math.random()*.05,x.w.z+(Math.random()-.5)*w*2),D((Math.random()-.5)*.12,(.55+Math.random()*.5)*(.6+x.s*.4)*(1+s*.4),(Math.random()-.5)*.12),.4+Math.random()*.45,.42*x.s*(1+s*.3),.06*x.s,UM,NM),Math.random()<.05&&p.add(x.w.clone().add(D(0,.2*x.s,0)),D((Math.random()-.5)*.5,.8+Math.random(),(Math.random()-.5)*.5),1.4+Math.random(),.035,.02,FM,tg,1)}let M=this.toHero(x.w);g.push({f:x,s:x.i/(1+Math.pow(M.distanceTo(D(0,1,2.2))/x.r,2)*3),hv:M})}for(let x of m.glows){if(x.w.distanceTo(v)>30)continue;let y=.75+.25*Math.sin(n*9+x.ph)*Math.sin(n*5.3+x.ph*2);p.add(x.w,D(0,0,0),t*1.01+.001,x.s*y,x.s*y,x.c.clone().multiplyScalar(.9),null,2)}for(let x of m.embers)if(!(m.near>25))for(x.acc+=t*x.rate;x.acc>1;){x.acc--;let y=D(Ji(x.wa.x,x.wb.x,Math.random()),Ji(x.wa.y,x.wb.y,Math.random()),Ji(x.wa.z,x.wb.z,Math.random()));p.add(y,D((Math.random()-.5)*.3,x.up*(.6+Math.random()*.8),(Math.random()-.5)*.3),3+Math.random()*4,.045,.03,x.c,tg,1)}}for(g.sort((m,x)=>x.s-m.s),this.pl.forEach((m,x)=>{let y=g[x];if(!y){m.intensity=Ji(m.intensity,0,1-Math.exp(-t*6));return}let M=y.f,w=1+Math.sin(n*11+M.ph*4)*.17+Math.sin(n*23+M.ph)*.13;m.userData.f!==M&&(m.userData.f=M,m.intensity*=.5),m.position.copy(y.hv).add(D(0,.35*M.s,0)),m.color.copy(M.c),m.distance=M.r,m.intensity=Ji(m.intensity,M.i*w*(1+s*.8),1-Math.exp(-t*10))}),this.dust+=t*22;this.dust>1;){this.dust--;let m=this.toHeroInv(D((Math.random()-.5)*7,Math.random()*3.6,Math.random()*9-2.5));p.add(m,D((Math.random()-.5)*.08,.04+Math.random()*.1,(Math.random()-.5)*.08),4+Math.random()*3,.03,.03,a.dust.clone().multiplyScalar(.35+s),null,1)}p.update(t,n)}toHeroInv(t){return t.applyMatrix4(this.H)}},UM=new it("#ffc070").multiplyScalar(1.4),NM=new it("#ff3a08").multiplyScalar(.7),FM=new it("#ffb060").multiplyScalar(1.6),tg=new it("#ff4010");var ig=[["hp","Health","More life to lose"],["atk","Attack","Harder cuts"],["sh","Shield","Blocks drain less"],["mg","Magic","Rings charge faster and burn hotter"]],Bd={armor:4,helm:4,sword:4,shield:9,cape:5,ring:0},BM=50;function bl(i,t){return i==="ring"?Zi[t].t/4+Zi[t].e/5*.08:t<20?t/19:.3+(t-20)/9*.7}h(bl,"tier");function Sl(i,t){let e=bl(i,t),n={armor:1,helm:.7,sword:1.1,shield:.7,cape:.35,ring:.9}[i];return Math.round((100+9e3*Math.pow(e,1.7))*n/10)*10}h(Sl,"price");function Od(i,t){let e=bl(i,t);switch(i){case"armor":return{hp:Math.round(10+70*e)};case"helm":return{hp:Math.round(5+35*e),mg:Math.round(2+10*e)};case"sword":return{atk:Math.round(14+60*e)};case"shield":return{sh:Math.round(10+60*e)};case"ring":return{mg:Math.round(4+26*e)};default:return{xp:Math.round(5+20*e)}}}h(Od,"gearStat");var sg=h((i,t)=>Object.entries(Od(i,t)).map(([e,n])=>`+${n} ${{hp:"health",atk:"attack",sh:"shield",mg:"magic",xp:"% XP"}[e]}`).join(" \xB7 "),"statText"),OM=h((i,t)=>Math.round((250+3200*bl(i,t))/10)*10,"masterNeed");function rg(i){let t={lv:1,xp:0,pts:0,st:{hp:0,atk:0,sh:0,mg:0},gold:300,own:null,mx:{},rb:0,deep:0,far:0,kills:0,pot:1};for(let e in t)i[e]===void 0&&(i[e]=t[e]);if(!i.own){i.own={};for(let e in Bd)i.own[e]=[...new Set([Bd[e],i[e]??Bd[e]])]}return i}h(rg,"fresh");var wl=h((i,t,e)=>i.own[t].includes(e),"owns"),Fa=h((i,t,e)=>Math.min(1,(i.mx[t+e]||0)/OM(t,e)),"mastery"),kr=h(i=>Math.round(220*Math.pow(i,1.55)),"xpNeed");function xu(i){let t={};for(let e of["armor","helm","sword","shield","ring","cape"])for(let[n,s]of Object.entries(Od(e,i[e])))t[n]=(t[n]||0)+s;for(let e of["armor","helm","sword","shield","ring"])if(Fa(i,e,i[e])>=1)for(let[n,s]of Object.entries(Od(e,i[e])))t[n]+=Math.round(s*.2);return{hp:80+14*i.st.hp+(t.hp||0),atk:(1+.07*i.st.atk)*(.35+(t.atk||0)/40),sh:60+12*i.st.sh+(t.sh||0),mg:1+.1*i.st.mg+(t.mg||0)/40,xp:1+(t.xp||0)/100}}h(xu,"hero");function zd(i,t){let e=Math.max(1,Math.round(1+t*1.6+i.rb*1.2+(i.lv-1)*.35));return{lv:e,hp:Math.round(1500*(1+.17*(e-1))),dmg:.8+.07*(e-1),speed:Math.min(1.18,1+.012*(e-1))}}h(zd,"foe");function ag(i,t,e){let n=xu(i),r=(80+55*t.lv)*(e?1:.35)+t.parry*8+t.perf*14+t.hits*3;r=Math.round(r*n.xp);let a=Math.round(e?90+65*t.lv+Math.random()*30*t.lv:10*t.lv);return{xp:r,gold:a}}h(ag,"reward");function og(i,t){let e={lv0:i.lv,mastered:[],pts:0};for(i.gold+=t.gold,i.xp+=t.xp;i.lv<BM&&i.xp>=kr(i.lv);)i.xp-=kr(i.lv),i.lv++,i.pts++,e.pts++;for(let n of["armor","helm","sword","shield","ring"]){let s=n+i[n];Fa(i,n,i[n])>=1||(i.mx[s]=(i.mx[s]||0)+t.xp,Fa(i,n,i[n])>=1&&(e.mastered.push(n),i.pts++,e.pts++))}return e}h(og,"pay");var we=Math.random,lg=.012,cg=new zt,Ba=new $e,kd=D(0,1,0),Vd=D(),_u=new zt().makeScale(0,0,0);function kM(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=i,s=h(()=>(n=n*16807%2147483647)/2147483647,"r");e.fillStyle="#fff";let r=h((a,o,l)=>{e.beginPath(),e.arc(a,o,l,0,7),e.fill()},"b");for(let a=0;a<14;a++)r(64+(s()-.5)*26,64+(s()-.5)*26,7+s()*9);for(let a=0;a<17;a++){let o=s()*6.28,l=18+s()*40,c=1+s()*3.4;e.beginPath(),e.moveTo(64+Math.cos(o-.12)*14,64+Math.sin(o-.12)*14),e.quadraticCurveTo(64+Math.cos(o)*l*.6,64+Math.sin(o)*l*.6,64+Math.cos(o)*l,64+Math.sin(o)*l),e.lineTo(64+Math.cos(o+.12)*14,64+Math.sin(o+.12)*14),e.fill(),r(64+Math.cos(o)*l,64+Math.sin(o)*l,c)}for(let a=0;a<20;a++){let o=s()*6.28,l=34+s()*27;r(64+Math.cos(o)*l,64+Math.sin(o)*l,.6+s()*1.8)}return new je(t)}h(kM,"splatTex");var vu=class{static{h(this,"Gore")}constructor(t,e){this.sc=t,this.sfx=e,this.on=!0;let n=this.N=460;this.d=[...Array(n)].map(()=>({l:0,p:D(),v:D(),s:1})),this.i=0;let s=this.mat=new ze({color:"#640505",roughness:.34,metalness:0,envMapIntensity:.6});this.im=new Xs(new Zs(1,1),s,n),this.im.frustumCulled=!1,this.im.count=1,this.im.setMatrixAt(0,_u),t.add(this.im),this.M=54,this.dec=[3,11,29,71].map((r,a)=>{let o=new Xs(new dn(1,1).rotateX(-Math.PI/2),new Vo({color:"#4d0303",specular:"#1c0e0c",shininess:70,alphaMap:kM(r*991),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-a,polygonOffsetUnits:-2}),this.M);return o.frustumCulled=!1,o.count=1,o.setMatrixAt(0,_u),o.receiveShadow=!0,o.renderOrder=1,o.n=0,o.g=[],t.add(o),o}),this.dk=0,this.chunks=[],this.em=[],this.sn=[]}drop(t,e,n=1){if(!this.on)return;let s=this.d[this.i=(this.i+1)%this.N];s.l=1.6,s.p.copy(t),s.v.copy(e),s.s=n,s.h=we()<.5}spray(t,e,n,s=3,r=1){for(let a=0;a<e;a++){let o=.25+we()*1;this.drop(t.clone().add(D((we()-.5)*.08,(we()-.5)*.08,(we()-.5)*.08)),n.clone().multiplyScalar(s*o).add(D((we()-.5)*s*.55,(we()-.3)*s*.5,(we()-.5)*s*.55)),r*(.35+we()*we()*1.5))}}splat(t,e,n,s=0){if(!this.on)return;let r=this.dec[this.dk=(this.dk+1)%4],a=r.n=(r.n+1)%this.M;r.count=Math.max(r.count,a+1);let o=we()*6.28,l=n*(.8+we()*.5),c=h(u=>{r.setMatrixAt(a,cg.compose(Vd.set(t,lg,e),Ba.setFromAxisAngle(kd,o),D(l*u,1,n*u))),r.instanceMatrix.needsUpdate=!0},"put");s&&r.g.push({t:0,d:s,put:c}),c(s?.15:1)}emit(t,e,n,s,r){this.em.push({f:t,rate:e,l:n,m:n,sp:s,dir:r,a:0,t:0})}sinew(t,e,n,s=9){if(this.on)for(let r=0;r<s;r++){let a=new Xt(new fn(.0022+we()*.004,.0022+we()*.004,1,5),this.mat),o=h(()=>D((we()-.5)*n*1.5,(we()-.5)*n*1.5,(we()-.5)*n*1.5),"f");this.sc.add(a),this.sn.push({o:a,a:t,b:e,fa:o(),fb:o(),m:.1+we()*.26})}}chunk(t,e,n,s,{r=.08,axis:a=null,bleed:o=0,snd:l="fall",cut:c=null}={}){t.position.copy(e),this.sc.add(t),t.castShadow=!0,this.chunks.push({o:t,v:n.clone(),w:s.clone(),r,axis:a,bleed:o,snd:l,cut:c,b:0,rest:!1,e:0})}reset(){for(let t of this.sn)t.o.removeFromParent();this.sn=[];for(let t of this.chunks)t.o.removeFromParent(),t.o.traverse(e=>e.geometry&&e.geometry.dispose());this.chunks=[],this.em=[];for(let t of this.d)t.l=0;for(let t of this.dec)t.g=[],t.n=0,t.count=1,t.setMatrixAt(0,_u),t.instanceMatrix.needsUpdate=!0}update(t){let e=0;for(let n of this.d){if(n.l<=0)continue;if(n.l-=t,n.v.y-=9.8*t,n.v.multiplyScalar(Math.exp(-t*.5)),n.p.addScaledVector(n.v,t),n.p.y<lg){n.l=0,(n.h||n.s>.7)&&this.splat(n.p.x,n.p.z,(.07+.15*n.s)*(.8+we()*.6));continue}if(this.eye&&n.p.distanceToSquared(this.eye)<.16)continue;let s=n.v.length(),r=this.eye?.0042*Math.min(1.9,n.s):.007*n.s;Ba.setFromUnitVectors(kd,Vd.copy(n.v).multiplyScalar(1/Math.max(.01,s))),this.im.setMatrixAt(e++,cg.compose(n.p,Ba,this.eye?D(r*.72,r*(1.05+s*1.5*(n.h?1:.35)),r*.72):D(r*.8,r*(1.1+s*1.15),r*.8)))}e||this.im.setMatrixAt(e++,_u),this.im.count=e,this.im.instanceMatrix.needsUpdate=!0;for(let n of this.dec)n.g=n.g.filter(s=>{s.t+=t;let r=Math.min(1,s.t/s.d);return s.put(.15+.85*(1-(1-r)**2)),r<1});this.em=this.em.filter(n=>{n.l-=t,n.t+=t;let s=Math.max(0,n.l/n.m),r=.25+.75*Math.pow(Math.max(0,Math.sin(n.t*8.5)),2);for(n.a+=n.rate*s*r*t;n.a>1;){n.a--;let a=n.f(),o=n.dir();this.drop(a,o.multiplyScalar(n.sp*(.35+.65*s)*r*(.7+we()*.5)).add(D((we()-.5)*.5,(we()-.5)*.5,(we()-.5)*.5)),.5+we()*.9)}return n.l>0}),this.sn=this.sn.filter(n=>{let s=n.a().add(n.fa),r=n.b().add(n.fb),a=r.clone().sub(s),o=a.length();if(o>n.m||!this.on){n.o.removeFromParent();for(let c=0;c<5;c++)this.drop(s.clone().lerp(r,c/4),D((we()-.5)*.5,we()*.4,(we()-.5)*.5),.4+we()*.6);return!1}n.o.position.copy(s).lerp(r,.5),n.o.quaternion.setFromUnitVectors(kd,a.multiplyScalar(1/Math.max(o,1e-4)));let l=1.3-.9*o/n.m;return n.o.scale.set(l,o,l),!0});for(let n of this.chunks){if(n.rest)continue;let s=n.o;n.v.y-=9.8*t,s.position.addScaledVector(n.v,t);let r=n.w.length()*t;if(r>1e-5&&s.quaternion.premultiply(Ba.setFromAxisAngle(Vd.copy(n.w).normalize(),r)),n.bleed&&this.on&&!n.b&&we()<t*70&&this.drop(n.cut?s.localToWorld(n.cut.clone()):s.position.clone(),n.v.clone().multiplyScalar(.4).add(D(we()-.5,we()*.6,we()-.5)),.5+we()),s.position.y<n.r){if(s.position.y=n.r,n.v.y<-.5){n.b++;let a=Math.min(1,-n.v.y/4);this.sfx.play(n.snd,n.b>1?.35*a+.1:.9*a+.1,n.b>1?1.15:1),this.sfx.play("gore",n.bleed?.5*a:0),n.bleed&&this.splat(s.position.x,s.position.z,.22+.16*we())}n.v.y*=-.3,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55)}if(s.position.y<=n.r+.002){let a=Math.exp(-t*5);if(n.v.x*=a,n.v.z*=a,n.w.multiplyScalar(a),n.axis){let o=n.axis.clone().applyQuaternion(s.quaternion),l=o.clone().setY(0).normalize();Ba.setFromUnitVectors(o,l);let c=Ba.clone();s.quaternion.premultiply(new $e().slerp(c,1-Math.exp(-t*9)))}if(Math.hypot(n.v.x,n.v.z)<.05&&Math.abs(n.v.y)<.3&&n.w.length()<.25&&(n.e+=t)>.35&&(n.rest=!0,n.bleed)){let o=n.cut?s.localToWorld(n.cut.clone()):s.position;this.splat(o.x,o.z,.55*n.bleed,5),this.splat(o.x+.06,o.z-.05,.4*n.bleed,7)}}}}};function za(i,t,e,n){let s=i.attributes.skinIndex,r=i.attributes.skinWeight,a=i.attributes.position,o=new Set(e.map(g=>t.findIndex(v=>v.name===g))),l=a.count,c=new Uint8Array(l);for(let g=0;g<l;g++){let v=0;for(let m=0;m<4;m++)o.has(s.getComponent(g,m))&&(v+=r.getComponent(g,m));c[g]=v>.5&&(!n||n(a.getX(g),a.getY(g),a.getZ(g)))?1:0}let u=[],f=[],d=i.index.array;for(let g=0;g<d.length;g+=3)(c[d[g]]+c[d[g+1]]+c[d[g+2]]>1?f:u).push(d[g],d[g+1],d[g+2]);let p=h(g=>{let v=new ue;for(let m in i.attributes)v.setAttribute(m,i.attributes[m]);return v.setIndex(g),v},"mk");return{keep:p(u),cut:p(f)}}h(za,"split");function yu(i,t,e,n){let s=t.index.array,r=new Map,a=[],o=[];for(let p of s)r.has(p)||(r.set(p,a.length),a.push(p)),o.push(r.get(p));let l=new Float32Array(a.length*3),c=D();i.updateMatrixWorld(!0),i.skeleton.update();let u=i.geometry.attributes;a.forEach((p,g)=>{c.fromBufferAttribute(u.position,p),i.applyBoneTransform(p,c),c.applyMatrix4(i.matrixWorld).sub(e).toArray(l,g*3)});let f=new ue;f.setAttribute("position",new ie(l,3));for(let p of["duv","aux","uv"])if(u[p]){let g=u[p].itemSize,v=new Float32Array(a.length*g);a.forEach((m,x)=>{for(let y=0;y<g;y++)v[x*g+y]=u[p].getComponent(m,y)}),f.setAttribute(p,new ie(v,g))}f.setIndex(o),f.computeVertexNormals();let d=new Xt(f,n);return d.receiveShadow=!0,d}h(yu,"freeze");function Tl(i,t=1,e=.34){let n=t*7919,s=h(()=>(n=n*16807%2147483647)/2147483647,"rn"),r=new ei(i,22,12,0,7,0,Math.PI*.62),a=r.attributes.position,o=new Float32Array(a.count*3),l=new it,c=[...Array(7)].map(()=>[s()*6.28,2+s()*5|0,s()]);for(let d=0;d<a.count;d++){let p=a.getX(d),g=a.getY(d),v=a.getZ(d),m=Math.atan2(v,p),x=Math.hypot(p,v)/i,y=0;for(let[M,w,S]of c)y+=Math.sin(m*w+M+x*9*S)*.14*S;a.setY(d,g*.3+y*i*.55*(1-x*x*.5)+(x>.8?(s()-.2)*i*.35:0)),l.set(x>.86?"#6b2a1c":y>.12?"#7c1410":y<-.12?"#2a0304":"#4e0907"),o.set([l.r,l.g,l.b],d*3)}r.setAttribute("color",new ie(o,3)),r.computeVertexNormals();let u=new qe,f=new Xt(r,new ze({vertexColors:!0,roughness:.2,side:De,emissive:"#160000"}));u.add(f);for(let d of e>.3?[-.22,.26]:[0]){let p=new Xt(new fn(i*.17,i*.19,i*.55,9),new ze({color:"#b39c7c",roughness:.5}));p.position.set(d*i*1.1,i*.32,0),p.rotation.z=(s()-.5)*.4,u.add(p);let g=new Xt(new qs(i*.11,8).rotateX(-Math.PI/2),new ze({color:"#4a0d0a",roughness:.4}));g.position.set(d*i*1.1-Math.sin(p.rotation.z)*i*.28,i*.32+i*.283,0),g.rotation.z=p.rotation.z,u.add(g)}return u}h(Tl,"stump");var Oa=h((i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},"un");async function hg(){let[i,t]=await Promise.all([fetch("d/face.json").then(a=>a.json()),(async()=>{let a=new Image;return a.src="d/face.webp",await a.decode(),a})()]),e=new ue,n=Oa(i.r,Int8Array),s=new Float32Array(n.length);for(let a=0;a<n.length;a++)s[a]=n[a]/127;e.setAttribute("position",new ie(Oa(i.p,Float32Array),3)),e.setAttribute("normal",new ie(s,3)),e.setAttribute("uv",new ie(Oa(i.u,Float32Array),2)),e.setAttribute("skinIndex",new ie(Oa(i.s,Uint8Array),4)),e.setAttribute("skinWeight",new ie(Oa(i.w,Uint8Array),4,!0)),e.setIndex(new ie(Oa(i.i,Uint16Array),1));let r=h((a,o)=>{let l=document.createElement("canvas");l.width=t.width/2,l.height=t.height,l.getContext("2d").drawImage(t,-a*t.width/2,0);let c=new je(l);return c.flipY=!1,c.anisotropy=4,o&&(c.colorSpace=Xe),c},"half");return{g:e,m:new ze({map:r(0,1),normalMap:r(1),color:"#a39a94",envMapIntensity:.55,normalScale:new et(.75,-.75),roughness:.56,metalness:0,side:De})}}h(hg,"loadFace");var ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{static{h(this,"Pass")}constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},VM=new tr(-1,1,1,-1,0,1),Gd=class extends ue{static{h(this,"FullscreenTriangleGeometry")}constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},GM=new Gd,ar=class{static{h(this,"FullScreenQuad")}constructor(t){this._mesh=new Xt(GM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,VM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Va=class extends ai{static{h(this,"ShaderPass")}constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ys.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ar(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Al=class extends ai{static{h(this,"MaskPass")}constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Mu=class extends ai{static{h(this,"ClearMaskPass")}constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var bu=class{static{h(this,"EffectComposer")}constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new et);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Va(ka),this.copyPass.material.blending=mi,this.timer=new qo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Al!==void 0&&(a instanceof Al?n=!0:a instanceof Mu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Su=class extends ai{static{h(this,"RenderPass")}constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new it}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var ug={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ga=class i extends ai{static{h(this,"UnrealBloomPass")}constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new it(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,a,{type:tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new ln(r,a,{type:tn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new ln(r,a,{type:tn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=ug;this.highPassUniforms=ys.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ys.clone(ka.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new it,this._oldClearAlpha=1,this._basic=new Qe,this._fsQuad=new ar(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ga.BlurDirectionX=new et(1,0);Ga.BlurDirectionY=new et(0,1);var El={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var wu=class extends ai{static{h(this,"OutputPass")}constructor(){super(),this.isOutputPass=!0,this.uniforms=ys.clone(El.uniforms),this.material=new ba({name:El.name,uniforms:this.uniforms,vertexShader:El.vertexShader,fragmentShader:El.fragmentShader}),this._fsQuad=new ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ko&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rt=h(i=>document.querySelector(i),"$"),gn=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),Ye=h((i,t,e)=>i+(t-i)*e,"lerp"),Ot=Math.random,fg=h(i=>i[Math.floor(Ot()*i.length)],"pick"),or=h(i=>i*i*(3-2*i),"sm"),HM=[["hero","Hero"],["armor","Armor"],["helm","Helmets"],["sword","Swords"],["shield","Shields"],["cape","Capes"],["ring","Rings"]],bg={},Sg="cinderhold.duel1",Dl=new URLSearchParams(location.search).get("demo"),K={armor:4,helm:4,sword:4,shield:9,cape:5,ring:0,hints:1,snd:1,gore:1,seen:0,wins:0,best:0};try{Dl===null&&(K={...K,...JSON.parse(localStorage.getItem(Sg)||"{}")})}catch{}rg(K);var Ni=h(()=>{if(Dl!==null){K.deep=0;return}try{localStorage.setItem(Sg,JSON.stringify(K))}catch{}},"save"),Dn=new su({canvas:Rt("#gl"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!navigator.webdriver});Dn.toneMapping=Lr;Dn.toneMappingExposure=1.16;Dn.shadowMap.enabled=!0;Dn.shadowMap.type=Ir;var En=new wr,An=new Cn(50,1,.08,90);En.fog=new yo("#34403f",.045);En.background=new it("#34403f");var wg=new ln(4,4,{type:tn,samples:4}),Hr=new bu(Dn,wg);Hr.addPass(new Su(En,An));var s0=new Ga(new et(128,128),.3,.55,1.15);Hr.addPass(s0);Hr.addPass(new wu);var Rl=new Va({uniforms:{tDiffuse:{value:null},t:{value:0},f:{value:0},h:{value:0},z:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,f,h,z;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 q=u-.5;vec3 c=texture2D(tDiffuse,u).rgb;if(z>.004){for(int i=1;i<5;i++)c+=texture2D(tDiffuse,u-q*z*float(i)*.06).rgb;c/=5.;}float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.88-h*.45);c=mix(c*vec3(.93,1.,1.04),c*vec3(1.06,1.,.92),smoothstep(.1,.7,l));c=(c-.5)*1.09+.5;float v=dot(q,q);c*=1.-v*1.05;c=mix(c,vec3(.30,.02,.0),h*smoothstep(.12,.5,v)*.8);c+=(n(u*917.+t)-.5)*.035;gl_FragColor=vec4(c+f,1.);}"});Hr.addPass(Rl);var Xn=1,qn=1,As=Math.min(devicePixelRatio||1,2),zn=!0,Kd=!0;function Lu(){Xn=innerWidth||1,qn=innerHeight||1,zn=qn>Xn*.95,Dn.setPixelRatio(As),Dn.setSize(Xn,qn,!1),Hr.setPixelRatio(As),Hr.setSize(Xn,qn),s0.setSize(Xn*As*.5,qn*As*.5),An.aspect=Xn/qn}h(Lu,"size");addEventListener("resize",Lu);var yi=new Pr("#ffe0bf",3.3);yi.position.set(2.8,5,-2.6);yi.target.position.set(0,.9,1);yi.castShadow=!0;yi.shadow.mapSize.set(1024,1024);Object.assign(yi.shadow.camera,{left:-3,right:3,top:3,bottom:-2.4,near:.5,far:13});yi.shadow.bias=-.0012;yi.shadow.normalBias=.03;yi.shadow.radius=3;var r0=new Pr("#bfe0e6",3);r0.position.set(-3.2,3,5);var a0=new Pr("#ffc48a",1.9);a0.position.set(3.6,2.4,5);var Tg=new Wo("#9fb2b4","#33281f",.95);En.add(yi,yi.target,r0,a0,Tg);var Wa,fe,mt,q,mn,Hd,Wd,lr=new qe;lr.matrixAutoUpdate=!1;En.add(lr);var Wr=null,pr=!1,Pl=!0,Qd=!1,o0=!1,Du=0,dg=0,pg=null,Vr=new Map,Xd={},Ha=h(i=>fetch("d/"+i+".json").then(t=>{if(!t.ok)throw Error(i);return t.json()}),"J"),WM=h(i=>Xd[i]||(Xd[i]=Ha(i).catch(t=>{throw delete Xd[i],t})),"pk");async function XM(i,t){let e=i+t;if(!Vr.has(e)){let n=(async()=>{let r=i==="armor"?await Ha("fa"+t):(await WM(i+"_"+(t/10|0)))[t%10];return{j:r,g:await ou(r)}})();Vr.set(e,n),n.catch(()=>Vr.delete(e));let s=[...Vr.keys()].filter(r=>r.startsWith("armor")&&r!=="armor19");if(s.length>4)for(let r of s.slice(0,-3))Vr.get(r).then(a=>a.g.dispose()),Vr.delete(r)}return Vr.get(e)}h(XM,"asset");var qM=ye.lf+1,YM=ye.rf+1,qd={spi:.014,che:.028,nec:.045,hea:.06,lc:.03,rc:.03,rh:.024,rp:.03,d:.024,ed:.024,lh:.024,lp:.03,n:.03},ZM=[...new Set(Object.values(qd))].map(i=>({l:i,ch:Object.keys(qd).filter(t=>qd[t]===i),buf:new Float32Array(Je)})),$M=new Set(["kill","die","kneel","impaled","topple","roar","salute","maim","bare","rise","walk","stand"]),Mn={t:D(),p:D(),d:D(),f:D(),q:new $e,pq:new $e,dq:new $e,id:new $e},Uu=class extends uu{static{h(this,"Fighter")}constructor(t,e,n,s){super(JSON.parse(JSON.stringify(t)),e),this.set=n,this.p=new Float32Array(Je),this.fr=new Float32Array(Je),this.sm=new Float32Array(Je),this.on={},this.mats=[],$i(n.guard,0,this.p),this.root.rotation.y=s,En.add(this.root),this.hist=[],this.play("guard",{fade:0})}play(t,e={}){if(!this.set[t])throw Error(t);this.c=this.set[t],this.n=t,this.t=e.at||0,this.fd=e.fade??.1,this.sp=e.speed||1,this.warp=e.warp||0,this.then=e.then||null,this.tr=0,$i(this.c,this.t,this.sm);let n=Je-1,s=this.pd||.016;this.ft=0,this.off||(this.off=new Float32Array(Je),this.vel=new Float32Array(Je),this.pp=new Float32Array(Je));for(let a=0;a<Je;a++)this.off[a]=this.p[a]-this.sm[a],this.vel[a]=this.ran>1&&this.fd?gn((this.p[a]-this.pp[a])/s,-700,700)*.8:0;let r=this.off[n];Math.abs(r)>180&&(this.off[n]=r-360*Math.sign(r)),this.vel[n]=0}anim(t){if(t<=0)return;let e=this.c,n=t*this.sp;if(this.warp&&this.t<e.wind?(n=t*e.wind/this.warp,this.t=this.t+n>e.wind?e.wind+(this.t+n-e.wind)*this.warp/e.wind:this.t+n):this.t+=n,this.t>=e.len){if(e.loop)this.t%=e.len;else if(!e.hold){let o=this.then;this.play("guard",{fade:.26}),o&&o()}}this.ft+=t,this.pp.set(this.p),this.pd=t,this.ran=(this.ran||0)+1;let s=Math.min(this.t,this.c.len);if($i(this.c,s,this.sm),this.lag!==0)for(let o of ZM){let l=s-o.l*(this.lag||1);l<0&&(l=this.c.loop?l+this.c.len:0),$i(this.c,l,o.buf);for(let c of o.ch){let u=ye[c];this.sm[u]=o.buf[u],this.sm[u+1]=o.buf[u+1],this.sm[u+2]=o.buf[u+2]}}let r=this.fd?5.6/this.fd:0,a=r?Math.exp(-r*this.ft):0;for(let o=0;o<Je;o++)this.p[o]=this.sm[o]+(a>1e-4?a*(this.off[o]+(this.vel[o]+r*this.off[o])*this.ft):0);this.maim&&this.lame(),this.springs(t),this.solve(this.p),this.g.rotation.y=this.p[Je-1]*Math.PI/180,this.root.updateMatrixWorld(!0),this.look(t);for(let o of[qM,YM]){let l=this.p[o];l>.118?this["u"+o]=1:this["u"+o]&&l<.095&&(this["u"+o]=0,this.foot&&this.foot())}}look(t){let e=this.foe;if(!e)return;let n=$M.has(this.n)?0:1;if(this.lw=(this.lw??n)+(n-(this.lw??n))*Math.min(1,t*7),this.lw<.02)return;let s=this.b;e.b.head.getWorldPosition(Mn.t);for(let[r,a,o]of[["neck",.4,.45],["head",1,.6]]){let l=s[r];l.getWorldPosition(Mn.p),l.getWorldQuaternion(Mn.q),Mn.f.set(0,0,1).applyQuaternion(Mn.q),Mn.d.subVectors(Mn.t,Mn.p).normalize(),Mn.dq.setFromUnitVectors(Mn.f,Mn.d);let c=2*Math.acos(Math.min(1,Math.abs(Mn.dq.w)));if(c<1e-4)continue;let u=Math.min(c,o)/c*a*this.lw*.85;Mn.dq.slerp(Mn.id,1-u),Mn.q.premultiply(Mn.dq),l.parent.getWorldQuaternion(Mn.pq),l.quaternion.copy(Mn.pq.invert().multiply(Mn.q)),l.updateMatrixWorld(!0)}}toHit(){let t=this.c;return this.t<t.wind&&this.warp?(t.wind-this.t)/t.wind*this.warp+(t.hit-t.wind):t.hit-this.t}lame(){let t=this.p,e=ye;if(t[e.two]=0,t[e.che+2]+=4,this.c.own&&this.ft>.1)return;let n=this.c.own?this.ft*10:1,s=e.rh,r=[.47-(t[s]+.24)*.18,1.12+(t[s+1]-1.06)*.28,.04-(t[s+2]-.3)*.75],a=[.7,-.35,-.55],o=[1,0,.3];for(let l=0;l<3;l++)t[e.lh+l]=Ye(r[l],t[e.lh+l],this.c.own?n:0),t[e.lp+l]=a[l],t[e.n+l]=o[l]}at(t,e=0){let n=D();return this.b[t].getWorldPosition(n),n.y+=e,n}blade(t){let e=D(0,.078+t*this.len,0);return this.sword.localToWorld(e)}skin(t,e,n){let s=new So(t,e);return s.frustumCulled=!1,s.castShadow=!!n,s.receiveShadow=!0,this.g.add(s),s.bind(this.skel,new zt),s}async wear(t,e,n){let s=this.on["_"+t]=(this.on["_"+t]||0)+1,r=await XM(t,e);if(s!==this.on["_"+t])return;let a=n?{...r.j,...n(r.j)}:r.j,o=Br(a),l;a.sk?l=this.skin(r.g,o,t==="helm"):(l=new Xt(t==="sword"&&!r.g.userData.fat?(r.g.userData.fat=1,Xm(r.g)):r.g,o),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,(t==="sword"?this.sword:this.shield).add(l)),this.on[t]&&(this.on[t].removeFromParent(),this.on[t].material.dispose()),this.on[t]=l,l.userData.j=a,t==="sword"&&(r.g.computeBoundingBox(),this.len=r.g.boundingBox.max.y-.078),t==="shield"&&this.mountShield(a)}},Nu=class{static{h(this,"Trail")}constructor(t){this.N=44;let e=this.N,n=new ue;this.P=new Float32Array(e*6),this.C=new Float32Array(e*6),n.setAttribute("position",new ie(this.P,3)),n.setAttribute("color",new ie(this.C,3));let s=[];for(let r=0;r<e-1;r++)s.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);n.setIndex(s),this.m=new Xt(n,new Qe({vertexColors:!0,blending:Pn,side:De,transparent:!0,depthWrite:!1})),this.m.frustumCulled=!1,En.add(this.m),this.h=[],this.col=new it(t),this.k=0}step(t,e,n){let s=t.blade(0),r=t.blade(1).sub(s),a=r.length();r.normalize(),this.k=Ye(this.k,e?1:0,1-Math.exp(-n*(e?45:16)));let o=this.h[0],l=h((u,f,d)=>this.h.unshift([u.clone().addScaledVector(f,a*.35),u.clone(),u.clone().addScaledVector(f,a),d,f.clone()]),"put");if(o){let u=o[4].angleTo(r),f=Math.min(14,Math.ceil(u/.1)),d=D().crossVectors(o[4],r);if(d.lengthSq()>1e-8){d.normalize();for(let p=1;p<f;p++){let g=p/f;l(o[1].clone().lerp(s,g),o[4].clone().applyAxisAngle(d,u*g),this.k)}}}for(l(s,r,this.k),this.acc=(this.acc||0)+n;this.acc>1/60;)this.acc-=1/60,this.h.length>3&&!e&&(this.h.length=Math.max(2,this.h.length-3));this.h.length=Math.min(this.h.length,this.N);let c=this.col;for(let u=0;u<this.N;u++){let f=this.h[Math.min(u,this.h.length-1)],d=u>=this.h.length?0:f[3]*Math.pow(1-u/this.N,1.6)*.62;f[0].toArray(this.P,u*6),f[2].toArray(this.P,u*6+3),this.C.set([0,0,0,c.r*d,c.g*d,c.b*d],u*6)}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.color.needsUpdate=!0}},Ag,hr,Bl=320,Ul=new ue,Eg=new Float32Array(Bl*6),Cu=new Float32Array(Bl*6),Cg=[...Array(Bl)].map(()=>({l:0,p:D(),v:D(),c:new it,m:1}));Ul.setAttribute("position",new ie(Eg,3));Ul.setAttribute("color",new ie(Cu,3));var Rg=new Ao(Ul,new va({vertexColors:!0,blending:Pn,transparent:!0,depthWrite:!1}));Rg.frustumCulled=!1;En.add(Rg);var mg=0;function Ui(i,t,e,n,s,r=9){let a=new it(e);for(let o=0;o<t;o++){let l=Cg[mg=(mg+1)%Bl];l.l=l.m=.22+Ot()*.5,l.g=r,l.p.copy(i),l.v.set(Ot()-.5,Ot()-.3,Ot()-.5).normalize().multiplyScalar(n*(.25+Ot())),s&&l.v.addScaledVector(s,n*(.4+Ot()*.8)),l.c.copy(a).multiplyScalar(1.5+Ot()*2.5)}}h(Ui,"sparks");function JM(i){for(let t=0;t<Bl;t++){let e=Cg[t],n=t*6;if(e.l>0){e.l-=i,e.v.y-=e.g*i,e.p.addScaledVector(e.v,i),e.p.y<.015&&(e.p.y=.015,e.v.y*=-.35,e.v.x*=.6,e.v.z*=.6);let s=Math.max(0,e.l/e.m);Eg.set([e.p.x,e.p.y,e.p.z,e.p.x-e.v.x*.028,e.p.y-e.v.y*.028,e.p.z-e.v.z*.028],n),Cu.set([e.c.r*s,e.c.g*s,e.c.b*s,e.c.r*s*.1,e.c.g*s*.06,e.c.b*s*.04],n)}else Cu[n]&&Cu.fill(0,n,n+6)}Ul.attributes.position.needsUpdate=Ul.attributes.color.needsUpdate=!0}h(JM,"stepSparks");var jd=[];function es(i,t,e,n=.14){let s=jd.find(r=>r.l<=0);s||(s={s:new di(new jn({map:ri,blending:Pn,depthWrite:!1,depthTest:!1,transparent:!0}))},En.add(s.s),jd.push(s)),s.s.position.copy(i),s.s.material.color.set(e),s.l=s.m=n,s.z=t,s.s.visible=!0}h(es,"flash");var t0=h((i,t,e)=>{for(let n=0;n<t;n++)mn.puff(i.clone().add(D((Ot()-.5)*.2,(Ot()-.5)*.2,(Ot()-.5)*.2)),D((Ot()-.5)*1.4,.3+Ot()*1.3,(Ot()-.5)*1.4).add(e||D()),Ot()<.5?"#ff7a30":"#ffb468",.028+.035*Ot(),.5+Ot()*.6,1.2,1.5)},"ash"),ji=2.12,Ct="load",E=null,Pe=0,ts=0,Ru=0,Pg=1,nn=0,cr=D(),Tu=0,ur=0,Ol=!1,ns=h(i=>{try{navigator.vibrate&&K.snd&&navigator.vibrate(i)}catch{}},"buzz"),KM=[[["L"],["R"],["D"],["L","R"],["kick"],["U","D"],["L","R","D"]],[["L","R","L"],["R","U","R"],["L","lunge"],["U","spin"],["R","kick","L"],["lunge","L","R"]],[["L","R","L","R"],["lunge","R","lunge"],["spin","L","R"],["D","U","D"],["R","lunge","spin"],["U","D","lunge"],["kick","D","L"]]],QM=[[1.12,.86],[1,.76],[.9,.68]],Xa=.42,jM=.54,tb=.15,Ig=[6,6,5],Fu=[2,2,1],eb=[1.75,1.6,1.5],Bu={L:"L",R:"R",D:"U",U:"D"},Lg={L:"parried",R:"recR",D:"recD",U:"recU"};var nb=[{s:"LRL",n:"Crosswind",m:1.8},{s:"RLR",n:"Riptide",m:1.8},{s:"UDU",n:"Hammerfall",m:2.1},{s:"LRD",n:"Guillotine",m:2.4},{s:"RLU",n:"Skybreaker",m:2.4},{s:"LRUD",n:"Requiem",m:3.4}],kn=h((i,t="",e=900)=>{let n=Rt("#msg");n.textContent=i,n.className="on "+t,clearTimeout(kn.t),kn.t=setTimeout(()=>n.className="",e)},"msg"),oi=h(i=>{let t=Rt("#hint");i&&t.textContent!==i&&(t.textContent=i),t.classList.toggle("on",!!i)},"hint"),Dg=h(i=>{let t=i.clone().project(An);return[(t.x*.5+.5)*Xn,(-t.y*.5+.5)*qn]},"proj");function Es(i,t,e=""){let[n,s]=Dg(i),r=document.createElement("b");r.className="num "+e,r.textContent=t,r.style.left=gn(n+(Ot()-.5)*60,44,Xn-44)+"px",r.style.top=gn(s-20-Ot()*36,70,qn-200)+"px",Rt("#nums").append(r),setTimeout(()=>r.remove(),900)}h(Es,"num");function Ug(i){let t=xu(K),e=zd(K,K.deep);e.hp=Math.round(e.hp*(sn.hp||1)),E={H:t,F:e,hmax:t.hp,gmax:t.sh,bmax:e.hp,hp:t.hp,g:t.sh,mg:.35,bhp:e.hp,ph:0,poise:0,st:"intro",t:0,q:[],at:null,dodge:-9,block:!1,lock:0,par:null,seq:"",seqT:0,next:null,busy:0,blk:0,oh:0,def:0,push:0,parry:0,perf:0,hits:0,took:0,time:0,last:null},e.speed*=sn.sp,e.dmg*=sn.dm,Rt("#top b").textContent=sn.n+", "+(sn.t||Wr?.title||"The Hollow Crown").replace(/^The /,"the "),Rt("#lvb").textContent="Level "+e.lv,mt.root.position.set(0,0,0),q.root.position.set(0,0,ji);for(let n of[mt,q])n.add.forEach(s=>s.set(0,0,0)),n.av.forEach(s=>s.set(0,0,0));i||(mt.play("guard",{fade:0}),q.play("guard",{fade:0})),zl(!1),Wa.heat=0,$a=0,c0(),Ps()}h(Ug,"reset");var $a=0,Cs=!1,l0=[],xn=null,Ou=h(i=>{l0=i,xn=null,Ng(),Rt("#hud").classList.add("cine")},"play3");function Ng(){let i=l0.shift();if(!i){xn=null,Ct==="fight"&&Rt("#hud").classList.remove("cine");return}xn={d:i[0],k:i[1],f:i[2],c:i[3],l:i[4],on:i[5],t:0,new:1},i[5]&&i[5]()}h(Ng,"nextShot");var me,se=null,qa=0,Rs="";var ib=h(async()=>{let i=q,t=["lfa","lha",...[1,2,3,4,5].flatMap(r=>[1,2,3].map(a=>`lf${r}${a}`))],e=i.l,n=await hg();se={arm:za(i.on.armor.geometry,e,t),armFull:i.on.armor.geometry,helmG:i.on.helm.geometry,px:za(i.prox.geometry,e,t),pxFull:i.prox.geometry},se.pxHead=za(i.prox.geometry,e,["head"]),se.face=i.skin(n.g,n.m,!0),se.faceHead=za(n.g,e,["head"]),se.face.visible=!1,se.st=Tl(.05,3);let s=i.L.larm.df;se.st.position.copy(s).multiplyScalar(.03),se.st.quaternion.setFromUnitVectors(D(0,1,0),s),i.b.lfa.add(se.st),se.nk=Tl(.058,5,.2),se.nk.position.set(0,.045,.002),i.b.neck.add(se.nk),se.st.visible=se.nk.visible=!1},"prep");function c0(){se&&(me.reset(),l0=[],xn=null,q.maim=0,q.on.armor.geometry=se.armFull,q.on.helm.visible=!0,q.prox.geometry=se.pxFull,se.face.visible=se.st.visible=se.nk.visible=!1,se.face.geometry=se.faceFull||(se.faceFull=se.face.geometry),to(),fr=vi=Ja=0,Rs="",qa=0)}h(c0,"whole");var Ts=h(()=>q.b.lfa.localToWorld(q.L.larm.df.clone().multiplyScalar(.05)),"elbow"),Il=h(()=>q.L.larm.df.clone().transformDirection(q.b.lfa.matrixWorld),"outw");function Pu(i){if(q.maim)return;let t=q.on.armor,e=Ts(),n=Il(),s=Br(t.userData.j);s.userData.u.uC.value[7].set("#050308"),s.userData.u.uBl.value=K.gore?.5:0;let r=yu(t,se.arm.cut,e,s),a=Tl(.047,9);if(a.quaternion.setFromUnitVectors(D(0,1,0),n.clone().negate()),a.scale.setScalar(1.22),r.add(a),q.maim=1,q.on.armor.geometry=se.arm.keep,q.prox.geometry=se.px.keep,se.st.visible=!0,me.chunk(r,e,i?D(-.6,1,0):D(-1.5,3.1,-.9),i?D(2,1,3):D(-5,3,9),{r:.075,axis:n,bleed:1,snd:"fall",cut:n.clone().multiplyScalar(-.02)}),me.emit(()=>q.b.lfa.localToWorld(q.L.larm.df.clone().multiplyScalar(.06)),330,i?1.2:3.4,2.7,()=>Il().add(D(0,.25,-.1))),!i){let o=me.chunks[me.chunks.length-1],l=h(()=>o.o.localToWorld(o.cut.clone()),"cu");me.sinew(Ts,l,.045,12),me.spray(e,150,D(-.4,.5,-.35),2.6,1.2),me.spray(e,14,D(-.4,.8,-.2),2,3.2),me.emit(Ts,900,.5,2.4,()=>Il().add(D(0,.5,-.1))),Ou([[2.3,.085,30,u=>e.clone().add(D(-.5+.12*u,.2-.08*u,-1.12+.16*u)),h(()=>Ts().lerp(l(),.45),"mid")],[1.5,.26,36,u=>o.o.position.clone().add(D(-.62,.26,-1)),()=>o.o.position],[1.7,.55,36,u=>Ts().add(D(-.42+.1*u,-.02,-1.12)),()=>Ts().lerp(q.at("head",.02),.4)]]),fr=Math.max(fr,.42),vi+=.12}}h(Pu,"loseArm");function e0(i){if(!q.on.helm.visible)return;let t=q.on.helm,e=q.at("head",.09),n=Br(t.userData.j),s=yu(t,t.geometry,e,n);if(t.visible=!1,se.face.visible=!0,me.chunk(s,e,i?D(.9,1.2,.4):D(1.9,3.4,.5),i?D(1,2,3):D(3,4,-11),{r:.13,bleed:0,snd:"helm"}),!i){let r=me.chunks[me.chunks.length-1],a=h(()=>q.at("head",.08),"hd");me.spray(e.clone().add(D(0,.02,-.1)),70,D(.7,.5,-.3),2.4,.9),me.emit(()=>a().add(D(0,.02,-.12)),300,.5,1.4,()=>D(.6,.4,-.4)),Ou([[1.9,.09,30,o=>e.clone().add(D(-.62+.16*o,.02,-1.1)),()=>a().lerp(r.o.position,Math.max(.12,.45-xn.t*.2))],[1.5,.3,38,o=>r.o.position.clone().add(D(-.6,.14,-.95)),()=>r.o.position]])}}h(e0,"loseHelm");function Fg(){let i=q.at("head",.06);se.face.updateMatrixWorld(!0);let t=yu(se.face,se.faceHead.cut,i,se.face.material),e=Tl(.056,13,.2);e.position.set(0,-.085,0),e.rotation.x=Math.PI,e.scale.setScalar(1.2),t.add(e),se.face.geometry=se.faceHead.keep,q.prox.geometry=se.pxHead.keep,se.nk.visible=!0,me.chunk(t,i,D(.85,1.75,-.5),D(-2.5,2,-5),{r:.115,bleed:1,snd:"step",cut:D(0,-.09,0)});let n=me.chunks[me.chunks.length-1],s=h(()=>q.b.neck.localToWorld(D(0,.055,.002)),"nk"),r=h(()=>n.o.localToWorld(n.cut.clone()),"cu");me.sinew(s,r,.06,14),me.spray(s(),150,D(.6,.4,-.15),2.6,1.2),me.spray(s(),14,D(.5,.8,0),1.8,3.2),me.emit(s,900,.5,2.4,()=>D(.25,1,-.1)),Ou([[2.7,.075,30,a=>s().add(D(-.86+.18*a,.16-.06*a,-.84)),()=>s().lerp(r(),.5).add(D(0,.03,0))],[1.7,.26,36,a=>n.o.position.clone().add(D(-.66,.05,-.8)),()=>n.o.position],[1.9,.9,50,a=>D(-1.9,.95,.15),()=>D(.05,.55,ji-.25)],[2.2,1,30,a=>n.o.position.clone().add(D(.98-.12*a,.2,.36)),()=>n.o.position.clone().add(D(0,.02,0))]]),me.emit(()=>q.b.neck.localToWorld(D(0,.07,0)),320,2.6,3,()=>D(0,1,.1).transformDirection(q.b.neck.matrixWorld)),Bt.play("sever",1,.95)}h(Fg,"loseHead");var fr=0,vi=0,Ja=0;function to(){let i=K.gore?1:0,t=h((e,n,s)=>{let r=e.on[n];r&&(r.material.userData.u.uBl.value=s*i)},"u");t(q,"armor",Math.min(.8,fr)),t(q,"helm",Math.min(.6,fr*.8)),t(q,"sword",Math.min(.7,(E?E.took:0)*.09)),t(mt,"armor",Math.min(.55,vi*.8)),t(mt,"helm",Math.min(.45,vi*.5)),t(mt,"sword",Math.min(.85,Ja)),t(mt,"shield",Math.min(.4,vi*.5))}h(to,"soak");var sb=h((i,t,e,n)=>{K.gore&&(me.spray(i,t,e.clone().normalize(),n?4.4:3.1,n?1.15:.85),fr=Math.min(.8,fr+(n?.035:.014)),Ja=Math.min(.85,Ja+.045),vi=Math.min(.7,vi+.008),to(),Bt.play("gore",n?.8:.5))},"bleed"),n0={"The Hollow Crown":{n:"Oblivion",g:[19,19,19,19],glow:"#8a5cff",trail:"#b9a8e8",sp:1,dm:1},"Keeper of the Span":{n:"Vharun",g:[15,15,15,15],glow:"#ff7a24",trail:"#ffc08a",sp:1.05,dm:1,pat:[[["lunge"],["L","lunge"]],[["lunge","lunge"],["spin","R"]],[["lunge","spin","lunge"]]]},"Warden of the Bones":{n:"Mordeth",g:[12,12,13,12],glow:"#6fe8c0",trail:"#b8f0dc",sp:.93,dm:1.18,size:1.09,pat:[[["D","D"],["kick","D"]],[["U","D","kick"],["D","U","D"]],[["kick","D","D"],["D","spin"]]]},"The Unhallowed":{n:"Sereth",g:[17,17,18,17],glow:"#ff2a54",trail:"#ff9ab0",sp:1.1,dm:.92,size:.95,pat:[[["L","R","L"]],[["R","L","R","L"],["L","R","U"]],[["L","R","L","R","D"],["R","L","U","D"]]]}},rb={"The Hollow Crown":[16,16,16,16],"Keeper of the Span":[13,13,14,13],"Warden of the Bones":[10,10,10,10],"The Unhallowed":[18,18,17,18]},ab={n:"Ashkar",t:"The Cinder King",g:[29,29,29,29],glow:"#ffb020",trail:"#ffe0a0",sp:1.12,dm:1.2,size:1.1,hp:1.6,king:1,pat:[[["L","lunge"],["R","spin"]],[["L","R","lunge","spin"],["kick","D","U"]],[["L","R","L","R","lunge"],["spin","D","U","D"]]]};function ob(i){let t=n0[i.title]||n0["The Hollow Crown"];return K.deep%8===7?ab:Math.floor(K.deep/4)%2===1?{...t,g:rb[i.title]||t.g,t:(i.title||"")+", Risen"}:t}h(ob,"whoFor");var sn=n0["The Hollow Crown"],Iu=null,Ya=h(i=>t=>({c:["#54525a","#a08a60","#241c1a","#241412","#48474d","#6a5846","#000000",i],rust:.1,grime:.45}),"dark");async function lb(i){let t=i.g.join();if(Iu!==t&&(Iu=t,await Promise.all([q.wear("armor",i.g[0],Ya(i.glow)),q.wear("helm",i.g[1],Ya(i.glow)),q.wear("sword",i.g[2],Ya(i.glow))]),Iu===t)){if(q.cape.set(i.g[3]),se){let e=["lfa","lha",...[1,2,3,4,5].flatMap(n=>[1,2,3].map(s=>`lf${n}${s}`))];se.armFull=q.on.armor.geometry,se.arm=za(se.armFull,q.l,e),se.helmG=q.on.helm.geometry}zl(Cs),dr(0)}}h(lb,"rearm");function zl(i){Cs=i;let t=i?"#ff5a18":sn.glow;for(let e of["armor","helm","sword"])q.on[e]?.material.userData.u.uC.value[7].set(t).multiplyScalar(i?3.4:2.2);hr.col.set(i?"#ff7a30":sn.trail)}h(zl,"ignite");function Ps(){if(!E)return;Rt("#hp i").style.width=gn(E.hp/E.hmax*100,0,100)+"%",Rt("#gd i").style.width=gn(E.g/E.gmax*100,0,100)+"%",Rt("#bhp i").style.width=Rt("#bhp u").style.width=gn(E.bhp/E.bmax*100,0,100)+"%",Rt("#bpo i").style.width=gn(E.poise/8*100,0,100)+"%";let i=Rt("#bPot");i.dataset.n=K.pot,i.classList.toggle("off",!K.pot);let t=Rt("#bMag");t.style.setProperty("--k",E.mg),t.classList.toggle("rdy",E.mg>=1)}h(Ps,"hud");function zu(i){for(let t of["hud","menu","end"])Rt("#"+t).hidden=t!==i}h(zu,"show");function ku(i){Wr=i,c0(),q.root.position.set(0,0,ji),q.add.forEach(e=>e.set(0,0,0)),q.av.forEach(e=>e.set(0,0,0)),zl(!1),q.play("kneel",{fade:0,at:wn.kneel.len}),kl(),q.anim(1/60),q.root.updateMatrixWorld(!0),q.cape.reset(),sn=ob(i);let t=1.22*(sn.size||1);q.root.scale.setScalar(t),q.s=t,q.cape&&(q.cape.k=t),Rt("#name h2").textContent=sn.n,Rt("#name p").textContent=sn.t||i.title||"The Hollow Crown",q.on.armor&&(q.ready=lb(sn))}h(ku,"wait");function kl(){Wr&&(fe.frame(Wr,lr.matrix),lr.matrixWorldNeedsUpdate=!0,lr.updateMatrixWorld(!0))}h(kl,"placeStage");function h0(){fe.u>=fe.cur.len-.01&&(fe.leg++,fe.u=Math.max(0,mt.root.position.z),fe.ensure()),mt.root.position.set(0,0,0),fe.place(),kl(),Ct="walk",Pe=0,pr=!1,E=null,zu("hud"),Rt("#hud").classList.add("cine"),oi(""),kn("","",1),mt.play("walk",{fade:.45,speed:.01}),yb(fe.cur),Pl=Wr===fe.cur,Qd=!1,me.em=[];for(let i of me.sn)i.o.removeFromParent();me.sn=[],Bt.drone(0)}h(h0,"walk");function cb(){let i=fe.cur;fe.u=i.len,fe.place(),kl(),Ni(),Ug(!0),Ct="intro",Pe=.5,mt.play("guard",{fade:.5}),q.n==="kneel"&&q.play("rise",{fade:.2}),Rt("#hud").classList.add("cine"),Rt("#name").className="",Bt.drone(4)}h(cb,"arrive");function Vu(){Ni(),zu("hud");let i=fe.cur;Wr!==i&&ku(i),fe.u=i.len,fe.place(),kl(),pr=!1,Ug(),Ct="intro",Pe=0,Rt("#hud").classList.add("cine"),kn("","",1),Rt("#name").className="",Bt.drone(4)}h(Vu,"start");function Gu(){Ct==="intro"&&(Ct="fight",Pe=0,Rt("#hud").classList.remove("cine"),Rt("#name").className="",q.n==="roar"||q.play("guard",{fade:.3}),E.st="idle",E.t=.9,hb=.35,E.t=1.1,K.seen||oi("A slash of light shows which way to swipe."))}h(Gu,"begin");var hb=0;function gg(i){let t=KM[E.ph].concat(sn.pat?.[E.ph]||[],sn.pat?.[E.ph]||[]),e;do e=fg(t);while(e===E.last&&t.length>1);E.last=e,E.q=[...e],E.first=1,E.rip=i,E.blk=0,E.fl=0,!K.seen&&E.parry<2&&(E.q=[fg(["L","R"])]),u0()}h(gg,"combo");function u0(){if(!E.q.length)return;let i=E.q.shift(),t=wn[i],e=QM[E.ph][E.first&&!E.rip?0:1]*(t.red?1.15:1)*(K.seen?1:1.2)/E.F.speed;E.first=E.rip=0,E.at=i,E.red=!!t.red,E.par=null,E.st="wind",E.fired=E.gl=E.ex=0,E.wt=e+(t.hit-t.wind),q.play(i,{warp:e,fade:.24}),Ab(i,t.red),Bt.wind(t.red),Bt.armor(),dr(t.red)}h(u0,"attack");function Au(i){if(ja(),dr(0),Ps(),E.poise>=8)return fb();if(E.q.length){E.st="rec",E.t=i?.3:.16,E.red&&(E.t=Math.max(.12,wn[E.at].len-q.t-.55));return}if(!E.def){E.st="idle",E.t=[.75,.5,.35][E.ph],E.settle=1;return}let t=E.def,e=t==="dodge"?E.at==="slam"||E.at==="D"?"stuck":"over":"re"+(Lg[E.at]?E.at:"D");f0(e,eb[E.ph]+(t==="perf"?.45:t==="parry"?.1:t==="dodge"?.15:-.45),t==="dodge"?.14:.05)}h(Au,"after");function f0(i,t,e=.08){E.st="open",E.t=t,E.oh=0,E.blk=0,q.play(i,{fade:e}),K.seen||oi("Off balance! Swipe to strike!")}h(f0,"openUp");function ub(){oi(""),E.st="idle",E.t=.8-E.ph*.1,E.blk=Fu[E.ph]-1,E.settle=0,q.play("regain",{fade:.12}),Bt.effort(.45),Bt.armor(.35),E.parry>=3&&!K.seen&&(K.seen=1,Ni())}h(ub,"regain");function fb(i="Guard broken"){E.poise=0,E.q=[],E.st="broken",E.t=3.6,ja(),dr(0),q.play("broken",{fade:.06}),Bt.brk(),kn(i,"good",1200),Ka(.5,.3),nn=.5,ur=1,es(q.at("chest"),3.4,"#ffd9a0",.3),Ps()}h(fb,"breakB");var xg=new it;function dr(i){xg.set(i?"#ff2008":Cs?"#ff5a18":sn.glow),q.on.sword?.material.userData.u.uC.value[7].copy(xg).multiplyScalar(i?6:Cs?3.4:2.2),hr.col.set(i?"#ff4020":Cs?"#ff7a30":sn.trail),Rt("#hud").classList.toggle("dng",!!i)}h(dr,"edge");var Ka=h((i,t)=>{Ru=i,Pg=t},"slow"),db=h(()=>q.blade(.45).lerp(mt.blade(.6),.5),"mid");function pb(){let i=wn[E.at],t=(i.red?E.at==="slam"?21:18:11+E.ph*1.25)*E.F.dmg,e=q.blade(.8).sub(hr.h[3]?.[2]||q.blade(.8)).normalize();if(E.fired=1,E.def=0,Pe-E.dodge<.5&&Pe-E.dodge>=.03)return E.def="dodge",E.poise+=.8,E.mg=Math.min(1,E.mg+.04),Es(mt.at("head",.2),"Dodged","soft"),Pe-E.dodge<.2&&(Ka(.28,.35),E.poise+=.6),Au();if(E.par&&!i.red){let r=E.par.perf,a=db();E.def=r?"perf":"parry",vg(1),E.parry++,r&&E.perf++,E.poise+=r?2.3:1.35,E.mg=Math.min(1,E.mg+(r?.12:.07)),Ui(a,r?80:46,r?"#ffe3a0":"#ffb066",r?8:6),es(a,r?2.2:1.3,r?"#fff0c8":"#ffb27a",.13),mn.flashAt(a,{a:"#ffc080"},r?34:20),Bt.clash(r),ts=r?.1:.055,nn=r?.42:.28,ur=r?.7:.35,ns(r?[18,20,22]:16),Es(a,r?"Perfect":"Parry",r?"crit":"");let o={L:1,R:-1,D:0,U:0}[E.at];return mt.knock(-60,o*70,o*-40,r?.5:1),cr.set(-o*.05,.02,-.03),q.play(Lg[E.at],{fade:.05}),r&&Ka(.22,.4),Au(1)}if(E.block&&E.g>0&&!i.red){E.def="block",E.g-=24*E.F.dmg,E.hp-=t*.08,E.poise+=.45,mt.play("blockHit",{fade:.03,then:h(()=>E.block&&mt.play("block",{fade:.05}),"then")});let r=mt.shield.getWorldPosition(D()).add(D(0,0,.14));return Ui(r,36,"#ffcf9a",5,D(0,.2,-.3)),es(r,1.2,"#ffc890"),Bt.block(),ts=.05,nn=.36,ns(18),cr.set(0,-.03,-.07),E.busy=.22,E.g<=0&&(E.def=0,E.g=0,E.block=!1,mt.play("hurt",{fade:.05}),E.busy=.8,kn("Shield thrown wide","bad"),Rt("#bBlk").classList.remove("dn")),Au()}E.hp-=t,E.took++,E.seq="",E.next=null,E.block=!1,Rt("#bBlk").classList.remove("dn");let n=mt.at("chest");Es(n,"-"+Math.round(t),"bad"),Bt.hurt(),vg(0),Ui(n,14,"#ffb070",5,e),K.gore&&me.spray(n,20,e.clone().multiplyScalar(.6).add(D(0,.3,.2)),2.8,.8),vi=Math.min(.7,vi+.05),to(),es(n,1.6,"#ff6a3a"),ts=.08,nn=.62,ns(50);let s={L:1,R:-1}[E.at]||0;if(mt.knock(-180*(.8+Ot()*.4),s*160*(.8+Ot()*.4),s*90*(.8+Ot()*.4),1,.4+Ot()*.5),cr.set(-s*.12,0,-.12),i0=1,mt.play("hurt",{fade:.04,speed:1.15}),E.busy=.46,E.hp<=0)return xb();Au()}h(pb,"impact");var i0=0;function Nl(i){if(!xn){if(Ct==="kneel")return m0();if(Ct==="fight"){if(Ii.start(),E.st==="wind"){if(E.lock>Pe||E.block||E.par)return;let t=q.toHit();if(E.red){E.lock=Pe+.3,Es(mt.at("head",.2),"Dodge it","soft");return}if(t<.015)return;let e=i===Bu[E.at];e&&t<=jM?(E.par={perf:t<tb},mt.play("p"+i,{fade:.07,speed:gn(.07/Math.max(.03,t),.3,1.6)}),E.busy=.2,Bt.whoosh(1.2)):(mt.play(i,{fade:.07,speed:1.25}),Bt.whoosh(1.05),E.lock=Pe+.3,E.busy=.34,Es(mt.at("head",.2),e?"Too early":"Wrong way","soft"));return}if(!E.block){if(E.busy>.1){E.busy<.34&&(E.next=i);return}Bg(i)}}}}h(Nl,"swipe");function Bg(i){E.next=null,mt.play(i,{fade:mt.n==="guard"?.08:.11,speed:1.18}),E.busy=.37,E.land=i,Bt.whoosh(1),E.st==="idle"&&q.maim&&i==="L"&&!E.fl?(E.fl=1,E.st="open",E.t=.5,E.oh=Ig[E.ph]-2,q.play("gR",{fade:.16})):E.st==="idle"&&q.n!=="roar"&&(E.st="ward",E.t=.62,q.play("g"+i,{fade:.09}),Bt.armor(.25))}h(Bg,"cutNow");function mb(i){if(E.land=null,!["idle","rec","ward","open","broken"].includes(E.st))return;let t=E.st==="open"||E.st==="broken",e={L:D(1,.1,.2),R:D(-1,.1,.2),D:D(0,-.8,.2),U:D(0,1,.2)}[i];if(!t){let v=E.st==="ward"?q.blade(.42).lerp(mt.blade(.75),.5):q.at("chest",.05).lerp(mt.blade(.8),.45);Bt.guard(),Ui(v,48,"#ffc890",6,D(0,.2,-.8)),es(v,1.2,"#ffcf98",.1),mt.play("bounce",{fade:.04}),mt.knock(-70,0,0),E.busy=.34,E.next=null,ts=.05,nn=.3,ns(14),cr.set(0,.01,-.05),E.seq="",E.push+=.05,Es(v,"Blocked","soft"),E.st==="ward"&&(E.blk++,E.blk>=Fu[E.ph]&&(E.t=.16),K.seen||oi("It is blocking. Wait for its swing, then parry!"));return}let n=q.at("chest",.05).lerp(mt.blade(.8),.45);Pe-E.seqT>1.2&&(E.seq=""),E.seqT=Pe,E.seq=(E.seq+i).slice(-4);let s=nb.filter(v=>E.seq.endsWith(v.s)).sort((v,m)=>m.s.length-v.s.length)[0],r=Ot()<.1,a=(s?s.m:1)*(r?1.7:1)*(E.st==="broken"?1.4:1),o=E.ph===2&&i==="D";o&&(a*=1.6),s&&(kn(s.n,"combo",850),E.seq="",Bt.combo()),E.hits++,E.oh++;let l=s||r;if(sb(n,l?46:18,e.clone().add(D(0,.15,-.35)),l),o){let v=q.at("head",.08);me.spray(v,K.gore?16:0,D(0,.3,-1),2.6,.7)}ts=l?.09:.045,nn=l?.5:.26,ur=l?.6:.2,ns(l?28:10),Bt.flesh(l),(l||Ot()<.4)&&Bt.grunt(l?.8:.5),Ui(n,l?34:13,Cs?"#ff9a4a":"#ffd2a0",l?8:5.5,e),K.gore||t0(n,l?34:14,e.clone().multiplyScalar(1.6)),es(n,l?1.8:.9,"#ffdcb0",.1),q.play(E.st==="broken"?"k"+i:l?"stum":"h"+i,{fade:.045});let c={L:-1,R:1}[i]||0,u={D:120,U:-140}[i]||-40,f=q.at("pelvis").y,d=q.at("head").y,p=Math.max(0,Math.min(1,(n.y-f)/(d-f||1))),g=h(()=>.8+Ot()*.4,"j");q.knock(u*g(),c*120*g(),(c||(Ot()<.5?-1:1)*.5)*-60*g(),l?1.2:.8,p),E.push+=l?.16:.07,cr.set(c*.03,i==="D"?-.03:i==="U"?.03:0,.05),E.mg=Math.min(1,E.mg+.022),E.st==="open"&&(E.t=Math.max(E.t,.42),E.oh>=Ig[E.ph]&&(E.t=l?.5:.26)),d0(17*a*E.H.atk*(.92+Ot()*.16),n,l||o?"crit":"")}h(mb,"land");function d0(i,t,e){if(Ct!=="fight")return;if(E.bhp-=i,Es(t,Math.max(1,Math.round(i)),e),Ps(),E.bhp<=0){E.bhp=0,Ps(),Pu(1),e0(1),Ct="kneel",Pe=0,ja(),dr(0),q.play("kneel",{fade:.08}),Bt.brk(),Ka(.8,.25),nn=.5,kn("Finish it","good",1600),oi("Swipe any way to end it"),mt.play("guard",{fade:.3});return}let n=E.bhp<E.bmax*.34?2:E.bhp<E.bmax*.67?1:0;n>E.ph&&(E.ph=n,E.q=[],E.st="roar",E.t=2.5,E.poise=0,E.shout=0,ja(),dr(0),oi(""),E.busy=Math.min(E.busy,.3),n===1?(Pu(),q.play("maim",{fade:.05}),Rs="arm",qa=0,Bt.play("sever",1),Bt.play("grunt",1,.72,.12),kn("Arm severed","bad",1700)):(Pu(1),e0(),q.play("bare",{fade:.05}),Rs="helm",qa=9,Bt.play("perfect",.9,.8),Bt.play("sever",.6,1.2),kn("")),E.t=q.c.len-.15,ts=0,nn=.25,ur=.3,ns([30,40,60]))}h(d0,"hitB");function Qa(i){xn||Ct!=="fight"||E.busy>.16||Pe-E.dodge<.55||(Ii.start(),E.block&&Is(!1),E.dodge=Pe,E.busy=.5,E.next=null,E.land=null,mt.play(i<0?"dL":"dR",{fade:.04,speed:1.08}),Bt.whoosh(.8),Bt.armor(.4),ns(6))}h(Qa,"dodge");function Is(i){Ct!=="fight"||!E||i===E.block||i&&(E.g<=4||E.busy>.22)||(E.block=i,Rt("#bBlk").classList.toggle("dn",i),mt.play(i?"block":"guard",{fade:i?.07:.14}),i&&Bt.armor())}h(Is,"block");function Og(){if(xn||Ct!=="fight"||!K.pot||E.busy>.2||E.st==="wind"||E.hp>=E.hmax)return;E.block&&Is(!1),K.pot--,Ni(),E.heal=E.hmax*.4,E.busy=.6,mt.play("cast",{fade:.08,speed:1.4}),Bt.magic();let i=mt.at("chest");Ui(i,30,"#8affb0",3,D(0,1,0)),es(i,1.2,"#7dffa8",.3),Es(i,"+"+Math.round(E.heal),"heal"),Ps()}h(Og,"drink");function p0(){xn||Ct!=="fight"||E.mg<1||E.busy>.2||["roar"].includes(E.st)||(E.block&&Is(!1),E.mg=0,E.busy=.95,E.cast=0,mt.play("cast",{fade:.07}),mn.begin(Zi[K.ring]),Bt.magic(),Ps())}h(p0,"cast");var gb=h(()=>mt.hand?mt.b.lha.localToWorld(mt.hand.l.ctr.clone()).add(D(0,.05,.1)):D(),"fist");function m0(){Ct!=="kneel"||Pe<.35||(Ct="kill",Pe=0,oi(""),Rt("#hud").classList.add("cine"),mt.play("kill",{fade:.12}),Qi=0,Bt.whoosh(.6))}h(m0,"finish");var Qi=0;function xb(){Ct="dead",Pe=0,Ps(),ja(),dr(0),oi(""),mt.play("die",{fade:.06}),q.play("guard",{fade:.4}),Bt.die(),Ka(1.1,.35),Rt("#hud").classList.add("cine")}h(xb,"die");function _g(i){Ct="end",zu("end");let t=Math.round(E.time),e=E.F.lv;i&&(K.wins++,K.kills++,K.seen=1,(!K.best||t<K.best)&&(K.best=t));let n=ag(K,{lv:e,parry:E.parry,perf:E.perf,hits:E.hits},i),s=i&&sn.king;s&&(n.xp=Math.round(n.xp*2.5),n.gold=Math.round(n.gold*2.5));let r=K.xp,a=K.lv,o=og(K,n);i&&(K.deep++,K.far=Math.max(K.far,K.deep)),Ni(),Rt("#end h2").textContent=s?"The King falls":i?"Victory":"You fell",Rt("#sub").textContent=i?`Won in ${Math.floor(t/60)}:${String(t%60).padStart(2,"0")} \xB7 Level ${e} foe`:`It had ${Math.ceil(E.bhp/E.bmax*100)}% left. You rise again at the gate, stronger.`,Rt("#stats").innerHTML=[["Parries",E.parry],["Perfect",E.perf],["Hits landed",E.hits],["Hits taken",E.took]].map(([u,f])=>`<div><b>${f}</b><span>${u}</span></div>`).join("");let l=o.mastered.map(u=>`<p class="mst">${Hl(u,K[u])} mastered \xB7 +1 point</p>`).join("");Rt("#gain").innerHTML=`<div class="gl"><span>+${n.xp} XP</span><span class="gold">+${n.gold} gold</span></div><div class="xb"><i style="width:${r/kr(a)*100}%"></i></div><p class="lvl">Level <b>${K.lv}</b>${K.lv>a?" <em>Level up!</em>":""}</p>`+l+(K.pts?`<p class="pts">${K.pts} point${K.pts>1?"s":""} to spend</p>`:"");let c=Rt("#gain .xb i");setTimeout(()=>{c.style.width=(K.lv>a?100:K.xp/kr(K.lv)*100)+"%",K.lv>a&&setTimeout(()=>(c.style.transition="none",c.style.width="0",setTimeout(()=>(c.style.transition="",c.style.width=K.xp/kr(K.lv)*100+"%"),40)),900)},250),pr=!!i&&!s,s&&(Rt("#sub").textContent="The hold is yours, until the fires wake it again. A new age begins, and they return stronger."),Rt("#again").textContent=s?"Begin a new age":i?"Onward":"Rise again",Rt("#toMenu").textContent=K.pts?"Spend points & gear":"Change gear"}h(_g,"end");function zg(){K.rb++,K.deep=0,Ni(),fe.restart(),ku(fe.cur),pr=!1,Wl()}h(zg,"rebirth");var Li={k:null,ok:1,w:.1,t:0};function _b(i){if(Dl==="auto"&&(Li.t+=i,Ct==="intro"&&Pe>3.2&&Gu(),Ct==="kneel"&&Pe>.8&&m0(),Ct==="end"&&Li.t>4&&(Li.t=0,Vu()),Ct!=="end"&&(Li.t=Math.min(Li.t,0)),Ct==="fight"))if(E.st==="wind"){let t=q.toHit(),e=E.wt+E.parry*9+E.took*99;Li.k!==e&&(Li.k=e,Li.ok=Ot()<.85,Li.w=.06+Ot()*.22),Li.ok&&t<Li.w&&t>.03&&(E.red?t<.2&&Qa(Ot()<.5?1:-1):E.par||Nl(Bu[E.at]))}else(E.st==="open"||E.st==="broken")&&E.busy<.1&&Ot()<i*9&&Nl("LRUD"[Ot()*4|0])}h(_b,"autoplay");var Di=0;function kg(i){let t=Math.min(i,.05);if(q.root.visible=Ct!=="menu",hr.m.visible=Ct!=="menu"&&Ct!=="walk",q.cape.show(Ct!=="menu"),ts>0&&(ts-=i,t*=.03),Ru>0&&(Ru-=i,t*=Pg),xn){ts=Ru=0;let s=Math.min(1,xn.t/.1);t=Math.min(i,.05)*xn.k}if(Pe+=t,Di+=t,E&&Ct==="fight"){if(E.time+=t,E.busy=Math.max(0,E.busy-t),E.mg=Math.min(1,E.mg+t*.022*E.H.mg),E.heal>0){let s=Math.min(E.heal,t*E.hmax*.4);E.heal-=s,E.hp=Math.min(E.hmax,E.hp+s),Ps()}E.block||(E.g=Math.min(E.gmax,E.g+t*9*(E.gmax/100)))}if(mt.anim(t),q.anim(t),Ct==="intro"&&(Pe>1.7&&!E.r1&&(E.r1=1,q.play("roar",{fade:.3})),Pe>2.5&&!E.r2&&(E.r2=1,Bt.roar(),nn=.7,Rt("#name").className="on"),Pe>4.6&&Gu()),Ct==="fight"&&wb(t),Ct==="kill"){if(!Qi&&mt.t>=$n.kill.hit){Qi=1;let s=q.at("chest",-.05);q.play("impaled",{fade:.04}),K.gore&&me.spray(q.at("chest",-.05),50,D(0,.1,1),4,1),K.gore&&me.spray(q.at("chest",-.05),16,D(0,.2,-1),2.5,.8),Ja=.85,vi=Math.min(.7,vi+.12),to(),Bt.stab(),Ui(s,90,"#ffb060",7,D(0,.3,1.2)),K.gore||t0(s,60,D(0,.5,2)),es(s,2.6,"#ffd0a0",.2),nn=.4,ts=0,Ou([[1.7,.14,32,r=>q.at("chest",-.02).add(D(-1.22+.16*r,.12,-.62)),()=>q.at("chest",-.04).add(D(0,0,-.1))]]),ns(60)}if(Qi===1&&mt.t>1.45){Qi=2,me.emit(()=>q.at("chest",-.05).add(D(0,0,-.16)),260,1,1.6,()=>D(-.3,.2,-1));let s=q.at("chest");Bt.play("grunt",.8,.75,.1),Ui(s,16,"#ffc890",5,D(-1,.4,-.4)),K.gore||t0(s,50,D(-1,.6,-.6)),Bt.play("hit",.9,.8)}if(Qi===2&&mt.t>=$n.kill.cut&&(Qi=2.5,q.play("topple",{fade:.05}),Fg(),Bt.play("hitbig",.8,.8),nn=.3,ns([40,30,70])),Qi===2.5&&q.t>1.4){if(Qi=3,K.gore){let s=q.b.neck.localToWorld(D(0,.1,0));me.splat(s.x,s.z,1.1,6),me.splat(s.x+.2,s.z-.12,.8,8),me.splat(s.x-.15,s.z+.1,.7,7)}Bt.fall(),Bt.play("slam",.6),nn=.6,$a=0,zl(!1);for(let s of["armor","helm","sword"])q.on[s].material.userData.u.uC.value[7].set("#1a0a06");for(let s=0;s<40;s++)mn.puff(D((Ot()-.5)*1,.05,ji-.4+(Ot()-.5)*1.6),D((Ot()-.5)*1.5,.4+Ot(),(Ot()-.5)*1.5),"#8a7a68",.22,1.1,.3,1.5)}Qi===3&&!xn&&_g(!0)}if(Ct==="dead"&&Pe>2.1&&_g(!1),E&&(Ct==="fight"||Ct==="kneel"||Ct==="kill"||Ct==="intro")){let s=Ct==="fight"&&(E.st==="open"||E.st==="broken"),r=Ct==="kill"?.5:Ct==="kneel"?.16:s?.3:0;E.push=Math.min(E.push,s?.42:.2),E.push*=Math.exp(-t*(s?.7:Ct==="fight"?2.4:7)),q.root.position.z=Ye(q.root.position.z,ji+E.push,1-Math.exp(-t*16)),mt.root.position.z=Ye(mt.root.position.z,r+(s?E.push*.9:0),1-Math.exp(-t*(Ct==="kill"?9:6.5)))}if(E&&E.cast!=null){let s=E.cast;E.cast+=t;let r=gb();if(mn.c&&mn.charge(t,gn(E.cast/.36,0,1),r,mt.root.position.clone()),s<.4&&E.cast>=.4){let a=q.root.position.clone();a.y=0,mn.release(r,a);let o=Zi[K.ring].t;E.cw=[.35,.5,.7,1.3,2.4][o],nn=.3}if(E.cw!=null&&E.cast>.4+E.cw){let a=E.cw;if(E.cw=null,E.cast=null,Ct==="fight"){let o=[90,120,155,190,250][Zi[K.ring].t]*E.H.mg*(E.bmax/2200)*1.4;q.knock(-240,60,0,1.3),d0(o,q.at("chest",.2),"crit"),Ct==="fight"&&E.st!=="broken"&&E.st!=="roar"&&(E.q=[],ja(),dr(0),f0("stum",1.9,.05),Bt.grunt(.8),E.push+=.2)}}}Ag.step(mt,["L","R","D","U","kill"].includes(mt.n)&&mt.n!=="kill"&&mt.t>.14&&mt.t<.36,t);let e=q.t-(q.c.wind||9);hr.step(q,e>0&&e<.4,t),Cs&&Ot()<t*60&&mn.puff(q.blade(Ot()),D((Ot()-.5)*.3,.5+Ot()*.8,(Ot()-.5)*.3),Ot()<.6?"#ff6a1c":"#ffc070",.09+.1*Ot(),.45,-.6),mt.cape.update(t),q.cape.update(t),Wa.heat=Ye(Wa.heat,$a,1-Math.exp(-i*1.4)),Ct==="walk"&&Sb(t),_b(t),bb(t),kl(),Wa.update(t,An),dl.glow.value=.9+.25*Math.sin(Di*2.4),mn.update(t),JM(t),me.on=!!K.gore,me.eye=xn?An.position:null,s0.strength=xn?.1:.3,me.update(t),q.maim&&K.gore&&Ct==="fight"&&Ot()<t*9&&(me.drop(Ts(),Il().multiplyScalar(.4),.5+Ot()*.6),Ot()<.25&&Bt.play("spurt",.18)),qa>0&&(qa-=i,Rs==="arm"&&qa<=0&&(Rs=""));for(let s of jd)if(s.l>0){s.l-=i;let r=s.l/s.m,a=s.s.position.distanceTo(An.position);s.s.scale.setScalar(s.z*.8*Math.min(1,a/2.6)*(1.25-r*.5)),s.s.material.opacity=r*r*.7,s.s.visible=s.l>0}Vg(i),fe.sky.position.copy(An.position),Eb(),Rl.uniforms.t.value=Di%7,i0*=Math.exp(-i*3.2);let n=E&&Ct==="fight"&&E.hp<30;n&&(E.hb=(E.hb||0)-i,E.hb<0&&(E.hb=1,Bt.heart())),Rl.uniforms.h.value=Math.max(i0,n?.28+.12*Math.sin(Di*6):0),Rl.uniforms.f.value=mn.flash*.16,Rl.uniforms.z.value=Math.max(0,ur-.32)*.85}h(kg,"step");var vb=$n.walk.speed,g0=(()=>{let i=new qe,t=(()=>{let l=document.createElement("canvas");l.width=128,l.height=128;let c=l.getContext("2d");c.fillStyle="#86593a",c.fillRect(0,0,128,128);for(let f=0;f<260;f++)c.fillStyle=`rgba(${Ot()<.5?"20,10,4":"120,80,45"},${.08+Ot()*.15})`,c.fillRect(0,Ot()*128,128,1+Ot()*2);for(let f=0;f<128;f+=32)c.fillStyle="#1a0e06",c.fillRect(0,f,128,2);let u=new je(l);return u.colorSpace=Xe,u})(),e=new ze({map:t,roughness:.8}),n=new ze({color:"#3a3836",roughness:.45,metalness:.85}),s=new ze({color:"#d6a640",emissive:"#c08020",emissiveIntensity:.6,roughness:.3,metalness:1}),r=h((l,c,u,f,d,p,g,v=i)=>{let m=new Xt(new Ei(l,c,u),f);return m.position.set(d,p,g),m.castShadow=!0,v.add(m),m},"B");r(.72,.4,.46,e,0,.2,0);for(let l of[-.3,.3])r(.05,.42,.48,n,l,.2,0);r(.66,.06,.4,s,0,.39,0);let a=new qe;a.position.set(0,.4,-.24),i.add(a),r(.74,.13,.49,e,0,.065,.24,a);for(let l of[-.3,.3])r(.05,.15,.51,n,l,.065,.24,a);r(.1,.13,.03,s,0,0,.5,a);let o=new di(new jn({map:ri,color:"#ffc35a",blending:Pn,depthWrite:!1,transparent:!0,opacity:0}));return o.scale.setScalar(1.6),o.position.y=.5,i.add(o),i.visible=!1,{g:i,lid:a,glow:o,u:-1,open:0,t:0,side:1}})();function yb(i){let t=g0;if(t.open=0,t.t=0,t.lid.rotation.x=0,t.g.visible=!1,t.u=-1,!i||i.len<14)return;t.u=i.len*(.4+Ot()*.15),t.side=-t.side;let{p:e,h:n}=fe.at(t.u,i),s=Math.cos(n),r=-Math.sin(n);t.g.position.set(e.x+s*1.05*t.side,0,e.z+r*1.05*t.side),t.g.rotation.y=n-t.side*Math.PI/2,fe.root.add(t.g),t.g.visible=!0}h(yb,"layChest");function Mb(){let i=g0;if(Ct!=="walk"||i.open||i.u<0||Math.abs(fe.u-i.u)>3.2)return;i.open=1,i.t=0,Ii.start();let t=i.g.getWorldPosition(D()).add(D(0,.55,0)),e=Ot(),n,s=Math.min(29,3+K.far*2+K.rb),r=["armor","helm","sword","shield","cape","ring"],a=r[Math.floor(Ot()*r.length)],o=[...Array(30).keys()].filter(l=>!wl(K,a,l)&&bl(a,l)<=s/29+.05);if(e<.14&&o.length){let l=o[Math.floor(Ot()*o.length)];K.own[a].push(l),n="Found "+Hl(a,l),kn(n,"good",2200)}else if(e<.36&&K.pot<3)K.pot++,n="+1 draught";else{let l=Math.round((40+28*zd(K,K.deep).lv)*(.8+Ot()*.5));K.gold+=l,n="+"+l+" gold"}Ni(),Ui(t,60,"#ffd070",5,D(0,1,0)),es(t,1.6,"#ffd890",.25),Es(t,n,"crit"),Bt.combo(),Bt.play("perfect",.5,1.4),ns([12,30,12]),Rt("#bChest").hidden=!0}h(Mb,"openChest");function bb(i){let t=g0;if(!t.g.visible)return;t.t+=i,t.open&&(t.lid.rotation.x=-1.9*or(gn(t.t/.45,0,1)));let e=fe.u-t.u,n=Ct==="walk"&&!t.open&&Math.abs(e)<3.2;t.glow.material.opacity=t.open?Math.max(0,.9-t.t):.35+.2*Math.sin(Di*5),Rt("#bChest").hidden=!n}h(bb,"chestStep");function Sb(i){let t=fe.cur,e=t.len-fe.u,n=or(gn(Pe/.9,0,1)),s=Math.min(1,Math.sqrt(Math.max(0,e)/1.6)),r=Math.max(.14,n*s)*(o0&&e>3?1.45:1);mt.sp=Ye(mt.sp,r,1-Math.exp(-i*8)),fe.u=Math.min(t.len,fe.u+vb*mt.sp*i),fe.place();let a=fe.hh-dg;if(a=Math.atan2(Math.sin(a),Math.cos(a)),dg=fe.hh,Du=Ye(Du,gn(a/Math.max(i,.001),-1.2,1.2),1-Math.exp(-i*3)),!Pl){let l=D(0,0,ji).applyMatrix4(lr.matrix);(l.length()>16&&l.z<-1||e<26)&&(Pl=!0,ku(t))}Pl&&!Qd&&e<4.6&&(Qd=!0,q.play("rise",{fade:.25}),Bt.armor());let o=fe.zones.find(l=>l.near<.01);o&&o!==pg&&(pg=o,Pe>.5&&kn(o.name,"place",2600)),e<=.002&&cb()}h(Sb,"roam");function wb(i){if(E.land&&mt.n===E.land&&mt.t>=$n[E.land].hit&&mb(E.land),Ct!=="fight")return;if(E.next&&E.busy<=.1&&Bg(E.next),E.t-=i,E.st==="idle")E.settle&&q.t>=q.c.len-.5&&!q.c.loop&&(E.settle=0),E.t<=0&&gg(E.blk>0);else if(E.st==="ward")E.t<=0&&(E.blk>=Fu[E.ph]?(Bt.effort(.6),gg(1)):(E.st="idle",E.t=.45-E.ph*.1));else if(E.st==="wind"){let e=E.at,n=wn[e],s=q.toHit();!E.wh&&q.t>=n.wind&&(E.wh=1,Bt.heavy()),!E.gl&&s<=Xa&&!n.red&&(E.gl=1,Bt.glint(),es(q.blade(.8),.55,"#fff1d0",.22),Ui(q.blade(.8),10,"#fff0d0",2.2)),!E.ex&&s<.3&&(E.ex=1,Ot()<.6&&Bt.effort(.4)),!K.seen&&!n.red&&s<Xa-.03&&s>.03&&!E.par&&E.parry<3&&(Ka(.03,.25),oi("Swipe now, along the slash!")),n.red&&!K.seen&&oi("Red blade: it can\u2019t be blocked. Tap a dodge button!"),q.t>=n.hit&&!E.fired&&(E.wh=0,pb())}else E.st==="rec"?E.t<=0&&u0():E.st==="open"||E.st==="broken"?E.t<=0&&(E.st==="broken"?(q.play("rise",{fade:.12}),E.st="idle",E.t=.85,E.blk=Fu[E.ph]-1):ub()):E.st==="roar"&&(Rs==="helm"&&q.t>.95&&!E.look&&(E.look=1,Bt.play("growl",.5,1.1),Bt.play("drum",.6,.8)),!E.shout&&q.t>=q.c.hit&&(E.shout=1,Rs="",Bt.roar(),nn=1,ur=1,$a=E.ph===2?.6:.2,kn(E.ph===2?sn.n+", unmasked":"He fights on","bad",1500),mt.knock(-120,0,0),E["h"+E.ph]||(E["h"+E.ph]=1,oi(E.ph===2?"His head is bare: swipe down at it":"No arm, no guard: swipe left"),setTimeout(()=>oi(""),5200)),K.gore&&me.spray(Ts(),30,Il(),3,1)),E.t<=0&&(E.st="idle",E.t=.4));let t=wn[q.n];if(t?.slam&&q.t>=t.slam&&!q.tr&&(q.n==="slam"||q.n==="D")){q.tr=1;let e=q.root.position.clone().add(D(0,.02,q.n==="slam"?-1.75:-1.6)),n=q.n==="slam";if(n||q.n==="D"&&E.st!=="broken"){Bt.slam(),nn=Math.max(nn,n?.85:.4),mn.shock(e,Cs?hu[0]:{a:"#c8b090"},n?2.6:1.2,.6),Ui(e.clone().setY(.06),n?70:30,"#ffc080",n?7:5);for(let s=0;s<(n?26:10);s++)mn.puff(e.clone().add(D((Ot()-.5)*.6,.05,(Ot()-.5)*.6)),D((Ot()-.5)*3,.5+Ot()*1.6,(Ot()-.5)*3),"#6b6157",.2+.15*Ot(),.8,1.5,2);if(n&&Cs)for(let s=0;s<7;s++)mn.column(e.clone().add(D((s-3)*.42,0,-.1-Math.abs(s-3)*.1)),hu[0],1.5,.22,0,s%4*.05,.8)}}}h(wb,"think");var Yd=D(0,1.4,-3),Zd=D(0,1.3,2),cn=D(),On=D(),Cl=50,Eu=0;function Vg(i){let t=7,e=zn?56:44,n=mt.p[0],s=mt.root.position.z;if(Ct==="menu"||Ct==="load"){let o=.35+Math.sin(Di*.12)*.25,l=zn?0:1,c=zn?5.9:4;cn.set(Math.sin(o)*c,1.35,Math.cos(o)*c),On.set(0,.97,0),e=zn?42:34;let u=Rt("#sheet").getBoundingClientRect();An.setViewOffset(Xn,qn,zn?0:Xn*.2,zn?u.height*.5-10:0,Xn,qn),t=4}else if(An.clearViewOffset(),Ct==="intro"){let o=or(gn(Pe/4.4,0,1));cn.set(Ye(1.9,-.8,o),Ye(.45,1.95,o),Ye(ji-1.9,-2.5,o)),On.set(Ye(0,-.05,o),Ye(1.75,1.35,o),ji-.2),e=zn?50:40,t=5}else if(Ct==="walk"){let o=fe.cur,l=o.len-fe.u,c=1-or(gn(Pe/1.8,0,1));cn.set(-.62-Du*.6-c*1.6,1.8+c*.5,-2.6+c*1.2),On.set(.08+Du*1.8,1.34,3.2),e=zn?58:46,t=2.2;for(let u of fe.zones)for(let f of u.cams){let d=fe.toHero(f.w),p=Math.hypot(d.x,d.z);if(p<f.r){let g=or(1-p/f.r);cn.lerp(d,g),On.lerp(D(0,1.15,.6),g)}}if(Pl&&l<11){let u=or(gn((11-l)/8,0,1));cn.lerp(D(2.15,1.15,-1.7+u*.6),u),On.lerp(D(0,1.75,l+ji),u),e=Ye(e,zn?52:40,u)}}else if(Ct==="kill"){let o=or(gn(Pe/3.6,0,1));cn.set(Ye(-2.3,-2.2,o),Ye(1.15,1.3,o),Ye(.6,-.25,o)),On.set(Ye(0,-.15,o),Ye(1.15,.62,o),Ye(1.55,1.45,o)),e=zn?58:42,t=5}else if(Ct==="dead"||Ct==="end"&&E.hp<=0)cn.set(-1.7,.75,-1.5),On.set(0,.7,.7),t=1.8,e=zn?58:44;else if(Ct==="end")cn.set(-1.5,1.3,2.9),On.set(0,1.2,.3),t=1.4,e=zn?54:40;else{let o=q.at("head").y;if(Eu=Ye(Eu,n,1-Math.exp(-i*2.2)),cn.set(-.8+Eu*.5,1.92,-2.35+s*.5),On.set(-.02+Eu*.22,1.22+(o-1.9)*.16,1.5),E.st==="wind"){let l=wn[E.at],c=gn(q.t/(l.wind||1),0,1);cn.z+=.16*c,cn.y-=.06*c,(E.at==="slam"||E.at==="D")&&(On.y+=.14*c)}if(Rs==="arm"){let l=Ts();cn.set(-1.3,1.6,-.75),On.set(Ye(0,l.x,.55),Ye(1.5,l.y,.5),ji-.15),e-=10,t=11}else if(Rs==="helm"&&q.t>.5){let l=q.at("head",.08);cn.set(l.x-.4,l.y+.02,l.z-1.02),On.set(l.x+.03,l.y-.05,l.z),e=zn?42:30,t=4.2}else(E.st==="open"||E.st==="broken"||Ct==="kneel")&&(cn.z+=.16,cn.x-=.36,cn.y-=.1,On.x-=.02,e-=2)}if(xn){let o=xn;o.t+=i;let l=or(gn(o.t/o.d,0,1));cn.copy(o.c(l)),cn.y=Math.max(cn.y,.1),On.copy(o.l(l)),e=o.f*(zn?1.22:1)-3*l,o.new&&(o.new=0,Yd.copy(cn),Zd.copy(On),Cl=e),t=9,o.t>=o.d&&(Ng(),xn||(Cl=60))}let r=1-Math.exp(-i*t);Yd.lerp(cn,r),Zd.lerp(On,r),Cl=Ye(Cl,e-ur*3.2,1-Math.exp(-i*14)),ur*=Math.exp(-i*7),cr.multiplyScalar(Math.exp(-i*9)),nn=Math.max(0,nn-i*1.5);let a=(nn*nn+mn.shake*mn.shake*.5)*.07;An.position.copy(Yd).add(cr).add(D(Math.sin(Di*71)*a,Math.sin(Di*83+1)*a,Math.sin(Di*67+2)*a*.5)).add(D(Math.sin(Di*.9)*.012,Math.sin(Di*1.3)*.01,0)),Tu=Ye(Tu,Ct==="fight"?mt.p[0]*-.05+cr.x*.5:0,1-Math.exp(-i*9)),An.up.set(Math.sin(Tu),Math.cos(Tu),0),An.lookAt(Zd),mt.root.visible=!(xn&&Ct==="fight"),An.fov=Cl,An.updateProjectionMatrix(),mn.pts.material.uniforms.h.value=fe.fx.u.sc.value=qn*As/(2*Math.tan(An.fov*Math.PI/360))}h(Vg,"camera");var Qt={a:0,on:0,p:0},Tb={L:Math.PI,R:0,U:-Math.PI/2,D:Math.PI/2};function Ab(i,t){Qt.on=!t&&K.hints,Qt.red=t,Qt.d=Bu[i],Qt.p=0,Qt.now=0,Qt.nt=0,Qt.f=0,Qt.on&&(Qt.a=0)}h(Ab,"cueOn");function ja(){Qt.on=0}h(ja,"cueOff");function vg(i){K.hints&&!Qt.red&&(Qt.f=1,Qt.ok=i,Qt.on=0)}h(vg,"cueHit");function Eb(){if(E&&E.st==="wind"&&Ct==="fight"){let e=q.toHit();Qt.p=gn(1-(e-Xa)/Math.max(.1,E.wt-Xa),0,1),Qt.now=e<=Xa,Qt.to=e,E.par&&(Qt.now=2)}let[i,t]=Dg(q.at("chest",.02));Qt.x==null||Qt.a<.05?(Qt.x=i,Qt.y=t):(Qt.x=Ye(Qt.x,i,.12),Qt.y=Ye(Qt.y,t,.12))}h(Eb,"tele");function ws(i,t,e,n,s){let a=[],o=[];for(let l=0;l<=26;l++){let c=t+(e-t)*l/26,u=n*Math.pow(Math.sin(Math.PI*Math.pow(c,.78)),.85)*(.45+.55*c),f=(c-.5)*s,d=-Math.sin(Math.PI*c)*s*.085;a.push([f,d-u*.62]),o.push([f,d+u*.38])}i.beginPath(),a.forEach((l,c)=>c?i.lineTo(...l):i.moveTo(...l));for(let l of o.reverse())i.lineTo(...l);i.closePath()}h(ws,"stroke");function Cb(i,t){if(Qt.a=gn(Qt.a+(Qt.on?t/.14:-t/.12),0,1),Qt.now&&(Qt.nt+=t),Qt.f>0&&(Qt.f-=t/.26),Qt.a<=0&&Qt.f<=0)return!1;let e=Math.min(Xn,qn)*(zn?.62:.58),n=e*.052,s=Qt.a*Qt.a*(3-2*Qt.a);i.save(),i.translate(Qt.x,Qt.y),i.rotate(Tb[Qt.d]),Qt.d==="L"&&i.scale(1,-1);let r=h((a,o,l)=>{let c=i.createLinearGradient((a-.5)*e,0,(o-.5)*e,0);for(let[u,f]of l)c.addColorStop(u,f);return c},"gr");if(Qt.f>0){let a=Qt.f,o=1-a;i.globalAlpha=a*a,Qt.ok?(i.fillStyle="rgba(255,214,140,.35)",ws(i,0,1,n*(2.2+o*4),e*(1+o*.5)),i.fill(),i.fillStyle="#fffaf0",ws(i,o*.6,1,n*(1.3-o*.7),e*(1+o*.5)),i.fill()):(i.fillStyle="#7d1a10",ws(i,0,1,n*1.2,e),i.fill())}else{let a=.04+.96*Qt.p,o=Qt.now?Math.min(1,Qt.nt/.07):0;if(i.globalAlpha=s,i.fillStyle="rgba(8,7,6,.50)",ws(i,0,1,n*2.1,e*1.04),i.fill(),i.fillStyle="rgba(224,216,200,.30)",ws(i,0,1,n,e),i.fill(),a>.05&&(i.fillStyle=r(Math.max(0,a-.75),a,[[0,"rgba(196,186,168,0)"],[.6,"rgba(226,216,196,.75)"],[1,"#fff6e2"]]),ws(i,0,a,n*1.05,e),i.fill()),o){let d=Math.max(0,1-Qt.nt/.3);i.globalAlpha=s*.45*d,i.fillStyle="#ffcf7a",ws(i,0,1,n*(1.6+(1-d)*4.5),e*(1+(1-d)*.16)),i.fill(),i.globalAlpha=s*o,i.fillStyle="rgba(255,190,96,.35)",ws(i,0,1,n*2.3,e*1.03),i.fill(),i.fillStyle=r(0,1,[[0,"rgba(255,200,120,.10)"],[.5,"#ffd78c"],[1,"#fffdf6"]]),ws(i,0,1,n*1.25,e),i.fill()}let l=(a-.5)*e,c=-Math.sin(Math.PI*a)*e*.085,u=n*(o?3.4:2.1);i.globalAlpha=s*(o?1:.85);let f=i.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"rgba(255,250,236,.95)"),f.addColorStop(.25,"rgba(255,220,150,.45)"),f.addColorStop(1,"rgba(255,190,100,0)"),i.fillStyle=f,i.fillRect(l-u,c-u,u*2,u*2)}return i.restore(),!0}h(Cb,"drawCue");var xi=null,Wn=[],Rb=h(i=>i.target.closest("button,.panel,dialog"),"ui");addEventListener("pointerdown",i=>{if(Ii.start(),!Rb(i)){if(Ct==="intro"&&Pe>.4){Gu();return}Ct==="walk"&&(o0=!0),xi={x:i.clientX,y:i.clientY,id:i.pointerId,last:null},Wn=[[i.clientX,i.clientY,performance.now()]]}},{passive:!0});addEventListener("pointermove",i=>{if(!xi||i.pointerId!==xi.id)return;Wn.push([i.clientX,i.clientY,performance.now()]);let t=i.clientX-xi.x,e=i.clientY-xi.y;if(Math.hypot(t,e)>Math.min(Xn,qn)*.085){let n=Math.abs(t)>Math.abs(e)?t>0?"R":"L":e>0?"D":"U";n!==xi.last&&(xi.last=n,Nl(n)),xi.x=i.clientX,xi.y=i.clientY}},{passive:!0});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{xi&&t.pointerId===xi.id&&(xi=null),o0=!1});document.addEventListener("touchmove",i=>{i.target.closest(".scr")||i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());var Gr=Rt("#trail"),Ki=Gr.getContext("2d"),yg=0;function Ll(){let i=performance.now(),t=Math.min(.05,(i-yg)/1e3);yg=i;let e=Math.min(2,devicePixelRatio||1);if(Wn=Wn.filter(n=>i-n[2]<170),(Gr.width!==Xn*e|0||Gr.height!==qn*e|0)&&(Gr.width=Xn*e|0,Gr.height=qn*e|0),Ki.setTransform(1,0,0,1,0,0),Ll.d&&Ki.clearRect(0,0,Gr.width,Gr.height),Ki.setTransform(e,0,0,e,0,0),Ll.d=Ct==="fight"&&!Ol?Cb(Ki,t):!1,Wn.length>2){Ll.d=!0;for(let[n,s,r]of[[11,.16,"255,190,120"],[4.5,.75,"255,244,226"]]){let a=[],o=[];for(let l=0;l<Wn.length;l++){let c=Wn[Math.max(0,l-1)],u=Wn[Math.min(Wn.length-1,l+1)],f=u[0]-c[0],d=u[1]-c[1],p=Math.hypot(f,d)||1,g=1-(i-Wn[l][2])/170,v=n*g*Math.min(1,(Wn.length-1-l)/2+.15);a.push([Wn[l][0]-d/p*v,Wn[l][1]+f/p*v]),o.push([Wn[l][0]+d/p*v,Wn[l][1]-f/p*v])}Ki.fillStyle=`rgba(${r},${s})`,Ki.beginPath(),a.forEach((l,c)=>c?Ki.lineTo(...l):Ki.moveTo(...l));for(let l of o.reverse())Ki.lineTo(...l);Ki.fill()}}}h(Ll,"drawTrail");var Vl=h((i,t,e)=>{let n=Rt(i);if(n.addEventListener("pointerdown",s=>{if(t(),e)try{n.setPointerCapture(s.pointerId)}catch{}}),e)for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,e)},"dn");Vl("#bL",()=>Qa(-1));Vl("#bR",()=>Qa(1));Vl("#bBlk",()=>Is(!0),()=>Is(!1));Vl("#bMag",p0);Vl("#bPot",Og);addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase();t==="a"&&Qa(-1),t==="d"&&Qa(1),t==="s"&&Is(!0),t==="e"&&p0(),t==="q"&&Og(),t==="escape"&&Gl(!Ol);let e={arrowup:"U",arrowdown:"D",arrowleft:"L",arrowright:"R"}[t];e&&E&&Ct!=="menu"&&(i.preventDefault(),Nl(e))});addEventListener("keyup",i=>{i.key.toLowerCase()==="s"&&Is(!1)});function Gl(i){["fight","kneel","intro"].includes(Ct)&&(Ol=i,i?Rt("#pause").showModal():Rt("#pause").close(),Is(!1))}h(Gl,"pause");Rt("#bPause").onclick=()=>Gl(!0);Rt("#resume").onclick=()=>Gl(!1);Rt("#pause").addEventListener("cancel",()=>Ol=!1);document.addEventListener("visibilitychange",()=>{document.hidden&&Gl(!0)});Rt("#quit").onclick=()=>{Gl(!1),Wl()};Rt("#bChest").onclick=Mb;Rt("#again").onclick=()=>pr?h0():zg();Rt("#toMenu").onclick=()=>pr||Ct!=="end"?Wl():zg();Rt("#go").onclick=()=>{Ii.start(),Hg(),pr||Wr!==fe.cur||fe.u<fe.cur.len-.01?h0():Vu()};var Gg=h(()=>{for(let i of document.querySelectorAll("[data-o=gore]"))i.textContent=K.gore?"Blood on":"Blood off";for(let i of document.querySelectorAll("[data-o=hints]"))i.textContent=K.hints?"Parry cue on":"Parry cue off";for(let i of document.querySelectorAll("[data-o=snd]"))i.textContent=K.snd?"Sound on":"Sound off"},"tg");document.addEventListener("click",i=>{let t=i.target.dataset?.o;t&&(K[t]=K[t]?0:1,t==="gore"&&E&&to(),t==="snd"&&(Ii.start(),Ii.mute(!K.snd)),Ni(),Gg())});var Tn="armor",Hl=h((i,t)=>i==="cape"?xd[t].n:i==="ring"?Zi[t].n:bg[i][t],"nm");function Wl(){Ct="menu",E=null,pr||c0(),K.pts&&(Tn="hero"),zu("menu"),Rt("#hud").classList.remove("cine"),q.root.visible=!1,mt.root.position.set(0,0,0),mt.play("stand",{fade:.2}),$a=0,q.cape.show(!1),hr.m.visible=!1,Za(),Bt.drone(0)}h(Wl,"menu");var _i=null;function Hg(){if(_i){let[i]=_i;_i=null,Fl(i,K[i])}}h(Hg,"unpeek");function Pb(i,t){let e=wl(K,i,t),n=Fa(K,i,t),s=sg(i,t)+(i==="ring"?" \xB7 "+Zi[t].d:"");Rt("#nm").textContent=Hl(i,t),Rt("#sb").innerHTML=e?`${s}<br><span class="mb"><i style="width:${n*100}%"></i></span> ${n>=1?'<b class="ms">Mastered</b>':"Mastery "+Math.floor(n*100)+"%"}`:`${s}<br><button id="buy" class="${K.gold>=Sl(i,t)?"":"no"}">Buy \xB7 ${Sl(i,t)} gold</button>`}h(Pb,"info");function Ib(){let i=xu(K),t=kr(K.lv);Rt("#nm").textContent=`Level ${K.lv}`,Rt("#sb").innerHTML=`<span class="gold">${K.gold} gold</span> \xB7 Life ${K.rb+1} \xB7 Deepest ${K.far}`,Rt("#grid").innerHTML=`<div class="hp"><div class="xb"><i style="width:${K.xp/t*100}%"></i></div><p>${K.xp} / ${t} XP${K.pts?` \xB7 <b>${K.pts} point${K.pts>1?"s":""} to spend</b>`:""}</p>`+ig.map(([e,n,s])=>`<div class="st"><div><b>${n}</b> <span>${K.st[e]}</span><small>${s}</small></div><button data-s="${e}" ${K.pts?"":"disabled"} aria-label="Raise ${n}">+</button></div>`).join("")+`<p class="sum">Health ${i.hp} \xB7 Attack ${Math.round(i.atk*100)} \xB7 Shield ${i.sh} \xB7 Magic ${Math.round(i.mg*100)}</p></div>`}h(Ib,"heroPane");function Za(){if(Rt("#tabs").innerHTML=HM.map(([i,t])=>`<button role="tab" aria-selected="${i===Tn}" data-t="${i}">${t}${i==="hero"&&K.pts?' <i class="dot"></i>':""}</button>`).join(""),Rt("#go").textContent=K.deep?"Onward":K.rb?"Rise and enter":"Enter the hall",Tn==="hero")return Ib();Pb(Tn,_i?_i[1]:K[Tn]),Rt("#grid").innerHTML=[...Array(30)].map((i,t)=>{let e=wl(K,Tn,t),n=Fa(K,Tn,t);return`<button class="it${t===K[Tn]?" on":""}${e?"":" lk"}${_i&&_i[1]===t?" pk":""}" data-i="${t}" aria-label="${Hl(Tn,t)}" style="background-image:url(d/th_${Tn}.webp);background-position:${t%10/9*100}% ${Math.floor(t/10)/2*100}%">${e?n>=1?"<em>\u2605</em>":n>0?`<u style="width:${n*100}%"></u>`:"":`<s>${Sl(Tn,t)}</s>`}</button>`}).join("")}h(Za,"draw");async function Fl(i,t){if(i==="cape"){mt.cape.set(t);return}if(i!=="ring"){try{await mt.wear(i,t)}catch{kn("That piece did not load. Tap it again.","bad",1600);return}i==="helm"&&(mt.on.head.visible=!0)}}h(Fl,"gear");Rt("#tabs").onclick=i=>{let t=i.target.closest("[data-t]")?.dataset.t;t&&(Hg(),Tn=t,Za(),Rt("#grid").scrollTop=0,Rt("#grid .on")?.scrollIntoView({block:"nearest"}),Rt("#tabs [aria-selected=true]").scrollIntoView({inline:"center",block:"nearest"}))};Rt("#grid").onclick=i=>{let t=i.target.closest("[data-s]");if(t){K.pts>0&&(K.pts--,K.st[t.dataset.s]++,Ni(),Bt.combo(),Za());return}let e=i.target.closest(".it");if(!e)return;let n=+e.dataset.i;if(!wl(K,Tn,n)){_i=[Tn,n],Fl(Tn,n),Bt.armor(.5),Za();return}_i=null,K[Tn]=n,Ni(),Fl(Tn,K[Tn]),Bt.armor(),Za()};Rt("#hd").onclick=i=>{if(i.target.id!=="buy"||!_i)return;let[t,e]=_i,n=Sl(t,e);if(K.gold<n){kn("Not enough gold","bad",1100);return}K.gold-=n,K.own[t].push(e),K[t]=e,_i=null,Ni(),Bt.combo(),kn("Bought "+Hl(t,e),"good",1200),Za()};var Mg=0,$d=0,Jd=0,Wg=!1,Xg=h(()=>Kd?Hr.render():Dn.render(En,An),"render");function qg(i){if(Wg)return;requestAnimationFrame(qg);let t=(i-Mg)/1e3;if(Mg=i,Ol||(kg(Math.min(.05,t||.016)),Xg()),Ll(),!document.hidden&&t<.5&&($d+=t,++Jd>=70)){let e=$d/Jd;$d=Jd=0,e>1/40&&(As>1.25?(As-=.25,Lu()):Kd&&e>1/32?Kd=!1:As>.9?(As=.85,Lu()):Dn.shadowMap.enabled&&e>1/26&&(Dn.shadowMap.enabled=!1,yi.castShadow=!1,En.traverse(n=>n.material&&(n.material.needsUpdate=!0))))}}h(qg,"frame");window.__d={Ray:Yo,get sh(){return xn},gore:h(()=>me,"gore"),get K(){return se},loseArm:Pu,loseHelm:e0,loseHead:Fg,set bl(i){fr=vi=Ja=i,to()},log:Md,audio:Ii,cue:Qt,drawTrail:Ll,openUp:f0,CUE:Xa,step:h((i=1,t=1/60)=>{for(let e=0;e<i;e++)kg(t)},"step"),render:h(()=>Xg(),"render"),get G(){return E},get mode(){return Ct},S:K,swipe:Nl,dodge:Qa,block:Is,cast:p0,start:Vu,begin:Gu,menu:Wl,finish:m0,get hero(){return mt},get boss(){return q},NEED:Bu,stop(){Wg=!0},BO:wn,PL:$n,gl:Dn,attackN(i){E.q=[i],u0()},hitB:d0,set ph(i){E.ph=i},ignite:zl,heat(i){$a=i,Wa.heat=i},gear:Fl,cam:An,walk:h0,get world(){return fe},show(i){q.root.visible=i,q.cape.show(i),hr.m.visible=i}};(async()=>{try{Lu(),$m(Dn,En),Jm(Dn,En).catch(s=>console.warn("refl",s));let i=h(s=>Rt("#load i").style.width=s+"%","bar");[Wd,bg,Hd]=await Promise.all([Ha("rig"),Ha("index"),Nm(Dl!==null?"d/tex2.webp":"d/tex.webp"),ng().catch(s=>console.warn("env",s))]),i(30),Wa=fe=new mu(En,{key:yi,rimA:r0,rimB:a0,hemi:Tg,gl:Dn}),K.deep&&fe.restart(K.deep),mt=new Uu(Wd,1,$n,0),q=new Uu(Wd,1.22,wn,Math.PI),lr.add(q.root),mt.len=q.len=1,mt.foot=()=>(Ct==="fight"||Ct==="walk")&&Bt.step(Ct==="walk"?.16:.22),q.foot=()=>Ct!=="menu"&&(Bt.step(.5),nn=Math.max(nn,.1)),mn=new cu(En,Bt),mn.z=.62,mn.b=.27,mn.sfx={boom:h((s,r)=>Bt.boom(),"boom"),cast:h(()=>Bt.magic(),"cast"),hum(){}},Ag=new Nu("#dfe9ee"),hr=new Nu("#b9a8e8");let t=await Ha("proxy"),e=await Ha("head");for(let s of[mt,q]){let r=await ou(t),a=new Qe({colorWrite:!1,depthWrite:!1}),o=s.skin(r,a,!0);o.receiveShadow=!1,o.renderOrder=-5,s.prox=o}me=new vu(lr,Bt),mt.on.head=mt.skin(await ou(e),Br(e,{ex:8,skin:1})),mt.solve(mt.p),q.solve(q.p),mt.root.updateMatrixWorld(!0),q.root.updateMatrixWorld(!0),mt.cape=new ml(En,Hd,mt.b),q.cape=new ml(En,Hd,q.b,{k:1.22,f:-1,q:4}),mt.foe=q,q.foe=mt;for(let s of[mt,q])s.cape.surf=()=>s.g.children.filter(r=>r.isSkinnedMesh&&r.visible);i(45);let n=0;await Promise.all([...["armor","helm","sword","shield"].map(s=>Fl(s,K[s])),q.wear("armor",19,Ya(sn.glow)),q.wear("helm",19,Ya(sn.glow)),q.wear("sword",19,Ya(sn.glow))].map(s=>s.then(()=>i(45+7*++n)))),mt.cape.set(K.cape),q.cape.set(19),Iu=sn.g.join(),Ii.mute(!K.snd),Gg(),await ib(),ku(fe.cur),se.face.visible=se.st.visible=se.nk.visible=!0,Dn.setRenderTarget(wg),Dn.compile(En,An),Dn.setRenderTarget(null),Wl();for(let s=0;s<40;s++)Vg(.1);Rt("#load").remove(),Dl!==null&&(K.seen=1,Vu()),requestAnimationFrame(qg)}catch(i){console.error(i.stack||i),Rt("#load p").textContent="This device could not start the 3D view. Close other tabs and reload."}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
