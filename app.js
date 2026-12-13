(()=>{var hd=1;var fd=3;var wc=0,Ac=1,Ec=2,Cc=3,Rc=4,Pc=5,Ic=6,Dc=7,dd=0,pd=1,md=2;var qc=1,Yc=2,Zc=3,Kc=4,Jc=5,$c=6,Qc=7;var jc=300;var gd=302;var Lc=1e3,Zs=1001,Nc=1002;var _d=1006;var xd=1008;var yd=1009;var vd=1023;var Js=2300,ma=2301,fa=2302,Oc=2303,Fc=2400,Uc=2401,Bc=2402;var eu="",Sn="srgb",kc="srgb-linear",zc="linear",da="srgb";var Ks=2e3,Vc=2001;function s_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Gc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var $f={},ga=null;function Sd(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function It(...r){r=Sd(r);let e="THREE."+r.shift();if(ga)ga("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ft(...r){r=Sd(r);let e="THREE."+r.shift();if(ga)ga("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function pa(...r){let e=r.join(" ");e in $f||($f[e]=!0,It(...r))}var o_={[wc]:wc,[Ec]:Ic,[Rc]:Rc,[Cc]:Pc,[Ac]:Ac,[Ic]:Ec,[Dc]:Dc,[Pc]:Cc},$s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bT=Math.PI/180,a_=180/Math.PI;function tu(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[r&255]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Se(r,e,t){return Math.max(e,Math.min(t,r))}function l_(r,e){return(r%e+e)%e}function xc(r,e,t){return(1-t)*r+t*e}var kn=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Se(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=s[o+0],d=s[o+1],m=s[o+2],p=s[o+3];if(f!==p||l!==h||c!==d||u!==m){let g=l*h+c*d+u*m+f*p;g<0&&(h=-h,d=-d,m=-m,p=-p,g=-g);let _=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);_=Math.sin(_*v)/S,a=Math.sin(a*v)/S,l=l*_+h*a,c=c*_+d*a,u=u*_+m*a,f=f*_+p*a}else{l=l*_+h*a,c=c*_+d*a,u=u*_+m*a,f=f*_+p*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],h=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-a*d,e[t+2]=c*m+u*d+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),h=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ie=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Se(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new Ie,Qf=new ai,fe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],p=i[0],g=i[3],_=i[6],v=i[1],S=i[4],y=i[7],M=i[2],T=i[5],x=i[8];return s[0]=o*p+a*v+l*M,s[3]=o*g+a*S+l*T,s[6]=o*_+a*y+l*x,s[1]=c*p+u*v+f*M,s[4]=c*g+u*S+f*T,s[7]=c*_+u*y+f*x,s[2]=h*p+d*v+m*M,s[5]=h*g+d*S+m*T,s[8]=h*_+d*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,m=t*f+n*h+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=f*p,e[1]=(i*c-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=h*p,e[4]=(u*t-i*l)*p,e[5]=(i*s-a*t)*p,e[6]=d*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new fe,jf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c_(){let r={enabled:!0,workingColorSpace:kc,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===da&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===da&&(i.r=Jr(i.r),i.g=Jr(i.g),i.b=Jr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===eu?zc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[kc]:{primaries:e,whitePoint:n,transfer:zc,toXYZ:jf,fromXYZ:ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:da,toXYZ:jf,fromXYZ:ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),r}var vn=c_();function oi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Jr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Xr,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=Gc("canvas")),Xr.width=e.width,Xr.height=e.height;let i=Xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=oi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u_=0,xa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=tu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Sc(i[o].image)):s.push(Sc(i[o]))}else s=Sc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Sc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_a.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var h_=0,Mc=new Ie,$r=class r extends $s{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Zs,i=Zs,s=_d,o=xd,a=vd,l=yd,c=r.DEFAULT_ANISOTROPY,u=eu){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=tu(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kn(0,0),this.repeat=new kn(1,1),this.center=new kn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){It(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){It(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lc:e.x=e.x-Math.floor(e.x);break;case Zs:e.x=e.x<0?0:1;break;case Nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lc:e.y=e.y-Math.floor(e.y);break;case Zs:e.y=e.y<0?0:1;break;case Nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$r.DEFAULT_IMAGE=null;$r.DEFAULT_MAPPING=jc;$r.DEFAULT_ANISOTROPY=1;var Hc=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],p=l[2],g=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+p)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,M=(_+1)/2,T=(u+h)/4,x=(f+p)/4,w=(m+g)/4;return S>y&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=T/n,s=x/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=w/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=x/s,i=w/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-p)*(f-p)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-p)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this.w=Se(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this.w=Se(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Mn=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,u,f,h,d,m,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,f,h,d,m,p,g)}set(e,t,n,i,s,o,a,l,c,u,f,h,d,m,p,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=h,_[3]=d,_[7]=m,_[11]=p,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/qr.setFromMatrixColumn(e,0).length(),s=1/qr.setFromMatrixColumn(e,1).length(),o=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,m=a*u,p=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-p*c,t[9]=-a*l,t[2]=p-h*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,p=c*f;t[0]=h+p*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=p+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,p=c*f;t[0]=h-p*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=p-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,m=a*u,p=a*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+p,t[1]=l*f,t[5]=p*c+h,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,m=a*l,p=a*c;t[0]=l*u,t[4]=p-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-p*f}else if(e.order==="XZY"){let h=o*l,d=o*c,m=a*l,p=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+p,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=p*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f_,e,d_)}lookAt(e,t,n){let i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Pi.crossVectors(n,sn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Pi.crossVectors(n,sn)),Pi.normalize(),la.crossVectors(sn,Pi),i[0]=Pi.x,i[4]=la.x,i[8]=sn.x,i[1]=Pi.y,i[5]=la.y,i[9]=sn.y,i[2]=Pi.z,i[6]=la.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],p=n[6],g=n[10],_=n[14],v=n[3],S=n[7],y=n[11],M=n[15],T=i[0],x=i[4],w=i[8],C=i[12],A=i[1],B=i[5],P=i[9],V=i[13],G=i[2],W=i[6],D=i[10],R=i[14],z=i[3],q=i[7],b=i[11],j=i[15];return s[0]=o*T+a*A+l*G+c*z,s[4]=o*x+a*B+l*W+c*q,s[8]=o*w+a*P+l*D+c*b,s[12]=o*C+a*V+l*R+c*j,s[1]=u*T+f*A+h*G+d*z,s[5]=u*x+f*B+h*W+d*q,s[9]=u*w+f*P+h*D+d*b,s[13]=u*C+f*V+h*R+d*j,s[2]=m*T+p*A+g*G+_*z,s[6]=m*x+p*B+g*W+_*q,s[10]=m*w+p*P+g*D+_*b,s[14]=m*C+p*V+g*R+_*j,s[3]=v*T+S*A+y*G+M*z,s[7]=v*x+S*B+y*W+M*q,s[11]=v*w+S*P+y*D+M*b,s[15]=v*C+S*V+y*R+M*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],p=e[7],g=e[11],_=e[15],v=l*d-c*h,S=a*d-c*f,y=a*h-l*f,M=o*d-c*u,T=o*h-l*u,x=o*f-a*u;return t*(p*v-g*S+_*y)-n*(m*v-g*M+_*T)+i*(m*S-p*M+_*x)-s*(m*y-p*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],p=e[13],g=e[14],_=e[15],v=t*a-n*o,S=t*l-i*o,y=t*c-s*o,M=n*l-i*a,T=n*c-s*a,x=i*c-s*l,w=u*p-f*m,C=u*g-h*m,A=u*_-d*m,B=f*g-h*p,P=f*_-d*p,V=h*_-d*g,G=v*V-S*P+y*B+M*A-T*C+x*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return e[0]=(a*V-l*P+c*B)*W,e[1]=(i*P-n*V-s*B)*W,e[2]=(p*x-g*T+_*M)*W,e[3]=(h*T-f*x-d*M)*W,e[4]=(l*A-o*V-c*C)*W,e[5]=(t*V-i*A+s*C)*W,e[6]=(g*y-m*x-_*S)*W,e[7]=(u*x-h*y+d*S)*W,e[8]=(o*P-a*A+c*w)*W,e[9]=(n*A-t*P-s*w)*W,e[10]=(m*T-p*y+_*v)*W,e[11]=(f*y-u*T-d*v)*W,e[12]=(a*C-o*B-l*w)*W,e[13]=(t*B-n*C+i*w)*W,e[14]=(p*S-m*M-g*v)*W,e[15]=(u*M-f*S+h*v)*W,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,m=s*f,p=o*u,g=o*f,_=a*f,v=l*c,S=l*u,y=l*f,M=n.x,T=n.y,x=n.z;return i[0]=(1-(p+_))*M,i[1]=(d+y)*M,i[2]=(m-S)*M,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(h+_))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(m+S)*x,i[9]=(g-v)*x,i[10]=(1-(h+p))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=qr.set(i[0],i[1],i[2]).length(),a=qr.set(i[4],i[5],i[6]).length(),l=qr.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Bn.copy(this);let c=1/o,u=1/a,f=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=Ks,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),m,p;if(l)m=s/(o-s),p=o*s/(o-s);else if(a===Ks)m=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Vc)m=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Ks,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),m,p;if(l)m=1/(o-s),p=o/(o-s);else if(a===Ks)m=-2/(o-s),p=-(o+s)/(o-s);else if(a===Vc)m=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qr=new Ie,Bn=new Mn,f_=new Ie(0,0,0),d_=new Ie(1,1,1),Pi=new Ie,la=new Ie,sn=new Ie,td=new Mn,nd=new ai,or=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};or.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p_=0,id=new Ie,Yr=new ai,si=new Mn,ca=new Ie,Ys=new Ie,m_=new Ie,g_=new ai,rd=new Ie(1,0,0),sd=new Ie(0,1,0),od=new Ie(0,0,1),ad={type:"added"},__={type:"removed"},Zr={type:"childadded",child:null},bc={type:"childremoved",child:null},Qr=class r extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=tu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new Ie,t=new or,n=new ai,i=new Ie(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mn},normalMatrix:{value:new fe}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(sd,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(sd,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Ys,ca,this.up):si.lookAt(ca,Ys,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),Yr.setFromRotationMatrix(si),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(__),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,m_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,g_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qr.DEFAULT_UP=new Ie(0,1,0);Qr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Tc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=vn.workingColorSpace){if(e=l_(e,1),t=Se(t,0,1),n=Se(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Tc(o,s,e+1/3),this.g=Tc(o,s,e),this.b=Tc(o,s,e-1/3)}return vn.colorSpaceToWorking(this,i),this}setStyle(e,t=Sn){function n(s){s!==void 0&&parseFloat(s)<1&&It("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:It("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);It("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=Md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):It("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return vn.workingToColorSpace(Pt.copy(this),e),Math.round(Se(Pt.r*255,0,255))*65536+Math.round(Se(Pt.g*255,0,255))*256+Math.round(Se(Pt.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,i=Pt.g,s=Pt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Sn){vn.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,i=Pt.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(ua);let n=xc(Ii.h,ua.h,t),i=xc(Ii.s,ua.s,t),s=xc(Ii.l,ua.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new dt;dt.NAMES=Md;function bd(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(ld(i))i.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ld(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function zt(r){let e={};for(let t=0;t<r.length;t++){let n=bd(r[t]);for(let i in n)e[i]=n[i]}return e}function ld(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Kr(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ha(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Di=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},va=class extends Di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:s=e,a=2*t-n;break;case Bc:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=e,l=2*n-t;break;case Bc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),p=m*m,g=p*m,_=-h*g+2*h*p-h*m,v=(1+h)*g+(-1.5-2*h)*p+(-.5+h)*m+1,S=(-1-d)*g+(1.5+d)*p+.5*m,y=d*g-d*p;for(let M=0;M!==a;++M)s[M]=_*o[u+M]+v*o[c+M]+S*o[l+M]+y*o[f+M];return s}},Sa=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},Ma=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ba=class extends Di{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(i-t),p=1-m;for(let g=0;g!==a;++g)s[g]=o[c+g]*p+o[l+g]*m;return s}let h=a*2,d=e-1;for(let m=0;m!==a;++m){let p=o[c+m],g=o[l+m],_=d*h+m*2,v=f[_],S=f[_+1],y=e*h+m*2,M=u[y],T=u[y+1],x=y_(n,t,v,M,i);s[m]=Td(x,p,S,T,g)}return s}};function Td(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function x_(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function y_(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Td(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=x_(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ha(e.settings)&&(n.settings={inTangents:Kr(e.settings.inTangents,Array),outTangents:Kr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break;case Oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ha(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ha(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&s_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let p=t[f+m];if(p!==t[h+m]||p!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ha(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function cd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function ud(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ma;var Li=class extends on{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Js;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Ta.prototype.ValueTypeName="color";var wa=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};wa.prototype.ValueTypeName="number";var Aa=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ai.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qs=class extends on{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends on{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Js;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Ea.prototype.ValueTypeName="vector";var Ca=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new Ca,Ra=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var nu="\\[\\]\\.:\\/",v_=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",S_="[^"+nu.replace("\\.","")+"]",M_=/((?:WC+[\/:])*)/.source.replace("WC",iu),b_=/(WCOD+)?/.source.replace("WCOD",S_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),w_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),A_=new RegExp("^"+M_+b_+T_+w_+"$"),E_=["material","materials","bones","map"],Wc=class{constructor(e,t,n){let i=n||ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ze=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(e){let t=A_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);E_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Wc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TT=new Float32Array(1);var Xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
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
#endif`,P_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N_=`#ifdef USE_AOMAP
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
#endif`,O_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V_=`#ifdef USE_IRIDESCENCE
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
#endif`,G_=`#ifdef USE_BUMPMAP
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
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
}`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Ax=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jx=`#ifdef USE_NORMALMAP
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
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fy=`float getShadowMask() {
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Ny=`#if DEPTH_PACKING == 3200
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
}`,Oy=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,Zy=`#define NORMAL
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
}`,Ky=`#define PHONG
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
}`,Jy=`#define PHONG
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
}`,$y=`#define STANDARD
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
}`,Qy=`#define STANDARD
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
}`,jy=`#define TOON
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
}`,ev=`#define TOON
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
}`,tv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:C_,alphahash_pars_fragment:R_,alphamap_fragment:P_,alphamap_pars_fragment:I_,alphatest_fragment:D_,alphatest_pars_fragment:L_,aomap_fragment:N_,aomap_pars_fragment:O_,batching_pars_vertex:F_,batching_vertex:U_,begin_vertex:B_,beginnormal_vertex:k_,bsdfs:z_,iridescence_fragment:V_,bumpmap_pars_fragment:G_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:q_,color_fragment:Y_,color_pars_fragment:Z_,color_pars_vertex:K_,color_vertex:J_,common:$_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:j_,displacementmap_vertex:ex,emissivemap_fragment:tx,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:rx,envmap_fragment:sx,envmap_common_pars_fragment:ox,envmap_pars_fragment:ax,envmap_pars_vertex:lx,envmap_physical_pars_fragment:yx,envmap_vertex:cx,fog_vertex:ux,fog_pars_vertex:hx,fog_fragment:fx,fog_pars_fragment:dx,gradientmap_pars_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:_x,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Mx,lights_phong_pars_fragment:bx,lights_physical_fragment:Tx,lights_physical_pars_fragment:wx,lights_fragment_begin:Ax,lights_fragment_maps:Ex,lights_fragment_end:Cx,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Lx,map_fragment:Nx,map_pars_fragment:Ox,map_particle_fragment:Fx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:kx,morphinstance_vertex:zx,morphcolor_vertex:Vx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Hx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:qx,normal_pars_fragment:Yx,normal_pars_vertex:Zx,normal_vertex:Kx,normalmap_pars_fragment:Jx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:ey,opaque_fragment:ty,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:ry,dithering_fragment:sy,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:ly,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:uy,shadowmap_vertex:hy,shadowmask_pars_fragment:fy,skinbase_vertex:dy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:_y,specularmap_pars_fragment:xy,tonemapping_fragment:yy,tonemapping_pars_fragment:vy,transmission_fragment:Sy,transmission_pars_fragment:My,uv_pars_fragment:by,uv_pars_vertex:Ty,uv_vertex:wy,worldpos_vertex:Ay,background_vert:Ey,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Py,cube_vert:Iy,cube_frag:Dy,depth_vert:Ly,depth_frag:Ny,distance_vert:Oy,distance_frag:Fy,equirect_vert:Uy,equirect_frag:By,linedashed_vert:ky,linedashed_frag:zy,meshbasic_vert:Vy,meshbasic_frag:Gy,meshlambert_vert:Hy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:Yy,meshnormal_frag:Zy,meshphong_vert:Ky,meshphong_frag:Jy,meshphysical_vert:$y,meshphysical_frag:Qy,meshtoon_vert:jy,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:rv,sprite_vert:sv,sprite_frag:ov},X={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new kn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new kn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ad={basic:{uniforms:zt([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:zt([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:zt([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:zt([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:zt([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new dt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:zt([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:zt([X.points,X.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:zt([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:zt([X.common,X.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:zt([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:zt([X.sprite,X.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:zt([X.common,X.displacementmap,{referencePosition:{value:new Ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:zt([X.lights,X.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Ad.physical={uniforms:zt([Ad.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new kn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new kn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new kn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var av=new fe;av.set(-1,0,0,0,1,0,0,0,1);var uP={[qc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};var hP=new Float32Array(16),fP=new Float32Array(9),dP=new Float32Array(4);var pP={[qc]:"Linear",[Yc]:"Reinhard",[Zc]:"Cineon",[Kc]:"ACESFilmic",[$c]:"AgX",[Qc]:"Neutral",[Jc]:"Custom"};var mP={[hd]:"SHADOWMAP_TYPE_PCF",[fd]:"SHADOWMAP_TYPE_VSM"};var gP={[gd]:"ENVMAP_MODE_REFRACTION"};var _P={[dd]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};var lv=new fe;lv.set(-1,0,0,0,1,0,0,0,1);var xP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ru=2*Math.PI,{cos:Pa,sin:js}=Math,su=[[-2,2],[-2,-2],[2,-2],[2,2]];function Ed(r,{w:e,h:t,angle:n,pitch:i,time:s,build:o,selected:a,hover:l,kinds:c,progress:u,mode:f}){let h=Math.min(e/8.65,t/6.75),d=new Mn().makeRotationX(i).multiply(new Mn().makeRotationY(n)),m=new Ie,p=(D,R,z=0)=>(m.set(D,z,R).applyMatrix4(d),[e*.5+h*m.x,t*.56-h*m.y,m.z]),g=(D,R,z)=>p(D,R,z);function _(D,R,z,q=1){r.beginPath();for(let[b,j]of D)r.lineTo(b,j);R&&(r.closePath(),r.fillStyle=R,r.fill()),z&&(r.strokeStyle=z,r.lineWidth=q,r.stroke())}function v(D,R,z,q){let b=r.createRadialGradient(D,R,0,D,R,z);b.addColorStop(0,q),b.addColorStop(1,"transparent"),r.fillStyle=b,r.fillRect(D-z,R-z,2*z,2*z)}function S([D,R],z,q){r.fillStyle=q,r.beginPath(),r.arc(D,R,z,0,ru),r.fill()}function y(D,R,z,q,b=q){return[[D-q,R-b],[D+q,R-b],[D+q,R+b],[D-q,R+b]].map(([j,I])=>g(j,I,z))}function M(D,R,z,q,b,j,I){let Y=y(D,R,z+j,q,b),F=y(D,R,z,q,b);for(let L=0;L<4;L++){let N=(L+1)%4;Y[L][0]>Y[N][0]&&_([F[L],F[N],Y[N],Y[L]],I[L%2+1],I[3],.55)}_(Y,I[0],I[3],.75)}let T=["#282c31","#0a0b0c","#18191c","#565b61"],x=["#e4e5e6","#767e88","#b5bcc4","#fefeff"],w=["#555960","#222529","#34383d","#7c838d"],C=["#ff8041","#ad2802","#e74308","#ffb082"],A=["#ff591a","#952400","#df3502","#ff7a39"];r.clearRect(0,0,e,t),r.save(),r.lineJoin="round",r.lineCap="round";let[B,P]=g(0,0);v(B,P,h*3.9,"#60707f44");for(let D=-16;D<=16;D++){_([g(D*.48,-8),g(D*.48,8)],null,"#a6bac218",.7),_([g(-8,D*.48),g(8,D*.48)],null,"#a6bac218",.7);for(let R=-12;R<=12;R+=2)D%2===0&&S(g(D*.48,R*.48),1,"#81868d75")}for(let D=0;D<4;D++){let[R,z]=su[D],[q,b]=su[(D+1)%4],j=D===a||u!=null&&D===Math.floor(u),I=(Y,F=0)=>g(R+(q-R)*Y+F*(b-z)/4,z+(b-z)*Y-F*(q-R)/4,.028);for(let Y of[-1,1])for(let F=0;F<4;F++){let L=Y*(.15+F*.086);_([I(.1,L),I(.29+F*.025,L),I(.39+F*.025,L+Y*.35),I(.66,L+Y*.35),I(.76,L),I(.96,L)],null,j?"#ff713964":"#68717b88",.95),S(I(.66,L+Y*.35),1.45,"#aaadb0")}if(_([I(.12),I(.88)],null,j?"#ff6226":"#979ea6",j?2:1),j){let F=.19+(u!=null?u%1:s*.42%1)*.62;_([I(Math.max(.18,F-.09)),I(F)],null,"#fff4cf",2.3);let[L,N]=I(F);v(L,N,h*.35,"#ff5107d9"),S([L,N],3.4,"#fff")}}M(0,0,0,.61,.61,.09,T);for(let D=-4;D<=4;D++)for(let R of[-1,1])_([g(D*.1,.64*R,.04),g(D*.1,.79*R,.04)],null,"#b68863",h*.037),_([g(.64*R,D*.1,.04),g(.79*R,D*.1,.04)],null,"#b68863",h*.037);M(0,0,.09,.49,.49,.06,w);for(let D=0;D<8;D++){let R=D*ru/8+s*.18;_([g(.13*Pa(R),.13*js(R),.16),g(.31*Pa(R),.31*js(R),.16)],null,"#ff7637",h*.055)}let V=[],G=su.map(([D,R],z)=>({x:D,z:R,id:z,depth:g(D,R)[2]})).sort((D,R)=>D.depth-R.depth);for(let{x:D,z:R,id:z}of G){let q=a===z,b=c[z],j=q||l===z,I=j?C:x,Y=j?A:w,F=.03+o*.055+(j?.11:0)+.035*js(s*1.6+z*2),[L,N]=g(D,R);v(L,N,h*1.25,j?"#ff48066b":"#000b"),_(y(D,R,0,.86),"#141518",j?"#fb5d20":"#676c74",1),M(D,R,.012,.77,.77,.066,T),M(D,R,.08,.72,.72,.064,Y),M(D,R,.15,.72,.72,.065,T);let O=.2+F,U=O;if(b==="gpu"){for(let ne=0;ne<4;ne++)M(D,R,O,.6,.6,.095,I),M(D,R,O+.098,.48,.48,.05,T),O+=.15+.065*o;M(D,R,O,.57,.57,.09,Y);for(let ne=-5;ne<=5;ne++)M(D+ne*.093,R,O+.09,.023,.51,.08,I);U=O+.18}else if(b==="storage"){for(let ne=0;ne<4;ne++){O+=.05+.05*o;for(let ee=0;ee<2;ee++){let[k,Z]=g(D,R,O+ee*.13),le=h*.58;r.beginPath(),r.ellipse(k,Z,le,le*js(i),0,0,ru),ee?(r.fillStyle=I[0],r.fill(),r.strokeStyle=I[3],r.stroke()):(r.fillStyle=I[1],r.fill(),r.fillRect(k-le,Z-h*.13*Pa(i),2*le,h*.13*Pa(i)))}O+=.13}U=O}else if(b==="cluster")for(let ne=-1;ne<=1;ne++)for(let ee=-1;ee<=1;ee++){let k=.22+(.37+.18*o)*(1+js(ne*2+ee*1.3+f));M(D+ne*.42,R+ee*.42,O,.164,.164,k,ne===0&&ee===0?C:I),U=Math.max(U,O+k)}else{let ne=b==="gateway"?2:3;for(let ee=0;ee<ne;ee++){M(D,R,O,.59,.59,.152,I);for(let k=-2;k<=2;k++)S(g(D+k*.095-.2,R+.596,O+.075),h*.018,k===2?"#ff4f00":"#292b2c"),S(g(D+.596,R+k*.095-.2,O+.075),h*.018,k===2?"#ff4f00":"#292b2c");O+=.21+o*.045}U=O-.055;for(let ee=0;ee<3;ee++)_([g(D-.27+ee*.13,R-.19,U),g(D-.02+ee*.13,R+.19,U)],null,q?"#822505":"#696d73",h*.065)}let[se,J]=g(D,R,U);V[z]={x:se,y:J,center:N-(N-J)*.52,r:h*.88}}r.globalCompositeOperation="destination-in";let W=r.createRadialGradient(e*.5,t*.53,h*2.8,e*.5,t*.53,h*4.55);return W.addColorStop(0,"#fff"),W.addColorStop(1,"transparent"),r.fillStyle=W,r.fillRect(0,0,e,t),r.restore(),V}function li(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Fd(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var en={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},so={duration:.5,overwrite:!1,delay:0},Su,yt,Ge,Tn=1e8,Ne=1/Tn,du=Math.PI*2,cv=du/4,uv=0,Ud=Math.sqrt,hv=Math.cos,fv=Math.sin,lt=function(e){return typeof e=="string"},Ke=function(e){return typeof e=="function"},ui=function(e){return typeof e=="number"},Ga=function(e){return typeof e>"u"},Kn=function(e){return typeof e=="object"},jt=function(e){return e!==!1},Mu=function(){return typeof window<"u"},Ia=function(e){return Ke(e)||lt(e)},Bd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Lt=Array.isArray,dv=/random\([^)]+\)/g,pv=/,\s*/g,Cd=/(?:-?\.?\d|\.)+/gi,bu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ur=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ou=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Tu=/[+-]=-?[.\d]+/,mv=/[^,'"\[\]\s]+/gi,gv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,qe,Yn,pu,wu,ln={},Oa={},kd,zd=function(e){return(Oa=es(e,ln))&&Nt},Ha=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},oo=function(e,t){return!t&&console.warn(e)},Vd=function(e,t){return e&&(ln[e]=t)&&Oa&&(Oa[e]=t)||ln},ao=function(){return 0},_v={suppressEvents:!0,isStart:!0,kill:!1},Da={suppressEvents:!0,kill:!1},xv={suppressEvents:!0},Au={},Fi=[],mu={},Gd,$t={},au={},Rd=30,La=[],Eu="",Cu=function(e){var t=e[0],n,i;if(Kn(t)||Ke(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=La.length;i--&&!La[i].targetTest(t););n=La[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Du(e[i],n)))||e.splice(i,1);return e},Ui=function(e){return e._gsap||Cu(wn(e))[0]._gsap},Ru=function(e,t,n){return(n=e[t])&&Ke(n)?e[t]():Ga(n)&&e.getAttribute&&e.getAttribute(t)||n},Vt=function(e,t){return(e=e.split(",")).forEach(t)||e},Je=function(e){return Math.round(e*1e5)/1e5||0},Xe=function(e){return Math.round(e*1e7)/1e7||0},hr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},yv=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Fa=function(){var e=Fi.length,t=Fi.slice(0),n,i;for(mu={},Fi.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Pu=function(e){return!!(e._initted||e._startAt||e.add)},Hd=function(e,t,n,i){Fi.length&&!yt&&Fa(),e.render(t,n,i||!!(yt&&t<0&&Pu(e))),Fi.length&&!yt&&Fa()},Wd=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(mv).length<2?t:lt(e)?e.trim():e},Xd=function(e){return e},cn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},vv=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},es=function(e,t){for(var n in t)e[n]=t[n];return e},Pd=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Kn(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ua=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},no=function(e){var t=e.parent||qe,n=e.keyframes?vv(Lt(e.keyframes)):cn;if(jt(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Sv=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},qd=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Wa=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Bi=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ar=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Mv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},gu=function(e,t,n,i){return e._startAt&&(yt?e._startAt.revert(Da):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},bv=function r(e){return!e||e._ts&&r(e.parent)},Id=function(e){return e._repeat?ts(e._tTime,e=e.duration()+e._rDelay)*e:0},ts=function(e,t){var n=Math.floor(e=Xe(e/t));return e&&n===e?n-1:n},Ba=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Xa=function(e){return e._end=Xe(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ne)||0))},qa=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Xe(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Xa(e),n._dirty||ar(n,e)),e},Yd=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Ba(e.rawTime(),t),(!t._dur||ho(0,t.totalDuration(),n)-t._tTime>Ne)&&t.render(n,!0)),ar(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ne}},Zn=function(e,t,n,i){return t.parent&&Bi(t),t._start=Xe((ui(n)?n:!n&&ka(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==qe?bn(e,n,t):e._time)+t._delay),t._end=Xe(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),qd(e,t,"_first","_last",e._sort?"_start":0),ka(t)||(e._recent=t),i||Yd(e,t),e._ts<0&&qa(e,e._tTime),e},Zd=function(e,t){return(ln.ScrollTrigger||Ha("scrollTrigger",t))&&ln.ScrollTrigger.create(t,e)},Kd=function(e,t,n,i,s){if(Ou(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!yt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Gd!==Qt.frame)return Fi.push(e),e._lazy=[s,i],1},Tv=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},ka=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},wv=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&Tv(e)&&!(!e._initted&&ka(e))||(e._ts<0||e._dp._ts<0)&&!ka(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=ho(0,e._tDur,t),u=ts(l,a),e._yoyo&&u&1&&(o=1-o),u!==ts(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||yt||i||e._zTime===Ne||!t&&e._zTime){if(!e._initted&&Kd(e,t,i,n,l))return;for(f=e._zTime,e._zTime=t||(n?Ne:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&gu(e,t,n,!0),e._onUpdate&&!n&&an(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&an(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Bi(e,1),!n&&!yt&&(an(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Av=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ns=function(e,t,n,i){var s=e._repeat,o=Xe(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Xe(o*(s+1)+e._rDelay*s):o,a>0&&!i&&qa(e,e._tTime=e._tDur*a),e.parent&&Xa(e),n||ar(e.parent,e),e},Dd=function(e){return e instanceof Dt?ar(e):ns(e,e._dur)},Ev={_start:0,endTime:ao,totalDuration:ao},bn=function r(e,t,n){var i=e.labels,s=e._recent||Ev,o=e.duration()>=Tn?s.endTime(!1):e._dur,a,l,c;return lt(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Lt(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},io=function(e,t,n){var i=ui(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=jt(l.vars.inherit)&&l.parent;o.immediateRender=jt(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new et(t[0],o,t[s+1])},ki=function(e,t){return e||e===0?t(e):t},ho=function(e,t,n){return n<e?e:n>t?t:n},vt=function(e,t){return!lt(e)||!(t=gv.exec(e))?"":t[1]},Cv=function(e,t,n){return ki(n,function(i){return ho(e,t,i)})},_u=[].slice,Jd=function(e,t){return e&&Kn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Kn(e[0]))&&!e.nodeType&&e!==Yn},Rv=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return lt(i)&&!t||Jd(i,1)?(s=n).push.apply(s,wn(i)):n.push(i)})||n},wn=function(e,t,n){return Ge&&!t&&Ge.selector?Ge.selector(e):lt(e)&&!n&&(pu||!is())?_u.call((t||wu).querySelectorAll(e),0):Lt(e)?Rv(e,n):Jd(e)?_u.call(e,0):e?[e]:[]},xu=function(e){return e=wn(e)[0]||oo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return wn(t,n.querySelectorAll?n:n===e?oo("Invalid scope")||wu.createElement("div"):e)}},$d=function(e){return e.sort(function(){return .5-Math.random()})},Qd=function(e){if(Ke(e))return e;var t=Kn(e)?e:{each:e},n=lr(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,f=i;return lt(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(h,d,m){var p=(m||t).length,g=o[p],_,v,S,y,M,T,x,w,C;if(!g){if(C=t.grid==="auto"?0:(t.grid||[1,Tn])[1],!C){for(x=-Tn;x<(x=m[C++].getBoundingClientRect().left)&&C<p;);C<p&&C--}for(g=o[p]=[],_=l?Math.min(C,p)*u-.5:i%C,v=C===Tn?0:l?p*f/C-.5:i/C|0,x=0,w=Tn,T=0;T<p;T++)S=T%C-_,y=v-(T/C|0),g[T]=M=c?Math.abs(c==="y"?y:S):Ud(S*S+y*y),M>x&&(x=M),M<w&&(w=M);i==="random"&&$d(g),g.max=x-w,g.min=w,g.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(C>p?p-1:c?c==="y"?p/C:C:Math.max(C,p/C))||0)*(i==="edges"?-1:1),g.b=p<0?s-p:s,g.u=vt(t.amount||t.each)||0,n=n&&p<0?Gv(n):n}return p=(g[h]-g.min)/g.max||0,Xe(g.b+(n?n(p):p)*g.v)+g.u}},yu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Xe(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ui(n)?0:vt(n))}},jd=function(e,t){var n=Lt(e),i,s;return!n&&Kn(e)&&(i=n=e.radius||Tn,e.values?(e=wn(e.values),(s=!ui(e[0]))&&(i*=i)):e=yu(e.increment)),ki(t,n?Ke(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Tn,u=0,f=e.length,h,d;f--;)s?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!i||c<=i?e[u]:o,s||u===o||ui(o)?u:u+vt(o)}:yu(e))},ep=function(e,t,n,i){return ki(Lt(e)?!t:n===!0?!!(n=0):!i,function(){return Lt(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Pv=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},Iv=function(e,t){return function(n){return e(parseFloat(n))+(t||vt(n))}},Dv=function(e,t,n){return np(e,t,0,1,n)},tp=function(e,t,n){return ki(n,function(i){return e[~~t(i)]})},Lv=function r(e,t,n){var i=t-e;return Lt(e)?tp(e,r(0,e.length),t):ki(n,function(s){return(i+(s-e)%i)%i+e})},Nv=function r(e,t,n){var i=t-e,s=i*2;return Lt(e)?tp(e,r(0,e.length-1),t):ki(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},rs=function(e){return e.replace(dv,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(pv);return ep(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},np=function(e,t,n,i,s){var o=t-e,a=i-n;return ki(s,function(l){return n+((l-e)/o*a||0)})},Ov=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=lt(e),a={},l,c,u,f,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Lt(e)&&!Lt(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(r(e[c-1],e[c]));f--,s=function(m){m*=f;var p=Math.min(h,~~m);return u[p](m-p)},n=t}else i||(e=es(Lt(e)?[]:{},e));if(!u){for(l in t)Lu.call(a,e,l,"get",t[l]);s=function(m){return Bu(m,a)||(o?e.p:e)}}}return ki(n,s)},Ld=function(e,t,n){var i=e.labels,s=Tn,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},an=function(e,t,n){var i=e.vars,s=i[t],o=Ge,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Fi.length&&Fa(),a&&(Ge=a),u=l?s.apply(c,l):s.call(c),Ge=o,u},eo=function(e){return Bi(e),e.scrollTrigger&&e.scrollTrigger.kill(!!yt),e.progress()<1&&an(e,"onInterrupt"),e},jr,ip=[],rp=function(e){if(e)if(e=!e.name&&e.default||e,Mu()||e.headless){var t=e.name,n=Ke(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:ao,render:Bu,add:Lu,kill:Qv,modifier:$v,rawVars:0},o={targetTest:0,get:0,getSetter:Ya,aliases:{},register:0};if(is(),e!==i){if($t[t])return;cn(i,cn(Ua(e,s),o)),es(i.prototype,es(s,Ua(e,o))),$t[i.prop=t]=i,e.targetTest&&(La.push(i),Au[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Vd(t,i),e.register&&e.register(Nt,i,Gt)}else ip.push(e)},Ue=255,to={aqua:[0,Ue,Ue],lime:[0,Ue,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ue],navy:[0,0,128],white:[Ue,Ue,Ue],olive:[128,128,0],yellow:[Ue,Ue,0],orange:[Ue,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ue,0,0],pink:[Ue,192,203],cyan:[0,Ue,Ue],transparent:[Ue,Ue,Ue,0]},lu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ue+.5|0},sp=function(e,t,n){var i=e?ui(e)?[e>>16,e>>8&Ue,e&Ue]:0:to.black,s,o,a,l,c,u,f,h,d,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),to[e])i=to[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ue,i&Ue,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ue,e&Ue]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(Cd),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=lu(l+1/3,s,o),i[1]=lu(l,s,o),i[2]=lu(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(bu),n&&i.length<4&&(i[3]=1),i}else i=e.match(Cd)||to.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/Ue,o=i[1]/Ue,a=i[2]/Ue,f=Math.max(s,o,a),h=Math.min(s,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===s?(o-a)/d+(o<a?6:0):f===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},op=function(e){var t=[],n=[],i=-1;return e.split(ci).forEach(function(s){var o=s.match(ur)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Nd=function(e,t,n){var i="",s=(e+i).match(ci),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(h){return(h=sp(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=op(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(ci,"1").split(ur),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(ci),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},ci=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in to)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Fv=/hsl[a]?\(/,Iu=function(e){var t=e.join(" "),n;if(ci.lastIndex=0,ci.test(t))return n=Fv.test(t),e[1]=Nd(e[1],n),e[0]=Nd(e[0],n,op(e[1])),!0},lo,Qt=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,f,h,d,m=function p(g){var _=r()-i,v=g===!0,S,y,M,T;if((_>e||_<0)&&(n+=_-t),i+=_,M=i-n,S=M-o,(S>0||v)&&(T=++f.frame,h=M-f.time*1e3,f.time=M=M/1e3,o+=S+(S>=s?0:s-S),y=1),v||(l=c(p)),y)for(d=0;d<a.length;d++)a[d](M,h,T,g)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(g){return h/(1e3/(g||60))},wake:function(){kd&&(!pu&&Mu()&&(Yn=pu=window,wu=Yn.document||{},ln.gsap=Nt,(Yn.gsapVersions||(Yn.gsapVersions=[])).push(Nt.version),zd(Oa||Yn.GreenSockGlobals||!Yn.gsap&&Yn||{}),ip.forEach(rp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(g){return setTimeout(g,o-f.time*1e3+1|0)},lo=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),lo=0,c=ao},lagSmoothing:function(g,_){e=g||1/0,t=Math.min(_||33,e)},fps:function(g){s=1e3/(g||240),o=f.time*1e3+s},add:function(g,_,v){var S=_?function(y,M,T,x){g(y,M,T,x),f.remove(S)}:g;return f.remove(g),a[v?"unshift":"push"](S),is(),S},remove:function(g,_){~(_=a.indexOf(g))&&a.splice(_,1)&&d>=_&&d--},_listeners:a},f})(),is=function(){return!lo&&Qt.wake()},Me={},Uv=/^[\d.\-M][\d.\-,\s]/,Bv=/["']/g,kv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(Bv,"").trim():+c,i=l.substr(a+1).trim();return t},zv=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Vv=function(e){var t=(e+"").split("("),n=Me[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[kv(t[1])]:zv(e).split(",").map(Wd)):Me._CE&&Uv.test(e)?Me._CE("",e):n},Gv=function(e){return function(t){return 1-e(1-t)}},lr=function(e,t){return e&&(Ke(e)?e:Me[e]||Vv(e))||t},fr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Vt(e,function(a){Me[a]=ln[a]=s,Me[o=a.toLowerCase()]=n;for(var l in s)Me[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Me[a+"."+l]=s[l]}),s},ap=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},cu=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/du*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*fv((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:ap(a);return s=du/s,l.config=function(c,u){return r(e,c,u)},l},uu=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:ap(n);return i.config=function(s){return r(e,s)},i};Vt("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;fr(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Me.Linear.easeNone=Me.none=Me.Linear.easeIn;fr("Elastic",cu("in"),cu("out"),cu());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};fr("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);fr("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});fr("Circ",function(r){return-(Ud(1-r*r)-1)});fr("Sine",function(r){return r===1?1:-hv(r*cv)+1});fr("Back",uu("in"),uu("out"),uu());Me.SteppedEase=Me.steps=ln.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Ne;return function(a){return((i*ho(0,o,a)|0)+s)*n}}};so.ease=Me["quad.out"];Vt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Eu+=r+","+r+"Params,"});var Du=function(e,t){this.id=uv++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ru,this.set=t?t.getSetter:Ya},co=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ns(this,+t.duration,1,1),this.data=t.data,Ge&&(this._ctx=Ge,Ge.data.push(this)),lo||Qt.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ns(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(is(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(qa(this,n),!s._dp||s.parent||Yd(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Zn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ne||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Hd(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Id(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Id(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ts(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ne?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ba(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ne?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(ho(-Math.abs(this._delay),a,s),i!==!1),Xa(this),Mv(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{is(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ne,o;if(s)for(this._tTime-=Ne,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ne){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Xe(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Zn(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(jt(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ba(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=xv);var i=yt;return yt=n,Pu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),yt=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Dd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Dd(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(bn(this,n),jt(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,jt(i)),this._dur||(this._zTime=-Ne),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ne:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ne,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ne)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Ke(n)?n:Xd,l=function(){var u=i.then;i.then=null,s&&s(),Ke(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){eo(this)},r})();cn(co.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ne,_prom:0,_ps:!1,_rts:1});var Dt=(function(r){Fd(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=jt(n.sortChildren),qe&&Zn(n.parent||qe,li(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Zd(li(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return io(0,arguments,this),this},t.from=function(i,s,o){return io(1,arguments,this),this},t.fromTo=function(i,s,o,a){return io(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,no(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new et(i,s,bn(this,o),1),this},t.call=function(i,s,o){return Zn(this,et.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new et(i,o,bn(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,no(o).immediateRender=jt(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,f){return a.startAt=o,no(a).immediateRender=jt(a.immediateRender),this.staggerTo(i,s,a,l,c,u,f)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Xe(i),f=this._zTime<0!=i<0&&(this._initted||!c),h,d,m,p,g,_,v,S,y,M,T,x;if(this!==qe&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,S=this._ts,_=!S,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,o);if(h=Xe(u%g),u===l?(p=this._repeat,h=c):(M=Xe(u/g),p=~~M,p&&p===M&&(h=c,p--),h>c&&(h=c)),M=ts(this._tTime,g),!a&&this._tTime&&M!==p&&this._tTime-M*g-this._dur<=0&&(M=p),T&&p&1&&(h=c-h,x=1),p!==M&&!this._lock){var w=T&&M&1,C=w===(T&&p&1);if(p<M&&(w=!w),a=w?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Xe(p*g)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&an(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,M=p),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Av(this,Xe(a),Xe(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!M&&(an(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(d=this._first;d;){if(m=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,s,o),h!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=-Ne);break}}d=m}else{d=this._last;for(var A=i<0?i:h;d;){if(m=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,s,o||yt&&Pu(d)),h!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=A?-Ne:Ne);break}}d=m}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-Ne)._zTime=h>=a?1:-1,this._ts))return this._start=y,Xa(this),this.render(i,s,o);this._onUpdate&&!s&&an(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Bi(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(an(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(ui(s)||(s=bn(this,s,i)),!(i instanceof co)){if(Lt(i))return i.forEach(function(a){return o.add(a,s)}),this;if(lt(i))return this.addLabel(i,s);if(Ke(i))i=et.delayedCall(0,i);else return this}return this!==i?Zn(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Tn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof et?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return lt(i)?this.removeLabel(i):Ke(i)?this.killTweensOf(i):(i.parent===this&&Wa(this,i),i===this._recent&&(this._recent=this._last),ar(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Xe(Qt.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=bn(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=et.delayedCall(0,s||ao,o);return a.data="isPause",this._hasPause=1,Zn(this,a,bn(this,i))},t.removePause=function(i){var s=this._first;for(i=bn(this,i);s;)s._start===i&&s.data==="isPause"&&Bi(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Oi!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=wn(i),l=this._first,c=ui(s),u;l;)l instanceof et?yv(l._targets,a)&&(c?(!Oi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=bn(o,i),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,m=et.to(o,cn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ne,onStart:function(){if(o.pause(),!d){var g=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==g&&ns(m,g,0,1).render(m._time,!0,!0),d=1}u&&u.apply(m,f||[])}},s));return h?m.render(0):m},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,cn({startAt:{time:bn(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Ld(this,bn(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Ld(this,bn(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ne)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Xe(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ar(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ar(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Tn,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Zn(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Xe(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ns(o,o===qe&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(qe._ts&&(Hd(qe,Ba(i,qe)),Gd=Qt.frame),Qt.frame>=Rd){Rd+=en.autoSleep||120;var s=qe._first;if((!s||!s._ts)&&en.autoSleep&&Qt._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Qt.sleep()}}},e})(co);cn(Dt.prototype,{_lock:0,_hasPause:0,_forcing:0});var Hv=function(e,t,n,i,s,o,a){var l=new Gt(this._pt,e,t,0,1,Uu,null,s),c=0,u=0,f,h,d,m,p,g,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=rs(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),h=n.match(ou)||[];f=ou.exec(i);)m=f[0],p=i.substring(c,f.index),d?d=(d+1)%5:p.substr(-5)==="rgba("&&(d=1),m!==h[u++]&&(g=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:g,c:m.charAt(1)==="="?hr(g,m)-g:parseFloat(m)-g,m:d&&d<4?Math.round:0},c=ou.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Tu.test(i)||_)&&(l.e=0),this._pt=l,l},Lu=function(e,t,n,i,s,o,a,l,c,u){Ke(i)&&(i=i(s||0,e,o));var f=e[t],h=n!=="get"?n:Ke(f)?c?e[t.indexOf("set")||!Ke(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=Ke(f)?c?Zv:cp:Fu,m;if(lt(i)&&(~i.indexOf("random(")&&(i=rs(i)),i.charAt(1)==="="&&(m=hr(h,i)+(vt(h)||0),(m||m===0)&&(i=m))),!u||h!==i||vu)return!isNaN(h*i)&&i!==""?(m=new Gt(this._pt,e,t,+h||0,i-(h||0),typeof f=="boolean"?Jv:up,0,d),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!f&&!(t in e)&&Ha(t,i),Hv.call(this,e,t,h,i,d,l||en.stringFilter,c))},Wv=function(e,t,n,i,s){if(Ke(e)&&(e=ro(e,s,t,n,i)),!Kn(e)||e.style&&e.nodeType||Lt(e)||Bd(e))return lt(e)?ro(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=ro(e[a],s,t,n,i);return o},Nu=function(e,t,n,i,s,o){var a,l,c,u;if($t[e]&&(a=new $t[e]).init(s,a.rawVars?t[e]:Wv(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Gt(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==jr))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Oi,vu,Ou=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,h=i.keyframes,d=i.autoRevert,m=e._dur,p=e._startAt,g=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:g,S=e._overwrite==="auto"&&!Su,y=e.timeline,M=i.easeReverse||f,T,x,w,C,A,B,P,V,G,W,D,R,z;if(y&&(!h||!s)&&(s="none"),e._ease=lr(s,so.ease),e._rEase=M&&(lr(M)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(V=g[0]?Ui(g[0]).harness:0,R=V&&i[V.prop],T=Ua(i,Au),p&&(p._zTime<0&&p.progress(1),t<0&&u&&a&&!d?p.render(-1,!0):p.revert(u&&m?Da:_v),p._lazy=0),o){if(Bi(e._startAt=et.set(g,cn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!p&&jt(l),startAt:null,delay:0,onUpdate:c&&function(){return an(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yt||!a&&!d)&&e._startAt.revert(Da),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!p){if(t&&(a=!1),w=cn({overwrite:!1,data:"isFromStart",lazy:a&&!p&&jt(l),immediateRender:a,stagger:0,parent:_},T),R&&(w[V.prop]=R),Bi(e._startAt=et.set(g,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yt?e._startAt.revert(Da):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Ne,Ne);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&jt(l)||l&&!m,x=0;x<g.length;x++){if(A=g[x],P=A._gsap||Cu(g)[x]._gsap,e._ptLookup[x]=W={},mu[P.id]&&Fi.length&&Fa(),D=v===g?x:v.indexOf(A),V&&(G=new V).init(A,R||T,e,D,v)!==!1&&(e._pt=C=new Gt(e._pt,A,G.name,0,1,G.render,G,0,G.priority),G._props.forEach(function(q){W[q]=C}),G.priority&&(B=1)),!V||R)for(w in T)$t[w]&&(G=Nu(w,T,e,D,A,v))?G.priority&&(B=1):W[w]=C=Lu.call(e,A,w,"get",T[w],D,v,0,i.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),S&&e._pt&&(Oi=e,qe.killTweensOf(A,W,e.globalTime(t)),z=!e.parent,Oi=0),e._pt&&l&&(mu[P.id]=1)}B&&ku(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!z,h&&t<=0&&y.render(Tn,!0,!0)},Xv=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return vu=1,e.vars[t]="+=0",Ou(e,a),vu=0,l?oo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Je(n)+vt(f.e)),f.b&&(f.b=u.s+vt(f.b))},qv=function(e,t){var n=e[0]?Ui(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=es({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Yv=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Lt(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ro=function(e,t,n,i,s){return Ke(e)?e.call(t,n,i,s):lt(e)&&~e.indexOf("random(")?rs(e):e},za=Eu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",lp={};Vt(za+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return lp[r]=1});za=za.split(",");var et=(function(r){Fd(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:no(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,m=l.keyframes,p=l.defaults,g=l.scrollTrigger,_=i.parent||qe,v=(Lt(n)||Bd(n)?ui(n[0]):"length"in i)?[n]:wn(n),S,y,M,T,x,w,C,A;if(a._targets=v.length?Cu(v):oo("GSAP target "+n+" not found. https://gsap.com",!en.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,m||h||Ia(c)||Ia(u)){i=a.vars;var B=i.easeReverse||i.yoyoEase;if(S=a.timeline=new Dt({data:"nested",defaults:p||{},targets:_&&_.data==="nested"?_.vars.targets:v}),S.kill(),S.parent=S._dp=li(a),S._start=0,h||Ia(c)||Ia(u)){if(T=v.length,C=h&&Qd(h),Kn(h))for(x in h)~za.indexOf(x)&&(A||(A={}),A[x]=h[x]);for(y=0;y<T;y++)M=Ua(i,lp),M.stagger=0,B&&(M.easeReverse=B),A&&es(M,A),w=v[y],M.duration=+ro(c,li(a),y,w,v),M.delay=(+ro(u,li(a),y,w,v)||0)-a._delay,!h&&T===1&&M.delay&&(a._delay=u=M.delay,a._start+=u,M.delay=0),S.to(w,M,C?C(y,w,v):0),S._ease=Me.none;S.duration()?c=u=0:a.timeline=0}else if(m){no(cn(S.vars.defaults,{ease:"none"})),S._ease=lr(m.ease||i.ease||"none");var P=0,V,G,W;if(Lt(m))m.forEach(function(D){return S.to(v,D,">")}),S.duration();else{M={};for(x in m)x==="ease"||x==="easeEach"||Yv(x,m[x],M,m.easeEach);for(x in M)for(V=M[x].sort(function(D,R){return D.t-R.t}),P=0,y=0;y<V.length;y++)G=V[y],W={ease:G.e,duration:(G.t-(y?V[y-1].t:0))/100*c},W[x]=G.v,S.to(v,W,P),P+=W.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return d===!0&&!Su&&(Oi=li(a),qe.killTweensOf(v),Oi=0),Zn(_,li(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!m&&a._start===Xe(_._time)&&jt(f)&&bv(li(a))&&_.data!=="nested")&&(a._tTime=-Ne,a.render(Math.max(0,-u)||0)),g&&Zd(li(a),g),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-Ne&&!u?l:i<Ne?0:i,h,d,m,p,g,_,v,S;if(!c)wv(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,S=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+i,s,o);if(h=Xe(f%p),f===l?(m=this._repeat,h=c):(g=Xe(f/p),m=~~g,m&&m===g?(h=c,m--):h>c&&(h=c)),_=this._yoyo&&m&1,_&&(h=c-h),g=ts(this._tTime,p),h===a&&!o&&this._initted&&m===g)return this._tTime=f,this;m!==g&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==p&&this._initted&&(this._lock=o=1,this.render(Xe(p*m),!0).invalidate()._lock=0)}if(!this._initted){if(Kd(this,u?i:h,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==g))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var M=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(y?-1:1)/M:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!g&&(an(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;S&&S.render(i<0?i:S._dur*S._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&gu(this,i,s,o),an(this,"onUpdate")),this._repeat&&m!==g&&this.vars.onRepeat&&!s&&this.parent&&an(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&gu(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Bi(this,1),!s&&!(u&&!a)&&(f||a||_)&&(an(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){lo||Qt.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Ou(this,c),u=this._ease(c/this._dur),Xv(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(qa(this,0),this.parent||qd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?eo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!yt),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Oi&&Oi.vars.overwrite!==!0)._first||eo(this),this.parent&&o!==this.timeline.totalDuration()&&ns(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?wn(i):a,c=this._ptLookup,u=this._pt,f,h,d,m,p,g,_;if((!s||s==="all")&&Sv(a,l))return s==="all"&&(this._pt=0),eo(this);for(f=this._op=this._op||[],s!=="all"&&(lt(s)&&(p={},Vt(s,function(v){return p[v]=1}),s=p),s=qv(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],s==="all"?(f[_]=s,m=h,d={}):(d=f[_]=f[_]||{},m=s);for(p in m)g=h&&h[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&Wa(this,g,"_pt"),delete h[p]),d!=="all"&&(d[p]=1)}return this._initted&&!this._pt&&u&&eo(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return io(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return io(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return qe.killTweensOf(i,s,o)},e})(co);cn(et.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vt("staggerTo,staggerFrom,staggerFromTo",function(r){et[r]=function(){var e=new Dt,t=_u.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Fu=function(e,t,n){return e[t]=n},cp=function(e,t,n){return e[t](n)},Zv=function(e,t,n,i){return e[t](i.fp,n)},Kv=function(e,t,n){return e.setAttribute(t,n)},Ya=function(e,t){return Ke(e[t])?cp:Ga(e[t])&&e.setAttribute?Kv:Fu},up=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Jv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Uu=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Bu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},$v=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},Qv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Wa(this,t,"_pt"):t.dep||(n=1),t=i;return!n},jv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},ku=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Gt=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||up,this.d=l||this,this.set=c||Fu,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=jv,this.m=n,this.mt=s,this.tween=i},r})();Vt(Eu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Au[r]=1});ln.TweenMax=ln.TweenLite=et;ln.TimelineLite=ln.TimelineMax=Dt;qe=new Dt({sortChildren:!1,defaults:so,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});en.stringFilter=Iu;var cr=[],Na={},eS=[],Od=0,tS=0,hu=function(e){return(Na[e]||eS).map(function(t){return t()})},uo=function(){var e=Date.now(),t=[];e-Od>2&&(hu("matchMediaInit"),cr.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Yn.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),hu("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Od=e,hu("matchMedia"))},hp=(function(){function r(t,n){this.selector=n&&xu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=tS++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Ke(n)&&(s=i,i=n,n=Ke);var o=this,a=function(){var c=Ge,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=xu(s)),Ge=o,f=i.apply(o,arguments),Ke(f)&&o._r.push(f),Ge=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===Ke?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ge;Ge=null,n(this),Ge=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof et&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Dt?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof et)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=cr.length;o--;)cr[o].id===this.id&&cr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(uo):a.removeEventListener("change",uo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),nS=(function(){function r(t){this.contexts=[],this.scope=t,Ge&&Ge.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Kn(n)||(n={matches:n});var o=new hp(0,s||this.scope),a=o.conditions={},l,c,u;Ge&&!o.selector&&(o.selector=Ge.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Yn.matchMedia(n[c]),l&&(cr.indexOf(o)<0&&cr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(uo):l.addEventListener("change",uo),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Va={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return rp(i)})},timeline:function(e){return new Dt(e)},getTweensOf:function(e,t){return qe.getTweensOf(e,t)},getProperty:function(e,t,n,i){lt(e)&&(e=wn(e)[0]);var s=Ui(e||{}).get,o=n?Xd:Wd;return n==="native"&&(n=""),e&&(t?o(($t[t]&&$t[t].get||s)(e,t,n,i)):function(a,l,c){return o(($t[a]&&$t[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=wn(e),e.length>1){var i=e.map(function(u){return Nt.quickSetter(u,t,n)}),s=i.length;return function(u){for(var f=s;f--;)i[f](u)}}e=e[0]||{};var o=$t[t],a=Ui(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;jr._pt=0,f.init(e,n?u+n:u,jr,0,[e]),f.render(1,f),jr._pt&&Bu(1,jr)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Nt.to(e,cn((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return qe.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=lr(e.ease,so.ease)),Pd(so,e||{})},config:function(e){return Pd(en,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!$t[a]&&!ln[a]&&oo(t+" effect requires "+a+" plugin.")}),au[t]=function(a,l,c){return n(wn(a),cn(l||{},s),c)},o&&(Dt.prototype[t]=function(a,l,c){return this.add(au[t](a,Kn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Me[e]=lr(t)},parseEase:function(e,t){return arguments.length?lr(e,t):Me},getById:function(e){return qe.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Dt(e),i,s;for(n.smoothChildTiming=jt(e.smoothChildTiming),qe.remove(n),n._dp=0,n._time=n._tTime=qe._time,i=qe._first;i;)s=i._next,(t||!(!i._dur&&i instanceof et&&i.vars.onComplete===i._targets[0]))&&Zn(n,i,i._start-i._delay),i=s;return Zn(qe,n,0),n},context:function(e,t){return e?new hp(e,t):Ge},matchMedia:function(e){return new nS(e)},matchMediaRefresh:function(){return cr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||uo()},addEventListener:function(e,t){var n=Na[e]||(Na[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Na[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Lv,wrapYoyo:Nv,distribute:Qd,random:ep,snap:jd,normalize:Dv,getUnit:vt,clamp:Cv,splitColor:sp,toArray:wn,selector:xu,mapRange:np,pipe:Pv,unitize:Iv,interpolate:Ov,shuffle:$d},install:zd,effects:au,ticker:Qt,updateRoot:Dt.updateRoot,plugins:$t,globalTimeline:qe,core:{PropTween:Gt,globals:Vd,Tween:et,Timeline:Dt,Animation:co,getCache:Ui,_removeLinkedListItem:Wa,reverting:function(){return yt},context:function(e){return e&&Ge&&(Ge.data.push(e),e._ctx=Ge),Ge},suppressOverwrites:function(e){return Su=e}}};Vt("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Va[r]=et[r]});Qt.add(Dt.updateRoot);jr=Va.to({},{duration:0});var iS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},rS=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=iS(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},fu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(lt(s)&&(l={},Vt(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}rS(a,s)}}}},Nt=Va.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)yt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},fu("roundProps",yu),fu("modifiers"),fu("snap",jd))||Va;et.version=Dt.version=Nt.version="3.15.1";kd=1;Mu()&&is();var sS=Me.Power0,oS=Me.Power1,aS=Me.Power2,lS=Me.Power3,cS=Me.Power4,uS=Me.Linear,hS=Me.Quad,fS=Me.Cubic,dS=Me.Quart,pS=Me.Quint,mS=Me.Strong,gS=Me.Elastic,_S=Me.Back,xS=Me.SteppedEase,yS=Me.Bounce,vS=Me.Sine,SS=Me.Expo,MS=Me.Circ;var fp,zi,os,Xu,gr,bS,dp,qu,TS=function(){return typeof window<"u"},fi={},mr=180/Math.PI,as=Math.PI/180,ss=Math.atan2,pp=1e8,Yu=/([A-Z])/g,wS=/(left|right|width|margin|padding|x)/i,AS=/[\s,\(]\S/,Jn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Vu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ES=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},CS=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},RS=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},PS=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Mp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},bp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},IS=function(e,t,n){return e.style[t]=n},DS=function(e,t,n){return e.style.setProperty(t,n)},LS=function(e,t,n){return e._gsap[t]=n},NS=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},OS=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},FS=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Ye="transform",tn=Ye+"Origin",US=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in fi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Jn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=hi(i,a)}):this.tfm[e]=o.x?o[e]:hi(i,e),e===tn&&(this.tfm.zOrigin=o.zOrigin);else return Jn.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Ye)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(tn,t,"")),e=Ye}(s||t)&&this.props.push(e,t,s[e])},Tp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},BS=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Yu,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=qu(),(!s||!s.isStart)&&!n[Ye]&&(Tp(n),i.zOrigin&&n[tn]&&(n[tn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},wp=function(e,t){var n={target:e,props:[],revert:BS,save:US};return e._gsap||Nt.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Ap,Gu=function(e,t){var n=zi.createElementNS?zi.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):zi.createElement(e);return n&&n.style?n:zi.createElement(e)},un=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Yu,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,ls(t)||t,1)||""},mp="O,Moz,ms,Ms,Webkit".split(","),ls=function(e,t,n){var i=t||gr,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(mp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?mp[o]:"")+e},Hu=function(){TS()&&window.document&&(fp=window,zi=fp.document,os=zi.documentElement,gr=Gu("div")||{style:{}},bS=Gu("div"),Ye=ls(Ye),tn=Ye+"Origin",gr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ap=!!ls("perspective"),qu=Nt.core.reverting,Xu=1)},gp=function(e){var t=e.ownerSVGElement,n=Gu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),os.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),os.removeChild(n),s},_p=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Ep=function(e){var t,n;try{t=e.getBBox()}catch{t=gp(e),n=1}return t&&(t.width||t.height)||n||(t=gp(e)),t&&!t.width&&!t.x&&!t.y?{x:+_p(e,["x","cx","x1"])||0,y:+_p(e,["y","cy","y1"])||0,width:0,height:0}:t},Cp=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ep(e))},Gi=function(e,t){if(t){var n=e.style,i;t in fi&&t!==tn&&(t=Ye),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Yu,"-$1").toLowerCase())):n.removeAttribute(t)}},Vi=function(e,t,n,i,s,o){var a=new Gt(e._pt,t,n,0,1,o?bp:Mp);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},xp={deg:1,rad:1,turn:1},kS={grid:1,flex:1},Hi=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=gr.style,l=wS.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=i==="px",d=i==="%",m,p,g,_;if(i===o||!s||xp[i]||xp[o])return s;if(o!=="px"&&!h&&(s=r(e,t,n,"px")),_=e.getCTM&&Cp(e),(d||o==="%")&&(fi[t]||~t.indexOf("adius")))return m=_?e.getBBox()[l?"width":"height"]:e[u],Je(d?s/m*f:s/100*m);if(a[l?"width":"height"]=f+(h?o:i),p=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===zi||!p.appendChild)&&(p=zi.body),g=p._gsap,g&&d&&g.width&&l&&g.time===Qt.time&&!g.uncache)return Je(s/g.width*f);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+i,m=e[u],v?e.style[t]=v:Gi(e,t)}else(d||o==="%")&&!kS[un(p,"display")]&&(a.position=un(e,"position")),p===e&&(a.position="static"),p.appendChild(gr),m=gr[u],p.removeChild(gr),a.position="absolute";return l&&d&&(g=Ui(p),g.time=Qt.time,g.width=p[u]),Je(h?m*s/f:m&&s?f/m*s:0)},hi=function(e,t,n,i){var s;return Xu||Hu(),t in Jn&&t!=="transform"&&(t=Jn[t],~t.indexOf(",")&&(t=t.split(",")[0])),fi[t]&&t!=="transform"?(s=mo(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Ka(un(e,tn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Za[t]&&Za[t](e,t,n)||un(e,t)||Ru(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Hi(e,t,s,n)+n:s},zS=function(e,t,n,i){if(!n||n==="none"){var s=ls(t,e,1),o=s&&un(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=un(e,"borderTopColor"))}var a=new Gt(this._pt,e.style,t,0,1,Uu),l=0,c=0,u,f,h,d,m,p,g,_,v,S,y,M;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=un(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=e.style[t],e.style[t]=i,i=un(e,t)||i,p?e.style[t]=p:Gi(e,t)),u=[n,i],Iu(u),n=u[0],i=u[1],h=n.match(ur)||[],M=i.match(ur)||[],M.length){for(;f=ur.exec(i);)g=f[0],v=i.substring(l,f.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),g!==(p=h[c++]||"")&&(d=parseFloat(p)||0,y=p.substr((d+"").length),g.charAt(1)==="="&&(g=hr(d,g)+y),_=parseFloat(g),S=g.substr((_+"").length),l=ur.lastIndex-S.length,S||(S=S||en.units[t]||y,l===i.length&&(i+=S,a.e+=S)),y!==S&&(d=Hi(e,t,p,S)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:_-d,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?bp:Mp;return Tu.test(i)&&(a.e=0),this._pt=a,a},yp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},VS=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=yp[n]||n,t[1]=yp[i]||i,t.join(" ")},GS=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],fi[a]&&(l=1,a=a==="transformOrigin"?tn:Ye),Gi(n,a);l&&(Gi(n,Ye),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",mo(n,1),o.uncache=1,Tp(i)))}},Za={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Gt(e._pt,t,n,0,0,GS);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},po=[1,0,0,1,0,0],Rp={},Pp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},vp=function(e){var t=un(e,Ye);return Pp(t)?po:t.substr(7).match(bu).map(Je)},Zu=function(e,t){var n=e._gsap||Ui(e),i=e.style,s=vp(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?po:s):(s===po&&!e.offsetParent&&e!==os&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,os.appendChild(e)),s=vp(e),l?i.display=l:Gi(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):os.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Wu=function(e,t,n,i,s,o){var a=e._gsap,l=s||Zu(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],m=l[1],p=l[2],g=l[3],_=l[4],v=l[5],S=t.split(" "),y=parseFloat(S[0])||0,M=parseFloat(S[1])||0,T,x,w,C;n?l!==po&&(x=d*g-m*p)&&(w=y*(g/x)+M*(-p/x)+(p*v-g*_)/x,C=y*(-m/x)+M*(d/x)-(d*v-m*_)/x,y=w,M=C):(T=Ep(e),y=T.x+(~S[0].indexOf("%")?y/100*T.width:y),M=T.y+(~(S[1]||S[0]).indexOf("%")?M/100*T.height:M)),i||i!==!1&&a.smooth?(_=y-c,v=M-u,a.xOffset=f+(_*d+v*p)-_,a.yOffset=h+(_*m+v*g)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=M,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[tn]="0px 0px",o&&(Vi(o,a,"xOrigin",c,y),Vi(o,a,"yOrigin",u,M),Vi(o,a,"xOffset",f,a.xOffset),Vi(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+M)},mo=function(e,t){var n=e._gsap||new Du(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=un(e,tn)||"0",u,f,h,d,m,p,g,_,v,S,y,M,T,x,w,C,A,B,P,V,G,W,D,R,z,q,b,j,I,Y,F,L;return u=f=h=p=g=_=v=S=y=0,d=m=1,n.svg=!!(e.getCTM&&Cp(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ye]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ye]!=="none"?l[Ye]:"")),i.scale=i.rotate=i.translate="none"),x=Zu(e,n.svg),n.svg&&(n.uncache?(z=e.getBBox(),c=n.xOrigin-z.x+"px "+(n.yOrigin-z.y)+"px",R=""):R=!t&&e.getAttribute("data-svg-origin"),Wu(e,R||c,!!R||n.originIsAbsolute,n.smooth!==!1,x)),M=n.xOrigin||0,T=n.yOrigin||0,x!==po&&(B=x[0],P=x[1],V=x[2],G=x[3],u=W=x[4],f=D=x[5],x.length===6?(d=Math.sqrt(B*B+P*P),m=Math.sqrt(G*G+V*V),p=B||P?ss(P,B)*mr:0,v=V||G?ss(V,G)*mr+p:0,v&&(m*=Math.abs(Math.cos(v*as))),n.svg&&(u-=M-(M*B+T*V),f-=T-(M*P+T*G))):(L=x[6],Y=x[7],b=x[8],j=x[9],I=x[10],F=x[11],u=x[12],f=x[13],h=x[14],w=ss(L,I),g=w*mr,w&&(C=Math.cos(-w),A=Math.sin(-w),R=W*C+b*A,z=D*C+j*A,q=L*C+I*A,b=W*-A+b*C,j=D*-A+j*C,I=L*-A+I*C,F=Y*-A+F*C,W=R,D=z,L=q),w=ss(-V,I),_=w*mr,w&&(C=Math.cos(-w),A=Math.sin(-w),R=B*C-b*A,z=P*C-j*A,q=V*C-I*A,F=G*A+F*C,B=R,P=z,V=q),w=ss(P,B),p=w*mr,w&&(C=Math.cos(w),A=Math.sin(w),R=B*C+P*A,z=W*C+D*A,P=P*C-B*A,D=D*C-W*A,B=R,W=z),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,_=180-_),d=Je(Math.sqrt(B*B+P*P+V*V)),m=Je(Math.sqrt(D*D+L*L)),w=ss(W,D),v=Math.abs(w)>2e-4?w*mr:0,y=F?1/(F<0?-F:F):0),n.svg&&(R=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Pp(un(e,Ye)),R&&e.setAttribute("transform",R))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=p<=0?180:-180,p+=p<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Je(d),n.scaleY=Je(m),n.rotation=Je(p)+a,n.rotationX=Je(g)+a,n.rotationY=Je(_)+a,n.skewX=v+a,n.skewY=S+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[tn]=Ka(c)),n.xOffset=n.yOffset=0,n.force3D=en.force3D,n.renderTransform=n.svg?WS:Ap?Ip:HS,n.uncache=0,n},Ka=function(e){return(e=e.split(" "))[0]+" "+e[1]},zu=function(e,t,n){var i=vt(t);return Je(parseFloat(t)+parseFloat(Hi(e,"x",n+"px",i)))+i},HS=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Ip(e,t)},dr="0deg",fo="0px",pr=") ",Ip=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,m=n.scaleX,p=n.scaleY,g=n.transformPerspective,_=n.force3D,v=n.target,S=n.zOrigin,y="",M=_==="auto"&&e&&e!==1||_===!0;if(S&&(f!==dr||u!==dr)){var T=parseFloat(u)*as,x=Math.sin(T),w=Math.cos(T),C;T=parseFloat(f)*as,C=Math.cos(T),o=zu(v,o,x*C*-S),a=zu(v,a,-Math.sin(T)*-S),l=zu(v,l,w*C*-S+S)}g!==fo&&(y+="perspective("+g+pr),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(M||o!==fo||a!==fo||l!==fo)&&(y+=l!==fo||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+pr),c!==dr&&(y+="rotate("+c+pr),u!==dr&&(y+="rotateY("+u+pr),f!==dr&&(y+="rotateX("+f+pr),(h!==dr||d!==dr)&&(y+="skew("+h+", "+d+pr),(m!==1||p!==1)&&(y+="scale("+m+", "+p+pr),v.style[Ye]=y||"translate(0, 0)"},WS=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,m=n.xOrigin,p=n.yOrigin,g=n.xOffset,_=n.yOffset,v=n.forceCSS,S=parseFloat(o),y=parseFloat(a),M,T,x,w,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=as,c*=as,M=Math.cos(l)*f,T=Math.sin(l)*f,x=Math.sin(l-c)*-h,w=Math.cos(l-c)*h,c&&(u*=as,C=Math.tan(c-u),C=Math.sqrt(1+C*C),x*=C,w*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),M*=C,T*=C)),M=Je(M),T=Je(T),x=Je(x),w=Je(w)):(M=f,w=h,T=x=0),(S&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(S=Hi(d,"x",o,"px"),y=Hi(d,"y",a,"px")),(m||p||g||_)&&(S=Je(S+m-(m*M+p*x)+g),y=Je(y+p-(m*T+p*w)+_)),(i||s)&&(C=d.getBBox(),S=Je(S+i/100*C.width),y=Je(y+s/100*C.height)),C="matrix("+M+","+T+","+x+","+w+","+S+","+y+")",d.setAttribute("transform",C),v&&(d.style[Ye]=C)},XS=function(e,t,n,i,s){var o=360,a=lt(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?mr:1),c=l-i,u=i+c+"deg",f,h;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*pp)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*pp)%o-~~(c/o)*o)),e._pt=h=new Gt(e._pt,t,n,i,c,ES),h.e=u,h.u="deg",e._props.push(n),h},Sp=function(e,t){for(var n in t)e[n]=t[n];return e},qS=function(e,t,n){var i=Sp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,h,d,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ye]=t,a=mo(n,1),Gi(n,Ye),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ye],o[Ye]=t,a=mo(n,1),o[Ye]=c);for(l in fi)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=vt(c),m=vt(u),f=d!==m?Hi(n,l,c,m):parseFloat(c),h=parseFloat(u),e._pt=new Gt(e._pt,a,l,f,h-f,Vu),e._pt.u=m||0,e._props.push(l));Sp(a,i)};Vt("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Za[e>1?"border"+r:r]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(m){return hi(a,m,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(m,p){return d[m]=h[p]=h[p]||h[(p-1)/2|0]}),a.init(l,d,f)}});var Ku={name:"css",register:Hu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,h,d,m,p,g,_,v,S,y,M,T,x,w,C;Xu||Hu(),this.styles=this.styles||wp(e),w=this.styles.props,this.tween=n;for(p in t)if(p!=="autoRound"&&(u=t[p],!($t[p]&&Nu(p,t,n,i,e,s)))){if(d=typeof u,m=Za[p],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=rs(u)),m)m(this,e,p,u,n)&&(x=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),u+="",ci.lastIndex=0,ci.test(c)||(g=vt(c),_=vt(u),_?g!==_&&(c=Hi(e,p,c,_)+_):g&&(u+=g)),this.add(a,"setProperty",c,u,i,s,0,0,p),o.push(p),w.push(p,0,a[p]);else if(d!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,i,e,s):l[p],lt(c)&&~c.indexOf("random(")&&(c=rs(c)),vt(c+"")||c==="auto"||(c+=en.units[p]||vt(hi(e,p))||""),(c+"").charAt(1)==="="&&(c=hi(e,p))):c=hi(e,p),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),p in Jn&&(p==="autoAlpha"&&(h===1&&hi(e,"visibility")==="hidden"&&f&&(h=0),w.push("visibility",0,a.visibility),Vi(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),p!=="scale"&&p!=="transform"&&(p=Jn[p],~p.indexOf(",")&&(p=p.split(",")[0]))),S=p in fi,S){if(this.styles.save(p),C=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=un(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=un(e,"perspective"),A?e.style.perspective=A:Gi(e,"perspective")}f=parseFloat(u)}if(y||(M=e._gsap,M.renderTransform&&!t.parseTransform||mo(e,t.parseTransform),T=t.smoothOrigin!==!1&&M.smooth,y=this._pt=new Gt(this._pt,a,Ye,0,1,M.renderTransform,M,0,-1),y.dep=1),p==="scale")this._pt=new Gt(this._pt,M,"scaleY",M.scaleY,(v?hr(M.scaleY,v+f):f)-M.scaleY||0,Vu),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){w.push(tn,0,a[tn]),u=VS(u),M.svg?Wu(e,u,0,T,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==M.zOrigin&&Vi(this,M,"zOrigin",M.zOrigin,_),Vi(this,a,p,Ka(c),Ka(u)));continue}else if(p==="svgOrigin"){Wu(e,u,1,T,0,this);continue}else if(p in Rp){XS(this,M,p,h,v?hr(h,v+u):u);continue}else if(p==="smoothOrigin"){Vi(this,M,"smooth",M.smooth,u);continue}else if(p==="force3D"){M[p]=u;continue}else if(p==="transform"){qS(this,u,e);continue}}else p in a||(p=ls(p)||p);if(S||(f||f===0)&&(h||h===0)&&!AS.test(u)&&p in a)g=(c+"").substr((h+"").length),f||(f=0),_=vt(u)||(p in en.units?en.units[p]:g),g!==_&&(h=Hi(e,p,c,_)),this._pt=new Gt(this._pt,S?M:a,p,h,(v?hr(h,v+f):f)-h,!S&&(_==="px"||p==="zIndex")&&t.autoRound!==!1?PS:Vu),this._pt.u=_||0,S&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=RS):g!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=CS);else if(p in a)zS.call(this,e,p,c,v?v+u:u);else if(p in e)this.add(e,p,c||e[p],v?v+u:u,i,s);else if(p!=="parseTransform"){Ha(p,u);continue}S||(p in a?w.push(p,0,a[p]):typeof e[p]=="function"?w.push(p,2,e[p]()):w.push(p,1,c||e[p])),o.push(p)}}x&&ku(this)},render:function(e,t){if(t.tween._time||!qu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:hi,aliases:Jn,getSetter:function(e,t,n){var i=Jn[t];return i&&i.indexOf(",")<0&&(t=i),t in fi&&t!==tn&&(e._gsap.x||hi(e,"x"))?n&&dp===n?t==="scale"?NS:LS:(dp=n||{})&&(t==="scale"?OS:FS):e.style&&!Ga(e.style[t])?IS:~t.indexOf("-")?DS:Ya(e,t)},core:{_removeProperty:Gi,_getMatrix:Zu}};Nt.utils.checkPrefix=ls;Nt.core.getStyleSaver=wp;(function(r,e,t,n){var i=Vt(r+","+e+","+t,function(s){fi[s]=1});Vt(e,function(s){en.units[s]="deg",Rp[s]=1}),Jn[i[13]]=r+","+e,Vt(n,function(s){var o=s.split(":");Jn[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){en.units[r]="px"});Nt.registerPlugin(Ku);var He=Nt.registerPlugin(Ku)||Nt,PP=He.core.Tween;function Dp(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function YS(r,e,t){return e&&Dp(r.prototype,e),t&&Dp(r,t),r}var St,Qa,ZS,nn,Wi,Xi,us,Np,_r,hs,Op,di,zn,Fp,Up=function(){return St||typeof window<"u"&&(St=window.gsap)&&St.registerPlugin&&St},Bp=1,cs=[],pe=[],Vn=[],_o=Date.now,Ju=function(e,t){return t},KS=function(){var e=hs.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,pe),i.push.apply(i,Vn),pe=n,Vn=i,Ju=function(o,a){return t[o](a)}},mi=function(e,t){return~Vn.indexOf(e)&&Vn[Vn.indexOf(e)+1][t]},xo=function(e){return!!~Op.indexOf(e)},Wt=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Ht=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Ja="scrollLeft",$a="scrollTop",$u=function(){return di&&di.isPressed||pe.cache++},ja=function(e,t){var n=function i(s){if(s||s===0){Bp&&nn.history.scrollRestoration!=="manual"&&(nn.history.scrollRestoration="manual");var o=di&&di.isPressed;s=i.v=Math.round(s)||(di&&di.iOS?1:0),e(s),i.cacheID=pe.cache,o&&Ju("ss",s)}else(t||pe.cache!==i.cacheID||Ju("ref"))&&(i.cacheID=pe.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Ot={s:Ja,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ja(function(r){return arguments.length?nn.scrollTo(r,rt.sc()):nn.pageXOffset||Wi[Ja]||Xi[Ja]||us[Ja]||0})},rt={s:$a,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ot,sc:ja(function(r){return arguments.length?nn.scrollTo(Ot.sc(),r):nn.pageYOffset||Wi[$a]||Xi[$a]||us[$a]||0})},Xt=function(e,t){return(t&&t._ctx&&t._ctx.selector||St.utils.toArray)(e)[0]||(typeof e=="string"&&St.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},JS=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},pi=function(e,t){var n=t.s,i=t.sc;xo(e)&&(e=Wi.scrollingElement||Xi);var s=pe.indexOf(e),o=i===rt.sc?1:2;!~s&&(s=pe.push(e)-1),pe[s+o]||Wt(e,"scroll",$u);var a=pe[s+o],l=a||(pe[s+o]=ja(mi(e,n),!0)||(xo(e)?i:ja(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=St.getProperty(e,"scrollBehavior")==="smooth"),l},el=function(e,t,n){var i=e,s=e,o=_o(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,p){var g=_o();p||g-o>l?(s=i,i=m,a=o,o=g):n?i+=m:i=s+(m-s)/(g-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},h=function(m){var p=a,g=s,_=_o();return(m||m===0)&&m!==i&&u(m),o===a||_-a>c?0:(i+(n?g:-g))/((n?_:o)-p)*1e3};return{update:u,reset:f,getVelocity:h}},go=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Lp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},kp=function(){hs=St.core.globals().ScrollTrigger,hs&&hs.core&&KS()},zp=function(e){return St=e||Up(),!Qa&&St&&typeof document<"u"&&document.body&&(nn=window,Wi=document,Xi=Wi.documentElement,us=Wi.body,Op=[nn,Wi,Xi,us],ZS=St.utils.clamp,Fp=St.core.context||function(){},_r="onpointerenter"in us?"pointer":"mouse",Np=$e.isTouch=nn.matchMedia&&nn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in nn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,zn=$e.eventTypes=("ontouchstart"in Xi?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Xi?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Bp=0},500),Qa=1),hs||kp(),Qa};Ot.op=rt;pe.cache=0;var $e=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Qa||zp(St)||console.warn("Please gsap.registerPlugin(Observer)"),hs||kp();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,h=n.onStopDelay,d=n.ignore,m=n.wheelSpeed,p=n.event,g=n.onDragStart,_=n.onDragEnd,v=n.onDrag,S=n.onPress,y=n.onRelease,M=n.onRight,T=n.onLeft,x=n.onUp,w=n.onDown,C=n.onChangeX,A=n.onChangeY,B=n.onChange,P=n.onToggleX,V=n.onToggleY,G=n.onHover,W=n.onHoverEnd,D=n.onMove,R=n.ignoreCheck,z=n.isNormalizer,q=n.onGestureStart,b=n.onGestureEnd,j=n.onWheel,I=n.onEnable,Y=n.onDisable,F=n.onClick,L=n.scrollSpeed,N=n.capture,O=n.allowClicks,U=n.lockAxis,se=n.onLockAxis;this.target=a=Xt(a)||Xi,this.vars=n,d&&(d=St.utils.toArray(d)),i=i||1e-9,s=s||0,m=m||1,L=L||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(nn.getComputedStyle(us).lineHeight)||22);var J,ne,ee,k,Z,le,me,E=this,Le=0,tt=0,be=n.passive||!u&&n.passive!==!1,ge=pi(a,Ot),Ae=pi(a,rt),Re=ge(),Be=Ae(),Te=~o.indexOf("touch")&&!~o.indexOf("pointer")&&zn[0]==="pointerdown",Jt=xo(a),we=a.ownerDocument||Wi,wt=[0,0,0],kt=[0,0,0],te=0,Q=function(){return te=_o()},re=function(oe,Ce){return(E.event=oe)&&d&&JS(oe.target,d)||Ce&&Te&&oe.pointerType!=="touch"||R&&R(oe,Ce)},Ee=function(){E._vx.reset(),E._vy.reset(),ne.pause(),f&&f(E)},Oe=function(){var oe=E.deltaX=Lp(wt),Ce=E.deltaY=Lp(kt),H=Math.abs(oe)>=i,ce=Math.abs(Ce)>=i;B&&(H||ce)&&B(E,oe,Ce,wt,kt),H&&(M&&E.deltaX>0&&M(E),T&&E.deltaX<0&&T(E),C&&C(E),P&&E.deltaX<0!=Le<0&&P(E),Le=E.deltaX,wt[0]=wt[1]=wt[2]=0),ce&&(w&&E.deltaY>0&&w(E),x&&E.deltaY<0&&x(E),A&&A(E),V&&E.deltaY<0!=tt<0&&V(E),tt=E.deltaY,kt[0]=kt[1]=kt[2]=0),(k||ee)&&(D&&D(E),ee&&(g&&ee===1&&g(E),v&&v(E),ee=0),k=!1),le&&!(le=!1)&&se&&se(E),Z&&(j(E),Z=!1),J=0},nt=function(oe,Ce,H){wt[H]+=oe,kt[H]+=Ce,E._vx.update(oe),E._vy.update(Ce),c?J||(J=requestAnimationFrame(Oe)):Oe()},ot=function(oe,Ce){U&&!me&&(E.axis=me=Math.abs(oe)>Math.abs(Ce)?"x":"y",le=!0),me!=="y"&&(wt[2]+=oe,E._vx.update(oe,!0)),me!=="x"&&(kt[2]+=Ce,E._vy.update(Ce,!0)),c?J||(J=requestAnimationFrame(Oe)):Oe()},it=function(oe){if(!re(oe,1)){oe=go(oe,u);var Ce=oe.clientX,H=oe.clientY,ce=Ce-E.x,ie=H-E.y,ue=E.isDragging;E.x=Ce,E.y=H,(ue||(ce||ie)&&(Math.abs(E.startX-Ce)>=s||Math.abs(E.startY-H)>=s))&&(ee||(ee=ue?2:1),ue||(E.isDragging=!0),ot(ce,ie))}},gt=E.onPress=function(he){re(he,1)||he&&he.button||(E.axis=me=null,ne.pause(),E.isPressed=!0,he=go(he),Le=tt=0,E.startX=E.x=he.clientX,E.startY=E.y=he.clientY,E._vx.reset(),E._vy.reset(),Wt(z?a:we,zn[1],it,be,!0),E.deltaX=E.deltaY=0,S&&S(E))},ae=E.onRelease=function(he){if(!re(he,1)){Ht(z?a:we,zn[1],it,!0);var oe=!isNaN(E.y-E.startY),Ce=E.isDragging,H=Ce&&(Math.abs(E.x-E.startX)>3||Math.abs(E.y-E.startY)>3),ce=go(he);!H&&oe&&(E._vx.reset(),E._vy.reset(),u&&O&&St.delayedCall(.08,function(){if(_o()-te>300&&!he.defaultPrevented){if(he.target.click)he.target.click();else if(we.createEvent){var ie=we.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,nn,1,ce.screenX,ce.screenY,ce.clientX,ce.clientY,!1,!1,!1,!1,0,null),he.target.dispatchEvent(ie)}}})),E.isDragging=E.isGesturing=E.isPressed=!1,f&&Ce&&!z&&ne.restart(!0),ee&&Oe(),_&&Ce&&_(E),y&&y(E,H)}},Ln=function(oe){return oe.touches&&oe.touches.length>1&&(E.isGesturing=!0)&&q(oe,E.isDragging)},Nn=function(){return(E.isGesturing=!1)||b(E)},On=function(oe){if(!re(oe)){var Ce=ge(),H=Ae();nt((Ce-Re)*L,(H-Be)*L,1),Re=Ce,Be=H,f&&ne.restart(!0)}},Fn=function(oe){if(!re(oe)){oe=go(oe,u),j&&(Z=!0);var Ce=(oe.deltaMode===1?l:oe.deltaMode===2?nn.innerHeight:1)*m;nt(oe.deltaX*Ce,oe.deltaY*Ce,0),f&&!z&&ne.restart(!0)}},rr=function(oe){if(!re(oe)){var Ce=oe.clientX,H=oe.clientY,ce=Ce-E.x,ie=H-E.y;E.x=Ce,E.y=H,k=!0,f&&ne.restart(!0),(ce||ie)&&ot(ce,ie)}},Wr=function(oe){E.event=oe,G(E)},ri=function(oe){E.event=oe,W(E)},Ws=function(oe){return re(oe)||go(oe,u)&&F(E)};ne=E._dc=St.delayedCall(h||.25,Ee).pause(),E.deltaX=E.deltaY=0,E._vx=el(0,50,!0),E._vy=el(0,50,!0),E.scrollX=ge,E.scrollY=Ae,E.isDragging=E.isGesturing=E.isPressed=!1,Fp(this),E.enable=function(he){return E.isEnabled||(Wt(Jt?we:a,"scroll",$u),o.indexOf("scroll")>=0&&Wt(Jt?we:a,"scroll",On,be,N),o.indexOf("wheel")>=0&&Wt(a,"wheel",Fn,be,N),(o.indexOf("touch")>=0&&Np||o.indexOf("pointer")>=0)&&(Wt(a,zn[0],gt,be,N),Wt(we,zn[2],ae),Wt(we,zn[3],ae),O&&Wt(a,"click",Q,!0,!0),F&&Wt(a,"click",Ws),q&&Wt(we,"gesturestart",Ln),b&&Wt(we,"gestureend",Nn),G&&Wt(a,_r+"enter",Wr),W&&Wt(a,_r+"leave",ri),D&&Wt(a,_r+"move",rr)),E.isEnabled=!0,E.isDragging=E.isGesturing=E.isPressed=k=ee=!1,E._vx.reset(),E._vy.reset(),Re=ge(),Be=Ae(),he&&he.type&&gt(he),I&&I(E)),E},E.disable=function(){E.isEnabled&&(cs.filter(function(he){return he!==E&&xo(he.target)}).length||Ht(Jt?we:a,"scroll",$u),E.isPressed&&(E._vx.reset(),E._vy.reset(),Ht(z?a:we,zn[1],it,!0)),Ht(Jt?we:a,"scroll",On,N),Ht(a,"wheel",Fn,N),Ht(a,zn[0],gt,N),Ht(we,zn[2],ae),Ht(we,zn[3],ae),Ht(a,"click",Q,!0),Ht(a,"click",Ws),Ht(we,"gesturestart",Ln),Ht(we,"gestureend",Nn),Ht(a,_r+"enter",Wr),Ht(a,_r+"leave",ri),Ht(a,_r+"move",rr),E.isEnabled=E.isPressed=E.isDragging=!1,Y&&Y(E))},E.kill=E.revert=function(){E.disable();var he=cs.indexOf(E);he>=0&&cs.splice(he,1),di===E&&(di=0)},cs.push(E),z&&xo(a)&&(di=E),E.enable(p)},YS(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();$e.version="3.15.1";$e.create=function(r){return new $e(r)};$e.register=zp;$e.getAll=function(){return cs.slice()};$e.getById=function(r){return cs.filter(function(e){return e.vars.id===r})[0]};Up()&&St.registerPlugin($e);var $,ms,xe,De,dn,Pe,hh,gl,Io,wo,vo,tl,Ft,yl,rh,Yt,Vp,Gp,gs,rm,Qu,sm,qt,sh,om,am,qi,oh,fh,_s,dh,Yi,ah,ju,nl=1,Ut=Date.now,eh=Ut(),Cn=0,So=0,Hp=function(e,t,n){var i=fn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Wp=function(e,t){return t&&(!fn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},$S=function r(){return So&&requestAnimationFrame(r)},Xp=function(){return yl=1},qp=function(){return yl=0},$n=function(e){return e},Mo=function(e){return Math.round(e*1e5)/1e5||0},lm=function(){return typeof window<"u"},cm=function(){return $||lm()&&($=window.gsap)&&$.registerPlugin&&$},br=function(e){return!!~hh.indexOf(e)},um=function(e){return(e==="Height"?dh:xe["inner"+e])||dn["client"+e]||Pe["client"+e]},hm=function(e){return mi(e,"getBoundingClientRect")||(br(e)?function(){return ml.width=xe.innerWidth,ml.height=dh,ml}:function(){return gi(e)})},QS=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=mi(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?um(s):e["client"+s])||0}},jS=function(e,t){return!t||~Vn.indexOf(e)?hm(e):function(){return ml}},Qn=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=mi(e,n))?o()-hm(e)()[s]:br(e)?(dn[n]||Pe[n])-um(i):e[n]-e["offset"+i])},il=function(e,t){for(var n=0;n<gs.length;n+=3)(!t||~t.indexOf(gs[n+1]))&&e(gs[n],gs[n+1],gs[n+2])},fn=function(e){return typeof e=="string"},Bt=function(e){return typeof e=="function"},bo=function(e){return typeof e=="number"},xr=function(e){return typeof e=="object"},yo=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},fs=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},ds=Math.abs,fm="left",dm="top",ph="right",mh="bottom",vr="width",Sr="height",Ao="Right",Eo="Left",Co="Top",Ro="Bottom",st="padding",An="margin",ys="Width",gh="Height",ct="px",En=function(e){return xe.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},eM=function(e){var t=En(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Yp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},gi=function(e,t){var n=t&&En(e)[rh]!=="matrix(1, 0, 0, 1, 0, 0)"&&$.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},_l=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},pm=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},tM=function(e){return function(t){return $.utils.snap(pm(e),t)}},_h=function(e){var t=$.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},nM=function(e){return function(t,n){return _h(pm(e))(t,n.direction)}},rl=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},mt=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},pt=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},sl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Zp={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ol={toggleActions:"play",anticipatePin:0},xl={top:0,left:0,center:.5,bottom:1,right:1},hl=function(e,t){if(fn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in xl?xl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},al=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,h=s.indent,d=s.fontWeight,m=De.createElement("div"),p=br(n)||mi(n,"pinType")==="fixed",g=e.indexOf("scroller")!==-1,_=p?Pe:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,S=v?c:u,y="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((g||l)&&p?"fixed;":"absolute;"),(g||l||!p)&&(y+=(i===rt?ph:mh)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=y,m.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+i.op.d2],fl(m,0,i,v),m},fl=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ys]=1,s["border"+a+ys]=0,s[n.p]=t+"px",$.set(e,s)},_e=[],lh={},Do,Kp=function(){return Ut()-Cn>34&&(Do||(Do=requestAnimationFrame(_i)))},ps=function(){(!qt||!qt.isPressed||qt.startX>Pe.clientWidth)&&(pe.cache++,qt?Do||(Do=requestAnimationFrame(_i)):_i(),Cn||wr("scrollStart"),Cn=Ut())},th=function(){am=xe.innerWidth,om=xe.innerHeight},To=function(e){pe.cache++,(e===!0||!Ft&&!sm&&!De.fullscreenElement&&!De.webkitFullscreenElement&&(!sh||am!==xe.innerWidth||Math.abs(xe.innerHeight-om)>xe.innerHeight*.25))&&gl.restart(!0)},Tr={},iM=[],mm=function r(){return pt(de,"scrollEnd",r)||yr(!0)},wr=function(e){return Tr[e]&&Tr[e].map(function(t){return t()})||iM},hn=[],gm=function(e){for(var t=0;t<hn.length;t+=5)(!e||hn[t+4]&&hn[t+4].query===e)&&(hn[t].style.cssText=hn[t+1],hn[t].getBBox&&hn[t].setAttribute("transform",hn[t+2]||""),hn[t+3].uncache=1)},_m=function(){pe.cache++,pe.forEach(function(e){return Bt(e)&&(e.rec=e())})},xh=function(e,t){var n;for(Yt=0;Yt<_e.length;Yt++)n=_e[Yt],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Yi=!0,t&&gm(t),t||wr("revert")},xm=function(e,t){pe.cache++,(t||!Zt)&&pe.forEach(function(n){return Bt(n)&&n.cacheID++&&(n.rec=0)}),fn(e)&&(fh=e,xe.history.scrollRestoration!==e&&(xe.history.scrollRestoration=e))},Zt,Mr=0,Jp,rM=function(){if(Jp!==Mr){var e=Jp=Mr;requestAnimationFrame(function(){return e===Mr&&yr(!0)})}},ym=function(){Pe.appendChild(_s),dh=!qt&&_s.offsetHeight||xe.innerHeight,Pe.removeChild(_s)},$p=function(e){return Io(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},yr=function(e,t){if(dn=De.documentElement,Pe=De.body,hh=[xe,De,dn,Pe],Cn&&!e&&!Yi){mt(de,"scrollEnd",mm);return}ym(),Zt=de.isRefreshing=!0,Yi||_m();var n=wr("refreshInit");rm&&de.sort(),t||xh(),pe.forEach(function(i){Bt(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),_e.slice(0).forEach(function(i){return i.refresh()}),Yi=!1,_e.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),ah=1,$p(!0),_e.forEach(function(i){var s=Qn(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),$p(!1),ah=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),pe.forEach(function(i){Bt(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),xm(fh,1),gl.pause(),Mr++,Zt=2,_i(2),_e.forEach(function(i){return Bt(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Zt=de.isRefreshing=!1,wr("refresh")},ch=0,dl=1,Po,_i=function(e){if(e===2||!Zt&&!Yi){de.isUpdating=!0,Po&&Po.update(0);var t=_e.length,n=Ut(),i=n-eh>=50,s=t&&_e[0].scroll();if(dl=ch>s?-1:1,Zt||(ch=s),i&&(Cn&&!yl&&n-Cn>200&&(Cn=0,wr("scrollEnd")),vo=eh,eh=n),dl<0){for(Yt=t;Yt-- >0;)_e[Yt]&&_e[Yt].update(0,i);dl=1}else for(Yt=0;Yt<t;Yt++)_e[Yt]&&_e[Yt].update(0,i);de.isUpdating=!1}Do=0},uh=[fm,dm,mh,ph,An+Ro,An+Ao,An+Co,An+Eo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],pl=uh.concat([vr,Sr,"boxSizing","max"+ys,"max"+gh,"position",An,st,st+Co,st+Ao,st+Ro,st+Eo]),sM=function(e,t,n){xs(n);var i=e._gsap;if(i.spacerIsNative)xs(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},nh=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=uh.length,o=t.style,a=e.style,l;s--;)l=uh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[mh]=a[ph]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[vr]=_l(e,Ot)+ct,o[Sr]=_l(e,rt)+ct,o[st]=a[An]=a[dm]=a[fm]="0",xs(i),a[vr]=a["max"+ys]=n[vr],a[Sr]=a["max"+gh]=n[Sr],a[st]=n[st],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},oM=/([A-Z])/g,xs=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||$.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(oM,"-$1").toLowerCase())}},ll=function(e){for(var t=pl.length,n=e.style,i=[],s=0;s<t;s++)i.push(pl[s],n[pl[s]]);return i.t=e,i},aM=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},ml={left:0,top:0},Qp=function(e,t,n,i,s,o,a,l,c,u,f,h,d,m){Bt(e)&&(e=e(l)),fn(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?hl("0"+e.substr(3),n):0));var p=d?d.time():0,g,_,v;if(d&&d.seek(0),isNaN(e)||(e=+e),bo(e))d&&(e=$.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,e)),a&&fl(a,n,i,!0);else{Bt(t)&&(t=t(l));var S=(e||"0").split(" "),y,M,T,x;v=Xt(t,l)||Pe,y=gi(v)||{},(!y||!y.left&&!y.top)&&En(v).display==="none"&&(x=v.style.display,v.style.display="block",y=gi(v),x?v.style.display=x:v.style.removeProperty("display")),M=hl(S[0],y[i.d]),T=hl(S[1]||"0",n),e=y[i.p]-c[i.p]-u+M+s-T,a&&fl(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var w=e+n,C=o._isStart;g="scroll"+i.d2,fl(o,w,i,C&&w>20||!C&&(f?Math.max(Pe[g],dn[g]):o.parentNode[g])<=w+1),f&&(c=gi(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+ct))}return d&&v&&(g=gi(v),d.seek(h),_=gi(v),d._caScrollDist=g[i.p]-_[i.p],e=e/d._caScrollDist*h),d&&d.seek(p),d?e:Math.round(e)},lM=/(webkit|moz|length|cssText|inset)/i,jp=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Pe){e._stOrig=s.cssText,a=En(e);for(o in a)!+o&&!lM.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;$.core.getCache(e).uncache=1,t.appendChild(e)}},vm=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},cl=function(e,t,n){var i={};i[t.p]="+="+n,$.set(e,i)},em=function(e,t){var n=pi(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,f){var h=o.tween,d=l.onComplete,m={};c=c||n();var p=vm(n,c,function(){h.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return p(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){pe.cache++,o.tween&&_i()},l.onComplete=function(){o.tween=0,d&&d.call(h)},h=o.tween=$.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},mt(e,"wheel",n.wheelHandler),de.isTouch&&mt(e,"touchmove",n.wheelHandler),s},de=(function(){function r(t,n){ms||r.register($)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),oh(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!So){this.update=this.refresh=this.kill=$n;return}n=Yp(fn(n)||bo(n)||n.nodeType?{trigger:n}:n,ol);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,h=s.trigger,d=s.pin,m=s.pinSpacing,p=s.invalidateOnRefresh,g=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,S=s.once,y=s.snap,M=s.pinReparent,T=s.pinSpacer,x=s.containerAnimation,w=s.fastScrollEnd,C=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Ot:rt,B=!f&&f!==0,P=Xt(n.scroller||xe),V=$.core.getCache(P),G=br(P),W=("pinType"in n?n.pinType:mi(P,"pinType")||G&&"fixed")==="fixed",D=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],R=B&&n.toggleActions.split(" "),z="markers"in n?n.markers:ol.markers,q=G?0:parseFloat(En(P)["border"+A.p2+ys])||0,b=this,j=n.onRefreshInit&&function(){return n.onRefreshInit(b)},I=QS(P,G,A),Y=jS(P,G),F=0,L=0,N=0,O=pi(P,A),U,se,J,ne,ee,k,Z,le,me,E,Le,tt,be,ge,Ae,Re,Be,Te,Jt,we,wt,kt,te,Q,re,Ee,Oe,nt,ot,it,gt,ae,Ln,Nn,On,Fn,rr,Wr,ri;if(b._startClamp=b._endClamp=!1,b._dir=A,g*=45,b.scroller=P,b.scroll=x?x.time.bind(x):O,ne=O(),Yi&&O.rec==null&&(O.rec=ne),b.vars=n,i=i||n.animation,"refreshPriority"in n&&(rm=1,n.refreshPriority===-9999&&(Po=b)),V.tweenScroll=V.tweenScroll||{top:em(P,rt),left:em(P,Ot)},b.tweenTo=U=V.tweenScroll[A.p],b.scrubDuration=function(H){Ln=bo(H)&&H,Ln?ae?ae.duration(H):ae=$.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Ln,paused:!0,onComplete:function(){return _&&_(b)}}):(ae&&ae.progress(1).kill(),ae=0)},i&&(i.vars.lazy=!1,i._initted&&!b.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),b.animation=i.pause(),i.scrollTrigger=b,b.scrubDuration(f),it=0,l||(l=i.vars.id)),y&&((!xr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Pe.style&&$.set(G?[Pe,dn]:P,{scrollBehavior:"auto"}),pe.forEach(function(H){return Bt(H)&&H.target===(G?De.scrollingElement||dn:P)&&(H.smooth=!1)}),J=Bt(y.snapTo)?y.snapTo:y.snapTo==="labels"?tM(i):y.snapTo==="labelsDirectional"?nM(i):y.directional!==!1?function(H,ce){return _h(y.snapTo)(H,Ut()-L<500?0:ce.direction)}:$.utils.snap(y.snapTo),Nn=y.duration||{min:.1,max:2},Nn=xr(Nn)?wo(Nn.min,Nn.max):wo(Nn,Nn),On=$.delayedCall(y.delay||Ln/2||.1,function(){var H=O(),ce=Ut()-L<500,ie=U.tween;if((ce||Math.abs(b.getVelocity())<10)&&!ie&&!yl&&F!==H){var ue=(H-k)/ge,ht=i&&!B?i.totalProgress():ue,ve=ce?0:(ht-gt)/(Ut()-vo)*1e3||0,je=$.utils.clamp(-ue,1-ue,ds(ve/2)*ve/.185),At=ue+(y.inertia===!1?0:je),Ze,Ve,Fe=y,Un=Fe.onStart,We=Fe.onInterrupt,rn=Fe.onComplete;if(Ze=J(At,b),bo(Ze)||(Ze=At),Ve=Math.max(0,Math.round(k+Ze*ge)),H<=Z&&H>=k&&Ve!==H){if(ie&&!ie._initted&&ie.data<=ds(Ve-H))return;y.inertia===!1&&(je=Ze-ue),U(Ve,{duration:Nn(ds(Math.max(ds(At-ht),ds(Ze-ht))*.185/ve/.05||0)),ease:y.ease||"power3",data:ds(Ve-H),onInterrupt:function(){return On.restart(!0)&&We&&fs(b,We)},onComplete:function(){b.update(),F=O(),i&&!B&&(ae?ae.resetTo("totalProgress",Ze,i._tTime/i._tDur):i.progress(Ze)),it=gt=i&&!B?i.totalProgress():b.progress,v&&v(b),rn&&fs(b,rn)}},H,je*ge,Ve-H-je*ge),Un&&fs(b,Un,U.tween)}}else b.isActive&&F!==H&&On.restart(!0)}).pause()),l&&(lh[l]=b),h=b.trigger=Xt(h||d!==!0&&d),ri=h&&h._gsap&&h._gsap.stRevert,ri&&(ri=ri(b)),d=d===!0?h:Xt(d),fn(a)&&(a={targets:h,className:a}),d&&(m===!1||m===An||(m=!m&&d.parentNode&&d.parentNode.style&&En(d.parentNode).display==="flex"?!1:st),b.pin=d,se=$.core.getCache(d),se.spacer?Ae=se.pinState:(T&&(T=Xt(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),se.spacerIsNative=!!T,T&&(se.spacerState=ll(T))),se.spacer=Te=T||De.createElement("div"),Te.classList.add("pin-spacer"),l&&Te.classList.add("pin-spacer-"+l),se.pinState=Ae=ll(d)),n.force3D!==!1&&$.set(d,{force3D:!0}),b.spacer=Te=se.spacer,ot=En(d),Q=ot[m+A.os2],we=$.getProperty(d),wt=$.quickSetter(d,A.a,ct),nh(d,Te,ot),Be=ll(d)),z){tt=xr(z)?Yp(z,Zp):Zp,E=al("scroller-start",l,P,A,tt,0),Le=al("scroller-end",l,P,A,tt,0,E),Jt=E["offset"+A.op.d2];var Ws=Xt(mi(P,"content")||P);le=this.markerStart=al("start",l,Ws,A,tt,Jt,0,x),me=this.markerEnd=al("end",l,Ws,A,tt,Jt,0,x),x&&(Wr=$.quickSetter([le,me],A.a,ct)),!W&&!(Vn.length&&mi(P,"fixedMarkers")===!0)&&(eM(G?Pe:P),$.set([E,Le],{force3D:!0}),Ee=$.quickSetter(E,A.a,ct),nt=$.quickSetter(Le,A.a,ct))}if(x){var he=x.vars.onUpdate,oe=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){b.update(0,0,1),he&&he.apply(x,oe||[])})}if(b.previous=function(){return _e[_e.indexOf(b)-1]},b.next=function(){return _e[_e.indexOf(b)+1]},b.revert=function(H,ce){if(!ce)return b.kill(!0);var ie=H!==!1||!b.enabled,ue=Ft;ie!==b.isReverted&&(ie&&(Fn=Math.max(O(),b.scroll.rec||0),N=b.progress,rr=i&&i.progress()),le&&[le,me,E,Le].forEach(function(ht){return ht.style.display=ie?"none":"block"}),ie&&(Ft=b,b.update(ie)),d&&(!M||!b.isActive)&&(ie?sM(d,Te,Ae):nh(d,Te,En(d),re)),ie||b.update(ie),Ft=ue,b.isReverted=ie)},b.refresh=function(H,ce,ie,ue){if(!((Ft||!b.enabled)&&!ce)){if(d&&H&&Cn){mt(r,"scrollEnd",mm);return}!Zt&&j&&j(b),Ft=b,U.tween&&!ie&&(U.tween.kill(),U.tween=0),ae&&ae.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(Ri){return Ri.vars.immediateRender&&Ri.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),b.isReverted||b.revert(!0,!0),b._subPinOffset=!1;var ht=I(),ve=Y(),je=x?x.duration():Qn(P,A),At=ge<=.01||!ge,Ze=0,Ve=ue||0,Fe=xr(ie)?ie.end:n.end,Un=n.endTrigger||h,We=xr(ie)?ie.start:n.start||(n.start===0||!h?0:d?"0 0":"0 100%"),rn=b.pinnedContainer=n.pinnedContainer&&Xt(n.pinnedContainer,b),Wn=h&&Math.max(0,_e.indexOf(b))||0,_t=Wn,xt,Et,sr,oa,Ct,at,Xn,_c,Jf,Xs,qn,qs,aa;for(z&&xr(ie)&&(qs=$.getProperty(E,A.p),aa=$.getProperty(Le,A.p));_t-- >0;)at=_e[_t],at.end||at.refresh(0,1)||(Ft=b),Xn=at.pin,Xn&&(Xn===h||Xn===d||Xn===rn)&&!at.isReverted&&(Xs||(Xs=[]),Xs.unshift(at),at.revert(!0,!0)),at!==_e[_t]&&(Wn--,_t--);for(Bt(We)&&(We=We(b)),We=Hp(We,"start",b),k=Qp(We,h,ht,A,O(),le,E,b,ve,q,W,je,x,b._startClamp&&"_startClamp")||(d?-.001:0),Bt(Fe)&&(Fe=Fe(b)),fn(Fe)&&!Fe.indexOf("+=")&&(~Fe.indexOf(" ")?Fe=(fn(We)?We.split(" ")[0]:"")+Fe:(Ze=hl(Fe.substr(2),ht),Fe=fn(We)?We:(x?$.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,k):k)+Ze,Un=h)),Fe=Hp(Fe,"end",b),Z=Math.max(k,Qp(Fe||(Un?"100% 0":je),Un,ht,A,O()+Ze,me,Le,b,ve,q,W,je,x,b._endClamp&&"_endClamp"))||-.001,Ze=0,_t=Wn;_t--;)at=_e[_t]||{},Xn=at.pin,Xn&&at.start-at._pinPush<=k&&!x&&at.end>0&&(xt=at.end-(b._startClamp?Math.max(0,at.start):at.start),(Xn===h&&at.start-at._pinPush<k||Xn===rn)&&isNaN(We)&&(Ze+=xt*(1-at.progress)),Xn===d&&(Ve+=xt));if(k+=Ze,Z+=Ze,b._startClamp&&(b._startClamp+=Ze),b._endClamp&&!Zt&&(b._endClamp=Z||-.001,Z=Math.min(Z,Qn(P,A))),ge=Z-k||(k-=.01)&&.001,At&&(N=$.utils.clamp(0,1,$.utils.normalize(k,Z,Fn))),b._pinPush=Ve,le&&Ze&&(xt={},xt[A.a]="+="+Ze,rn&&(xt[A.p]="-="+O()),$.set([le,me],xt)),d&&!(ah&&b.end>=Qn(P,A)))xt=En(d),oa=A===rt,sr=O(),kt=parseFloat(we(A.a))+Ve,!je&&Z>1&&(qn=(G?De.scrollingElement||dn:P).style,qn={style:qn,value:qn["overflow"+A.a.toUpperCase()]},G&&En(Pe)["overflow"+A.a.toUpperCase()]!=="scroll"&&(qn.style["overflow"+A.a.toUpperCase()]="scroll")),nh(d,Te,xt),Be=ll(d),Et=gi(d,!0),_c=W&&pi(P,oa?Ot:rt)(),m?(re=[m+A.os2,ge+Ve+ct],re.t=Te,_t=m===st?_l(d,A)+ge+Ve:0,_t&&(re.push(A.d,_t+ct),Te.style.flexBasis!=="auto"&&(Te.style.flexBasis=_t+ct)),xs(re),rn&&_e.forEach(function(Ri){Ri.pin===rn&&Ri.vars.pinSpacing!==!1&&(Ri._subPinOffset=!0)}),W&&O(Fn)):(_t=_l(d,A),_t&&Te.style.flexBasis!=="auto"&&(Te.style.flexBasis=_t+ct)),W&&(Ct={top:Et.top+(oa?sr-k:_c)+ct,left:Et.left+(oa?_c:sr-k)+ct,boxSizing:"border-box",position:"fixed"},Ct[vr]=Ct["max"+ys]=Math.ceil(Et.width)+ct,Ct[Sr]=Ct["max"+gh]=Math.ceil(Et.height)+ct,Ct[An]=Ct[An+Co]=Ct[An+Ao]=Ct[An+Ro]=Ct[An+Eo]="0",Ct[st]=xt[st],Ct[st+Co]=xt[st+Co],Ct[st+Ao]=xt[st+Ao],Ct[st+Ro]=xt[st+Ro],Ct[st+Eo]=xt[st+Eo],Re=aM(Ae,Ct,M),Zt&&O(0)),i?(Jf=i._initted,Qu(1),i.render(i.duration(),!0,!0),te=we(A.a)-kt+ge+Ve,Oe=Math.abs(ge-te)>1,W&&Oe&&Re.splice(Re.length-2,2),i.render(0,!0,!0),Jf||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Qu(0)):te=ge,qn&&(qn.value?qn.style["overflow"+A.a.toUpperCase()]=qn.value:qn.style.removeProperty("overflow-"+A.a));else if(h&&O()&&!x)for(Et=h.parentNode;Et&&Et!==Pe;)Et._pinOffset&&(k-=Et._pinOffset,Z-=Et._pinOffset),Et=Et.parentNode;Xs&&Xs.forEach(function(Ri){return Ri.revert(!1,!0)}),b.start=k,b.end=Z,ne=ee=Zt?Fn:O(),!x&&!Zt&&!Yi&&(ne<Fn&&O(Fn),b.scroll.rec=0),b.revert(!1,!0),L=Ut(),On&&(F=-1,On.restart(!0)),Ft=0,i&&B&&(i._initted||rr)&&i.progress()!==rr&&i.progress(rr||0,!0).render(i.time(),!0,!0),(At||N!==b.progress||x||p||i&&!i._initted)&&(i&&!B&&(i._initted||N||i.vars.immediateRender!==!1)&&i.totalProgress(x&&k<-.001&&!N?$.utils.normalize(k,Z,0):N,!0),b.progress=At||(ne-k)/ge===N?0:N),d&&m&&(Te._pinOffset=Math.round(b.progress*te)),ae&&ae.invalidate(),isNaN(qs)||(qs-=$.getProperty(E,A.p),aa-=$.getProperty(Le,A.p),cl(E,A,qs),cl(le,A,qs-(ue||0)),cl(Le,A,aa),cl(me,A,aa-(ue||0))),At&&!Zt&&b.update(),u&&!Zt&&!be&&(be=!0,u(b),be=!1)}},b.getVelocity=function(){return(O()-ee)/(Ut()-vo)*1e3||0},b.endAnimation=function(){yo(b.callbackAnimation),i&&(ae?ae.progress(1):i.paused()?B||yo(i,b.direction<0,1):yo(i,i.reversed()))},b.labelToScroll=function(H){return i&&i.labels&&(k||b.refresh()||k)+i.labels[H]/i.duration()*ge||0},b.getTrailing=function(H){var ce=_e.indexOf(b),ie=b.direction>0?_e.slice(0,ce).reverse():_e.slice(ce+1);return(fn(H)?ie.filter(function(ue){return ue.vars.preventOverlaps===H}):ie).filter(function(ue){return b.direction>0?ue.end<=k:ue.start>=Z})},b.update=function(H,ce,ie){if(!(x&&!ie&&!H)){var ue=Zt===!0?Fn:b.scroll(),ht=H?0:(ue-k)/ge,ve=ht<0?0:ht>1?1:ht||0,je=b.progress,At,Ze,Ve,Fe,Un,We,rn,Wn;if(ce&&(ee=ne,ne=x?O():ue,y&&(gt=it,it=i&&!B?i.totalProgress():ve)),g&&d&&!Ft&&!nl&&Cn&&(!ve&&k<ue+(ue-ee)/(Ut()-vo)*g?ve=1e-4:ve===1&&Z>ue+(ue-ee)/(Ut()-vo)*g&&(ve=.9999)),ve!==je&&b.enabled){if(At=b.isActive=!!ve&&ve<1,Ze=!!je&&je<1,We=At!==Ze,Un=We||!!ve!=!!je,b.direction=ve>je?1:-1,b.progress=ve,Un&&!Ft&&(Ve=ve&&!je?0:ve===1?1:je===1?2:3,B&&(Fe=!We&&R[Ve+1]!=="none"&&R[Ve+1]||R[Ve],Wn=i&&(Fe==="complete"||Fe==="reset"||Fe in i))),C&&(We||Wn)&&(Wn||f||!i)&&(Bt(C)?C(b):b.getTrailing(C).forEach(function(sr){return sr.endAnimation()})),B||(ae&&!Ft&&!nl?(ae._dp._time-ae._start!==ae._time&&ae.render(ae._dp._time-ae._start),ae.resetTo?ae.resetTo("totalProgress",ve,i._tTime/i._tDur):(ae.vars.totalProgress=ve,ae.invalidate().restart())):i&&i.totalProgress(ve,!!(Ft&&(L||H)))),d){if(H&&m&&(Te.style[m+A.os2]=Q),!W)wt(Mo(kt+te*ve));else if(Un){if(rn=!H&&ve>je&&Z+1>ue&&ue+1>=Qn(P,A),M)if(!H&&(At||rn)){var _t=gi(d,!0),xt=ue-k;jp(d,Pe,_t.top+(A===rt?xt:0)+ct,_t.left+(A===rt?0:xt)+ct)}else jp(d,Te);xs(At||rn?Re:Be),Oe&&ve<1&&At||wt(kt+(ve===1&&!rn?te:0))}}y&&!U.tween&&!Ft&&!nl&&On.restart(!0),a&&(We||S&&ve&&(ve<1||!ju))&&Io(a.targets).forEach(function(sr){return sr.classList[At||S?"add":"remove"](a.className)}),o&&!B&&!H&&o(b),Un&&!Ft?(B&&(Wn&&(Fe==="complete"?i.pause().totalProgress(1):Fe==="reset"?i.restart(!0).pause():Fe==="restart"?i.restart(!0):i[Fe]()),o&&o(b)),(We||!ju)&&(c&&We&&fs(b,c),D[Ve]&&fs(b,D[Ve]),S&&(ve===1?b.kill(!1,1):D[Ve]=0),We||(Ve=ve===1?1:3,D[Ve]&&fs(b,D[Ve]))),w&&!At&&Math.abs(b.getVelocity())>(bo(w)?w:2500)&&(yo(b.callbackAnimation),ae?ae.progress(1):yo(i,Fe==="reverse"?1:!ve,1))):B&&o&&!Ft&&o(b)}if(nt){var Et=x?ue/x.duration()*(x._caScrollDist||0):ue;Ee(Et+(E._isFlipped?1:0)),nt(Et)}Wr&&Wr(-ue/x.duration()*(x._caScrollDist||0))}},b.enable=function(H,ce){b.enabled||(b.enabled=!0,mt(P,"resize",To),G||mt(P,"scroll",ps),j&&mt(r,"refreshInit",j),H!==!1&&(b.progress=N=0,ne=ee=F=O()),ce!==!1&&b.refresh())},b.getTween=function(H){return H&&U?U.tween:ae},b.setPositions=function(H,ce,ie,ue){if(x){var ht=x.scrollTrigger,ve=x.duration(),je=ht.end-ht.start;H=ht.start+je*H/ve,ce=ht.start+je*ce/ve}b.refresh(!1,!1,{start:Wp(H,ie&&!!b._startClamp),end:Wp(ce,ie&&!!b._endClamp)},ue),b.update()},b.adjustPinSpacing=function(H){if(re&&H){var ce=re.indexOf(A.d)+1;re[ce]=parseFloat(re[ce])+H+ct,re[1]=parseFloat(re[1])+H+ct,xs(re)}},b.disable=function(H,ce){if(H!==!1&&b.revert(!0,!0),b.enabled&&(b.enabled=b.isActive=!1,ce||ae&&ae.pause(),Fn=0,se&&(se.uncache=1),j&&pt(r,"refreshInit",j),On&&(On.pause(),U.tween&&U.tween.kill()&&(U.tween=0)),!G)){for(var ie=_e.length;ie--;)if(_e[ie].scroller===P&&_e[ie]!==b)return;pt(P,"resize",To),G||pt(P,"scroll",ps)}},b.kill=function(H,ce){b.disable(H,ce),ae&&!ce&&ae.kill(),l&&delete lh[l];var ie=_e.indexOf(b);ie>=0&&_e.splice(ie,1),ie===Yt&&dl>0&&Yt--,ie=0,_e.forEach(function(ue){return ue.scroller===b.scroller&&(ie=1)}),ie||Zt||Yi||(b.scroll.rec=0),i&&(i.scrollTrigger=null,H&&i.revert({kill:!1}),ce||i.kill()),le&&[le,me,E,Le].forEach(function(ue){return ue.parentNode&&ue.parentNode.removeChild(ue)}),Po===b&&(Po=0),d&&(se&&(se.uncache=1),ie=0,_e.forEach(function(ue){return ue.pin===d&&ie++}),ie||(se.spacer=0)),n.onKill&&n.onKill(b)},_e.push(b),b.enable(!1,!1),ri&&ri(b),i&&i.add&&!ge){var Ce=b.update;b.update=function(){b.update=Ce,pe.cache++,k||Z||b.refresh()},$.delayedCall(.01,b.update),ge=.01,k=Z=0}else b.refresh();d&&rM()},r.register=function(n){return ms||($=n||cm(),lm()&&window.document&&r.enable(),ms=So),ms},r.defaults=function(n){if(n)for(var i in n)ol[i]=n[i];return ol},r.disable=function(n,i){So=0,_e.forEach(function(o){return o[i?"kill":"disable"](n)}),pt(xe,"wheel",ps),pt(De,"scroll",ps),clearInterval(tl),pt(De,"touchcancel",$n),pt(Pe,"touchstart",$n),rl(pt,De,"pointerdown,touchstart,mousedown",Xp),rl(pt,De,"pointerup,touchend,mouseup",qp),gl.kill(),il(pt);for(var s=0;s<pe.length;s+=3)sl(pt,pe[s],pe[s+1]),sl(pt,pe[s],pe[s+2])},r.enable=function(){if(xe=window,De=document,dn=De.documentElement,Pe=De.body,$){if(Io=$.utils.toArray,wo=$.utils.clamp,oh=$.core.context||$n,Qu=$.core.suppressOverwrites||$n,fh=xe.history.scrollRestoration||"auto",ch=xe.pageYOffset||0,$.core.globals("ScrollTrigger",r),Pe){So=1,_s=document.createElement("div"),_s.style.height="100vh",_s.style.position="absolute",ym(),$S(),$e.register($),r.isTouch=$e.isTouch,qi=$e.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),sh=$e.isTouch===1,mt(xe,"wheel",ps),hh=[xe,De,dn,Pe],$.matchMedia?(r.matchMedia=function(u){var f=$.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},$.addEventListener("matchMediaInit",function(){_m(),xh()}),$.addEventListener("matchMediaRevert",function(){return gm()}),$.addEventListener("matchMedia",function(){yr(0,1),wr("matchMedia")}),$.matchMedia().add("(orientation: portrait)",function(){return th(),th})):console.warn("Requires GSAP 3.11.0 or later"),th(),mt(De,"scroll",ps);var n=Pe.hasAttribute("style"),i=Pe.style,s=i.borderTopStyle,o=$.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=gi(Pe),rt.m=Math.round(a.top+rt.sc())||0,Ot.m=Math.round(a.left+Ot.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Pe.setAttribute("style",""),Pe.removeAttribute("style")),tl=setInterval(Kp,250),$.delayedCall(.5,function(){return nl=0}),mt(De,"touchcancel",$n),mt(Pe,"touchstart",$n),rl(mt,De,"pointerdown,touchstart,mousedown",Xp),rl(mt,De,"pointerup,touchend,mouseup",qp),rh=$.utils.checkPrefix("transform"),pl.push(rh),ms=Ut(),gl=$.delayedCall(.2,yr).pause(),gs=[De,"visibilitychange",function(){var u=xe.innerWidth,f=xe.innerHeight;De.hidden?(Vp=u,Gp=f):(Vp!==u||Gp!==f)&&To()},De,"DOMContentLoaded",yr,xe,"load",yr,xe,"resize",To],il(mt),_e.forEach(function(u){return u.enable(0,1)}),l=0;l<pe.length;l+=3)sl(pt,pe[l],pe[l+1]),sl(pt,pe[l],pe[l+2])}else if(De){var c=function u(){r.enable(),De.removeEventListener("DOMContentLoaded",u)};De.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(ju=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(tl)||(tl=i)&&setInterval(Kp,i),"ignoreMobileResize"in n&&(sh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(il(pt)||il(mt,n.autoRefreshEvents||"none"),sm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Xt(n),o=pe.indexOf(s),a=br(s);~o&&pe.splice(o,a?6:2),i&&(a?Vn.unshift(xe,i,Pe,i,dn,i):Vn.unshift(s,i))},r.clearMatchMedia=function(n){_e.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(fn(n)?Xt(n):n).getBoundingClientRect(),a=o[s?vr:Sr]*i||0;return s?o.right-a>0&&o.left+a<xe.innerWidth:o.bottom-a>0&&o.top+a<xe.innerHeight},r.positionInViewport=function(n,i,s){fn(n)&&(n=Xt(n));var o=n.getBoundingClientRect(),a=o[s?vr:Sr],l=i==null?a/2:i in xl?xl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/xe.innerWidth:(o.top+l)/xe.innerHeight},r.killAll=function(n){if(_e.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Tr.killAll||[];Tr={},i.forEach(function(s){return s()})}},r})();de.version="3.15.1";de.saveStyles=function(r){return r?Io(r).forEach(function(e){if(e&&e.style){var t=hn.indexOf(e);t>=0&&hn.splice(t,5),hn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),$.core.getCache(e),oh())}}):hn};de.revert=function(r,e){return xh(!r,e)};de.create=function(r,e){return new de(r,e)};de.refresh=function(r){return r?To(!0):(ms||de.register())&&yr(!0)};de.update=function(r){return++pe.cache&&_i(r===!0?2:0)};de.clearScrollMemory=xm;de.maxScroll=function(r,e){return Qn(r,e?Ot:rt)};de.getScrollFunc=function(r,e){return pi(Xt(r),e?Ot:rt)};de.getById=function(r){return lh[r]};de.getAll=function(){return _e.filter(function(r){return r.vars.id!=="ScrollSmoother"})};de.isScrolling=function(){return!!Cn};de.snapDirectional=_h;de.addEventListener=function(r,e){var t=Tr[r]||(Tr[r]=[]);~t.indexOf(e)||t.push(e)};de.removeEventListener=function(r,e){var t=Tr[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};de.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],h=[],d=$.delayedCall(i,function(){u(f,h),f=[],h=[]}).pause();return function(m){f.length||d.restart(!0),f.push(m.trigger),h.push(m),s<=f.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Bt(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Bt(s)&&(s=s(),mt(de,"refresh",function(){return s=e.batchMax()})),Io(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(de.create(c))}),t};var tm=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},ih=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+($e.isTouch?" pinch-zoom":""):"none",e===dn&&r(Pe,t)},ul={auto:1,scroll:1},cM=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||$.core.getCache(s),a=Ut(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Pe&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(ul[(l=En(s)).overflowY]||ul[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!br(s)&&(ul[(l=En(s)).overflowY]||ul[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Sm=function(e,t,n,i){return $e.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&cM,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&mt(De,$e.eventTypes[0],im,!1,!0)},onDisable:function(){return pt(De,$e.eventTypes[0],im,!0)}})},uM=/(input|label|select|textarea)/i,nm,im=function(e){var t=uM.test(e.target.tagName);(t||nm)&&(e._gsapAllow=!0,nm=t)},hM=function(e){xr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Xt(e.target)||dn,u=$.core.globals().ScrollSmoother,f=u&&u.get(),h=qi&&(e.content&&Xt(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=pi(c,rt),m=pi(c,Ot),p=1,g=($e.isTouch&&xe.visualViewport?xe.visualViewport.scale*xe.visualViewport.width:xe.outerWidth)/xe.innerWidth,_=0,v=Bt(i)?function(){return i(a)}:function(){return i||2.8},S,y,M=Sm(c,e.type,!0,s),T=function(){return y=!1},x=$n,w=$n,C=function(){l=Qn(c,rt),w=wo(qi?1:0,l),n&&(x=wo(0,Qn(c,Ot))),S=Mr},A=function(){h._gsap.y=Mo(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},B=function(){if(y){requestAnimationFrame(T);var z=Mo(a.deltaY/2),q=w(d.v-z);if(h&&q!==d.v+d.offset){d.offset=q-d.v;var b=Mo((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+b+", 0, 1)",h._gsap.y=b+"px",d.cacheID=pe.cache,_i()}return!0}d.offset&&A(),y=!0},P,V,G,W,D=function(){C(),P.isActive()&&P.vars.scrollY>l&&(d()>l?P.progress(1)&&d(l):P.resetTo("scrollY",l))};return h&&$.set(h,{y:"+=0"}),e.ignoreCheck=function(R){return qi&&R.type==="touchmove"&&B(R)||p>1.05&&R.type!=="touchstart"||a.isGesturing||R.touches&&R.touches.length>1},e.onPress=function(){y=!1;var R=p;p=Mo((xe.visualViewport&&xe.visualViewport.scale||1)/g),P.pause(),R!==p&&ih(c,p>1.01?!0:n?!1:"x"),V=m(),G=d(),C(),S=Mr},e.onRelease=e.onGestureStart=function(R,z){if(d.offset&&A(),!z)W.restart(!0);else{pe.cache++;var q=v(),b,j;n&&(b=m(),j=b+q*.05*-R.velocityX/.227,q*=tm(m,b,j,Qn(c,Ot)),P.vars.scrollX=x(j)),b=d(),j=b+q*.05*-R.velocityY/.227,q*=tm(d,b,j,Qn(c,rt)),P.vars.scrollY=w(j),P.invalidate().duration(q).play(.01),(qi&&P.vars.scrollY>=l||b>=l-1)&&$.to({},{onUpdate:D,duration:q})}o&&o(R)},e.onWheel=function(){P._ts&&P.pause(),Ut()-_>1e3&&(S=0,_=Ut())},e.onChange=function(R,z,q,b,j){if(Mr!==S&&C(),z&&n&&m(x(b[2]===z?V+(R.startX-R.x):m()+z-b[1])),q){d.offset&&A();var I=j[2]===q,Y=I?G+R.startY-R.y:d()+q-j[1],F=w(Y);I&&Y!==F&&(G+=F-Y),d(F)}(q||z)&&_i()},e.onEnable=function(){ih(c,n?!1:"x"),de.addEventListener("refresh",D),mt(xe,"resize",D),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=m.smooth=!1),M.enable()},e.onDisable=function(){ih(c,!0),pt(xe,"resize",D),de.removeEventListener("refresh",D),M.kill()},e.lockAxis=e.lockAxis!==!1,a=new $e(e),a.iOS=qi,qi&&!d()&&d(1),qi&&$.ticker.add($n),W=a._dc,P=$.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:vm(d,d(),function(){return P.pause()})},onUpdate:_i,onComplete:W.vars.onComplete}),a};de.sort=function(r){if(Bt(r))return _e.sort(r);var e=xe.pageYOffset||0;return de.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+xe.innerHeight}),_e.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};de.observe=function(r){return new $e(r)};de.normalizeScroll=function(r){if(typeof r>"u")return qt;if(r===!0&&qt)return qt.enable();if(r===!1){qt&&qt.kill(),qt=r;return}var e=r instanceof $e?r:hM(r);return qt&&qt.target===e.target&&qt.kill(),br(e.target)&&(qt=e),e};de.core={_getVelocityProp:el,_inputObserver:Sm,_scrollers:pe,_proxies:Vn,bridge:{ss:function(){Cn||wr("scrollStart"),Cn=Ut()},ref:function(){return Ft}}};cm()&&$.registerPlugin(de);var Mm=[{name:"Serving a language model",context:"Follow a prompt from an app to the accelerator and back as a stream of tokens.",steps:[["Gateway","gateway","The gateway checks the caller\u2019s identity and request size before accepting the prompt."],["Queue","stack","A scheduler groups prompts into batches. Larger batches can serve more people but may delay the first token."],["Inference","gpu","A GPU or NPU runs the model. It processes the prompt once, then generates one token at a time."],["Stream","gateway","The service sends tokens to the app as they arrive. Time to first token measures how long the user waits for the response to start."]]},{name:"Answering from documents",context:"See how retrieval-augmented generation (RAG) gives a model evidence for its answer.",steps:[["Question","gateway","The app accepts a question and records which documents this user has permission to read."],["Embedding","gpu","An embedding model converts the question into a vector that can be compared with previously indexed passages."],["Index","storage","A vector search finds related passages within the permitted documents. Each result keeps its source reference."],["Answer","stack","The language model gets the question and the best passages. The app returns the answer with references for the reader to check."]]},{name:"Routing across clouds",context:"Explore an example failover when the primary cloud stops passing health checks.",steps:[["Router","gateway","The traffic manager checks the available regions. Normally the primary region serves this application."],["Primary","cluster","In this example, repeated health checks fail. The router stops sending new requests to the unhealthy region."],["Standby","cluster","The secondary cloud takes traffic after readiness checks confirm the application and its data are available."],["Monitor","stack","The team watches errors and response times before switching back. A recovered server alone doesn\u2019t prove that the whole application works."]]}];function bm(r,e){let t=I=>document.querySelector(I),n=t(".board"),i=t("#system"),s=i.getContext("2d"),o=[...document.querySelectorAll(".modes button")],a=t(".rail"),l=t("#trace"),c=t("#focus"),u=Math.PI/4,f=.56,h={angle:u,pitch:f,time:0,build:1,selected:0,hover:-1,mode:0,kinds:[],progress:null},d=[],m=!1,p=null,g=!1,_=0,v=0,S=!0,y=0,M=!1,T=[],x=[];function w(){let I=o[h.mode];t(".modes").style.setProperty("--offset",I.offsetLeft+"px"),t(".modes").style.setProperty("--selected",I.offsetWidth+"px")}function C(){let I=Math.min(devicePixelRatio||1,2);h.w=n.clientWidth,h.h=n.clientHeight,i.width=Math.round(h.w*I),i.height=Math.round(h.h*I),s.setTransform(I,0,0,I,0,0),w(),P()}function A(){let{w:I,h:Y}=h;if(!I||!Y)return;d=Ed(s,h);let F=[],L=Math.min(I/8.65,Y/6.75)*.45+10;d.map(({x:N,y:O},U)=>({x:N,y:O,i:U})).sort((N,O)=>N.y-O.y).forEach(({x:N,y:O,i:U})=>{let se=T[U],J=se._width,ne=se._height,ee=Math.min(I-J-3,Math.max(3,N-J*.5)),k=Math.max(2,O-ne-L);for(let Z of F)ee<Z.right+3&&ee+J>Z.left-3&&k<Z.bottom+3&&(k=Z.bottom+4);F.push({left:ee,right:ee+J,bottom:k+ne}),se.style.transform="translate3d("+Math.round(ee)+"px,"+Math.round(k)+"px,0)"})}function B(){T.forEach(I=>{I._width=I.offsetWidth,I._height=I.offsetHeight}),P()}function P(){S=!0,y||(y=requestAnimationFrame(V))}function V(I){y=0;let Y=Math.min(.075,(I-v)/1e3);if(v=I,!!m){if(g){_+=Y;let F=Math.min(_/3.6,3.999);r.matches||(h.progress=F),Math.floor(F)!==h.selected&&W(Math.floor(F)),_>=14.4&&G(!0),S=!0}!e()&&!p&&(h.time+=Y,S=!0),S&&(A(),S=!1),(g||!e())&&(y=requestAnimationFrame(V))}}function G(I=!1){g=!1,M=I,h.progress=null,l.classList.remove("running"),l.lastElementChild.textContent=M?"Replay trace":"Trace a request",P()}function W(I){h.selected=I,T.forEach((L,N)=>{L.setAttribute("aria-pressed",N===I),x[N].setAttribute("aria-pressed",N===I)});let[Y,,F]=Mm[h.mode].steps[I];t("#focus h4").textContent=I+1+" / 4   "+Y,t("#focus p").textContent=F,!r.matches&&!e()&&He.fromTo(c,{y:7,opacity:.5},{y:0,opacity:1,duration:.32,overwrite:!0}),P()}function D(I){G(),W(I)}function R(){if(He.killTweensOf(h,"angle,pitch"),r.matches||e()){h.angle=u,h.pitch=f,P();return}He.to(h,{angle:u+Math.round((h.angle-u)/(2*Math.PI))*2*Math.PI,pitch:f,duration:.76,ease:"power3.out",onUpdate:P})}function z(I,Y=!1){G(),h.mode=I;let F=Mm[I];h.kinds=F.steps.map(L=>L[1]),o.forEach((L,N)=>L.setAttribute("aria-pressed",I===N)),w(),t("#scenario").textContent=F.name,t("#context").textContent=F.context,F.steps.forEach(([L],N)=>{T[N].textContent=L,x[N].setAttribute("aria-label","Inspect "+L),x[N].title=L}),B(),W(0),Y||(R(),!r.matches&&!e()&&He.fromTo(h,{build:0},{build:1,duration:.85,ease:"power3.out",overwrite:"auto",onUpdate:P}))}for(let I=0;I<4;I++){let Y=document.createElement("button"),F=document.createElement("button");Y.onclick=F.onclick=()=>D(I),Y.onpointerenter=()=>{h.hover=I,P()},Y.onpointerleave=()=>{h.hover=-1,P()},t("#nodes").append(Y),a.append(F),T.push(Y),x.push(F)}o.forEach((I,Y)=>I.onclick=()=>z(Y)),l.onclick=()=>{if(g){G();return}_=0,g=!0,W(0),l.lastElementChild.textContent="Stop trace",l.classList.add("running")},t("#reset").onclick=R;function q(I){let Y=i.getBoundingClientRect();return d.findIndex(F=>Math.hypot(I.clientX-Y.left-F.x,I.clientY-Y.top-F.center)<F.r)}function b(I,Y){h.angle+=I,h.pitch=Math.min(1.02,Math.max(.38,h.pitch+Y)),P()}return i.onpointerdown=I=>{He.killTweensOf(h,"angle,pitch"),p={x:I.clientX,y:I.clientY,travel:0},i.setPointerCapture(I.pointerId)},i.onpointermove=I=>{if(!p){h.hover=q(I),i.style.cursor=h.hover<0?"grab":"pointer",P();return}let Y=I.clientX-p.x,F=I.clientY-p.y;p.travel+=Math.hypot(Y,F),p.x=I.clientX,p.y=I.clientY,b(Y*.007,F*.004)},i.onpointerup=I=>{if(p&&p.travel<6){let Y=q(I);Y>=0&&D(Y)}p=null},i.onlostpointercapture=()=>p=null,i.onpointerleave=()=>{h.hover=-1,P()},i.onkeydown=I=>{I.key.startsWith("Arrow")&&(I.preventDefault(),b(I.key==="ArrowLeft"?-.14:I.key==="ArrowRight"?.14:0,I.key==="ArrowUp"?.08:I.key==="ArrowDown"?-.08:0))},z(0,!0),C(),new ResizeObserver(C).observe(n),new ResizeObserver(w).observe(t(".modes")),document.fonts.ready.then(()=>{w(),B()}),new IntersectionObserver(([I])=>{m=I.isIntersecting,m&&P()}).observe(n),He.registerPlugin(de),He.matchMedia().add("(prefers-reduced-motion: no-preference)",()=>{He.fromTo(h,{angle:u-.55,build:0},{angle:u,build:1,duration:1.4,ease:"power3.out",onUpdate:P,scrollTrigger:{trigger:n,start:"top 94%",once:!0}})}),()=>{e()&&g&&G(),P()}}function Tm(r,e){let t=document.querySelector("#ribbons"),n=t.getContext("2d"),i=0,s,o=0,a=!1;function l(){let f=t.width,h=t.height;n.clearRect(0,0,f,h),n.lineWidth=Math.max(1,f*.0017);for(let d=0;d<112;d++){let m=d/111,p=m*6.1+i,g=f*(m*1.1-.02),_=h*(.53+.15*Math.sin(p));n.beginPath(),n.ellipse(g,_,f*(.068+.043*Math.cos(p)),h*(.26+.052*Math.sin(p)),.64+.49*Math.cos(p),0,Math.PI*2),n.strokeStyle="hsla("+(12+10*m)+",100%,"+(49+12*Math.cos(p))+"%,.93)",n.stroke()}}function c(f){!a||e()||r.matches||(f-o>32&&(i+=Math.min(f-o,60)*5e-4,o=f,l()),s=requestAnimationFrame(c))}function u(){cancelAnimationFrame(s),a&&(s=requestAnimationFrame(c))}return new ResizeObserver(()=>{t.width=t.clientWidth*1.6,t.height=t.clientHeight*1.6,l()}).observe(t),new IntersectionObserver(([f])=>{a=f.isIntersecting,u()}).observe(t),u}var vl=class{constructor(e){this.stop=()=>{for(let n of this.animations)n.stop()};let t=new Set;for(let n of e)n&&t.add(n.grouped||n);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(n=>n.attachTimeline(e));return()=>{t.forEach((n,i)=>{n&&n(),this.animations[i].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return wm(this.animations,"duration")}get iterationDuration(){return wm(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function wm(r,e){let t=0;for(let n=0;n<r.length;n++){let i=r[n][e];i!==null&&i>t&&(t=i)}return t}var vs=class extends vl{then(e,t){return this.finished.finally(e).then(()=>{})}};function yh(r,e){r.indexOf(e)===-1&&r.push(e)}function xi(r,e){let t=r.indexOf(e);t>-1&&r.splice(t,1)}var pn=(r,e,t)=>t>e?e:t<r?r:t;var Mt={};var Lo=r=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(r);var Ar=r=>typeof r=="object"&&r!==null;var No=r=>/^0[^.\s]+$/u.test(r);function vh(r){let e;return()=>(e===void 0&&(e=r()),e)}var yi=r=>r;var Oo=(...r)=>r.reduce((e,t)=>n=>t(e(n)));var Er=(r,e,t)=>{let n=e-r;return n?(t-r)/n:1};var Ss=class{constructor(){this.subscriptions=[]}add(e){return yh(this.subscriptions,e),()=>this.remove(e)}remove(e){xi(this.subscriptions,e)}notify(e,t,n){let i=this.subscriptions.length;if(i)if(i===1)this.subscriptions[0](e,t,n);else for(let s=0;s<i;s++){let o=this.subscriptions[s];o&&o(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var bt=r=>r*1e3,mn=r=>r/1e3;var Sh=(r,e)=>e?r*(1e3/e):0;var Am=(r,e,t)=>{let n=e-r;return((t-r)%n+n)%n+r};var Mh=(r,e,t)=>r*(3*(1-r)*((1-r)*e+r*t)+r*r);function Zi(r,e,t,n){return r===e&&t===n?yi:i=>{let s=0,o=1,a=i;for(let l=0;;l++){a>=s&&a<=o||(a=(s+o)/2);let c=Mh(a,r,t)-i;if(c*c<1e-28||l===40)break;c>0?o=a:s=a,a-=c*1e-7/(Mh(a+1e-7,r,t)-i-c)}return Mh(a,e,n)}}var Sl=r=>e=>e<=.5?r(2*e)/2:(2-r(2*(1-e)))/2;var Cr=r=>e=>1-r(1-e);var bh=Zi(.33,1.53,.69,.99),Fo=Cr(bh),Em=Sl(Fo);var Cm=r=>r>=1?1:(r*=2)<1?.5*Fo(r):.5*(2-Math.pow(2,-10*(r-1)));var Ml=r=>1-Math.sin(Math.acos(r)),Rm=Cr(Ml),Pm=Sl(Ml);var Th=Zi(.42,0,1,1),wh=Zi(0,0,.58,1),Ms=Zi(.42,0,.58,1);var vi=r=>Array.isArray(r)&&typeof r[0]!="number";function Uo(r,e){return vi(r)?r[Am(0,r.length,e)]:r}var Rr=r=>Array.isArray(r)&&typeof r[0]=="number";var fM={linear:yi,easeIn:Th,easeInOut:Ms,easeOut:wh,circIn:Ml,circInOut:Pm,circOut:Rm,backIn:Fo,backInOut:Em,backOut:bh,anticipate:Cm},dM=r=>typeof r=="string",Si=r=>{if(Rr(r)){typeof process<"u";let[e,t,n,i]=r;return Zi(e,t,n,i)}else if(dM(r))return typeof process<"u",fM[r];return r};var Tt={delta:0,timestamp:0,isProcessing:!1};var bl;function pM(){bl=void 0}var ke={now:()=>(bl===void 0&&ke.set(Tt.isProcessing||Mt.useManualTiming?Tt.timestamp:performance.now()),bl),set:r=>{bl=r,queueMicrotask(pM)}};var Pr=r=>r.startsWith("--");function Ir(r,e,t){Pr(e)?r.style.setProperty(e,t):r.style[e]=t}var Im=(r,e,t)=>r.animate(e,t),Dm=(r,e,t)=>new Animation(new KeyframeEffect(r,e,t));function bs(r,{repeat:e,repeatType:t="loop"},n,i=1){let s,o,a=0;for(let u=0;u<r.length;u++){let f=r[u];f!==null&&(a++||(s=f),o=f)}let c=i<0||e&&t!=="loop"&&e%2===1?0:a-1;return!c||n===void 0?c?o:s:n}var Dr=(r,e,t=10)=>{let n="",i=Math.max(Math.round(e/t),2);for(let s=0;s<i;s++)n+=Math.round(r(s/(i-1))*1e4)/1e4+", ";return`linear(${n.substring(0,n.length-2)})`};function Ts(r,e=50,t=2e4,n){let i=0,s=r.next(i);for(n?.push(s.value);!s.done&&i<t;)i+=e,s=r.next(i),n?.push(s.value);return i>=t?1/0:i}function Lr(r,e=100,t){let{keyframes:n,velocity:i}=r,s=n&&n[n.length-1]-n[0],o=t({...r,velocity:i&&s?i*e/s:i,keyframes:[0,e]}),a=Math.min(Ts(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:mn(a)}}var Lm=100,Nm=10,mM=1,gM=800,Um=.3,_M=.3,xM=.01,yM=2,vM=.005,SM=.5,MM=.01,bM=10,Om=.05,Bm=r=>r<0?1/Math.max(1+r,Om):Math.max(1-r,Om);function km(r,e){if(!(r>1))return 1;let t=Math.sqrt(r*r-1),n=r-t,i=r+t,s=2*t*Math.exp(-e)*(1+e);return zm(o=>i*Math.exp(-n*o)-n*Math.exp(-i*o)-s,o=>Math.exp(-i*o)-Math.exp(-n*o),e)/e}function Rh(r,e){return r*Math.sqrt(1-e*e)}var TM=12;function zm(r,e,t){let n=t;for(let i=1;i<TM;i++)n=n-r(n)/e(n);return n}var Eh=.001;function wM({duration:r=gM,bounce:e=Um}){let t,n,i=Bm(e);r=pn(MM,bM,mn(r)),i<1?(t=c=>{let u=c*i,f=u*r,h=Rh(c,i),d=Math.exp(-f);return Eh-u/h*d},n=c=>{let f=c*i*r,h=i*i*c*c*r,d=Math.exp(-f),m=Rh(c*c,i);return(-t(c)+Eh>0?-1:1)*-h*d/m}):(t=c=>{let u=Math.exp(-c*r),f=c*r+1;return-Eh+u*f},n=c=>{let u=Math.exp(-c*r),f=-c*(r*r);return u*f});let s=5/r,o=zm(t,n,s),a=o*km(i,o*r),l=a*a;return{stiffness:l,damping:i*2*Math.sqrt(l),duration:bt(r)}}var Ph=(r,e)=>(e?r>=0:r>0)&&r<1/0;function Ch(r,e){if(Ph(r,e))return r}function Vm(r){let e=Ch(r.stiffness),t=Ch(r.damping,!0),n=Ch(r.mass),i={...r,stiffness:e??Lm,damping:t??Nm,mass:n??mM,isResolvedFromDuration:!1,isTimeDefined:(e??t??n)===void 0&&(r.duration!==void 0||r.bounce!==void 0)};if(i.isTimeDefined){if(r.visualDuration){let s=Bm(r.bounce||0),o=2*Math.PI/(r.visualDuration*1.2)*km(s,2*Math.PI/1.2);i.stiffness=o*o,i.damping=2*s*Math.sqrt(i.stiffness)}else Object.assign(i,wM(i)),i.isResolvedFromDuration=!0;(!Ph(i.stiffness)||!Ph(i.damping,!0))&&(i.stiffness=Lm,i.damping=Nm)}return i}function Fm(r=_M,e=Um){let t=typeof r!="object"?{visualDuration:r,keyframes:[0,1],bounce:e}:r,n=t.keyframes[0],i=t.keyframes[t.keyframes.length-1],s={done:!1,value:n},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:f}=Vm(t),h=x=>u?0:-mn(x),d=a/(2*Math.sqrt(o*l)),m=mn(Math.sqrt(o/l)),p=d*m,g={target:i,delta:i-n,velocity:h(t.velocity)||0,restSpeed:0,restDelta:0},_=()=>{let x=Math.abs(g.delta)<5;g.restSpeed=t.restSpeed||(x?xM:yM),g.restDelta=t.restDelta||(x?vM:SM)};_();let v,S,y;if(d<1){let x=Rh(m,d),w={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};y=()=>{w.A=(g.velocity+p*g.delta)/x,w.sinC=p*w.A+g.delta*x,w.cosC=p*g.delta-w.A*x};let C=A=>{A!==w.t&&(w.t=A,w.env=Math.exp(-p*A),w.sin=Math.sin(x*A),w.cos=Math.cos(x*A))};v=A=>(C(A),g.target-w.env*(w.A*w.sin+g.delta*w.cos)),S=A=>(C(A),w.env*(w.sinC*w.sin+w.cosC*w.cos))}else if(d===1){let x={C:0};y=()=>{x.C=g.velocity+m*g.delta},v=w=>g.target-Math.exp(-m*w)*(g.delta+x.C*w),S=w=>Math.exp(-m*w)*(m*x.C*w-g.velocity)}else{let x=m*Math.sqrt(d*d-1),w=p-x,C=p+x,A=x<1||f?1/0:300/x,B=(V,G)=>Math.exp(G>A?(p-V)*A-p*G:-V*G),P={S:0,F:0};y=()=>{let V=(g.velocity+p*g.delta)/x;P.S=(g.delta+V)/2,P.F=(g.delta-V)/2},v=V=>g.target-P.S*B(w,V)-P.F*B(C,V),S=V=>w*P.S*B(w,V)+C*P.F*B(C,V)}y();let M=u&&c||null,T={calculatedDuration:M,retarget:(x,w)=>{g.target=x[x.length-1],g.delta=g.target-x[0],g.velocity=h(w),t.restSpeed&&t.restDelta||_(),T.calculatedDuration=M,s.done=!1,y()},velocity:x=>bt(S(x)),next:x=>{let w=v(x);if(u)s.done=x>=c;else{let C=bt(S(x));s.done=Math.abs(C)<=g.restSpeed&&Math.abs(g.target-w)<=g.restDelta}return s.value=s.done?g.target:w,s},toString:()=>{let x=Math.min(Ts(T),2e4),w=Dr(C=>T.next(x*C).value,x,30);return x+"ms "+w}};return T}var jn=Object.assign(Fm,{applyToOptions:r=>{let e=Lr(r,100,Fm);return r.ease=e.ease,r.duration=bt(e.duration),r.type="keyframes",r}});function Nr({keyframes:r,velocity:e=0,power:t=.8,timeConstant:n=325,bounceDamping:i=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let f=r[0],h={done:!1,value:f},d=x=>x<a||x>l,m=x=>a===void 0?l:l===void 0||Math.abs(a-x)<Math.abs(l-x)?a:l,p=t*e,g=f+p,_=o?o(g):g;_!==g&&(p=_-f);let v=x=>-p*Math.exp(-x/n),S=x=>{let w=v(x);h.done=Math.abs(w)<=c,h.value=h.done?_:x?_+w:f},y,M,T=x=>{d(h.value)&&(y=x,M=jn({keyframes:[h.value,m(h.value)],velocity:-v(x)/n*1e3,damping:i,stiffness:s,restDelta:c,restSpeed:u}))};return T(0),{calculatedDuration:null,next:x=>{let w=!1;return!M&&y===void 0&&(w=!0,S(x),T(x)),y!==void 0&&x>=y?M.next(x-y):(!w&&S(x),h)}}}var Tl=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Gm(r){let e=new Set,t=new Set,n=!1,i=!1,s,o=new Set,a;function l(u){o.has(u)&&(t.add(u),r()),(s=u)(a)}let c={schedule:(u,f=!1,h=!1)=>{let d=h&&n,m=d?e:t;return f&&o.add(u),d&&u!==s&&m.delete(u),m.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,n){i=!0;return}n=!0;let f=e;e=t,t=f,e.forEach(l),e.clear(),s=void 0,n=!1,i&&(i=!1,c.process(u))}};return c}var AM=40;function Hm(r,e,t={delta:0,timestamp:0,isProcessing:!1}){let n=!1,i=!0,s=()=>n=!0,o={},a={};for(let S of Tl){let y=o[S]=Gm(s);a[S]=(M,T=!1,x=!1)=>(n||_(),y.schedule(M,T,x))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:f,update:h,preRender:d,render:m,postRender:p}=o,g=()=>{let S=Mt.useManualTiming,y=S?t.timestamp:performance.now();n=!1,S||(t.delta=i?1e3/60:Math.max(Math.min(y-t.timestamp,AM),1)),t.timestamp=y,t.isProcessing=!0,l.process(t),c.process(t),u.process(t),f.process(t),h.process(t),d.process(t),m.process(t),p.process(t),t.isProcessing=!1,n&&e&&(i=!1,r(g))},_=()=>{n=!0,i=!0,t.isProcessing||r(g)};return{schedule:a,cancel:S=>{for(let y=0;y<Tl.length;y++)o[Tl[y]].cancel(S)},state:t,steps:o}}var Wm=Hm(typeof requestAnimationFrame<"u"?requestAnimationFrame:yi,!0,Tt),ut=Wm.schedule,Xm=Wm.cancel;var qm=r=>{let e=({timestamp:t})=>r(t);return{start:(t=!0)=>ut.update(e,t),stop:()=>Xm(e),now:()=>Tt.isProcessing?Tt.timestamp:ke.now()}};var ei=r=>Math.round(r*1e5)/1e5;var EM=r=>e=>typeof e=="string"&&e.startsWith(r);var CM=EM("var(--"),ws=r=>CM(r)?RM.test(r.split("/*")[0].trim()):!1,RM=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function wl(r){return typeof r!="string"?!1:r.split("/*")[0].includes("var(--")}var Ih=r=>typeof r=="number",Al={test:Ih,parse:parseFloat,transform:r=>r},Mi={test:Ih,parse:parseFloat,transform:r=>pn(0,1,r)},Bo={test:Ih,parse:parseFloat,transform:r=>r,default:1};var El=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var Ym=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var As=(r,e)=>t=>!!(typeof t=="string"&&Ym.test(t)&&t.startsWith(r)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Cl=(r,e,t)=>n=>{if(typeof n!="string")return n;let[i,s,o,a]=n.match(El);return{[r]:parseFloat(i),[e]:parseFloat(s),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var Dh={test:r=>typeof r=="number",parse:parseFloat,transform:r=>Math.round(pn(0,255,r))},Lh=({red:r,green:e,blue:t,alpha:n=1})=>"rgba("+Dh.transform(r)+", "+Dh.transform(e)+", "+Dh.transform(t)+", "+ei(Mi.transform(n))+")",Ki={test:As("rgb","red"),parse:Cl("red","green","blue"),transform:Lh};var Rl=(r,e,t)=>{let n=r.substring(1+e*t,1+(e+1)*t);return t>1?n:n+n};function PM(r){let e=r.length>5?2:1,t=Rl(r,3,e);return{red:parseInt(Rl(r,0,e),16),green:parseInt(Rl(r,1,e),16),blue:parseInt(Rl(r,2,e),16),alpha:t?parseInt(t,16)/255:1}}var ko={test:As("#"),parse:PM,transform:Lh};var zo=r=>({test:e=>typeof e=="string"&&e.endsWith(r)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${r}`}),Gn=zo("deg"),Ji=zo("%"),K=zo("px"),Zm=zo("vh"),Km=zo("vw"),Nh={...Ji,parse:r=>Ji.parse(r)/100,transform:r=>Ji.transform(r*100)};var $i={test:As("hsl","hue"),parse:Cl("hue","saturation","lightness"),transform:({hue:r,saturation:e,lightness:t,alpha:n=1})=>"hsla("+Math.round(r)+", "+Ji.transform(ei(e))+", "+Ji.transform(ei(t))+", "+ei(Mi.transform(n))+")"};var Hn={test:r=>Ki.test(r)||ko.test(r)||$i.test(r),parse:r=>Ki.test(r)?Ki.parse(r):$i.test(r)?$i.parse(r):ko.parse(r),transform:r=>typeof r=="string"?r:r.hasOwnProperty("red")?Ki.transform(r):$i.transform(r),getAnimatableNone:r=>{let e=Hn.parse(r);return e.alpha=0,Hn.transform(e)}};var IM=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,DM=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function LM(r){return isNaN(r)&&typeof r=="string"&&Oh(r)}var $m="number",Qm="color",NM="var",OM="var(",Jm="${}",FM=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function Oh(r){let e=r.toString();return IM.test(e)||DM.test(e)}function Es(r){let e=r.toString(),t=[],n={color:[],number:[],var:[]},i=[],s=0,a=e.replace(FM,l=>(Hn.test(l)?(n.color.push(s),i.push(Qm),t.push(Hn.parse(l))):l.startsWith(OM)?(n.var.push(s),i.push(NM),t.push(l)):(n.number.push(s),i.push($m),t.push(parseFloat(l))),++s,Jm)).split(Jm);return{values:t,split:a,indexes:n,types:i}}function UM(r){return Es(r).values}function Pl({split:r,types:e}){let t=r.length;return n=>{let i="";for(let s=0;s<t;s++)if(i+=r[s],n[s]!==void 0){let o=e[s];o===$m?i+=ei(n[s]):o===Qm?i+=Hn.transform(n[s]):i+=n[s]}return i}}function BM(r){return Pl(Es(r))}var kM=(r,e)=>typeof r=="number"?e?.trim().endsWith("/")?r:0:Hn.test(r)?Hn.getAnimatableNone(r):r;function zM(r){let e=Es(r);return Pl(e)(e.values.map((n,i)=>kM(n,e.split[i])))}var gn={test:LM,parse:UM,createTransformer:BM,getAnimatableNone:zM};function Fh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*(2/3-t)*6:r}function jm({hue:r,saturation:e,lightness:t,alpha:n}){r/=360,e/=100,t/=100;let i=0,s=0,o=0;if(!e)i=s=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;i=Fh(l,a,r+1/3),s=Fh(l,a,r),o=Fh(l,a,r-1/3)}return{red:Math.round(i*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:n}}function Cs(r,e){return t=>t>0?e:r}var Rn=(r,e,t)=>r+(e-r)*t;var Uh=(r,e,t)=>{let n=r*r,i=t*(e*e-n)+n;return i<0?0:Math.sqrt(i)},VM=[ko,Ki,$i],GM=r=>VM.find(e=>e.test(r));function eg(r){let e=GM(r);if(!e)return!1;let t=e.parse(r);return e===$i&&(t=jm(t)),t}var Bh=(r,e)=>{let t=eg(r),n=eg(e);if(!t||!n)return Cs(r,e);let i={...t};return s=>(i.red=Uh(t.red,n.red,s),i.green=Uh(t.green,n.green,s),i.blue=Uh(t.blue,n.blue,s),i.alpha=Rn(t.alpha,n.alpha,s),Ki.transform(i))};var Il=new Set(["none","hidden"]);function tg(r,e){return Il.has(r)?t=>t<=0?r:e:t=>t>=1?e:r}function HM(r,e){return t=>Rn(r,e,t)}function Dl(r){return typeof r=="number"?HM:typeof r=="string"?ws(r)?Cs:Hn.test(r)?Bh:qM:Array.isArray(r)?ng:typeof r=="object"?Hn.test(r)?Bh:WM:Cs}function ng(r,e){let t=[...r],n=t.length,i=r.map((s,o)=>Dl(s)(s,e[o]));return s=>{for(let o=0;o<n;o++)t[o]=i[o](s);return t}}function WM(r,e){let t={...r,...e},n={};for(let i in t)r[i]!==void 0&&e[i]!==void 0&&(n[i]=Dl(r[i])(r[i],e[i]));return i=>{for(let s in n)t[s]=n[s](i);return t}}function XM(r,e){let t=[],n={color:0,var:0,number:0};for(let i=0;i<e.values.length;i++){let s=e.types[i],o=r.indexes[s][n[s]],a=r.values[o]??0;t[i]=a,n[s]++}return t}var qM=(r,e)=>{let t=Es(r),n=Es(e);return t.indexes.var.length===n.indexes.var.length&&t.indexes.color.length===n.indexes.color.length&&t.indexes.number.length>=n.indexes.number.length?Il.has(r)&&!n.values.length||Il.has(e)&&!t.values.length?tg(r,e):Oo(ng(XM(t,n),n.values),Pl(n)):Cs(r,e)};var ig=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function YM(r,e){let t=ig.exec(r);if(!t)return;let n=ig.exec(e);if(!n||t[2]!==n[2])return;let i=t[2],s=parseFloat(t[1]),o=parseFloat(n[1]);return a=>ei(Rn(s,o,a))+i}function Rs(r,e,t){if(typeof r=="number"&&typeof e=="number"&&typeof t=="number")return Rn(r,e,t);if(typeof r=="string"&&typeof e=="string"){let i=YM(r,e);if(i)return i}return Dl(r)(r,e)}function ZM(r,e,t){let n=[],i=Mt.mix||Rs,s=r.length-1;for(let o=0;o<s;o++){let a=t?.(r[o],r[o+1])||i(r[o],r[o+1]);if(e){let l=Array.isArray(e)?e[o]||yi:e;a=Oo(l,a)}n.push(a)}return n}function rg(r,e,{clamp:t=!0,ease:n,mixer:i}={}){let s=r.length;if(s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=r[0]===r[1];r[0]>r[s-1]&&(r=[...r].reverse(),e=[...e].reverse());let a=ZM(e,n,i),l=a.length,c=u=>{if(o&&u<r[0])return e[0];let f=0;if(l>1)for(;f<r.length-2&&!(u<r[f+1]);f++);let h=Er(r[f],r[f+1],u);return a[f](h)};return t?u=>c(pn(r[0],r[s-1],u)):c}function Or(r){let e=[0],t=r.length-1;for(let n=1;n<=t;n++)e.push(n/t);return e}function sg(r,e){return r.map(t=>t*e)}function KM(r,e){return r.map(()=>e||Ms).splice(0,r.length-1)}function Pn({duration:r=300,keyframes:e,times:t,ease:n="easeInOut",mixer:i}){let s=typeof e[0]=="number"?void 0:i,o=vi(n)?n.map(Si):Si(n)||Ms,a={done:!1,value:e[0]},l=-1;if(!s){for(let h=1;h<e.length;h++)if(e[h]!==e[h-1]){if(l>=0){l=-2;break}l=h-1}}let c=t&&t.length===e.length?t:Or(e);if(l>=0){let h=c[l]*r,d=c[l+1]*r,m=e[l],p=e[l+1],g=Array.isArray(o)?o[l]:o,_=(Mt.mix||Rs)(m,p),v=e.length-2;return{calculatedDuration:r,next:S=>(a.value=l&&S<h?_(0):l<v&&(S>=d||!r)?typeof p=="number"?p:_(1):_(g(S>=d||!r?1:S<=h?0:(S-h)/(d-h))),a.done=S>=r,a)}}let u=sg(c,r),f=rg(u,e,{ease:Array.isArray(o)?o:KM(e,o),mixer:s});return{calculatedDuration:r,next:h=>(a.value=f(h),a.done=h>=r,a)}}var JM={decay:Nr,inertia:Nr,tween:Pn,keyframes:Pn,spring:jn};function Ll(r){typeof r.type=="string"&&(r.type=JM[r.type])}function Ps(r){let{options:e}=r;Ll(e);let{type:t,repeat:n=0,repeatDelay:i=0,repeatType:s,velocity:o=0}=e,{keyframes:a}=e,l=t||Pn;if(r.mixKeyframes=void 0,l!==Pn&&typeof a[0]!="number"){let f=e.mixer?.(a[0],a[1])||Rs(a[0],a[1]);r.mixKeyframes=h=>f(h/100),a=[0,100]}let c=l(a===e.keyframes?e:{...e,keyframes:a});s==="mirror"&&(r.mirroredGenerator=l({...e,keyframes:[...a].reverse(),velocity:-o})),c.calculatedDuration===null&&(c.calculatedDuration=Ts(c));let{calculatedDuration:u}=c;r.calculatedDuration=u,r.resolvedDuration=u+i,r.totalDuration=r.resolvedDuration*(n+1)-i,r.generator=c}function kh(r,e,t){let{generator:n,totalDuration:i,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a}=r,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f}=r.options;if(t){let p=r.delayState||(r.delayState={done:!1,value:void 0});return p.value=l[0],p}let h=e,d=n;if(c){let p=Math.min(e,i)/a,g=Math.floor(p),_=p%1;!_&&p>=1&&(_=1),_===1&&g--,g=Math.min(g,c+1),g%2&&(u==="reverse"?(_=1-_,f&&(_-=f/a)):u==="mirror"&&(d=o)),h=pn(0,1,_)*a}let m=d.next(h);return s&&(m.value=s(m.value)),m}var $M=40,og=(r,e)=>e-r>$M&&!Mt.useManualTiming?e:r;function QM(r,e){return{kind:r,animation:e,timestamp:ke.now(),frameTimestamp:Tt.timestamp,frameIsProcessing:Tt.isProcessing}}function ag(r,e,t){let n=globalThis.__MOTION_INSPECT__;if(n)try{n({...QM("animation-start",r),options:t?{...e,...t}:e})}catch{}}var Vo=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var Qi=(r,e)=>e&&typeof r=="number"?e.transform(r):r;var zh={test:r=>typeof r=="number",parse:parseFloat,transform:Math.round};var Nl={rotate:Gn,pathRotation:Gn,rotateX:Gn,rotateY:Gn,rotateZ:Gn,scale:Bo,scaleX:Bo,scaleY:Bo,scaleZ:Bo,skew:Gn,skewX:Gn,skewY:Gn,distance:K,translateX:K,translateY:K,translateZ:K,x:K,y:K,z:K,perspective:K,transformPerspective:K,opacity:Mi,originX:Nh,originY:Nh,originZ:K};var ti=Object.assign({borderWidth:K,borderTopWidth:K,borderRightWidth:K,borderBottomWidth:K,borderLeftWidth:K,borderRadius:K,borderTopLeftRadius:K,borderTopRightRadius:K,borderBottomRightRadius:K,borderBottomLeftRadius:K,width:K,maxWidth:K,height:K,maxHeight:K,top:K,right:K,bottom:K,left:K,inset:K,insetBlock:K,insetBlockStart:K,insetBlockEnd:K,insetInline:K,insetInlineStart:K,insetInlineEnd:K,padding:K,paddingTop:K,paddingRight:K,paddingBottom:K,paddingLeft:K,paddingBlock:K,paddingBlockStart:K,paddingBlockEnd:K,paddingInline:K,paddingInlineStart:K,paddingInlineEnd:K,margin:K,marginTop:K,marginRight:K,marginBottom:K,marginLeft:K,marginBlock:K,marginBlockStart:K,marginBlockEnd:K,marginInline:K,marginInlineStart:K,marginInlineEnd:K,fontSize:K,backgroundPositionX:K,backgroundPositionY:K},Nl,{zIndex:zh,fillOpacity:Mi,strokeOpacity:Mi,numOctaves:zh});var In=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Kt=new Set([...In,"pathRotation"]);var jM={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},lg={},Ol=(r,e,t=Qi(e,Nl[r]))=>(lg[r]||(lg[r]=(jM[r]||r)+"("))+t+")",Vh=(r,e)=>(typeof e=="number"?e:parseFloat(e))===(r.startsWith("scale")?1:0);function Fl(r,e,t,n=In){let i="";for(let o=0;o<n.length;o++){let a=n[o],l=r[a];if(l===void 0)continue;let c=t&&(e[a]=Qi(l,ti[a]));Vh(a,l)||(i+=(i&&" ")+Ol(a,l,c||void 0))}let s=r.pathRotation;return s&&(i+=(i&&" ")+Ol("rotate",s)),t?t(e,i):i||"none"}var bi=([r,e,t,n])=>`cubic-bezier(${r}, ${e}, ${t}, ${n})`;var Go={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:bi([0,.65,.55,1]),circOut:bi([.55,0,1,.45]),backIn:bi([.31,.01,.66,-.59]),backOut:bi([.33,1.53,.69,.99])};var ji=new Set(["opacity","clipPath","filter","transform"]);var eb=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,cg=r=>r.some(e=>typeof e=="string"&&eb.test(e));var ug=({mixer:r,keyframes:e})=>r&&typeof e[0]!="number"&&e.some((t,n)=>n&&r(e[n-1],t));var tb=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Gh=()=>!Mt.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function Hh(r,e){let{onUpdate:t,transformTemplate:n}=r.motionValue.owner.getProps();return!t&&!r.hasOnUpdate&&(!e||!n)&&r.type!=="inertia"&&!ug(r)}function hg(r){let{motionValue:e,name:t,repeatDelay:n,repeatType:i,damping:s,keyframes:o}=r,a=!!(t&&ji.has(t));if(!a&&!(t&&tb.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:Gh()&&(a||cg(o))&&!n&&i!=="mirror"&&s!==0&&Hh(r,t==="transform")}var fg={};function Ul(r,e){let t=vh(r);return()=>fg[e]??t()}var Is=Ul(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Ds=new WeakMap,$h={},Ho=new Set,nb=0,Ls=(r,e)=>{e?Ho.add(r):Ho.delete(r),nb=Ho.size},ib=6,Wo=new Map,Ti=new Map,dg=r=>r.size>=ib,gg=()=>dg(Ti)||dg(Wo);var kl=new Set,Ur=1e3/60,Xo=Ur,zl=0,Vl=0,Fr=0,qo=0,Bl=0,Xh=0,Yo=0,Wh,rb=()=>qo=performance.now(),qh=4,_g=()=>{let r=performance.now();if(!Fr||r-qo>500)return Yo=0;Xh+=Math.max(r-Yo-qh-1,0),Yo=r,setTimeout(_g,qh)},Gl={computer:2e3,touch:100,max:500},pg,xg=()=>typeof matchMedia<"u"&&(pg||(pg=matchMedia("(pointer:coarse)"))).matches,Yh=r=>Math.max(Ti.size,Wo.size)>r,yg=()=>Yh(xg()?Gl.touch:Gl.computer),mg=r=>Xo>Ur*r&&zl>(Yh(Gl.max)&&xg()?Yh(Gl.max*2)?1/0:Ur:Math.max(Ur,Vl)/4),Wl=!1,Hl=0,Zh=0,Kh=30,sb=r=>r.schedule(!0),Jh=r=>{Wl=r,Hl=12,Zh=0,r?(kl.forEach(sb),kl.clear()):Ho.forEach(vg)},ob=()=>{let{timestamp:r}=Tt;if(Fr&&r-Fr<500&&(Xo+=(Math.min(r-Fr,100)-Xo)*.1,zl+=(Math.max(Xh-Bl,0)-zl)*.1,Vl+=(Bl-Vl)*.1,Ur=Math.max(4,Math.min(Ur,Xo))),Fr=r,Xh=0,Bl=(qo=performance.now())-r,!Wh&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;Wh=e.port2,e.port1.onmessage=()=>{Bl+=performance.now()-qo,requestAnimationFrame(rb)}}Yo||(Yo=qo,setTimeout(_g,qh)),Wh?.postMessage(0),!(Hl&&--Hl)&&(Wl?mg(1.1)?Zh=0:++Zh>=Kh&&(Kh*=2,Jh(!1)):mg(1.25)?Jh(!0):Ho.forEach(vg))},Zo=r=>!!($h.mark=Qh)&&gg()&&!Wl&&yg()&&!!kl.add(r),vg=r=>r.isScrolling||Zo(r)&&r.demote(!0),Ns=r=>kl.delete(r),Sg=()=>{Wo=Ti,Ti=new Map,Wo.forEach((r,e)=>r?.animation?.state==="running"&&Ti.set(e,r)),gg()&&yg()?ob():(Jh(!0),Wl=!1,Hl=Fr=zl=Vl=0,Xo=Ur=1e3/60,Kh=30),Wo.size?ut.postRender(Sg):Fr=0},Qh=(r,e)=>{if(Ti.has(r)){e&&Ti.set(r,e);return}Ti.size||ut.postRender(Sg),Ti.set(r,e)};var af={},sf=50,jh=new Map,ab=(r,e,t)=>{r=Math.ceil(r);let n=jh.get(r);if(!n){let i=n=new Set;jh.set(r,n),setTimeout(()=>{jh.delete(r),i.forEach(s=>s())},r-e)}return n.add(t),()=>n.delete(t)},Mg=16,lb=100,bg=new WeakMap,cb=(r,e)=>{let t=bg.get(r);return t?.[0]!==e&&bg.set(r,t=[e,Dr(r,e+1,1)]),t[1]},ub=(r,e)=>{if(Rr(r))return bi(r);let t=typeof r=="string"&&Go[r];return t&&t[0]!=="c"?t:cb(Si(r),e)},Tg=(r,e)=>r-e,wg=r=>r.motionValue.owner,Ag=r=>Ds.get(r),ef=({state:r})=>r==="idle"||r==="finished",ni=r=>!r.scrollTimeline&&(r.parent.holdTime!==null||!r.speed),tf=r=>r.startTime+((r.options.delay||0)+r.totalDuration)/r.speed,Br=(r,e)=>{let t=r.getValue(e);return t?t.get():r.latestValues?.[e]},nf=r=>{let e="";for(let t in r)e+=Ol(t,r[t])+" ";return e||"none"},Eg=(r,e,t)=>!!((r!=="pathRotation"&&Kt.has(r)||t&&r!=="transform"&&ji.has(r))&&e?.owner?.current instanceof HTMLElement&&Gh()&&Is());function Cg(r){let e=wg(r);return(Br(e,"transform")||"none")==="none"&&!Br(e,"pathRotation")&&!e.projection?.isProjecting()&&Hh(r,!0)}function hb(r,e){let{startTime:t,calculatedDuration:n,resolvedDuration:i,totalDuration:s,options:o}=r,{speed:a}=r,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f,type:h,delay:d}=o,m=pn(2,sf,Math.ceil(n/10)),{ease:p,times:g}=o,_=g||Or(l),v;if(!(i<1/0)||!a||u==="mirror"||e&&c||_.length!==l.length||_[0]||_[_.length-1]!==1||_.some((C,A)=>A&&C<=_[A-1]))return;if(h===Pn)p??(p="easeInOut"),v=_.slice(1).map((C,A)=>ub(vi(p)?p[A]||"linear":p,m));else{let C=parseFloat(l[0]),A=parseFloat(l[1])-C;if(!(Math.abs(A)>0))return;_=[0,1],v=[Dr(B=>(parseFloat(r.sampleTime(d+B*n,!0))-C)/A,m+1,1)]}let S=l,y=t+d/a,M=c?i:s,T=c+1,x=u==="reverse",w=()=>{_.unshift(0),S=[S[0],...S],v.unshift("linear")};if(e){if(d){let C=s/(d+s);_=_.map(A=>1-C+A*C),w()}y=M=0,T=a=1}else if(c&&f){let C=n/i,A=x?(1-C)/2:0;_=[..._.map(B=>A+B*C),1],S=[...S,S[S.length-1]],v.push("linear"),x&&(w(),y-=A*i/a),T-=1-C-A}return[y,M,T,c&&x?"alternate":"normal",a,_,S,v]}var Ko,rf=100,fb=r=>{Ko||queueMicrotask(()=>{let e=Ko;Ko=void 0,e.forEach(t=>t())}),(Ko||(Ko=[])).push(r)};function Rg(r){let e=wg(r.options),t=Ag(e.current)||db(e);return t.tracks.add(r),t}function db(r){let e=r.current,t=new Set,n={},i=[],s=[],o=new Set,a=new Map,l,c=()=>I(!0),u=L=>{clearTimeout(l),L===void 0||(l=setTimeout(c,L))},f,h,d,m=0,p=0,g=!1,_=!1,v,S=!1,y=!1,M=!1,T=!1,x=!1,w=-1/0,C=L=>{for(let N of t)if(N.name===L)return!0},A=()=>{let L={},N;for(let O of In){let U=Br(r,O);U!==void 0&&(N=L[O]=U)}o.forEach(O=>{let U=Br(r,O);U!==void 0&&Ir(e,O,U)}),N!==void 0&&Ir(e,"transform",Fl(L,{}))},B=(L=!0)=>{L&&A(),clearTimeout(l),v?.(),f=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=d=void 0,F.isScrolling=!1,Ls(F,!1))},P=L=>{let N={};n={},s=[];for(let O of t){let{name:U}=O;N[U]=O,Kt.has(U)||(s.push(U),o.add(U),ni(O)&&(n[U]=O.sampleAt(L)))}return i=In.filter(O=>{let U=N[O];if(U&&!ni(U))return!0;let se=n[O]=U?U.sampleAt(L):Br(r,O);return se!==void 0&&!Vh(O,se)}),N},V=()=>{let L=i.length?{transform:[]}:{};for(let N of s)L[N]=[];return L},G=(L,N)=>{let O=Dm(e,L,N);return O.oncancel=()=>h===O&&Y(),h||Ls(F,!0),h=O},W=(L,N)=>{let O={},U,se=!1,J=[],ne=i.concat(s),ee={};for(let te of ne){let Q=L[te];if(!Q||ni(Q))continue;let re=hb(Q,N);if(!re)return;O[te]=re;let{curve:Ee}=Q.options;Ee&&!(ee[Ee]?.[1]>=re[1])&&(ee[Ee]=re)}for(let te in O){let Q=O[te],re=ee[L[te].options.curve];if(re&&(Q[1]=re[1],Q[7]=re[7]),U){if(Q[2]!==U[2]||Q[3]!==U[3]||Q[4]!==U[4])return;se||(se=Math.abs(Q[0]-U[0])>1||Math.abs(Q[1]-U[1])>1)}U||(U=Q)}if(!U)return null;let{0:k,1:Z,2:le,3:me,4:E}=U,Le=Object.values(O);if(se){if(le!==1||!(E>0))return;k=Math.min(...Le.map(Q=>Q[0])),Z=Math.max(...Le.map(([Q,re])=>(Q-k)*E+re));let te=k;for(let[Q,re]of[...Le].sort((Ee,Oe)=>Ee[0]-Oe[0])){if(Q>te+1)return;te=Math.max(te,Q+re/E)}for(let Q of Le){let re=(Q[0]-k)*E;Q[5]=Q[5].map(Ee=>(re+Ee*Q[1])/Z)}}for(let te of Le)for(let Q of te[5])J.includes(Q)||J.push(Q);if(J.sort(Tg),Le.every(te=>te[5].length===J.length)){let te=[],Q=V(),re=!0;for(let Ee=0;Ee<J.length;Ee++){let Oe={},nt;for(let ot of ne){let it=O[ot],gt=it?it[6][Ee]:n[ot];it&&gt!==it[6][Ee+1]&&(nt&&nt!==it[7][Ee]&&(re=!1),nt=it[7][Ee]),Q[ot]?Q[ot].push(gt):Oe[ot]=gt}Q.transform?.push(nf(Oe)),Ee<J.length-1&&te.push(nt||"linear")}if(re)return[k,Z,le,me,E,J,Q,te]}let tt=le===1&&!N,be=te=>k+te*Z/E,ge=(te,Q)=>{let re=te.length-1,Ee=te.indexOf(Q);return Ee>=0||Q>te[re]?Ee>=0?Ee:re:te.findIndex(Oe=>Oe>Q)-1},Ae=(te,Q)=>Q>=0&&Q<te.length-1&&te[Q]!==te[Q+1],Re=J.slice(1).map((te,Q)=>{let re="linear",Ee,Oe=!0;for(let nt in O){let{5:ot,6:it,7:gt}=O[nt],ae=ge(ot,J[Q]);if(!Ae(it,ae))continue;let Ln=gt[ae];((ot[ae]!==J[Q]||ot[ae+1]!==te)&&(N||Ln!=="linear")||Ee&&Ee!==Ln)&&(Oe=!1),re=Ee=Ln}if(Oe)return re}),Be=0;if(Re.forEach((te,Q)=>te===void 0&&(Be+=J[Q+1]-J[Q])),Be&&!tt)return;let Te=Math.max(2*Mg*E/Z,2*Be/sf),Jt=[],we=[],wt=V(),kt=(te,Q,re)=>{let Ee={};for(let Oe of ne){let nt=n[Oe];if(O[Oe]){let{5:ot,6:it}=O[Oe],gt=ge(ot,J[Q]);if(nt=it[Math.max(gt,0)],Ae(it,gt)&&(re||ot[gt]!==te)){let ae=nt;if(nt=L[Oe].sampleAt(be(te)),typeof nt!=typeof ae)return!0}}wt[Oe]?wt[Oe].push(nt):Ee[Oe]=nt}wt.transform?.push(nf(Ee)),Jt.push(te)};for(let te=0;te<J.length;te++){if(kt(J[te],te))return;if(te<Re.length){let Q=Re[te];if(Q===void 0){for(let re=J[te]+Te;re<J[te+1]-Te/2;re+=Te)if(we.push("linear"),kt(re,te,!0))return}we.push(Q||"linear")}}return S=se,[k,Z,le,me,E,Jt,wt,we]},D=(L,N)=>{let O=1/0,U=[],se=[];for(let Z of t){if(Z.speed<0)return;ni(Z)||(se.push(Z),O=Math.min(O,tf(Z)))}if(!(O<1/0))return;let J=O-N,ne=Math.max(Mg,J/sf);for(let Z=N;Z<O;Z+=ne)U.push(Z);U.push(O);for(let Z of se){let{startTime:le,speed:me,resolvedDuration:E,options:Le}=Z,{delay:tt,repeat:be,repeatType:ge}=Le;if(!be||ge!=="loop")continue;let Ae=le+tt/me,Re=E/me;for(let Be=Ae+Re*Math.ceil((N-Ae)/Re);Be<O;Be+=Re)Be>N&&U.push(Be,Be+.01)}U.sort(Tg);let ee=(Z,le)=>{let me=L[Z];return me&&!ni(me)?me.sampleAt(le):n[Z]},k=V();for(let Z of U){let le={};for(let me of i)le[me]=ee(me,Z);k.transform?.push(nf(le));for(let me of s)k[me].push(ee(me,Z))}return[N,J,1,"normal",1,U.map(Z=>(Z-N)/J),k]},R=L=>{M=!1,a.clear();for(let be of t)a.set(be,[be.at(L),be.speed,ni(be)]);let N=P(L);S=!1;let O=W(N);if(O===void 0&&(O=D(N,L)),B(!1),O===null)return A(),!0;if(!O)return;let[U,se,J,ne,ee,k,Z,le]=O,me=0;if(J===1&&ee>0){let be=Object.values(Z),ge=Be=>be.map(Te=>Te[Be])+"",Ae=0,Re=k.length-1;for(;Ae<Re&&ge(Ae+1)===ge(Ae);)Ae++;for(;Re>Ae&&ge(Re-1)===ge(Re);)Re--;if(Ae<Re){let Be=k[Ae],Te=k[Re]-Be;U+=Be*se/ee,me=(1-k[Re])*se,se*=Te,k=k.slice(Ae,Re+1).map(we=>(we-Be)/Te);for(let we in Z)Z[we]=Z[we].slice(Ae,Re+1);le&&(le=le.slice(Ae,Re));let Jt=Math.floor((U-rf)/rf)*rf-L;if(Jt>0)return t.forEach(we=>we.sync()),u(f=Jt),!0}}let E=null,Le=!1;for(let be in Z){let ge=Z[be];ge.some(Ae=>Ae!==ge[0])?(E||(E={}))[be]=ge:Le=!0}Le&&A(),E&&k.length>2&&(E.offset=k,le?.some(be=>be!=="linear")&&(E.easing=le)),m=U-L,p=se*J+me;let tt=G(E,{duration:se,iterations:J,direction:ne,endDelay:me,easing:k.length>2?"linear":le?.[0]||"linear",fill:"both"});return ee!==1&&(tt.playbackRate=ee),tt.startTime=ke.now()+m,J<1/0&&(tt.onfinish=c),!0},z=L=>{a.clear();let N=W(P(ke.now()),!0);if(B(!1),!N)return N===null?A():Y(!0);let O=N[6];O.offset=N[5],O.easing=N[7];let U=G(O,{duration:1e3,fill:"both"});U.timeline=L.timeline,L.onAttach?L.onAttach(U):U.play(),d=U,F.isScrolling=!0,Ns(F)},q=()=>t.size?!1:(T=!0,Ns(F),Ag(e)===F&&Ds.delete(e),F.isJS||B(),!0),b=()=>{let L=ke.now();if(F.isJS||(F.isFinishing=!0,t.forEach(J=>{if(J.state!=="running"||J.scrollTimeline)return;let{speed:ne}=J;(ne>0?tf(J)<=L+1:ne<0&&J.at(L)<=1)&&(J.complete(),n[J.name]=Br(r,J.name),a.has(J)||(g=!0))}),F.isFinishing=!1),_=!1,T||(t.forEach(J=>ef(J)&&t.delete(J)),q()))return;let N=!1;for(let J of t){let{scrollTimeline:ne}=J;if(!J.canAccelerate||N!==!1&&ne!==N)return Y(!0);N=ne}if(!N&&Zo(F))return Y(!0);F.isJS&&(F.isJS=!1,g=!0);let O=g,U=x,se=y&&h;if(g=x=y=!1,N)return z(N);if(M||(M=!!se),!se&&(O||M||!af.retime?.(t,a,h,f,m,p,u,L,U))){if(U){if(L-w<lb)return Y();w=L}if(!R(L))return Y(!0)}else if(f!==void 0&&!U)return;j(L),t.forEach(J=>ni(J)&&J.sync())},j=L=>{if(v?.(),!h||!S)return;let N=1/0,O=0;for(let U of t){if(ni(U)||U.speed<=0)continue;let se=tf(U);se>L+1&&(N=Math.min(N,se)),O=Math.max(O,se)}N<O-1&&(v=ab(N,L,()=>{let U=_;I(!1),y=!U}))},I=(L,N)=>{T||(y=!1,g||(g=L),x||(x=!!N),_||(_=!0,Tt.isProcessing?ut.render(b,!1,!0):fb(b)))},Y=L=>{if(!(F.isJS||T))return t.forEach(N=>{N.isAccelerated()&&N.sync(),L||(N.canAccelerate=!1)}),F.isJS=!0,a.clear(),B(),t.forEach(N=>ef(N)||N.parent.js?.start()),t.forEach(N=>N.scrollTimeline&&N.observe()),!0},F={tracks:t,isJS:!1,isFinishing:!1,schedule:I,demote:Y,scrollTime(L){let N=!F.isJS&&d?.effect?.getComputedTiming().progress;return typeof N=="number"?N*L.iterationDuration*1e3:void 0},release(L){ef(L)&&t.delete(L),q()||I(!0)},check(){if(!F.isJS){for(let L in n)if(Br(r,L)!==n[L]&&!C(L))return I(!0,!0)}}};return Ds.set(e,F),F}var Jo=class extends Vo{constructor(e,t,n,i,s){super(),this.parent=e,this.options=t,this.value=n,this.plan=i,this.onDone=s,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>pb(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.isTransform&&(this.canAccelerate=Cg(this.options)),Ps(this),this.parent.onTrackReady(this),this.isTransform&&this.parent.state==="running"&&Pg(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??Dg(this.parent,this,mb(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,n){this.generator||Ps(this);let{options:i,totalDuration:s}=this;return e-=i.delay||0,!n&&e>=s&&i.type!==Nr?bs(i.keyframes,i,t?void 0:i.finalKeyframe):kh(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(Ng(e,this),this.generator||Ps(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let n=Ig(this,...t);n.playbackRate=e.playbackSpeed,$o(e,n)}catch{}}sync(){let e=ke.now(),t=this.sampleAt(e,!0);this.value.setWithVelocity(this.parent.holdTime!==null?t:this.sampleAt(e-10,!0),t,10)}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(ke.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===Nr?this.sampleAt(ke.now()):uf(this)),cf(this))}};function Pg(r){hf(r.parent,ke.now());let e=r.group=Rg(r);e.isJS||e.schedule(!1)}function cf(r){let{parent:e,group:t}=r;r.isDone||e.numDone++,r.isDone=!0,r.notifyFinished(),r.onDone(),r.pooled&&Ns(r),r.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(r),(r.native||t)&&Og(e)}function uf(r){let{options:e}=r;return bs(e.keyframes,e,e.finalKeyframe,r.parent.playbackSpeed)}function pb(r){r.isStopped||(r.parent.state==="idle"||r.options.onStop?.(),r.isStopped=!0,r.resolver?.cancel(),Fg(r),gb(r.parent,r))}var Xl={},Os=class extends Vo{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,n,i){let s=new Jo(this,e,t,n,i);return this.tracks.push(s),this.numPending++,s}onTrackReady(e,t=e){ag(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:n,totalDuration:i,options:s}=e;n>this.calculatedDuration&&(this.calculatedDuration=n);let o=i+(s.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){ff(this),this.options.autoplay===!1?df(this):Us(this,!1,!0),er(this,e=>$o(this,e))}pool(e,t,n){if(e.name==="transform"&&!n[0].pseudoElement&&(e.pooled=[t,n],Zo(e)))return e.init();let i=Ig(e,t,n),{duration:s,iterations:o}=n[0];e.calculatedDuration=e.resolvedDuration=s,e.totalDuration=s*o,e.isReady=!0,e.resolver=void 0,this.onTrackReady(e),$o(this,i)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;hf(this,e);let{playbackSpeed:t,holdTime:n,totalDuration:i,tracks:s}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-i/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=n===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,f=Lg(this),h=this.numPending,d=0,m=!1;for(let p=0;p<s.length;p++){let g=s[p];if(g.isDone||g.isStopped||!g.isReady)continue;let{options:_}=g,v=_.delay||0,S=g.totalDuration,y=Dg(this,g,o,f)-(a?v:-v),M=a?y<0:y>S,T=c?S:Math.max(y,0);if(m||(m=!0,this.currentTime=T),g.native||!c&&!this.isCancelling&&g.isAccelerated()){h++,d++;continue}if(M&&!c&&g.value.get?.()===_.keyframes[0]&&!g.plan.transition.onUpdate&&!g.value.passiveEffect){h++;continue}let x=kh(g,T,M),{value:w}=x,C=!M&&(a?g.calculatedDuration<1/0?T>=S:x.done:T<=0),A=c||u&&C;A&&_.type!==Nr&&(w=uf(g)),g.update(w),A?cf(g):h++}this.numOut&&(this.tracks=s.filter(p=>!p.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===d,!h&&(u||c)&&this.finish()}finish(){Fs(this,"finished"),Og(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||Ug(this,e);this.isStopped=!0,pf(this),this.state!=="idle"&&(Fs(this),ql(this,"onStop")),mf(this)}};function mb(r,e){return r.holdTime??Math.round((e-r.startTime)*r.playbackSpeed*1e4)/1e4}function ql(r,e){for(let t of r.tracks)t.isStopped||t.options[e]?.()}function Ig(r,e,[t,n]){let{name:i,keyframes:s,times:o,delay:a}=r.options,l={[i]:s};o&&(l.offset=o),n&&(l.easing=n);let c=Im(e,l,{...t,delay:a});return wi(r.native=c,r),c}function $o(r,e){if(r.isCancelled)return e.cancel();r.startTime!==null&&(r.state==="paused"?(e.pause(),e.currentTime=r.holdTime??0):(e.startTime=hf(r,ke.now()),r.holdTime===null||(e.currentTime=r.holdTime)))}function hf(r,e){return r.startTime===r.pendingStartTime&&(r.startTime=og(r.startTime,e)),r.pendingStartTime=void 0,r.startTime}function er(r,e,t){for(let n of r.tracks){let{native:i}=n;i&&!n.isStopped&&(t||!n.isScrolling)&&e(i,n)}}var lf=(r,e)=>r.sampleTime(r.at(e),!1,!0);function Dg(r,{calculatedDuration:e,options:t},n,i=Lg(r)){return i?n*(e+(t.delay||0))/i:n}function Lg(r){return r.unfollow&&bt(r.iterationDuration)}function Ng(r,e){let t=e.native,n=e.options.pseudoElement;if(e.native=void 0,wi(t),!e.isDone&&r.startTime!==null){let i=ke.now(),s=r.playbackSpeed,o=r.state==="running"&&s?10:0,a=lf(e,i);n||Bg(e,a),e.value.setWithVelocity(lf(e,i-o*Math.sign(s)),a,o/Math.abs(s||1))}n||t.cancel()}function Og(r){r.numDone<r.tracks.length-r.numOut||(r.startTime!==null&&(r.currentTime=r.playbackSpeed<0?0:r.totalDuration,Fs(r,"finished")),r.isInterrupted||r.notifyFinished())}function ff(r){let{driver:e=qm,startTime:t}=r.options;r.driver||(r.driver=e(i=>{r.tick(i),r.isOffloaded&&r.driver?.stop()})),ql(r,"onPlay");let n=r.driver.now();r.state==="finished"?(r.updateFinished(),r.startTime=n+(r.playbackSpeed<0?r.calculatedDuration:0)):r.holdTime!==null?r.startTime=n-r.holdTime/(r.playbackSpeed||1):r.startTime||(r.startTime=t??(r.pendingStartTime=n)),r.holdTime=null,r.state="running",r.driver.start()}function df(r){r.state="paused",r.updateTime(ke.now()),r.holdTime=r.currentTime}function Us(r,e,t){for(let n of r.tracks){let{group:i}=n;!n.isTransform||!n.isReady||n.isStopped||n.isDone||n.scrollTimeline||(t?Pg(n):i&&!i.isJS&&i.schedule(!1,e))}}function Fg(r){let{value:e}=r;e.animation===r&&(e.animation=void 0)}function pf(r){r.tracks.forEach(Fg)}function mf(r){for(let e of r.tracks)e.group?.release(e)}function Fs(r,e="idle"){r.state=e,r.driver?.stop(),r.driver=void 0,r.startTime=r.holdTime=null}function Ug(r,e){if(e.pooled&&Ns(e),e.native)Ng(r,e);else if(e.isAccelerated())e.sync();else{let t=ke.now();e.isReady&&!e.isDone&&r.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(lf(e,t)))}}function gb(r,e){Ug(r,e),e.group?.release(e),e.isReady||r.numPending--,e.isDone&&(e.isDone=!1,r.numDone--),r.isInterrupted=!0,r.numOut++,r.numOut===r.tracks.length&&Fs(r)}function _b(){let r=this.track,e=uf(r);wi(this),r.options.pseudoElement||(r.update(e),Bg(r,e),this.cancel()),cf(r)}var Bg=(r,e)=>{let t=r.value.owner.current;t&&Ir(t,r.name,e)};function wi(r,e){let t=r.track;t?.pooled&&Ls(t,!1),e?.pooled&&Ls(e,!0),r.track=e,r.onfinish=e?_b:null}var kg=Ul(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var kr=r=>r*180/Math.PI,gf=r=>{let e=kr(Math.atan2(r[1],r[0]));return _f(e)},xb={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:r=>(Math.abs(r[0])+Math.abs(r[3]))/2,rotate:gf,rotateZ:gf,skewX:r=>kr(Math.atan(r[1])),skewY:r=>kr(Math.atan(r[2])),skew:r=>(Math.abs(r[1])+Math.abs(r[2]))/2},_f=r=>(r=r%360,r<0&&(r+=360),r),zg=gf,Vg=r=>Math.hypot(r[0],r[1]),Gg=r=>Math.hypot(r[4],r[5]),yb={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Vg,scaleY:Gg,scaleZ:r=>Math.hypot(r[8],r[9],r[10]),scale:r=>(Vg(r)+Gg(r))/2,rotateX:r=>_f(kr(Math.atan2(r[6],r[5]))),rotateY:r=>_f(kr(Math.atan2(-r[2],r[0]))),rotateZ:zg,rotate:zg,skewX:r=>kr(Math.atan(r[4])),skewY:r=>kr(Math.atan(r[1])),skew:r=>(Math.abs(r[1])+Math.abs(r[4]))/2};function Yl(r){return r.includes("scale")?1:0}function Zl(r,e){if(!r||r==="none")return Yl(e);let t=r.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return Yl(e);let n=(t[1]?yb:xb)[e],i=t[2].split(",").map(s=>parseFloat(s));return typeof n=="function"?n(i):i[n]}var xf=!1,yf,vf;function Hg(r){xf=!0;try{r()}finally{xf=!1,yf=vf=void 0}}var Wg=(r,e)=>((!xf||r!==yf)&&(yf=r,vf=getComputedStyle(r).transform||"none"),Zl(vf,e));var vb=new Set(["brightness","contrast","saturate","opacity"]);function Sb(r){let[e,t]=r.slice(0,-1).split("(");if(e==="drop-shadow")return r;let[n]=t.match(El)||[];if(!n)return r;let i=t.replace(n,""),s=vb.has(e)?1:0;return n!==t&&(s*=100),e+"("+s+i+")"}var Mb=/\b([a-z-]*)\(.*?\)/gu,Xg=Object.assign({},gn,{getAnimatableNone:r=>{let e=r.match(Mb);return e?e.map(Sb).join(" "):r}});var qg=Object.assign({},gn,{getAnimatableNone:r=>{let e=gn.parse(r);return gn.createTransformer(r)(e.map(n=>typeof n=="number"?0:typeof n=="object"?{...n,alpha:1}:n))}});var Yg,Zg,Sf;function Kl(r,e){return r===Yg&&e===Zg||(Sf=(r==="filter"||r==="WebkitFilter"?Xg:r==="mask"||r==="WebkitMask"?qg:gn).getAnimatableNone(e),Yg=r,Zg=e),Sf}function Jl(r){for(let e=1;e<r.length;e++)r[e]??(r[e]=r[e-1])}var Mf=r=>r===Al||r===K,bb=new Set(["x","y","z"]),Tb=In.filter(r=>!bb.has(r));function Qg(r){let e=[];return Tb.forEach(t=>{let n=r.getValue(t);if(n!==void 0){let i=n.get(),s=Yl(t);if(i===s)return;e.push([t,i]),n.set(s)}}),e}var jg=new Set(["bottom","right"]);function Kg(r,e,t,n,i,s){let o=parseFloat(r);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],c=l-a;return s==="border-box"?c:c-parseFloat(n)-parseFloat(i)}var Jg=({transform:r})=>Zl(r,"x"),$g=({transform:r})=>Zl(r,"y"),$l={width:({width:r,paddingLeft:e="0",paddingRight:t="0",boxSizing:n},i)=>Kg(r,i,"x",e,t,n),height:({height:r,paddingTop:e="0",paddingBottom:t="0",boxSizing:n},i)=>Kg(r,i,"y",e,t,n),top:({top:r})=>parseFloat(r),left:({left:r})=>parseFloat(r),bottom:({top:r},e)=>{let{y:t}=e();return parseFloat(r)+(t.max-t.min)},right:({left:r},e)=>{let{x:t}=e();return parseFloat(r)+(t.max-t.min)},x:Jg,y:$g,translateX:Jg,translateY:$g};var zr=new Set,bf=!1,Tf=!1,wf=!1;function e0(){if(Tf){let r=[],e=new Set,t=new Set;zr.forEach(i=>{i.needsMeasurement&&(r.push(i),e.add(i.element),jg.has(i.name)&&t.add(i.element))});let n=new Map;t.forEach(i=>{let s=Qg(i);s.length&&(n.set(i,s),i.render())}),r.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();let s=n.get(i);s&&s.forEach(([o,a])=>{i.getValue(o)?.set(a)})}),r.forEach(i=>i.measureEndState()),r.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Tf=!1,bf=!1,zr.forEach(r=>r.complete(wf)),zr.clear()}function t0(){Hg(()=>zr.forEach(r=>{r.readKeyframes(),r.needsMeasurement&&(Tf=!0)}))}function ks(){wf=!0,t0(),e0(),wf=!1}function wb(r,e,t){if(typeof r=="string"){if(Lo(r)||No(r))return parseFloat(r);if(!gn.test(r)&&gn.test(t))return Kl(e,t)}return r??void 0}function Ab(r,e,t,n){r.setCurrent(e),n&&t?.latestValues&&(t.latestValues[n]=e)}var Bs=class{constructor(e,t,n,i,s,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=i,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(zr.add(this),bf||(bf=!0,ut.read(t0),ut.resolveKeyframes(e0))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:i}=this;if(e[0]===null){let s=i?.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(n&&t){let a=wb(n.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),i&&s===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?Ab(i,a,n,t):i.set(a)}}Jl(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),zr.delete(this)}cancel(){this.state==="scheduled"&&(zr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function Eb(r,e){r.numPending&&ks();let t=e.timeline&&kg(),n=!1;for(let i of r.tracks){let{options:s}=i;if(i.isStopped)continue;t&&i.schedule();let{native:o}=i;i.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(s.type="keyframes",s.ease="linear",s.duration=i.plan.base.duration,i.isReady&&Ps(i))),o&&t&&(wi(o),o.timeline=e.timeline,i.isScrolling=!0,e.onAttach?.(o)),i.isTransform&&(t&&i.canAccelerate?i.scrollTimeline=e:i.observe(),i.group?.schedule(!0)),!i.isScrolling&&!i.scrollTimeline&&(n=!0)}return n&&r.follow(e),()=>r.unfollow?.()}var Af=()=>{Xl.attach=Eb};var n0=(r,e,t,n,i,s,o,a,l)=>{let c,u=0,f;for(let d of r){f=d;let m=e.get(d);if(!m)return!1;let[p,g,_]=m,v=d.at(a),S=ni(d);if(_){if(S&&(v===p||!t))continue;return!1}let y=(v-p)/g,M=S?0:d.speed/g;if(c===void 0)c=y,u=M;else if(Math.abs(y-c)>1||M!==u)return!1}if(n!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(f.at(a)/-f.speed+16);else if(u){let d=(n-c)/u;if(d<1)return!1;o(d)}return!0}if(c===void 0||!t)return!0;let h=c-i;return h<0&&(l||i<=0)||h>=s?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-h)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-h/u):(t.startTime=null,t.currentTime=h),!0)};function o0(r){for(let e of r.tracks)e.isDone&&(e.isDone=!1,r.numDone--,e.updateFinished())}function i0(r,e,t){o0(r),r.state==="finished"&&r.updateFinished(),r.currentTime=e;let{driver:n,playbackSpeed:i}=r;n?(r.startTime===null||r.holdTime!==null||!i?r.holdTime=e:r.startTime=n.now()-e/i,n.start(!1)):(r.startTime=0,r.state="paused",r.holdTime=e,r.tick(e)),er(r,(s,o)=>{wi(s,o),s.currentTime=e,r.holdTime===null&&s.play()}),t&&Us(r,!0)}var Cb={get duration(){return this.numPending&&ks(),mn(this.calculatedDuration)},get iterationDuration(){this.numPending&&ks();let r=0;for(let{calculatedDuration:e,options:t}of this.tracks)r=Math.max(r,e+(t.delay||0));return mn(r)},play(){this.isStopped||(this.state==="finished"&&o0(this),this.isCancelled=!1,ff(this),er(this,(r,e)=>{wi(r,e),r.play()}),Us(this,!1,!0))},pause(){df(this),er(this,r=>$o(this,r)),Us(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),er(this,r=>r.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),Fs(this),ql(this,"onCancel"),pf(this),this.isCancelling=!1,er(this,r=>{wi(r),r.cancel()},!0),mf(this)},get time(){return this.isOffloaded&&this.tick(ke.now()),mn(this.currentTime)},set time(r){i0(this,bt(r),!0)},get speed(){return this.playbackSpeed},set speed(r){let e=this.playbackSpeed!==r&&this.driver;e&&this.updateTime(ke.now()),this.playbackSpeed=r,e&&i0(this,this.currentTime),er(this,t=>t.playbackRate=r),Us(this)},attachTimeline(r){return Xl.attach(this,r)},follow(r){this.unfollow||(this.unfollow=(this.driver?.stop(),r.observe(this)))}},Rb={observe(){let r=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,r&&this.parent.follow(r)},get duration(){return this.isReady||ks(),mn(this.calculatedDuration)},get iterationDuration(){return this.duration+mn(this.options.delay||0)},get time(){return this.parent.time},set time(r){this.parent.time=r},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(r){return this.parent.attachTimeline(r)}},r0=(r,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let n in t)t[n].enumerable=!1;Object.defineProperties(r,t)},s0,Vr=()=>{s0||(s0=!0,r0(Os.prototype,Cb),r0(Jo.prototype,Rb),af.retime=n0)};function Ef(r,e){if(r)return typeof r=="function"?Is()?Dr(r,e):"ease-out":Rr(r)?bi(r):Array.isArray(r)?r.map(t=>Ef(t,e)||Go.easeOut):Go[r]}function Gr(r){return typeof r=="function"&&"applyToOptions"in r}var a0=30,l0=r=>!isNaN(parseFloat(r)),c0={current:void 0},Ql=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=ke.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=l0(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var n;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((n=this.events||(this.events={}))[e]||(n[e]=new Ss)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let i=(t=this.events||(this.events={})).change||(t.change=new Ss);this.changeSubscriber&&(i.add(this.changeSubscriber),this.changeSubscriber=void 0),i.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){ut.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=ke.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=ke.now(),n=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=l0(e)),e!==n&&(this.dirty(),this.dependents))for(let i of this.dependents)i.dirty()}get(){c0.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=ke.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>a0)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,a0),{current:n,prevFrameValue:i}=this;return Sh(typeof n=="number"&&typeof i=="number"?n-i:parseFloat(n)-parseFloat(i),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,i;i=e(()=>{n=!0,this.events?.animationComplete?.notify(),this.animation===i&&(this.animation=void 0),t?.()}),n||(this.animation=i),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Ai(r,e){return new Ql(r,e)}var Cf=(r,e)=>e==="zIndex"?!1:!!(typeof r=="number"||Array.isArray(r)||typeof r=="string"&&(gn.test(r)||r==="0")&&!r.startsWith("url("));function Pb(r){let e=r[0];if(r.length===1)return!0;for(let t=0;t<r.length;t++)if(r[t]!==e)return!0}function u0(r,e,t,n){let i=r[0];if(i===null)return!1;if(e==="display"||e==="visibility")return!0;let s=r[r.length-1],o=Cf(i,e),a=Cf(s,e);return!o||!a?!1:Pb(r)||(t==="spring"||Gr(t))&&n}var Ib={type:"spring",stiffness:500,damping:25,restSpeed:10},Db=r=>({type:"spring",stiffness:550,damping:r===0?2*Math.sqrt(550):30,restSpeed:10}),Lb={type:"keyframes",duration:.8},Nb={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},h0=(r,{keyframes:e})=>e.length>2?Lb:Kt.has(r)?r.startsWith("scale")?Db(e[1]):Ib:Nb;function f0(r,e){if(r?.inherit&&e){let{inherit:t,...n}=r;return{...e,...n}}return r}function d0(r,e){let t=r?.[e]??r?.default??r;return t!==r?f0(t,r):t}var Ob=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function p0(r){for(let e in r)if(!Ob.has(e))return!0;return!1}function Rf(r){r.duration=0,r.type="keyframes"}function m0(r){r.autoplay??(r.autoplay=!0),r.delay??(r.delay=0),r.type??(r.type="keyframes"),r.repeat??(r.repeat=0),r.repeatDelay??(r.repeatDelay=0),r.repeatType??(r.repeatType="loop")}function Fb(r,e){if(r===e)return!0;let t=0;for(let n in r){if(n!=="delay"&&n!=="times"&&!Ub(r[n],e[n]))return!1;t++}for(let n in e)t--;return t===0}var Ub=(r,e)=>r===e||Array.isArray(r)&&Array.isArray(e)&&r.length===e.length&&r.every((t,n)=>t===e[n]);function Bb(r,e,t,n){let i={ease:"easeOut",...e,name:r,element:n,hasOnUpdate:!!e.onUpdate};i.onUpdate=i.onComplete=i.velocity=void 0,p0(e)||Object.assign(i,h0(r,{keyframes:t})),i.duration&&(i.duration=bt(i.duration)),i.repeatDelay&&(i.repeatDelay=bt(i.repeatDelay));let s=i.type===!1||i.duration===0&&!i.repeatDelay,o=!!(Mt.instantAnimations||Mt.skipAnimations||n?.shouldSkipAnimations||e.skipAnimations);return(s||o)&&Rf(i),i.allowFlatten=!e.type&&!e.ease,m0(i),{transition:e,base:i,isInstant:s,isSkipped:o,isLong:t.length>2,target:t[1]}}function kb(r){if(!("ease"in r)){let{ease:e}=r.base;r.ease=vi(e)?e:Si(e)}return r.ease}function zb(r,e,t,n,i){let s=r.plans||(r.plans={}),o=s[e];return(!o||!Fb(o.transition,t)||o.isLong!==n.length>2||o.target!==n[1]&&(o.target===0||n[1]===0)||o.base.element?.shouldSkipAnimations!==i?.shouldSkipAnimations)&&(o=s[e]=Bb(e,t,n,i)),o}function g0(r,e){let{type:t,repeat:n=0,repeatType:i,pseudoElement:s}=r,{duration:o=300}=r;if(Gr(t))Is()&&({duration:o,ease:e}=t.applyToOptions({...r}));else if(t!==Pn)return!1;let a=Ef(e==="anticipate"||e==="backInOut"||e==="circInOut"?Si(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:n+1,direction:i==="reverse"?"alternate":"normal",pseudoElement:s},l?a:void 0]}function Vb(r,e){let t=[...r];if(t[0]===null){let n=e.get();t[0]=n??t[t.length-1],n===void 0&&e.set(t[0])}return Jl(t),t}function Gb(r,e){let{keyframes:t}=r,n=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,i=[r.stiffness,r.damping,r.mass,r.duration,r.bounce,r.visualDuration,r.restDelta,r.restSpeed]+"",s=i+n;if(!e[s]){let o=Lr(r,n,jn);e[s]={ease:o.ease,duration:bt(o.duration),type:Pn,curve:i}}Object.assign(r,e[s])}function Hb(r,e,t,n,i){let{options:s}=r,o=(l,c)=>{let{name:u,type:f,velocity:h,delay:d}=s,m=u0(l,u,f,h);if(m||((Mt.instantAnimations||!d)&&r.update(bs(l,s,c)),l[0]=l[l.length-1],Rf(s),s.repeat=0),s.finalKeyframe=c,s.keyframes=l,i&&m&&Gb(s,i),m&&!r.isTransform&&hg(s)){Ll(s);let{plan:p}=r,g=s.type===Pn?p.waapi??(p.waapi=g0(s,p.base.ease)):g0(s,p.base.ease);if(r.isStopped||e.isStopped)return;if(g)try{return e.pool(r,t.owner.current,g)}catch{}}r.init()},a=n&&(n.KeyframeResolver||Bs);if(a){let l=new a(s.keyframes,o,s.name,t,n);r.resolver=l,l.scheduleResolve()}else o(Vb(s.keyframes,t))}var jl=(r,e,t,n,i,s,o,a)=>l=>{let c=d0(i,e)||{},u=Array.isArray(n)?n:[null,n],f=zb(r,e,c,u,s),{base:h}=f,d=f.isSkipped?0:-((i.elapsed||0)-bt(c.delay||i.delay||0));if(h.from!==void 0&&(u[0]=h.from),(f.isSkipped||f.isInstant&&!d)&&!a&&t.get()!==void 0){let T=bs(u,c);if(T!==void 0){ut.update(()=>{t.set(T),c.onUpdate?.(T),l(),c.onComplete?.()});return}}let m="velocity"in c?c.velocity:t.getVelocity(),p=Eg(e,t,o),g=r.animation||(r.animation=new Os(h.driver)),_=g.options;h.autoplay===!1&&(_.autoplay=!1),_.startTime??(_.startTime=h.startTime),(a||h.isSync)&&(s=void 0);let v={...h,element:s,ease:p?h.ease:kb(f),keyframes:u,times:c.times,delay:d,velocity:m,motionValue:t},{type:S}=v,y=p&&(S==="spring"||S===jn)&&!m&&(r.springs||(r.springs={})),M=g.add(v,t,f,l);return M.isTransform=p,Hb(M,g,t,s,y),M};var _0=(r,e,t,n={},i,s)=>o=>{let a={},l=jl(a,r,e,t,n,i,!1,s)(o);return a.animation?.start(),l};var Wb=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Xb(r){let e=Wb.exec(r);if(!e)return[,];let[,t,n,i]=e;return[`--${t??n}`,i]}function Pf(r,e,t=1){let[n,i]=Xb(r);if(!n)return;let s=window.getComputedStyle(e).getPropertyValue(n);if(s){let o=s.trim();return Lo(o)?parseFloat(o):o}return ws(i)?Pf(i,e,t+1):i}var ec=new Set(["width","height","top","left","right","bottom",...In]);var Hr=r=>!!(r&&r.getVelocity);var x0={test:r=>r==="auto",parse:r=>r};var y0=r=>e=>e.test(r);var qb=[Al,K,Ji,Gn,Km,Zm,x0],If=r=>qb.find(y0(r));function v0(r){return typeof r=="number"?r===0:r!==null?r==="none"||r==="0"||No(r):!0}var Yb=new Set(["auto","none","0"]);function S0(r,e,t){let n=0,i;for(;n<r.length&&!i;){let s=r[n];typeof s=="string"&&!Yb.has(s)&&Oh(s)&&(i=r[n]),n++}if(i&&t)for(let s of e)r[s]!==i&&(r[s]=Kl(t,i))}var tc=class extends Bs{constructor(e,t,n,i,s){super(e,t,n,i,s,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,i=e[0]??n?.get();if(!t?.current||i===void 0)return!1;for(let s=0;s<e.length;s++)if(wl(s?e[s]:i))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let f=e[u];if(typeof f=="string"&&(f=f.trim(),ws(f))){let h=Pf(f,t.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!ec.has(n)||e.length!==2)return;let[i,s]=e;if(typeof i=="number"&&typeof s=="number")return;let o=If(i),a=If(s),l=wl(i),c=wl(s);if(l!==c&&$l[n]){this.needsMeasurement=!0;return}if(o!==a)if(Mf(o)&&Mf(a))for(let u=0;u<e.length;u++){let f=e[u];typeof f=="string"&&(e[u]=parseFloat(f))}else $l[n]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let i=0;i<e.length;i++)(e[i]===null||v0(e[i]))&&n.push(i);n.length&&S0(e,n,t)}measure(){let{element:e,name:t}=this;return $l[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let i=t[t.length-1];i!==void 0&&this.motionValue?.jump(i,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,i=t[n];t[n]=this.measure(),i!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=i),this.resolveNoneKeyframes()}};function Df(r,e){let t=r[r.length-1];for(let n=1;n<=e;n++){let i=Er(0,e,n);r.push(Rn(t,1,i))}}var Lf=[];function Nf(r){nc(r),Lf.unshift(r)}function nc(r){xi(Lf,r)}function Of(r){return Lf.find(e=>e.test(r))}function ic(r,e,t={},n,i){Vr();let s=[],{velocity:o,path:a}=t,l=i||{},c=t.reduceMotion??n?.shouldReduceMotion;a?.animateValues&&n&&(e={...e},a.animateValues(r,e,t,0,s));let u=!1,f=n?.current instanceof HTMLElement;if(f)for(let d in e)u||(u=Kt.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let m=e[d];if(m===void 0)continue;let p=r(d),g=p.get();if(g!==void 0&&!p.isAnimating()&&!Array.isArray(m)&&m===g&&!o){ut.update(()=>p.set(m));continue}p.run(jl(l,d,p,m,c&&ec.has(d)?{type:!1}:t,n,u)),p.animation&&s.push(p.animation),f&&!(Kt.has(d)||ji.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&Qh(n.current,p)}i||l.animation?.start();let{transitionEnd:h}=e;if(h){let d=()=>ut.update(()=>{for(let m in h)r(m).set(h[m])});s.length?Promise.all(s).then(d):d()}return s}function M0(r,e,t,n,i){return ic(s=>{let o=r.getValue(s);if(!o){let a=e[s],l=Zb(a)??r.readValue(s,a);o=r.getValue(s,l)}return o},e,t,n,i)}var Ff=(r,e,t,n,i,s)=>M0(r.node(e),t,n,i,s);function Zb(r){let e=Array.isArray(r)?r[0]:void 0;return e===null?void 0:e}var zs=new WeakMap;function b0(r){return Ar(r)&&"offsetHeight"in r&&!("ownerSVGElement"in r)}function Qo(r){return Ar(r)&&"ownerSVGElement"in r}var Dn={};function Uf(r,e,t){if(r==null)return[];if(r instanceof EventTarget)return[r];if(typeof r=="string"){let n=e?e.current:Dn.current?.root||document,i=t?.[r]??n.querySelectorAll(r);return i?Array.from(i):[]}return Array.from(r).filter(n=>n!=null)}var T0=()=>({min:0,max:0}),w0=()=>({x:T0(),y:T0()});var Kb={},A0=new Map;function Jb(r){let e=A0.get(r);if(!e){let t={nodes:[],flush:()=>{let{nodes:n}=t;t.nodes=[];for(let i=0;i<n.length;i++)n[i].flush();t.nodes.length&&r(t.flush)}};A0.set(r,e=t)}return e}var rc=class{constructor(e=ut.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=Jb(e)}set(e,t,n){this.unbind(e);let{latestValues:i,isSync:s,onChange:o}=this,a={render:n,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(i[e]=l,n&&!this.isSilent&&this.schedule(n)),t.addChangeSubscriber(a.onChange=c=>{s&&Tt.isProcessing?n?.(c):(i[e]=c,o?.call(this,e),n&&this.schedule(n))})}else n&&this.schedule(n);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:n}=t;if(this.stop(t),n)if(n.shared)this.schedule(n);else{let{pending:i}=this;for(let s=0;s<this.numPending;s++)i[s]===n&&(i[s]=i[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:n}){t&&e.removeChangeSubscriber(t),n?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let n=t.get();n!==void 0&&(this.latestValues[e]=n)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let n=this.values.get(e);return!n&&t!==void 0&&(n=Ai(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:n}=this;for(let i=0;i<n;i++)if(t[i]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}queueAll(e){let{bindings:t,latestValues:n}=this;for(let i in t){let s=t[i]?.render;s&&n[i]!==void 0&&(!e||e(i))&&this.queue(s)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return w0()}getProps(){return Kb}};function Vs(r,{step:e,sync:t,nodes:n,...i}={}){let s=new WeakMap,o=c=>{let u=n?.get(c);return u?.bind===r?u:s.get(c)},a=c=>{let u=o(c);return u||(u=new rc(e,t),u.current=c,u.bind=r,u.read=i.read,(n&&!n.has(c)?n:s).set(c,u)),u};return Object.assign((c,u)=>{let f=a(c),h=[];for(let d in u)h.push(r(c,f,d,u[d]));return()=>{for(let d of h)d()}},i,{get:(c,u)=>o(c)?.getValue(u),flush:c=>o(c)?.flush(),state:o,node:a})}var oc=(r,e,t)=>{let n=r.shared||(r.shared={});return n[e]||(n[e]=Object.assign(t(),{shared:!0}))},sc=(r,e)=>Qi(r.latestValues[e],ti[e]),$b={},Qb=(r,e,t)=>{let n=oc(e,"transform",()=>{let s=[],o=f=>e.values?.get(f)?.isAnimating(),a=e.scheduleRender?void 0:s,{style:l}=r,c=r.ownerSVGElement!==void 0&&r.tagName!=="svg",u=()=>{Ds.get(r)?.check();let{latestValues:f}=e;if(f.transform)return;let{transformTemplate:h}=e.getProps(),d=Fl(f,h?{}:$b,h,a),m=d==="none"&&l.transform&&l.transform!=="none"&&s.some(o);l.transform=m?"translateX(0px)":d,m&&e.schedule?.(u),c&&(l.transformOrigin||(l.transformOrigin="50% 50%"),l.transformBox||(l.transformBox=f.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(u,{keys:s})}),{keys:i}=n;return t&&!i.includes(t)&&i.splice(0,i.length,...In.filter(s=>s===t||i.includes(s))),n},Bf=(r,e,t)=>Kt.has(t)?Qb(r,e,t):t.startsWith("origin")?oc(e,"origin",()=>()=>{r.style.transformOrigin=`${sc(e,"originX")??"50%"} ${sc(e,"originY")??"50%"} ${sc(e,"originZ")??0}`}):jb(r,e,t),jb=(r,e,t)=>{let n=ji.has(t);return()=>{if(!n){let i=e.values?.get(t);i?.isAnimating()&&$h.mark?.(r,i)}Ir(r,t,sc(e,t))}},eT=(r,e,t,n)=>e.set(t,n,Bf(r,e,t)),E0=r=>b0(r)||Qo(r),ac=(r,e)=>{if(Kt.has(e))return Wg(r,e);let t=getComputedStyle(r),n=Pr(e)?t.getPropertyValue(e):t[e];return typeof n=="string"&&n.trim()||0},kf=Vs(eT,{nodes:zs});function jo(r){return r.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var C0=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function tT(r,e){if(!(e in r))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(r),e)||Object.getOwnPropertyDescriptor(r,e);return t&&typeof t.set=="function"}var zf=(r,{latestValues:e},t,n=t)=>{let i=tT(r,n);!i&&(n.startsWith("data")||n.startsWith("aria"))&&(n=jo(n));let s=ti[t]||ti[n];return i?()=>{r[n]=Qi(e[t],ti[t])}:()=>{let o=Qi(e[t],s);o==null?r.removeAttribute(n):r.setAttribute(n,String(o))}};var nT=r=>Kt.has(r)||r.startsWith("origin")||Pr(r),iT=(r,e,t)=>{let{latestValues:n}=e;return t.startsWith("path")&&!Kt.has(t)?t==="pathOffset"?()=>{r.setAttribute("pathLength","1"),r.setAttribute("stroke-dashoffset",`${-n.pathOffset}`)}:oc(e,"dash",()=>()=>{let{pathLength:i=1,pathSpacing:s}=n;r.setAttribute("pathLength","1"),r.setAttribute("stroke-dasharray",`${i} ${s??1-Number(i)}`)}):t.startsWith("attr")?zf(r,e,t,P0(t)):t==="d"?()=>{let i=n.d?.replace(/path\(|["')]/g,"");i===void 0?r.removeAttribute(t):r.setAttribute(t,i)}:(nT(t)||t in r.style&&!(t==="offset"&&r.tagName==="stop")?Bf:zf)(r,e,t)},rT=(r,e,t,n)=>e.set(t,n,iT(r,e,t)),R0=(r,e)=>Kt.has(e)?ti[e]?.default||0:Pr(e)||C0.includes(e)?ac(r,e)||r.getAttribute(jo(e))||0:(e=P0(e),r.getAttribute(jo(e))??r.getAttribute(e)??void 0),Vf=Vs(rT,{nodes:zs});function P0(r){return r.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function I0({top:r,left:e,right:t,bottom:n}){return{x:{min:e,max:t},y:{min:r,max:n}}}function D0(r,e){if(!e)return r;let t=e({x:r.left,y:r.top}),n=e({x:r.right,y:r.bottom});return{top:t.y,left:t.x,bottom:n.y,right:n.x}}function L0(r,e){return I0(D0(r.getBoundingClientRect(),e))}var sT=()=>(Object.assign(kf,{test:E0,read:ac}),Object.assign(Vf,{test:Qo,read:R0}),[kf,Vf]),oT=sT();function aT(){return L0(this.current)}function N0(r){let e=oT[Qo(r)?1:0],t=zs.get(r)||e.node(r);return t.KeyframeResolver||(t.KeyframeResolver=tc,t.measureViewportBox=aT,t.read||(t.read=e.read)),t}function Gf(r,e,t,n=N0(r),i){return Dn.current?.track(r),ic(s=>n.getValue(s,null),e,t,n,i)}var Hf=Vs((r,e,t,n)=>e.set(t,n,(i=n.get())=>{r[t]=i}),{test:r=>Ar(r),read:(r,e)=>{let t=r[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});function ea(r,e,t){Vr();let n=Hr(r)?r:Ai(r);return n.run(_0("",n,e,t)),n.animation}function ta(r){return typeof r=="object"&&!Array.isArray(r)}function lc(r,e,t,n){return r==null?[]:typeof r=="string"&&ta(e)?Uf(r,t,n):r instanceof NodeList?Array.from(r):Array.isArray(r)?r.filter(i=>i!=null):[r]}function O0(r,e,t){return r*(e+1)+t*e}function Wf(r,e){if(e.has(r))return e.get(r);let[,t,n]=r.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(n)):void 0}function F0(r,e,t,n){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,r+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):Wf(e,n)??r}function lT(r,e,t){for(let n=0;n<r.length;n++){let i=r[n];i.at>e&&i.at<t&&(xi(r,i),n--)}}function B0(r,e,t,n,i,s){let o=U0.get(r);if(o===void 0){o=-1/0;for(let{at:a}of r)a>o&&(o=a)}o>i&&lT(r,i,s);for(let a=0;a<e.length;a++){let l=Rn(i,s,n[a]);l>o&&(o=l),r.push({value:e[a],at:l,easing:Uo(t,a)})}U0.set(r,o)}var U0=new WeakMap;function k0(r,e,t=0){let n=e+1+e*t;for(let i=0;i<r.length;i++)r[i]=r[i]/n}function z0(r,e){return r.at===e.at?r.value===null?1:e.value===null?-1:0:r.at-e.at}var cT="easeInOut",uT=20;function H0(r,{defaultTransition:e={},...t}={},n,i,s){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,f=0,h=0,d=0,m=(_,v)=>{let S=v,y=M=>typeof M=="number"?v+M:F0(h,M,f,u);for(let M=0;M<_.length;M++){let T=_[M];if(typeof T=="string"){u.set(T,h);continue}else if(!Array.isArray(T)){let P=T.at===void 0?h:y(T.at);"sequence"in T?(f=h=P,h=m(T.sequence,P),f=P,S=Math.max(S,h)):u.set(T.name,P);continue}let[x,w,C={}]=T;C.at!==void 0&&(h=y(C.at));let A=0,B=(P,V,G,W=0,D=0)=>{let R=hT(P),{delay:z=0,times:q=Or(R),type:b=e.type||"keyframes",repeat:j,repeatType:I,repeatDelay:Y=0,...F}=V,{ease:L=e.ease||"easeOut",duration:N}=V;G.mixer||(G.mixer=V.mixer);let O=typeof z=="function"?z(W,D):z,U=R.length,se=Gr(b)?b:i?.[b||"keyframes"];if(U<=2&&se){let k=100;if(U===2&&pT(R)){let me=R[1]-R[0];k=Math.abs(me)}let Z={...e,...F};N!==void 0&&(Z.duration=bt(N));let le=Lr(Z,k,se);L=le.ease,N=le.duration}N??(N=o);let J=h+O;q.length===1&&q[0]===0&&(q[1]=1);let ne=q.length-R.length;if(ne>0&&Df(q,ne),R.length===1&&R.unshift(null),j&&typeof process<"u",j&&j<uT){let k=N>0?Y/N:0;N=O0(N,j,Y);let Z=[...R],le=[...q];L=Array.isArray(L)?[...L]:[L];let me=[...L],E=I==="reverse"||I==="mirror",Le=Z,tt=me;E&&(Le=[...Z].reverse(),I==="reverse"&&(tt=[...me].reverse().map(be=>typeof be=="function"?Cr(be):be)));for(let be=0;be<j;be++){let ge=E&&be%2===0,Ae=ge?Le:Z,Re=ge?tt:me,Be=(be+1)*(1+k);k>0&&(R.push(R[R.length-1]),q.push(Be),L.push("linear")),R.push(...Ae);for(let Te=0;Te<Ae.length;Te++)q.push(le[Te]+Be),L.push(Te===0?"linear":Uo(Re,Te-1))}k0(q,j,k)}let ee=J+N;B0(G,R,L,q,J,ee),A=Math.max(O+N,A),d=Math.max(ee,d)};if(Hr(x)){let P=V0(x,l);B(w,C,G0("default",P))}else{let P=lc(x,w,n,c),V=P.length;for(let G=0;G<V;G++){w=w,C=C;let W=P[G],D=V0(W,l);for(let R in w)B(w[R],fT(C,R),G0(R,D),G,V)}}f=h,h+=A,S=Math.max(S,h)}return S};m(r,0),s&&(s.duration=d,s.labels=u);let{type:p,...g}=e;return l.forEach((_,v)=>{for(let S in _){let y=_[S];y.sort(z0);let M=[],T=[],x=[];for(let C=0;C<y.length;C++){let{at:A,value:B,easing:P}=y[C];M.push(B),T.push(Er(0,d,A)),x.push(P||"easeOut")}T[0]!==0&&(T.unshift(0),M.unshift(M[0]),x.unshift(cT)),T[T.length-1]!==1&&(T.push(1),M.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let w=a.get(v);w.keyframes[S]=M,w.transition[S]={...g,duration:d,ease:x,times:T,mixer:y.mixer||e.mixer,...t}}}),a}function V0(r,e){return!e.has(r)&&e.set(r,{}),e.get(r)}function G0(r,e){return e[r]||(e[r]=[]),e[r]}function hT(r){return Array.isArray(r)?r:[r]}function fT(r,e){return r&&r[e]?{...r,...r[e]}:{...r}}var dT=r=>typeof r=="number",pT=r=>r.every(dT);function mT(r,e){return Hr(r)||typeof r=="number"||typeof r=="string"&&!ta(e)}function cc(r,e,t,n,i){let s=[];if(mT(r,e))s.push(ea(r,ta(e)&&e.default||e,t&&(t.default||t)));else{if(r==null)return s;let o=lc(r,e,n),a=o.length,l=i||{};for(let c=0;c<a;c++){let u=o[c],f=typeof t?.delay=="function"?{...t,delay:t.delay(c,a)}:t;u instanceof Element?s.push(...Gf(u,e,f,void 0,l)):s.push(...Ff(Of(u)??Hf,u,e,f,void 0,l))}i||l.animation?.start()}return s}function W0(r,e,t,n){let i=[],s=r.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let u=c[0],f=Ai(0);return f.on("change",u),c.length===1?[f,[0,1]]:c.length===2?[f,[0,1],c[1]]:[f,c[1],c[2]]}return c}),o=H0(s,e,t,{spring:jn},n),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:u},f)=>{i.push(...cc(f,c,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),i}var X0=0;function Gs({repeat:r=0,repeatDelay:e=0,repeatType:t="loop",delay:n=0},i,s,o){let a=i+e,l=o===void 0;if(l){let c=Math.max(0,s-n);o=a&&c>0?Math.min(r,Math.ceil(c/a-1e-9)-1):0,s=Math.min(c-o*a,i)}return t!=="loop"&&o%2&&(s=i-s),[o,l?s:n+o*a+s]}function gT(r,e){let t=[...r],n=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[n]={...t[n],at:e},t}var q0=(r,e)=>e===void 0?r:{name:r,at:e};function Y0(r){r.pause(),r.time=0,r.stop()}var na=class r{constructor(e=[],t={},n){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Dn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},Vr(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(i=>this.add(i)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new vs(n),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof r&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+X0++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+X0++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(n=>{n.item===e&&(n.at=t)}),this.invalidate()}remove(e){return e instanceof r&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),n=this.iterationDuration,i=this.time,[s]=Gs(this.options,n,i),o=Gs(this.options,n,t,s)[1],a=Math.abs(this.speed);return this.speed=o<i?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return Af(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(Y0(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,n=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(n=t.animations.length?t.time:0,Y0(t)),this.isRebuilding=!1);let{defaultTransition:i,onComplete:s,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...f}=this.options,h={};u?.reduceMotion!==void 0&&(h.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,f);let d=new Map,m={},p=Dn.current;Dn.current=this.motionScope;let g;try{g=W0(this.toSequence(d),{defaultTransition:i,...h},u,m)}finally{Dn.current=p}let _=m.labels,v=h.duration??m.duration,S=m.duration?v/m.duration:1;if(_.forEach((A,B)=>_.set(B,A*S)),this.markers=[],d.forEach((A,B)=>{A.time=_.get(B),_.delete(B),v=Math.max(v,A.time),this.markers.push(A)}),this.markers.sort((A,B)=>A.time-B.time),this.labels=_,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let A=this.clock=Ai(0);A.on("change",B=>A===this.clock&&this.onClock(B)),g.unshift(this.clockAnimation=ea(A,[0,v],{...h,duration:v,ease:"linear"}))}let y=this.group=new vs(g),{delay:M=0,repeat:T=0,repeatDelay:x=0}=this.options,[w,C]=Gs(this.options,e,n);n>M&&(n=Gs(this.options,v,Math.min(C,v),w)[1]),this.isDone&&n<M+(T+1)*(v+x)-x&&this.newFinished(),this.scrollTimeline?this.detachScroll=y.attachTimeline(this.scrollTimeline):(y.speed=this.playbackSpeed,this.isPaused&&y.pause(),n&&(y.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:n,marker:i})=>i?(e.set(i.name,i),q0(i.name,n)):t instanceof r?{sequence:t.toSequence(e),at:n}:typeof t=="string"?q0(t,n):n===void 0?t:Array.isArray(t)?gT(t,n):{...t,at:n})}resolve(e){return this.flush(),typeof e=="number"?e:Wf(e,this.labels)??this.time}currentRepeat(){return Gs(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:n,onRepeat:i,repeatType:s="loop"}=this.options;n?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(s==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(t,c))return;this.repeatIndex+=a,i?.(),t=s==="loop"?l?-1:1/0:c}this.cross(t,e)}cross(e,t){if(e===t)return;let n=t>e,i=o=>n?o>e&&o<=t:o<e&&o>=t,s=n?this.markers:[...this.markers].reverse();for(let o of s)if(i(o.time)&&(o.callback?.(n?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&i(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=Gs(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:n}=this.options,i=this.speed<0&&n||t,s=this.resolveFinished;i?.(),s()})}newFinished(){this.isDone=!1,this.finished=new Promise(n=>{this.resolveFinished=n});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&xi(e.animations,this)})}};function _T(r){return Array.isArray(r)&&r.some(e=>Array.isArray(e)||e?.sequence)}function Z0(r={}){let{scope:e,reduceMotion:t,skipAnimations:n}=r;function i(s,o,a){let l=Dn.current?.transition,c={};t!==void 0&&(c.reduceMotion=t),n!==void 0&&(c.skipAnimations=n);let u;if(_T(s)){let f={...c,...o,scope:e};l&&(f.defaultTransition={...l,...f.defaultTransition}),f.reduceMotion=o?.reduceMotion??f.defaultTransition?.reduceMotion??t,u=new na(s,f)}else{let{onComplete:f,...h}=a||{},d={...c,...l,...h},{onUpdate:m}=h,p=typeof s=="number"||typeof s=="string"&&(typeof o=="string"||Array.isArray(o))?[m||(()=>{}),Array.isArray(o)?o:[s,o],{...d,onUpdate:void 0}]:[s,o,d];u=new na([p],{...c,onComplete:f,scope:e},cc(s,o,d,e))}return u}return i}var uc=Object.assign(Z0(),{addEffect:Nf,removeEffect:nc});var _n=r=>document.querySelector(r),sa=document.documentElement,ir=matchMedia("(prefers-reduced-motion: reduce)"),hc=2*Math.PI,{sin:ii,cos:tr,PI:yB}=Math,dc=_n("#theme"),ra=_n("#menu"),pc=_n("nav");function $0(){let r=sa.classList.contains("dark");dc.setAttribute("aria-pressed",r),dc.querySelector("svg").innerHTML=r?'<circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/>':'<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>'}$0();function K0(){sa.classList.toggle("dark"),$0();try{localStorage.theme=sa.classList.contains("dark")?"dark":"light"}catch{}}dc.onclick=()=>{if(!document.startViewTransition||yn||ir.matches)return K0();let r=dc.getBoundingClientRect(),e=" at "+(r.left+r.width/2)+"px "+(r.top+r.height/2)+"px)";document.startViewTransition(K0).ready.then(()=>sa.animate({clipPath:["circle(0px"+e,"circle(150vmax"+e]},{duration:730,easing:"cubic-bezier(.22,.72,.16,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{})};ra.onclick=()=>{let r=pc.classList.toggle("open");ra.setAttribute("aria-expanded",r),ra.textContent=r?"\xD7":"\u2630"};pc.onclick=()=>{pc.classList.contains("open")&&ra.click()};document.onkeydown=r=>{r.key==="Escape"&&pc.classList.contains("open")&&ra.click()};function Q0(){_n("time").textContent=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kuala_Lumpur",hour:"2-digit",minute:"2-digit",second:"2-digit"})}Q0();setInterval(Q0,1e3);_n("#copy").onclick=async r=>{let e=r.currentTarget;try{await navigator.clipboard.writeText(_n(".mail a").textContent),e.textContent="Copied!"}catch{let t=document.createRange();t.selectNodeContents(_n(".mail a")),getSelection().removeAllRanges(),getSelection().addRange(t),e.textContent="Email selected"}setTimeout(()=>e.textContent="Copy email",2200)};var xn=_n("#model"),Qe=xn.getContext("2d"),ia=_n("#pause"),xT=["Torus","Knot","Wave"],Ci=0,yn=ir.matches,Ei=0,nr=null,mc=0,gc=0,fc={angle:0,burst:0},j0=0,Zf=0;function yT(){ia.innerText=yn?"\u25B6":"\u2161",ia.title=yn?"Play motion":"Pause motion",ia.setAttribute("aria-label",ia.title)}var vT=bm(ir,()=>yn),ST=Tm(ir,()=>yn);function Kf(r){yn=r,sa.classList.toggle("still",yn),yT(),vT(),ST()}Kf(yn);ia.onclick=()=>Kf(!yn);ir.onchange=()=>{Kf(ir.matches)};function e_(r){Ci=(Ci+r+3)%3,mc=gc=Ei=0,_n("#shape").textContent=xT[Ci],!ir.matches&&!yn&&uc(xn,{scale:[.77,1],opacity:[.5,1]},{type:"spring",stiffness:150,damping:16}),Hs()}_n("#prev").onclick=()=>e_(-1);_n("#next").onclick=()=>e_(1);xn.onpointerdown=r=>{nr=[r.clientX,r.clientY],xn.setPointerCapture(r.pointerId)};xn.onpointermove=r=>{nr&&(gc+=(r.clientX-nr[0])*.009,mc-=(r.clientY-nr[1])*.009,nr=[r.clientX,r.clientY],Hs())};xn.onlostpointercapture=()=>nr=null;xn.onkeydown=r=>{r.key.startsWith("Arrow")&&(r.preventDefault(),gc+=r.key==="ArrowLeft"?-.18:r.key==="ArrowRight"?.18:0,mc+=r.key==="ArrowUp"?.18:r.key==="ArrowDown"?-.18:0,Hs())};window.addEventListener("pointermove",r=>{!yn&&!nr&&(j0=(r.clientX/innerWidth-.5)*.25,Zf=(r.clientY/innerHeight-.5)*.25)});function Xf(r){if(Ci===1)return new Ie((ii(r)+2*ii(2*r))*.248,(tr(r)-2*tr(2*r))*.248,-.32*ii(3*r));let e=.626+.083*tr(3*r+Ei*.32);return Ci===2?new Ie(.68*tr(r),.38*ii(2*r),.42*ii(r)):new Ie(e*tr(r),e*ii(r),.294*ii(3*r+Ei*.32))}var qf=0,Yf=0,MT=new Ie(0,1,0);function Hs(){let r=xn.width,e=r*(Ci===0?.45:.485);Qe.setTransform(1,0,0,1,0,0),Qe.clearRect(0,0,r,r);let t=new or(mc+.46+.12*ii(Ei*.47)+Zf*.1+Yf,gc-.31+.24*ii(Ei*.54)+qf+fc.angle,-.55+.15*Ei,"YXZ"),n=[],i=[176,224,150][Ci];for(let s=0;s<i;s++){let o=s*hc/i,a=Xf(o).applyEuler(t),l=Xf(o+.001).sub(Xf(o-.001)).normalize().applyEuler(t),c=Ci===0?.263+.044*tr(3*o+Ei*.32+1.1):Ci===1?.165:.225+.06*tr(o*4+Ei);if(fc.burst>0){let u=fc.burst*(1+.27*ii(5*o));a.multiplyScalar(1+u*.38),a.y-=u*(.1+.19*tr(o*3)),l.applyAxisAngle(MT,u*1.2),c*=1-u*.38}n.push({p:a,normal:l,radius:c})}n.sort((s,o)=>s.p.z-o.p.z);for(let{p:s,normal:o,radius:a}of n){let l=a*e,c=r*.5+s.x*e,u=r*.48+s.y*e,f=Math.max(.012,Math.abs(o.z)),h=Math.atan2(o.y,o.x),d=Math.min(1,Math.max(0,.58+s.z*.76)),m=(-o.x*.46-o.y*.82)*Math.sign(o.z);Qe.setTransform(1,0,0,1,c,u);let p=Qe.createLinearGradient(-l*.55,-l*.84,l*.55,l*.84),g=(S,y,M,T=1)=>"rgb("+[S,y,M].map(x=>Math.round(x*T)).join(",")+")",_=.69+d*.52;p.addColorStop(0,g(255,155,78,_)),p.addColorStop(.16,g(255,125,41,_)),p.addColorStop(.46,g(255,76,5,_)),p.addColorStop(.74,g(210,37,2,_)),p.addColorStop(1,g(70,10,2,_)),Qe.beginPath(),Qe.ellipse(0,0,l*f,l,h,0,hc),Qe.fillStyle=p,Qe.fill();let v=(1-d)*.35+(.5-m*.46)*.21;Qe.fillStyle="rgba(80,6,0,"+v+")",Qe.fill(),Qe.strokeStyle="#651200",Qe.lineWidth=l*.047,Qe.stroke(),Qe.strokeStyle=p,Qe.lineWidth=l*.031,Qe.stroke(),Qe.translate(-.003*l,-.005*l),Qe.beginPath(),Qe.ellipse(0,0,l*f,l,h,0,hc),Qe.strokeStyle="rgba(255,194,97,"+(.16+d*.4)+")",Qe.lineWidth=l*.009,Qe.stroke()}}function t_(){xn.width=xn.height=Math.min(1450,Math.round(xn.clientWidth*Math.min(devicePixelRatio*1.5,2))),Hs()}new ResizeObserver(t_).observe(xn);var J0=0,n_=!0;new IntersectionObserver(([r])=>n_=r.isIntersecting).observe(xn);function i_(r){requestAnimationFrame(i_);let e=r-J0;e<32||(J0=r,n_&&!yn&&!nr&&(Ei+=Math.min(e,50)*62e-5,qf+=(j0-qf)*.06,Yf+=(Zf-Yf)*.06,Hs()))}t_();requestAnimationFrame(i_);function r_(r){let e=_n(r),t=e.getContext("2d");e.width=1300,e.height=1e3,t.translate(650,500);function n(i,s,o){t.beginPath(),i.forEach(([a,l])=>t.lineTo(a,l)),t.closePath(),t.fillStyle=s,t.fill(),o&&(t.strokeStyle=o,t.lineWidth=2,t.stroke())}if(r==="#network"){for(let i=-18;i<=18;i++)for(let s of[-1,1])t.strokeStyle="#36383a",t.beginPath(),t.moveTo(-810,i*64-s*405),t.lineTo(810,i*64+s*405),t.stroke();for(let i of[-2,-1,0,1,2])for(let s=-2;s<=2;s++){let o=(s-i)*124,a=(s+i)*62,l=25+170*Math.exp(-(s*s+i*i)*.62),c=s===0&&i===0;t.save(),t.translate(o,a),n([[-104,0],[0,52],[0,52-l],[-104,-l]],c?"#fe4f0b":"#72767c"),n([[104,0],[0,52],[0,52-l],[104,-l]],c?"#bf2c05":"#3c4148"),n([[104,-l],[0,52-l],[-104,-l],[0,-52-l]],c?"#ff9961":"#e6e8ed"),t.restore()}}else{t.rotate(-.25);for(let i=5;i>=0;i--){if(t.save(),t.translate(-325-i*16,-263+i*40),t.transform(1,0,-.23,.85,0,0),t.shadowColor="#7c1e0766",t.shadowBlur=35,t.fillStyle=i?"#19191b":"#faf9f5",t.fillRect(0,0,740,440),t.shadowBlur=0,t.strokeStyle="#999",t.strokeRect(0,0,740,440),!i){t.fillStyle="#19191b",t.font="bold 54px sans-serif",t.fillText("Cloud AI",44,102),t.font="21px monospace",t.fillText("Architecture review",47,148),t.fillRect(46,369,185,3);for(let s=0;s<22;s++)t.beginPath(),t.ellipse(476+s*6,251-s*4,79,149,-.44,0,hc),t.strokeStyle="#ff531e",t.lineWidth=4,t.stroke()}t.restore()}}}r_("#network");r_("#pages");He.registerPlugin(de);He.matchMedia().add("(prefers-reduced-motion: no-preference)",()=>{He.timeline({defaults:{ease:"power3.out"}}).from("header",{opacity:0,y:-8,duration:.48}).from(".intro > *",{y:24,opacity:0,duration:.78,stagger:.08},.04).from(".base",{opacity:0,y:12,duration:.55},.4),He.from(".art",{scale:.8,opacity:0,duration:1,ease:"power3.out"});let e={trigger:"#home",start:"top top",end:"bottom top",scrub:.6};He.to(fc,{angle:1.65,burst:1,ease:"power1.in",scrollTrigger:e,onUpdate:()=>{yn||Hs()}}),He.to(".art",{yPercent:15,ease:"none",scrollTrigger:e}),He.to(".intro",{yPercent:-9,ease:"none",scrollTrigger:e}),He.fromTo("#playground .lab-head",{y:36},{y:0,ease:"none",scrollTrigger:{trigger:"#playground",start:"top bottom",end:"top 25%",scrub:.45}}),He.fromTo(".bio p",{backgroundSize:"0% 100%"},{backgroundSize:"100% 100%",ease:"none",scrollTrigger:{trigger:".bio",start:"top 87%",end:"top 35%",scrub:.45}}),He.utils.toArray(".visual canvas").forEach(t=>He.fromTo(t,{yPercent:-8},{yPercent:8,ease:"none",scrollTrigger:{trigger:t.parentNode,start:"top bottom",end:"bottom top",scrub:!0}})),He.utils.toArray("h2,article,details,.bio").forEach(t=>He.from(t,{y:36,opacity:0,duration:.65,scrollTrigger:{trigger:t,start:"top 99%",once:!0}}))});document.querySelectorAll("details").forEach(r=>r.ontoggle=()=>{r.open&&!ir.matches&&uc(r.querySelector("p"),{opacity:[0,1],y:[-6,0]},{duration:.35}),de.refresh()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
