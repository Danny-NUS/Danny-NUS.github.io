var Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lf=0,jh=1,cf=2;var Qh=1,Bl=2,ki=3,ts=0,wn=1,ke=2,is=0,Di=1,pn=2,tu=3,eu=4,hf=5,Ss=100,uf=101,df=102,ff=103,pf=104,mf=200,gf=201,yf=202,xf=203,ul=204,dl=205,_f=206,vf=207,Ef=208,bf=209,Sf=210,Mf=211,Tf=212,wf=213,Af=214,kl=0,zl=1,Gl=2,Ys=3,Vl=4,Wl=5,Xl=6,ql=7,Yl=0,Rf=1,Cf=2,ss=0,Pf=1,If=2,Df=3,$l=4,Lf=5,Uf=6,Nf=7;var nu=300,nr=301,ir=302,Zl=303,Jl=304,ua=306,En=1e3,bs=1001,fl=1002,zn=1003,Ff=1004;var da=1005;var xi=1006,Kl=1007;var Ps=1008;var Mi=1009,iu=1010,su=1011,qr=1012,jl=1013,Is=1014,Ti=1015,Yr=1016,Ql=1017,tc=1018,$r=1020,ru=35902,ou=35899,au=1021,lu=1022,si=1023,Ir=1026,Zr=1027,ec=1028,nc=1029,cu=1030,ic=1031;var sc=1033,fa=33776,pa=33777,ma=33778,ga=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,yc=37813,xc=37814,_c=37815,vc=37816,Ec=37817,bc=37818,Sc=37819,Mc=37820,Tc=37821,wc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Ic=36285,Dc=36286;var Lo=2300,pl=2301,cl=2302,kh=2400,zh=2401,Gh=2402;var Hf=3200,Of=3201;var Lc=0,Bf=1,rs="",mn="srgb",$s="srgb-linear",Uo="linear",Ve="srgb";var mi=7680,hu=7681;var uu=514;var No=519,kf=512,zf=513,Gf=514,du=515,Vf=516,Wf=517,Xf=518,qf=519,ml=35044;var fu="300 es",yi=2e3,Fo=2001;var Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rd=1234567,Co=Math.PI/180,Zs=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function pu(i,t){return(i%t+t)%t}function vm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Em(i,t,e){return i!==t?(e-i)/(t-i):0}function Po(i,t,e){return(1-e)*i+e*t}function bm(i,t,e,n){return Po(i,t,1-Math.exp(-e*n))}function Sm(i,t=1){return t-Math.abs(pu(i,t*2)-t)}function Mm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Am(i,t){return i+Math.random()*(t-i)}function Rm(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(Rd=i);let t=Rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pm(i){return i*Co}function Im(i){return i*Zs}function Dm(i){return(i&i-1)===0&&i!==0}function Lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Um(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var os={DEG2RAD:Co,RAD2DEG:Zs,generateUUID:Ii,clamp:ye,euclideanModulo:pu,mapLinear:vm,inverseLerp:Em,lerp:Po,damp:bm,pingpong:Sm,smoothstep:Mm,smootherstep:Tm,randInt:wm,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:Pm,radToDeg:Im,isPowerOfTwo:Dm,ceilPowerOfTwo:Lm,floorPowerOfTwo:Um,setQuaternionFromProperEuler:Nm,normalize:ze,denormalize:gi},xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],u=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=m,t[e+3]=y;return}if(d!==y||l!==p||c!==u||h!==m){let g=1-a,f=l*p+c*u+h*m+d*y,v=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let b=Math.sqrt(x),w=Math.atan2(b,f*v);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b}let _=a*v;if(l=l*g+p*_,c=c*g+u*_,h=h*g+m*_,d=d*g+y*_,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*p,t[e+1]=l*m+h*p+c*d-a*u,t[e+2]=c*m+h*u+a*p-l*d,t[e+3]=h*m-a*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*u*m,this._y=c*u*d-p*h*m,this._z=c*h*m+p*u*d,this._w=c*h*d-p*u*m;break;case"YXZ":this._x=p*h*d+c*u*m,this._y=c*u*d-p*h*m,this._z=c*h*m-p*u*d,this._w=c*h*d+p*u*m;break;case"ZXY":this._x=p*h*d-c*u*m,this._y=c*u*d+p*h*m,this._z=c*h*m+p*u*d,this._w=c*h*d-p*u*m;break;case"ZYX":this._x=p*h*d-c*u*m,this._y=c*u*d+p*h*m,this._z=c*h*m-p*u*d,this._w=c*h*d+p*u*m;break;case"YZX":this._x=p*h*d+c*u*m,this._y=c*u*d+p*h*m,this._z=c*h*m-p*u*d,this._w=c*h*d-p*u*m;break;case"XZY":this._x=p*h*d-c*u*m,this._y=c*u*d-p*h*m,this._z=c*h*m+p*u*d,this._w=c*h*d+p*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new R,Cd=new Gn,xe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],u=n[5],m=n[8],y=s[0],g=s[3],f=s[6],v=s[1],x=s[4],_=s[7],b=s[2],w=s[5],D=s[8];return r[0]=o*y+a*v+l*b,r[3]=o*g+a*x+l*w,r[6]=o*f+a*_+l*D,r[1]=c*y+h*v+d*b,r[4]=c*g+h*x+d*w,r[7]=c*f+h*_+d*D,r[2]=p*y+u*v+m*b,r[5]=p*g+u*x+m*w,r[8]=p*f+u*_+m*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,u=c*r-o*l,m=e*d+n*p+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ph.makeScale(t,e)),this}rotate(t){return this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new xe;function mu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=Dr("canvas");return i.style.display="block",i}var Pd={};function Lr(i){i in Pd||(Pd[i]=!0,console.warn(i))}function $f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Id=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let i={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$s]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Ne=Fm();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Dr("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mh(s[o].image)):r.push(mh(s[o]))}else r=mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Om=0,gh=new R,Dn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bs,s=bs,r=xi,o=Ps,a=si,l=Mi,c=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Ii(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case bs:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case bs:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=nu;Dn.DEFAULT_ANISOTROPY=1;var Ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],m=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(u+1)/2,b=(f+1)/2,w=(h+p)/4,D=(d+y)/4,M=(m+g)/4;return x>_&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=D/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=D/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-y)/v,this.z=(p-h)/v,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),Ha.subVectors(this.max,xo),fr.subVectors(t.a,xo),pr.subVectors(t.b,xo),mr.subVectors(t.c,xo),gs.subVectors(pr,fr),ys.subVectors(mr,pr),Vs.subVectors(fr,mr);let e=[0,-gs.z,gs.y,0,-ys.z,ys.y,0,-Vs.z,Vs.y,gs.z,0,-gs.x,ys.z,0,-ys.x,Vs.z,0,-Vs.x,-gs.y,gs.x,0,-ys.y,ys.x,0,-Vs.y,Vs.x,0];return!yh(e,fr,pr,mr,Ha)||(e=[1,0,0,0,1,0,0,0,1],!yh(e,fr,pr,mr,Ha))?!1:(Oa.crossVectors(gs,ys),e=[Oa.x,Oa.y,Oa.z],yh(e,fr,pr,mr,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new R,new R,new R,new R,new R,new R,new R,new R],di=new R,Fa=new Ni,fr=new R,pr=new R,mr=new R,gs=new R,ys=new R,Vs=new R,xo=new R,Ha=new R,Oa=new R,Ws=new R;function yh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bm=new Ni,_o=new R,xh=new R,es=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);let e=_o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(xh)),this.expandByPoint(_o.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$i=new R,_h=new R,Ba=new R,xs=new R,vh=new R,ka=new R,Eh=new R,Ms=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_h.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=xs.dot(this.direction),l=-xs.dot(Ba),c=xs.lengthSq(),h=Math.abs(1-o*o),d,p,u,m;if(h>0)if(d=o*l-a,p=o*a-l,m=r*h,d>=0)if(p>=-m)if(p<=m){let y=1/h;d*=y,p*=y,u=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p<=-m?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=m?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_h).addScaledVector(Ba,p),u}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){vh.subVectors(e,t),ka.subVectors(n,t),Eh.crossVectors(vh,ka);let o=this.direction.dot(Eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,t);let l=a*this.direction.dot(ka.crossVectors(xs,ka));if(l<0)return null;let c=a*this.direction.dot(vh.cross(xs));if(c<0||l+c>o)return null;let h=-a*xs.dot(Eh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,p,u,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,p,u,m,y,g)}set(t,e,n,s,r,o,a,l,c,h,d,p,u,m,y,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=m,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*d,m=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,m=c*h,y=c*d;e[0]=p+y*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,m=c*h,y=c*d;e[0]=p-y*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*d,m=a*h,y=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=p*c+y,e[1]=l*d,e[5]=y*c+p,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-p*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=p-y*d}else if(t.order==="XZY"){let p=o*l,u=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+y,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,zm)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),_s.crossVectors(n,Jn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),_s.crossVectors(n,Jn)),_s.normalize(),za.crossVectors(Jn,_s),s[0]=_s.x,s[4]=za.x,s[8]=Jn.x,s[1]=_s.y,s[5]=za.y,s[9]=Jn.y,s[2]=_s.z,s[6]=za.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],u=n[13],m=n[2],y=n[6],g=n[10],f=n[14],v=n[3],x=n[7],_=n[11],b=n[15],w=s[0],D=s[4],M=s[8],S=s[12],E=s[1],U=s[5],k=s[9],B=s[13],V=s[2],W=s[6],J=s[10],pt=s[14],j=s[3],bt=s[7],Tt=s[11],It=s[15];return r[0]=o*w+a*E+l*V+c*j,r[4]=o*D+a*U+l*W+c*bt,r[8]=o*M+a*k+l*J+c*Tt,r[12]=o*S+a*B+l*pt+c*It,r[1]=h*w+d*E+p*V+u*j,r[5]=h*D+d*U+p*W+u*bt,r[9]=h*M+d*k+p*J+u*Tt,r[13]=h*S+d*B+p*pt+u*It,r[2]=m*w+y*E+g*V+f*j,r[6]=m*D+y*U+g*W+f*bt,r[10]=m*M+y*k+g*J+f*Tt,r[14]=m*S+y*B+g*pt+f*It,r[3]=v*w+x*E+_*V+b*j,r[7]=v*D+x*U+_*W+b*bt,r[11]=v*M+x*k+_*J+b*Tt,r[15]=v*S+x*B+_*pt+b*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],m=t[3],y=t[7],g=t[11],f=t[15];return m*(+r*l*d-s*c*d-r*a*p+n*c*p+s*a*u-n*l*u)+y*(+e*l*u-e*c*p+r*o*p-s*o*u+s*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*p+s*o*d-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],m=t[12],y=t[13],g=t[14],f=t[15],v=d*g*c-y*p*c+y*l*u-a*g*u-d*l*f+a*p*f,x=m*p*c-h*g*c-m*l*u+o*g*u+h*l*f-o*p*f,_=h*y*c-m*d*c+m*a*u-o*y*u-h*a*f+o*d*f,b=m*d*l-h*y*l-m*a*p+o*y*p+h*a*g-o*d*g,w=e*v+n*x+s*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return t[0]=v*D,t[1]=(y*p*r-d*g*r-y*s*u+n*g*u+d*s*f-n*p*f)*D,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*f+n*l*f)*D,t[3]=(d*l*r-a*p*r-d*s*c+n*p*c+a*s*u-n*l*u)*D,t[4]=x*D,t[5]=(h*g*r-m*p*r+m*s*u-e*g*u-h*s*f+e*p*f)*D,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*f-e*l*f)*D,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*u+e*l*u)*D,t[8]=_*D,t[9]=(m*d*r-h*y*r-m*n*u+e*y*u+h*n*f-e*d*f)*D,t[10]=(o*y*r-m*a*r+m*n*c-e*y*c-o*n*f+e*a*f)*D,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*u-e*a*u)*D,t[12]=b*D,t[13]=(h*y*s-m*d*s+m*n*p-e*y*p-h*n*g+e*d*g)*D,t[14]=(m*a*s-o*y*s-m*n*l+e*y*l+o*n*g-e*a*g)*D,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*p+e*a*p)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,u=r*h,m=r*d,y=o*h,g=o*d,f=a*d,v=l*c,x=l*h,_=l*d,b=n.x,w=n.y,D=n.z;return s[0]=(1-(y+f))*b,s[1]=(u+_)*b,s[2]=(m-x)*b,s[3]=0,s[4]=(u-_)*w,s[5]=(1-(p+f))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+x)*D,s[9]=(g-v)*D,s[10]=(1-(p+y))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);let c=1/r,h=1/o,d=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,e.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===yi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Fo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),u=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===yi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Fo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gr=new R,fi=new Ae,km=new R(0,0,0),zm=new R(1,1,1),_s=new R,za=new R,Jn=new R,Ld=new Ae,Ud=new Gn,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gm=0,Nd=new R,yr=new Gn,Zi=new Ae,Ga=new R,vo=new R,Vm=new R,Wm=new Gn,Fd=new R(1,0,0),Hd=new R(0,1,0),Od=new R(0,0,1),Bd={type:"added"},Xm={type:"removed"},xr={type:"childadded",child:null},bh={type:"childremoved",child:null},ln=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Ln,n=new Gn,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new xe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Hd,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Hd,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(vo,Ga,this.up):Zi.lookAt(Ga,vo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Zi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xm),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new R(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new R,Ji=new R,Sh=new R,Ki=new R,_r=new R,vr=new R,kd=new R,Mh=new R,Th=new R,wh=new R,Ah=new Ge,Rh=new Ge,Ch=new Ge,ji=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Ji.subVectors(n,e),Sh.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(Ji),l=pi.dot(Sh),c=Ji.dot(Ji),h=Ji.dot(Sh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(t,e),Rh.fromBufferAttribute(t,n),Ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Rh,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Ji.subVectors(t,e),pi.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),pi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),vr.subVectors(r,n),Mh.subVectors(t,n);let l=_r.dot(Mh),c=vr.dot(Mh);if(l<=0&&c<=0)return e.copy(n);Th.subVectors(t,s);let h=_r.dot(Th),d=vr.dot(Th);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_r,o);wh.subVectors(t,r);let u=_r.dot(wh),m=vr.dot(wh);if(m>=0&&u<=m)return e.copy(r);let y=u*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(vr,a);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return kd.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(kd,a);let f=1/(g+y+p);return o=y*f,a=p*f,e.copy(n).addScaledVector(_r,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=pu(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Ne.workingToColorSpace(In.copy(this),t),Math.round(ye(In.r*255,0,255))*65536+Math.round(ye(In.g*255,0,255))*256+Math.round(ye(In.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=mn){Ne.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(Va);let n=Po(vs.h,Va.h,e),s=Po(vs.s,Va.s,e),r=Po(vs.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new te;te.NAMES=Zf;var qm=0,ii=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Di,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=dl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=No,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==No&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sn=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new R,Wa=new xt,Ym=0,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ml&&(t.usage=this.usage),t}};var Oo=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bo=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},$m=0,ei=new Ae,Ih=new ln,Er=new R,Kn=new Ni,Eo=new Ni,vn=new R,Re=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mu(t)?Bo:Oo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Kn.min,Eo.min),Kn.expandByPoint(vn),vn.addVectors(Kn.max,Eo.max),Kn.expandByPoint(vn)):(Kn.expandByPoint(Eo.min),Kn.expandByPoint(Eo.max))}Kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(t,c),vn.add(Er)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new R,l[M]=new R;let c=new R,h=new R,d=new R,p=new xt,u=new xt,m=new xt,y=new R,g=new R;function f(M,S,E){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,E),p.fromBufferAttribute(r,M),u.fromBufferAttribute(r,S),m.fromBufferAttribute(r,E),h.sub(c),d.sub(c),u.sub(p),m.sub(p);let U=1/(u.x*m.y-m.x*u.y);isFinite(U)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(U),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(U),a[M].add(y),a[S].add(y),a[E].add(y),l[M].add(g),l[S].add(g),l[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,S=v.length;M<S;++M){let E=v[M],U=E.start,k=E.count;for(let B=U,V=U+k;B<V;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let x=new R,_=new R,b=new R,w=new R;function D(M){b.fromBufferAttribute(s,M),w.copy(b);let S=a[M];x.copy(S),x.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);let U=_.dot(l[M])<0?-1:1;o.setXYZW(M,x.x,x.y,x.z,U)}for(let M=0,S=v.length;M<S;++M){let E=v[M],U=E.start,k=E.count;for(let B=U,V=U+k;B<V;B+=3)D(t.getX(B+0)),D(t.getX(B+1)),D(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let p=0,u=t.count;p<u;p+=3){let m=t.getX(p+0),y=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),u=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let f=0;f<h;f++)p[m++]=c[u++]}return new Le(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zd=new Ae,Xs=new Ms,Xa=new es,Gd=new R,qa=new R,Ya=new R,$a=new R,Dh=new R,Za=new R,Vd=new R,Ja=new R,gt=class extends ln{constructor(t=new Re,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Dh.fromBufferAttribute(d,t),o?Za.addScaledVector(Dh,h):Za.addScaledVector(Dh.sub(e),h))}e.add(Za)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(Xa.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Xa,Gd)===null||Xs.origin.distanceToSquared(Gd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(zd),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],f=o[g.materialIndex],v=Math.max(g.start,u.start),x=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,b=x;_<b;_+=3){let w=a.getX(_),D=a.getX(_+1),M=a.getX(_+2);s=Ka(this,f,t,n,c,h,d,w,D,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let g=m,f=y;g<f;g+=3){let v=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=Ka(this,o,t,n,c,h,d,v,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],f=o[g.materialIndex],v=Math.max(g.start,u.start),x=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,b=x;_<b;_+=3){let w=_,D=_+1,M=_+2;s=Ka(this,f,t,n,c,h,d,w,D,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=m,f=y;g<f;g+=3){let v=g,x=g+1,_=g+2;s=Ka(this,o,t,n,c,h,d,v,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zm(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:i}}function Ka(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,qa),i.getVertexPosition(l,Ya),i.getVertexPosition(c,$a);let h=Zm(i,t,e,n,qa,Ya,$a,Vd);if(h){let d=new R;ji.getBarycoord(Vd,qa,Ya,$a,d),s&&(h.uv=ji.getInterpolatedAttribute(s,a,l,c,d,new xt)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,l,c,d,new xt)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new R,materialIndex:0};ji.getNormal(qa,Ya,$a,p.normal),h.face=p,h.barycoord=d}return h}var De=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function m(y,g,f,v,x,_,b,w,D,M,S){let E=_/D,U=b/M,k=_/2,B=b/2,V=w/2,W=D+1,J=M+1,pt=0,j=0,bt=new R;for(let Tt=0;Tt<J;Tt++){let It=Tt*U-B;for(let Bt=0;Bt<W;Bt++){let Vt=Bt*E-k;bt[y]=Vt*v,bt[g]=It*x,bt[f]=V,c.push(bt.x,bt.y,bt.z),bt[y]=0,bt[g]=0,bt[f]=w>0?1:-1,h.push(bt.x,bt.y,bt.z),d.push(Bt/D),d.push(1-Tt/M),pt+=1}}for(let Tt=0;Tt<M;Tt++)for(let It=0;It<D;It++){let Bt=p+It+W*Tt,Vt=p+It+W*(Tt+1),qt=p+(It+1)+W*(Tt+1),Zt=p+(It+1)+W*Tt;l.push(Bt,Vt,Zt),l.push(Vt,qt,Zt),j+=6}a.addGroup(u,j,S),u+=j,p+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=sr(i[e]);for(let s in n)t[s]=n[s]}return t}function Jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var Jf={clone:sr,merge:Un},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ko=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new R,Wd=new xt,Xd=new xt,gn=class extends ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,Xd),e.subVectors(Xd,Wd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,Sr=1,_l=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(br,Sr,t,e);s.layers=this.layers,this.add(s);let r=new gn(br,Sr,t,e);r.layers=this.layers,this.add(r);let o=new gn(br,Sr,t,e);o.layers=this.layers,this.add(o);let a=new gn(br,Sr,t,e);a.layers=this.layers,this.add(a);let l=new gn(br,Sr,t,e);l.layers=this.layers,this.add(l);let c=new gn(br,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zo=class extends Dn{constructor(t=[],e=nr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vl=class extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:is});r.uniforms.tEquirect.value=e;let o=new gt(s,r),a=e.minFilter;return e.minFilter===Ps&&(e.minFilter=xi),new _l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ht=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&p>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Js=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Go=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},On=new R,Hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_i=class extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mr,bo=new R,Tr=new R,wr=new R,Ar=new xt,So=new xt,Kf=new Ae,ja=new R,Mo=new R,Qa=new R,qd=new xt,Lh=new xt,Yd=new xt,Fi=class extends ln{constructor(t=new _i){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Go(e,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Hr(n,3,0,!1)),Mr.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Mr,this.material=t,this.center=new xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),Kf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;tl(ja.set(-.5,-.5,0),wr,o,Tr,s,r),tl(Mo.set(.5,-.5,0),wr,o,Tr,s,r),tl(Qa.set(.5,.5,0),wr,o,Tr,s,r),qd.set(0,0),Lh.set(1,0),Yd.set(1,1);let a=t.ray.intersectTriangle(ja,Mo,Qa,!1,bo);if(a===null&&(tl(Mo.set(-.5,.5,0),wr,o,Tr,s,r),Lh.set(0,1),a=t.ray.intersectTriangle(ja,Qa,Mo,!1,bo),a===null))return;let l=t.ray.origin.distanceTo(bo);l<t.near||l>t.far||e.push({distance:l,point:bo.clone(),uv:ji.getInterpolation(bo,ja,Mo,Qa,qd,Lh,Yd,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function tl(i,t,e,n,s,r){Ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(So.x=r*Ar.x-s*Ar.y,So.y=s*Ar.x+r*Ar.y):So.copy(Ar),i.copy(t),i.x+=So.x,i.y+=So.y,i.applyMatrix4(Kf)}var El=class extends Dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=zn,h=zn,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Ae,$d=new Ae,el=[],Zd=new Ni,tg=new Ae,To=new gt,wo=new es,ns=class extends gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Zd.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Zd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),wo.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),t.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),$d.multiplyMatrices(n,Rr),To.matrixWorld=$d,To.raycast(t,el);for(let o=0,a=el.length;o<a;o++){let l=el[o];l.instanceId=r,l.object=this,e.push(l)}el.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new El(new Float32Array(s*this.count),s,this.count,ec,Ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uh=new R,eg=new R,ng=new xe,ni=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ng.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new es,ig=new xt(.5,.5),nl=new R,Br=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],m=r[8],y=r[9],g=r[10],f=r[11],v=r[12],x=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,u-h,f-m,b-v).normalize(),s[1].setComponents(c+o,u+h,f+m,b+v).normalize(),s[2].setComponents(c+a,u+d,f+y,b+x).normalize(),s[3].setComponents(c-a,u-d,f-y,b-x).normalize(),n)s[4].setComponents(l,p,g,_).normalize(),s[5].setComponents(c-l,u-p,f-g,b-_).normalize();else if(s[4].setComponents(c-l,u-p,f-g,b-_).normalize(),e===yi)s[5].setComponents(c+l,u+p,f+g,b+_).normalize();else if(e===Fo)s[5].setComponents(l,p,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=ig.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nl.x=s.normal.x>0?t.max.x:t.min.x,nl.y=s.normal.y>0?t.max.y:t.min.y,nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vo=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}};var Hi=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jd=new Ae,Vh=new Ms,il=new es,sl=new R,vi=class extends ln{constructor(t=new Re,e=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;Jd.copy(s).invert(),Vh.copy(t.ray).applyMatrix4(Jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=p,y=u;m<y;m++){let g=c.getX(m);sl.fromBufferAttribute(d,g),Kd(sl,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=p,y=u;m<y;m++)sl.fromBufferAttribute(d,m),Kd(sl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kd(i,t,e,n,s,r,o){let a=Vh.distanceSqToPoint(i);if(a<e){let l=new R;Vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wo=class extends Dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xo=class extends Dn{constructor(t,e,n=Is,s,r,o,a=zn,l=zn,c,h=Ir,d=1){if(h!==Ir&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qo=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ks=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],m=0,y=[],g=n/2,f=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(u,2));function v(){let _=new R,b=new R,w=0,D=(e-t)/n;for(let M=0;M<=r;M++){let S=[],E=M/r,U=E*(e-t)+t;for(let k=0;k<=s;k++){let B=k/s,V=B*l+a,W=Math.sin(V),J=Math.cos(V);b.x=U*W,b.y=-E*n+g,b.z=U*J,d.push(b.x,b.y,b.z),_.set(W,D,J).normalize(),p.push(_.x,_.y,_.z),u.push(B,1-E),S.push(m++)}y.push(S)}for(let M=0;M<s;M++)for(let S=0;S<r;S++){let E=y[S][M],U=y[S+1][M],k=y[S+1][M+1],B=y[S][M+1];(t>0||S!==0)&&(h.push(E,U,B),w+=3),(e>0||S!==r-1)&&(h.push(U,k,B),w+=3)}c.addGroup(f,w,0),f+=w}function x(_){let b=m,w=new xt,D=new R,M=0,S=_===!0?t:e,E=_===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*E,0),p.push(0,E,0),u.push(.5,.5),m++;let U=m;for(let k=0;k<=s;k++){let V=k/s*l+a,W=Math.cos(V),J=Math.sin(V);D.x=S*J,D.y=g*E,D.z=S*W,d.push(D.x,D.y,D.z),p.push(0,E,0),w.x=W*.5+.5,w.y=J*.5*E+.5,u.push(w.x,w.y),m++}for(let k=0;k<s;k++){let B=b+k,V=U+k;_===!0?h.push(V,V+1,B):h.push(V+1,V,B),M+=3}c.addGroup(f,M,_===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ei=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new R,_=new R,b=new R;for(let w=0;w<e.length;w+=3)u(e[w+0],x),u(e[w+1],_),u(e[w+2],b),l(x,_,b,v)}function l(v,x,_,b){let w=b+1,D=[];for(let M=0;M<=w;M++){D[M]=[];let S=v.clone().lerp(_,M/w),E=x.clone().lerp(_,M/w),U=w-M;for(let k=0;k<=U;k++)k===0&&M===w?D[M][k]=S:D[M][k]=S.clone().lerp(E,k/U)}for(let M=0;M<w;M++)for(let S=0;S<2*(w-M)-1;S++){let E=Math.floor(S/2);S%2===0?(p(D[M][E+1]),p(D[M+1][E]),p(D[M][E])):(p(D[M][E+1]),p(D[M+1][E+1]),p(D[M+1][E]))}}function c(v){let x=new R;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let v=new R;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let _=g(v)/2/Math.PI+.5,b=f(v)/Math.PI+.5;o.push(_,1-b)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let x=o[v+0],_=o[v+2],b=o[v+4],w=Math.max(x,_,b),D=Math.min(x,_,b);w>.9&&D<.1&&(x<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function u(v,x){let _=v*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){let v=new R,x=new R,_=new R,b=new R,w=new xt,D=new xt,M=new xt;for(let S=0,E=0;S<r.length;S+=9,E+=6){v.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[E+0],o[E+1]),D.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),b.copy(v).add(x).add(_).divideScalar(3);let U=g(b);y(w,E+0,v,U),y(D,E+2,x,U),y(M,E+4,_,U)}}function y(v,x,_,b){b<0&&v.x===1&&(o[x]=v.x-1),_.x===0&&_.z===0&&(o[x]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new Ae;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ye(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ye(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},kr=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rl=new R,Nh=new yu,Fh=new yu,Hh=new yu,bi=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(rl.subVectors(s[0],s[1]).add(s[0]),c=rl);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Nh.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,m,y,g),Fh.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,m,y,g),Hh.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Fh.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Hh.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(Nh.calc(l),Fh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function sg(i,t){let e=1-i;return e*e*t}function rg(i,t){return 2*(1-i)*i*t}function og(i,t){return i*i*t}function Io(i,t,e,n){return sg(i,t)+rg(i,e)+og(i,n)}function ag(i,t){let e=1-i;return e*e*e*t}function lg(i,t){let e=1-i;return 3*e*e*i*t}function cg(i,t){return 3*(1-i)*i*i*t}function hg(i,t){return i*i*i*t}function Do(i,t,e,n,s){return ag(i,t)+lg(i,e)+cg(i,n)+hg(i,s)}var Yo=class extends jn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zr=class extends jn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y),Do(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends jn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends jn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends jn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Io(t,s.x,r.x,o.x),Io(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ts=class extends jn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Io(t,s.x,r.x,o.x),Io(t,s.y,r.y,o.y),Io(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(jd(a,l.x,c.x,h.x,d.x),jd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:bi,CubicBezierCurve:Yo,CubicBezierCurve3:zr,EllipseCurve:kr,LineCurve:$o,LineCurve3:Ml,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:Ts,SplineCurve:Jo}),wl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tl[s.type]().fromJSON(s))}return this}},js=class extends wl{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $o(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zo(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Yo(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new kr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fn=class extends js{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new js().fromJSON(s))}return this}};function ug(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=gg(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let p=e;p<s;p+=e){let u=i[p],m=i[p+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ko(r,o,e,a,l,c,0),o}function jf(i,t,e,n,s){let r;if(s===Ag(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Qd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Qd(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(Qo(r),r=r.next),r}function Qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||nn(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ko(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Eg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fg(i,n,s,r):dg(i)){t.push(l.i,i.i,c.i),Qo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=pg(Qs(i),t),Ko(i,t,e,n,s,r,2)):o===2&&mg(i,t,e,n,s,r):Ko(Qs(i),t,e,n,s,r,1);break}}}function dg(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=d&&m.y<=u&&Ro(s,a,r,l,o,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,u=Math.min(a,l,c),m=Math.min(h,d,p),y=Math.max(a,l,c),g=Math.max(h,d,p),f=Wh(u,m,t,e,n),v=Wh(y,g,t,e,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=f&&_&&_.z<=v;){if(x.x>=u&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ro(a,h,l,d,c,p,x.x,x.y)&&nn(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=u&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ro(a,h,l,d,c,p,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=f;){if(x.x>=u&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ro(a,h,l,d,c,p,x.x,x.y)&&nn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ro(a,h,l,d,c,p,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&tp(n,e,e.next,s)&&jo(n,s)&&jo(s,n)&&(t.push(n.i,e.i,s.i),Qo(e),Qo(e.next),e=i=s),e=e.next}while(e!==i);return Qs(e)}function mg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mg(o,a)){let l=ep(o,a);o=Qs(o,o.next),l=Qs(l,l.next),Ko(o,t,e,n,s,r,0),Ko(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sg(c))}s.sort(yg);for(let r=0;r<s.length;r++)e=xg(s[r],e);return e}function yg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function xg(i,t){let e=_g(i,t);if(!e)return t;let n=ep(e,i);return Qs(n,n.next),Qs(e,e.next)}function _g(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);jo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&vg(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function vg(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function Eg(i,t,e,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bg(s)}function bg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Wh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Qf(i,t,e,n,s,r,o,a)}function Mg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Tg(i,t)&&(jo(i,t)&&jo(t,i)&&wg(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||Gr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function tp(i,t,e,n){let s=al(nn(i,t,e)),r=al(nn(i,t,n)),o=al(nn(e,n,i)),a=al(nn(e,n,t));return!!(s!==r&&o!==a||s===0&&ol(i,e,t)||r===0&&ol(i,n,t)||o===0&&ol(e,i,n)||a===0&&ol(e,t,n))}function ol(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function al(i){return i>0?1:i<0?-1:0}function Tg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jo(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function wg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ep(i,t){let e=Xh(i.i,i.x,i.y),n=Xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qd(i,t,e,n){let s=Xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qh=class{static triangulate(t,e,n=2){return ug(t,e,n)}},Pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];tf(t),ef(n,t);let o=t.length;e.forEach(tf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ef(n,e[l]);let a=qh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function tf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ef(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Tn=class i extends Re{constructor(t=new fn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Rg,x,_=!1,b,w,D,M;f&&(x=f.getSpacedPoints(h),_=!0,p=!1,b=f.computeFrenetFrames(h,!1),w=new R,D=new R,M=new R),p||(g=0,u=0,m=0,y=0);let S=a.extractPoints(c),E=S.shape,U=S.holes;if(!Pi.isClockWise(E)){E=E.reverse();for(let ht=0,et=U.length;ht<et;ht++){let rt=U[ht];Pi.isClockWise(rt)&&(U[ht]=rt.reverse())}}function B(ht){let rt=10000000000000001e-36,z=ht[0];for(let tt=1;tt<=ht.length;tt++){let st=tt%ht.length,mt=ht[st],Ft=mt.x-z.x,kt=mt.y-z.y,L=Ft*Ft+kt*kt,T=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(z.x),Math.abs(z.y)),Z=rt*T*T;if(L<=Z){ht.splice(st,1),tt--;continue}z=mt}}B(E),U.forEach(B);let V=U.length,W=E;for(let ht=0;ht<V;ht++){let et=U[ht];E=E.concat(et)}function J(ht,et,rt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(et,rt)}let pt=E.length;function j(ht,et,rt){let z,tt,st,mt=ht.x-et.x,Ft=ht.y-et.y,kt=rt.x-ht.x,L=rt.y-ht.y,T=mt*mt+Ft*Ft,Z=mt*L-Ft*kt;if(Math.abs(Z)>Number.EPSILON){let ot=Math.sqrt(T),A=Math.sqrt(kt*kt+L*L),I=et.x-Ft/ot,F=et.y+mt/ot,H=rt.x-L/A,X=rt.y+kt/A,it=((H-I)*L-(X-F)*kt)/(mt*L-Ft*kt);z=I+mt*it-ht.x,tt=F+Ft*it-ht.y;let K=z*z+tt*tt;if(K<=2)return new xt(z,tt);st=Math.sqrt(K/2)}else{let ot=!1;mt>Number.EPSILON?kt>Number.EPSILON&&(ot=!0):mt<-Number.EPSILON?kt<-Number.EPSILON&&(ot=!0):Math.sign(Ft)===Math.sign(L)&&(ot=!0),ot?(z=-Ft,tt=mt,st=Math.sqrt(T)):(z=mt,tt=Ft,st=Math.sqrt(T/2))}return new xt(z/st,tt/st)}let bt=[];for(let ht=0,et=W.length,rt=et-1,z=ht+1;ht<et;ht++,rt++,z++)rt===et&&(rt=0),z===et&&(z=0),bt[ht]=j(W[ht],W[rt],W[z]);let Tt=[],It,Bt=bt.concat();for(let ht=0,et=V;ht<et;ht++){let rt=U[ht];It=[];for(let z=0,tt=rt.length,st=tt-1,mt=z+1;z<tt;z++,st++,mt++)st===tt&&(st=0),mt===tt&&(mt=0),It[z]=j(rt[z],rt[st],rt[mt]);Tt.push(It),Bt=Bt.concat(It)}let Vt;if(g===0)Vt=Pi.triangulateShape(W,U);else{let ht=[],et=[];for(let rt=0;rt<g;rt++){let z=rt/g,tt=u*Math.cos(z*Math.PI/2),st=m*Math.sin(z*Math.PI/2)+y;for(let mt=0,Ft=W.length;mt<Ft;mt++){let kt=J(W[mt],bt[mt],st);Ut(kt.x,kt.y,-tt),z===0&&ht.push(kt)}for(let mt=0,Ft=V;mt<Ft;mt++){let kt=U[mt];It=Tt[mt];let L=[];for(let T=0,Z=kt.length;T<Z;T++){let ot=J(kt[T],It[T],st);Ut(ot.x,ot.y,-tt),z===0&&L.push(ot)}z===0&&et.push(L)}}Vt=Pi.triangulateShape(ht,et)}let qt=Vt.length,Zt=m+y;for(let ht=0;ht<pt;ht++){let et=p?J(E[ht],Bt[ht],Zt):E[ht];_?(D.copy(b.normals[0]).multiplyScalar(et.x),w.copy(b.binormals[0]).multiplyScalar(et.y),M.copy(x[0]).add(D).add(w),Ut(M.x,M.y,M.z)):Ut(et.x,et.y,0)}for(let ht=1;ht<=h;ht++)for(let et=0;et<pt;et++){let rt=p?J(E[et],Bt[et],Zt):E[et];_?(D.copy(b.normals[ht]).multiplyScalar(rt.x),w.copy(b.binormals[ht]).multiplyScalar(rt.y),M.copy(x[ht]).add(D).add(w),Ut(M.x,M.y,M.z)):Ut(rt.x,rt.y,d/h*ht)}for(let ht=g-1;ht>=0;ht--){let et=ht/g,rt=u*Math.cos(et*Math.PI/2),z=m*Math.sin(et*Math.PI/2)+y;for(let tt=0,st=W.length;tt<st;tt++){let mt=J(W[tt],bt[tt],z);Ut(mt.x,mt.y,d+rt)}for(let tt=0,st=U.length;tt<st;tt++){let mt=U[tt];It=Tt[tt];for(let Ft=0,kt=mt.length;Ft<kt;Ft++){let L=J(mt[Ft],It[Ft],z);_?Ut(L.x,L.y+x[h-1].y,x[h-1].x+rt):Ut(L.x,L.y,d+rt)}}}nt(),dt();function nt(){let ht=s.length/3;if(p){let et=0,rt=pt*et;for(let z=0;z<qt;z++){let tt=Vt[z];Rt(tt[2]+rt,tt[1]+rt,tt[0]+rt)}et=h+g*2,rt=pt*et;for(let z=0;z<qt;z++){let tt=Vt[z];Rt(tt[0]+rt,tt[1]+rt,tt[2]+rt)}}else{for(let et=0;et<qt;et++){let rt=Vt[et];Rt(rt[2],rt[1],rt[0])}for(let et=0;et<qt;et++){let rt=Vt[et];Rt(rt[0]+pt*h,rt[1]+pt*h,rt[2]+pt*h)}}n.addGroup(ht,s.length/3-ht,0)}function dt(){let ht=s.length/3,et=0;Mt(W,et),et+=W.length;for(let rt=0,z=U.length;rt<z;rt++){let tt=U[rt];Mt(tt,et),et+=tt.length}n.addGroup(ht,s.length/3-ht,1)}function Mt(ht,et){let rt=ht.length;for(;--rt>=0;){let z=rt,tt=rt-1;tt<0&&(tt=ht.length-1);for(let st=0,mt=h+g*2;st<mt;st++){let Ft=pt*st,kt=pt*(st+1),L=et+z+Ft,T=et+tt+Ft,Z=et+tt+kt,ot=et+z+kt;ct(L,T,Z,ot)}}}function Ut(ht,et,rt){l.push(ht),l.push(et),l.push(rt)}function Rt(ht,et,rt){se(ht),se(et),se(rt);let z=s.length/3,tt=v.generateTopUV(n,s,z-3,z-2,z-1);N(tt[0]),N(tt[1]),N(tt[2])}function ct(ht,et,rt,z){se(ht),se(et),se(z),se(et),se(rt),se(z);let tt=s.length/3,st=v.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);N(st[0]),N(st[1]),N(st[3]),N(st[1]),N(st[2]),N(st[3])}function se(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function N(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tl[s.type]().fromJSON(s)),new i(n,t.options)}},Rg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-d),new xt(p,1-m),new xt(y,1-f)]:[new xt(a,1-l),new xt(h,1-d),new xt(u,1-m),new xt(g,1-f)]}};function Cg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ta=class i extends bl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Si=class i extends Re{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new R,p=new xt,u=new R,m=new R,y=new R,g=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,u.x=f*1,u.y=-g,u.z=f*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,u.x=f*1,u.y=-g,u.z=f*0,m.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(m)}for(let v=0;v<=e;v++){let x=n+v*h*s,_=Math.sin(x),b=Math.cos(x);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*_,d.y=t[w].y,d.z=t[w].x*b,o.push(d.x,d.y,d.z),p.x=v/e,p.y=w/(t.length-1),a.push(p.x,p.y);let D=l[3*w+0]*_,M=l[3*w+1],S=l[3*w+0]*b;c.push(D,M,S)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let _=x+v*t.length,b=_,w=_+t.length,D=_+t.length+1,M=_+1;r.push(b,w,M),r.push(D,M,w)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _e=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,u=[],m=[],y=[],g=[];for(let f=0;f<h;f++){let v=f*p-o;for(let x=0;x<c;x++){let _=x*d-r;m.push(_,-v,0),y.push(0,0,1),g.push(x/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let x=v+c*f,_=v+c*(f+1),b=v+1+c*(f+1),w=v+1+c*f;u.push(x,_,w),u.push(_,b,w)}this.setIndex(u),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(y,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ea=class i extends Re{constructor(t=new fn([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function c(h){let d=s.length/3,p=h.extractPoints(e),u=p.shape,m=p.holes;Pi.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,f=m.length;g<f;g++){let v=m[g];Pi.isClockWise(v)===!0&&(m[g]=v.reverse())}let y=Pi.triangulateShape(u,m);for(let g=0,f=m.length;g<f;g++){let v=m[g];u=u.concat(v)}for(let g=0,f=u.length;g<f;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,f=y.length;g<f;g++){let v=y[g],x=v[0]+d,_=v[1]+d,b=v[2]+d;n.push(x,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Pg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Pg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var tn=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new R,p=new R,u=[],m=[],y=[],g=[];for(let f=0;f<=n;f++){let v=[],x=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),g.push(w+_,1-x),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let x=h[f][v+1],_=h[f][v],b=h[f+1][v],w=h[f+1][v+1];(f!==0||o>0)&&u.push(x,_,w),(f!==n-1||l<Math.PI)&&u.push(_,b,w)}this.setIndex(u),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(y,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var en=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new R,d=new R,p=new R;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let y=m/s*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let y=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,f=(s+1)*(u-1)+m,v=(s+1)*u+m;o.push(y,g,v),o.push(g,f,v)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Oi=class i extends Re{constructor(t=new Ts(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new xt,h=new R,d=[],p=[],u=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(u,2));function y(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),v(),f()}function g(x){h=t.getPointAt(x/e,h);let _=o.normals[x],b=o.binormals[x];for(let w=0;w<=s;w++){let D=w/s*Math.PI*2,M=Math.sin(D),S=-Math.cos(D);l.x=S*_.x+M*b.x,l.y=S*_.y+M*b.y,l.z=S*_.z+M*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){let b=(s+1)*(x-1)+(_-1),w=(s+1)*x+(_-1),D=(s+1)*x+_,M=(s+1)*(x-1)+_;m.push(b,w,M),m.push(w,D,M)}}function v(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)c.x=x/e,c.y=_/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Jt=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sn=class extends Jt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var na=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Al=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ll(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:r=t,a=2*e-n;break;case Gh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:o=t,l=2*n-e;break;case Gh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,f=-p*g+2*p*y-p*m,v=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*m+1,x=(-1-u)*g+(1.5+u)*y+.5*m,_=u*g-u*y;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+v*o[c+b]+x*o[l+b]+_*o[d+b];return r}},Pl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},Il=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ll(e,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ll(t.times,Array),values:ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ig(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,u=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[p+m]||y!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=pl;var ws=class extends Qn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Lo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="color";var Ll=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="number";var Ul=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Qn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Lo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="vector";var hl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},np=new Fl,Vr=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,Hl=class extends Vr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=hl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Cr.get(o);d===void 0&&(d=[],Cr.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=Dr("img");function l(){h(),e&&e(this);let d=Cr.get(this)||[];for(let p=0;p<d.length;p++){let u=d[p];u.onLoad&&u.onLoad(this)}Cr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),hl.remove(`image:${t}`);let p=Cr.get(this)||[];for(let u=0;u<p.length;u++){let m=p[u];m.onError&&m.onError(d)}Cr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var sa=class extends Vr{constructor(t){super(t)}load(t,e,n,s){let r=new Dn,o=new Hl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},er=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ra=class extends er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oh=new Ae,nf=new R,sf=new R,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(nf),sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sf),e.updateMatrixWorld(),Oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yh=class extends oa{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Zs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},aa=class extends er{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Yh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},rf=new Ae,Ao=new R,Bh=new R,$h=class extends oa{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ao.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ao),Bh.copy(n.position),Bh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bh),n.updateMatrixWorld(),s.makeTranslation(-Ao.x,-Ao.y,-Ao.z),rf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf,n.coordinateSystem,n.reversedDepth)}},Bn=class extends er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},la=class extends ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends oa{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ol=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ca=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var xu="\\[\\]\\.:\\/",Dg=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",Lg="[^"+xu.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",_u),Ng=/(WCOD+)?/.source.replace("WCOD",Lg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Og=new RegExp("^"+Ug+Ng+Fg+Hg+"$"),Bg=["material","materials","bones","map"],Jh=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=Og.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Jh;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fE=new Float32Array(1);var of=new Ae,Xr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return of.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(of),this}intersectObject(t,e=!0,n=[]){return Kh(t,this,n,e),n.sort(af),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kh(t[s],this,n,e);return n.sort(af),n}};function af(i,t){return i.distance-t.distance}function Kh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kh(r[o],t,e,!0)}}var Rs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ha=class extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vu(i,t,e,n){let s=kg(n);switch(e){case au:return i*t;case ec:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case cu:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case lu:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wc:case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ic:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(i){switch(i){case Mi:case iu:return{byteLength:1,components:1};case qr:case su:case Yr:return{byteLength:2,components:1};case Ql:case tc:return{byteLength:2,components:4};case Is:case jl:case Ti:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<d.length;u++){let m=d[p],y=d[u];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++p,d[p]=y)}d.length=p+1;for(let u=0,m=d.length;u<m;u++){let y=d[u];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ny=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ry=`#ifdef USE_IRIDESCENCE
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
#endif`,oy=`#ifdef USE_BUMPMAP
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,my=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yy=`vec3 transformedNormal = objectNormal;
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
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,by="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,My=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ly=`#ifdef USE_GRADIENTMAP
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
}`,Uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hy=`uniform bool receiveShadow;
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
#endif`,Oy=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,By=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Wy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xy=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Px=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,t_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,c_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,d_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f_=`#define PHONG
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
}`,p_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,y_=`#define TOON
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
}`,x_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,__=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,b_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S_=`uniform float rotation;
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
}`,M_=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:$g,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:jg,aomap_pars_fragment:Qg,batching_pars_vertex:ty,batching_vertex:ey,begin_vertex:ny,beginnormal_vertex:iy,bsdfs:sy,iridescence_fragment:ry,bumpmap_pars_fragment:oy,clipping_planes_fragment:ay,clipping_planes_pars_fragment:ly,clipping_planes_pars_vertex:cy,clipping_planes_vertex:hy,color_fragment:uy,color_pars_fragment:dy,color_pars_vertex:fy,color_vertex:py,common:my,cube_uv_reflection_fragment:gy,defaultnormal_vertex:yy,displacementmap_pars_vertex:xy,displacementmap_vertex:_y,emissivemap_fragment:vy,emissivemap_pars_fragment:Ey,colorspace_fragment:by,colorspace_pars_fragment:Sy,envmap_fragment:My,envmap_common_pars_fragment:Ty,envmap_pars_fragment:wy,envmap_pars_vertex:Ay,envmap_physical_pars_fragment:Oy,envmap_vertex:Ry,fog_vertex:Cy,fog_pars_vertex:Py,fog_fragment:Iy,fog_pars_fragment:Dy,gradientmap_pars_fragment:Ly,lightmap_pars_fragment:Uy,lights_lambert_fragment:Ny,lights_lambert_pars_fragment:Fy,lights_pars_begin:Hy,lights_toon_fragment:By,lights_toon_pars_fragment:ky,lights_phong_fragment:zy,lights_phong_pars_fragment:Gy,lights_physical_fragment:Vy,lights_physical_pars_fragment:Wy,lights_fragment_begin:Xy,lights_fragment_maps:qy,lights_fragment_end:Yy,logdepthbuf_fragment:$y,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:Jy,logdepthbuf_vertex:Ky,map_fragment:jy,map_pars_fragment:Qy,map_particle_fragment:tx,map_particle_pars_fragment:ex,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ox,morphtarget_pars_vertex:ax,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:xx,opaque_fragment:_x,packing:vx,premultiplied_alpha_fragment:Ex,project_vertex:bx,dithering_fragment:Sx,dithering_pars_fragment:Mx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Px,skinbase_vertex:Ix,skinning_pars_vertex:Dx,skinning_vertex:Lx,skinnormal_vertex:Ux,specularmap_fragment:Nx,specularmap_pars_fragment:Fx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Ox,transmission_fragment:Bx,transmission_pars_fragment:kx,uv_pars_fragment:zx,uv_pars_vertex:Gx,uv_vertex:Vx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:$x,cube_vert:Zx,cube_frag:Jx,depth_vert:Kx,depth_frag:jx,distanceRGBA_vert:Qx,distanceRGBA_frag:t_,equirect_vert:e_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:d_,meshphong_vert:f_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:y_,meshtoon_frag:x_,points_vert:__,points_frag:v_,shadow_vert:E_,shadow_frag:b_,sprite_vert:S_,sprite_frag:M_},Xt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},zi={basic:{uniforms:Un([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Un([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Un([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Un([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Un([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new te(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Un([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Un([Xt.points,Xt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Un([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Un([Xt.common,Xt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Un([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Un([Xt.sprite,Xt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Un([Xt.common,Xt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Un([Xt.lights,Xt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};zi.physical={uniforms:Un([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Uc={r:0,b:0,g:0},rr=new Ln,T_=new Ae;function w_(i,t,e,n,s,r,o){let a=new te(0),l=r===!0?0:1,c,h,d=null,p=0,u=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function y(x){let _=!1,b=m(x);b===null?f(a,l):b&&b.isColor&&(f(b,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){let b=m(_);b&&(b.isCubeTexture||b.mapping===ua)?(h===void 0&&(h=new gt(new De(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:sr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,D,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rr.copy(_.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(rr)),h.material.toneMapped=Ne.getTransfer(b.colorSpace)!==Ve,(d!==b||p!==b.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,p=b.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new gt(new _e(2,2),new bn({name:"BackgroundMaterial",uniforms:sr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ne.getTransfer(b.colorSpace)!==Ve,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,p=b.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,_){x.getRGB(Uc,gu(i)),n.buffers.color.setClear(Uc.r,Uc.g,Uc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:y,addToRenderList:g,dispose:v}}function A_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(E,U,k,B,V){let W=!1,J=d(B,k,U);r!==J&&(r=J,c(r.object)),W=u(E,B,k,V),W&&m(E,B,k,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(E,U,k,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function d(E,U,k){let B=k.wireframe===!0,V=n[E.id];V===void 0&&(V={},n[E.id]=V);let W=V[U.id];W===void 0&&(W={},V[U.id]=W);let J=W[B];return J===void 0&&(J=p(l()),W[B]=J),J}function p(E){let U=[],k=[],B=[];for(let V=0;V<e;V++)U[V]=0,k[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:B,object:E,attributes:{},index:null}}function u(E,U,k,B){let V=r.attributes,W=U.attributes,J=0,pt=k.getAttributes();for(let j in pt)if(pt[j].location>=0){let Tt=V[j],It=W[j];if(It===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(It=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(It=E.instanceColor)),Tt===void 0||Tt.attribute!==It||It&&Tt.data!==It.data)return!0;J++}return r.attributesNum!==J||r.index!==B}function m(E,U,k,B){let V={},W=U.attributes,J=0,pt=k.getAttributes();for(let j in pt)if(pt[j].location>=0){let Tt=W[j];Tt===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(Tt=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(Tt=E.instanceColor));let It={};It.attribute=Tt,Tt&&Tt.data&&(It.data=Tt.data),V[j]=It,J++}r.attributes=V,r.attributesNum=J,r.index=B}function y(){let E=r.newAttributes;for(let U=0,k=E.length;U<k;U++)E[U]=0}function g(E){f(E,0)}function f(E,U){let k=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;k[E]=1,B[E]===0&&(i.enableVertexAttribArray(E),B[E]=1),V[E]!==U&&(i.vertexAttribDivisor(E,U),V[E]=U)}function v(){let E=r.newAttributes,U=r.enabledAttributes;for(let k=0,B=U.length;k<B;k++)U[k]!==E[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function x(E,U,k,B,V,W,J){J===!0?i.vertexAttribIPointer(E,U,k,V,W):i.vertexAttribPointer(E,U,k,B,V,W)}function _(E,U,k,B){y();let V=B.attributes,W=k.getAttributes(),J=U.defaultAttributeValues;for(let pt in W){let j=W[pt];if(j.location>=0){let bt=V[pt];if(bt===void 0&&(pt==="instanceMatrix"&&E.instanceMatrix&&(bt=E.instanceMatrix),pt==="instanceColor"&&E.instanceColor&&(bt=E.instanceColor)),bt!==void 0){let Tt=bt.normalized,It=bt.itemSize,Bt=t.get(bt);if(Bt===void 0)continue;let Vt=Bt.buffer,qt=Bt.type,Zt=Bt.bytesPerElement,nt=qt===i.INT||qt===i.UNSIGNED_INT||bt.gpuType===jl;if(bt.isInterleavedBufferAttribute){let dt=bt.data,Mt=dt.stride,Ut=bt.offset;if(dt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<j.locationSize;Rt++)f(j.location+Rt,dt.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Rt=0;Rt<j.locationSize;Rt++)g(j.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let Rt=0;Rt<j.locationSize;Rt++)x(j.location+Rt,It/j.locationSize,qt,Tt,Mt*Zt,(Ut+It/j.locationSize*Rt)*Zt,nt)}else{if(bt.isInstancedBufferAttribute){for(let dt=0;dt<j.locationSize;dt++)f(j.location+dt,bt.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let dt=0;dt<j.locationSize;dt++)g(j.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let dt=0;dt<j.locationSize;dt++)x(j.location+dt,It/j.locationSize,qt,Tt,It*Zt,It/j.locationSize*dt*Zt,nt)}}else if(J!==void 0){let Tt=J[pt];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(j.location,Tt);break;case 3:i.vertexAttrib3fv(j.location,Tt);break;case 4:i.vertexAttrib4fv(j.location,Tt);break;default:i.vertexAttrib1fv(j.location,Tt)}}}}v()}function b(){M();for(let E in n){let U=n[E];for(let k in U){let B=U[k];for(let V in B)h(B[V].object),delete B[V];delete U[k]}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let U=n[E.id];for(let k in U){let B=U[k];for(let V in B)h(B[V].object),delete B[V];delete U[k]}delete n[E.id]}function D(E){for(let U in n){let k=n[U];if(k[E.id]===void 0)continue;let B=k[E.id];for(let V in B)h(B[V].object),delete B[V];delete k[E.id]}}function M(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function R_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,n,1)}function l(c,h,d,p){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],p[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,d);let m=0;for(let y=0;y<d;y++)m+=h[y]*p[y];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function C_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==si&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let M=D===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Mi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ti&&!M)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function P_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,x=v*4,_=f.clippingState||null;l.value=_,_=h(m,p,x,u);for(let b=0;b!==x;++b)_[b]=e[b];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let f=u+y*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,_=u;x!==y;++x,_+=4)o.copy(d[x]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function I_(i){let t=new WeakMap;function e(o,a){return a===Zl?o.mapping=nr:a===Jl&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zl||a===Jl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new vl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kr=4,ip=[.125,.215,.35,.446,.526,.582],lr=20,Eu=new la,sp=new te,bu=null,Su=0,Mu=0,Tu=!1,ar=(1+Math.sqrt(5))/2,Jr=1/ar,rp=[new R(-ar,Jr,0),new R(ar,Jr,0),new R(-Jr,0,ar),new R(Jr,0,ar),new R(0,ar,-Jr),new R(0,ar,Jr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],D_=new R,Qr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=D_}=r;bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bu,Su,Mu),this._renderer.xr.enabled=Tu,t.scissorTest=!1,Nc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Yr,format:si,colorSpace:$s,depthBuffer:!1},s=op(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=op(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L_(r)),this._blurMaterial=U_(r,t,e)}return s}_compileMaterial(t){let e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,Eu)}_sceneToCubeUV(t,e,n,s,r){let l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,u=d.toneMapping;d.getClearColor(sp),d.toneMapping=ss,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let y=new sn({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new gt(new De,y),f=!1,v=t.background;v?v.isColor&&(y.color.copy(v),t.background=null,f=!0):(y.color.copy(sp),f=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let b=this._cubeSize;Nc(s,_*b,x>2?b:0,b,b),d.setRenderTarget(s),f&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=p,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ap());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Nc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Eu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rp[(s-r-1)%rp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new gt(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*lr-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):lr;g>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${lr}`);let f=[],v=0;for(let D=0;D<lr;++D){let M=D/y,S=Math.exp(-M*M/2);f.push(S),D===0?v+=S:D<g&&(v+=2*S)}for(let D=0;D<f.length;D++)f[D]=f[D]/v;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=m,p.mipInt.value=x-n;let _=this._sizeLods[s],b=3*_*(s>x-Kr?s-x+Kr:0),w=4*(this._cubeSize-_);Nc(e,b,w,3*_,2*_),l.setRenderTarget(e),l.render(d,Eu)}};function L_(i){let t=[],e=[],n=[],s=i,r=i-Kr+1+ip.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Kr?l=ip[o-i+Kr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,y=3,g=2,f=1,v=new Float32Array(y*m*u),x=new Float32Array(g*m*u),_=new Float32Array(f*m*u);for(let w=0;w<u;w++){let D=w%3*2/3-1,M=w>2?0:-1,S=[D,M,0,D+2/3,M,0,D+2/3,M+1,0,D,M,0,D+2/3,M+1,0,D,M+1,0];v.set(S,y*m*w),x.set(p,g*m*w);let E=[w,w,w,w,w,w];_.set(E,f*m*w)}let b=new Re;b.setAttribute("position",new Le(v,y)),b.setAttribute("uv",new Le(x,g)),b.setAttribute("faceIndex",new Le(_,f)),t.push(b),s>Kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function op(i,t,e){let n=new Ui(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function U_(i,t,e){let n=new Float32Array(lr),s=new R(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function ap(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function lp(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function Nu(){return`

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
	`}function N_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zl||l===Jl,h=l===nr||l===ir;if(c||h){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Qr(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Qr(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function F_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let u in p)t.update(p[u],i.ARRAY_BUFFER)}function c(d){let p=[],u=d.index,m=d.attributes.position,y=0;if(u!==null){let v=u.array;y=u.version;for(let x=0,_=v.length;x<_;x+=3){let b=v[x+0],w=v[x+1],D=v[x+2];p.push(b,w,w,D,D,b)}}else if(m!==void 0){let v=m.array;y=m.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let b=x+0,w=x+1,D=x+2;p.push(b,w,w,D,D,b)}}else return;let g=new(mu(p)?Bo:Oo)(p,1);g.version=y;let f=r.get(d);f&&t.remove(f),r.set(d,g)}function h(d){let p=r.get(d);if(p){let u=d.index;u!==null&&p.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function O_(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function c(p,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,p*o,m),e.update(u,n,m))}function h(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,m);let g=0;for(let f=0;f<m;f++)g+=u[f];e.update(g,n,1)}function d(p,u,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/o,u[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,y,0,m);let f=0;for(let v=0;v<m;v++)f+=u[v]*y[v];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function B_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k_(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let S=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;u===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*d),D=new Ho(w,_,b,d);D.type=Ti,D.needsUpdate=!0;let M=x*4;for(let E=0;E<d;E++){let U=g[E],k=f[E],B=v[E],V=_*b*4*E;for(let W=0;W<U.count;W++){let J=W*M;u===!0&&(s.fromBufferAttribute(U,W),w[V+J+0]=s.x,w[V+J+1]=s.y,w[V+J+2]=s.z,w[V+J+3]=0),m===!0&&(s.fromBufferAttribute(k,W),w[V+J+4]=s.x,w[V+J+5]=s.y,w[V+J+6]=s.z,w[V+J+7]=0),y===!0&&(s.fromBufferAttribute(B,W),w[V+J+8]=s.x,w[V+J+9]=s.y,w[V+J+10]=s.z,w[V+J+11]=B.itemSize===4?s.w:1)}}p={count:d,texture:D,size:new xt(_,b)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function z_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ap=new Dn,cp=new Xo(1,1),Rp=new Ho,Cp=new xl,Pp=new zo,hp=[],up=[],dp=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oc(i,t){let e=up[t];e===void 0&&(e=new Int32Array(t),up[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(yn(e,n))return;pp.set(n),i.uniformMatrix2fv(this.addr,!1,pp),xn(e,n)}}function Y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(yn(e,n))return;fp.set(n),i.uniformMatrix3fv(this.addr,!1,fp),xn(e,n)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(yn(e,n))return;dp.set(n),i.uniformMatrix4fv(this.addr,!1,dp),xn(e,n)}}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function Q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cp.compareFunction=du,r=cp):r=Ap,e.setTexture2D(t||r,s)}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cp,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pp,s)}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rp,s)}function a1(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return $_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return o1}}function l1(i,t){i.uniform1fv(this.addr,t)}function c1(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function h1(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function u1(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function d1(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f1(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p1(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m1(i,t){i.uniform1iv(this.addr,t)}function g1(i,t){i.uniform2iv(this.addr,t)}function y1(i,t){i.uniform3iv(this.addr,t)}function x1(i,t){i.uniform4iv(this.addr,t)}function _1(i,t){i.uniform1uiv(this.addr,t)}function v1(i,t){i.uniform2uiv(this.addr,t)}function E1(i,t){i.uniform3uiv(this.addr,t)}function b1(i,t){i.uniform4uiv(this.addr,t)}function S1(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ap,r[o])}function M1(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cp,r[o])}function T1(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pp,r[o])}function w1(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rp,r[o])}function A1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return y1;case 35669:case 35673:return x1;case 5125:return _1;case 36294:return v1;case 36295:return E1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return w1}}var Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a1(e.type)}},Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A1(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function mp(i,t){i.seq.push(t),i.map[t.id]=t}function R1(i,t,e){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),o=wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mp(e,c===void 0?new Au(a,i,t):new Ru(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Cu(a),mp(e,d)),e=d}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);R1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var C1=37297,P1=0;function I1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yp=new xe;function D1(i){Ne._getMatrix(yp,Ne.workingColorSpace,i);let t=`mat3( ${yp.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Uo:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I1(i.getShaderSource(t),a)}else return r}function L1(i,t){let e=D1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U1(i,t){let e;switch(t){case Pf:e="Linear";break;case If:e="Reinhard";break;case Df:e="Cineon";break;case $l:e="ACESFilmic";break;case Uf:e="AgX";break;case Nf:e="Neutral";break;case Lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new R;function N1(){Ne.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function H1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ya(i){return i!==""}function _p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(i){return i.replace(B1,z1)}var k1=new Map;function z1(i,t){let e=be[t];if(e===void 0){let n=k1.get(t);if(n!==void 0)e=be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pu(e)}var G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(i){return i.replace(G1,V1)}function V1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function W1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function X1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:t="ENVMAP_MODE_REFRACTION";break}return t}function Y1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case Rf:t="ENVMAP_BLENDING_MIX";break;case Cf:t="ENVMAP_BLENDING_ADD";break}return t}function $1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=W1(e),c=X1(e),h=q1(e),d=Y1(e),p=$1(e),u=F1(e),m=H1(r),y=s.createProgram(),g,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),f.length>0&&(f+=`
`)):(g=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),f=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?be.tonemapping_pars_fragment:"",e.toneMapping!==ss?U1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,L1("linearToOutputTexel",e.outputColorSpace),N1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=Pu(o),o=_p(o,e),o=vp(o,e),a=Pu(a),a=_p(a,e),a=vp(a,e),o=Ep(o),a=Ep(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=v+g+o,_=v+f+a,b=gp(s,s.VERTEX_SHADER,x),w=gp(s,s.FRAGMENT_SHADER,_);s.attachShader(y,b),s.attachShader(y,w),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(U){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(y)||"",B=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(w)||"",W=k.trim(),J=B.trim(),pt=V.trim(),j=!0,bt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,w);else{let Tt=xp(s,b,"vertex"),It=xp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+Tt+`
`+It)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(J===""||pt==="")&&(bt=!1);bt&&(U.diagnostics={runnable:j,programLog:W,vertexShader:{log:J,prefix:g},fragmentShader:{log:pt,prefix:f}})}s.deleteShader(b),s.deleteShader(w),M=new jr(s,y),S=O1(s,y)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,C1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=w,this}var J1=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Du(t),e.set(t,n)),n}},Du=class{constructor(t){this.id=J1++,this.code=t,this.usedTimes=0}};function K1(i,t,e,n,s,r,o){let a=new Nr,l=new Iu,c=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,E,U,k,B){let V=k.fog,W=B.geometry,J=S.isMeshStandardMaterial?k.environment:null,pt=(S.isMeshStandardMaterial?e:t).get(S.envMap||J),j=pt&&pt.mapping===ua?pt.image.height:null,bt=m[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,It=Tt!==void 0?Tt.length:0,Bt=0;W.morphAttributes.position!==void 0&&(Bt=1),W.morphAttributes.normal!==void 0&&(Bt=2),W.morphAttributes.color!==void 0&&(Bt=3);let Vt,qt,Zt,nt;if(bt){let me=zi[bt];Vt=me.vertexShader,qt=me.fragmentShader}else Vt=S.vertexShader,qt=S.fragmentShader,l.update(S),Zt=l.getVertexShaderID(S),nt=l.getFragmentShaderID(S);let dt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ut=B.isInstancedMesh===!0,Rt=B.isBatchedMesh===!0,ct=!!S.map,se=!!S.matcap,N=!!pt,ht=!!S.aoMap,et=!!S.lightMap,rt=!!S.bumpMap,z=!!S.normalMap,tt=!!S.displacementMap,st=!!S.emissiveMap,mt=!!S.metalnessMap,Ft=!!S.roughnessMap,kt=S.anisotropy>0,L=S.clearcoat>0,T=S.dispersion>0,Z=S.iridescence>0,ot=S.sheen>0,A=S.transmission>0,I=kt&&!!S.anisotropyMap,F=L&&!!S.clearcoatMap,H=L&&!!S.clearcoatNormalMap,X=L&&!!S.clearcoatRoughnessMap,it=Z&&!!S.iridescenceMap,K=Z&&!!S.iridescenceThicknessMap,ut=ot&&!!S.sheenColorMap,St=ot&&!!S.sheenRoughnessMap,_t=!!S.specularMap,ft=!!S.specularColorMap,zt=!!S.specularIntensityMap,O=A&&!!S.transmissionMap,Et=A&&!!S.thicknessMap,Pt=!!S.gradientMap,Yt=!!S.alphaMap,At=S.alphaTest>0,vt=!!S.alphaHash,Ot=!!S.extensions,Dt=ss;S.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let Ce={shaderID:bt,shaderType:S.type,shaderName:S.name,vertexShader:Vt,fragmentShader:qt,defines:S.defines,customVertexShaderID:Zt,customFragmentShaderID:nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Rt,batchingColor:Rt&&B._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&B.instanceColor!==null,instancingMorph:Ut&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:$s,alphaToCoverage:!!S.alphaToCoverage,map:ct,matcap:se,envMap:N,envMapMode:N&&pt.mapping,envMapCubeUVHeight:j,aoMap:ht,lightMap:et,bumpMap:rt,normalMap:z,displacementMap:p&&tt,emissiveMap:st,normalMapObjectSpace:z&&S.normalMapType===Bf,normalMapTangentSpace:z&&S.normalMapType===Lc,metalnessMap:mt,roughnessMap:Ft,anisotropy:kt,anisotropyMap:I,clearcoat:L,clearcoatMap:F,clearcoatNormalMap:H,clearcoatRoughnessMap:X,dispersion:T,iridescence:Z,iridescenceMap:it,iridescenceThicknessMap:K,sheen:ot,sheenColorMap:ut,sheenRoughnessMap:St,specularMap:_t,specularColorMap:ft,specularIntensityMap:zt,transmission:A,transmissionMap:O,thicknessMap:Et,gradientMap:Pt,opaque:S.transparent===!1&&S.blending===Di&&S.alphaToCoverage===!1,alphaMap:Yt,alphaTest:At,alphaHash:vt,combine:S.combine,mapUv:ct&&y(S.map.channel),aoMapUv:ht&&y(S.aoMap.channel),lightMapUv:et&&y(S.lightMap.channel),bumpMapUv:rt&&y(S.bumpMap.channel),normalMapUv:z&&y(S.normalMap.channel),displacementMapUv:tt&&y(S.displacementMap.channel),emissiveMapUv:st&&y(S.emissiveMap.channel),metalnessMapUv:mt&&y(S.metalnessMap.channel),roughnessMapUv:Ft&&y(S.roughnessMap.channel),anisotropyMapUv:I&&y(S.anisotropyMap.channel),clearcoatMapUv:F&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:H&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:K&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:St&&y(S.sheenRoughnessMap.channel),specularMapUv:_t&&y(S.specularMap.channel),specularColorMapUv:ft&&y(S.specularColorMap.channel),specularIntensityMapUv:zt&&y(S.specularIntensityMap.channel),transmissionMapUv:O&&y(S.transmissionMap.channel),thicknessMapUv:Et&&y(S.thicknessMap.channel),alphaMapUv:Yt&&y(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(z||kt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(ct||Yt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:ct&&S.map.isVideoTexture===!0&&Ne.getTransfer(S.map.colorSpace)===Ve,decodeVideoTextureEmissive:st&&S.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(S.emissiveMap.colorSpace)===Ve,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ke,flipSided:S.side===wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function f(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)E.push(U),E.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(v(E,S),x(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function v(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let E=m[S.type],U;if(E){let k=zi[E];U=Jf.clone(k.uniforms)}else U=S.uniforms;return U}function b(S,E){let U;for(let k=0,B=h.length;k<B;k++){let V=h[k];if(V.cacheKey===E){U=V,++U.usedTimes;break}}return U===void 0&&(U=new Z1(i,E,S,r),h.push(U)),U}function w(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function D(S){l.remove(S)}function M(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:D,programs:h,dispose:M}}function j1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,u,m,y,g){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:m,renderOrder:d.renderOrder,z:y,group:g},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=y,f.group=g),t++,f}function a(d,p,u,m,y,g){let f=o(d,p,u,m,y,g);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function l(d,p,u,m,y,g){let f=o(d,p,u,m,y,g);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,p){e.length>1&&e.sort(d||Q1),n.length>1&&n.sort(p||Sp),s.length>1&&s.sort(p||Sp)}function h(){for(let d=t,p=i.length;d<p;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mp,i.set(n,[o])):s>=r.length?(o=new Mp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new te};break;case"SpotLight":e={position:new R,direction:new R,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var iv=0;function sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rv(i){let t=new ev,e=nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new Ae,o=new Ae;function a(c){let h=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,y=0,g=0,f=0,v=0,x=0,_=0,b=0,w=0,D=0;c.sort(sv);for(let S=0,E=c.length;S<E;S++){let U=c[S],k=U.color,B=U.intensity,V=U.distance,W=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=k.r*B,d+=k.g*B,p+=k.b*B;else if(U.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(U.sh.coefficients[J],B);D++}else if(U.isDirectionalLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let pt=U.shadow,j=e.get(U);j.shadowIntensity=pt.intensity,j.shadowBias=pt.bias,j.shadowNormalBias=pt.normalBias,j.shadowRadius=pt.radius,j.shadowMapSize=pt.mapSize,n.directionalShadow[u]=j,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=U.shadow.matrix,v++}n.directional[u]=J,u++}else if(U.isSpotLight){let J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(k).multiplyScalar(B),J.distance=V,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[y]=J;let pt=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,pt.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[y]=pt.matrix,U.castShadow){let j=e.get(U);j.shadowIntensity=pt.intensity,j.shadowBias=pt.bias,j.shadowNormalBias=pt.normalBias,j.shadowRadius=pt.radius,j.shadowMapSize=pt.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=W,_++}y++}else if(U.isRectAreaLight){let J=t.get(U);J.color.copy(k).multiplyScalar(B),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=J,g++}else if(U.isPointLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let pt=U.shadow,j=e.get(U);j.shadowIntensity=pt.intensity,j.shadowBias=pt.bias,j.shadowNormalBias=pt.normalBias,j.shadowRadius=pt.radius,j.shadowMapSize=pt.mapSize,j.shadowCameraNear=pt.camera.near,j.shadowCameraFar=pt.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=U.shadow.matrix,x++}n.point[m]=J,m++}else if(U.isHemisphereLight){let J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(B),J.groundColor.copy(U.groundColor).multiplyScalar(B),n.hemi[f]=J,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let M=n.hash;(M.directionalLength!==u||M.pointLength!==m||M.spotLength!==y||M.rectAreaLength!==g||M.hemiLength!==f||M.numDirectionalShadows!==v||M.numPointShadows!==x||M.numSpotShadows!==_||M.numSpotMaps!==b||M.numLightProbes!==D)&&(n.directional.length=u,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=D,M.directionalLength=u,M.pointLength=m,M.spotLength=y,M.rectAreaLength=g,M.hemiLength=f,M.numDirectionalShadows=v,M.numPointShadows=x,M.numSpotShadows=_,M.numSpotMaps=b,M.numLightProbes=D,n.version=iv++)}function l(c,h){let d=0,p=0,u=0,m=0,y=0,g=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let x=c[f];if(x.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(x.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function Tp(i){let t=new rv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ov(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tp(i),t.set(s,[a])):r>=o.length?(a=new Tp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cv(i,t,e){let n=new Br,s=new xt,r=new xt,o=new Ge,a=new Al({depthPacking:Of}),l=new Rl,c={},h=e.maxTextureSize,d={[ts]:wn,[wn]:ts,[ke]:ke},p=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:av,fragmentShader:lv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let f=this.type;this.render=function(w,D,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),E=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(is),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=f!==ki&&this.type===ki,V=f===ki&&this.type!==ki;for(let W=0,J=w.length;W<J;W++){let pt=w[W],j=pt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let bt=j.getFrameExtents();if(s.multiply(bt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/bt.x),s.x=r.x*bt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/bt.y),s.y=r.y*bt.y,j.mapSize.y=r.y)),j.map===null||B===!0||V===!0){let It=this.type!==ki?{minFilter:zn,magFilter:zn}:{};j.map!==null&&j.map.dispose(),j.map=new Ui(s.x,s.y,It),j.map.texture.name=pt.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let Tt=j.getViewportCount();for(let It=0;It<Tt;It++){let Bt=j.getViewport(It);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),k.viewport(o),j.updateMatrices(pt,It),n=j.getFrustum(),_(D,M,j.camera,pt,this.type)}j.isPointLightShadow!==!0&&this.type===ki&&v(j,M),j.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,E,U)};function v(w,D){let M=t.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ui(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(D,null,M,p,y,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(D,null,M,u,y,null)}function x(w,D,M,S){let E=null,U=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)E=U;else if(E=M.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let k=E.uuid,B=D.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let W=V[B];W===void 0&&(W=E.clone(),V[B]=W,D.addEventListener("dispose",b)),E=W}if(E.visible=D.visible,E.wireframe=D.wireframe,S===ki?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:d[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=i.properties.get(E);k.light=M}return E}function _(w,D,M,S,E){if(w.visible===!1)return;if(w.layers.test(D.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===ki)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let B=t.update(w),V=w.material;if(Array.isArray(V)){let W=B.groups;for(let J=0,pt=W.length;J<pt;J++){let j=W[J],bt=V[j.materialIndex];if(bt&&bt.visible){let Tt=x(w,bt,S,E);w.onBeforeShadow(i,w,D,M,B,Tt,j),i.renderBufferDirect(M,null,B,Tt,w,j),w.onAfterShadow(i,w,D,M,B,Tt,j)}}}else if(V.visible){let W=x(w,V,S,E);w.onBeforeShadow(i,w,D,M,B,W,null),i.renderBufferDirect(M,null,B,W,w,null),w.onAfterShadow(i,w,D,M,B,W,null)}}let k=w.children;for(let B=0,V=k.length;B<V;B++)_(k[B],D,M,S,E)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let S=c[M],E=w.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var hv={[kl]:zl,[Gl]:Xl,[Vl]:ql,[Ys]:Wl,[zl]:kl,[Xl]:Gl,[ql]:Vl,[Wl]:Ys};function uv(i,t){function e(){let O=!1,Et=new Ge,Pt=null,Yt=new Ge(0,0,0,0);return{setMask:function(At){Pt!==At&&!O&&(i.colorMask(At,At,At,At),Pt=At)},setLocked:function(At){O=At},setClear:function(At,vt,Ot,Dt,Ce){Ce===!0&&(At*=Dt,vt*=Dt,Ot*=Dt),Et.set(At,vt,Ot,Dt),Yt.equals(Et)===!1&&(i.clearColor(At,vt,Ot,Dt),Yt.copy(Et))},reset:function(){O=!1,Pt=null,Yt.set(-1,0,0,0)}}}function n(){let O=!1,Et=!1,Pt=null,Yt=null,At=null;return{setReversed:function(vt){if(Et!==vt){let Ot=t.get("EXT_clip_control");vt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Et=vt;let Dt=At;At=null,this.setClear(Dt)}},getReversed:function(){return Et},setTest:function(vt){vt?dt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(vt){Pt!==vt&&!O&&(i.depthMask(vt),Pt=vt)},setFunc:function(vt){if(Et&&(vt=hv[vt]),Yt!==vt){switch(vt){case kl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Gl:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Vl:i.depthFunc(i.EQUAL);break;case Wl:i.depthFunc(i.GEQUAL);break;case Xl:i.depthFunc(i.GREATER);break;case ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Yt=vt}},setLocked:function(vt){O=vt},setClear:function(vt){At!==vt&&(Et&&(vt=1-vt),i.clearDepth(vt),At=vt)},reset:function(){O=!1,Pt=null,Yt=null,At=null,Et=!1}}}function s(){let O=!1,Et=null,Pt=null,Yt=null,At=null,vt=null,Ot=null,Dt=null,Ce=null;return{setTest:function(me){O||(me?dt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(me){Et!==me&&!O&&(i.stencilMask(me),Et=me)},setFunc:function(me,ve,Fe){(Pt!==me||Yt!==ve||At!==Fe)&&(i.stencilFunc(me,ve,Fe),Pt=me,Yt=ve,At=Fe)},setOp:function(me,ve,Fe){(vt!==me||Ot!==ve||Dt!==Fe)&&(i.stencilOp(me,ve,Fe),vt=me,Ot=ve,Dt=Fe)},setLocked:function(me){O=me},setClear:function(me){Ce!==me&&(i.clearStencil(me),Ce=me)},reset:function(){O=!1,Et=null,Pt=null,Yt=null,At=null,vt=null,Ot=null,Dt=null,Ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,u=[],m=null,y=!1,g=null,f=null,v=null,x=null,_=null,b=null,w=null,D=new te(0,0,0),M=0,S=!1,E=null,U=null,k=null,B=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,pt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=pt>=1):j.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=pt>=2);let bt=null,Tt={},It=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Vt=new Ge().fromArray(It),qt=new Ge().fromArray(Bt);function Zt(O,Et,Pt,Yt){let At=new Uint8Array(4),vt=i.createTexture();i.bindTexture(O,vt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Pt;Ot++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(Et+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return vt}let nt={};nt[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ys),rt(!1),z(jh),dt(i.CULL_FACE),ht(is);function dt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Mt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ut(O,Et){return d[O]!==Et?(i.bindFramebuffer(O,Et),d[O]=Et,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Rt(O,Et){let Pt=u,Yt=!1;if(O){Pt=p.get(Et),Pt===void 0&&(Pt=[],p.set(Et,Pt));let At=O.textures;if(Pt.length!==At.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Ot=At.length;vt<Ot;vt++)Pt[vt]=i.COLOR_ATTACHMENT0+vt;Pt.length=At.length,Yt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,Yt=!0);Yt&&i.drawBuffers(Pt)}function ct(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let se={[Ss]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};se[ff]=i.MIN,se[pf]=i.MAX;let N={[mf]:i.ZERO,[gf]:i.ONE,[yf]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[Ef]:i.DST_COLOR,[_f]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(O,Et,Pt,Yt,At,vt,Ot,Dt,Ce,me){if(O===is){y===!0&&(Mt(i.BLEND),y=!1);return}if(y===!1&&(dt(i.BLEND),y=!0),O!==hf){if(O!==g||me!==S){if((f!==Ss||_!==Ss)&&(i.blendEquation(i.FUNC_ADD),f=Ss,_=Ss),me)switch(O){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,x=null,b=null,w=null,D.set(0,0,0),M=0,g=O,S=me}return}At=At||Et,vt=vt||Pt,Ot=Ot||Yt,(Et!==f||At!==_)&&(i.blendEquationSeparate(se[Et],se[At]),f=Et,_=At),(Pt!==v||Yt!==x||vt!==b||Ot!==w)&&(i.blendFuncSeparate(N[Pt],N[Yt],N[vt],N[Ot]),v=Pt,x=Yt,b=vt,w=Ot),(Dt.equals(D)===!1||Ce!==M)&&(i.blendColor(Dt.r,Dt.g,Dt.b,Ce),D.copy(Dt),M=Ce),g=O,S=!1}function et(O,Et){O.side===ke?Mt(i.CULL_FACE):dt(i.CULL_FACE);let Pt=O.side===wn;Et&&(Pt=!Pt),rt(Pt),O.blending===Di&&O.transparent===!1?ht(is):ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Yt=O.stencilWrite;a.setTest(Yt),Yt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),st(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){E!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),E=O)}function z(O){O!==lf?(dt(i.CULL_FACE),O!==U&&(O===jh?i.cullFace(i.BACK):O===cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),U=O}function tt(O){O!==k&&(J&&i.lineWidth(O),k=O)}function st(O,Et,Pt){O?(dt(i.POLYGON_OFFSET_FILL),(B!==Et||V!==Pt)&&(i.polygonOffset(Et,Pt),B=Et,V=Pt)):Mt(i.POLYGON_OFFSET_FILL)}function mt(O){O?dt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Ft(O){O===void 0&&(O=i.TEXTURE0+W-1),bt!==O&&(i.activeTexture(O),bt=O)}function kt(O,Et,Pt){Pt===void 0&&(bt===null?Pt=i.TEXTURE0+W-1:Pt=bt);let Yt=Tt[Pt];Yt===void 0&&(Yt={type:void 0,texture:void 0},Tt[Pt]=Yt),(Yt.type!==O||Yt.texture!==Et)&&(bt!==Pt&&(i.activeTexture(Pt),bt=Pt),i.bindTexture(O,Et||nt[O]),Yt.type=O,Yt.texture=Et)}function L(){let O=Tt[bt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function A(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function I(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function F(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(O){Vt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Vt.copy(O))}function St(O){qt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),qt.copy(O))}function _t(O,Et){let Pt=c.get(Et);Pt===void 0&&(Pt=new WeakMap,c.set(Et,Pt));let Yt=Pt.get(O);Yt===void 0&&(Yt=i.getUniformBlockIndex(Et,O.name),Pt.set(O,Yt))}function ft(O,Et){let Yt=c.get(Et).get(O);l.get(Et)!==Yt&&(i.uniformBlockBinding(Et,Yt,O.__bindingPointIndex),l.set(Et,Yt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},bt=null,Tt={},d={},p=new WeakMap,u=[],m=null,y=!1,g=null,f=null,v=null,x=null,_=null,b=null,w=null,D=new te(0,0,0),M=0,S=!1,E=null,U=null,k=null,B=null,V=null,Vt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Mt,bindFramebuffer:Ut,drawBuffers:Rt,useProgram:ct,setBlending:ht,setMaterial:et,setFlipSided:rt,setCullFace:z,setLineWidth:tt,setPolygonOffset:st,setScissorTest:mt,activeTexture:Ft,bindTexture:kt,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:Z,texImage2D:it,texImage3D:K,updateUBOMapping:_t,uniformBlockBinding:ft,texStorage2D:H,texStorage3D:X,texSubImage2D:ot,texSubImage3D:A,compressedTexSubImage2D:I,compressedTexSubImage3D:F,scissor:ut,viewport:St,reset:zt}}function dv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return u?new OffscreenCanvas(L,T):Dr("canvas")}function y(L,T,Z){let ot=1,A=kt(L);if((A.width>Z||A.height>Z)&&(ot=Z/Math.max(A.width,A.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let I=Math.floor(ot*A.width),F=Math.floor(ot*A.height);d===void 0&&(d=m(I,F));let H=T?m(I,F):d;return H.width=I,H.height=F,H.getContext("2d").drawImage(L,0,0,I,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+I+"x"+F+")."),H}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),L;return L}function g(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,T,Z,ot,A=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let I=T;if(T===i.RED&&(Z===i.FLOAT&&(I=i.R32F),Z===i.HALF_FLOAT&&(I=i.R16F),Z===i.UNSIGNED_BYTE&&(I=i.R8)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(I=i.R8UI),Z===i.UNSIGNED_SHORT&&(I=i.R16UI),Z===i.UNSIGNED_INT&&(I=i.R32UI),Z===i.BYTE&&(I=i.R8I),Z===i.SHORT&&(I=i.R16I),Z===i.INT&&(I=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(I=i.RG32F),Z===i.HALF_FLOAT&&(I=i.RG16F),Z===i.UNSIGNED_BYTE&&(I=i.RG8)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(I=i.RG8UI),Z===i.UNSIGNED_SHORT&&(I=i.RG16UI),Z===i.UNSIGNED_INT&&(I=i.RG32UI),Z===i.BYTE&&(I=i.RG8I),Z===i.SHORT&&(I=i.RG16I),Z===i.INT&&(I=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(I=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(I=i.RGB16UI),Z===i.UNSIGNED_INT&&(I=i.RGB32UI),Z===i.BYTE&&(I=i.RGB8I),Z===i.SHORT&&(I=i.RGB16I),Z===i.INT&&(I=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),Z===i.UNSIGNED_INT&&(I=i.RGBA32UI),Z===i.BYTE&&(I=i.RGBA8I),Z===i.SHORT&&(I=i.RGBA16I),Z===i.INT&&(I=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),T===i.RGBA){let F=A?Uo:Ne.getTransfer(ot);Z===i.FLOAT&&(I=i.RGBA32F),Z===i.HALF_FLOAT&&(I=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(I=F===Ve?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function _(L,T){let Z;return L?T===null||T===Is||T===$r?Z=i.DEPTH24_STENCIL8:T===Ti?Z=i.DEPTH32F_STENCIL8:T===qr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Is||T===$r?Z=i.DEPTH_COMPONENT24:T===Ti?Z=i.DEPTH_COMPONENT32F:T===qr&&(Z=i.DEPTH_COMPONENT16),Z}function b(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==zn&&L.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){let T=L.target;T.removeEventListener("dispose",w),M(T),T.isVideoTexture&&h.delete(T)}function D(L){let T=L.target;T.removeEventListener("dispose",D),E(T)}function M(L){let T=n.get(L);if(T.__webglInit===void 0)return;let Z=L.source,ot=p.get(Z);if(ot){let A=ot[T.__cacheKey];A.usedTimes--,A.usedTimes===0&&S(L),Object.keys(ot).length===0&&p.delete(Z)}n.remove(L)}function S(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let Z=L.source,ot=p.get(Z);delete ot[T.__cacheKey],o.memory.textures--}function E(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let A=0;A<T.__webglFramebuffer[ot].length;A++)i.deleteFramebuffer(T.__webglFramebuffer[ot][A]);else i.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[ot]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Z=L.textures;for(let ot=0,A=Z.length;ot<A;ot++){let I=n.get(Z[ot]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),o.memory.textures--),n.remove(Z[ot])}n.remove(L)}let U=0;function k(){U=0}function B(){let L=U;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function V(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function W(L,T){let Z=n.get(L);if(L.isVideoTexture&&mt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let ot=L.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Z,L,T);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function J(L,T){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){nt(Z,L,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function pt(L,T){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){nt(Z,L,T);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function j(L,T){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){dt(Z,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let bt={[En]:i.REPEAT,[bs]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},Tt={[zn]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[Kl]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},It={[kf]:i.NEVER,[qf]:i.ALWAYS,[zf]:i.LESS,[du]:i.LEQUAL,[Gf]:i.EQUAL,[Xf]:i.GEQUAL,[Vf]:i.GREATER,[Wf]:i.NOTEQUAL};function Bt(L,T){if(T.type===Ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xi||T.magFilter===Kl||T.magFilter===da||T.magFilter===Ps||T.minFilter===xi||T.minFilter===Kl||T.minFilter===da||T.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,bt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,bt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,bt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Tt[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zn||T.minFilter!==da&&T.minFilter!==Ps||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Vt(L,T){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));let ot=T.source,A=p.get(ot);A===void 0&&(A={},p.set(ot,A));let I=V(T);if(I!==L.__cacheKey){A[I]===void 0&&(A[I]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),A[I].usedTimes++;let F=A[L.__cacheKey];F!==void 0&&(A[L.__cacheKey].usedTimes--,F.usedTimes===0&&S(T)),L.__cacheKey=I,L.__webglTexture=A[I].texture}return Z}function qt(L,T,Z){return Math.floor(Math.floor(L/Z)/T)}function Zt(L,T,Z,ot){let I=L.updateRanges;if(I.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,ot,T.data);else{I.sort((K,ut)=>K.start-ut.start);let F=0;for(let K=1;K<I.length;K++){let ut=I[F],St=I[K],_t=ut.start+ut.count,ft=qt(St.start,T.width,4),zt=qt(ut.start,T.width,4);St.start<=_t+1&&ft===zt&&qt(St.start+St.count-1,T.width,4)===ft?ut.count=Math.max(ut.count,St.start+St.count-ut.start):(++F,I[F]=St)}I.length=F+1;let H=i.getParameter(i.UNPACK_ROW_LENGTH),X=i.getParameter(i.UNPACK_SKIP_PIXELS),it=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let K=0,ut=I.length;K<ut;K++){let St=I[K],_t=Math.floor(St.start/4),ft=Math.ceil(St.count/4),zt=_t%T.width,O=Math.floor(_t/T.width),Et=ft,Pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,zt,O,Et,Pt,Z,ot,T.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,H),i.pixelStorei(i.UNPACK_SKIP_PIXELS,X),i.pixelStorei(i.UNPACK_SKIP_ROWS,it)}}function nt(L,T,Z){let ot=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=i.TEXTURE_3D);let A=Vt(L,T),I=T.source;e.bindTexture(ot,L.__webglTexture,i.TEXTURE0+Z);let F=n.get(I);if(I.version!==F.__version||A===!0){e.activeTexture(i.TEXTURE0+Z);let H=Ne.getPrimaries(Ne.workingColorSpace),X=T.colorSpace===rs?null:Ne.getPrimaries(T.colorSpace),it=T.colorSpace===rs||H===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let K=y(T.image,!1,s.maxTextureSize);K=Ft(T,K);let ut=r.convert(T.format,T.colorSpace),St=r.convert(T.type),_t=x(T.internalFormat,ut,St,T.colorSpace,T.isVideoTexture);Bt(ot,T);let ft,zt=T.mipmaps,O=T.isVideoTexture!==!0,Et=F.__version===void 0||A===!0,Pt=I.dataReady,Yt=b(T,K);if(T.isDepthTexture)_t=_(T.format===Zr,T.type),Et&&(O?e.texStorage2D(i.TEXTURE_2D,1,_t,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,_t,K.width,K.height,0,ut,St,null));else if(T.isDataTexture)if(zt.length>0){O&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,_t,zt[0].width,zt[0].height);for(let At=0,vt=zt.length;At<vt;At++)ft=zt[At],O?Pt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ft.width,ft.height,ut,St,ft.data):e.texImage2D(i.TEXTURE_2D,At,_t,ft.width,ft.height,0,ut,St,ft.data);T.generateMipmaps=!1}else O?(Et&&e.texStorage2D(i.TEXTURE_2D,Yt,_t,K.width,K.height),Pt&&Zt(T,K,ut,St)):e.texImage2D(i.TEXTURE_2D,0,_t,K.width,K.height,0,ut,St,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,_t,zt[0].width,zt[0].height,K.depth);for(let At=0,vt=zt.length;At<vt;At++)if(ft=zt[At],T.format!==si)if(ut!==null)if(O){if(Pt)if(T.layerUpdates.size>0){let Ot=vu(ft.width,ft.height,T.format,T.type);for(let Dt of T.layerUpdates){let Ce=ft.data.subarray(Dt*Ot/ft.data.BYTES_PER_ELEMENT,(Dt+1)*Ot/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Dt,ft.width,ft.height,1,ut,Ce)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,K.depth,ut,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,_t,ft.width,ft.height,K.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,K.depth,ut,St,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,_t,ft.width,ft.height,K.depth,0,ut,St,ft.data)}else{O&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,_t,zt[0].width,zt[0].height);for(let At=0,vt=zt.length;At<vt;At++)ft=zt[At],T.format!==si?ut!==null?O?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,ft.width,ft.height,ut,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,At,_t,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Pt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ft.width,ft.height,ut,St,ft.data):e.texImage2D(i.TEXTURE_2D,At,_t,ft.width,ft.height,0,ut,St,ft.data)}else if(T.isDataArrayTexture)if(O){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,_t,K.width,K.height,K.depth),Pt)if(T.layerUpdates.size>0){let At=vu(K.width,K.height,T.format,T.type);for(let vt of T.layerUpdates){let Ot=K.data.subarray(vt*At/K.data.BYTES_PER_ELEMENT,(vt+1)*At/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,K.width,K.height,1,ut,St,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,St,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,K.width,K.height,K.depth,0,ut,St,K.data);else if(T.isData3DTexture)O?(Et&&e.texStorage3D(i.TEXTURE_3D,Yt,_t,K.width,K.height,K.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,St,K.data)):e.texImage3D(i.TEXTURE_3D,0,_t,K.width,K.height,K.depth,0,ut,St,K.data);else if(T.isFramebufferTexture){if(Et)if(O)e.texStorage2D(i.TEXTURE_2D,Yt,_t,K.width,K.height);else{let At=K.width,vt=K.height;for(let Ot=0;Ot<Yt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,_t,At,vt,0,ut,St,null),At>>=1,vt>>=1}}else if(zt.length>0){if(O&&Et){let At=kt(zt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,_t,At.width,At.height)}for(let At=0,vt=zt.length;At<vt;At++)ft=zt[At],O?Pt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ut,St,ft):e.texImage2D(i.TEXTURE_2D,At,_t,ut,St,ft);T.generateMipmaps=!1}else if(O){if(Et){let At=kt(K);e.texStorage2D(i.TEXTURE_2D,Yt,_t,At.width,At.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,St,K)}else e.texImage2D(i.TEXTURE_2D,0,_t,ut,St,K);g(T)&&f(ot),F.__version=I.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function dt(L,T,Z){if(T.image.length!==6)return;let ot=Vt(L,T),A=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let I=n.get(A);if(A.version!==I.__version||ot===!0){e.activeTexture(i.TEXTURE0+Z);let F=Ne.getPrimaries(Ne.workingColorSpace),H=T.colorSpace===rs?null:Ne.getPrimaries(T.colorSpace),X=T.colorSpace===rs||F===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let it=T.isCompressedTexture||T.image[0].isCompressedTexture,K=T.image[0]&&T.image[0].isDataTexture,ut=[];for(let vt=0;vt<6;vt++)!it&&!K?ut[vt]=y(T.image[vt],!0,s.maxCubemapSize):ut[vt]=K?T.image[vt].image:T.image[vt],ut[vt]=Ft(T,ut[vt]);let St=ut[0],_t=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),zt=x(T.internalFormat,_t,ft,T.colorSpace),O=T.isVideoTexture!==!0,Et=I.__version===void 0||ot===!0,Pt=A.dataReady,Yt=b(T,St);Bt(i.TEXTURE_CUBE_MAP,T);let At;if(it){O&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,zt,St.width,St.height);for(let vt=0;vt<6;vt++){At=ut[vt].mipmaps;for(let Ot=0;Ot<At.length;Ot++){let Dt=At[Ot];T.format!==si?_t!==null?O?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,Dt.width,Dt.height,_t,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,zt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,Dt.width,Dt.height,_t,ft,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,zt,Dt.width,Dt.height,0,_t,ft,Dt.data)}}}else{if(At=T.mipmaps,O&&Et){At.length>0&&Yt++;let vt=kt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,zt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(K){O?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ut[vt].width,ut[vt].height,_t,ft,ut[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,zt,ut[vt].width,ut[vt].height,0,_t,ft,ut[vt].data);for(let Ot=0;Ot<At.length;Ot++){let Ce=At[Ot].image[vt].image;O?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,Ce.width,Ce.height,_t,ft,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,zt,Ce.width,Ce.height,0,_t,ft,Ce.data)}}else{O?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,_t,ft,ut[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,zt,_t,ft,ut[vt]);for(let Ot=0;Ot<At.length;Ot++){let Dt=At[Ot];O?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,_t,ft,Dt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,zt,_t,ft,Dt.image[vt])}}}g(T)&&f(i.TEXTURE_CUBE_MAP),I.__version=A.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Mt(L,T,Z,ot,A,I){let F=r.convert(Z.format,Z.colorSpace),H=r.convert(Z.type),X=x(Z.internalFormat,F,H,Z.colorSpace),it=n.get(T),K=n.get(Z);if(K.__renderTarget=T,!it.__hasExternalTextures){let ut=Math.max(1,T.width>>I),St=Math.max(1,T.height>>I);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?e.texImage3D(A,I,X,ut,St,T.depth,0,F,H,null):e.texImage2D(A,I,X,ut,St,0,F,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),st(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,A,K.__webglTexture,0,tt(T)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,A,K.__webglTexture,I),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(L,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ot=T.depthTexture,A=ot&&ot.isDepthTexture?ot.type:null,I=_(T.stencilBuffer,A),F=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=tt(T);st(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,I,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,I,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,L)}else{let ot=T.textures;for(let A=0;A<ot.length;A++){let I=ot[A],F=r.convert(I.format,I.colorSpace),H=r.convert(I.type),X=x(I.internalFormat,F,H,I.colorSpace),it=tt(T);Z&&st(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,X,T.width,T.height):st(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(T.depthTexture);ot.__renderTarget=T,(!ot.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let A=ot.__webglTexture,I=tt(T);if(T.depthTexture.format===Ir)st(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0);else if(T.depthTexture.format===Zr)st(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0);else throw new Error("Unknown depthTexture format")}function ct(L){let T=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let A=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",A)};ot.addEventListener("dispose",A),T.__depthDisposeCallback=A}T.__boundDepthTexture=ot}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ot=L.texture.mipmaps;ot&&ot.length>0?Rt(T.__webglFramebuffer[0],L):Rt(T.__webglFramebuffer,L)}else if(Z){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ut(T.__webglDepthbuffer[ot],L,!1);else{let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=T.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,I)}}else{let ot=L.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ut(T.__webglDepthbuffer,L,!1);else{let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,I)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(L,T,Z){let ot=n.get(L);T!==void 0&&Mt(ot.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ct(L)}function N(L){let T=L.texture,Z=n.get(L),ot=n.get(T);L.addEventListener("dispose",D);let A=L.textures,I=L.isWebGLCubeRenderTarget===!0,F=A.length>1;if(F||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=T.version,o.memory.textures++),I){Z.__webglFramebuffer=[];for(let H=0;H<6;H++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[H]=[];for(let X=0;X<T.mipmaps.length;X++)Z.__webglFramebuffer[H][X]=i.createFramebuffer()}else Z.__webglFramebuffer[H]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let H=0;H<T.mipmaps.length;H++)Z.__webglFramebuffer[H]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(F)for(let H=0,X=A.length;H<X;H++){let it=n.get(A[H]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&st(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let H=0;H<A.length;H++){let X=A[H];Z.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[H]);let it=r.convert(X.format,X.colorSpace),K=r.convert(X.type),ut=x(X.internalFormat,it,K,X.colorSpace,L.isXRRenderTarget===!0),St=tt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ut,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,Z.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,T);for(let H=0;H<6;H++)if(T.mipmaps&&T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Mt(Z.__webglFramebuffer[H][X],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,X);else Mt(Z.__webglFramebuffer[H],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);g(T)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(F){for(let H=0,X=A.length;H<X;H++){let it=A[H],K=n.get(it),ut=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,K.__webglTexture),Bt(ut,it),Mt(Z.__webglFramebuffer,L,it,i.COLOR_ATTACHMENT0+H,ut,0),g(it)&&f(ut)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(H=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,ot.__webglTexture),Bt(H,T),T.mipmaps&&T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Mt(Z.__webglFramebuffer[X],L,T,i.COLOR_ATTACHMENT0,H,X);else Mt(Z.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,H,0);g(T)&&f(H),e.unbindTexture()}L.depthBuffer&&ct(L)}function ht(L){let T=L.textures;for(let Z=0,ot=T.length;Z<ot;Z++){let A=T[Z];if(g(A)){let I=v(L),F=n.get(A).__webglTexture;e.bindTexture(I,F),f(I),e.unbindTexture()}}}let et=[],rt=[];function z(L){if(L.samples>0){if(st(L)===!1){let T=L.textures,Z=L.width,ot=L.height,A=i.COLOR_BUFFER_BIT,I=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(L),H=T.length>1;if(H)for(let it=0;it<T.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer);let X=L.texture.mipmaps;X&&X.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let it=0;it<T.length;it++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[it]);let K=n.get(T[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,Z,ot,0,0,Z,ot,A,i.NEAREST),l===!0&&(et.length=0,rt.length=0,et.push(i.COLOR_ATTACHMENT0+it),L.depthBuffer&&L.resolveDepthBuffer===!1&&(et.push(I),rt.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let it=0;it<T.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,F.__webglColorRenderbuffer[it]);let K=n.get(T[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function tt(L){return Math.min(s.maxSamples,L.samples)}function st(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ft(L,T){let Z=L.colorSpace,ot=L.format,A=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==$s&&Z!==rs&&(Ne.getTransfer(Z)===Ve?(ot!==si||A!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=pt,this.setTextureCube=j,this.rebindTextures=se,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=st}function fv(i,t){function e(n,s=rs){let r,o=Ne.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===lu)return i.RGB;if(n===si)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===cu)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===yc||n===xc||n===_c||n===vc||n===Ec||n===bc||n===Sc||n===Mc||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Ac||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gt(new _e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,m=null,y=typeof XRWebGLBinding<"u",g=new Lu,f={},v=e.getContextAttributes(),x=null,_=null,b=[],w=[],D=new xt,M=null,S=new gn;S.viewport=new Ge;let E=new gn;E.viewport=new Ge;let U=[S,E],k=new Ol,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let dt=b[nt];return dt===void 0&&(dt=new Fr,b[nt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(nt){let dt=b[nt];return dt===void 0&&(dt=new Fr,b[nt]=dt),dt.getGripSpace()},this.getHand=function(nt){let dt=b[nt];return dt===void 0&&(dt=new Fr,b[nt]=dt),dt.getHandSpace()};function W(nt){let dt=w.indexOf(nt.inputSource);if(dt===-1)return;let Mt=b[dt];Mt!==void 0&&(Mt.update(nt.inputSource,nt.frame,c||o),Mt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function J(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",pt);for(let nt=0;nt<b.length;nt++){let dt=w[nt];dt!==null&&(w[nt]=null,b[nt].disconnect(dt))}B=null,V=null,g.reset();for(let nt in f)delete f[nt];t.setRenderTarget(x),u=null,p=null,d=null,s=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",J),s.addEventListener("inputsourceschange",pt),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ut=null,Rt=null;v.depth&&(Rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?Zr:Ir,Ut=v.stencil?$r:Is);let ct={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(ct),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Ui(p.textureWidth,p.textureHeight,{format:si,type:Mi,depthTexture:new Xo(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Ui(u.framebufferWidth,u.framebufferHeight,{format:si,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pt(nt){for(let dt=0;dt<nt.removed.length;dt++){let Mt=nt.removed[dt],Ut=w.indexOf(Mt);Ut>=0&&(w[Ut]=null,b[Ut].disconnect(Mt))}for(let dt=0;dt<nt.added.length;dt++){let Mt=nt.added[dt],Ut=w.indexOf(Mt);if(Ut===-1){for(let ct=0;ct<b.length;ct++)if(ct>=w.length){w.push(Mt),Ut=ct;break}else if(w[ct]===null){w[ct]=Mt,Ut=ct;break}if(Ut===-1)break}let Rt=b[Ut];Rt&&Rt.connect(Mt)}}let j=new R,bt=new R;function Tt(nt,dt,Mt){j.setFromMatrixPosition(dt.matrixWorld),bt.setFromMatrixPosition(Mt.matrixWorld);let Ut=j.distanceTo(bt),Rt=dt.projectionMatrix.elements,ct=Mt.projectionMatrix.elements,se=Rt[14]/(Rt[10]-1),N=Rt[14]/(Rt[10]+1),ht=(Rt[9]+1)/Rt[5],et=(Rt[9]-1)/Rt[5],rt=(Rt[8]-1)/Rt[0],z=(ct[8]+1)/ct[0],tt=se*rt,st=se*z,mt=Ut/(-rt+z),Ft=mt*-rt;if(dt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ft),nt.translateZ(mt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Rt[10]===-1)nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let kt=se+mt,L=N+mt,T=tt-Ft,Z=st+(Ut-Ft),ot=ht*N/L*kt,A=et*N/L*kt;nt.projectionMatrix.makePerspective(T,Z,ot,A,kt,L),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function It(nt,dt){dt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(dt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let dt=nt.near,Mt=nt.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),k.near=E.near=S.near=dt,k.far=E.far=S.far=Mt,(B!==k.near||V!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,V=k.far),k.layers.mask=nt.layers.mask|6,S.layers.mask=k.layers.mask&3,E.layers.mask=k.layers.mask&5;let Ut=nt.parent,Rt=k.cameras;It(k,Ut);for(let ct=0;ct<Rt.length;ct++)It(Rt[ct],Ut);Rt.length===2?Tt(k,S,E):k.projectionMatrix.copy(S.projectionMatrix),Bt(nt,k,Ut)};function Bt(nt,dt,Mt){Mt===null?nt.matrix.copy(dt.matrixWorld):(nt.matrix.copy(Mt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(dt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Zs*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(nt){return f[nt]};let Vt=null;function qt(nt,dt){if(h=dt.getViewerPose(c||o),m=dt,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Ut=!1;Mt.length!==k.cameras.length&&(k.cameras.length=0,Ut=!0);for(let N=0;N<Mt.length;N++){let ht=Mt[N],et=null;if(u!==null)et=u.getViewport(ht);else{let z=d.getViewSubImage(p,ht);et=z.viewport,N===0&&(t.setRenderTargetTextures(_,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(_))}let rt=U[N];rt===void 0&&(rt=new gn,rt.layers.enable(N),rt.viewport=new Ge,U[N]=rt),rt.matrix.fromArray(ht.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ht.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(et.x,et.y,et.width,et.height),N===0&&(k.matrix.copy(rt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ut===!0&&k.cameras.push(rt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let N=d.getDepthInformation(Mt[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Rt&&Rt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let N=0;N<Mt.length;N++){let ht=Mt[N].camera;if(ht){let et=f[ht];et||(et=new qo,f[ht]=et);let rt=d.getCameraImage(ht);et.sourceTexture=rt}}}}for(let Mt=0;Mt<b.length;Mt++){let Ut=w[Mt],Rt=b[Mt];Ut!==null&&Rt!==void 0&&Rt.update(Ut,dt,c||o)}Vt&&Vt(nt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Zt=new wp;Zt.setAnimationLoop(qt),this.setAnimationLoop=function(nt){Vt=nt},this.dispose=function(){}}},or=new Ln,gv=new Ae;function yv(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,gu(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,v,x,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&u(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,x):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===wn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===wn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=t.get(f),x=v.envMap,_=v.envMapRotation;x&&(g.envMap.value=x,or.copy(_),or.x*=-1,or.y*=-1,or.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),g.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(or)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=x*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function u(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let v=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function c(v,x){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let b=x.program;n.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(p(v),r[v.id]=w)}function h(v){let x=d();v.__bindingPointIndex=x;let _=i.createBuffer(),b=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let x=s[v.id],_=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,D=_.length;w<D;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,E=M.length;S<E;S++){let U=M[S];if(u(U,w,S,b)===!0){let k=U.__offset,B=Array.isArray(U.value)?U.value:[U.value],V=0;for(let W=0;W<B.length;W++){let J=B[W],pt=y(J);typeof J=="number"||typeof J=="boolean"?(U.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,k+V,U.__data)):J.isMatrix3?(U.__data[0]=J.elements[0],U.__data[1]=J.elements[1],U.__data[2]=J.elements[2],U.__data[3]=0,U.__data[4]=J.elements[3],U.__data[5]=J.elements[4],U.__data[6]=J.elements[5],U.__data[7]=0,U.__data[8]=J.elements[6],U.__data[9]=J.elements[7],U.__data[10]=J.elements[8],U.__data[11]=0):(J.toArray(U.__data,V),V+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,x,_,b){let w=v.value,D=x+"_"+_;if(b[D]===void 0)return typeof w=="number"||typeof w=="boolean"?b[D]=w:b[D]=w.clone(),!0;{let M=b[D];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return b[D]=w,!0}else if(M.equals(w)===!1)return M.copy(w),!0}return!1}function m(v){let x=v.uniforms,_=0,b=16;for(let D=0,M=x.length;D<M;D++){let S=Array.isArray(x[D])?x[D]:[x[D]];for(let E=0,U=S.length;E<U;E++){let k=S[E],B=Array.isArray(k.value)?k.value:[k.value];for(let V=0,W=B.length;V<W;V++){let J=B[V],pt=y(J),j=_%b,bt=j%pt.boundary,Tt=j+bt;_+=bt,Tt!==0&&b-Tt<pt.storage&&(_+=b-Tt),k.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=pt.storage}}}let w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function y(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){let x=v.target;x.removeEventListener("dispose",g);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Hc=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=mn;let w=0,D=0,M=null,S=-1,E=null,U=new Ge,k=new Ge,B=null,V=new te(0),W=0,J=e.width,pt=e.height,j=1,bt=null,Tt=null,It=new Ge(0,0,J,pt),Bt=new Ge(0,0,J,pt),Vt=!1,qt=new Br,Zt=!1,nt=!1,dt=new Ae,Mt=new R,Ut=new Ge,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function se(){return M===null?j:1}let N=n;function ht(P,$){return e.getContext(P,$)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",At,!1),N===null){let $="webgl2";if(N=ht($,P),N===null)throw ht($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let et,rt,z,tt,st,mt,Ft,kt,L,T,Z,ot,A,I,F,H,X,it,K,ut,St,_t,ft,zt;function O(){et=new F_(N),et.init(),_t=new fv(N,et),rt=new C_(N,et,t,_t),z=new uv(N,et),rt.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),tt=new B_(N),st=new j1,mt=new dv(N,et,z,st,rt,_t,tt),Ft=new I_(_),kt=new N_(_),L=new Xg(N),ft=new A_(N,L),T=new H_(N,L,tt,ft),Z=new z_(N,T,L,tt),K=new k_(N,rt,mt),H=new P_(st),ot=new K1(_,Ft,kt,et,rt,ft,H),A=new yv(_,st),I=new tv,F=new ov(et),it=new w_(_,Ft,kt,z,Z,u,l),X=new cv(_,Z,rt),zt=new xv(N,tt,rt,z),ut=new R_(N,et,tt),St=new O_(N,et,tt),tt.programs=ot.programs,_.capabilities=rt,_.extensions=et,_.properties=st,_.renderLists=I,_.shadowMap=X,_.state=z,_.info=tt}O();let Et=new Uu(_,N);this.xr=Et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(J,pt,!1))},this.getSize=function(P){return P.set(J,pt)},this.setSize=function(P,$,at=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,pt=$,e.width=Math.floor(P*j),e.height=Math.floor($*j),at===!0&&(e.style.width=P+"px",e.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(J*j,pt*j).floor()},this.setDrawingBufferSize=function(P,$,at){J=P,pt=$,j=at,e.width=Math.floor(P*at),e.height=Math.floor($*at),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(It)},this.setViewport=function(P,$,at,lt){P.isVector4?It.set(P.x,P.y,P.z,P.w):It.set(P,$,at,lt),z.viewport(U.copy(It).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(Bt)},this.setScissor=function(P,$,at,lt){P.isVector4?Bt.set(P.x,P.y,P.z,P.w):Bt.set(P,$,at,lt),z.scissor(k.copy(Bt).multiplyScalar(j).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(P){z.setScissorTest(Vt=P)},this.setOpaqueSort=function(P){bt=P},this.setTransparentSort=function(P){Tt=P},this.getClearColor=function(P){return P.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,at=!0){let lt=0;if(P){let q=!1;if(M!==null){let Ct=M.texture.format;q=Ct===sc||Ct===ic||Ct===nc}if(q){let Ct=M.texture.type,Wt=Ct===Mi||Ct===Is||Ct===qr||Ct===$r||Ct===Ql||Ct===tc,Nt=it.getClearColor(),Kt=it.getClearAlpha(),re=Nt.r,ce=Nt.g,ie=Nt.b;Wt?(m[0]=re,m[1]=ce,m[2]=ie,m[3]=Kt,N.clearBufferuiv(N.COLOR,0,m)):(y[0]=re,y[1]=ce,y[2]=ie,y[3]=Kt,N.clearBufferiv(N.COLOR,0,y))}else lt|=N.COLOR_BUFFER_BIT}$&&(lt|=N.DEPTH_BUFFER_BIT),at&&(lt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),it.dispose(),I.dispose(),F.dispose(),st.dispose(),Ft.dispose(),kt.dispose(),Z.dispose(),ft.dispose(),zt.dispose(),ot.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Fe),Et.removeEventListener("sessionend",kn),un.stop()};function Pt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=tt.autoReset,$=X.enabled,at=X.autoUpdate,lt=X.needsUpdate,q=X.type;O(),tt.autoReset=P,X.enabled=$,X.autoUpdate=at,X.needsUpdate=lt,X.type=q}function At(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function vt(P){let $=P.target;$.removeEventListener("dispose",vt),Ot($)}function Ot(P){Dt(P),st.remove(P)}function Dt(P){let $=st.get(P).programs;$!==void 0&&($.forEach(function(at){ot.releaseProgram(at)}),P.isShaderMaterial&&ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,at,lt,q,Ct){$===null&&($=Rt);let Wt=q.isMesh&&q.matrixWorld.determinant()<0,Nt=Aa(P,$,at,lt,q);z.setMaterial(lt,Wt);let Kt=at.index,re=1;if(lt.wireframe===!0){if(Kt=T.getWireframeAttribute(at),Kt===void 0)return;re=2}let ce=at.drawRange,ie=at.attributes.position,Me=ce.start*re,Ue=(ce.start+ce.count)*re;Ct!==null&&(Me=Math.max(Me,Ct.start*re),Ue=Math.min(Ue,(Ct.start+Ct.count)*re)),Kt!==null?(Me=Math.max(Me,0),Ue=Math.min(Ue,Kt.count)):ie!=null&&(Me=Math.max(Me,0),Ue=Math.min(Ue,ie.count));let We=Ue-Me;if(We<0||We===1/0)return;ft.setup(q,lt,Nt,at,Kt);let Xe,He=ut;if(Kt!==null&&(Xe=L.get(Kt),He=St,He.setIndex(Xe)),q.isMesh)lt.wireframe===!0?(z.setLineWidth(lt.wireframeLinewidth*se()),He.setMode(N.LINES)):He.setMode(N.TRIANGLES);else if(q.isLine){let ne=lt.linewidth;ne===void 0&&(ne=1),z.setLineWidth(ne*se()),q.isLineSegments?He.setMode(N.LINES):q.isLineLoop?He.setMode(N.LINE_LOOP):He.setMode(N.LINE_STRIP)}else q.isPoints?He.setMode(N.POINTS):q.isSprite&&He.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))He.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ne=q._multiDrawStarts,Ze=q._multiDrawCounts,Pe=q._multiDrawCount,Je=Kt?L.get(Kt).bytesPerElement:1,us=st.get(lt).currentProgram.getUniforms();for(let $e=0;$e<Pe;$e++)us.setValue(N,"_gl_DrawID",$e),He.render(ne[$e]/Je,Ze[$e])}else if(q.isInstancedMesh)He.renderInstances(Me,We,q.count);else if(at.isInstancedBufferGeometry){let ne=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ze=Math.min(at.instanceCount,ne);He.renderInstances(Me,We,Ze)}else He.render(Me,We)};function Ce(P,$,at){P.transparent===!0&&P.side===ke&&P.forceSinglePass===!1?(P.side=wn,P.needsUpdate=!0,Xi(P,$,at),P.side=ts,P.needsUpdate=!0,Xi(P,$,at),P.side=ke):Xi(P,$,at)}this.compile=function(P,$,at=null){at===null&&(at=P),f=F.get(at),f.init($),x.push(f),at.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),P!==at&&P.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let lt=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Wt=0;Wt<Ct.length;Wt++){let Nt=Ct[Wt];Ce(Nt,at,q),lt.add(Nt)}else Ce(Ct,at,q),lt.add(Ct)}),f=x.pop(),lt},this.compileAsync=function(P,$,at=null){let lt=this.compile(P,$,at);return new Promise(q=>{function Ct(){if(lt.forEach(function(Wt){st.get(Wt).currentProgram.isReady()&&lt.delete(Wt)}),lt.size===0){q(P);return}setTimeout(Ct,10)}et.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let me=null;function ve(P){me&&me(P)}function Fe(){un.stop()}function kn(){un.start()}let un=new wp;un.setAnimationLoop(ve),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(P){me=P,Et.setAnimationLoop(P),P===null?un.stop():un.start()},Et.addEventListener("sessionstart",Fe),Et.addEventListener("sessionend",kn),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera($),$=Et.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,$,M),f=F.get(P,x.length),f.init($),x.push(f),dt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),qt.setFromProjectionMatrix(dt,yi,$.reversedDepth),nt=this.localClippingEnabled,Zt=H.init(this.clippingPlanes,nt),g=I.get(P,v.length),g.init(),v.push(g),Et.enabled===!0&&Et.isPresenting===!0){let Ct=_.xr.getDepthSensingMesh();Ct!==null&&li(Ct,$,-1/0,_.sortObjects)}li(P,$,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(bt,Tt),ct=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ct&&it.addToRenderList(g,P),this.info.render.frame++,Zt===!0&&H.beginShadows();let at=f.state.shadowsArray;X.render(at,P,$),Zt===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=g.opaque,q=g.transmissive;if(f.setupLights(),$.isArrayCamera){let Ct=$.cameras;if(q.length>0)for(let Wt=0,Nt=Ct.length;Wt<Nt;Wt++){let Kt=Ct[Wt];de(lt,q,P,Kt)}ct&&it.render(P);for(let Wt=0,Nt=Ct.length;Wt<Nt;Wt++){let Kt=Ct[Wt];An(g,P,Kt,Kt.viewport)}}else q.length>0&&de(lt,q,P,$),ct&&it.render(P),An(g,P,$);M!==null&&D===0&&(mt.updateMultisampleRenderTarget(M),mt.updateRenderTargetMipmap(M)),P.isScene===!0&&P.onAfterRender(_,P,$),ft.resetDefaultState(),S=-1,E=null,x.pop(),x.length>0?(f=x[x.length-1],Zt===!0&&H.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function li(P,$,at,lt){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||qt.intersectsSprite(P)){lt&&Ut.setFromMatrixPosition(P.matrixWorld).applyMatrix4(dt);let Wt=Z.update(P),Nt=P.material;Nt.visible&&g.push(P,Wt,Nt,at,Ut.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||qt.intersectsObject(P))){let Wt=Z.update(P),Nt=P.material;if(lt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ut.copy(P.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Ut.copy(Wt.boundingSphere.center)),Ut.applyMatrix4(P.matrixWorld).applyMatrix4(dt)),Array.isArray(Nt)){let Kt=Wt.groups;for(let re=0,ce=Kt.length;re<ce;re++){let ie=Kt[re],Me=Nt[ie.materialIndex];Me&&Me.visible&&g.push(P,Wt,Me,at,Ut.z,ie)}}else Nt.visible&&g.push(P,Wt,Nt,at,Ut.z,null)}}let Ct=P.children;for(let Wt=0,Nt=Ct.length;Wt<Nt;Wt++)li(Ct[Wt],$,at,lt)}function An(P,$,at,lt){let q=P.opaque,Ct=P.transmissive,Wt=P.transparent;f.setupLightsView(at),Zt===!0&&H.setGlobalState(_.clippingPlanes,at),lt&&z.viewport(U.copy(lt)),q.length>0&&qn(q,$,at),Ct.length>0&&qn(Ct,$,at),Wt.length>0&&qn(Wt,$,at),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function de(P,$,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[lt.id]===void 0&&(f.state.transmissionRenderTarget[lt.id]=new Ui(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Yr:Mi,minFilter:Ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let Ct=f.state.transmissionRenderTarget[lt.id],Wt=lt.viewport||U;Ct.setSize(Wt.z*_.transmissionResolutionScale,Wt.w*_.transmissionResolutionScale);let Nt=_.getRenderTarget(),Kt=_.getActiveCubeFace(),re=_.getActiveMipmapLevel();_.setRenderTarget(Ct),_.getClearColor(V),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),ct&&it.render(at);let ce=_.toneMapping;_.toneMapping=ss;let ie=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),f.setupLightsView(lt),Zt===!0&&H.setGlobalState(_.clippingPlanes,lt),qn(P,at,lt),mt.updateMultisampleRenderTarget(Ct),mt.updateRenderTargetMipmap(Ct),et.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ue=0,We=$.length;Ue<We;Ue++){let Xe=$[Ue],He=Xe.object,ne=Xe.geometry,Ze=Xe.material,Pe=Xe.group;if(Ze.side===ke&&He.layers.test(lt.layers)){let Je=Ze.side;Ze.side=wn,Ze.needsUpdate=!0,wa(He,at,lt,ne,Ze,Pe),Ze.side=Je,Ze.needsUpdate=!0,Me=!0}}Me===!0&&(mt.updateMultisampleRenderTarget(Ct),mt.updateRenderTargetMipmap(Ct))}_.setRenderTarget(Nt,Kt,re),_.setClearColor(V,W),ie!==void 0&&(lt.viewport=ie),_.toneMapping=ce}function qn(P,$,at){let lt=$.isScene===!0?$.overrideMaterial:null;for(let q=0,Ct=P.length;q<Ct;q++){let Wt=P[q],Nt=Wt.object,Kt=Wt.geometry,re=Wt.group,ce=Wt.material;ce.allowOverride===!0&&lt!==null&&(ce=lt),Nt.layers.test(at.layers)&&wa(Nt,$,at,Kt,ce,re)}}function wa(P,$,at,lt,q,Ct){P.onBeforeRender(_,$,at,lt,q,Ct),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(_,$,at,lt,P,Ct),q.transparent===!0&&q.side===ke&&q.forceSinglePass===!1?(q.side=wn,q.needsUpdate=!0,_.renderBufferDirect(at,$,lt,q,P,Ct),q.side=ts,q.needsUpdate=!0,_.renderBufferDirect(at,$,lt,q,P,Ct),q.side=ke):_.renderBufferDirect(at,$,lt,q,P,Ct),P.onAfterRender(_,$,at,lt,q,Ct)}function Xi(P,$,at){$.isScene!==!0&&($=Rt);let lt=st.get(P),q=f.state.lights,Ct=f.state.shadowsArray,Wt=q.state.version,Nt=ot.getParameters(P,q.state,Ct,$,at),Kt=ot.getProgramCacheKey(Nt),re=lt.programs;lt.environment=P.isMeshStandardMaterial?$.environment:null,lt.fog=$.fog,lt.envMap=(P.isMeshStandardMaterial?kt:Ft).get(P.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,re===void 0&&(P.addEventListener("dispose",vt),re=new Map,lt.programs=re);let ce=re.get(Kt);if(ce!==void 0){if(lt.currentProgram===ce&&lt.lightsStateVersion===Wt)return hs(P,Nt),ce}else Nt.uniforms=ot.getUniforms(P),P.onBeforeCompile(Nt,_),ce=ot.acquireProgram(Nt,Kt),re.set(Kt,ce),lt.uniforms=Nt.uniforms;let ie=lt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ie.clippingPlanes=H.uniform),hs(P,Nt),lt.needsLights=Ee(P),lt.lightsStateVersion=Wt,lt.needsLights&&(ie.ambientLightColor.value=q.state.ambient,ie.lightProbe.value=q.state.probe,ie.directionalLights.value=q.state.directional,ie.directionalLightShadows.value=q.state.directionalShadow,ie.spotLights.value=q.state.spot,ie.spotLightShadows.value=q.state.spotShadow,ie.rectAreaLights.value=q.state.rectArea,ie.ltc_1.value=q.state.rectAreaLTC1,ie.ltc_2.value=q.state.rectAreaLTC2,ie.pointLights.value=q.state.point,ie.pointLightShadows.value=q.state.pointShadow,ie.hemisphereLights.value=q.state.hemi,ie.directionalShadowMap.value=q.state.directionalShadowMap,ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ie.spotShadowMap.value=q.state.spotShadowMap,ie.spotLightMatrix.value=q.state.spotLightMatrix,ie.spotLightMap.value=q.state.spotLightMap,ie.pointShadowMap.value=q.state.pointShadowMap,ie.pointShadowMatrix.value=q.state.pointShadowMatrix),lt.currentProgram=ce,lt.uniformsList=null,ce}function ho(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=jr.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function hs(P,$){let at=st.get(P);at.outputColorSpace=$.outputColorSpace,at.batching=$.batching,at.batchingColor=$.batchingColor,at.instancing=$.instancing,at.instancingColor=$.instancingColor,at.instancingMorph=$.instancingMorph,at.skinning=$.skinning,at.morphTargets=$.morphTargets,at.morphNormals=$.morphNormals,at.morphColors=$.morphColors,at.morphTargetsCount=$.morphTargetsCount,at.numClippingPlanes=$.numClippingPlanes,at.numIntersection=$.numClipIntersection,at.vertexAlphas=$.vertexAlphas,at.vertexTangents=$.vertexTangents,at.toneMapping=$.toneMapping}function Aa(P,$,at,lt,q){$.isScene!==!0&&($=Rt),mt.resetTextureUnits();let Ct=$.fog,Wt=lt.isMeshStandardMaterial?$.environment:null,Nt=M===null?_.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:$s,Kt=(lt.isMeshStandardMaterial?kt:Ft).get(lt.envMap||Wt),re=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ce=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ie=!!at.morphAttributes.position,Me=!!at.morphAttributes.normal,Ue=!!at.morphAttributes.color,We=ss;lt.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(We=_.toneMapping);let Xe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,He=Xe!==void 0?Xe.length:0,ne=st.get(lt),Ze=f.state.lights;if(Zt===!0&&(nt===!0||P!==E)){let qe=P===E&&lt.id===S;H.setState(lt,P,qe)}let Pe=!1;lt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ze.state.version||ne.outputColorSpace!==Nt||q.isBatchedMesh&&ne.batching===!1||!q.isBatchedMesh&&ne.batching===!0||q.isBatchedMesh&&ne.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ne.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ne.instancing===!1||!q.isInstancedMesh&&ne.instancing===!0||q.isSkinnedMesh&&ne.skinning===!1||!q.isSkinnedMesh&&ne.skinning===!0||q.isInstancedMesh&&ne.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ne.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ne.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ne.instancingMorph===!1&&q.morphTexture!==null||ne.envMap!==Kt||lt.fog===!0&&ne.fog!==Ct||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==H.numPlanes||ne.numIntersection!==H.numIntersection)||ne.vertexAlphas!==re||ne.vertexTangents!==ce||ne.morphTargets!==ie||ne.morphNormals!==Me||ne.morphColors!==Ue||ne.toneMapping!==We||ne.morphTargetsCount!==He)&&(Pe=!0):(Pe=!0,ne.__version=lt.version);let Je=ne.currentProgram;Pe===!0&&(Je=Xi(lt,$,q));let us=!1,$e=!1,ds=!1,he=Je.getUniforms(),pe=ne.uniforms;if(z.useProgram(Je.program)&&(us=!0,$e=!0,ds=!0),lt.id!==S&&(S=lt.id,$e=!0),us||E!==P){z.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),he.setValue(N,"projectionMatrix",P.projectionMatrix),he.setValue(N,"viewMatrix",P.matrixWorldInverse);let Qe=he.map.cameraPosition;Qe!==void 0&&Qe.setValue(N,Mt.setFromMatrixPosition(P.matrixWorld)),rt.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&he.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,$e=!0,ds=!0)}if(q.isSkinnedMesh){he.setOptional(N,q,"bindMatrix"),he.setOptional(N,q,"bindMatrixInverse");let qe=q.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),he.setValue(N,"boneTexture",qe.boneTexture,mt))}q.isBatchedMesh&&(he.setOptional(N,q,"batchingTexture"),he.setValue(N,"batchingTexture",q._matricesTexture,mt),he.setOptional(N,q,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",q._indirectTexture,mt),he.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",q._colorsTexture,mt));let Rn=at.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&K.update(q,at,Je),($e||ne.receiveShadow!==q.receiveShadow)&&(ne.receiveShadow=q.receiveShadow,he.setValue(N,"receiveShadow",q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(pe.envMap.value=Kt,pe.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&$.environment!==null&&(pe.envMapIntensity.value=$.environmentIntensity),$e&&(he.setValue(N,"toneMappingExposure",_.toneMappingExposure),ne.needsLights&&ks(pe,ds),Ct&&lt.fog===!0&&A.refreshFogUniforms(pe,Ct),A.refreshMaterialUniforms(pe,lt,j,pt,f.state.transmissionRenderTarget[P.id]),jr.upload(N,ho(ne),pe,mt)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(jr.upload(N,ho(ne),pe,mt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&he.setValue(N,"center",q.center),he.setValue(N,"modelViewMatrix",q.modelViewMatrix),he.setValue(N,"normalMatrix",q.normalMatrix),he.setValue(N,"modelMatrix",q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let qe=lt.uniformsGroups;for(let Qe=0,uo=qe.length;Qe<uo;Qe++){let ci=qe[Qe];zt.update(ci,Je),zt.bind(ci,Je)}}return Je}function ks(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function Ee(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(P,$,at){let lt=st.get(P);lt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),st.get(P.texture).__webglTexture=$,st.get(P.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:at,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let at=st.get(P);at.__webglFramebuffer=$,at.__useDefaultFramebuffer=$===void 0};let zs=N.createFramebuffer();this.setRenderTarget=function(P,$=0,at=0){M=P,w=$,D=at;let lt=!0,q=null,Ct=!1,Wt=!1;if(P){let Kt=st.get(P);if(Kt.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(N.FRAMEBUFFER,null),lt=!1;else if(Kt.__webglFramebuffer===void 0)mt.setupRenderTarget(P);else if(Kt.__hasExternalTextures)mt.rebindTextures(P,st.get(P.texture).__webglTexture,st.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ie=P.depthTexture;if(Kt.__boundDepthTexture!==ie){if(ie!==null&&st.has(ie)&&(P.width!==ie.image.width||P.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(P)}}let re=P.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Wt=!0);let ce=st.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ce[$])?q=ce[$][at]:q=ce[$],Ct=!0):P.samples>0&&mt.useMultisampledRTT(P)===!1?q=st.get(P).__webglMultisampledFramebuffer:Array.isArray(ce)?q=ce[at]:q=ce,U.copy(P.viewport),k.copy(P.scissor),B=P.scissorTest}else U.copy(It).multiplyScalar(j).floor(),k.copy(Bt).multiplyScalar(j).floor(),B=Vt;if(at!==0&&(q=zs),z.bindFramebuffer(N.FRAMEBUFFER,q)&&lt&&z.drawBuffers(P,q),z.viewport(U),z.scissor(k),z.setScissorTest(B),Ct){let Kt=st.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,Kt.__webglTexture,at)}else if(Wt){let Kt=$;for(let re=0;re<P.textures.length;re++){let ce=st.get(P.textures[re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+re,ce.__webglTexture,at,Kt)}}else if(P!==null&&at!==0){let Kt=st.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kt.__webglTexture,at)}S=-1},this.readRenderTargetPixels=function(P,$,at,lt,q,Ct,Wt,Nt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Wt!==void 0&&(Kt=Kt[Wt]),Kt){z.bindFramebuffer(N.FRAMEBUFFER,Kt);try{let re=P.textures[Nt],ce=re.format,ie=re.type;if(!rt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-lt&&at>=0&&at<=P.height-q&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Nt),N.readPixels($,at,lt,q,_t.convert(ce),_t.convert(ie),Ct))}finally{let re=M!==null?st.get(M).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(P,$,at,lt,q,Ct,Wt,Nt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=st.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Wt!==void 0&&(Kt=Kt[Wt]),Kt)if($>=0&&$<=P.width-lt&&at>=0&&at<=P.height-q){z.bindFramebuffer(N.FRAMEBUFFER,Kt);let re=P.textures[Nt],ce=re.format,ie=re.type;if(!rt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Me),N.bufferData(N.PIXEL_PACK_BUFFER,Ct.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Nt),N.readPixels($,at,lt,q,_t.convert(ce),_t.convert(ie),0);let Ue=M!==null?st.get(M).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,Ue);let We=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $f(N,We,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Me),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ct),N.deleteBuffer(Me),N.deleteSync(We),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,at=0){let lt=Math.pow(2,-at),q=Math.floor(P.image.width*lt),Ct=Math.floor(P.image.height*lt),Wt=$!==null?$.x:0,Nt=$!==null?$.y:0;mt.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,at,0,0,Wt,Nt,q,Ct),z.unbindTexture()};let sh=N.createFramebuffer(),Gs=N.createFramebuffer();this.copyTextureToTexture=function(P,$,at=null,lt=null,q=0,Ct=null){Ct===null&&(q!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=q,q=0):Ct=0);let Wt,Nt,Kt,re,ce,ie,Me,Ue,We,Xe=P.isCompressedTexture?P.mipmaps[Ct]:P.image;if(at!==null)Wt=at.max.x-at.min.x,Nt=at.max.y-at.min.y,Kt=at.isBox3?at.max.z-at.min.z:1,re=at.min.x,ce=at.min.y,ie=at.isBox3?at.min.z:0;else{let Rn=Math.pow(2,-q);Wt=Math.floor(Xe.width*Rn),Nt=Math.floor(Xe.height*Rn),P.isDataArrayTexture?Kt=Xe.depth:P.isData3DTexture?Kt=Math.floor(Xe.depth*Rn):Kt=1,re=0,ce=0,ie=0}lt!==null?(Me=lt.x,Ue=lt.y,We=lt.z):(Me=0,Ue=0,We=0);let He=_t.convert($.format),ne=_t.convert($.type),Ze;$.isData3DTexture?(mt.setTexture3D($,0),Ze=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(mt.setTexture2DArray($,0),Ze=N.TEXTURE_2D_ARRAY):(mt.setTexture2D($,0),Ze=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let Pe=N.getParameter(N.UNPACK_ROW_LENGTH),Je=N.getParameter(N.UNPACK_IMAGE_HEIGHT),us=N.getParameter(N.UNPACK_SKIP_PIXELS),$e=N.getParameter(N.UNPACK_SKIP_ROWS),ds=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,re),N.pixelStorei(N.UNPACK_SKIP_ROWS,ce),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ie);let he=P.isDataArrayTexture||P.isData3DTexture,pe=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let Rn=st.get(P),qe=st.get($),Qe=st.get(Rn.__renderTarget),uo=st.get(qe.__renderTarget);z.bindFramebuffer(N.READ_FRAMEBUFFER,Qe.__webglFramebuffer),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,uo.__webglFramebuffer);for(let ci=0;ci<Kt;ci++)he&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,st.get(P).__webglTexture,q,ie+ci),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,st.get($).__webglTexture,Ct,We+ci)),N.blitFramebuffer(re,ce,Wt,Nt,Me,Ue,Wt,Nt,N.DEPTH_BUFFER_BIT,N.NEAREST);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||st.has(P)){let Rn=st.get(P),qe=st.get($);z.bindFramebuffer(N.READ_FRAMEBUFFER,sh),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gs);for(let Qe=0;Qe<Kt;Qe++)he?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rn.__webglTexture,q,ie+Qe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Rn.__webglTexture,q),pe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,Ct,We+Qe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,Ct),q!==0?N.blitFramebuffer(re,ce,Wt,Nt,Me,Ue,Wt,Nt,N.COLOR_BUFFER_BIT,N.NEAREST):pe?N.copyTexSubImage3D(Ze,Ct,Me,Ue,We+Qe,re,ce,Wt,Nt):N.copyTexSubImage2D(Ze,Ct,Me,Ue,re,ce,Wt,Nt);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pe?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ze,Ct,Me,Ue,We,Wt,Nt,Kt,He,ne,Xe.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(Ze,Ct,Me,Ue,We,Wt,Nt,Kt,He,Xe.data):N.texSubImage3D(Ze,Ct,Me,Ue,We,Wt,Nt,Kt,He,ne,Xe):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ct,Me,Ue,Wt,Nt,He,ne,Xe.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ct,Me,Ue,Xe.width,Xe.height,He,Xe.data):N.texSubImage2D(N.TEXTURE_2D,Ct,Me,Ue,Wt,Nt,He,ne,Xe);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je),N.pixelStorei(N.UNPACK_SKIP_PIXELS,us),N.pixelStorei(N.UNPACK_SKIP_ROWS,$e),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ds),Ct===0&&$.generateMipmaps&&N.generateMipmap(Ze),z.unbindTexture()},this.initRenderTarget=function(P){st.get(P).__webglFramebuffer===void 0&&mt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?mt.setTextureCube(P,0):P.isData3DTexture?mt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?mt.setTexture2DArray(P,0):mt.setTexture2D(P,0),z.unbindTexture()},this.resetState=function(){w=0,D=0,M=null,z.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Ip={type:"change"},Hu={type:"start"},Lp={type:"end"},Bc=new Ms,Dp=new ni,_v=Math.cos(70*os.DEG2RAD),_n=new R,Vn=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fu=1e-6,kc=class extends ha{constructor(t,e=null){super(t,e),this.state=Ye.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Gn,this._lastTargetPosition=new R,this._quat=new Gn().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rs,this._sphericalDelta=new Rs,this._scale=1,this._panOffset=new R,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new R,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ev.bind(this),this._onPointerDown=vv.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Cv.bind(this),this._onMouseWheel=Tv.bind(this),this._onKeyDown=wv.bind(this),this._onTouchStart=Av.bind(this),this._onTouchMove=Rv.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=Mv.bind(this),this._interceptControlDown=Pv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ip),this.update(),this.state=Ye.NONE}update(t=null){let e=this.object.position;_n.copy(e).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),e.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=_n.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Bc.origin.copy(this.object.position),Bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bc.direction))<_v?this.object.lookAt(this.target):(Dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bc.intersectPlane(Dp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fu||this._lastTargetPosition.distanceToSquared(this.target)>Fu?(this.dispatchEvent(Ip),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Vn/60*this.autoRotateSpeed*t:Vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_n.setFromMatrixColumn(e,0),_n.multiplyScalar(-t),this._panOffset.add(_n)}_panUp(t,e){this.screenSpacePanning===!0?_n.setFromMatrixColumn(e,1):(_n.setFromMatrixColumn(e,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(t),this._panOffset.add(_n)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;_n.copy(s).sub(this.target);let r=_n.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ev(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lp),this.state=Ye.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ye.DOLLY;break;case Cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}break;case Cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Hu)}function Mv(i){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Tv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(i.preventDefault(),this.dispatchEvent(Hu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Lp))}function wv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Av(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ye.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ye.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Hu)}function Rv(i){switch(this._trackPointer(i),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ye.NONE}}function Cv(i){this.enabled!==!1&&i.preventDefault()}function Pv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zc=class extends Js{constructor(){super();let t=new De;t.deleteAttribute("uv");let e=new Jt({side:wn}),n=new Jt,s=new Bn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new gt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ns(t,n,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new gt(t,no(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new gt(t,no(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new gt(t,no(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new gt(t,no(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let p=new gt(t,no(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let u=new gt(t,no(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function no(i){return new na({color:0,emissive:16777215,emissiveIntensity:i})}var xa=new R;function ri(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xa.copy(t),xa[n]=0,xa.normalize();let c=.5*o/(o+a),h=1-xa.angleTo(i)/l;return Math.sign(xa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var _a=class i extends De{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new R,c=new R,h=new R(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,y=new R,g=.5/o;for(let f=0,v=0;f<d.length;f+=3,v+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*r,d[f+1]=h.y*Math.sign(l.y)+c.y*r,d[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/m)){case 0:y.set(1,0,0),u[v+0]=ri(y,c,"z","y",r,n),u[v+1]=1-ri(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),u[v+0]=1-ri(y,c,"z","y",r,n),u[v+1]=1-ri(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),u[v+0]=1-ri(y,c,"x","z",r,t),u[v+1]=ri(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),u[v+0]=1-ri(y,c,"x","z",r,t),u[v+1]=1-ri(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),u[v+0]=1-ri(y,c,"x","y",r,t),u[v+1]=1-ri(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),u[v+0]=ri(y,c,"x","y",r,t),u[v+1]=1-ri(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function cr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Re,c=0;for(let h=0;h<i.length;++h){let d=i[h],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Up(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][p]);let m=Up(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Up(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let p=0,u=h.count;p<u;p++)for(let m=0;m<e;m++){let y=h.getComponent(p,m);a.setComponent(p+d,m,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Vi='"Source Serif 4", Georgia, serif',Gi="Inter, system-ui, sans-serif",Wn={speech:{label:"Voice",color:"#e2c285",deep:"#8a6a2c"},music:{label:"Music & Audio",color:"#93cfbd",deep:"#2f6f5f"},human:{label:"Human Animation",color:"#bcaae8",deep:"#5b4a92"},affective:{label:"Affective",color:"#eaa5b3",deep:"#94435a"}};function ge(i=1){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function Hp(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function ae(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function le(i,{srgb:t=!0,repeat:e=null,anisotropy:n=8}={}){let s=new Wo(i);return t&&(s.colorSpace=mn),s.anisotropy=n,e&&(s.wrapS=s.wrapT=En,s.repeat.set(e[0],e[1])),s}function Bu(i,t,e,n){let s=t.split(/\s+/),r=[],o="";for(let a of s){let l=o?`${o} ${a}`:a;i.measureText(l).width<=e||!o?o=l:(r.push(o),o=a)}if(o&&r.push(o),r.length>n){let a=r.slice(0,n),l=a[n-1];for(;i.measureText(`${l}\u2026`).width>e&&l.includes(" ");)l=l.slice(0,l.lastIndexOf(" "));return a[n-1]=`${l}\u2026`,a}return r}function ku(i,t,e,n,s,r,o){let a=r;for(;a>o;a-=2){i.font=e(a);let l=Bu(i,t,n,99);if(l.length<=s&&l.every(c=>i.measureText(c).width<=n))return{size:a,lines:l}}return i.font=e(o),{size:o,lines:Bu(i,t,n,s)}}function Dv(i,t,e){let n=parseInt(i.slice(1),16),s=parseInt(t.slice(1),16),r=(a,l)=>a>>l&255,o=[16,8,0].map(a=>Math.round(r(n,a)+(r(s,a)-r(n,a))*e));return`rgb(${o[0]},${o[1]},${o[2]})`}function Op(){let s=ae(1024,1024),r=s.getContext("2d"),o=(l,c)=>(l%c+c)%c;r.fillStyle="#5d3f25",r.fillRect(0,0,1024,1024);let a=new Set;for(let l=-4;l<36;l++)for(let c=-4;c<36;c++){let h=o(c-l,8),d=h<4,p=d?c-h:c,u=d?l:l-(3-(h-4)),m=`${d?"h":"v"}${p},${u}`;if(a.has(m))continue;a.add(m);let y=ge(Hp(`${d?"h":"v"}${o(p,32)},${o(u,32)}`));y(),y();let g=p*32,f=u*32,v=(d?4:1)*32,x=(d?1:4)*32;r.fillStyle=`hsl(${26+y()*5}, ${34+y()*7}%, ${29+y()*7}%)`,r.fillRect(g,f,v,x),r.save(),r.beginPath(),r.rect(g,f,v,x),r.clip(),r.globalAlpha=.08;for(let _=0;_<9;_++){if(r.strokeStyle=y()>.5?"#2a1708":"#f3d3a6",r.lineWidth=.6+y()*1.3,r.beginPath(),d){let b=f+3+y()*(x-6);r.moveTo(g,b),r.bezierCurveTo(g+v*.3,b+(y()-.5)*6,g+v*.7,b+(y()-.5)*6,g+v,b+(y()-.5)*4)}else{let b=g+3+y()*(v-6);r.moveTo(b,f),r.bezierCurveTo(b+(y()-.5)*6,f+x*.3,b+(y()-.5)*6,f+x*.7,b+(y()-.5)*4,f+x)}r.stroke()}r.restore(),r.strokeStyle="rgba(20,10,4,.5)",r.lineWidth=1.2,r.strokeRect(g+.6,f+.6,v-1.2,x-1.2)}return le(s,{repeat:[1,1],anisotropy:16})}function Bp(){let n=ae(1280,1024),s=n.getContext("2d"),r=ge(23),o={field:"#7b3229",deep:"#5a2520",navy:"#1d2a3f",ivory:"#e7dcc3",ochre:"#c49c55",sage:"#587a6d",rose:"#b98068"};s.strokeStyle=o.ivory,s.lineWidth=2.2,s.lineCap="round";for(let M=5;M<1021;M+=5.5)s.beginPath(),s.moveTo(2+r()*7,M+(r()-.5)*4),s.lineTo(33,M),s.stroke(),s.beginPath(),s.moveTo(1278-r()*7,M+(r()-.5)*4),s.lineTo(1247,M),s.stroke();let a=30,l=1220,c=(M,S)=>{s.fillStyle=S,s.fillRect(a+M,M,l-2*M,1024-2*M)};c(0,o.navy),c(9,o.ivory),c(16,o.deep),c(22,o.navy),c(100,o.ochre),c(107,o.ivory),c(113,o.field);let h=(M,S,E,U,k,B)=>{s.fillStyle=k;for(let V=0;V<U;V++){let W=V/U*Math.PI*2;s.beginPath(),s.ellipse(M+Math.cos(W)*E*.55,S+Math.sin(W)*E*.55,E*.5,E*.24,W,0,7),s.fill()}s.fillStyle=B,s.beginPath(),s.arc(M,S,E*.26,0,7),s.fill()},d=(M,S,E,U,k,B)=>{s.beginPath(),s.moveTo(M-E,S),s.lineTo(M,S-U),s.lineTo(M+E,S),s.lineTo(M,S+U),s.closePath(),s.fillStyle=k,s.fill(),B&&(s.strokeStyle=B,s.lineWidth=2.5,s.stroke())},p=61,u=(l-2*p)/14,m=(1024-2*p)/11;s.strokeStyle=o.sage,s.lineWidth=3,s.beginPath();for(let M=0;M<=112;M++){let S=a+p+M/8*u,E=p+Math.sin(M/8*Math.PI)*13;M?s.lineTo(S,E):s.moveTo(S,E)}s.stroke(),s.beginPath();for(let M=0;M<=112;M++){let S=a+p+M/8*u,E=1024-p-Math.sin(M/8*Math.PI)*13;M?s.lineTo(S,E):s.moveTo(S,E)}s.stroke(),s.beginPath();for(let M=0;M<=88;M++){let S=p+M/8*m,E=a+p+Math.sin(M/8*Math.PI)*13;M?s.lineTo(E,S):s.moveTo(E,S)}s.stroke(),s.beginPath();for(let M=0;M<=88;M++){let S=p+M/8*m,E=a+l-p-Math.sin(M/8*Math.PI)*13;M?s.lineTo(E,S):s.moveTo(E,S)}s.stroke();let y=(M,S,E)=>E%2?d(M,S,17,23,o.ochre,o.ivory):h(M,S,25,8,E%4?o.rose:o.ivory,o.ochre);for(let M=0;M<=14;M++)y(a+p+M*u,p,M),y(a+p+M*u,1024-p,M);for(let M=1;M<11;M++)y(a+p,p+M*m,M),y(a+l-p,p+M*m,M);s.fillStyle=o.navy;for(let M=a+118;M<a+l-112;M+=14)s.fillRect(M,108.5,6,3),s.fillRect(M,1024-111.5,6,3);for(let M=118;M<912;M+=14)s.fillRect(a+108.5,M,3,6),s.fillRect(a+l-111.5,M,3,6);let g=a+113,f=113,v=l-226,x=798,_=1280/2,b=1024/2;s.save(),s.beginPath(),s.rect(g,f,v,x),s.clip();let w=0;for(let M=f+30;M<f+x;M+=46,w++)for(let S=g+30+w%2*34;S<g+v;S+=68){let E=(w+Math.round(S/68))%3;s.globalAlpha=.8,E===0?h(S,M,11,4,o.navy,o.ochre):E===1?d(S,M,7,9,o.ochre,null):h(S,M,10,6,o.rose,o.ivory),s.globalAlpha=1}let D=(M,S,E,U,k,B)=>{s.beginPath();for(let V=0;V<=180;V++){let W=V/180*Math.PI*2,J=1+B*Math.cos(W*k),pt=M+Math.cos(W)*E*J,j=S+Math.sin(W)*U*J;V?s.lineTo(pt,j):s.moveTo(pt,j)}s.closePath()};[[g,f],[g+v,f],[g,f+x],[g+v,f+x]].forEach(([M,S])=>{D(M,S,190,160,12,.07),s.fillStyle=o.navy,s.fill(),s.strokeStyle=o.ivory,s.lineWidth=5,s.stroke(),D(M,S,138,116,12,.07),s.strokeStyle=o.ochre,s.lineWidth=3,s.stroke(),D(M,S,92,78,12,.07),s.fillStyle=o.sage,s.fill()}),[-1,1].forEach(M=>{d(_+M*330,b,46,34,o.navy,o.ivory),d(_+M*330,b,22,16,o.ochre,null),d(_+M*395,b,18,13,o.ivory,null)}),D(_,b,262,196,16,.06),s.fillStyle=o.navy,s.fill(),s.strokeStyle=o.ivory,s.lineWidth=6,s.stroke(),D(_,b,214,158,16,.06),s.fillStyle=o.ivory,s.fill(),D(_,b,204,150,16,.06),s.fillStyle=o.deep,s.fill();for(let M=0;M<16;M++){let S=M/16*Math.PI*2;h(_+Math.cos(S)*160,b+Math.sin(S)*116,13,6,M%2?o.ochre:o.rose,o.ivory)}D(_,b,118,86,8,.1),s.fillStyle=o.ochre,s.fill(),D(_,b,104,75,8,.1),s.fillStyle=o.navy,s.fill(),h(_,b,58,8,o.ivory,o.field),s.restore(),s.save(),s.beginPath(),s.rect(a,0,l,1024),s.clip();for(let M=0;M<1024;M+=26+r()*60)s.fillStyle=r()>.5?"rgba(255,236,200,.05)":"rgba(20,8,4,.06)",s.fillRect(a,M,l,14+r()*50);for(let M=0;M<26e3;M++)s.fillStyle=r()>.55?"rgba(255,240,214,.06)":"rgba(0,0,0,.07)",s.fillRect(a+r()*l,r()*1024,2,2);return s.fillStyle="rgba(214,196,170,.07)",s.fillRect(a,0,l,1024),s.restore(),le(n,{anisotropy:16})}function kp(){let t=ae(512,512),e=t.getContext("2d"),n=ge(41),s=512/2,r=(o,a)=>{e.fillStyle=a,e.beginPath(),e.arc(s,s,o,0,7),e.fill()};r(s,"#e7dcc3"),r(s-7,"#1d2a3f"),r(s-46,"#c49c55"),r(s-51,"#232c3a");for(let o=0;o<28;o++){let a=o/28*Math.PI*2,l=s+Math.cos(a)*(s-27),c=s+Math.sin(a)*(s-27);e.save(),e.translate(l,c),e.rotate(a),e.fillStyle=o%2?"#c49c55":"#b98068",e.beginPath(),e.moveTo(-11,0),e.lineTo(0,-8),e.lineTo(11,0),e.lineTo(0,8),e.closePath(),e.fill(),e.restore()}for(let o=0;o<7e3;o++)e.fillStyle=n()>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.08)",e.fillRect(n()*512,n()*512,2,2);return le(t)}function zp(){let t=ae(512,512),e=t.getContext("2d"),n=ge(57);e.fillStyle="#ece8e0",e.fillRect(0,0,512,512);for(let s=0;s<60;s++)e.fillStyle=`rgba(${150+n()*60},${150+n()*55},${150+n()*50},${.05+n()*.06})`,e.beginPath(),e.ellipse(n()*512,n()*512,40+n()*120,14+n()*40,n()*3,0,7),e.fill();e.lineCap="round";for(let s=0;s<9;s++){let r=n()*512,o=n()*512,a=n()*Math.PI*2;e.strokeStyle=`rgba(88,90,94,${.18+n()*.3})`,e.lineWidth=.8+n()*2.4,e.beginPath(),e.moveTo(r,o);for(let l=0;l<40;l++)a+=(n()-.5)*.7,r+=Math.cos(a)*16,o+=Math.sin(a)*16,e.lineTo(r,o);e.stroke()}return le(t,{repeat:[1,1]})}function zu(){let t=ae(128,128),e=t.getContext("2d");e.fillStyle="#3b2a18",e.fillRect(0,0,128,128);let n=(s,r,o,a,l,c)=>{e.strokeStyle=c,e.lineWidth=l,e.beginPath(),e.moveTo(s,r),e.lineTo(o,a),e.stroke()};for(let s=-128;s<=256;s+=32)n(s,0,s+128,128,5,"#b98f55"),n(s+128,0,s,128,5,"#c79f63");for(let s=0;s<=128;s+=32)n(s+9,0,s+9,128,6,"#d6b377"),n(s+23,0,s+23,128,6,"#cfa96b"),n(0,s+9,128,s+9,6,"#dcbb80"),n(0,s+23,128,s+23,6,"#d2ad70");return le(t,{repeat:[1,1]})}function Gp(){let e=ae(128,192),n=e.getContext("2d"),s=(r,o)=>{n.save(),n.translate(128/2,184),n.scale(r,r),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-58,-8,-52,-74,-16,-112),n.bezierCurveTo(-10,-132,-4,-150,2,-172),n.bezierCurveTo(8,-140,30,-120,40,-86),n.bezierCurveTo(54,-42,44,-6,0,0),n.closePath(),n.fillStyle=o,n.fill(),n.restore()};return n.filter="blur(5px)",s(1,"rgba(255,96,24,.85)"),s(.74,"rgba(255,170,48,.95)"),s(.46,"rgba(255,238,170,1)"),n.filter="none",le(e)}function Vp(){let e=ae(1024,768),n=e.getContext("2d"),s=ge(88);n.fillStyle="#e8e0cf",n.fillRect(0,0,1024,768);for(let c=0;c<26e3;c++)n.fillStyle=s()>.5?"rgba(255,255,255,.10)":"rgba(120,100,70,.07)",n.fillRect(s()*1024,s()*768,3,2);n.strokeStyle="rgba(58,44,34,.78)",n.lineWidth=7,n.lineCap="round",n.lineJoin="round";let r=4,o=3,a=904/r,l=648/o;for(let c=0;c<o;c++)for(let h=0;h<r;h++){let d=60+(h+.5)*a,p=60+(c+.5)*l,u=()=>(s()-.5)*14;n.beginPath(),n.moveTo(d-a/2+u(),p+u()),n.lineTo(d+u(),p-l/2+u()),n.lineTo(d+a/2+u(),p+u()),n.lineTo(d+u(),p+l/2+u()),n.closePath(),n.stroke()}return n.lineWidth=5,n.strokeRect(34,34,956,700),le(e,{anisotropy:8})}function Wp(){let t=ae(256,256),e=t.getContext("2d"),n=e.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,.55)"),n.addColorStop(.5,"rgba(255,255,255,.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,256,256),le(t)}function Xp(){let e=ae(256,256),n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"rgba(255,255,255,.9)"),s.addColorStop(.35,"rgba(255,255,255,.38)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,256,256),n.globalCompositeOperation="destination-in";let r=n.createLinearGradient(0,0,256,0);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.16,"rgba(0,0,0,1)"),r.addColorStop(.84,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,256,256),le(e)}function Np(i,t,e,n,s,r,o){let a=-20;for(;a<t+20;){let l=26+n()*52,c=60+n()*170;i.fillStyle=s,i.fillRect(a,e-c,l,c),n()>.6&&i.fillRect(a+l*.35,e-c-18-n()*20,3,30);for(let h=e-c+8;h<e-6;h+=9)for(let d=a+5;d<a+l-6;d+=8)n()<o&&(i.fillStyle=r(n()),i.fillRect(d,h,4,5));a+=l+3+n()*10}}function Lv(i,t,e,n,s){i.fillStyle=n;for(let c=-1;c<=1;c++){let h=t+c*80-17;i.beginPath(),i.moveTo(h,e),i.lineTo(h-6,e-210*.55),i.lineTo(h+4,e-210),i.lineTo(h+34,e-210),i.lineTo(h+34,e),i.closePath(),i.fill()}let l=e-210-10;if(i.beginPath(),i.moveTo(t-150,l+4),i.quadraticCurveTo(t-40,l-8,t+128,l-2),i.lineTo(t+176,l-6),i.lineTo(t+172,l+6),i.lineTo(t-150,l+12),i.closePath(),i.fill(),s){i.fillStyle=s;for(let c=-1;c<=1;c++){let h=t+c*80-17;for(let d=e-210+14;d<e-8;d+=7)i.fillRect(h+3,d,28,1.6)}}}function Ou(i,t,e,n,s,r){if(i.fillStyle=s,i.beginPath(),i.moveTo(t-5,e),i.lineTo(t-3,e-n*.6),i.quadraticCurveTo(t-n*.42,e-n*.92,t-n*.36,e-n),i.lineTo(t+n*.36,e-n),i.quadraticCurveTo(t+n*.42,e-n*.92,t+3,e-n*.6),i.lineTo(t+5,e),i.closePath(),i.fill(),r)for(let o=0;o<18;o++){let a=o/17;i.fillStyle=o%3?r[0]:r[1],i.beginPath(),i.arc(t-n*.34+a*n*.68,e-n+2+Math.sin(a*9)*2,1.8,0,7),i.fill()}}function Gu(i){let s=ae(1024,640),r=s.getContext("2d"),o=ge(i==="night"?3:4),a=i==="night",l=r.createLinearGradient(0,0,0,520);if(a?(l.addColorStop(0,"#07122a"),l.addColorStop(.55,"#1a2e57"),l.addColorStop(1,"#5a4a6e")):(l.addColorStop(0,"#7fb6dc"),l.addColorStop(.6,"#bcd9e8"),l.addColorStop(1,"#eee7d8")),r.fillStyle=l,r.fillRect(0,0,1024,640),a){for(let m=0;m<160;m++)r.fillStyle=`rgba(255,255,255,${.25+o()*.6})`,r.fillRect(o()*1024,o()*520*.7,o()>.92?2:1,o()>.92?2:1);let u=r.createRadialGradient(812,120,10,812,120,120);u.addColorStop(0,"rgba(255,240,205,.5)"),u.addColorStop(1,"rgba(255,240,205,0)"),r.fillStyle=u,r.fillRect(650,0,330,260),r.fillStyle="#f7eed6",r.beginPath(),r.arc(812,120,30,0,7),r.fill(),r.fillStyle="#1a2e57",r.beginPath(),r.arc(826,112,27,0,7),r.fill()}else{r.fillStyle="rgba(255,255,255,.75)";for(let[u,m,y]of[[180,120,1],[560,80,1.3],[860,150,.9]])for(let g=0;g<6;g++)r.beginPath(),r.ellipse(u+g*26*y,m+Math.sin(g)*6,34*y,18*y,0,0,7),r.fill()}let c=a?"#1c2a4a":"#a9bccb",h=a?"#0d172b":"#7f97a9",d=a?u=>u>.7?"rgba(255,214,150,.95)":"rgba(255,236,196,.75)":()=>"rgba(60,80,96,.35)";Np(r,1024,510,o,c,d,a?.22:.3),Lv(r,300,526,h,a?"rgba(255,220,170,.35)":null),Ou(r,610,524,70,h,a?["#c08cff","#ff9ed2"]:null),Ou(r,660,524,92,h,a?["#9ff0ff","#c08cff"]:null),Ou(r,712,524,62,h,a?["#ff9ed2","#9ff0ff"]:null),Np(r,1024,528,o,h,d,a?.12:.2);let p=r.createLinearGradient(0,520,0,640);a?(p.addColorStop(0,"#132444"),p.addColorStop(1,"#081126")):(p.addColorStop(0,"#7aa9bf"),p.addColorStop(1,"#5d8ea6")),r.fillStyle=p,r.fillRect(0,528,1024,120);for(let u=0;u<220;u++){let m=o()*1024,y=534+o()*100;r.fillStyle=a?`rgba(255,${200+o()*40},${140+o()*60},${.15+o()*.35})`:"rgba(255,255,255,.25)",r.fillRect(m,y,6+o()*26,1.5)}return le(s)}var Uv={speech(i,t,e,n,s,r,o){for(let l=0;l<44;l++){let c=l/43,h=Math.sin(c*Math.PI)*(.35+.65*Math.abs(Math.sin(c*7.3+1))),d=Math.max(4,s*h*(.55+o()*.45));i.fillStyle=r,i.fillRect(t+c*n-3,e+s/2-d/2,6,d)}},music(i,t,e,n,s,r,o){i.strokeStyle=r,i.globalAlpha=.35,i.lineWidth=2;for(let l=0;l<5;l++)i.beginPath(),i.moveTo(t,e+l*(s/4)),i.lineTo(t+n,e+l*(s/4)),i.stroke();i.globalAlpha=1,i.fillStyle=r;let a=t+6;for(;a<t+n-30;){let l=30+o()*70,c=Math.floor(o()*8);i.fillRect(a,e+c*(s/8)-6,l,12),a+=l+10+o()*18}},human(i,t,e,n,s,r,o){i.strokeStyle=r,i.lineWidth=5,i.lineCap="round";for(let a=0;a<5;a++){let l=t+30+a*(n-60)/4,c=.65+a*.08,h=Math.sin(a*1.3)*.7;i.beginPath(),i.arc(l,e+18,11*c,0,7),i.stroke(),i.beginPath(),i.moveTo(l,e+30),i.lineTo(l,e+s*.62),i.moveTo(l,e+42),i.lineTo(l-26*Math.cos(h),e+42-24*Math.sin(h+.8)),i.moveTo(l,e+42),i.lineTo(l+26*Math.cos(h),e+42-24*Math.sin(-h+.8)),i.moveTo(l,e+s*.62),i.lineTo(l-14,e+s),i.moveTo(l,e+s*.62),i.lineTo(l+14,e+s),i.stroke()}},affective(i,t,e,n,s,r){i.strokeStyle=r,i.lineWidth=3;for(let o=0;o<7;o++)i.globalAlpha=1-o*.12,i.beginPath(),i.ellipse(t+n*.3,e+s/2,18+o*16,12+o*10,0,0,7),i.stroke(),i.beginPath(),i.ellipse(t+n*.72,e+s/2,14+o*13,10+o*8,0,0,7),i.stroke();i.globalAlpha=1}},Nv={first:"First author",cofirst:"Co-first author",corresponding:"Corresponding author",coauthor:"Co-author"};function qp(i){let e=ae(512,512),n=e.getContext("2d"),s=ge(Hp(i.id)),r=Wn[i.cats[0]],o="#14201f";n.fillStyle=r.color,n.fillRect(0,0,512,512),i.cats[1]&&(n.fillStyle=Wn[i.cats[1]].color,n.fillRect(512*.62,0,512*.38,512));for(let u=0;u<5e3;u++)n.fillStyle=s()>.5?"rgba(255,255,255,.08)":"rgba(0,0,0,.05)",n.fillRect(s()*512,s()*512,1.5,1.5);n.fillStyle=o,n.font=`600 26px ${Gi}`,n.textBaseline="alphabetic",n.fillText(`${i.venue} ${i.year}`,34,58),n.font=`500 20px ${Gi}`,n.globalAlpha=.72;let a=Nv[i.role];n.fillText(a,478-n.measureText(a).width,58),n.globalAlpha=1,n.fillRect(34,76,444,3),Uv[i.cats[0]](n,40,110,432,120,o,s);let l=i.short||i.title,c=!!i.short,h=ku(n,l,u=>`${c?650:600} ${u}px ${Vi}`,444,c?2:5,c?104:46,c?44:26);n.fillStyle=o;let d=h.size*(c?1.02:1.16),p=472-(h.lines.length-1)*d;if(c&&i.title!==l){n.font=`500 21px ${Gi}`,n.globalAlpha=.78;let u=Bu(n,i.title.slice(l.length+2),444,2);p-=u.length*26+14,u.forEach((m,y)=>n.fillText(m,34,472-(u.length-1-y)*26)),n.globalAlpha=1}return n.font=`${c?650:600} ${h.size}px ${Vi}`,h.lines.forEach((u,m)=>n.fillText(u,32,p+m*d)),i.isNew&&(n.fillStyle=o,n.beginPath(),n.arc(450,160,34,0,7),n.fill(),n.fillStyle=r.color,n.font=`700 20px ${Gi}`,n.textAlign="center",n.fillText("NEW",450,167),n.textAlign="left"),le(e)}function Yp(i){let e=ae(256,256),n=e.getContext("2d"),s=Wn[i.cats[0]];n.fillStyle=Dv(s.color,"#1a1a1a",.35),n.fillRect(0,0,256,256),n.strokeStyle="rgba(255,255,255,.18)",n.lineWidth=2;for(let r=0;r<9;r++)n.beginPath(),n.moveTo(24,60+r*18),n.lineTo(232-r%3*30,60+r*18),n.stroke();return le(e)}function $p(){let t=ae(1024,1024),e=t.getContext("2d");e.fillStyle="#0b0b0c",e.beginPath(),e.arc(1024/2,1024/2,1024/2,0,7),e.fill();for(let s=1024*.17;s<1024*.49;s+=2.2)e.strokeStyle=`rgba(255,255,255,${.025+(Math.sin(s*.9)+1)*.02})`,e.lineWidth=1,e.beginPath(),e.arc(1024/2,1024/2,s,0,7),e.stroke();let n=e.createConicGradient(.6,1024/2,1024/2);return n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.08,"rgba(255,255,255,.12)"),n.addColorStop(.16,"rgba(255,255,255,0)"),n.addColorStop(.5,"rgba(255,255,255,0)"),n.addColorStop(.58,"rgba(255,255,255,.1)"),n.addColorStop(.66,"rgba(255,255,255,0)"),e.fillStyle=n,e.beginPath(),e.arc(1024/2,1024/2,1024*.49,0,7),e.arc(1024/2,1024/2,1024*.17,0,7,!0),e.fill(),le(t)}function Gc(i){let e=ae(256,256),n=e.getContext("2d"),s=i?Wn[i.cats[0]]:Wn.speech;n.fillStyle=s.color,n.beginPath(),n.arc(256/2,256/2,256/2,0,7),n.fill(),n.fillStyle="#14201f",n.textAlign="center";let r=i?i.short||i.venue:"Side A",o=ku(n,r,a=>`650 ${a}px ${Vi}`,256*.7,2,40,18);return n.font=`650 ${o.size}px ${Vi}`,o.lines.forEach((a,l)=>n.fillText(a,256/2,92+l*o.size)),i&&(n.font=`600 17px ${Gi}`,n.fillText(`${i.venue} ${i.year}`,256/2,196)),n.beginPath(),n.arc(256/2,256/2,6,0,7),n.fillStyle="#0b0b0c",n.fill(),le(e)}function Zp(i){let n=ae(1024,720),s=n.getContext("2d"),r=ge(31);s.fillStyle="#b98a57",s.fillRect(0,0,1024,720);for(let l=0;l<9e3;l++)s.fillStyle=r()>.5?"rgba(90,52,20,.35)":"rgba(240,200,150,.25)",s.beginPath(),s.arc(r()*1024,r()*720,.8+r()*2.2,0,7),s.fill();let o=["#f4efe2","#d9efe6","#f6e2a8","#f3d2da","#e4dcf6","#f4efe2"],a=[[40,40],[370,30],[690,52],[70,380],[395,365],[700,390]];return i.slice(0,6).forEach((l,c)=>{let[h,d]=a[c],p=290,u=280,m=(r()-.5)*.12;s.save(),s.translate(h+p/2,d+u/2),s.rotate(m),s.fillStyle="rgba(40,20,5,.3)",s.fillRect(-p/2+6,-u/2+8,p,u),s.fillStyle=o[c],s.fillRect(-p/2,-u/2,p,u),s.fillStyle="#14201f",s.font=`600 24px ${Gi}`,s.fillText(l.date,-p/2+24,-u/2+52);let y=ku(s,l.text,g=>`600 ${g}px ${Vi}`,p-48,4,40,24);s.font=`600 ${y.size}px ${Vi}`,y.lines.forEach((g,f)=>s.fillText(g,-p/2+24,-u/2+108+f*y.size*1.12)),s.fillStyle=["#c8463d","#2f6f8f","#3c8a5a"][c%3],s.beginPath(),s.arc(0,-u/2+18,11,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.55)",s.beginPath(),s.arc(-3,-u/2+14,3.5,0,7),s.fill(),s.restore()}),le(n)}var Fp=["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],Fv=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];function Vu(i){return i<20?Fp[i]:i<100?Fv[Math.floor(i/10)]+(i%10?`-${Fp[i%10].toLowerCase()}`:""):String(i)}function Jp(i){let n=ae(1024,640),s=n.getContext("2d");s.fillStyle="#f5f0e4",s.fillRect(0,0,1024,640),s.fillStyle="#1b1b1b",s.textAlign="center",s.font=`600 46px ${Vi}`,s.fillText(`${Vu(i.length)} Papers`,1024/2,74),s.font=`500 22px ${Gi}`,s.fillText("for piano, in order of publication",1024/2,108),s.textAlign="right",s.fillText("J. Zhao",964,108),s.textAlign="left";let r=3,o=160,a=150,l=14,c=Math.ceil(i.length/r);for(let h=0;h<r;h++){let d=o+h*a;s.strokeStyle="#2a2a2a",s.lineWidth=2;for(let u=0;u<5;u++)s.beginPath(),s.moveTo(60,d+u*l),s.lineTo(964,d+u*l),s.stroke();s.beginPath(),s.moveTo(60,d),s.lineTo(60,d+4*l),s.stroke(),s.beginPath(),s.moveTo(964,d),s.lineTo(964,d+4*l),s.stroke(),i.slice(h*c,(h+1)*c).forEach((u,m)=>{let y=150+m*(774/c),g=[0,0,1,1,2,3,3,4,4,5,5,6],f=(Math.floor(u.midi/12)-5)*7+g[u.midi%12]-2,v=d+4*l-f*(l/2);s.fillStyle="#1b1b1b";for(let x=d+5*l;x<=v+1;x+=l)s.fillRect(y-16,x-1,32,2);for(let x=d-l;x>=v-1;x-=l)s.fillRect(y-16,x-1,32,2);s.beginPath(),s.ellipse(y,v,10,7.5,-.35,0,7),s.fill(),s.fillRect(f<4?y+8:y-10,f<4?v-46:v,2.4,46)})}return le(n)}function Kp(i,t){let s=ae(768,600),r=s.getContext("2d");r.fillStyle="#f6f4ee",r.fillRect(0,0,768,600);let o={x:46,y:46,w:676,h:450},a=Math.min(o.w/i.width,o.h/i.height),l=i.width*a,c=i.height*a;return r.drawImage(i,o.x+(o.w-l)/2,o.y+(o.h-c)/2,l,c),r.fillStyle="#1b1b1b",r.font=`600 30px ${Vi}`,r.textAlign="center",r.fillText(t,768/2,550),le(s)}function va(i=7,{streaks:t=70,contrast:e=.28}={}){let r=ae(512,512),o=r.getContext("2d"),a=ge(i);o.fillStyle="#ececec",o.fillRect(0,0,512,512);for(let h=0;h<t;h++){let d=a()*512,p=2+a()*9,u=.004+a()*.01,m=a()*6.28,y=.55+a()*.4,g=.6+a()*(a()<.2?6:2.2);o.strokeStyle=`rgba(${Math.round(120*y)},${Math.round(110*y)},${Math.round(100*y)},${(e*(.4+a()*.6)).toFixed(3)})`,o.lineWidth=g,o.beginPath();for(let f=-10;f<=522;f+=8){let v=d+Math.sin(f*u+m)*p+Math.sin(f*u*3.1+m*2)*p*.25;f<0?o.moveTo(f,v):o.lineTo(f,v)}o.stroke(),o.save(),o.translate(0,d>512/2?-512:512),o.stroke(),o.restore()}let l=o.getImageData(0,0,512,512),c=l.data;for(let h=0;h<c.length;h+=4){let d=(a()-.5)*14;c[h]+=d,c[h+1]+=d,c[h+2]+=d}return o.putImageData(l,0,0),le(r,{repeat:[1,1]})}function jp(){let e=ae(256,256),n=e.getContext("2d"),s=ge(31);n.fillStyle="#2a2622",n.fillRect(0,0,256,256);for(let r=0;r<256;r+=4)for(let o=0;o<256;o+=4){let a=36+s()*16+((o+r)/4%2?8:0);n.fillStyle=`rgb(${a+6},${a+2},${a-2})`,n.fillRect(o,r,3,3)}return le(e,{repeat:[6,9]})}function Qp(i){let n=ae(1024,160),s=n.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.font=`italic 400 104px ${Vi}`;let r=s.createLinearGradient(0,30,0,130);return r.addColorStop(0,"#f6dc9a"),r.addColorStop(.5,"#c99a45"),r.addColorStop(1,"#8c6526"),s.fillStyle=r,s.fillText(i,1024/2,160/2+4),s.font=`500 22px ${Gi}`,s.fillStyle="rgba(214,176,96,0.85)",le(n)}function t0(i){let n=400.00000000000006,s=1220/3.05,r=ae(1640,1220),o=r.getContext("2d"),a=ge(88),l=(f,v)=>[f*n,v*s];o.fillStyle="#b4844c",o.fillRect(0,0,1640,1220);for(let f=0;f<140;f++){let v=a()*1220;o.strokeStyle=`rgba(150,105,55,${(.06+a()*.12).toFixed(3)})`,o.lineWidth=1+a()*3,o.beginPath(),o.moveTo(0,v),o.lineTo(1640,v+(a()-.5)*30),o.stroke()}let c=[];for(let f=0;f<88;f++){let v=f/87,x=f<10?1:f<26?2:3;for(let _=0;_<x;_++){let b=.32+v*2.35+(_-(x-1)/2)*.0055,w=3.6-v*v*1.75-v*.3;c.push({t:v,note:f,bass:f<20,a:i(.75,b),b:i(w,b*.92+.05)})}}let h=c.length;o.strokeStyle="#7a4a26",o.lineWidth=16,o.lineCap="round",o.beginPath(),c.forEach((f,v)=>{let x=f.a[0]+(f.b[0]-f.a[0])*.86,_=f.a[1]+(f.b[1]-f.a[1])*.86,[b,w]=l(x,_);v?o.lineTo(b,w):o.moveTo(b,w)}),o.stroke();let d=o.createLinearGradient(0,0,1640,1220);d.addColorStop(0,"#d2a24c"),d.addColorStop(.45,"#b4842f"),d.addColorStop(1,"#8f6522");let p=[[.12,.86],[.98,1.62],[1.74,2.32]].map(([f,v])=>{let x=[];for(let b=0;b<=12;b++)x.push(l(1.05,f+(v-f)*(b/12)));for(let b=12;b>=0;b--){let w=f+(v-f)*(b/12),D=c.reduce((M,S)=>Math.abs(S.a[1]-w)<Math.abs(M.a[1]-w)?S:M,c[0]);x.push(l(Math.max(1.3,D.b[0]-.34),w))}let _=new Path2D;return x.forEach(([b,w],D)=>D?_.lineTo(b,w):_.moveTo(b,w)),_.closePath(),_}),u=new Path2D;u.rect(0,0,1640,1220),p.forEach(f=>u.addPath(f)),o.fillStyle=d,o.fill(u,"evenodd"),o.lineJoin="round",p.forEach(f=>{o.strokeStyle="rgba(90,62,20,0.55)",o.lineWidth=10,o.stroke(f),o.strokeStyle="rgba(255,232,170,0.5)",o.lineWidth=3,o.save(),o.translate(-3,-3),o.stroke(f),o.restore()});for(let f=0;f<9e3;f++){let v=a()*1640,x=a()*1220;o.fillStyle=`rgba(${a()<.5?"255,240,200":"90,60,20"},${(.05+a()*.07).toFixed(3)})`,o.fillRect(v,x,2,2)}[[1,.92],[1.6,.94],[2.2,.9],[1,1.68],[1.5,1.7],[.95,2.4],[1.2,2.42],[2.7,.5],[2.1,1.3]].forEach(([f,v])=>{let[x,_]=l(f,v);o.fillStyle="#6d5020",o.beginPath(),o.arc(x,_,11,0,7),o.fill(),o.fillStyle="#f2d590",o.beginPath(),o.arc(x-2,_-2,6,0,7),o.fill()}),o.save();let[m,y]=l(2.35,.55);o.translate(m,y),o.rotate(-.08),o.font=`italic 400 64px ${Vi}`,o.textAlign="center",o.fillStyle="rgba(110,78,26,0.75)",o.fillText("Chanson",2,3),o.fillStyle="rgba(255,234,180,0.6)",o.fillText("Chanson",0,0),o.restore(),c.forEach((f,v)=>{let[x,_]=l(.34+v%3*.075,f.a[1]);o.fillStyle="#5a5b5e",o.beginPath(),o.arc(x+1.5,_+1.5,3.6,0,7),o.fill(),o.fillStyle="#dfe2e6",o.beginPath(),o.arc(x,_,2.9,0,7),o.fill()}),c.forEach((f,v)=>{if(f.note>70||v&&c[v-1].note===f.note)return;let[x,_]=l(f.a[0]+.1,f.a[1]);o.fillStyle="#18181a",o.fillRect(x,_-4,34,11),o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(x,_-4,34,2)}),c.forEach(f=>{let[v,x]=l(...f.a),[_,b]=l(...f.b),w=f.bass;o.lineCap="butt",o.strokeStyle="rgba(30,20,8,0.4)",o.lineWidth=w?4.6:2,o.beginPath(),o.moveTo(v+1.5,x+2),o.lineTo(_+1.5,b+2),o.stroke(),o.strokeStyle=w?"#cf7d3e":"#e4e2dc",o.lineWidth=w?3.4:1.2,o.beginPath(),o.moveTo(v,x),o.lineTo(_,b),o.stroke(),w&&(o.strokeStyle="rgba(255,214,160,0.55)",o.lineWidth=1,o.beginPath(),o.moveTo(v,x-.8),o.lineTo(_,b-.8),o.stroke()),o.fillStyle="#e9e4d6",o.beginPath(),o.arc(_,b,2.6,0,7),o.fill()});let g=le(r,{anisotropy:8});return g.repeat.set(1/4.1,1/3.05),g.offset.set(0,1),g}var Xu=new Map,cn=(i,t)=>(Xu.has(i)||Xu.set(i,t()),Xu.get(i));function e0(){return cn("fir",()=>{let t=ae(512,512),e=t.getContext("2d"),n=["#17331f","#1d3f28","#244c31","#2d5a3a","#376a45","#4a7d52"];for(let r=0;r<4;r++){let o=ge(31+r*17),a=r%2*256,l=Math.floor(r/2)*256;e.save(),e.translate(a+256/2,l+256-8);let c=(h,d,p,u)=>{e.save(),e.rotate(d),e.strokeStyle="#4a3324",e.lineWidth=p,e.lineCap="round",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(h*.06,-h*.5,0,-h),e.stroke();let m=Math.floor(h/4.2);for(let y=2;y<m;y++){let g=-(y/m)*h,f=(9+o()*7)*(1-y/m*.35)*(u?.85:1.1);[-1,1].forEach(v=>{e.strokeStyle=n[Math.floor(o()*n.length)],e.lineWidth=2.2+o()*1.2;let x=v*(.75+o()*.35);e.beginPath(),e.moveTo(0,g),e.lineTo(Math.sin(x)*f,g-Math.cos(x)*f*.55),e.stroke()}),o()<.35&&(e.strokeStyle="rgba(160,200,150,.35)",e.lineWidth=1,e.beginPath(),e.moveTo(0,g),e.lineTo((o()-.5)*14,g-6),e.stroke())}if(!u)for(let y=0;y<7;y++){let g=.2+y*.1+o()*.04;e.save(),e.translate(0,-g*h),c(h*(.42-y*.035),(y%2?1:-1)*(.55+o()*.25),p*.6,1),e.restore()}e.restore()};c(256*.92,(o()-.5)*.1,3.2,0),e.restore()}return le(t,{anisotropy:4})})}function n0(i,t,e=1){return cn(`knit${i}${t}${e}`,()=>{let r=ae(256,512),o=r.getContext("2d"),a=ge(e);o.fillStyle=i,o.fillRect(0,0,256,512);let l=8,c=8,h=256/l,d=512/c,p=[];for(let y=0;y<d;y++)p.push(new Array(h).fill(0));let u=(y,g)=>g.forEach((f,v)=>{for(let x=0;x<h;x++)f[x%f.length]==="#"&&(p[y+v][x]=1)});u(6,["#.......","##.....#",".##...##","..##.##.","...###..","..##.##.",".##...##","##.....#","#......."].map(y=>y)),u(18,["...#....","..###...",".#.#.#..","#######.",".#.#.#..","..###...","...#...."]),u(28,["#...",".#.#","..#."]),u(40,["..#...#.",".###.###","..#...#."]),u(50,["##..","..##"]);for(let y=0;y<d;y++)for(let g=0;g<h;g++){let f=g*l,v=y*c,_=p[y][g]?t:i;o.fillStyle=_,o.fillRect(f,v,l,c),o.fillStyle="rgba(0,0,0,.16)",o.fillRect(f+l/2-.5,v,1,c),o.fillStyle="rgba(255,255,255,.10)",o.beginPath(),o.ellipse(f+l*.27,v+c*.5,l*.22,c*.46,-.45,0,7),o.fill(),o.beginPath(),o.ellipse(f+l*.73,v+c*.5,l*.22,c*.46,.45,0,7),o.fill(),o.fillStyle="rgba(0,0,0,.10)",o.fillRect(f,v+c-1,l,1),a()<.04&&(o.fillStyle="rgba(255,255,255,.08)",o.fillRect(f,v,l,c))}let m=le(r,{anisotropy:4});return m.wrapS=m.wrapT=En,m})}function i0(){return cn("fur",()=>{let t=ae(256,256),e=t.getContext("2d"),n=ge(9);e.fillStyle="#ece6dc",e.fillRect(0,0,256,256);for(let r=0;r<5200;r++){let o=n()*256,a=n()*256,l=3+n()*7,c=n()*Math.PI*2;e.strokeStyle=n()<.5?`rgba(255,255,255,${.35+n()*.4})`:`rgba(150,140,128,${.12+n()*.2})`,e.lineWidth=1+n(),e.beginPath(),e.moveTo(o,a),e.lineTo(o+Math.cos(c)*l,a+Math.sin(c)*l),e.stroke()}let s=le(t,{anisotropy:4});return s.wrapS=s.wrapT=En,s})}function s0(i){return cn(`wrap${i}`,()=>{let e=ae(256,256),n=e.getContext("2d"),s=ge(i.length*13),r=a=>{n.fillStyle=a,n.fillRect(0,0,256,256)};if(i==="stripes"){r("#efe6d2"),n.save(),n.translate(256/2,256/2),n.rotate(-Math.PI/4),n.translate(-256,-256);for(let a=0;a<256*2;a+=32)n.fillStyle="#a3262c",n.fillRect(a,0,12,256*2),n.fillStyle="#c9a25d",n.fillRect(a+16,0,3,256*2);n.restore()}else if(i==="dots"){r("#24503a");for(let a=0;a<256;a+=32)for(let l=0;l<256;l+=32)n.fillStyle="#e9d9a8",n.beginPath(),n.arc(l+a/32%2*16+8,a+8,4.5,0,7),n.fill()}else if(i==="stars"){r("#1f3a5c");let a=(l,c,h)=>{n.beginPath();for(let d=0;d<10;d++){let p=d/10*Math.PI*2-Math.PI/2,u=d%2?h*.42:h;n.lineTo(l+Math.cos(p)*u,c+Math.sin(p)*u)}n.closePath(),n.fill()};for(let l=0;l<26;l++)n.fillStyle=s()<.7?"#e5c477":"#f3ecd8",a(s()*256,s()*256,5+s()*7)}else if(i==="tartan"){r("#8e1f26");let a=(l,c,h,d)=>{n.globalAlpha=d,n.fillStyle=h,n.fillRect(l,0,c,256),n.fillRect(0,l,256,c),n.globalAlpha=1};[[0,64,"#1d3b2c",.7],[96,40,"#1d3b2c",.7],[72,6,"#e2c06e",.9],[160,64,"#11161c",.55],[200,4,"#f0e6d0",.8]].forEach(([l,c,h,d])=>a(l,c,h,d));for(let l=0;l<256;l+=3)n.fillStyle="rgba(0,0,0,.06)",n.fillRect(0,l,256,1)}else{r("#b48a5e");for(let a=0;a<2600;a++)n.fillStyle=s()<.5?"rgba(90,60,30,.10)":"rgba(255,240,210,.08)",n.fillRect(s()*256,s()*256,1+s()*3,1);n.fillStyle="rgba(255,248,232,.85)";for(let a=0;a<9;a++){let l=s()*256,c=s()*256;for(let h=0;h<6;h++){let d=h/6*Math.PI*2;n.fillRect(l,c,1.5,1.5),n.save(),n.translate(l,c),n.rotate(d),n.fillRect(0,-.75,9,1.5),n.restore()}}}let o=le(e,{anisotropy:4});return o.wrapS=o.wrapT=En,o})}function r0(){return cn("brick",()=>{let e=ae(512,512),n=e.getContext("2d"),s=ge(404);n.fillStyle="#2a1c17",n.fillRect(0,0,512,512);let r=64,o=24;for(let c=0,h=0;c<512;c+=o,h++)for(let d=-(h%2)*r/2;d<512;d+=r){let p=[[122,58,40],[104,48,34],[138,70,46],[92,44,33],[116,66,52]][Math.floor(s()*5)];n.fillStyle=`rgb(${p[0]},${p[1]},${p[2]})`,n.fillRect(d+2,c+2,r-4,o-4);for(let u=0;u<30;u++)n.fillStyle=`rgba(${s()<.5?"0,0,0":"255,210,170"},${.05+s()*.08})`,n.fillRect(d+2+s()*(r-6),c+2+s()*(o-6),2+s()*4,1+s()*2)}let a=n.createRadialGradient(512/2,512*.15,20,512/2,512*.35,512*.75);a.addColorStop(0,"rgba(8,6,5,.95)"),a.addColorStop(.55,"rgba(10,8,6,.72)"),a.addColorStop(1,"rgba(12,9,7,.25)"),n.fillStyle=a,n.fillRect(0,0,512,512);let l=n.createLinearGradient(0,0,0,512*.45);return l.addColorStop(0,"rgba(5,4,3,.9)"),l.addColorStop(1,"rgba(5,4,3,0)"),n.fillStyle=l,n.fillRect(0,0,512,512*.45),le(e,{anisotropy:4})})}function o0(){return cn("ember",()=>{let e=ae(512,128),n=e.getContext("2d"),s=ge(77);n.fillStyle="#1a0d07",n.fillRect(0,0,512,128);for(let r=0;r<260;r++){let o=s()*512,a=s()*128,l=6+s()*16,c=s(),h=n.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,c>.4?"rgba(255,190,80,.95)":"rgba(255,110,30,.8)"),h.addColorStop(.5,"rgba(200,60,10,.55)"),h.addColorStop(1,"rgba(40,10,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(o,a,l,0,7),n.fill()}for(let r=0;r<120;r++)n.fillStyle=`rgba(20,10,6,${.5+s()*.4})`,n.beginPath(),n.ellipse(s()*512,s()*128,4+s()*10,3+s()*7,s()*3,0,7),n.fill();return le(e,{anisotropy:4})})}function a0(){return cn("bark",()=>{let e=ae(256,512),n=e.getContext("2d"),s=ge(51);n.fillStyle="#3a2a1f",n.fillRect(0,0,256,512);for(let a=0;a<900;a++){let l=s()*256,c=s()*512,h=20+s()*60;n.strokeStyle=s()<.5?`rgba(20,13,9,${.4+s()*.4})`:`rgba(110,84,62,${.25+s()*.3})`,n.lineWidth=1+s()*3,n.beginPath(),n.moveTo(l,c),n.lineTo(l+(s()-.5)*6,c+h),n.stroke()}let r=n.createLinearGradient(0,0,256,0);r.addColorStop(0,"rgba(10,6,4,.85)"),r.addColorStop(.45,"rgba(10,6,4,.2)"),r.addColorStop(1,"rgba(10,6,4,0)"),n.fillStyle=r,n.fillRect(0,0,256,512);let o=le(e,{anisotropy:4});return o.wrapS=o.wrapT=En,o})}function l0(){return cn("frost",()=>{let e=ae(512,384),n=e.getContext("2d"),s=ge(1212),r=(l,c)=>Math.min(l,512-l,c*1.4,(384-c)*.8)/(512*.5),o=n.createLinearGradient(0,384,0,384*.55);o.addColorStop(0,"rgba(235,244,255,.42)"),o.addColorStop(1,"rgba(235,244,255,0)"),n.fillStyle=o,n.fillRect(0,0,512,384),[[0,0],[512,0],[0,384],[512,384]].forEach(([l,c])=>{let h=n.createRadialGradient(l,c,0,l,c,163.84);h.addColorStop(0,"rgba(235,244,255,.5)"),h.addColorStop(1,"rgba(235,244,255,0)"),n.fillStyle=h,n.fillRect(0,0,512,384)});let a=(l,c,h,d,p,u)=>{let m=l+Math.cos(h)*d,y=c+Math.sin(h)*d;if(n.strokeStyle=`rgba(245,250,255,${.25+.25*(u/3)})`,n.lineWidth=p,n.beginPath(),n.moveTo(l,c),n.lineTo(m,y),n.stroke(),u>0){let g=3+Math.floor(s()*3);for(let f=1;f<=g;f++){let v=f/(g+1),x=l+(m-l)*v,_=c+(y-c)*v;[-1,1].forEach(b=>a(x,_,h+b*(.6+s()*.4),d*(.32+s()*.15),p*.7,u-1))}}};for(let l=0;l<70;l++){let c=s(),h=c<.5?0:c<.7?1:c<.9?2:3,d,p,u;h===0?(d=s()*512,p=384,u=-Math.PI/2+(s()-.5)*1.3):h===1?(d=0,p=384*(.3+s()*.7),u=(s()-.5)*1.3):h===2?(d=512,p=384*(.3+s()*.7),u=Math.PI+(s()-.5)*1.3):(d=s()*512,p=0,u=Math.PI/2+(s()-.5)*1.3);let m=(h===0?70:h===3?26:38)*(.6+s()*.8);a(d,p,u,m,1.6,3)}for(let l=0;l<900;l++){let c=s()*512,h=s()*384,d=r(c,h);s()>Math.max(0,.55-d*2.6)||(n.fillStyle=`rgba(255,255,255,${.3+s()*.6})`,n.fillRect(c,h,1.2,1.2))}return le(e)})}function c0(){return cn("plaid",()=>{let t=ae(512,512),e=t.getContext("2d"),n=ge(64);e.fillStyle="#7c1d22",e.fillRect(0,0,512,512),[[0,90,"#173326",.78],[150,70,"#173326",.78],[112,14,"#0f1a14",.7],[260,120,"#0e151b",.5],[400,10,"#e4c47a",.85],[440,6,"#efe7d6",.8]].forEach(([o,a,l,c])=>{e.globalAlpha=c*.55,e.fillStyle=l,e.fillRect(o,0,a,512),e.globalAlpha=c*.55,e.fillRect(0,o,512,a)}),e.globalAlpha=1;for(let o=0;o<512;o+=4)for(let a=o/4%4;a<512;a+=4)e.fillStyle="rgba(0,0,0,.08)",e.fillRect(a,o,2,2);for(let o=0;o<9e3;o++)e.fillStyle=`rgba(255,255,255,${n()*.05})`,e.fillRect(n()*512,n()*512,2,1);let r=le(t,{anisotropy:4});return r.wrapS=r.wrapT=En,r})}function h0(){return cn("boucle",()=>{let t=ae(256,256),e=t.getContext("2d"),n=ge(15);e.fillStyle="#d9d1c1",e.fillRect(0,0,256,256);for(let r=0;r<2600;r++){let o=n()*256,a=n()*256,l=1.5+n()*3.5;e.strokeStyle=n()<.55?`rgba(255,255,250,${.35+n()*.4})`:`rgba(120,108,90,${.2+n()*.25})`,e.lineWidth=1+n()*.8,e.beginPath(),e.arc(o,a,l,n()*6,n()*6+4),e.stroke()}let s=le(t,{anisotropy:4});return s.wrapS=s.wrapT=En,s})}function qu(i){return cn(`sky${i}`,()=>{let n=ae(2048,1024),s=n.getContext("2d"),r=ge(i?5:6),o=s.createLinearGradient(0,0,0,1024);if(i?(o.addColorStop(0,"#9fb8cf"),o.addColorStop(.55,"#c9d6e1"),o.addColorStop(.85,"#e6e8ea"),o.addColorStop(1,"#eeecea")):(o.addColorStop(0,"#050b1d"),o.addColorStop(.38,"#0d1d3d"),o.addColorStop(.7,"#25365e"),o.addColorStop(.9,"#4a4f77"),o.addColorStop(1,"#6b6282")),s.fillStyle=o,s.fillRect(0,0,2048,1024),i)for(let l=0;l<40;l++){let c=r()*2048,h=r()*1024*.6,d=200+r()*500,p=s.createRadialGradient(c,h,0,c,h,d);p.addColorStop(0,"rgba(255,255,255,.18)"),p.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=p,s.fillRect(c-d,h-d,d*2,d*2)}else{for(let c=0;c<1500;c++){let h=Math.pow(r(),1.6)*1024*.8,d=r();s.fillStyle=`rgba(${230+r()*25},${235+r()*20},255,${(.25+d*.75)*(1-h/(1024*.85))})`;let p=d>.97?2.4:d>.85?1.6:1;s.fillRect(r()*2048,h,p,p)}s.save(),s.translate(2048*.5,1024*.3),s.rotate(-.35);let l=s.createLinearGradient(0,-120,0,120);l.addColorStop(0,"rgba(160,180,230,0)"),l.addColorStop(.5,"rgba(160,180,230,.07)"),l.addColorStop(1,"rgba(160,180,230,0)"),s.fillStyle=l,s.fillRect(-2048,-120,2048*2,240),s.restore()}return le(n,{anisotropy:2})})}function u0(){return cn("moon",()=>{let t=ae(256,256),e=t.getContext("2d"),n=ge(2),s=e.createRadialGradient(256/2,256/2,256*.12,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,246,220,.55)"),s.addColorStop(.35,"rgba(255,240,210,.14)"),s.addColorStop(1,"rgba(255,240,210,0)"),e.fillStyle=s,e.fillRect(0,0,256,256),e.fillStyle="#fbf3dc",e.beginPath(),e.arc(256/2,256/2,256*.12,0,7),e.fill();for(let r=0;r<9;r++)e.fillStyle=`rgba(190,180,160,${.15+n()*.2})`,e.beginPath(),e.arc(256/2+(n()-.5)*256*.16,256/2+(n()-.5)*256*.16,3+n()*8,0,7),e.fill();return le(t)})}function Yu(i,{peaks:t=5,rough:e=.5,snowline:n=.35,forest:s=!1,night:r=!0}={}){return cn(`ridge${i}${t}${e}${n}${s}${r}`,()=>{let l=ae(2048,512),c=l.getContext("2d"),h=ge(i),d=[],p=[...Array(t)].map(()=>[h()*2048,.25+h()*.5,120+h()*380]);for(let y=0;y<=2048;y+=4){let g=.9;p.forEach(([f,v,x])=>{g=Math.min(g,1-v*Math.exp(-Math.pow((y-f)/x,2)))}),g+=(Math.sin(y*.013+i)*.02+Math.sin(y*.051)*.01)*e*2,d.push(Math.max(.05,g)*512)}c.beginPath(),c.moveTo(0,512),d.forEach((y,g)=>c.lineTo(g*4,y)),c.lineTo(2048,512),c.closePath();let u=c.createLinearGradient(0,512*.1,0,512);r?(u.addColorStop(0,"#9fb0d0"),u.addColorStop(n,"#6d7fa6"),u.addColorStop(1,"#2d3a5c")):(u.addColorStop(0,"#f4f6f8"),u.addColorStop(n,"#d7dee6"),u.addColorStop(1,"#a9b6c4")),c.fillStyle=u,c.fill(),c.save(),c.clip();for(let y=0;y<260;y++){let g=h()*2048,f=Math.floor(g/4),v=d[Math.min(d.length-1,f)];c.strokeStyle=r?`rgba(30,40,70,${.04+h()*.08})`:`rgba(120,135,155,${.04+h()*.08})`,c.filter="blur(3px)",c.lineWidth=6+h()*14,c.beginPath(),c.moveTo(g,v+4),c.lineTo(g+(h()-.3)*60,v+40+h()*140),c.stroke(),c.filter="none"}if(s){for(let y=0;y<2048;y+=3){let g=512*(.62+Math.sin(y*.004+i)*.08),f=14+h()*26;c.fillStyle=r?`rgba(14,24,34,${.75+h()*.2})`:`rgba(60,78,72,${.6+h()*.25})`,c.beginPath(),c.moveTo(y-5,g),c.lineTo(y,g-f),c.lineTo(y+5,g),c.closePath(),c.fill(),h()<.5&&(c.fillStyle=r?"rgba(170,190,220,.35)":"rgba(255,255,255,.6)",c.fillRect(y-1,g-f*.7,2,2))}c.fillStyle=r?"rgba(14,24,34,.8)":"rgba(70,86,80,.6)",c.fillRect(0,512*.7,2048,512*.3)}c.restore();let m=le(l,{anisotropy:2});return m.wrapS=En,m})}function d0(){return cn("snowground",()=>{let t=ae(512,512),e=t.getContext("2d"),n=ge(808);e.fillStyle="#ffffff",e.fillRect(0,0,512,512);for(let r=0;r<60;r++){let o=n()*512,a=n()*512,l=40+n()*120,c=e.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,"rgba(150,170,205,.16)"),c.addColorStop(1,"rgba(150,170,205,0)"),e.fillStyle=c,e.fillRect(o-l,a-l,l*2,l*2)}for(let r=0;r<1400;r++)e.fillStyle=`rgba(255,255,255,${n()})`,e.fillRect(n()*512,n()*512,1.5,1.5);let s=le(t,{anisotropy:4});return s.wrapS=s.wrapT=En,s})}function f0(){return cn("litwin",()=>{let e=ae(64,80),n=e.getContext("2d"),s=n.createRadialGradient(64/2,80*.6,4,64/2,80/2,64*.8);return s.addColorStop(0,"#fff1c4"),s.addColorStop(.6,"#ffc46a"),s.addColorStop(1,"#d9802e"),n.fillStyle=s,n.fillRect(0,0,64,80),n.fillStyle="rgba(120,50,20,.55)",n.fillRect(0,0,10,80),n.fillRect(54,0,10,80),n.fillStyle="#3a2416",n.fillRect(64/2-2,0,4,80),n.fillRect(0,80/2-2,64,4),n.strokeStyle="#3a2416",n.lineWidth=6,n.strokeRect(0,0,64,80),le(e,{anisotropy:2})})}function oi(){return cn("puff",()=>{let t=ae(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),le(t,{anisotropy:1})})}function $u(){return cn("leathergrain",()=>{let t=ae(256,256),e=t.getContext("2d"),n=ge(321);e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let r=0;r<2400;r++){let o=n()*256,a=n()*256,l=2+n()*4;e.fillStyle=`rgba(${n()<.5?"255,255,255":"0,0,0"},${.08+n()*.14})`,e.beginPath(),e.ellipse(o,a,l,l*(.6+n()*.5),n()*3,0,7),e.fill()}let s=le(t,{srgb:!1,anisotropy:4});return s.wrapS=s.wrapT=En,s.repeat.set(3,3),s})}function p0(){return cn("limestone",()=>{let t=ae(512,512),e=t.getContext("2d"),n=ge(909);e.fillStyle="#e9e2d3",e.fillRect(0,0,512,512);for(let r=0;r<26;r++){let o=n()*512,a=(n()-.5)*.05;e.strokeStyle=`rgba(${150+n()*40},${135+n()*30},${110+n()*20},${.06+n()*.08})`,e.lineWidth=2+n()*10,e.beginPath(),e.moveTo(0,o),e.bezierCurveTo(512*.3,o+a*512+(n()-.5)*12,512*.7,o-a*512,512,o+(n()-.5)*16),e.stroke()}for(let r=0;r<4200;r++){let o=n()*512,a=n()*512,l=n()<.92?.8+n()*1.4:2+n()*3;e.fillStyle=n()<.7?`rgba(120,104,84,${.15+n()*.3})`:`rgba(255,255,250,${.3+n()*.4})`,e.beginPath(),e.arc(o,a,l,0,7),e.fill()}let s=le(t,{anisotropy:8});return s.wrapS=s.wrapT=En,s})}function m0(){return cn("snakeleaf",()=>{let e=ae(128,512),n=e.getContext("2d"),s=ge(73);n.fillStyle="#233f27",n.fillRect(0,0,128,512);for(let l=0;l<512;l+=6+s()*10){n.strokeStyle=`rgba(${130+s()*40},${160+s()*30},${120+s()*20},${.25+s()*.35})`,n.lineWidth=1.5+s()*3.5,n.beginPath();for(let c=0;c<=128;c+=8){let h=l+Math.sin(c*.12+l)*4+(s()-.5)*3;c?n.lineTo(c,h):n.moveTo(c,h)}n.stroke()}for(let l=0;l<900;l++)n.fillStyle=`rgba(${s()<.5?"10,30,14":"160,190,140"},${s()*.12})`,n.fillRect(s()*128,s()*512,2,3);let r=n.createLinearGradient(0,0,128,0);r.addColorStop(0,"#d9c65e"),r.addColorStop(.07,"#c9b54a"),r.addColorStop(.1,"rgba(201,181,74,0)"),r.addColorStop(.9,"rgba(201,181,74,0)"),r.addColorStop(.93,"#c9b54a"),r.addColorStop(1,"#d9c65e"),n.fillStyle=r,n.fillRect(0,0,128,512);let o=n.createLinearGradient(0,0,128,0);return o.addColorStop(.45,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(10,25,12,.25)"),o.addColorStop(.55,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,128,512),le(e,{anisotropy:4})})}function g0(){return cn("paddleleaf",()=>{let e=ae(256,512),n=e.getContext("2d"),s=ge(57),r=l=>Math.sin(Math.PI*Math.min(1,Math.max(0,l/512)))**.75*(256/2-4);n.beginPath(),n.moveTo(256/2,0);for(let l=0;l<=512;l+=4)n.lineTo(256/2+r(l),l);for(let l=512;l>=0;l-=4)n.lineTo(256/2-r(l),l);n.closePath();let o=n.createLinearGradient(0,0,256,0);o.addColorStop(0,"#2c5a35"),o.addColorStop(.5,"#3f7a45"),o.addColorStop(1,"#2c5a35"),n.fillStyle=o,n.fill(),n.save(),n.clip();for(let l=6;l<512;l+=5)[-1,1].forEach(c=>{n.strokeStyle=`rgba(${s()<.5?"120,170,110":"20,50,25"},${.18+s()*.15})`,n.lineWidth=1,n.beginPath(),n.moveTo(256/2,l),n.lineTo(256/2+c*256/2,l-60),n.stroke()});for(let l=0;l<6;l++){let c=60+s()*392,h=s()<.5?-1:1,d=20+s()*50;n.strokeStyle="rgba(0,0,0,1)",n.globalCompositeOperation="destination-out",n.lineWidth=2.5,n.beginPath(),n.moveTo(256/2+h*(256/2),c-d*.9),n.lineTo(256/2+h*(256/2-d),c),n.stroke(),n.globalCompositeOperation="source-over"}return n.restore(),n.fillStyle="#c9d8a0",n.fillRect(256/2-3,0,6,512),le(e,{anisotropy:4})})}function y0(){return cn("glaze",()=>{let e=ae(512,256),n=e.getContext("2d"),s=ge(19),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#8a5a3a"),r.addColorStop(.18,"#5b4a3c"),r.addColorStop(.35,"#1f4a4c"),r.addColorStop(1,"#16393b"),n.fillStyle=r,n.fillRect(0,0,512,256);for(let a=0;a<512;a+=3+s()*6){let l=30+s()*90,c=n.createLinearGradient(0,0,0,l);c.addColorStop(0,"rgba(150,100,64,.55)"),c.addColorStop(1,"rgba(150,100,64,0)"),n.fillStyle=c,n.fillRect(a,20,2+s()*4,l)}for(let a=0;a<1800;a++)n.fillStyle=`rgba(${s()<.5?"230,220,200":"0,0,0"},${s()*.12})`,n.fillRect(s()*512,s()*256,1.5,1.5);let o=le(e,{anisotropy:4});return o.wrapS=En,o})}function x0(){return cn("sleigh",()=>{let e=ae(1024,256),n=e.getContext("2d"),s=(r,o)=>{n.fillStyle=r,n.strokeStyle=r,n.lineCap="round",n.lineJoin="round";let a=(c,h,d,p,u)=>{n.save(),n.translate(c,h),n.scale(d,d),n.rotate(-.08),n.beginPath(),n.ellipse(0,0,34,12,-.08,0,Math.PI*2),n.fill(),n.lineWidth=6,n.beginPath(),n.moveTo(-26,-4),n.quadraticCurveTo(-38,-16,-44,-26),n.stroke(),n.beginPath(),n.ellipse(-50,-28,11,6,-.4,0,Math.PI*2),n.fill(),n.lineWidth=2.6,[[-44,-33,-36,-52],[-40,-46,-30,-50],[-48,-34,-46,-54],[-46,-46,-56,-52]].forEach(([y,g,f,v])=>{n.beginPath(),n.moveTo(y,g),n.lineTo(f,v),n.stroke()}),n.lineWidth=4.5;let m=p?1:-1;[[-22,6,-44,18+m*4],[-16,8,-36,26],[22,6,44,20-m*4],[26,4,50,10]].forEach(([y,g,f,v])=>{n.beginPath(),n.moveTo(y,g),n.lineTo(f,v),n.stroke()}),n.lineWidth=3,n.beginPath(),n.moveTo(32,-2),n.lineTo(40,-8),n.stroke(),u&&o&&(n.fillStyle="#ff3b2e",n.beginPath(),n.arc(-61,-27,4.5,0,Math.PI*2),n.fill(),n.fillStyle=r),n.restore()},l=[];for(let c=0;c<4;c++)l.push([70+c*118,118+Math.sin(c*1.3)*10]);l.forEach(([c,h],d)=>{a(c,h,.9,d%2,d===0),a(c+26,h+18,.82,(d+1)%2,!1)}),n.lineWidth=1.6,n.beginPath(),n.moveTo(60,100),n.bezierCurveTo(300,150,520,110,640,150),n.stroke(),n.save(),n.translate(700,150),n.lineWidth=5,n.beginPath(),n.moveTo(-60,44),n.lineTo(150,44),n.quadraticCurveTo(190,44,182,10),n.stroke(),n.beginPath(),n.moveTo(-30,44),n.lineTo(-26,26),n.moveTo(110,44),n.lineTo(106,26),n.stroke(),n.beginPath(),n.moveTo(-46,26),n.quadraticCurveTo(-66,-4,-40,-12),n.quadraticCurveTo(-30,4,-20,0),n.lineTo(120,0),n.quadraticCurveTo(140,-40,132,-58),n.lineTo(150,-54),n.quadraticCurveTo(156,0,140,26),n.closePath(),n.fill(),n.beginPath(),n.ellipse(92,-22,34,30,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(36,-20,22,24,0,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(30,-52,11,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(20,-58),n.quadraticCurveTo(32,-86,52,-72),n.lineTo(42,-58),n.closePath(),n.fill(),n.beginPath(),n.arc(54,-72,5,0,Math.PI*2),n.fill(),n.lineWidth=4,n.beginPath(),n.moveTo(20,-24),n.lineTo(-8,-30),n.stroke(),n.restore()};return n.filter="blur(6px)",s("rgba(200,218,255,.85)",!1),n.filter="blur(2px)",s("rgba(220,232,255,.6)",!1),n.filter="none",s("#0b1124",!0),le(e,{anisotropy:2})})}function Se(i,t=!0,e=!0){return i.castShadow=t,i.receiveShadow=e,i}var oe=(i,t,e,n,s,r=3)=>Se(new gt(new _a(i,t,e,r,Math.min(n,i/2,t/2,e/2)*.999),s)),fe=(i,t,e,n)=>Se(new gt(new De(i,t,e),n)),Gt=(i,t,e,n,s=32)=>Se(new gt(new Oe(i,t,e,s),n)),so=(i,t,e=20)=>Se(new gt(new tn(i,e,Math.max(8,Math.round(e*.7))),t)),Y=(i,t,e,n)=>(i.position.set(t,e,n),i),Qt=(i,t,e,n,s,r)=>new De(i,t,e).translate(n,s,r),rn=(i,t,e,n,s,r,o=12,a=null)=>{let l=new Oe(i,t,e,o);return a&&l.applyMatrix4(new Ae().makeRotationFromEuler(new Ln(...a))),l.translate(n,s,r)},ti=(i,t,e,n,s=14)=>new tn(i,s,10).translate(t,e,n),we=(i,t,e=!0,n=!0)=>Se(new gt(cr(i,!1),t),e,n);function io(i,t,e,n,s,r=.012){let o=new fn,a=-i/2,l=-t/2;o.moveTo(a+n,l),o.lineTo(a+i-n,l),o.quadraticCurveTo(a+i,l,a+i,l+n),o.lineTo(a+i,l+t-n),o.quadraticCurveTo(a+i,l+t,a+i-n,l+t),o.lineTo(a+n,l+t),o.quadraticCurveTo(a,l+t,a,l+t-n),o.lineTo(a,l+n),o.quadraticCurveTo(a,l,a+n,l);let c=new Tn(o,{depth:e-2*r,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:r>.03?4:2,curveSegments:10});return c.translate(0,0,-(e-2*r)/2),Se(new gt(c,s))}var Ea=(i,t,e,n,s,r)=>{let o=io(i,t,e,n,s,r);return o.rotation.x=-Math.PI/2,o},Ds=(i,t,e,n,s,r,o=.07,a=.04)=>{let l=(t+e)/2,c=(n+s)/2;i.push(Qt(e-t,o,a,l,s-o/2,r),Qt(e-t,o,a,l,n+o/2,r),Qt(o,s-n-2*o,a,t+o/2,c,r),Qt(o,s-n-2*o,a,e-o/2,c,r))},Vc=(i,t,e,n,s,r,o=.07,a=.04)=>{let l=(t+e)/2,c=(n+s)/2;i.push(Qt(a,o,e-t,r,s-o/2,l),Qt(a,o,e-t,r,n+o/2,l),Qt(a,s-n-2*o,o,r,c,t+o/2),Qt(a,s-n-2*o,o,r,c,e-o/2))};function Ls(i,t,e,n,s=.1,r={}){let o=new Jt({color:t,emissive:e,emissiveIntensity:n,roughness:.4,...r});return o.userData.keep=!0,i.fx.lamps.push({mat:o,on:n,off:s}),o}function Us(i,t,e,n,s,r,o="#ffcf8f",a=.5){let l=new _i({map:i.fx.glowMap,color:o,transparent:!0,opacity:a,depthWrite:!1,blending:pn}),c=new Fi(l);return c.scale.setScalar(r),c.position.set(e,n,s),t.add(c),i.fx.glows.push({mat:l,strength:a}),c}function E0(){let i=(t,e=.7,n=0,s={})=>new Jt({color:t,roughness:e,metalness:n,...s});return{fx:{lamps:[],glows:[],glowMap:Wp()},wall:i("#42594f",.92),wallSide:i("#3b5147",.92),moulding:i("#4c665a",.82),wainscot:i("#2c4038",.7),dadoMould:i("#38504a",.7),trim:i("#ebe4d5",.6),floor:(()=>{let t=Op();return i("#ffffff",.48,0,{map:t,bumpMap:t,bumpScale:1.6})})(),slab:i("#17211e",.9),lacquer:new Sn({color:"#0d0e10",roughness:.28,metalness:.1,clearcoat:1,clearcoatRoughness:.12}),lacquerInner:i("#16181b",.5),ivory:i("#f3eee3",.42),ebony:i("#151517",.35),gold:i("#c49a4a",.35,.85),brass:i("#c9a25d",.3,.92),chrome:i("#d7dbe0",.18,1),steel:i("#8a9096",.35,.9),walnut:(()=>{let t=va(3);return i("#664027",.5,0,{map:t,bumpMap:t,bumpScale:1.1})})(),walnutLight:(()=>{let t=va(11);return i("#895836",.46,0,{map:t,bumpMap:t,bumpScale:1.1})})(),walnutDark:(()=>{let t=va(19);return i("#472c1d",.55,0,{map:t,bumpMap:t,bumpScale:1.1})})(),oak:(()=>{let t=va(23,{contrast:.22});return i("#c9996a",.55,0,{map:t,bumpMap:t,bumpScale:1})})(),leather:new Sn({color:"#8b4b27",roughness:.55,clearcoat:.3,clearcoatRoughness:.55,bumpMap:$u(),bumpScale:.9}),leatherSeam:i("#5e3018",.6),leatherDark:new Sn({color:"#1d1b1a",roughness:.5,clearcoat:.35,clearcoatRoughness:.5,bumpMap:$u(),bumpScale:.9}),stone:(()=>{let t=p0();return i("#ffffff",.62,0,{map:t,bumpMap:t,bumpScale:.8})})(),velvet:new Sn({color:"#9a7434",roughness:.95,sheen:1,sheenRoughness:.5,sheenColor:new te("#ecd29a"),side:ke}),marble:i("#ffffff",.22,0,{map:zp()}),cane:i("#ffffff",.8,0,{map:zu()}),fabric:i("#2a2f36",.95),cream:i("#efe8da",.7),ceramic:i("#ebe5d8",.35),glaze:i("#7a3a2c",.3),leaf:i("#3d6b4a",.75,0,{flatShading:!0}),leafDark:i("#2d5239",.75,0,{flatShading:!0}),leafLight:i("#5b8a5e",.75,0,{flatShading:!0}),soil:i("#3a2a1e",1),black:i("#1b1c1f",.6),rubber:i("#101113",.9),grille:i("#ffffff",.95,0,{map:jp()}),cone:i("#3a3c40",.7),paper:i("#f5f0e4",.9),rugEdge:i("#54231f",.96),strings:new Vo({color:"#e5dfd2",transparent:!0,opacity:.55})}}var Wi={x0:-6,x1:12.6,z0:-5,z1:5.2,studioX1:6.2,wallH:6.2},ai={x:8.9,w:3.4,d:.4};function b0(i){let t=new Ht,{x0:e,x1:n}=Wi,s=(et,rt)=>[rt-et,(et+rt)/2],[r,o]=s(e-.3,n+.1),a=oe(r,.6,10.6,.12,i.slab);Y(a,o,-.32,0);let[l,c]=s(e,n),h=new De(l,.06,10.2);{let et=h.attributes.position,rt=h.attributes.uv,z=5.12,tt=Math.SQRT1_2;for(let st=0;st<et.count;st++){let mt=et.getX(st)+c-.1,Ft=et.getZ(st);rt.setXY(st,(mt+Ft)*tt/z,(Ft-mt)*tt/z)}}let d=Se(new gt(h,i.floor),!1,!0);Y(d,c,-.03,.1);let p=we([Qt(r-.1,.035,.02,o,-.2,5.3),Qt(.02,.035,10.5,n+.1,-.2,0)],i.brass,!1,!1);t.add(a,d,p);let u={x0:-.9,x1:2.7,y0:2,y1:4.7},m=new fn;m.moveTo(e-.3,0),m.lineTo(n+.1,0),m.lineTo(n+.1,6.2),m.lineTo(e-.3,6.2),m.closePath();let y=new js;y.moveTo(u.x0,u.y0),y.lineTo(u.x1,u.y0),y.lineTo(u.x1,u.y1),y.lineTo(u.x0,u.y1),y.closePath(),m.holes.push(y);let g=Se(new gt(new Tn(m,{depth:.3,bevelEnabled:!1}),i.wall));Y(g,0,0,-5.3);let f=fe(.3,6.2,10.6,i.wallSide);Y(f,-6.15,3.1,0),t.add(g,f);let[v,x]=s(e,n+.1);t.add(we([Qt(v,1.7,.05,x,.85,-4.98),Qt(.05,1.7,10.3,-5.98,.85,.15),Qt(v,.3,.09,x,.15,-4.955),Qt(.09,.3,10.3,-5.955,.15,.15)],i.wainscot));let _=ai.x-ai.w/2,b=ai.x+ai.w/2,w=[[-5.6,-3.8],[-3.6,-1.8],[3.45,5.95],[6.4,_-.2],[b+.2,n-.3]],D=[Qt(v,.09,.1,x,1.73,-4.955),Qt(.1,.09,10.3,-5.955,1.73,.15)];w.forEach(([et,rt])=>Ds(D,et,rt,.44,1.52,-4.945,.06,.03)),[[-4.7,-3.55],[-3.3,-1.33],[-1.13,.85],[1.1,2.9],[3.1,4.9]].forEach(([et,rt])=>Vc(D,et,rt,.44,1.52,-5.945,.06,.03)),t.add(we(D,i.dadoMould));let M=[];Ds(M,-5.6,-1.8,2.08,5.42,-4.98),w.slice(2).forEach(([et,rt])=>Ds(M,et,rt,2.08,5.42,-4.98)),Vc(M,-4.7,-3.55,2.08,5.42,-5.98),Vc(M,-3.3,.85,2.08,5.42,-5.98),Vc(M,1.1,4.9,2.08,5.42,-5.98),M.push(Qt(v,.2,.14,x,6.1,-4.93),Qt(v,.12,.08,x,5.94,-4.96),Qt(.14,.2,10.3,-5.93,6.1,.15),Qt(.08,.12,10.3,-5.96,5.94,.15)),t.add(we(M,i.moulding)),t.add(we([Qt(v,.035,.05,x,5.72,-4.975),Qt(.05,.035,10.3,-5.975,5.72,.15)],i.brass,!1,!0));let[S,E]=s(e-.35,n+.15);t.add(we([Qt(S,.08,.36,E,6.24,-5.15),Qt(.36,.08,10.7,-6.15,6.24,0)],i.trim));let U=u.x1-u.x0,k=u.y1-u.y0,B=(u.x0+u.x1)/2,V=(u.y0+u.y1)/2,W=[Qt(U+.24,.14,.42,B,u.y1+.05,-5.12),Qt(U+.24,.14,.42,B,u.y0-.05,-5.12),Qt(.14,k+.2,.42,u.x0-.05,V,-5.12),Qt(.14,k+.2,.42,u.x1+.05,V,-5.12),Qt(.05,k,.1,B,V,-5.12),Qt(U,.05,.1,B,u.y0+k/3,-5.12),Qt(U,.05,.1,B,u.y0+2*k/3,-5.12)];t.add(we(W,i.trim));let J=oe(U+.16,.1,.36,.03,i.trim);Y(J,B,u.y0-.14,-4.92),t.add(J);let pt=new _e(U+.6,k+.6),j=new gt(pt,new sn({map:Gu("night"),toneMapped:!1})),bt=new gt(pt,new sn({map:Gu("day"),toneMapped:!1,transparent:!0,opacity:0}));Y(j,B,V,-5.45),Y(bt,B,V,-5.44),t.add(j,bt);let Tt=2.75,It=(et,rt,z,tt)=>{let mt=new _e(rt,5.18,64,40),Ft=mt.attributes.position;for(let kt=0;kt<Ft.count;kt++){let L=Ft.getX(kt),T=Ft.getY(kt)+5.18/2+.05,Z=(T-.05)/5.18,ot=Math.exp(-Math.pow((T-Tt)/(T>Tt?1.9:.9),2)),A=1-.58*ot,I=tt*ot*rt*.18,F=(.06+.06*ot)*(1+(1-Z)*.3);Ft.setX(kt,L*A*(1+(1-Z)*.12)+I),Ft.setZ(kt,Math.sin(L*26+z)*F+Math.sin(L*9+z*2)*.02+ot*.05)}return mt.computeVertexNormals(),Y(Se(new gt(mt,i.velvet)),et,.05+5.18/2,-4.81)},Bt=[[u.x0-.46,.86,.4,-1],[u.x1+.46,.86,2.1,1]];Bt.forEach(([et,rt,z,tt])=>t.add(It(et,rt,z,tt)));let Vt=[];Bt.forEach(([et,rt,,z])=>{let tt=et+z*rt*.18;Vt.push(new en(.2,.028,8,24,Math.PI).rotateX(Math.PI/2).scale(1,1,.55).translate(tt,Tt,-4.74)),Vt.push(rn(.03,.012,.32,tt+z*.2,Tt-.2,-4.7,10)),Vt.push(ti(.045,tt+z*.2,Tt-.02,-4.7,12))}),t.add(we(Vt,i.brass,!0,!1));let qt=[rn(.03,.03,U+2.3,B,5.3,-4.81,12,[0,0,Math.PI/2]),ti(.075,B-U/2-1.2,5.3,-4.81),ti(.075,B+U/2+1.2,5.3,-4.81)];Bt.forEach(([et])=>{for(let rt=-2;rt<=2;rt++)qt.push(new en(.05,.012,6,14).rotateY(Math.PI/2).translate(et+rt*.16,5.27,-4.81))}),[-1,1].forEach(et=>qt.push(rn(.016,.016,.2,B+et*(U/2+.95),5.3,-4.9,8,[Math.PI/2,0,0]))),t.add(we(qt,i.brass,!0,!1));let Zt=new gt(new _e(6.5,5.2),(()=>{let et=Bp();return new Jt({map:et,bumpMap:et,bumpScale:1.5,roughness:.96,alphaTest:.5})})());Zt.rotation.x=-Math.PI/2,Y(Zt,2.7,.034,-.3),Zt.receiveShadow=!0;let nt=fe(6.18,.03,5.18,i.rugEdge);Y(nt,2.7,.017,-.3),nt.castShadow=!1;let dt=new Jt({map:kp(),roughness:.96}),Mt=Se(new gt(new Oe(1.35,1.35,.04,56),[i.rugEdge,dt,i.rugEdge]),!1,!0);Y(Mt,-2.4,.02,2.3),t.add(nt,Zt,Mt);let{x:Ut,w:Rt,d:ct}=ai,se=-5+ct;t.add(Y(fe(Rt,6.2,ct,i.wall),Ut,3.1,-5+ct/2)),t.add(we([Qt(Rt+.02,1.72,ct+.02,Ut,.86,-5+ct/2),Qt(Rt+.1,.3,ct+.06,Ut,.15,-5+ct/2)],i.wainscot));let N=[Qt(Rt+.12,.09,ct+.1,Ut,1.73,-5+ct/2)];[[_+.22,_+.62],[b-.62,b-.22]].forEach(([et,rt])=>Ds(N,et,rt,.44,1.52,se+.02,.06,.03)),t.add(we(N,i.dadoMould));let ht=[Qt(Rt+.28,.2,ct+.2,Ut,6.1,-5+ct/2),Qt(Rt+.16,.12,ct+.12,Ut,5.94,-5+ct/2)];return Ds(ht,_+.22,b-.22,2.6,5.42,se+.02),t.add(we(ht,i.moulding)),t.add(we([Qt(Rt+.1,.035,ct+.08,Ut,5.72,-5+ct/2)],i.brass,!1,!0)),t.add(we([Qt(Rt+.36,.08,ct+.3,Ut,6.24,-5+ct/2+.02)],i.trim)),{group:t,window:{night:j,day:bt,rect:u},windowCenter:new R(B,V,-5.2)}}var Wc=21,Xc=108,_0=i=>[1,3,6,8,10].includes(i%12);function S0(i,t,e={}){let n=new Ht,s=1.25,r=.75,o=s+r,a=ct=>(ct.moveTo(0,0),ct.lineTo(3.5,0),ct.bezierCurveTo(3.85,0,4.05,-.28,3.98,-.72),ct.bezierCurveTo(3.4,-1.25,2.3,-1.6,1.6,-2.55),ct.bezierCurveTo(1.35,-2.9,1.15,-3,.85,-3),ct.lineTo(0,-3),ct.closePath(),ct),l=ct=>(ct.rotateX(-Math.PI/2),ct),c=l(new Tn(a(new fn),{depth:r,bevelEnabled:!0,bevelThickness:.03,bevelSize:.04,bevelSegments:3,curveSegments:48})),h=Se(new gt(c,i.lacquer));h.position.y=s,n.add(h);let d=a(new fn),p=l(new ea(d,48)),u=new Jt({map:t0((ct,se)=>[(ct-.22)/.9,(se-.2)/.86]),color:"#dcd3c4",roughness:.62,metalness:.15}),m=Se(new gt(p,u),!1,!0);m.scale.set(.9,1,.86),m.position.set(.22,o+.045,.2),n.add(m);let y=fe(.08,.06,2.5,i.lacquerInner);Y(y,.62,o+.08,1.5),n.add(y);let g=new Ht;g.position.set(.85,o+.04,0);let f=l(new Tn(a(new fn),{depth:.04,bevelEnabled:!1,curveSegments:48}));f.translate(-.85,0,0);let v=Se(new gt(f,i.lacquer));v.scale.set(1,1,1),g.add(v),g.rotation.x=-.6,n.add(g),n.add(we([1.35,2.25,3.1].map(ct=>rn(.022,.022,.22,ct,o+.045,-.005,10,[0,0,Math.PI/2])),i.brass,!1,!1));let x=new R(2.4,0,1.9),_=new R(x.x,o+Math.sin(.6)*x.z+.04,Math.cos(.6)*x.z),b=new R(x.x,o+.05,_.z+.1),w=Gt(.025,.025,b.distanceTo(_),i.lacquer,8);w.position.copy(b).lerp(_,.5),w.quaternion.setFromUnitVectors(new R(0,1,0),_.clone().sub(b).normalize()),n.add(w);let D=.18,M=2.82,S=fe(.7,.14,3,i.lacquer);Y(S,-.33,s+.06,1.5),n.add(S);let E=oe(.68,.3,.16,.03,i.lacquer);Y(E,-.32,s+.2,.08);let U=oe(.68,.3,.16,.03,i.lacquer);Y(U,-.32,s+.2,2.92);let k=oe(.18,.22,M-D+.02,.03,i.lacquer);Y(k,.02,s+.3,1.5),n.add(E,U,k);let B=new gt(new _e(.62,.097),(()=>{let ct=Qp("Chanson");return new Jt({map:ct,emissiveMap:ct,emissive:"#ffffff",emissiveIntensity:.35,transparent:!0,roughness:.3,metalness:.5,depthWrite:!1})})());B.rotation.y=-Math.PI/2,Y(B,-.0715,s+.31,1.5),n.add(B);let V=[];for(let ct=Wc;ct<=Xc;ct++)_0(ct)||V.push(ct);let W=(M-D)/V.length,J=new Map,pt=s+.2;V.forEach((ct,se)=>{let N=new Ht;N.position.set(-.08,pt,D+W*(se+.5));let ht=oe(.56,.07,W*.92,.012,i.ivory,2);ht.position.set(-.28,0,0),ht.castShadow=!1,ht.userData.midi=ct,N.add(ht),n.add(N),J.set(ct,{pivot:N,mesh:ht,black:!1})});for(let ct=Wc;ct<=Xc;ct++){if(!_0(ct))continue;let se=V.indexOf(ct-1),N=new Ht;N.position.set(-.08,pt+.055,D+W*(se+1));let ht=oe(.34,.07,W*.56,.012,i.ebony,2);ht.position.set(-.17,0,0),ht.userData.midi=ct,N.add(ht),n.add(N),J.set(ct,{pivot:N,mesh:ht,black:!0})}let j=new Ht;j.position.set(.32,o+.06,1.5),j.rotation.z=-.32;let bt=oe(.05,.62,1.9,.02,i.lacquer);bt.position.y=.31;let Tt=new Jt({color:"#f3eee2",roughness:.88});Tt.userData.keep=!0;let It;e.desk?(It=new gt(new _e(.58*(1800/1272),.58),Tt),It.position.set(-.035,.33,0),new sa().load(e.desk,ct=>{ct.colorSpace=mn,ct.anisotropy=8,Tt.map=ct,Tt.color.set("#ffffff"),Tt.needsUpdate=!0,e.onLoad?.()})):(Tt.map=Jp(t),Tt.color.set("#ffffff"),It=new gt(new _e(1,.62),Tt),It.position.set(-.03,.34,0),It.scale.set(1.6,1,1)),It.rotation.y=-Math.PI/2;let Bt=fe(.1,.03,1.9,i.lacquer);Bt.position.set(-.05,.02,0),j.add(bt,It,Bt),n.add(j);let Vt=(ct,se)=>{let N=Gt(.1,.075,s-.08,i.lacquer,16);Y(N,ct,(s-.08)/2+.08,se);let ht=Gt(.085,.085,.06,i.brass,16);Y(ht,ct,.16,se);let et=Gt(.07,.07,.06,i.brass,16);et.rotation.x=Math.PI/2,Y(et,ct,.07,se),n.add(N,ht,et)};Vt(.2,.32),Vt(.2,2.7),Vt(3.45,.42);let qt=[-1,1].map(ct=>new Oi(new Ts(new R(.52,.3,1.5+ct*.1),new R(.52,(s+.3)/2,1.5+ct*.24),new R(.52,s-.02,1.5+ct*.12)),16,.028,8));qt.push(Qt(.05,.6,.02,.52,.75,1.5)),n.add(we(qt,i.lacquer));let Zt=oe(.34,.12,.52,.04,i.lacquer);Y(Zt,.5,.24,1.5),n.add(Zt);let nt=[];[-.12,0,.12].forEach(ct=>{nt.push(rn(.016,.022,.24,.24,.2,1.5+ct,12,[0,0,Math.PI/2-.12])),nt.push(new tn(.036,14,8).scale(1.35,.42,1).translate(.11,.185,1.5+ct))}),[-1,1].forEach(ct=>{nt.push(rn(.04,.04,.03,.52,.31,1.5+ct*.1,12),rn(.04,.04,.03,.52,s-.03,1.5+ct*.12,12))}),n.add(we(nt,i.brass));let dt=new Ht,Mt=oe(.7,.16,1.5,.06,i.lacquer);Mt.position.y=1;let Ut=oe(.66,.12,1.44,.06,i.leather);Ut.position.y=1.12,dt.add(Mt,Ut);let Rt=[];for(let ct=-2;ct<=2;ct++)[-.15,.15].forEach(se=>Rt.push(ti(.022,se,1.178,ct*.27,8)));return dt.add(we(Rt,i.leatherSeam,!1,!1)),[[-.27,-.66],[.27,-.66],[-.27,.66],[.27,.66]].forEach(([ct,se])=>{let N=fe(.08,.92,.08,i.lacquer);Y(N,ct,.46,se),dt.add(N)}),Y(dt,-1.15,0,1.5),n.add(dt),n.position.set(1.2,0,-1.9),{group:n,keys:J,lidPivot:g}}function M0(i){let t=new Ht,e=.9,n=-4.18,s=.42,r=.9,o=s+r,a=oe(4.6,r,1.1,.05,i.walnut);Y(a,e,s+r/2,n),t.add(a);let l=oe(4.7,.06,1.16,.02,i.walnutLight);Y(l,e,o+.03,n),t.add(l);let c=i.cane.clone();c.map=i.cane.map.clone(),c.map.repeat.set(9,2.6),c.map.needsUpdate=!0,[-1.1,1.1].forEach(Bt=>{let Vt=oe(2.12,.78,.05,.02,i.walnutLight);Y(Vt,e+Bt,s+r/2,n+.555),t.add(Vt);let qt=Se(new gt(new _e(1.84,.52),c),!1,!0);Y(qt,e+Bt,s+r/2,n+.582),t.add(qt);let Zt=Gt(.04,.04,.03,i.brass,16);Zt.rotation.x=Math.PI/2,Y(Zt,e+Bt-Math.sign(Bt)*.99,s+r/2,n+.6),t.add(Zt)}),[[-2.05,-.38],[2.05,-.38],[-2.05,.38],[2.05,.38]].forEach(([Bt,Vt])=>{let qt=Gt(.045,.022,s,i.brass,12);Y(qt,e+Bt,s/2,n+Vt),qt.rotation.z=Math.sign(Bt)*.1,t.add(qt)});let h=new Ht;h.position.set(e,o+.06,n+.05);let d=oe(1.6,.18,1.12,.05,i.walnutLight);d.position.y=.09,h.add(d);let p=oe(1.56,.02,1.08,.01,i.black);p.position.y=.185,h.add(p);let u=Gt(.5,.5,.06,i.steel,64);u.position.set(-.18,.22,0),h.add(u);let m=new Ht;m.position.set(-.18,.256,0),h.add(m);let y=new Jt({map:$p(),roughness:.32,metalness:.1}),g=new Oe(.47,.47,.012,64),f=Se(new gt(g,[new Jt({color:"#0b0b0c",roughness:.4}),y,y])),v=new Jt({map:Gc(null),roughness:.6}),x=new gt(new Ks(.16,48),v);x.rotation.x=-Math.PI/2,x.position.y=.0075;let _=Gt(.012,.012,.06,i.chrome,8);_.position.y=.02,m.add(f,x,_),f.visible=!1,x.visible=!1;let b=new Ht;b.position.set(.48,.2,-.36),h.add(b);let w=Gt(.08,.09,.1,i.brass,24);w.position.y=.05,b.add(w);let D=new Ht;D.position.y=.14,b.add(D);let M=Gt(.014,.014,.86,i.chrome,10);M.rotation.x=Math.PI/2,M.position.set(0,0,.36),D.add(M);let S=fe(.08,.03,.12,i.black);S.position.set(-.02,-.02,.8),D.add(S);let E=Gt(.045,.045,.1,i.brass,16);E.rotation.x=Math.PI/2,E.position.set(0,0,-.12),D.add(E);let U=Gt(.015,.015,.12,i.chrome,8);U.position.set(.12,.06,.45),b.add(U),D.rotation.y=.05;let k=Gt(.05,.05,.04,i.brass,16);k.position.set(-.62,.21,.38),h.add(k);let B=new gt(new tn(.018,10,10),new sn({color:"#ff6b4a"}));B.position.set(-.5,.2,.42),h.add(B),t.add(h);let V=[];[-1.85,1.85].forEach(Bt=>{let Vt=new Ht;Vt.position.set(e+Bt,o+.06,n+.02);let qt=oe(.82,1.2,.78,.06,i.walnut);qt.position.y=.6,Vt.add(qt);let Zt=oe(.72,1.1,.04,.03,i.grille);Zt.position.set(0,.6,.39),Vt.add(Zt);let nt=new Ht;nt.position.set(0,.42,.42),Vt.add(nt);let dt=Gt(.27,.27,.03,i.cone,40);dt.rotation.x=Math.PI/2,nt.add(dt);let Mt=new gt(new tn(.08,20,12,0,Math.PI*2,0,Math.PI/2),i.brass);Mt.rotation.x=Math.PI/2,Mt.position.z=.015,nt.add(Mt);let Ut=new gt(new en(.27,.02,8,40),i.brass);nt.add(Ut);let Rt=Gt(.09,.09,.03,i.brass,24);Rt.rotation.x=Math.PI/2,Rt.position.set(0,.9,.42),Vt.add(Rt);let ct=fe(.16,.035,.01,i.brass);ct.position.set(0,.1,.415),Vt.add(ct),t.add(Vt),V.push(nt)});let W=new Ht;W.position.set(e-1.12,o+.06,n+.1),W.add(Y(oe(.5,.1,.56,.02,i.chrome),0,.05,0)),[-.13,.13].forEach(Bt=>W.add(Y(fe(.16,.18,.16,i.black),Bt,.19,-.16)));let J=Ls(i,"#ffd9b0","#ff8f45",2.4,.3,{transparent:!0,opacity:.92,roughness:.15});[-.15,0,.15].forEach(Bt=>{let Vt=Gt(.04,.04,.17,J,12);Vt.castShadow=!1,W.add(Y(Vt,Bt,.185,.1));let qt=new gt(new tn(.04,12,8,0,Math.PI*2,0,Math.PI/2),J);W.add(Y(qt,Bt,.27,.1))}),W.add(Y(Gt(.03,.03,.03,i.black,12),.17,.115,.22)),Us(i,W,0,.2,.14,.8,"#ff9a52",.45),t.add(W);let pt=new Ht;pt.position.set(e+1.12,o+.06,n+.1);let j=Se(new gt(new Oe(.05,.17,.44,4),i.walnutLight));j.rotation.y=Math.PI/4,j.position.y=.22;let bt=fe(.07,.3,.01,i.cream);bt.position.set(0,.22,.083),bt.rotation.x=-.19;let Tt=fe(.012,.32,.012,i.brass);Tt.position.set(.025,.25,.095),Tt.rotation.set(-.19,0,-.2);let It=fe(.045,.04,.02,i.brass);return It.position.set(.045,.33,.085),It.rotation.set(-.19,0,-.2),pt.add(j,bt,Tt,It),t.add(pt),{group:t,tt:h,spin:m,vinyl:f,label:x,labelMat:v,armSwing:D,speakers:V,led:B,platterWorld:()=>m.getWorldPosition(new R)}}function T0(i,t){let e=new Ht;e.position.set(-3.35,0,-3.75),e.rotation.y=.18;let n=1.95,s=1.85,r=.95,o=fe(n,.06,s,i.walnutDark);o.position.y=.03,e.add(o);let a=(u,m,y,g,f)=>{let v=oe(u,.34,m,.02,i.walnutLight);v.position.set(y,g,f),e.add(v)};[.24,.72].forEach(u=>{a(n,.06,0,u,s/2),a(n,.06,0,u,-s/2),a(.06,s,n/2,u,0),a(.06,s,-n/2,u,0)}),[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([u,m])=>{let y=fe(.1,r,.1,i.walnutDark);y.position.set(u*(n/2-.02),r/2,m*(s/2-.02)),e.add(y);let g=fe(.13,.05,.13,i.brass);g.position.set(u*(n/2-.02),r+.01,m*(s/2-.02)),e.add(g)});let l=[...t].reverse(),c=1.55,h=(s-.3)/Math.max(l.length-1,1),d=new Jt({color:"#d9d2c3",roughness:.8}),p=l.map((u,m)=>{let y=new Ht;y.position.set(0,.08,s/2-.15-m*h);let g=new Jt({map:qp(u),roughness:.62}),f=new Jt({map:Yp(u),roughness:.7}),v=Se(new gt(new _a(c,c,.035,2,.012),[d,d,d,d,g,f]));v.position.y=c/2,v.userData.paperId=u.id;let x=new Ht;return x.add(v),y.add(x),y.rotation.x=-.12,e.add(y),{paper:u,pivot:y,lift:x,sleeve:v,front:g,tilt:-.12,y:0,targetTilt:-.12,targetY:0,dim:0,targetDim:0}});return{group:e,records:p,size:{W:n,D:s,H:r,S:c}}}function w0(i){let t=new Ht;t.position.set(-2.4,0,2.3),t.scale.setScalar(1.2);let e=Gt(.4,.45,.07,i.black,40);e.position.y=.055,t.add(e);let n=Gt(.1,.17,.1,i.chrome,24);n.position.y=.13,t.add(n);let s=Gt(.026,.026,2.18,i.chrome,12);s.position.y=1.22,t.add(s);let r=Gt(.048,.048,.16,i.black,14);r.position.y=1.42,t.add(r);let o=new Ht;o.position.set(0,2.33,0),o.rotation.set(-.16,.78,0),t.add(o),o.add(Y(Gt(.035,.03,.1,i.chrome,12),0,.04,0)),o.add(Y(fe(.4,.035,.07,i.chrome),0,.1,0)),[-.2,.2].forEach(d=>{o.add(Y(fe(.035,.24,.07,i.chrome),d,.2,0));let p=Gt(.035,.035,.06,i.black,12);p.rotation.z=Math.PI/2,o.add(Y(p,d*1.12,.32,0))});let a=oe(.33,.46,.25,.115,i.chrome,5);Y(a,0,.36,0),o.add(a);let l=[];for(let d=-3;d<=3;d++)l.push(Qt(.018,.3-Math.abs(d)*.022,.256,d*.04,.37,0));l.push(Qt(.335,.022,.256,0,.2,0)),o.add(we(l,i.grille,!1,!1)),o.add(Y(fe(.336,.03,.258,i.chrome),0,.235,0));let c=new bi([new R(0,2.36,-.04),new R(.04,1.7,-.06),new R(.1,.4,-.1),new R(.5,.05,-.4),new R(1,.04,-.2),new R(1.4,.04,-.7)]),h=Se(new gt(new Oi(c,64,.018,6),i.rubber),!0,!1);return t.add(h),{group:t,grille:a}}function A0(i){let t=new Ht,e=-5.17,n=-1.25,s=oe(1.55,.09,3.1,.03,i.walnutLight);Y(s,e,1.5,n),t.add(s);let r=fe(1.36,.24,2.76,i.walnut);Y(r,e,1.335,n),t.add(r),[-.69,.69].forEach(B=>{let V=oe(.03,.17,1.26,.01,i.walnutLight);Y(V,e+.69,1.335,n+B),t.add(V);let W=Gt(.014,.014,.3,i.brass,8);W.rotation.x=Math.PI/2,Y(W,e+.725,1.335,n+B),t.add(W)}),[[-.6,-1.38],[.6,-1.38],[-.6,1.38],[.6,1.38]].forEach(([B,V])=>{let W=Gt(.05,.028,1.22,i.walnut,12);Y(W,e+B,.61,n+V),W.rotation.set(Math.sign(V)*.05,0,-Math.sign(B)*.05),t.add(W);let J=Gt(.031,.026,.14,i.brass,12);Y(J,e+B*1.05,.07,n+V*1.022),t.add(J)});let o=oe(.4,.03,.5,.015,i.steel);Y(o,e-.25,1.565,n),t.add(o);let a=fe(.05,.55,.08,i.steel);Y(a,e-.32,1.84,n),t.add(a);let l=oe(.08,1,1.7,.03,i.black);Y(l,e-.27,2.35,n),t.add(l);let c=ae(640,380),h=le(c),d=new gt(new _e(1.6,.9),new sn({map:h,toneMapped:!1}));d.rotation.y=Math.PI/2,Y(d,e-.225,2.36,n),t.add(d);let p=new Bn("#7fd3c0",1.2,3,2);Y(p,e+.4,2.3,n),t.add(p);let u=new Ht;u.position.set(e-.12,1.545,n-1.2),u.add(Y(oe(.26,.04,.4,.015,i.brass),0,.02,0)),u.add(Y(Gt(.018,.022,.4,i.brass,10),-.04,.22,0));let m=Ls(i,"#0f5a41","#1f8a5f",1,.08,{roughness:.2,side:ke}),y=new Oe(.13,.13,.56,20,1,!0,0,Math.PI).applyMatrix4(new Ae().makeBasis(new R(0,1,0),new R(0,0,1),new R(1,0,0))),g=Se(new gt(y,m),!0,!1);g.position.set(.02,.38,0),u.add(g),[-.29,.29].forEach(B=>{let V=Gt(.045,.045,.03,i.brass,16);V.rotation.x=Math.PI/2,u.add(Y(V,.02,.4,B))}),u.add(Y(fe(.05,.02,.6,i.brass),.02,.51,0)),Us(i,u,.05,.3,0,1.1,"#ffd08a",.32),t.add(u);let f=oe(.32,.04,1,.015,i.cream);Y(f,e+.25,1.57,n+.05),t.add(f);let v=oe(.18,.05,.11,.04,i.cream);Y(v,e+.28,1.57,n+.82),t.add(v);let x=Gt(.11,.1,.24,i.ceramic,24);Y(x,e+.42,1.67,n-.95),t.add(x);let _=new gt(new en(.06,.018,8,16),i.ceramic);_.rotation.y=Math.PI/2,Y(_,e+.42,1.68,n-.82),t.add(_);let b=Gt(.095,.095,.01,new Jt({color:"#3b2416",roughness:.2}),20);Y(b,e+.42,1.77,n-.95),t.add(b),["#2f4a44","#c19a56","#7b3229","#e7dcc4"].forEach((B,V)=>{let W=oe(.5-V*.03,.09,.36-V*.02,.01,new Jt({color:B,roughness:.8}));Y(W,e-.1,1.6+V*.09,n+1.18),W.rotation.y=(V%2?1:-1)*.12,t.add(W)});let D=new gt(new en(.2,.025,8,24,Math.PI),i.black);D.rotation.set(0,Math.PI/2,0),Y(D,e-.2,1.64,n-.5),t.add(D),[-.2,.2].forEach(B=>{let V=Gt(.09,.09,.07,i.leather,20);V.rotation.x=Math.PI/2,Y(V,e-.2,1.62,n-.5+B),t.add(V)});let M=new Ht;M.position.set(-3.98,0,-1.1),M.rotation.y=1.4;let S=oe(.94,.13,.88,.06,i.leather);S.position.y=1.02,M.add(S);let E=new Ht;E.position.set(0,1.12,.42),E.rotation.x=-.14,M.add(E),E.add(Y(oe(.9,1,.11,.05,i.leather),0,.52,0));let U=[];for(let B=0;B<6;B++)U.push(Qt(.88,.014,.118,0,.14+B*.15,0));E.add(we(U,i.leatherSeam,!1,!1)),[-.47,.47].forEach(B=>{M.add(Y(fe(.035,.035,.74,i.chrome),B,1.3,.02)),M.add(Y(fe(.035,.26,.035,i.chrome),B,1.17,-.3)),E.add(Y(fe(.03,1.02,.05,i.chrome),B*.98,.52,.06))});let k=Gt(.04,.04,.78,i.chrome,12);k.position.y=.56,M.add(k);for(let B=0;B<4;B++){let V=B/4*Math.PI*2+.4,W=fe(.52,.045,.06,i.chrome);W.position.set(Math.cos(V)*.26,.15,Math.sin(V)*.26),W.rotation.y=-V,M.add(W);let J=so(.055,i.black,10);J.position.set(Math.cos(V)*.52,.06,Math.sin(V)*.52),M.add(J)}return t.add(M),{group:t,screenCanvas:c,screenTex:h}}function R0(i,t,e){let n=new Ht,s=[];return t.forEach((r,o)=>{let a=new Ht;a.position.set(-5.9,3.86,-2.525+o*1.3),a.rotation.y=Math.PI/2;let l=oe(1.14,.92,.06,.012,i.brass);a.add(l);let c=new Jt({color:"#f6f4ee",roughness:.85}),h=new gt(new _e(1.06,.84),c);h.position.z=.035,a.add(h),e(r.image).then(d=>{h.material.map=Kp(d,r.short||r.venue),h.material.color.set("#ffffff"),h.material.needsUpdate=!0}).catch(()=>{}),h.userData.paperId=r.id,n.add(a),s.push({group:a,paper:r})}),{group:n,frames:s}}function C0(i){let t=new Ht,e=-2.95,n=.5,s=(e+n)/2,r=4.62,o=-5.68,a=[rn(.034,.034,n-e,o,r,s,12,[Math.PI/2,0,0])];[-2.2,-.25].forEach(d=>{a.push(rn(.014,.014,.3,o-.15,r,d,8,[0,0,Math.PI/2]),rn(.07,.07,.03,-5.965,r,d,16,[0,0,Math.PI/2]))}),t.add(we(a,i.brass,!0,!1));let l=fe(.03,.012,n-e-.12,Ls(i,"#fff1d6","#ffd79a",3,.1));Y(l,o,r-.038,s),l.castShadow=!1,t.add(l);let c=new sn({map:Xp(),color:"#ffc27c",transparent:!0,opacity:.36,depthWrite:!1,blending:pn}),h=new gt(new _e(n-e+.7,2),c);return h.rotation.y=Math.PI/2,Y(h,-5.953,r-1,s),t.add(h),i.fx.glows.push({mat:c,strength:.36}),t}function P0(i,t){let e=new Ht;e.position.set(4.7,3.5,-4.9);let n=2,s=1.41,r=new gt(new _e(n,s),new Jt({map:Zp(t),roughness:.95}));r.position.z=.04,r.receiveShadow=!0,e.add(r);let o=fe(n+.1,s+.1,.06,i.walnutDark);e.add(o);let a=(l,c,h,d)=>{let p=oe(l,c,.1,.02,i.walnutLight);p.position.set(h,d,.05),e.add(p)};return a(n+.2,.1,0,s/2+.05),a(n+.2,.1,0,-s/2-.05),a(.1,s+.2,-n/2-.05,0),a(.1,s+.2,n/2+.05,0),{group:e,cork:r}}function I0(i){let t=new Ht,e=i.marble.clone();e.userData.keep=!0;let n=oe(.44,.9,.56,.03,e);Y(n,-5.65,.45,1),t.add(n);let s=new zr(new R(-5.65,.88,1),new R(-5.7,4.9,1.08),new R(-4.6,6.1,.6),new R(-3.95,4.95,-.35)),r=Se(new gt(new Oi(s,80,.035,10),i.brass),!0,!1);t.add(r);let o=s.getPoint(1),a=new tn(.42,40,20,0,Math.PI*2,0,Math.PI/2.1),l=Se(new gt(a,new Jt({color:"#c8a05c",roughness:.3,metalness:.85,side:ke})),!0,!1);l.position.copy(o).add(new R(0,.05,0)),t.add(l);let c=new Jt({color:"#fff1d0",emissive:"#ffcf8a",emissiveIntensity:3}),h=new gt(new tn(.13,20,14),c);h.position.copy(o).add(new R(0,-.06,0)),t.add(h);let d=new Bn("#ffbf78",22,11,1.6);return d.position.copy(h.position).add(new R(0,-.25,0)),t.add(d),Us(i,t,o.x,o.y-.12,o.z,1.5,"#ffcf8f",.4),{group:t,bulbMat:c,light:d,hit:[n,r,l,h]}}function D0(i){let t=new Ht,e=5.52,n=-4.02,s=[rn(.028,.028,.98,-4.15,e,-4.51,10,[Math.PI/2,0,0]),rn(.11,.11,.04,-4.15,e,-4.975,20,[Math.PI/2,0,0]),rn(.028,.028,1.75,-4.15,e,n,10,[0,0,Math.PI/2]),ti(.045,-5.025,e,n),ti(.045,-3.275,e,n)],r=[],o=Ls(i,"#fff5e4","#ffd7a0",2.6,.22,{roughness:.35});[[-4.85,4.08,.3],[-4.15,4.66,.23],[-3.45,3.78,.27]].forEach(([l,c,h])=>{r.push(rn(.008,.008,e-(c+h),l,(e+c+h)/2,n,6)),s.push(rn(.05,.085,.1,l,c+h+.02,n,16));let d=new gt(new tn(h,32,22),o);Y(d,l,c,n),t.add(d),Us(i,t,l,c,n,h*6.5,"#ffcf8f",.5)}),t.add(we(s,i.brass,!0,!1),we(r,i.black,!1,!1));let a=new Bn("#ffc78c",12,8,1.7);return a.position.set(-4.15,3.9,-3.6),t.add(a),{group:t,light:a}}function L0(i){let t=new Ht,e=(m,y,g,f)=>{for(let x=0;x<y;x++){let _=x/y*Math.PI*2+.3,b=fe(g,.035,.085,i.black);b.position.set(Math.cos(_)*g/2,f,Math.sin(_)*g/2),b.rotation.y=-_,m.add(b);let w=Gt(.04,.04,.05,i.chrome,10);w.position.set(Math.cos(_)*g,f-.06,Math.sin(_)*g),m.add(w)}let v=Gt(.055,.055,.34,i.black,12);v.position.y=f+.17,m.add(v)},n=new Ht;e(n,5,.6,.1);let s=new Ht;s.position.set(0,.56,.08),s.rotation.x=-.2,n.add(s),s.add(Y(Ea(1.46,1.3,.07,.26,i.walnutLight),0,0,0)),s.add(Y(Ea(1.3,1.14,.2,.24,i.leatherDark,.06),0,.14,.02));let r=new Ht;r.position.set(0,.58,-.58),r.rotation.x=-.44,n.add(r),r.add(Y(io(1.46,.72,.07,.22,i.walnutLight),0,.42,0)),r.add(Y(io(1.3,.62,.19,.2,i.leatherDark,.06),0,.42,.13)),r.add(Y(io(1.32,.48,.07,.2,i.walnutLight),0,1.06,-.03)),r.add(Y(io(1.18,.4,.18,.18,i.leatherDark,.06),0,1.06,.1)),r.add(Y(fe(.07,.56,.035,i.black),-.36,.76,-.06),Y(fe(.07,.56,.035,i.black),.36,.76,-.06)),[-1,1].forEach(m=>{let y=io(.94,.3,.07,.13,i.walnutLight);y.rotation.set(0,Math.PI/2,0),y.position.set(m*.77,.8,-.02);let g=new Ht;g.rotation.x=-.16,g.add(y),n.add(g);let f=oe(.2,.1,.84,.05,i.leatherDark);f.position.set(m*.76,.98,-.02),g.add(f)}),Y(n,4.4,0,3.6),n.rotation.y=-2.5,t.add(n);let o=new Ht;e(o,4,.46,.1);let a=new Ht;a.position.y=.56,a.rotation.x=.08,o.add(a),a.add(Y(Ea(1.12,.94,.07,.22,i.walnutLight),0,0,0)),a.add(Y(Ea(1,.82,.2,.2,i.leatherDark,.06),0,.14,0)),Y(o,3.42,0,2.3),o.rotation.y=-2.5,t.add(o);let l=new Ht;l.position.set(5.42,0,2.72);let c=i.marble.clone();c.map=i.marble.map.clone(),c.map.repeat.set(.5,.5),c.map.needsUpdate=!0;let h=Gt(.46,.46,.05,c,48);h.position.y=1.02,l.add(h),l.add(Y(Gt(.035,.035,.96,i.brass,12),0,.52,0),Y(Gt(.3,.32,.04,i.brass,40),0,.02,0)),l.add(Y(Gt(.1,.12,.03,i.brass,24),.1,1.06,-.08),Y(Gt(.018,.018,.3,i.brass,10),.1,1.2,-.08));let d=Ls(i,"#fff0d8","#ffc98a",2.2,.18,{roughness:.4,side:ke}),p=Se(new gt(new tn(.25,32,16,0,Math.PI*2,0,Math.PI/2),d),!0,!1);p.position.set(.1,1.3,-.08),l.add(p),Us(i,l,.1,1.36,-.08,1.7,"#ffc98a",.45);let u=new Bn("#ffc27a",7,5.5,1.8);return u.position.set(.1,1.5,-.08),l.add(u),l.add(Y(Gt(.12,.09,.016,i.ceramic,24),-.16,1.055,.12),Y(Gt(.07,.052,.085,i.ceramic,20),-.16,1.105,.12)),l.add(Y(Gt(.06,.06,.006,new Jt({color:"#3b2416",roughness:.2}),16),-.16,1.146,.12)),t.add(l),{group:t,light:u}}function U0(i){let t=new Ht,e=4.7,n=-4.62,s=2.3,r=.62,o=.22,a=1.68,l=o,c=o+a,h=(l+c)/2;t.add(we([Qt(s,.06,r,e,l+.03,n),Qt(s+.06,.06,r+.04,e,c-.03,n),Qt(s-.08,.05,r-.04,e,h,n),Qt(.06,a,r,e-s/2+.03,h,n),Qt(.06,a,r,e+s/2-.03,h,n)],i.walnutLight)),t.add(we([Qt(s-.06,a-.06,.03,e,h,n-r/2+.03)],i.walnutDark,!1,!0));let d=[];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([E,U])=>d.push(rn(.04,.022,o,e+E*(s/2-.14),o/2,n+U*(r/2-.1),10))),t.add(we(d,i.brass));let p=["#7b3229","#c19a56","#2f4a44","#1d2a3f","#e7dcc4","#3a3b3d","#b98068"],u=p.map(()=>[]),m=ge(77),y=(E,U,k,B)=>{let V=E;for(;V<U-.07;){let W=.06+m()*.085,J=B*(.72+m()*.28),pt=.4+m()*.08;u[Math.floor(m()*p.length)].push(Qt(W,J,pt,V+W/2,k+J/2,n+.02)),V+=W+.008}},g=(E,U,k)=>{for(let B=0;B<k;B++)u[Math.floor(m()*p.length)].push(Qt(.5-m()*.08,.075,.38,E,U+.04+B*.078,n+.02))},f=l+.06,v=h+.025,x=(a-.17)/2-.06;y(e-1.06,e+.4,f,x),g(e+.76,f,4),y(e-1.06,e-.2,v,x),y(e+.42,e+1.06,v,x),u.forEach((E,U)=>{E.length&&t.add(we(E,new Jt({color:p[U],roughness:.85})))}),t.add(Y(so(.15,i.brass,24),e+.1,v+.23,n+.02),Y(Gt(.07,.09,.08,i.walnutDark,16),e+.1,v+.04,n+.02));let _=new Ht;_.position.set(e-.45,c,n+.02),_.add(Y(oe(.98,.5,.42,.09,i.walnut),0,.25,0)),_.add(Y(oe(.5,.32,.03,.03,i.cream),-.17,.26,.2));let b=[];for(let E=0;E<6;E++)b.push(Qt(.44,.014,.012,-.17,.15+E*.045,.222));_.add(we(b,i.walnutLight,!1,!1));let w=Ls(i,"#f3e2b6","#ffcb7a",1.2,.1),D=Gt(.12,.12,.02,w,28);D.rotation.x=Math.PI/2,_.add(Y(D,.26,.31,.205)),_.add(new gt(new en(.125,.014,8,28),i.brass).translateX(.26).translateY(.31).translateZ(.212)),[.17,.35].forEach(E=>{let U=Gt(.03,.03,.03,i.brass,14);U.rotation.x=Math.PI/2,_.add(Y(U,E,.11,.215))}),t.add(_);let M=Gt(.14,.11,.2,i.ceramic,24);Y(M,e+.72,c+.1,n+.02),t.add(M);let S=O0(i,9,12,.34,.02,.36);return Y(S,e+.72,c+.18,n+.02),t.add(S),t}function N0(i){let t=new Ht,{x:e,d:n}=ai,s=-5+n,r=i.stone,o=new Jt({color:"#141312",roughness:1});t.add(we([Qt(.46,2.2,.3,e-1.14,1.1,s+.15),Qt(.46,2.2,.3,e+1.14,1.1,s+.15),Qt(2.74,.52,.3,e,1.94,s+.15),Qt(2.9,.07,.36,e,2.2,s+.18)],r)),t.add(Y(oe(3.26,.11,.56,.03,r),e,2.3,s+.26));let a=[];[-1.14,1.14].forEach(z=>Ds(a,e+z-.15,e+z+.15,.3,1.6,s+.305,.035,.02)),Ds(a,e-.9,e+.9,1.8,2.08,s+.305,.035,.02),t.add(we(a,i.trim,!1,!0)),t.add(Y(fe(1.84,1.7,.02,o),e,.85,s+.012));let l=i.marble.clone();l.color=new te("#5d5a57"),t.add(Y(oe(3,.07,1,.02,l),e,.035,s+.5));let c=new Jt({map:r0(),roughness:.95,side:ke}),h=new gt(new _e(1.56,1.66),c);Y(h,e,.83,s+.03),t.add(h),[-1,1].forEach(z=>{let tt=e+z*.78,st=s+.03,mt=e+z*.91,Ft=s+.3,kt=new gt(new _e(Math.hypot(mt-tt,Ft-st),1.66),c);kt.position.set((tt+mt)/2,.83,(st+Ft)/2),kt.rotation.y=Math.atan2(-(Ft-st),mt-tt),t.add(kt)});let d=new gt(new _e(1.82,.3),new Jt({color:"#0d0b0a",roughness:1,side:ke}));d.rotation.x=Math.PI/2,Y(d,e,1.665,s+.16),t.add(d);let p=[Qt(1.2,.03,.03,e,.16,s+.34),Qt(1.2,.03,.03,e,.16,s+.08)];for(let z=-3;z<=3;z++)p.push(Qt(.03,.03,.3,e+z*.18,.16,s+.21),Qt(.03,.12,.03,e+z*.18,.2,s+.35));[-.56,.56].forEach(z=>p.push(Qt(.04,.16,.04,e+z,.08,s+.34),Qt(.04,.16,.04,e+z,.08,s+.08))),t.add(we(p,i.black));let u=o0(),m=new Jt({map:u,emissiveMap:u,emissive:"#ff6a1c",emissiveIntensity:2.4,roughness:1});m.userData.keep=!0;let y=new gt(new _e(1.05,.3),m);y.rotation.x=-Math.PI/2,Y(y,e,.185,s+.21),t.add(y);let g=new gt(new _e(1.5,.26),new Jt({color:"#4a4540",roughness:1}));g.rotation.x=-Math.PI/2,Y(g,e,.075,s+.17),t.add(g);let f=new Jt({map:a0(),roughness:1}),v=new Jt({map:u,emissiveMap:u,emissive:"#ff5a14",emissiveIntensity:.9,roughness:1,color:"#6a3a22"});v.userData.keep=!0,[[-.18,.27,.2,.12,.1],[.22,.27,.22,-.2,.11],[.02,.45,.17,.5,.09]].forEach(([z,tt,st,mt,Ft])=>{let kt=new gt(new Oe(Ft,Ft*1.08,.98,12,1),[f,v,v]);kt.castShadow=!0,kt.rotation.set(0,mt,Math.PI/2),Y(kt,e+z,tt,s+st),t.add(kt)});let x=Gp(),_=[[-.4,.5,.36],[-.22,.86,.44],[-.06,1.05,.46],[.1,.98,.44],[.28,.78,.4],[.42,.52,.34],[-.12,.62,.3],[.2,.6,.3],[0,1.22,.26]].map(([z,tt,st],mt)=>{let Ft=new _i({map:x,transparent:!0,depthWrite:!1,blending:pn,opacity:.9,color:mt>5?"#ffd9a0":"#ffffff"}),kt=new Fi(Ft);return kt.center.set(.5,.04),kt.position.set(e+z,.28,s+.16+mt%3*.05),t.add(kt),{sprite:kt,h:tt,w:st,phase:mt*1.7}}),b=36,w=new Float32Array(b*3),D=[];for(let z=0;z<b;z++)D.push({age:Math.random()*2,life:1+Math.random()*1.4,x:0,y:0,z:0,vx:0,vy:0});let M=new Re;M.setAttribute("position",new Le(w,3));let S=new Hi({color:"#ffb35a",size:.05,map:i.fx.glowMap,transparent:!0,opacity:.95,depthWrite:!1,blending:pn}),E=new vi(M,S);E.frustumCulled=!1,t.add(E);function U(z){D.forEach((tt,st)=>{tt.age+=z,tt.age>tt.life&&(tt.age=0,tt.life=.9+Math.random()*1.5,tt.x=e+(Math.random()-.5)*.7,tt.y=.45,tt.z=s+.15+Math.random()*.15,tt.vx=(Math.random()-.5)*.12,tt.vy=.35+Math.random()*.5),tt.x+=(tt.vx+Math.sin(tt.age*7+st)*.05)*z,tt.y+=tt.vy*z;let mt=tt.age/tt.life;w[st*3]=tt.x,w[st*3+1]=mt>.97||tt.y>1.6?-10:tt.y,w[st*3+2]=tt.z}),M.attributes.position.needsUpdate=!0}let k=new Bn("#ff9a4a",12,8,1.7);k.position.set(e,.9,s+.75),t.add(k);let B=new _i({map:i.fx.glowMap,color:"#ff8a3a",transparent:!0,opacity:.5,depthWrite:!1,blending:pn}),V=new Fi(B);V.scale.setScalar(3.2),V.position.set(e,.7,s+.4),t.add(V),[-.5,.5].forEach(z=>{t.add(Y(Gt(.022,.03,.34,i.brass,12),e+z,.24,s+.45)),t.add(Y(so(.05,i.brass,16),e+z,.45,s+.45)),t.add(Y(Gt(.05,.06,.05,i.brass,16),e+z,.095,s+.45)),t.add(Y(fe(.03,.03,.3,i.black),e+z,.16,s+.3))});let W=[],J=s+.86,pt=1.18;W.push(rn(.016,.016,pt*2,e,.17,J,10,[0,0,Math.PI/2]),rn(.01,.01,pt*2,e,.06,J,8,[0,0,Math.PI/2])),[-1,1].forEach(z=>{W.push(rn(.016,.016,J-s-.32,e+z*pt,.17,(J+s+.32)/2,10,[Math.PI/2,0,0])),W.push(ti(.03,e+z*pt,.18,J),ti(.026,e+z*pt,.18,s+.32))});for(let z=-5;z<=5;z++)W.push(rn(.007,.007,.11,e+z*(pt/5.5),.115,J,6));t.add(we(W,i.brass,!0,!1));let j=new Ht;j.position.set(e+1.36,.07,s+.55),j.add(Y(Gt(.11,.12,.025,i.black,20),0,.012,0),Y(Gt(.012,.012,.78,i.black,8),0,.4,0),Y(so(.03,i.brass,12),0,.81,0)),j.add(Y(new gt(new en(.06,.008,6,16),i.black).rotateX(Math.PI/2),0,.72,0)),[0,1,2,3].forEach(z=>{let tt=z/4*Math.PI*2+.4,st=Math.cos(tt)*.06,mt=Math.sin(tt)*.06;j.add(Y(Gt(.007,.007,.6,i.black,6),st,.42,mt),Y(so(.018,i.brass,10),st,.74,mt)),z===0&&j.add(Y(Gt(.03,.022,.12,new Jt({color:"#2a2622",roughness:1}),10),st,.1,mt)),z===1&&j.add(Y(fe(.09,.1,.012,i.black),st,.1,mt)),z===2&&j.add(Y(fe(.012,.09,.012,i.black),st+.012,.13,mt))}),t.add(j);let bt=new Ht;bt.position.set(e-1.34,.07,s+.56);let Tt=new Jt({map:zu(),color:"#b98d58",roughness:.9,side:ke});bt.add(Y(new gt(new Oe(.2,.17,.28,24,1,!0),Tt),0,.14,0)),bt.add(Y(Gt(.17,.17,.01,Tt,24),0,.01,0)),bt.add(Y(new gt(new en(.2,.012,6,28),i.brass).rotateX(Math.PI/2),0,.28,0)),[[-.06,.06,.3],[.06,-.02,-.4],[0,0,.1],[-.05,-.07,1.2]].forEach(([z,tt,st],mt)=>{let Ft=new gt(new Oe(.045,.05,.46,10),[f,new Jt({color:"#c49a6c",roughness:.9}),new Jt({color:"#c49a6c",roughness:.9})]);Ft.castShadow=!0,Ft.rotation.set(.25*(mt%2?1:-1),st,.15),Y(Ft,z,.3+mt*.025,tt),bt.add(Ft)}),t.add(bt);let It=new Ht;It.position.set(e,4.02,s+.03),It.add(Se(new gt(new en(.84,.045,12,64),i.brass),!0,!1));let Bt=Gt(.82,.82,.02,new Jt({color:"#b9c6c2",roughness:.06,metalness:1}),64);Bt.rotation.x=Math.PI/2,Bt.castShadow=!1,It.add(Bt),t.add(It);let Vt=new Jt({color:"#f3ead6",roughness:.6}),qt=new _i({map:x,transparent:!0,depthWrite:!1,blending:pn}),Zt=[];[[-1.3,.5],[-1.08,.36],[1.12,.36],[1.34,.5]].forEach(([z,tt])=>{let st=new Ht;st.position.set(e+z,2.355,s+.26),st.add(Y(Gt(.085,.1,.03,i.brass,20),0,.015,0),Y(Gt(.02,.03,tt,i.brass,12),0,.03+tt/2,0),Y(Gt(.06,.03,.04,i.brass,16),0,.05+tt,0)),st.add(Y(Gt(.03,.03,.3,Vt,12),0,.22+tt,0));let mt=new Fi(qt);mt.center.set(.5,.05),mt.scale.set(.09,.17,1),mt.position.set(0,.37+tt,0),st.add(mt),Zt.push(mt),Us(i,st,0,.45+tt,0,.7,"#ffc27a",.3),t.add(st)});let nt=new gt(new _e(5,3.75),(()=>{let z=Vp();return new Jt({map:z,bumpMap:z,bumpScale:2,roughness:1})})());nt.rotation.x=-Math.PI/2,Y(nt,e,.032,-.6),nt.receiveShadow=!0;let dt=fe(5,.03,3.75,new Jt({color:"#d9d0bd",roughness:1}));Y(dt,e,.016,-.6),dt.castShadow=!1,t.add(dt,nt);let Mt=new Ht;Mt.position.set(e,0,-.95),Mt.add(Y(Gt(.86,.86,.06,i.walnutLight,56),0,.72,0),Y(Gt(.8,.74,.04,i.walnut,56),0,.67,0));for(let z=0;z<3;z++){let tt=z/3*Math.PI*2+.5,st=Gt(.045,.026,.68,i.walnut,10);st.position.set(Math.cos(tt)*.5,.34,Math.sin(tt)*.5),st.rotation.set(Math.sin(tt)*.16,0,-Math.cos(tt)*.16),Mt.add(st)}Mt.add(Y(Gt(.34,.34,.02,i.brass,40),-.22,.762,.12)),Mt.add(new gt(new en(.34,.014,8,40),i.brass).rotateX(Math.PI/2).translateZ(-.778).translateX(-.22).translateY(.12));let Ut=new Jt({color:"#4a2a1a",roughness:.3});[[-.34,.2],[-.1,.02]].forEach(([z,tt])=>{Mt.add(Y(Gt(.085,.07,.15,i.ceramic,20),z,.85,tt),Y(Gt(.074,.074,.006,Ut,16),z,.922,tt));let st=new gt(new en(.042,.013,8,14),i.ceramic);st.rotation.y=.6,Mt.add(Y(st,z+.09,.85,tt+.04))}),["#2f4a44","#c19a56","#7b3229"].forEach((z,tt)=>{let st=oe(.5-tt*.04,.07,.36-tt*.02,.01,new Jt({color:z,roughness:.85}));Y(st,.34,.785+tt*.07,-.18),st.rotation.y=.5+(tt%2?.14:-.1),Mt.add(st)}),t.add(Mt);let Rt=new Ht;Rt.position.set(e,0,1.85);let ct=h0().clone();ct.needsUpdate=!0,ct.repeat.set(5,2);let se=new Jt({color:"#f1ebdf",map:ct,bumpMap:ct,bumpScale:2.2,roughness:1});Rt.add(Y(oe(3.5,.14,1.46,.04,i.walnutLight),0,.55,0));let N=[];[-1.55,0,1.55].forEach(z=>[-.58,.58].forEach(tt=>N.push(rn(.05,.03,.5,z,.25,tt,10)))),Rt.add(we(N,i.walnut)),Rt.add(Y(oe(3.4,.3,1.38,.11,se),0,.76,0)),[-1.42,1.42].forEach(z=>{let tt=Gt(.2,.2,1.3,i.leather,24);tt.rotation.x=Math.PI/2,Rt.add(Y(tt,z,1.08,0))});let ht=(z,tt,st,mt)=>{let Ft=oe(.74,.74,.22,.1,new Sn({color:z,roughness:.85,sheen:1,sheenRoughness:.4,sheenColor:new te("#f0e2c0")}),4);return Ft.rotation.set(-.5,mt,0),Y(Ft,tt,1.18,st)};Rt.add(ht("#2f4a44",-.95,-.3,.5),ht("#b98a3e",-.62,-.05,.25));let et=oe(.9,.1,1.2,.04,new Jt({color:"#b08a5a",roughness:1}));return Y(et,.85,.95,.05),et.rotation.y=.12,Rt.add(et),t.add(Rt),{group:t,light:k,flames:_,candles:Zt,glowMat:B,update:z=>U(z),throwRug:et,emberMat:m}}function F0(i){let t=new Ht;t.position.set(-5.05,0,1.65),t.rotation.y=Math.PI/2;let e=ae(768,576),n=e.getContext("2d");n.fillStyle="#203d35",n.fillRect(0,0,768,576);let s=ge(3244);for(let b=0;b<4500;b++)n.fillStyle=`rgba(235,237,210,${s()*.055})`,n.fillRect(s()*768,s()*576,1+s()*4,1);n.fillStyle="#eee7ce",n.font='500 67px "Source Serif 4", Georgia, serif',n.fillText("Teaching",52,90),n.strokeStyle="#bdc5aa",n.lineWidth=2,n.beginPath(),n.moveTo(52,113),n.lineTo(712,113),n.stroke(),n.font="500 27px Inter, sans-serif",n.fillText("CS3244",54,168),n.font="400 23px Inter, sans-serif",n.fillText("Machine learning",54,205),n.font="500 27px Inter, sans-serif",n.fillText("CS4347 / CS5647",54,420),n.font="400 23px Inter, sans-serif",n.fillText("Sound & music computing",54,457);let r=[[80,[264,328]],[190,[242,296,350]],[300,[264,328]]];n.strokeStyle="rgba(219,227,203,.56)",n.lineWidth=2;for(let b=0;b<r.length-1;b++)for(let w of r[b][1])for(let D of r[b+1][1])n.beginPath(),n.moveTo(r[b][0],w),n.lineTo(r[b+1][0],D),n.stroke();n.strokeStyle="#dce4ce",n.fillStyle="#203d35",n.lineWidth=3;for(let[b,w]of r)for(let D of w)n.beginPath(),n.arc(b,D,12,0,Math.PI*2),n.fill(),n.stroke();n.strokeStyle="#ddc17f",n.lineWidth=3,n.beginPath();for(let b=390;b<=700;b+=2){let w=296+Math.sin((b-390)*.052)*40*Math.sin((b-390)/310*Math.PI);b===390?n.moveTo(b,w):n.lineTo(b,w)}n.stroke(),n.strokeStyle="rgba(220,228,206,.4)",n.lineWidth=1,n.beginPath(),n.moveTo(385,296),n.lineTo(706,296),n.stroke(),n.fillStyle="#becab5",n.font="400 18px Inter, sans-serif",n.fillText("share \xB7 explore \xB7 learn",54,526);let o=oe(1.88,1.48,.09,.035,i.walnutDark);Y(o,0,2.13,0),t.add(o);let a=new gt(new _e(1.71,1.3),new Jt({map:le(e),roughness:.96}));Y(a,0,2.13,.051),a.receiveShadow=!0,t.add(a);let l=[];Ds(l,-.94,.94,1.39,2.87,.075,.065,.06),t.add(we(l,i.walnutLight));let c=(b,w,D,M)=>{let S=new R(...b),E=new R(...w),U=E.clone().sub(S),k=Gt(D,D*1.05,U.length(),M,12);return k.position.copy(S.add(E).multiplyScalar(.5)),k.quaternion.setFromUnitVectors(new R(0,1,0),U.normalize()),k};t.add(c([-.8,.055,.14],[-.52,2.68,-.07],.037,i.walnutLight)),t.add(c([.8,.055,.14],[.52,2.68,-.07],.037,i.walnutLight)),t.add(c([0,.055,-.78],[0,2.55,-.1],.034,i.walnut)),t.add(Y(fe(1.48,.07,.09,i.walnutLight),0,.54,.08)),t.add(Y(oe(1.96,.055,.24,.015,i.walnutLight),0,1.365,.105)),[-.7,.7].forEach(b=>{t.add(Y(so(.032,i.brass,12),b,1.47,.098))});let h=Gt(.018,.018,.25,i.ivory,12);h.rotation.z=Math.PI/2,Y(h,-.42,1.415,.13),t.add(h);let d=oe(.24,.07,.105,.014,i.walnutDark);Y(d,.51,1.425,.13),t.add(d);let p=new Ht;p.position.set(0,0,4.18),p.rotation.y=-.14,p.add(Y(oe(1.65,.08,1.02,.055,i.walnutLight),0,1.15,0)),p.add(Y(fe(1.42,.19,.8,i.walnut),0,1.025,0));for(let b of[-.66,.66])for(let w of[-.36,.36])p.add(c([b*1.08,.055,w*1.08],[b,1.1,w],.037,i.walnutDark)),p.add(Y(Gt(.04,.038,.12,i.brass,12),b*1.08,.07,w*1.08));let u=oe(1.34,.13,.025,.01,i.walnutLight);Y(u,0,1.025,.415),p.add(u);let m=Gt(.014,.014,.28,i.brass,12);m.rotation.z=Math.PI/2,Y(m,0,1.025,.45),p.add(m);let y=new Ht;Y(y,-.14,1.21,.02),y.rotation.y=-.11,y.add(Y(Ea(1.08,.72,.045,.03,i.leatherDark),0,0,0));let g=ae(1024,640),f=g.getContext("2d");f.fillStyle="#eee7d6",f.fillRect(0,0,1024,640),f.fillStyle="#253f35",f.font='600 57px "Source Serif 4", Georgia, serif',f.fillText("Peer review",45,80),f.font="500 30px Inter, sans-serif",f.fillText("Research community",45,130),f.fillStyle="#a48b55",f.fillRect(45,160,410,3),f.fillStyle="#71766b";for(let b=0;b<14;b++)f.fillRect(45,200+b*25,370-b%4*29,5);f.fillStyle="#253f35",f.font='600 52px "Source Serif 4", Georgia, serif',f.fillText("Service",558,80),f.font="500 32px Inter, sans-serif",f.fillText("ACL ARR",558,143),f.fillStyle="#a48b55",f.fillRect(558,173,410,3),f.strokeStyle="#68776a",f.lineWidth=3;for(let b=0;b<4;b++){let w=235+b*76;f.strokeRect(558,w-14,20,20),f.beginPath(),f.moveTo(562,w-5),f.lineTo(569,w+1),f.lineTo(580,w-18),f.stroke(),f.fillStyle="#71766b",f.fillRect(598,w-13,330-b%2*38,5),f.fillRect(598,w+9,278,4)}let v=new gt(new _e(.99,.64),new Jt({map:le(g),roughness:.94}));v.rotation.x=-Math.PI/2,Y(v,0,.027,0),v.receiveShadow=!0,y.add(v),y.add(Y(fe(.014,.008,.66,i.walnutDark),0,.03,0)),p.add(y);let x=new Ht;Y(x,.58,1.2,-.21),x.add(Y(fe(.32,.022,.42,i.brass),0,0,0)),x.add(Y(fe(.022,.075,.42,i.brass),-.15,.035,0),Y(fe(.022,.075,.42,i.brass),.15,.035,0)),x.add(Y(fe(.32,.075,.022,i.brass),0,.035,-.2));for(let b=0;b<3;b++){let w=fe(.26,.008,.34,i.paper);Y(w,b%2*.007,.02+b*.009,.005),w.rotation.y=(b-1)*.04,x.add(w)}p.add(x);let _=new Ht;return _.rotation.z=Math.PI/2,_.rotation.y=.33,_.add(Gt(.016,.016,.4,i.ebony,14),Y(Gt(.018,.018,.055,i.brass,14),0,.12,0)),_.add(Y(Gt(.016,.002,.065,i.brass,14),0,-.23,0)),Y(_,.37,1.21,.34),p.add(_),{teaching:t,service:p,hotspots:{teaching:[-5.05,2.98,1.65],service:[0,1.55,4.18]}}}function H0(i){let t=new Ht;t.position.set(-5.955,4.2,3),t.rotation.y=Math.PI/2;let e=[],n=[],s=[];for(let h=0;h<12;h++){let d=h/12*Math.PI*2,p=Math.sin(d),u=Math.cos(d);e.push(new Oe(.011,.011,.52,6).rotateZ(-d).translate(p*.45,u*.45,.06)),(h%3?n:s).push(ti(.075,p*.75,u*.75,.06))}e.push(rn(.2,.2,.07,0,0,.05,32,[Math.PI/2,0,0])),t.add(we(e,i.brass),we(n,i.walnutLight),we(s,i.brass));let r=Gt(.155,.155,.08,i.walnutDark,32);r.rotation.x=Math.PI/2,r.position.z=.052,t.add(r);let o=(h,d)=>{let p=new Ht;p.position.z=.1;let u=fe(h,d,.012,i.black);return u.position.y=d/2-.04,u.castShadow=!1,p.add(u),t.add(p),p},a=o(.05,.36),l=o(.032,.56),c=Gt(.03,.03,.03,i.brass,14);return c.rotation.x=Math.PI/2,c.position.z=.11,t.add(c),{group:t,hour:a,minute:l}}function O0(i,t,e,n,s,r=1){let o=new Ht,a=ge(e),l=[i.leaf,i.leafDark,i.leafLight];for(let c=0;c<t;c++){let h=a()*Math.PI*2,d=.35+a()*.7,p=(.55+a()*.45)*r,u=Se(new gt(new ta(.5,1),l[c%3]),!0,!1);u.scale.set(.42*p,.09,p);let m=new Ht;m.rotation.set(0,h,0);let y=n*(.25+a()*.75),g=s+a()*.25*Math.min(1,r+.3),f=new Ht;f.rotation.x=-d,f.position.set(0,y,g),u.position.z=p*.5,f.add(u),m.add(f);let v=new R(0,0,0),x=new R(0,y,g),_=new gt(new Oe(.018*Math.min(1,r+.2),.026*Math.min(1,r+.2),v.distanceTo(x),5),i.leafDark);_.position.copy(v).lerp(x,.5),_.quaternion.setFromUnitVectors(new R(0,1,0),x.clone().sub(v).normalize()),m.add(_),o.add(m)}return o}function B0(i){let t=new Ht,e=11.55,n=-3.9,s=.48,r=.86,o=[[0,0],[s*.78,0],[s*.86,.04],[s,r*.86],[s*1.04,r],[s*.92,r],[0,r]].map(([l,c])=>new xt(l,c));t.add(Y(Se(new gt(new Si(o,40),i.ceramic)),e,0,n)),t.add(Y(Gt(s*.9,s*.9,.03,i.soil,24),e,r-.05,n));let a=O0(i,26,41,3,.06,1.5);return Y(a,e,r-.08,n),t.add(a),t}function v0({len:i,wid:t,shape:e=()=>1,segs:n=16,fold:s=.2,bend:r=.1,twist:o=0}){let a=[],l=[],c=[];for(let d=0;d<=n;d++){let p=d/n,u=t*e(p),m=p*i,y=r*i*p*p,g=o*p,f=Math.cos(g),v=Math.sin(g);if([[-u/2,0],[0,s*u],[u/2,0]].forEach(([x,_],b)=>{a.push(x*f-_*v,m,x*v+_*f+y),l.push(b/2,p)}),d<n){let x=d*3;c.push(x,x+3,x+1,x+1,x+3,x+4,x+1,x+4,x+2,x+2,x+4,x+5)}}let h=new Re;return h.setAttribute("position",new ue(a,3)),h.setAttribute("uv",new ue(l,2)),h.setIndex(c),h.computeVertexNormals(),h}function k0(i){let t=new Ht,e=-5.15,n=3.95,s=.42,r=.72,o=.52,a=[[0,0],[o*.82,0],[o*.95,.05],[o,r],[o*.9,r],[o*.88,r-.06],[0,r-.06]].map(([f,v])=>new xt(f,v)),l=Se(new gt(new Si(a,48),i.ceramic));Y(l,e,s,n),t.add(l),t.add(Y(Gt(o*.87,o*.87,.03,i.soil,24),e,s+r-.08,n));let c=[Qt(o*2.1,.05,.07,e,s-.03,n),Qt(.07,.05,o*2.1,e,s-.03,n)];[[1,0],[-1,0],[0,1],[0,-1]].forEach(([f,v])=>c.push(rn(.035,.024,s+.3,e+f*o*1.02,(s+.3)/2,n+v*o*1.02,10))),t.add(we(c,i.walnutLight));{let f=ge(5),v=s+r-.07,x=new Jt({color:"#4d6e3f",roughness:.6}),_=new Jt({map:g0(),alphaTest:.4,side:ke,roughness:.5}),b=[];for(let D=0;D<11;D++){let M=D/11*Math.PI*2+f()*.4,S=.18+f()*.35,E=.9+f()*.8,U=new R(Math.cos(M)*.08,0,Math.sin(M)*.08),k=new R(Math.cos(M)*S,E,Math.sin(M)*S),B=new Ts(U,new R(Math.cos(M)*S*.3,E*.6,Math.sin(M)*S*.3),k);b.push(new Oi(B,10,.016,6));let V=new gt(v0({len:.75+f()*.3,wid:.34,segs:12,fold:.12,bend:.22,twist:(f()-.5)*.6}),_);V.castShadow=!0,V.rotation.order="YXZ",V.rotation.set(.25+f()*.45,-M+Math.PI/2,(f()-.5)*.3),V.position.copy(k);let W=new Ht;W.position.set(e,v,n),W.add(V),t.add(W)}let w=Se(new gt(cr(b),x),!0,!1);Y(w,e,v,n),t.add(w)}let h=-5.32,d=-4.4,p=.42,u=.8,m=[[0,.02],[p*.72,.02],[p*.8,.06],[p,u*.82],[p*1.05,u*.92],[p*1.02,u],[p*.92,u],[p*.9,u-.06],[0,u-.06]].map(([f,v])=>new xt(f,v)),y=new Sn({map:y0(),roughness:.3,clearcoat:.8,clearcoatRoughness:.2});t.add(Y(Se(new gt(new Si(m,48),y)),h,0,d));let g=[[0,0],[p*.95,0],[p*1.02,.045],[p*.97,.05],[p*.9,.015],[0,.015]].map(([f,v])=>new xt(f,v));t.add(Y(Se(new gt(new Si(g,40),y)),h,0,d)),t.add(Y(Gt(p*.88,p*.88,.03,i.soil,24),h,u-.08,d));{let f=ge(31),v=[];for(let b=0;b<70;b++){let w=f()*Math.PI*2,D=Math.sqrt(f())*p*.82;v.push(new De(.03+f()*.03,.008,.02+f()*.02).rotateY(f()*3).rotateX((f()-.5)*.3).translate(h+Math.cos(w)*D,u-.06,d+Math.sin(w)*D))}t.add(we(v,new Jt({color:"#6b4a32",roughness:1}),!1,!0));let x=new Jt({map:m0(),roughness:.45,side:ke}),_=b=>Math.pow(Math.sin(Math.PI*Math.min(1,b*.97+.03)),.55)*(1-b*.3);for(let b=0;b<15;b++){let w=.85+f()*.85,D=f()*Math.PI*2,M=f()*.2,S=Se(new gt(v0({len:w,wid:.09+f()*.05,shape:_,segs:18,fold:.25,bend:.04+f()*.06,twist:(f()-.5)*1.4}),x),!0,!1);S.rotation.order="YXZ",S.rotation.set(-(.04+f()*.22)*(M/.2+.3),D,(f()-.5)*.1),S.position.set(h+Math.cos(D)*M,u-.07,d+Math.sin(D)*M),t.add(S)}}return t}var ee=null,Yc=null,ro=null,$c=null,Ov=!1;function Bv(i){let t=Math.floor(ee.sampleRate*i),e=ee.createBuffer(2,t,ee.sampleRate);for(let n=0;n<2;n++){let s=e.getChannelData(n),r=0;for(let o=0;o<t;o++){let a=Math.random()*2-1;r+=(a-r)*(.55-.4*(o/t)),s[o]=r*Math.pow(1-o/t,3.2)}}return e}function kv(i){ee=i;let t=ee.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=12,t.ratio.value=3,t.attack.value=.008,t.release.value=.2,Yc=ee.createGain(),Yc.gain.value=.78,ro=ee.createAnalyser(),ro.fftSize=1024,ro.smoothingTimeConstant=.6;let e=ee.createConvolver();e.buffer=Bv(2.4),$c=ee.createGain(),$c.gain.value=.22;let n=ee.createDynamicsCompressor();n.threshold.value=-3,n.knee.value=0,n.ratio.value=20,n.attack.value=.002,n.release.value=.12,Yc.connect(t),$c.connect(e).connect(t),t.connect(n).connect(ro),ro.connect(ee.destination),Zc=null,oo=null}function Ns(){if(!ee){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;kv(new i),G0()}return!Ov&&ee.state==="suspended"&&ee.resume(),ee}var z0=()=>ro,as=()=>ee?ee.currentTime:0,zv=["A1","C2","Ds2","Fs2","A2","C3","Ds3","Fs3","A3","C4","Ds4","Fs4","A4","C5","Ds5","Fs5","A5","C6","Ds6","Fs6","A6","C7"],Gv={C:0,Ds:3,Fs:6,A:9},Vv=i=>{let t=/^([A-Z]s?)(\d)$/.exec(i);return 12*(Number(t[2])+1)+Gv[t[1]]},Kc=null,qc=null,ba=null;function Ku(){if(ba||typeof fetch!="function")return ba;let i=new URL("piano/",import.meta.url);return ba=Promise.all(zv.map(t=>fetch(new URL(`${t}.mp3`,i)).then(e=>{if(!e.ok)throw new Error(e.status);return e.arrayBuffer()}).then(e=>[t,e]))),ba.catch(()=>{}),ba}function G0(){return qc||(ee?(qc=(Ku()||Promise.reject(new Error("no fetch"))).then(i=>Promise.all(i.map(([t,e])=>new Promise((n,s)=>ee.decodeAudioData(e,n,s)).then(n=>[Vv(t),n])))).then(i=>(Kc=new Map(i),!0)).catch(()=>!1),qc):Promise.resolve(!1))}function ju(i=4){return Ns(),Promise.race([G0(),new Promise(t=>setTimeout(()=>t(!1),i*1e3))])}var oo=null;function Wv(){if(oo)return oo;let i=4,t=Math.floor(ee.sampleRate*i);oo=ee.createBuffer(1,t,ee.sampleRate);let e=oo.getChannelData(0);for(let n=0;n<t;n++)e[n]=(Math.random()*2-1)*.006;for(let n=0;n<40;n++){let s=Math.floor(Math.random()*(t-200)),r=.02+Math.random()*.13,o=Math.random()<.5?-1:1;for(let a=0;a<60;a++)e[s+a]+=o*r*Math.exp(-a/7)*(a%2?-.6:1)}return oo}function Sa({vinyl:i=!1,level:t=1}={}){if(!Ns())return null;let e=ee.createGain();e.gain.value=t;let n=e,s=null,r=0,o=null,a=null;if(i){let l=ee.createBiquadFilter();l.type="highpass",l.frequency.value=80;let c=ee.createBiquadFilter();c.type="peaking",c.frequency.value=1400,c.gain.value=2.5,c.Q.value=.7;let h=ee.createBiquadFilter();h.type="lowpass",h.frequency.value=5600,h.Q.value=.5,n=ee.createGain(),n.connect(l).connect(c).connect(h).connect(e),s=ee.createBufferSource(),s.buffer=Wv(),s.loop=!0;let d=ee.createGain();d.gain.value=.6,s.connect(d).connect(e),s.start(),a=ee.createOscillator(),a.frequency.value=.55,o=ee.createGain(),o.gain.value=7,a.connect(o),a.start()}return e.connect(Yc),e.connect($c),{node:n,vinyl:i,wow:o,setTimer(l){r=l},stop(){if(clearInterval(r),this.source)try{this.source.stop()}catch{}let l=ee.currentTime;e.gain.cancelScheduledValues(l),e.gain.setValueAtTime(e.gain.value,l),e.gain.linearRampToValueAtTime(0,l+.15),setTimeout(()=>{s&&s.stop(),a&&a.stop(),e.disconnect()},400)}}}var Zc=null,Qu=i=>440*Math.pow(2,(i-69)/12);function Fs(i,t=0,{velocity:e=.8,length:n=1.8,out:s=null,voice:r="grand"}={}){if(!Ns())return;s||(Zc=Zc||Sa(),s=Zc);let o=Math.max(t||0,ee.currentTime+.005);if(r==="rhodes")return Xv(i,o,e,n,s);if(r==="celesta")return qv(i,o,e,n,s);if(r==="synth"||!Kc)return Yv(i,o,e,n,s);if(r==="upright"){Ju(i,o,e*.68,n,s,-9),Ju(i,o+.004,e*.68,n,s,8);return}Ju(i,o,e,n,s)}var Ma=(i,t,e)=>{i.wow&&(i.wow.connect(t),e.addEventListener("ended",()=>{try{i.wow.disconnect(t)}catch{}}))};function Xv(i,t,e,n,s){let r=Qu(i),o=Math.max(.05,Math.min(1,e)),a=Math.max(.8,3.6-(i-48)/22),l=t+Math.max(.1,n),c=l+.4,h=ee.createOscillator();h.frequency.value=r;let d=ee.createOscillator();d.frequency.value=r;let p=ee.createGain();p.gain.setValueAtTime(r*(.8+2.2*o),t),p.gain.exponentialRampToValueAtTime(r*.12,t+a*.6),d.connect(p).connect(h.frequency);let u=ee.createOscillator();u.frequency.value=r*14;let m=ee.createGain();m.gain.setValueAtTime(r*.9*o,t),m.gain.exponentialRampToValueAtTime(.01,t+.06),u.connect(m).connect(h.frequency);let y=ee.createGain(),g=.21*Math.pow(o,1.2);y.gain.setValueAtTime(0,t),y.gain.linearRampToValueAtTime(g,t+.005),y.gain.setTargetAtTime(g*.35,t+.005,a*.5),y.gain.setTargetAtTime(0,l,.08),h.connect(y).connect(s.node),[h,d,u].forEach(f=>{Ma(s,f.detune,f),f.start(t),f.stop(c)})}function qv(i,t,e,n,s){let r=Qu(i+12),o=Math.max(.05,Math.min(1,e)),a=Math.max(.35,1.5-(i-60)/40),l=t+a*3,c=ee.createGain(),h=.15*Math.pow(o,1.2);c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(h,t+.003),c.gain.setTargetAtTime(0,t+.003,a*.45),c.gain.setTargetAtTime(0,t+Math.max(.12,n),.15),c.connect(s.node),[[1,1],[4.07,.12*o],[2,.08]].forEach(([d,p])=>{let u=ee.createOscillator();u.frequency.value=r*d;let m=ee.createGain();m.gain.setValueAtTime(p,t),d>1&&m.gain.setTargetAtTime(0,t,.08),u.connect(m).connect(c),Ma(s,u.detune,u),u.start(t),u.stop(l)})}function Ju(i,t,e,n,s,r=0){let o=0,a=99;for(let y of Kc.keys()){let g=Math.abs(i-y);(g<a||g===a&&y>o)&&(o=y,a=g)}let l=ee.createBufferSource();l.buffer=Kc.get(o),l.playbackRate.value=Math.pow(2,(i-o)/12),r&&(l.detune.value=r),Ma(s,l.detune,l);let c=Math.max(.05,Math.min(1,e)),h=ee.createBiquadFilter();h.type="lowpass",h.frequency.value=900+13e3*Math.pow(c,1.6),h.Q.value=.3;let d=ee.createGain(),p=1.55*Math.pow(c,1.45);d.gain.setValueAtTime(p,t);let u=t+Math.max(.09,n),m=i<45?.5:i>84?.22:.34;d.gain.setValueAtTime(p,u),d.gain.setTargetAtTime(0,u,m/3),l.connect(h).connect(d).connect(s.node),l.start(t),l.stop(u+m*2.5)}function Yv(i,t,e,n,s){let r=Qu(i),o=Math.max(.6,n*(1.25-(i-48)/64)),a=ee.createGain();a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.27*e,t+.004),a.gain.exponentialRampToValueAtTime(.11*e,t+.12),a.gain.exponentialRampToValueAtTime(1e-4,t+o);let l=ee.createBiquadFilter();l.type="lowpass",l.Q.value=.4,l.frequency.setValueAtTime(Math.min(12e3,r*(6+e*6)),t),l.frequency.exponentialRampToValueAtTime(Math.max(300,r*1.6),t+o),l.connect(a).connect(s.node),[[1,1,1],[2,.42,.55],[3,.16,.32],[1.0035,.5,.9]].forEach(([m,y,g])=>{let f=ee.createOscillator();f.type=m===3?"triangle":"sine",f.frequency.value=r*m,Ma(s,f.detune,f);let v=ee.createGain();v.gain.setValueAtTime(y,t),v.gain.exponentialRampToValueAtTime(1e-4,t+o*g),f.connect(v).connect(l),f.start(t),f.stop(t+o+.05)});let c=ee.createBuffer(1,Math.floor(ee.sampleRate*.03),ee.sampleRate),h=c.getChannelData(0);for(let m=0;m<h.length;m++)h[m]=(Math.random()*2-1)*(1-m/h.length);let d=ee.createBufferSource();d.buffer=c;let p=ee.createBiquadFilter();p.type="bandpass",p.frequency.value=Math.min(4e3,r*3);let u=ee.createGain();u.gain.value=.05*e,d.connect(p).connect(u).connect(s.node),d.start(t)}function td(i,t,e,{ahead:n=2,voice:s="grand",onNote:r=null}={}){if(!e)return;let o=[...i].sort((h,d)=>h.t-d.t),a=0,l=()=>{let h=ee.currentTime+n;for(;a<o.length&&t+o[a].t<h;){let d=o[a++];Fs(d.midi,t+d.t,{velocity:d.velocity,length:d.length,out:e,voice:s}),r&&r(d,t+d.t)}a>=o.length&&clearInterval(c)},c=setInterval(l,200);e.setTimer?.(c),l()}async function V0(i,t,e){if(!Ns()||!e)return 0;let n=await(await fetch(i)).arrayBuffer(),s=await new Promise((o,a)=>ee.decodeAudioData(n,o,a)),r=ee.createBufferSource();return r.buffer=s,Ma(e,r.detune,r),r.connect(e.node),r.start(Math.max(t,ee.currentTime)),e.source=r,s.duration}var ao=[[0,"M"],[9,"m"],[5,"M"],[7,"M"]],W0={speech:5,music:3,human:2,affective:1};function Jc(i,t,e){let n=t==="M"?[0,4,7]:[0,3,7];return 48+i+n[(e%3+3)%3]+12*Math.floor(e/3)}function X0(i){let t=[...new Set(i.map(n=>n.year))].sort(),e={};return i.forEach((n,s)=>{e[n.year]===void 0&&(e[n.year]=s)}),i.map((n,s)=>{let[r,o]=ao[t.indexOf(n.year)%ao.length],a=s-e[n.year],l=n.cats.map(c=>Jc(r,o,W0[c]+a%3));return{paper:n,beat:s,pitches:l,bass:a===0?48+r-(r>7?12:0):null}})}function q0(i,t){let[e,n]=ao[Math.max(0,t.indexOf(i.year))%ao.length],s=[...i.id].reduce((l,c)=>l+c.charCodeAt(0),0),r=W0[i.cats[0]],o=[0,1,2,3,2,1,2,4],a=[];for(let l=0;l<2;l++){let[c,h]=l?ao[(ao.findIndex(([d])=>d===e)+2)%4]:[e,n];a.push({t:l*2.4,midi:36+c+(c>4?0:12),velocity:.55,length:2.6}),o.forEach((d,p)=>{let u=r-1+(d+s+l)%5;a.push({t:l*2.4+p*.3,midi:Jc(c,h,u),velocity:p%2?.5:.7,length:1.4})})}return a.push({t:4.8,midi:Jc(e,n,r+3),velocity:.7,length:2.6}),a.push({t:4.8,midi:Jc(e,n,r+1),velocity:.5,length:2.6}),a}var ed=[48,60,64,67,72];var ad=["#ffe2a8","#ffe2a8","#ffd894","#fff0cf","#ffcf7e"],Zv=["#ffe2a8","#ffe2a8","#ffb347","#ff6b5a","#6fd39a","#79a4ff","#ffe2a8","#ffcf6a"];function id(){let i=[],t=[],e=[],n=[],s=new R;function r(a,l,c,h,d,p,u=1){let m=a.clone().addScaledVector(l,h),y=a.clone().addScaledVector(c,-d/2),g=a.clone().addScaledVector(c,d/2),f=m.clone().addScaledVector(c,d/2),v=m.clone().addScaledVector(c,-d/2);s.crossVectors(c,l).normalize();let x=p%2*.5,_=p<2?.5:0;[[y,x,_],[g,x+.5,_],[f,x+.5,_+.5],[y,x,_],[f,x+.5,_+.5],[v,x,_+.5]].forEach(([b,w,D])=>{i.push(b.x,b.y,b.z),t.push(w,D),e.push(s.x,s.y,s.z),n.push(u,u,u)})}function o(a){let l=new Re;l.setAttribute("position",new ue(i,3)),l.setAttribute("normal",new ue(e,3)),l.setAttribute("uv",new ue(t,2)),l.setAttribute("color",new ue(n,3));let c=new gt(l,a);return c.castShadow=!1,c.receiveShadow=!0,c}return{quad:r,mesh:o}}function sd(i="#ffffff"){return new Jt({map:e0(),color:i,alphaTest:.5,side:ke,roughness:.82,vertexColors:!0})}function Ta(i,t){let e=Math.abs(i.y)<.9?new R(0,1,0):new R(1,0,0);return new R().crossVectors(i,e).normalize().applyAxisAngle(i,t)}function rd(i,t,e,n=28){let s=new bi(i,!1,"centripetal"),r=[],o=[];for(let l=0;l<=n;l++){let c=l/n,h=s.getPoint(c),d=s.getTangent(c),p=e.clone().sub(d.clone().multiplyScalar(e.dot(d))).normalize(),u=(typeof t=="function"?t(c):t)/2;if(r.push(h.x-p.x*u,h.y-p.y*u,h.z-p.z*u,h.x+p.x*u,h.y+p.y*u,h.z+p.z*u),l<n){let m=l*2;o.push(m,m+1,m+3,m,m+3,m+2)}}let a=new Re;return a.setAttribute("position",new ue(r,3)),a.setIndex(o),a.computeVertexNormals(),a.setAttribute("uv",new ue(new Array((n+1)*4).fill(0),2)),a.toNonIndexed()}function nd(i=1,t=.07,e=.3){let n=[],s=a=>rd([[0,0,.01],[a*.07,.035,.035],[a*.15,.06,.02],[a*.17,.035,-.02],[a*.1,.005,-.03],[a*.02,-.005,-.01]].map(([l,c,h])=>new R(l*i,c*i,h*i)),l=>t*i*(.35+.65*Math.sin(Math.PI*Math.min(1,l*1.15))),new R(0,1,0),30),r=a=>rd([[0,0,.012],[a*.025,-.06,.02],[a*.05,-.15,.01],[a*.08,-e*.85,.018],[a*.1,-e,.01]].map(([l,c,h])=>new R(l*i,c*i,h*i)),t*i*.85,new R(1,0,0),20);n.push(s(-1),s(1),r(-1),r(1));let o=new tn(t*i*.42,12,8).scale(1,1.2,.8).translate(0,0,.015*i);return n.push(o.toNonIndexed()),n.forEach(a=>{a.deleteAttribute("uv")}),n}var jc=()=>new Sn({color:"#8f1820",roughness:.62,sheen:1,sheenRoughness:.45,sheenColor:new te("#ff8a8a"),side:ke});function Jv(i){let t=i.map(e=>{let n=e.index?e.toNonIndexed():e;return["uv","color","uv1","uv2"].forEach(s=>n.deleteAttribute(s)),n.attributes.normal||n.computeVertexNormals(),n});return t.length?Kv(t):null}function Kv(i){let t=0;i.forEach(o=>{t+=o.attributes.position.count});let e=new Float32Array(t*3),n=new Float32Array(t*3),s=0;i.forEach(o=>{e.set(o.attributes.position.array,s*3),n.set(o.attributes.normal.array,s*3),s+=o.attributes.position.count});let r=new Re;return r.setAttribute("position",new Le(e,3)),r.setAttribute("normal",new Le(n,3)),r}var wi=(i,t,e=!0)=>{let n=new gt(Jv(i),t);return n.castShadow=e,n.receiveShadow=!0,n};function Z0(i=.09){let t=[];for(let e=0;e<6;e++){let n=e/6,s=i*.32*Math.sin(Math.PI*(.25+n*.7)),r=i*.2;t.push(new Ei(s,r,8,1).rotateY(e*.4).translate(0,-i/2+n*i*.9,0))}return t}function J0(i,t,e,n=.017){for(let s=0;s<3;s++)i.push(ti(n*(.8+e()*.4),t.x+(e()-.5)*.045,t.y+(e()-.5)*.04,t.z+e()*.02,10))}function od(i,{colors:t=ad,bulb:e="mini",glowSize:n=.14,seed:s=1}){let r=ge(s),o=e==="c7"?new Si([[0,-.07],[.012,-.065],[.024,-.045],[.026,-.025],[.018,-.005],[.01,0]].map(([y,g])=>new xt(y,g)),12):new tn(.016,6,5).scale(1,1.4,1),a=new sn({color:"#ffffff",toneMapped:!1}),l=new ns(o,a,i.length),c=new Ae,h=[],d=new Float32Array(i.length*3),p=new Float32Array(i.length*3);i.forEach((y,g)=>{c.makeTranslation(y.x,y.y,y.z),l.setMatrixAt(g,c);let f=new te(t[Math.floor(r()*t.length)]);h.push({c:f,phase:r()*6.28,speed:.35+r()*.9}),l.setColorAt(g,f);let v=e==="c7"?y.y-.04:y.y;d.set([y.x,v,y.z],g*3),p.set([f.r,f.g,f.b],g*3)}),l.castShadow=!1,l.receiveShadow=!1;let u=new Re;u.setAttribute("position",new Le(d,3)),u.setAttribute("color",new Le(p,3));let m=new vi(u,new Hi({size:n,map:oi(),vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:pn,sizeAttenuation:!0}));return m.frustumCulled=!1,{mesh:l,glow:m,base:h,gcol:p}}function Y0(i,t,e=10){let n=[];for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1];for(let a=0;a<e;a++){let l=a/e;n.push(new R().lerpVectors(r,o,l).add(new R(0,-Math.sin(l*Math.PI)*t,0)))}}return n.push(i[i.length-1].clone()),n}function $0(i,{thick:t=.09,perMetre:e=70,seed:n=1,cones:s=8,berries:r=12,baubles:o=6,lights:a=30,outward:l=new R(0,0,1)}){let c=ge(n),h=id(),d=i.getLength(),p=Math.round(d*e);for(let x=0;x<p;x++){let _=x/p,b=i.getPointAt(_),w=i.getTangentAt(_),D=w.clone().multiplyScalar(c()<.5?1:-1).add(Ta(w,c()*6.28).multiplyScalar(.9+c()*.5)).add(l.clone().multiplyScalar(.3*c())).normalize(),M=b.clone().add(Ta(w,c()*6.28).multiplyScalar(c()*t*.5)),S=t*(1.6+c()*1);h.quad(M,D,Ta(D,c()*3),S,S*.78,Math.floor(c()*4),.7+c()*.3)}let u=new Ht;u.add(h.mesh(sd()));let m=(x,_)=>i.getPointAt(Math.min(.999,(x+.5)/_+(c()-.5)*.03)).add(l.clone().multiplyScalar(t*.6)),y=[],g=[],f=[];for(let x=0;x<s;x++){let _=m(x,s);Z0(.08+c()*.03).forEach(b=>y.push(b.rotateX(1.2+c()*.6).rotateZ((c()-.5)*1.4).translate(_.x,_.y,_.z)))}for(let x=0;x<r;x++)J0(g,m(x,r),c);for(let x=0;x<o;x++){let _=m(x+.3,o);f.push(ti(.028,_.x,_.y-.02,_.z,14))}y.length&&u.add(wi(y,new Jt({color:"#6b4329",roughness:.9}))),g.length&&u.add(wi(g,new Sn({color:"#a3141c",roughness:.25,clearcoat:1,clearcoatRoughness:.15}),!1)),f.length&&u.add(wi(f,new Jt({color:"#d8b060",roughness:.25,metalness:.9}),!1));let v=null;if(a){let x=[];for(let _=0;_<a;_++)x.push(i.getPointAt((_+.5)/a).add(l.clone().multiplyScalar(t*.9)).add(new R(0,(c()-.5)*t*.6,0)));v=od(x,{colors:ad,seed:n+5,glowSize:.12}),u.add(v.mesh,v.glow)}return{group:u,string:v}}function K0(i){let t=new Ht,e=[],n=ge(1225),{x:s,d:r}=ai,o=-5+r,a=new Ht;a.position.set(11.5,0,-3.65);let l=new Si([[0,0],[.42,0],[.5,.52],[.54,.56],[.46,.56],[0,.56]].map(([A,I])=>new xt(A,I)),40);a.add(Se(new gt(l,i.brass))),a.add(Y(new gt(new en(.535,.03,8,48),jc()).rotateX(Math.PI/2),0,.42,0)),a.add(Y(Se(new gt(new Oe(.09,.11,.5,10),i.walnutDark)),0,.7,0));let c=.72,h=4.32,d=A=>1.2*Math.pow(Math.max(0,1-(A-c)/(h-c+.22)),.92)+.05,p=new gt(new Ei(d(c)*.72,h-c+.1,18,1,!0),new Jt({color:"#0c1d13",roughness:1,side:ke}));p.position.y=c+(h-c)/2,a.add(p);let u=id(),m=[];for(let A=c;A<h;A+=A>3.6?.09:.12){let I=d(A),F=Math.max(5,Math.round(I*15)),H=n()*6.28,X=(A-c)/(h-c);for(let it=0;it<F;it++){let K=H+it/F*Math.PI*2+(n()-.5)*.3,ut=new R(Math.cos(K),0,Math.sin(K)),St=ut.clone().setY(-.28+X*.22+(n()-.5)*.12).normalize(),_t=new R(ut.x*I*.12,A+(n()-.5)*.05,ut.z*I*.12),ft=I*(.98+n()*.22),zt=new R(-Math.sin(K),0,Math.cos(K)).applyAxisAngle(St,(n()-.5)*.5);u.quad(_t,St,zt,ft,ft*.82,Math.floor(n()*4),.72+X*.15),u.quad(_t,St,new R().crossVectors(St,zt).normalize(),ft*.92,ft*.5,Math.floor(n()*4),.55);let O=_t.clone().addScaledVector(St,ft*.55),Et=St.clone().setY(St.y+.35).normalize();u.quad(O,Et,Ta(Et,n()*3),ft*.5,ft*.42,Math.floor(n()*4),.95),m.push({p:_t.clone().addScaledVector(St,ft*(.78+n()*.12)),y:A,rad:I,a:K})}}a.add(u.mesh(sd()));let y=new Sn({color:"#8e121c",roughness:.12,metalness:.25,clearcoat:1,clearcoatRoughness:.08}),g=new Sn({color:"#16305a",roughness:.12,metalness:.3,clearcoat:1,clearcoatRoughness:.08}),f=new Sn({color:"#e9d7b0",roughness:.18,metalness:.65,clearcoat:.6}),v=new Jt({color:"#d4ad5e",roughness:.22,metalness:.95}),x=[[y,[]],[g,[]],[f,[]],[v,[]]],_=[],b=m.map(A=>[n(),A]).sort((A,I)=>A[0]-I[0]).map(([,A])=>A),w=new Set;b.slice(0,64).forEach((A,I)=>{if([...w].some(X=>X.distanceTo(A.p)<.24))return;w.add(A.p);let F=.05+n()*.035+(A.y<2?.015:0),H=A.p.clone().add(new R(0,-F-.03,0));x[I%4][1].push(new tn(F,16,12).translate(H.x,H.y,H.z)),_.push(new Oe(F*.28,F*.32,F*.3,10).translate(H.x,H.y+F*.98,H.z))}),x.forEach(([A,I])=>{I.length&&a.add(wi(I,A,!1))}),a.add(wi(_,v,!1));let D=[];[[1.35,9],[2.25,8],[3.1,6],[3.75,4]].forEach(([A,I],F)=>{let H=d(A)*.92+.04,X=Math.round(H*Math.PI*2/.028);for(let it=0;it<X;it++){let K=it/X,ut=K*Math.PI*2+F,St=Math.sin(K*I%1*Math.PI)*.13,_t=A-St-K*.12,ft=d(_t)*.9+.05;D.push(new R(Math.cos(ut)*ft,_t,Math.sin(ut)*ft))}});let M=new ns(new tn(.012,6,4),v,D.length);D.forEach((A,I)=>M.setMatrixAt(I,new Ae().makeTranslation(A.x,A.y,A.z))),a.add(M);let S=b.slice(64,254).map(A=>A.p.clone().add(new R(0,.02,0))),E=od(S,{colors:ad,seed:7,glowSize:.16});a.add(E.mesh,E.glow),e.push(E);let U=new fn;for(let A=0;A<10;A++){let I=A/10*Math.PI*2+Math.PI/2,F=A%2?.1:.24;A?U.lineTo(Math.cos(I)*F,Math.sin(I)*F):U.moveTo(Math.cos(I)*F,Math.sin(I)*F)}let k=new Tn(U,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.03,bevelSegments:3});k.center();let B=new gt(k,Ls(i,"#f2cf7a","#ffc45a",1.1,.25,{metalness:.85,roughness:.22}));B.position.set(0,4.58,0),B.rotation.y=.8,a.add(B),Us(i,a,0,4.58,0,1.5,"#ffd38a",.65);let V=new Bn("#ffc57a",5,6,1.8);V.position.set(-.5,2.2,.9),a.add(V),t.add(a);let W={stripes:"#c9a25d",dots:"#9e1b24",stars:"#e8d6a8",tartan:"#e2c06e",kraft:"#8f1820"};[[10.5,-2.72,.62,.42,.5,.3,"tartan"],[11.25,-2.42,.5,.5,.5,-.2,"stars"],[11.98,-2.68,.7,.32,.48,.15,"stripes"],[10.74,-2.06,.38,.3,.38,.6,"kraft"],[12.16,-2.18,.36,.56,.36,-.4,"dots"],[10.34,-3.45,.42,.34,.42,.2,"stripes"],[11.6,-1.96,.3,.22,.42,.9,"tartan"]].forEach(([A,I,F,H,X,it,K],ut)=>{let St=new Ht;St.position.set(A,0,I),St.rotation.y=it;let _t=s0(K).clone();_t.needsUpdate=!0,_t.repeat.set(Math.max(1,F*2.4),Math.max(1,H*2.4)),St.add(Y(oe(F,H,X,.012,new Jt({map:_t,roughness:K==="kraft"?.9:.55})),0,H/2,0));let ft=new Sn({color:W[K],roughness:.3,sheen:.6,sheenColor:new te("#ffffff"),metalness:K==="stripes"||K==="tartan"?.5:.05});St.add(Y(Se(new gt(new De(F+.008,H+.008,.055),ft)),0,H/2,0),Y(Se(new gt(new De(.055,H+.008,X+.008),ft)),0,H/2,0));let zt=wi(nd(.6+F*.5,.06,.12),ft.clone(),!1);if(zt.material.side=ke,zt.rotation.set(-1.05,0,0),zt.position.set(0,H+.03,.02),St.add(zt),ut%2===0){let O=new gt(new _e(.08,.05),new Jt({color:"#f2ead6",roughness:.8,side:ke}));O.rotation.set(-Math.PI/2+.25,0,.5),O.position.set(F*.22,H+.012,X*.2),St.add(O)}t.add(St)});let J=o+.54,pt=2.355,j=[-.8,0,.8],bt=new bi([[-1.62,1.66,.02],[-1.58,2.06,.04],[-1.5,2.34,.06],[-1.15,2.2,.1],[-.8,2.33,.08],[-.4,2.2,.11],[0,2.33,.09],[.4,2.2,.11],[.8,2.33,.08],[1.15,2.2,.1],[1.5,2.34,.06],[1.58,2.06,.04],[1.62,1.66,.02]].map(([A,I,F])=>new R(s+A,I,J+F)),!1,"centripetal"),Tt=$0(bt,{thick:.085,perMetre:85,seed:3,cones:10,berries:16,baubles:10,lights:44});t.add(Tt.group),e.push(Tt.string);let It=i0(),Bt=new Jt({map:It,bumpMap:It,bumpScale:2.5,roughness:1,color:"#f4efe6"}),Vt=new fn;Vt.moveTo(-.135,0),Vt.lineTo(.135,0),Vt.lineTo(.14,-.34),Vt.bezierCurveTo(.15,-.4,.22,-.42,.29,-.45),Vt.bezierCurveTo(.36,-.48,.36,-.6,.28,-.62),Vt.lineTo(0,-.64),Vt.bezierCurveTo(-.13,-.645,-.17,-.57,-.16,-.48),Vt.lineTo(-.135,0);let qt=new Tn(Vt,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.035,bevelSegments:5,curveSegments:18});qt.translate(0,0,-.025);let Zt=new fn;Zt.moveTo(-.18+.05,-.08),Zt.lineTo(.18-.05,-.08),Zt.quadraticCurveTo(.18,-.08,.18,-.08+.05),Zt.lineTo(.18,.08-.05),Zt.quadraticCurveTo(.18,.08,.18-.05,.08),Zt.lineTo(-.18+.05,.08),Zt.quadraticCurveTo(-.18,.08,-.18,.08-.05),Zt.lineTo(-.18,-.08+.05),Zt.quadraticCurveTo(-.18,-.08,-.18+.05,-.08);let nt=new Tn(Zt,{depth:.07,bevelEnabled:!0,bevelSize:.03,bevelThickness:.04,bevelSegments:5});nt.translate(0,0,-.035),[["#9a1f26","#efe4cf",2],["#20503a","#efe4cf",5],["#ece3cf","#9a1f26",9]].forEach(([A,I,F],H)=>{let X=new Ht;X.position.set(s+j[H],pt-.13,J+.03),X.rotation.z=(H-1)*.04;let it=n0(A,I,F).clone();it.needsUpdate=!0,it.repeat.set(2.4,1.15);let K=Se(new gt(qt,new Jt({map:it,bumpMap:it,bumpScale:1.2,roughness:.95})));K.position.y=-.08,X.add(K);let ut=Se(new gt(nt,Bt));ut.position.set(0,-.07,.012),X.add(ut);let St=new gt(new en(.03,.008,6,14),new Jt({color:A,roughness:.9}));St.position.set(-.12,.03,0),X.add(St),t.add(X);let _t=new Ht;_t.position.set(s+j[H]-.12,pt,J-.1),_t.add(Y(oe(.09,.07,.14,.015,i.brass),0,.035,0)),_t.add(Y(Se(new gt(new en(.035,.007,6,14,Math.PI),i.brass)).rotateY(Math.PI/2).rotateX(Math.PI),0,-.01,.11)),_t.add(Y(Se(new gt(new Oe(.006,.006,.05,6),i.brass)),0,-.035,.145));let ft=new fn;for(let zt=0;zt<10;zt++){let O=zt/10*Math.PI*2+Math.PI/2,Et=zt%2?.02:.045;zt?ft.lineTo(Math.cos(O)*Et,Math.sin(O)*Et):ft.moveTo(Math.cos(O)*Et,Math.sin(O)*Et)}_t.add(Y(Se(new gt(new Tn(ft,{depth:.012,bevelEnabled:!1}),i.brass)),0,.12,0)),t.add(_t)});let dt=new Ht;dt.position.set(s,4.02,o+.09);{let A=id(),I=.97,F=[],H=[],X=[];for(let St=0;St<340;St++){let _t=n()*Math.PI*2,ft=I+(n()-.5)*.12,zt=new R(-Math.sin(_t),Math.cos(_t),0).multiplyScalar(n()<.5?1:-1),O=new R(Math.cos(_t),Math.sin(_t),0),Et=zt.clone().add(O.clone().multiplyScalar((n()-.5)*1.1)).add(new R(0,0,(n()-.2)*.7)).normalize(),Pt=O.clone().multiplyScalar(ft).add(new R(0,0,n()*.07)),Yt=.2+n()*.12;A.quad(Pt,Et,Ta(Et,n()*3),Yt,Yt*.8,Math.floor(n()*4),.65+n()*.35)}dt.add(A.mesh(sd()));for(let St=0;St<14;St++){let _t=St/14*Math.PI*2+.2+n()*.2,ft=new R(Math.cos(_t)*I,Math.sin(_t)*I,.1);if(St%2?Z0(.1).forEach(zt=>F.push(zt.rotateZ(_t+Math.PI/2+(n()-.5)).rotateX(.5).translate(ft.x,ft.y,ft.z))):J0(H,ft.clone().add(new R(0,0,.02)),n,.022),St%3===0){let zt=new R(Math.cos(_t+.2)*(I+.06),Math.sin(_t+.2)*(I+.06),.11);X.push(ti(.034,zt.x,zt.y,zt.z,14))}}dt.add(wi(F,new Jt({color:"#6b4329",roughness:.9}))),dt.add(wi(H,new Sn({color:"#a3141c",roughness:.25,clearcoat:1,clearcoatRoughness:.15}),!1)),dt.add(wi(X,v,!1));let it=wi(nd(2,.075,.24),jc(),!1);it.position.set(0,I+.04,.16),dt.add(it);let K=rd([new R(0,I+.05,.12),new R(0,I+.4,.06),new R(0,1.7,-.03)],.06,new R(1,0,0),8),ut=new gt(K,jc());dt.add(ut)}t.add(dt);let Mt={x0:-.9,x1:2.7,y0:2,y1:4.7},Ut=(Mt.x0+Mt.x1)/2,Rt=new bi([[Mt.x0-.42,4.05],[Mt.x0-.36,4.55],[Mt.x0-.22,4.92],[Mt.x0+.7,4.72],[Ut,4.93],[Mt.x1-.7,4.72],[Mt.x1+.22,4.92],[Mt.x1+.36,4.55],[Mt.x1+.42,4.05]].map(([A,I])=>new R(A,I,-4.74)),!1,"centripetal"),ct=$0(Rt,{thick:.08,perMetre:70,seed:11,cones:6,berries:10,baubles:8,lights:46});t.add(ct.group),e.push(ct.string),[Mt.x0-.2,Mt.x1+.2].forEach(A=>{let I=wi(nd(1.3,.07,.22),jc(),!1);I.position.set(A,4.9,-4.62),t.add(I)});let se=new sn({map:l0(),transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1}),N=Mt.x1-Mt.x0,ht=Mt.y1-Mt.y0;for(let A=0;A<2;A++)for(let I=0;I<3;I++){let F=new gt(new _e(N/2,ht/3),se);F.position.set(Mt.x0+N/4+A*N/2,Mt.y0+ht/6+I*ht/3,-5.15),F.renderOrder=20,A&&(F.scale.x=-1),t.add(F)}let et=A=>A>ai.x-ai.w/2-.1&&A<ai.x+ai.w/2+.1?o+.1:-4.82,rt=[];for(let A=Wi.x0+.25;A<=Wi.x1-.2;A+=1.55)rt.push(new R(A,5.62,et(A)));let z=Y0(rt,.26,14),tt=[];for(let A=-4.6;A<=Wi.z1-.3;A+=1.55)tt.push(new R(-5.84,5.62,A));let st=Y0(tt,.26,14),mt=new Jt({color:"#16241b",roughness:.6});[z,st].forEach(A=>{let I=new gt(new Oi(new bi(A),A.length*2,.007,4),mt);I.castShadow=!1,t.add(I)});let Ft=[...z,...st].filter((A,I)=>I%2===0).map(A=>A.clone().add(new R(0,-.02,0))),kt=od(Ft,{colors:Zv,bulb:"c7",glowSize:.3,seed:33});t.add(kt.mesh,kt.glow),e.push(kt);let L=new ns(new Oe(.014,.012,.035,8),mt,Ft.length);Ft.forEach((A,I)=>L.setMatrixAt(I,new Ae().makeTranslation(A.x,A.y+.012,A.z))),t.add(L);let T=new te;function Z(A,I,F){let H=.6+.4*F;e.forEach(X=>{X&&(X.base.forEach((it,K)=>{let ut=.78+.22*Math.sin(I*it.speed+it.phase);T.copy(it.c).multiplyScalar(ut*H*1.25),X.mesh.setColorAt(K,T),X.gcol[K*3]=it.c.r*ut*H,X.gcol[K*3+1]=it.c.g*ut*H,X.gcol[K*3+2]=it.c.b*ut*H}),X.mesh.instanceColor.needsUpdate=!0,X.glow.geometry.attributes.color.needsUpdate=!0)}),V.intensity=1+4.5*F,se.opacity=.5+.15*(1-F)}function ot(A){if(A?.throwRug){let I=c0().clone();I.needsUpdate=!0,I.repeat.set(1.4,1.4),A.throwRug.material=new Jt({map:I,roughness:1})}}return{group:t,update:Z,dress:ot}}var Xn=-5.2,nm={ref:1};function Bs(i,t=12){return Object.assign(i,{stencilWrite:!0,stencilRef:nm.ref,stencilFunc:uu,stencilFail:mi,stencilZFail:mi,stencilZPass:mi}),i.userData.order=t,i}var ls=(i,t)=>(i.renderOrder=t??i.material.userData.order??12,i.castShadow=!1,i.receiveShadow=!1,i.frustumCulled=!1,i),lo=i=>new te(i),jv=new R(-.45,.62,.64).normalize(),Qv=new R(.3,.9,.3).normalize();function j0(i,t,e){let n=lo(i);if(e){let r=Math.max(0,t.dot(jv)),o=Math.max(0,t.y);return new te(n.r*(.13+.05*o+.4*r),n.g*(.16+.06*o+.45*r),n.b*(.21+.06*o+.43*r))}let s=.55+.45*Math.max(0,t.dot(Qv));return new te(Math.min(1,n.r*s*1.02),Math.min(1,n.g*s*1.03),Math.min(1,n.b*s*1.06))}function tE(){let i=[];return{add:(e,n,s)=>{let r=e.index?e.toNonIndexed():e.clone();s&&r.applyMatrix4(s),r.computeVertexNormals();let o=r.attributes.position,a=r.attributes.normal,l=new Float32Array(o.count*3),c=new Float32Array(o.count*3),h=new R;for(let p=0;p<o.count;p++){h.fromBufferAttribute(a,p);let u=j0(n,h,!0),m=j0(n,h,!1);l.set([u.r,u.g,u.b],p*3),c.set([m.r,m.g,m.b],p*3)}let d=new Re;d.setAttribute("position",o),d.setAttribute("colorNight",new Le(l,3)),d.setAttribute("colorDay",new Le(c,3)),i.push(d)},parts:i}}var cs={day:{value:0},time:{value:0},scale:{value:600}};function eE(){return Bs(new bn({uniforms:{day:cs.day,hazeNight:{value:lo("#2a3556")},hazeDay:{value:lo("#dde3ea")}},vertexShader:`attribute vec3 colorNight; attribute vec3 colorDay; uniform float day; varying vec3 vColor; varying float vDist;
      void main(){ vColor = mix(colorNight, colorDay, day); vec4 mv = modelViewMatrix * vec4(position,1.0); vDist = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float day; uniform vec3 hazeNight; uniform vec3 hazeDay; varying vec3 vColor; varying float vDist;
      void main(){ float h = smoothstep(30.0, 260.0, vDist) * 0.78; gl_FragColor = vec4(mix(vColor, mix(hazeNight, hazeDay, day), h), 1.0); }`,side:ke}),12)}function Q0(i,t,{transparent:e=!1,haze:n=0}={}){return Bs(new bn({transparent:e,depthWrite:!e,uniforms:{day:cs.day,mapN:{value:i},mapD:{value:t},haze:{value:n},hazeNight:{value:lo("#2a3556")},hazeDay:{value:lo("#dde3ea")}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float day; uniform sampler2D mapN; uniform sampler2D mapD; uniform float haze; uniform vec3 hazeNight; uniform vec3 hazeDay; varying vec2 vUv;
      void main(){ vec4 n = texture2D(mapN, vUv), d = texture2D(mapD, vUv); vec4 c = mix(n, d, day);
        c.rgb = mix(c.rgb, mix(hazeNight, hazeDay, day), haze);
        if (c.a < 0.02) discard; gl_FragColor = c; }`}),e?13:11)}function Hs({map:i,blending:t=pn,fallSpeed:e=0,opacityDay:n=.2,drift:s=0,rise:r=0,order:o=14,alpha:a=1,twinkle:l=0}={}){return Bs(new bn({transparent:!0,depthWrite:!1,blending:t,uniforms:{map:{value:i},day:cs.day,time:cs.time,scale:cs.scale,fall:{value:e},drift:{value:s},rise:{value:r},opacityDay:{value:n},alpha:{value:a},twinkle:{value:l}},vertexShader:`attribute float size; attribute vec3 color; attribute float phase; attribute vec2 span;
      uniform float time; uniform float scale; uniform float fall; uniform float drift; uniform float rise; uniform float twinkle;
      varying vec3 vColor; varying float vFade;
      void main(){
        vec3 p = position; vFade = 1.0;
        // string lights and stars: each one breathes at its own pace
        vFade *= mix(1.0, 0.5 + 0.5 * sin(time * (0.8 + phase * 2.4) + phase * 60.0) * 0.9 + 0.05, twinkle);
        if (fall > 0.0) {
          // snow: fall through a column [span.x, span.y] and wrap round, swaying as it goes
          float h = span.y - span.x;
          p.y = span.x + mod(p.y - span.x - time * fall * (0.6 + phase * 0.8), h);
          p.x += sin(time * (0.4 + phase) + phase * 40.0) * drift + time * 0.25 * fall * 0.0;
          p.z += cos(time * (0.3 + phase * 0.5) + phase * 20.0) * drift * 0.6;
          vFade = smoothstep(0.0, 0.08, (p.y - span.x) / h);
        }
        if (rise > 0.0) {
          // smoke: drift up a few metres and thin out
          float k = mod(time * rise * (0.7 + phase * 0.5) + phase * 8.0, 1.0);
          p.y += k * 7.0; p.x += k * k * 3.0 + sin(time + phase * 9.0) * 0.3;
          vFade = sin(k * 3.14159) * (1.0 - k);
        }
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = size * (1.0 + (rise > 0.0 ? mod(time * rise * (0.7 + phase * 0.5) + phase * 8.0, 1.0) * 2.5 : 0.0)) * scale / max(0.1, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform sampler2D map; uniform float day; uniform float opacityDay; uniform float alpha; varying vec3 vColor; varying float vFade;
      void main(){ vec4 t = texture2D(map, gl_PointCoord); float a = t.a * vFade * mix(1.0, opacityDay, day) * alpha; if (a < 0.01) discard; gl_FragColor = vec4(vColor * t.rgb, a); }`}),o)}function Os(i,t){let e=i.length,n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e),o=new Float32Array(e),a=new Float32Array(e*2);i.forEach((c,h)=>{n.set([c.x,c.y,c.z],h*3);let d=lo(c.color||"#ffffff");s.set([d.r,d.g,d.b],h*3),r[h]=c.size,o[h]=c.phase??0,a.set(c.span||[0,0],h*2)});let l=new Re;return l.setAttribute("position",new Le(n,3)),l.setAttribute("color",new Le(s,3)),l.setAttribute("size",new Le(r,1)),l.setAttribute("phase",new Le(o,1)),l.setAttribute("span",new Le(a,2)),ls(new vi(l,t))}function tm(i,t,e,n=.35){let s=new fn;s.moveTo(-t/2-n,0),s.lineTo(0,e),s.lineTo(t/2+n,0),s.lineTo(t/2+n,-.18),s.lineTo(0,e-.24),s.lineTo(-t/2-n,-.18),s.closePath();let r=new Tn(s,{depth:i+n*2,bevelEnabled:!1});return r.translate(0,0,-(i+n*2)/2),r.rotateY(Math.PI/2),r}function nE(i,t,e){let n=new fn;n.moveTo(-t/2,0),n.lineTo(0,e-.06),n.lineTo(t/2,0),n.closePath();let s=new Tn(n,{depth:i,bevelEnabled:!1});return s.translate(0,0,-i/2),s.rotateY(Math.PI/2),s}function em(i,t,e,n=.35){let s=new fn;s.moveTo(-t/2-n-.05,.02),s.lineTo(0,e+.2),s.lineTo(t/2+n+.05,.02),s.lineTo(t/2+n-.1,.12),s.lineTo(0,e+.05),s.lineTo(-t/2-n+.1,.12),s.closePath();let r=new Tn(s,{depth:i+n*2+.1,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return r.translate(0,0,-(i+n*2+.1)/2),r.rotateY(Math.PI/2),r}function im({window:i}){let t=new Ht,e=ge(2412),n=tE(),s=new Ae,r=(A,I,F,H=0,X=1,it=1,K=1)=>s.clone().compose(new R(A,I,F),new Gn().setFromEuler(new Ln(0,H,0)),new R(X,it,K)),o=[],a=[],l=[],c=[],h=[],d=["#ffd9a0","#ffe6b8","#ffcf85","#fff0d0"],p=["#ff5a4e","#5fd38b","#ffc244","#6e9bff","#ffd9a0","#ff8ac0"],u=(A,I,F=.42,H=.42,X=0)=>{for(let it=0;it<A.length-1;it++){let K=A[it],ut=A[it+1],St=Math.max(1,Math.round(K.distanceTo(ut)/H));for(let _t=0;_t<St;_t++){let ft=_t/St,zt=K.clone().lerp(ut,ft);zt.y-=Math.sin(ft*Math.PI)*X,c.push({x:zt.x,y:zt.y,z:zt.z,size:F,color:I[Math.floor(e()*I.length)],phase:e()})}}},m=[],{x0:y,x1:g,y0:f,y1:v}=i.rect,x=new sn({colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:nm.ref,stencilFunc:No,stencilZPass:hu}),_=new gt(new _e(g-y,v-f),x);_.position.set((y+g)/2,(f+v)/2,-5.29),_.renderOrder=10,t.add(_);let b=ls(new gt(new _e(2400,1e3),Q0(qu(!1),qu(!0))));b.position.set(0,330,-560),t.add(b);let w=Bs(new sn({map:u0(),transparent:!0,depthWrite:!1,toneMapped:!1,blending:pn}),13),D=ls(new gt(new _e(120,120),w));D.position.set(-80,118,-540),t.add(D),[{seed:3,z:-470,w:1800,h:180,y:-45,peaks:7,snowline:.3,forest:!1,haze:.45},{seed:8,z:-300,w:1100,h:110,y:-40,peaks:6,snowline:.45,forest:!0,haze:.28},{seed:13,z:-170,w:640,h:40,y:-10,peaks:5,snowline:.6,forest:!0,haze:.12}].forEach(A=>{let I=ls(new gt(new _e(A.w,A.h),Q0(Yu(A.seed,{peaks:A.peaks,snowline:A.snowline,forest:A.forest,night:!0}),Yu(A.seed,{peaks:A.peaks,snowline:A.snowline,forest:A.forest,night:!1}),{transparent:!0,haze:A.haze})));I.position.set(0,A.y+A.h/2,A.z),t.add(I)});let S=new _e(900,420,90,60);S.rotateX(-Math.PI/2);{let A=S.attributes.position;for(let I=0;I<A.count;I++){let F=A.getX(I),H=A.getZ(I)-215,X=Math.max(0,-H-70)/120;A.setY(I,Xn+Math.sin(F*.05+H*.03)*.5*X+Math.max(0,-H-90)*.06+Math.sin(F*.013)*2*X),A.setZ(I,H)}S.computeVertexNormals()}let E=Bs(new bn({uniforms:{day:cs.day,map:{value:d0()},pools:{value:[]},square:{value:new xt}},vertexShader:"varying vec2 vUv; varying float vDist; varying vec3 vW; void main(){ vUv = position.xz * 0.06; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vDist = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float day; uniform sampler2D map; uniform vec2 pools[7]; uniform vec2 square; varying vec2 vUv; varying float vDist; varying vec3 vW;
      void main(){ vec3 t = texture2D(map, vUv).rgb;
        vec3 night = vec3(0.32, 0.37, 0.49) * t; vec3 dayc = vec3(0.93, 0.95, 0.98) * t;
        // warm pools of light round the square and along the lane
        float pool = 0.0;
        pool += 0.55 * exp(-pow(length(vW.xz - square) / 7.0, 2.0));
        for (int i = 0; i < 7; i++) pool += 0.5 * exp(-pow(length(vW.xz - pools[i]) / 3.4, 2.0));
        night += vec3(1.0, 0.68, 0.34) * pool * 0.5;
        vec3 c = mix(night, dayc, day);
        float h = smoothstep(40.0, 300.0, vDist) * 0.7; c = mix(c, mix(vec3(0.17,0.21,0.34), vec3(0.87,0.89,0.92), day), h);
        gl_FragColor = vec4(c, 1.0); }`}),11),U=ls(new gt(S,E));t.add(U);let k=A=>1.5+3.5*Math.sin((-A-8)*.045),B=[];for(let A=-6;A>-200;A-=2.5)B.push([k(A),A]);let V=new Re;{let A=[];for(let I=0;I<B.length-1;I++){let[F,H]=B[I],[X,it]=B[I+1],K=1.6;A.push(F-K,0,H,X-K,0,it,X+K,0,it,F-K,0,H,X+K,0,it,F+K,0,H)}V.setAttribute("position",new ue(A,3)),V.translate(0,Xn+.04,0)}n.add(V,"#b7c0d2");let W=[-17,-29,-41,-53,-65,-79,-94].map((A,I)=>({x:k(A)+(I%2?-2.4:2.4),z:A})),J={x:-7.5,z:-52},pt=["#e9dcc3","#d9b9a0","#c8d2c0","#e7d6b7","#b9787a","#d8c9a9","#a9b8c4","#e3cfae"],j=new De(.9,1.7,.1),bt=[];[-60,-72,-85,-98,-112,-127,-143].forEach((A,I)=>{[-1,1].forEach(F=>{let H=k(A)+F*(6.5+e()*3.5),X=A+(e()-.5)*4;Math.hypot(H-J.x,X-J.z)<9||bt.push([H,X,F<0?Math.PI/2:-Math.PI/2,5.5+e()*1.5,3.9+e()*.9,4.3+e()*.8])})});for(let A=0;A<14;A++){let I=-48-e()*105,F=e()<.5?-1:1,H=k(I)+F*(17+e()*22);bt.push([H,I,(e()-.5)*.8,5.5+e()*1.5,3.9+e()*.9,4.3+e()*.8])}bt.forEach(([A,I,F,H,X,it],K)=>{let ut=Xn,St=pt[K%pt.length],_t=it*.55;n.add(new De(H,X,it),St,r(A,ut+X/2,I,F)),n.add(nE(H,it,_t),St,r(A,ut+X,I,F)),n.add(tm(H,it,_t),"#5a3e33",r(A,ut+X,I,F)),n.add(em(H,it,_t),"#f4f7ff",r(A,ut+X,I,F));let ft=(e()-.5)*H*.5,zt=it*.18,O=new R(ft,X+_t*.75,zt).applyAxisAngle(new R(0,1,0),F).add(new R(A,ut,I));if(n.add(new De(.7,1.8,.7),"#7d5a4a",r(O.x,O.y+.5,O.z,F)),n.add(new De(.9,.22,.9),"#f4f7ff",r(O.x,O.y+1.48,O.z,F)),K%3!==2)for(let ve=0;ve<10;ve++)a.push({x:O.x,y:O.y+1.6,z:O.z,size:1.1+e()*.6,color:"#8e98b4",phase:e()});let Et=new R(0,0,1).applyAxisAngle(new R(0,1,0),F),Pt=new R(1,0,0).applyAxisAngle(new R(0,1,0),F),Yt=(ve,Fe,kn,un,li=.95,An=1.15)=>{let de=new R(A,ut,I).addScaledVector(Pt,ve).addScaledVector(un,kn);de.y+=Fe;let qn=new _e(li,An);qn.lookAt(un),qn.translate(de.x,de.y,de.z),m.push(qn),o.push({x:de.x+un.x*.4,y:de.y,z:de.z+un.z*.4,size:2.4,color:"#ffb760"}),Fe<X*.5&&h.push({x:de.x+un.x*1.3,z:de.z+un.z*1.3,a:Math.atan2(un.x,un.z)})},At=2+K%3;for(let ve=0;ve<At;ve++){let Fe=(ve-(At-1)/2)*(H/(At+.6));At>2&&ve===Math.floor(At/2)||Yt(Fe,X*(ve%2?.62:.4),it/2+.02,Et)}if(Math.abs(Pt.z)>.5){let ve=Pt.clone().multiplyScalar(Pt.z>0?1:-1),Fe=new R(A,ut,I).addScaledVector(ve,H/2+.02);[[X*.42,1,1.15],[X+_t*.36,.7,.8]].forEach(([kn,un,li],An)=>{if(An===1&&K%2)return;let de=new _e(un,li);de.lookAt(ve),de.translate(Fe.x,Fe.y+kn,Fe.z),m.push(de),o.push({x:Fe.x+ve.x*.4,y:Fe.y+kn,z:Fe.z+ve.z*.4,size:2.6,color:"#ffb760"}),An||h.push({x:Fe.x+ve.x*1.3,z:Fe.z+ve.z*1.3,a:Math.atan2(ve.x,ve.z)})})}let vt=(ve,Fe,kn)=>new R(ve,Fe,kn).applyAxisAngle(new R(0,1,0),F).add(new R(A,ut,I)),Ot=K%2?p:d,Dt=.35,Ce=[];for(let ve=0;ve<=4;ve++)Ce.push(vt(-(H/2+Dt)+ve/4*(H+2*Dt),X-.14,it/2+Dt-.06));if(u(Ce,Ot,.56,.4,.16),Math.abs(Pt.z)>.5){let ve=(Pt.z>0?1:-1)*(H/2+Dt+.04);u([vt(ve,X-.1,-(it/2+Dt)),vt(ve,X+_t-.05,0),vt(ve,X-.1,it/2+Dt)],Ot,.56,.36)}let me=new R(A,ut+.85,I).addScaledVector(Et,it/2+.05).addScaledVector(Pt,At>2?0:H*.3);n.add(j,["#6b2a2a","#2f4a3c","#3b3a52"][K%3],r(me.x,me.y,me.z,F)),n.add(new en(.22,.08,6,12),"#2f5a3c",r(me.x+Et.x*.08,me.y+.35,me.z+Et.z*.08,F)),n.add(new tn(1,10,6,0,Math.PI*2,0,Math.PI/2),"#f4f7ff",r(A+Et.x*(it/2),ut-.05,I+Et.z*(it/2),F,H*.55,.35,.6))});{let F=Xn;n.add(new De(8,7,14),"#d8cfbf",r(-21,F+3.5,-88,.1)),n.add(tm(14,8,4.5,.4),"#4b3a36",r(-21,F+7,-88,.1+Math.PI/2)),n.add(em(14,8,4.5,.4),"#f4f7ff",r(-21,F+7,-88,.1+Math.PI/2)),n.add(new De(4,15,4),"#d8cfbf",r(-21+.5,F+7.5,-80,.1)),n.add(new Ei(3.1,9,4),"#4b3a36",r(-21+.5,F+19.5,-80,.1+Math.PI/4)),n.add(new Ei(3.2,3,4),"#f4f7ff",r(-21+.5,F+16.3,-80,.1+Math.PI/4)),[[-2.2,3.2],[0,3.2],[2.2,3.2]].forEach(([X,it])=>{let K=new R(-21+X,F+it,-80.95),ut=new _e(.9,2.2);ut.translate(K.x,K.y,K.z),m.push(ut),o.push({x:K.x,y:K.y,z:K.z+.6,size:3,color:"#ffc77a"})});let H=new Ks(.8,16);H.translate(-21+.5,F+12,-88+10.05),m.push(H),o.push({x:-21+.5,y:F+12,z:-88+10.6,size:3.5,color:"#ffd28a"})}let Tt=[0,1,2,3].map(A=>{let I=new Ei(1,1,14,1,!0),F=I.attributes.position;for(let H=0;H<F.count;H++){if(F.getY(H)>-.49)continue;let X=Math.atan2(F.getZ(H),F.getX(H)),it=.8+.18*Math.sin(X*7+A*2)+.08*Math.sin(X*13+A);F.setX(H,F.getX(H)*it),F.setZ(H,F.getZ(H)*it),F.setY(H,-.5-.06*Math.sin(X*7+A*2))}return I.computeVertexNormals(),I}),It=Tt[0],Bt=[],Vt=(A,I,F,H=.5)=>{let X=Xn+(I<-90?Math.max(0,-I-90)*.06:0);n.add(new Oe(.15*F*.1,.2*F*.1,F*.15,5),"#3a2a20",r(A,X+F*.07,I));for(let it=0;it<4;it++){let K=F*(.3-it*.062),ut=F*(.38-it*.045),St=X+F*(.1+it*.2)+ut/2,_t=Tt[Math.floor(e()*4)];n.add(_t,"#24443a",r(A,St,I,e()*3,K,ut,K)),(it===3||e()<.5+H*.3)&&n.add(Tt[Math.floor(e()*4)],"#cdd6e8",r(A,St+ut*.26,I,e()*3,K*(.55+H*.2),ut*.55,K*(.55+H*.2)))}Bt.push({x:A,z:I,h:F,y:X})};for(let A=0;A<190;A++){let I=-14-Math.pow(e(),.8)*150,F=(e()-.5)*(60+-I*1.4);Math.abs(F-k(I))<(I>-30?16:I>-64?10.5:5.5)||Math.hypot(F-J.x,I-J.z)<8||bt.some(([H,X,,it,,K])=>Math.abs(H-F)<it*.8&&Math.abs(X-I)<K*.9)||Vt(F,I,4+e()*6+(-I>80?3:0),e())}let qt={x:J.x,z:J.z,h:11};{let A=Xn;n.add(new Oe(2.4,2.6,.5,16),"#8b8f9c",r(qt.x,A+.25,qt.z)),n.add(new Oe(2.5,2.5,.12,16),"#f4f7ff",r(qt.x,A+.56,qt.z));for(let F=0;F<5;F++){let H=3.4-F*.62,X=3.4-F*.25,it=A+1.2+F*1.8+X/2;n.add(Tt[F%4],"#1c3628",r(qt.x,it,qt.z,F,H,X,H)),n.add(Tt[(F+1)%4],"#eef3ff",r(qt.x,it+X*.24,qt.z,F+.3,H*.66,X*.55,H*.66))}let I=["#ffd28a","#ff7b6a","#ffe9c2","#8fe0b0","#ffc15a"];for(let F=0;F<120;F++){let H=F/120,X=A+1.4+H*9,it=3.3-H*3.1+.15,K=H*Math.PI*2*6;o.push({x:qt.x+Math.cos(K)*it,y:X,z:qt.z+Math.sin(K)*it,size:1.05,color:I[F%I.length],phase:e()})}[[3,10,"#6a3c16"],[6,7,"#4a2a10"],[9,6,"#3a2008"]].forEach(([F,H,X])=>o.push({x:qt.x,y:A+F,z:qt.z+1.5,size:H,color:X})),o.push({x:qt.x,y:A+11.6,z:qt.z,size:5,color:"#ffe2a0"}),o.push({x:qt.x,y:A+11.6,z:qt.z,size:1.4,color:"#fff6dc"})}W.forEach(({x:A,z:I})=>{let F=Xn;n.add(new Oe(.07,.1,3.6,6),"#20242c",r(A,F+1.8,I)),n.add(new De(.5,.55,.5),"#20242c",r(A,F+3.75,I)),n.add(new De(.62,.12,.62),"#f4f7ff",r(A,F+4.08,I)),o.push({x:A,y:F+3.72,z:I,size:3.6,color:"#ffb85c"}),o.push({x:A,y:F+3.72,z:I,size:.8,color:"#fff3d6"}),n.add(new en(.32,.11,6,14),"#2f5a3c",r(A,F+2.75,I+.12)),n.add(new De(.22,.16,.05),"#a32228",r(A,F+2.45,I+.2))});for(let A=0;A<W.length-1;A++){let I=W[A],F=W[A+1];u([new R(I.x,Xn+3.95,I.z),new R(F.x,Xn+3.95,F.z)],A%2?p:d,.62,.7,.9)}E.uniforms.pools.value=W.map(({x:A,z:I})=>new xt(A,I)),E.uniforms.square.value.set(J.x,J.z),Bt.filter(A=>A.z<-28&&A.z>-118&&Math.abs(A.x-k(A.z))<17).slice(0,10).forEach((A,I)=>{let H=Math.round(A.h*5),X=I%3?p:d;for(let it=0;it<H;it++){let K=it/H,ut=A.y+A.h*(.14+K*.78),St=A.h*.3*(1-K*.85)+.1,_t=K*Math.PI*2*3.5+I;c.push({x:A.x+Math.cos(_t)*St,y:ut,z:A.z+Math.sin(_t)*St,size:.4,color:X[it%X.length],phase:e()})}o.push({x:A.x,y:A.y+A.h*.95,z:A.z,size:1.6,color:"#ffe2a0"})}),[[-6.8,-24,6.5],[10.2,-21,6]].forEach(([A,I,F],H)=>{Vt(A,I,F,.8);let X=Bt[Bt.length-1],it=46;for(let K=0;K<it;K++){let ut=K/it,St=X.y+F*(.14+ut*.78),_t=F*.3*(1-ut*.85)+.1,ft=ut*Math.PI*2*4+H;c.push({x:A+Math.cos(ft)*_t,y:St,z:I+Math.sin(ft)*_t,size:.45,color:(H?p:d)[K%4],phase:e()})}o.push({x:A,y:X.y+F*.95,z:I,size:1.8,color:"#ffe2a0"})});{let A=J.x+4.4,I=J.z+3.2,F=Xn;[[.78,.7],[.56,1.85],[.4,2.7]].forEach(([H,X])=>n.add(new tn(H,28,20),"#f4f7ff",r(A,F+X,I))),n.add(new Ei(.08,.42,8).rotateX(Math.PI/2),"#e07a2c",r(A,F+2.7,I+.55)),[[-.14,2.82],[.14,2.82],[0,2.05],[0,1.82],[0,1.6]].forEach(([H,X])=>n.add(new tn(.05,8,6),"#1b1c22",r(A+H,F+X,I+(X>2.5?.36:.54)))),n.add(new en(.42,.1,8,18).rotateX(Math.PI/2),"#b3262e",r(A,F+2.32,I)),n.add(new De(.2,.6,.08),"#b3262e",r(A+.25,F+2.05,I+.42)),n.add(new Oe(.42,.42,.05,16),"#1b1c22",r(A,F+3.05,I)),n.add(new Oe(.28,.3,.45,16),"#1b1c22",r(A,F+3.3,I)),[-1,1].forEach(H=>n.add(new Oe(.03,.04,1.1,5).rotateZ(H*1),"#4a3326",r(A+H*.95,F+2.15,I)))}for(let A of[-1,1]){let I=null;for(let F=-11;F>-50;F-=2.4){let H=new R(k(F)+A*3.2,Xn,F);if(n.add(new De(.14,1.1,.14),"#4e3a2e",r(H.x,H.y+.55,H.z)),n.add(new De(.2,.12,.2),"#eef3ff",r(H.x,H.y+1.15,H.z)),I){let X=I.distanceTo(H),it=I.clone().add(H).multiplyScalar(.5),K=Math.atan2(H.x-I.x,H.z-I.z);[.45,.85].forEach(ut=>{n.add(new De(.06,.1,X),"#5a4434",r(it.x,it.y+ut,it.z,K)),n.add(new De(.1,.05,X),"#eef3ff",r(it.x,it.y+ut+.07,it.z,K))})}I=H}}{let I=-77.96000000000001,F=Xn;n.add(new De(1.4,2.4,.1),"#5a2a24",r(-20.5,F+1.2,I)),n.add(new en(.42,.13,8,16),"#2f5a3c",r(-20.5,F+1.75,I+.1)),o.push({x:-20.5,y:F+2.9,z:I+.6,size:2.4,color:"#ffc77a"}),h.push({x:-20.5,z:I+1.6,a:0})}{for(let A=0;A<14;A++){let I=y+.05+A/13*(g-y-.1),F=.16+e()*.1;n.add(new tn(1,10,6,0,Math.PI*2,0,Math.PI/2),"#e8eefb",r(I,f-.16,-5.6-e()*.06,e()*3,.28+e()*.12,F,.3))}n.add(new De(g-y+.6,.18,.7),"#8a8478",r((y+g)/2,f-.25,-5.62))}let Zt=ls(new gt(cr(n.parts,!1),eE()));t.add(Zt);let nt=Bs(new sn({map:f0(),toneMapped:!1,transparent:!0}),12),dt=ls(new gt(cr(m.map(A=>{let I=A.index?A.toNonIndexed():A,F=new Re;return F.setAttribute("position",I.attributes.position),F.setAttribute("uv",I.attributes.uv),F}),!1),nt));t.add(dt);let Mt=Hs({map:oi(),opacityDay:.12,order:14,alpha:.85});t.add(Os(o,Mt));let Ut=Hs({map:oi(),blending:Di,rise:.08,opacityDay:.6,order:13,alpha:.32});t.add(Os(a,Ut)),t.add(Os(c,Hs({map:oi(),opacityDay:.35,order:14,alpha:1,twinkle:1}))),t.add(Os(c.map(A=>({...A,size:A.size*3.2})),Hs({map:oi(),opacityDay:.05,order:14,alpha:.28,twinkle:1})));let Rt=Bs(new sn({map:oi(),color:"#ffb25a",transparent:!0,opacity:.5,depthWrite:!1,blending:pn,toneMapped:!1}),12),ct=cr(h.map(({x:A,z:I,a:F})=>{let H=new _e(2.6,2);return H.rotateX(-Math.PI/2),H.rotateY(F),H.translate(A,Xn+.07,I),H}),!1);t.add(ls(new gt(ct,Rt)));let se=[];for(let A=0;A<420;A++){let I=(e()-.5)*2.2,F=.05+Math.pow(e(),1.5)*.9,H=500;se.push({x:Math.sin(I)*Math.cos(F)*H,y:Math.sin(F)*H,z:-Math.cos(I)*Math.cos(F)*H,size:1.2+Math.pow(e(),3)*3.5,color:e()<.2?"#cfe0ff":e()<.3?"#fff0d0":"#ffffff",phase:e()})}let N=Hs({map:oi(),opacityDay:0,order:12,alpha:.9,twinkle:1});t.add(Os(se,N));let ht=Bs(new sn({map:x0(),transparent:!0,depthWrite:!1,toneMapped:!1}),13),et=ls(new gt(new _e(60,15),ht));et.visible=!1,t.add(et);let rt=70,z=[...Array(rt)].map(()=>({x:0,y:-999,z:-419,size:.9+e()*1.4,color:"#000000",phase:e(),age:9,life:1})),tt=Os(z,Hs({map:oi(),opacityDay:0,order:14,alpha:1,twinkle:.6}));t.add(tt);let st=Os([{x:0,y:-999,z:-419,size:1.2,color:"#ff4a3a"},{x:0,y:-999,z:-419,size:4.5,color:"#a01810"}],Hs({map:oi(),opacityDay:0,order:14}));t.add(st);let mt=new te("#ffd27a"),Ft=0,kt=[];for(let A=0;A<200;A++)kt.push({x:y-3+e()*(g-y+6),y:0,z:-5.7-e()*6,size:.05+e()*.05,color:"#ffffff",phase:e(),span:[f-3,v+2.5]});for(let A=0;A<2600;A++){let I=-10-Math.pow(e(),1.3)*90,F=12+-I*.9;kt.push({x:1+(e()-.5)*F*2,y:0,z:I,size:.13+e()*.1,color:"#f2f6ff",phase:e(),span:[Xn,9+-I*.25]})}kt.forEach(A=>{A.y=A.span[0]+e()*(A.span[1]-A.span[0])});let L=Os(kt,Hs({map:oi(),blending:Di,fallSpeed:.9,drift:.35,opacityDay:.85,order:15,alpha:.9}));t.add(L);let T=o.length,Z=0;function ot(A,I,F,H){cs.day.value=F,cs.time.value=I,H&&(cs.scale.value=H*.5),nt.opacity=1-F*.75,w.opacity=1-F,Rt.opacity=.5*(1-F);let X=I%50/15;et.visible=X<1&&F<.9;let it=tt.geometry.attributes.position,K=tt.geometry.attributes.color,ut=st.geometry.attributes.position;if(et.visible){for(et.position.set(220-X*560,86+X*12+Math.sin(X*9)*1.2,-420),ht.opacity=Math.min(1,X*8,(1-X)*8)*(1-F),Ft+=A*26;Ft>=1;){Ft-=1;let ft=z.reduce((zt,O)=>O.age/O.life>zt.age/zt.life?O:zt);ft.x=et.position.x+18+e()*10,ft.y=et.position.y-4+e()*4,ft.age=0,ft.life=1.6+e()*1.6}let St=et.position.x-29.1,_t=et.position.y+2;ut.setXYZ(0,St,_t,-419.5),ut.setXYZ(1,St,_t,-419.6)}else ut.setXYZ(0,0,-999,-419),ut.setXYZ(1,0,-999,-419);ut.needsUpdate=!0,z.forEach((St,_t)=>{St.age+=A,St.y-=A*.8;let ft=St.age<St.life?(1-St.age/St.life)*(1-F):0;it.setXYZ(_t,St.x,ft>0?St.y:-999,-419),K.setXYZ(_t,mt.r*ft,mt.g*ft,mt.b*ft)}),it.needsUpdate=!0,K.needsUpdate=!0,Z+=A}return{group:t,mask:_,update:ot,treeGlows:T}}var co={manilove:{title:"The Man I Love",composer:"George Gershwin",year:1924,file:"the-man-i-love-ampico-209613.mid",recorded:!0,level:1.2,performer:"Adam Carroll",medium:"an Ampico piano roll"},entertainer:{title:"The Entertainer",composer:"Scott Joplin",year:1902,file:"the-entertainer.mid",bpm:84,ftp:"JoplinS/entertainer"},maple:{title:"Maple Leaf Rag",composer:"Scott Joplin",year:1899,file:"maple-leaf-rag.mid",bpm:96,ftp:"JoplinS/maple"},bethena:{title:"Bethena, a Concert Waltz",composer:"Scott Joplin",year:1905,file:"bethena.mid",bpm:144,ftp:"JoplinS/bethena"},elite:{title:"Elite Syncopations",composer:"Scott Joplin",year:1902,file:"elite-syncopations.mid",bpm:88,ftp:"JoplinS/EliteSyncopations"},winners:{title:"The Easy Winners",composer:"Scott Joplin",year:1901,file:"the-easy-winners.mid",bpm:88,ftp:"JoplinS/winners"},search:{title:"Search-Light Rag",composer:"Scott Joplin",year:1907,file:"search-light-rag.mid",bpm:92,ftp:"JoplinS/search"},sunflower:{title:"Sun Flower Slow Drag",composer:"Scott Joplin and Scott Hayden",year:1901,file:"sun-flower-slow-drag.mid",bpm:76,ftp:"JoplinS/sun-flower-slow-drag"},peacherine:{title:"Peacherine Rag",composer:"Scott Joplin",year:1901,file:"peacherine-rag.mid",bpm:88,ftp:"JoplinS/peacherine"},pineapple:{title:"Pine Apple Rag",composer:"Scott Joplin",year:1908,file:"pineapple-rag.mid",bpm:92,ftp:"JoplinS/PineappleRag"},sugarcane:{title:"Sugar Cane",composer:"Scott Joplin",year:1908,file:"sugar-cane.mid",bpm:92,ftp:"JoplinS/sugar-cane"},original:{title:"Original Rags",composer:"Scott Joplin",year:1899,file:"original-rags.mid",bpm:92,ftp:"JoplinS/original"},strenuous:{title:"The Strenuous Life",composer:"Scott Joplin",year:1902,file:"the-strenuous-life.mid",bpm:96,ftp:"JoplinS/TheStrenuousLife"},something:{title:"Something Doing",composer:"Scott Joplin and Scott Hayden",year:1903,file:"something-doing.mid",bpm:90,ftp:"JoplinS/SomethingDoing"},wallstreet:{title:"Wall Street Rag",composer:"Scott Joplin",year:1909,file:"wall-street-rag.mid",bpm:88,ftp:"JoplinS/WallStreetRag"},breeze:{title:"A Breeze from Alabama",composer:"Scott Joplin",year:1902,file:"a-breeze-from-alabama.mid",bpm:92,ftp:"JoplinS/a-breeze-from-alabama"},eugenia:{title:"Eugenia",composer:"Scott Joplin",year:1906,file:"eugenia.mid",bpm:84,ftp:"JoplinS/eugenia"},solace:{title:"Solace, a Mexican Serenade",composer:"Scott Joplin",year:1909,file:"solace.mid",bpm:66,ftp:"JoplinS/solace"},possum:{title:"Possum and Taters",composer:"Charles Hunter",year:1900,file:"possum-and-taters.mid",ftp:"HunterC/PossumAndTaters"},silent:{title:"Silent Night",composer:"Franz Xaver Gruber",year:1818,file:"silent-night-1818.mid",bpm:80,verses:2,festive:!0,ftp:"GruberFX/stille-orig"},comeall:{title:"O Come, All Ye Faithful",composer:"John Francis Wade",year:1751,file:"o-come-all-ye-faithful.mid",bpm:100,verses:2,festive:!0,ftp:"WadeJF/adeste"},midnight:{title:"It Came Upon the Midnight Clear",composer:"Richard Storrs Willis",year:1850,file:"it-came-upon-the-midnight-clear.mid",bpm:76,verses:2,festive:!0,ftp:"WillisRS/carol"},bethlehem:{title:"O Little Town of Bethlehem",composer:"Lewis H. Redner",year:1868,file:"o-little-town-of-bethlehem.mid",bpm:88,verses:2,festive:!0,ftp:"RednerLH/st_louis"},noel:{title:"The First Noel",composer:"Traditional English carol",year:1833,file:"the-first-noel.mid",bpm:100,verses:2,festive:!0,ftp:"Traditional/first_noel"},wenceslas:{title:"Good King Wenceslas",composer:"Traditional, from Piae Cantiones",year:1582,file:"good-king-wenceslas.mid",bpm:104,verses:2,festive:!0,ftp:"Anonymous/GoodKingWenceslas"}},om={grand:"on the grand piano",upright:"on an old upright",rhodes:"on an electric piano",celesta:"on a celesta",synth:"on a little synth piano"},sm=["entertainer","maple","bethena","elite","winners","search","sunflower","peacherine","pineapple","sugarcane","original","strenuous","something","wallstreet","breeze","eugenia","solace","possum"],rm=["silent","comeall","midnight","bethlehem","noel","wenceslas"];function Qc(){return["manilove"]}function am(i,t){if(!(i>=0))return null;let e,n;if(t&&i%3===0)e=rm[i/3%rm.length],n=["celesta","rhodes","synth","grand"][i/3%4];else{let s=t?i-Math.floor(i/3)-1:i;e=sm[s%sm.length],n=["upright","grand","rhodes","synth"][i%4]}return{name:e,piece:co[e],voice:n}}var th=i=>`${i.title}, ${i.composer} (${i.year})${i.performer?`, played by ${i.performer} on ${i.medium}`:""}`;function lm(i){let t=new DataView(i),e=0,n=()=>String.fromCharCode(t.getUint8(e),t.getUint8(e+1),t.getUint8(e+2),t.getUint8(e+3));if(n()!=="MThd")throw new Error("not a MIDI file");let s=t.getUint32(e+4);e+=8;let r=t.getUint16(e+2),o=t.getUint16(e+4);if(o&32768)throw new Error("SMPTE time is not supported");e+=s;let a=[];for(let l=0;l<r&&e<t.byteLength;l++){let c=n(),h=t.getUint32(e+4);e+=8;let d=e+h;if(c!=="MTrk"){e=d;continue}let p=[],u=0,m=0,y=()=>{let g=0,f;do f=t.getUint8(e++),g=g<<7|f&127;while(f&128);return g};for(;e<d;){u+=y();let g=t.getUint8(e);g&128?(m=g,e++):g=m;let f=m&240,v=m&15;if(m===255){let x=t.getUint8(e++),_=y();if(x===81?p.push({tick:u,kind:"tempo",us:t.getUint8(e)<<16|t.getUint8(e+1)<<8|t.getUint8(e+2)}):x===88&&p.push({tick:u,kind:"meter",num:t.getUint8(e),den:2**t.getUint8(e+1)}),e+=_,x===47)break}else if(m===240||m===247)e+=y();else if(f===144||f===128){let x=t.getUint8(e),_=t.getUint8(e+1);e+=2,p.push({tick:u,kind:f===144&&_>0?"on":"off",ch:v,note:x,vel:_})}else if(f===176){let x=t.getUint8(e),_=t.getUint8(e+1);e+=2,x===64?p.push({tick:u,kind:"pedal",ch:v,down:_>=64}):x===67&&p.push({tick:u,kind:"soft",ch:v,down:_>=64})}else f===192||f===208?e+=1:e+=2}e=d,a.push(p)}return{division:o,tracks:a}}function sE(i){let t=i>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function cm(i,t){let{division:e,tracks:n}=i,s=n.flat(),r=s.filter(u=>u.kind==="tempo").sort((u,m)=>u.tick-m.tick);(!r.length||r[0].tick>0)&&r.unshift({tick:0,us:5e5});let o=t?6e7/r[0].us/t:1,a=[],l=0;r.forEach((u,m)=>{m&&(l+=(u.tick-r[m-1].tick)/e*(r[m-1].us/1e6)*o),a.push({tick:u.tick,sec:l,us:u.us})});let c=u=>{let m=a[0];for(let y of a)if(y.tick<=u)m=y;else break;return m.sec+(u-m.tick)/e*(m.us/1e6)*o},h=[],d=[];return n.forEach(u=>{let m=new Map,y=new Map,g=new Map,f=[...u].sort((x,_)=>x.tick-_.tick||(x.kind==="off"?-1:1)),v=[];f.forEach(x=>{x.kind==="pedal"&&(x.down?y.set(x.ch,x.tick):y.has(x.ch)&&(v.push([x.ch,y.get(x.ch),x.tick]),y.delete(x.ch))),x.kind==="soft"&&(x.down?g.set(x.ch,x.tick):g.has(x.ch)&&(d.push([g.get(x.ch),x.tick]),g.delete(x.ch)))}),f.forEach(x=>{let _=`${x.ch}:${x.note}`;if(x.kind==="on"){if(m.has(_)){let b=m.get(_);h.push({...b,off:x.tick})}m.set(_,{on:x.tick,note:x.note,vel:x.vel,ch:x.ch})}else if(x.kind==="off"&&m.has(_)){let b=m.get(_);m.delete(_);let w=x.tick,D=v.find(([M,S,E])=>M===x.ch&&S<=w&&w<E);D&&(w=D[2]),h.push({...b,off:w})}})}),h.sort((u,m)=>u.on-m.on||m.note-u.note),{notes:h,toSec:c,softAt:u=>d.some(([m,y])=>m<=u&&u<y),division:e,all:s}}function hm(i,{lo:t=null,hi:e=null}={}){let{notes:n,toSec:s,softAt:r}=cm(i,null);if(!n.length)return{events:[],duration:0};let o=n.map(p=>p.vel).sort((p,u)=>p-u),a=t??o[Math.floor(o.length*.02)],l=e??o[o.length-1],c=n.map(p=>s(p.on)),h=n.map((p,u)=>{let m=c[u],y=s(p.off),f=.32+.56*Math.max(0,Math.min(1,(p.vel-a)/Math.max(1,l-a)));r(p.on)&&(f*=.86);let v=!0;for(let _=u-1;_>=0&&m-c[_]<.04;_--)if(n[_].note>p.note){v=!1;break}for(let _=u+1;_<n.length&&c[_]-m<.04;_++)if(n[_].note>p.note){v=!1;break}let x=v&&p.note>=60?"melody":p.note<48?"bass":"chord";return{t:m,midi:p.note,velocity:f,length:Math.max(.05,y-m),part:x}}),d=h.reduce((p,u)=>Math.max(p,u.t+u.length),0)+1.2;return{events:h,duration:d}}function um(i,{bpm:t=null,seed:e=7,transpose:n=0}={}){let{notes:s,toSec:r,division:o,all:a}=cm(i,t),l=a.find(g=>g.kind==="meter")||{num:4,den:4},c=o*4*(l.num/l.den);if(!s.length)return{events:[],duration:0};let h=new Map;s.forEach(g=>{let f=h.get(g.on)||[];f.push(g),h.set(g.on,f)});let d=sE(e),p=s[s.length-1].on,u=r(p),m=[];h.forEach((g,f)=>{let v=Math.max(...g.map(D=>D.note)),x=Math.min(...g.map(D=>D.note)),_=f%o===0,b=f%c===0,w=g.length>=3;g.forEach(D=>{let M=.24+.48*(D.vel/127);D.note===v&&g.length>1&&(M+=.07),b?M+=.04:!_&&w&&D.note!==v&&(M-=.07),D.note===x&&D.note<52&&(M+=.03),M*=.95+d()*.1;let S=r(D.on),E=r(D.off),U=B=>{let V=B-(u-3);return V>0?B+V*V*.06:B};S=U(S),E=U(E);let k=D.note===v&&g.length>=1&&D.note>=60?"melody":D.note===x&&D.note<52?"bass":"chord";m.push({t:Math.max(0,S+(d()-.5)*.012),midi:D.note+n,velocity:Math.max(.08,Math.min(1,M)),length:Math.max(.06,(E-S)*.96+(D.on===p?1.6:0)),part:k})})}),m.sort((g,f)=>g.t-f.t);let y=m.reduce((g,f)=>Math.max(g,f.t+f.length),0)+.8;return{events:m,duration:y}}var rE={first:"First author",cofirst:"Co-first author",corresponding:"Corresponding author",coauthor:"Co-author"},oE={paper:"Paper",demo:"Demo",code:"Code",data:"Data"},hr=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),dm=[["a",0],["w",1],["s",2],["e",3],["d",4],["f",5],["t",6],["g",7],["y",8],["h",9],["u",10],["j",11],["k",12],["o",13],["l",14],["p",15],[";",16]],eh=class{constructor(t,e){this.root=t,this.hooks=e,this.title=t.querySelector(".panel-title"),this.sub=t.querySelector(".panel-sub"),this.body=t.querySelector(".panel-body"),this.name=null,t.querySelector(".panel-close").addEventListener("click",()=>e.onClose()),t.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),e.onClose())})}get isOpen(){return!this.root.hidden}open(t){this.name=t;let e={papers:()=>this.buildPapers(),piano:()=>this.buildPiano(),stage:()=>this.buildClone("On stage","Where the questions come from","#about .stage",["h3"]),news:()=>this.buildNews(),about:()=>this.buildAbout(),teaching:()=>this.buildClone("Teaching","Courses at NUS","#teaching",["h3"]),service:()=>this.buildClone("Service","Reviewing & academic community","#service",["h3"])}[t];e&&(this.body.innerHTML="",this.body.scrollTop=0,e(),this.root.dataset.panel=t,this.root.hidden=!1,this.root.offsetWidth,this.root.classList.add("is-open"),this.root.querySelector(".panel-close").focus({preventScroll:!0}))}close(){this.root.classList.remove("is-open"),this.name=null,clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{this.root.classList.contains("is-open")||(this.root.hidden=!0)},320)}head(t,e){this.title.textContent=t,this.sub.textContent=e}buildPapers(){let{papers:t,state:e}=this.hooks.records();this.head("Publications",`${t.length} records, newest at the front`);let n={};t.forEach(r=>r.cats.forEach(o=>{n[o]=(n[o]||0)+1}));let s=[["all","All",t.length],...Object.entries(Wn).map(([r,o])=>[r,o.label,n[r]||0])];this.body.innerHTML=`
      <div class="crate-chips" role="group" aria-label="Filter records">
        ${s.map(([r,o,a])=>`<button type="button" class="crate-chip" data-filter="${r}" aria-pressed="${e.filter===r}" style="--c:${r==="all"?"var(--ink)":Wn[r].color}"><i></i>${hr(o)} <span>${a}</span></button>`).join("")}
      </div>
      <div class="record-card" aria-live="polite"></div>
      <ol class="record-list"></ol>
      <p class="panel-credit">Each record plays a public-domain piece, ragtime${this.hooks.festive?.()?" or a carol":""}, from scores typeset by the Mutopia Project. Piano sound: Salamander Grand Piano, recorded by Alexander Holm (CC BY 3.0).</p>`,this.body.querySelectorAll(".crate-chip").forEach(r=>r.addEventListener("click",()=>this.hooks.onFilter(r.dataset.filter))),this.renderPapers()}renderPapers(){if(this.name!=="papers")return;let{papers:t,order:e,state:n}=this.hooks.records();this.body.querySelectorAll(".crate-chip").forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.filter===n.filter)));let s=this.body.querySelector(".record-card"),r=s.contains(document.activeElement)?document.activeElement.closest("[data-act]")?.dataset.act:null,o=n.current>=0?e[n.current]:null;if(o){let l=Wn[o.cats[0]],c=Object.entries(o.links).map(([d,p])=>`<a class="pill" href="${hr(p)}" target="_blank" rel="noopener">${oE[d]}</a>`).join(""),h=n.playingId===o.id;s.innerHTML=`
        <p class="record-meta"><span class="record-dot" style="--c:${l.color}"></span><b>${hr(o.venue)} ${o.year}</b><span>${rE[o.role]}</span></p>
        <h3>${hr(o.title)}</h3>
        <p class="record-authors">${o.authors}</p>
        ${o.blurb||o.summary?`<p class="record-blurb">${hr(o.blurb||o.summary)}</p>`:""}
        <div class="record-links">${c}</div>
        <div class="record-transport">
          <button type="button" class="transport" data-act="prev" aria-label="Previous record"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 3 5 8l5.5 5"/></svg></button>
          <button type="button" class="transport play" data-act="play">${h?"Lift the needle":"Put it on the turntable"}</button>
          <button type="button" class="transport" data-act="next" aria-label="Next record"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5.5 3 5.5 5-5.5 5"/></svg></button>
        </div>`}else s.innerHTML=`<p class="record-empty">Pick a record from the list, or use the arrow keys to flip through the crate.</p>
        <div class="record-transport"><button type="button" class="transport play" data-act="next">Pull the first record</button></div>`;s.querySelectorAll("[data-act]").forEach(l=>l.addEventListener("click",()=>{let c=l.dataset.act;c==="prev"&&this.hooks.onStep(-1),c==="next"&&this.hooks.onStep(1),c==="play"&&this.hooks.onPlay()})),r&&s.querySelector(`[data-act="${r}"]`)?.focus({preventScroll:!0});let a=this.body.querySelector(".record-list");a.innerHTML=e.map((l,c)=>`<li${!this.hooks.matches(l)?" hidden":""}><button type="button" data-index="${c}" aria-current="${c===n.current}" style="--c:${Wn[l.cats[0]].color}">
        <span class="rl-mark" data-role="${l.role}"></span><span class="rl-name">${hr(l.short||l.title)}</span><span class="rl-venue">${hr(l.venue)} ${l.year}</span></button></li>`).join(""),a.querySelectorAll("button").forEach(l=>l.addEventListener("click",()=>{this.hooks.onPick(Number(l.dataset.index)),this.body.scrollTop+=s.getBoundingClientRect().top-this.body.getBoundingClientRect().top-4;let c=s.querySelector("h3");c&&(c.tabIndex=-1,c.focus({preventScroll:!0}))}))}buildPiano(){this.head("Piano","Click the keys, or play with your keyboard");let t=[["a","C"],["s","D"],["d","E"],["f","F"],["g","G"],["h","A"],["j","B"],["k","C"],["l","D"],[";","E"]],e=[["w",0],["e",1],["t",3],["y",4],["u",5],["o",7],["p",8]];this.body.innerHTML=`
      <div class="keys-legend" aria-hidden="true">
        ${t.map(([n,s])=>`<span class="kw" data-key="${n}"><b>${n.toUpperCase()}</b><small>${s}</small></span>`).join("")}
        ${e.map(([n,s])=>`<span class="kb" data-key="${n}" style="--i:${s}"><b>${n.toUpperCase()}</b></span>`).join("")}
      </div>
      <p class="panel-note">Z and X move down or up an octave.</p>
      <div class="panel-block">
        <h4>On the music desk</h4>
        <p>George Gershwin's 1924 song, as the pianist Adam Carroll recorded it for an Ampico player-piano roll in the late 1920s. The roll's holes were scanned note for note, so the touch, pedalling and rubato are all his. The records in the crate hold ragtime${this.hooks.festive?.()?" and carols":""}, each in its own sound.</p>
        <ol class="setlist">
          ${this.hooks.pianoSet().map((n,s)=>`<li><button type="button" class="set-item" data-act="tune" data-piece="${s}" aria-pressed="false"><span class="set-icon" aria-hidden="true"></span><span class="set-title">${n.title}</span><span class="set-style">${n.performer?`${n.composer}, played by ${n.performer}`:`${n.composer}, ${n.year}`}</span></button></li>`).join("")}
        </ol>
        <p class="panel-credit">Roll: Ampico 209613, scanned by Terry Smythe (kunstderfuge.com, non-commercial use). Piano sound: Salamander Grand Piano, recorded by Alexander Holm (CC BY 3.0).</p>
      </div>
      ${this.hooks.festive?.()?"":`<div class="panel-block">
        <h4>${Vu(this.hooks.records().papers.length)} papers, one tune</h4>
        <p>Each paper plays one note, oldest first. The chords move through C, A minor, F and G as the years change, and voice papers sit highest.</p>
        <button type="button" class="transport play wide" data-act="tune" data-piece="papers">${this.tuneLabel()}</button>
      </div>`}`,this.body.querySelectorAll('[data-act="tune"]').forEach(n=>n.addEventListener("click",()=>this.hooks.onTune(n.dataset.piece==="papers"?"papers":Number(n.dataset.piece||0)))),this.syncTune(this.hooks.tunePlaying(),this.hooks.playingPiece?.()??-1)}tuneLabel(){return"Play my papers"}syncTune(t,e=0){this.body.querySelectorAll('[data-act="tune"]').forEach(n=>{if(n.classList.contains("set-item")){let s=t&&Number(n.dataset.piece)===e;n.setAttribute("aria-pressed",String(s)),n.classList.toggle("is-playing",s)}else n.textContent=t&&e==="papers"?"Stop":this.tuneLabel()})}flashKey(t){let e=this.body.querySelector(`.keys-legend [data-key="${CSS.escape(t)}"]`);e&&(e.classList.add("is-down"),setTimeout(()=>e.classList.remove("is-down"),160))}buildClone(t,e,n,s=[]){this.head(t,e);let r=document.querySelector(n);if(!r)return;let o=r.cloneNode(!0);s.forEach(a=>o.querySelectorAll(a).forEach(l=>l.remove())),o.removeAttribute("id"),o.querySelectorAll("[id]").forEach(a=>a.removeAttribute("id")),this.body.append(o),this.retarget()}buildNews(){this.head("News","Pinned to the corkboard"),document.querySelectorAll("#news .news").forEach(t=>{let e=t.cloneNode(!0);this.body.append(e)}),this.retarget()}buildAbout(){this.head("About","Ph.D. student, National University of Singapore"),["#about .about","#record .record","#contact .contact-mail","#contact .contact-links"].forEach(t=>{let e=document.querySelector(t);if(!e)return;let n=e.cloneNode(!0);n.querySelectorAll("[id]").forEach(s=>s.removeAttribute("id")),this.body.append(n)}),this.retarget()}retarget(){this.body.querySelectorAll('a[href^="#"]').forEach(t=>{let e=t.getAttribute("href").slice(1);this.hooks.hasPaper(e)&&t.addEventListener("click",n=>{n.preventDefault(),this.hooks.onOpenPaper(e)})}),this.body.querySelectorAll('a[href^="http"]').forEach(t=>{t.target="_blank",t.rel="noopener"}),this.body.querySelectorAll(".copy-text").forEach(t=>t.addEventListener("click",()=>this.hooks.onCopy(t)))}};var ld=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Ai=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),nh={home:{target:[3.3,1.2,-.3],pos:[14.3,14.8,27.3]},homeNarrow:{target:[3.3,1.2,-.3],pos:[25.3,17.7,13.7]},papers:{target:[-3.2,1.25,-3.6],pos:[-.2,5.4,2.6]},turntable:{target:[.75,1.55,-4.2],pos:[2.6,4.6,.6]},piano:{target:[1.6,1.45,-.4],pos:[-3.3,4.2,-.1]},stage:{target:[-2.4,2.2,2.3],pos:[3.6,4.2,8.6]},news:{target:[4.7,3.3,-4.8],pos:[3.4,3.8,1.6]},about:{target:[-5.2,2.5,-1.2],pos:[.6,4.6,2]},teaching:{target:[-5.05,1.85,1.65],pos:[.3,3.9,5.2]},service:{target:[0,1.1,4.18],pos:[3.5,4.6,9.6]},window:{target:[.9,3.3,-5.3],pos:[.9,3.4,-1.55],fov:44}},aE=[{go:"papers",title:"Publications",sub:"The record crate",at:[-3.3,1.95,-3.2]},{go:"piano",title:"Piano",sub:"Play it",at:[3.3,2.75,-.2]},{go:"stage",title:"On stage",sub:"The microphone",at:[-2.4,3.95,2.3]},{go:"news",title:"News",sub:"The corkboard",at:[4.7,4.4,-4.8]},{go:"about",title:"About",sub:"The desk",at:[-5.4,3.05,-1.25]},{go:"teaching",title:"Teaching",sub:"The chalkboard",at:[-5.05,2.98,1.65]},{go:"service",title:"Service",sub:"The review table",at:[0,1.55,4.18]},{go:"window",title:"Window",sub:"Look outside",at:[2.62,4.62,-5]}];function fm({host:i,hud:t,papers:e,reduceMotion:n,onMode:s,initialMode:r,festive:o=!1}){let a=matchMedia("(pointer: coarse)").matches,l=new Hc({antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(devicePixelRatio,a?1.5:2)),l.outputColorSpace=mn,l.toneMapping=$l,l.toneMappingExposure=1.05,l.shadowMap.enabled=!0,l.shadowMap.type=Bl,l.shadowMap.autoUpdate=!1,i.append(l.domElement);let c=new Js,h=new Qr(l);c.environment=h.fromScene(new zc,.04).texture,c.environmentIntensity=.32;let d=30,p=1500,u=new gn(d,1,.5,p),m=new kc(u,l.domElement);m.enableDamping=!0,m.dampingFactor=.08,m.enablePan=!1,m.enableZoom=!1,m.rotateSpeed=.5,a&&(m.touches.ONE=null,m.touches.TWO=Bi.DOLLY_ROTATE);let y=E0(),g=[...new Set(e.map(C=>C.year))].sort(),f=X0(e),v=b0(y),x=new URL(`score/${o?"silent-night":"solace"}.webp`,import.meta.url).href,_=S0(y,f.map(C=>({midi:Math.max(...C.pitches)})),{desk:x,onLoad:()=>Mn(1)}),b=M0(y),w=T0(y,e),D=w0(y),M=A0(y),S=P0(y,lE()),E=I0(y),U=k0(y),k=D0(y),B=L0(y),V=U0(y),W=H0(y),J=C0(y),pt=F0(y),j=N0(y),bt=o?K0(y):null;bt?.dress(j),c.add(bt?bt.group:B0(y));let Tt=o?im({window:v.window}):null;Tt&&(c.add(Tt.group),v.window.night.visible=!1,v.window.day.visible=!1);let It=new gt(new _e(v.window.rect.x1-v.window.rect.x0,v.window.rect.y1-v.window.rect.y0),new sn({visible:!1}));It.position.set((v.window.rect.x0+v.window.rect.x1)/2,(v.window.rect.y0+v.window.rect.y1)/2,-5.1),c.add(It);let Bt=C=>new Promise((G,Q)=>{let yt=new Image;yt.onload=()=>G(yt),yt.onerror=Q,yt.src=C}),Vt=e.filter(C=>C.selected&&C.image).slice(-3).reverse(),qt=R0(y,Vt,Bt);c.add(v.group,_.group,b.group,w.group,D.group,M.group,S.group,E.group,U,qt.group,k.group,B.group,V,W.group,J,pt.teaching,pt.service,j.group);let Zt=new ra("#9cc3d8","#4a3424",.85),nt=new Wr("#ffe2bf",1.5),dt=(Wi.x0+Wi.x1)/2-.1;nt.position.set(dt+9,16,9),nt.target.position.set(dt,0,-1),nt.castShadow=!0,nt.shadow.mapSize.set(a?1024:2048,a?1024:2048),Object.assign(nt.shadow.camera,{left:-13.5,right:13.5,top:11,bottom:-11,near:1,far:50}),nt.shadow.bias=-4e-4,nt.shadow.normalBias=.03,nt.shadow.radius=3;let Mt=new Wr("#8fb7ff",.35);Mt.position.set(-8,7,12);let Ut=new Bn("#8fb0ff",7,9,1.8);Ut.position.set(.9,3.4,-4.2);let Rt=new aa("#ffe7c2",70,13,.3,.55,1.3);Rt.position.set(-2.4,7.2,2.3),Rt.target.position.set(-2.4,0,2.3),Rt.castShadow=!0,Rt.shadow.mapSize.set(1024,1024),Rt.shadow.bias=-6e-4,c.add(Zt,nt,nt.target,Mt,Ut,Rt,Rt.target);let ct=new bn({transparent:!0,depthWrite:!1,blending:pn,side:ke,uniforms:{opacity:{value:.07},color:{value:new te("#ffe2b0")}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float opacity; uniform vec3 color; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 1.6); float fade = smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.08, vUv.y); gl_FragColor = vec4(color, opacity * edge * fade * 1.8); }"});ct.opacity=.07,Object.defineProperty(ct,"opacity",{get:()=>ct.uniforms.opacity.value,set:C=>{ct.uniforms&&(ct.uniforms.opacity.value=C)}});let se=new gt(new Oe(.16,1.2,5.6,48,1,!0),ct);se.position.set(-2.4,2.85,2.3),c.add(se);let N=(()=>{let C=ae(256,256),G=C.getContext("2d"),Q=G.createRadialGradient(128,128,0,128,128,128);return Q.addColorStop(0,"rgba(255,226,176,.55)"),Q.addColorStop(.6,"rgba(255,226,176,.18)"),Q.addColorStop(1,"rgba(255,226,176,0)"),G.fillStyle=Q,G.fillRect(0,0,256,256),le(C)})(),ht=new sn({map:N,transparent:!0,blending:pn,depthWrite:!1}),et=new gt(new _e(3,3),ht);et.rotation.x=-Math.PI/2,et.position.set(-2.4,.06,2.3),c.add(et);let rt=140,z=new Float32Array(rt*3),tt=[];for(let C=0;C<rt;C++){let G=Math.random()*Math.PI*2,Q=Math.sqrt(Math.random());tt.push({a:G,r:Q,y:Math.random()*5.4,s:.05+Math.random()*.12,w:Math.random()*6})}let st=new Re;st.setAttribute("position",new Le(z,3));let mt=new Hi({color:"#ffe9c2",size:.045,map:y.fx.glowMap,transparent:!0,opacity:.7,depthWrite:!1,blending:pn}),Ft=new vi(st,mt);c.add(Ft);function kt(C,G){tt.forEach((Q,yt)=>{Q.y+=Q.s*C,Q.y>5.5&&(Q.y=.1);let Lt=.16+(1-Q.y/5.6)*1;z[yt*3]=-2.4+Math.cos(Q.a+Math.sin(G*.3+Q.w)*.4)*Q.r*Lt,z[yt*3+1]=Q.y,z[yt*3+2]=2.3+Math.sin(Q.a+Math.cos(G*.25+Q.w)*.4)*Q.r*Lt}),st.attributes.position.needsUpdate=!0}let L=(()=>{let C=ae(128,128),G=C.getContext("2d");return G.fillStyle="#fff",G.strokeStyle="#fff",G.lineWidth=7,G.lineCap="round",G.beginPath(),G.ellipse(44,96,20,15,-.45,0,7),G.fill(),G.beginPath(),G.moveTo(62,92),G.lineTo(62,22),G.quadraticCurveTo(76,40,98,46),G.stroke(),le(C)})(),T=[];function Z(C,G){let Q=T.find(yt=>!yt.alive);if(!Q){if(T.length>40)return;let yt=new Fi(new _i({map:L,transparent:!0,depthWrite:!1}));yt.scale.setScalar(.32),c.add(yt),Q={sprite:yt},T.push(Q)}Q.alive=!0,Q.age=0,Q.life=2.2+Math.random()*.8,Q.sprite.visible=!0,Q.sprite.material.color.set(G),Q.sprite.position.copy(C).add(new R((Math.random()-.5)*.5,0,(Math.random()-.5)*.5)),Q.drift=new R((Math.random()-.5)*.4,.85+Math.random()*.4,(Math.random()-.5)*.4),Q.phase=Math.random()*6}function ot(C){T.forEach(G=>{if(!G.alive)return;G.age+=C;let Q=G.age/G.life;if(Q>=1){G.alive=!1,G.sprite.visible=!1;return}G.sprite.position.addScaledVector(G.drift,C),G.sprite.position.x+=Math.sin(G.age*3+G.phase)*.004,G.sprite.material.opacity=Math.min(1,Q*6)*(1-Q),G.sprite.material.rotation=Math.sin(G.age*2+G.phase)*.25})}let A=new R(2.4,2.5,.7),I=0,F={night:{hemi:.72,hemiSky:"#a9c4d2",hemiGround:"#4a3424",key:1.35,keyColor:"#ffdfb8",fill:.3,windowGlow:7,windowColor:"#8fb0ff",lamp:22,bulb:3,spot:70,beam:.09,pool:1,dust:.7,glow:1,pendant:13,side:7,fire:13,day:0,exposure:1.08,env:.3},light:{hemi:1.7,hemiSky:"#e6f2ff",hemiGround:"#8c6d4c",key:2.6,keyColor:"#fff4e2",fill:.6,windowGlow:14,windowColor:"#f3f6ff",lamp:0,bulb:.15,spot:0,beam:0,pool:0,dust:0,glow:0,pendant:0,side:0,fire:4,day:1,exposure:1,env:.55}},H=r==="light"?"light":"night",X={...F[H]},it=new te;function K(C){let G=F[H];for(let yt of Object.keys(G))typeof G[yt]=="number"&&(X[yt]=C===null?G[yt]:Ai(X[yt],G[yt],5,C));Zt.intensity=X.hemi,nt.intensity=X.key,Mt.intensity=X.fill,Ut.intensity=X.windowGlow,E.light.intensity=X.lamp,E.bulbMat.emissiveIntensity=X.bulb,Rt.intensity=X.spot,ct.opacity=X.beam,ht.opacity=X.pool,typeof mt<"u"&&(mt.opacity=X.dust),k.light.intensity=X.pendant,B.light.intensity=X.side,y.fx.lamps.forEach(yt=>{yt.mat.emissiveIntensity=yt.off+(yt.on-yt.off)*X.glow}),y.fx.glows.forEach(yt=>{yt.mat.opacity=yt.strength*X.glow}),v.window.day.material.opacity=X.day,l.toneMappingExposure=X.exposure,c.environmentIntensity=X.env;let Q=C===null?1:1-Math.exp(-5*C);Zt.color.lerp(it.set(G.hemiSky),Q),Zt.groundColor.lerp(it.set(G.hemiGround),Q),nt.color.lerp(it.set(G.keyColor),Q),Ut.color.lerp(it.set(G.windowColor),Q)}K(null);function ut(C,G=!1){H=C==="light"?"light":"night",G||s(H),l.shadowMap.needsUpdate=!0,Mn(2)}let St=[],_t=new Map;function ft(C,G,Q={}){let yt=[];C.traverse(Lt=>{if(!Lt.isMesh)return;Lt.userData.kind=Lt.userData.kind||G,Object.assign(Lt.userData,Q,Lt.userData),St.push(Lt);let $t=wt=>{if(!wt||!("emissive"in wt)||wt.emissiveIntensity>1||wt.userData.keep)return wt;let jt=wt.clone();return yt.push(jt),jt};Lt.material=Array.isArray(Lt.material)?Lt.material.map($t):$t(Lt.material)}),_t.set(G,yt)}ft(w.group,"papers"),ft(b.tt,"turntable"),ft(_.group,"piano"),ft(D.group,"stage"),ft(S.group,"news"),ft(M.group,"about"),ft(pt.teaching,"teaching"),ft(pt.service,"service"),ft(qt.group,"frame"),E.hit.forEach(C=>{C.userData.kind="lamp",St.push(C)}),It.userData.kind="window",St.push(It),w.records.forEach(C=>{C.front=C.sleeve.material[4]}),_.keys.forEach(C=>{C.mat=C.mesh.material});let zt=new Xr,O=new xt,Et=null,Pt=-1;function Yt(C){let G=l.domElement.getBoundingClientRect();O.set((C.clientX-G.left)/G.width*2-1,-((C.clientY-G.top)/G.height)*2+1),zt.setFromCamera(O,u);let Q=zt.intersectObjects(St,!1)[0];return Q?Q.object:null}let At=new te("#ffcf8a");function vt(C,G){(_t.get(C)||[]).forEach(Q=>{Q.emissive.copy(At),Q.emissiveIntensity=G})}let Ot=w.records.map(C=>C.paper),Dt={filter:"all",current:-1,pulled:!1,playingId:null},Ce=C=>Dt.filter==="all"||C.cats.includes(Dt.filter);function me(){w.records.forEach((C,G)=>{if(!Ce(C.paper)){C.targetTilt=-.1,C.targetY=-.95;return}Dt.current<0?(C.targetTilt=-.12,C.targetY=0):G<Dt.current?(C.targetTilt=.78,C.targetY=0):G===Dt.current?(C.targetTilt=-.06,C.targetY=Dt.pulled?.95:.3):(C.targetTilt=-.16-Math.min(.1,(G-Dt.current)*.01),C.targetY=0)}),Mn(1.5)}function ve(){return Ot.map((C,G)=>Ce(C)?G:-1).filter(C=>C>=0)}function Fe(C){let G=ve();if(!G.length)return;let Q=G.indexOf(Dt.current);Q=Q<0?C>0?0:G.length-1:(Q+C+G.length)%G.length,kn(G[Q])}function kn(C){he==="papers"&&pe?.limits!=="papers"&&u.position.distanceTo(qi("papers").pos)>.5&&pd("papers"),Dt.current=C,Dt.pulled=!0,me(),$e.renderPapers();let G=$e.body.querySelector(".record-list"),Q=G?.querySelector(`[data-index="${C}"]`);if(Q&&G.scrollHeight>G.clientHeight+2){let yt=Q.offsetTop-G.offsetTop,Lt=yt+Q.offsetHeight;yt<G.scrollTop?G.scrollTop=yt-8:Lt>G.scrollTop+G.clientHeight&&(G.scrollTop=Lt-G.clientHeight+8)}Fs(f.find(yt=>yt.paper.id===Ot[C].id).pitches[0],0,{velocity:.35,length:1})}function un(C){Dt.filter=C,Dt.current>=0&&!Ce(Ot[Dt.current])&&(Dt.current=-1),me(),$e.renderPapers()}let li=new Map,An=new gt(b.vinyl.geometry,b.vinyl.material);An.visible=!1,An.castShadow=!0,c.add(An);let de={spin:0,speed:0,arm:.05,armTarget:.05,flight:null,playBus:null,timer:null};function qn(){if(Dt.current<0)return;let C=Ot[Dt.current];if(Dt.playingId===C.id){Xi();return}Ns(),Xi(!0),zs(),Dt.playingId=C.id,$e.renderPapers();let G=w.records[Dt.current].sleeve.getWorldPosition(new R);de.flight={t:0,start:performance.now(),from:G,to:b.platterWorld(),paper:C},An.visible=!0,he==="papers"&&setTimeout(()=>pd("turntable"),n?0:350),Je(C,"On the turntable"),Mn(12)}function wa(C){li.has(C.id)||li.set(C.id,Gc(C)),b.label.material.map=li.get(C.id),b.label.material.needsUpdate=!0,b.vinyl.visible=!0,b.label.visible=!0,An.visible=!1,de.armTarget=-.5,b.led.material.color.set("#7dffb0"),clearTimeout(de.timer);let G=de.token=(de.token||0)+1;de.timer=setTimeout(async()=>{let Q=am(Ot.findIndex(wt=>wt.id===C.id),o),yt=null;if(Q)try{[,yt]=await Promise.all([ju(2.5),Q.piece.file.endsWith(".mp3")?null:$(Q.name)])}catch{yt=null}if(G!==de.token)return;de.playBus=Sa({vinyl:!0});let Lt=as()+.1,$t=7.6;Q&&Q.piece.file.endsWith(".mp3")?($t=await V0(new URL(`music/${Q.piece.file}`,import.meta.url),Lt,de.playBus).catch(()=>7.6),Je(C,th(Q.piece))):yt?(td(yt.events,Lt,de.playBus,{voice:Q.voice}),$t=yt.duration,Je(C,`${th(Q.piece)}, ${om[Q.voice]}`)):q0(C,g).forEach(wt=>Fs(wt.midi,Lt+wt.t,{velocity:wt.velocity,length:wt.length,out:de.playBus})),de.timer=setTimeout(()=>Xi(),$t*1e3+400)},n?0:700)}function Xi(C=!1){clearTimeout(de.timer),de.token=(de.token||0)+1,de.playBus&&(de.playBus.stop(),de.playBus=null),de.armTarget=.05,b.led.material.color.set("#ff6b4a");let G=Dt.playingId;Dt.playingId=null,!C&&G&&($e.renderPapers(),Je(null)),Mn(3)}let ho=new Map;function hs(C,G=.22,Q=null){let yt=_.keys.get(C);yt&&(ho.set(C,performance.now()+G*1e3),Q&&(yt.mat.emissive.set(Q),yt.mat.emissiveIntensity=yt.black?1.1:.85),Mn(G+.6))}function Aa(C){C<Wc||C>Xc||(Fs(C,0,{velocity:.75}),hs(C,.25,"#ffcf8a"),Z(A,"#ffcf8a"))}let ks=0,Ee={playing:!1,timers:[],bus:null};function zs(){Ee.token=(Ee.token||0)+1,Ee.timers.forEach(clearTimeout),Ee.timers=[],Ee.bus&&(Ee.bus.stop(),Ee.bus=null),Ee.playing&&(Ee.playing=!1,$e.syncTune(!1),t.tune.forEach(C=>{C.setAttribute("aria-pressed","false"),C.querySelector("span").textContent=sh}),Je(null))}let sh="Play my papers",Gs=new Map;function P(C){if(!Gs.has(C)){let G=new URL(`music/${co[C].file}`,import.meta.url),Q=yt=>G.pathname.endsWith(".txt")?yt.text().then(Lt=>Uint8Array.from(atob(Lt.trim()),$t=>$t.charCodeAt(0)).buffer):yt.arrayBuffer();Gs.set(C,fetch(G).then(yt=>{if(!yt.ok)throw new Error(`${yt.status} ${G}`);return Q(yt)}).then(lm)),Gs.get(C).catch(()=>Gs.delete(C))}return Gs.get(C)}async function $(C){let G=co[C];if(G.recorded)return hm(await P(C));let Q=um(await P(C),{bpm:G.bpm,seed:[...C].reduce((yt,Lt)=>yt*31+Lt.charCodeAt(0),7)});if((G.verses||1)>1){let yt=Q.duration-.2,Lt=Q.events.map($t=>({...$t,t:$t.t+yt,velocity:$t.velocity*($t.part==="melody"?1.02:.95)}));return{events:[...Q.events.map($t=>$t.length>yt-$t.t?{...$t,length:Math.max(.1,yt-$t.t-.05)}:$t),...Lt],duration:Q.duration+yt}}return Q}async function at(C){let G=Qc(o)[C]||Qc(o)[0],Q=co[G];Ee.piece=C;let yt=Ee.token=(Ee.token||0)+1;Je(null,th(Q));let Lt;try{[,Lt]=await Promise.all([ju(3),$(G)])}catch{Je(null,"That piece could not be loaded."),zs();return}if(yt!==Ee.token||!Ee.playing)return;Ee.bus=Sa({level:Q.level||1});let $t=as()+.15;td(Lt.events,$t,Ee.bus,{onNote:(jt,Ie)=>{Ee.timers.push(setTimeout(()=>{let Be=jt.part==="melody";hs(jt.midi,Math.min(jt.length,.5)*.85,Be?"#ffcf8a":"#c98f4a"),Be&&Math.random()<.35&&Z(A,["#ffcf8a","#e4574c","#7fd6a0"][Math.floor(Math.random()*3)]),Mn(1)},Math.max(0,(Ie-as())*1e3))),Ee.timers.length>400&&Ee.timers.splice(0,200)}});let wt=$t+Lt.duration;Ee.timers.push(setTimeout(()=>{Ee.bus=null,zs()},(wt+.5-as())*1e3))}function lt(C=0){let G=Ee.playing&&Ee.piece===C;if(Ee.playing&&zs(),G||!Ns())return;if(Xi(!0),he==="home"&&Yn("piano"),C!=="papers"){Ee.playing=!0,$e.syncTune(!0,C),t.tune.forEach($t=>{$t.setAttribute("aria-pressed","true"),$t.querySelector("span").textContent="Stop"}),at(C);return}Ee.playing=!0,Ee.piece="papers",$e.syncTune(!0,"papers"),t.tune.forEach($t=>{$t.setAttribute("aria-pressed","true"),$t.querySelector("span").textContent="Stop"}),Ee.bus=Sa();let Q=.36,yt=as()+.12;f.forEach($t=>{let wt=yt+$t.beat*Q;$t.pitches.forEach(jt=>Fs(jt,wt,{velocity:.72,length:1.5,out:Ee.bus})),$t.bass!==null&&Fs($t.bass,wt,{velocity:.5,length:2.4,out:Ee.bus}),Ee.timers.push(setTimeout(()=>{let jt=Wn[$t.paper.cats[0]].color;$t.pitches.forEach(Be=>hs(Be,Q*.8,jt)),Z(A,jt),$t.bass!==null&&hs($t.bass,Q*2,jt),Je($t.paper,`${$t.beat+1} of ${f.length}`);let Ie=Ot.findIndex(Be=>Be.id===$t.paper.id);Ie>=0&&(w.records[Ie].bob=1),Mn(1)},(wt-as())*1e3))});let Lt=yt+f.length*Q+.1;ed.forEach($t=>Fs($t,Lt,{velocity:.6,length:3.2,out:Ee.bus})),Ee.timers.push(setTimeout(()=>{ed.forEach($t=>hs($t,1.2,"#ffcf8a")),Je(null,`That was all ${f.length} papers.`)},(Lt-as())*1e3)),Ee.timers.push(setTimeout(()=>{Ee.bus=null,zs()},(Lt-as()+3.2)*1e3))}let q=M.screenCanvas.getContext("2d"),Ct=M.screenCanvas.width,Wt=M.screenCanvas.height,Nt={x:18,y:44,w:Ct-36,h:Wt-62},re=["#0b1517","#12343a","#1f5f63","#3f9a8c","#8fd0a5","#f1dc8a","#fff4cf"].map(C=>[1,3,5].map(G=>parseInt(C.slice(G,G+2),16))),ce=C=>{let G=Math.max(0,Math.min(.999,C))*(re.length-1),Q=Math.floor(G),yt=G-Q,Lt=re[Q],$t=re[Q+1];return`rgb(${Lt.map((wt,jt)=>Math.round(wt+($t[jt]-wt)*yt)).join(",")})`};function ie(){q.fillStyle="#0a1214",q.fillRect(0,0,Ct,Wt),q.fillStyle="#16262a",q.fillRect(0,0,Ct,30),["#ff6b5a","#f5c14d","#59c879"].forEach((C,G)=>{q.fillStyle=C,q.beginPath(),q.arc(18+G*18,15,5,0,7),q.fill()}),q.fillStyle="#9fb7b2",q.font=`500 14px ${Gi}`,q.fillText("Live spectrogram",84,20),q.fillStyle=ce(0),q.fillRect(Nt.x,Nt.y,Nt.w,Nt.h)}ie();let Me=new Uint8Array(512),Ue=new Uint8Array(1024),We=0,Xe=0,He=0,ne=3;function Ze(C,G){C-Xe<1/30||(Xe=C,Pe(Math.max(G,1/30)),M.screenTex.needsUpdate=!0)}function Pe(C){q.drawImage(M.screenCanvas,Nt.x+ne,Nt.y,Nt.w-ne,Nt.h,Nt.x,Nt.y,Nt.w-ne,Nt.h);let G=z0(),Q=!1;if(G){G.getByteFrequencyData(Me),G.getByteTimeDomainData(Ue);let Lt=0;for(let $t=0;$t<Ue.length;$t++){let wt=(Ue[$t]-128)/128;Lt+=wt*wt}He=Math.sqrt(Lt/Ue.length),Q=He>.004}We+=C*2;let yt=Math.max(0,Math.sin(We*2.1)*Math.sin(We*.73+1));for(let Lt=0;Lt<Nt.h;Lt+=2){let $t=1-Lt/Nt.h,wt;if(Q){let jt=Math.floor(Math.pow($t,2.2)*200);wt=Me[jt]/255}else{let jt=$t*8e3;wt=[520+Math.sin(We)*180,1500+Math.sin(We*.7)*400,2600].reduce((Be,hn,on)=>Be+Math.exp(-((jt-hn)**2)/(2*(120+on*60)**2))*(.8-on*.18),0),wt*=.35+.65*(.5+.5*Math.cos(jt/(140+yt*60)*Math.PI*2)),wt=wt*(.15+yt*1.05)+.07*Math.random()}q.fillStyle=ce(wt),q.fillRect(Nt.x+Nt.w-ne,Nt.y+Lt,ne,2)}}for(let C=0;C<Nt.w/ne;C++)Pe(1/30);M.screenTex.needsUpdate=!0;function Je(C,G=""){let Q=t.caption;if(!C&&!G){Q.classList.remove("is-on");return}Q.innerHTML=C?`<span class="cap-dot" style="--c:${Wn[C.cats[0]].color}"></span><b>${ih(C.short||C.title)}</b><span>${ih(C.venue)} ${C.year}</span>${G?`<em>${ih(G)}</em>`:""}`:`<b>${ih(G)}</b>`,Q.classList.add("is-on")}let us=aE.map(C=>{let G=document.createElement("button");return G.type="button",G.className="studio-label",G.dataset.go=C.go,G.innerHTML=`<i class="label-dot" aria-hidden="true"></i><span class="label-tip"><b>${C.title}</b><span>${C.sub}</span></span>`,G.addEventListener("click",()=>Yn(C.go)),G.addEventListener("pointerenter",()=>{Et=C.go}),G.addEventListener("pointerleave",()=>{Et=null}),t.labels.append(G),{el:G,at:new R(...C.at),go:C.go}}),$e=new eh(t.panel,{records:()=>({papers:Ot,order:Ot,state:Dt}),matches:Ce,onFilter:un,onStep:Fe,onPick:kn,onPlay:qn,onTune:C=>lt(C),pianoSet:()=>Qc(o).map(C=>co[C]),playingPiece:()=>Ee.playing?Ee.piece:-1,tunePlaying:()=>Ee.playing,festive:()=>o,onClose:()=>Yn("home"),hasPaper:C=>Ot.some(G=>G.id===C),onOpenPaper:C=>ds(C),onCopy:C=>t.copy(C)});function ds(C){let G=Ot.findIndex(Q=>Q.id===C);G<0||(Ce(Ot[G])||(Dt.filter="all"),Yn("papers",{keepPanel:!1}),kn(G))}let he="home",pe=null,Rn=!1,qe={x:0,y:0,tx:0,ty:0},Qe={distance:1.05,offsetX:0,offsetY:0},uo=()=>Te.w<900?"homeNarrow":"home",ci={};v.group.updateWorldMatrix(!0,!0);function Ra(C){if(ci[C])return ci[C];let G=new R(...nh[C].target),Q=new R(...nh[C].pos).sub(G),yt=Q.length();Q.normalize();let Lt=new R().crossVectors(u.up,Q).normalize(),$t=new R().crossVectors(Q,Lt),wt=[],jt=0;return v.group.traverse(Ie=>{let Be=Ie.isMesh&&Ie.geometry?.getAttribute("position");if(!Be)return;let hn=new R;for(let on=0;on<Be.count;on++){hn.fromBufferAttribute(Be,on).applyMatrix4(Ie.matrixWorld).sub(G);let Zn=hn.dot(Q);wt.push([hn.dot(Lt),-hn.dot($t),Zn]),jt=Math.max(jt,Zn)}}),ci[C]={dist:yt,pts:wt,nearest:jt}}let rh=Ra("home").dist,pm=Ra("home").nearest;function Ca(C,G="home"){let Q=Te.h/(2*Math.tan(os.degToRad(d/2))),yt=1/0,Lt=-1/0,$t=1/0,wt=-1/0;for(let[jt,Ie,Be]of Ra(G).pts){let hn=Q/(C-Be);yt=Math.min(yt,jt*hn),Lt=Math.max(Lt,jt*hn),$t=Math.min($t,Ie*hn),wt=Math.max(wt,Ie*hn)}return{left:yt,right:Lt,top:$t,bottom:wt,width:Lt-yt,height:wt-$t}}function cd(){if(Te.w>=900){let Zn=i.getBoundingClientRect(),Fn=t.root.querySelector(".studio-enter")?.getBoundingClientRect(),hi=24,uh=Math.max(hi+180,Math.min(Te.h-24,(Fn?.top??Zn.bottom-76)-Zn.top-14)),an=Math.max(240,Te.w-48),Hn=uh-hi,ui=Math.max(.45,Te.w/Te.h),Ri=Math.pow(Math.max(1,1.2/ui),.8)*1.05,Ci=rh*Ri/1.18,yo=pm+1,ms=rh*8;for(let wd=0;wd<22;wd++){let dh=(yo+ms)/2,Ad=Ca(dh);Ad.width>an||Ad.height>Hn?yo=dh:ms=dh}let Td=Math.max(Ci,ms*1.01),Na=Ca(Td);Qe.distance=Td/rh,Qe.offsetX=(Na.left+Na.right)/2,Qe.offsetY=Te.h/2+(Na.top+Na.bottom)/2-(hi+uh)/2,u.far=p;return}let C=i.getBoundingClientRect(),G=t.root.querySelector(".studio-id")?.getBoundingClientRect(),Q=t.root.querySelector(".studio-dock")?.getBoundingClientRect(),yt=Math.max(24,(G?.bottom??C.top+120)-C.top+14),Lt=Math.min(Te.h-24,(Q?.top??C.bottom-180)-C.top-14),$t=Math.max(120,Lt-yt),wt=Math.max(120,Te.w-24),jt=Ra("homeNarrow"),Ie=jt.nearest+1,Be=jt.dist*10;for(let Zn=0;Zn<24;Zn++){let Fn=(Ie+Be)/2,hi=Ca(Fn,"homeNarrow");hi.width>wt||hi.height>$t?Ie=Fn:Be=Fn}let hn=Be*1.02,on=Ca(hn,"homeNarrow");Qe.distance=hn/jt.dist,Qe.offsetX=(on.left+on.right)/2,Qe.offsetY=Te.h/2+(on.top+on.bottom)/2-(yt+Lt)/2,u.far=Math.max(p,hn*1.6+30)}let Nn={x:.9,eye:5.2,look:1.2,fov:36},Cn="front",hd=[];v.group.traverse(C=>{C.isMesh&&hd.push(C)});let ud=new Xr,ur=new gn(Nn.fov,1,.1,200),fo=null,Ke={goal:0,now:0,min:0,max:0};function mm(){let C=`${Te.w}x${Te.h}`;if(fo?.key!==C){ur.aspect=Te.w/Te.h,ur.updateProjectionMatrix();let jt=[[-1,-1],[1,-1],[-1,1],[1,1],[0,1],[-1,0],[1,0],[0,-1],[-.5,1],[.5,1],[-1,.5],[1,.5],[-.5,-1],[.5,-1]],Ie=(an,Hn,ui)=>(ur.position.set(an,Nn.eye,Hn),ur.lookAt(an,ui,-5),ur.updateMatrixWorld(),jt.every(([Ri,Ci])=>(ud.setFromCamera({x:Ri*.99,y:Ci*.99},ur),ud.intersectObjects(hd,!1).length>0))),Be=-2.5,hn=30;for(let an=0;an<22;an++){let Hn=(Be+hn)/2;Ie(Nn.x,Hn,Nn.look)?Be=Hn:hn=Hn}let on=Be-.2,Zn=1,Fn=[],hi=an=>Nn.look+Math.max(0,(on-an)/(on-Zn))*1.05;for(let an=0;an<=Wi.x1-.8-Nn.x+1e-6;an+=.35){let Hn=Nn.x+an,ui=on;if(!Ie(Hn,on,hi(on))){if(!Ie(Hn,Zn,hi(Zn)))break;let Ri=Zn,Ci=on;for(let yo=0;yo<14;yo++){let ms=(Ri+Ci)/2;Ie(Hn,ms,hi(ms))?Ri=ms:Ci=ms}ui=Ri-.1}Fn.push({off:an,z:Math.min(on,ui)})}for(let an=1;an<Fn.length;an++)Fn[an].z=Math.min(Fn[an].z,Fn[an-1].z);fo={key:C,z0:on,path:Fn,lookY:hi,min:-(()=>{let an=Nn.x-(Wi.x0+1.4),Hn=0,ui=Math.max(0,an);if(Ie(Nn.x-ui,on,Nn.look))return ui;for(let Ri=0;Ri<18;Ri++){let Ci=(Hn+ui)/2;Ie(Nn.x-Ci,on,Nn.look)?Hn=Ci:ui=Ci}return Hn})(),max:Fn.length?Fn[Fn.length-1].off:0},Ke.min=fo.min,Ke.max=fo.max,Ke.goal=os.clamp(Ke.goal,Ke.min,Ke.max),Ke.now=os.clamp(Ke.now,Ke.min,Ke.max)}let{z0:G,path:Q,lookY:yt}=fo,Lt=Ke.now,$t=G;if(Lt>0&&Q.length>1){let jt=Math.min(Q.length-2,Math.floor(Lt/.35)),Ie=Math.min(1,(Lt-Q[jt].off)/.35);$t=Q[jt].z+(Q[jt+1].z-Q[jt].z)*Ie}let wt=Nn.x+Lt;return{pos:new R(wt,Nn.eye,$t),target:new R(wt,yt($t),-5)}}let Pa=()=>he==="home"&&Cn==="front";function Ia(C){Ke.goal=os.clamp(Ke.goal+C,Ke.min,Ke.max),Mn(1)}let oh=()=>2*Math.max(2,u.position.z+5)*Math.tan(os.degToRad(u.fov/2))/Te.h,Da=C=>C==="home"&&Cn==="front"?Nn.fov:C==="window"&&Te.w<700?64:nh[C]?.fov||d;function dd(C){Cn=C==="overview"?"overview":"front",t.root.dataset.home=Cn;let G=Cn==="front",Q=t.root.querySelector(".hint-mouse"),yt=t.root.querySelector(".hint-touch");Q&&(Q.textContent=G?"Drag sideways to move. The brass dots open things.":"Drag to look around. The brass dots open things."),yt&&(yt.textContent=G?"Tap a place to step closer. Two fingers slide along the room.":"Tap a place to step closer. Two fingers turn the room.");let Lt=t.root.querySelector("[data-view-toggle]");Lt&&(Lt.setAttribute("aria-pressed",String(Cn==="overview")),Lt.querySelector(".vt-label").textContent=Cn==="overview"?"Front view":"Explore in 3D",Lt.title=Cn==="overview"?"Face the window again":"See the whole room and turn it around"),Yn("home")}function fd(C){let G=qi(C),Q=new Rs().setFromVector3(G.pos.clone().sub(G.target)),yt=C==="home"&&Cn==="front";if(m.enableRotate=!yt,yt){m.minAzimuthAngle=-1/0,m.maxAzimuthAngle=1/0,m.minPolarAngle=0,m.maxPolarAngle=Math.PI;return}let Lt=C==="home"?.55:.4;m.minAzimuthAngle=Q.theta-Lt,m.maxAzimuthAngle=Q.theta+Lt,m.minPolarAngle=Math.max(.35,Q.phi-.35),m.maxPolarAngle=Math.min(1.42,Q.phi+.25)}function gm(C){if(C==="home")return Qe.distance;if(C==="window")return 1;let G=Math.max(.45,Te.w/Te.h);return Math.pow(Math.max(1,1.05/G),.85)}function qi(C){if(C==="home"&&Cn==="front")return mm();let G=nh[C==="home"?uo():C],Q=new R(...G.target);return{pos:new R(...G.pos).sub(Q).multiplyScalar(gm(C)).add(Q),target:Q}}function Yn(C,G={}){if(C==="lamp"){ut(H==="night"?"light":"night");return}if((C==="piano"||C==="papers"||C==="turntable")&&Ku(),C==="turntable"){if(Dt.current>=0){qn();return}C="papers"}C==="frame"&&(C="papers"),C==="home"&&cd();let Q=qi(C);he=C;let yt=n?0:C==="home"?1.1:1.25;pe={t:0,start:performance.now(),dur:yt,fromPos:u.position.clone(),fromTarget:m.target.clone(),fromFov:u.fov,fov:Da(C),limits:C,...Q},m.enabled=!1,m.minAzimuthAngle=-1/0,m.maxAzimuthAngle=1/0,m.minPolarAngle=0,m.maxPolarAngle=Math.PI,C==="home"||C==="window"?($e.close(),Dt.pulled=!1,me()):C in{papers:1,piano:1,stage:1,news:1,about:1,teaching:1,service:1}&&($e.open(C),C==="papers"&&Dt.current<0?Fe(1):C==="papers"?(Dt.pulled=!0,me(),$e.renderPapers()):(Dt.pulled=!1,me())),t.root.dataset.view=C;let Lt=!Ee.playing&&!Dt.playingId;C==="window"&&Lt?(Je(null,o?"Snow on the village. Click the window again to step back.":"The city from the studio. Click the window again to step back."),Rn=!0):Rn&&C!=="window"&&(Rn=!1,Lt&&Je(null)),t.root.dataset.home=Cn,md(),Mn(yt+.5)}function pd(C){let G=qi(C),Q=n?0:1.1;pe={t:0,start:performance.now(),dur:Q,fromPos:u.position.clone(),fromTarget:m.target.clone(),fromFov:u.fov,fov:Da(C),limits:C,...G},m.enabled=!1,m.minAzimuthAngle=-1/0,m.maxAzimuthAngle=1/0,m.minPolarAngle=0,m.maxPolarAngle=Math.PI}function md(){let C=he!=="home"&&he!=="window",G=Te.w>=900,Q=he==="home"&&Cn==="overview";qe.tx=C&&G?Math.min(460,Te.w*.36)/2:Q?Qe.offsetX:0,qe.ty=C&&!G?Te.h*.22:Q?Qe.offsetY:0}let fs=null,ps=new Map;l.domElement.addEventListener("pointerdown",C=>{fs={x:C.clientX,y:C.clientY,t:performance.now(),lastX:C.clientX},C.pointerType==="touch"&&ps.set(C.pointerId,C.clientX),Ns()});let gd=C=>ps.delete(C.pointerId);l.domElement.addEventListener("pointercancel",gd),window.addEventListener("pointerup",gd),l.domElement.addEventListener("pointermove",C=>{if(Pa()&&!pe&&!$n&&(C.pointerType==="touch"?(ps.has(C.pointerId)&&ps.size>=2&&Ia(-(C.clientX-ps.get(C.pointerId))/ps.size*oh()),ps.has(C.pointerId)&&ps.set(C.pointerId,C.clientX)):fs&&C.buttons&&(Ia(-(C.clientX-fs.lastX)*oh()),fs.lastX=C.clientX)),C.pointerType==="touch")return;let G=Yt(C),Q=G?G.userData.kind:null;Et=Q,Pt=Q==="papers"&&G.userData.paperId?Ot.findIndex(yt=>yt.id===G.userData.paperId):-1,l.domElement.style.cursor=Q?"pointer":"grab",Mn(.4)}),l.domElement.addEventListener("pointerleave",()=>{Et=null,Pt=-1}),l.domElement.addEventListener("pointerup",C=>{if(!fs)return;let G=Math.hypot(C.clientX-fs.x,C.clientY-fs.y);if(fs=null,G>6)return;let Q=Yt(C);if(!Q){he!=="home"&&Te.w>=900&&Yn("home");return}let yt=Q.userData.kind;if(yt==="piano"&&Q.userData.midi){Aa(Q.userData.midi),he!=="piano"&&Yn("piano");return}if(yt==="papers"&&Q.userData.paperId){let Lt=Ot.findIndex($t=>$t.id===Q.userData.paperId);he!=="papers"&&Yn("papers"),Lt===Dt.current&&he==="papers"?qn():kn(Lt);return}if(yt==="frame"&&Q.userData.paperId){ds(Q.userData.paperId);return}if(yt==="window"&&he==="window"){Yn("home");return}Yn(yt)}),l.domElement.addEventListener("wheel",C=>{!Pa()||pe||$n||Math.abs(C.deltaX)<=Math.abs(C.deltaY)||(C.preventDefault(),Ia(C.deltaX*oh()*.6))},{passive:!1});let ym=()=>{let C=document.activeElement;return C&&(C.tagName==="INPUT"||C.tagName==="TEXTAREA"||C.isContentEditable)},ah=new Set;window.addEventListener("keydown",C=>{if(!mo||ym()||C.metaKey||C.ctrlKey||C.altKey)return;if(C.key==="Escape"&&he!=="home"){Yn("home");return}if(he==="papers"&&(C.key==="ArrowRight"||C.key==="ArrowDown")){C.preventDefault(),Fe(1);return}if(he==="papers"&&(C.key==="ArrowLeft"||C.key==="ArrowUp")){C.preventDefault(),Fe(-1);return}if(he==="papers"&&C.key==="Enter"&&document.activeElement===document.body){qn();return}if(Pa()&&(C.key==="ArrowLeft"||C.key==="ArrowRight")&&document.activeElement===document.body){C.preventDefault(),Ia(C.key==="ArrowRight"?1.4:-1.4);return}let G=C.key.toLowerCase();if(G==="z"){ks=Math.max(-1,ks-1);return}if(G==="x"){ks=Math.min(1,ks+1);return}let Q=dm.find(([yt])=>yt===G);!Q||C.repeat||ah.has(G)||(ah.add(G),Aa(60+Q[1]+ks*12),$e.flashKey(G))}),window.addEventListener("keyup",C=>ah.delete(C.key.toLowerCase())),t.go.forEach(C=>C.addEventListener("click",G=>{G.preventDefault(),Yn(C.dataset.go)}));let po=t.root.querySelector("[data-view-toggle]");po?.addEventListener("click",()=>{lh(!0),dd(Cn==="front"?"overview":"front")});let yd="studio-3d-tip-v1",xd=0;function lh(C){if(clearTimeout(xd),po?.classList.remove("is-tipping"),C)try{localStorage.setItem(yd,"1")}catch{}}function _d(){if(!(!po||po.hidden||Cn!=="front"||he!=="home")){try{if(localStorage.getItem(yd))return}catch{}po.classList.add("is-tipping"),xd=setTimeout(()=>lh(!1),8e3),window.addEventListener("pointerdown",()=>lh(!1),{once:!0})}}t.tune.forEach(C=>C.addEventListener("click",()=>lt(0)));let Te={w:1,h:1};function ch(){let C=i.getBoundingClientRect();if(Te.w=Math.max(1,C.width),Te.h=Math.max(1,C.height),l.setSize(Te.w,Te.h,!1),u.aspect=Te.w/Te.h,cd(),md(),pe){let G=performance.now(),Q=Math.max(0,pe.dur-(G-pe.start)/1e3);Object.assign(pe,qi(pe.limits||he),{start:G,dur:Q,fromPos:u.position.clone(),fromTarget:m.target.clone()})}else{let G=qi(he);u.position.copy(G.pos),m.target.copy(G.target),u.fov=Da(he)}u.updateProjectionMatrix(),Mn(.5)}new ResizeObserver(ch).observe(i);let xm=new ResizeObserver(()=>{he==="home"&&ch()});for(let C of t.root.querySelectorAll(".studio-id, .studio-dock"))xm.observe(C);let mo=!0;new IntersectionObserver(([C])=>{mo=C.isIntersecting,mo&&Mn(1)},{threshold:.02}).observe(i);let hh=!1,vd=new ca;function Mn(){!hh&&mo&&!document.hidden&&(hh=!0,vd.getDelta(),requestAnimationFrame(Md))}m.addEventListener("change",()=>Mn(.6)),document.addEventListener("visibilitychange",()=>{document.hidden||Mn(1)});function _m(C,G=.016){j.update?.(G);let Q=yt=>.5*Math.sin(C*9.1+yt)+.3*Math.sin(C*14.7+yt*1.3)+.2*Math.sin(C*23.3+yt*.7);j.flames.forEach(yt=>{let Lt=Q(yt.phase);yt.sprite.scale.set(yt.w*(1+.1*Math.sin(C*6+yt.phase)),yt.h*(.9+.22*Lt),1),yt.sprite.material.opacity=.78+.2*Lt,yt.sprite.material.rotation=.06*Math.sin(C*5+yt.phase)}),j.candles.forEach((yt,Lt)=>{yt.scale.set(.09,.17*(1+.1*Q(Lt*2.1)),1)}),j.light.intensity=X.fire*(.88+.14*Q(.4)),j.glowMat.opacity=(.22+.3*X.glow)*(.9+.1*Q(2.2)),j.emberMat&&(j.emberMat.emissiveIntensity=2.1+.5*Q(5.3))}let Ed=-1;function bd(){let C=new Date,G=C.getHours()*60+C.getMinutes();G!==Ed&&(Ed=G,W.minute.rotation.z=-(C.getMinutes()/60)*Math.PI*2,W.hour.rotation.z=-((C.getHours()%12+C.getMinutes()/60)/12)*Math.PI*2)}bd();let La=new R;t.root.dataset.home=Cn,u.fov=Da("home");let Sd=qi("home");u.position.copy(Sd.pos),m.target.copy(Sd.target),fd("home");let $n=n?null:{start:performance.now(),dur:2400};$n||setTimeout(_d,1200);let Ua={};function Md(){let C=Math.min(.05,vd.getDelta()),G=performance.now()/1e3;if($n){$n.t=(performance.now()-$n.start)/$n.dur;let wt=ld(Math.min(1,$n.t)),jt=qi("home"),Ie=Cn==="front"?jt.pos.clone().add(new R(0,1.4,11)):jt.pos.clone().sub(jt.target).multiplyScalar(1.35).applyAxisAngle(new R(0,1,0),.35).add(jt.target).add(new R(0,3,0));u.position.lerpVectors(Ie,jt.pos,wt),m.target.copy(jt.target),$n.t>=1&&($n=null,setTimeout(_d,600))}else if(pe){pe.t=pe.dur?(performance.now()-pe.start)/(pe.dur*1e3):1;let wt=ld(Math.min(1,pe.t));if(u.position.lerpVectors(pe.fromPos,pe.pos,wt),m.target.lerpVectors(pe.fromTarget,pe.target,wt),pe.fov&&u.fov!==pe.fov&&(u.fov=pe.fromFov+(pe.fov-pe.fromFov)*wt,u.updateProjectionMatrix()),pe.t>=1){let jt=pe.limits||he;pe=null,m.enabled=!0,fd(jt)}}if(Pa()&&!pe&&!$n&&Math.abs(Ke.goal-Ke.now)>1e-4){Ke.now=Ai(Ke.now,Ke.goal,9,C),Math.abs(Ke.goal-Ke.now)<.001&&(Ke.now=Ke.goal);let wt=qi("home");u.position.copy(wt.pos),m.target.copy(wt.target),l.shadowMap.needsUpdate=!0}m.update(),qe.x=Ai(qe.x,qe.tx,6,C),qe.y=Ai(qe.y,qe.ty,6,C),Math.abs(qe.x)>.5||Math.abs(qe.y)>.5?u.setViewOffset(Te.w,Te.h,qe.x,qe.y,Te.w,Te.h):u.clearViewOffset(),K(C);for(let wt of["papers","turntable","piano","stage","news","about","teaching","service","frame"]){let jt=Et===wt&&he==="home"?.16:0;Ua[wt]=Ai(Ua[wt]||0,jt,10,C),(Ua[wt]>.002||jt)&&vt(wt,Ua[wt])}let Q=!1;if(w.records.forEach((wt,jt)=>{let Ie=wt.targetY+(he==="papers"&&jt===Pt&&jt!==Dt.current?.12:0)+(wt.bob||0)*.35;wt.bob&&(wt.bob=Math.max(0,wt.bob-C*2.2));let Be=Ai(wt.pivot.rotation.x,wt.targetTilt,9,C),hn=Ai(wt.lift.position.y,Ie,9,C);(Math.abs(Be-wt.pivot.rotation.x)>1e-4||Math.abs(hn-wt.lift.position.y)>1e-4)&&(Q=!0),wt.pivot.rotation.x=Be,wt.lift.position.y=hn}),de.flight){let wt=de.flight;wt.t=n?1:(performance.now()-wt.start)/1e3;let jt=ld(Math.min(1,wt.t));An.position.lerpVectors(wt.from,wt.to,jt),An.position.y+=Math.sin(jt*Math.PI)*1.6,An.rotation.set((1-jt)*Math.PI/2,jt*3,0),wt.t>=1&&(de.flight=null,wa(wt.paper)),Q=!0}if(de.speed=Ai(de.speed,Dt.playingId?3.5:0,2.5,C),b.spin.rotation.y-=de.speed*C,de.arm=Ai(de.arm,de.armTarget,3,C),b.armSwing.rotation.y=de.arm,Dt.playingId&&de.playBus&&(I-=C,I<=0)){I=.35+Math.random()*.3;let wt=b.speakers[Math.random()<.5?0:1].getWorldPosition(new R);Z(wt.add(new R(0,.9,.3)),Wn[Ot.find(jt=>jt.id===Dt.playingId).cats[0]].color)}ot(C),kt(C,G);let yt=1+Math.min(.12,He*1.4);b.speakers.forEach(wt=>{wt.scale.setScalar(yt)});let Lt=performance.now();_.keys.forEach((wt,jt)=>{let Ie=ho.get(jt)||0,Be=Lt<Ie?.075:0;wt.pivot.rotation.z=Ai(wt.pivot.rotation.z,Be,30,C),wt.mat.emissiveIntensity>0&&Lt>Ie&&(wt.mat.emissiveIntensity=Ai(wt.mat.emissiveIntensity,0,6,C)),wt.mat.emissiveIntensity<.01&&(wt.mat.emissiveIntensity=0)}),Ze(G,C),bd(),_m(G,C),bt&&bt.update(C,G,X.glow),Tt&&Tt.update(C,G,X.day,Te.h*l.getPixelRatio());let $t=he==="home"&&!$n&&Te.w>=700;us.forEach(wt=>{La.copy(wt.at).project(u);let jt=(La.x*.5+.5)*Te.w,Ie=(-La.y*.5+.5)*Te.h,Be=$t&&La.z<1&&jt>40&&jt<Te.w-40&&Ie>70&&Ie<Te.h-60;wt.el.style.transform=`translate(${jt.toFixed(1)}px, ${Ie.toFixed(1)}px)`,wt.el.classList.toggle("is-shown",Be),wt.el.classList.toggle("is-hover",Et===wt.go),wt.el.tabIndex=Be?0:-1}),(Q||pe)&&(l.shadowMap.needsUpdate=!0),l.render(c,u),mo&&!document.hidden?requestAnimationFrame(Md):hh=!1}ch(),l.shadowMap.needsUpdate=!0,Mn(3);let go={setMode:C=>ut(C,!0),setHome:dd,go:Yn,renderer:l};return new URLSearchParams(location.search).has("debug")&&(go.scene=c,go.camera=u,go.pan=Ke,go.look=(C,G,Q=d)=>{$n=null,pe=null,m.enabled=!0,m.minAzimuthAngle=-1/0,m.maxAzimuthAngle=1/0,m.minPolarAngle=0,m.maxPolarAngle=Math.PI,u.position.set(...C),m.target.set(...G),u.fov=Q,u.updateProjectionMatrix(),l.shadowMap.needsUpdate=!0,Mn(2)}),go}function ih(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function lE(){return[...document.querySelectorAll("#news .news li")].slice(0,6).map(t=>{let e=t.querySelector("time")?.textContent.trim()||"",n=(t.dataset.note||t.querySelector("p")?.textContent||"").trim();return{date:e,text:n}})}function cE(){try{let i=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(i.getContext("webgl2")||i.getContext("webgl")))}catch{return!1}}async function hE(){if(!document.fonts)return;let i=Promise.allSettled([document.fonts.load('650 40px "Source Serif 4"'),document.fonts.load("600 20px Inter"),document.fonts.load("500 20px Inter")]);await Promise.race([i,new Promise(t=>setTimeout(t,2500))])}function uE(i){let t=(new URLSearchParams(location.search).get("festive")||i||"auto").toLowerCase();if(t==="on")return!0;if(t==="off")return!1;let e=new Date;return e.getMonth()===11||e.getMonth()===0&&e.getDate()<=6}async function dE(){let i=document.querySelector("[data-studio]");if(!i)return;let t=i.querySelector(".studio-stage"),e=document.getElementById("studio-papers");if(!t||!e||!cE()){i.classList.add("is-fallback");return}let n={root:i,labels:i.querySelector(".studio-labels"),caption:i.querySelector(".studio-caption"),panel:i.querySelector(".studio-panel"),go:[...document.querySelectorAll("[data-go]")],tune:[...document.querySelectorAll("[data-tune]")],copy:s=>window.homepage?.copy(s)};try{let s=JSON.parse(e.textContent);await hE();let r=fm({host:t,hud:n,papers:s,reduceMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,festive:uE(i.dataset.festive),initialMode:document.documentElement.dataset.mode==="light"?"light":"night",onMode:a=>window.homepage?.setMode(a==="light"?"light":"dark","studio")});window.studio=r,document.addEventListener("homepage:mode",a=>r.setMode(a.detail==="light"?"light":"night"));let o=i.querySelector("[data-view-toggle]");o&&(o.hidden=!1),i.classList.add("is-live")}catch(s){console.error(s),i.classList.add("is-fallback")}}dE();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
