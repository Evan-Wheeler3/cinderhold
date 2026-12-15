var bm=Object.defineProperty;var h=(i,t)=>bm(i,"name",{value:t,configurable:!0});var $d=0,Uu=1,Kd=2;var er=1,Qd=2,Qr=3,Xi=0,En=1,Fe=2,ni=0,qi=1,Sn=2,Nu=3,Fu=4,jd=5;var ps=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,ap=202,op=203,Ll=204,Dl=205,lp=206,cp=207,hp=208,up=209,fp=210,dp=211,pp=212,mp=213,gp=214,Ul=0,Nl=1,Fl=2,Ws=3,Ol=4,Bl=5,kl=6,zl=7,yc=0,xp=1,_p=2,di=0,mo=1,go=2,xo=3,nr=4,_o=5,vo=6,yo=7,yu="attached",vp="detached",Ou=300,bs=301,ir=302,Mc=303,bc=304,Mo=306,Fr=1e3,bi=1001,Vl=1002,hn=1003,yp=1004;var bo=1005;var en=1006,Sc=1007;var Ai=1008;var Nn=1009,Bu=1010,ku=1011,jr=1012,Tc=1013,pi=1014,qn=1015,pn=1016,wc=1017,Ac=1018,ta=1020,zu=35902,Vu=35899,Gu=1021,Hu=1022,Yn=1023,Ti=1026,Ss=1027,Ec=1028,Cc=1029,Ts=1030,Rc=1031;var Pc=1033,So=33776,To=33777,wo=33778,Ao=33779,Ic=35840,Lc=35841,Dc=35842,Uc=35843,Nc=36196,Fc=37492,Oc=37496,Bc=37488,kc=37489,Eo=37490,zc=37491,Vc=37808,Gc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Jc=37816,$c=37817,Kc=37818,Qc=37819,jc=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,Co=36285,ah=36286;var Na=2300,Gl=2301,Il=2302,Mu=2303,bu=2400,Su=2401,Tu=2402;var Mp=3200;var Ro=0,bp=1,$i="",$e="srgb",Fa="srgb-linear",Oa="linear",Te="srgb";var Gs=7680;var wu=519,Sp=512,Tp=513,wp=514,oh=515,Ap=516,Ep=517,lh=518,Cp=519,Hl=35044,Po=35048;var Wu="300 es",ui=2e3,Or=2001;function Sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}h(Sm,"arrayNeedsUint32");function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}h(Tm,"isTypedArray");function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}h(Ba,"createElementNS");function Rp(){let i=Ba("canvas");return i.style.display="block",i}h(Rp,"createCanvasElement");var cd={},Br=null;function ka(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}h(ka,"log");function Pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}h(Pp,"enhanceLogMessage");function Vt(...i){i=Pp(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}h(Vt,"warn");function qt(...i){i=Pp(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}h(qt,"error");function Wl(...i){let t=i.join(" ");t in cd||(cd[t]=!0,Vt(...i))}h(Wl,"warnOnce");function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}h(r,"probe"),setTimeout(r,e)})}h(Ip,"probeAsync");var Lp={[Ul]:Nl,[Fl]:kl,[Ol]:zl,[Ws]:Bl,[Nl]:Ul,[kl]:Fl,[zl]:Ol,[Bl]:Ws},wi=class{static{h(this,"EventDispatcher")}addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hh=Math.PI/180,Xl=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}h(Si,"generateUUID");function ge(i,t,e){return Math.max(t,Math.min(e,i))}h(ge,"clamp");function wm(i,t){return(i%t+t)%t}h(wm,"euclideanModulo");function Wh(i,t,e){return(1-e)*i+e*t}h(Wh,"lerp");function Mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}h(Mi,"denormalize");function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}h(Pe,"normalize");var et=class i{static{h(this,"Vector2")}static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{static{h(this,"Quaternion")}constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],M=r[a+3];if(d!==M||l!==f||c!==p||u!==m){let x=l*f+c*p+u*m+d*M;x<0&&(f=-f,p=-p,m=-m,M=-M,x=-x);let g=1-o;if(x<.9995){let b=Math.acos(x),S=Math.sin(b);g=Math.sin(g*b)/S,o=Math.sin(o*b)/S,l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,d=d*g+M*o}else{l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,d=d*g+M*o;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*p-c*f,t[e+1]=l*m+u*f+c*d-o*p,t[e+2]=c*m+u*p+o*f-l*d,t[e+3]=u*m-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"YXZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"ZXY":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"ZYX":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"YZX":this._x=f*u*d+c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d-f*p*m;break;case"XZY":this._x=f*u*d-c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d+f*p*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{static{h(this,"Vector3")}static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new D,hd=new un,re=class i{static{h(this,"Matrix3")}static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],m=n[8],M=s[0],x=s[3],g=s[6],b=s[1],S=s[4],T=s[7],y=s[2],v=s[5],A=s[8];return r[0]=a*M+o*b+l*y,r[3]=a*x+o*S+l*v,r[6]=a*g+o*T+l*A,r[1]=c*M+u*b+d*y,r[4]=c*x+u*S+d*v,r[7]=c*g+u*T+d*A,r[2]=f*M+p*b+m*y,r[5]=f*x+p*S+m*v,r[8]=f*g+p*T+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,m=e*d+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=d*M,t[1]=(s*c-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qh.makeScale(t,e)),this}rotate(t){return this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qh=new re,ud=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Am(){let i={enabled:!0,workingColorSpace:Fa,spaces:{},convert:h(function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},"convert"),workingToColorSpace:h(function(s,r){return this.convert(s,this.workingColorSpace,r)},"workingToColorSpace"),colorSpaceToWorking:h(function(s,r){return this.convert(s,r,this.workingColorSpace)},"colorSpaceToWorking"),getPrimaries:h(function(s){return this.spaces[s].primaries},"getPrimaries"),getTransfer:h(function(s){return s===$i?Oa:this.spaces[s].transfer},"getTransfer"),getToneMappingMode:h(function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},"getToneMappingMode"),getLuminanceCoefficients:h(function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},"getLuminanceCoefficients"),define:h(function(s){Object.assign(this.spaces,s)},"define"),_getMatrix:h(function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},"_getMatrix"),_getDrawingBufferColorSpace:h(function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},"_getDrawingBufferColorSpace"),_getUnpackColorSpace:h(function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},"_getUnpackColorSpace"),fromWorkingColorSpace:h(function(s,r){return Wl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},"fromWorkingColorSpace"),toWorkingColorSpace:h(function(s,r){return Wl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)},"toWorkingColorSpace")},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fa]:{primaries:t,whitePoint:n,transfer:Oa,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}h(Am,"createColorManagement");var me=Am();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}h(Wi,"SRGBToLinear");function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}h(Nr,"LinearToSRGB");var _r,ql=class{static{h(this,"ImageUtils")}static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Ba("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Em=0,kr=class{static{h(this,"Source")}constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yh(s[a].image)):r.push(Yh(s[a]))}else r=Yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}h(Yh,"serializeImage");var Cm=0,Zh=new D,An=class i extends wi{static{h(this,"Texture")}constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=en,a=Ai,o=Yn,l=Nn,c=i.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Si(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fr:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fr:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ou;An.DEFAULT_ANISOTROPY=1;var Ie=class i{static{h(this,"Vector4")}static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],m=l[9],M=l[2],x=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,T=(p+1)/2,y=(g+1)/2,v=(u+f)/4,A=(d+M)/4,_=(m+x)/4;return S>T&&S>y?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=A/n):T>y?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=v/s,r=_/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=A/r,s=_/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-m)*(x-m)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(x-m)/b,this.y=(d-M)/b,this.z=(f-u)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends wi{static{h(this,"RenderTarget")}constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new An(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Yl{static{h(this,"WebGLRenderTarget")}constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends An{static{h(this,"DataArrayTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends An{static{h(this,"Data3DTexture")}constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class i{static{h(this,"Matrix4")}static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,d,f,p,m,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,f,p,m,M,x)}set(t,e,n,s,r,a,o,l,c,u,d,f,p,m,M,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=p,g[7]=m,g[11]=M,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*d,m=o*u,M=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=f-M*c,e[9]=-o*l,e[2]=M-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*d,m=c*u,M=c*d;e[0]=f+M*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-m,e[6]=M+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*d,m=c*u,M=c*d;e[0]=f-M*o,e[4]=-a*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*u,e[9]=M-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*d,m=o*u,M=o*d;e[0]=l*u,e[4]=m*c-p,e[8]=f*c+M,e[1]=l*d,e[5]=M*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,M=o*c;e[0]=l*u,e[4]=M-f*d,e[8]=m*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+m,e[10]=f-M*d}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,M=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+M,e[5]=a*u,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*u,e[10]=M*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rm,t,Pm)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ls.crossVectors(n,zn),ls.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ls.crossVectors(n,zn)),ls.normalize(),tl.crossVectors(zn,ls),s[0]=ls.x,s[4]=tl.x,s[8]=zn.x,s[1]=ls.y,s[5]=tl.y,s[9]=zn.y,s[2]=ls.z,s[6]=tl.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],m=n[2],M=n[6],x=n[10],g=n[14],b=n[3],S=n[7],T=n[11],y=n[15],v=s[0],A=s[4],_=s[8],E=s[12],I=s[1],L=s[5],N=s[9],W=s[13],H=s[2],F=s[6],V=s[10],X=s[14],ot=s[3],lt=s[7],yt=s[11],Ct=s[15];return r[0]=a*v+o*I+l*H+c*ot,r[4]=a*A+o*L+l*F+c*lt,r[8]=a*_+o*N+l*V+c*yt,r[12]=a*E+o*W+l*X+c*Ct,r[1]=u*v+d*I+f*H+p*ot,r[5]=u*A+d*L+f*F+p*lt,r[9]=u*_+d*N+f*V+p*yt,r[13]=u*E+d*W+f*X+p*Ct,r[2]=m*v+M*I+x*H+g*ot,r[6]=m*A+M*L+x*F+g*lt,r[10]=m*_+M*N+x*V+g*yt,r[14]=m*E+M*W+x*X+g*Ct,r[3]=b*v+S*I+T*H+y*ot,r[7]=b*A+S*L+T*F+y*lt,r[11]=b*_+S*N+T*V+y*yt,r[15]=b*E+S*W+T*X+y*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],p=t[14],m=t[3],M=t[7],x=t[11],g=t[15],b=l*p-c*f,S=o*p-c*d,T=o*f-l*d,y=a*p-c*u,v=a*f-l*u,A=a*d-o*u;return e*(M*b-x*S+g*T)-n*(m*b-x*y+g*v)+s*(m*S-M*y+g*A)-r*(m*T-M*v+x*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],M=t[13],x=t[14],g=t[15],b=e*o-n*a,S=e*l-s*a,T=e*c-r*a,y=n*l-s*o,v=n*c-r*o,A=s*c-r*l,_=u*M-d*m,E=u*x-f*m,I=u*g-p*m,L=d*x-f*M,N=d*g-p*M,W=f*g-p*x,H=b*W-S*N+T*L+y*I-v*E+A*_;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/H;return t[0]=(o*W-l*N+c*L)*F,t[1]=(s*N-n*W-r*L)*F,t[2]=(M*A-x*v+g*y)*F,t[3]=(f*v-d*A-p*y)*F,t[4]=(l*I-a*W-c*E)*F,t[5]=(e*W-s*I+r*E)*F,t[6]=(x*T-m*A-g*S)*F,t[7]=(u*A-f*T+p*S)*F,t[8]=(a*N-o*I+c*_)*F,t[9]=(n*I-e*N-r*_)*F,t[10]=(m*v-M*T+g*b)*F,t[11]=(d*T-u*v-p*b)*F,t[12]=(o*E-a*L-l*_)*F,t[13]=(e*L-n*E+s*_)*F,t[14]=(M*S-m*y-x*b)*F,t[15]=(u*y-d*S+f*b)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,m=r*d,M=a*u,x=a*d,g=o*d,b=l*c,S=l*u,T=l*d,y=n.x,v=n.y,A=n.z;return s[0]=(1-(M+g))*y,s[1]=(p+T)*y,s[2]=(m-S)*y,s[3]=0,s[4]=(p-T)*v,s[5]=(1-(f+g))*v,s[6]=(x+b)*v,s[7]=0,s[8]=(m+S)*A,s[9]=(x-b)*A,s[10]=(1-(f+M))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,u=1/o,d=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===ui)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Or)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===ui)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Or)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new D,li=new Jt,Rm=new D(0,0,0),Pm=new D(1,1,1),ls=new D,tl=new D,zn=new D,dd=new Jt,pd=new un,Gn=class i{static{h(this,"Euler")}constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var za=class{static{h(this,"Layers")}constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,md=new D,yr=new un,Bi=new Jt,el=new D,Ma=new D,Lm=new D,Dm=new un,gd=new D(1,0,0),xd=new D(0,1,0),_d=new D(0,0,1),vd={type:"added"},Um={type:"removed"},Mr={type:"childadded",child:null},Jh={type:"childremoved",child:null},Ke=class i extends wi{static{h(this,"Object3D")}constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Gn,n=new un,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}h(r,"onRotationChange");function a(){e.setFromQuaternion(n,void 0,!1)}h(a,"onQuaternionChange"),e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new re}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?el.copy(t):el.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ma,el,this.up):Bi.lookAt(el,Ma,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Bi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Um),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(h(r,"serialize"),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}h(a,"extractFromCache")}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new D(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=class extends Ke{static{h(this,"Group")}constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},zr=class{static{h(this,"WebXRController")}constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),g=this._getHandJoint(c,M);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},nl={h:0,s:0,l:0};function $h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}h($h,"hue2rgb");var mt=class{static{h(this,"Color")}constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=wm(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$h(a,r,t+1/3),this.g=$h(a,r,t),this.b=$h(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}h(n,"handleAlpha");let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return me.workingToColorSpace(bn.copy(this),t),Math.round(ge(bn.r*255,0,255))*65536+Math.round(ge(bn.g*255,0,255))*256+Math.round(ge(bn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=$e){me.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(nl);let n=Wh(cs.h,nl.h,e),s=Wh(cs.s,nl.s,e),r=Wh(cs.l,nl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new mt;mt.NAMES=Dp;var Va=class i{static{h(this,"FogExp2")}constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends Ke{static{h(this,"Scene")}constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new D,ki=new D,Kh=new D,zi=new D,br=new D,Sr=new D,yd=new D,Qh=new D,jh=new D,tu=new D,eu=new Ie,nu=new Ie,iu=new Ie,Hi=class i{static{h(this,"Triangle")}constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),ki.subVectors(n,e),Kh.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(ki),l=ci.dot(Kh),c=ki.dot(ki),u=ki.dot(Kh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,n),iu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eu,r.x),a.addScaledVector(nu,r.y),a.addScaledVector(iu,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),ki.subVectors(t,e),ci.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ci.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),Sr.subVectors(r,n),Qh.subVectors(t,n);let l=br.dot(Qh),c=Sr.dot(Qh);if(l<=0&&c<=0)return e.copy(n);jh.subVectors(t,s);let u=br.dot(jh),d=Sr.dot(jh);if(u>=0&&d<=u)return e.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(br,a);tu.subVectors(t,r);let p=br.dot(tu),m=Sr.dot(tu);if(m>=0&&p<=m)return e.copy(r);let M=p*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Sr,o);let x=u*m-p*d;if(x<=0&&d-u>=0&&p-m>=0)return yd.subVectors(r,s),o=(d-u)/(d-u+(p-m)),e.copy(s).addScaledVector(yd,o);let g=1/(x+M+f);return a=M*g,o=f*g,e.copy(n).addScaledVector(br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{static{h(this,"Box3")}constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),il.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(t.matrixWorld),this.union(il)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ba),sl.subVectors(this.max,ba),Tr.subVectors(t.a,ba),wr.subVectors(t.b,ba),Ar.subVectors(t.c,ba),hs.subVectors(wr,Tr),us.subVectors(Ar,wr),Bs.subVectors(Tr,Ar);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Bs.z,Bs.y,hs.z,0,-hs.x,us.z,0,-us.x,Bs.z,0,-Bs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Bs.y,Bs.x,0];return!su(e,Tr,wr,Ar,sl)||(e=[1,0,0,0,1,0,0,0,1],!su(e,Tr,wr,Ar,sl))?!1:(rl.crossVectors(hs,us),e=[rl.x,rl.y,rl.z],su(e,Tr,wr,Ar,sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new D,new D,new D,new D,new D,new D,new D,new D],hi=new D,il=new fi,Tr=new D,wr=new D,Ar=new D,hs=new D,us=new D,Bs=new D,ba=new D,sl=new D,rl=new D,ks=new D;function su(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),u=n.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}h(su,"satForAxes");var Je=new D,al=new et,Fm=0,se=class extends wi{static{h(this,"BufferAttribute")}constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)al.fromBufferAttribute(this,e),al.applyMatrix3(t),this.setXY(e,al.x,al.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ga=class extends se{static{h(this,"Uint16BufferAttribute")}constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ha=class extends se{static{h(this,"Uint32BufferAttribute")}constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends se{static{h(this,"Float32BufferAttribute")}constructor(t,e,n){super(new Float32Array(t),e,n)}},Om=new fi,Sa=new D,ru=new D,Qn=class{static{h(this,"Sphere")}constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Om.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(ru)),this.expandByPoint(Sa.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bm=0,Kn=new Jt,au=new Ke,Er=new D,Vn=new fi,Ta=new fi,cn=new D,fe=class i extends wi{static{h(this,"BufferGeometry")}constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sm(t)?Ha:Ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return au.lookAt(t),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Vn.min,Ta.min),Vn.expandByPoint(cn),cn.addVectors(Vn.max,Ta.max),Vn.expandByPoint(cn)):(Vn.expandByPoint(Ta.min),Vn.expandByPoint(Ta.max))}Vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)cn.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(t,c),cn.add(Er)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new D,l[_]=new D;let c=new D,u=new D,d=new D,f=new et,p=new et,m=new et,M=new D,x=new D;function g(_,E,I){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,_),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,I),u.sub(c),d.sub(c),p.sub(f),m.sub(f);let L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(M.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(L),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(L),o[_].add(M),o[E].add(M),o[I].add(M),l[_].add(x),l[E].add(x),l[I].add(x))}h(g,"handleTriangle");let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let _=0,E=b.length;_<E;++_){let I=b[_],L=I.start,N=I.count;for(let W=L,H=L+N;W<H;W+=3)g(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let S=new D,T=new D,y=new D,v=new D;function A(_){y.fromBufferAttribute(s,_),v.copy(y);let E=o[_];S.copy(E),S.sub(y.multiplyScalar(y.dot(E))).normalize(),T.crossVectors(v,E);let L=T.dot(l[_])<0?-1:1;a.setXYZW(_,S.x,S.y,S.z,L)}h(A,"handleVertex");for(let _=0,E=b.length;_<E;++_){let I=b[_],L=I.start,N=I.count;for(let W=L,H=L+N;W<H;W+=3)A(t.getX(W+0)),A(t.getX(W+1)),A(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),M=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,x),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let g=0;g<u;g++)f[m++]=c[p++]}return new se(f,u,d)}if(h(t,"convertBufferAttribute"),this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{static{h(this,"InterleavedBuffer")}constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new D,Ys=class i{static{h(this,"InterleavedBufferAttribute")}constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},km=0,jn=class extends wi{static{h(this,"Material")}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=qi,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ll&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(h(s,"extractFromCache"),e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hn=class extends jn{static{h(this,"SpriteMaterial")}constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cr,wa=new D,Rr=new D,Pr=new D,Ir=new et,Aa=new et,Up=new Jt,ol=new D,Ea=new D,ll=new D,Md=new et,ou=new et,bd=new et,ti=class extends Ke{static{h(this,"Sprite")}constructor(t=new Hn){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Ys(n,3,0,!1)),Cr.setAttribute("uv",new Ys(n,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Up.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;cl(ol.set(-.5,-.5,0),Pr,a,Rr,s,r),cl(Ea.set(.5,-.5,0),Pr,a,Rr,s,r),cl(ll.set(.5,.5,0),Pr,a,Rr,s,r),Md.set(0,0),ou.set(1,0),bd.set(1,1);let o=t.ray.intersectTriangle(ol,Ea,ll,!1,wa);if(o===null&&(cl(Ea.set(-.5,.5,0),Pr,a,Rr,s,r),ou.set(0,1),o=t.ray.intersectTriangle(ol,ll,Ea,!1,wa),o===null))return;let l=t.ray.origin.distanceTo(wa);l<t.near||l>t.far||e.push({distance:l,point:wa.clone(),uv:Hi.getInterpolation(wa,ol,Ea,ll,Md,ou,bd,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function cl(i,t,e,n,s,r){Ir.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Aa.x=r*Ir.x-s*Ir.y,Aa.y=s*Ir.x+r*Ir.y):Aa.copy(Ir),i.copy(t),i.x+=Aa.x,i.y+=Aa.y,i.applyMatrix4(Up)}h(cl,"transformVertex");var Gi=new D,lu=new D,hl=new D,fs=new D,cu=new D,ul=new D,hu=new D,Zs=class{static{h(this,"Ray")}constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lu.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(lu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hl),o=fs.dot(this.direction),l=-fs.dot(hl),c=fs.lengthSq(),u=Math.abs(1-a*a),d,f,p,m;if(u>0)if(d=a*l-o,f=a*o-l,m=r*u,d>=0)if(f>=-m)if(f<=m){let M=1/u;d*=M,f*=M,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lu).addScaledVector(hl,f),p}intersectSphere(t,e){Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){cu.subVectors(e,t),ul.subVectors(n,t),hu.crossVectors(cu,ul);let a=this.direction.dot(hu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fs.subVectors(this.origin,t);let l=o*this.direction.dot(ul.crossVectors(fs,ul));if(l<0)return null;let c=o*this.direction.dot(cu.cross(fs));if(c<0||l+c>a)return null;let u=-o*fs.dot(hu);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends jn{static{h(this,"MeshBasicMaterial")}constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sd=new Jt,zs=new Zs,fl=new Qn,Td=new D,dl=new D,pl=new D,ml=new D,uu=new D,gl=new D,wd=new D,xl=new D,Xt=class extends Ke{static{h(this,"Mesh")}constructor(t=new fe,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(uu.fromBufferAttribute(d,t),a?gl.addScaledVector(uu,u):gl.addScaledVector(uu.sub(e),u))}e.add(gl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(fl.containsPoint(zs.origin)===!1&&(zs.intersectSphere(fl,Td)===null||zs.origin.distanceToSquared(Td)>(t.far-t.near)**2))&&(Sd.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Sd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){let x=f[m],g=a[x.materialIndex],b=Math.max(x.start,p.start),S=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let T=b,y=S;T<y;T+=3){let v=o.getX(T),A=o.getX(T+1),_=o.getX(T+2);s=_l(this,g,t,n,c,u,d,v,A,_),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let x=m,g=M;x<g;x+=3){let b=o.getX(x),S=o.getX(x+1),T=o.getX(x+2);s=_l(this,a,t,n,c,u,d,b,S,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){let x=f[m],g=a[x.materialIndex],b=Math.max(x.start,p.start),S=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let T=b,y=S;T<y;T+=3){let v=T,A=T+1,_=T+2;s=_l(this,g,t,n,c,u,d,v,A,_),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let x=m,g=M;x<g;x+=3){let b=x,S=x+1,T=x+2;s=_l(this,a,t,n,c,u,d,b,S,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function zm(i,t,e,n,s,r,a,o){let l;if(t.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;xl.copy(o),xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:i}}h(zm,"checkIntersection$1");function _l(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,dl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);let u=zm(i,t,e,n,dl,pl,ml,wd);if(u){let d=new D;Hi.getBarycoord(wd,dl,pl,ml,d),s&&(u.uv=Hi.getInterpolatedAttribute(s,o,l,c,d,new et)),r&&(u.uv1=Hi.getInterpolatedAttribute(r,o,l,c,d,new et)),a&&(u.normal=Hi.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Hi.getNormal(dl,pl,ml,f.normal),u.face=f,u.barycoord=d}return u}h(_l,"checkGeometryIntersection");var Ca=new Ie,Ad=new Ie,Ed=new Ie,Vm=new Ie,Cd=new Jt,vl=new D,fu=new Qn,Rd=new Jt,du=new Zs,Wa=class extends Xt{static{h(this,"SkinnedMesh")}constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vl),this.boundingBox.expandByPoint(vl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vl),this.boundingSphere.expandByPoint(vl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(s),t.ray.intersectsSphere(fu)!==!1&&(Rd.copy(s).invert(),du.copy(t.ray).applyMatrix4(Rd),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,du)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ad.fromBufferAttribute(s.attributes.skinIndex,t),Ed.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ca.copy(e),e.set(0,0,0,0)):(Ca.set(...e,1),e.set(0,0,0)),Ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ed.getComponent(r);if(a!==0){let o=Ad.getComponent(r);Cd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Vm.copy(Ca).applyMatrix4(Cd),a)}}return e.isVector4&&(e.w=Ca.w),e.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends Ke{static{h(this,"Bone")}constructor(){super(),this.isBone=!0,this.type="Bone"}},Hr=class extends An{static{h(this,"DataTexture")}constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,u=hn,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pd=new Jt,Gm=new Jt,Xa=class i{static{h(this,"Skeleton")}constructor(t=[],e=[]){this.uuid=Si(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Gm;Pd.multiplyMatrices(o,e[r]),Pd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Hr(e,t,t,Yn,qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new Gr),this.bones.push(a),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},qa=class extends se{static{h(this,"InstancedBufferAttribute")}constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new Jt,Id=new Jt,yl=[],Ld=new fi,Hm=new Jt,Ra=new Xt,Pa=new Qn,ms=class extends Xt{static{h(this,"InstancedMesh")}constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qa(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Ld.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Pa.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),t.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Id.multiplyMatrices(n,Lr),Ra.matrixWorld=Id,Ra.raycast(t,yl);for(let a=0,o=yl.length;a<o;a++){let l=yl[a];l.instanceId=r,l.object=this,e.push(l)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,Ec,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pu=new D,Wm=new D,Xm=new re,yi=class{static{h(this,"Plane")}constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pu.subVectors(n,e).cross(Wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xm.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Qn,qm=new et(.5,.5),Ml=new D,Wr=class{static{h(this,"Frustum")}constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],p=r[7],m=r[8],M=r[9],x=r[10],g=r[11],b=r[12],S=r[13],T=r[14],y=r[15];if(s[0].setComponents(c-a,p-u,g-m,y-b).normalize(),s[1].setComponents(c+a,p+u,g+m,y+b).normalize(),s[2].setComponents(c+o,p+d,g+M,y+S).normalize(),s[3].setComponents(c-o,p-d,g-M,y-S).normalize(),n)s[4].setComponents(l,f,x,T).normalize(),s[5].setComponents(c-l,p-f,g-x,y-T).normalize();else if(s[4].setComponents(c-l,p-f,g-x,y-T).normalize(),e===ui)s[5].setComponents(c+l,p+f,g+x,y+T).normalize();else if(e===Or)s[5].setComponents(l,f,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=qm.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xr=class extends jn{static{h(this,"LineBasicMaterial")}constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jl=new D,$l=new D,Dd=new Jt,Ia=new Zs,bl=new Qn,mu=new D,Ud=new D,Kl=class extends Ke{static{h(this,"Line")}constructor(t=new fe,e=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Jl.fromBufferAttribute(e,s-1),$l.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Jl.distanceTo($l);t.setAttribute("lineDistance",new Kt(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;Dd.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(Dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let M=p,x=m-1;M<x;M+=c){let g=u.getX(M),b=u.getX(M+1),S=Sl(this,t,Ia,l,g,b,M);S&&e.push(S)}if(this.isLineLoop){let M=u.getX(m-1),x=u.getX(p),g=Sl(this,t,Ia,l,M,x,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let M=p,x=m-1;M<x;M+=c){let g=Sl(this,t,Ia,l,M,M+1,M);g&&e.push(g)}if(this.isLineLoop){let M=Sl(this,t,Ia,l,m-1,p,m-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Jl.fromBufferAttribute(o,s),$l.fromBufferAttribute(o,r),e.distanceSqToSegment(Jl,$l,mu,Ud)>n)return;mu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:Ud.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}h(Sl,"checkIntersection");var Nd=new D,Fd=new D,Ya=class extends Kl{static{h(this,"LineSegments")}constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nd.fromBufferAttribute(e,s),Fd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nd.distanceTo(Fd);t.setAttribute("lineDistance",new Kt(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends jn{static{h(this,"PointsMaterial")}constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Od=new Jt,Au=new Zs,Tl=new Qn,wl=new D,Js=class extends Ke{static{h(this,"Points")}constructor(t=new fe,e=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;Od.copy(s).invert(),Au.copy(t.ray).applyMatrix4(Od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=f,M=p;m<M;m++){let x=c.getX(m);wl.fromBufferAttribute(d,x),Bd(wl,x,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=f,M=p;m<M;m++)wl.fromBufferAttribute(d,m),Bd(wl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bd(i,t,e,n,s,r,a){let o=Au.distanceSqToPoint(i);if(o<e){let l=new D;Au.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}h(Bd,"testPoint");var Za=class extends An{static{h(this,"CubeTexture")}constructor(t=[],e=bs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends An{static{h(this,"CanvasTexture")}constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends An{static{h(this,"DepthTexture")}constructor(t,e,n=pi,s,r,a,o=hn,l=hn,c,u=Ti,d=1){if(u!==Ti&&u!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ql=class extends Yi{static{h(this,"CubeDepthTexture")}constructor(t,e=pi,n=bs,s,r,a=hn,o=hn,l,c=Ti){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends An{static{h(this,"ExternalTexture")}constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gs=class i extends fe{static{h(this,"BoxGeometry")}constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function m(M,x,g,b,S,T,y,v,A,_,E){let I=T/A,L=y/_,N=T/2,W=y/2,H=v/2,F=A+1,V=_+1,X=0,ot=0,lt=new D;for(let yt=0;yt<V;yt++){let Ct=yt*L-W;for(let Dt=0;Dt<F;Dt++){let ce=Dt*I-N;lt[M]=ce*b,lt[x]=Ct*S,lt[g]=H,c.push(lt.x,lt.y,lt.z),lt[M]=0,lt[x]=0,lt[g]=v>0?1:-1,u.push(lt.x,lt.y,lt.z),d.push(Dt/A),d.push(1-yt/_),X+=1}}for(let yt=0;yt<_;yt++)for(let Ct=0;Ct<A;Ct++){let Dt=f+Ct+F*yt,ce=f+Ct+F*(yt+1),ye=f+(Ct+1)+F*(yt+1),ee=f+(Ct+1)+F*yt;l.push(Dt,ce,ee),l.push(ce,ye,ee),ot+=6}o.addGroup(p,ot,E),p+=ot,f+=X}h(m,"buildPlane")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $a=class i extends fe{static{h(this,"CircleGeometry")}constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class i extends fe{static{h(this,"CylinderGeometry")}constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],m=0,M=[],x=n/2,g=0;b(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function b(){let T=new D,y=new D,v=0,A=(e-t)/n;for(let _=0;_<=r;_++){let E=[],I=_/r,L=I*(e-t)+t;for(let N=0;N<=s;N++){let W=N/s,H=W*l+o,F=Math.sin(H),V=Math.cos(H);y.x=L*F,y.y=-I*n+x,y.z=L*V,d.push(y.x,y.y,y.z),T.set(F,A,V).normalize(),f.push(T.x,T.y,T.z),p.push(W,1-I),E.push(m++)}M.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){let I=M[E][_],L=M[E+1][_],N=M[E+1][_+1],W=M[E][_+1];(t>0||E!==0)&&(u.push(I,L,W),v+=3),(e>0||E!==r-1)&&(u.push(L,N,W),v+=3)}c.addGroup(g,v,0),g+=v}h(b,"generateTorso");function S(T){let y=m,v=new et,A=new D,_=0,E=T===!0?t:e,I=T===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,x*I,0),f.push(0,I,0),p.push(.5,.5),m++;let L=m;for(let N=0;N<=s;N++){let H=N/s*l+o,F=Math.cos(H),V=Math.sin(H);A.x=E*V,A.y=x*I,A.z=E*F,d.push(A.x,A.y,A.z),f.push(0,I,0),v.x=F*.5+.5,v.y=V*.5*I+.5,p.push(v.x,v.y),m++}for(let N=0;N<s;N++){let W=y+N,H=L+N;T===!0?u.push(H,H+1,W):u.push(H+1,H,W),_+=3}c.addGroup(g,_,T===!0?1:2),g+=_}h(S,"generateCap")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ei=class i extends Zi{static{h(this,"ConeGeometry")}constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jl=class i extends fe{static{h(this,"PolyhedronGeometry")}constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let S=new D,T=new D,y=new D;for(let v=0;v<e.length;v+=3)p(e[v+0],S),p(e[v+1],T),p(e[v+2],y),l(S,T,y,b)}h(o,"subdivide");function l(b,S,T,y){let v=y+1,A=[];for(let _=0;_<=v;_++){A[_]=[];let E=b.clone().lerp(T,_/v),I=S.clone().lerp(T,_/v),L=v-_;for(let N=0;N<=L;N++)N===0&&_===v?A[_][N]=E:A[_][N]=E.clone().lerp(I,N/L)}for(let _=0;_<v;_++)for(let E=0;E<2*(v-_)-1;E++){let I=Math.floor(E/2);E%2===0?(f(A[_][I+1]),f(A[_+1][I]),f(A[_][I])):(f(A[_][I+1]),f(A[_+1][I+1]),f(A[_+1][I]))}}h(l,"subdivideFace");function c(b){let S=new D;for(let T=0;T<r.length;T+=3)S.x=r[T+0],S.y=r[T+1],S.z=r[T+2],S.normalize().multiplyScalar(b),r[T+0]=S.x,r[T+1]=S.y,r[T+2]=S.z}h(c,"applyRadius");function u(){let b=new D;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let T=x(b)/2/Math.PI+.5,y=g(b)/Math.PI+.5;a.push(T,1-y)}m(),d()}h(u,"generateUVs");function d(){for(let b=0;b<a.length;b+=6){let S=a[b+0],T=a[b+2],y=a[b+4],v=Math.max(S,T,y),A=Math.min(S,T,y);v>.9&&A<.1&&(S<.2&&(a[b+0]+=1),T<.2&&(a[b+2]+=1),y<.2&&(a[b+4]+=1))}}h(d,"correctSeam");function f(b){r.push(b.x,b.y,b.z)}h(f,"pushVertex");function p(b,S){let T=b*3;S.x=t[T+0],S.y=t[T+1],S.z=t[T+2]}h(p,"getVertexByIndex");function m(){let b=new D,S=new D,T=new D,y=new D,v=new et,A=new et,_=new et;for(let E=0,I=0;E<r.length;E+=9,I+=6){b.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),T.set(r[E+6],r[E+7],r[E+8]),v.set(a[I+0],a[I+1]),A.set(a[I+2],a[I+3]),_.set(a[I+4],a[I+5]),y.copy(b).add(S).add(T).divideScalar(3);let L=x(y);M(v,I+0,b,L),M(A,I+2,S,L),M(_,I+4,T,L)}}h(m,"correctUVs");function M(b,S,T,y){y<0&&b.x===1&&(a[S]=b.x-1),T.x===0&&T.z===0&&(a[S]=y/2/Math.PI+.5)}h(M,"correctUV");function x(b){return Math.atan2(b.z,-b.x)}h(x,"azimuth");function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}h(g,"inclination")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class{static{h(this,"Curve")}constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Jt;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Yr=class extends Wn{static{h(this,"EllipseCurve")}constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tc=class extends Yr{static{h(this,"ArcCurve")}constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return h(s,"init"),{initCatmullRom:h(function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},"initCatmullRom"),initNonuniformCatmullRom:h(function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,s(a,o,f,p)},"initNonuniformCatmullRom"),calc:h(function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o},"calc")}}h(Xu,"CubicPoly");var kd=new D,zd=new D,gu=new Xu,xu=new Xu,_u=new Xu,xs=class extends Wn{static{h(this,"CatmullRomCurve3")}constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(zd.subVectors(s[0],s[1]).add(s[0]),c=zd);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=kd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p);M<1e-4&&(M=1),m<1e-4&&(m=M),x<1e-4&&(x=M),gu.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,M,x),xu.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,M,x),_u.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,M,x)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),xu.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),_u.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(gu.calc(l),xu.calc(l),_u.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}h(Vd,"CatmullRom");function Ym(i,t){let e=1-i;return e*e*t}h(Ym,"QuadraticBezierP0");function Zm(i,t){return 2*(1-i)*i*t}h(Zm,"QuadraticBezierP1");function Jm(i,t){return i*i*t}h(Jm,"QuadraticBezierP2");function Da(i,t,e,n){return Ym(i,t)+Zm(i,e)+Jm(i,n)}h(Da,"QuadraticBezier");function $m(i,t){let e=1-i;return e*e*e*t}h($m,"CubicBezierP0");function Km(i,t){let e=1-i;return 3*e*e*i*t}h(Km,"CubicBezierP1");function Qm(i,t){return 3*(1-i)*i*i*t}h(Qm,"CubicBezierP2");function jm(i,t){return i*i*i*t}h(jm,"CubicBezierP3");function Ua(i,t,e,n,s){return $m(i,t)+Km(i,e)+Qm(i,n)+jm(i,s)}h(Ua,"CubicBezier");var Ka=class extends Wn{static{h(this,"CubicBezierCurve")}constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Wn{static{h(this,"CubicBezierCurve3")}constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y),Ua(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends Wn{static{h(this,"LineCurve")}constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Wn{static{h(this,"LineCurve3")}constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Wn{static{h(this,"QuadraticBezierCurve")}constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Wn{static{h(this,"QuadraticBezierCurve3")}constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y),Da(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Wn{static{h(this,"SplineCurve")}constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Vd(o,l.x,c.x,u.x,d.x),Vd(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:xs,CubicBezierCurve:Ka,CubicBezierCurve3:ec,EllipseCurve:Yr,LineCurve:Qa,LineCurve3:nc,QuadraticBezierCurve:ja,QuadraticBezierCurve3:to,SplineCurve:eo}),sc=class extends Wn{static{h(this,"CurvePath")}constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ic[s.type]().fromJSON(s))}return this}},no=class extends sc{static{h(this,"Path")}constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qa(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ja(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ka(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$s=class extends no{static{h(this,"Shape")}constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new no().fromJSON(s))}return this}};function tg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Np(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,d=l;for(let f=e;f<s;f+=e){let p=i[f],m=i[f+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return io(r,a,e,o,l,c,0),a}h(tg,"earcut");function Np(i,t,e,n,s){let r;if(s===gg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Gd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Gd(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(ro(r),r=r.next),r}h(Np,"linkedList");function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}h(Ks,"filterPoints");function io(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ng(i,n,s,r):eg(i)){t.push(l.i,i.i,c.i),ro(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ig(Ks(i),t),io(i,t,e,n,s,r,2)):a===2&&sg(i,t,e,n,s,r):io(Ks(i),t,e,n,s,r,1);break}}}h(io,"earcutLinked");function eg(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&La(s,o,r,l,a,c,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}h(eg,"isEar");function ng(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),m=Math.min(u,d,f),M=Math.max(o,l,c),x=Math.max(u,d,f),g=Eu(p,m,t,e,n),b=Eu(M,x,t,e,n),S=i.prevZ,T=i.nextZ;for(;S&&S.z>=g&&T&&T.z<=b;){if(S.x>=p&&S.x<=M&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&La(o,u,l,d,c,f,S.x,S.y)&&Ve(S.prev,S,S.next)>=0||(S=S.prevZ,T.x>=p&&T.x<=M&&T.y>=m&&T.y<=x&&T!==s&&T!==a&&La(o,u,l,d,c,f,T.x,T.y)&&Ve(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=M&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&La(o,u,l,d,c,f,S.x,S.y)&&Ve(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;T&&T.z<=b;){if(T.x>=p&&T.x<=M&&T.y>=m&&T.y<=x&&T!==s&&T!==a&&La(o,u,l,d,c,f,T.x,T.y)&&Ve(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}h(ng,"isEarHashed");function ig(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zr(n,s)&&Op(n,e,e.next,s)&&so(n,s)&&so(s,n)&&(t.push(n.i,e.i,s.i),ro(e),ro(e.next),e=i=s),e=e.next}while(e!==i);return Ks(e)}h(ig,"cureLocalIntersections");function sg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dg(a,o)){let l=Bp(a,o);a=Ks(a,a.next),l=Ks(l,l.next),io(a,t,e,n,s,r,0),io(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}h(sg,"splitEarcut");function rg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Np(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fg(c))}s.sort(ag);for(let r=0;r<s.length;r++)e=og(s[r],e);return e}h(rg,"eliminateHoles");function ag(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}h(ag,"compareXYSlope");function og(i,t){let e=lg(i,t);if(!e)return t;let n=Bp(e,i);return Ks(n,n.next),Ks(e,e.next)}h(og,"eliminateHole");function lg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,e))return e;do{if(Zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);so(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&cg(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}h(lg,"findHoleBridge");function cg(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}h(cg,"sectorContainsSector");function hg(i,t,e,n){let s=i;do s.z===0&&(s.z=Eu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}h(hg,"indexCurve");function ug(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}h(ug,"sortLinked");function Eu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}h(Eu,"zOrder");function fg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}h(fg,"getLeftmost");function Fp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}h(Fp,"pointInTriangle");function La(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fp(i,t,e,n,s,r,a,o)}h(La,"pointInTriangleExceptFirst");function dg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pg(i,t)&&(so(i,t)&&so(t,i)&&mg(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Zr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}h(dg,"isValidDiagonal");function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}h(Ve,"area");function Zr(i,t){return i.x===t.x&&i.y===t.y}h(Zr,"equals");function Op(i,t,e,n){let s=El(Ve(i,t,e)),r=El(Ve(i,t,n)),a=El(Ve(e,n,i)),o=El(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Al(i,e,t)||r===0&&Al(i,n,t)||a===0&&Al(e,i,n)||o===0&&Al(e,t,n))}h(Op,"intersects");function Al(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}h(Al,"onSegment");function El(i){return i>0?1:i<0?-1:0}h(El,"sign");function pg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Op(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}h(pg,"intersectsPolygon");function so(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}h(so,"locallyInside");function mg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}h(mg,"middleInside");function Bp(i,t){let e=Cu(i.i,i.x,i.y),n=Cu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}h(Bp,"splitPolygon");function Gd(i,t,e,n){let s=Cu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}h(Gd,"insertNode");function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}h(ro,"removeNode");function Cu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}h(Cu,"createNode");function gg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}h(gg,"signedArea");var Ru=class{static{h(this,"Earcut")}static triangulate(t,e,n=2){return tg(t,e,n)}},Hs=class i{static{h(this,"ShapeUtils")}static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hd(t),Wd(n,t);let a=t.length;e.forEach(Hd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Wd(n,e[l]);let o=Ru.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}h(Hd,"removeDupEndPts");function Wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}h(Wd,"addContour");var Jr=class i extends fe{static{h(this,"ExtrudeGeometry")}constructor(t=new $s([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:xg,S,T=!1,y,v,A,_;if(g){S=g.getSpacedPoints(u),T=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;y=g.computeFrenetFrames(u,nt),v=new D,A=new D,_=new D}f||(x=0,p=0,m=0,M=0);let E=o.extractPoints(c),I=E.shape,L=E.holes;if(!Hs.isClockWise(I)){I=I.reverse();for(let nt=0,ct=L.length;nt<ct;nt++){let it=L[nt];Hs.isClockWise(it)&&(L[nt]=it.reverse())}}function W(nt){let it=10000000000000001e-36,wt=nt[0];for(let vt=1;vt<=nt.length;vt++){let jt=vt%nt.length,U=nt[jt],ne=U.x-wt.x,Ut=U.y-wt.y,te=ne*ne+Ut*Ut,ht=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(wt.x),Math.abs(wt.y)),we=it*ht*ht;if(te<=we){nt.splice(jt,1),vt--;continue}wt=U}}h(W,"mergeOverlappingPoints"),W(I),L.forEach(W);let H=L.length,F=I;for(let nt=0;nt<H;nt++){let ct=L[nt];I=I.concat(ct)}function V(nt,ct,it){return ct||qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ct,it)}h(V,"scalePt2");let X=I.length;function ot(nt,ct,it){let wt,vt,jt,U=nt.x-ct.x,ne=nt.y-ct.y,Ut=it.x-nt.x,te=it.y-nt.y,ht=U*U+ne*ne,we=U*te-ne*Ut;if(Math.abs(we)>Number.EPSILON){let P=Math.sqrt(ht),w=Math.sqrt(Ut*Ut+te*te),G=ct.x-ne/P,Q=ct.y+U/P,st=it.x-te/w,ut=it.y+Ut/w,gt=((st-G)*te-(ut-Q)*Ut)/(U*te-ne*Ut);wt=G+U*gt-nt.x,vt=Q+ne*gt-nt.y;let $=wt*wt+vt*vt;if($<=2)return new et(wt,vt);jt=Math.sqrt($/2)}else{let P=!1;U>Number.EPSILON?Ut>Number.EPSILON&&(P=!0):U<-Number.EPSILON?Ut<-Number.EPSILON&&(P=!0):Math.sign(ne)===Math.sign(te)&&(P=!0),P?(wt=-ne,vt=U,jt=Math.sqrt(ht)):(wt=U,vt=ne,jt=Math.sqrt(ht/2))}return new et(wt/jt,vt/jt)}h(ot,"getBevelVec");let lt=[];for(let nt=0,ct=F.length,it=ct-1,wt=nt+1;nt<ct;nt++,it++,wt++)it===ct&&(it=0),wt===ct&&(wt=0),lt[nt]=ot(F[nt],F[it],F[wt]);let yt=[],Ct,Dt=lt.concat();for(let nt=0,ct=H;nt<ct;nt++){let it=L[nt];Ct=[];for(let wt=0,vt=it.length,jt=vt-1,U=wt+1;wt<vt;wt++,jt++,U++)jt===vt&&(jt=0),U===vt&&(U=0),Ct[wt]=ot(it[wt],it[jt],it[U]);yt.push(Ct),Dt=Dt.concat(Ct)}let ce;if(x===0)ce=Hs.triangulateShape(F,L);else{let nt=[],ct=[];for(let it=0;it<x;it++){let wt=it/x,vt=p*Math.cos(wt*Math.PI/2),jt=m*Math.sin(wt*Math.PI/2)+M;for(let U=0,ne=F.length;U<ne;U++){let Ut=V(F[U],lt[U],jt);Ft(Ut.x,Ut.y,-vt),wt===0&&nt.push(Ut)}for(let U=0,ne=H;U<ne;U++){let Ut=L[U];Ct=yt[U];let te=[];for(let ht=0,we=Ut.length;ht<we;ht++){let P=V(Ut[ht],Ct[ht],jt);Ft(P.x,P.y,-vt),wt===0&&te.push(P)}wt===0&&ct.push(te)}}ce=Hs.triangulateShape(nt,ct)}let ye=ce.length,ee=m+M;for(let nt=0;nt<X;nt++){let ct=f?V(I[nt],Dt[nt],ee):I[nt];T?(A.copy(y.normals[0]).multiplyScalar(ct.x),v.copy(y.binormals[0]).multiplyScalar(ct.y),_.copy(S[0]).add(A).add(v),Ft(_.x,_.y,_.z)):Ft(ct.x,ct.y,0)}for(let nt=1;nt<=u;nt++)for(let ct=0;ct<X;ct++){let it=f?V(I[ct],Dt[ct],ee):I[ct];T?(A.copy(y.normals[nt]).multiplyScalar(it.x),v.copy(y.binormals[nt]).multiplyScalar(it.y),_.copy(S[nt]).add(A).add(v),Ft(_.x,_.y,_.z)):Ft(it.x,it.y,d/u*nt)}for(let nt=x-1;nt>=0;nt--){let ct=nt/x,it=p*Math.cos(ct*Math.PI/2),wt=m*Math.sin(ct*Math.PI/2)+M;for(let vt=0,jt=F.length;vt<jt;vt++){let U=V(F[vt],lt[vt],wt);Ft(U.x,U.y,d+it)}for(let vt=0,jt=L.length;vt<jt;vt++){let U=L[vt];Ct=yt[vt];for(let ne=0,Ut=U.length;ne<Ut;ne++){let te=V(U[ne],Ct[ne],wt);T?Ft(te.x,te.y+S[u-1].y,S[u-1].x+it):Ft(te.x,te.y,d+it)}}}tt(),St();function tt(){let nt=s.length/3;if(f){let ct=0,it=X*ct;for(let wt=0;wt<ye;wt++){let vt=ce[wt];$t(vt[2]+it,vt[1]+it,vt[0]+it)}ct=u+x*2,it=X*ct;for(let wt=0;wt<ye;wt++){let vt=ce[wt];$t(vt[0]+it,vt[1]+it,vt[2]+it)}}else{for(let ct=0;ct<ye;ct++){let it=ce[ct];$t(it[2],it[1],it[0])}for(let ct=0;ct<ye;ct++){let it=ce[ct];$t(it[0]+X*u,it[1]+X*u,it[2]+X*u)}}n.addGroup(nt,s.length/3-nt,0)}h(tt,"buildLidFaces");function St(){let nt=s.length/3,ct=0;ft(F,ct),ct+=F.length;for(let it=0,wt=L.length;it<wt;it++){let vt=L[it];ft(vt,ct),ct+=vt.length}n.addGroup(nt,s.length/3-nt,1)}h(St,"buildSideFaces");function ft(nt,ct){let it=nt.length;for(;--it>=0;){let wt=it,vt=it-1;vt<0&&(vt=nt.length-1);for(let jt=0,U=u+x*2;jt<U;jt++){let ne=X*jt,Ut=X*(jt+1),te=ct+wt+ne,ht=ct+vt+ne,we=ct+vt+Ut,P=ct+wt+Ut;Yt(te,ht,we,P)}}}h(ft,"sidewalls");function Ft(nt,ct,it){l.push(nt),l.push(ct),l.push(it)}h(Ft,"v");function $t(nt,ct,it){Me(nt),Me(ct),Me(it);let wt=s.length/3,vt=b.generateTopUV(n,s,wt-3,wt-2,wt-1);Qt(vt[0]),Qt(vt[1]),Qt(vt[2])}h($t,"f3");function Yt(nt,ct,it,wt){Me(nt),Me(ct),Me(wt),Me(ct),Me(it),Me(wt);let vt=s.length/3,jt=b.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);Qt(jt[0]),Qt(jt[1]),Qt(jt[3]),Qt(jt[1]),Qt(jt[2]),Qt(jt[3])}h(Yt,"f4");function Me(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}h(Me,"addVertex");function Qt(nt){r.push(nt.x),r.push(nt.y)}h(Qt,"addUV")}h(a,"addShape")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _g(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ic[s.type]().fromJSON(s)),new i(n,t.options)}},xg={generateTopUV:h(function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,u)]},"generateTopUV"),generateSideWallUV:h(function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],M=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-d),new et(f,1-m),new et(M,1-g)]:[new et(o,1-l),new et(u,1-d),new et(p,1-m),new et(x,1-g)]},"generateSideWallUV")};function _g(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}h(_g,"toJSON$1");var ao=class i extends jl{static{h(this,"IcosahedronGeometry")}constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oo=class i extends fe{static{h(this,"LatheGeometry")}constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new D,f=new et,p=new D,m=new D,M=new D,x=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:x=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-x,p.z=g*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:x=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-x,p.z=g*0,m.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(m)}for(let b=0;b<=e;b++){let S=n+b*u*s,T=Math.sin(S),y=Math.cos(S);for(let v=0;v<=t.length-1;v++){d.x=t[v].x*T,d.y=t[v].y,d.z=t[v].x*y,a.push(d.x,d.y,d.z),f.x=b/e,f.y=v/(t.length-1),o.push(f.x,f.y);let A=l[3*v+0]*T,_=l[3*v+1],E=l[3*v+0]*y;c.push(A,_,E)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){let T=S+b*t.length,y=T,v=T+t.length,A=T+t.length+1,_=T+1;r.push(y,v,_),r.push(A,_,v)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var dn=class i extends fe{static{h(this,"PlaneGeometry")}constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,f=e/l,p=[],m=[],M=[],x=[];for(let g=0;g<u;g++){let b=g*f-a;for(let S=0;S<c;S++){let T=S*d-r;m.push(T,-b,0),M.push(0,0,1),x.push(S/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let S=b+c*g,T=b+c*(g+1),y=b+1+c*(g+1),v=b+1+c*g;p.push(S,T,v),p.push(T,y,v)}this.setIndex(p),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},lo=class i extends fe{static{h(this,"RingGeometry")}constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,f=(e-t)/s,p=new D,m=new et;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let g=r+x/n*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,u.push(m.x,m.y)}d+=f}for(let M=0;M<s;M++){let x=M*(n+1);for(let g=0;g<n;g++){let b=g+x,S=b,T=b+n+1,y=b+n+2,v=b+1;o.push(S,T,v),o.push(T,y,v)}}this.setIndex(o),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ji=class i extends fe{static{h(this,"SphereGeometry")}constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new D,f=new D,p=[],m=[],M=[],x=[];for(let g=0;g<=n;g++){let b=[],S=g/n,T=0;g===0&&a===0?T=.5/e:g===n&&l===Math.PI&&(T=-.5/e);for(let y=0;y<=e;y++){let v=y/e;d.x=-t*Math.cos(s+v*r)*Math.sin(a+S*o),d.y=t*Math.cos(a+S*o),d.z=t*Math.sin(s+v*r)*Math.sin(a+S*o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),x.push(v+T,1-S),b.push(c++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let S=u[g][b+1],T=u[g][b],y=u[g+1][b],v=u[g+1][b+1];(g!==0||a>0)&&p.push(S,T,v),(g!==n-1||l<Math.PI)&&p.push(T,y,v)}this.setIndex(p),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qs=class i extends fe{static{h(this,"TubeGeometry")}constructor(t=new to(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new et,u=new D,d=[],f=[],p=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function M(){for(let S=0;S<e;S++)x(S);x(r===!1?e:0),b(),g()}h(M,"generateBufferData");function x(S){u=t.getPointAt(S/e,u);let T=a.normals[S],y=a.binormals[S];for(let v=0;v<=s;v++){let A=v/s*Math.PI*2,_=Math.sin(A),E=-Math.cos(A);l.x=E*T.x+_*y.x,l.y=E*T.y+_*y.y,l.z=E*T.z+_*y.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}h(x,"generateSegment");function g(){for(let S=1;S<=e;S++)for(let T=1;T<=s;T++){let y=(s+1)*(S-1)+(T-1),v=(s+1)*S+(T-1),A=(s+1)*S+T,_=(s+1)*(S-1)+T;m.push(y,v,_),m.push(v,A,_)}}h(g,"generateIndices");function b(){for(let S=0;S<=e;S++)for(let T=0;T<=s;T++)c.x=S/e,c.y=T/s,p.push(c.x,c.y)}h(b,"generateUVs")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ic[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}h(sr,"cloneUniforms");function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=sr(i[e]);for(let s in n)t[s]=n[s]}return t}h(Tn,"mergeUniforms");function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}h(Xd,"isThreeObject");function vg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}h(vg,"cloneUniformsGroups");function qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}h(qu,"getUnlitUniformColorSpace");var Ki={clone:sr,merge:Tn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends jn{static{h(this,"ShaderMaterial")}constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$r=class extends Ne{static{h(this,"RawShaderMaterial")}constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends jn{static{h(this,"MeshStandardMaterial")}constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var co=class extends jn{static{h(this,"MeshPhongMaterial")}constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rc=class extends jn{static{h(this,"MeshDepthMaterial")}constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ac=class extends jn{static{h(this,"MeshDistanceMaterial")}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}h(Cl,"convertArray");var _s=class{static{h(this,"Interpolant")}constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends _s{static{h(this,"CubicInterpolant")}constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Su:r=t,o=2*e-n;break;case Tu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:a=t,l=2*n-e;break;case Tu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),M=m*m,x=M*m,g=-f*x+2*f*M-f*m,b=(1+f)*x+(-1.5-2*f)*M+(-.5+f)*m+1,S=(-1-p)*x+(1.5+p)*M+.5*m,T=p*x-p*M;for(let y=0;y!==o;++y)r[y]=g*a[u+y]+b*a[c+y]+S*a[l+y]+T*a[d+y];return r}},lc=class extends _s{static{h(this,"LinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},cc=class extends _s{static{h(this,"DiscreteInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hc=class extends _s{static{h(this,"BezierInterpolant")}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,f=u.outTangents;if(!d||!f){let M=(n-e)/(s-e),x=1-M;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*M;return r}let p=o*2,m=t-1;for(let M=0;M!==o;++M){let x=a[c+M],g=a[l+M],b=m*p+M*2,S=f[b],T=f[b+1],y=t*p+M*2,v=d[y],A=d[y+1],_=(n-e)/(s-e),E,I,L,N,W;for(let H=0;H<8;H++){E=_*_,I=E*_,L=1-_,N=L*L,W=N*L;let V=W*e+3*N*_*S+3*L*E*v+I*s-n;if(Math.abs(V)<1e-10)break;let X=3*N*(S-e)+6*L*_*(v-S)+3*E*(s-v);if(Math.abs(X)<1e-10)break;_=_-V/X,_=Math.max(0,Math.min(1,_))}r[M]=W*x+3*N*_*T+3*L*E*A+I*g}return r}},Xn=class{static{h(this,"KeyframeTrack")}constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cl(e,this.TimeBufferType),this.values=Cl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cl(t.times,Array),values:Cl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case Mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,p=d+n;for(let m=0;m!==n;++m){let M=e[d+m];if(M!==e[f+m]||M!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Gl;var vs=class extends Xn{static{h(this,"BooleanKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Na;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Xn{static{h(this,"ColorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="color";var fc=class extends Xn{static{h(this,"NumberKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="number";var dc=class extends _s{static{h(this,"QuaternionLinearInterpolant")}constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},ho=class extends Xn{static{h(this,"QuaternionKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Xn{static{h(this,"StringKeyframeTrack")}constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Na;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Xn{static{h(this,"VectorKeyframeTrack")}constructor(t,e,n,s){super(t,e,n,s)}};pc.prototype.ValueTypeName="vector";var mc=class{static{h(this,"LoadingManager")}constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new mc,gc=class{static{h(this,"Loader")}constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends Ke{static{h(this,"Light")}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},uo=class extends Kr{static{h(this,"HemisphereLight")}constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vu=new Jt,qd=new D,Yd=new D,xc=class{static{h(this,"LightShadow")}constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Or||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new D,Pl=new un,vi=new D,fo=class extends Ke{static{h(this,"Camera")}constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Pl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Pl,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Rl,Pl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Pl,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new D,Zd=new et,Jd=new et,gn=class extends fo{static{h(this,"PerspectiveCamera")}constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xl*2*Math.atan(Math.tan(Hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,Jd),e.subVectors(Jd,Zd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pu=class extends xc{static{h(this,"PointLightShadow")}constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends Kr{static{h(this,"PointLight")}constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ms=class extends fo{static{h(this,"OrthographicCamera")}constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Iu=class extends xc{static{h(this,"DirectionalLightShadow")}constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Kr{static{h(this,"DirectionalLight")}constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Iu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Dr=-90,Ur=1,_c=class extends Ke{static{h(this,"CubeCamera")}constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Dr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new gn(Dr,Ur,t,e);r.layers=this.layers,this.add(r);let a=new gn(Dr,Ur,t,e);a.layers=this.layers,this.add(a);let o=new gn(Dr,Ur,t,e);o.layers=this.layers,this.add(o);let l=new gn(Dr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new gn(Dr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},vc=class extends gn{static{h(this,"ArrayCamera")}constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},po=class{static{h(this,"Timer")}constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=bg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bg(){this._document.hidden===!1&&this.reset()}h(bg,"handleVisibilityChange");var Yu="\\[\\]\\.:\\/",Sg=new RegExp("["+Yu+"]","g"),Zu="[^"+Yu+"]",Tg="[^"+Yu.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",Zu),Ag=/(WCOD+)?/.source.replace("WCOD",Tg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),Rg=new RegExp("^"+wg+Ag+Eg+Cg+"$"),Pg=["material","materials","bones","map"],Lu=class{static{h(this,"Composite")}constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{static{h(this,"PropertyBinding")}constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(t){let e=Rg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=h(function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},"searchNodeSubtree"),s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Lu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var Du=class i{static{h(this,"Matrix2")}static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ju(i,t,e,n){let s=Ig(n);switch(e){case Gu:return i*t;case Ec:return i*t/s.components*s.byteLength;case Cc:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case Hu:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Pc:return i*t*4/s.components*s.byteLength;case So:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Uc:return Math.max(i,16)*Math.max(t,8)/4;case Ic:case Dc:return Math.max(i,8)*Math.max(t,8)/2;case Nc:case Fc:case Bc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Eo:case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}h(Ju,"getByteLength");function Ig(i){switch(i){case Nn:case Bu:return{byteLength:1,components:1};case jr:case ku:case pn:return{byteLength:2,components:1};case wc:case Ac:return{byteLength:2,components:4};case pi:case Tc:case qn:return{byteLength:4,components:1};case zu:case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}h(Ig,"getTextureTypeByteLength");typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function l0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return h(s,"onAnimationFrame"),{start:h(function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},"start"),stop:h(function(){i!==null&&i.cancelAnimationFrame(n),t=!1},"stop"),setAnimationLoop:h(function(r){e=r},"setAnimationLoop"),setContext:h(function(r){i=r},"setContext")}}h(l0,"WebGLAnimation");function Dg(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}h(e,"createBuffer");function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<d.length;p++){let m=d[f],M=d[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let M=d[p];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}h(n,"updateBuffer");function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}h(s,"get");function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}h(r,"remove");function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return h(a,"update"),{get:s,remove:r,update:a}}h(Dg,"WebGLAttributes");var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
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
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ix=`#define PI 3.141592653589793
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
} // validated`,sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rx=`vec3 transformedNormal = objectNormal;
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
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Lx=`uniform sampler2D dfgLUT;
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
}`,Dx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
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
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v_=`float getShadowMask() {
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
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,b_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,G_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`uniform float scale;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,K_=`#define LAMBERT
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
}`,Q_=`#define MATCAP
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
}`,j_=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,o1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 color;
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
}`,f1=`uniform float rotation;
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
}`,d1=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Ug,alphahash_pars_fragment:Ng,alphamap_fragment:Fg,alphamap_pars_fragment:Og,alphatest_fragment:Bg,alphatest_pars_fragment:kg,aomap_fragment:zg,aomap_pars_fragment:Vg,batching_pars_vertex:Gg,batching_vertex:Hg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:Qg,color_fragment:jg,color_pars_fragment:tx,color_pars_vertex:ex,color_vertex:nx,common:ix,cube_uv_reflection_fragment:sx,defaultnormal_vertex:rx,displacementmap_pars_vertex:ax,displacementmap_vertex:ox,emissivemap_fragment:lx,emissivemap_pars_fragment:cx,colorspace_fragment:hx,colorspace_pars_fragment:ux,envmap_fragment:fx,envmap_common_pars_fragment:dx,envmap_pars_fragment:px,envmap_pars_vertex:mx,envmap_physical_pars_fragment:Ax,envmap_vertex:gx,fog_vertex:xx,fog_pars_vertex:_x,fog_fragment:vx,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:bx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Tx,lights_pars_begin:wx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Cx,lights_phong_fragment:Rx,lights_phong_pars_fragment:Px,lights_physical_fragment:Ix,lights_physical_pars_fragment:Lx,lights_fragment_begin:Dx,lights_fragment_maps:Ux,lights_fragment_end:Nx,lightprobes_pars_fragment:Fx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:zx,map_fragment:Vx,map_pars_fragment:Gx,map_particle_fragment:Hx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Yx,morphcolor_vertex:Zx,morphnormal_vertex:Jx,morphtarget_pars_vertex:$x,morphtarget_vertex:Kx,normal_fragment_begin:Qx,normal_fragment_maps:jx,normal_pars_fragment:t_,normal_pars_vertex:e_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:o_,opaque_fragment:l_,packing:c_,premultiplied_alpha_fragment:h_,project_vertex:u_,dithering_fragment:f_,dithering_pars_fragment:d_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:x_,shadowmap_vertex:__,shadowmask_pars_fragment:v_,skinbase_vertex:y_,skinning_pars_vertex:M_,skinning_vertex:b_,skinnormal_vertex:S_,specularmap_fragment:T_,specularmap_pars_fragment:w_,tonemapping_fragment:A_,tonemapping_pars_fragment:E_,transmission_fragment:C_,transmission_pars_fragment:R_,uv_pars_fragment:P_,uv_pars_vertex:I_,uv_vertex:L_,worldpos_vertex:D_,background_vert:U_,background_frag:N_,backgroundCube_vert:F_,backgroundCube_frag:O_,cube_vert:B_,cube_frag:k_,depth_vert:z_,depth_frag:V_,distance_vert:G_,distance_frag:H_,equirect_vert:W_,equirect_frag:X_,linedashed_vert:q_,linedashed_frag:Y_,meshbasic_vert:Z_,meshbasic_frag:J_,meshlambert_vert:$_,meshlambert_frag:K_,meshmatcap_vert:Q_,meshmatcap_frag:j_,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:s1,meshphysical_frag:r1,meshtoon_vert:a1,meshtoon_frag:o1,points_vert:l1,points_frag:c1,shadow_vert:h1,shadow_frag:u1,sprite_vert:f1,sprite_frag:d1},Mt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ci={basic:{uniforms:Tn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Tn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Tn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Tn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Tn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Tn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Tn([Mt.points,Mt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Tn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Tn([Mt.common,Mt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Tn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Tn([Mt.sprite,Mt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Tn([Mt.common,Mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Tn([Mt.lights,Mt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ci.physical={uniforms:Tn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ch={r:0,b:0,g:0},p1=new Jt,c0=new re;c0.set(-1,0,0,0,1,0,0,0,1);function m1(i,t,e,n,s,r){let a=new mt(0),o=s===!0?0:1,l,c,u=null,d=0,f=null;function p(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let T=b.backgroundBlurriness>0;S=t.get(S,T)}return S}h(p,"getBackground");function m(b){let S=!1,T=p(b);T===null?x(a,o):T&&T.isColor&&(x(T,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}h(m,"render");function M(b,S){let T=p(S);T&&(T.isCubeTexture||T.mapping===Mo)?(c===void 0&&(c=new Xt(new gs(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:sr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,v,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:h(function(){return this.uniforms.envMap.value},"get")}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(S.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(c0),c.material.toneMapped=me.getTransfer(T.colorSpace)!==Te,(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Xt(new dn(2,2),new Ne({name:"BackgroundMaterial",uniforms:sr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:h(function(){return this.uniforms.t2D.value},"get")}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(T.colorSpace)!==Te,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}h(M,"addToRenderList");function x(b,S){b.getRGB(ch,qu(i)),e.buffers.color.setClear(ch.r,ch.g,ch.b,S,r)}h(x,"setClear");function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return h(g,"dispose"),{getClearColor:h(function(){return a},"getClearColor"),setClearColor:h(function(b,S=1){a.set(b),o=S,x(a,o)},"setClearColor"),getClearAlpha:h(function(){return o},"getClearAlpha"),setClearAlpha:h(function(b){o=b,x(a,o)},"setClearAlpha"),render:m,addToRenderList:M,dispose:g}}h(m1,"WebGLBackground");function g1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,N,W,H,F){let V=!1,X=d(L,H,W,N);r!==X&&(r=X,c(r.object)),V=p(L,H,W,F),V&&m(L,H,W,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,T(L,N,W,H),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}h(o,"setup");function l(){return i.createVertexArray()}h(l,"createVertexArrayObject");function c(L){return i.bindVertexArray(L)}h(c,"bindVertexArrayObject");function u(L){return i.deleteVertexArray(L)}h(u,"deleteVertexArrayObject");function d(L,N,W,H){let F=H.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let X=L.isInstancedMesh===!0?L.id:0,ot=V[X];ot===void 0&&(ot={},V[X]=ot);let lt=ot[W.id];lt===void 0&&(lt={},ot[W.id]=lt);let yt=lt[F];return yt===void 0&&(yt=f(l()),lt[F]=yt),yt}h(d,"getBindingState");function f(L){let N=[],W=[],H=[];for(let F=0;F<e;F++)N[F]=0,W[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:H,object:L,attributes:{},index:null}}h(f,"createBindingState");function p(L,N,W,H){let F=r.attributes,V=N.attributes,X=0,ot=W.getAttributes();for(let lt in ot)if(ot[lt].location>=0){let Ct=F[lt],Dt=V[lt];if(Dt===void 0&&(lt==="instanceMatrix"&&L.instanceMatrix&&(Dt=L.instanceMatrix),lt==="instanceColor"&&L.instanceColor&&(Dt=L.instanceColor)),Ct===void 0||Ct.attribute!==Dt||Dt&&Ct.data!==Dt.data)return!0;X++}return r.attributesNum!==X||r.index!==H}h(p,"needsUpdate");function m(L,N,W,H){let F={},V=N.attributes,X=0,ot=W.getAttributes();for(let lt in ot)if(ot[lt].location>=0){let Ct=V[lt];Ct===void 0&&(lt==="instanceMatrix"&&L.instanceMatrix&&(Ct=L.instanceMatrix),lt==="instanceColor"&&L.instanceColor&&(Ct=L.instanceColor));let Dt={};Dt.attribute=Ct,Ct&&Ct.data&&(Dt.data=Ct.data),F[lt]=Dt,X++}r.attributes=F,r.attributesNum=X,r.index=H}h(m,"saveCache");function M(){let L=r.newAttributes;for(let N=0,W=L.length;N<W;N++)L[N]=0}h(M,"initAttributes");function x(L){g(L,0)}h(x,"enableAttribute");function g(L,N){let W=r.newAttributes,H=r.enabledAttributes,F=r.attributeDivisors;W[L]=1,H[L]===0&&(i.enableVertexAttribArray(L),H[L]=1),F[L]!==N&&(i.vertexAttribDivisor(L,N),F[L]=N)}h(g,"enableAttributeAndDivisor");function b(){let L=r.newAttributes,N=r.enabledAttributes;for(let W=0,H=N.length;W<H;W++)N[W]!==L[W]&&(i.disableVertexAttribArray(W),N[W]=0)}h(b,"disableUnusedAttributes");function S(L,N,W,H,F,V,X){X===!0?i.vertexAttribIPointer(L,N,W,F,V):i.vertexAttribPointer(L,N,W,H,F,V)}h(S,"vertexAttribPointer");function T(L,N,W,H){M();let F=H.attributes,V=W.getAttributes(),X=N.defaultAttributeValues;for(let ot in V){let lt=V[ot];if(lt.location>=0){let yt=F[ot];if(yt===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(yt=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(yt=L.instanceColor)),yt!==void 0){let Ct=yt.normalized,Dt=yt.itemSize,ce=t.get(yt);if(ce===void 0)continue;let ye=ce.buffer,ee=ce.type,tt=ce.bytesPerElement,St=ee===i.INT||ee===i.UNSIGNED_INT||yt.gpuType===Tc;if(yt.isInterleavedBufferAttribute){let ft=yt.data,Ft=ft.stride,$t=yt.offset;if(ft.isInstancedInterleavedBuffer){for(let Yt=0;Yt<lt.locationSize;Yt++)g(lt.location+Yt,ft.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Yt=0;Yt<lt.locationSize;Yt++)x(lt.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Yt=0;Yt<lt.locationSize;Yt++)S(lt.location+Yt,Dt/lt.locationSize,ee,Ct,Ft*tt,($t+Dt/lt.locationSize*Yt)*tt,St)}else{if(yt.isInstancedBufferAttribute){for(let ft=0;ft<lt.locationSize;ft++)g(lt.location+ft,yt.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ft=0;ft<lt.locationSize;ft++)x(lt.location+ft);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let ft=0;ft<lt.locationSize;ft++)S(lt.location+ft,Dt/lt.locationSize,ee,Ct,Dt*tt,Dt/lt.locationSize*ft*tt,St)}}else if(X!==void 0){let Ct=X[ot];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(lt.location,Ct);break;case 3:i.vertexAttrib3fv(lt.location,Ct);break;case 4:i.vertexAttrib4fv(lt.location,Ct);break;default:i.vertexAttrib1fv(lt.location,Ct)}}}}b()}h(T,"setupVertexAttributes");function y(){E();for(let L in n){let N=n[L];for(let W in N){let H=N[W];for(let F in H){let V=H[F];for(let X in V)u(V[X].object),delete V[X];delete H[F]}}delete n[L]}}h(y,"dispose");function v(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let W in N){let H=N[W];for(let F in H){let V=H[F];for(let X in V)u(V[X].object),delete V[X];delete H[F]}}delete n[L.id]}h(v,"releaseStatesOfGeometry");function A(L){for(let N in n){let W=n[N];for(let H in W){let F=W[H];if(F[L.id]===void 0)continue;let V=F[L.id];for(let X in V)u(V[X].object),delete V[X];delete F[L.id]}}}h(A,"releaseStatesOfProgram");function _(L){for(let N in n){let W=n[N],H=L.isInstancedMesh===!0?L.id:0,F=W[H];if(F!==void 0){for(let V in F){let X=F[V];for(let ot in X)u(X[ot].object),delete X[ot];delete F[V]}delete W[H],Object.keys(W).length===0&&delete n[N]}}}h(_,"releaseStatesOfObject");function E(){I(),a=!0,r!==s&&(r=s,c(r.object))}h(E,"reset");function I(){s.geometry=null,s.program=null,s.wireframe=!1}return h(I,"resetDefaultState"),{setup:o,reset:E,resetDefaultState:I,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:x,disableUnusedAttributes:b}}h(g1,"WebGLBindingStates");function x1(i,t,e){let n;function s(l){n=l}h(s,"setMode");function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}h(r,"render");function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}h(a,"renderInstances");function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,n,1)}h(o,"renderMultiDraw"),this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}h(x1,"WebGLBufferRenderer");function _1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}h(r,"getMaxAnisotropy");function a(A){return!(A!==Yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}h(a,"textureFormatReadable");function o(A){let _=A===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qn&&!_)}h(o,"textureTypeReadable");function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}h(l,"getMaxPrecision");let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:T,maxSamples:y,samples:v}}h(_1,"WebGLCapabilities");function v1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yi,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let b=r?0:n,S=b*4,T=g.clippingState||null;l.value=T,T=u(m,f,S,p);for(let y=0;y!==S;++y)T[y]=e[y];g.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}h(c,"resetGlobalState");function u(d,f,p,m){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=l.value,m!==!0||x===null){let g=p+M*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,T=p;S!==M;++S,T+=4)a.copy(d[S]).applyMatrix4(b,o),a.normal.toArray(x,T),x[T+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}h(u,"projectPlanes")}h(v1,"WebGLClipping");var ws=4,zp=[.125,.215,.35,.446,.526,.582],rr=20,y1=256,Io=new Ms,Vp=new mt,$u=null,Ku=0,Qu=0,ju=!1,M1=new D,ia=class{static{h(this,"PMREMGenerator")}constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M1}=r;$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget($u,Ku,Qu),this._renderer.xr.enabled=ju,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:pn,format:Yn,colorSpace:Fa,depthBuffer:!1},s=Gp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=b1(r)),this._blurMaterial=T1(r,t,e),this._ggxMaterial=S1(r,t,e)}return s}_compileMaterial(t){let e=new Xt(new fe,t);this._renderer.compile(e,Io)}_sceneToCubeUV(t,e,n,s,r){let l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Vp),d.toneMapping=di,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xt(new gs,new fn({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,x=M.material,g=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,g=!0):(x.color.copy(Vp),g=!0);for(let S=0;S<6;S++){let T=S%3;T===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):T===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let y=this._cubeSize;ea(s,T*y,S>2?y:0,y,y),d.setRenderTarget(s),g&&d.render(M,l),d.render(t,l)}d.toneMapping=p,d.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ea(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Io)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),f=0+c*1.25,p=d*f,{_lodMax:m}=this,M=this._sizeLods[n],x=3*M*(n>m-ws?n-m+ws:0),g=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=m-e,ea(r,x,g,3*M,2*M),s.setRenderTarget(r),s.render(o,Io),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,ea(t,x,g,3*M,2*M),s.setRenderTarget(t),s.render(o,Io)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qt("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let f=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*rr-1),M=r/m,x=isFinite(r)?1+Math.floor(u*M):rr;x>rr&&Vt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${rr}`);let g=[],b=0;for(let A=0;A<rr;++A){let _=A/M,E=Math.exp(-_*_/2);g.push(E),A===0?b+=E:A<x&&(b+=2*E)}for(let A=0;A<g.length;A++)g[A]=g[A]/b;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;let T=this._sizeLods[s],y=3*T*(s>S-ws?s-S+ws:0),v=4*(this._cubeSize-T);ea(e,y,v,3*T,2*T),l.setRenderTarget(e),l.render(d,Io)}};function b1(i){let t=[],e=[],n=[],s=i,r=i-ws+1+zp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ws?l=zp[a-i+ws-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,m=6,M=3,x=2,g=1,b=new Float32Array(M*m*p),S=new Float32Array(x*m*p),T=new Float32Array(g*m*p);for(let v=0;v<p;v++){let A=v%3*2/3-1,_=v>2?0:-1,E=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];b.set(E,M*m*v),S.set(f,x*m*v);let I=[v,v,v,v,v,v];T.set(I,g*m*v)}let y=new fe;y.setAttribute("position",new se(b,M)),y.setAttribute("uv",new se(S,x)),y.setAttribute("faceIndex",new se(T,g)),n.push(new Xt(y,null)),s>ws&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}h(b1,"_createPlanes");function Gp(i,t,e){let n=new Ze(i,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}h(Gp,"_createRenderTarget");function ea(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}h(ea,"_setViewport");function S1(i,t,e){return new Ne({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:y1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:dh(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}h(S1,"_getGGXShader");function T1(i,t,e){let n=new Float32Array(rr),s=new D(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}h(T1,"_getBlurShader");function Hp(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}h(Hp,"_getEquirectMaterial");function Wp(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}h(Wp,"_getCubemapMaterial");function dh(){return`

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
	`}h(dh,"_getCommonVertexShader");var uh=class extends Ze{static{h(this,"WebGLCubeRenderTarget")}constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:ni});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=en),new _c(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function w1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}h(s,"get");function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Mc||p===bc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let M=new uh(m.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}h(r,"getCube");function a(f){if(f&&f.isTexture){let p=f.mapping,m=p===Mc||p===bc,M=p===bs||p===ir;if(m||M){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ia(i)),x=m?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let b=f.image;return m&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new ia(i)),x=m?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}h(a,"getPMREM");function o(f,p){return p===Mc?f.mapping=bs:p===bc&&(f.mapping=ir),f}h(o,"mapTextureMapping");function l(f){let p=0,m=6;for(let M=0;M<m;M++)f[M]!==void 0&&p++;return p===m}h(l,"isCubeTextureComplete");function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}h(c,"onCubemapDispose");function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}h(u,"onPMREMDispose");function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return h(d,"dispose"),{get:s,dispose:d}}h(w1,"WebGLEnvironments");function A1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return h(e,"getExtension"),{has:h(function(n){return e(n)!==null},"has"),init:h(function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},"init"),get:h(function(n){let s=e(n);return s===null&&Wl("WebGLRenderer: "+n+" extension not supported."),s},"get")}}h(A1,"WebGLExtensions");function E1(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}h(a,"onGeometryDispose");function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}h(o,"get");function l(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}h(l,"update");function c(d){let f=[],p=d.index,m=d.attributes.position,M=0;if(m===void 0)return;if(p!==null){let b=p.array;M=p.version;for(let S=0,T=b.length;S<T;S+=3){let y=b[S+0],v=b[S+1],A=b[S+2];f.push(y,v,v,A,A,y)}}else{let b=m.array;M=m.version;for(let S=0,T=b.length/3-1;S<T;S+=3){let y=S+0,v=S+1,A=S+2;f.push(y,v,v,A,A,y)}}let x=new(m.count>=65535?Ha:Ga)(f,1);x.version=M;let g=r.get(d);g&&t.remove(g),r.set(d,x)}h(c,"updateWireframeAttribute");function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return h(u,"getWireframeAttribute"),{get:o,update:l,getWireframeAttribute:u}}h(E1,"WebGLGeometries");function C1(i,t,e){let n;function s(d){n=d}h(s,"setMode");let r,a;function o(d){r=d.type,a=d.bytesPerElement}h(o,"setIndex");function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}h(l,"render");function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),e.update(f,n,p))}h(c,"renderInstances");function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let M=0;for(let x=0;x<p;x++)M+=f[x];e.update(M,n,1)}h(u,"renderMultiDraw"),this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}h(C1,"WebGLIndexedBufferRenderer");function R1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}h(n,"update");function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return h(s,"reset"),{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}h(R1,"WebGLInfo");function P1(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let E=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h(E,"disposeTexture"),f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),M===!0&&(S=3);let T=o.attributes.position.count*S,y=1;T>t.maxTextureSize&&(y=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let v=new Float32Array(T*y*4*d),A=new Xs(v,T,y,d);A.type=qn,A.needsUpdate=!0;let _=S*4;for(let I=0;I<d;I++){let L=x[I],N=g[I],W=b[I],H=T*y*4*I;for(let F=0;F<L.count;F++){let V=F*_;p===!0&&(s.fromBufferAttribute(L,F),v[H+V+0]=s.x,v[H+V+1]=s.y,v[H+V+2]=s.z,v[H+V+3]=0),m===!0&&(s.fromBufferAttribute(N,F),v[H+V+4]=s.x,v[H+V+5]=s.y,v[H+V+6]=s.z,v[H+V+7]=0),M===!0&&(s.fromBufferAttribute(W,F),v[H+V+8]=s.x,v[H+V+9]=s.y,v[H+V+10]=s.z,v[H+V+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new et(T,y)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return h(r,"update"),{update:r}}h(P1,"WebGLMorphtargets");function I1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}h(a,"update");function o(){r=new WeakMap}h(o,"dispose");function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return h(l,"onInstancedMeshDispose"),{update:a,dispose:o}}h(I1,"WebGLObjects");var L1={[mo]:"LINEAR_TONE_MAPPING",[go]:"REINHARD_TONE_MAPPING",[xo]:"CINEON_TONE_MAPPING",[nr]:"ACES_FILMIC_TONE_MAPPING",[vo]:"AGX_TONE_MAPPING",[yo]:"NEUTRAL_TONE_MAPPING",[_o]:"CUSTOM_TONE_MAPPING"};function D1(i,t,e,n,s){let r=new Ze(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Yi(t,e):void 0}),a=new Ze(t,e,{type:pn,depthBuffer:!1,stencilBuffer:!1}),o=new fe;o.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let l=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Xt(o,l),u=new Ms(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,M=null,x=[],g=!1;this.setSize=function(b,S){r.setSize(b,S),a.setSize(b,S);for(let T=0;T<x.length;T++){let y=x[T];y.setSize&&y.setSize(b,S)}},this.setEffects=function(b){x=b,g=x.length>0&&x[0].isRenderPass===!0;let S=r.width,T=r.height;for(let y=0;y<x.length;y++){let v=x[y];v.setSize&&v.setSize(S,T)}},this.begin=function(b,S){if(p||b.toneMapping===di&&x.length===0)return!1;if(M=S,S!==null){let T=S.width,y=S.height;(r.width!==T||r.height!==y)&&this.setSize(T,y)}return g===!1&&b.setRenderTarget(r),m=b.toneMapping,b.toneMapping=di,!0},this.hasRenderPass=function(){return g},this.end=function(b,S){b.toneMapping=m,p=!0;let T=r,y=a;for(let v=0;v<x.length;v++){let A=x[v];if(A.enabled!==!1&&(A.render(b,y,T,S),A.needsSwap!==!1)){let _=T;T=y,y=_}}if(d!==b.outputColorSpace||f!==b.toneMapping){d=b.outputColorSpace,f=b.toneMapping,l.defines={},me.getTransfer(d)===Te&&(l.defines.SRGB_TRANSFER="");let v=L1[f];v&&(l.defines[v]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(M),b.render(c,u),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}h(D1,"WebGLOutput");var h0=new An,nf=new Yi(1,1),u0=new Xs,f0=new Zl,d0=new Za,Xp=[],qp=[],Yp=new Float32Array(16),Zp=new Float32Array(9),Jp=new Float32Array(4);function sa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xp[s];if(r===void 0&&(r=new Float32Array(s),Xp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}h(sa,"flatten");function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}h(nn,"arraysEqual");function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}h(sn,"copyArray");function ph(i,t){let e=qp[t];e===void 0&&(e=new Int32Array(t),qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}h(ph,"allocTexUnits");function U1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}h(U1,"setValueV1f");function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}h(N1,"setValueV2f");function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}h(F1,"setValueV3f");function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}h(O1,"setValueV4f");function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Jp.set(n),i.uniformMatrix2fv(this.addr,!1,Jp),sn(e,n)}}h(B1,"setValueM2");function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Zp.set(n),i.uniformMatrix3fv(this.addr,!1,Zp),sn(e,n)}}h(k1,"setValueM3");function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Yp.set(n),i.uniformMatrix4fv(this.addr,!1,Yp),sn(e,n)}}h(z1,"setValueM4");function V1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}h(V1,"setValueV1i");function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}h(G1,"setValueV2i");function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}h(H1,"setValueV3i");function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}h(W1,"setValueV4i");function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}h(X1,"setValueV1ui");function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}h(q1,"setValueV2ui");function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}h(Y1,"setValueV3ui");function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}h(Z1,"setValueV4ui");function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nf.compareFunction=e.isReversedDepthBuffer()?lh:oh,r=nf):r=h0,e.setTexture2D(t||r,s)}h(J1,"setValueT1");function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||f0,s)}h($1,"setValueT3D1");function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||d0,s)}h(K1,"setValueT6");function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||u0,s)}h(Q1,"setValueT2DArray1");function j1(i){switch(i){case 5126:return U1;case 35664:return N1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return k1;case 35676:return z1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return Q1}}h(j1,"getSingularSetter");function tv(i,t){i.uniform1fv(this.addr,t)}h(tv,"setValueV1fArray");function ev(i,t){let e=sa(t,this.size,2);i.uniform2fv(this.addr,e)}h(ev,"setValueV2fArray");function nv(i,t){let e=sa(t,this.size,3);i.uniform3fv(this.addr,e)}h(nv,"setValueV3fArray");function iv(i,t){let e=sa(t,this.size,4);i.uniform4fv(this.addr,e)}h(iv,"setValueV4fArray");function sv(i,t){let e=sa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}h(sv,"setValueM2Array");function rv(i,t){let e=sa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}h(rv,"setValueM3Array");function av(i,t){let e=sa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}h(av,"setValueM4Array");function ov(i,t){i.uniform1iv(this.addr,t)}h(ov,"setValueV1iArray");function lv(i,t){i.uniform2iv(this.addr,t)}h(lv,"setValueV2iArray");function cv(i,t){i.uniform3iv(this.addr,t)}h(cv,"setValueV3iArray");function hv(i,t){i.uniform4iv(this.addr,t)}h(hv,"setValueV4iArray");function uv(i,t){i.uniform1uiv(this.addr,t)}h(uv,"setValueV1uiArray");function fv(i,t){i.uniform2uiv(this.addr,t)}h(fv,"setValueV2uiArray");function dv(i,t){i.uniform3uiv(this.addr,t)}h(dv,"setValueV3uiArray");function pv(i,t){i.uniform4uiv(this.addr,t)}h(pv,"setValueV4uiArray");function mv(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nf:a=h0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}h(mv,"setValueT1Array");function gv(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||f0,r[a])}h(gv,"setValueT3DArray");function xv(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||d0,r[a])}h(xv,"setValueT6Array");function _v(i,t,e){let n=this.cache,s=t.length,r=ph(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||u0,r[a])}h(_v,"setValueT2DArrayArray");function vv(i){switch(i){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return fv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return _v}}h(vv,"getPureArraySetter");var sf=class{static{h(this,"SingleUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j1(e.type)}},rf=class{static{h(this,"PureArrayUniform")}constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vv(e.type)}},af=class{static{h(this,"StructuredUniform")}constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function $p(i,t){i.seq.push(t),i.map[t.id]=t}h($p,"addUniform");function yv(i,t,e){let n=i.name,s=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),a=tf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$p(e,c===void 0?new sf(o,i,t):new rf(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new af(o),$p(e,d)),e=d}}}h(yv,"parseUniform");var na=class{static{h(this,"WebGLUniforms")}constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}h(Kp,"WebGLShader");var Mv=37297,bv=0;function Sv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}h(Sv,"handleSource");var Qp=new re;function Tv(i){me._getMatrix(Qp,me.workingColorSpace,i);let t=`mat3( ${Qp.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Oa:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}h(Tv,"getEncodingComponents");function jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sv(i.getShaderSource(t),o)}else return r}h(jp,"getShaderErrors");function wv(i,t){let e=Tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}h(wv,"getTexelEncodingFunction");var Av={[mo]:"Linear",[go]:"Reinhard",[xo]:"Cineon",[nr]:"ACESFilmic",[vo]:"AgX",[yo]:"Neutral",[_o]:"Custom"};function Ev(i,t){let e=Av[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}h(Ev,"getToneMappingFunction");var hh=new D;function Cv(){me.getLuminanceCoefficients(hh);let i=hh.x.toFixed(4),t=hh.y.toFixed(4),e=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}h(Cv,"getLuminanceFunction");function Rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}h(Rv,"generateVertexExtensions");function Pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}h(Pv,"generateDefines");function Iv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}h(Iv,"fetchAttributeLocations");function Do(i){return i!==""}h(Do,"filterEmptyLine");function t0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}h(t0,"replaceLightNums");function e0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}h(e0,"replaceClippingPlaneNums");var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(i){return i.replace(Lv,Uv)}h(of,"resolveIncludes");var Dv=new Map;function Uv(i,t){let e=de[t];if(e===void 0){let n=Dv.get(t);if(n!==void 0)e=de[n],Vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return of(e)}h(Uv,"includeReplacer");var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(i){return i.replace(Nv,Fv)}h(n0,"unrollLoops");function Fv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}h(Fv,"loopReplacer");function i0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}h(i0,"generatePrecision");var Ov={[er]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Bv(i){return Ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}h(Bv,"generateShadowMapTypeDefine");var kv={[bs]:"ENVMAP_TYPE_CUBE",[ir]:"ENVMAP_TYPE_CUBE",[Mo]:"ENVMAP_TYPE_CUBE_UV"};function zv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":kv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}h(zv,"generateEnvMapTypeDefine");var Vv={[ir]:"ENVMAP_MODE_REFRACTION"};function Gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}h(Gv,"generateEnvMapModeDefine");var Hv={[yc]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function Wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hv[i.combine]||"ENVMAP_BLENDING_NONE"}h(Wv,"generateEnvMapBlendingDefine");function Xv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}h(Xv,"generateCubeUVSize");function qv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bv(e),c=zv(e),u=Gv(e),d=Wv(e),f=Xv(e),p=Rv(e),m=Pv(r),M=s.createProgram(),x,g,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Do).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Do).join(`
`),g.length>0&&(g+=`
`)):(x=[i0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),g=[i0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?de.tonemapping_pars_fragment:"",e.toneMapping!==di?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),a=of(a),a=t0(a,e),a=e0(a,e),o=of(o),o=t0(o,e),o=e0(o,e),a=n0(a),o=n0(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=b+x+a,T=b+g+o,y=Kp(s,s.VERTEX_SHADER,S),v=Kp(s,s.FRAGMENT_SHADER,T);s.attachShader(M,y),s.attachShader(M,v),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function A(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(M)||"",W=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(v)||"",F=N.trim(),V=W.trim(),X=H.trim(),ot=!0,lt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,y,v);else{let yt=jp(s,y,"vertex"),Ct=jp(s,v,"fragment");qt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+yt+`
`+Ct)}else F!==""?Vt("WebGLProgram: Program Info Log:",F):(V===""||X==="")&&(lt=!1);lt&&(L.diagnostics={runnable:ot,programLog:F,vertexShader:{log:V,prefix:x},fragmentShader:{log:X,prefix:g}})}s.deleteShader(y),s.deleteShader(v),_=new na(s,M),E=Iv(s,M)}h(A,"onFirstUse");let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(M,Mv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=y,this.fragmentShader=v,this}h(qv,"WebGLProgram");var Yv=0,lf=class{static{h(this,"WebGLShaderCache")}constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cf(t),e.set(t,n)),n}},cf=class{static{h(this,"WebGLShaderStage")}constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};function Zv(i){return i===Ts||i===Eo||i===Co}h(Zv,"isPackedRGFormat");function Jv(i,t,e,n,s,r){let a=new za,o=new lf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}h(m,"getChannel");function M(_,E,I,L,N,W){let H=L.fog,F=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ot=t.get(_.envMap||V,X),lt=ot&&ot.mapping===Mo?ot.image.height:null,yt=p[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let Ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Dt=Ct!==void 0?Ct.length:0,ce=0;F.morphAttributes.position!==void 0&&(ce=1),F.morphAttributes.normal!==void 0&&(ce=2),F.morphAttributes.color!==void 0&&(ce=3);let ye,ee,tt,St;if(yt){let oe=Ci[yt];ye=oe.vertexShader,ee=oe.fragmentShader}else ye=_.vertexShader,ee=_.fragmentShader,o.update(_),tt=o.getVertexShaderID(_),St=o.getFragmentShaderID(_);let ft=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),$t=N.isInstancedMesh===!0,Yt=N.isBatchedMesh===!0,Me=!!_.map,Qt=!!_.matcap,nt=!!ot,ct=!!_.aoMap,it=!!_.lightMap,wt=!!_.bumpMap,vt=!!_.normalMap,jt=!!_.displacementMap,U=!!_.emissiveMap,ne=!!_.metalnessMap,Ut=!!_.roughnessMap,te=_.anisotropy>0,ht=_.clearcoat>0,we=_.dispersion>0,P=_.iridescence>0,w=_.sheen>0,G=_.transmission>0,Q=te&&!!_.anisotropyMap,st=ht&&!!_.clearcoatMap,ut=ht&&!!_.clearcoatNormalMap,gt=ht&&!!_.clearcoatRoughnessMap,$=P&&!!_.iridescenceMap,j=P&&!!_.iridescenceThicknessMap,Et=w&&!!_.sheenColorMap,It=w&&!!_.sheenRoughnessMap,xt=!!_.specularMap,dt=!!_.specularColorMap,ie=!!_.specularIntensityMap,he=G&&!!_.transmissionMap,Se=G&&!!_.thicknessMap,O=!!_.gradientMap,pt=!!_.alphaMap,K=_.alphaTest>0,Rt=!!_.alphaHash,_t=!!_.extensions,at=di;_.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(at=i.toneMapping);let Ot={shaderID:yt,shaderType:_.type,shaderName:_.name,vertexShader:ye,fragmentShader:ee,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Yt,batchingColor:Yt&&N._colorsTexture!==null,instancing:$t,instancingColor:$t&&N.instanceColor!==null,instancingMorph:$t&&N.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:Qt,envMap:nt,envMapMode:nt&&ot.mapping,envMapCubeUVHeight:lt,aoMap:ct,lightMap:it,bumpMap:wt,normalMap:vt,displacementMap:jt,emissiveMap:U,normalMapObjectSpace:vt&&_.normalMapType===bp,normalMapTangentSpace:vt&&_.normalMapType===Ro,packedNormalMap:vt&&_.normalMapType===Ro&&Zv(_.normalMap.format),metalnessMap:ne,roughnessMap:Ut,anisotropy:te,anisotropyMap:Q,clearcoat:ht,clearcoatMap:st,clearcoatNormalMap:ut,clearcoatRoughnessMap:gt,dispersion:we,iridescence:P,iridescenceMap:$,iridescenceThicknessMap:j,sheen:w,sheenColorMap:Et,sheenRoughnessMap:It,specularMap:xt,specularColorMap:dt,specularIntensityMap:ie,transmission:G,transmissionMap:he,thicknessMap:Se,gradientMap:O,opaque:_.transparent===!1&&_.blending===qi&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:K,alphaHash:Rt,combine:_.combine,mapUv:Me&&m(_.map.channel),aoMapUv:ct&&m(_.aoMap.channel),lightMapUv:it&&m(_.lightMap.channel),bumpMapUv:wt&&m(_.bumpMap.channel),normalMapUv:vt&&m(_.normalMap.channel),displacementMapUv:jt&&m(_.displacementMap.channel),emissiveMapUv:U&&m(_.emissiveMap.channel),metalnessMapUv:ne&&m(_.metalnessMap.channel),roughnessMapUv:Ut&&m(_.roughnessMap.channel),anisotropyMapUv:Q&&m(_.anisotropyMap.channel),clearcoatMapUv:st&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:It&&m(_.sheenRoughnessMap.channel),specularMapUv:xt&&m(_.specularMap.channel),specularColorMapUv:dt&&m(_.specularColorMap.channel),specularIntensityMapUv:ie&&m(_.specularIntensityMap.channel),transmissionMapUv:he&&m(_.transmissionMap.channel),thicknessMapUv:Se&&m(_.thicknessMap.channel),alphaMapUv:pt&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(vt||te),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Me||pt),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ft,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:ce,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:U&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fe,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&_.extensions.multiDraw===!0||Yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}h(M,"getParameters");function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(E,_),b(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}h(x,"getProgramCacheKey");function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}h(g,"getProgramCacheKeyParameters");function b(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}h(b,"getProgramCacheKeyBooleans");function S(_){let E=p[_.type],I;if(E){let L=Ci[E];I=Ki.clone(L.uniforms)}else I=_.uniforms;return I}h(S,"getUniforms");function T(_,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new qv(i,E,_,s),c.push(I),u.set(E,I)),I}h(T,"acquireProgram");function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}h(y,"releaseProgram");function v(_){o.remove(_)}h(v,"releaseShaderCache");function A(){o.dispose()}return h(A,"dispose"),{getParameters:M,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:y,releaseShaderCache:v,programs:c,dispose:A}}h(Jv,"WebGLPrograms");function $v(){let i=new WeakMap;function t(a){return i.has(a)}h(t,"has");function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}h(e,"get");function n(a){i.delete(a)}h(n,"remove");function s(a,o,l){i.get(a)[o]=l}h(s,"update");function r(){i=new WeakMap}return h(r,"dispose"),{has:t,get:e,remove:n,update:s,dispose:r}}h($v,"WebGLProperties");function Kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}h(Kv,"painterSortStable");function s0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}h(s0,"reversePainterSortStable");function r0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}h(r,"init");function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}h(a,"materialVariant");function o(f,p,m,M,x,g){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:x,group:g},i[t]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=m,b.materialVariant=a(f),b.groupOrder=M,b.renderOrder=f.renderOrder,b.z=x,b.group=g),t++,b}h(o,"getNextRenderItem");function l(f,p,m,M,x,g){let b=o(f,p,m,M,x,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}h(l,"push");function c(f,p,m,M,x,g){let b=o(f,p,m,M,x,g);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}h(c,"unshift");function u(f,p){e.length>1&&e.sort(f||Kv),n.length>1&&n.sort(p||s0),s.length>1&&s.sort(p||s0)}h(u,"sort");function d(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return h(d,"finish"),{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}h(r0,"WebGLRenderList");function Qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new r0,i.set(n,[a])):s>=r.length?(a=new r0,r.push(a)):a=r[s],a}h(t,"get");function e(){i=new WeakMap}return h(e,"dispose"),{get:t,dispose:e}}h(Qv,"WebGLRenderLists");function jv(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new mt};break;case"SpotLight":e={position:new D,direction:new D,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e},"get")}}h(jv,"UniformsCache");function ty(){let i={};return{get:h(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e},"get")}}h(ty,"ShadowUniformsCache");var ey=0;function ny(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}h(ny,"shadowCastingAndTexturingLightsFirst");function iy(i){let t=new jv,e=ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Jt,a=new Jt;function o(c){let u=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,m=0,M=0,x=0,g=0,b=0,S=0,T=0,y=0,v=0,A=0;c.sort(ny);for(let E=0,I=c.length;E<I;E++){let L=c[E],N=L.color,W=L.intensity,H=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ts?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*W,d+=N.g*W,f+=N.b*W;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],W);A++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,ot=e.get(L);ot.shadowIntensity=X.intensity,ot.shadowBias=X.bias,ot.shadowNormalBias=X.normalBias,ot.shadowRadius=X.radius,ot.shadowMapSize=X.mapSize,n.directionalShadow[p]=ot,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=V,p++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(N).multiplyScalar(W),V.distance=H,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[M]=V;let X=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,X.updateMatrices(L),L.castShadow&&v++),n.spotLightMatrix[M]=X.matrix,L.castShadow){let ot=e.get(L);ot.shadowIntensity=X.intensity,ot.shadowBias=X.bias,ot.shadowNormalBias=X.normalBias,ot.shadowRadius=X.radius,ot.shadowMapSize=X.mapSize,n.spotShadow[M]=ot,n.spotShadowMap[M]=F,T++}M++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(N).multiplyScalar(W),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=V,x++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let X=L.shadow,ot=e.get(L);ot.shadowIntensity=X.intensity,ot.shadowBias=X.bias,ot.shadowNormalBias=X.normalBias,ot.shadowRadius=X.radius,ot.shadowMapSize=X.mapSize,ot.shadowCameraNear=X.camera.near,ot.shadowCameraFar=X.camera.far,n.pointShadow[m]=ot,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=V,m++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(W),V.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[g]=V,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let _=n.hash;(_.directionalLength!==p||_.pointLength!==m||_.spotLength!==M||_.rectAreaLength!==x||_.hemiLength!==g||_.numDirectionalShadows!==b||_.numPointShadows!==S||_.numSpotShadows!==T||_.numSpotMaps!==y||_.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=x,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=T+y-v,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=A,_.directionalLength=p,_.pointLength=m,_.spotLength=M,_.rectAreaLength=x,_.hemiLength=g,_.numDirectionalShadows=b,_.numPointShadows=S,_.numSpotShadows=T,_.numSpotMaps=y,_.numLightProbes=A,n.version=ey++)}h(o,"setup");function l(c,u){let d=0,f=0,p=0,m=0,M=0,x=u.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let S=c[g];if(S.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(S.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let T=n.hemi[M];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),M++}}}return h(l,"setupView"),{setup:o,setupView:l,state:n}}h(iy,"WebGLLights");function a0(i){let t=new iy(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}h(r,"init");function a(f){e.push(f)}h(a,"pushLight");function o(f){n.push(f)}h(o,"pushShadow");function l(f){s.push(f)}h(l,"pushLightProbeGrid");function c(){t.setup(e)}h(c,"setupLights");function u(f){t.setupView(e,f)}h(u,"setupLightsView");let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}h(a0,"WebGLRenderState");function sy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new a0(i),t.set(s,[o])):r>=a.length?(o=new a0(i),a.push(o)):o=a[r],o}h(e,"get");function n(){t=new WeakMap}return h(n,"dispose"),{get:e,dispose:n}}h(sy,"WebGLRenderStates");var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`,oy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],ly=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],o0=new Jt,Lo=new D,ef=new D;function cy(i,t,e){let n=new Wr,s=new et,r=new et,a=new Ie,o=new rc,l=new ac,c={},u=e.maxTextureSize,d={[Xi]:En,[En]:Xi,[Fe]:Fe},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:ry,fragmentShader:ay}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fe;m.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Xt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(v,A,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;this.type===Qd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=er);let E=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ni),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=g!==this.type;W&&A.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(F=>F.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,F=v.length;H<F;H++){let V=v[H],X=V.shadow;if(X===void 0){Vt("WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ot=X.getFrameExtents();s.multiply(ot),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y));let lt=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=lt,X.map===null||W===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Qr){if(V.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ze(s.x,s.y,{format:Ts,type:pn,minFilter:en,magFilter:en,generateMipmaps:!1}),X.map.texture.name=V.name+".shadowMap",X.map.depthTexture=new Yi(s.x,s.y,qn),X.map.depthTexture.name=V.name+".shadowMapDepth",X.map.depthTexture.format=Ti,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=hn,X.map.depthTexture.magFilter=hn}else V.isPointLight?(X.map=new uh(s.x),X.map.depthTexture=new Ql(s.x,pi)):(X.map=new Ze(s.x,s.y),X.map.depthTexture=new Yi(s.x,s.y,pi)),X.map.depthTexture.name=V.name+".shadowMap",X.map.depthTexture.format=Ti,this.type===er?(X.map.depthTexture.compareFunction=lt?lh:oh,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=hn,X.map.depthTexture.magFilter=hn);X.camera.updateProjectionMatrix()}let yt=X.map.isWebGLCubeRenderTarget?6:1;for(let Ct=0;Ct<yt;Ct++){if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(X.map),i.clear());let Dt=X.getViewport(Ct);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),N.viewport(a)}if(V.isPointLight){let Dt=X.camera,ce=X.matrix,ye=V.distance||Dt.far;ye!==Dt.far&&(Dt.far=ye,Dt.updateProjectionMatrix()),Lo.setFromMatrixPosition(V.matrixWorld),Dt.position.copy(Lo),ef.copy(Dt.position),ef.add(oy[Ct]),Dt.up.copy(ly[Ct]),Dt.lookAt(ef),Dt.updateMatrixWorld(),ce.makeTranslation(-Lo.x,-Lo.y,-Lo.z),o0.multiplyMatrices(Dt.projectionMatrix,Dt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(o0,Dt.coordinateSystem,Dt.reversedDepth)}else X.updateMatrices(V);n=X.getFrustum(),T(A,_,X.camera,V,this.type)}X.isPointLightShadow!==!0&&this.type===Qr&&b(X,_),X.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(E,I,L)};function b(v,A){let _=t.update(M);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ze(s.x,s.y,{format:Ts,type:pn})),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(A,null,_,f,M,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(A,null,_,p,M,null)}h(b,"VSMPass");function S(v,A,_,E){let I=null,L=_.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)I=L;else if(I=_.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=I.uuid,W=A.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let F=H[W];F===void 0&&(F=I.clone(),H[W]=F,A.addEventListener("dispose",y)),I=F}if(I.visible=A.visible,I.wireframe=A.wireframe,E===Qr?I.side=A.shadowSide!==null?A.shadowSide:A.side:I.side=A.shadowSide!==null?A.shadowSide:d[A.side],I.alphaMap=A.alphaMap,I.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,I.map=A.map,I.clipShadows=A.clipShadows,I.clippingPlanes=A.clippingPlanes,I.clipIntersection=A.clipIntersection,I.displacementMap=A.displacementMap,I.displacementScale=A.displacementScale,I.displacementBias=A.displacementBias,I.wireframeLinewidth=A.wireframeLinewidth,I.linewidth=A.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=i.properties.get(I);N.light=_}return I}h(S,"getDepthMaterial");function T(v,A,_,E,I){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Qr)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,v.matrixWorld);let W=t.update(v),H=v.material;if(Array.isArray(H)){let F=W.groups;for(let V=0,X=F.length;V<X;V++){let ot=F[V],lt=H[ot.materialIndex];if(lt&&lt.visible){let yt=S(v,lt,E,I);v.onBeforeShadow(i,v,A,_,W,yt,ot),i.renderBufferDirect(_,null,W,yt,v,ot),v.onAfterShadow(i,v,A,_,W,yt,ot)}}}else if(H.visible){let F=S(v,H,E,I);v.onBeforeShadow(i,v,A,_,W,F,null),i.renderBufferDirect(_,null,W,F,v,null),v.onAfterShadow(i,v,A,_,W,F,null)}}let N=v.children;for(let W=0,H=N.length;W<H;W++)T(N[W],A,_,E,I)}h(T,"renderObject");function y(v){v.target.removeEventListener("dispose",y);for(let _ in c){let E=c[_],I=v.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}h(y,"onMaterialDispose")}h(cy,"WebGLShadowMap");function hy(i,t){function e(){let O=!1,pt=new Ie,K=null,Rt=new Ie(0,0,0,0);return{setMask:h(function(_t){K!==_t&&!O&&(i.colorMask(_t,_t,_t,_t),K=_t)},"setMask"),setLocked:h(function(_t){O=_t},"setLocked"),setClear:h(function(_t,at,Ot,oe,Xe){Xe===!0&&(_t*=oe,at*=oe,Ot*=oe),pt.set(_t,at,Ot,oe),Rt.equals(pt)===!1&&(i.clearColor(_t,at,Ot,oe),Rt.copy(pt))},"setClear"),reset:h(function(){O=!1,K=null,Rt.set(-1,0,0,0)},"reset")}}h(e,"ColorBuffer");function n(){let O=!1,pt=!1,K=null,Rt=null,_t=null;return{setReversed:h(function(at){if(pt!==at){let Ot=t.get("EXT_clip_control");at?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),pt=at;let oe=_t;_t=null,this.setClear(oe)}},"setReversed"),getReversed:h(function(){return pt},"getReversed"),setTest:h(function(at){at?ft(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},"setTest"),setMask:h(function(at){K!==at&&!O&&(i.depthMask(at),K=at)},"setMask"),setFunc:h(function(at){if(pt&&(at=Lp[at]),Rt!==at){switch(at){case Ul:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=at}},"setFunc"),setLocked:h(function(at){O=at},"setLocked"),setClear:h(function(at){_t!==at&&(_t=at,pt&&(at=1-at),i.clearDepth(at))},"setClear"),reset:h(function(){O=!1,K=null,Rt=null,_t=null,pt=!1},"reset")}}h(n,"DepthBuffer");function s(){let O=!1,pt=null,K=null,Rt=null,_t=null,at=null,Ot=null,oe=null,Xe=null;return{setTest:h(function(Ce){O||(Ce?ft(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},"setTest"),setMask:h(function(Ce){pt!==Ce&&!O&&(i.stencilMask(Ce),pt=Ce)},"setMask"),setFunc:h(function(Ce,Oi,xi){(K!==Ce||Rt!==Oi||_t!==xi)&&(i.stencilFunc(Ce,Oi,xi),K=Ce,Rt=Oi,_t=xi)},"setFunc"),setOp:h(function(Ce,Oi,xi){(at!==Ce||Ot!==Oi||oe!==xi)&&(i.stencilOp(Ce,Oi,xi),at=Ce,Ot=Oi,oe=xi)},"setOp"),setLocked:h(function(Ce){O=Ce},"setLocked"),setClear:h(function(Ce){Xe!==Ce&&(i.clearStencil(Ce),Xe=Ce)},"setClear"),reset:h(function(){O=!1,pt=null,K=null,Rt=null,_t=null,at=null,Ot=null,oe=null,Xe=null},"reset")}}h(s,"StencilBuffer");let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],M=null,x=!1,g=null,b=null,S=null,T=null,y=null,v=null,A=null,_=new mt(0,0,0),E=0,I=!1,L=null,N=null,W=null,H=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ot=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(lt)[1]),X=ot>=1):lt.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),X=ot>=2);let yt=null,Ct={},Dt=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),ye=new Ie().fromArray(Dt),ee=new Ie().fromArray(ce);function tt(O,pt,K,Rt){let _t=new Uint8Array(4),at=i.createTexture();i.bindTexture(O,at),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<K;Ot++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(pt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return at}h(tt,"createTexture");let St={};St[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Ws),wt(!1),vt(Uu),ft(i.CULL_FACE),ct(ni);function ft(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}h(ft,"enable");function Ft(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}h(Ft,"disable");function $t(O,pt){return f[O]!==pt?(i.bindFramebuffer(O,pt),f[O]=pt,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt),!0):!1}h($t,"bindFramebuffer");function Yt(O,pt){let K=m,Rt=!1;if(O){K=p.get(pt),K===void 0&&(K=[],p.set(pt,K));let _t=O.textures;if(K.length!==_t.length||K[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Ot=_t.length;at<Ot;at++)K[at]=i.COLOR_ATTACHMENT0+at;K.length=_t.length,Rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(K)}h(Yt,"drawBuffers");function Me(O){return M!==O?(i.useProgram(O),M=O,!0):!1}h(Me,"useProgram");let Qt={[ps]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};Qt[np]=i.MIN,Qt[ip]=i.MAX;let nt={[sp]:i.ZERO,[rp]:i.ONE,[ap]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(O,pt,K,Rt,_t,at,Ot,oe,Xe,Ce){if(O===ni){x===!0&&(Ft(i.BLEND),x=!1);return}if(x===!1&&(ft(i.BLEND),x=!0),O!==jd){if(O!==g||Ce!==I){if((b!==ps||y!==ps)&&(i.blendEquation(i.FUNC_ADD),b=ps,y=ps),Ce)switch(O){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",O);break}else switch(O){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",O);break}S=null,T=null,v=null,A=null,_.set(0,0,0),E=0,g=O,I=Ce}return}_t=_t||pt,at=at||K,Ot=Ot||Rt,(pt!==b||_t!==y)&&(i.blendEquationSeparate(Qt[pt],Qt[_t]),b=pt,y=_t),(K!==S||Rt!==T||at!==v||Ot!==A)&&(i.blendFuncSeparate(nt[K],nt[Rt],nt[at],nt[Ot]),S=K,T=Rt,v=at,A=Ot),(oe.equals(_)===!1||Xe!==E)&&(i.blendColor(oe.r,oe.g,oe.b,Xe),_.copy(oe),E=Xe),g=O,I=!1}h(ct,"setBlending");function it(O,pt){O.side===Fe?Ft(i.CULL_FACE):ft(i.CULL_FACE);let K=O.side===En;pt&&(K=!K),wt(K),O.blending===qi&&O.transparent===!1?ct(ni):ct(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Rt=O.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),U(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}h(it,"setMaterial");function wt(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}h(wt,"setFlipSided");function vt(O){O!==$d?(ft(i.CULL_FACE),O!==N&&(O===Uu?i.cullFace(i.BACK):O===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),N=O}h(vt,"setCullFace");function jt(O){O!==W&&(X&&i.lineWidth(O),W=O)}h(jt,"setLineWidth");function U(O,pt,K){O?(ft(i.POLYGON_OFFSET_FILL),(H!==pt||F!==K)&&(H=pt,F=K,a.getReversed()&&(pt=-pt),i.polygonOffset(pt,K))):Ft(i.POLYGON_OFFSET_FILL)}h(U,"setPolygonOffset");function ne(O){O?ft(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}h(ne,"setScissorTest");function Ut(O){O===void 0&&(O=i.TEXTURE0+V-1),yt!==O&&(i.activeTexture(O),yt=O)}h(Ut,"activeTexture");function te(O,pt,K){K===void 0&&(yt===null?K=i.TEXTURE0+V-1:K=yt);let Rt=Ct[K];Rt===void 0&&(Rt={type:void 0,texture:void 0},Ct[K]=Rt),(Rt.type!==O||Rt.texture!==pt)&&(yt!==K&&(i.activeTexture(K),yt=K),i.bindTexture(O,pt||St[O]),Rt.type=O,Rt.texture=pt)}h(te,"bindTexture");function ht(){let O=Ct[yt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}h(ht,"unbindTexture");function we(){try{i.compressedTexImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}h(we,"compressedTexImage2D");function P(){try{i.compressedTexImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}h(P,"compressedTexImage3D");function w(){try{i.texSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}h(w,"texSubImage2D");function G(){try{i.texSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}h(G,"texSubImage3D");function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}h(Q,"compressedTexSubImage2D");function st(){try{i.compressedTexSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}h(st,"compressedTexSubImage3D");function ut(){try{i.texStorage2D(...arguments)}catch(O){qt("WebGLState:",O)}}h(ut,"texStorage2D");function gt(){try{i.texStorage3D(...arguments)}catch(O){qt("WebGLState:",O)}}h(gt,"texStorage3D");function $(){try{i.texImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}h($,"texImage2D");function j(){try{i.texImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}h(j,"texImage3D");function Et(O){return d[O]!==void 0?d[O]:i.getParameter(O)}h(Et,"getParameter");function It(O,pt){d[O]!==pt&&(i.pixelStorei(O,pt),d[O]=pt)}h(It,"pixelStorei");function xt(O){ye.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ye.copy(O))}h(xt,"scissor");function dt(O){ee.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ee.copy(O))}h(dt,"viewport");function ie(O,pt){let K=c.get(pt);K===void 0&&(K=new WeakMap,c.set(pt,K));let Rt=K.get(O);Rt===void 0&&(Rt=i.getUniformBlockIndex(pt,O.name),K.set(O,Rt))}h(ie,"updateUBOMapping");function he(O,pt){let Rt=c.get(pt).get(O);l.get(pt)!==Rt&&(i.uniformBlockBinding(pt,Rt,O.__bindingPointIndex),l.set(pt,Rt))}h(he,"uniformBlockBinding");function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},yt=null,Ct={},f={},p=new WeakMap,m=[],M=null,x=!1,g=null,b=null,S=null,T=null,y=null,v=null,A=null,_=new mt(0,0,0),E=0,I=!1,L=null,N=null,W=null,H=null,F=null,ye.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return h(Se,"reset"),{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Ft,bindFramebuffer:$t,drawBuffers:Yt,useProgram:Me,setBlending:ct,setMaterial:it,setFlipSided:wt,setCullFace:vt,setLineWidth:jt,setPolygonOffset:U,setScissorTest:ne,activeTexture:Ut,bindTexture:te,unbindTexture:ht,compressedTexImage2D:we,compressedTexImage3D:P,texImage2D:$,texImage3D:j,pixelStorei:It,getParameter:Et,updateUBOMapping:ie,uniformBlockBinding:he,texStorage2D:ut,texStorage3D:gt,texSubImage2D:w,texSubImage3D:G,compressedTexSubImage2D:Q,compressedTexSubImage3D:st,scissor:xt,viewport:dt,reset:Se}}h(hy,"WebGLState");function uy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,w){return m?new OffscreenCanvas(P,w):Ba("canvas")}h(M,"createCanvas");function x(P,w,G){let Q=1,st=we(P);if((st.width>G||st.height>G)&&(Q=G/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ut=Math.floor(Q*st.width),gt=Math.floor(Q*st.height);f===void 0&&(f=M(ut,gt));let $=w?M(ut,gt):f;return $.width=ut,$.height=gt,$.getContext("2d").drawImage(P,0,0,ut,gt),Vt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ut+"x"+gt+")."),$}else return"data"in P&&Vt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}h(x,"resizeImage");function g(P){return P.generateMipmaps}h(g,"textureNeedsGenerateMipmaps");function b(P){i.generateMipmap(P)}h(b,"generateMipmap");function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}h(S,"getTargetType");function T(P,w,G,Q,st,ut=!1){if(P!==null){if(i[P]!==void 0)return i[P];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt;Q&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&gt&&($=gt.R16_EXT),G===i.SHORT&&gt&&($=gt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),w===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&gt&&($=gt.RG16_EXT),G===i.SHORT&&gt&&($=gt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&gt&&($=gt.RGB16_EXT),G===i.SHORT&&gt&&($=gt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let j=ut?Oa:me.getTransfer(st);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=j===Te?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&gt&&($=gt.RGBA16_EXT),G===i.SHORT&&gt&&($=gt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}h(T,"getInternalFormat");function y(P,w){let G;return P?w===null||w===pi||w===ta?G=i.DEPTH24_STENCIL8:w===qn?G=i.DEPTH32F_STENCIL8:w===jr&&(G=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===pi||w===ta?G=i.DEPTH_COMPONENT24:w===qn?G=i.DEPTH_COMPONENT32F:w===jr&&(G=i.DEPTH_COMPONENT16),G}h(y,"getInternalDepthFormat");function v(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}h(v,"getMipLevels");function A(P){let w=P.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}h(A,"onTextureDispose");function _(P){let w=P.target;w.removeEventListener("dispose",_),L(w)}h(_,"onRenderTargetDispose");function E(P){let w=n.get(P);if(w.__webglInit===void 0)return;let G=P.source,Q=p.get(G);if(Q){let st=Q[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&I(P),Object.keys(Q).length===0&&p.delete(G)}n.remove(P)}h(E,"deallocateTexture");function I(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let G=P.source,Q=p.get(G);delete Q[w.__cacheKey],a.memory.textures--}h(I,"deleteTexture");function L(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let st=0;st<w.__webglFramebuffer[Q].length;st++)i.deleteFramebuffer(w.__webglFramebuffer[Q][st]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=P.textures;for(let Q=0,st=G.length;Q<st;Q++){let ut=n.get(G[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(G[Q])}n.remove(P)}h(L,"deallocateRenderTarget");let N=0;function W(){N=0}h(W,"resetTextureUnits");function H(){return N}h(H,"getTextureUnits");function F(P){N=P}h(F,"setTextureUnits");function V(){let P=N;return P>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}h(V,"allocateTextureUnit");function X(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}h(X,"getTextureCacheKey");function ot(P,w){let G=n.get(P);if(P.isVideoTexture&&te(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let Q=P.image;if(Q===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(G,P,w);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}h(ot,"setTexture2D");function lt(P,w){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ft(G,P,w);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}h(lt,"setTexture2DArray");function yt(P,w){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ft(G,P,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}h(yt,"setTexture3D");function Ct(P,w){let G=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){$t(G,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}h(Ct,"setTextureCube");let Dt={[Fr]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},ce={[hn]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Sc]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},ye={[Sp]:i.NEVER,[Cp]:i.ALWAYS,[Tp]:i.LESS,[oh]:i.LEQUAL,[wp]:i.EQUAL,[lh]:i.GEQUAL,[Ap]:i.GREATER,[Ep]:i.NOTEQUAL};function ee(P,w){if(w.type===qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===Sc||w.magFilter===bo||w.magFilter===Ai||w.minFilter===en||w.minFilter===Sc||w.minFilter===bo||w.minFilter===Ai)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Dt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Dt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Dt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ce[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ce[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ye[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==bo&&w.minFilter!==Ai||w.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}h(ee,"setTextureParameters");function tt(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));let Q=w.source,st=p.get(Q);st===void 0&&(st={},p.set(Q,st));let ut=X(w);if(ut!==P.__cacheKey){st[ut]===void 0&&(st[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[ut].usedTimes++;let gt=st[P.__cacheKey];gt!==void 0&&(st[P.__cacheKey].usedTimes--,gt.usedTimes===0&&I(w)),P.__cacheKey=ut,P.__webglTexture=st[ut].texture}return G}h(tt,"initTexture");function St(P,w,G){return Math.floor(Math.floor(P/G)/w)}h(St,"getRow");function ft(P,w,G,Q){let ut=P.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,Q,w.data);else{ut.sort((It,xt)=>It.start-xt.start);let gt=0;for(let It=1;It<ut.length;It++){let xt=ut[gt],dt=ut[It],ie=xt.start+xt.count,he=St(dt.start,w.width,4),Se=St(xt.start,w.width,4);dt.start<=ie+1&&he===Se&&St(dt.start+dt.count-1,w.width,4)===he?xt.count=Math.max(xt.count,dt.start+dt.count-xt.start):(++gt,ut[gt]=dt)}ut.length=gt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let It=0,xt=ut.length;It<xt;It++){let dt=ut[It],ie=Math.floor(dt.start/4),he=Math.ceil(dt.count/4),Se=ie%w.width,O=Math.floor(ie/w.width),pt=he,K=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),e.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Se,O,pt,K,G,Q,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}h(ft,"updateTexture");function Ft(P,w,G){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);let st=tt(P,w),ut=w.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+G);let gt=n.get(ut);if(ut.version!==gt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let K=me.getPrimaries(me.workingColorSpace),Rt=w.colorSpace===$i?null:me.getPrimaries(w.colorSpace),_t=w.colorSpace===$i||K===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=x(w.image,!1,s.maxTextureSize);j=ht(w,j);let Et=r.convert(w.format,w.colorSpace),It=r.convert(w.type),xt=T(w.internalFormat,Et,It,w.normalized,w.colorSpace,w.isVideoTexture);ee(Q,w);let dt,ie=w.mipmaps,he=w.isVideoTexture!==!0,Se=gt.__version===void 0||st===!0,O=ut.dataReady,pt=v(w,j);if(w.isDepthTexture)xt=y(w.format===Ss,w.type),Se&&(he?e.texStorage2D(i.TEXTURE_2D,1,xt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,xt,j.width,j.height,0,Et,It,null));else if(w.isDataTexture)if(ie.length>0){he&&Se&&e.texStorage2D(i.TEXTURE_2D,pt,xt,ie[0].width,ie[0].height);for(let K=0,Rt=ie.length;K<Rt;K++)dt=ie[K],he?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,dt.width,dt.height,Et,It,dt.data):e.texImage2D(i.TEXTURE_2D,K,xt,dt.width,dt.height,0,Et,It,dt.data);w.generateMipmaps=!1}else he?(Se&&e.texStorage2D(i.TEXTURE_2D,pt,xt,j.width,j.height),O&&ft(w,j,Et,It)):e.texImage2D(i.TEXTURE_2D,0,xt,j.width,j.height,0,Et,It,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,xt,ie[0].width,ie[0].height,j.depth);for(let K=0,Rt=ie.length;K<Rt;K++)if(dt=ie[K],w.format!==Yn)if(Et!==null)if(he){if(O)if(w.layerUpdates.size>0){let _t=Ju(dt.width,dt.height,w.format,w.type);for(let at of w.layerUpdates){let Ot=dt.data.subarray(at*_t/dt.data.BYTES_PER_ELEMENT,(at+1)*_t/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,at,dt.width,dt.height,1,Et,Ot)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,dt.width,dt.height,j.depth,Et,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,xt,dt.width,dt.height,j.depth,0,dt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,dt.width,dt.height,j.depth,Et,It,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,xt,dt.width,dt.height,j.depth,0,Et,It,dt.data)}else{he&&Se&&e.texStorage2D(i.TEXTURE_2D,pt,xt,ie[0].width,ie[0].height);for(let K=0,Rt=ie.length;K<Rt;K++)dt=ie[K],w.format!==Yn?Et!==null?he?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,dt.width,dt.height,Et,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,xt,dt.width,dt.height,0,dt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,dt.width,dt.height,Et,It,dt.data):e.texImage2D(i.TEXTURE_2D,K,xt,dt.width,dt.height,0,Et,It,dt.data)}else if(w.isDataArrayTexture)if(he){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,xt,j.width,j.height,j.depth),O)if(w.layerUpdates.size>0){let K=Ju(j.width,j.height,w.format,w.type);for(let Rt of w.layerUpdates){let _t=j.data.subarray(Rt*K/j.data.BYTES_PER_ELEMENT,(Rt+1)*K/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,j.width,j.height,1,Et,It,_t)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Et,It,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,j.width,j.height,j.depth,0,Et,It,j.data);else if(w.isData3DTexture)he?(Se&&e.texStorage3D(i.TEXTURE_3D,pt,xt,j.width,j.height,j.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Et,It,j.data)):e.texImage3D(i.TEXTURE_3D,0,xt,j.width,j.height,j.depth,0,Et,It,j.data);else if(w.isFramebufferTexture){if(Se)if(he)e.texStorage2D(i.TEXTURE_2D,pt,xt,j.width,j.height);else{let K=j.width,Rt=j.height;for(let _t=0;_t<pt;_t++)e.texImage2D(i.TEXTURE_2D,_t,xt,K,Rt,0,Et,It,null),K>>=1,Rt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let K=i.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),j.parentNode!==K){K.appendChild(j),d.add(w),K.onpaint=oe=>{let Xe=oe.changedElements;for(let Ce of d)Xe.includes(Ce.image)&&(Ce.needsUpdate=!0)},K.requestPaint();return}let Rt=0,_t=i.RGBA,at=i.RGBA,Ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Rt,_t,at,Ot,j),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(he&&Se){let K=we(ie[0]);e.texStorage2D(i.TEXTURE_2D,pt,xt,K.width,K.height)}for(let K=0,Rt=ie.length;K<Rt;K++)dt=ie[K],he?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Et,It,dt):e.texImage2D(i.TEXTURE_2D,K,xt,Et,It,dt);w.generateMipmaps=!1}else if(he){if(Se){let K=we(j);e.texStorage2D(i.TEXTURE_2D,pt,xt,K.width,K.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,It,j)}else e.texImage2D(i.TEXTURE_2D,0,xt,Et,It,j);g(w)&&b(Q),gt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}h(Ft,"uploadTexture");function $t(P,w,G){if(w.image.length!==6)return;let Q=tt(P,w),st=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let ut=n.get(st);if(st.version!==ut.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);let gt=me.getPrimaries(me.workingColorSpace),$=w.colorSpace===$i?null:me.getPrimaries(w.colorSpace),j=w.colorSpace===$i||gt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Et=w.isCompressedTexture||w.image[0].isCompressedTexture,It=w.image[0]&&w.image[0].isDataTexture,xt=[];for(let at=0;at<6;at++)!Et&&!It?xt[at]=x(w.image[at],!0,s.maxCubemapSize):xt[at]=It?w.image[at].image:w.image[at],xt[at]=ht(w,xt[at]);let dt=xt[0],ie=r.convert(w.format,w.colorSpace),he=r.convert(w.type),Se=T(w.internalFormat,ie,he,w.normalized,w.colorSpace),O=w.isVideoTexture!==!0,pt=ut.__version===void 0||Q===!0,K=st.dataReady,Rt=v(w,dt);ee(i.TEXTURE_CUBE_MAP,w);let _t;if(Et){O&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Se,dt.width,dt.height);for(let at=0;at<6;at++){_t=xt[at].mipmaps;for(let Ot=0;Ot<_t.length;Ot++){let oe=_t[Ot];w.format!==Yn?ie!==null?O?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,oe.width,oe.height,ie,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,Se,oe.width,oe.height,0,oe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,oe.width,oe.height,ie,he,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,Se,oe.width,oe.height,0,ie,he,oe.data)}}}else{if(_t=w.mipmaps,O&&pt){_t.length>0&&Rt++;let at=we(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Se,at.width,at.height)}for(let at=0;at<6;at++)if(It){O?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,xt[at].width,xt[at].height,ie,he,xt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Se,xt[at].width,xt[at].height,0,ie,he,xt[at].data);for(let Ot=0;Ot<_t.length;Ot++){let Xe=_t[Ot].image[at].image;O?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,Xe.width,Xe.height,ie,he,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,Se,Xe.width,Xe.height,0,ie,he,Xe.data)}}else{O?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ie,he,xt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Se,ie,he,xt[at]);for(let Ot=0;Ot<_t.length;Ot++){let oe=_t[Ot];O?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,ie,he,oe.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,Se,ie,he,oe.image[at])}}}g(w)&&b(i.TEXTURE_CUBE_MAP),ut.__version=st.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}h($t,"uploadCubeTexture");function Yt(P,w,G,Q,st,ut){let gt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),j=T(G.internalFormat,gt,$,G.normalized,G.colorSpace),Et=n.get(w),It=n.get(G);if(It.__renderTarget=w,!Et.__hasExternalTextures){let xt=Math.max(1,w.width>>ut),dt=Math.max(1,w.height>>ut);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ut,j,xt,dt,w.depth,0,gt,$,null):e.texImage2D(st,ut,j,xt,dt,0,gt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,st,It.__webglTexture,0,ne(w)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,st,It.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}h(Yt,"setupFrameBufferTexture");function Me(P,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let Q=w.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,ut=y(w.stencilBuffer,st),gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(w),ut,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,P)}else{let Q=w.textures;for(let st=0;st<Q.length;st++){let ut=Q[st],gt=r.convert(ut.format,ut.colorSpace),$=r.convert(ut.type),j=T(ut.internalFormat,gt,$,ut.normalized,ut.colorSpace);Ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}h(Me,"setupRenderBufferStorage");function Qt(P,w,G){let Q=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(w.depthTexture);if(st.__renderTarget=w,(!st.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Q){if(st.__webglInit===void 0&&(st.__webglInit=!0,w.depthTexture.addEventListener("dispose",A)),st.__webglTexture===void 0){st.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ee(i.TEXTURE_CUBE_MAP,w.depthTexture);let Et=r.convert(w.depthTexture.format),It=r.convert(w.depthTexture.type),xt;w.depthTexture.format===Ti?xt=i.DEPTH_COMPONENT24:w.depthTexture.format===Ss&&(xt=i.DEPTH24_STENCIL8);for(let dt=0;dt<6;dt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,xt,w.width,w.height,0,Et,It,null)}}else ot(w.depthTexture,0);let ut=st.__webglTexture,gt=ne(w),$=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,j=w.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ti)Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,ut,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,j,$,ut,0);else if(w.depthTexture.format===Ss)Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,ut,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,j,$,ut,0);else throw new Error("Unknown depthTexture format")}h(Qt,"setupDepthTexture");function nt(P){let w=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let Q=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let st=h(()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",st)},"disposeEvent");Q.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=Q}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let Q=0;Q<6;Q++)Qt(w.__webglFramebuffer[Q],P,Q);else{let Q=P.texture.mipmaps;Q&&Q.length>0?Qt(w.__webglFramebuffer[0],P,0):Qt(w.__webglFramebuffer,P,0)}else if(G){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[Q],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}}else{let Q=P.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}h(nt,"setupDepthRenderbuffer");function ct(P,w,G){let Q=n.get(P);w!==void 0&&Yt(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&nt(P)}h(ct,"rebindTextures");function it(P){let w=P.texture,G=n.get(P),Q=n.get(w);P.addEventListener("dispose",_);let st=P.textures,ut=P.isWebGLCubeRenderTarget===!0,gt=st.length>1;if(gt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[$][j]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(gt)for(let $=0,j=st.length;$<j;$++){let Et=n.get(st[$]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ut(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<st.length;$++){let j=st[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let Et=r.convert(j.format,j.colorSpace),It=r.convert(j.type),xt=T(j.internalFormat,Et,It,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),dt=ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,xt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ee(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Yt(G.__webglFramebuffer[$][j],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Yt(G.__webglFramebuffer[$],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);g(w)&&b(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let $=0,j=st.length;$<j;$++){let Et=st[$],It=n.get(Et),xt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,It.__webglTexture),ee(xt,Et),Yt(G.__webglFramebuffer,P,Et,i.COLOR_ATTACHMENT0+$,xt,0),g(Et)&&b(xt)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,Q.__webglTexture),ee($,w),w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Yt(G.__webglFramebuffer[j],P,w,i.COLOR_ATTACHMENT0,$,j);else Yt(G.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,$,0);g(w)&&b($),e.unbindTexture()}P.depthBuffer&&nt(P)}h(it,"setupRenderTarget");function wt(P){let w=P.textures;for(let G=0,Q=w.length;G<Q;G++){let st=w[G];if(g(st)){let ut=S(P),gt=n.get(st).__webglTexture;e.bindTexture(ut,gt),b(ut),e.unbindTexture()}}}h(wt,"updateRenderTargetMipmap");let vt=[],jt=[];function U(P){if(P.samples>0){if(Ut(P)===!1){let w=P.textures,G=P.width,Q=P.height,st=i.COLOR_BUFFER_BIT,ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(P),$=w.length>1;if($)for(let Et=0;Et<w.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let j=P.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);let It=n.get(w[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,st,i.NEAREST),l===!0&&(vt.length=0,jt.length=0,vt.push(i.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(ut),jt.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let Et=0;Et<w.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);let It=n.get(w[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}h(U,"updateMultisampleRenderTarget");function ne(P){return Math.min(s.maxSamples,P.samples)}h(ne,"getRenderTargetSamples");function Ut(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}h(Ut,"useMultisampledRTT");function te(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}h(te,"updateVideoTexture");function ht(P,w){let G=P.colorSpace,Q=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Fa&&G!==$i&&(me.getTransfer(G)===Te?(Q!==Yn||st!==Nn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",G)),w}h(ht,"verifyColorSpace");function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}h(we,"getDimensions"),this.allocateTextureUnit=V,this.resetTextureUnits=W,this.getTextureUnits=H,this.setTextureUnits=F,this.setTexture2D=ot,this.setTexture2DArray=lt,this.setTexture3D=yt,this.setTextureCube=Ct,this.rebindTextures=ct,this.setupRenderTarget=it,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=Ut,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}h(uy,"WebGLTextures");function fy(i,t){function e(n,s=$i){let r,a=me.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===ku)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Hu)return i.RGB;if(n===Yn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===So||n===To||n===wo||n===Ao)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Lc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Fc||n===Oc||n===Bc||n===kc||n===Eo||n===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Fc)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bc)return r.COMPRESSED_R11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===Qc||n===jc||n===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eh||n===nh||n===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===eh)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===Co||n===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return h(e,"convert"),{convert:e}}h(fy,"WebGLUtils");var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,hf=class{static{h(this,"WebXRDepthSensing")}constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends wi{static{h(this,"WebXRManager")}constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,m=null,M=typeof XRWebGLBinding<"u",x=new hf,g={},b=e.getContextAttributes(),S=null,T=null,y=[],v=[],A=new et,_=null,E=new gn;E.viewport=new Ie;let I=new gn;I.viewport=new Ie;let L=[E,I],N=new vc,W=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let St=y[tt];return St===void 0&&(St=new zr,y[tt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(tt){let St=y[tt];return St===void 0&&(St=new zr,y[tt]=St),St.getGripSpace()},this.getHand=function(tt){let St=y[tt];return St===void 0&&(St=new zr,y[tt]=St),St.getHandSpace()};function F(tt){let St=v.indexOf(tt.inputSource);if(St===-1)return;let ft=y[St];ft!==void 0&&(ft.update(tt.inputSource,tt.frame,c||a),ft.dispatchEvent({type:tt.type,data:tt.inputSource}))}h(F,"onSessionEvent");function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let tt=0;tt<y.length;tt++){let St=v[tt];St!==null&&(v[tt]=null,y[tt].disconnect(St))}W=null,H=null,x.reset();for(let tt in g)delete g[tt];t.setRenderTarget(S),p=null,f=null,d=null,s=null,T=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}h(V,"onSessionEnd"),this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(A),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Ft=null,$t=null;b.depth&&($t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=b.stencil?Ss:Ti,Ft=b.stencil?ta:pi);let Yt={colorFormat:e.RGBA8,depthFormat:$t,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Ze(f.textureWidth,f.textureHeight,{format:Yn,type:Nn,depthTexture:new Yi(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Ze(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(tt){for(let St=0;St<tt.removed.length;St++){let ft=tt.removed[St],Ft=v.indexOf(ft);Ft>=0&&(v[Ft]=null,y[Ft].disconnect(ft))}for(let St=0;St<tt.added.length;St++){let ft=tt.added[St],Ft=v.indexOf(ft);if(Ft===-1){for(let Yt=0;Yt<y.length;Yt++)if(Yt>=v.length){v.push(ft),Ft=Yt;break}else if(v[Yt]===null){v[Yt]=ft,Ft=Yt;break}if(Ft===-1)break}let $t=y[Ft];$t&&$t.connect(ft)}}h(X,"onInputSourcesChange");let ot=new D,lt=new D;function yt(tt,St,ft){ot.setFromMatrixPosition(St.matrixWorld),lt.setFromMatrixPosition(ft.matrixWorld);let Ft=ot.distanceTo(lt),$t=St.projectionMatrix.elements,Yt=ft.projectionMatrix.elements,Me=$t[14]/($t[10]-1),Qt=$t[14]/($t[10]+1),nt=($t[9]+1)/$t[5],ct=($t[9]-1)/$t[5],it=($t[8]-1)/$t[0],wt=(Yt[8]+1)/Yt[0],vt=Me*it,jt=Me*wt,U=Ft/(-it+wt),ne=U*-it;if(St.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(ne),tt.translateZ(U),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),$t[10]===-1)tt.projectionMatrix.copy(St.projectionMatrix),tt.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{let Ut=Me+U,te=Qt+U,ht=vt-ne,we=jt+(Ft-ne),P=nt*Qt/te*Ut,w=ct*Qt/te*Ut;tt.projectionMatrix.makePerspective(ht,we,P,w,Ut,te),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}h(yt,"setProjectionFromUnion");function Ct(tt,St){St===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(St.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}h(Ct,"updateCamera"),this.updateCamera=function(tt){if(s===null)return;let St=tt.near,ft=tt.far;x.texture!==null&&(x.depthNear>0&&(St=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),N.near=I.near=E.near=St,N.far=I.far=E.far=ft,(W!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,H=N.far),N.layers.mask=tt.layers.mask|6,E.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Ft=tt.parent,$t=N.cameras;Ct(N,Ft);for(let Yt=0;Yt<$t.length;Yt++)Ct($t[Yt],Ft);$t.length===2?yt(N,E,I):N.projectionMatrix.copy(E.projectionMatrix),Dt(tt,N,Ft)};function Dt(tt,St,ft){ft===null?tt.matrix.copy(St.matrixWorld):(tt.matrix.copy(ft.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(St.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(St.projectionMatrix),tt.projectionMatrixInverse.copy(St.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Xl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}h(Dt,"updateUserCamera"),this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(tt){return g[tt]};let ce=null;function ye(tt,St){if(u=St.getViewerPose(c||a),m=St,u!==null){let ft=u.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let Ft=!1;ft.length!==N.cameras.length&&(N.cameras.length=0,Ft=!0);for(let Qt=0;Qt<ft.length;Qt++){let nt=ft[Qt],ct=null;if(p!==null)ct=p.getViewport(nt);else{let wt=d.getViewSubImage(f,nt);ct=wt.viewport,Qt===0&&(t.setRenderTargetTextures(T,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(T))}let it=L[Qt];it===void 0&&(it=new gn,it.layers.enable(Qt),it.viewport=new Ie,L[Qt]=it),it.matrix.fromArray(nt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(nt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ct.x,ct.y,ct.width,ct.height),Qt===0&&(N.matrix.copy(it.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ft===!0&&N.cameras.push(it)}let $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Qt=d.getDepthInformation(ft[0]);Qt&&Qt.isValid&&Qt.texture&&x.init(Qt,s.renderState)}if($t&&$t.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Qt=0;Qt<ft.length;Qt++){let nt=ft[Qt].camera;if(nt){let ct=g[nt];ct||(ct=new Ja,g[nt]=ct);let it=d.getCameraImage(nt);ct.sourceTexture=it}}}}for(let ft=0;ft<y.length;ft++){let Ft=v[ft],$t=y[ft];Ft!==null&&$t!==void 0&&$t.update(Ft,St,c||a)}ce&&ce(tt,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}h(ye,"onAnimationFrame");let ee=new l0;ee.setAnimationLoop(ye),this.setAnimationLoop=function(tt){ce=tt},this.dispose=function(){}}},my=new Jt,p0=new re;p0.set(-1,0,0,0,1,0,0,0,1);function gy(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}h(e,"refreshTransformUniform");function n(x,g){g.color.getRGB(x.fogColor.value,qu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}h(n,"refreshFogUniforms");function s(x,g,b,S,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),d(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&p(x,g,T)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),M(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,b,S):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}h(s,"refreshMaterialUniforms");function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===En&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===En&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let b=t.get(g),S=b.envMap,T=b.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(T)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(p0),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}h(r,"refreshUniformsCommon");function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}h(a,"refreshUniformsLine");function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}h(o,"refreshUniformsDash");function l(x,g,b,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*b,x.scale.value=S*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}h(l,"refreshUniformsPoints");function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}h(c,"refreshUniformsSprites");function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}h(u,"refreshUniformsPhong");function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}h(d,"refreshUniformsToon");function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}h(f,"refreshUniformsStandard");function p(x,g,b){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}h(p,"refreshUniformsPhysical");function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}h(m,"refreshUniformsMatcap");function M(x,g){let b=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return h(M,"refreshUniformsDistance"),{refreshFogUniforms:n,refreshMaterialUniforms:s}}h(gy,"WebGLMaterials");function xy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let T=S.program;n.uniformBlockBinding(b,T)}h(l,"bind");function c(b,S){let T=s[b.id];T===void 0&&(m(b),T=u(b),s[b.id]=T,b.addEventListener("dispose",x));let y=S.program;n.updateUBOMapping(b,y);let v=t.render.frame;r[b.id]!==v&&(f(b),r[b.id]=v)}h(c,"update");function u(b){let S=d();b.__bindingPointIndex=S;let T=i.createBuffer(),y=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,T),T}h(u,"createBuffer");function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}h(d,"allocateBindingPointIndex");function f(b){let S=s[b.id],T=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,A=T.length;v<A;v++){let _=Array.isArray(T[v])?T[v]:[T[v]];for(let E=0,I=_.length;E<I;E++){let L=_[E];if(p(L,v,E,y)===!0){let N=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],H=0;for(let F=0;F<W.length;F++){let V=W[F],X=M(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,N+H,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):ArrayBuffer.isView(V)?L.__data.set(new V.constructor(V.buffer,V.byteOffset,L.__data.length)):(V.toArray(L.__data,H),H+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}h(f,"updateBufferData");function p(b,S,T,y){let v=b.value,A=S+"_"+T;if(y[A]===void 0)return typeof v=="number"||typeof v=="boolean"?y[A]=v:ArrayBuffer.isView(v)?y[A]=v.slice():y[A]=v.clone(),!0;{let _=y[A];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return y[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}h(p,"hasUniformChanged");function m(b){let S=b.uniforms,T=0,y=16;for(let A=0,_=S.length;A<_;A++){let E=Array.isArray(S[A])?S[A]:[S[A]];for(let I=0,L=E.length;I<L;I++){let N=E[I],W=Array.isArray(N.value)?N.value:[N.value];for(let H=0,F=W.length;H<F;H++){let V=W[H],X=M(V),ot=T%y,lt=ot%X.boundary,yt=ot+lt;T+=lt,yt!==0&&y-yt<X.storage&&(T+=y-yt),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=T,T+=X.storage}}}let v=T%y;return v>0&&(T+=y-v),b.__size=T,b.__cache={},this}h(m,"prepareUniformsGroup");function M(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",b),S}h(M,"getUniformSize");function x(b){let S=b.target;S.removeEventListener("dispose",x);let T=a.indexOf(S.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}h(x,"onUniformsGroupsDispose");function g(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return h(g,"dispose"),{bind:l,update:c,dispose:g}}h(xy,"WebGLUniformsGroups");var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function vy(){return Ei===null&&(Ei=new Hr(_y,16,16,Ts,pn),Ei.name="DFG_LUT",Ei.minFilter=en,Ei.magFilter=en,Ei.wrapS=bi,Ei.wrapT=bi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}h(vy,"getDFGLUT");var fh=class{static{h(this,"WebGLRenderer")}constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=p,x=new Set([Pc,Rc,Cc]),g=new Set([Nn,pi,jr,ta,wc,Ac]),b=new Uint32Array(4),S=new Int32Array(4),T=new D,y=null,v=null,A=[],_=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,N=null;this._outputColorSpace=$e;let W=0,H=0,F=null,V=-1,X=null,ot=new Ie,lt=new Ie,yt=null,Ct=new mt(0),Dt=0,ce=e.width,ye=e.height,ee=1,tt=null,St=null,ft=new Ie(0,0,ce,ye),Ft=new Ie(0,0,ce,ye),$t=!1,Yt=new Wr,Me=!1,Qt=!1,nt=new Jt,ct=new D,it=new Ie,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function jt(){return F===null?ee:1}h(jt,"getTargetPixelRatio");let U=n;function ne(C,k){return e.getContext(C,k)}h(ne,"getContext");try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"184"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",oe,!1),U===null){let k="webgl2";if(U=ne(k,C),U===null)throw ne(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw qt("WebGLRenderer: "+C.message),C}let Ut,te,ht,we,P,w,G,Q,st,ut,gt,$,j,Et,It,xt,dt,ie,he,Se,O,pt,K;function Rt(){Ut=new A1(U),Ut.init(),O=new fy(U,Ut),te=new _1(U,Ut,t,O),ht=new hy(U,Ut),te.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),we=new R1(U),P=new $v,w=new uy(U,Ut,ht,P,te,O,we),G=new w1(I),Q=new Dg(U),pt=new g1(U,Q),st=new E1(U,Q,we,pt),ut=new I1(U,st,Q,pt,we),ie=new P1(U,te,w),It=new v1(P),gt=new Jv(I,G,Ut,te,pt,It),$=new gy(I,P),j=new Qv,Et=new sy(Ut),dt=new m1(I,G,ht,ut,m,l),xt=new cy(I,ut,te),K=new xy(U,we,te,ht),he=new x1(U,Ut,we),Se=new C1(U,Ut,we),we.programs=gt.programs,I.capabilities=te,I.extensions=Ut,I.properties=P,I.renderLists=j,I.shadowMap=xt,I.state=ht,I.info=we}h(Rt,"initGLContext"),Rt(),M!==Nn&&(E=new D1(M,e.width,e.height,s,r));let _t=new uf(I,U);this.xr=_t,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C!==void 0&&(ee=C,this.setSize(ce,ye,!1))},this.getSize=function(C){return C.set(ce,ye)},this.setSize=function(C,k,Z=!0){if(_t.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=C,ye=k,e.width=Math.floor(C*ee),e.height=Math.floor(k*ee),Z===!0&&(e.style.width=C+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(ce*ee,ye*ee).floor()},this.setDrawingBufferSize=function(C,k,Z){ce=C,ye=k,ee=Z,e.width=Math.floor(C*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(M===Nn){qt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){Vt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ot)},this.getViewport=function(C){return C.copy(ft)},this.setViewport=function(C,k,Z,q){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,k,Z,q),ht.viewport(ot.copy(ft).multiplyScalar(ee).round())},this.getScissor=function(C){return C.copy(Ft)},this.setScissor=function(C,k,Z,q){C.isVector4?Ft.set(C.x,C.y,C.z,C.w):Ft.set(C,k,Z,q),ht.scissor(lt.copy(Ft).multiplyScalar(ee).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){ht.setScissorTest($t=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,Z=!0){let q=0;if(C){let Y=!1;if(F!==null){let At=F.texture.format;Y=x.has(At)}if(Y){let At=F.texture.type,Lt=g.has(At),Tt=dt.getClearColor(),Nt=dt.getClearAlpha(),Bt=Tt.r,le=Tt.g,pe=Tt.b;Lt?(b[0]=Bt,b[1]=le,b[2]=pe,b[3]=Nt,U.clearBufferuiv(U.COLOR,0,b)):(S[0]=Bt,S[1]=le,S[2]=pe,S[3]=Nt,U.clearBufferiv(U.COLOR,0,S))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",oe,!1),dt.dispose(),j.dispose(),Et.dispose(),P.dispose(),G.dispose(),ut.dispose(),pt.dispose(),K.dispose(),gt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",ed),_t.removeEventListener("sessionend",nd),Os.stop()};function at(C){C.preventDefault(),ka("WebGLRenderer: Context Lost."),L=!0}h(at,"onContextLost");function Ot(){ka("WebGLRenderer: Context Restored."),L=!1;let C=we.autoReset,k=xt.enabled,Z=xt.autoUpdate,q=xt.needsUpdate,Y=xt.type;Rt(),we.autoReset=C,xt.enabled=k,xt.autoUpdate=Z,xt.needsUpdate=q,xt.type=Y}h(Ot,"onContextRestore");function oe(C){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}h(oe,"onContextCreationError");function Xe(C){let k=C.target;k.removeEventListener("dispose",Xe),Ce(k)}h(Xe,"onMaterialDispose");function Ce(C){Oi(C),P.remove(C)}h(Ce,"deallocateMaterial");function Oi(C){let k=P.get(C).programs;k!==void 0&&(k.forEach(function(Z){gt.releaseProgram(Z)}),C.isShaderMaterial&&gt.releaseShaderCache(C))}h(Oi,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(C,k,Z,q,Y,At){k===null&&(k=wt);let Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,Tt=gm(C,k,Z,q,Y);ht.setMaterial(q,Lt);let Nt=Z.index,Bt=1;if(q.wireframe===!0){if(Nt=st.getWireframeAttribute(Z),Nt===void 0)return;Bt=2}let le=Z.drawRange,pe=Z.attributes.position,zt=le.start*Bt,Re=(le.start+le.count)*Bt;At!==null&&(zt=Math.max(zt,At.start*Bt),Re=Math.min(Re,(At.start+At.count)*Bt)),Nt!==null?(zt=Math.max(zt,0),Re=Math.min(Re,Nt.count)):pe!=null&&(zt=Math.max(zt,0),Re=Math.min(Re,pe.count));let qe=Re-zt;if(qe<0||qe===1/0)return;pt.setup(Y,q,Tt,Z,Nt);let Ge,De=he;if(Nt!==null&&(Ge=Q.get(Nt),De=Se,De.setIndex(Ge)),Y.isMesh)q.wireframe===!0?(ht.setLineWidth(q.wireframeLinewidth*jt()),De.setMode(U.LINES)):De.setMode(U.TRIANGLES);else if(Y.isLine){let yn=q.linewidth;yn===void 0&&(yn=1),ht.setLineWidth(yn*jt()),Y.isLineSegments?De.setMode(U.LINES):Y.isLineLoop?De.setMode(U.LINE_LOOP):De.setMode(U.LINE_STRIP)}else Y.isPoints?De.setMode(U.POINTS):Y.isSprite&&De.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))De.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let yn=Y._multiDrawStarts,Pt=Y._multiDrawCounts,kn=Y._multiDrawCount,be=Nt?Q.get(Nt).bytesPerElement:1,$n=P.get(q).currentProgram.getUniforms();for(let _i=0;_i<kn;_i++)$n.setValue(U,"_gl_DrawID",_i),De.render(yn[_i]/be,Pt[_i])}else if(Y.isInstancedMesh)De.renderInstances(zt,qe,Y.count);else if(Z.isInstancedBufferGeometry){let yn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pt=Math.min(Z.instanceCount,yn);De.renderInstances(zt,qe,Pt)}else De.render(zt,qe)};function xi(C,k,Z){C.transparent===!0&&C.side===Fe&&C.forceSinglePass===!1?(C.side=En,C.needsUpdate=!0,jo(C,k,Z),C.side=Xi,C.needsUpdate=!0,jo(C,k,Z),C.side=Fe):jo(C,k,Z)}h(xi,"prepareMaterial"),this.compile=function(C,k,Z=null){Z===null&&(Z=C),v=Et.get(Z),v.init(k),_.push(v),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),C!==Z&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights();let q=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Lt=0;Lt<At.length;Lt++){let Tt=At[Lt];xi(Tt,Z,Y),q.add(Tt)}else xi(At,Z,Y),q.add(At)}),v=_.pop(),q},this.compileAsync=function(C,k,Z=null){let q=this.compile(C,k,Z);return new Promise(Y=>{function At(){if(q.forEach(function(Lt){P.get(Lt).currentProgram.isReady()&&q.delete(Lt)}),q.size===0){Y(C);return}setTimeout(At,10)}h(At,"checkMaterialsReady"),Ut.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Vh=null;function pm(C){Vh&&Vh(C)}h(pm,"onAnimationFrame");function ed(){Os.stop()}h(ed,"onXRSessionStart");function nd(){Os.start()}h(nd,"onXRSessionEnd");let Os=new l0;Os.setAnimationLoop(pm),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(C){Vh=C,_t.setAnimationLoop(C),C===null?Os.stop():Os.start()},_t.addEventListener("sessionstart",ed),_t.addEventListener("sessionend",nd),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(C,k);let Z=_t.enabled===!0&&_t.isPresenting===!0,q=E!==null&&(F===null||Z)&&E.begin(I,F);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,k,F),v=Et.get(C,_.length),v.init(k),v.state.textureUnits=w.getTextureUnits(),_.push(v),nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Yt.setFromProjectionMatrix(nt,ui,k.reversedDepth),Qt=this.localClippingEnabled,Me=It.init(this.clippingPlanes,Qt),y=j.get(C,A.length),y.init(),A.push(y),_t.enabled===!0&&_t.isPresenting===!0){let Lt=I.xr.getDepthSensingMesh();Lt!==null&&Gh(Lt,k,-1/0,I.sortObjects)}Gh(C,k,0,I.sortObjects),y.finish(),I.sortObjects===!0&&y.sort(tt,St),vt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,vt&&dt.addToRenderList(y,C),this.info.render.frame++,Me===!0&&It.beginShadows();let Y=v.state.shadowsArray;if(xt.render(Y,C,k),Me===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&E.hasRenderPass())===!1){let Lt=y.opaque,Tt=y.transmissive;if(v.setupLights(),k.isArrayCamera){let Nt=k.cameras;if(Tt.length>0)for(let Bt=0,le=Nt.length;Bt<le;Bt++){let pe=Nt[Bt];sd(Lt,Tt,C,pe)}vt&&dt.render(C);for(let Bt=0,le=Nt.length;Bt<le;Bt++){let pe=Nt[Bt];id(y,C,pe,pe.viewport)}}else Tt.length>0&&sd(Lt,Tt,C,k),vt&&dt.render(C),id(y,C,k)}F!==null&&H===0&&(w.updateMultisampleRenderTarget(F),w.updateRenderTargetMipmap(F)),q&&E.end(I),C.isScene===!0&&C.onAfterRender(I,C,k),pt.resetDefaultState(),V=-1,X=null,_.pop(),_.length>0?(v=_[_.length-1],w.setTextureUnits(v.state.textureUnits),Me===!0&&It.setGlobalState(I.clippingPlanes,v.state.camera)):v=null,A.pop(),A.length>0?y=A[A.length-1]:y=null,N!==null&&N.renderEnd()};function Gh(C,k,Z,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLightProbeGrid)v.pushLightProbeGrid(C);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Yt.intersectsSprite(C)){q&&it.setFromMatrixPosition(C.matrixWorld).applyMatrix4(nt);let Lt=ut.update(C),Tt=C.material;Tt.visible&&y.push(C,Lt,Tt,Z,it.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Yt.intersectsObject(C))){let Lt=ut.update(C),Tt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),it.copy(C.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),it.copy(Lt.boundingSphere.center)),it.applyMatrix4(C.matrixWorld).applyMatrix4(nt)),Array.isArray(Tt)){let Nt=Lt.groups;for(let Bt=0,le=Nt.length;Bt<le;Bt++){let pe=Nt[Bt],zt=Tt[pe.materialIndex];zt&&zt.visible&&y.push(C,Lt,zt,Z,it.z,pe)}}else Tt.visible&&y.push(C,Lt,Tt,Z,it.z,null)}}let At=C.children;for(let Lt=0,Tt=At.length;Lt<Tt;Lt++)Gh(At[Lt],k,Z,q)}h(Gh,"projectObject");function id(C,k,Z,q){let{opaque:Y,transmissive:At,transparent:Lt}=C;v.setupLightsView(Z),Me===!0&&It.setGlobalState(I.clippingPlanes,Z),q&&ht.viewport(ot.copy(q)),Y.length>0&&Qo(Y,k,Z),At.length>0&&Qo(At,k,Z),Lt.length>0&&Qo(Lt,k,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}h(id,"renderScene");function sd(C,k,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[q.id]===void 0){let zt=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[q.id]=new Ze(1,1,{generateMipmaps:!0,type:zt?pn:Nn,minFilter:Ai,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace})}let At=v.state.transmissionRenderTarget[q.id],Lt=q.viewport||ot;At.setSize(Lt.z*I.transmissionResolutionScale,Lt.w*I.transmissionResolutionScale);let Tt=I.getRenderTarget(),Nt=I.getActiveCubeFace(),Bt=I.getActiveMipmapLevel();I.setRenderTarget(At),I.getClearColor(Ct),Dt=I.getClearAlpha(),Dt<1&&I.setClearColor(16777215,.5),I.clear(),vt&&dt.render(Z);let le=I.toneMapping;I.toneMapping=di;let pe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),Me===!0&&It.setGlobalState(I.clippingPlanes,q),Qo(C,Z,q),w.updateMultisampleRenderTarget(At),w.updateRenderTargetMipmap(At),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Re=0,qe=k.length;Re<qe;Re++){let Ge=k[Re],{object:De,geometry:yn,material:Pt,group:kn}=Ge;if(Pt.side===Fe&&De.layers.test(q.layers)){let be=Pt.side;Pt.side=En,Pt.needsUpdate=!0,rd(De,Z,q,yn,Pt,kn),Pt.side=be,Pt.needsUpdate=!0,zt=!0}}zt===!0&&(w.updateMultisampleRenderTarget(At),w.updateRenderTargetMipmap(At))}I.setRenderTarget(Tt,Nt,Bt),I.setClearColor(Ct,Dt),pe!==void 0&&(q.viewport=pe),I.toneMapping=le}h(sd,"renderTransmissionPass");function Qo(C,k,Z){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,At=C.length;Y<At;Y++){let Lt=C[Y],{object:Tt,geometry:Nt,group:Bt}=Lt,le=Lt.material;le.allowOverride===!0&&q!==null&&(le=q),Tt.layers.test(Z.layers)&&rd(Tt,k,Z,Nt,le,Bt)}}h(Qo,"renderObjects");function rd(C,k,Z,q,Y,At){C.onBeforeRender(I,k,Z,q,Y,At),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(I,k,Z,q,C,At),Y.transparent===!0&&Y.side===Fe&&Y.forceSinglePass===!1?(Y.side=En,Y.needsUpdate=!0,I.renderBufferDirect(Z,k,q,Y,C,At),Y.side=Xi,Y.needsUpdate=!0,I.renderBufferDirect(Z,k,q,Y,C,At),Y.side=Fe):I.renderBufferDirect(Z,k,q,Y,C,At),C.onAfterRender(I,k,Z,q,Y,At)}h(rd,"renderObject");function jo(C,k,Z){k.isScene!==!0&&(k=wt);let q=P.get(C),Y=v.state.lights,At=v.state.shadowsArray,Lt=Y.state.version,Tt=gt.getParameters(C,Y.state,At,k,Z,v.state.lightProbeGridArray),Nt=gt.getProgramCacheKey(Tt),Bt=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let le=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=G.get(C.envMap||q.environment,le),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Bt===void 0&&(C.addEventListener("dispose",Xe),Bt=new Map,q.programs=Bt);let pe=Bt.get(Nt);if(pe!==void 0){if(q.currentProgram===pe&&q.lightsStateVersion===Lt)return od(C,Tt),pe}else Tt.uniforms=gt.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,Z,Tt),C.onBeforeCompile(Tt,I),pe=gt.acquireProgram(Tt,Nt),Bt.set(Nt,pe),q.uniforms=Tt.uniforms;let zt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=It.uniform),od(C,Tt),q.needsLights=_m(C),q.lightsStateVersion=Lt,q.needsLights&&(zt.ambientLightColor.value=Y.state.ambient,zt.lightProbe.value=Y.state.probe,zt.directionalLights.value=Y.state.directional,zt.directionalLightShadows.value=Y.state.directionalShadow,zt.spotLights.value=Y.state.spot,zt.spotLightShadows.value=Y.state.spotShadow,zt.rectAreaLights.value=Y.state.rectArea,zt.ltc_1.value=Y.state.rectAreaLTC1,zt.ltc_2.value=Y.state.rectAreaLTC2,zt.pointLights.value=Y.state.point,zt.pointLightShadows.value=Y.state.pointShadow,zt.hemisphereLights.value=Y.state.hemi,zt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,zt.spotLightMatrix.value=Y.state.spotLightMatrix,zt.spotLightMap.value=Y.state.spotLightMap,zt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=v.state.lightProbeGridArray.length>0,q.currentProgram=pe,q.uniformsList=null,pe}h(jo,"getProgram");function ad(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=na.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}h(ad,"getUniformList");function od(C,k){let Z=P.get(C);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}h(od,"updateCommonMaterialProperties");function mm(C,k){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;T.setFromMatrixPosition(k.matrixWorld);for(let Z=0,q=C.length;Z<q;Z++){let Y=C[Z];if(Y.texture!==null&&Y.boundingBox.containsPoint(T))return Y}return null}h(mm,"findLightProbeGrid");function gm(C,k,Z,q,Y){k.isScene!==!0&&(k=wt),w.resetTextureUnits();let At=k.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Tt=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:me.workingColorSpace,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Bt=G.get(q.envMap||Lt,Nt),le=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pe=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!Z.morphAttributes.position,Re=!!Z.morphAttributes.normal,qe=!!Z.morphAttributes.color,Ge=di;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ge=I.toneMapping);let De=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yn=De!==void 0?De.length:0,Pt=P.get(q),kn=v.state.lights;if(Me===!0&&(Qt===!0||C!==X)){let Oe=C===X&&q.id===V;It.setState(q,C,Oe)}let be=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==kn.state.version||Pt.outputColorSpace!==Tt||Y.isBatchedMesh&&Pt.batching===!1||!Y.isBatchedMesh&&Pt.batching===!0||Y.isBatchedMesh&&Pt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Pt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Pt.instancing===!1||!Y.isInstancedMesh&&Pt.instancing===!0||Y.isSkinnedMesh&&Pt.skinning===!1||!Y.isSkinnedMesh&&Pt.skinning===!0||Y.isInstancedMesh&&Pt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pt.instancingMorph===!1&&Y.morphTexture!==null||Pt.envMap!==Bt||q.fog===!0&&Pt.fog!==At||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==It.numPlanes||Pt.numIntersection!==It.numIntersection)||Pt.vertexAlphas!==le||Pt.vertexTangents!==pe||Pt.morphTargets!==zt||Pt.morphNormals!==Re||Pt.morphColors!==qe||Pt.toneMapping!==Ge||Pt.morphTargetsCount!==yn||!!Pt.lightProbeGrid!=v.state.lightProbeGridArray.length>0)&&(be=!0):(be=!0,Pt.__version=q.version);let $n=Pt.currentProgram;be===!0&&($n=jo(q,k,Y),N&&q.isNodeMaterial&&N.onUpdateProgram(q,$n,Pt));let _i=!1,rs=!1,gr=!1,Ue=$n.getUniforms(),Ye=Pt.uniforms;if(ht.useProgram($n.program)&&(_i=!0,rs=!0,gr=!0),q.id!==V&&(V=q.id,rs=!0),Pt.needsLights){let Oe=mm(v.state.lightProbeGridArray,Y);Pt.lightProbeGrid!==Oe&&(Pt.lightProbeGrid=Oe,rs=!0)}if(_i||X!==C){ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ue.setValue(U,"projectionMatrix",C.projectionMatrix),Ue.setValue(U,"viewMatrix",C.matrixWorldInverse);let os=Ue.map.cameraPosition;os!==void 0&&os.setValue(U,ct.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&Ue.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ue.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,rs=!0,gr=!0)}if(Pt.needsLights&&(kn.state.directionalShadowMap.length>0&&Ue.setValue(U,"directionalShadowMap",kn.state.directionalShadowMap,w),kn.state.spotShadowMap.length>0&&Ue.setValue(U,"spotShadowMap",kn.state.spotShadowMap,w),kn.state.pointShadowMap.length>0&&Ue.setValue(U,"pointShadowMap",kn.state.pointShadowMap,w)),Y.isSkinnedMesh){Ue.setOptional(U,Y,"bindMatrix"),Ue.setOptional(U,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Ue.setValue(U,"boneTexture",Oe.boneTexture,w))}Y.isBatchedMesh&&(Ue.setOptional(U,Y,"batchingTexture"),Ue.setValue(U,"batchingTexture",Y._matricesTexture,w),Ue.setOptional(U,Y,"batchingIdTexture"),Ue.setValue(U,"batchingIdTexture",Y._indirectTexture,w),Ue.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ue.setValue(U,"batchingColorTexture",Y._colorsTexture,w));let as=Z.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&ie.update(Y,Z,$n),(rs||Pt.receiveShadow!==Y.receiveShadow)&&(Pt.receiveShadow=Y.receiveShadow,Ue.setValue(U,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Ye.envMapIntensity.value=k.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=vy()),rs){if(Ue.setValue(U,"toneMappingExposure",I.toneMappingExposure),Pt.needsLights&&xm(Ye,gr),At&&q.fog===!0&&$.refreshFogUniforms(Ye,At),$.refreshMaterialUniforms(Ye,q,ee,ye,v.state.transmissionRenderTarget[C.id]),Pt.needsLights&&Pt.lightProbeGrid){let Oe=Pt.lightProbeGrid;Ye.probesSH.value=Oe.texture,Ye.probesMin.value.copy(Oe.boundingBox.min),Ye.probesMax.value.copy(Oe.boundingBox.max),Ye.probesResolution.value.copy(Oe.resolution)}na.upload(U,ad(Pt),Ye,w)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(na.upload(U,ad(Pt),Ye,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ue.setValue(U,"center",Y.center),Ue.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Ue.setValue(U,"normalMatrix",Y.normalMatrix),Ue.setValue(U,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Oe=q.uniformsGroups;for(let os=0,xr=Oe.length;os<xr;os++){let ld=Oe[os];K.update(ld,$n),K.bind(ld,$n)}}return $n}h(gm,"setProgram");function xm(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}h(xm,"markUniformsLightsNeedsUpdate");function _m(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}h(_m,"materialNeedsLights"),this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,k,Z){let q=P.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),P.get(C.texture).__webglTexture=k,P.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let Z=P.get(C);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};let vm=U.createFramebuffer();this.setRenderTarget=function(C,k=0,Z=0){F=C,W=k,H=Z;let q=null,Y=!1,At=!1;if(C){let Tt=P.get(C);if(Tt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(U.FRAMEBUFFER,Tt.__webglFramebuffer),ot.copy(C.viewport),lt.copy(C.scissor),yt=C.scissorTest,ht.viewport(ot),ht.scissor(lt),ht.setScissorTest(yt),V=-1;return}else if(Tt.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(Tt.__hasExternalTextures)w.rebindTextures(C,P.get(C.texture).__webglTexture,P.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let le=C.depthTexture;if(Tt.__boundDepthTexture!==le){if(le!==null&&P.has(le)&&(C.width!==le.image.width||C.height!==le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}let Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let Bt=P.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?q=Bt[k][Z]:q=Bt[k],Y=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?q=P.get(C).__webglMultisampledFramebuffer:Array.isArray(Bt)?q=Bt[Z]:q=Bt,ot.copy(C.viewport),lt.copy(C.scissor),yt=C.scissorTest}else ot.copy(ft).multiplyScalar(ee).floor(),lt.copy(Ft).multiplyScalar(ee).floor(),yt=$t;if(Z!==0&&(q=vm),ht.bindFramebuffer(U.FRAMEBUFFER,q)&&ht.drawBuffers(C,q),ht.viewport(ot),ht.scissor(lt),ht.setScissorTest(yt),Y){let Tt=P.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,Z)}else if(At){let Tt=k;for(let Nt=0;Nt<C.textures.length;Nt++){let Bt=P.get(C.textures[Nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Nt,Bt.__webglTexture,Z,Tt)}}else if(C!==null&&Z!==0){let Tt=P.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,Z)}V=-1},this.readRenderTargetPixels=function(C,k,Z,q,Y,At,Lt,Tt=0){if(!(C&&C.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){ht.bindFramebuffer(U.FRAMEBUFFER,Nt);try{let Bt=C.textures[Tt],le=Bt.format,pe=Bt.type;if(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),!te.textureFormatReadable(le)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(pe)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-q&&Z>=0&&Z<=C.height-Y&&U.readPixels(k,Z,q,Y,O.convert(le),O.convert(pe),At)}finally{let Bt=F!==null?P.get(F).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(C,k,Z,q,Y,At,Lt,Tt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt)if(k>=0&&k<=C.width-q&&Z>=0&&Z<=C.height-Y){ht.bindFramebuffer(U.FRAMEBUFFER,Nt);let Bt=C.textures[Tt],le=Bt.format,pe=Bt.type;if(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),!te.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.bufferData(U.PIXEL_PACK_BUFFER,At.byteLength,U.STREAM_READ),U.readPixels(k,Z,q,Y,O.convert(le),O.convert(pe),0);let Re=F!==null?P.get(F).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,Re);let qe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ip(U,qe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,At),U.deleteBuffer(zt),U.deleteSync(qe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(C.image.width*q),At=Math.floor(C.image.height*q),Lt=k!==null?k.x:0,Tt=k!==null?k.y:0;w.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Lt,Tt,Y,At),ht.unbindTexture()};let ym=U.createFramebuffer(),Mm=U.createFramebuffer();this.copyTextureToTexture=function(C,k,Z=null,q=null,Y=0,At=0){let Lt,Tt,Nt,Bt,le,pe,zt,Re,qe,Ge=C.isCompressedTexture?C.mipmaps[At]:C.image;if(Z!==null)Lt=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,le=Z.min.y,pe=Z.isBox3?Z.min.z:0;else{let Ye=Math.pow(2,-Y);Lt=Math.floor(Ge.width*Ye),Tt=Math.floor(Ge.height*Ye),C.isDataArrayTexture?Nt=Ge.depth:C.isData3DTexture?Nt=Math.floor(Ge.depth*Ye):Nt=1,Bt=0,le=0,pe=0}q!==null?(zt=q.x,Re=q.y,qe=q.z):(zt=0,Re=0,qe=0);let De=O.convert(k.format),yn=O.convert(k.type),Pt;k.isData3DTexture?(w.setTexture3D(k,0),Pt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(w.setTexture2DArray(k,0),Pt=U.TEXTURE_2D_ARRAY):(w.setTexture2D(k,0),Pt=U.TEXTURE_2D),ht.activeTexture(U.TEXTURE0),ht.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),ht.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ht.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let kn=ht.getParameter(U.UNPACK_ROW_LENGTH),be=ht.getParameter(U.UNPACK_IMAGE_HEIGHT),$n=ht.getParameter(U.UNPACK_SKIP_PIXELS),_i=ht.getParameter(U.UNPACK_SKIP_ROWS),rs=ht.getParameter(U.UNPACK_SKIP_IMAGES);ht.pixelStorei(U.UNPACK_ROW_LENGTH,Ge.width),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ge.height),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),ht.pixelStorei(U.UNPACK_SKIP_ROWS,le),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,pe);let gr=C.isDataArrayTexture||C.isData3DTexture,Ue=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Ye=P.get(C),as=P.get(k),Oe=P.get(Ye.__renderTarget),os=P.get(as.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,Oe.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let xr=0;xr<Nt;xr++)gr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,P.get(C).__webglTexture,Y,pe+xr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,P.get(k).__webglTexture,At,qe+xr)),U.blitFramebuffer(Bt,le,Lt,Tt,zt,Re,Lt,Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||P.has(C)){let Ye=P.get(C),as=P.get(k);ht.bindFramebuffer(U.READ_FRAMEBUFFER,ym),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,Mm);for(let Oe=0;Oe<Nt;Oe++)gr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,Y,pe+Oe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,Y),Ue?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,as.__webglTexture,At,qe+Oe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,as.__webglTexture,At),Y!==0?U.blitFramebuffer(Bt,le,Lt,Tt,zt,Re,Lt,Tt,U.COLOR_BUFFER_BIT,U.NEAREST):Ue?U.copyTexSubImage3D(Pt,At,zt,Re,qe+Oe,Bt,le,Lt,Tt):U.copyTexSubImage2D(Pt,At,zt,Re,Bt,le,Lt,Tt);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ue?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Pt,At,zt,Re,qe,Lt,Tt,Nt,De,yn,Ge.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,At,zt,Re,qe,Lt,Tt,Nt,De,Ge.data):U.texSubImage3D(Pt,At,zt,Re,qe,Lt,Tt,Nt,De,yn,Ge):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,At,zt,Re,Lt,Tt,De,yn,Ge.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,At,zt,Re,Ge.width,Ge.height,De,Ge.data):U.texSubImage2D(U.TEXTURE_2D,At,zt,Re,Lt,Tt,De,yn,Ge);ht.pixelStorei(U.UNPACK_ROW_LENGTH,kn),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,$n),ht.pixelStorei(U.UNPACK_SKIP_ROWS,_i),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,rs),At===0&&k.generateMipmaps&&U.generateMipmap(Pt),ht.unbindTexture()},this.initRenderTarget=function(C){P.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){W=0,H=0,F=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var B=h((i=0,t=0,e=0)=>new D(i,t,e),"V"),Ri;async function g0(){let i=new Image;i.src="d/tex.webp",await i.decode();let t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d",{willReadFrequently:!0}),s=10,r=new Uint8Array(t*t*4*s);for(let a=0;a<s;a++)n.drawImage(i,0,-a*t),r.set(n.getImageData(0,0,t,t).data,a*t*t*4);return Ri=new Xs(r,t,t,s),Ri.wrapS=Ri.wrapT=Fr,Ri.minFilter=Ai,Ri.magFilter=en,Ri.generateMipmaps=!0,Ri.anisotropy=4,Ri.needsUpdate=!0,Ri}h(g0,"loadTex");var yy=h(i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e},"b64");async function mh(i){let t=await new Response(new Blob([yy(i.z)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=i.nv,n=0,s=new Uint16Array(t,n,e*3);n+=e*6;let r=new Int16Array(t,n,e*2);n+=e*4;let a=e>=65536,o=a?new Uint32Array(t.slice(n,n+i.nt*12)):new Uint16Array(t,n,i.nt*3);n+=i.nt*(a?12:6);let l=new Int8Array(t,n,e*3);n+=e*3;let c=new Uint8Array(t,n,e*4);n+=e*4;let u=new Float32Array(e*3),d=new Float32Array(e*2);for(let M=0;M<e*3;M++)u[M]=i.lo[M%3]+s[M]/65535*i.sc;for(let M=0;M<e*2;M++)d[M]=r[M]/32767*i.ul;let f=new fe;f.setAttribute("position",new se(u,3));let p=new Int8Array(e*4);for(let M=0;M<e;M++)p[M*4]=l[M*3],p[M*4+1]=l[M*3+1],p[M*4+2]=l[M*3+2];f.setAttribute("normal",new Ys(new Vr(p,4),3,0,!0)),f.setAttribute("duv",new se(d,2));let m=new Float32Array(e*4);for(let M=0;M<e*4;M++)m[M]=M%4<2?c[M]/255:c[M];return f.setAttribute("aux",new se(m,4)),i.sk&&(f.setAttribute("skinIndex",new se(new Uint8Array(t,n,e*4),4)),n+=e*4,f.setAttribute("skinWeight",new se(new Uint8Array(t,n,e*4),4,!0))),f.setIndex(new se(o,1)),f}h(mh,"unpack");var My=[1,1,0,0,1,0,0,0],m0=[.44,.36,.72,.95,.6,.62,.95,.5],by=[3.1,3.4,5.5,9,8.6,5,3,1],ff={t:{value:0},glow:{value:1}};function As(i,t={}){let e=[i.ham?1:0,i.eng?2:0,4,5,3,t.ex??(i.wood?6:7),0,0],n=[...by];i.eng&&(n[1]=9),i.wood&&(n[5]=2.6),t.ex===8&&(n[5]=5);let s=[...i.c];for(;s.length<8;)s.push(s.length===6?"#050505":"#ffffff");let r=s.map(l=>new mt(l));r[7].multiplyScalar(2.1);let a=new ke({side:Fe}),o={uT:{value:Ri},uC:{value:r},uM:{value:My},uR:{value:t.skin?m0.map((l,c)=>c===6?.18:.6):m0},uS:{value:n},uB:{value:t.bump||[i.ham?.08:.2,i.eng?.55:.25,.5,.42,.8,.45,.2,0]},uL:{value:e},uRust:{value:i.rust||0},uGr:{value:i.grime||0},uBl:{value:0},uPulse:ff.glow};return a.userData.u=o,a.onBeforeCompile=l=>{Object.assign(l.uniforms,o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 duv;attribute vec4 aux;varying vec2 vD;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=duv;vA=aux;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform vec3 uC[8];uniform float uB[8],uM[8],uR[8],uS[8],uL[8],uRust,uGr,uBl,uPulse;varying vec2 vD;varying vec4 vA;float gM,gR;vec3 gN;`).replace("#include <color_fragment>",`int k=int(vA.z+.5);vec2 q=vD*uS[k];vec3 d=texture(uT,vec3(q,uL[k])).rgb;vec3 w1=texture(uT,vec3(vD*1.7+.31,0.)).rgb;vec3 w2=texture(uT,vec3(vD*.83+vec2(.6,.13),8.)).rgb;gN=d;
float ao=vA.x,cav=1.-ao;float met=uM[k];vec3 c=uC[k]*mix(.62,1.22,d.b);
float edge=vA.y*smoothstep(.25,.6,w1.b+.15);c=mix(c,c*1.7+.10*met,edge*(met>.5?.75:.25));
float gr=clamp((cav*1.25+w2.b*.55-.42)*1.5,0.,1.)*uGr;c=mix(c,vec3(.018,.014,.011),gr*.86);
float ru=met>.5?smoothstep(1.02-uRust*.42,1.20-uRust*.42,w1.b*.62+w2.b*.55+cav*.30):0.;vec3 rc=mix(vec3(.16,.055,.022),vec3(.30,.12,.045),d.b);c=mix(c,rc*(.55+.5*w2.b),ru*.9);
float far=smoothstep(.25,.95,max(length(dFdx(q)),length(dFdy(q)))*16.);if(k==4)c*=mix(.8,.42,far);gM=met*(1.-.85*ru)*(1.-.55*gr);gR=clamp(uR[k]+(.5-d.b)*.34+(k==0?.10*w2.b:0.)+gr*.28+ru*.42-edge*.10+(w2.b-.5)*.18,.12,1.);if(k==4)gR=mix(gR,.86,far);if(uBl>.001){vec3 b1=texture(uT,vec3(vD*.37+vec2(.13,.71),8.)).rgb;vec3 b2=texture(uT,vec3(vD*1.15+vec2(.4,.2),0.)).rgb;float b=b1.b*.75+w2.b*.35+b2.b*.22+cav*.15;float th=mix(1.12,.52,uBl);float bl=smoothstep(th,th+.07,b);c=mix(c,mix(vec3(.095,.004,.003),vec3(.028,.002,.002),smoothstep(th+.05,th+.3,b)),bl*.96);gM*=1.-bl;gR=mix(gR,.30+.28*b2.b,bl);}
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","{vec2 p=q;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=gN*2.-1.;n.xy*=uB[k];vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*max(n.z,.3);float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}").replace("#include <aomap_fragment>","{float o=mix(.10,1.,pow(vA.x,1.35));reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o*(.35+.65*vA.x);reflectedLight.directSpecular*=mix(.35,1.,vA.x);reflectedLight.directDiffuse*=mix(.55,1.,vA.x);}").replace("#include <opaque_fragment>",`if(!(dot(outgoingLight,vec3(1.))<400.))outgoingLight=vec3(.02);
#include <opaque_fragment>`).replace("#include <emissivemap_fragment>","if(k==7)totalEmissiveRadiance+=uC[7]*uPulse;")},a.customProgramCacheKey=()=>"forge",a}h(As,"forge");var mi=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new xn(i)})();var Ae=h((i,t,e,n,s,r,a,o,l,c,u={})=>({n:i,l:t,w:e,f:n,sh:s,col:r,p:a,a:o,b:l,c,...u}),"C"),df=[Ae("Burial Shroud",1.15,.17,.5,"tatter",0,"plain","#4a4338","#2b261f","#6b6250"),Ae("Road Cloak",.95,.18,.6,"full",0,"hem","#3b2f22","#1f1812","#5a4a34"),Ae("Levy Half-Cape",.8,.12,.5,"half",0,"stripe","#4d1a15","#25100d","#7a6a50"),Ae("Bandit Strips",1,.18,.5,"strips",0,"plain","#3a3d34","#1d1f1a","#56584a"),Ae("Wolfhide",.85,.19,.5,"round","fur","fur","#4a3b2c","#241b13","#7a6750",{fb:4}),Ae("Gallows Red",1.22,.18,.65,"tatter",0,"plain","#5a1712","#210a08","#7d2a20"),Ae("Mail Mantle",.6,.2,.5,"round",0,"mail","#6b6f73","#33363a","#8a8e92",{fb:3,m:1}),Ae("Tanner's Hide",1.02,.18,.45,"swallow","mantle","patch","#4a2f1e","#24160d","#6b4a30",{fb:4}),Ae("Penitent Cross",1.2,.18,.6,"full",0,"emblem","#2c2b29","#141312","#8d8470",{e:"cross"}),Ae("Bear of Karth",1.2,.2,.55,"tatter","fur","fur","#2d231b","#130e0a","#5a4836",{fb:4}),Ae("Ashfall",1.28,.18,.7,"tatter",0,"burn","#1c1b1e","#09090a","#ff5a1c",{g:1}),Ae("Raven Feathers",1.1,.2,.55,"round","feather","feather","#17181f","#08080c","#39405a"),Ae("Split Night",1.34,.18,.6,"split",0,"hem","#131218","#060608","#4a4256"),Ae("Bone Banner",1.25,.17,.5,"tatter","spikes","emblem","#1d1714","#0c0908","#a89a7c",{e:"skull"}),Ae("Widow's Web",1.3,.18,.8,"lace",0,"web","#1c1524","#0a070e","#6a5484"),Ae("Drake Wing",1.15,.21,.75,"wing","scale","vein","#2b1512","#120706","#6e2c1c",{fb:4}),Ae("Blood Oath",1.36,.19,.75,"full","mantle","rune","#3b090d","#150305","#ff2a3a",{g:1}),Ae("Plague Wrap",1.2,.18,.5,"strips","hood","patch","#2f3426","#14170f","#5b6444"),Ae("Starless",1.4,.2,.85,"full","spikes","stars","#0c0d18","#040409","#8a8fd0",{g:1}),Ae("Dread Pall",1.42,.21,.9,"tatter","feather","burn","#0e0c12","#040306","#8a5cff",{g:1}),Ae("Banneret Blue",1.1,.18,.6,"full",0,"hem","#1d4152","#0e222c","#c09a48"),Ae("Vale Checker",1.2,.18,.65,"full",0,"check","#7a1f1a","#c9bd9c","#b08a3e"),Ae("Lion Standard",1.3,.19,.7,"full","mantle","emblem","#6b1512","#2c0907","#d0a24c",{e:"lion"}),Ae("Storm Pennon",1.34,.18,.7,"split",0,"chevron","#14304a","#0a1824","#b9c9d4"),Ae("Tidecaller",1.3,.2,.75,"round","scale","scale","#17525a","#08242a","#7fd0c8"),Ae("Ermine Mantle",1.36,.2,.8,"full","ermine","emblem","#4a0d1c","#1f050b","#d8b45c",{e:"crown"}),Ae("Sunburst",1.36,.2,.8,"full","mantle","sun","#8a5a1c","#4a2c0c","#f0cf7c"),Ae("Choir White",1.44,.2,.95,"full",0,"rune","#cfc8b4","#8f8872","#ffd36a",{g:1}),Ae("Seraph Plumes",1.4,.22,.9,"wing","feather","feather","#d4cfc0","#8d8674","#f4e4b0",{lt:1}),Ae("The Last Train",1.46,.23,1.25,"full","ermine","royal","#3a0d16","#160408","#e0b452",{g:1,e:"crown"})],Uo=h(i=>()=>(i=i*16807%2147483647)/2147483647,"rng");function x0(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.fillStyle=i.strokeStyle=r,i.lineWidth=.12,i.lineCap="round",i.lineJoin="round";let a=h((...o)=>{i.beginPath(),o.forEach(([l,c],u)=>u?i.lineTo(l,c):i.moveTo(l,c)),i.closePath(),i.fill()},"P");if(t==="cross"&&a([-.12,-1],[.12,-1],[.16,-.25],[.62,-.32],[.62,-.02],[.16,-.08],[.12,1.1],[-.12,1.1],[-.16,-.08],[-.62,-.02],[-.62,-.32],[-.16,-.25]),t==="skull"){i.beginPath(),i.arc(0,-.15,.62,0,7),i.fill(),i.fillRect(-.34,.2,.68,.55),i.fillStyle=i.strokeStyle="#0c0907";for(let o of[-1,1])i.beginPath(),i.arc(o*.25,-.08,.17,0,7),i.fill();a([0,.12],[.09,.32],[-.09,.32]);for(let o of[-.17,0,.17])i.lineWidth=.05,i.beginPath(),i.moveTo(o,.48),i.lineTo(o,.78),i.stroke()}if(t==="crown"){a([-.8,.45],[-.9,-.45],[-.45,0],[0,-.75],[.45,0],[.9,-.45],[.8,.45]);for(let o of[-.9,0,.9])i.beginPath(),i.arc(o,o?-.55:-.86,.12,0,7),i.fill();i.fillRect(-.8,.55,1.6,.16)}if(t==="lion"){for(let o=0;o<16;o++){let l=o/16*6.283;a([Math.cos(l-.2)*.55,Math.sin(l-.2)*.55],[Math.cos(l)*1,Math.sin(l)*1],[Math.cos(l+.2)*.55,Math.sin(l+.2)*.55])}i.beginPath(),i.arc(0,0,.6,0,7),i.fill(),i.fillStyle=i.strokeStyle="#1a0805";for(let o of[-1,1])a([o*.12,-.12],[o*.38,-.24],[o*.34,-.06]);a([-.14,.1],[.14,.1],[0,.26]),i.lineWidth=.06,i.beginPath(),i.moveTo(0,.26),i.lineTo(0,.4),i.moveTo(-.25,.42),i.quadraticCurveTo(0,.56,.25,.42),i.stroke()}i.restore()}h(x0,"emblem");function Sy(i,t){let s=document.createElement("canvas");s.width=384,s.height=640;let r=document.createElement("canvas");r.width=384/2,r.height=640/2;let a=s.getContext("2d"),o=Uo(977+t*131),l=a.createLinearGradient(0,0,0,640);l.addColorStop(0,i.a),l.addColorStop(.55,i.a),l.addColorStop(1,i.b),a.fillStyle=l,a.fillRect(0,0,384,640);let c=h((y,v=10)=>{a.strokeStyle=i.c,a.lineWidth=y,a.strokeRect(v,-40,384-2*v,680-v)},"hem"),u=h((y,v,A)=>{for(let _=y;_>=0;_--)for(let E=-1;E<=v;E++)A((E+(_%2?.5:0)+.5)/v*384,_/y*640,384/v,640/y,o())},"row");if(i.p==="hem"&&(c(12,14),c(3,30)),i.p==="stripe"){a.fillStyle=i.c;for(let y=0;y<3;y++)a.fillRect(384*(.2+.28*y),0,14,640)}if((i.p==="emblem"||i.p==="royal")&&(c(10,14),c(3,28),x0(a,i.e,384/2,640*.36,384*.24,i.c)),i.p==="royal"&&(a.globalAlpha=.55,u(9,5,(y,v)=>{Math.hypot(y-384/2,(v-640*.36)*.9)>384*.36&&x0(a,"cross",y,v,13,i.c)}),a.globalAlpha=1),i.p==="check"){for(let v=0;v<384/48;v++)for(let A=0;A<640/48;A++)(v+A)%2&&(a.fillStyle=i.b,a.fillRect(v*48,A*48,48,48));c(12,8)}if(i.p==="chevron"){a.strokeStyle=i.c,a.lineWidth=20;for(let y=0;y<5;y++)a.beginPath(),a.moveTo(-10,90+y*125),a.lineTo(384/2,160+y*125),a.lineTo(394,90+y*125),a.stroke();c(5,8)}if(i.p==="fur")for(let y=0;y<5200;y++){let v=o()*384,A=o()*640;a.strokeStyle=o()<.35?i.c:o()<.5?i.b:i.a,a.globalAlpha=.55,a.lineWidth=1.4,a.beginPath(),a.moveTo(v,A),a.quadraticCurveTo(v+(o()-.5)*8,A+10,v+(o()-.5)*12,A+16+o()*12),a.stroke()}if(a.globalAlpha=1,i.p==="mail"&&(a.fillStyle=i.b,a.globalAlpha=.25,a.fillRect(0,0,384,640),a.globalAlpha=1),i.p==="patch")for(let y=0;y<16;y++){let v=o()*384,A=o()*640,_=50+o()*80,E=50+o()*80;a.save(),a.translate(v,A),a.rotate((o()-.5)*.6),a.fillStyle=o()<.5?i.c:i.b,a.globalAlpha=.6,a.fillRect(-_/2,-E/2,_,E),a.globalAlpha=1,a.strokeStyle="#0b0806",a.lineWidth=2.5,a.setLineDash([7,6]),a.strokeRect(-_/2+5,-E/2+5,_-10,E-10),a.restore()}if(i.p==="feather"&&u(13,8,(y,v,A,_,E)=>{let I=a.createLinearGradient(y-A/2,0,y+A/2,0);I.addColorStop(0,i.b),I.addColorStop(.5,E<.3?i.c:i.a),I.addColorStop(1,i.b),a.fillStyle=I,a.beginPath(),a.moveTo(y-A*.46,v-_*.4),a.quadraticCurveTo(y-A*.5,v+_*.9,y,v+_*1.5),a.quadraticCurveTo(y+A*.5,v+_*.9,y+A*.46,v-_*.4),a.fill(),a.strokeStyle="#0006",a.lineWidth=2,a.stroke(),a.strokeStyle=i.c,a.globalAlpha=.6,a.beginPath(),a.moveTo(y,v-_*.3),a.lineTo(y,v+_*1.3),a.stroke(),a.globalAlpha=1}),i.p==="scale"&&u(20,10,(y,v,A,_,E)=>{let I=a.createRadialGradient(y,v,2,y,v+_*.3,A*.8);I.addColorStop(0,E<.2?i.c:i.a),I.addColorStop(1,i.b),a.fillStyle=I,a.beginPath(),a.arc(y,v,A*.56,0,7),a.fill(),a.strokeStyle="#0009",a.lineWidth=2,a.stroke()}),i.p==="web"){a.strokeStyle=i.c,a.lineWidth=3;for(let y=0;y<14;y++){let v=Math.PI*(y/13);a.beginPath(),a.moveTo(384/2,0),a.lineTo(384/2+Math.cos(v)*900,Math.sin(v)*900),a.stroke()}for(let y=1;y<13;y++){a.beginPath();for(let v=0;v<14;v++){let A=Math.PI*(v/13),_=y*56*(v%1,1),E=384/2+Math.cos(A)*_,I=Math.sin(A)*_;if(!v)a.moveTo(E,I);else{let L=Math.PI*((v-.5)/13);a.quadraticCurveTo(384/2+Math.cos(L)*_*.86,Math.sin(L)*_*.86,E,I)}}a.stroke()}}if(i.p==="vein"){a.strokeStyle=i.c;for(let y=0;y<5;y++){a.lineWidth=12,a.beginPath(),a.moveTo(384/2+(y-2)*18,0),a.quadraticCurveTo(384*(.1+.2*y),640*.4,384*(.02+.24*y),640),a.stroke(),a.lineWidth=3;for(let v=0;v<9;v++){let A=384*(.08+.21*y),_=640*(.2+v*.09);a.beginPath(),a.moveTo(A,_),a.quadraticCurveTo(A+30,_+20,A+60,_+50*o()),a.stroke()}}}if(i.p==="sun"){a.strokeStyle=a.fillStyle=i.c,a.save(),a.translate(384/2,640*.34);for(let y=0;y<28;y++){let v=y/28*6.283;a.beginPath(),a.moveTo(Math.cos(v-.06)*62,Math.sin(v-.06)*62),a.lineTo(Math.cos(v)*(y%2?150:330),Math.sin(v)*(y%2?150:330)),a.lineTo(Math.cos(v+.06)*62,Math.sin(v+.06)*62),a.fill()}a.beginPath(),a.arc(0,0,54,0,7),a.fill(),a.restore(),c(12,12)}if(i.p==="stars"){for(let y=0;y<240;y++){a.fillStyle=i.c,a.globalAlpha=.3+o()*.7;let v=o()**3*4+1;a.fillRect(o()*384,o()*640,v,v)}a.globalAlpha=1,c(5,12)}let d=r.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,384/2,640/2),d.scale(.5,.5);let f=h((y,v)=>{y.strokeStyle=i.c,y.globalAlpha=v,y.lineWidth=5;let A=Uo(55+t);for(let _ of[26,358])for(let E=50;E<600;E+=44){y.beginPath();for(let I=0;I<3;I++)y.moveTo(_+(A()-.5)*24,E+(A()-.5)*28),y.lineTo(_+(A()-.5)*24,E+(A()-.5)*28);y.moveTo(_,E-14),y.lineTo(_,E+14),y.stroke()}for(let _=60;_<334;_+=44){y.beginPath(),y.moveTo(_,588),y.lineTo(_,616);for(let E=0;E<2;E++)y.moveTo(_+(A()-.5)*24,602+(A()-.5)*26),y.lineTo(_+(A()-.5)*24,602+(A()-.5)*26);y.stroke()}y.globalAlpha=1},"runes");if((i.p==="rune"||i.p==="royal")&&(i.p==="rune"&&f(a,1),f(d,i.p==="royal"?0:.85)),i.p==="stars")for(let y=0;y<90;y++){d.fillStyle=i.c;let v=o()**3*5+1;d.globalAlpha=o(),d.fillRect(o()*384,o()*640,v,v)}let p=i.lt||i.n==="Choir White"?.35:.75;for(let y=0;y<60;y++){let v=o()*384,A=640*(.25+.8*o()),_=20+o()*80,E=a.createRadialGradient(v,A,0,v,A,_);E.addColorStop(0,`rgba(8,6,4,${.22*p})`),E.addColorStop(1,"rgba(8,6,4,0)"),a.fillStyle=E,a.fillRect(0,0,384,640)}let m=a.createLinearGradient(0,640*.72,0,640);m.addColorStop(0,"rgba(10,7,5,0)"),m.addColorStop(1,`rgba(10,7,5,${.75*p})`),a.fillStyle=m,a.fillRect(0,0,384,640),a.globalCompositeOperation="saturation",a.globalAlpha=.26,a.fillStyle="#808080",a.fillRect(0,0,384,640),a.globalCompositeOperation="multiply",a.globalAlpha=1,a.fillStyle=i.lt?"#d6cfc2":"#ddd5c9",a.fillRect(0,0,384,640),a.globalCompositeOperation="destination-out",a.fillStyle="#000";let M=h(y=>{a.beginPath(),a.moveTo(-5,645);for(let v=0;v<=384;v+=4)a.lineTo(v,Math.min(644,y(v/384)));a.lineTo(389,645),a.fill()},"cut"),x=Uo(31+t),g=[...Array(120)].map(()=>x()),b=h((y,v)=>{let A=y*v,_=Math.floor(A),E=A-_;return g[_%120]*(1-E)+g[(_+1)%120]*E},"nz");if(i.sh==="tatter"&&M(y=>640*(1-.05-.26*Math.pow(b(y,11),1.7)-.06*b(y,37))),i.sh==="round"&&M(y=>640*(1-.3*Math.pow(Math.abs(y*2-1),2.4)-.02*b(y,24))),i.sh==="swallow"&&M(y=>640*(1-.3*(1-Math.abs(y*2-1)))),i.sh==="wing"&&M(y=>640*(1-.2*Math.abs(Math.sin(y*Math.PI*4))**1.4*.9-0)),i.sh==="lace"&&M(y=>640*(1-.07*Math.abs(Math.sin(y*Math.PI*9)))),i.sh==="half"&&M(y=>640*(1-.3*y-.03*b(y,20))),i.sh==="split"&&(a.beginPath(),a.moveTo(384/2,640*.22),a.lineTo(384/2-26,645),a.lineTo(384/2+26,645),a.fill()),i.sh==="strips"){for(let y=1;y<7;y++){let v=384*y/7+(x()-.5)*16;a.beginPath(),a.moveTo(v,640*(.16+.22*x())),a.lineTo(v-4-x()*10,645),a.lineTo(v+4+x()*10,645),a.fill()}M(y=>640*(1-.28*g[Math.floor(y*7)%120]-.05*b(y,30)))}if(i.sh==="tatter")for(let y=0;y<9;y++){let v=x()*384,A=640*(.5+.42*x()),_=4+x()*13;a.beginPath(),a.ellipse(v,A,_*.6,_*1.6,x()-.5,0,7),a.fill()}if(i.sh==="lace"){let y=Uo(5);for(let v=0;v<70;v++)a.beginPath(),a.ellipse(y()*384,640*(.55+.4*y()),5,9,y()*3,0,7),a.fill()}if(a.globalCompositeOperation="source-over",i.p==="burn"){let y=a.getImageData(0,0,384,640),v=y.data,A=(d.createImageData,0),_=h((E,I)=>E<0||I<0||E>=384?255:I>=640?0:v[(I*384+E)*4+3],"at");d.globalCompositeOperation="lighter",d.fillStyle=i.c;for(let E=0;E<640;E+=3)for(let I=0;I<384;I+=3)if(_(I,E)>200){let L=0;for(let[N,W]of[[5,0],[-5,0],[0,5],[0,-5],[3,3],[-3,3],[0,10]])_(I+N,E+W)<100&&L++;L&&(d.globalAlpha=Math.min(1,L*.3),d.fillRect(I-1,E-1,5,5))}d.globalAlpha=1}let S=new xn(s),T=new xn(r);return S.colorSpace=T.colorSpace=$e,S.anisotropy=4,[S,T]}h(Sy,"paint");var Ee=15,ii=19,No=class{static{h(this,"Cape")}constructor(t,e,n,s={}){this.k=s.k||1,this.f=s.f||1,this.q=s.q||7,this.b=n,this.tex=e;let r=Ee*ii;this.p=new Float32Array(r*3),this.o=new Float32Array(r*3);let a=this.g=new fe;a.setAttribute("position",new se(this.p,3).setUsage(Po)),a.setAttribute("normal",new se(new Float32Array(r*3),3));let o=[],l=[];for(let c=0;c<ii;c++)for(let u=0;u<Ee;u++)if(o.push(u/(Ee-1),1-c/(ii-1)),u<Ee-1&&c<ii-1){let d=c*Ee+u;l.push(d,d+Ee,d+1,d+1,d+Ee,d+Ee+1)}a.setAttribute("uv",new Kt(o,2)),a.setIndex(l),this.m=new ke({side:Fe,roughness:.94,alphaTest:.5,emissive:"#fff",emissiveIntensity:1.6}),this.u={uT:{value:e},uF:{value:5},uK:{value:new et(5,8)}},this.m.onBeforeCompile=c=>{Object.assign(c.uniforms,this.u),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform float uF;uniform vec2 uK;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 dt=texture(uT,vec3(vMapUv*uK,uF)).rgb;diffuseColor.rgb*=mix(.55,1.3,dt.b);`).replace("#include <normal_fragment_maps>","{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 a=cross(q1,normal),b=cross(normal,q0);vec3 tg=a*s0.x+b*s1.x,bt=a*s0.y+b*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=dt*2.-1.;vec3 nn=tg*n.x*sc*.45+bt*n.y*sc*.45+normal;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}")},this.mesh=new Xt(a,this.m),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,t.add(this.mesh),this.col=new tn,n.chest.add(this.col),this.t=0,this.cache={}}anchor(t,e){let n=this.s,s=t/(Ee-1)*2-1,r=n.sh==="half",a=r?.03+.185*(s+1)/2:.205*s,o=Math.abs(a)/.205;return e.set(a,1.552-.05*o*o,-.132+.072*o*o*o+(r?.012:.02)*Math.cos(t*Math.PI/2+.5)*(1-.4*o)),e.sub(this.c0).applyMatrix4(this.b.chest.matrixWorld)}set(t){let e=this.s=df[t];this.c0=this.b.chest.userData.rest,this.cache[t]||(this.cache[t]=Sy(e,t));let[n,s]=this.cache[t];this.m.map=n,this.m.emissiveMap=s,this.m.emissiveIntensity=e.g?1.7:0,this.m.metalness=e.m?.35:0,this.m.roughness=e.m?.72:.94,this.u.uF.value=e.fb||5,this.u.uK.value.set(e.fb===3?5:e.fb?3:7,e.fb===3?10:e.fb?5:12),this.m.needsUpdate=!0,this.reset(),this.collar(e)}restW(t){let e=this.s,n=t/(ii-1);return(e.sh==="half"?.195:.43*e.w/.18)*(1+.28*Math.min(1,n*3)+e.f*n)/(Ee-1)*this.k}reset(){let t=B();this.b.chest.updateWorldMatrix(!0,!1);for(let e=0;e<ii;e++)for(let n=0;n<Ee;n++){this.anchor(n,t);let s=e/(ii-1),r=(e*Ee+n)*3,a=n/(Ee-1)*2-1;this.p[r]=t.x+a*.1*this.s.f*s,this.p[r+1]=Math.max(.02,t.y-this.s.l*this.k*s),this.p[r+2]=t.z-(.1+.22*s)*this.f+Math.cos(n*Math.PI/2+.5)*(.02+.05*s),this.o.set(this.p.subarray(r,r+3),r)}for(let e=0;e<50;e++)this.step(1/60)}step(t){let{p:e,o:n,s}=this,r=B();this.t+=t;let a=Ee*ii,o=-9.8*t*t,l=this.t,c=this.b,u=h(v=>B().setFromMatrixPosition(c[v].matrixWorld),"W"),d=u("pelvis"),f=u("chest"),p=u("neck"),m=u("lpd"),M=u("rpd"),x=[[d.clone().setY(d.y-.08),f,.185],[f,p.clone().setY(p.y-.08),.185],[m,M,.125]];for(let v of"lr")x.push([u(v+"th"),u(v+"sh"),.13],[u(v+"sh"),u(v+"ft"),.1],[u(v+"ua"),u(v+"fa"),.098],[u(v+"fa"),u(v+"ha"),.082]);for(let v of x)v[2]*=this.k;let g=.35+.3*Math.sin(l*.7)+.2*Math.sin(l*1.9);for(let v=Ee*3;v<a*3;v+=3){let A=v/3%Ee,_=v/3/Ee|0,E=(e[v]-n[v])*.965,I=(e[v+1]-n[v+1])*.965,L=(e[v+2]-n[v+2])*.965;n[v]=e[v],n[v+1]=e[v+1],n[v+2]=e[v+2],e[v]+=E+Math.sin(l*1.3+_*.4)*.35*t*t*g,e[v+1]+=I+o,e[v+2]+=L-this.f*(1.1*g+.5*Math.sin(l*2.3+A*.7-_*.5))*t*t}let b=s.l*this.k/(ii-1),S=h((v,A,_,E)=>{let I=e[A]-e[v],L=e[A+1]-e[v+1],N=e[A+2]-e[v+2],W=Math.sqrt(I*I+L*L+N*N)||1e-6,H=(W-_)/W*E,F=v<Ee*3?0:A<Ee*3?1:.5,V=A<Ee*3?0:v<Ee*3?1:.5;e[v]+=I*H*F,e[v+1]+=L*H*F,e[v+2]+=N*H*F,e[A]-=I*H*V,e[A+1]-=L*H*V,e[A+2]-=N*H*V},"link");for(let v=0;v<Ee;v++)this.anchor(v,r),e[v*3]=r.x,e[v*3+1]=r.y,e[v*3+2]=r.z;let T=B(),y=B();for(let v=0;v<this.q;v++){for(let A=0;A<ii;A++){let _=this.restW(A);for(let E=0;E<Ee;E++){let I=(A*Ee+E)*3;A<ii-1&&S(I,I+Ee*3,b,1),E<Ee-1&&A&&S(I,I+3,_,.9),A<ii-2&&S(I,I+Ee*6,b*2,.18),E<Ee-2&&A&&S(I,I+6,_*2,.22)}}if(v%2===0||v===this.q-1)for(let A=Ee*3;A<a*3;A+=3){for(let[_,E,I]of x){T.subVectors(E,_),y.set(e[A]-_.x,e[A+1]-_.y,e[A+2]-_.z);let L=Math.max(0,Math.min(1,y.dot(T)/T.lengthSq())),N=y.x-T.x*L,W=y.y-T.y*L,H=y.z-T.z*L,F=Math.sqrt(N*N+W*W+H*H);if(F<I){let V=(I-F)/(F||1);e[A]+=N*V,e[A+1]+=W*V,e[A+2]+=H*V}}e[A+1]<.008&&(e[A+1]=.008,n[A]=e[A]-(e[A]-n[A])*.4,n[A+2]=e[A+2]-(e[A+2]-n[A+2])*.4)}}}update(t){if(!(!this.s||!this.mesh.visible)){for(this.acc=Math.min(.05,(this.acc||0)+t);this.acc>=1/60;)this.step(1/60),this.acc-=1/60;this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}}collar(t){if(this.col.clear(),!t.col)return;let e=Uo(9),n=this.c0,s=[],r=h((d,f)=>{let p=Math.sin(d)*(.15+.1*f),m=-.01-Math.cos(d)*(.148+.045*f);return B(p,1.592-.072*f-.1*f*f*Math.abs(Math.sin(d))*.5,m-0)},"R"),a=h((d,f,p)=>{let m=new ms(d,f,p.length),M=new un,x=new Jt;p.forEach(([g,b,S,T],y)=>{M.setFromUnitVectors(B(0,1,0),b.normalize()),x.compose(g.sub(n),M,B(T,S,T)),m.setMatrixAt(y,x),m.userData,m.setColorAt(y,new mt(t.a).lerp(new mt(t.c),e()*.7).multiplyScalar(.7+e()*.6))}),m.castShadow=!0,m.frustumCulled=!1,this.col.add(m)},"add"),o=h((d={})=>new ke({roughness:.9,side:Fe,...d}),"mat"),l=new ei(1,1,4,1,!0).translate(0,.5,0),c=[],u=2.35;if(t.col==="fur"||t.col==="ermine"){for(let d=0;d<900;d++){let f=(e()*2-1)*u,p=e(),m=r(f,p),M=B(Math.sin(f)+(e()-.5)*.7,.15-.9*p+(e()-.5)*.6,-Math.cos(f)+(e()-.5)*.7);c.push([m,M,.045+.045*e(),.006+.004*e()])}if(t.col==="ermine"){let d=t.a,f=t.c;t={...t,a:"#cfc6b2",c:"#f1ead8"},a(l,o(),c);let p=[];for(let m=0;m<46;m++){let M=(e()*2-1)*u,x=.2+.7*e();p.push([r(M,x).add(B(Math.sin(M)*.03,0,-Math.cos(M)*.03)),B(Math.sin(M)*.4,-1,-Math.cos(M)*.4),.045,.008])}t={...t,a:"#0c0a09",c:"#0c0a09"},a(l,o(),p)}else a(l,o(),c)}if(t.col==="feather"){let d=new ei(1,1,2,1,!0).scale(1,1,.25).translate(0,.5,0);for(let f=0;f<150;f++){let p=Math.floor(f/30)/5,m=((f%30+.5*(p*5%2))/29*2-1)*u;c.push([r(m,p*.9),B(Math.sin(m)*.8,-.1-.9*p+(e()-.5)*.15,-Math.cos(m)*.8),.1+.03*e(),.022])}a(d,o({roughness:.6}),c)}if(t.col==="scale"){let d=new ei(1,1,4,1).scale(1,1,.3).translate(0,.5,0);for(let f=0;f<132;f++){let p=Math.floor(f/33)/4,m=((f%33+.5*(p*4%2))/32*2-1)*u;c.push([r(m,p),B(Math.sin(m)*.6,-.9,-Math.cos(m)*.6),.062,.018])}a(d,o({roughness:.4,metalness:.5}),c)}if(t.col==="spikes"){for(let d=0;d<15;d++){let f=(d/14*2-1)*2;c.push([r(f,.15),B(Math.sin(f)*.45,1,-Math.cos(f)*.45),.11+.07*Math.cos(f*.5),.011])}a(new ei(1,1,6).translate(0,.5,0),o({metalness:.9,roughness:.4}),c)}if(t.col==="mantle"||t.col==="hood"||t.col==="spikes"||t.col==="fur"||t.col==="ermine"||t.col==="feather"||t.col==="scale"){let d=[],f=[];for(let g=0;g<=5;g++)for(let b=0;b<=28;b++){let S=(b/28*2-1)*u,T=r(S,g/5).sub(n);if(T.x+=Math.sin(S)*.004,T.y+=.006*Math.sin(b*1.9)*(g/5),d.push(T.x,T.y,T.z),b<28&&g<5){let y=g*29+b;f.push(y,y+28+1,y+1,y+1,y+28+1,y+28+2)}}let M=new fe;M.setAttribute("position",new Kt(d,3)),M.setIndex(f),M.computeVertexNormals();let x=new Xt(M,o({color:t.col==="mantle"&&!t.g?t.c:t.a,roughness:.9}));t.col==="mantle"&&x.material.color.multiplyScalar(.7),x.castShadow=!0,this.col.add(x)}if(t.col==="hood"){let d=new Ji(.135,18,10,Math.PI*.95,Math.PI*1.1,.5,1.5).scale(1.05,.75,.9),f=new Xt(d,o({color:t.a}));f.position.copy(B(0,1.565,-.115).sub(n)),f.rotation.x=.5,f.castShadow=!0,this.col.add(f)}}show(t){this.mesh.visible=t,this.col.visible=t}};var xh=[{k:"ember",a:"#ff6a1c",b:"#ffd27a",d:"#5a1204"},{k:"frost",a:"#58c8ff",b:"#e6fbff",d:"#0c3a5a"},{k:"storm",a:"#7f9cff",b:"#f2f6ff",d:"#1a1c5a"},{k:"dawn",a:"#ffcf6a",b:"#fffbe8",d:"#5a3a0c"},{k:"blood",a:"#ff1f3a",b:"#ff9a9a",d:"#3a0208"},{k:"void",a:"#a050ff",b:"#f0d8ff",d:"#14032a"}],Ty=[["Coal Band","Rime Loop","Copper Coil","Votive Ring","Leech Ring","Hollow Band"],["Cinder Signet","Icicle Signet","Thunder Signet","Pilgrim Signet","Thorn Signet","Whisper Signet"],["Ring of Pyres","Ring of Winter Graves","Ring of the Gale","Ring of Pillars","Ring of Impalers","Ring of Open Graves"],["Wrath of Karth","Breath of the Marsh","Crown of Storms","Choir of Ode","The Red Rain","The Starless Eye"],["Sunfall","The Last Winter","Heaven's Verdict","Daybreak","Heart of the Tyrant","The Unmaking"]],wy=[["Hurls a fireball","Looses an ice shard","Throws a lightning bolt","Sends a mote of light","Fires a blood dart","Casts a shadow orb"],["Five homing embers","Five seeking icicles","Five chained bolts","Five rays of light","Five barbed thorns","Five hungry shades"],["Fire erupts along the ground","Ice spikes race to the target","Lightning walks forward","Pillars of light rise in a line","Blood spears burst upward","Rifts tear open in a line"],["A rain of fire","A hailstorm of ice spears","A thunderstorm","A hail of holy lances","A downpour of blood blades","A swarm of falling stars"],["A falling sun crushes the field","A glacier erupts and shatters","A pillar of endless lightning","A sunrise burns everything away","A blood moon detonates","A black hole devours the target"]],Es=[];for(let i=0;i<5;i++)for(let t=0;t<6;t++)Es.push({n:Ty[i][t],d:wy[i][t],t:i,e:t,time:[.7,1.1,1.6,2.2,3][i]});var rt=Math.random,Pi=h(i=>({blending:Sn,transparent:!0,depthWrite:!1,...i}),"add"),pf="float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}";function _0(i,t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.translate(256,256),n.strokeStyle=n.fillStyle="#fff";let s=t*77+13,r=h(()=>(s=s*16807%2147483647)/2147483647,"r"),a=h((c,u)=>{n.lineWidth=u,n.beginPath(),n.arc(0,0,c,0,7),n.stroke()},"ci");a(244,5),a(212,2),a(120,3);let o=[3,4,5,6,8][i],l=o>4?2:1;for(let c of o===6?[0,1]:[0]){n.lineWidth=4,n.beginPath();for(let u=0;u<=o;u++){let d=(u*l+c)/o*6.283-1.57;n[u?"lineTo":"moveTo"](Math.cos(d)*212,Math.sin(d)*212)}n.stroke()}for(let c=0;c<o*4;c++){n.save(),n.rotate(c/(o*4)*6.283),n.translate(0,-228),n.lineWidth=3,n.beginPath();for(let u=0;u<3;u++)n.moveTo((r()-.5)*18,(r()-.5)*20),n.lineTo((r()-.5)*18,(r()-.5)*20);n.stroke(),n.restore()}for(let c=0;c<o;c++){let u=c/o*6.283-1.57;n.beginPath(),n.arc(Math.cos(u)*166,Math.sin(u)*166,18,0,7),n.lineWidth=3,n.stroke()}return new xn(e)}h(_0,"sigil");var gh=class{static{h(this,"Magic")}constructor(t,e){this.s=t,this.sfx=e,this.live=[];let n=this.n=900;this.P=[...Array(n)].map(()=>({l:0,p:B(),v:B()})),this.i=0;let s=this.g=new fe;for(let[r,a]of[["position",3],["color",3],["size",1]])s.setAttribute(r,new se(new Float32Array(n*a),a).setUsage(Po));this.pts=new Js(s,new Ne(Pi({uniforms:{m:{value:mi},h:{value:600}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*h/max(.1,-p.z);}",fragmentShader:"uniform sampler2D m;varying vec3 c;void main(){gl_FragColor=vec4(c*pow(texture2D(m,gl_PointCoord).r,1.5),1.);}"}))),this.pts.frustumCulled=!1,t.add(this.pts),this.light=new js("#fff",0,9,1.6),t.add(this.light),this.shake=0,this.flash=0,this.lv=0,this.z=1,this.b=1}puff(t,e,n,s,r,a=0,o=0){let l=this.P[this.i=(this.i+1)%this.n];return l.p.copy(t),l.v.copy(e),l.l=l.m=r,l.s=s*this.z,l.g=a,l.k=o,l.c=n,l.to=null,l}burst(t,e,n,s,r=.12,a=.7,o=2,l=.2){for(let c=0;c<e;c++)this.puff(t,B(rt()-.5,rt()-.5+l,rt()-.5).normalize().multiplyScalar(s*(.3+rt())),c%3?n.a:n.b,r*(.4+rt()),a*(.5+rt()*.7),o,1.5)}fx(t,e,n){let s={t:0,d:t,up:e,end:n,o:new tn};return this.s.add(s.o),this.live.push(s),s}orb(t,e){return new Xt(new Ji(1,28,18),new Ne({transparent:!0,depthWrite:!!e,blending:e?qi:Sn,uniforms:{a:{value:new mt(t.a)},b:{value:new mt(t.b)},t:{value:0},k:{value:1},dk:{value:e?1:0}},vertexShader:"varying vec3 n,p,w;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:pf+"varying vec3 n,p,w;uniform vec3 a,b;uniform float t,k,dk;void main(){float f=1.-abs(dot(normalize(n),w));if(!(f<2.))discard;float q=fb(p*3.2+vec3(0,-t*1.6,t*.5));vec3 c=mix(a,b,smoothstep(.45,.75,q)*1.0)*(1.2+q*2.2);if(dk>.5){float r=smoothstep(.45,1.,f);gl_FragColor=vec4(mix(vec3(0.),c*2.4,r*r),k);}else gl_FragColor=vec4(c*k*(1.1-f*.7),1.);}"}))}beam(t,e){return new Xt(new Zi(1,1,1,24,1,!0).translate(0,.5,0),new Ne(Pi({side:Fe,uniforms:{a:{value:new mt(t.a)},b:{value:new mt(t.b)},t:{value:0},k:{value:1}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:pf+"varying vec2 u;varying float f;uniform vec3 a,b;uniform float t,k;void main(){float q=fb(vec3(u.x*9.,u.y*5.-t*5.,t));float m=pow(max(f,1e-4),1.6)*(.5+q);if(!(m<50.))discard;gl_FragColor=vec4(mix(a,b,f*f)*m*k*1.5*(1.-smoothstep(.7,1.,u.y)),1.);}"})))}ring(t){return new Xt(new dn(2,2).rotateX(-Math.PI/2),new Ne(Pi({side:Fe,uniforms:{a:{value:new mt(t.a)},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 a;uniform float k;void main(){float r=length(u);float m=smoothstep(.55,.96,r)*(1.-smoothstep(.96,1.,r));gl_FragColor=vec4(a*m*k*2.4,1.);}"})))}shock(t,e,n,s=.7){let r=this.fx(s,(o,l)=>{a.scale.setScalar(.2+n*(1-(1-l)**2.4)),a.material.uniforms.k.value=(1-l)**1.5}),a=this.ring(e);r.o.add(a),a.position.copy(t).setY(.03)}bolt(t,e,n,s=.02,r=.18,a=.16){let o=this.fx(r,(l,c)=>{if(o.n!==Math.floor(l*28)){o.n=Math.floor(l*28),o.o.clear();for(let u=0;u<2;u++){let d=[];for(let m=0;m<=13;m++){let M=m/13,x=Math.sin(M*Math.PI)*a*t.distanceTo(e)*.28;d.push(t.clone().lerp(e,M).add(B((rt()-.5)*x*2,(rt()-.5)*x*2,(rt()-.5)*x*2)))}let p=new Qs(new xs(d,!1,"catmullrom",.02),26,s*(u?.5:1),4);o.o.add(new Xt(p,new fn(Pi({color:new mt(u?n.a:n.b).multiplyScalar(2.6)}))))}}o.o.children.forEach(u=>u.material.opacity=1-c*c)})}spike(t,e,n,s,r,a=0,o=1.2,l=.25){let c=new ei(s,n,r===4?7:5,5).translate(0,n/2,0),u=c.attributes.position;for(let p=0;p<u.count;p++){let m=u.getY(p)/n;u.setX(p,u.getX(p)*(1+(rt()-.5)*.3)+(r===4?Math.sin(m*2.2)*.16*n:0)),u.setZ(p,u.getZ(p)*(1+(rt()-.5)*.3))}c.computeVertexNormals();let d=new Xt(c,new ke({color:r===1?"#9fd8f0":r===4?"#4a0410":e.d,emissive:e.a,emissiveIntensity:r===1?.35:.6,roughness:.12,metalness:.1,flatShading:!0,transparent:!0})),f=this.fx(o+a,p=>{let m=p-a;if(d.visible=m>0,m>0){f.hit||(f.hit=1,this.burst(t.clone().setY(.1),7,e,2.2,.12,.5,4,.6));let M=Math.min(1,m/.1);d.scale.set(M,1-(1-M)**3,M),d.material.opacity=Math.min(1,(o-m)*4),d.material.emissiveIntensity=.35+1.6*Math.max(0,1-m*4)}});d.rotation.set((rt()-.5)*l*2,rt()*6,(rt()-.5)*l*2),d.position.copy(t).setY(-.05),d.castShadow=!0,f.o.add(d)}column(t,e,n,s,r,a=0,o=1){let l=this.beam(e),c=this.fx(o+a,u=>{let d=u-a;if(l.visible=d>0,d>0){c.hit||(c.hit=1,this.burst(t.clone().setY(.1),r===0?20:8,e,r===0?3.5:2,.2,.6,-1,1),this.shake=Math.max(this.shake,.12)),r===0&&rt()<.7&&this.puff(t.clone().add(B((rt()-.5)*s,rt()*.4,(rt()-.5)*s)),B((rt()-.5)*.6,2.5+rt()*3,(rt()-.5)*.6),rt()<.5?e.a:e.b,.35+rt()*.3,.5,-1,0);let f=Math.max(0,1-d/o),p=Math.min(1,d/.12);l.scale.set(s*(.5+.5*f),Math.max(.001,n*p),s*(.5+.5*f)),l.material.uniforms.k.value=f*f*1.6*this.b,l.material.uniforms.t.value=u}});l.position.copy(t).setY(0),c.o.add(l)}impact(t,e,n,s=1){if(this.burst(t,Math.round(34*s),e,4*s,.16*s,.7),this.shock(t,e,1.3*s),this.shake=Math.max(this.shake,.16*s),this.flashAt(t,e,26*s),this.sfx.boom(s,n),n===2)for(let r=0;r<4;r++)this.bolt(t,t.clone().add(B((rt()-.5)*1.8*s,(rt()-.3)*1.4*s,(rt()-.5)*1.8*s)),e,.012,.22);if(n===1)for(let r=0;r<5*s;r++)this.spike(t.clone().add(B((rt()-.5)*.7*s,0,(rt()-.5)*.7*s)),e,.35*s+rt()*.3*s,.07*s,1,0,.9,.5)}flashAt(t,e,n){n*=this.b,this.light.position.copy(t).add(B(0,.4,-.5)),this.light.color.set(e.a),this.lv=Math.max(this.lv,n)}proj(t,e,n,s,r,a,o,l=0,c){let u=s===1?new Xt(new ei(.32,3.4,6).rotateX(Math.PI/2),new ke({color:"#bfe8f8",emissive:n.a,emissiveIntensity:.9,roughness:.1,flatShading:!0})):s===4?new Xt(new ei(.34,3.6,5).rotateX(Math.PI/2),new ke({color:"#50040e",emissive:n.a,emissiveIntensity:1.1,roughness:.2,flatShading:!0})):this.orb(n,s===5),d=t.distanceTo(e)/a,f=t.clone(),p=this.fx(d+l,m=>{let M=(m-l)/d;if(u.visible=M>0,M<=0)return;let x=t.clone().lerp(e,M).add(o.clone().multiplyScalar(Math.sin(M*Math.PI)));u.position.copy(x),u.lookAt(x.clone().add(x.clone().sub(f))),f.copy(x),u.material.uniforms&&(u.material.uniforms.t.value=m*3);for(let g=0;g<2;g++)this.puff(x.clone().add(B((rt()-.5)*r,(rt()-.5)*r,(rt()-.5)*r)),B((rt()-.5)*.5,(rt()-.5)*.5+(s===0?.8:0),(rt()-.5)*.5),rt()<.6?n.a:n.b,r*2.2*(.4+rt()),.35+rt()*.3);this.flashAt(x,n,9)},()=>c(e));u.scale.setScalar(r),s===2&&(u.visible=!1),p.o.add(u)}begin(t){this.stopCharge();let e=xh[t.e];if(this.c={ring:t,c:e,k:0,o:this.orb(e,t.e===5),g:new ti(new Hn(Pi({map:mi,color:e.a})))},this.s.add(this.c.o,this.c.g),t.t>0){let n=this.c.s=new Xt(new dn(2,2).rotateX(-Math.PI/2),new fn(Pi({map:_0(t.t,t.e+1),color:new mt(e.a).multiplyScalar(1.5)})));n.position.y=.012,this.s.add(n)}if(t.t>2){let n=this.c.s2=new Xt(new dn(2,2),this.c.s.material.clone());this.s.add(n)}}stopCharge(){let t=this.c;if(t){for(let e of[t.o,t.g,t.s,t.s2])e&&e.removeFromParent();this.c=null}}charge(t,e,n,s){let r=this.c;if(!r)return;r.k=e;let a=r.ring.t,o=(.035+.055*a*.6)*(.25+e*.95);r.o.position.copy(n),r.o.scale.setScalar(o*(1+.06*Math.sin(this.T*30))),r.o.material.uniforms.t.value=this.T*2,r.g.position.copy(n),r.g.scale.setScalar(o*(7+e*3)),r.g.material.opacity=.5+.4*e,this.flashAt(n,r.c,(3+a*3)*e+1);let l=1+Math.round(e*(1+a*1.1));for(let c=0;c<l;c++){let u=B(rt()-.5,rt()-.5,rt()-.5).normalize().multiplyScalar(.35+rt()*(.4+a*.22)),d=this.puff(n.clone().add(u),B(),rt()<.65?r.c.a:r.c.b,.035+.03*rt()+.008*a,.45);d.to=n.clone(),d.sp=rt()<.5?1:-1}if(r.ring.e===2&&rt()<.12+e*.3&&this.bolt(n,n.clone().add(B(rt()-.5,rt()-.5,rt()-.5).multiplyScalar(.4+.3*a)),r.c,.006,.12),r.s){let c=(.55+.32*a)*Math.min(1,e*1.5);r.s.position.copy(s).setY(.012),r.s.scale.setScalar(Math.max(.01,c)),r.s.rotation.y=this.T*(.5+a*.15),r.s.material.opacity=e*.9}r.s2&&(r.s2.position.copy(n).add(B(0,0,.16)),r.s2.scale.setScalar(.05+.36*e),r.s2.rotation.z=-this.T*1.4,r.s2.material.opacity=e),a>1&&rt()<e*.7&&this.puff(s.clone().add(B((rt()-.5)*1.6,.02,(rt()-.5)*1.6)),B(0,.8+rt()*1.5*e,0),r.c.a,.05+.04*rt(),.9,-.5)}release(t,e){let n=this.c;if(!n)return;let{ring:s,c:r}=n,a=n.k,o=s.t,l=s.e;this.stopCharge(),this.burst(t,16+o*8,r,2+o*.5,.09,.5,0),this.sfx.cast(o,l);let c=e.clone().setY(1.15),u=.45+.55*a,d=h((f,p,m,M=B(),x=0,g=1)=>{if(l===2){let b=this.fx(x+.02,()=>{},()=>{this.bolt(f,p,r,.022*g,.28,.2),this.impact(p,r,l,g)})}else this.proj(f,p,r,l,m,7.5,M,x,b=>this.impact(b,r,l,g))},"go");if(o===0&&d(t,c,.1*u+.03,B(),0,.7+.3*a),o===1){let f=Math.max(2,Math.round(5*a));for(let p=0;p<f;p++){let m=(p/(f-1||1)-.5)*2;d(t,c.clone().add(B(m*.25,p%2*.3-.1,0)),.085,B(m*1.1,.7-Math.abs(m)*.4,0),p*.1,.55)}}if(o===2){let f=Math.round(4+6*a),p=t.clone().setY(0);for(let M=1;M<=f;M++){let x=p.clone().lerp(e,M/f).add(B((rt()-.5)*.35,0,0)),g=.6+.7*M/f;if(l===1||l===4)for(let b=0;b<3;b++)this.spike(x.clone().add(B((rt()-.5)*.4,0,(rt()-.5)*.3)),r,(.8+rt()*.7)*g,.11*g,l,M*.06+b*.02,1.3);else if(l===2){let b=this.fx(M*.07,()=>{},()=>{this.bolt(x.clone().setY(5.5),x,r,.028,.25,.1),this.impact(x.clone().setY(.1),r,2,.5)})}else if(l===5){let b=this.orb(r,1),S=this.fx(M*.06+.8,T=>{let y=T-M*.06;b.visible=y>0,y>0&&b.scale.setScalar(.42*g*Math.sin(Math.min(1,y/.8)*Math.PI)),b.material.uniforms.t.value=T*3,y>0&&rt()<.5&&this.puff(x.clone().setY(.4),B((rt()-.5)*2,1.5+rt()*2,(rt()-.5)*2),r.a,.14,.5)});b.position.copy(x).setY(.35),S.o.add(b)}else this.column(x,r,2.4*g+(l===3?3:0),.26*g,l,M*.06,l===3?1:.8)}let m=this.fx(f*.065,()=>{},()=>this.impact(c,r,l,1.2))}if(o===3){let f=Math.round(8+16*a),p=new Xt(new dn(5,5).rotateX(-Math.PI/2),new fn(Pi({map:_0(3,l+1),color:new mt(r.a).multiplyScalar(1.4)}))),m=this.fx(f*.11+1,(x,g)=>{p.rotation.y=x,p.material.opacity=Math.min(1,x*4)*Math.min(1,(1-g)*5)});p.position.copy(e).setY(.015),m.o.add(p);let M=p.clone();M.position.y=5.2,m.o.add(M);for(let x=0;x<f;x++){let g=rt()*6.28,b=Math.sqrt(rt())*1.7,S=e.clone().add(B(Math.cos(g)*b,0,Math.sin(g)*b)),T=S.clone().add(B(-.8,5.4,-1.2)),y=.25+x*.11;l===2?this.fx(y,()=>{},()=>{this.bolt(T,S,r,.035,.26,.12),this.impact(S.clone().setY(.1),r,2,.6)}):l===3?(this.column(S,r,6,.16,3,y,.7),this.fx(y,()=>{},()=>this.sfx.boom(.4,3))):this.proj(T,S.clone().setY(.1),r,l,l===0?.16:.13,11,B(),y,v=>{this.impact(v,r,l,.55),l===0&&this.column(v,r,1.3,.3,0,0,.5)})}}o===4&&this.ultimate(e,r,l,a)}ultimate(t,e,n,s){let r=.65+.35*s,a=t.clone().setY(6.5),o=t.clone().setY(.1),l=h(c=>this.fx(c,()=>{},()=>{this.flash=1,this.shake=.9*r;for(let u=0;u<3;u++)this.fx(u*.12,()=>{},()=>this.shock(o,e,3+u*1.6,1.1));this.burst(o.clone().setY(.6),190,e,10*r,.22,1.3,3,.3),this.flashAt(o.clone().setY(1.4),e,120),this.sfx.boom(2.4,n)}),"big");if(n===0||n===4){let c=this.orb(e),u=new ti(new Hn(Pi({map:mi,color:e.a}))),d=n===4?1.5:1.1;this.fx(d+.45,p=>{let m=Math.max(0,(p-d)/.45),M=n===4?3.6-.6*m:6.2-5.6*m*m,x=(n===4?Math.min(1,p/1.2)*.9*(1-.55*m)*(1+.08*Math.sin(p*18*(1+p))):.5+Math.min(1,p)*.65)*r;c.position.copy(t).setY(M),c.scale.setScalar(Math.max(.01,x)),c.material.uniforms.t.value=p*1.5,u.position.copy(c.position),u.scale.setScalar(x*6),this.flashAt(c.position,e,30+p*20),this.shake=Math.max(this.shake,.08+p*.06);for(let g=0;g<5;g++)if(n===4){let b=this.puff(t.clone().add(B((rt()-.5)*5,rt()*.5,(rt()-.5)*5)),B(),e.a,.16,.7);b.to=c.position.clone(),b.sp=1}else this.puff(c.position.clone().add(B((rt()-.5)*x*1.6,(rt()-.5)*x,(rt()-.5)*x*1.6)),B(rt()-.5,1.5+rt()*2,rt()-.5),rt()<.6?e.a:e.b,.4,.7,-1)}).o.add(c,u),l(d+.45);for(let p=0;p<16;p++){let m=p/16*6.28,M=o.clone().add(B(Math.cos(m)*(1+rt()),0,Math.sin(m)*(1+rt())));n===0?this.column(M,e,2.5+rt()*2,.35,0,d+.5+rt()*.35,1.1):this.spike(M,e,1.8+rt()*1.4,.16,4,d+.5+rt()*.2,1.7,.5)}}if(n===1){for(let c=0;c<46;c++){let u=rt()*6.28,d=Math.sqrt(rt())*2,f=(3.6-d*1.25)*(.7+.5*rt())*r;this.spike(o.clone().add(B(Math.cos(u)*d,0,Math.sin(u)*d)),e,f,.13+f*.07,1,.2+d*.32,2.3-d*.32,.16+d*.12)}for(let c=0;c<60;c++)this.fx(rt()*1.6,()=>{},()=>this.puff(o.clone().add(B((rt()-.5)*5,rt()*3.5,(rt()-.5)*5)),B(.8,-.3,.3),e.b,.07,1.4));l(2.45)}if(n===2){for(let d=0;d<26;d++)this.fx(.1+d*.085,()=>{},()=>{let f=rt()*6.28,p=d%3?rt()*1.9:0,m=o.clone().add(B(Math.cos(f)*p,0,Math.sin(f)*p));this.bolt(a.clone().add(B((rt()-.5)*1.4,0,(rt()-.5)*1.4)),m,e,.03+d*.0016,.24,.1),this.impact(m,e,2,.35),this.flash=Math.max(this.flash,.3)});let c=this.beam(e),u=this.fx(3.3,d=>{let f=Math.max(0,d-2.3);c.visible=f>0,c.scale.set(Math.max(.001,.75*r*(1-f)),8,Math.max(.001,.75*r*(1-f))),c.material.uniforms.t.value=d*2,c.material.uniforms.k.value=2.6*(1-f)*this.b});c.position.copy(o),u.o.add(c),l(2.35)}if(n===3){let c=this.beam(e),u=this.beam(e),d=new ti(new Hn(Pi({map:mi,color:e.b})));this.fx(3.4,p=>{let m=p<1.7?Math.min(1,p/1.2):1,M=p>2.3?Math.max(0,1-(p-2.3)/1.1):1,x=p<1.7?.1+.1*p:.28+1.1*Math.min(1,(p-1.7)/.18);for(let[g,b]of[[c,1],[u,.45]])g.position.copy(o),g.scale.set(Math.max(.001,x*b*r),8,Math.max(.001,x*b*r)),g.material.uniforms.t.value=p*(b>.9?1:1.7),g.material.uniforms.k.value=M*m*.75*this.b;d.position.copy(o).setY(1.3),d.scale.setScalar(Math.max(.001,(1+x*4)*m)),d.material.opacity=M*.8,rt()<.8&&this.puff(o.clone().add(B((rt()-.5)*2*x*2,rt()*.3,(rt()-.5)*2)),B(0,3+rt()*3,0),e.b,.1,1,-1),this.flashAt(o.clone().setY(1.5),e,(p<1.7?16:90)*M)}).o.add(c,u,d);for(let p=0;p<12;p++){let m=p/12*6.28;this.column(o.clone().add(B(Math.cos(m)*1.7,0,Math.sin(m)*1.7)),e,6,.14,3,.2+p*.11,2-p*.06)}l(1.75)}if(n===5){let c=this.orb(e,1),u=new Xt(new lo(1.25,2.7,64,1),new Ne(Pi({side:Fe,uniforms:{t:{value:0},k:{value:1},a:{value:new mt(e.a)},b:{value:new mt(e.b)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:pf+"varying vec2 p;uniform float t,k;uniform vec3 a,b;void main(){float r=length(p),g=atan(p.y,p.x);float q=fb(vec3(cos(g-t*5./r)*3.,sin(g-t*5./r)*3.,r*3.));gl_FragColor=vec4(mix(a,b,(1.-smoothstep(1.25,1.9,r)))*q*2.8*k*(1.-smoothstep(1.7,2.7,r))*smoothstep(1.2,1.35,r),1.);}"})));this.fx(3,f=>{let p=(f<2.4?.15+.62*Math.min(1,f/1.6):.77*Math.max(0,1-(f-2.4)/.18))*r;c.position.copy(t).setY(1.9),c.scale.setScalar(Math.max(.001,p)),c.material.uniforms.t.value=f,u.position.copy(c.position),u.scale.setScalar(Math.max(.001,p)),u.rotation.set(-1.15,.25,0),u.material.uniforms.t.value=f,this.shake=Math.max(this.shake,.1+f*.1);for(let m=0;m<7&&f<2.4;m++){let M=rt()*6.28,x=this.puff(c.position.clone().add(B(Math.cos(M)*(2+rt()*2),(rt()-.5)*2,Math.sin(M)*(2+rt()*2))),B(),rt()<.6?e.a:e.b,.1,.9);x.to=c.position.clone(),x.sp=2.5}this.flashAt(c.position,e,24)}).o.add(c,u),l(2.58)}}update(t){this.T=(this.T||0)+t,this.shake*=Math.exp(-t*3.4),this.flash*=Math.exp(-t*5),this.lv*=Math.exp(-t*7),this.light.intensity=this.lv;for(let a of[...this.live])a.t+=t,a.up(a.t,Math.min(1,a.t/a.d)),a.t>=a.d&&(a.end&&a.end(),a.o.traverse(o=>{o.geometry&&!o.isSprite&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.o.removeFromParent(),this.live.splice(this.live.indexOf(a),1));let e=this.g.attributes.position.array,n=this.g.attributes.color.array,s=this.g.attributes.size.array,r=this.cc||(this.cc={});this.P.forEach((a,o)=>{if(a.l>0){if(a.l-=t,a.to){let d=a.to.clone().sub(a.p),f=d.length(),p=1-Math.max(0,a.l/a.m);a.v.copy(d).multiplyScalar(5*p+1.5).add(B(-d.z,0,d.x).multiplyScalar(a.sp*2.2))}else a.v.y-=a.g*t,a.k&&a.v.multiplyScalar(Math.exp(-a.k*t));a.p.addScaledVector(a.v,t);let l=Math.max(0,a.l/a.m),c=r[a.c]||(r[a.c]=new mt(a.c));e[o*3]=a.p.x,e[o*3+1]=a.p.y,e[o*3+2]=a.p.z;let u=l*this.b;n[o*3]=c.r*u,n[o*3+1]=c.g*u,n[o*3+2]=c.b*u,s[o]=a.s*(.5+.5*l)}else s[o]=0});for(let a of["position","color","size"])this.g.attributes[a].needsUpdate=!0}};var rn,or,mf=!1,gf=null;var b0=!1,v0,lr={},y0={},M0={};fetch("d/snd.json").then(i=>i.json()).then(i=>{gf=i,rn&&S0()}).catch(()=>{});var Ay=h(()=>rn&&rn.state==="running"&&!mf,"on");async function S0(){let i=gf;if(i){gf=null;for(let t of Object.keys(i).sort((e,n)=>(e==="hall")-(n==="hall"))){lr[t]=[];for(let e of i[t])try{let n=Uint8Array.from(atob(e),o=>o.charCodeAt(0)).buffer,s=await new Promise((o,l)=>{let c=rn.decodeAudioData(n,o,l);c&&c.catch(l)}),r=s.getChannelData(0),a=0;for(;a<r.length&&Math.abs(r[a])<.03;)a++;lr[t].push({a:s,o:Math.max(0,a/s.sampleRate-.001)})}catch{}}T0()}}h(S0,"decode");function T0(){if(!b0||v0||!lr.hall?.[0])return;let i=lr.hall[0].a,t=rn.createBufferSource(),e=rn.createGain();t.buffer=i,t.loop=!0,t.loopStart=.1,t.loopEnd=Math.min(9.1,i.duration-.01),e.gain.value=0,e.gain.setTargetAtTime(.3,rn.currentTime,1.2),t.connect(e),e.connect(or),t.start(),v0=t}h(T0,"wind");var Ii={start(){if(!rn)try{rn=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),or=rn.createGain(),or.gain.value=mf?0:.85;let i=rn.createDynamicsCompressor();i.threshold.value=-15,i.ratio.value=7,i.attack.value=.002,i.release.value=.14,i.knee.value=6;let t=rn.createGain();t.gain.value=1.25,or.connect(i),i.connect(t),t.connect(rn.destination),S0()}catch{return}rn.state!=="running"&&rn.resume().catch(()=>{})},mute(i){mf=i,or&&(or.gain.value=i?0:.85)},get n(){return Object.keys(lr).length}};for(let i of["pointerup","click","touchend"])addEventListener(i,()=>Ii.start(),{passive:!0});var xf=[];function _e(i,t=1,e=1,n=0,s=.05){if(navigator.webdriver&&xf.push(i),!Ay()||!lr[i]?.length)return;let r=rn.currentTime;if(r-(M0[i]||0)<.035&&!n)return;M0[i]=r;let a=lr[i],o=Math.random()*a.length|0;o===y0[i]&&a.length>1&&(o=(o+1)%a.length),y0[i]=o;let l=rn.createBufferSource(),c=rn.createGain();l.buffer=a[o].a,l.playbackRate.value=e*(1-s+Math.random()*2*s),c.gain.value=t*(.92+Math.random()*.16),l.connect(c),c.connect(or),l.start(r+n,a[o].o)}h(_e,"play");var kt={play:_e,drone(){b0=!0,rn&&T0()},whoosh(i=1){_e("cut",.5,i)},heavy(){_e("heavy",.85)},wind(i){i?_e("growl",.95):Math.random()<.35&&_e("effort",.35,.92)},glint(){_e("glint",.5,1,0,.02)},clash(i){_e(i?"perfect":"clash",i?1:.9),_e("armor",.25,1,.05)},guard(){_e("guard",1),_e("armor",.3,.9,.06)},block(){_e("block",1),_e("armor",.35,1,.07)},flesh(i){_e(i?"hitbig":"hit",i?1:.95)},grunt(i=.6){_e("grunt",i)},effort(i=.5){_e("effort",i)},hurt(){_e("hurt",1),_e("armor",.4,.85,.1)},brk(){_e("break",1),_e("grunt",.8,.85,.15)},roar(){_e("roar",1)},slam(){_e("slam",1)},boom(){_e("boom",1)},stab(){_e("stab",1),_e("dying",.8,1,.2)},fall(){_e("fall",1)},die(){_e("fall",1,.95,.25),_e("drum",.9,.8)},magic(){_e("magic",.75)},combo(){_e("drum",.75,1.1)},heart(){_e("drum",.3,1.5),_e("drum",.22,1.35,.2)},step(i=.35){_e("step",i)},armor(i=.3){_e("armor",i)},drum(){_e("drum",.9)}};var Fo=h(()=>new un,"Q"),ra=Math.PI/180,_f=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),Ey=new Jt,Cy=B(),w0=B();function aa(i,t,e=Fo()){let n=i.clone().normalize(),s=Cy.copy(t).addScaledVector(n,-n.dot(t)).normalize().clone();return e.setFromRotationMatrix(Ey.makeBasis(n,s,w0.crossVectors(n,s)))}h(aa,"frame");var yf={root:[3,[0,-.095,0]],pel:[3,[0,-24,0]],spi:[3,[4,-6,0]],che:[3,[3,-10,0]],nec:[3,[0,16,0]],hea:[3,[3,18,0]],lc:[3,[0,0,4]],rc:[3,[0,0,-6]],lf:[3,[.16,.077,.26]],lfp:[3,[.25,0,1]],lt:[3,[0,2,0]],rf:[3,[-.22,.085,-.24]],rfp:[3,[-.7,0,.8]],rt:[3,[0,-52,0]],rh:[3,[-.5,1.27,.1]],rp:[3,[-.8,-.6,-.4]],d:[3,[-.36,.58,.73]],ed:[3,[0,0,0]],lh:[3,[.1,1.27,.45]],lp:[3,[.8,-.6,0]],n:[3,[.18,.1,1]],open:[1,[0]],two:[1,[0]],tw:[1,[0]]},A0=Object.keys(yf),vf=0,an={};for(let i of A0)an[i]=vf,vf+=yf[i][0];var Cn=vf,vh=h((i,t)=>{let e=new Float32Array(Cn);if(t)e.set(t);else for(let n of A0)e.set(yf[n][1],an[n]);for(let n in i){if(an[n]===void 0)throw Error("channel "+n);e.set(typeof i[n]=="number"?[i[n]]:i[n],an[n])}return e},"pack");function Mf(i,t,e={}){let n=t,s=i.map(([a,o,l])=>(n=vh(o,e.abs?t:n),{t:a,p:n,s:l})),r=s.length;return s.forEach((a,o)=>{if(a.m=new Float32Array(Cn),a.s||o===0||o===r-1)return;let l=s[o-1],c=s[o+1],u=a.t-l.t,d=c.t-a.t;for(let f=0;f<Cn;f++){let p=(a.p[f]-l.p[f])/u,m=(c.p[f]-a.p[f])/d;a.m[f]=p*m<=0?0:(p*d+m*u)/(u+d)}}),{K:s,len:s[r-1].t,...e}}h(Mf,"clip");function yh(i,t,e){let n=i.K;if(t<=n[0].t)return e.set(n[0].p),e;if(t>=i.len)return e.set(n[n.length-1].p),e;let s=0;for(;n[s+1].t<t;)s++;let r=n[s],a=n[s+1],o=a.t-r.t,l=(t-r.t)/o,c=l*l,u=c*l,d=2*u-3*c+1,f=(u-2*c+l)*o,p=-2*u+3*c,m=(u-c)*o;for(let M=0;M<Cn;M++)e[M]=d*r.p[M]+f*r.m[M]+p*a.p[M]+m*a.m[M];return e}h(yh,"sample");var _h=class{static{h(this,"Body")}constructor(t,e=1){this.s=e,this.root=new tn,this.g=new tn,this.root.add(this.g),this.root.scale.setScalar(e);let n=this.b={},s=this.l=t.bones.map(([o,l,c])=>{let u=new Gr;return u.name=o,u.userData.rest=B(...c),n[o]=u,u});t.bones.forEach(([o,l,c],u)=>{(l<0?this.g:s[l]).add(s[u]),s[u].position.copy(s[u].userData.rest),l>=0&&s[u].position.sub(s[l].userData.rest)}),this.root.updateMatrixWorld(!0),this.skel=new Xa(s,s.map(o=>new Jt().makeTranslation(...o.userData.rest.clone().negate().toArray())));let r=h(o=>n[o].userData.rest,"H");this.H=r,this.hand=t.hand,this.W={},this.O={};for(let o of s)this.W[o.name]=Fo(),this.O[o.name]=B();this.par={},t.bones.forEach(([o,l])=>this.par[o]=l<0?null:t.bones[l][0]);let a=this.L={};for(let o of["l","r"])for(let[l,c,u,d,f]of[["arm","ua","fa","ha",B(0,0,1)],["leg","th","sh","ft",B(0,0,-1)]]){let p=r(o+c),m=r(o+u),M=r(o+d),x=m.clone().sub(p),g=M.clone().sub(m),b=B().crossVectors(x,f).normalize();a[o+l]={a:o+c,b:o+u,c:o+d,l1:x.length(),l2:g.length(),iu:aa(x,b).invert(),il:aa(g,b).invert(),df:g.normalize()}}for(let o of["l","r"]){let l=t.hand[o],c=B(...l.a),u=B(...l.fd),d=a[o+"arm"].df,f=B(...l.palm).negate();l.ax=c,l.ih=aa(c,u).invert(),l.ctr=B(...l.c).sub(r(o+"ha")),l.dor=f.addScaledVector(d,-f.dot(d)).normalize(),l.perp=B().crossVectors(d,B(.2,.9,.3)).normalize();for(let p of["grip","open"])l[p]=Object.fromEntries(Object.entries(l[p]).map(([m,M])=>[m,new un(...M)]))}this.ang={l:0,r:0},this.sword=new tn,this.sword.position.set(...t.sword[0]),this.sword.quaternion.set(...t.sword[1]),n.rha.add(this.sword),this.shield=new tn,n.lfa.add(this.shield),this.add=[B(),B(),B()],this.av=[B(),B(),B()]}knock(t,e,n,s=1){this.av[0].add(B(t,e,n).multiplyScalar(.35*s)),this.av[1].add(B(t,e,n).multiplyScalar(s)),this.av[2].add(B(t,e,n).multiplyScalar(1.5*s))}springs(t){let e=[190,150,120],n=[17,14,11];for(let s=0;s<3;s++){let r=this.add[s],a=this.av[s];for(let o=0;o<2;o++)a.addScaledVector(r,-e[s]*t/2).multiplyScalar(Math.exp(-n[s]*t/2)),r.addScaledVector(a,t/2)}}solve(t){let e=h(S=>B(t[an[S]],t[an[S]+1],t[an[S]+2]),"g"),{W:n,O:s,H:r,L:a}=this,o=h((S,T)=>{let y=T===void 0?null:this.add[T],v=t[an[S]]+(y?y.x:0),A=t[an[S]+1]+(y?y.y:0),_=t[an[S]+2]+(y?y.z:0);return Fo().setFromEuler(new Gn(v*ra,A*ra,_*ra,"YXZ"))},"eu"),l=e("root");s.pelvis.copy(r("pelvis")).add(l),n.pelvis.copy(o("pel",0));let c=h((S,T)=>{let y=this.par[S];n[S].copy(n[y]).multiply(T),s[S].copy(r(S)).sub(r(y)).applyQuaternion(n[y]).add(s[y])},"ch");c("spine",o("spi")),c("chest",o("che",1)),c("neck",o("nec")),c("head",o("hea",2)),c("lclav",o("lc")),c("rclav",o("rc"));let u=h(S=>{let T=this.par[S];s[S].copy(r(S)).sub(r(T)).applyQuaternion(n[T]).add(s[T])},"pl0");for(let S of"lr")u(S+"ua"),u(S+"th");let d=h((S,T,y)=>{let v=a[S],A=s[v.a],_=T.clone().sub(A),E=v.l1+v.l2,I=_f(_.length(),.12,E*.992);_.normalize();let L=_f((v.l1*v.l1+I*I-v.l2*v.l2)/(2*v.l1*I),-1,1),N=y.clone().addScaledVector(_,-y.dot(_)).normalize(),W=A.clone().addScaledVector(_,L*v.l1).addScaledVector(N,Math.sqrt(1-L*L)*v.l1),H=A.clone().addScaledVector(_,I),F=W.clone().sub(A).normalize(),V=H.clone().sub(W).normalize(),X=B().crossVectors(F,V);return X.lengthSq()<1e-7&&X.crossVectors(N,F).negate(),X.normalize(),n[v.a].copy(aa(F,X)).multiply(v.iu),n[v.b].copy(aa(V,X)).multiply(v.il),s[v.b].copy(W),s[v.c].copy(H),V},"limb"),f=B(0,-.095,0),p=l.clone().sub(f);p.y*=.85;for(let S of["l","r"])d(S+"leg",e(S+"f"),e(S+"fp")),n[S+"ft"].copy(Fo().setFromEuler(new Gn(t[an[S+"t"]]*ra,t[an[S+"t"]+1]*ra,t[an[S+"t"]+2]*ra,"YXZ")));let m=h((S,T,y,v,A)=>{let _=this.hand[S],E=v.clone().normalize(),I=d(S+"arm",T,y),L;for(let N=0;N<2;N++){let H=E.dot(I);if(Math.abs(H)>.9){let F=E.clone().addScaledVector(I,-H).normalize();E.copy(I).multiplyScalar(Math.sign(H)*.9).addScaledVector(F,Math.sqrt(1-.9*.9))}if(L=aa(E,I.clone().add(A)).multiply(_.ih),N===0){let F=_.ctr.clone().applyQuaternion(L);I=d(S+"arm",T.clone().sub(F),y)}}return this.roll(S,I,_.perp.clone().applyQuaternion(n[S+"fa"]),_.perp.clone().applyQuaternion(L),.72),n[S+"ha"].copy(L),E},"held"),M=m("r",e("rh").add(p),e("rp"),e("d"),e("ed").multiplyScalar(1.6));if(this.D=M,t[an.two]>.5){let S=this.hand.r,T=s.rha.clone().add(S.ctr.clone().applyQuaternion(n.rha));m("l",T.addScaledVector(M,-.15),e("lp"),M,B())}else{let S=this.hand.l,T=d("larm",e("lh").add(p),e("lp"));this.roll("l",T,S.dor.clone().applyQuaternion(n.lfa),e("n"),1),n.lha.copy(n.lfa)}let g=this.b,b=h(S=>{let T=this.par[S];g[S].quaternion.copy(T?n[T].clone().invert().multiply(n[S]):n[S])},"loc");for(let S of["pelvis","spine","chest","neck","head"])b(S);for(let S of"lr"){for(let A of["clav","ua","fa","ha","th","sh","ft"])b(S+A);let T=h((A,_,E)=>g[S+A].quaternion.identity().slerp(g[S+_].quaternion,E),"hf");T("pd","ua",.52),T("el","fa",.5),T("kn","sh",.5),T("ts","th",.62);let y=this.hand[S],v=S==="l"?_f(t[an.open],0,1):0;for(let A in y.grip)g[A].quaternion.copy(y.grip[A]),v&&g[A].quaternion.slerp(y.open[A],v)}g.pelvis.position.copy(s.pelvis)}roll(t,e,n,s,r){n.addScaledVector(e,-n.dot(e)).normalize(),s=s.clone().addScaledVector(e,-s.dot(e)).normalize();let a=Math.atan2(w0.crossVectors(n,s).dot(e),n.dot(s));for(;a-this.ang[t]>Math.PI;)a-=2*Math.PI;for(;a-this.ang[t]<-Math.PI;)a+=2*Math.PI;Math.abs(a)>4.2&&(a-=Math.sign(a)*2*Math.PI),this.ang[t]=a,this.W[t+"fa"].premultiply(Fo().setFromAxisAngle(e,a*r))}mountShield(t,e=B(-.15,1,0)){let n=this.hand.l,s=this.L.larm,r=s.df,a=n.dor,o=s.l2,l=t.R,c=t.d,u=l<.24,d=n.ctr.clone().addScaledVector(r,o),f=u?d.dot(r):o*.8,p=Math.min(.95,(f-.06)/l),m=.074-(u?c-.012:c*(1-p*p)*.9),M=r.clone().multiplyScalar(f).addScaledVector(a,d.dot(a)*0+m),x=B().crossVectors(a,r);M.addScaledVector(x,d.dot(x)*.5);let g=(this.upL||B().crossVectors(r,a).multiplyScalar(-1)).clone();g.addScaledVector(a,-g.dot(a)).normalize(),this.shield.position.copy(M),this.shield.quaternion.setFromRotationMatrix(new Jt().makeBasis(B().crossVectors(g,a),g,a)),this.arme&&this.arme.removeFromParent();let b=this.arme=new tn,S=new ke({color:"#2e1c12",roughness:.8}),T=new ke({color:"#6b675f",roughness:.45,metalness:.9}),y=h((_,E,I,L)=>{let N=new Qs(new xs(_),24,E,7),W=new Xt(N,I);b.add(W)},"tb"),v=n.ax.clone(),A=h(_=>{let E=_.clone().sub(M),I=E.dot(a),L=Math.hypot(E.dot(g),E.dot(B().crossVectors(g,a)))/l;return c*(1-Math.min(1,L*L))+.004-I},"back");for(let _ of[-1,1]){let E=d.clone().addScaledVector(v,_*.066),I=E.clone().addScaledVector(a,Math.max(.02,A(E)));y([E.clone().addScaledVector(v,-_*.02),E,E.clone().lerp(I,.5).addScaledVector(v,_*.012),I.clone().addScaledVector(v,_*.014)],.0062,T)}if(y([d.clone().addScaledVector(v,-.066),d,d.clone().addScaledVector(v,.066)],.0165,S),!u)for(let _ of[.36]){let E=r.clone().multiplyScalar(o*_),I=[];for(let L=0;L<=14;L++){let N=L/14*Math.PI,W=Math.cos(N),H=-Math.sin(N),F=E.clone().addScaledVector(x,W*.069).addScaledVector(a,H*.069);I.push(F)}for(let L of[0,14]){let N=I[L].clone();N.addScaledVector(a,Math.max(.015,A(N))),L?I.push(N):I.unshift(N)}for(let L of[-.012,0,.012])y(I.map(N=>N.clone().addScaledVector(r,L)),.0068,S)}this.b.lfa.add(b),b.traverse(_=>{_.isMesh&&(_.castShadow=!0)})}};function E0(i,t=1.12){let e=i.attributes.position;for(let n=0;n<e.count;n++)if(e.getY(n)<.064){let s=e.getY(n),r=1+(t-1)*Math.min(1,(.064-s)/.02);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r)}return e.needsUpdate=!0,i}h(E0,"fatGrip");var Ry=vh({}),Li={lh:[.34,1.24,.24],n:[.75,.1,.65]},Qe=h((i,t)=>Mf(i,Ry,t),"P"),z=1,oa={stand:Qe([[0,{root:[0,-.012,0],pel:[0,-4,0],spi:[0,0,0],che:[-2,-6,0],nec:[0,4,0],hea:[2,8,0],lf:[.15,.077,.07],rf:[-.17,.085,-.06],rt:[0,-26,0],lt:[0,12,0],rfp:[-.35,0,1],rh:[-.42,.93,.14],d:[-.26,-.6,.76],rp:[-.7,-.3,-.8],lh:[.44,.98,.12],n:[1,.08,.3],lp:[.8,-.2,-.8]},z],[1.9,{root:[.004,-.018,0],che:[0,-6,0]},z],[3.8,{root:[0,-.012,0],che:[-2,-6,0]},z]],{loop:1}),guard:Qe([[0,{},z],[1.5,{root:[.008,-.104,.004],rh:[-.505,1.258,.105],lh:[.105,1.262,.452],che:[4,-9,0]},z],[3,{},z]].map(([i,t,e])=>[i,{...i===1.5?{}:{root:[0,-.095,0],rh:[-.5,1.27,.1],lh:[.1,1.27,.45],che:[3,-10,0]},...t},e]),{loop:1}),L:Qe([[0,{}],[.11,{che:[2,-38,4],pel:[0,-34,0],rh:[-.5,1.44,-.1],d:[-.5,.62,-.6],...Li,root:[-.02,-.1,-.04]},z],[.185,{che:[5,-8,0],rh:[-.5,1.38,.22],d:[-.93,.22,.3],ed:[0,0,1],root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[7,14,-2],pel:[0,-8,0],rh:[-.14,1.3,.53],d:[-.15,.05,.99],ed:[1,0,0],root:[.02,-.14,.2],lf:[.17,.077,.47],nec:[0,8,0],hea:[3,-2,0]}],[.29,{che:[7,30,-4],pel:[0,0,0],rh:[.22,1.2,.42],d:[.9,-.16,.4],ed:[.4,0,-.9],hea:[3,-14,0]}],[.38,{che:[6,36,-4],rh:[.32,1.14,.24],d:[.8,-.3,-.52]},z],[.66,{},z]].map((i,t)=>t===6?[i[0],Fn(),z]:i),{hit:.235}),R:Qe([[0,{}],[.11,{che:[4,30,-4],pel:[0,-4,0],nec:[0,4,0],hea:[3,-12,0],rh:[.26,1.4,.26],d:[.62,.52,-.58],...Li,rp:[-.5,-.5,.5],root:[.02,-.1,-.02]},z],[.185,{che:[5,12,0],rh:[.14,1.36,.44],d:[.93,.2,.3],ed:[-.2,0,1],root:[0,-.12,.1],lf:[.17,.12,.38]}],[.235,{che:[6,-14,3],pel:[0,-20,0],nec:[0,12,0],hea:[3,10,0],rh:[-.16,1.3,.54],d:[.1,.05,.99],ed:[-1,0,0],root:[-.02,-.14,.2],lf:[.17,.077,.47]}],[.29,{che:[5,-34,5],pel:[0,-30,0],hea:[3,26,0],rh:[-.5,1.24,.32],d:[-.92,-.1,.36],ed:[-.4,0,-.9]}],[.38,{che:[4,-42,6],rh:[-.6,1.2,.08],d:[-.78,-.22,-.58],rp:[-.7,-.8,-.3]},z],[.66,Fn(),z]],{hit:.235}),D:Qe([[0,{}],[.13,{che:[-12,-22,0],pel:[0,-26,0],hea:[8,16,0],rc:[0,0,-22],rh:[-.24,1.82,0],d:[.12,.42,-.9],rp:[-1,.1,.4],...Li,root:[0,-.07,-.05]},z],[.2,{che:[2,-8,0],rh:[-.2,1.82,.28],d:[.06,.96,.28],ed:[0,0,1],root:[0,-.11,.1],lf:[.17,.13,.38]}],[.25,{che:[14,4,0],pel:[4,-12,0],rc:[0,0,-8],rh:[-.12,1.42,.56],d:[.03,.22,.97],ed:[0,-1,.2],root:[0,-.17,.21],lf:[.17,.077,.48]}],[.3,{che:[22,12,0],rh:[-.02,1.06,.48],d:[.05,-.55,.83],ed:[0,-.8,-.5]}],[.39,{che:[24,16,0],rh:[.06,.96,.36],d:[.14,-.82,.55],root:[0,-.21,.2]},z],[.7,Fn(),z]],{hit:.25}),U:Qe([[0,{}],[.12,{che:[14,-34,8],pel:[2,-32,0],hea:[-4,22,0],rh:[-.42,1.02,-.06],d:[-.4,-.74,-.54],...Li,root:[-.03,-.2,-.02]},z],[.185,{che:[10,-16,4],rh:[-.34,1.02,.28],d:[-.28,-.7,.66],ed:[0,.2,1],root:[0,-.18,.1],lf:[.17,.12,.38]}],[.235,{che:[-2,4,0],pel:[0,-12,0],rh:[-.14,1.3,.55],d:[-.05,.1,.99],ed:[0,1,0],root:[0,-.11,.19],lf:[.17,.077,.47]}],[.29,{che:[-12,16,-4],rc:[0,0,-18],rh:[-.02,1.64,.44],d:[.14,.86,.48],ed:[0,.5,-.9],root:[0,-.07,.2]}],[.38,{che:[-15,20,-4],rh:[.02,1.76,.26],d:[.24,.93,-.26],rp:[-1,-.2,.3]},z],[.68,Fn(),z]],{hit:.235}),pL:Qe([[0,{}],[.07,{che:[3,14,0],rh:[-.02,1.42,.46],d:[.42,.86,.28],ed:[1,0,.3],...Li,root:[.03,-.12,.04]},z],[.2,{rh:[.04,1.42,.44],root:[.04,-.12,0]},z],[.46,Fn(),z]],{hit:.07}),pR:Qe([[0,{}],[.07,{che:[3,-30,0],rh:[-.42,1.42,.42],d:[-.34,.88,.3],ed:[-1,0,.3],...Li,root:[-.03,-.12,.04]},z],[.2,{rh:[-.46,1.41,.38],root:[-.04,-.12,0]},z],[.46,Fn(),z]],{hit:.07}),pU:Qe([[0,{}],[.07,{che:[-8,-8,0],rc:[0,0,-16],rh:[-.32,1.74,.34],d:[.94,.2,.26],ed:[0,1,.2],rp:[-1,-.4,.1],...Li,root:[0,-.16,.02]},z],[.2,{rh:[-.3,1.64,.32],root:[0,-.21,-.01]},z],[.46,Fn(),z]],{hit:.07}),pD:Qe([[0,{}],[.07,{che:[12,-12,0],rh:[-.36,1.16,.44],d:[.74,-.62,.28],ed:[0,-1,.2],...Li,root:[0,-.17,.04]},z],[.2,{rh:[-.34,1.22,.4],root:[0,-.15,0]},z],[.46,Fn(),z]],{hit:.07}),bounce:Qe([[0,{}],[.06,{che:[-8,-30,4],hea:[-4,24,0],root:[0,-.08,-.14],rh:[-.58,1.4,-.04],d:[-.66,.74,-.1],...Li},z],[.17,{root:[-.02,-.13,-.19],rf:[-.24,.085,-.4],che:[4,-24,2]},z],[.46,Fn(),z]]),block:Qe([[0,{}],[.1,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],nec:[2,10,0],hea:[6,12,0],rh:[-.46,1.22,-.02],d:[-.12,.62,.76]},z]],{hold:1}),blockHit:Qe([[0,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0]}],[.06,{lh:[-.02,1.34,.34],n:[.1,.34,1],root:[0,-.22,-.17],che:[12,-8,0],hea:[12,12,0]},z],[.3,{lh:[-.02,1.38,.5],n:[.02,.16,1],root:[0,-.17,-.02],che:[8,-4,0],hea:[6,12,0]},z]]),dL:Qe([[0,{}],[.07,{root:[.1,-.24,0],che:[10,-14,-10],lf:[.44,.2,.2],lh:[.12,1.22,.4]}],[.2,{root:[.64,-.27,-.06],che:[14,-20,-16],pel:[0,-30,0],lf:[.88,.077,.16],rf:[.2,.16,-.22],rh:[-.4,1.2,.14],d:[-.1,.55,.83]}],[.3,{root:[.8,-.22,-.06],che:[8,-14,-6],rf:[.5,.085,-.26]},z],[.4,{root:[.74,-.16,-.04],lf:[.7,.16,.22]}],[.54,{root:[.18,-.15,0],che:[5,-8,6],lf:[.22,.077,.26],rf:[.1,.15,-.24]}],[.66,Fn(),z]],{iv:[.02,.46]}),dR:Qe([[0,{}],[.07,{root:[-.1,-.24,0],che:[10,-6,10],rf:[-.48,.2,-.16],lh:[.1,1.24,.42]}],[.2,{root:[-.64,-.27,-.06],che:[14,4,16],pel:[0,-16,0],rf:[-.92,.085,-.16],lf:[-.22,.16,.24],rh:[-.42,1.22,.1],d:[-.2,.55,.8]}],[.3,{root:[-.8,-.22,-.06],che:[8,0,6],lf:[-.52,.077,.22]},z],[.4,{root:[-.74,-.16,-.04],rf:[-.78,.16,-.2]}],[.54,{root:[-.18,-.15,0],che:[5,-10,-6],rf:[-.28,.085,-.24],lf:[-.06,.14,.26]}],[.66,Fn(),z]],{iv:[.02,.46]}),hurt:Qe([[0,{}],[.07,{che:[-22,10,8],nec:[-8,14,0],hea:[-16,20,6],root:[.02,-.1,-.2],rh:[-.62,1.3,-.06],d:[-.62,.5,.5],lh:[.4,1.2,.28],n:[.8,.1,.5]},z],[.2,{root:[0,-.2,-.3],che:[16,-4,0],nec:[6,14,0],hea:[14,14,0],rf:[-.24,.085,-.46]}],[.52,Fn(),z]]),cast:Qe([[0,{}],[.22,{che:[-4,10,0],pel:[0,-10,0],lh:[.28,1.16,.16],n:[1,0,.3],rh:[-.48,1.18,-.08],d:[-.3,.2,.92],root:[0,-.16,-.06]},z],[.4,{che:[4,-30,0],pel:[0,-26,0],nec:[0,20,0],hea:[3,24,0],lc:[0,-6,6],lh:[.1,1.5,.56],n:[.96,.2,.25],root:[0,-.12,.12],lf:[.16,.077,.36]},z],[.75,{lh:[.1,1.52,.57]},z],[1.05,Fn(),z]],{hit:.4}),kill:Qe([[0,{}],[.3,{che:[-6,-40,0],pel:[0,-38,0],hea:[4,34,0],rh:[-.42,1.4,-.22],d:[.14,-.1,.98],ed:[0,-1,0],rp:[-.8,.2,-.6],...Li,root:[0,-.14,-.08]},z],[.5,{rh:[-.42,1.4,-.24],root:[0,-.14,-.09]},z],[.6,{che:[10,6,0],pel:[0,-6,0],hea:[3,0,0],rh:[-.1,1.26,.56],d:[.02,-.3,.95],root:[0,-.22,.34],lf:[.17,.077,.62],rf:[-.2,.12,-.14],rt:[18,-30,0]},z],[1.35,{che:[12,10,0],rh:[-.1,1.24,.6],root:[0,-.24,.38]},z],[1.55,{che:[4,-34,4],pel:[0,-30,0],hea:[3,28,0],rh:[-.56,1.28,.06],d:[-.62,.1,.78],root:[0,-.12,.1]}],[1.8,{che:[2,-44,4],rh:[-.66,1.16,-.06],d:[-.7,-.5,.5],rf:[-.22,.085,-.24],rt:[0,-52,0],lf:[.16,.077,.3]},z],[2.12,{che:[4,-54,2],pel:[0,-42,0],nec:[0,18,0],hea:[4,38,0],rh:[-.6,1.46,-.18],d:[-.6,.42,-.68],rp:[-.8,-.1,-.6],root:[0,-.13,-.04]},z],[2.5,{che:[4,-58,2],rh:[-.6,1.48,-.22],root:[0,-.15,-.06]},z],[2.6,{che:[6,-12,0],pel:[0,-22,0],hea:[4,10,0],rh:[-.46,1.38,.24],d:[-.91,.04,.4],ed:[0,0,1],root:[0,-.16,.26],lf:[.17,.12,.5]}],[2.66,{che:[7,14,0],pel:[0,-8,0],hea:[4,-4,0],rh:[-.12,1.35,.55],d:[-.1,0,.99],ed:[1,0,0],root:[0,-.18,.32],lf:[.17,.077,.58]}],[2.73,{che:[7,34,0],hea:[6,-16,0],rh:[.26,1.31,.4],d:[.9,-.06,.42],ed:[.4,0,-.9]}],[2.88,{che:[6,44,0],rh:[.38,1.24,.18],d:[.78,-.2,-.58]},z],[3.5,{che:[7,40,0],root:[0,-.15,.3]},z],[4.5,{ed:[0,0,0],che:[8,-12,0],pel:[0,-14,0],root:[0,-.05,0],lf:[.15,.077,.1],rf:[-.17,.085,-.1],rh:[-.44,.98,.1],d:[-.22,-.66,.72],lh:[.34,1.06,.14],n:[1,.1,.4],nec:[4,6,0],hea:[10,8,0],rp:[-.7,-.4,-.6]},z]],{hit:.6,cut:2.655,hold:1}),die:Qe([[0,{}],[.1,{che:[-18,0,6],hea:[-18,8,0],root:[0,-.12,-.16],rh:[-.6,1.24,0],d:[-.6,.3,.7],lh:[.44,1.1,.2],n:[.9,.1,.3]},z],[.5,{root:[0,-.5,-.06],che:[18,-6,0],pel:[8,-12,0],hea:[24,0,0],lf:[.16,.077,.22],lfp:[.2,0,1],rf:[-.18,.12,-.5],rt:[60,-10,0],rfp:[-.1,-.6,1],rh:[-.46,.98,.16],d:[-.25,-.5,.82],lh:[.36,.96,.28]}],[.95,{root:[0,-.53,-.04],che:[26,-6,0],hea:[30,0,0]},z],[1.45,{root:[.04,-.8,.26],pel:[66,-10,0],che:[12,-4,0],spi:[6,0,0],nec:[-6,10,0],hea:[-4,30,0],lf:[.2,.09,-.4],lt:[70,10,0],lfp:[.5,-.4,.6],rf:[-.22,.09,-.62],rt:[75,-10,0],rh:[-.52,.8,.62],d:[-.5,-.02,.86],lh:[.46,.78,.5],n:[.2,1,.1]},z]],{hold:1}),salute:Qe([[0,{}],[.6,{root:[0,-.02,0],pel:[0,-6,0],che:[-4,-6,0],nec:[0,4,0],hea:[-4,6,0],lf:[.15,.077,.08],rf:[-.17,.085,-.08],rh:[-.18,1.4,.34],d:[.04,1,.06],lh:[.34,1.1,.16],n:[1,.1,.4]},z],[1.5,{},z],[2.1,Fn(),z]])};function Fn(){return Object.fromEntries(Object.entries({root:[0,-.095,0],pel:[0,-24,0],spi:[4,-6,0],che:[3,-10,0],nec:[0,16,0],hea:[3,18,0],lc:[0,0,4],rc:[0,0,-6],lf:[.16,.077,.26],lfp:[.25,0,1],lt:[0,2,0],rf:[-.22,.085,-.24],rfp:[-.7,0,.8],rt:[0,-52,0],rh:[-.5,1.27,.1],rp:[-.8,-.6,-.4],d:[-.36,.58,.73],ed:[0,0,0],lh:[.1,1.27,.45],lp:[.8,-.6,0],n:[.18,.1,1]}))}h(Fn,"base");var C0={two:1,root:[0,-.07,0],pel:[0,-20,0],spi:[6,-6,0],che:[8,-12,0],nec:[-4,18,0],hea:[4,16,0],lf:[.2,.077,.24],lfp:[.35,0,1],lt:[0,10,0],rf:[-.26,.085,-.24],rfp:[-.8,0,.7],rt:[0,-50,0],rh:[-.24,1.06,.32],rp:[-1,-.3,-.3],lp:[1,-.4,-.2],d:[-.34,-.52,.78],ed:[0,0,0]},Py=vh(C0),Le=h((i,t)=>Mf(i,Py,t),"Bc"),_n=h(()=>({...C0,two:1}),"rest"),bf=h((i,t,e={})=>Le([[0,{}],[.09,{che:[-16,0,0],hea:[-8,16,0],root:[0,-.06,-.14],rh:i,d:t,rp:[-1,-.2,0],...e},z],[.34,{root:[0,-.1,-.1]},z]],{hold:1}),"rec");function Iy(){let i=h((t,e)=>Le([[0,{}],[.13,t],[.2,t,z],[.27,{...t,...e},z],[.5,{...t},z],[.85,_n(),z]],{hit:.2}),"w");return{gL:i({che:[4,10,-4],pel:[0,-6,0],hea:[4,-4,0],rh:[.16,1.06,.42],d:[.16,.97,.12],rp:[-.6,-.6,.5],root:[.03,-.12,.02]},{che:[-4,-6,4],rh:[.06,1.08,.3],d:[-.1,.98,-.06],root:[-.05,-.12,-.12]}),gR:i({che:[4,-28,4],pel:[0,-26,0],hea:[4,24,0],rh:[-.36,1.06,.38],d:[-.18,.97,.12],root:[-.03,-.12,.02]},{che:[-4,-12,-4],rh:[-.28,1.08,.28],d:[.1,.98,-.06],root:[.05,-.12,-.12]}),gD:i({che:[-6,-8,0],hea:[-6,10,0],rc:[0,0,-18],lc:[0,0,16],rh:[-.34,1.62,.38],d:[.96,.14,.22],rp:[-1,-.1,.2],lp:[1,0,.2],root:[0,-.1,.02]},{che:[8,-8,0],rh:[-.32,1.46,.32],d:[.94,.02,.3],root:[0,-.24,-.06]}),gU:i({che:[14,-14,0],hea:[-4,14,0],rh:[-.26,1.12,.42],d:[.56,-.78,.26],root:[0,-.16,.02]},{che:[0,-10,0],rh:[-.24,1.26,.34],d:[.62,-.66,.4],root:[0,-.08,-.12]})}}h(Iy,"wards");function Ly(){let i={},t=h(d=>[[.56,{che:[20,-14+d*14,d*-5],pel:[3,-18,0],nec:[2,10,0],hea:[12,10,d*-4],rc:[0,0,-6],lc:[0,0,4],spi:[6,-6,0],root:[d*.08,-.21,-.18],rh:[-.28,1.02,.32],d:[-.34,-.52,.78],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.85,{che:[15,-12+d*6,d*3],hea:[4,12,0],root:[d*.02,-.17,-.14]},z],[1.15,{che:[21,-16,d*-2],root:[d*.05,-.2,-.17],rh:[-.27,.99,.34]},z],[1.6,{che:[14,-12,0],hea:[2,14,0],root:[0,-.15,-.12]},z]],"off"),e={che:[-8,-50,16],pel:[-4,-38,6],nec:[-6,2,8],hea:[-10,-18,18],root:[-.11,-.09,-.15],rh:[-.48,1.14,.18],d:[-.9,-.04,.42]},n={che:[-8,36,-16],pel:[-4,8,-6],nec:[-6,6,-8],hea:[-10,34,-18],root:[.11,-.09,-.15],rh:[.12,1.16,.3],d:[.8,.06,.58],rp:[-.6,-.5,.5]},s={che:[40,-8,0],pel:[10,-16,0],spi:[12,-6,0],nec:[10,6,0],hea:[30,8,0],root:[0,-.28,-.06],rh:[-.2,.86,.4],d:[-.16,-.74,.64]},r={che:[-32,-6,5],pel:[-6,-16,0],spi:[-8,-4,0],nec:[-16,8,0],hea:[-30,8,6],root:[0,-.03,-.2],rh:[-.36,1.42,.12],d:[-.64,.74,.1],rp:[-1,-.2,0]},a=h((d,f,p,m)=>Le([[0,{}],[.065,d,z],[.17,{...d,...m}],[.27,p],...t(f)],{hold:1}),"hit");i.hL=a(e,-1,{rf:[-.42,.085,-.46],root:[-.17,-.18,-.22]},{rf:[-.36,.17,-.38],che:[4,-52,18],root:[-.16,-.14,-.21],hea:[6,-26,16]}),i.hR=a(n,1,{rf:[-.12,.085,-.5],root:[.17,-.18,-.22]},{rf:[-.18,.17,-.4],lf:[.3,.077,.2],che:[4,40,-18],root:[.16,-.14,-.21],hea:[6,38,-16]}),i.hD=a(s,0,{rf:[-.28,.085,-.4],root:[0,-.34,-.14]},{rf:[-.27,.13,-.32],che:[46,-8,2],root:[0,-.36,-.1]}),i.hU=a(r,0,{rf:[-.28,.085,-.54],root:[0,-.14,-.3]},{rf:[-.28,.18,-.44],che:[-26,-8,5],root:[0,-.07,-.29]}),i.stum=Le([[0,{}],[.07,{...r,che:[-36,14,-10],hea:[-34,20,-10],root:[.03,-.05,-.22],rh:[-.52,1.34,0],d:[-.92,.3,.1]},z],[.2,{rf:[-.32,.2,-.52],root:[.05,-.1,-.36],che:[-24,18,-12]}],[.3,{rf:[-.34,.085,-.68],root:[.05,-.18,-.46]}],[.42,{lf:[.28,.17,-.02],che:[8,6,-6],hea:[10,10,0],root:[.03,-.22,-.5]}],[.54,{lf:[.3,.077,-.14],root:[.02,-.26,-.5],che:[26,-6,0],pel:[4,-16,0],spi:[6,-6,0],nec:[4,8,0],hea:[16,8,0],rh:[-.34,.98,.26],d:[-.56,-.56,.6]}],[.9,{che:[18,-12,2],root:[0,-.2,-.46]},z],[1.25,{che:[25,-10,-2],root:[.02,-.24,-.48]},z],[1.7,{che:[16,-12,0],hea:[4,12,0],root:[0,-.17,-.44]},z]],{hold:1});let o=h((d,f,p,m={})=>Le([[0,{}],[.085,{che:[-20,p*26-8,p*-8],pel:[-4,p*10-16,0],hea:[-14,10-p*10,p*-8],root:[p*.04,-.06,-.18],rh:d,d:f,rp:[-1,-.2,0],...m},z],[.22,{rf:[-.3,.19,-.44],root:[p*.08,-.12,-.3],che:[-10,p*34-8,p*-10]}],[.33,{rf:[-.31,.085,-.56],root:[p*.08,-.2,-.34]}],[.6,{che:[22,-6+p*12,p*-4],pel:[3,-16,0],nec:[2,8,0],hea:[14,8,0],rc:[0,0,-6],lc:[0,0,4],root:[p*.05,-.24,-.28],rh:[-.3,1,.28],d:[-.44,-.58,.68],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[.95,{che:[15,-12,p*3],root:[0,-.18,-.22],hea:[6,12,0]},z],[1.3,{che:[22,-10,p*-2],root:[p*.03,-.22,-.25]},z],[1.8,{che:[13,-12,0],hea:[2,14,0],root:[0,-.15,-.18]},z]],{hold:1}),"rl");i.reL=o([-.4,1.42,.1],[-.76,.62,-.18],-1),i.reR=o([.28,1.42,.16],[.76,.62,-.18],1,{rp:[-.6,-.5,.6]}),i.reD=o([-.08,1.76,.06],[.1,.72,-.68],0,{rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),i.reU=o([-.3,.98,.16],[-.58,-.62,.52],-.6,{che:[10,-30,8]}),i.over=Le([[0,{}],[.16,{che:[30,20,-8],pel:[6,4,0],hea:[14,-6,0],root:[.1,-.22,.1],rh:[.16,.94,.4],d:[.6,-.58,.55],rp:[-.8,-.4,.3]}],[.34,{rf:[-.06,.15,.16],root:[.14,-.28,.14],che:[36,26,-10]}],[.46,{rf:[0,.085,.3],root:[.12,-.3,.16]}],[.8,{che:[26,8,-4],pel:[4,-4,0],hea:[6,4,0],root:[.06,-.24,.08],rh:[-.04,.98,.36],d:[.18,-.66,.73]},z],[1.15,{rf:[-.18,.15,-.06],che:[20,-4,0],root:[.02,-.2,0]}],[1.3,{rf:[-.26,.085,-.22],root:[0,-.18,-.04]}],[1.9,{che:[13,-12,0],root:[0,-.14,-.04],rh:[-.22,1.04,.32],d:[-.24,-.5,.83]},z]],{hold:1});let l={root:[0,-.4,.1],che:[34,0,0],pel:[8,-6,0],hea:[-6,4,0],rh:[-.03,.92,.44],d:[0,-.62,.78],lf:[.22,.077,.4],rf:[-.28,.085,-.16]};i.stuck=Le([[0,l],[.3,{root:[-.02,-.3,-.02],che:[22,-8,4],hea:[6,8,0]},z],[.46,{root:[0,-.36,.06],che:[33,2,-2]}],[.72,{root:[.03,-.27,-.06],che:[18,8,-5],hea:[8,0,0]},z],[.88,{root:[0,-.35,.04],che:[32,0,2]}],[1.18,{root:[-.02,-.26,-.08],che:[14,-8,4],hea:[4,10,0]},z],[1.34,{root:[0,-.14,-.2],che:[-14,-14,0],hea:[-6,12,0],rh:[-.2,1.24,.26],d:[-.3,.3,.9],rf:[-.28,.085,-.36]},z],[1.8,_n(),z]],{hold:1}),i.regain=Le([[0,{root:[0,-.19,-.16],che:[18,-12,0],hea:[8,12,0],rh:[-.28,1,.32],d:[-.34,-.52,.78],rf:[-.3,.085,-.42]}],[.16,{rf:[-.28,.14,-.32],root:[0,-.14,-.08],che:[4,-18,0],rh:[-.34,1.16,.28],d:[-.62,.3,.72]}],[.3,{rf:[-.26,.085,-.24],root:[0,-.1,.02],che:[2,-16,0],hea:[-4,16,0],rh:[-.26,1.14,.38],d:[-.1,.86,.5]},z],[.55,{},z],[.9,_n(),z]]);let c={root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},u=h(d=>Le([[0,c],[.065,d,z],[.22,{...d,hea:c.hea,root:[d.root[0]*1.2,-.54,d.root[2]-.04]}],[.52,c,z],[1,{...c,che:[28,0,0],root:[0,-.52,-.1]},z],[1.5,c,z]],{hold:1}),"kn");return i.kL=u({...c,che:[4,-38,20],nec:[0,-6,10],hea:[-4,-34,20],root:[-.12,-.48,-.16]}),i.kR=u({...c,che:[4,36,-22],nec:[0,8,-10],hea:[-4,36,-20],root:[.12,-.48,-.16]}),i.kD=u({...c,che:[46,0,0],nec:[16,4,0],hea:[34,4,0],root:[0,-.6,-.06]}),i.kU=u({...c,che:[-22,4,4],nec:[-14,4,0],hea:[-32,4,6],root:[0,-.44,-.22],rh:[-.34,1.02,.3],d:[-.44,-.62,.64]}),i}h(Ly,"reels");var Qi={recR:bf([.28,1.42,.2],[.72,.66,-.12],{che:[-14,28,-6],hea:[-6,-18,0],rp:[-.6,-.5,.6]}),recD:bf([-.06,1.76,.1],[.1,.8,-.55],{che:[-22,-8,0],rc:[0,0,-18],lc:[0,0,18],lp:[1,.1,.5]}),recU:bf([-.24,1.02,.22],[-.5,-.5,.7],{che:[14,-24,8],root:[0,-.2,-.16]}),guard:Le([[0,_n(),z],[.3,{lf:[.29,.125,.28],root:[.03,-.08,.01],che:[9,-9,1]}],[.55,{lf:[.36,.077,.29],root:[.09,-.105,.02],rh:[-.2,1.09,.34],d:[-.26,-.4,.88]}],[.85,{rf:[-.16,.14,-.2],root:[.14,-.085,.02],che:[7,-7,2]}],[1.1,{rf:[-.09,.085,-.22],root:[.15,-.105,.02],rh:[-.18,1.13,.33],d:[-.3,-.28,.91]}],[1.6,{root:[.13,-.09,.03],che:[10,-10,0]},z],[1.95,{rf:[-.2,.14,-.21],root:[.08,-.08,.02]}],[2.2,{rf:[-.28,.085,-.24],root:[.03,-.105,.01],rh:[-.22,1.1,.33],d:[-.36,-.4,.84]}],[2.55,{lf:[.26,.13,.26],root:[-.01,-.085,0],che:[8,-13,-1]}],[2.8,{lf:[.2,.077,.24],root:[-.02,-.1,0],rh:[-.25,1.04,.32],d:[-.36,-.54,.76]}],[3.4,_n(),z]],{loop:1}),...Iy(),...Ly(),L:Le([[0,{}],[.55,{che:[4,-44,5],pel:[0,-38,0],hea:[2,38,0],rh:[-.38,1.34,-.06],d:[-.52,.46,-.72],root:[-.04,-.1,-.1]},z],[.8,{che:[4,-48,5],rh:[-.39,1.36,-.09],root:[-.05,-.12,-.13]},z],[.91,{che:[7,-16,0],pel:[0,-24,0],hea:[3,18,0],rh:[-.36,1.28,.28],d:[-.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,10,-3],pel:[0,-6,0],hea:[3,0,0],rh:[-.06,1.22,.5],d:[-.12,0,.99],ed:[1,0,0],root:[.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,30,-5],pel:[0,8,0],hea:[3,-18,0],rh:[.26,1.18,.4],d:[.9,-.08,.42],ed:[.4,0,-.9],lp:[1,-.2,-.5]}],[1.18,{che:[8,40,-6],rh:[.36,1.16,.14],d:[.74,.02,-.67]},z],[1.7,_n(),z]],{hit:.97,wind:.8}),R:Le([[0,{}],[.55,{che:[4,36,-5],pel:[0,14,0],hea:[2,-26,0],rh:[.26,1.36,.14],d:[.58,.46,-.67],rp:[-.6,-.5,.6],lp:[1,-.2,-.6],root:[.04,-.1,-.1]},z],[.8,{che:[4,40,-5],rh:[.28,1.38,.11],root:[.05,-.12,-.13]},z],[.91,{che:[7,12,0],pel:[0,4,0],hea:[3,-8,0],rh:[.26,1.28,.34],d:[.94,.1,.32],ed:[0,0,1],root:[0,-.14,.12],lf:[.2,.14,.38]}],[.97,{che:[9,-12,3],pel:[0,-12,0],hea:[3,10,0],rh:[-.04,1.22,.5],d:[.12,0,.99],ed:[-1,0,0],root:[-.02,-.16,.22],lf:[.2,.077,.48]}],[1.03,{che:[9,-32,5],pel:[0,-28,0],hea:[3,28,0],rh:[-.34,1.18,.34],d:[-.92,-.06,.38],ed:[-.4,0,-.9],rp:[-1,-.3,-.3],lp:[1,-.4,-.2]}],[1.18,{che:[8,-44,6],rh:[-.42,1.16,.06],d:[-.72,.02,-.69]},z],[1.7,_n(),z]],{hit:.97,wind:.8}),D:Le([[0,{}],[.6,{che:[-14,-10,0],pel:[-4,-14,0],hea:[12,10,0],rc:[0,0,-20],lc:[0,0,20],rh:[-.08,1.8,.08],d:[.06,.36,-.93],rp:[-1,.1,.5],lp:[1,.1,.5],root:[0,-.04,-.1]},z],[.86,{che:[-17,-10,0],rh:[-.08,1.82,.05],root:[0,-.03,-.13]},z],[.95,{che:[4,-4,0],rh:[-.07,1.78,.32],d:[.02,.96,.28],ed:[0,0,1],root:[0,-.1,.1],lf:[.2,.14,.38]}],[1,{che:[16,2,0],pel:[6,-8,0],hea:[-2,6,0],rc:[0,0,-6],lc:[0,0,6],rh:[-.05,1.38,.52],d:[.01,.18,.98],ed:[0,-1,.2],root:[0,-.18,.22],lf:[.2,.077,.48]}],[1.05,{che:[28,4,0],rh:[-.03,.98,.46],d:[0,-.5,.87],ed:[0,-.8,-.5],root:[0,-.24,.24]}],[1.22,{che:[30,4,0],rh:[-.03,.92,.44],d:[0,-.6,.8],root:[0,-.27,.24]},z],[1.45,{},z],[1.95,_n(),z]],{hit:1,wind:.86,slam:1.06}),U:Le([[0,{}],[.55,{che:[20,-38,10],pel:[4,-36,0],hea:[-8,30,0],rh:[-.34,.98,0],d:[-.5,-.52,-.69],root:[-.04,-.24,-.06]},z],[.8,{che:[22,-42,10],rh:[-.35,.96,-.04],root:[-.05,-.27,-.09]},z],[.91,{che:[12,-18,4],pel:[2,-24,0],rh:[-.28,1,.3],d:[-.4,-.62,.68],ed:[0,.2,1],root:[0,-.2,.12],lf:[.2,.14,.38]}],[.97,{che:[0,2,0],pel:[0,-10,0],hea:[2,8,0],rh:[-.06,1.26,.52],d:[-.05,.08,.99],ed:[0,1,0],root:[0,-.12,.21],lf:[.2,.077,.48]}],[1.03,{che:[-10,14,-4],rc:[0,0,-16],lc:[0,0,14],rh:[.04,1.62,.4],d:[.18,.86,.48],ed:[0,.5,-.9],root:[0,-.06,.22],rp:[-1,-.2,.3],lp:[1,-.2,.3]}],[1.18,{che:[-14,20,-4],rh:[.06,1.74,.18],d:[.26,.9,-.35]},z],[1.75,_n(),z]],{hit:.97,wind:.8}),slam:Le([[0,{}],[.45,{root:[0,-.34,-.1],che:[20,-12,0],hea:[-10,12,0],rh:[-.22,1.1,.3],d:[-.3,.6,.74]},z],[.7,{root:[0,-.38,-.14],che:[24,-12,0]},z],[.88,{root:[0,.3,.1],che:[-16,-6,0],hea:[14,6,0],rc:[0,0,-22],lc:[0,0,22],rh:[-.06,1.8,.05],d:[.04,.4,-.91],rp:[-1,.1,.5],lp:[1,.1,.5],lf:[.18,.55,.14],lt:[30,6,0],rf:[-.22,.48,-.16],rt:[40,-30,0]}],[1.04,{root:[0,.36,.34],che:[-12,-4,0],rh:[-.06,1.82,.14],d:[.02,.8,-.6],lf:[.18,.5,.46]}],[1.14,{root:[0,-.16,.46],che:[18,0,0],hea:[-4,4,0],rh:[-.04,1.36,.5],d:[0,.12,.99],ed:[0,-1,.2],lf:[.22,.077,.74],lt:[0,8,0],rf:[-.28,.085,.1],rt:[0,-40,0]}],[1.19,{root:[0,-.42,.5],che:[36,0,0],rh:[-.03,.94,.46],d:[0,-.52,.85]}],[1.6,{root:[0,-.4,.48],che:[34,0,0]},z],[2.3,_n(),z]],{hit:1.15,wind:.7,slam:1.19,red:1}),spin:Le([[0,{}],[.5,{che:[10,-46,6],pel:[0,-44,0],hea:[2,44,0],rh:[-.4,1.14,-.06],d:[-.72,.1,-.68],root:[-.04,-.22,-.08]},z],[.78,{che:[10,-50,6],rh:[-.41,1.14,-.09]},z],[.9,{tw:60,che:[10,-20,0],pel:[0,-20,0],hea:[2,16,0],rh:[-.36,1.2,.26],d:[-.94,.04,.32],ed:[0,0,1],root:[0,-.16,.06]}],[1.06,{tw:220,rh:[-.34,1.22,.28],d:[-.94,.02,.34],root:[0,-.14,.18],lf:[.24,.12,.1],rf:[-.26,.1,-.06]}],[1.18,{tw:350,che:[10,4,0],pel:[0,-6,0],rh:[-.08,1.22,.5],d:[-.14,0,.99],ed:[1,0,0],root:[0,-.16,.26],lf:[.22,.077,.46],rf:[-.28,.085,-.18]}],[1.25,{tw:360,che:[10,30,-5],rh:[.26,1.18,.38],d:[.9,-.08,.42],hea:[3,-18,0]}],[1.45,{tw:360,che:[10,40,-6],rh:[.36,1.14,.12],d:[.74,0,-.67]},z],[2.1,{..._n(),tw:360},z]],{hit:1.18,wind:.78,red:1}),kick:Le([[0,{}],[.35,{root:[.1,-.1,-.06],che:[-4,14,0],pel:[0,10,0],rf:[-.12,.5,0],rt:[30,-10,0],rfp:[-.2,.2,1],rh:[-.1,1.3,.28],d:[.5,.8,.3]},z],[.52,{root:[.11,-.1,-.1],rf:[-.1,.62,.02]},z],[.62,{root:[.1,-.08,.26],che:[-16,-6,0],pel:[-10,-10,0],rf:[-.06,1,.98],rt:[-30,0,0]},z],[.74,{},z],[.98,{root:[.04,-.14,.1],rf:[-.22,.1,.16],rt:[0,-20,0],che:[8,-12,0],pel:[0,-16,0]}],[1.45,_n(),z]],{hit:.61,wind:.52,red:1}),parried:Le([[0,{}],[.09,{che:[-16,-26,6],hea:[-8,24,0],root:[-.03,-.06,-.14],rh:[-.36,1.4,.16],d:[-.7,.66,-.1],rp:[-1,-.2,0]},z],[.34,{che:[4,-22,2],root:[-.02,-.1,-.1],rh:[-.36,1.28,.14],d:[-.66,.5,.3]},z]],{hold:1}),open:Le([[0,{}],[.28,{root:[0,-.2,-.1],che:[26,-6,0],pel:[4,-16,0],nec:[8,8,0],hea:[16,8,0],rh:[-.16,.96,.4],d:[-.12,-.62,.77]},z],[1,{root:[0,-.23,-.1],che:[29,-5,2]},z],[1.8,{root:[0,-.2,-.1],che:[26,-6,0]},z]],{hold:1}),broken:Le([[0,{}],[.1,{che:[-26,8,6],hea:[-22,0,8],root:[.02,-.1,-.22],rh:[-.5,1.3,.04],d:[-.8,.1,.55]},z],[.5,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],nec:[8,4,0],hea:[18,4,0],lf:[.22,.077,.22],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]},z],[1.3,{root:[0,-.52,-.1],che:[28,0,-1]},z],[2.1,{root:[0,-.5,-.1],che:[24,0,-3]},z]],{hold:1}),rise:Le([[0,{root:[0,-.5,-.1],pel:[6,-10,0],che:[24,0,-3],hea:[18,4,0],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.2,.92,.42],d:[-.08,-.74,.67]}],[.55,_n(),z]]),roar:Le([[0,{}],[.45,{root:[0,-.22,-.04],che:[30,-6,0],hea:[20,6,0],rh:[-.16,1.06,.36],d:[-.1,-.5,.86]},z],[.8,{two:1,root:[0,-.02,.04],che:[-26,0,0],spi:[-8,0,0],nec:[-12,4,0],hea:[-22,4,0],rh:[-.44,1.36,.2],d:[-.62,.76,.18],rp:[-1,-.2,-.2]},z],[1.9,{che:[-30,4,0],hea:[-26,0,0]},z],[2.4,_n(),z]],{hit:.8}),lunge:Le([[0,{}],[.45,{two:0,che:[6,-50,4],pel:[2,-44,0],hea:[2,44,0],rh:[-.46,1.22,-.16],d:[.1,.02,.99],ed:[0,-1,0],rp:[-.9,-.1,-.5],root:[-.02,-.22,-.16],rf:[-.28,.085,-.36]},z],[.72,{che:[6,-54,4],rh:[-.47,1.24,-.2],root:[-.02,-.25,-.2]},z],[.8,{root:[0,-.2,.16],lf:[.2,.17,.5],che:[8,-26,0],pel:[2,-24,0],rh:[-.34,1.26,.2]}],[.87,{che:[14,20,0],pel:[4,2,0],hea:[2,-16,0],rh:[-.08,1.3,.66],d:[.04,.04,.99],root:[.02,-.26,.42],lf:[.2,.077,.7],rf:[-.26,.1,-.1],rt:[24,-40,0]}],[1.1,{che:[16,24,0],root:[.02,-.28,.44]},z],[1.65,{..._n(),two:0},z]],{hit:.87,wind:.72,red:1}),maim:Le([[0,{two:0}],[.08,{two:0,che:[-22,42,-16],pel:[-4,10,-6],hea:[-22,34,-16],root:[.07,-.08,-.2],rh:[-.52,1.22,.08],d:[-.82,.12,.55],lh:[.66,1.4,-.14],lp:[.8,-.3,-.4]},z],[.24,{rf:[-.31,.19,-.44],root:[.06,-.15,-.32],che:[4,30,-10]}],[.36,{rf:[-.32,.085,-.56],root:[.03,-.26,-.34]}],[.72,{che:[34,14,-4],pel:[4,-6,0],spi:[8,0,0],hea:[18,34,-8],nec:[6,12,0],root:[0,-.32,-.26],rh:[-.46,.92,.1],d:[-.44,-.8,.4],lh:[.36,1.06,.4],lp:[.9,-.2,-.3]},z],[1.25,{che:[29,18,-6],hea:[14,40,-8],lh:[.37,1.14,.4],root:[0,-.29,-.24]},z],[1.55,{che:[26,2,-2],hea:[-6,10,0],root:[0,-.26,-.18]}],[1.85,{che:[-26,2,0],spi:[-8,0,0],pel:[0,-14,0],nec:[-10,4,0],hea:[-24,4,0],root:[0,-.06,.06],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12],rp:[-1,-.2,-.2],lh:[.62,1.04,-.2]},z],[2.7,{che:[-29,5,0],hea:[-27,0,0]},z],[3.15,{..._n(),two:0},z]],{hit:1.88,own:1}),bare:Le([[0,{two:0}],[.07,{two:0,che:[-20,-34,12],nec:[-10,-20,12],hea:[-24,-46,22],pel:[-4,-26,0],root:[-.08,-.07,-.2],rh:[-.5,1.3,.06],d:[-.8,.4,.3]},z],[.24,{rf:[-.34,.19,-.46],root:[-.1,-.16,-.32],che:[4,-44,12]}],[.36,{rf:[-.36,.085,-.56],root:[-.08,-.26,-.34]}],[.75,{che:[30,-40,8],spi:[8,-6,0],nec:[8,-12,4],hea:[18,-34,8],root:[-.05,-.3,-.28],rh:[-.44,.94,.12],d:[-.46,-.78,.42]},z],[1.15,{che:[27,-38,7],hea:[16,-30,8]},z],[1.7,{che:[20,-6,2],nec:[-2,16,0],hea:[-13,30,4],root:[0,-.22,-.2],pel:[0,-14,0]},z],[2.35,{che:[18,-5,1],hea:[-15,31,7],nec:[-3,17,1]},z],[2.65,{che:[-24,0,0],spi:[-8,0,0],nec:[-8,4,0],hea:[-18,6,0],root:[0,-.06,.04],rf:[-.26,.085,-.3],rh:[-.56,1.46,.12],d:[-.6,.78,.12]},z],[3.3,{che:[-27,3,0],hea:[-20,2,0]},z],[3.7,{..._n(),two:0},z]],{hit:2.66}),kneel:Le([[0,{}],[.12,{che:[-22,6,6],hea:[-20,0,6],root:[.02,-.12,-.18]},z],[.6,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]},z],[1.4,{che:[26,0,2],root:[0,-.54,-.04]},z],[2.2,{che:[20,0,0],root:[0,-.52,-.04]},z]],{hold:1}),impaled:Le([[0,{root:[0,-.52,-.04],pel:[4,-6,0],che:[20,0,0],nec:[8,0,0],hea:[14,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.24,.92,.4],d:[-.1,-.74,.66]}],[.07,{che:[-20,0,0],nec:[-12,0,0],hea:[-26,0,0],root:[0,-.46,-.14],rh:[-.36,1,.3],d:[-.55,-.6,.58]},z],[.75,{che:[-13,0,0],hea:[-6,0,0],root:[0,-.5,-.12]},z],[1.15,{che:[16,0,3],hea:[20,0,0],root:[0,-.54,-.05]},z],[1.75,{che:[2,0,0],nec:[-6,0,0],hea:[-12,4,0],root:[0,-.51,-.08]},z],[2.6,{che:[5,0,0],hea:[-9,4,0]},z]],{hold:1}),topple:Le([[0,{root:[0,-.51,-.08],pel:[4,-6,0],che:[4,0,0],lf:[.22,.077,.24],rf:[-.22,.12,-.46],rt:[60,-12,0],rfp:[-.2,-.6,1],rh:[-.36,1,.3],d:[-.55,-.6,.58]}],[.1,{che:[-6,8,-6],root:[.02,-.5,-.1]},z],[.55,{che:[3,2,3],root:[0,-.53,-.07]},z],[1,{root:[.04,-.6,.04],che:[24,0,0]}],[1.5,{root:[.06,-.84,.4],pel:[74,-6,0],che:[10,0,0],spi:[4,0,0],nec:[-4,10,0],hea:[-4,34,0],lf:[.26,.09,-.42],lt:[75,10,0],lfp:[.6,-.4,.6],rf:[-.26,.09,-.6],rt:[78,-10,0],rh:[-.34,.72,.72],d:[-.3,-.02,.95]},z]],{hold:1})};function R0(i){let t=[],e=[],n=[],s=[];for(let a of i){a=a.index?a.toNonIndexed():a,a.computeVertexNormals();let o=a.attributes.position,l=a.attributes.normal;for(let c=0;c<o.count;c++){let u=o.getX(c),d=o.getY(c),f=o.getZ(c),p=Math.abs(l.getX(c)),m=Math.abs(l.getY(c)),M=Math.abs(l.getZ(c));t.push(u,d,f),e.push(l.getX(c),l.getY(c),l.getZ(c)),m>p&&m>M?n.push(u,f):p>M?n.push(f,d):n.push(u,d),s.push(m>p&&m>M&&d<.2?.95:Math.min(1,.4+d*.2),0,5,0)}}let r=new fe;return r.setAttribute("position",new Kt(t,3)),r.setAttribute("normal",new Kt(e,3)),r.setAttribute("duv",new Kt(n,2)),r.setAttribute("aux",new Kt(s,4)),r}h(R0,"stoneGeo");var on=Math.random;function P0(i,t){let e=new qs;e.background=new mt("#1b2123");let n=h((s,r,a,o,l,c,u)=>{let d=new Xt(new dn(s,r),new fn({color:new mt(c).multiplyScalar(u),side:Fe}));d.position.set(a,o,l),d.lookAt(0,0,0),e.add(d)},"P");n(5,7,5,4,-6,"#ffe6cc",5),n(3,9,-7,3,-2,"#cfe2e8",3.4),n(8,9,0,2,9,"#b4c8cc",3.4),n(1.4,8,8,1,2,"#d8e6ea",4),n(1.4,8,-8,1,3,"#ffb070",3),n(12,12,0,-6,0,"#1c1712",1),n(9,3,0,9,0,"#7f8f94",1.6);for(let s=0;s<7;s++)n(.8,9,Math.sin(s*.9+.4)*8,1,Math.cos(s*.9+.4)*8,"#05070a",.1);t.environment=new ia(i).fromScene(e,.025).texture,t.environmentIntensity=.95}h(P0,"env");var Mh=class{static{h(this,"Hall")}constructor(t){this.sc=t,this.t=0;let e=[],n=h((y,v,A,_,E,I,L=0)=>{let N=new gs(y,v,A).translate(0,v/2,0);L&&N.rotateY(L),e.push(N.translate(_,E,I))},"box");for(let y of[-1,1])for(let v=-2;v<=4;v++){let A=v*3.4+1.2,_=y*3.5;y>0&&v===2?(n(.95,1.5,.95,_,0,A),n(.9,.9,.9,_-.5,0,A-1.1,.5),n(.6,.5,.7,_-1.1,0,A-.3,1.1)):(n(.95,3.7,.95,_,0,A),n(1.2,.25,1.2,_,3.55,A)),n(1.3,.36,1.3,_,0,A),n(.6,9,2.6,y*5.8,0,A+1.7)}for(let y=-2;y<=4;y++){if(y===2)continue;let v=y*3.4+1.2,A=new $s;A.moveTo(-3.95,0),A.absarc(0,0,3.95,Math.PI,0,!0),A.lineTo(3.05,0),A.absarc(0,0,3.05,0,Math.PI,!1),e.push(new Jr(A,{depth:.8,bevelEnabled:!1,curveSegments:20}).translate(0,3.8,v-.4))}{let y=new $s;y.moveTo(-9,0),y.lineTo(-1.9,0),y.lineTo(-1.9,3.2),y.absarc(0,3.2,1.9,Math.PI,0,!0),y.lineTo(1.9,0),y.lineTo(9,0),y.lineTo(9,12),y.lineTo(-9,12),y.closePath(),e.push(new Jr(y,{depth:1,bevelEnabled:!1,curveSegments:18}).translate(0,0,13.4))}for(let y=0;y<3;y++)n(6-y*.8,.18,3-y*.7,0,y*.18,11.4+y*.2);for(let y=0;y<26;y++){let v=on()*6.28,A=2.9+on()*2.4,_=.1+on()*.22;n(_*1.4,_,_,Math.cos(v)*Math.min(A,3),0,Math.sin(v)*A+2,on()*3)}let s=As({c:["#000","#000","#000","#000","#000","#4c4740"],rust:0,grime:.8},{ex:9,bump:Array(8).fill(.55)});s.userData.u.uS.value=[1,1,1,1,1,.42,1,1];let r=new Xt(R0(e),s);r.receiveShadow=!0,t.add(r);let a=As({c:["#000","#000","#000","#000","#000","#48433c"],rust:0,grime:.85},{ex:9,bump:Array(8).fill(.45)});a.userData.u.uS.value=[1,1,1,1,1,.5,1,1],a.userData.u.uR.value=Array(8).fill(.44);let o=new Xt(R0([new dn(13,34).rotateX(-Math.PI/2).translate(0,0,4)]),a);o.receiveShadow=!0,t.add(o);let l=document.createElement("canvas");l.width=128,l.height=320;let c=l.getContext("2d");c.fillStyle="#3d100d",c.fillRect(0,0,128,320),c.strokeStyle="#8a6a34",c.lineWidth=5,c.strokeRect(9,-10,110,322),c.fillStyle="#8a6a34",c.beginPath();for(let y=0;y<16;y++){let v=y/16*6.283,A=y%2?18:40;c.lineTo(64+Math.sin(v)*A,110-Math.cos(v)*A)}c.fill();for(let y=0;y<40;y++)c.fillStyle=`rgba(6,4,3,${on()*.3})`,c.beginPath(),c.arc(on()*128,on()*320,8+on()*40,0,7),c.fill();c.globalCompositeOperation="destination-out",c.beginPath(),c.moveTo(0,322);for(let y=0;y<=128;y+=6)c.lineTo(y,320-on()*70);c.lineTo(128,322),c.fill();let u=new xn(l);u.colorSpace=$e,this.bm=new ke({map:u,alphaTest:.5,side:Fe,roughness:.95}),this.bm.onBeforeCompile=y=>{y.uniforms.t=this.bt={value:0},y.vertexShader=`uniform float t;
`+y.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;transformed.z+=sin(t*1.5+uv.y*5.+position.x)*.12*(1.-uv.y);")};for(let[y,v]of[[-2.9,4.6],[2.9,4.6],[-2.6,13.2],[2.6,13.2]]){let A=new Xt(new dn(1,2.8,1,14),this.bm);A.position.set(y,3,v),A.rotation.y=Math.PI,t.add(A)}this.fl=[];let d=new ke({color:"#2d2723",metalness:.8,roughness:.55});this.fires=[];for(let[y,v]of[[-2.25,3.3],[2.25,3.3],[-1.9,9.6],[1.9,9.6]]){let A=new Xt(new oo([[.02,0],[.22,.02],[.06,.1],[.05,.95],[.12,1],[.3,1.22],[.28,1.24],[.1,1.05]].map(_=>new et(..._)),14),d);A.position.set(y,0,v),A.castShadow=!0,t.add(A);for(let _=0;_<6;_++){let E=new ti(new Hn({map:mi,color:"#ff7a2c",blending:Sn,depthWrite:!1,transparent:!0}));E.userData={X:y,z:v,o:_/6+on()*.1},t.add(E),this.fl.push(E)}}for(let y of[-2.1,2.1]){let v=new js("#ff7a34",14,9,1.7);v.position.set(y,1.9,3.1),t.add(v),this.fires.push(v)}let f=document.createElement("canvas");f.width=f.height=256;let p=f.getContext("2d");for(let y=0;y<46;y++){let v=40+on()*176,A=70+on()*120,_=24+on()*52,E=p.createRadialGradient(v,A,0,v,A,_);E.addColorStop(0,"rgba(255,255,255,.09)"),E.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=E,p.fillRect(0,0,256,256)}let m=new xn(f);this.mist=[];for(let y of[4.6,6.8,9.5,12])for(let v=0;v<2;v++){let A=new Xt(new dn(11,5).rotateY(Math.PI),new fn({map:m,color:"#8fa1a4",transparent:!0,opacity:.26,depthWrite:!1,fog:!1}));A.position.set((v-.5)*3,1.2+.5*v,y),A.userData={x:A.position.x,s:.12+.1*v,p:y},t.add(A),this.mist.push(A)}this.gate=new ti(new Hn({map:mi,color:"#a9bec0",transparent:!0,opacity:.38,fog:!1,depthWrite:!1,blending:Sn})),this.gate.scale.set(11,12,1),this.gate.position.set(0,2.6,15.5),t.add(this.gate);let M=document.createElement("canvas");M.width=256,M.height=256;{let y=M.getContext("2d"),v=y.createLinearGradient(0,0,0,256);v.addColorStop(0,"#5a5a5a"),v.addColorStop(.55,"#f4f4f4"),v.addColorStop(.75,"#b8b8b8"),v.addColorStop(1,"#6a6a6a"),y.fillStyle=v,y.fillRect(0,0,256,256);for(let[_,E,I]of[[0,.25,70],[1,.5,50]]){y.fillStyle=`rgba(30,34,36,${E})`;for(let L=0;L<13;L++){let N=L*21+_*9,W=7+on()*12,H=I+on()*60;y.fillRect(N,215-H,W,H+50),y.beginPath(),y.moveTo(N-3,215-H),y.lineTo(N+W/2,215-H-18-on()*26),y.lineTo(N+W+3,215-H),y.fill()}}let A=y.createLinearGradient(0,150,0,256);A.addColorStop(0,"rgba(200,200,200,0)"),A.addColorStop(1,"rgba(190,190,190,.9)"),y.fillStyle=A,y.fillRect(0,0,256,256)}let x=new xn(M);x.colorSpace=$e;let g=new Xt(new dn(13,10).rotateY(Math.PI),new fn({map:x,color:"#8fa3a6",fog:!1}));g.position.set(0,4.2,18),t.add(g),this.pl=g;let b=110,S=new Float32Array(b*3);for(let y=0;y<b;y++)S.set([(on()-.5)*7,on()*4,on()*9-2],y*3);let T=new fe;T.setAttribute("position",new se(S,3)),this.dust=new Js(T,new qr({size:.035,map:mi,color:"#c8b8a0",transparent:!0,depthWrite:!1,blending:Sn,opacity:.7})),t.add(this.dust),this.heat=0}update(t){let e=this.t+=t,n=this.heat;this.bt&&(this.bt.value=e),this.fires.forEach((a,o)=>a.intensity=(13+Math.sin(e*11+o*4)*2.4+Math.sin(e*23+o)*1.8)*(1+n*.8));for(let a of this.fl){let o=a.userData,l=(e*1.1+o.o)%1,c=((1-l)*.5+.06)*(1+n*.35);a.position.set(o.X+Math.sin(e*5+o.o*20)*.06*l,1.22+l*.85*(1+n*.4),o.z),a.scale.set(c,c*1.4,1),a.material.opacity=Math.min(1,l*6)*(1-l)*.8}for(let a of this.mist)a.position.x=a.userData.x+Math.sin(e*a.userData.s+a.userData.p)*1.2;let s=new mt("#34403f").lerp(new mt("#3a1710"),n);this.sc.fog.color.copy(s),this.sc.background.copy(s),this.gate.material.color.set("#a9bec0").lerp(new mt("#ff5a24"),n),this.pl.material.color.set("#8fa3a6").lerp(new mt("#c2401a"),n);for(let a of this.mist)a.material.color.set("#8fa1a4").lerp(new mt("#a04a30"),n);this.dust.material.color.set("#c8b8a0").lerp(new mt("#ff6a20"),n),this.dust.material.size=.035+.02*n;let r=this.dust.geometry.attributes.position;for(let a=0;a<r.count;a++){let o=r.getY(a)+t*(.08+a%5*.05)*(1+n*4);o>4.2&&(o=0),r.setY(a,o),r.setX(a,r.getX(a)+Math.sin(e*.6+a)*t*.15)}r.needsUpdate=!0}};var ve=Math.random,I0=.012,L0=new Jt,la=new un,Sf=B(0,1,0),Tf=B(),bh=new Jt().makeScale(0,0,0);function Dy(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=i,s=h(()=>(n=n*16807%2147483647)/2147483647,"r");e.fillStyle="#fff";let r=h((a,o,l)=>{e.beginPath(),e.arc(a,o,l,0,7),e.fill()},"b");for(let a=0;a<14;a++)r(64+(s()-.5)*26,64+(s()-.5)*26,7+s()*9);for(let a=0;a<17;a++){let o=s()*6.28,l=18+s()*40,c=1+s()*3.4;e.beginPath(),e.moveTo(64+Math.cos(o-.12)*14,64+Math.sin(o-.12)*14),e.quadraticCurveTo(64+Math.cos(o)*l*.6,64+Math.sin(o)*l*.6,64+Math.cos(o)*l,64+Math.sin(o)*l),e.lineTo(64+Math.cos(o+.12)*14,64+Math.sin(o+.12)*14),e.fill(),r(64+Math.cos(o)*l,64+Math.sin(o)*l,c)}for(let a=0;a<20;a++){let o=s()*6.28,l=34+s()*27;r(64+Math.cos(o)*l,64+Math.sin(o)*l,.6+s()*1.8)}return new xn(t)}h(Dy,"splatTex");var Sh=class{static{h(this,"Gore")}constructor(t,e){this.sc=t,this.sfx=e,this.on=!0;let n=this.N=460;this.d=[...Array(n)].map(()=>({l:0,p:B(),v:B(),s:1})),this.i=0;let s=this.mat=new ke({color:"#640505",roughness:.34,metalness:0,envMapIntensity:.6});this.im=new ms(new ao(1,1),s,n),this.im.frustumCulled=!1,this.im.count=1,this.im.setMatrixAt(0,bh),t.add(this.im),this.M=54,this.dec=[3,11,29,71].map((r,a)=>{let o=new ms(new dn(1,1).rotateX(-Math.PI/2),new co({color:"#4d0303",specular:"#1c0e0c",shininess:70,alphaMap:Dy(r*991),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-a,polygonOffsetUnits:-2}),this.M);return o.frustumCulled=!1,o.count=1,o.setMatrixAt(0,bh),o.receiveShadow=!0,o.renderOrder=1,o.n=0,o.g=[],t.add(o),o}),this.dk=0,this.chunks=[],this.em=[],this.sn=[]}drop(t,e,n=1){if(!this.on)return;let s=this.d[this.i=(this.i+1)%this.N];s.l=1.6,s.p.copy(t),s.v.copy(e),s.s=n,s.h=ve()<.5}spray(t,e,n,s=3,r=1){for(let a=0;a<e;a++){let o=.25+ve()*1;this.drop(t.clone().add(B((ve()-.5)*.08,(ve()-.5)*.08,(ve()-.5)*.08)),n.clone().multiplyScalar(s*o).add(B((ve()-.5)*s*.55,(ve()-.3)*s*.5,(ve()-.5)*s*.55)),r*(.35+ve()*ve()*1.5))}}splat(t,e,n,s=0){if(!this.on)return;let r=this.dec[this.dk=(this.dk+1)%4],a=r.n=(r.n+1)%this.M;r.count=Math.max(r.count,a+1);let o=ve()*6.28,l=n*(.8+ve()*.5),c=h(u=>{r.setMatrixAt(a,L0.compose(Tf.set(t,I0,e),la.setFromAxisAngle(Sf,o),B(l*u,1,n*u))),r.instanceMatrix.needsUpdate=!0},"put");s&&r.g.push({t:0,d:s,put:c}),c(s?.15:1)}emit(t,e,n,s,r){this.em.push({f:t,rate:e,l:n,m:n,sp:s,dir:r,a:0,t:0})}sinew(t,e,n,s=9){if(this.on)for(let r=0;r<s;r++){let a=new Xt(new Zi(.0022+ve()*.004,.0022+ve()*.004,1,5),this.mat),o=h(()=>B((ve()-.5)*n*1.5,(ve()-.5)*n*1.5,(ve()-.5)*n*1.5),"f");this.sc.add(a),this.sn.push({o:a,a:t,b:e,fa:o(),fb:o(),m:.1+ve()*.26})}}chunk(t,e,n,s,{r=.08,axis:a=null,bleed:o=0,snd:l="fall",cut:c=null}={}){t.position.copy(e),this.sc.add(t),t.castShadow=!0,this.chunks.push({o:t,v:n.clone(),w:s.clone(),r,axis:a,bleed:o,snd:l,cut:c,b:0,rest:!1,e:0})}reset(){for(let t of this.sn)t.o.removeFromParent();this.sn=[];for(let t of this.chunks)t.o.removeFromParent(),t.o.traverse(e=>e.geometry&&e.geometry.dispose());this.chunks=[],this.em=[];for(let t of this.d)t.l=0;for(let t of this.dec)t.g=[],t.n=0,t.count=1,t.setMatrixAt(0,bh),t.instanceMatrix.needsUpdate=!0}update(t){let e=0;for(let n of this.d){if(n.l<=0)continue;if(n.l-=t,n.v.y-=9.8*t,n.v.multiplyScalar(Math.exp(-t*.5)),n.p.addScaledVector(n.v,t),n.p.y<I0){n.l=0,(n.h||n.s>.7)&&this.splat(n.p.x,n.p.z,(.07+.15*n.s)*(.8+ve()*.6));continue}if(this.eye&&n.p.distanceToSquared(this.eye)<.16)continue;let s=n.v.length(),r=this.eye?.0042*Math.min(1.9,n.s):.007*n.s;la.setFromUnitVectors(Sf,Tf.copy(n.v).multiplyScalar(1/Math.max(.01,s))),this.im.setMatrixAt(e++,L0.compose(n.p,la,this.eye?B(r*.72,r*(1.05+s*1.5*(n.h?1:.35)),r*.72):B(r*.8,r*(1.1+s*1.15),r*.8)))}e||this.im.setMatrixAt(e++,bh),this.im.count=e,this.im.instanceMatrix.needsUpdate=!0;for(let n of this.dec)n.g=n.g.filter(s=>{s.t+=t;let r=Math.min(1,s.t/s.d);return s.put(.15+.85*(1-(1-r)**2)),r<1});this.em=this.em.filter(n=>{n.l-=t,n.t+=t;let s=Math.max(0,n.l/n.m),r=.25+.75*Math.pow(Math.max(0,Math.sin(n.t*8.5)),2);for(n.a+=n.rate*s*r*t;n.a>1;){n.a--;let a=n.f(),o=n.dir();this.drop(a,o.multiplyScalar(n.sp*(.35+.65*s)*r*(.7+ve()*.5)).add(B((ve()-.5)*.5,(ve()-.5)*.5,(ve()-.5)*.5)),.5+ve()*.9)}return n.l>0}),this.sn=this.sn.filter(n=>{let s=n.a().add(n.fa),r=n.b().add(n.fb),a=r.clone().sub(s),o=a.length();if(o>n.m||!this.on){n.o.removeFromParent();for(let c=0;c<5;c++)this.drop(s.clone().lerp(r,c/4),B((ve()-.5)*.5,ve()*.4,(ve()-.5)*.5),.4+ve()*.6);return!1}n.o.position.copy(s).lerp(r,.5),n.o.quaternion.setFromUnitVectors(Sf,a.multiplyScalar(1/Math.max(o,1e-4)));let l=1.3-.9*o/n.m;return n.o.scale.set(l,o,l),!0});for(let n of this.chunks){if(n.rest)continue;let s=n.o;n.v.y-=9.8*t,s.position.addScaledVector(n.v,t);let r=n.w.length()*t;if(r>1e-5&&s.quaternion.premultiply(la.setFromAxisAngle(Tf.copy(n.w).normalize(),r)),n.bleed&&this.on&&!n.b&&ve()<t*70&&this.drop(n.cut?s.localToWorld(n.cut.clone()):s.position.clone(),n.v.clone().multiplyScalar(.4).add(B(ve()-.5,ve()*.6,ve()-.5)),.5+ve()),s.position.y<n.r){if(s.position.y=n.r,n.v.y<-.5){n.b++;let a=Math.min(1,-n.v.y/4);this.sfx.play(n.snd,n.b>1?.35*a+.1:.9*a+.1,n.b>1?1.15:1),this.sfx.play("gore",n.bleed?.5*a:0),n.bleed&&this.splat(s.position.x,s.position.z,.22+.16*ve())}n.v.y*=-.3,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55)}if(s.position.y<=n.r+.002){let a=Math.exp(-t*5);if(n.v.x*=a,n.v.z*=a,n.w.multiplyScalar(a),n.axis){let o=n.axis.clone().applyQuaternion(s.quaternion),l=o.clone().setY(0).normalize();la.setFromUnitVectors(o,l);let c=la.clone();s.quaternion.premultiply(new un().slerp(c,1-Math.exp(-t*9)))}if(Math.hypot(n.v.x,n.v.z)<.05&&Math.abs(n.v.y)<.3&&n.w.length()<.25&&(n.e+=t)>.35&&(n.rest=!0,n.bleed)){let o=n.cut?s.localToWorld(n.cut.clone()):s.position;this.splat(o.x,o.z,.55*n.bleed,5),this.splat(o.x+.06,o.z-.05,.4*n.bleed,7)}}}}};function Oo(i,t,e,n){let s=i.attributes.skinIndex,r=i.attributes.skinWeight,a=i.attributes.position,o=new Set(e.map(m=>t.findIndex(M=>M.name===m))),l=a.count,c=new Uint8Array(l);for(let m=0;m<l;m++){let M=0;for(let x=0;x<4;x++)o.has(s.getComponent(m,x))&&(M+=r.getComponent(m,x));c[m]=M>.5&&(!n||n(a.getX(m),a.getY(m),a.getZ(m)))?1:0}let u=[],d=[],f=i.index.array;for(let m=0;m<f.length;m+=3)(c[f[m]]+c[f[m+1]]+c[f[m+2]]>1?d:u).push(f[m],f[m+1],f[m+2]);let p=h(m=>{let M=new fe;for(let x in i.attributes)M.setAttribute(x,i.attributes[x]);return M.setIndex(m),M},"mk");return{keep:p(u),cut:p(d)}}h(Oo,"split");function Th(i,t,e,n){let s=t.index.array,r=new Map,a=[],o=[];for(let p of s)r.has(p)||(r.set(p,a.length),a.push(p)),o.push(r.get(p));let l=new Float32Array(a.length*3),c=B();i.updateMatrixWorld(!0),i.skeleton.update();let u=i.geometry.attributes;a.forEach((p,m)=>{c.fromBufferAttribute(u.position,p),i.applyBoneTransform(p,c),c.applyMatrix4(i.matrixWorld).sub(e).toArray(l,m*3)});let d=new fe;d.setAttribute("position",new se(l,3));for(let p of["duv","aux","uv"])if(u[p]){let m=u[p].itemSize,M=new Float32Array(a.length*m);a.forEach((x,g)=>{for(let b=0;b<m;b++)M[g*m+b]=u[p].getComponent(x,b)}),d.setAttribute(p,new se(M,m))}d.setIndex(o),d.computeVertexNormals();let f=new Xt(d,n);return f.receiveShadow=!0,f}h(Th,"freeze");function Bo(i,t=1,e=.34){let n=t*7919,s=h(()=>(n=n*16807%2147483647)/2147483647,"rn"),r=new Ji(i,22,12,0,7,0,Math.PI*.62),a=r.attributes.position,o=new Float32Array(a.count*3),l=new mt,c=[...Array(7)].map(()=>[s()*6.28,2+s()*5|0,s()]);for(let f=0;f<a.count;f++){let p=a.getX(f),m=a.getY(f),M=a.getZ(f),x=Math.atan2(M,p),g=Math.hypot(p,M)/i,b=0;for(let[S,T,y]of c)b+=Math.sin(x*T+S+g*9*y)*.14*y;a.setY(f,m*.3+b*i*.55*(1-g*g*.5)+(g>.8?(s()-.2)*i*.35:0)),l.set(g>.86?"#6b2a1c":b>.12?"#7c1410":b<-.12?"#2a0304":"#4e0907"),o.set([l.r,l.g,l.b],f*3)}r.setAttribute("color",new se(o,3)),r.computeVertexNormals();let u=new tn,d=new Xt(r,new ke({vertexColors:!0,roughness:.2,side:Fe,emissive:"#160000"}));u.add(d);for(let f of e>.3?[-.22,.26]:[0]){let p=new Xt(new Zi(i*.17,i*.19,i*.55,9),new ke({color:"#b39c7c",roughness:.5}));p.position.set(f*i*1.1,i*.32,0),p.rotation.z=(s()-.5)*.4,u.add(p);let m=new Xt(new $a(i*.11,8).rotateX(-Math.PI/2),new ke({color:"#4a0d0a",roughness:.4}));m.position.set(f*i*1.1-Math.sin(p.rotation.z)*i*.28,i*.32+i*.283,0),m.rotation.z=p.rotation.z,u.add(m)}return u}h(Bo,"stump");var ca=h((i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},"un");async function D0(){let[i,t]=await Promise.all([fetch("d/face.json").then(a=>a.json()),(async()=>{let a=new Image;return a.src="d/face.webp",await a.decode(),a})()]),e=new fe,n=ca(i.r,Int8Array),s=new Float32Array(n.length);for(let a=0;a<n.length;a++)s[a]=n[a]/127;e.setAttribute("position",new se(ca(i.p,Float32Array),3)),e.setAttribute("normal",new se(s,3)),e.setAttribute("uv",new se(ca(i.u,Float32Array),2)),e.setAttribute("skinIndex",new se(ca(i.s,Uint8Array),4)),e.setAttribute("skinWeight",new se(ca(i.w,Uint8Array),4,!0)),e.setIndex(new se(ca(i.i,Uint16Array),1));let r=h((a,o)=>{let l=document.createElement("canvas");l.width=t.width/2,l.height=t.height,l.getContext("2d").drawImage(t,-a*t.width/2,0);let c=new xn(l);return c.flipY=!1,c.anisotropy=4,o&&(c.colorSpace=$e),c},"half");return{g:e,m:new ke({map:r(0,1),normalMap:r(1),color:"#a39a94",envMapIntensity:.55,normalScale:new et(.75,-.75),roughness:.56,metalness:0,side:Fe})}}h(D0,"loadFace");var ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Zn=class{static{h(this,"Pass")}constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uy=new Ms(-1,1,1,-1,0,1),wf=class extends fe{static{h(this,"FullscreenTriangleGeometry")}constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},Ny=new wf,Cs=class{static{h(this,"FullScreenQuad")}constructor(t){this._mesh=new Xt(Ny,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Uy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ua=class extends Zn{static{h(this,"ShaderPass")}constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ki.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Cs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ko=class extends Zn{static{h(this,"MaskPass")}constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wh=class extends Zn{static{h(this,"ClearMaskPass")}constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ah=class{static{h(this,"EffectComposer")}constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new et);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ua(ha),this.copyPass.material.blending=ni,this.timer=new po}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ko!==void 0&&(a instanceof ko?n=!0:a instanceof wh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Eh=class extends Zn{static{h(this,"RenderPass")}constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new mt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var U0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fa=class i extends Zn{static{h(this,"UnrealBloomPass")}constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,a,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ze(r,a,{type:pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ze(r,a,{type:pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=U0;this.highPassUniforms=Ki.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ki.clone(ha.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,premultipliedAlpha:!0,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new mt,this._oldClearAlpha=1,this._basic=new fn,this._fsQuad=new Cs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};fa.BlurDirectionX=new et(1,0);fa.BlurDirectionY=new et(0,1);var zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ch=class extends Zn{static{h(this,"OutputPass")}constructor(){super(),this.isOutputPass=!0,this.uniforms=Ki.clone(zo.uniforms),this.material=new $r({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new Cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===go?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_o&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ht=h(i=>document.querySelector(i),"$"),Dn=h((i,t,e)=>Math.max(t,Math.min(e,i)),"cl"),He=h((i,t,e)=>i+(t-i)*e,"lerp"),ae=Math.random,N0=h(i=>i[Math.floor(ae()*i.length)],"pick"),Af=h(i=>i*i*(3-2*i),"sm"),Fy=[["armor","Armor"],["helm","Helmets"],["sword","Swords"],["shield","Shields"],["cape","Capes"],["ring","Rings"]],H0={},W0="cinderhold.duel1",Wt={armor:4,helm:4,sword:4,shield:9,cape:5,ring:12,hints:1,snd:1,gore:1,seen:0,wins:0,best:0};try{Wt={...Wt,...JSON.parse(localStorage.getItem(W0)||"{}")}}catch{}var Zo=h(()=>{try{localStorage.setItem(W0,JSON.stringify(Wt))}catch{}},"save"),Un=new fh({canvas:Ht("#gl"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!navigator.webdriver});Un.toneMapping=nr;Un.toneMappingExposure=1.16;Un.shadowMap.enabled=!0;Un.shadowMap.type=er;var vn=new qs,Pn=new gn(50,1,.08,90);vn.fog=new Va("#34403f",.045);vn.background=new mt("#34403f");var X0=new Ze(4,4,{type:pn,samples:4}),dr=new Ah(Un,X0);dr.addPass(new Eh(vn,Pn));var zf=new fa(new et(128,128),.3,.55,1.15);dr.addPass(zf);dr.addPass(new Ch);var Go=new ua({uniforms:{tDiffuse:{value:null},t:{value:0},f:{value:0},h:{value:0},z:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,f,h,z;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 q=u-.5;vec3 c=texture2D(tDiffuse,u).rgb;if(z>.004){for(int i=1;i<5;i++)c+=texture2D(tDiffuse,u-q*z*float(i)*.06).rgb;c/=5.;}float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.88-h*.45);c=mix(c*vec3(.93,1.,1.04),c*vec3(1.06,1.,.92),smoothstep(.1,.7,l));c=(c-.5)*1.09+.5;float v=dot(q,q);c*=1.-v*1.05;c=mix(c,vec3(.30,.02,.0),h*smoothstep(.12,.5,v)*.8);c+=(n(u*917.+t)-.5)*.035;gl_FragColor=vec4(c+f,1.);}"});dr.addPass(Go);var In=1,Ln=1,es=Math.min(devicePixelRatio||1,2),On=!0,Uf=!0;function Uh(){In=innerWidth||1,Ln=innerHeight||1,On=Ln>In*.95,Un.setPixelRatio(es),Un.setSize(In,Ln,!1),dr.setPixelRatio(es),dr.setSize(In,Ln),zf.setSize(In*es*.5,Ln*es*.5),Pn.aspect=In/Ln}h(Uh,"size");addEventListener("resize",Uh);var oi=new tr("#ffe0bf",3.3);oi.position.set(2.8,5,-2.6);oi.target.position.set(0,.9,1);oi.castShadow=!0;oi.shadow.mapSize.set(1024,1024);Object.assign(oi.shadow.camera,{left:-3,right:3,top:3,bottom:-2.4,near:.5,far:13});oi.shadow.bias=-.0012;oi.shadow.normalBias=.03;oi.shadow.radius=3;var Vf=new tr("#bfe0e6",3);Vf.position.set(-3.2,3,5);var q0=new tr("#ffc48a",1.9);q0.position.set(3.6,2.4,5);var Oy=new uo("#9fb2b4","#33281f",.95);vn.add(oi,oi.target,Vf,q0,Oy);var Rs,bt,J,je,Ef,Cf,cr=new Map,Rf={},da=h(i=>fetch("d/"+i+".json").then(t=>{if(!t.ok)throw Error(i);return t.json()}),"J"),By=h(i=>Rf[i]||(Rf[i]=da(i).catch(t=>{throw delete Rf[i],t})),"pk");async function ky(i,t){let e=i+t;if(!cr.has(e)){let n=(async()=>{let r=i==="armor"?await da("fa"+t):(await By(i+"_"+(t/10|0)))[t%10];return{j:r,g:await mh(r)}})();cr.set(e,n),n.catch(()=>cr.delete(e));let s=[...cr.keys()].filter(r=>r.startsWith("armor")&&r!=="armor19");if(s.length>4)for(let r of s.slice(0,-3))cr.get(r).then(a=>a.g.dispose()),cr.delete(r)}return cr.get(e)}h(ky,"asset");var zy=an.lf+1,Vy=an.rf+1,Nh=class extends _h{static{h(this,"Fighter")}constructor(t,e,n,s){super(JSON.parse(JSON.stringify(t)),e),this.set=n,this.p=new Float32Array(Cn),this.fr=new Float32Array(Cn),this.sm=new Float32Array(Cn),this.on={},this.mats=[],yh(n.guard,0,this.p),this.root.rotation.y=s,vn.add(this.root),this.hist=[],this.play("guard",{fade:0})}play(t,e={}){if(!this.set[t])throw Error(t);this.c=this.set[t],this.n=t,this.t=e.at||0,this.fd=e.fade??.1,this.sp=e.speed||1,this.warp=e.warp||0,this.then=e.then||null,this.tr=0,yh(this.c,this.t,this.sm);let n=Cn-1,s=this.pd||.016;this.ft=0,this.off||(this.off=new Float32Array(Cn),this.vel=new Float32Array(Cn),this.pp=new Float32Array(Cn));for(let a=0;a<Cn;a++)this.off[a]=this.p[a]-this.sm[a],this.vel[a]=this.ran>1&&this.fd?Dn((this.p[a]-this.pp[a])/s,-700,700)*.8:0;let r=this.off[n];Math.abs(r)>180&&(this.off[n]=r-360*Math.sign(r)),this.vel[n]=0}anim(t){if(t<=0)return;let e=this.c,n=t*this.sp;if(this.warp&&this.t<e.wind?(n=t*e.wind/this.warp,this.t=this.t+n>e.wind?e.wind+(this.t+n-e.wind)*this.warp/e.wind:this.t+n):this.t+=n,this.t>=e.len){if(e.loop)this.t%=e.len;else if(!e.hold){let a=this.then;this.play("guard",{fade:.26}),a&&a()}}this.ft+=t,this.pp.set(this.p),this.pd=t,this.ran=(this.ran||0)+1,yh(this.c,Math.min(this.t,this.c.len),this.sm);let s=this.fd?5.6/this.fd:0,r=s?Math.exp(-s*this.ft):0;for(let a=0;a<Cn;a++)this.p[a]=this.sm[a]+(r>1e-4?r*(this.off[a]+(this.vel[a]+s*this.off[a])*this.ft):0);this.maim&&this.lame(),this.springs(t),this.solve(this.p),this.g.rotation.y=this.p[Cn-1]*Math.PI/180,this.root.updateMatrixWorld(!0);for(let a of[zy,Vy]){let o=this.p[a];o>.118?this["u"+a]=1:this["u"+a]&&o<.095&&(this["u"+a]=0,this.foot&&this.foot())}}toHit(){let t=this.c;return this.t<t.wind&&this.warp?(t.wind-this.t)/t.wind*this.warp+(t.hit-t.wind):t.hit-this.t}lame(){let t=this.p,e=an;if(t[e.two]=0,t[e.che+2]+=4,this.c.own&&this.ft>.1)return;let n=this.c.own?this.ft*10:1,s=e.rh,r=[.47-(t[s]+.24)*.18,1.12+(t[s+1]-1.06)*.28,.04-(t[s+2]-.3)*.75],a=[.7,-.35,-.55],o=[1,0,.3];for(let l=0;l<3;l++)t[e.lh+l]=He(r[l],t[e.lh+l],this.c.own?n:0),t[e.lp+l]=a[l],t[e.n+l]=o[l]}at(t,e=0){let n=B();return this.b[t].getWorldPosition(n),n.y+=e,n}blade(t){let e=B(0,.078+t*this.len,0);return this.sword.localToWorld(e)}skin(t,e,n){let s=new Wa(t,e);return s.frustumCulled=!1,s.castShadow=!!n,s.receiveShadow=!0,this.g.add(s),s.bind(this.skel,new Jt),s}async wear(t,e,n){let s=this.on["_"+t]=(this.on["_"+t]||0)+1,r=await ky(t,e);if(s!==this.on["_"+t])return;let a=n?{...r.j,...n(r.j)}:r.j,o=As(a),l;a.sk?l=this.skin(r.g,o,t==="helm"):(l=new Xt(t==="sword"&&!r.g.userData.fat?(r.g.userData.fat=1,E0(r.g)):r.g,o),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,(t==="sword"?this.sword:this.shield).add(l)),this.on[t]&&(this.on[t].removeFromParent(),this.on[t].material.dispose()),this.on[t]=l,l.userData.j=a,t==="sword"&&(r.g.computeBoundingBox(),this.len=r.g.boundingBox.max.y-.078),t==="shield"&&this.mountShield(a)}},Fh=class{static{h(this,"Trail")}constructor(t){this.N=44;let e=this.N,n=new fe;this.P=new Float32Array(e*6),this.C=new Float32Array(e*6),n.setAttribute("position",new se(this.P,3)),n.setAttribute("color",new se(this.C,3));let s=[];for(let r=0;r<e-1;r++)s.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);n.setIndex(s),this.m=new Xt(n,new fn({vertexColors:!0,blending:Sn,side:Fe,transparent:!0,depthWrite:!1})),this.m.frustumCulled=!1,vn.add(this.m),this.h=[],this.col=new mt(t),this.k=0}step(t,e,n){let s=t.blade(0),r=t.blade(1).sub(s),a=r.length();r.normalize(),this.k=He(this.k,e?1:0,1-Math.exp(-n*(e?45:16)));let o=this.h[0],l=h((u,d,f)=>this.h.unshift([u.clone().addScaledVector(d,a*.35),u.clone(),u.clone().addScaledVector(d,a),f,d.clone()]),"put");if(o){let u=o[4].angleTo(r),d=Math.min(14,Math.ceil(u/.1)),f=B().crossVectors(o[4],r);if(f.lengthSq()>1e-8){f.normalize();for(let p=1;p<d;p++){let m=p/d;l(o[1].clone().lerp(s,m),o[4].clone().applyAxisAngle(f,u*m),this.k)}}}for(l(s,r,this.k),this.acc=(this.acc||0)+n;this.acc>1/60;)this.acc-=1/60,this.h.length>3&&!e&&(this.h.length=Math.max(2,this.h.length-3));this.h.length=Math.min(this.h.length,this.N);let c=this.col;for(let u=0;u<this.N;u++){let d=this.h[Math.min(u,this.h.length-1)],f=u>=this.h.length?0:d[3]*Math.pow(1-u/this.N,1.6)*.62;d[0].toArray(this.P,u*6),d[2].toArray(this.P,u*6+3),this.C.set([0,0,0,c.r*f,c.g*f,c.b*f],u*6)}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.color.needsUpdate=!0}},Y0,Fs,Jo=320,Xo=new fe,Z0=new Float32Array(Jo*6),Ih=new Float32Array(Jo*6),J0=[...Array(Jo)].map(()=>({l:0,p:B(),v:B(),c:new mt,m:1}));Xo.setAttribute("position",new se(Z0,3));Xo.setAttribute("color",new se(Ih,3));var $0=new Ya(Xo,new Xr({vertexColors:!0,blending:Sn,transparent:!0,depthWrite:!1}));$0.frustumCulled=!1;vn.add($0);var F0=0;function ns(i,t,e,n,s,r=9){let a=new mt(e);for(let o=0;o<t;o++){let l=J0[F0=(F0+1)%Jo];l.l=l.m=.22+ae()*.5,l.g=r,l.p.copy(i),l.v.set(ae()-.5,ae()-.3,ae()-.5).normalize().multiplyScalar(n*(.25+ae())),s&&l.v.addScaledVector(s,n*(.4+ae()*.8)),l.c.copy(a).multiplyScalar(1.5+ae()*2.5)}}h(ns,"sparks");function Gy(i){for(let t=0;t<Jo;t++){let e=J0[t],n=t*6;if(e.l>0){e.l-=i,e.v.y-=e.g*i,e.p.addScaledVector(e.v,i),e.p.y<.015&&(e.p.y=.015,e.v.y*=-.35,e.v.x*=.6,e.v.z*=.6);let s=Math.max(0,e.l/e.m);Z0.set([e.p.x,e.p.y,e.p.z,e.p.x-e.v.x*.028,e.p.y-e.v.y*.028,e.p.z-e.v.z*.028],n),Ih.set([e.c.r*s,e.c.g*s,e.c.b*s,e.c.r*s*.1,e.c.g*s*.06,e.c.b*s*.04],n)}else Ih[n]&&Ih.fill(0,n,n+6)}Xo.attributes.position.needsUpdate=Xo.attributes.color.needsUpdate=!0}h(Gy,"stepSparks");var Nf=[];function Ps(i,t,e,n=.14){let s=Nf.find(r=>r.l<=0);s||(s={s:new ti(new Hn({map:mi,blending:Sn,depthWrite:!1,depthTest:!1,transparent:!0}))},vn.add(s.s),Nf.push(s)),s.s.position.copy(i),s.s.material.color.set(e),s.l=s.m=n,s.z=t,s.s.visible=!0}h(Ps,"flash");var Ff=h((i,t,e)=>{for(let n=0;n<t;n++)je.puff(i.clone().add(B((ae()-.5)*.2,(ae()-.5)*.2,(ae()-.5)*.2)),B((ae()-.5)*1.4,.3+ae()*1.3,(ae()-.5)*1.4).add(e||B()),ae()<.5?"#ff7a30":"#ffb468",.028+.035*ae(),.5+ae()*.6,1.2,1.5)},"ash"),ur=2.12,Gt="load",R=null,ze=0,Fi=0,Lh=0,K0=1,We=0,Is=B(),Rh=0,Ds=0,$o=!1,is=h(i=>{try{navigator.vibrate&&Wt.snd&&navigator.vibrate(i)}catch{}},"buzz"),Hy=[[["L"],["R"],["D"],["L","R"],["kick"],["U","D"],["L","R","D"]],[["L","R","L"],["R","U","R"],["L","lunge"],["U","spin"],["R","kick","L"],["lunge","L","R"]],[["L","R","L","R"],["lunge","R","lunge"],["spin","L","R"],["D","U","D"],["R","lunge","spin"],["U","D","lunge"],["kick","D","L"]]],Wy=[[1.12,.86],[1,.76],[.9,.68]],pa=.42,Xy=.54,qy=.15,Q0=[6,6,5],Oh=[2,2,1],Yy=[1.75,1.6,1.5],Gf={L:"L",R:"R",D:"U",U:"D"},j0={L:"parried",R:"recR",D:"recD",U:"recU"},tm=100,qo=2200,Hf=100,Zy=[{s:"LRL",n:"Crosswind",m:1.8},{s:"RLR",n:"Riptide",m:1.8},{s:"UDU",n:"Hammerfall",m:2.1},{s:"LRD",n:"Guillotine",m:2.4},{s:"RLU",n:"Skybreaker",m:2.4},{s:"LRUD",n:"Requiem",m:3.4}],gi=h((i,t="",e=900)=>{let n=Ht("#msg");n.textContent=i,n.className="on "+t,clearTimeout(gi.t),gi.t=setTimeout(()=>n.className="",e)},"msg"),ri=h(i=>{let t=Ht("#hint");i&&t.textContent!==i&&(t.textContent=i),t.classList.toggle("on",!!i)},"hint"),em=h(i=>{let t=i.clone().project(Pn);return[(t.x*.5+.5)*In,(-t.y*.5+.5)*Ln]},"proj");function fr(i,t,e=""){let[n,s]=em(i),r=document.createElement("b");r.className="num "+e,r.textContent=t,r.style.left=Dn(n+(ae()-.5)*60,44,In-44)+"px",r.style.top=Dn(s-20-ae()*36,70,Ln-200)+"px",Ht("#nums").append(r),setTimeout(()=>r.remove(),900)}h(fr,"num");function Jy(){R={hp:tm,g:Hf,mg:.35,bhp:qo,ph:0,poise:0,st:"intro",t:0,q:[],at:null,dodge:-9,block:!1,lock:0,par:null,seq:"",seqT:0,next:null,busy:0,blk:0,oh:0,def:0,push:0,parry:0,perf:0,hits:0,took:0,time:0,last:null},bt.root.position.set(0,0,0),J.root.position.set(0,0,ur);for(let i of[bt,J])i.add.forEach(t=>t.set(0,0,0)),i.av.forEach(t=>t.set(0,0,0));bt.play("guard",{fade:0}),J.play("guard",{fade:0}),Xf(!1),Rs.heat=0,ga=0,im(),pr()}h(Jy,"reset");var ga=0,Ls=!1,Wf=[],ln=null,Bh=h(i=>{Wf=i,ln=null,nm(),Ht("#hud").classList.add("cine")},"play3");function nm(){let i=Wf.shift();if(!i){ln=null,Gt==="fight"&&Ht("#hud").classList.remove("cine");return}ln={d:i[0],k:i[1],f:i[2],c:i[3],l:i[4],on:i[5],t:0,new:1},i[5]&&i[5]()}h(nm,"nextShot");var xe,ue=null,ma=0,ss="";var $y=h(async()=>{let i=J,t=["lfa","lha",...[1,2,3,4,5].flatMap(r=>[1,2,3].map(a=>`lf${r}${a}`))],e=i.l,n=await D0();ue={arm:Oo(i.on.armor.geometry,e,t),armFull:i.on.armor.geometry,helmG:i.on.helm.geometry,px:Oo(i.prox.geometry,e,t),pxFull:i.prox.geometry},ue.pxHead=Oo(i.prox.geometry,e,["head"]),ue.face=i.skin(n.g,n.m,!0),ue.faceHead=Oo(n.g,e,["head"]),ue.face.visible=!1,ue.st=Bo(.05,3);let s=i.L.larm.df;ue.st.position.copy(s).multiplyScalar(.03),ue.st.quaternion.setFromUnitVectors(B(0,1,0),s),i.b.lfa.add(ue.st),ue.nk=Bo(.058,5,.2),ue.nk.position.set(0,.045,.002),i.b.neck.add(ue.nk),ue.st.visible=ue.nk.visible=!1},"prep");function im(){ue&&(xe.reset(),Wf=[],ln=null,J.maim=0,J.on.armor.geometry=ue.armFull,J.on.helm.visible=!0,J.prox.geometry=ue.pxFull,ue.face.visible=ue.st.visible=ue.nk.visible=!1,ue.face.geometry=ue.faceFull||(ue.faceFull=ue.face.geometry),ya(),Us=ai=xa=0,ss="",ma=0)}h(im,"whole");var ts=h(()=>J.b.lfa.localToWorld(J.L.larm.df.clone().multiplyScalar(.05)),"elbow"),Ho=h(()=>J.L.larm.df.clone().transformDirection(J.b.lfa.matrixWorld),"outw");function Dh(i){if(J.maim)return;let t=J.on.armor,e=ts(),n=Ho(),s=As(t.userData.j);s.userData.u.uC.value[7].set("#050308"),s.userData.u.uBl.value=Wt.gore?.5:0;let r=Th(t,ue.arm.cut,e,s),a=Bo(.047,9);if(a.quaternion.setFromUnitVectors(B(0,1,0),n.clone().negate()),a.scale.setScalar(1.22),r.add(a),J.maim=1,J.on.armor.geometry=ue.arm.keep,J.prox.geometry=ue.px.keep,ue.st.visible=!0,xe.chunk(r,e,i?B(-.6,1,0):B(-1.5,3.1,-.9),i?B(2,1,3):B(-5,3,9),{r:.075,axis:n,bleed:1,snd:"fall",cut:n.clone().multiplyScalar(-.02)}),xe.emit(()=>J.b.lfa.localToWorld(J.L.larm.df.clone().multiplyScalar(.06)),330,i?1.2:3.4,2.7,()=>Ho().add(B(0,.25,-.1))),!i){let o=xe.chunks[xe.chunks.length-1],l=h(()=>o.o.localToWorld(o.cut.clone()),"cu");xe.sinew(ts,l,.045,12),xe.spray(e,150,B(-.4,.5,-.35),2.6,1.2),xe.spray(e,14,B(-.4,.8,-.2),2,3.2),xe.emit(ts,900,.5,2.4,()=>Ho().add(B(0,.5,-.1))),Bh([[2.3,.085,30,u=>e.clone().add(B(-.5+.12*u,.2-.08*u,-1.12+.16*u)),h(()=>ts().lerp(l(),.45),"mid")],[1.5,.26,36,u=>o.o.position.clone().add(B(-.62,.26,-1)),()=>o.o.position],[1.7,.55,36,u=>ts().add(B(-.42+.1*u,-.02,-1.12)),()=>ts().lerp(J.at("head",.02),.4)]]),Us=Math.max(Us,.42),ai+=.12}}h(Dh,"loseArm");function Of(i){if(!J.on.helm.visible)return;let t=J.on.helm,e=J.at("head",.09),n=As(t.userData.j),s=Th(t,t.geometry,e,n);if(t.visible=!1,ue.face.visible=!0,xe.chunk(s,e,i?B(.9,1.2,.4):B(1.9,3.4,.5),i?B(1,2,3):B(3,4,-11),{r:.13,bleed:0,snd:"helm"}),!i){let r=xe.chunks[xe.chunks.length-1],a=h(()=>J.at("head",.08),"hd");xe.spray(e.clone().add(B(0,.02,-.1)),70,B(.7,.5,-.3),2.4,.9),xe.emit(()=>a().add(B(0,.02,-.12)),300,.5,1.4,()=>B(.6,.4,-.4)),Bh([[1.9,.09,30,o=>e.clone().add(B(-.62+.16*o,.02,-1.1)),()=>a().lerp(r.o.position,Math.max(.12,.45-ln.t*.2))],[1.5,.3,38,o=>r.o.position.clone().add(B(-.6,.14,-.95)),()=>r.o.position]])}}h(Of,"loseHelm");function sm(){let i=J.at("head",.06);ue.face.updateMatrixWorld(!0);let t=Th(ue.face,ue.faceHead.cut,i,ue.face.material),e=Bo(.056,13,.2);e.position.set(0,-.085,0),e.rotation.x=Math.PI,e.scale.setScalar(1.2),t.add(e),ue.face.geometry=ue.faceHead.keep,J.prox.geometry=ue.pxHead.keep,ue.nk.visible=!0,xe.chunk(t,i,B(.85,1.75,-.5),B(-2.5,2,-5),{r:.115,bleed:1,snd:"step",cut:B(0,-.09,0)});let n=xe.chunks[xe.chunks.length-1],s=h(()=>J.b.neck.localToWorld(B(0,.055,.002)),"nk"),r=h(()=>n.o.localToWorld(n.cut.clone()),"cu");xe.sinew(s,r,.06,14),xe.spray(s(),150,B(.6,.4,-.15),2.6,1.2),xe.spray(s(),14,B(.5,.8,0),1.8,3.2),xe.emit(s,900,.5,2.4,()=>B(.25,1,-.1)),Bh([[2.7,.075,30,a=>s().add(B(-.86+.18*a,.16-.06*a,-.84)),()=>s().lerp(r(),.5).add(B(0,.03,0))],[1.7,.26,36,a=>n.o.position.clone().add(B(-.66,.05,-.8)),()=>n.o.position],[1.9,.9,50,a=>B(-1.9,.95,.15),()=>B(.05,.55,ur-.25)],[2.2,1,30,a=>n.o.position.clone().add(B(.98-.12*a,.2,.36)),()=>n.o.position.clone().add(B(0,.02,0))]]),xe.emit(()=>J.b.neck.localToWorld(B(0,.07,0)),320,2.6,3,()=>B(0,1,.1).transformDirection(J.b.neck.matrixWorld)),kt.play("sever",1,.95)}h(sm,"loseHead");var Us=0,ai=0,xa=0;function ya(){let i=Wt.gore?1:0,t=h((e,n,s)=>{let r=e.on[n];r&&(r.material.userData.u.uBl.value=s*i)},"u");t(J,"armor",Math.min(.8,Us)),t(J,"helm",Math.min(.6,Us*.8)),t(J,"sword",Math.min(.7,(R?R.took:0)*.09)),t(bt,"armor",Math.min(.55,ai*.8)),t(bt,"helm",Math.min(.45,ai*.5)),t(bt,"sword",Math.min(.85,xa)),t(bt,"shield",Math.min(.4,ai*.5))}h(ya,"soak");var Ky=h((i,t,e,n)=>{Wt.gore&&(xe.spray(i,t,e.clone().normalize(),n?4.4:3.1,n?1.15:.85),Us=Math.min(.8,Us+(n?.035:.014)),xa=Math.min(.85,xa+.045),ai=Math.min(.7,ai+.008),ya(),kt.play("gore",n?.8:.5))},"bleed");function Xf(i){Ls=i;let t=i?"#ff5a18":"#8a5cff";for(let e of["armor","helm","sword"])J.on[e]?.material.userData.u.uC.value[7].set(t).multiplyScalar(i?3.4:2.2);Fs.col.set(i?"#ff7a30":"#b9a8e8")}h(Xf,"ignite");function pr(){if(!R)return;Ht("#hp i").style.width=Dn(R.hp/tm*100,0,100)+"%",Ht("#gd i").style.width=Dn(R.g/Hf*100,0,100)+"%",Ht("#bhp i").style.width=Ht("#bhp u").style.width=Dn(R.bhp/qo*100,0,100)+"%",Ht("#bpo i").style.width=Dn(R.poise/8*100,0,100)+"%";let i=Ht("#bMag");i.style.setProperty("--k",R.mg),i.classList.toggle("rdy",R.mg>=1)}h(pr,"hud");function qf(i){for(let t of["hud","menu","end"])Ht("#"+t).hidden=t!==i}h(qf,"show");function Yf(){Zo(),qf("hud"),Jy(),Gt="intro",ze=0,Ht("#hud").classList.add("cine"),gi("","",1),Ht("#name").className="",kt.drone(4)}h(Yf,"start");function Zf(){Gt==="intro"&&(Gt="fight",ze=0,Ht("#hud").classList.remove("cine"),Ht("#name").className="",J.n==="roar"||J.play("guard",{fade:.3}),R.st="idle",R.t=.9,Qy=.35,R.t=1.1,Wt.seen||ri("A slash of light shows which way to swipe."))}h(Zf,"begin");var Qy=0;function O0(i){let t=Hy[R.ph],e;do e=N0(t);while(e===R.last&&t.length>1);R.last=e,R.q=[...e],R.first=1,R.rip=i,R.blk=0,R.fl=0,!Wt.seen&&R.parry<2&&(R.q=[N0(["L","R"])]),Jf()}h(O0,"combo");function Jf(){if(!R.q.length)return;let i=R.q.shift(),t=Qi[i],e=Wy[R.ph][R.first&&!R.rip?0:1]*(t.red?1.15:1)*(Wt.seen?1:1.2);R.first=R.rip=0,R.at=i,R.red=!!t.red,R.par=null,R.st="wind",R.fired=R.gl=R.ex=0,R.wt=e+(t.hit-t.wind),J.play(i,{warp:e,fade:.24}),lM(i,t.red),kt.wind(t.red),kt.armor(),mr(t.red)}h(Jf,"attack");function Ph(i){if(va(),mr(0),pr(),R.poise>=8)return tM();if(R.q.length){R.st="rec",R.t=i?.3:.16,R.red&&(R.t=Math.max(.12,Qi[R.at].len-J.t-.55));return}if(!R.def){R.st="idle",R.t=[.75,.5,.35][R.ph],R.settle=1;return}let t=R.def,e=t==="dodge"?R.at==="slam"||R.at==="D"?"stuck":"over":"re"+(j0[R.at]?R.at:"D");$f(e,Yy[R.ph]+(t==="perf"?.45:t==="parry"?.1:t==="dodge"?.15:-.45),t==="dodge"?.14:.05)}h(Ph,"after");function $f(i,t,e=.08){R.st="open",R.t=t,R.oh=0,R.blk=0,J.play(i,{fade:e}),Wt.seen||ri("Off balance! Swipe to strike!")}h($f,"openUp");function jy(){ri(""),R.st="idle",R.t=.8-R.ph*.1,R.blk=Oh[R.ph]-1,R.settle=0,J.play("regain",{fade:.12}),kt.effort(.45),kt.armor(.35),R.parry>=3&&!Wt.seen&&(Wt.seen=1,Zo())}h(jy,"regain");function tM(i="Guard broken"){R.poise=0,R.q=[],R.st="broken",R.t=3.6,va(),mr(0),J.play("broken",{fade:.06}),kt.brk(),gi(i,"good",1200),_a(.5,.3),We=.5,Ds=1,Ps(J.at("chest"),3.4,"#ffd9a0",.3),pr()}h(tM,"breakB");var B0=new mt;function mr(i){B0.set(i?"#ff2008":Ls?"#ff5a18":"#8a5cff"),J.on.sword?.material.userData.u.uC.value[7].copy(B0).multiplyScalar(i?6:Ls?3.4:2.2),Fs.col.set(i?"#ff4020":Ls?"#ff7a30":"#b9a8e8"),Ht("#hud").classList.toggle("dng",!!i)}h(mr,"edge");var _a=h((i,t)=>{Lh=i,K0=t},"slow"),eM=h(()=>J.blade(.45).lerp(bt.blade(.6),.5),"mid");function nM(){let i=Qi[R.at],t=i.red?R.at==="slam"?21:18:11+R.ph*1.25,e=J.blade(.8).sub(Fs.h[3]?.[2]||J.blade(.8)).normalize();if(R.fired=1,R.def=0,ze-R.dodge<.5&&ze-R.dodge>=.03)return R.def="dodge",R.poise+=.8,R.mg=Math.min(1,R.mg+.04),fr(bt.at("head",.2),"Dodged","soft"),ze-R.dodge<.2&&(_a(.28,.35),R.poise+=.6),Ph();if(R.par&&!i.red){let r=R.par.perf,a=eM();R.def=r?"perf":"parry",z0(1),R.parry++,r&&R.perf++,R.poise+=r?2.3:1.35,R.mg=Math.min(1,R.mg+(r?.12:.07)),ns(a,r?80:46,r?"#ffe3a0":"#ffb066",r?8:6),Ps(a,r?2.2:1.3,r?"#fff0c8":"#ffb27a",.13),je.flashAt(a,{a:"#ffc080"},r?34:20),kt.clash(r),Fi=r?.1:.055,We=r?.42:.28,Ds=r?.7:.35,is(r?[18,20,22]:16),fr(a,r?"Perfect":"Parry",r?"crit":"");let o={L:1,R:-1,D:0,U:0}[R.at];return bt.knock(-60,o*70,o*-40,r?.5:1),Is.set(-o*.05,.02,-.03),J.play(j0[R.at],{fade:.05}),r&&_a(.22,.4),Ph(1)}if(R.block&&R.g>0&&!i.red){R.def="block",R.g-=24,R.hp-=t*.08,R.poise+=.45,bt.play("blockHit",{fade:.03,then:h(()=>R.block&&bt.play("block",{fade:.05}),"then")});let r=bt.shield.getWorldPosition(B()).add(B(0,0,.14));return ns(r,36,"#ffcf9a",5,B(0,.2,-.3)),Ps(r,1.2,"#ffc890"),kt.block(),Fi=.05,We=.36,is(18),Is.set(0,-.03,-.07),R.busy=.22,R.g<=0&&(R.def=0,R.g=0,R.block=!1,bt.play("hurt",{fade:.05}),R.busy=.8,gi("Shield thrown wide","bad"),Ht("#bBlk").classList.remove("dn")),Ph()}R.hp-=t,R.took++,R.seq="",R.next=null,R.block=!1,Ht("#bBlk").classList.remove("dn");let n=bt.at("chest");fr(n,"-"+Math.round(t),"bad"),kt.hurt(),z0(0),ns(n,14,"#ffb070",5,e),Wt.gore&&xe.spray(n,20,e.clone().multiplyScalar(.6).add(B(0,.3,.2)),2.8,.8),ai=Math.min(.7,ai+.05),ya(),Ps(n,1.6,"#ff6a3a"),Fi=.08,We=.62,is(50);let s={L:1,R:-1}[R.at]||0;if(bt.knock(-180,s*160,s*90),Is.set(-s*.12,0,-.12),Bf=1,bt.play("hurt",{fade:.04,speed:1.15}),R.busy=.46,R.hp<=0)return rM();Ph()}h(nM,"impact");var Bf=0;function Kf(i){if(!ln){if(Gt==="kneel")return am();if(Gt==="fight"){if(Ii.start(),R.st==="wind"){if(R.lock>ze||R.block||R.par)return;let t=J.toHit();if(R.red){R.lock=ze+.3,fr(bt.at("head",.2),"Dodge it","soft");return}if(t<.015)return;let e=i===Gf[R.at];e&&t<=Xy?(R.par={perf:t<qy},bt.play("p"+i,{fade:.07,speed:Dn(.07/Math.max(.03,t),.3,1.6)}),R.busy=.2,kt.whoosh(1.2)):(bt.play(i,{fade:.07,speed:1.25}),kt.whoosh(1.05),R.lock=ze+.3,R.busy=.34,fr(bt.at("head",.2),e?"Too early":"Wrong way","soft"));return}if(!R.block){if(R.busy>.1){R.busy<.34&&(R.next=i);return}rm(i)}}}}h(Kf,"swipe");function rm(i){R.next=null,bt.play(i,{fade:bt.n==="guard"?.08:.11,speed:1.18}),R.busy=.37,R.land=i,kt.whoosh(1),R.st==="idle"&&J.maim&&i==="L"&&!R.fl?(R.fl=1,R.st="open",R.t=.5,R.oh=Q0[R.ph]-2,J.play("gR",{fade:.16})):R.st==="idle"&&J.n!=="roar"&&(R.st="ward",R.t=.62,J.play("g"+i,{fade:.09}),kt.armor(.25))}h(rm,"cutNow");function iM(i){if(R.land=null,!["idle","rec","ward","open","broken"].includes(R.st))return;let t=R.st==="open"||R.st==="broken",e={L:B(1,.1,.2),R:B(-1,.1,.2),D:B(0,-.8,.2),U:B(0,1,.2)}[i];if(!t){let d=R.st==="ward"?J.blade(.42).lerp(bt.blade(.75),.5):J.at("chest",.05).lerp(bt.blade(.8),.45);kt.guard(),ns(d,48,"#ffc890",6,B(0,.2,-.8)),Ps(d,1.2,"#ffcf98",.1),bt.play("bounce",{fade:.04}),bt.knock(-70,0,0),R.busy=.34,R.next=null,Fi=.05,We=.3,is(14),Is.set(0,.01,-.05),R.seq="",R.push+=.05,fr(d,"Blocked","soft"),R.st==="ward"&&(R.blk++,R.blk>=Oh[R.ph]&&(R.t=.16),Wt.seen||ri("It is blocking. Wait for its swing, then parry!"));return}let n=J.at("chest",.05).lerp(bt.blade(.8),.45);ze-R.seqT>1.2&&(R.seq=""),R.seqT=ze,R.seq=(R.seq+i).slice(-4);let s=Zy.filter(d=>R.seq.endsWith(d.s)).sort((d,f)=>f.s.length-d.s.length)[0],r=ae()<.1,a=(s?s.m:1)*(r?1.7:1)*(R.st==="broken"?1.4:1),o=R.ph===2&&i==="D";o&&(a*=1.6),s&&(gi(s.n,"combo",850),R.seq="",kt.combo()),R.hits++,R.oh++;let l=s||r;if(Ky(n,l?46:18,e.clone().add(B(0,.15,-.35)),l),o){let d=J.at("head",.08);xe.spray(d,Wt.gore?16:0,B(0,.3,-1),2.6,.7)}Fi=l?.09:.045,We=l?.5:.26,Ds=l?.6:.2,is(l?28:10),kt.flesh(l),(l||ae()<.4)&&kt.grunt(l?.8:.5),ns(n,l?34:13,Ls?"#ff9a4a":"#ffd2a0",l?8:5.5,e),Wt.gore||Ff(n,l?34:14,e.clone().multiplyScalar(1.6)),Ps(n,l?1.8:.9,"#ffdcb0",.1),J.play(R.st==="broken"?"k"+i:l?"stum":"h"+i,{fade:.045});let c={L:-1,R:1}[i]||0,u={D:120,U:-140}[i]||-40;J.knock(u,c*120,c*-60,l?1.2:.8),R.push+=l?.16:.07,Is.set(c*.03,i==="D"?-.03:i==="U"?.03:0,.05),R.mg=Math.min(1,R.mg+.022),R.st==="open"&&(R.t=Math.max(R.t,.42),R.oh>=Q0[R.ph]&&(R.t=l?.5:.26)),Qf(17*a*(.92+ae()*.16),n,l||o?"crit":"")}h(iM,"land");function Qf(i,t,e){if(Gt!=="fight")return;if(R.bhp-=i,fr(t,Math.max(1,Math.round(i)),e),pr(),R.bhp<=0){R.bhp=0,pr(),Dh(1),Of(1),Gt="kneel",ze=0,va(),mr(0),J.play("kneel",{fade:.08}),kt.brk(),_a(.8,.25),We=.5,gi("Finish it","good",1600),ri("Swipe any way to end it"),bt.play("guard",{fade:.3});return}let n=R.bhp<qo*.34?2:R.bhp<qo*.67?1:0;n>R.ph&&(R.ph=n,R.q=[],R.st="roar",R.t=2.5,R.poise=0,R.shout=0,va(),mr(0),ri(""),R.busy=Math.min(R.busy,.3),n===1?(Dh(),J.play("maim",{fade:.05}),ss="arm",ma=0,kt.play("sever",1),kt.play("grunt",1,.72,.12),gi("Arm severed","bad",1700)):(Dh(1),Of(),J.play("bare",{fade:.05}),ss="helm",ma=9,kt.play("perfect",.9,.8),kt.play("sever",.6,1.2),gi("")),R.t=J.c.len-.15,Fi=0,We=.25,Ds=.3,is([30,40,60]))}h(Qf,"hitB");function Yo(i){ln||Gt!=="fight"||R.busy>.16||ze-R.dodge<.55||(Ii.start(),R.block&&Ns(!1),R.dodge=ze,R.busy=.5,R.next=null,R.land=null,bt.play(i<0?"dL":"dR",{fade:.04,speed:1.08}),kt.whoosh(.8),kt.armor(.4),is(6))}h(Yo,"dodge");function Ns(i){Gt!=="fight"||!R||i===R.block||i&&(R.g<=4||R.busy>.22)||(R.block=i,Ht("#bBlk").classList.toggle("dn",i),bt.play(i?"block":"guard",{fade:i?.07:.14}),i&&kt.armor())}h(Ns,"block");function jf(){ln||Gt!=="fight"||R.mg<1||R.busy>.2||["roar"].includes(R.st)||(R.block&&Ns(!1),R.mg=0,R.busy=.95,R.cast=0,bt.play("cast",{fade:.07}),je.begin(Es[Wt.ring]),kt.magic(),pr())}h(jf,"cast");var sM=h(()=>bt.hand?bt.b.lha.localToWorld(bt.hand.l.ctr.clone()).add(B(0,.05,.1)):B(),"fist");function am(){Gt!=="kneel"||ze<.35||(Gt="kill",ze=0,ri(""),Ht("#hud").classList.add("cine"),bt.play("kill",{fade:.12}),Ui=0,kt.whoosh(.6))}h(am,"finish");var Ui=0;function rM(){Gt="dead",ze=0,pr(),va(),mr(0),ri(""),bt.play("die",{fade:.06}),J.play("guard",{fade:.4}),kt.die(),_a(1.1,.35),Ht("#hud").classList.add("cine")}h(rM,"die");function k0(i){Gt="end",qf("end");let t=Math.round(R.time);i&&(Wt.wins++,Wt.seen=1,(!Wt.best||t<Wt.best)&&(Wt.best=t)),Zo(),Ht("#end h2").textContent=i?"Oblivion falls":"You fell",Ht("#sub").textContent=i?`Won in ${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`:`It had ${Math.ceil(R.bhp/qo*100)}% left`,Ht("#stats").innerHTML=[["Parries",R.parry],["Perfect",R.perf],["Hits landed",R.hits],["Hits taken",R.took]].map(([e,n])=>`<div><b>${n}</b><span>${e}</span></div>`).join(""),Ht("#again").textContent=i?"Fight again":"Try again"}h(k0,"end");var Ni=0;function om(i){let t=Math.min(i,.05);if(Fi>0&&(Fi-=i,t*=.03),Lh>0&&(Lh-=i,t*=K0),ln){Fi=Lh=0;let s=Math.min(1,ln.t/.1);t=Math.min(i,.05)*ln.k}if(ze+=t,Ni+=t,R&&Gt==="fight"&&(R.time+=t,R.busy=Math.max(0,R.busy-t),R.mg=Math.min(1,R.mg+t*.022),R.block||(R.g=Math.min(Hf,R.g+t*9))),bt.anim(t),J.anim(t),Gt==="intro"&&(ze>1.7&&!R.r1&&(R.r1=1,J.play("roar",{fade:.3})),ze>2.5&&!R.r2&&(R.r2=1,kt.roar(),We=.7,Ht("#name").className="on"),ze>4.6&&Zf()),Gt==="fight"&&aM(t),Gt==="kill"){if(!Ui&&bt.t>=oa.kill.hit){Ui=1;let s=J.at("chest",-.05);J.play("impaled",{fade:.04}),Wt.gore&&xe.spray(J.at("chest",-.05),50,B(0,.1,1),4,1),Wt.gore&&xe.spray(J.at("chest",-.05),16,B(0,.2,-1),2.5,.8),xa=.85,ai=Math.min(.7,ai+.12),ya(),kt.stab(),ns(s,90,"#ffb060",7,B(0,.3,1.2)),Wt.gore||Ff(s,60,B(0,.5,2)),Ps(s,2.6,"#ffd0a0",.2),We=.4,Fi=0,Bh([[1.7,.14,32,r=>J.at("chest",-.02).add(B(-1.22+.16*r,.12,-.62)),()=>J.at("chest",-.04).add(B(0,0,-.1))]]),is(60)}if(Ui===1&&bt.t>1.45){Ui=2,xe.emit(()=>J.at("chest",-.05).add(B(0,0,-.16)),260,1,1.6,()=>B(-.3,.2,-1));let s=J.at("chest");kt.play("grunt",.8,.75,.1),ns(s,16,"#ffc890",5,B(-1,.4,-.4)),Wt.gore||Ff(s,50,B(-1,.6,-.6)),kt.play("hit",.9,.8)}if(Ui===2&&bt.t>=oa.kill.cut&&(Ui=2.5,J.play("topple",{fade:.05}),sm(),kt.play("hitbig",.8,.8),We=.3,is([40,30,70])),Ui===2.5&&J.t>1.4){if(Ui=3,Wt.gore){let s=J.b.neck.localToWorld(B(0,.1,0));xe.splat(s.x,s.z,1.1,6),xe.splat(s.x+.2,s.z-.12,.8,8),xe.splat(s.x-.15,s.z+.1,.7,7)}kt.fall(),kt.play("slam",.6),We=.6,ga=0,Xf(!1);for(let s of["armor","helm","sword"])J.on[s].material.userData.u.uC.value[7].set("#1a0a06");for(let s=0;s<40;s++)je.puff(B((ae()-.5)*1,.05,ur-.4+(ae()-.5)*1.6),B((ae()-.5)*1.5,.4+ae(),(ae()-.5)*1.5),"#8a7a68",.22,1.1,.3,1.5)}Ui===3&&!ln&&k0(!0)}if(Gt==="dead"&&ze>2.1&&k0(!1),R&&(Gt==="fight"||Gt==="kneel"||Gt==="kill"||Gt==="intro")){let s=Gt==="fight"&&(R.st==="open"||R.st==="broken"),r=Gt==="kill"?.5:Gt==="kneel"?.16:s?.3:0;R.push=Math.min(R.push,s?.42:.2),R.push*=Math.exp(-t*(s?.7:Gt==="fight"?2.4:7)),J.root.position.z=He(J.root.position.z,ur+R.push,1-Math.exp(-t*16)),bt.root.position.z=He(bt.root.position.z,r+(s?R.push*.9:0),1-Math.exp(-t*(Gt==="kill"?9:6.5)))}if(R&&R.cast!=null){let s=R.cast;R.cast+=t;let r=sM();if(je.c&&je.charge(t,Dn(R.cast/.36,0,1),r,bt.root.position.clone()),s<.4&&R.cast>=.4){let a=J.root.position.clone();a.y=0,je.release(r,a);let o=Es[Wt.ring].t;R.cw=[.35,.5,.7,1.3,2.4][o],We=.3}if(R.cw!=null&&R.cast>.4+R.cw){let a=R.cw;if(R.cw=null,R.cast=null,Gt==="fight"){let o=[90,120,155,190,250][Es[Wt.ring].t];J.knock(-240,60,0,1.3),Qf(o,J.at("chest",.2),"crit"),Gt==="fight"&&R.st!=="broken"&&R.st!=="roar"&&(R.q=[],va(),mr(0),$f("stum",1.9,.05),kt.grunt(.8),R.push+=.2)}}}Y0.step(bt,["L","R","D","U","kill"].includes(bt.n)&&bt.n!=="kill"&&bt.t>.14&&bt.t<.36,t);let e=J.t-(J.c.wind||9);Fs.step(J,e>0&&e<.4,t),Ls&&ae()<t*60&&je.puff(J.blade(ae()),B((ae()-.5)*.3,.5+ae()*.8,(ae()-.5)*.3),ae()<.6?"#ff6a1c":"#ffc070",.09+.1*ae(),.45,-.6),bt.cape.update(t),J.cape.update(t),Rs.heat=He(Rs.heat,ga,1-Math.exp(-i*1.4)),Rs.update(t),ff.glow.value=.9+.25*Math.sin(Ni*2.4),oi.color.set("#ffe0bf").lerp(new mt("#ff9a60"),Rs.heat*.6),Vf.color.set("#bfe0e6").lerp(new mt("#ff6a30"),Rs.heat*.8),je.update(t),Gy(t),xe.on=!!Wt.gore,xe.eye=ln?Pn.position:null,zf.strength=ln?.1:.3,xe.update(t),J.maim&&Wt.gore&&Gt==="fight"&&ae()<t*9&&(xe.drop(ts(),Ho().multiplyScalar(.4),.5+ae()*.6),ae()<.25&&kt.play("spurt",.18)),ma>0&&(ma-=i,ss==="arm"&&ma<=0&&(ss=""));for(let s of Nf)if(s.l>0){s.l-=i;let r=s.l/s.m;s.s.scale.setScalar(s.z*(1.25-r*.5)),s.s.material.opacity=r,s.s.visible=s.l>0}lm(i),cM(),Go.uniforms.t.value=Ni%7,Bf*=Math.exp(-i*3.2);let n=R&&Gt==="fight"&&R.hp<30;n&&(R.hb=(R.hb||0)-i,R.hb<0&&(R.hb=1,kt.heart())),Go.uniforms.h.value=Math.max(Bf,n?.28+.12*Math.sin(Ni*6):0),Go.uniforms.f.value=je.flash*.16,Go.uniforms.z.value=Math.max(0,Ds-.32)*.85}h(om,"step");function aM(i){if(R.land&&bt.n===R.land&&bt.t>=oa[R.land].hit&&iM(R.land),Gt!=="fight")return;if(R.next&&R.busy<=.1&&rm(R.next),R.t-=i,R.st==="idle")R.settle&&J.t>=J.c.len-.5&&!J.c.loop&&(R.settle=0),R.t<=0&&O0(R.blk>0);else if(R.st==="ward")R.t<=0&&(R.blk>=Oh[R.ph]?(kt.effort(.6),O0(1)):(R.st="idle",R.t=.45-R.ph*.1));else if(R.st==="wind"){let e=R.at,n=Qi[e],s=J.toHit();!R.wh&&J.t>=n.wind&&(R.wh=1,kt.heavy()),!R.gl&&s<=pa&&!n.red&&(R.gl=1,kt.glint(),Ps(J.blade(.8),.55,"#fff1d0",.22),ns(J.blade(.8),10,"#fff0d0",2.2)),!R.ex&&s<.3&&(R.ex=1,ae()<.6&&kt.effort(.4)),!Wt.seen&&!n.red&&s<pa-.03&&s>.03&&!R.par&&R.parry<3&&(_a(.03,.25),ri("Swipe now, along the slash!")),n.red&&!Wt.seen&&ri("Red blade: it can\u2019t be blocked. Tap a dodge button!"),J.t>=n.hit&&!R.fired&&(R.wh=0,nM())}else R.st==="rec"?R.t<=0&&Jf():R.st==="open"||R.st==="broken"?R.t<=0&&(R.st==="broken"?(J.play("rise",{fade:.12}),R.st="idle",R.t=.85,R.blk=Oh[R.ph]-1):jy()):R.st==="roar"&&(ss==="helm"&&J.t>.95&&!R.look&&(R.look=1,kt.play("growl",.5,1.1),kt.play("drum",.6,.8)),!R.shout&&J.t>=J.c.hit&&(R.shout=1,ss="",kt.roar(),We=1,Ds=1,ga=R.ph===2?.6:.2,gi(R.ph===2?"Oblivion, unmasked":"He fights on","bad",1500),bt.knock(-120,0,0),R["h"+R.ph]||(R["h"+R.ph]=1,ri(R.ph===2?"His head is bare: swipe down at it":"No arm, no guard: swipe left"),setTimeout(()=>ri(""),5200)),Wt.gore&&xe.spray(ts(),30,Ho(),3,1)),R.t<=0&&(R.st="idle",R.t=.4));let t=Qi[J.n];if(t?.slam&&J.t>=t.slam&&!J.tr&&(J.n==="slam"||J.n==="D")){J.tr=1;let e=J.root.position.clone().add(B(0,.02,J.n==="slam"?-1.75:-1.6)),n=J.n==="slam";if(n||J.n==="D"&&R.st!=="broken"){kt.slam(),We=Math.max(We,n?.85:.4),je.shock(e,Ls?xh[0]:{a:"#c8b090"},n?2.6:1.2,.6),ns(e.clone().setY(.06),n?70:30,"#ffc080",n?7:5);for(let s=0;s<(n?26:10);s++)je.puff(e.clone().add(B((ae()-.5)*.6,.05,(ae()-.5)*.6)),B((ae()-.5)*3,.5+ae()*1.6,(ae()-.5)*3),"#6b6157",.2+.15*ae(),.8,1.5,2);if(n&&Ls)for(let s=0;s<7;s++)je.column(e.clone().add(B((s-3)*.42,0,-.1-Math.abs(s-3)*.1)),xh[0],1.5,.22,0,s%4*.05,.8)}}}h(aM,"think");var Pf=B(0,1.4,-3),If=B(0,1.3,2),mn=B(),Jn=B(),Vo=50;function lm(i){let t=7,e=On?56:44,n=bt.p[0],s=bt.root.position.z;if(Gt==="menu"||Gt==="load"){let o=.35+Math.sin(Ni*.12)*.25,l=On?0:1,c=On?5.9:4;mn.set(Math.sin(o)*c,1.35,Math.cos(o)*c),Jn.set(0,.97,0),e=On?42:34;let u=Ht("#sheet").getBoundingClientRect();Pn.setViewOffset(In,Ln,On?0:In*.2,On?u.height*.5-10:0,In,Ln),t=4}else if(Pn.clearViewOffset(),Gt==="intro"){let o=Af(Dn(ze/4.4,0,1));mn.set(He(1.9,-.8,o),He(.45,1.95,o),He(ur-1.9,-2.5,o)),Jn.set(He(0,-.05,o),He(1.75,1.35,o),ur-.2),e=On?50:40,t=5}else if(Gt==="kill"){let o=Af(Dn(ze/3.6,0,1));mn.set(He(-2.3,-2.2,o),He(1.15,1.3,o),He(.6,-.25,o)),Jn.set(He(0,-.15,o),He(1.15,.62,o),He(1.55,1.45,o)),e=On?58:42,t=5}else if(Gt==="dead"||Gt==="end"&&R.hp<=0)mn.set(-1.7,.75,-1.5),Jn.set(0,.7,.7),t=1.8,e=On?58:44;else if(Gt==="end")mn.set(-1.5,1.3,2.9),Jn.set(0,1.2,.3),t=1.4,e=On?54:40;else{let o=J.at("head").y;if(mn.set(-.8+n*.78,1.92,-2.35+s*.5),Jn.set(-.02+n*.34,1.22+(o-1.9)*.16,1.5),R.st==="wind"){let l=Qi[R.at],c=Dn(J.t/(l.wind||1),0,1);mn.z+=.16*c,mn.y-=.06*c,(R.at==="slam"||R.at==="D")&&(Jn.y+=.14*c)}if(ss==="arm"){let l=ts();mn.set(-1.3,1.6,-.75),Jn.set(He(0,l.x,.55),He(1.5,l.y,.5),ur-.15),e-=10,t=11}else if(ss==="helm"&&J.t>.5){let l=J.at("head",.08);mn.set(l.x-.4,l.y+.02,l.z-1.02),Jn.set(l.x+.03,l.y-.05,l.z),e=On?42:30,t=4.2}else(R.st==="open"||R.st==="broken"||Gt==="kneel")&&(mn.z+=.16,mn.x-=.36,mn.y-=.1,Jn.x-=.02,e-=2)}if(ln){let o=ln;o.t+=i;let l=Af(Dn(o.t/o.d,0,1));mn.copy(o.c(l)),mn.y=Math.max(mn.y,.1),Jn.copy(o.l(l)),e=o.f*(On?1.22:1)-3*l,o.new&&(o.new=0,Pf.copy(mn),If.copy(Jn),Vo=e),t=9,o.t>=o.d&&(nm(),ln||(Vo=60))}let r=1-Math.exp(-i*t);Pf.lerp(mn,r),If.lerp(Jn,r),Vo=He(Vo,e-Ds*3.2,1-Math.exp(-i*14)),Ds*=Math.exp(-i*7),Is.multiplyScalar(Math.exp(-i*9)),We=Math.max(0,We-i*1.5);let a=(We*We+je.shake*je.shake*.5)*.07;Pn.position.copy(Pf).add(Is).add(B(Math.sin(Ni*71)*a,Math.sin(Ni*83+1)*a,Math.sin(Ni*67+2)*a*.5)).add(B(Math.sin(Ni*.9)*.012,Math.sin(Ni*1.3)*.01,0)),Rh=He(Rh,Gt==="fight"?bt.p[0]*-.05+Is.x*.5:0,1-Math.exp(-i*9)),Pn.up.set(Math.sin(Rh),Math.cos(Rh),0),Pn.lookAt(If),bt.root.visible=!(ln&&Gt==="fight"),Pn.fov=Vo,Pn.updateProjectionMatrix(),je.pts.material.uniforms.h.value=Ln*es/(2*Math.tan(Pn.fov*Math.PI/360))}h(lm,"camera");var Zt={a:0,on:0,p:0},oM={L:Math.PI,R:0,U:-Math.PI/2,D:Math.PI/2};function lM(i,t){Zt.on=!t&&Wt.hints,Zt.red=t,Zt.d=Gf[i],Zt.p=0,Zt.now=0,Zt.nt=0,Zt.f=0,Zt.on&&(Zt.a=0)}h(lM,"cueOn");function va(){Zt.on=0}h(va,"cueOff");function z0(i){Wt.hints&&!Zt.red&&(Zt.f=1,Zt.ok=i,Zt.on=0)}h(z0,"cueHit");function cM(){if(R&&R.st==="wind"&&Gt==="fight"){let e=J.toHit();Zt.p=Dn(1-(e-pa)/Math.max(.1,R.wt-pa),0,1),Zt.now=e<=pa,Zt.to=e,R.par&&(Zt.now=2)}let[i,t]=em(J.at("chest",.02));Zt.x==null||Zt.a<.05?(Zt.x=i,Zt.y=t):(Zt.x=He(Zt.x,i,.12),Zt.y=He(Zt.y,t,.12))}h(cM,"tele");function ji(i,t,e,n,s){let a=[],o=[];for(let l=0;l<=26;l++){let c=t+(e-t)*l/26,u=n*Math.pow(Math.sin(Math.PI*Math.pow(c,.78)),.85)*(.45+.55*c),d=(c-.5)*s,f=-Math.sin(Math.PI*c)*s*.085;a.push([d,f-u*.62]),o.push([d,f+u*.38])}i.beginPath(),a.forEach((l,c)=>c?i.lineTo(...l):i.moveTo(...l));for(let l of o.reverse())i.lineTo(...l);i.closePath()}h(ji,"stroke");function hM(i,t){if(Zt.a=Dn(Zt.a+(Zt.on?t/.14:-t/.12),0,1),Zt.now&&(Zt.nt+=t),Zt.f>0&&(Zt.f-=t/.26),Zt.a<=0&&Zt.f<=0)return!1;let e=Math.min(In,Ln)*(On?.62:.58),n=e*.052,s=Zt.a*Zt.a*(3-2*Zt.a);i.save(),i.translate(Zt.x,Zt.y),i.rotate(oM[Zt.d]),Zt.d==="L"&&i.scale(1,-1);let r=h((a,o,l)=>{let c=i.createLinearGradient((a-.5)*e,0,(o-.5)*e,0);for(let[u,d]of l)c.addColorStop(u,d);return c},"gr");if(Zt.f>0){let a=Zt.f,o=1-a;i.globalAlpha=a*a,Zt.ok?(i.fillStyle="rgba(255,214,140,.35)",ji(i,0,1,n*(2.2+o*4),e*(1+o*.5)),i.fill(),i.fillStyle="#fffaf0",ji(i,o*.6,1,n*(1.3-o*.7),e*(1+o*.5)),i.fill()):(i.fillStyle="#7d1a10",ji(i,0,1,n*1.2,e),i.fill())}else{let a=.04+.96*Zt.p,o=Zt.now?Math.min(1,Zt.nt/.07):0;if(i.globalAlpha=s,i.fillStyle="rgba(8,7,6,.50)",ji(i,0,1,n*2.1,e*1.04),i.fill(),i.fillStyle="rgba(224,216,200,.30)",ji(i,0,1,n,e),i.fill(),a>.05&&(i.fillStyle=r(Math.max(0,a-.75),a,[[0,"rgba(196,186,168,0)"],[.6,"rgba(226,216,196,.75)"],[1,"#fff6e2"]]),ji(i,0,a,n*1.05,e),i.fill()),o){let f=Math.max(0,1-Zt.nt/.3);i.globalAlpha=s*.45*f,i.fillStyle="#ffcf7a",ji(i,0,1,n*(1.6+(1-f)*4.5),e*(1+(1-f)*.16)),i.fill(),i.globalAlpha=s*o,i.fillStyle="rgba(255,190,96,.35)",ji(i,0,1,n*2.3,e*1.03),i.fill(),i.fillStyle=r(0,1,[[0,"rgba(255,200,120,.10)"],[.5,"#ffd78c"],[1,"#fffdf6"]]),ji(i,0,1,n*1.25,e),i.fill()}let l=(a-.5)*e,c=-Math.sin(Math.PI*a)*e*.085,u=n*(o?3.4:2.1);i.globalAlpha=s*(o?1:.85);let d=i.createRadialGradient(l,c,0,l,c,u);d.addColorStop(0,"rgba(255,250,236,.95)"),d.addColorStop(.25,"rgba(255,220,150,.45)"),d.addColorStop(1,"rgba(255,190,100,0)"),i.fillStyle=d,i.fillRect(l-u,c-u,u*2,u*2)}return i.restore(),!0}h(hM,"drawCue");var si=null,Rn=[],uM=h(i=>i.target.closest("button,.panel,dialog"),"ui");addEventListener("pointerdown",i=>{if(Ii.start(),!uM(i)){if(Gt==="intro"&&ze>.4){Zf();return}si={x:i.clientX,y:i.clientY,id:i.pointerId,last:null},Rn=[[i.clientX,i.clientY,performance.now()]]}},{passive:!0});addEventListener("pointermove",i=>{if(!si||i.pointerId!==si.id)return;Rn.push([i.clientX,i.clientY,performance.now()]);let t=i.clientX-si.x,e=i.clientY-si.y;if(Math.hypot(t,e)>Math.min(In,Ln)*.085){let n=Math.abs(t)>Math.abs(e)?t>0?"R":"L":e>0?"D":"U";n!==si.last&&(si.last=n,Kf(n)),si.x=i.clientX,si.y=i.clientY}},{passive:!0});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{si&&t.pointerId===si.id&&(si=null)});document.addEventListener("touchmove",i=>{i.target.closest(".scr")||i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());var hr=Ht("#trail"),Di=hr.getContext("2d"),V0=0;function Wo(){let i=performance.now(),t=Math.min(.05,(i-V0)/1e3);V0=i;let e=Math.min(2,devicePixelRatio||1);if(Rn=Rn.filter(n=>i-n[2]<170),(hr.width!==In*e|0||hr.height!==Ln*e|0)&&(hr.width=In*e|0,hr.height=Ln*e|0),Di.setTransform(1,0,0,1,0,0),Wo.d&&Di.clearRect(0,0,hr.width,hr.height),Di.setTransform(e,0,0,e,0,0),Wo.d=Gt==="fight"&&!$o?hM(Di,t):!1,Rn.length>2){Wo.d=!0;for(let[n,s,r]of[[11,.16,"255,190,120"],[4.5,.75,"255,244,226"]]){let a=[],o=[];for(let l=0;l<Rn.length;l++){let c=Rn[Math.max(0,l-1)],u=Rn[Math.min(Rn.length-1,l+1)],d=u[0]-c[0],f=u[1]-c[1],p=Math.hypot(d,f)||1,m=1-(i-Rn[l][2])/170,M=n*m*Math.min(1,(Rn.length-1-l)/2+.15);a.push([Rn[l][0]-f/p*M,Rn[l][1]+d/p*M]),o.push([Rn[l][0]+f/p*M,Rn[l][1]-d/p*M])}Di.fillStyle=`rgba(${r},${s})`,Di.beginPath(),a.forEach((l,c)=>c?Di.lineTo(...l):Di.moveTo(...l));for(let l of o.reverse())Di.lineTo(...l);Di.fill()}}}h(Wo,"drawTrail");var kh=h((i,t,e)=>{let n=Ht(i);if(n.addEventListener("pointerdown",s=>{if(t(),e)try{n.setPointerCapture(s.pointerId)}catch{}}),e)for(let s of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(s,e)},"dn");kh("#bL",()=>Yo(-1));kh("#bR",()=>Yo(1));kh("#bBlk",()=>Ns(!0),()=>Ns(!1));kh("#bMag",jf);addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase();t==="a"&&Yo(-1),t==="d"&&Yo(1),t==="s"&&Ns(!0),t==="e"&&jf(),t==="escape"&&Ko(!$o);let e={arrowup:"U",arrowdown:"D",arrowleft:"L",arrowright:"R"}[t];e&&R&&Gt!=="menu"&&(i.preventDefault(),Kf(e))});addEventListener("keyup",i=>{i.key.toLowerCase()==="s"&&Ns(!1)});function Ko(i){["fight","kneel","intro"].includes(Gt)&&($o=i,i?Ht("#pause").showModal():Ht("#pause").close(),Ns(!1))}h(Ko,"pause");Ht("#bPause").onclick=()=>Ko(!0);Ht("#resume").onclick=()=>Ko(!1);Ht("#pause").addEventListener("cancel",()=>$o=!1);document.addEventListener("visibilitychange",()=>{document.hidden&&Ko(!0)});Ht("#quit").onclick=()=>{Ko(!1),zh()};Ht("#again").onclick=()=>Yf();Ht("#toMenu").onclick=()=>zh();Ht("#go").onclick=()=>{Ii.start(),Yf()};var cm=h(()=>{for(let i of document.querySelectorAll("[data-o=gore]"))i.textContent=Wt.gore?"Blood on":"Blood off";for(let i of document.querySelectorAll("[data-o=hints]"))i.textContent=Wt.hints?"Parry cue on":"Parry cue off";for(let i of document.querySelectorAll("[data-o=snd]"))i.textContent=Wt.snd?"Sound on":"Sound off"},"tg");document.addEventListener("click",i=>{let t=i.target.dataset?.o;t&&(Wt[t]=Wt[t]?0:1,t==="gore"&&R&&ya(),t==="snd"&&(Ii.start(),Ii.mute(!Wt.snd)),Zo(),cm())});var Bn="armor",kf=h((i,t)=>i==="cape"?df[t].n:i==="ring"?Es[t].n:H0[i][t],"nm");function zh(){Gt="menu",R=null,im(),qf("menu"),Ht("#hud").classList.remove("cine"),J.root.visible=!1,bt.root.position.set(0,0,0),bt.play("stand",{fade:.2}),ga=0,J.cape.show(!1),Fs.m.visible=!1,hm(),kt.drone(0)}h(zh,"menu");function hm(){Ht("#tabs").innerHTML=Fy.map(([i,t])=>`<button role="tab" aria-selected="${i===Bn}" data-t="${i}">${t}</button>`).join(""),Ht("#nm").textContent=kf(Bn,Wt[Bn]),Ht("#sb").textContent=Bn==="ring"?Es[Wt.ring].d:"",Ht("#grid").innerHTML=[...Array(30)].map((i,t)=>`<button class="it${t===Wt[Bn]?" on":""}" data-i="${t}" aria-label="${kf(Bn,t)}" style="background-image:url(d/th_${Bn}.webp);background-position:${t%10/9*100}% ${Math.floor(t/10)/2*100}%"></button>`).join("")}h(hm,"draw");async function td(i,t){if(i==="cape"){bt.cape.set(t);return}if(i!=="ring"){try{await bt.wear(i,t)}catch{gi("That piece did not load. Tap it again.","bad",1600);return}i==="helm"&&(bt.on.head.visible=!0)}}h(td,"gear");Ht("#tabs").onclick=i=>{let t=i.target.dataset.t;t&&(Bn=t,hm(),Ht("#grid").scrollTop=0,Ht("#grid .on")?.scrollIntoView({block:"nearest"}),Ht("#tabs [aria-selected=true]").scrollIntoView({inline:"center",block:"nearest"}))};Ht("#grid").onclick=i=>{let t=i.target.closest(".it");if(t){Wt[Bn]=+t.dataset.i,Zo(),td(Bn,Wt[Bn]),kt.armor();for(let e of Ht("#grid").children)e.classList.toggle("on",e===t);Ht("#nm").textContent=kf(Bn,Wt[Bn]),Ht("#sb").textContent=Bn==="ring"?Es[Wt.ring].d:""}};var G0=0,Lf=0,Df=0,um=!1,fm=h(()=>Uf?dr.render():Un.render(vn,Pn),"render");function dm(i){if(um)return;requestAnimationFrame(dm);let t=(i-G0)/1e3;if(G0=i,$o||(J.root.visible=Gt!=="menu",Fs.m.visible=Gt!=="menu",J.cape.show(Gt!=="menu"),om(Math.min(.05,t||.016)),fm()),Wo(),!document.hidden&&t<.5&&(Lf+=t,++Df>=70)){let e=Lf/Df;Lf=Df=0,e>1/40&&(es>1.25?(es-=.25,Uh()):Uf&&e>1/32?Uf=!1:es>.9?(es=.85,Uh()):Un.shadowMap.enabled&&e>1/26&&(Un.shadowMap.enabled=!1,oi.castShadow=!1,vn.traverse(n=>n.material&&(n.material.needsUpdate=!0))))}}h(dm,"frame");window.__d={get sh(){return ln},gore:h(()=>xe,"gore"),get K(){return ue},loseArm:Dh,loseHelm:Of,loseHead:sm,set bl(i){Us=ai=xa=i,ya()},log:xf,audio:Ii,cue:Zt,drawTrail:Wo,openUp:$f,CUE:pa,step:h((i=1,t=1/60)=>{for(let e=0;e<i;e++)om(t)},"step"),render:h(()=>fm(),"render"),get G(){return R},get mode(){return Gt},S:Wt,swipe:Kf,dodge:Yo,block:Ns,cast:jf,start:Yf,begin:Zf,menu:zh,finish:am,get hero(){return bt},get boss(){return J},NEED:Gf,stop(){um=!0},BO:Qi,PL:oa,gl:Un,attackN(i){R.q=[i],Jf()},hitB:Qf,set ph(i){R.ph=i},ignite:Xf,heat(i){ga=i,Rs.heat=i},gear:td,cam:Pn,show(i){J.root.visible=i,J.cape.show(i),Fs.m.visible=i}};(async()=>{try{Uh(),P0(Un,vn);let i=h(r=>Ht("#load i").style.width=r+"%","bar");[Cf,H0,Ef]=await Promise.all([da("rig"),da("index"),g0()]),i(30),Rs=new Mh(vn),bt=new Nh(Cf,1,oa,0),J=new Nh(Cf,1.22,Qi,Math.PI),bt.len=J.len=1,bt.foot=()=>Gt==="fight"&&kt.step(.22),J.foot=()=>Gt!=="menu"&&(kt.step(.5),We=Math.max(We,.1)),je=new gh(vn,kt),je.z=.62,je.b=.27,je.sfx={boom:h((r,a)=>kt.boom(),"boom"),cast:h(()=>kt.magic(),"cast"),hum(){}},Y0=new Fh("#dfe9ee"),Fs=new Fh("#b9a8e8");let t=await da("proxy"),e=await da("head");for(let r of[bt,J]){let a=await mh(t),o=new fn({colorWrite:!1,depthWrite:!1}),l=r.skin(a,o,!0);l.receiveShadow=!1,l.renderOrder=-5,r.prox=l}xe=new Sh(vn,kt),bt.on.head=bt.skin(await mh(e),As(e,{ex:8,skin:1})),bt.solve(bt.p),J.solve(J.p),bt.root.updateMatrixWorld(!0),J.root.updateMatrixWorld(!0),bt.cape=new No(vn,Ef,bt.b),J.cape=new No(vn,Ef,J.b,{k:1.22,f:-1,q:4}),i(45);let n=0,s=h(r=>({c:["#54525a","#a08a60","#241c1a","#241412","#48474d","#6a5846","#000000","#8a5cff"],rust:.1,grime:.45}),"dark");await Promise.all([...["armor","helm","sword","shield"].map(r=>td(r,Wt[r])),J.wear("armor",19,s),J.wear("helm",19,s),J.wear("sword",19,s)].map(r=>r.then(()=>i(45+7*++n)))),bt.cape.set(Wt.cape),J.cape.set(19),Ii.mute(!Wt.snd),cm(),await $y(),ue.face.visible=ue.st.visible=ue.nk.visible=!0,Un.setRenderTarget(X0),Un.compile(vn,Pn),Un.setRenderTarget(null),zh();for(let r=0;r<40;r++)lm(.1);Ht("#load").remove(),requestAnimationFrame(dm)}catch(i){console.error(i.stack||i),Ht("#load p").textContent="This device could not start the 3D view. Close other tabs and reload."}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
