var VQ=(J)=>{try{return document.createElement("canvas").getContext(J)!==null}catch{return!1}};function LQ(J){if(VQ("webgl2"))return`This picture could not be drawn here (${J instanceof Error?J.message:"the reason was not given"}).`;if(VQ("webgl"))return"This picture needs WebGL 2, and this browser offers only the older WebGL 1. A browser brought up to date, on a phone from about 2018 on, will show it.";return"This picture needs WebGL, which this browser has switched off. Three things commonly do that: a browser inside another app (open the page in Chrome or Safari itself), hardware acceleration turned off in the browser’s settings, and Lockdown Mode on an iPhone."}var Z$="186",E6={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},R6={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},W$=0,n2=1,Y$=2;var Y5=1,H$=2,O8=3,z8=0,Z7=1,S1=2,g7=0,H5=1,i2=2,o2=3,a2=4,U$=5;var B8=100,X$=101,G$=102,q$=103,F$=104,N$=200,D$=201,E$=202,R$=203,M$=204,V$=205,L$=206,O$=207,z$=208,B$=209,C$=210,P$=211,I$=212,A$=213,_$=214,T$=0,k$=1,S$=2,r2=3,j$=4,w$=5,y$=6,f$=7,v$=0,b$=1,x$=2,I7=0,t2=1,e2=2,J4=3,U5=4,Q4=5,$4=6,K4=7;var C8=301,j6=302,P9=303,I9=304,X5=306,A9=1000,P8=1001,h$=1002,M6=1003,g$=1004;var G5=1005;var W7=1006,_9=1007;var w6=1008;var A7=1009,p$=1010,m$=1011,q5=1012,Z4=1013,V6=1014,$6=1015,p7=1016,W4=1017,Y4=1018,I8=1020,l$=35902,u$=35899,d$=1021,c$=1022,m7=1023,y6=1026,f6=1027,s$=1028,H4=1029,v6=1030,U4=1031;var X4=1033,T9=33776,k9=33777,S9=33778,j9=33779,G4=35840,q4=35841,F4=35842,N4=35843,D4=36196,E4=37492,R4=37496,M4=37488,V4=37489,w9=37490,L4=37491,O4=37808,z4=37809,B4=37810,C4=37811,P4=37812,I4=37813,A4=37814,_4=37815,T4=37816,k4=37817,S4=37818,j4=37819,w4=37820,y4=37821,f4=36492,v4=36494,b4=36495,x4=36283,h4=36284,y9=36285,g4=36286;var p4=0,n$=1,b6="",K6="srgb",m4="srgb-linear",l4="linear",_1="srgb";var i$=512,o$=513,a$=514,f9=515,r$=516,t$=517,v9=518,e$=519;var u4="300 es",d4=2000;function FZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function NZ(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function J5(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function J3(){let J=J5("canvas");return J.style.display="block",J}var OQ={},M8=null;function Q5(...J){let Q="THREE."+J.shift();if(M8)M8("log",Q,...J);else console.log(Q,...J)}function Q3(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function s0(...J){J=Q3(J);let Q="THREE."+J.shift();if(M8)M8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function i0(...J){J=Q3(J);let Q="THREE."+J.shift();if(M8)M8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function T6(...J){let Q=J.join(" ");if(Q in OQ)return;OQ[Q]=!0,s0(...J)}function $3(J,Q,$){return new Promise(function(K,Z){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:K()}}setTimeout(W,$)})}var K3={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};class l7{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,W=K.length;Z<W;Z++)K[Z].call(this,J);J.target=null}}}var a1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zQ=1234567,a8=Math.PI/180,V8=180/Math.PI;function h7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(a1[J&255]+a1[J>>8&255]+a1[J>>16&255]+a1[J>>24&255]+"-"+a1[Q&255]+a1[Q>>8&255]+"-"+a1[Q>>16&15|64]+a1[Q>>24&255]+"-"+a1[$&63|128]+a1[$>>8&255]+"-"+a1[$>>16&255]+a1[$>>24&255]+a1[K&255]+a1[K>>8&255]+a1[K>>16&255]+a1[K>>24&255]).toLowerCase()}function J1(J,Q,$){return Math.max(Q,Math.min($,J))}function c4(J,Q){return(J%Q+Q)%Q}function DZ(J,Q,$,K,Z){return K+(J-Q)*(Z-K)/($-Q)}function EZ(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function r8(J,Q,$){return(1-$)*J+$*Q}function RZ(J,Q,$,K){return r8(J,Q,1-Math.exp(-$*K))}function MZ(J,Q=1){return Q-Math.abs(c4(J,Q*2)-Q)}function VZ(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function LZ(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function OZ(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function zZ(J,Q){return J+Math.random()*(Q-J)}function BZ(J){return J*(0.5-Math.random())}function CZ(J){if(J!==void 0)zQ=J;let Q=zQ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function PZ(J){return J*a8}function IZ(J){return J*V8}function AZ(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function _Z(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function TZ(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function kZ(J,Q,$,K,Z){let{cos:W,sin:Y}=Math,H=W($/2),U=Y($/2),G=W((Q+K)/2),X=Y((Q+K)/2),N=W((Q-K)/2),q=Y((Q-K)/2),E=W((K-Q)/2),L=Y((K-Q)/2);switch(Z){case"XYX":J.set(H*X,U*N,U*q,H*G);break;case"YZY":J.set(U*q,H*X,U*N,H*G);break;case"ZXZ":J.set(U*N,U*q,H*X,H*G);break;case"XZX":J.set(H*X,U*L,U*E,H*G);break;case"YXY":J.set(U*E,H*X,U*L,H*G);break;case"ZYZ":J.set(U*L,U*E,H*X,H*G);break;default:s0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function P7(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:case Uint8ClampedArray:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("THREE.MathUtils: Invalid component type.")}}function L1(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("THREE.MathUtils: Invalid component type.")}}var s4={DEG2RAD:a8,RAD2DEG:V8,generateUUID:h7,clamp:J1,euclideanModulo:c4,mapLinear:DZ,inverseLerp:EZ,lerp:r8,damp:RZ,pingpong:MZ,smoothstep:VZ,smootherstep:LZ,randInt:OZ,randFloat:zZ,randFloatSpread:BZ,seededRandom:CZ,degToRad:PZ,radToDeg:IZ,isPowerOfTwo:AZ,ceilPowerOfTwo:_Z,floorPowerOfTwo:TZ,setQuaternionFromProperEuler:kZ,normalize:L1,denormalize:P7};class R0{static{R0.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=J1(this.x,J.x,Q.x),this.y=J1(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=J1(this.x,J,Q),this.y=J1(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J1($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(J1($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,W=this.y-J.y;return this.x=Z*$-W*K+J.x,this.y=Z*K+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Y7{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,W,Y){let H=$[K+0],U=$[K+1],G=$[K+2],X=$[K+3],N=Z[W+0],q=Z[W+1],E=Z[W+2],L=Z[W+3];if(X!==L||H!==N||U!==q||G!==E){let B=H*N+U*q+G*E+X*L;if(B<0)N=-N,q=-q,E=-E,L=-L,B=-B;let D=1-Y;if(B<0.9995){let F=Math.acos(B),A=Math.sin(F);D=Math.sin(D*F)/A,Y=Math.sin(Y*F)/A,H=H*D+N*Y,U=U*D+q*Y,G=G*D+E*Y,X=X*D+L*Y}else{H=H*D+N*Y,U=U*D+q*Y,G=G*D+E*Y,X=X*D+L*Y;let F=1/Math.sqrt(H*H+U*U+G*G+X*X);H*=F,U*=F,G*=F,X*=F}}J[Q]=H,J[Q+1]=U,J[Q+2]=G,J[Q+3]=X}static multiplyQuaternionsFlat(J,Q,$,K,Z,W){let Y=$[K],H=$[K+1],U=$[K+2],G=$[K+3],X=Z[W],N=Z[W+1],q=Z[W+2],E=Z[W+3];return J[Q]=Y*E+G*X+H*q-U*N,J[Q+1]=H*E+G*N+U*X-Y*q,J[Q+2]=U*E+G*q+Y*N-H*X,J[Q+3]=G*E-Y*X-H*N-U*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:W}=J,Y=Math.cos,H=Math.sin,U=Y($/2),G=Y(K/2),X=Y(Z/2),N=H($/2),q=H(K/2),E=H(Z/2);switch(W){case"XYZ":this._x=N*G*X+U*q*E,this._y=U*q*X-N*G*E,this._z=U*G*E+N*q*X,this._w=U*G*X-N*q*E;break;case"YXZ":this._x=N*G*X+U*q*E,this._y=U*q*X-N*G*E,this._z=U*G*E-N*q*X,this._w=U*G*X+N*q*E;break;case"ZXY":this._x=N*G*X-U*q*E,this._y=U*q*X+N*G*E,this._z=U*G*E+N*q*X,this._w=U*G*X-N*q*E;break;case"ZYX":this._x=N*G*X-U*q*E,this._y=U*q*X+N*G*E,this._z=U*G*E-N*q*X,this._w=U*G*X+N*q*E;break;case"YZX":this._x=N*G*X+U*q*E,this._y=U*q*X+N*G*E,this._z=U*G*E-N*q*X,this._w=U*G*X-N*q*E;break;case"XZY":this._x=N*G*X-U*q*E,this._y=U*q*X-N*G*E,this._z=U*G*E+N*q*X,this._w=U*G*X+N*q*E;break;default:s0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],W=Q[1],Y=Q[5],H=Q[9],U=Q[2],G=Q[6],X=Q[10],N=$+Y+X;if(N>0){let q=0.5/Math.sqrt(N+1);this._w=0.25/q,this._x=(G-H)*q,this._y=(Z-U)*q,this._z=(W-K)*q}else if($>Y&&$>X){let q=2*Math.sqrt(1+$-Y-X);this._w=(G-H)/q,this._x=0.25*q,this._y=(K+W)/q,this._z=(Z+U)/q}else if(Y>X){let q=2*Math.sqrt(1+Y-$-X);this._w=(Z-U)/q,this._x=(K+W)/q,this._y=0.25*q,this._z=(H+G)/q}else{let q=2*Math.sqrt(1+X-$-Y);this._w=(W-K)/q,this._x=(Z+U)/q,this._y=(H+G)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(J1(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,Y=Q._x,H=Q._y,U=Q._z,G=Q._w;return this._x=$*G+W*Y+K*U-Z*H,this._y=K*G+W*H+Z*Y-$*U,this._z=Z*G+W*U+$*H-K*Y,this._w=W*G-$*Y-K*H-Z*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:W}=J,Y=this.dot(J);if(Y<0)$=-$,K=-K,Z=-Z,W=-W,Y=-Y;let H=1-Q;if(Y<0.9995){let U=Math.acos(Y),G=Math.sin(U);H=Math.sin(H*U)/G,Q=Math.sin(Q*U)/G,this._x=this._x*H+$*Q,this._y=this._y*H+K*Q,this._z=this._z*H+Z*Q,this._w=this._w*H+W*Q,this._onChangeCallback()}else this._x=this._x*H+$*Q,this._y=this._y*H+K*Q,this._z=this._z*H+Z*Q,this._w=this._w*H+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class f{static{f.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(BQ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(BQ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,W=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*W,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*W,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,W=J.y,Y=J.z,H=J.w,U=2*(W*K-Y*$),G=2*(Y*Q-Z*K),X=2*(Z*$-W*Q);return this.x=Q+H*U+W*X-Y*G,this.y=$+H*G+Y*U-Z*X,this.z=K+H*X+Z*G-W*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=J1(this.x,J.x,Q.x),this.y=J1(this.y,J.y,Q.y),this.z=J1(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=J1(this.x,J,Q),this.y=J1(this.y,J,Q),this.z=J1(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J1($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,W=Q.x,Y=Q.y,H=Q.z;return this.x=K*H-Z*Y,this.y=Z*W-$*H,this.z=$*Y-K*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return M2.copy(this).projectOnVector(J),this.sub(M2)}reflect(J){return this.sub(M2.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(J1($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var M2=new f,BQ=new Y7;class r0{static{r0.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,W,Y,H,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,Y,H,U)}set(J,Q,$,K,Z,W,Y,H,U){let G=this.elements;return G[0]=J,G[1]=K,G[2]=Y,G[3]=Q,G[4]=Z,G[5]=H,G[6]=$,G[7]=W,G[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],Y=$[3],H=$[6],U=$[1],G=$[4],X=$[7],N=$[2],q=$[5],E=$[8],L=K[0],B=K[3],D=K[6],F=K[1],A=K[4],T=K[7],z=K[2],_=K[5],S=K[8];return Z[0]=W*L+Y*F+H*z,Z[3]=W*B+Y*A+H*_,Z[6]=W*D+Y*T+H*S,Z[1]=U*L+G*F+X*z,Z[4]=U*B+G*A+X*_,Z[7]=U*D+G*T+X*S,Z[2]=N*L+q*F+E*z,Z[5]=N*B+q*A+E*_,Z[8]=N*D+q*T+E*S,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],G=J[8];return Q*W*G-Q*Y*U-$*Z*G+$*Y*H+K*Z*U-K*W*H}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],G=J[8],X=G*W-Y*U,N=Y*H-G*Z,q=U*Z-W*H,E=Q*X+$*N+K*q;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/E;return J[0]=X*L,J[1]=(K*U-G*$)*L,J[2]=(Y*$-K*W)*L,J[3]=N*L,J[4]=(G*Q-K*H)*L,J[5]=(K*Z-Y*Q)*L,J[6]=q*L,J[7]=($*H-U*Q)*L,J[8]=(W*Q-$*Z)*L,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,W,Y){let H=Math.cos(Z),U=Math.sin(Z);return this.set($*H,$*U,-$*(H*W+U*Y)+W+J,-K*U,K*H,-K*(-U*W+H*Y)+Y+Q,0,0,1),this}scale(J,Q){return T6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(V2.makeScale(J,Q)),this}rotate(J){return T6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(V2.makeRotation(-J)),this}translate(J,Q){return T6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(V2.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var V2=new r0,CQ=new r0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),PQ=new r0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function SZ(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,W,Y){if(this.enabled===!1||W===Y||!W||!Y)return Z;if(this.spaces[W].transfer==="srgb")Z.r=J6(Z.r),Z.g=J6(Z.g),Z.b=J6(Z.b);if(this.spaces[W].primaries!==this.spaces[Y].primaries)Z.applyMatrix3(this.spaces[W].toXYZ),Z.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")Z.r=R8(Z.r),Z.g=R8(Z.g),Z.b=R8(Z.b);return Z},workingToColorSpace:function(Z,W){return this.convert(Z,this.workingColorSpace,W)},colorSpaceToWorking:function(Z,W){return this.convert(Z,W,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,W=this.workingColorSpace){return Z.fromArray(this.spaces[W].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,W,Y){return Z.copy(this.spaces[W].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(Z,W){return T6("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(Z,W)},toWorkingColorSpace:function(Z,W){return T6("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(Z,W)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:CQ,fromXYZ:PQ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:CQ,fromXYZ:PQ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var Y1=SZ();function J6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function R8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var t6;class n4{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(t6===void 0)t6=J5("canvas");t6.width=J.width,t6.height=J.height;let K=t6.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=t6}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=J5("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let W=0;W<Z.length;W++)Z[W]=J6(Z[W]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(J6(Q[$]/255)*255);else Q[$]=J6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return s0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var jZ=0;class F5{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jZ++}),this.uuid=h7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let W=0,Y=K.length;W<Y;W++)if(K[W].isDataTexture)Z.push(L2(K[W].image));else Z.push(L2(K[W]))}else Z=L2(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function L2(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return n4.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return s0("Texture: Unable to serialize Texture."),{}}var wZ=0,O2=new f;class n1 extends l7{constructor(J=n1.DEFAULT_IMAGE,Q=n1.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,W=1008,Y=1023,H=1009,U=n1.DEFAULT_ANISOTROPY,G=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:wZ++}),this.uuid=h7(),this.name="",this.source=new F5(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=W,this.anisotropy=U,this.format=Y,this.internalFormat=null,this.type=H,this.offset=new R0(0,0),this.repeat=new R0(1,1),this.center=new R0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new r0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=G,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(O2).x}get height(){return this.source.getSize(O2).y}get depth(){return this.source.getSize(O2).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){s0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){s0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}n1.DEFAULT_IMAGE=null;n1.DEFAULT_MAPPING=300;n1.DEFAULT_ANISOTROPY=1;class y1{static{y1.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*K+W[12]*Z,this.y=W[1]*Q+W[5]*$+W[9]*K+W[13]*Z,this.z=W[2]*Q+W[6]*$+W[10]*K+W[14]*Z,this.w=W[3]*Q+W[7]*$+W[11]*K+W[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,W=0.01,Y=0.1,H=J.elements,U=H[0],G=H[4],X=H[8],N=H[1],q=H[5],E=H[9],L=H[2],B=H[6],D=H[10];if(Math.abs(G-N)<0.01&&Math.abs(X-L)<0.01&&Math.abs(E-B)<0.01){if(Math.abs(G+N)<0.1&&Math.abs(X+L)<0.1&&Math.abs(E+B)<0.1&&Math.abs(U+q+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let A=(U+1)/2,T=(q+1)/2,z=(D+1)/2,_=(G+N)/4,S=(X+L)/4,k=(E+B)/4;if(A>T&&A>z)if(A<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(A),K=_/$,Z=S/$;else if(T>z)if(T<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(T),$=_/K,Z=k/K;else if(z<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(z),$=S/Z,K=k/Z;return this.set($,K,Z,Q),this}let F=Math.sqrt((B-E)*(B-E)+(X-L)*(X-L)+(N-G)*(N-G));if(Math.abs(F)<0.001)F=1;return this.x=(B-E)/F,this.y=(X-L)/F,this.z=(N-G)/F,this.w=Math.acos((U+q+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=J1(this.x,J.x,Q.x),this.y=J1(this.y,J.y,Q.y),this.z=J1(this.z,J.z,Q.z),this.w=J1(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=J1(this.x,J,Q),this.y=J1(this.y,J,Q),this.z=J1(this.z,J,Q),this.w=J1(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(J1($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i4 extends l7{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new y1(0,0,J,Q),this.scissorTest=!1,this.viewport=new y1(0,0,J,Q),this.textures=[];let K={width:J,height:Q,depth:$.depth},Z=new n1(K),W=$.count;for(let Y=0;Y<W;Y++)this.textures[Y]=Z.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new F5(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $7 extends i4{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class b9 extends n1{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class o4 extends n1{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class X1{static{X1.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,W,Y,H,U,G,X,N,q,E,L,B){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,W,Y,H,U,G,X,N,q,E,L,B)}set(J,Q,$,K,Z,W,Y,H,U,G,X,N,q,E,L,B){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=K,D[1]=Z,D[5]=W,D[9]=Y,D[13]=H,D[2]=U,D[6]=G,D[10]=X,D[14]=N,D[3]=q,D[7]=E,D[11]=L,D[15]=B,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new X1().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/e6.setFromMatrixColumn(J,0).length(),Z=1/e6.setFromMatrixColumn(J,1).length(),W=1/e6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,W=Math.cos($),Y=Math.sin($),H=Math.cos(K),U=Math.sin(K),G=Math.cos(Z),X=Math.sin(Z);if(J.order==="XYZ"){let N=W*G,q=W*X,E=Y*G,L=Y*X;Q[0]=H*G,Q[4]=-H*X,Q[8]=U,Q[1]=q+E*U,Q[5]=N-L*U,Q[9]=-Y*H,Q[2]=L-N*U,Q[6]=E+q*U,Q[10]=W*H}else if(J.order==="YXZ"){let N=H*G,q=H*X,E=U*G,L=U*X;Q[0]=N+L*Y,Q[4]=E*Y-q,Q[8]=W*U,Q[1]=W*X,Q[5]=W*G,Q[9]=-Y,Q[2]=q*Y-E,Q[6]=L+N*Y,Q[10]=W*H}else if(J.order==="ZXY"){let N=H*G,q=H*X,E=U*G,L=U*X;Q[0]=N-L*Y,Q[4]=-W*X,Q[8]=E+q*Y,Q[1]=q+E*Y,Q[5]=W*G,Q[9]=L-N*Y,Q[2]=-W*U,Q[6]=Y,Q[10]=W*H}else if(J.order==="ZYX"){let N=W*G,q=W*X,E=Y*G,L=Y*X;Q[0]=H*G,Q[4]=E*U-q,Q[8]=N*U+L,Q[1]=H*X,Q[5]=L*U+N,Q[9]=q*U-E,Q[2]=-U,Q[6]=Y*H,Q[10]=W*H}else if(J.order==="YZX"){let N=W*H,q=W*U,E=Y*H,L=Y*U;Q[0]=H*G,Q[4]=L-N*X,Q[8]=E*X+q,Q[1]=X,Q[5]=W*G,Q[9]=-Y*G,Q[2]=-U*G,Q[6]=q*X+E,Q[10]=N-L*X}else if(J.order==="XZY"){let N=W*H,q=W*U,E=Y*H,L=Y*U;Q[0]=H*G,Q[4]=-X,Q[8]=U*G,Q[1]=N*X+L,Q[5]=W*G,Q[9]=q*X-E,Q[2]=E*X-q,Q[6]=Y*G,Q[10]=L*X+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(yZ,J,fZ)}lookAt(J,Q,$){let K=this.elements;if(U7.subVectors(J,Q),U7.lengthSq()===0)U7.z=1;if(U7.normalize(),G6.crossVectors($,U7),G6.lengthSq()===0){if(Math.abs($.z)===1)U7.x+=0.0001;else U7.z+=0.0001;U7.normalize(),G6.crossVectors($,U7)}return G6.normalize(),s5.crossVectors(U7,G6),K[0]=G6.x,K[4]=s5.x,K[8]=U7.x,K[1]=G6.y,K[5]=s5.y,K[9]=U7.y,K[2]=G6.z,K[6]=s5.z,K[10]=U7.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,W=$[0],Y=$[4],H=$[8],U=$[12],G=$[1],X=$[5],N=$[9],q=$[13],E=$[2],L=$[6],B=$[10],D=$[14],F=$[3],A=$[7],T=$[11],z=$[15],_=K[0],S=K[4],k=K[8],O=K[12],C=K[1],i=K[5],x=K[9],l=K[13],U0=K[2],m=K[6],Q0=K[10],X0=K[14],J0=K[3],L0=K[7],W0=K[11],r=K[15];return Z[0]=W*_+Y*C+H*U0+U*J0,Z[4]=W*S+Y*i+H*m+U*L0,Z[8]=W*k+Y*x+H*Q0+U*W0,Z[12]=W*O+Y*l+H*X0+U*r,Z[1]=G*_+X*C+N*U0+q*J0,Z[5]=G*S+X*i+N*m+q*L0,Z[9]=G*k+X*x+N*Q0+q*W0,Z[13]=G*O+X*l+N*X0+q*r,Z[2]=E*_+L*C+B*U0+D*J0,Z[6]=E*S+L*i+B*m+D*L0,Z[10]=E*k+L*x+B*Q0+D*W0,Z[14]=E*O+L*l+B*X0+D*r,Z[3]=F*_+A*C+T*U0+z*J0,Z[7]=F*S+A*i+T*m+z*L0,Z[11]=F*k+A*x+T*Q0+z*W0,Z[15]=F*O+A*l+T*X0+z*r,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],W=J[1],Y=J[5],H=J[9],U=J[13],G=J[2],X=J[6],N=J[10],q=J[14],E=J[3],L=J[7],B=J[11],D=J[15],F=H*q-U*N,A=Y*q-U*X,T=Y*N-H*X,z=W*q-U*G,_=W*N-H*G,S=W*X-Y*G;return Q*(L*F-B*A+D*T)-$*(E*F-B*z+D*_)+K*(E*A-L*z+D*S)-Z*(E*T-L*_+B*S)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],W=J[5],Y=J[9],H=J[2],U=J[6],G=J[10];return Q*(W*G-Y*U)-$*(Z*G-Y*H)+K*(Z*U-W*H)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],W=J[4],Y=J[5],H=J[6],U=J[7],G=J[8],X=J[9],N=J[10],q=J[11],E=J[12],L=J[13],B=J[14],D=J[15],F=Q*Y-$*W,A=Q*H-K*W,T=Q*U-Z*W,z=$*H-K*Y,_=$*U-Z*Y,S=K*U-Z*H,k=G*L-X*E,O=G*B-N*E,C=G*D-q*E,i=X*B-N*L,x=X*D-q*L,l=N*D-q*B,U0=F*l-A*x+T*i+z*C-_*O+S*k;if(U0===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let m=1/U0;return J[0]=(Y*l-H*x+U*i)*m,J[1]=(K*x-$*l-Z*i)*m,J[2]=(L*S-B*_+D*z)*m,J[3]=(N*_-X*S-q*z)*m,J[4]=(H*C-W*l-U*O)*m,J[5]=(Q*l-K*C+Z*O)*m,J[6]=(B*T-E*S-D*A)*m,J[7]=(G*S-N*T+q*A)*m,J[8]=(W*x-Y*C+U*k)*m,J[9]=($*C-Q*x-Z*k)*m,J[10]=(E*_-L*T+D*F)*m,J[11]=(X*T-G*_-q*F)*m,J[12]=(Y*O-W*i-H*k)*m,J[13]=(Q*i-$*O+K*k)*m,J[14]=(L*A-E*z-B*F)*m,J[15]=(G*z-X*A+N*F)*m,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,W=J.x,Y=J.y,H=J.z,U=Z*W,G=Z*Y;return this.set(U*W+$,U*Y-K*H,U*H+K*Y,0,U*Y+K*H,G*Y+$,G*H-K*W,0,U*H-K*Y,G*H+K*W,Z*H*H+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,W){return this.set(1,$,Z,0,J,1,W,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,W=Q._y,Y=Q._z,H=Q._w,U=Z+Z,G=W+W,X=Y+Y,N=Z*U,q=Z*G,E=Z*X,L=W*G,B=W*X,D=Y*X,F=H*U,A=H*G,T=H*X,z=$.x,_=$.y,S=$.z;return K[0]=(1-(L+D))*z,K[1]=(q+T)*z,K[2]=(E-A)*z,K[3]=0,K[4]=(q-T)*_,K[5]=(1-(N+D))*_,K[6]=(B+F)*_,K[7]=0,K[8]=(E+A)*S,K[9]=(B-F)*S,K[10]=(1-(N+L))*S,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let W=e6.set(K[0],K[1],K[2]).length(),Y=e6.set(K[4],K[5],K[6]).length(),H=e6.set(K[8],K[9],K[10]).length();if(Z<0)W=-W;z7.copy(this);let U=1/W,G=1/Y,X=1/H;return z7.elements[0]*=U,z7.elements[1]*=U,z7.elements[2]*=U,z7.elements[4]*=G,z7.elements[5]*=G,z7.elements[6]*=G,z7.elements[8]*=X,z7.elements[9]*=X,z7.elements[10]*=X,Q.setFromRotationMatrix(z7),$.x=W,$.y=Y,$.z=H,this}makePerspective(J,Q,$,K,Z,W,Y=2000,H=!1){let U=this.elements,G=2*Z/(Q-J),X=2*Z/($-K),N=(Q+J)/(Q-J),q=($+K)/($-K),E,L;if(H)E=Z/(W-Z),L=W*Z/(W-Z);else if(Y===2000)E=-(W+Z)/(W-Z),L=-2*W*Z/(W-Z);else if(Y===2001)E=-W/(W-Z),L=-W*Z/(W-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return U[0]=G,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=X,U[9]=q,U[13]=0,U[2]=0,U[6]=0,U[10]=E,U[14]=L,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,$,K,Z,W,Y=2000,H=!1){let U=this.elements,G=2/(Q-J),X=2/($-K),N=-(Q+J)/(Q-J),q=-($+K)/($-K),E,L;if(H)E=1/(W-Z),L=W/(W-Z);else if(Y===2000)E=-2/(W-Z),L=-(W+Z)/(W-Z);else if(Y===2001)E=-1/(W-Z),L=-Z/(W-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return U[0]=G,U[4]=0,U[8]=0,U[12]=N,U[1]=0,U[5]=X,U[9]=0,U[13]=q,U[2]=0,U[6]=0,U[10]=E,U[14]=L,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var e6=new f,z7=new X1,yZ=new f(0,0,0),fZ=new f(1,1,1),G6=new f,s5=new f,U7=new f,IQ=new X1,AQ=new Y7;class Q6{constructor(J=0,Q=0,$=0,K=Q6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],W=K[4],Y=K[8],H=K[1],U=K[5],G=K[9],X=K[2],N=K[6],q=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(J1(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-G,q),this._z=Math.atan2(-W,Z);else this._x=Math.atan2(N,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-J1(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(Y,q),this._z=Math.atan2(H,U);else this._y=Math.atan2(-X,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(J1(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-X,q),this._z=Math.atan2(-W,U);else this._y=0,this._z=Math.atan2(H,Z);break;case"ZYX":if(this._y=Math.asin(-J1(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(N,q),this._z=Math.atan2(H,Z);else this._x=0,this._z=Math.atan2(-W,U);break;case"YZX":if(this._z=Math.asin(J1(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-G,U),this._y=Math.atan2(-X,Z);else this._x=0,this._y=Math.atan2(Y,q);break;case"XZY":if(this._z=Math.asin(-J1(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(N,U),this._y=Math.atan2(Y,Z);else this._x=Math.atan2(-G,q),this._y=0;break;default:s0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return IQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(IQ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return AQ.setFromEuler(this),this.setFromQuaternion(AQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Q6.DEFAULT_ORDER="XYZ";class x9{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var vZ=0,_Q=new f,J8=new Y7,o7=new X1,n5=new f,g8=new f,bZ=new f,xZ=new Y7,TQ=new f(1,0,0),kQ=new f(0,1,0),SQ=new f(0,0,1),jQ={type:"added"},hZ={type:"removed"},Q8={type:"childadded",child:null},z2={type:"childremoved",child:null};class E1 extends l7{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:vZ++}),this.uuid=h7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=E1.DEFAULT_UP.clone();let J=new f,Q=new Q6,$=new Y7,K=new f(1,1,1);function Z(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new X1},normalMatrix:{value:new r0}}),this.matrix=new X1,this.matrixWorld=new X1,this.matrixAutoUpdate=E1.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=E1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new x9,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return J8.setFromAxisAngle(J,Q),this.quaternion.multiply(J8),this}rotateOnWorldAxis(J,Q){return J8.setFromAxisAngle(J,Q),this.quaternion.premultiply(J8),this}rotateX(J){return this.rotateOnAxis(TQ,J)}rotateY(J){return this.rotateOnAxis(kQ,J)}rotateZ(J){return this.rotateOnAxis(SQ,J)}translateOnAxis(J,Q){return _Q.copy(J).applyQuaternion(this.quaternion),this.position.add(_Q.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(TQ,J)}translateY(J){return this.translateOnAxis(kQ,J)}translateZ(J){return this.translateOnAxis(SQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(o7.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)n5.copy(J);else n5.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),g8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)o7.lookAt(g8,n5,this.up);else o7.lookAt(n5,g8,this.up);if(this.quaternion.setFromRotationMatrix(o7),K)o7.extractRotation(K.matrixWorld),J8.setFromRotationMatrix(o7),this.quaternion.premultiply(J8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return i0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(jQ),Q8.child=J,this.dispatchEvent(Q8),Q8.child=null;else i0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(hZ),z2.child=J,this.dispatchEvent(z2),z2.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),o7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),o7.multiply(J.parent.matrixWorld);return J.applyMatrix4(o7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(jQ),Q8.child=J,this.dispatchEvent(Q8),Q8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,W=K.length;Z<W;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g8,J,bZ),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g8,xZ,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let W=0,Y=Z.length;W<Y;W++)Z[W].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(Y,H){if(Y[H.uuid]===void 0)Y[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let H=Y.shapes;if(Array.isArray(H))for(let U=0,G=H.length;U<G;U++){let X=H[U];Z(J.shapes,X)}else Z(J.shapes,H)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let H=0,U=this.material.length;H<U;H++)Y.push(Z(J.materials,this.material[H]));K.material=Y}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let Y=0;Y<this.children.length;Y++)K.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let Y=0;Y<this.animations.length;Y++){let H=this.animations[Y];K.animations.push(Z(J.animations,H))}}if(Q){let Y=W(J.geometries),H=W(J.materials),U=W(J.textures),G=W(J.images),X=W(J.shapes),N=W(J.skeletons),q=W(J.animations),E=W(J.nodes);if(Y.length>0)$.geometries=Y;if(H.length>0)$.materials=H;if(U.length>0)$.textures=U;if(G.length>0)$.images=G;if(X.length>0)$.shapes=X;if(N.length>0)$.skeletons=N;if(q.length>0)$.animations=q;if(E.length>0)$.nodes=E}return $.object=K,$;function W(Y){let H=[];for(let U in Y){let G=Y[U];delete G.metadata,H.push(G)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}E1.DEFAULT_UP=new f(0,1,0);E1.DEFAULT_MATRIX_AUTO_UPDATE=!0;E1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class F1 extends E1{constructor(){super();this.isGroup=!0,this.type="Group"}}var gZ={type:"move"};class N5{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new F1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new F1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new f,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new f;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new F1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new f,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new f,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,W=null,Y=this._targetRay,H=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){W=!0;for(let L of J.hand.values()){let B=Q.getJointPose(L,$),D=this._getHandJoint(U,L);if(B!==null)D.matrix.fromArray(B.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=B.radius;D.visible=B!==null}let G=U.joints["index-finger-tip"],X=U.joints["thumb-tip"],N=G.position.distanceTo(X.position),q=0.02,E=0.005;if(U.inputState.pinching&&N>q+E)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&N<=q-E)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(H.matrix.fromArray(Z.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,Z.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(Z.linearVelocity);else H.hasLinearVelocity=!1;if(Z.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(Z.angularVelocity);else H.hasAngularVelocity=!1;if(H.eventsEnabled)H.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(Y!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(gZ)}}}if(Y!==null)Y.visible=K!==null;if(H!==null)H.visible=Z!==null;if(U!==null)U.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new F1;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var Z3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},q6={h:0,s:0,l:0},i5={h:0,s:0,l:0};function B2(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class n0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,Y1.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=Y1.workingColorSpace){return this.r=J,this.g=Q,this.b=$,Y1.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=Y1.workingColorSpace){if(J=c4(J,1),Q=J1(Q,0,1),$=J1($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-Z;this.r=B2(W,Z,J+0.3333333333333333),this.g=B2(W,Z,J),this.b=B2(W,Z,J-0.3333333333333333)}return Y1.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)s0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,W=K[1],Y=K[2];switch(W){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:s0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],W=Z.length;if(W===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(Z,16),Q);else s0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=Z3[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else s0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=J6(J.r),this.g=J6(J.g),this.b=J6(J.b),this}copyLinearToSRGB(J){return this.r=R8(J.r),this.g=R8(J.g),this.b=R8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return Y1.workingToColorSpace(r1.copy(this),J),Math.round(J1(r1.r*255,0,255))*65536+Math.round(J1(r1.g*255,0,255))*256+Math.round(J1(r1.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=Y1.workingColorSpace){Y1.workingToColorSpace(r1.copy(this),Q);let{r:$,g:K,b:Z}=r1,W=Math.max($,K,Z),Y=Math.min($,K,Z),H,U,G=(Y+W)/2;if(Y===W)H=0,U=0;else{let X=W-Y;switch(U=G<=0.5?X/(W+Y):X/(2-W-Y),W){case $:H=(K-Z)/X+(K<Z?6:0);break;case K:H=(Z-$)/X+2;break;case Z:H=($-K)/X+4;break}H/=6}return J.h=H,J.s=U,J.l=G,J}getRGB(J,Q=Y1.workingColorSpace){return Y1.workingToColorSpace(r1.copy(this),Q),J.r=r1.r,J.g=r1.g,J.b=r1.b,J}getStyle(J="srgb"){Y1.workingToColorSpace(r1.copy(this),J);let{r:Q,g:$,b:K}=r1;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(q6),this.setHSL(q6.h+J,q6.s+Q,q6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(q6),J.getHSL(i5);let $=r8(q6.h,i5.h,Q),K=r8(q6.s,i5.s,Q),Z=r8(q6.l,i5.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var r1=new n0;n0.NAMES=Z3;class D5{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new n0(J),this.density=Q}clone(){return new D5(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class E5{constructor(J,Q=1,$=1000){this.isFog=!0,this.name="",this.color=new n0(J),this.near=Q,this.far=$}clone(){return new E5(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class A8 extends E1{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Q6,this.environmentIntensity=1,this.environmentRotation=new Q6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var B7=new f,a7=new f,C2=new f,r7=new f,$8=new f,K8=new f,wQ=new f,P2=new f,I2=new f,A2=new f,_2=new y1,T2=new y1,k2=new y1;class G7{constructor(J=new f,Q=new f,$=new f){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),B7.subVectors(J,Q),K.cross(B7);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){B7.subVectors(K,Q),a7.subVectors($,Q),C2.subVectors(J,Q);let W=B7.dot(B7),Y=B7.dot(a7),H=B7.dot(C2),U=a7.dot(a7),G=a7.dot(C2),X=W*U-Y*Y;if(X===0)return Z.set(0,0,0),null;let N=1/X,q=(U*H-Y*G)*N,E=(W*G-Y*H)*N;return Z.set(1-q-E,E,q)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,r7)===null)return!1;return r7.x>=0&&r7.y>=0&&r7.x+r7.y<=1}static getInterpolation(J,Q,$,K,Z,W,Y,H){if(this.getBarycoord(J,Q,$,K,r7)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(Z,r7.x),H.addScaledVector(W,r7.y),H.addScaledVector(Y,r7.z),H}static getInterpolatedAttribute(J,Q,$,K,Z,W){return _2.setScalar(0),T2.setScalar(0),k2.setScalar(0),_2.fromBufferAttribute(J,Q),T2.fromBufferAttribute(J,$),k2.fromBufferAttribute(J,K),W.setScalar(0),W.addScaledVector(_2,Z.x),W.addScaledVector(T2,Z.y),W.addScaledVector(k2,Z.z),W}static isFrontFacing(J,Q,$,K){return B7.subVectors($,Q),a7.subVectors(J,Q),B7.cross(a7).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return B7.subVectors(this.c,this.b),a7.subVectors(this.a,this.b),B7.cross(a7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return G7.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return G7.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return G7.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return G7.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return G7.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,W,Y;$8.subVectors(K,$),K8.subVectors(Z,$),P2.subVectors(J,$);let H=$8.dot(P2),U=K8.dot(P2);if(H<=0&&U<=0)return Q.copy($);I2.subVectors(J,K);let G=$8.dot(I2),X=K8.dot(I2);if(G>=0&&X<=G)return Q.copy(K);let N=H*X-G*U;if(N<=0&&H>=0&&G<=0)return W=H/(H-G),Q.copy($).addScaledVector($8,W);A2.subVectors(J,Z);let q=$8.dot(A2),E=K8.dot(A2);if(E>=0&&q<=E)return Q.copy(Z);let L=q*U-H*E;if(L<=0&&U>=0&&E<=0)return Y=U/(U-E),Q.copy($).addScaledVector(K8,Y);let B=G*E-q*X;if(B<=0&&X-G>=0&&q-E>=0)return wQ.subVectors(Z,K),Y=(X-G)/(X-G+(q-E)),Q.copy(K).addScaledVector(wQ,Y);let D=1/(B+L+N);return W=L*D,Y=N*D,Q.copy($).addScaledVector($8,W).addScaledVector(K8,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class _7{constructor(J=new f(1/0,1/0,1/0),Q=new f(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(C7.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(C7.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=C7.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0)for(let W=0,Y=Z.count;W<Y;W++){if(J.isMesh===!0)J.getVertexPosition(W,C7);else C7.fromBufferAttribute(Z,W);C7.applyMatrix4(J.matrixWorld),this.expandByPoint(C7)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();o5.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();o5.copy($.boundingBox)}o5.applyMatrix4(J.matrixWorld),this.union(o5)}}let K=J.children;for(let Z=0,W=K.length;Z<W;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,C7),C7.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(p8),a5.subVectors(this.max,p8),Z8.subVectors(J.a,p8),W8.subVectors(J.b,p8),Y8.subVectors(J.c,p8),F6.subVectors(W8,Z8),N6.subVectors(Y8,W8),P6.subVectors(Z8,Y8);let Q=[0,-F6.z,F6.y,0,-N6.z,N6.y,0,-P6.z,P6.y,F6.z,0,-F6.x,N6.z,0,-N6.x,P6.z,0,-P6.x,-F6.y,F6.x,0,-N6.y,N6.x,0,-P6.y,P6.x,0];if(!S2(Q,Z8,W8,Y8,a5))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!S2(Q,Z8,W8,Y8,a5))return!1;return r5.crossVectors(F6,N6),Q=[r5.x,r5.y,r5.z],S2(Q,Z8,W8,Y8,a5)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,C7).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(C7).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return t7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),t7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),t7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),t7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),t7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),t7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),t7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),t7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(t7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var t7=[new f,new f,new f,new f,new f,new f,new f,new f],C7=new f,o5=new _7,Z8=new f,W8=new f,Y8=new f,F6=new f,N6=new f,P6=new f,p8=new f,a5=new f,r5=new f,I6=new f;function S2(J,Q,$,K,Z){for(let W=0,Y=J.length-3;W<=Y;W+=3){I6.fromArray(J,W);let H=Z.x*Math.abs(I6.x)+Z.y*Math.abs(I6.y)+Z.z*Math.abs(I6.z),U=Q.dot(I6),G=$.dot(I6),X=K.dot(I6);if(Math.max(-Math.max(U,G,X),Math.min(U,G,X))>H)return!1}return!0}var x1=new f,t5=new R0,pZ=0;class d1 extends l7{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pZ++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)t5.fromBufferAttribute(this,Q),t5.applyMatrix3(J),this.setXY(Q,t5.x,t5.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)x1.fromBufferAttribute(this,Q),x1.applyMatrix3(J),this.setXYZ(Q,x1.x,x1.y,x1.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)x1.fromBufferAttribute(this,Q),x1.applyMatrix4(J),this.setXYZ(Q,x1.x,x1.y,x1.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)x1.fromBufferAttribute(this,Q),x1.applyNormalMatrix(J),this.setXYZ(Q,x1.x,x1.y,x1.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)x1.fromBufferAttribute(this,Q),x1.transformDirection(J),this.setXYZ(Q,x1.x,x1.y,x1.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=P7($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=L1($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=P7(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=P7(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=P7(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=P7(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=L1(Q,this.array),$=L1($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=L1(Q,this.array),$=L1($,this.array),K=L1(K,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=L1(Q,this.array),$=L1($,this.array),K=L1(K,this.array),Z=L1(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}}class h9 extends d1{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class g9 extends d1{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class a0 extends d1{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var mZ=new _7,m8=new f,j2=new f;class Z6{constructor(J=new f,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else mZ.setFromPoints(J).getCenter($);let K=0;for(let Z=0,W=J.length;Z<W;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;m8.subVectors(J,this.center);let Q=m8.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(m8,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else j2.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(m8.copy(J.center).add(j2)),this.expandByPoint(m8.copy(J.center).sub(j2));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var lZ=0,D7=new X1,w2=new E1,H8=new f,X7=new _7,l8=new _7,l1=new f;class C1 extends l7{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lZ++}),this.uuid=h7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((FZ(J))?g9:h9)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new r0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return D7.makeRotationFromQuaternion(J),this.applyMatrix4(D7),this}rotateX(J){return D7.makeRotationX(J),this.applyMatrix4(D7),this}rotateY(J){return D7.makeRotationY(J),this.applyMatrix4(D7),this}rotateZ(J){return D7.makeRotationZ(J),this.applyMatrix4(D7),this}translate(J,Q,$){return D7.makeTranslation(J,Q,$),this.applyMatrix4(D7),this}scale(J,Q,$){return D7.makeScale(J,Q,$),this.applyMatrix4(D7),this}lookAt(J){return w2.lookAt(J),w2.updateMatrix(),this.applyMatrix4(w2.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(H8).negate(),this.translate(H8.x,H8.y,H8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let W=J[K];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new a0($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)s0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new _7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){i0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new f(-1/0,-1/0,-1/0),new f(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(X7.setFromBufferAttribute(Z),this.morphTargetsRelative)l1.addVectors(this.boundingBox.min,X7.min),this.boundingBox.expandByPoint(l1),l1.addVectors(this.boundingBox.max,X7.max),this.boundingBox.expandByPoint(l1);else this.boundingBox.expandByPoint(X7.min),this.boundingBox.expandByPoint(X7.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))i0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Z6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){i0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new f,1/0);return}if(J){let $=this.boundingSphere.center;if(X7.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let Y=Q[Z];if(l8.setFromBufferAttribute(Y),this.morphTargetsRelative)l1.addVectors(X7.min,l8.min),X7.expandByPoint(l1),l1.addVectors(X7.max,l8.max),X7.expandByPoint(l1);else X7.expandByPoint(l8.min),X7.expandByPoint(l8.max)}X7.getCenter($);let K=0;for(let Z=0,W=J.count;Z<W;Z++)l1.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(l1));if(Q)for(let Z=0,W=Q.length;Z<W;Z++){let Y=Q[Z],H=this.morphTargetsRelative;for(let U=0,G=Y.count;U<G;U++){if(l1.fromBufferAttribute(Y,U),H)H8.fromBufferAttribute(J,U),l1.add(H8);K=Math.max(K,$.distanceToSquared(l1))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))i0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){i0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new d1(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let Y=[],H=[];for(let k=0;k<$.count;k++)Y[k]=new f,H[k]=new f;let U=new f,G=new f,X=new f,N=new R0,q=new R0,E=new R0,L=new f,B=new f;function D(k,O,C){U.fromBufferAttribute($,k),G.fromBufferAttribute($,O),X.fromBufferAttribute($,C),N.fromBufferAttribute(Z,k),q.fromBufferAttribute(Z,O),E.fromBufferAttribute(Z,C),G.sub(U),X.sub(U),q.sub(N),E.sub(N);let i=1/(q.x*E.y-E.x*q.y);if(!isFinite(i))return;L.copy(G).multiplyScalar(E.y).addScaledVector(X,-q.y).multiplyScalar(i),B.copy(X).multiplyScalar(q.x).addScaledVector(G,-E.x).multiplyScalar(i),Y[k].add(L),Y[O].add(L),Y[C].add(L),H[k].add(B),H[O].add(B),H[C].add(B)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let k=0,O=F.length;k<O;++k){let C=F[k],i=C.start,x=C.count;for(let l=i,U0=i+x;l<U0;l+=3)D(J.getX(l+0),J.getX(l+1),J.getX(l+2))}let A=new f,T=new f,z=new f,_=new f;function S(k){z.fromBufferAttribute(K,k),_.copy(z);let O=Y[k];A.copy(O),A.sub(z.multiplyScalar(z.dot(O))).normalize(),T.crossVectors(_,O);let i=T.dot(H[k])<0?-1:1;W.setXYZW(k,A.x,A.y,A.z,i)}for(let k=0,O=F.length;k<O;++k){let C=F[k],i=C.start,x=C.count;for(let l=i,U0=i+x;l<U0;l+=3)S(J.getX(l+0)),S(J.getX(l+1)),S(J.getX(l+2))}this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new d1(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,q=$.count;N<q;N++)$.setXYZ(N,0,0,0);let K=new f,Z=new f,W=new f,Y=new f,H=new f,U=new f,G=new f,X=new f;if(J)for(let N=0,q=J.count;N<q;N+=3){let E=J.getX(N+0),L=J.getX(N+1),B=J.getX(N+2);K.fromBufferAttribute(Q,E),Z.fromBufferAttribute(Q,L),W.fromBufferAttribute(Q,B),G.subVectors(W,Z),X.subVectors(K,Z),G.cross(X),Y.fromBufferAttribute($,E),H.fromBufferAttribute($,L),U.fromBufferAttribute($,B),Y.add(G),H.add(G),U.add(G),$.setXYZ(E,Y.x,Y.y,Y.z),$.setXYZ(L,H.x,H.y,H.z),$.setXYZ(B,U.x,U.y,U.z)}else for(let N=0,q=Q.count;N<q;N+=3)K.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),W.fromBufferAttribute(Q,N+2),G.subVectors(W,Z),X.subVectors(K,Z),G.cross(X),$.setXYZ(N+0,G.x,G.y,G.z),$.setXYZ(N+1,G.x,G.y,G.z),$.setXYZ(N+2,G.x,G.y,G.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)l1.fromBufferAttribute(J,Q),l1.normalize(),J.setXYZ(Q,l1.x,l1.y,l1.z)}toNonIndexed(){function J(Y,H){let{array:U,itemSize:G,normalized:X}=Y,N=new U.constructor(H.length*G),q=0,E=0;for(let L=0,B=H.length;L<B;L++){if(Y.isInterleavedBufferAttribute)q=H[L]*Y.data.stride+Y.offset;else q=H[L]*G;for(let D=0;D<G;D++)N[E++]=U[q++]}return new d1(N,G,X)}if(this.index===null)return s0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new C1,$=this.index.array,K=this.attributes;for(let Y in K){let H=K[Y],U=J(H,$);Q.setAttribute(Y,U)}let Z=this.morphAttributes;for(let Y in Z){let H=[],U=Z[Y];for(let G=0,X=U.length;G<X;G++){let N=U[G],q=J(N,$);H.push(q)}Q.morphAttributes[Y]=H}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let Y=0,H=W.length;Y<H;Y++){let U=W[Y];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let H=this.parameters;for(let U in H)if(H[U]!==void 0)J[U]=H[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let H in $){let U=$[H];J.data.attributes[H]=U.toJSON(J.data)}let K={},Z=!1;for(let H in this.morphAttributes){let U=this.morphAttributes[H],G=[];for(let X=0,N=U.length;X<N;X++){let q=U[X];G.push(q.toJSON(J.data))}if(G.length>0)K[H]=G,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let U in K){let G=K[U];this.setAttribute(U,G.clone(Q))}let Z=J.morphAttributes;for(let U in Z){let G=[],X=Z[U];for(let N=0,q=X.length;N<q;N++)G.push(X[N].clone(Q));this.morphAttributes[U]=G}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let U=0,G=W.length;U<G;U++){let X=W[U];this.addGroup(X.start,X.count,X.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class a4{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=h7()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=h7();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Q=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),$=new this.constructor(Q,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=h7();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));let Q={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return Q.usage=this.usage,Q}}var Q7=new f;class $5{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)Q7.fromBufferAttribute(this,Q),Q7.applyMatrix4(J),this.setXYZ(Q,Q7.x,Q7.y,Q7.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)Q7.fromBufferAttribute(this,Q),Q7.applyNormalMatrix(J),this.setXYZ(Q,Q7.x,Q7.y,Q7.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)Q7.fromBufferAttribute(this,Q),Q7.transformDirection(J),this.setXYZ(Q,Q7.x,Q7.y,Q7.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=P7($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=L1($,this.array);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=L1(Q,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=P7(Q,this.array);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=P7(Q,this.array);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=P7(Q,this.array);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=P7(Q,this.array);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=L1(Q,this.array),$=L1($,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=L1(Q,this.array),$=L1($,this.array),K=L1(K,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=L1(Q,this.array),$=L1($,this.array),K=L1(K,this.array),Z=L1(Z,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){Q5("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new d1(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new $5(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){Q5("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}var y2=new f,uZ=new f,dZ=new r0;class E7{constructor(J=new f(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=y2.subVectors($,Q).cross(uZ.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(y2),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(K,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||dZ.getNormalMatrix(J),K=this.coplanarPoint(y2).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var cZ=0;class u7 extends l7{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:cZ++}),this.uuid=h7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){s0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){s0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let W=[];for(let Y in Z){let H=Z[Y];delete H.metadata,W.push(H)}return W}if(Q){let Z=K(J.textures),W=K(J.images);if(Z.length>0)$.textures=Z;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new n0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessRange=J.iridescenceThicknessRange;if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new E7().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new R0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new R0().fromArray(J.clearcoatNormalScale);if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class R5 extends u7{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new n0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var U8,u8=new f,X8=new f,G8=new f,q8=new R0,d8=new R0,W3=new X1,e5=new f,c8=new f,J9=new f,yQ=new R0,f2=new R0,fQ=new R0;class p9 extends E1{constructor(J=new R5){super();if(this.isSprite=!0,this.type="Sprite",U8===void 0){U8=new C1;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new a4(Q,5);U8.setIndex([0,1,2,0,2,3]),U8.setAttribute("position",new $5($,3,0,!1)),U8.setAttribute("uv",new $5($,2,3,!1))}this.geometry=U8,this.material=J,this.center=new R0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)i0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(X8.setFromMatrixScale(this.matrixWorld),W3.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),G8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)X8.multiplyScalar(-G8.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let W=this.center;Q9(e5.set(-0.5,-0.5,0),G8,W,X8,K,Z),Q9(c8.set(0.5,-0.5,0),G8,W,X8,K,Z),Q9(J9.set(0.5,0.5,0),G8,W,X8,K,Z),yQ.set(0,0),f2.set(1,0),fQ.set(1,1);let Y=J.ray.intersectTriangle(e5,c8,J9,!1,u8);if(Y===null){if(Q9(c8.set(-0.5,0.5,0),G8,W,X8,K,Z),f2.set(0,1),Y=J.ray.intersectTriangle(e5,J9,c8,!1,u8),Y===null)return}let H=J.ray.origin.distanceTo(u8);if(H<J.near||H>J.far)return;Q.push({distance:H,point:u8.clone(),uv:G7.getInterpolation(u8,e5,c8,J9,yQ,f2,fQ,new R0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function Q9(J,Q,$,K,Z,W){if(q8.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)d8.x=W*q8.x-Z*q8.y,d8.y=Z*q8.x+W*q8.y;else d8.copy(q8);J.copy(Q),J.x+=d8.x,J.y+=d8.y,J.applyMatrix4(W3)}var e7=new f,v2=new f,$9=new f,K9=new f;class x6{constructor(J=new f,Q=new f(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,e7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=e7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return e7.copy(this.origin).addScaledVector(this.direction,Q),e7.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){v2.copy(J).add(Q).multiplyScalar(0.5),$9.copy(Q).sub(J).normalize(),K9.copy(this.origin).sub(v2);let Z=J.distanceTo(Q)*0.5,W=-this.direction.dot($9),Y=K9.dot(this.direction),H=-K9.dot($9),U=K9.lengthSq(),G=Math.abs(1-W*W),X,N,q,E;if(G>0)if(X=W*H-Y,N=W*Y-H,E=Z*G,X>=0)if(N>=-E)if(N<=E){let L=1/G;X*=L,N*=L,q=X*(X+W*N+2*Y)+N*(W*X+N+2*H)+U}else N=Z,X=Math.max(0,-(W*N+Y)),q=-X*X+N*(N+2*H)+U;else N=-Z,X=Math.max(0,-(W*N+Y)),q=-X*X+N*(N+2*H)+U;else if(N<=-E)X=Math.max(0,-(-W*Z+Y)),N=X>0?-Z:Math.min(Math.max(-Z,-H),Z),q=-X*X+N*(N+2*H)+U;else if(N<=E)X=0,N=Math.min(Math.max(-Z,-H),Z),q=N*(N+2*H)+U;else X=Math.max(0,-(W*Z+Y)),N=X>0?Z:Math.min(Math.max(-Z,-H),Z),q=-X*X+N*(N+2*H)+U;else N=W>0?-Z:Z,X=Math.max(0,-(W*N+Y)),q=-X*X+N*(N+2*H)+U;if($)$.copy(this.origin).addScaledVector(this.direction,X);if(K)K.copy(v2).addScaledVector($9,N);return q}intersectSphere(J,Q){if(J.radius<0)return null;e7.subVectors(J.center,this.origin);let $=e7.dot(this.direction),K=e7.dot(e7)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let W=Math.sqrt(Z-K),Y=$-W,H=$+W;if(H<0)return null;if(Y<0)return this.at(H,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,W,Y,H,U=1/this.direction.x,G=1/this.direction.y,X=1/this.direction.z,N=this.origin;if(U>=0)$=(J.min.x-N.x)*U,K=(J.max.x-N.x)*U;else $=(J.max.x-N.x)*U,K=(J.min.x-N.x)*U;if(G>=0)Z=(J.min.y-N.y)*G,W=(J.max.y-N.y)*G;else Z=(J.max.y-N.y)*G,W=(J.min.y-N.y)*G;if($>W||Z>K)return null;if(Z>$||isNaN($))$=Z;if(W<K||isNaN(K))K=W;if(X>=0)Y=(J.min.z-N.z)*X,H=(J.max.z-N.z)*X;else Y=(J.max.z-N.z)*X,H=(J.min.z-N.z)*X;if($>H||Y>K)return null;if(Y>$||$!==$)$=Y;if(H<K||K!==K)K=H;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,e7)!==null}intersectTriangle(J,Q,$,K,Z){let W=this.origin,Y=this.direction,H=Y.x,U=Y.y,G=Y.z,X=J.x-W.x,N=J.y-W.y,q=J.z-W.z,E=Q.x-W.x,L=Q.y-W.y,B=Q.z-W.z,D=$.x-W.x,F=$.y-W.y,A=$.z-W.z,T=Math.abs(H),z=Math.abs(U),_=Math.abs(G),S,k,O,C,i,x,l,U0,m,Q0,X0,J0;if(T>=z&&T>=_)if(O=H,x=X,m=E,J0=D,H>=0)S=U,k=G,C=N,i=q,l=L,U0=B,Q0=F,X0=A;else S=G,k=U,C=q,i=N,l=B,U0=L,Q0=A,X0=F;else if(z>=_)if(O=U,x=N,m=L,J0=F,U>=0)S=G,k=H,C=q,i=X,l=B,U0=E,Q0=A,X0=D;else S=H,k=G,C=X,i=q,l=E,U0=B,Q0=D,X0=A;else if(O=G,x=q,m=B,J0=A,G>=0)S=H,k=U,C=X,i=N,l=E,U0=L,Q0=D,X0=F;else S=U,k=H,C=N,i=X,l=L,U0=E,Q0=F,X0=D;if(O===0)return null;let L0=S/O,W0=k/O,r=1/O,N0=C-L0*x,P0=i-W0*x,y0=l-L0*m,Z1=U0-W0*m,d0=Q0-L0*J0,K0=X0-W0*J0,F0=d0*Z1-K0*y0,O0=N0*K0-P0*d0,D0=y0*P0-Z1*N0;if(K){if(F0<0||O0<0||D0<0)return null}else if((F0<0||O0<0||D0<0)&&(F0>0||O0>0||D0>0))return null;let _0=F0+O0+D0;if(_0===0)return null;let z0=r*(F0*x+O0*m+D0*J0);if(_0>0?z0<0:z0>0)return null;return this.at(z0/_0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class P1 extends u7{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Q6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var vQ=new X1,A6=new x6,Z9=new Z6,bQ=new f,W9=new f,Y9=new f,H9=new f,b2=new f,U9=new f,xQ=new f,X9=new f;class M0 extends E1{constructor(J=new C1,Q=new P1){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let Y=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,W=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let Y=this.morphTargetInfluences;if(Z&&Y){U9.set(0,0,0);for(let H=0,U=Z.length;H<U;H++){let G=Y[H],X=Z[H];if(G===0)continue;if(b2.fromBufferAttribute(X,J),W)U9.addScaledVector(b2,G);else U9.addScaledVector(b2.sub(Q),G)}Q.add(U9)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(Z9.copy($.boundingSphere),Z9.applyMatrix4(Z),A6.copy(J.ray).recast(J.near),Z9.containsPoint(A6.origin)===!1){if(A6.intersectSphere(Z9,bQ)===null)return;if(A6.origin.distanceToSquared(bQ)>(J.far-J.near)**2)return}if(vQ.copy(Z).invert(),A6.copy(J.ray).applyMatrix4(vQ),$.boundingBox!==null){if(A6.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,A6)}_computeIntersections(J,Q,$){let K,Z=this.geometry,W=this.material,Y=Z.index,H=Z.attributes.position,U=Z.attributes.uv,G=Z.attributes.uv1,X=Z.attributes.normal,N=Z.groups,q=Z.drawRange;if(Y!==null)if(Array.isArray(W))for(let E=0,L=N.length;E<L;E++){let B=N[E],D=W[B.materialIndex],F=Math.max(B.start,q.start),A=Math.min(Y.count,Math.min(B.start+B.count,q.start+q.count));for(let T=F,z=A;T<z;T+=3){let _=Y.getX(T),S=Y.getX(T+1),k=Y.getX(T+2);if(K=G9(this,D,J,$,U,G,X,_,S,k),K)K.faceIndex=Math.floor(T/3),K.face.materialIndex=B.materialIndex,Q.push(K)}}else{let E=Math.max(0,q.start),L=Math.min(Y.count,q.start+q.count);for(let B=E,D=L;B<D;B+=3){let F=Y.getX(B),A=Y.getX(B+1),T=Y.getX(B+2);if(K=G9(this,W,J,$,U,G,X,F,A,T),K)K.faceIndex=Math.floor(B/3),Q.push(K)}}else if(H!==void 0)if(Array.isArray(W))for(let E=0,L=N.length;E<L;E++){let B=N[E],D=W[B.materialIndex],F=Math.max(B.start,q.start),A=Math.min(H.count,Math.min(B.start+B.count,q.start+q.count));for(let T=F,z=A;T<z;T+=3){let _=T,S=T+1,k=T+2;if(K=G9(this,D,J,$,U,G,X,_,S,k),K)K.faceIndex=Math.floor(T/3),K.face.materialIndex=B.materialIndex,Q.push(K)}}else{let E=Math.max(0,q.start),L=Math.min(H.count,q.start+q.count);for(let B=E,D=L;B<D;B+=3){let F=B,A=B+1,T=B+2;if(K=G9(this,W,J,$,U,G,X,F,A,T),K)K.faceIndex=Math.floor(B/3),Q.push(K)}}}}function sZ(J,Q,$,K,Z,W,Y,H){let U;if(Q.side===1)U=K.intersectTriangle(Y,W,Z,!0,H);else U=K.intersectTriangle(Z,W,Y,Q.side===0,H);if(U===null)return null;X9.copy(H),X9.applyMatrix4(J.matrixWorld);let G=$.ray.origin.distanceTo(X9);if(G<$.near||G>$.far)return null;return{distance:G,point:X9.clone(),object:J}}function G9(J,Q,$,K,Z,W,Y,H,U,G){J.getVertexPosition(H,W9),J.getVertexPosition(U,Y9),J.getVertexPosition(G,H9);let X=sZ(J,Q,$,K,W9,Y9,H9,xQ);if(X){let N=new f;if(G7.getBarycoord(xQ,W9,Y9,H9,N),Z)X.uv=G7.getInterpolatedAttribute(Z,H,U,G,N,new R0);if(W)X.uv1=G7.getInterpolatedAttribute(W,H,U,G,N,new R0);if(Y){if(X.normal=G7.getInterpolatedAttribute(Y,H,U,G,N,new f),X.normal.dot(K.direction)>0)X.normal.multiplyScalar(-1)}let q={a:H,b:U,c:G,normal:new f,materialIndex:0};G7.getNormal(W9,Y9,H9,q.normal),X.face=q,X.barycoord=N}return X}class m9 extends n1{constructor(J=null,Q=1,$=1,K,Z,W,Y,H,U=1003,G=1003,X,N){super(null,W,Y,H,U,G,K,Z,X,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class z9 extends d1{constructor(J,Q,$,K=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var F8=new X1,hQ=new X1,q9=[],gQ=new _7,nZ=new X1,s8=new M0,n8=new Z6;class c1 extends M0{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new z9(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,nZ)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new _7;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,F8),gQ.copy(J.boundingBox).applyMatrix4(F8),this.boundingBox.union(gQ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new Z6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,F8),n8.copy(J.boundingSphere).applyMatrix4(F8),this.boundingSphere.union(n8)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,Z=$.length+1,W=J*Z+1;for(let Y=0;Y<$.length;Y++)$[Y]=K[W+Y]}raycast(J,Q){let $=this.matrixWorld,K=this.count;if(s8.geometry=this.geometry,s8.material=this.material,s8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(n8.copy(this.boundingSphere),n8.applyMatrix4($),J.ray.intersectsSphere(n8)===!1)return;for(let Z=0;Z<K;Z++){this.getMatrixAt(Z,F8),hQ.multiplyMatrices($,F8),s8.matrixWorld=hQ,s8.raycast(J,q9);for(let W=0,Y=q9.length;W<Y;W++){let H=q9[W];H.instanceId=Z,H.object=this,Q.push(H)}q9.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new z9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new m9(new Float32Array(K*this.count),K,this.count,1028,1015);let Z=this.morphTexture.source.data.data,W=0;for(let U=0;U<$.length;U++)W+=$[U];let Y=this.geometry.morphTargetsRelative?1:1-W,H=K*J;return Z[H]=Y,Z.set($,H+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var _6=new Z6,iZ=new R0(0.5,0.5),F9=new f;class M5{constructor(J=new E7,Q=new E7,$=new E7,K=new E7,Z=new E7,W=new E7){this.planes=[J,Q,$,K,Z,W]}set(J,Q,$,K,Z,W){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(K),Y[4].copy(Z),Y[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,W=Z[0],Y=Z[1],H=Z[2],U=Z[3],G=Z[4],X=Z[5],N=Z[6],q=Z[7],E=Z[8],L=Z[9],B=Z[10],D=Z[11],F=Z[12],A=Z[13],T=Z[14],z=Z[15];if(K[0].setComponents(U-W,q-G,D-E,z-F).normalize(),K[1].setComponents(U+W,q+G,D+E,z+F).normalize(),K[2].setComponents(U+Y,q+X,D+L,z+A).normalize(),K[3].setComponents(U-Y,q-X,D-L,z-A).normalize(),$)K[4].setComponents(H,N,B,T).normalize(),K[5].setComponents(U-H,q-N,D-B,z-T).normalize();else if(K[4].setComponents(U-H,q-N,D-B,z-T).normalize(),Q===2000)K[5].setComponents(U+H,q+N,D+B,z+T).normalize();else if(Q===2001)K[5].setComponents(H,N,B,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();_6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();_6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(_6)}intersectsSprite(J){_6.center.set(0,0,0);let Q=iZ.distanceTo(J.center);return _6.radius=0.7071067811865476+Q,_6.applyMatrix4(J.matrixWorld),this.intersectsSphere(_6)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(F9.x=K.normal.x>0?J.max.x:J.min.x,F9.y=K.normal.y>0?J.max.y:J.min.y,F9.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(F9)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class V5 extends u7{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new n0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var B9=new f,C9=new f,pQ=new X1,i8=new x6,N9=new Z6,x2=new f,mQ=new f;class r4 extends E1{constructor(J=new C1,Q=new V5){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let K=1,Z=Q.count;K<Z;K++)B9.fromBufferAttribute(Q,K-1),C9.fromBufferAttribute(Q,K),$[K]=$[K-1],$[K]+=B9.distanceTo(C9);J.setAttribute("lineDistance",new a0($,1))}else s0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Line.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(N9.copy($.boundingSphere),N9.applyMatrix4(K),N9.radius+=Z,J.ray.intersectsSphere(N9)===!1)return;pQ.copy(K).invert(),i8.copy(J.ray).applyMatrix4(pQ);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),H=Y*Y,U=this.isLineSegments?2:1,G=$.index,N=$.attributes.position;if(G!==null){let q=Math.max(0,W.start),E=Math.min(G.count,W.start+W.count);for(let L=q,B=E-1;L<B;L+=U){let D=G.getX(L),F=G.getX(L+1),A=D9(this,J,i8,H,D,F,L);if(A)Q.push(A)}if(this.isLineLoop){let L=G.getX(E-1),B=G.getX(q),D=D9(this,J,i8,H,L,B,E-1);if(D)Q.push(D)}}else{let q=Math.max(0,W.start),E=Math.min(N.count,W.start+W.count);for(let L=q,B=E-1;L<B;L+=U){let D=D9(this,J,i8,H,L,L+1,L);if(D)Q.push(D)}if(this.isLineLoop){let L=D9(this,J,i8,H,E-1,q,E-1);if(L)Q.push(L)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let Y=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function D9(J,Q,$,K,Z,W,Y){let H=J.geometry.attributes.position;if(B9.fromBufferAttribute(H,Z),C9.fromBufferAttribute(H,W),$.distanceSqToSegment(B9,C9,x2,mQ)>K)return;x2.applyMatrix4(J.matrixWorld);let G=Q.ray.origin.distanceTo(x2);if(G<Q.near||G>Q.far)return;return{distance:G,point:mQ.clone().applyMatrix4(J.matrixWorld),index:Y,face:null,faceIndex:null,barycoord:null,object:J}}var lQ=new f,uQ=new f;class l9 extends r4{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let K=0,Z=Q.count;K<Z;K+=2)lQ.fromBufferAttribute(Q,K),uQ.fromBufferAttribute(Q,K+1),$[K]=K===0?0:$[K-1],$[K+1]=$[K]+lQ.distanceTo(uQ);J.setAttribute("lineDistance",new a0($,1))}else s0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class L5 extends u7{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var dQ=new X1,u2=new x6,E9=new Z6,R9=new f;class u9 extends E1{constructor(J=new C1,Q=new L5){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,W=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(E9.copy($.boundingSphere),E9.applyMatrix4(K),E9.radius+=Z,J.ray.intersectsSphere(E9)===!1)return;dQ.copy(K).invert(),u2.copy(J.ray).applyMatrix4(dQ);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),H=Y*Y,U=$.index,X=$.attributes.position;if(U!==null){let N=Math.max(0,W.start),q=Math.min(U.count,W.start+W.count);for(let E=N,L=q;E<L;E++){let B=U.getX(E);R9.fromBufferAttribute(X,B),cQ(R9,B,H,K,J,Q,this)}}else{let N=Math.max(0,W.start),q=Math.min(X.count,W.start+W.count);for(let E=N,L=q;E<L;E++)R9.fromBufferAttribute(X,E),cQ(R9,E,H,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,W=K.length;Z<W;Z++){let Y=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function cQ(J,Q,$,K,Z,W,Y){let H=u2.distanceSqToPoint(J);if(H<$){let U=new f;u2.closestPointToPoint(J,U),U.applyMatrix4(K);let G=Z.ray.origin.distanceTo(U);if(G<Z.near||G>Z.far)return;W.push({distance:G,distanceToRay:Math.sqrt(H),point:U,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class d9 extends n1{constructor(J=[],Q=301,$,K,Z,W,Y,H,U,G){super(J,Q,$,K,Z,W,Y,H,U,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class W6 extends n1{constructor(J,Q,$,K,Z,W,Y,H,U){super(J,Q,$,K,Z,W,Y,H,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class h6 extends n1{constructor(J,Q,$=1014,K,Z,W,Y=1003,H=1003,U,G=1026,X=1){if(G!==1026&&G!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:X};super(N,K,Z,W,Y,H,G,$,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new F5(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class t4 extends h6{constructor(J,Q=1014,$=301,K,Z,W=1003,Y=1003,H,U=1026){let G={width:J,height:J,depth:1},X=[G,G,G,G,G,G];super(J,J,Q,$,K,Z,W,Y,H,U);this.image=X,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class c9 extends n1{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class K7 extends C1{constructor(J=1,Q=1,$=1,K=1,Z=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:W};let Y=this;K=Math.floor(K),Z=Math.floor(Z),W=Math.floor(W);let H=[],U=[],G=[],X=[],N=0,q=0;E("z","y","x",-1,-1,$,Q,J,W,Z,0),E("z","y","x",1,-1,$,Q,-J,W,Z,1),E("x","z","y",1,1,J,$,Q,K,W,2),E("x","z","y",1,-1,J,$,-Q,K,W,3),E("x","y","z",1,-1,J,Q,$,K,Z,4),E("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(H),this.setAttribute("position",new a0(U,3)),this.setAttribute("normal",new a0(G,3)),this.setAttribute("uv",new a0(X,2));function E(L,B,D,F,A,T,z,_,S,k,O){let C=T/S,i=z/k,x=T/2,l=z/2,U0=_/2,m=S+1,Q0=k+1,X0=0,J0=0,L0=new f;for(let W0=0;W0<Q0;W0++){let r=W0*i-l;for(let N0=0;N0<m;N0++){let P0=N0*C-x;L0[L]=P0*F,L0[B]=r*A,L0[D]=U0,U.push(L0.x,L0.y,L0.z),L0[L]=0,L0[B]=0,L0[D]=_>0?1:-1,G.push(L0.x,L0.y,L0.z),X.push(N0/S),X.push(1-W0/k),X0+=1}}for(let W0=0;W0<k;W0++)for(let r=0;r<S;r++){let N0=N+r+m*W0,P0=N+r+m*(W0+1),y0=N+(r+1)+m*(W0+1),Z1=N+(r+1)+m*W0;H.push(N0,P0,Z1),H.push(P0,y0,Z1),J0+=6}Y.addGroup(q,J0,O),q+=J0,N+=X0}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new K7(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class L6 extends C1{constructor(J=1,Q=1,$=4,K=8,Z=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:K,heightSegments:Z},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),K=Math.max(3,Math.floor(K)),Z=Math.max(1,Math.floor(Z));let W=[],Y=[],H=[],U=[],G=Q/2,X=Math.PI/2*J,N=Q,q=2*X+N,E=$*2+Z,L=K+1,B=new f,D=new f;for(let F=0;F<=E;F++){let A=0,T=0,z=0,_=0;if(F<=$){let O=F/$,C=O*Math.PI/2;T=-G-J*Math.cos(C),z=J*Math.sin(C),_=-J*Math.cos(C),A=O*X}else if(F<=$+Z){let O=(F-$)/Z;T=-G+O*Q,z=J,_=0,A=X+O*N}else{let O=(F-$-Z)/$,C=O*Math.PI/2;T=G+J*Math.sin(C),z=J*Math.cos(C),_=J*Math.sin(C),A=X+N+O*X}let S=Math.max(0,Math.min(1,A/q)),k=0;if(F===0)k=0.5/K;else if(F===E)k=-0.5/K;for(let O=0;O<=K;O++){let C=O/K,i=C*Math.PI*2,x=Math.sin(i),l=Math.cos(i);D.x=-z*l,D.y=T,D.z=z*x,Y.push(D.x,D.y,D.z),B.set(-z*l,_,z*x),B.normalize(),H.push(B.x,B.y,B.z),U.push(C+k,S)}if(F>0){let O=(F-1)*L;for(let C=0;C<K;C++){let i=O+C,x=O+C+1,l=F*L+C,U0=F*L+C+1;W.push(i,x,l),W.push(x,U0,l)}}}this.setIndex(W),this.setAttribute("position",new a0(Y,3)),this.setAttribute("normal",new a0(H,3)),this.setAttribute("uv",new a0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new L6(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class _8 extends C1{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],W=[],Y=[],H=[],U=new f,G=new R0;W.push(0,0,0),Y.push(0,0,1),H.push(0.5,0.5);for(let X=0,N=3;X<=Q;X++,N+=3){let q=$+X/Q*K;U.x=J*Math.cos(q),U.y=J*Math.sin(q),W.push(U.x,U.y,U.z),Y.push(0,0,1),G.x=(W[N]/J+1)/2,G.y=(W[N+1]/J+1)/2,H.push(G.x,G.y)}for(let X=1;X<=Q;X++)Z.push(X,X+1,0);this.setIndex(Z),this.setAttribute("position",new a0(W,3)),this.setAttribute("normal",new a0(Y,3)),this.setAttribute("uv",new a0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _8(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class R1 extends C1{constructor(J=1,Q=1,$=1,K=32,Z=1,W=!1,Y=0,H=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:W,thetaStart:Y,thetaLength:H};let U=this;K=Math.floor(K),Z=Math.floor(Z);let G=[],X=[],N=[],q=[],E=0,L=[],B=$/2,D=0;if(F(),W===!1){if(J>0)A(!0);if(Q>0)A(!1)}this.setIndex(G),this.setAttribute("position",new a0(X,3)),this.setAttribute("normal",new a0(N,3)),this.setAttribute("uv",new a0(q,2));function F(){let T=new f,z=new f,_=0,S=(Q-J)/$;for(let k=0;k<=Z;k++){let O=[],C=k/Z,i=C*(Q-J)+J;for(let x=0;x<=K;x++){let l=x/K,U0=l*H+Y,m=Math.sin(U0),Q0=Math.cos(U0);z.x=i*m,z.y=-C*$+B,z.z=i*Q0,X.push(z.x,z.y,z.z),T.set(m,S,Q0).normalize(),N.push(T.x,T.y,T.z),q.push(l,1-C),O.push(E++)}L.push(O)}for(let k=0;k<K;k++)for(let O=0;O<Z;O++){let C=L[O][k],i=L[O+1][k],x=L[O+1][k+1],l=L[O][k+1];if(J>0||O!==0)G.push(C,i,l),_+=3;if(Q>0||O!==Z-1)G.push(i,x,l),_+=3}U.addGroup(D,_,0),D+=_}function A(T){let z=E,_=new R0,S=new f,k=0,O=T===!0?J:Q,C=T===!0?1:-1;for(let x=1;x<=K;x++)X.push(0,B*C,0),N.push(0,C,0),q.push(0.5,0.5),E++;let i=E;for(let x=0;x<=K;x++){let U0=x/K*H+Y,m=Math.cos(U0),Q0=Math.sin(U0);S.x=O*Q0,S.y=B*C,S.z=O*m,X.push(S.x,S.y,S.z),N.push(0,C,0),_.x=m*0.5+0.5,_.y=Q0*0.5*C+0.5,q.push(_.x,_.y),E++}for(let x=0;x<K;x++){let l=z+x,U0=i+x;if(T===!0)G.push(U0,U0+1,l);else G.push(U0+1,U0,l);k+=3}U.addGroup(D,k,T===!0?1:2),D+=k}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R1(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class T7 extends R1{constructor(J=1,Q=1,$=32,K=1,Z=!1,W=0,Y=Math.PI*2){super(0,J,Q,$,K,Z,W,Y);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:K,openEnded:Z,thetaStart:W,thetaLength:Y}}static fromJSON(J){return new T7(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class T8 extends C1{constructor(J=[],Q=[],$=1,K=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:K};let Z=[],W=[];if(Y(K),U($),G(),this.setAttribute("position",new a0(Z,3)),this.setAttribute("normal",new a0(Z.slice(),3)),this.setAttribute("uv",new a0(W,2)),K===0)this.computeVertexNormals();else this.normalizeNormals();function Y(F){let A=new f,T=new f,z=new f;for(let _=0;_<Q.length;_+=3)q(Q[_+0],A),q(Q[_+1],T),q(Q[_+2],z),H(A,T,z,F)}function H(F,A,T,z){let _=z+1,S=[];for(let k=0;k<=_;k++){S[k]=[];let O=F.clone().lerp(T,k/_),C=A.clone().lerp(T,k/_),i=_-k;for(let x=0;x<=i;x++)if(x===0&&k===_)S[k][x]=O;else S[k][x]=O.clone().lerp(C,x/i)}for(let k=0;k<_;k++)for(let O=0;O<2*(_-k)-1;O++){let C=Math.floor(O/2);if(O%2===0)N(S[k][C+1]),N(S[k+1][C]),N(S[k][C]);else N(S[k][C+1]),N(S[k+1][C+1]),N(S[k+1][C])}}function U(F){let A=new f;for(let T=0;T<Z.length;T+=3)A.x=Z[T+0],A.y=Z[T+1],A.z=Z[T+2],A.normalize().multiplyScalar(F),Z[T+0]=A.x,Z[T+1]=A.y,Z[T+2]=A.z}function G(){let F=new f;for(let A=0;A<Z.length;A+=3){F.x=Z[A+0],F.y=Z[A+1],F.z=Z[A+2];let T=B(F)/2/Math.PI+0.5,z=D(F)/Math.PI+0.5;W.push(T,1-z)}E(),X()}function X(){for(let F=0;F<W.length;F+=6){let A=W[F+0],T=W[F+2],z=W[F+4],_=Math.max(A,T,z),S=Math.min(A,T,z);if(_>0.9&&S<0.1){if(A<0.2)W[F+0]+=1;if(T<0.2)W[F+2]+=1;if(z<0.2)W[F+4]+=1}}}function N(F){Z.push(F.x,F.y,F.z)}function q(F,A){let T=F*3;A.x=J[T+0],A.y=J[T+1],A.z=J[T+2]}function E(){let F=new f,A=new f,T=new f,z=new f,_=new R0,S=new R0,k=new R0;for(let O=0,C=0;O<Z.length;O+=9,C+=6){F.set(Z[O+0],Z[O+1],Z[O+2]),A.set(Z[O+3],Z[O+4],Z[O+5]),T.set(Z[O+6],Z[O+7],Z[O+8]),_.set(W[C+0],W[C+1]),S.set(W[C+2],W[C+3]),k.set(W[C+4],W[C+5]),z.copy(F).add(A).add(T).divideScalar(3);let i=B(z);L(_,C+0,F,i),L(S,C+2,A,i),L(k,C+4,T,i)}}function L(F,A,T,z){if(z<0&&F.x===1)W[A]=F.x-1;if(T.x===0&&T.z===0)W[A]=z/2/Math.PI+0.5}function B(F){return Math.atan2(F.z,-F.x)}function D(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T8(J.vertices,J.indices,J.radius,J.detail)}}class O5 extends T8{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,K=1/$,Z=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-K,-$,0,-K,$,0,K,-$,0,K,$,-K,-$,0,-K,$,0,K,-$,0,K,$,0,-$,0,-K,$,0,-K,-$,0,K,$,0,K],W=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(Z,W,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new O5(J.radius,J.detail)}}class R7{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){s0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),K=0,Z=$.length,W;if(Q)W=Q;else W=J*$[Z-1];let Y=0,H=Z-1,U;while(Y<=H)if(K=Math.floor(Y+(H-Y)/2),U=$[K]-W,U<0)Y=K+1;else if(U>0)H=K-1;else{H=K;break}if(K=H,$[K]===W)return K/(Z-1);let G=$[K],N=$[K+1]-G,q=(W-G)/N;return(K+q)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let W=this.getPoint(K),Y=this.getPoint(Z),H=Q||(W.isVector2?new R0:new f);return H.copy(Y).sub(W).normalize(),H}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new f,K=[],Z=[],W=[],Y=new f,H=new X1;for(let q=0;q<=J;q++){let E=q/J;K[q]=this.getTangentAt(E,new f)}Z[0]=new f,W[0]=new f;let U=Number.MAX_VALUE,G=Math.abs(K[0].x),X=Math.abs(K[0].y),N=Math.abs(K[0].z);if(G<=U)U=G,$.set(1,0,0);if(X<=U)U=X,$.set(0,1,0);if(N<=U)$.set(0,0,1);Y.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],Y),W[0].crossVectors(K[0],Z[0]);for(let q=1;q<=J;q++){if(Z[q]=Z[q-1].clone(),W[q]=W[q-1].clone(),Y.crossVectors(K[q-1],K[q]),Y.length()>Number.EPSILON){Y.normalize();let E=Math.acos(J1(K[q-1].dot(K[q]),-1,1));Z[q].applyMatrix4(H.makeRotationAxis(Y,E))}W[q].crossVectors(K[q],Z[q])}if(Q===!0){let q=Math.acos(J1(Z[0].dot(Z[J]),-1,1));if(q/=J,K[0].dot(Y.crossVectors(Z[0],Z[J]))>0)q=-q;for(let E=1;E<=J;E++)Z[E].applyMatrix4(H.makeRotationAxis(K[E],q*E)),W[E].crossVectors(K[E],Z[E])}return{tangents:K,normals:Z,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class z5 extends R7{constructor(J=0,Q=0,$=1,K=1,Z=0,W=Math.PI*2,Y=!1,H=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=W,this.aClockwise=Y,this.aRotation=H}getPoint(J,Q=new R0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,W=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(W)Z=0;else Z=K;if(this.aClockwise===!0&&!W)if(Z===K)Z=-K;else Z=Z-K;let Y=this.aStartAngle+J*Z,H=this.aX+this.xRadius*Math.cos(Y),U=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let G=Math.cos(this.aRotation),X=Math.sin(this.aRotation),N=H-this.aX,q=U-this.aY;H=N*G-q*X+this.aX,U=N*X+q*G+this.aY}return $.set(H,U)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class e4 extends z5{constructor(J,Q,$,K,Z,W){super(J,Q,$,$,K,Z,W);this.isArcCurve=!0,this.type="ArcCurve"}}function JJ(){let J=0,Q=0,$=0,K=0;function Z(W,Y,H,U){J=W,Q=H,$=-3*W+3*Y-2*H-U,K=2*W-2*Y+H+U}return{initCatmullRom:function(W,Y,H,U,G){Z(Y,H,G*(H-W),G*(U-Y))},initNonuniformCatmullRom:function(W,Y,H,U,G,X,N){let q=(Y-W)/G-(H-W)/(G+X)+(H-Y)/X,E=(H-Y)/X-(U-Y)/(X+N)+(U-H)/N;q*=X,E*=X,Z(Y,H,q,E)},calc:function(W){let Y=W*W,H=Y*W;return J+Q*W+$*Y+K*H}}}var sQ=new f,nQ=new f,h2=new JJ,g2=new JJ,p2=new JJ;class QJ extends R7{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new f){let $=Q,K=this.points,Z=K.length,W=(Z-(this.closed?0:1))*J,Y=Math.floor(W),H=W-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/Z)+1)*Z;else if(H===0&&Y===Z-1)Y=Z-2,H=1;let U,G;if(this.closed||Y>0)U=K[(Y-1)%Z];else nQ.subVectors(K[0],K[1]).add(K[0]),U=nQ;let X=K[Y%Z],N=K[(Y+1)%Z];if(this.closed||Y+2<Z)G=K[(Y+2)%Z];else sQ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),G=sQ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let q=this.curveType==="chordal"?0.5:0.25,E=Math.pow(U.distanceToSquared(X),q),L=Math.pow(X.distanceToSquared(N),q),B=Math.pow(N.distanceToSquared(G),q);if(L<0.0001)L=1;if(E<0.0001)E=L;if(B<0.0001)B=L;h2.initNonuniformCatmullRom(U.x,X.x,N.x,G.x,E,L,B),g2.initNonuniformCatmullRom(U.y,X.y,N.y,G.y,E,L,B),p2.initNonuniformCatmullRom(U.z,X.z,N.z,G.z,E,L,B)}else if(this.curveType==="catmullrom")h2.initCatmullRom(U.x,X.x,N.x,G.x,this.tension),g2.initCatmullRom(U.y,X.y,N.y,G.y,this.tension),p2.initCatmullRom(U.z,X.z,N.z,G.z,this.tension);return $.set(h2.calc(H),g2.calc(H),p2.calc(H)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new f().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function iQ(J,Q,$,K,Z){let W=(K-Q)*0.5,Y=(Z-$)*0.5,H=J*J,U=J*H;return(2*$-2*K+W+Y)*U+(-3*$+3*K-2*W-Y)*H+W*J+$}function oZ(J,Q){let $=1-J;return $*$*Q}function aZ(J,Q){return 2*(1-J)*J*Q}function rZ(J,Q){return J*J*Q}function t8(J,Q,$,K){return oZ(J,Q)+aZ(J,$)+rZ(J,K)}function tZ(J,Q){let $=1-J;return $*$*$*Q}function eZ(J,Q){let $=1-J;return 3*$*$*J*Q}function JW(J,Q){return 3*(1-J)*J*J*Q}function QW(J,Q){return J*J*J*Q}function e8(J,Q,$,K,Z){return tZ(J,Q)+eZ(J,$)+JW(J,K)+QW(J,Z)}class s9 extends R7{constructor(J=new R0,Q=new R0,$=new R0,K=new R0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new R0){let $=Q,K=this.v0,Z=this.v1,W=this.v2,Y=this.v3;return $.set(e8(J,K.x,Z.x,W.x,Y.x),e8(J,K.y,Z.y,W.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class $J extends R7{constructor(J=new f,Q=new f,$=new f,K=new f){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new f){let $=Q,K=this.v0,Z=this.v1,W=this.v2,Y=this.v3;return $.set(e8(J,K.x,Z.x,W.x,Y.x),e8(J,K.y,Z.y,W.y,Y.y),e8(J,K.z,Z.z,W.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class n9 extends R7{constructor(J=new R0,Q=new R0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new R0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new R0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class KJ extends R7{constructor(J=new f,Q=new f){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new f){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new f){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class i9 extends R7{constructor(J=new R0,Q=new R0,$=new R0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new R0){let $=Q,K=this.v0,Z=this.v1,W=this.v2;return $.set(t8(J,K.x,Z.x,W.x),t8(J,K.y,Z.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class ZJ extends R7{constructor(J=new f,Q=new f,$=new f){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new f){let $=Q,K=this.v0,Z=this.v1,W=this.v2;return $.set(t8(J,K.x,Z.x,W.x),t8(J,K.y,Z.y,W.y),t8(J,K.z,Z.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class o9 extends R7{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new R0){let $=Q,K=this.points,Z=(K.length-1)*J,W=Math.floor(Z),Y=Z-W,H=K[W===0?W:W-1],U=K[W],G=K[W>K.length-2?K.length-1:W+1],X=K[W>K.length-3?K.length-1:W+2];return $.set(iQ(Y,H.x,U.x,G.x,X.x),iQ(Y,H.y,U.y,G.y,X.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new R0().fromArray(K))}return this}}var d2=Object.freeze({__proto__:null,ArcCurve:e4,CatmullRomCurve3:QJ,CubicBezierCurve:s9,CubicBezierCurve3:$J,EllipseCurve:z5,LineCurve:n9,LineCurve3:KJ,QuadraticBezierCurve:i9,QuadraticBezierCurve3:ZJ,SplineCurve:o9});class WJ extends R7{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new d2[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),K=this.getCurveLengths(),Z=0;while(Z<K.length){if(K[Z]>=$){let W=K[Z]-$,Y=this.curves[Z],H=Y.getLength(),U=H===0?0:1-W/H;return Y.getPointAt(U,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,K=this.curves.length;$<K;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let K=0,Z=this.curves;K<Z.length;K++){let W=Z[K],Y=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,H=W.getPoints(Y);for(let U=0;U<H.length;U++){let G=H[U];if($&&$.equals(G))continue;Q.push(G),$=G}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let K=this.curves[Q];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let K=J.curves[Q];this.curves.push(new d2[K.type]().fromJSON(K))}return this}}class k6 extends WJ{constructor(J){super();if(this.type="Path",this.currentPoint=new R0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new n9(this.currentPoint.clone(),new R0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,K){let Z=new i9(this.currentPoint.clone(),new R0(J,Q),new R0($,K));return this.curves.push(Z),this.currentPoint.set($,K),this}bezierCurveTo(J,Q,$,K,Z,W){let Y=new s9(this.currentPoint.clone(),new R0(J,Q),new R0($,K),new R0(Z,W));return this.curves.push(Y),this.currentPoint.set(Z,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new o9(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,K,Z,W){let Y=this.currentPoint.x,H=this.currentPoint.y;return this.absarc(J+Y,Q+H,$,K,Z,W),this}absarc(J,Q,$,K,Z,W){return this.absellipse(J,Q,$,$,K,Z,W),this}ellipse(J,Q,$,K,Z,W,Y,H){let U=this.currentPoint.x,G=this.currentPoint.y;return this.absellipse(J+U,Q+G,$,K,Z,W,Y,H),this}absellipse(J,Q,$,K,Z,W,Y,H){let U=new z5(J,Q,$,K,Z,W,Y,H);if(this.curves.length>0){let X=U.getPoint(0);if(!X.equals(this.currentPoint))this.lineTo(X.x,X.y)}this.curves.push(U);let G=U.getPoint(1);return this.currentPoint.copy(G),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class d7 extends k6{constructor(J){super(J);this.uuid=h7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,K=this.holes.length;$<K;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let K=this.holes[Q];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let K=J.holes[Q];this.holes.push(new k6().fromJSON(K))}return this}}function $W(J,Q,$=2){let K=Q&&Q.length,Z=K?Q[0]*$:J.length,W=Y3(J,0,Z,$,!0),Y=[];if(!W||W.next===W.prev)return Y;let H,U,G;if(K)W=HW(J,Q,W,$);if(J.length>80*$){H=J[0],U=J[1];let X=H,N=U;for(let q=$;q<Z;q+=$){let E=J[q],L=J[q+1];if(E<H)H=E;if(L<U)U=L;if(E>X)X=E;if(L>N)N=L}G=Math.max(X-H,N-U),G=G!==0?32767/G:0}return K5(W,Y,$,H,U,G,0),Y}function Y3(J,Q,$,K,Z){let W;if(Z===VW(J,Q,$,K)>0)for(let Y=Q;Y<$;Y+=K)W=oQ(Y/K|0,J[Y],J[Y+1],W);else for(let Y=$-K;Y>=Q;Y-=K)W=oQ(Y/K|0,J[Y],J[Y+1],W);if(W&&L8(W,W.next))W5(W),W=W.next;return W}function S6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,K;do if(K=!1,!$.steiner&&(L8($,$.next)||f1($.prev,$,$.next)===0)){if(W5($),$=Q=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Q);return Q}function K5(J,Q,$,K,Z,W,Y){if(!J)return;if(!Y&&W)FW(J,K,Z,W);let H=J;while(J.prev!==J.next){let{prev:U,next:G}=J;if(W?ZW(J,K,Z,W):KW(J)){Q.push(U.i,J.i,G.i),W5(J),J=G.next,H=G.next;continue}if(J=G,J===H){if(!Y)K5(S6(J),Q,$,K,Z,W,1);else if(Y===1)J=WW(S6(J),Q),K5(J,Q,$,K,Z,W,2);else if(Y===2)YW(J,Q,$,K,Z,W);break}}}function KW(J){let Q=J.prev,$=J,K=J.next;if(f1(Q,$,K)>=0)return!1;let Z=Q.x,W=$.x,Y=K.x,H=Q.y,U=$.y,G=K.y,X=Math.min(Z,W,Y),N=Math.min(H,U,G),q=Math.max(Z,W,Y),E=Math.max(H,U,G),L=K.next;while(L!==Q){if(L.x>=X&&L.x<=q&&L.y>=N&&L.y<=E&&o8(Z,H,W,U,Y,G,L.x,L.y)&&f1(L.prev,L,L.next)>=0)return!1;L=L.next}return!0}function ZW(J,Q,$,K){let Z=J.prev,W=J,Y=J.next;if(f1(Z,W,Y)>=0)return!1;let H=Z.x,U=W.x,G=Y.x,X=Z.y,N=W.y,q=Y.y,E=Math.min(H,U,G),L=Math.min(X,N,q),B=Math.max(H,U,G),D=Math.max(X,N,q),F=c2(E,L,Q,$,K),A=c2(B,D,Q,$,K),T=J.prevZ,z=J.nextZ;while(T&&T.z>=F&&z&&z.z<=A){if(T.x>=E&&T.x<=B&&T.y>=L&&T.y<=D&&T!==Z&&T!==Y&&o8(H,X,U,N,G,q,T.x,T.y)&&f1(T.prev,T,T.next)>=0)return!1;if(T=T.prevZ,z.x>=E&&z.x<=B&&z.y>=L&&z.y<=D&&z!==Z&&z!==Y&&o8(H,X,U,N,G,q,z.x,z.y)&&f1(z.prev,z,z.next)>=0)return!1;z=z.nextZ}while(T&&T.z>=F){if(T.x>=E&&T.x<=B&&T.y>=L&&T.y<=D&&T!==Z&&T!==Y&&o8(H,X,U,N,G,q,T.x,T.y)&&f1(T.prev,T,T.next)>=0)return!1;T=T.prevZ}while(z&&z.z<=A){if(z.x>=E&&z.x<=B&&z.y>=L&&z.y<=D&&z!==Z&&z!==Y&&o8(H,X,U,N,G,q,z.x,z.y)&&f1(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function WW(J,Q){let $=J;do{let K=$.prev,Z=$.next.next;if(!L8(K,Z)&&U3(K,$,$.next,Z)&&Z5(K,Z)&&Z5(Z,K))Q.push(K.i,$.i,Z.i),W5($),W5($.next),$=J=Z;$=$.next}while($!==J);return S6($)}function YW(J,Q,$,K,Z,W){let Y=J;do{let H=Y.next.next;while(H!==Y.prev){if(Y.i!==H.i&&EW(Y,H)){let U=X3(Y,H);Y=S6(Y,Y.next),U=S6(U,U.next),K5(Y,Q,$,K,Z,W,0),K5(U,Q,$,K,Z,W,0);return}H=H.next}Y=Y.next}while(Y!==J)}function HW(J,Q,$,K){let Z=[];for(let W=0,Y=Q.length;W<Y;W++){let H=Q[W]*K,U=W<Y-1?Q[W+1]*K:J.length,G=Y3(J,H,U,K,!1);if(G===G.next)G.steiner=!0;Z.push(DW(G))}Z.sort(UW);for(let W=0;W<Z.length;W++)$=XW(Z[W],$);return $}function UW(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let K=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=K-Z}}return $}function XW(J,Q){let $=GW(J,Q);if(!$)return Q;let K=X3($,J);return S6(K,K.next),S6($,$.next)}function GW(J,Q){let $=Q,K=J.x,Z=J.y,W=-1/0,Y;if(L8(J,$))return $;do{if(L8(J,$.next))return $.next;else if(Z<=$.y&&Z>=$.next.y&&$.next.y!==$.y){let N=$.x+(Z-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=K&&N>W){if(W=N,Y=$.x<$.next.x?$:$.next,N===K)return Y}}$=$.next}while($!==Q);if(!Y)return null;let H=Y,U=Y.x,G=Y.y,X=1/0;$=Y;do{if(K>=$.x&&$.x>=U&&K!==$.x&&H3(Z<G?K:W,Z,U,G,Z<G?W:K,Z,$.x,$.y)){let N=Math.abs(Z-$.y)/(K-$.x);if(Z5($,J)&&(N<X||N===X&&($.x>Y.x||$.x===Y.x&&qW(Y,$))))Y=$,X=N}$=$.next}while($!==H);return Y}function qW(J,Q){return f1(J.prev,J,Q.prev)<0&&f1(Q.next,J,J.next)<0}function FW(J,Q,$,K){let Z=J;do{if(Z.z===0)Z.z=c2(Z.x,Z.y,Q,$,K);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,NW(Z)}function NW(J){let Q,$=1;do{let K=J,Z;J=null;let W=null;Q=0;while(K){Q++;let Y=K,H=0;for(let G=0;G<$;G++)if(H++,Y=Y.nextZ,!Y)break;let U=$;while(H>0||U>0&&Y){if(H!==0&&(U===0||!Y||K.z<=Y.z))Z=K,K=K.nextZ,H--;else Z=Y,Y=Y.nextZ,U--;if(W)W.nextZ=Z;else J=Z;Z.prevZ=W,W=Z}K=Y}W.nextZ=null,$*=2}while(Q>1);return J}function c2(J,Q,$,K,Z){return J=(J-$)*Z|0,Q=(Q-K)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function DW(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function H3(J,Q,$,K,Z,W,Y,H){return(Z-Y)*(Q-H)>=(J-Y)*(W-H)&&(J-Y)*(K-H)>=($-Y)*(Q-H)&&($-Y)*(W-H)>=(Z-Y)*(K-H)}function o8(J,Q,$,K,Z,W,Y,H){return!(J===Y&&Q===H)&&H3(J,Q,$,K,Z,W,Y,H)}function EW(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!RW(J,Q)&&(Z5(J,Q)&&Z5(Q,J)&&MW(J,Q)&&(f1(J.prev,J,Q.prev)||f1(J,Q.prev,Q))||L8(J,Q)&&f1(J.prev,J,J.next)>0&&f1(Q.prev,Q,Q.next)>0)}function f1(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function L8(J,Q){return J.x===Q.x&&J.y===Q.y}function U3(J,Q,$,K){let Z=V9(f1(J,Q,$)),W=V9(f1(J,Q,K)),Y=V9(f1($,K,J)),H=V9(f1($,K,Q));if(Z!==W&&Y!==H)return!0;if(Z===0&&M9(J,$,Q))return!0;if(W===0&&M9(J,K,Q))return!0;if(Y===0&&M9($,J,K))return!0;if(H===0&&M9($,Q,K))return!0;return!1}function M9(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function V9(J){return J>0?1:J<0?-1:0}function RW(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&U3($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function Z5(J,Q){return f1(J.prev,J,J.next)<0?f1(J,Q,J.next)>=0&&f1(J,J.prev,Q)>=0:f1(J,Q,J.prev)<0||f1(J,J.next,Q)<0}function MW(J,Q){let $=J,K=!1,Z=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&Z<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function X3(J,Q){let $=s2(J.i,J.x,J.y),K=s2(Q.i,Q.x,Q.y),Z=J.next,W=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,K.next=$,$.prev=K,W.next=K,K.prev=W,K}function oQ(J,Q,$,K){let Z=s2(J,Q,$);if(!K)Z.prev=Z,Z.next=Z;else Z.next=K.next,Z.prev=K,K.next.prev=Z,K.next=Z;return Z}function W5(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function s2(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function VW(J,Q,$,K){let Z=0;for(let W=Q,Y=$-K;W<$;W+=K)Z+=(J[Y]-J[W])*(J[W+1]+J[Y+1]),Y=W;return Z}class G3{static triangulate(J,Q,$=2){return $W(J,Q,$)}}class x7{static area(J){let Q=J.length,$=0;for(let K=Q-1,Z=0;Z<Q;K=Z++)$+=J[K].x*J[Z].y-J[Z].x*J[K].y;return $*0.5}static isClockWise(J){return x7.area(J)<0}static triangulateShape(J,Q){let $=[],K=[],Z=[];aQ(J),rQ($,J);let W=J.length;Q.forEach(aQ);for(let H=0;H<Q.length;H++)K.push(W),W+=Q[H].length,rQ($,Q[H]);let Y=G3.triangulate($,K);for(let H=0;H<Y.length;H+=3)Z.push(Y.slice(H,H+3));return Z}}function aQ(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function rQ(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class g6 extends C1{constructor(J=new d7([new R0(0.5,0.5),new R0(-0.5,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,K=[],Z=[];for(let Y=0,H=J.length;Y<H;Y++){let U=J[Y];W(U)}this.setAttribute("position",new a0(K,3)),this.setAttribute("uv",new a0(Z,2)),this.computeVertexNormals();function W(Y){let H=[],U=Q.curveSegments!==void 0?Q.curveSegments:12,G=Q.steps!==void 0?Q.steps:1,X=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,q=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,E=Q.bevelSize!==void 0?Q.bevelSize:q-0.1,L=Q.bevelOffset!==void 0?Q.bevelOffset:0,B=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,F=Q.UVGenerator!==void 0?Q.UVGenerator:LW,A,T=!1,z,_,S,k;if(D){A=D.getSpacedPoints(G),T=!0,N=!1;let q0=D.isCatmullRomCurve3?D.closed:!1;z=D.computeFrenetFrames(G,q0),_=new f,S=new f,k=new f}if(!N)B=0,q=0,E=0,L=0;let O=Y.extractPoints(U),C=O.shape,i=O.holes;if(!x7.isClockWise(C)){C=C.reverse();for(let q0=0,V=i.length;q0<V;q0++){let w=i[q0];if(x7.isClockWise(w))i[q0]=w.reverse()}}function l(q0){let y=q0[0];for(let v=1;v<=q0.length;v++){let p=v%q0.length,b=q0[p],h=b.x-y.x,u=b.y-y.y,I=h*h+u*u,n=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(y.x),Math.abs(y.y)),o=0.000000000000000000010000000000000001*n*n;if(I<=o){q0.splice(p,1),v--;continue}y=b}}l(C),i.forEach(l);let U0=i.length,m=C;for(let q0=0;q0<U0;q0++){let V=i[q0];C=C.concat(V)}function Q0(q0,V,w){if(!V)i0("ExtrudeGeometry: vec does not exist");return q0.clone().addScaledVector(V,w)}let X0=C.length;function J0(q0,V,w){let y,v,p,b=q0.x-V.x,h=q0.y-V.y,u=w.x-q0.x,I=w.y-q0.y,n=b*b+h*h,o=b*I-h*u;if(Math.abs(o)>Number.EPSILON){let d=Math.sqrt(n),M=Math.sqrt(u*u+I*I),R=V.x-h/d,j=V.y+b/d,g=w.x-I/M,a=w.y+u/M,H0=((g-R)*I-(a-j)*u)/(b*I-h*u);y=R+b*H0-q0.x,v=j+h*H0-q0.y;let E0=y*y+v*v;if(E0<=2)return new R0(y,v);else p=Math.sqrt(E0/2)}else{let d=!1;if(b>Number.EPSILON){if(u>Number.EPSILON)d=!0}else if(b<-Number.EPSILON){if(u<-Number.EPSILON)d=!0}else if(Math.sign(h)===Math.sign(I))d=!0;if(d)y=-h,v=b,p=Math.sqrt(n);else y=b,v=h,p=Math.sqrt(n/2)}return new R0(y/p,v/p)}let L0=[];for(let q0=0,V=m.length,w=V-1,y=q0+1;q0<V;q0++,w++,y++){if(w===V)w=0;if(y===V)y=0;L0[q0]=J0(m[q0],m[w],m[y])}let W0=[],r,N0=L0.concat();for(let q0=0,V=U0;q0<V;q0++){let w=i[q0];r=[];for(let y=0,v=w.length,p=v-1,b=y+1;y<v;y++,p++,b++){if(p===v)p=0;if(b===v)b=0;r[y]=J0(w[y],w[p],w[b])}W0.push(r),N0=N0.concat(r)}let P0;if(B===0)P0=x7.triangulateShape(m,i);else{let q0=[],V=[];for(let w=0;w<B;w++){let y=w/B,v=q*Math.cos(y*Math.PI/2),p=E*Math.sin(y*Math.PI/2)+L;for(let b=0,h=m.length;b<h;b++){let u=Q0(m[b],L0[b],p);if(O0(u.x,u.y,-v),y===0)q0.push(u)}for(let b=0,h=U0;b<h;b++){let u=i[b];r=W0[b];let I=[];for(let n=0,o=u.length;n<o;n++){let d=Q0(u[n],r[n],p);if(O0(d.x,d.y,-v),y===0)I.push(d)}if(y===0)V.push(I)}}P0=x7.triangulateShape(q0,V)}let y0=P0.length,Z1=E+L;for(let q0=0;q0<X0;q0++){let V=N?Q0(C[q0],N0[q0],Z1):C[q0];if(!T)O0(V.x,V.y,0);else S.copy(z.normals[0]).multiplyScalar(V.x),_.copy(z.binormals[0]).multiplyScalar(V.y),k.copy(A[0]).add(S).add(_),O0(k.x,k.y,k.z)}for(let q0=1;q0<=G;q0++)for(let V=0;V<X0;V++){let w=N?Q0(C[V],N0[V],Z1):C[V];if(!T)O0(w.x,w.y,X/G*q0);else S.copy(z.normals[q0]).multiplyScalar(w.x),_.copy(z.binormals[q0]).multiplyScalar(w.y),k.copy(A[q0]).add(S).add(_),O0(k.x,k.y,k.z)}for(let q0=B-1;q0>=0;q0--){let V=q0/B,w=q*Math.cos(V*Math.PI/2),y=E*Math.sin(V*Math.PI/2)+L;for(let v=0,p=m.length;v<p;v++){let b=Q0(m[v],L0[v],y);O0(b.x,b.y,X+w)}for(let v=0,p=i.length;v<p;v++){let b=i[v];r=W0[v];for(let h=0,u=b.length;h<u;h++){let I=Q0(b[h],r[h],y);if(!T)O0(I.x,I.y,X+w);else O0(I.x,I.y+A[G-1].y,A[G-1].x+w)}}}d0(),K0();function d0(){let q0=K.length/3;if(N){let V=0,w=X0*V;for(let y=0;y<y0;y++){let v=P0[y];D0(v[2]+w,v[1]+w,v[0]+w)}V=G+B*2,w=X0*V;for(let y=0;y<y0;y++){let v=P0[y];D0(v[0]+w,v[1]+w,v[2]+w)}}else{for(let V=0;V<y0;V++){let w=P0[V];D0(w[2],w[1],w[0])}for(let V=0;V<y0;V++){let w=P0[V];D0(w[0]+X0*G,w[1]+X0*G,w[2]+X0*G)}}$.addGroup(q0,K.length/3-q0,0)}function K0(){let q0=K.length/3,V=0;F0(m,V),V+=m.length;for(let w=0,y=i.length;w<y;w++){let v=i[w];F0(v,V),V+=v.length}$.addGroup(q0,K.length/3-q0,1)}function F0(q0,V){let w=q0.length;while(--w>=0){let y=w,v=w-1;if(v<0)v=q0.length-1;for(let p=0,b=G+B*2;p<b;p++){let h=X0*p,u=X0*(p+1),I=V+y+h,n=V+v+h,o=V+v+u,d=V+y+u;_0(I,n,o,d)}}}function O0(q0,V,w){H.push(q0),H.push(V),H.push(w)}function D0(q0,V,w){z0(q0),z0(V),z0(w);let y=K.length/3,v=F.generateTopUV($,K,y-3,y-2,y-1);o0(v[0]),o0(v[1]),o0(v[2])}function _0(q0,V,w,y){z0(q0),z0(V),z0(y),z0(V),z0(w),z0(y);let v=K.length/3,p=F.generateSideWallUV($,K,v-6,v-3,v-2,v-1);o0(p[0]),o0(p[1]),o0(p[3]),o0(p[1]),o0(p[2]),o0(p[3])}function z0(q0){K.push(H[q0*3+0]),K.push(H[q0*3+1]),K.push(H[q0*3+2])}function o0(q0){Z.push(q0.x),Z.push(q0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return OW(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,W=J.shapes.length;Z<W;Z++){let Y=Q[J.shapes[Z]];$.push(Y)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new d2[K.type]().fromJSON(K);return new g6($,J.options)}}var LW={generateTopUV:function(J,Q,$,K,Z){let W=Q[$*3],Y=Q[$*3+1],H=Q[K*3],U=Q[K*3+1],G=Q[Z*3],X=Q[Z*3+1];return[new R0(W,Y),new R0(H,U),new R0(G,X)]},generateSideWallUV:function(J,Q,$,K,Z,W){let Y=Q[$*3],H=Q[$*3+1],U=Q[$*3+2],G=Q[K*3],X=Q[K*3+1],N=Q[K*3+2],q=Q[Z*3],E=Q[Z*3+1],L=Q[Z*3+2],B=Q[W*3],D=Q[W*3+1],F=Q[W*3+2];if(Math.abs(H-X)<Math.abs(Y-G))return[new R0(Y,1-U),new R0(G,1-N),new R0(q,1-L),new R0(B,1-F)];else return[new R0(H,1-U),new R0(X,1-N),new R0(E,1-L),new R0(D,1-F)]}};function OW(J,Q,$){if($.shapes=[],Array.isArray(J))for(let K=0,Z=J.length;K<Z;K++){let W=J[K];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class B5 extends T8{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,K=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(K,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new B5(J.radius,J.detail)}}class C5 extends C1{constructor(J=[new R0(0,-0.5),new R0(0.5,0),new R0(0,0.5)],Q=12,$=0,K=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:K},Q=Math.floor(Q),K=J1(K,0,Math.PI*2);let Z=[],W=[],Y=[],H=[],U=[],G=1/Q,X=new f,N=new R0,q=new f,E=new f,L=new f,B=0,D=0;for(let F=0;F<=J.length-1;F++)switch(F){case 0:B=J[F+1].x-J[F].x,D=J[F+1].y-J[F].y,q.x=D*1,q.y=-B,q.z=D*0,L.copy(q),q.normalize(),H.push(q.x,q.y,q.z);break;case J.length-1:H.push(L.x,L.y,L.z);break;default:B=J[F+1].x-J[F].x,D=J[F+1].y-J[F].y,q.x=D*1,q.y=-B,q.z=D*0,E.copy(q),q.x+=L.x,q.y+=L.y,q.z+=L.z,q.normalize(),H.push(q.x,q.y,q.z),L.copy(E)}for(let F=0;F<=Q;F++){let A=$+F*G*K,T=Math.sin(A),z=Math.cos(A);for(let _=0;_<=J.length-1;_++){X.x=J[_].x*T,X.y=J[_].y,X.z=J[_].x*z,W.push(X.x,X.y,X.z),N.x=F/Q,N.y=_/(J.length-1),Y.push(N.x,N.y);let S=H[3*_+0]*T,k=H[3*_+1],O=H[3*_+0]*z;U.push(S,k,O)}}for(let F=0;F<Q;F++)for(let A=0;A<J.length-1;A++){let T=A+F*J.length,z=T,_=T+J.length,S=T+J.length+1,k=T+1;Z.push(z,_,k),Z.push(S,k,_)}this.setIndex(Z),this.setAttribute("position",new a0(W,3)),this.setAttribute("uv",new a0(Y,2)),this.setAttribute("normal",new a0(U,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new C5(J.points,J.segments,J.phiStart,J.phiLength)}}class P5 extends T8{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],K=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,K,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new P5(J.radius,J.detail)}}class M1 extends C1{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,W=Q/2,Y=Math.floor($),H=Math.floor(K),U=Y+1,G=H+1,X=J/Y,N=Q/H,q=[],E=[],L=[],B=[];for(let D=0;D<G;D++){let F=D*N-W;for(let A=0;A<U;A++){let T=A*X-Z;E.push(T,-F,0),L.push(0,0,1),B.push(A/Y),B.push(1-D/H)}}for(let D=0;D<H;D++)for(let F=0;F<Y;F++){let A=F+U*D,T=F+U*(D+1),z=F+1+U*(D+1),_=F+1+U*D;q.push(A,T,_),q.push(T,z,_)}this.setIndex(q),this.setAttribute("position",new a0(E,3)),this.setAttribute("normal",new a0(L,3)),this.setAttribute("uv",new a0(B,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M1(J.width,J.height,J.widthSegments,J.heightSegments)}}class k8 extends C1{constructor(J=0.5,Q=1,$=32,K=1,Z=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:W},$=Math.max(3,$),K=Math.max(1,K);let Y=[],H=[],U=[],G=[],X=J,N=(Q-J)/K,q=new f,E=new R0;for(let L=0;L<=K;L++){for(let B=0;B<=$;B++){let D=Z+B/$*W;q.x=X*Math.cos(D),q.y=X*Math.sin(D),H.push(q.x,q.y,q.z),U.push(0,0,1),E.x=(q.x/Q+1)/2,E.y=(q.y/Q+1)/2,G.push(E.x,E.y)}X+=N}for(let L=0;L<K;L++){let B=L*($+1);for(let D=0;D<$;D++){let F=D+B,A=F,T=F+$+1,z=F+$+2,_=F+1;Y.push(A,T,_),Y.push(T,z,_)}}this.setIndex(Y),this.setAttribute("position",new a0(H,3)),this.setAttribute("normal",new a0(U,3)),this.setAttribute("uv",new a0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k8(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class S8 extends C1{constructor(J=new d7([new R0(0,0.5),new R0(-0.5,-0.5),new R0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],K=[],Z=[],W=[],Y=0,H=0;if(Array.isArray(J)===!1)U(J);else for(let G=0;G<J.length;G++)U(J[G]),this.addGroup(Y,H,G),Y+=H,H=0;this.setIndex($),this.setAttribute("position",new a0(K,3)),this.setAttribute("normal",new a0(Z,3)),this.setAttribute("uv",new a0(W,2));function U(G){let X=K.length/3,N=G.extractPoints(Q),q=N.shape,E=N.holes;if(x7.isClockWise(q)===!1)q=q.reverse();for(let B=0,D=E.length;B<D;B++){let F=E[B];if(x7.isClockWise(F)===!0)E[B]=F.reverse()}let L=x7.triangulateShape(q,E);for(let B=0,D=E.length;B<D;B++){let F=E[B];q=q.concat(F)}for(let B=0,D=q.length;B<D;B++){let F=q[B];K.push(F.x,F.y,0),Z.push(0,0,1),W.push(F.x,F.y)}for(let B=0,D=L.length;B<D;B++){let F=L[B],A=F[0]+X,T=F[1]+X,z=F[2]+X;$.push(A,T,z),H+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return zW(Q,J)}static fromJSON(J,Q){let $=[];for(let K=0,Z=J.shapes.length;K<Z;K++){let W=Q[J.shapes[K]];$.push(W)}return new S8($,J.curveSegments)}}function zW(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let Z=J[$];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class G1 extends C1{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,W=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:W,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let H=Math.min(W+Y,Math.PI),U=0,G=[],X=new f,N=new f,q=[],E=[],L=[],B=[];for(let D=0;D<=$;D++){let F=[],A=D/$,T=W+A*Y,z=J*Math.cos(T),_=Math.sqrt(J*J-z*z),S=0;if(D===0&&W===0)S=0.5/Q;else if(D===$&&H===Math.PI)S=-0.5/Q;for(let k=0;k<=Q;k++){let O=k/Q,C=K+O*Z;X.x=-_*Math.cos(C),X.y=z,X.z=_*Math.sin(C),E.push(X.x,X.y,X.z),N.copy(X).normalize(),L.push(N.x,N.y,N.z),B.push(O+S,1-A),F.push(U++)}G.push(F)}for(let D=0;D<$;D++)for(let F=0;F<Q;F++){let A=G[D][F+1],T=G[D][F],z=G[D+1][F],_=G[D+1][F+1];if(D!==0||W>0)q.push(A,T,_);if(D!==$-1||H<Math.PI)q.push(T,z,_)}this.setIndex(q),this.setAttribute("position",new a0(E,3)),this.setAttribute("normal",new a0(L,3)),this.setAttribute("uv",new a0(B,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G1(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class M7 extends C1{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2,W=0,Y=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z,thetaStart:W,thetaLength:Y},$=Math.floor($),K=Math.floor(K);let H=[],U=[],G=[],X=[],N=new f,q=new f,E=new f;for(let L=0;L<=$;L++){let B=W+L/$*Y;for(let D=0;D<=K;D++){let F=D/K*Z;q.x=(J+Q*Math.cos(B))*Math.cos(F),q.y=(J+Q*Math.cos(B))*Math.sin(F),q.z=Q*Math.sin(B),U.push(q.x,q.y,q.z),N.x=J*Math.cos(F),N.y=J*Math.sin(F),E.subVectors(q,N).normalize(),G.push(E.x,E.y,E.z),X.push(D/K),X.push(L/$)}}for(let L=1;L<=$;L++)for(let B=1;B<=K;B++){let D=(K+1)*L+B-1,F=(K+1)*(L-1)+B-1,A=(K+1)*(L-1)+B,T=(K+1)*L+B;H.push(D,F,T),H.push(F,A,T)}this.setIndex(H),this.setAttribute("position",new a0(U,3)),this.setAttribute("normal",new a0(G,3)),this.setAttribute("uv",new a0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M7(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class I5 extends C1{constructor(J=1,Q=0.4,$=64,K=8,Z=2,W=3){super();this.type="TorusKnotGeometry",this.parameters={radius:J,tube:Q,tubularSegments:$,radialSegments:K,p:Z,q:W},$=Math.floor($),K=Math.floor(K);let Y=[],H=[],U=[],G=[],X=new f,N=new f,q=new f,E=new f,L=new f,B=new f,D=new f;for(let A=0;A<=$;++A){let T=A/$*Z*Math.PI*2;F(T,Z,W,J,q),F(T+0.01,Z,W,J,E),B.subVectors(E,q),D.addVectors(E,q),L.crossVectors(B,D),D.crossVectors(L,B),L.normalize(),D.normalize();for(let z=0;z<=K;++z){let _=z/K*Math.PI*2,S=-Q*Math.cos(_),k=Q*Math.sin(_);X.x=q.x+(S*D.x+k*L.x),X.y=q.y+(S*D.y+k*L.y),X.z=q.z+(S*D.z+k*L.z),H.push(X.x,X.y,X.z),N.subVectors(X,q).normalize(),U.push(N.x,N.y,N.z),G.push(A/$),G.push(z/K)}}for(let A=1;A<=$;A++)for(let T=1;T<=K;T++){let z=(K+1)*(A-1)+(T-1),_=(K+1)*A+(T-1),S=(K+1)*A+T,k=(K+1)*(A-1)+T;Y.push(z,_,k),Y.push(_,S,k)}this.setIndex(Y),this.setAttribute("position",new a0(H,3)),this.setAttribute("normal",new a0(U,3)),this.setAttribute("uv",new a0(G,2));function F(A,T,z,_,S){let k=Math.cos(A),O=Math.sin(A),C=z/T*A,i=Math.cos(C);S.x=_*(2+i)*0.5*k,S.y=_*(2+i)*O*0.5,S.z=_*Math.sin(C)*0.5}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new I5(J.radius,J.tube,J.tubularSegments,J.radialSegments,J.p,J.q)}}function p6(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(tQ(Z))if(Z.isRenderTargetTexture)s0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(tQ(Z[0])){let W=[];for(let Y=0,H=Z.length;Y<H;Y++)W[Y]=Z[Y].clone();Q[$][K]=W}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function t1(J){let Q={};for(let $=0;$<J.length;$++){let K=p6(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function tQ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function BW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function YJ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return Y1.workingColorSpace}var q3={clone:p6,merge:t1},CW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class V7 extends u7{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CW,this.fragmentShader=PW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=p6(J.uniforms),this.uniformsGroups=BW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let W=this.uniforms[K].value;if(W&&W.isTexture)Q.uniforms[K]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[K]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[K]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[K]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[K]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[K]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[K]={type:"m4",value:W.toArray()};else Q.uniforms[K]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new n0().setHex(K.value);break;case"v2":this.uniforms[$].value=new R0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new f().fromArray(K.value);break;case"v4":this.uniforms[$].value=new y1().fromArray(K.value);break;case"m3":this.uniforms[$].value=new r0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new X1().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class HJ extends V7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class e0 extends u7{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Q6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class UJ extends u7{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class XJ extends u7{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function N8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function m2(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class m6{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let W;Q:{K:if(!(J<K)){for(let Y=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(Z=K,K=Q[++$],J<K)break J}W=Q.length;break Q}if(!(J>=Z)){let Y=Q[1];if(J<Y)$=2,Z=Y;for(let H=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===H)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}W=$,$=0;break Q}break $}while($<W){let Y=$+W>>>1;if(J<Q[Y])W=Y;else $=Y+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let W=0;W!==K;++W)Q[W]=$[Z+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class GJ extends m6{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,W=J+1,Y=K[Z],H=K[W];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,Y=2*Q-$;break;case 2402:Z=K.length-2,Y=Q+K[Z]-K[Z+1];break;default:Z=J,Y=$}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,H=2*$-Q;break;case 2402:W=1,H=$+K[1]-K[0];break;default:W=J-1,H=Q}let U=($-Q)*0.5,G=this.valueSize;this._weightPrev=U/(Q-Y),this._weightNext=U/(H-$),this._offsetPrev=Z*G,this._offsetNext=W*G}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,G=this._offsetPrev,X=this._offsetNext,N=this._weightPrev,q=this._weightNext,E=($-Q)/(K-Q),L=E*E,B=L*E,D=-N*B+2*N*L-N*E,F=(1+N)*B+(-1.5-2*N)*L+(-0.5+N)*E+1,A=(-1-q)*B+(1.5+q)*L+0.5*E,T=q*B-q*L;for(let z=0;z!==Y;++z)Z[z]=D*W[G+z]+F*W[U+z]+A*W[H+z]+T*W[X+z];return Z}}class qJ extends m6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,G=($-Q)/(K-Q),X=1-G;for(let N=0;N!==Y;++N)Z[N]=W[U+N]*X+W[H+N]*G;return Z}}class FJ extends m6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class NJ extends m6{interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=J*Y,U=H-Y,G=this.inTangents,X=this.outTangents;if(!G||!X){let E=($-Q)/(K-Q),L=1-E;for(let B=0;B!==Y;++B)Z[B]=W[U+B]*L+W[H+B]*E;return Z}let N=Y*2,q=J-1;for(let E=0;E!==Y;++E){let L=W[U+E],B=W[H+E],D=q*N+E*2,F=X[D],A=X[D+1],T=J*N+E*2,z=G[T],_=G[T+1],S=AW($,Q,F,z,K);Z[E]=F3(S,L,A,_,B)}return Z}}function F3(J,Q,$,K,Z){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*K+J*J*J*Z}function IW(J,Q,$,K,Z){let W=1-J;return 3*W*W*($-Q)+6*W*J*(K-$)+3*J*J*(Z-K)}function AW(J,Q,$,K,Z){let W=(J-Q)/(Z-Q);for(let Y=0;Y<8;Y++){let H=F3(W,Q,$,K,Z)-J;if(Math.abs(H)<0.0000000001)break;let U=IW(W,Q,$,K,Z);if(Math.abs(U)<0.0000000001)break;W=Math.max(0,Math.min(1,W-H/U))}return W}class L7{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=N8(Q,this.TimeBufferType),this.values=N8($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:N8(J.times,Array),values:N8(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(m2(J.settings))$.settings={inTangents:N8(J.settings.inTangents,Array),outTangents:N8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new FJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new qJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new GJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new NJ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return s0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(m2(this.settings))eQ(this.settings.inTangents,J),eQ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,W=K-1;while(Z!==K&&$[Z]<J)++Z;while(W!==-1&&$[W]>Q)--W;if(++W,Z!==0||W!==K){if(Z>=W)W=Math.max(W,1),Z=W-1;let Y=this.getValueSize();this.times=$.slice(Z,W),this.values=this.values.slice(Z*Y,W*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)i0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)i0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let Y=0;Y!==Z;Y++){let H=$[Y];if(typeof H==="number"&&isNaN(H)){i0("KeyframeTrack: Time is not a valid number.",this,Y,H),J=!1;break}if(W!==null&&W>H){i0("KeyframeTrack: Out of order keys.",this,Y,H,W),J=!1;break}W=H}if(K!==void 0){if(NZ(K))for(let Y=0,H=K.length;Y!==H;++Y){let U=K[Y];if(isNaN(U)){i0("KeyframeTrack: Value is not a valid number.",this,Y,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,W=1;for(let Y=1;Y<Z;++Y){let H=!1,U=J[Y],G=J[Y+1];if(U!==G&&(Y!==1||U!==J[0]))if(!K){let X=Y*$,N=X-$,q=X+$;for(let E=0;E!==$;++E){let L=Q[X+E];if(L!==Q[N+E]||L!==Q[q+E]){H=!0;break}}}else H=!0;if(H){if(Y!==W){J[W]=J[Y];let X=Y*$,N=W*$;for(let q=0;q!==$;++q)Q[N+q]=Q[X+q]}++W}}if(Z>0){J[W]=J[Z];for(let Y=Z*$,H=W*$,U=0;U!==$;++U)Q[H+U]=Q[Y+U];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,m2(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function eQ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}L7.prototype.ValueTypeName="";L7.prototype.TimeBufferType=Float32Array;L7.prototype.ValueBufferType=Float32Array;L7.prototype.DefaultInterpolation=2301;class l6 extends L7{constructor(J,Q,$){super(J,Q,$)}}l6.prototype.ValueTypeName="bool";l6.prototype.ValueBufferType=Array;l6.prototype.DefaultInterpolation=2300;l6.prototype.InterpolantFactoryMethodLinear=void 0;l6.prototype.InterpolantFactoryMethodSmooth=void 0;class DJ extends L7{constructor(J,Q,$,K){super(J,Q,$,K)}}DJ.prototype.ValueTypeName="color";class EJ extends L7{constructor(J,Q,$,K){super(J,Q,$,K)}}EJ.prototype.ValueTypeName="number";class RJ extends m6{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,H=($-Q)/(K-Q),U=J*Y;for(let G=U+Y;U!==G;U+=4)Y7.slerpFlat(Z,0,W,U-Y,W,U,H);return Z}}class a9 extends L7{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new RJ(this.times,this.values,this.getValueSize(),J)}}a9.prototype.ValueTypeName="quaternion";a9.prototype.InterpolantFactoryMethodSmooth=void 0;class u6 extends L7{constructor(J,Q,$){super(J,Q,$)}}u6.prototype.ValueTypeName="string";u6.prototype.ValueBufferType=Array;u6.prototype.DefaultInterpolation=2300;u6.prototype.InterpolantFactoryMethodLinear=void 0;u6.prototype.InterpolantFactoryMethodSmooth=void 0;class MJ extends L7{constructor(J,Q,$,K){super(J,Q,$,K)}}MJ.prototype.ValueTypeName="vector";class VJ{constructor(J,Q,$){let K=this,Z=!1,W=0,Y=0,H=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(G){if(Y++,Z===!1){if(K.onStart!==void 0)K.onStart(G,W,Y)}Z=!0},this.itemEnd=function(G){if(W++,K.onProgress!==void 0)K.onProgress(G,W,Y);if(W===Y){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(G){if(K.onError!==void 0)K.onError(G)},this.resolveURL=function(G){if(G=G.normalize("NFC"),H)return H(G);return G},this.setURLModifier=function(G){return H=G,this},this.addHandler=function(G,X){return U.push(G,X),this},this.removeHandler=function(G){let X=U.indexOf(G);if(X!==-1)U.splice(X,2);return this},this.getHandler=function(G){for(let X=0,N=U.length;X<N;X+=2){let q=U[X],E=U[X+1];if(q.global)q.lastIndex=0;if(q.test(G))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var N3=new VJ;class LJ{constructor(J){if(this.manager=J!==void 0?J:N3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}LJ.DEFAULT_MATERIAL_NAME="__DEFAULT";class A5 extends E1{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new n0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class j8 extends A5{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(E1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var l2=new X1,J$=new f,Q$=new f;class r9{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new X1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new M5,this._frameExtents=new R0(1,1),this._viewportCount=1,this._viewports=[new y1(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;J$.setFromMatrixPosition(J.matrixWorld),Q.position.copy(J$),Q$.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(Q$),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,K){l2.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(l2,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,W=K?K.z/Z.x:1,Y=K?K.w/Z.y:1,H=K?K.x/Z.x:0,U=K?K.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+H,0,0.5*Y,0,0.5*Y+U,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+H,0,0.5*Y,0,0.5*Y+U,0,0,0.5,0.5,0,0,0,1);Q.multiply(l2)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var L9=new f,O9=new Y7,b7=new f;class t9 extends E1{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new X1,this.projectionMatrix=new X1,this.projectionMatrixInverse=new X1,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(L9,O9,b7),b7.x===1&&b7.y===1&&b7.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L9,O9,b7.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(L9,O9,b7),b7.x===1&&b7.y===1&&b7.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L9,O9,b7.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var D6=new f,$$=new R0,K$=new R0;class u1 extends t9{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=V8*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(a8*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return V8*2*Math.atan(Math.tan(a8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){D6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(D6.x,D6.y).multiplyScalar(-J/D6.z),D6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(D6.x,D6.y).multiplyScalar(-J/D6.z)}getViewSize(J,Q){return this.getViewBounds(J,$$,K$),Q.subVectors(K$,$$)}setViewOffset(J,Q,$,K,Z,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(a8*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:U}=W;Z+=W.offsetX*K/H,Q-=W.offsetY*$/U,K*=W.width/H,$*=W.height/U}let Y=this.filmOffset;if(Y!==0)Z+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class D3 extends r9{constructor(){super(new u1(90,1,0.5,500));this.isPointLightShadow=!0}}class k7 extends A5{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new D3}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class _5 extends t9{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,W=$+J,Y=K+Q,H=K-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=U*this.view.offsetX,W=Z+U*this.view.width,Y-=G*this.view.offsetY,H=Y-G*this.view.height}this.projectionMatrix.makeOrthographic(Z,W,Y,H,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class E3 extends r9{constructor(){super(new _5(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class w8 extends A5{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(E1.DEFAULT_UP),this.updateMatrix(),this.target=new E1,this.shadow=new E3}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var D8=-90,E8=1;class OJ extends E1{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new u1(D8,E8,J,Q);K.layers=this.layers,this.add(K);let Z=new u1(D8,E8,J,Q);Z.layers=this.layers,this.add(Z);let W=new u1(D8,E8,J,Q);W.layers=this.layers,this.add(W);let Y=new u1(D8,E8,J,Q);Y.layers=this.layers,this.add(Y);let H=new u1(D8,E8,J,Q);H.layers=this.layers,this.add(H);let U=new u1(D8,E8,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,W,Y,H]=Q;for(let U of Q)this.remove(U);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,W,Y,H,U,G]=this.children,X=J.getRenderTarget(),N=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),E=J.xr.enabled;J.xr.enabled=!1;let L=$.texture.generateMipmaps;$.texture.generateMipmaps=!1;let B=!1;if(J.isWebGLRenderer===!0)B=J.state.buffers.depth.getReversed();else B=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,3,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,4,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),$.texture.generateMipmaps=L,J.setRenderTarget($,5,K),B&&J.autoClear===!1)J.clearDepth();J.render(Q,G),J.setRenderTarget(X,N,q),J.xr.enabled=E,$.texture.needsPMREMUpdate=!0}}class zJ extends u1{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var BJ="\\[\\]\\.:\\/",_W=new RegExp("["+BJ+"]","g"),CJ="[^"+BJ+"]",TW="[^"+BJ.replace("\\.","")+"]",kW=/((?:WC+[\/:])*)/.source.replace("WC",CJ),SW=/(WCOD+)?/.source.replace("WCOD",TW),jW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",CJ),wW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",CJ),yW=new RegExp("^"+kW+SW+jW+wW+"$"),fW=["material","materials","bones","map"];class R3{constructor(J,Q,$){let K=$||O1.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class O1{constructor(J,Q,$){this.path=Q,this.parsedPath=$||O1.parseTrackName(Q),this.node=O1.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new O1(J,Q,$);else return new O1.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(_W,"")}static parseTrackName(J){let Q=yW.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(fW.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let W=0;W<Z.length;W++){let Y=Z[W];if(Y.name===Q||Y.uuid===Q)return Y;let H=$(Y.children);if(H)return H}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=O1.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){s0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let U=Q.objectIndex;switch($){case"materials":if(!J.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){i0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){i0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let G=0;G<J.length;G++)if(J[G].name===U){U=G;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){i0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){i0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){i0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(U!==void 0){if(J[U]===void 0){i0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let W=J[K];if(W===void 0){let U=Q.nodeName;i0("PropertyBinding: Trying to update property for track: "+U+"."+K+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){i0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}H=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=Z}else if(W.fromArray!==void 0&&W.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))H=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=K;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}O1.Composite=R3;O1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};O1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};O1.prototype.GetterByBindingType=[O1.prototype._getValue_direct,O1.prototype._getValue_array,O1.prototype._getValue_arrayElement,O1.prototype._getValue_toArray];O1.prototype.SetterByBindingTypeAndVersioning=[[O1.prototype._setValue_direct,O1.prototype._setValue_direct_setNeedsUpdate,O1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[O1.prototype._setValue_array,O1.prototype._setValue_array_setNeedsUpdate,O1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[O1.prototype._setValue_arrayElement,O1.prototype._setValue_arrayElement_setNeedsUpdate,O1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[O1.prototype._setValue_fromArray,O1.prototype._setValue_fromArray_setNeedsUpdate,O1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vq=new Float32Array(1);class T5{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=J1(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(J1(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class PJ{static{PJ.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}class e9 extends l7{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function IJ(J,Q,$,K){let Z=vW(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function vW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));if(typeof window<"u")if(window.__THREE__)s0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="186";function h3(){let J=null,Q=!1,$=null,K=null;function Z(W,Y){K=J.requestAnimationFrame(Z),$(W,Y)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function bW(J){let Q=new WeakMap;function $(H,U){let{array:G,usage:X}=H,N=G.byteLength,q=J.createBuffer();J.bindBuffer(U,q),J.bufferData(U,G,X),H.onUploadCallback();let E;if(G instanceof Float32Array)E=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)E=J.HALF_FLOAT;else if(G instanceof Uint16Array)if(H.isFloat16BufferAttribute)E=J.HALF_FLOAT;else E=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)E=J.SHORT;else if(G instanceof Uint32Array)E=J.UNSIGNED_INT;else if(G instanceof Int32Array)E=J.INT;else if(G instanceof Int8Array)E=J.BYTE;else if(G instanceof Uint8Array)E=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)E=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:q,type:E,bytesPerElement:G.BYTES_PER_ELEMENT,version:H.version,size:N}}function K(H,U,G){let{array:X,updateRanges:N}=U;if(J.bindBuffer(G,H),N.length===0)J.bufferSubData(G,0,X);else{N.sort((E,L)=>E.start-L.start);let q=0;for(let E=1;E<N.length;E++){let L=N[q],B=N[E];if(B.start<=L.start+L.count+1)L.count=Math.max(L.count,B.start+B.count-L.start);else++q,N[q]=B}N.length=q+1;for(let E=0,L=N.length;E<L;E++){let B=N[E];J.bufferSubData(G,B.start*X.BYTES_PER_ELEMENT,X,B.start,B.count)}U.clearUpdateRanges()}U.onUploadCallback()}function Z(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;let U=Q.get(H);if(U)J.deleteBuffer(U.buffer),Q.delete(H)}function Y(H,U){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let X=Q.get(H);if(!X||X.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let G=Q.get(H);if(G===void 0)Q.set(H,$(H,U));else if(G.version<H.version){if(G.size!==H.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(G.buffer,H,U),G.version=H.version}}return{get:Z,remove:W,update:Y}}var xW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hW=`#ifdef USE_ALPHAHASH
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
#endif`,gW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uW=`#ifdef USE_AOMAP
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
#endif`,dW=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cW=`#ifdef USE_BATCHING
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
#endif`,sW=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nW=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iW=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oW=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aW=`#ifdef USE_IRIDESCENCE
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
#endif`,rW=`#ifdef USE_BUMPMAP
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
#endif`,tW=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,QY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$Y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,KY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ZY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,YY=`#define PI 3.141592653589793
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
} // validated`,HY=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,UY=`vec3 transformedNormal = objectNormal;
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
#endif`,XY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NY="gl_FragColor = linearToOutputTexel( gl_FragColor );",DY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EY=`#ifdef USE_ENVMAP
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
#endif`,RY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,MY=`#ifdef USE_ENVMAP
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
#endif`,VY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LY=`#ifdef USE_ENVMAP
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
#endif`,OY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,CY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PY=`#ifdef USE_GRADIENTMAP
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
}`,IY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_Y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TY=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kY=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,SY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fY=`PhysicalMaterial material;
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
#endif`,vY=`uniform sampler2D dfgLUT;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
}`,bY=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xY=`#if defined( RE_IndirectDiffuse )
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
#endif`,hY=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gY=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,pY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nY=`#if defined( USE_POINTS_UV )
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
#endif`,iY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rY=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eY=`#ifdef USE_MORPHTARGETS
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
#endif`,JH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QH=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$H=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YH=`#ifdef USE_NORMALMAP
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
#endif`,HH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,NH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BH=`float getShadowMask() {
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
}`,CH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PH=`#ifdef USE_SKINNING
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
#endif`,IH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AH=`#ifdef USE_SKINNING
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
#endif`,_H=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jH=`#ifdef USE_TRANSMISSION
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
#endif`,wH=`#ifdef USE_TRANSMISSION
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
#endif`,yH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hH=`uniform sampler2D t2D;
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
}`,gH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pH=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uH=`#include <common>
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
}`,dH=`#if DEPTH_PACKING == 3200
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
}`,cH=`#define DISTANCE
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
}`,sH=`#define DISTANCE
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
}`,nH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oH=`uniform float scale;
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
}`,aH=`uniform vec3 diffuse;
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
}`,rH=`#include <common>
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
}`,tH=`uniform vec3 diffuse;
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
}`,eH=`#define LAMBERT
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
}`,JU=`#define LAMBERT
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
}`,QU=`#define MATCAP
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
}`,$U=`#define MATCAP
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
}`,KU=`#define NORMAL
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
}`,ZU=`#define NORMAL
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
}`,WU=`#define PHONG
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
}`,YU=`#define PHONG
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
}`,HU=`#define STANDARD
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
}`,UU=`#define STANDARD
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
}`,XU=`#define TOON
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
}`,GU=`#define TOON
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
}`,qU=`uniform float size;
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
}`,FU=`uniform vec3 diffuse;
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
}`,NU=`#include <common>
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
}`,DU=`uniform vec3 color;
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
}`,EU=`uniform float rotation;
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
}`,RU=`uniform vec3 diffuse;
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
}`,K1={alphahash_fragment:xW,alphahash_pars_fragment:hW,alphamap_fragment:gW,alphamap_pars_fragment:pW,alphatest_fragment:mW,alphatest_pars_fragment:lW,aomap_fragment:uW,aomap_pars_fragment:dW,batching_pars_vertex:cW,batching_vertex:sW,begin_vertex:nW,beginnormal_vertex:iW,bsdfs:oW,iridescence_fragment:aW,bumpmap_pars_fragment:rW,clipping_planes_fragment:tW,clipping_planes_pars_fragment:eW,clipping_planes_pars_vertex:JY,clipping_planes_vertex:QY,color_fragment:$Y,color_pars_fragment:KY,color_pars_vertex:ZY,color_vertex:WY,common:YY,cube_uv_reflection_fragment:HY,defaultnormal_vertex:UY,displacementmap_pars_vertex:XY,displacementmap_vertex:GY,emissivemap_fragment:qY,emissivemap_pars_fragment:FY,colorspace_fragment:NY,colorspace_pars_fragment:DY,envmap_fragment:EY,envmap_common_pars_fragment:RY,envmap_pars_fragment:MY,envmap_pars_vertex:VY,envmap_physical_pars_fragment:kY,envmap_vertex:LY,fog_vertex:OY,fog_pars_vertex:zY,fog_fragment:BY,fog_pars_fragment:CY,gradientmap_pars_fragment:PY,lightmap_pars_fragment:IY,lights_lambert_fragment:AY,lights_lambert_pars_fragment:_Y,lights_pars_begin:TY,lights_toon_fragment:SY,lights_toon_pars_fragment:jY,lights_phong_fragment:wY,lights_phong_pars_fragment:yY,lights_physical_fragment:fY,lights_physical_pars_fragment:vY,lights_fragment_begin:bY,lights_fragment_maps:xY,lights_fragment_end:hY,lightprobes_pars_fragment:gY,logdepthbuf_fragment:pY,logdepthbuf_pars_fragment:mY,logdepthbuf_pars_vertex:lY,logdepthbuf_vertex:uY,map_fragment:dY,map_pars_fragment:cY,map_particle_fragment:sY,map_particle_pars_fragment:nY,metalnessmap_fragment:iY,metalnessmap_pars_fragment:oY,morphinstance_vertex:aY,morphcolor_vertex:rY,morphnormal_vertex:tY,morphtarget_pars_vertex:eY,morphtarget_vertex:JH,normal_fragment_begin:QH,normal_fragment_maps:$H,normal_pars_fragment:KH,normal_pars_vertex:ZH,normal_vertex:WH,normalmap_pars_fragment:YH,clearcoat_normal_fragment_begin:HH,clearcoat_normal_fragment_maps:UH,clearcoat_pars_fragment:XH,iridescence_pars_fragment:GH,opaque_fragment:qH,packing:FH,premultiplied_alpha_fragment:NH,project_vertex:DH,dithering_fragment:EH,dithering_pars_fragment:RH,roughnessmap_fragment:MH,roughnessmap_pars_fragment:VH,shadowmap_pars_fragment:LH,shadowmap_pars_vertex:OH,shadowmap_vertex:zH,shadowmask_pars_fragment:BH,skinbase_vertex:CH,skinning_pars_vertex:PH,skinning_vertex:IH,skinnormal_vertex:AH,specularmap_fragment:_H,specularmap_pars_fragment:TH,tonemapping_fragment:kH,tonemapping_pars_fragment:SH,transmission_fragment:jH,transmission_pars_fragment:wH,uv_pars_fragment:yH,uv_pars_vertex:fH,uv_vertex:vH,worldpos_vertex:bH,background_vert:xH,background_frag:hH,backgroundCube_vert:gH,backgroundCube_frag:pH,cube_vert:mH,cube_frag:lH,depth_vert:uH,depth_frag:dH,distance_vert:cH,distance_frag:sH,equirect_vert:nH,equirect_frag:iH,linedashed_vert:oH,linedashed_frag:aH,meshbasic_vert:rH,meshbasic_frag:tH,meshlambert_vert:eH,meshlambert_frag:JU,meshmatcap_vert:QU,meshmatcap_frag:$U,meshnormal_vert:KU,meshnormal_frag:ZU,meshphong_vert:WU,meshphong_frag:YU,meshphysical_vert:HU,meshphysical_frag:UU,meshtoon_vert:XU,meshtoon_frag:GU,points_vert:qU,points_frag:FU,shadow_vert:NU,shadow_frag:DU,sprite_vert:EU,sprite_frag:RU},S0={common:{diffuse:{value:new n0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new r0}},envmap:{envMap:{value:null},envMapRotation:{value:new r0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new r0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new r0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new r0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new r0},normalScale:{value:new R0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new r0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new r0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new r0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new r0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new f},probesMax:{value:new f},probesResolution:{value:new f}},points:{diffuse:{value:new n0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0},uvTransform:{value:new r0}},sprite:{diffuse:{value:new n0(16777215)},opacity:{value:1},center:{value:new R0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}}},s7={basic:{uniforms:t1([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.fog]),vertexShader:K1.meshbasic_vert,fragmentShader:K1.meshbasic_frag},lambert:{uniforms:t1([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new n0(0)},envMapIntensity:{value:1}}]),vertexShader:K1.meshlambert_vert,fragmentShader:K1.meshlambert_frag},phong:{uniforms:t1([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new n0(0)},specular:{value:new n0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K1.meshphong_vert,fragmentShader:K1.meshphong_frag},standard:{uniforms:t1([S0.common,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.roughnessmap,S0.metalnessmap,S0.fog,S0.lights,{emissive:{value:new n0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K1.meshphysical_vert,fragmentShader:K1.meshphysical_frag},toon:{uniforms:t1([S0.common,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.gradientmap,S0.fog,S0.lights,{emissive:{value:new n0(0)}}]),vertexShader:K1.meshtoon_vert,fragmentShader:K1.meshtoon_frag},matcap:{uniforms:t1([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,{matcap:{value:null}}]),vertexShader:K1.meshmatcap_vert,fragmentShader:K1.meshmatcap_frag},points:{uniforms:t1([S0.points,S0.fog]),vertexShader:K1.points_vert,fragmentShader:K1.points_frag},dashed:{uniforms:t1([S0.common,S0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K1.linedashed_vert,fragmentShader:K1.linedashed_frag},depth:{uniforms:t1([S0.common,S0.displacementmap]),vertexShader:K1.depth_vert,fragmentShader:K1.depth_frag},normal:{uniforms:t1([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,{opacity:{value:1}}]),vertexShader:K1.meshnormal_vert,fragmentShader:K1.meshnormal_frag},sprite:{uniforms:t1([S0.sprite,S0.fog]),vertexShader:K1.sprite_vert,fragmentShader:K1.sprite_frag},background:{uniforms:{uvTransform:{value:new r0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K1.background_vert,fragmentShader:K1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new r0}},vertexShader:K1.backgroundCube_vert,fragmentShader:K1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K1.cube_vert,fragmentShader:K1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K1.equirect_vert,fragmentShader:K1.equirect_frag},distance:{uniforms:t1([S0.common,S0.displacementmap,{referencePosition:{value:new f},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:K1.distance_vert,fragmentShader:K1.distance_frag},shadow:{uniforms:t1([S0.lights,S0.fog,{color:{value:new n0(0)},opacity:{value:1}}]),vertexShader:K1.shadow_vert,fragmentShader:K1.shadow_frag}};s7.physical={uniforms:t1([s7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new r0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new r0},clearcoatNormalScale:{value:new R0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new r0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new r0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new r0},sheen:{value:0},sheenColor:{value:new n0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new r0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new r0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new r0},transmissionSamplerSize:{value:new R0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new r0},attenuationDistance:{value:0},attenuationColor:{value:new n0(0)},specularColor:{value:new n0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new r0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new r0},anisotropyVector:{value:new R0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new r0}}]),vertexShader:K1.meshphysical_vert,fragmentShader:K1.meshphysical_frag};var J2={r:0,b:0,g:0},MU=new X1,g3=new r0;g3.set(-1,0,0,0,1,0,0,0,1);function VU(J,Q,$,K,Z,W){let Y=new n0(0),H=Z===!0?0:1,U,G,X=null,N=0,q=null;function E(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let z=A.backgroundBlurriness>0;T=Q.get(T,z)}return T}function L(A){let T=!1,z=E(A);if(z===null)D(Y,H);else if(z&&z.isColor)D(z,1),T=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(_==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||T)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function B(A,T){let z=E(T);if(z&&(z.isCubeTexture||z.mapping===X5)){if(G===void 0)G=new M0(new K7(1,1,1),new V7({name:"BackgroundCubeMaterial",uniforms:p6(s7.backgroundCube.uniforms),vertexShader:s7.backgroundCube.vertexShader,fragmentShader:s7.backgroundCube.fragmentShader,side:Z7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(_,S,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(G);if(G.material.uniforms.envMap.value=z,G.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(MU.makeRotationFromEuler(T.backgroundRotation)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1)G.material.uniforms.backgroundRotation.value.premultiply(g3);if(G.material.toneMapped=Y1.getTransfer(z.colorSpace)!==_1,X!==z||N!==z.version||q!==J.toneMapping)G.material.needsUpdate=!0,X=z,N=z.version,q=J.toneMapping;G.layers.enableAll(),A.unshift(G,G.geometry,G.material,0,0,null)}else if(z&&z.isTexture){if(U===void 0)U=new M0(new M1(2,2),new V7({name:"BackgroundMaterial",uniforms:p6(s7.background.uniforms),vertexShader:s7.background.vertexShader,fragmentShader:s7.background.fragmentShader,side:z8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(U);if(U.material.uniforms.t2D.value=z,U.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,U.material.toneMapped=Y1.getTransfer(z.colorSpace)!==_1,z.matrixAutoUpdate===!0)z.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(z.matrix),X!==z||N!==z.version||q!==J.toneMapping)U.material.needsUpdate=!0,X=z,N=z.version,q=J.toneMapping;U.layers.enableAll(),A.unshift(U,U.geometry,U.material,0,0,null)}}function D(A,T){A.getRGB(J2,YJ(J)),$.buffers.color.setClear(J2.r,J2.g,J2.b,T,W)}function F(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return Y},setClearColor:function(A,T=1){Y.set(A),H=T,D(Y,H)},getClearAlpha:function(){return H},setClearAlpha:function(A){H=A,D(Y,H)},render:L,addToRenderList:B,dispose:F}}function LU(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=q(null),W=Z,Y=!1;function H(x,l,U0,m,Q0){let X0=!1,J0=N(x,m,U0,l);if(W!==J0)W=J0,G(W.object);if(X0=E(x,m,U0,Q0),X0)L(x,m,U0,Q0);if(Q0!==null)Q.update(Q0,J.ELEMENT_ARRAY_BUFFER);if(X0||Y){if(Y=!1,z(x,l,U0,m),Q0!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(Q0).buffer)}}function U(){return J.createVertexArray()}function G(x){return J.bindVertexArray(x)}function X(x){return J.deleteVertexArray(x)}function N(x,l,U0,m){let Q0=m.wireframe===!0,X0=K[l.id];if(X0===void 0)X0={},K[l.id]=X0;let J0=x.isInstancedMesh===!0?x.id:0,L0=X0[J0];if(L0===void 0)L0={},X0[J0]=L0;let W0=L0[U0.id];if(W0===void 0)W0={},L0[U0.id]=W0;let r=W0[Q0];if(r===void 0)r=q(U()),W0[Q0]=r;return r}function q(x){let l=[],U0=[],m=[];for(let Q0=0;Q0<$;Q0++)l[Q0]=0,U0[Q0]=0,m[Q0]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:l,enabledAttributes:U0,attributeDivisors:m,object:x,attributes:{},index:null}}function E(x,l,U0,m){let Q0=W.attributes,X0=l.attributes,J0=0,L0=U0.getAttributes();for(let W0 in L0)if(L0[W0].location>=0){let N0=Q0[W0],P0=X0[W0];if(P0===void 0){if(W0==="instanceMatrix"&&x.instanceMatrix)P0=x.instanceMatrix;if(W0==="instanceColor"&&x.instanceColor)P0=x.instanceColor}if(N0===void 0)return!0;if(N0.attribute!==P0)return!0;if(P0&&N0.data!==P0.data)return!0;J0++}if(W.attributesNum!==J0)return!0;if(W.index!==m)return!0;return!1}function L(x,l,U0,m){let Q0={},X0=l.attributes,J0=0,L0=U0.getAttributes();for(let W0 in L0)if(L0[W0].location>=0){let N0=X0[W0];if(N0===void 0){if(W0==="instanceMatrix"&&x.instanceMatrix)N0=x.instanceMatrix;if(W0==="instanceColor"&&x.instanceColor)N0=x.instanceColor}let P0={};if(P0.attribute=N0,N0&&N0.data)P0.data=N0.data;Q0[W0]=P0,J0++}W.attributes=Q0,W.attributesNum=J0,W.index=m}function B(){let x=W.newAttributes;for(let l=0,U0=x.length;l<U0;l++)x[l]=0}function D(x){F(x,0)}function F(x,l){let{newAttributes:U0,enabledAttributes:m,attributeDivisors:Q0}=W;if(U0[x]=1,m[x]===0)J.enableVertexAttribArray(x),m[x]=1;if(Q0[x]!==l)J.vertexAttribDivisor(x,l),Q0[x]=l}function A(){let{newAttributes:x,enabledAttributes:l}=W;for(let U0=0,m=l.length;U0<m;U0++)if(l[U0]!==x[U0])J.disableVertexAttribArray(U0),l[U0]=0}function T(x,l,U0,m,Q0,X0,J0){if(J0===!0)J.vertexAttribIPointer(x,l,U0,Q0,X0);else J.vertexAttribPointer(x,l,U0,m,Q0,X0)}function z(x,l,U0,m){B();let Q0=m.attributes,X0=U0.getAttributes(),J0=l.defaultAttributeValues;for(let L0 in X0){let W0=X0[L0];if(W0.location>=0){let r=Q0[L0];if(r===void 0){if(L0==="instanceMatrix"&&x.instanceMatrix)r=x.instanceMatrix;if(L0==="instanceColor"&&x.instanceColor)r=x.instanceColor}if(r!==void 0){let{normalized:N0,itemSize:P0}=r,y0=Q.get(r);if(y0===void 0)continue;let{buffer:Z1,type:d0,bytesPerElement:K0}=y0,F0=d0===J.INT||d0===J.UNSIGNED_INT||r.gpuType===Z4;if(r.isInterleavedBufferAttribute){let O0=r.data,D0=O0.stride,_0=r.offset;if(O0.isInstancedInterleavedBuffer){for(let z0=0;z0<W0.locationSize;z0++)F(W0.location+z0,O0.meshPerAttribute);if(x.isInstancedMesh!==!0&&m._maxInstanceCount===void 0)m._maxInstanceCount=O0.meshPerAttribute*O0.count}else for(let z0=0;z0<W0.locationSize;z0++)D(W0.location+z0);J.bindBuffer(J.ARRAY_BUFFER,Z1);for(let z0=0;z0<W0.locationSize;z0++)T(W0.location+z0,P0/W0.locationSize,d0,N0,D0*K0,(_0+P0/W0.locationSize*z0)*K0,F0)}else{if(r.isInstancedBufferAttribute){for(let O0=0;O0<W0.locationSize;O0++)F(W0.location+O0,r.meshPerAttribute);if(x.isInstancedMesh!==!0&&m._maxInstanceCount===void 0)m._maxInstanceCount=r.meshPerAttribute*r.count}else for(let O0=0;O0<W0.locationSize;O0++)D(W0.location+O0);J.bindBuffer(J.ARRAY_BUFFER,Z1);for(let O0=0;O0<W0.locationSize;O0++)T(W0.location+O0,P0/W0.locationSize,d0,N0,P0*K0,P0/W0.locationSize*O0*K0,F0)}}else if(J0!==void 0){let N0=J0[L0];if(N0!==void 0)switch(N0.length){case 2:J.vertexAttrib2fv(W0.location,N0);break;case 3:J.vertexAttrib3fv(W0.location,N0);break;case 4:J.vertexAttrib4fv(W0.location,N0);break;default:J.vertexAttrib1fv(W0.location,N0)}}}}A()}function _(){C();for(let x in K){let l=K[x];for(let U0 in l){let m=l[U0];for(let Q0 in m){let X0=m[Q0];for(let J0 in X0)X(X0[J0].object),delete X0[J0];delete m[Q0]}}delete K[x]}}function S(x){if(K[x.id]===void 0)return;let l=K[x.id];for(let U0 in l){let m=l[U0];for(let Q0 in m){let X0=m[Q0];for(let J0 in X0)X(X0[J0].object),delete X0[J0];delete m[Q0]}}delete K[x.id]}function k(x){for(let l in K){let U0=K[l];for(let m in U0){let Q0=U0[m];if(Q0[x.id]===void 0)continue;let X0=Q0[x.id];for(let J0 in X0)X(X0[J0].object),delete X0[J0];delete Q0[x.id]}}}function O(x){for(let l in K){let U0=K[l],m=x.isInstancedMesh===!0?x.id:0,Q0=U0[m];if(Q0===void 0)continue;for(let X0 in Q0){let J0=Q0[X0];for(let L0 in J0)X(J0[L0].object),delete J0[L0];delete Q0[X0]}if(delete U0[m],Object.keys(U0).length===0)delete K[l]}}function C(){if(i(),Y=!0,W===Z)return;W=Z,G(W.object)}function i(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:H,reset:C,resetDefaultState:i,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:O,releaseStatesOfProgram:k,initAttributes:B,enableAttribute:D,disableUnusedAttributes:A}}function OU(J,Q,$){let K;function Z(U){K=U}function W(U,G){J.drawArrays(K,U,G),$.update(G,K,1)}function Y(U,G,X){if(X===0)return;J.drawArraysInstanced(K,U,G,X),$.update(G,K,X)}function H(U,G,X){if(X===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,U,0,G,0,X);let q=0;for(let E=0;E<X;E++)q+=G[E];$.update(q,K,1)}this.setMode=Z,this.render=W,this.renderInstances=Y,this.renderMultiDraw=H}function zU(J,Q,$,K){let Z;function W(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let k=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function Y(k){if(k!==m7&&K.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(k){let O=k===p7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(k!==A7&&k!==$6&&!O&&K.convert(k)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(k){if(k==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";k="mediump"}if(k==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let G=$.precision!==void 0?$.precision:"highp",X=U(G);if(X!==G)s0("WebGLRenderer:",G,"not supported, using",X,"instead."),G=X;let N=$.logarithmicDepthBuffer===!0,q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control");if($.reversedDepthBuffer===!0&&q===!1)s0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let E=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),A=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),T=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),S=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:U,textureFormatReadable:Y,textureTypeReadable:H,precision:G,logarithmicDepthBuffer:N,reversedDepthBuffer:q,maxTextures:E,maxVertexTextures:L,maxTextureSize:B,maxCubemapSize:D,maxAttributes:F,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:z,maxSamples:_,samples:S}}function BU(J){let Q=this,$=null,K=0,Z=!1,W=!1,Y=new E7,H=new r0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(N,q){let E=N.length!==0||q||K!==0||Z;return Z=q,K=N.length,E},this.beginShadows=function(){W=!0,X(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(N,q){$=X(N,q,0)},this.setState=function(N,q,E){let{clippingPlanes:L,clipIntersection:B,clipShadows:D}=N,F=J.get(N);if(!Z||L===null||L.length===0||W&&!D)if(W)X(null);else G();else{let A=W?0:K,T=A*4,z=F.clippingState||null;U.value=z,z=X(L,q,T,E);for(let _=0;_!==T;++_)z[_]=$[_];F.clippingState=z,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=A}};function G(){if(U.value!==$)U.value=$,U.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function X(N,q,E,L){let B=N!==null?N.length:0,D=null;if(B!==0){if(D=U.value,L!==!0||D===null){let F=E+B*4,A=q.matrixWorldInverse;if(H.getNormalMatrix(A),D===null||D.length<F)D=new Float32Array(F);for(let T=0,z=E;T!==B;++T,z+=4)Y.copy(N[T]).applyMatrix4(A,H),Y.normal.toArray(D,z),D[z+3]=Y.constant}U.value=D,U.needsUpdate=!0}return Q.numPlanes=B,Q.numIntersection=0,D}}var f8=4,CU=6,PU=20,IU=256,k5=new _5,M3=new n0,AJ=null,_J=0,TJ=0,kJ=!1,AU=new f,d6=new f;class wJ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:W=256,position:Y=AU}=Z;AJ=this._renderer.getRenderTarget(),_J=this._renderer.getActiveCubeFace(),TJ=this._renderer.getActiveMipmapLevel(),kJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(W);let H=this._allocateTargets();if(H.depthBuffer=!0,this._sceneToCubeUV(J,$,K,H,Y),Q>0)this._blur(H,0,0,Q);return this._applyPMREM(H),this._cleanup(H),H}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=O3(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=L3(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._backgroundBox!==null)this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodMeshes.length;J++)this._lodMeshes[J].geometry.dispose()}_cleanup(J){this._renderer.setRenderTarget(AJ,_J,TJ),this._renderer.xr.enabled=kJ,J.scissorTest=!1,y8(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===C8||J.mapping===j6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);AJ=this._renderer.getRenderTarget(),_J=this._renderer.getActiveCubeFace(),TJ=this._renderer.getActiveMipmapLevel(),kJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:W7,minFilter:W7,generateMipmaps:!1,type:p7,format:m7,colorSpace:m4,depthBuffer:!1},K=V3(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=V3(J,Q,$);let{_lodMax:Z}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=_U(Z)),this._blurMaterial=kU(Z,J,Q),this._ggxMaterial=TU(Z,J,Q)}return K}_compileMaterial(J){let Q=new M0(new C1,J);this._renderer.compile(Q,k5)}_sceneToCubeUV(J,Q,$,K,Z){let H=new u1(90,1,Q,$),U=[1,-1,1,1,1,1],G=[1,1,1,-1,-1,-1],X=this._renderer,N=X.autoClear,q=X.toneMapping;if(X.getClearColor(M3),X.toneMapping=I7,X.autoClear=!1,X.state.buffers.depth.getReversed())X.setRenderTarget(K),X.clearDepth(),X.setRenderTarget(null);if(this._backgroundBox===null)this._backgroundBox=new M0(new K7,new P1({name:"PMREM.Background",side:Z7,depthWrite:!1,depthTest:!1}));let L=this._backgroundBox,B=L.material,D=!1,F=J.background;if(F){if(F.isColor)B.color.copy(F),J.background=null,D=!0}else B.color.copy(M3),D=!0;for(let A=0;A<6;A++){let T=A%3;if(T===0)H.up.set(0,U[A],0),H.position.set(Z.x,Z.y,Z.z),H.lookAt(Z.x+G[A],Z.y,Z.z);else if(T===1)H.up.set(0,0,U[A]),H.position.set(Z.x,Z.y,Z.z),H.lookAt(Z.x,Z.y+G[A],Z.z);else H.up.set(0,U[A],0),H.position.set(Z.x,Z.y,Z.z),H.lookAt(Z.x,Z.y,Z.z+G[A]);let z=this._cubeSize;if(y8(K,T*z,A>2?z:0,z,z),X.setRenderTarget(K),D)X.render(L,H);X.render(J,H)}X.toneMapping=q,X.autoClear=N,J.background=F}_textureToCubeUV(J,Q){let $=this._renderer,K=J.mapping===C8||J.mapping===j6;if(K){if(this._cubemapMaterial===null)this._cubemapMaterial=O3();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=L3();let Z=K?this._cubemapMaterial:this._equirectMaterial,W=this._lodMeshes[0];W.material=Z;let Y=Z.uniforms;Y.envMap.value=J;let H=this._cubeSize;y8(Q,0,0,3*H,2*H),$.setRenderTarget(Q),$.render(W,k5)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let K=this._lodMeshes.length;for(let Z=1;Z<K;Z++)this._applyGGXFilter(J,Z-1,Z);Q.autoClear=$}_applyGGXFilter(J,Q,$){let K=this._renderer,Z=this._pingPongRenderTarget,W=this._ggxMaterial,Y=this._lodMeshes[$];Y.material=W;let H=W.uniforms,U=$/(this._lodMeshes.length-1),G=Q/(this._lodMeshes.length-1),X=Math.sqrt(U*U-G*G),N=U*1.25,q=X*N,{_lodMax:E}=this,L=this._sizeLods[$],B=3*L*($>E-f8?$-E+f8:0),D=4*(this._cubeSize-L);H.envMap.value=J.texture,H.roughness.value=q,H.mipInt.value=E-Q,y8(Z,B,D,3*L,2*L),K.setRenderTarget(Z),K.render(Y,k5),H.envMap.value=Z.texture,H.roughness.value=0,H.mipInt.value=E-$,y8(J,B,D,3*L,2*L),K.setRenderTarget(J),K.render(Y,k5)}_blur(J,Q,$,K){let Z=this._pingPongRenderTarget,W=Math.min(K,Math.PI)/Math.SQRT2;this._blurPass(J,Z,Q,$,W),this._blurPass(Z,J,$,$,W)}_blurPass(J,Q,$,K,Z){let W=this._renderer,Y=this._blurMaterial,H=this._lodMeshes[K];H.material=Y;let U=Y.uniforms;U.envMap.value=J.texture,U.sigma.value=Z,U.mipInt.value=this._lodMax-$;let G=this._sizeLods[K],X=3*G*(K>this._lodMax-f8?K-this._lodMax+f8:0),N=4*(this._cubeSize-G);y8(Q,X,N,3*G,2*G),W.setRenderTarget(Q),W.render(H,k5)}}function _U(J){let Q=[],$=[],K=J,Z=J-f8+1+CU;for(let W=0;W<Z;W++){let Y=Math.pow(2,K);Q.push(Y);let H=1/(Y-2),U=-H,G=1+H,X=[U,U,G,U,G,G,U,U,G,G,U,G],N=6,q=6,E=3,L=new Float32Array(E*q*N),B=new Float32Array(E*q*N);for(let F=0;F<N;F++){let A=F%3*2/3-1,T=F>2?0:-1,z=[A,T,0,A+0.6666666666666666,T,0,A+0.6666666666666666,T+1,0,A,T,0,A+0.6666666666666666,T+1,0,A,T+1,0];L.set(z,E*q*F);for(let _=0;_<q;_++){let S=X[_*2]*2-1,k=X[_*2+1]*2-1;if(F===0)d6.set(1,k,S);else if(F===1)d6.set(-S,1,-k);else if(F===2)d6.set(-S,k,1);else if(F===3)d6.set(-1,k,-S);else if(F===4)d6.set(-S,-1,k);else d6.set(S,k,-1);d6.toArray(B,(F*q+_)*E)}}let D=new C1;if(D.setAttribute("position",new d1(L,E)),D.setAttribute("outputDirection",new d1(B,E)),$.push(new M0(D,null)),K>f8)K--}return{lodMeshes:$,sizeLods:Q}}function V3(J,Q,$){let K=new $7(J,Q,$);return K.texture.mapping=X5,K.texture.name="PMREM.cubeUv",K.scissorTest=!0,K}function y8(J,Q,$,K,Z){J.viewport.set(Q,$,K,Z),J.scissor.set(Q,$,K,Z)}function TU(J,Q,$){return new V7({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:IU,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$2(),fragmentShader:`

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
		`,blending:g7,depthTest:!1,depthWrite:!1})}function kU(J,Q,$){return new V7({name:"SphericalGaussianBlur",defines:{SAMPLES:PU,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$2(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:g7,depthTest:!1,depthWrite:!1})}function L3(){return new V7({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$2(),fragmentShader:`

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
		`,blending:g7,depthTest:!1,depthWrite:!1})}function O3(){return new V7({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:g7,depthTest:!1,depthWrite:!1})}function $2(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class vJ extends $7{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new d9(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new K7(5,5,5),Z=new V7({name:"CubemapFromEquirect",uniforms:p6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:Z7,blending:g7});Z.uniforms.tEquirect.value=Q;let W=new M0(K,Z),Y=Q.minFilter;if(Q.minFilter===w6)Q.minFilter=W7;return new OJ(1,10,this).update(J,W),Q.minFilter=Y,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,K);J.setRenderTarget(Z)}}function SU(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(q,E=!1){if(q===null||q===void 0)return null;if(E)return Y(q);return W(q)}function W(q){if(q&&q.isTexture){let E=q.mapping;if(E===P9||E===I9)if(Q.has(q)){let L=Q.get(q).texture;return H(L,q.mapping)}else{let L=q.image;if(L&&L.height>0){let B=new vJ(L.height);return B.fromEquirectangularTexture(J,q),Q.set(q,B),q.addEventListener("dispose",G),H(B.texture,q.mapping)}else return null}}return q}function Y(q){if(q&&q.isTexture){let E=q.mapping,L=E===P9||E===I9,B=E===C8||E===j6;if(L||B){let D=$.get(q),F=D!==void 0?D.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==F){if(K===null)K=new wJ(J);return D=L?K.fromEquirectangular(q,D):K.fromCubemap(q,D),D.texture.pmremVersion=q.pmremVersion,$.set(q,D),D.texture}else if(D!==void 0)return D.texture;else{let A=q.image;if(L&&A&&A.height>0||B&&A&&U(A)){if(K===null)K=new wJ(J);return D=L?K.fromEquirectangular(q):K.fromCubemap(q),D.texture.pmremVersion=q.pmremVersion,$.set(q,D),q.addEventListener("dispose",X),D.texture}else return null}}}return q}function H(q,E){if(E===P9)q.mapping=C8;else if(E===I9)q.mapping=j6;return q}function U(q){let E=0,L=6;for(let B=0;B<L;B++)if(q[B]!==void 0)E++;return E===L}function G(q){let E=q.target;E.removeEventListener("dispose",G);let L=Q.get(E);if(L!==void 0)Q.delete(E),L.dispose()}function X(q){let E=q.target;E.removeEventListener("dispose",X);let L=$.get(E);if(L!==void 0)$.delete(E),L.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:N}}function jU(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)T6("WebGLRenderer: "+K+" extension not supported.");return Z}}}function wU(J,Q,$,K){let Z={},W=new WeakMap;function Y(N){let q=N.target;if(q.index!==null)Q.remove(q.index);for(let L in q.attributes)Q.remove(q.attributes[L]);q.removeEventListener("dispose",Y),delete Z[q.id];let E=W.get(q);if(E)Q.remove(E),W.delete(q);if(K.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;$.memory.geometries--}function H(N,q){if(Z[q.id]===!0)return q;return q.addEventListener("dispose",Y),Z[q.id]=!0,$.memory.geometries++,q}function U(N){let q=N.attributes;for(let E in q)Q.update(q[E],J.ARRAY_BUFFER)}function G(N){let q=[],E=N.index,L=N.attributes.position,B=0;if(L===void 0)return;if(E!==null){let A=E.array;B=E.version;for(let T=0,z=A.length;T<z;T+=3){let _=A[T+0],S=A[T+1],k=A[T+2];q.push(_,S,S,k,k,_)}}else{let A=L.array;B=L.version;for(let T=0,z=A.length/3-1;T<z;T+=3){let _=T+0,S=T+1,k=T+2;q.push(_,S,S,k,k,_)}}let D=new(L.count>=65535?g9:h9)(q,1);D.version=B;let F=W.get(N);if(F)Q.remove(F);W.set(N,D)}function X(N){let q=W.get(N);if(q){let E=N.index;if(E!==null){if(q.version<E.version)G(N)}}else G(N);return W.get(N)}return{get:H,update:U,getWireframeAttribute:X}}function yU(J,Q,$){let K;function Z(N){K=N}let W,Y;function H(N){W=N.type,Y=N.bytesPerElement}function U(N,q){J.drawElements(K,q,W,N*Y),$.update(q,K,1)}function G(N,q,E){if(E===0)return;J.drawElementsInstanced(K,q,W,N*Y,E),$.update(q,K,E)}function X(N,q,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,q,0,W,N,0,E);let B=0;for(let D=0;D<E;D++)B+=q[D];$.update(B,K,1)}this.setMode=Z,this.setIndex=H,this.render=U,this.renderInstances=G,this.renderMultiDraw=X}function fU(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(W,Y,H){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=H*(W/3);break;case J.LINES:$.lines+=H*(W/2);break;case J.LINE_STRIP:$.lines+=H*(W-1);break;case J.LINE_LOOP:$.lines+=H*W;break;case J.POINTS:$.points+=H*W;break;default:i0("WebGLInfo: Unknown draw mode:",Y);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function vU(J,Q,$){let K=new WeakMap,Z=new y1;function W(Y,H,U){let G=Y.morphTargetInfluences,X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,N=X!==void 0?X.length:0,q=K.get(H);if(q===void 0||q.count!==N){let C=function(){k.dispose(),K.delete(H),H.removeEventListener("dispose",C)};if(q!==void 0)q.texture.dispose();let E=H.morphAttributes.position!==void 0,L=H.morphAttributes.normal!==void 0,B=H.morphAttributes.color!==void 0,D=H.morphAttributes.position||[],F=H.morphAttributes.normal||[],A=H.morphAttributes.color||[],T=0;if(E===!0)T=1;if(L===!0)T=2;if(B===!0)T=3;let z=H.attributes.position.count*T,_=1;if(z>Q.maxTextureSize)_=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let S=new Float32Array(z*_*4*N),k=new b9(S,z,_,N);k.type=$6,k.needsUpdate=!0;let O=T*4;for(let i=0;i<N;i++){let x=D[i],l=F[i],U0=A[i],m=z*_*4*i;for(let Q0=0;Q0<x.count;Q0++){let X0=Q0*O;if(E===!0)Z.fromBufferAttribute(x,Q0),S[m+X0+0]=Z.x,S[m+X0+1]=Z.y,S[m+X0+2]=Z.z,S[m+X0+3]=0;if(L===!0)Z.fromBufferAttribute(l,Q0),S[m+X0+4]=Z.x,S[m+X0+5]=Z.y,S[m+X0+6]=Z.z,S[m+X0+7]=0;if(B===!0)Z.fromBufferAttribute(U0,Q0),S[m+X0+8]=Z.x,S[m+X0+9]=Z.y,S[m+X0+10]=Z.z,S[m+X0+11]=U0.itemSize===4?Z.w:1}}q={count:N,texture:k,size:new R0(z,_)},K.set(H,q),H.addEventListener("dispose",C)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let E=0;for(let B=0;B<G.length;B++)E+=G[B];let L=H.morphTargetsRelative?1:1-E;U.getUniforms().setValue(J,"morphTargetBaseInfluence",L),U.getUniforms().setValue(J,"morphTargetInfluences",G)}U.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),U.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:W}}function bU(J,Q,$,K,Z){let W=new WeakMap;function Y(G){let X=Z.render.frame,N=G.geometry,q=Q.get(G,N);if(W.get(q)!==X)Q.update(q),W.set(q,X);if(G.isInstancedMesh){if(G.hasEventListener("dispose",U)===!1)G.addEventListener("dispose",U);if(W.get(G)!==X){if($.update(G.instanceMatrix,J.ARRAY_BUFFER),G.instanceColor!==null)$.update(G.instanceColor,J.ARRAY_BUFFER);W.set(G,X)}}if(G.isSkinnedMesh){let E=G.skeleton;if(W.get(E)!==X)E.update(),W.set(E,X)}return q}function H(){W=new WeakMap}function U(G){let X=G.target;if(X.removeEventListener("dispose",U),K.releaseStatesOfObject(X),$.remove(X.instanceMatrix),X.instanceColor!==null)$.remove(X.instanceColor)}return{update:Y,dispose:H}}var xU={[t2]:"LINEAR_TONE_MAPPING",[e2]:"REINHARD_TONE_MAPPING",[J4]:"CINEON_TONE_MAPPING",[U5]:"ACES_FILMIC_TONE_MAPPING",[$4]:"AGX_TONE_MAPPING",[K4]:"NEUTRAL_TONE_MAPPING",[Q4]:"CUSTOM_TONE_MAPPING"};function hU(J,Q,$,K,Z,W){let Y=new $7(Q,$,{type:J,depthBuffer:Z,stencilBuffer:W,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),H=null,U=null,G=new C1;G.setAttribute("position",new a0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new a0([0,2,0,0,2,0],2));let X=new HJ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new M0(G,X),q=new _5(-1,1,1,-1,0,1),E=null,L=null,B=!1,D,F=null,A=[],T=!1;this.setSize=function(z,_){if(Y.setSize(z,_),H!==null)H.setSize(z,_);if(U!==null)U.setSize(z,_);for(let S=0;S<A.length;S++){let k=A[S];if(k.setSize)k.setSize(z,_)}},this.setEffects=function(z){A=z,T=A.length>0&&A[0].isRenderPass===!0;let{width:_,height:S}=Y;if(A.length>0&&H===null)H=new $7(_,S,{type:p7,depthBuffer:!1,stencilBuffer:!1}),U=new $7(_,S,{type:p7,depthBuffer:!1,stencilBuffer:!1});for(let k=0;k<A.length;k++){let O=A[k];if(O.setSize)O.setSize(_,S)}},this.begin=function(z,_){if(B)return!1;if(z.toneMapping===I7&&A.length===0)return!1;if(F=_,_!==null){let{width:S,height:k}=_;if(Y.width!==S||Y.height!==k)this.setSize(S,k)}if(T===!1)z.setRenderTarget(Y);return D=z.toneMapping,z.toneMapping=I7,!0},this.hasRenderPass=function(){return T},this.end=function(z,_){z.toneMapping=D,B=!0;let S=Y,k=H;for(let O=0;O<A.length;O++){let C=A[O];if(C.enabled===!1)continue;if(C.render(z,k,S,_),C.needsSwap!==!1)S=k,k=k===H?U:H}if(E!==z.outputColorSpace||L!==z.toneMapping){if(E=z.outputColorSpace,L=z.toneMapping,X.defines={},Y1.getTransfer(E)===_1)X.defines.SRGB_TRANSFER="";let O=xU[L];if(O)X.defines[O]="";X.needsUpdate=!0}X.uniforms.tDiffuse.value=S.texture,z.setRenderTarget(F),z.render(N,q),F=null,B=!1},this.isCompositing=function(){return B},this.dispose=function(){if(Y.dispose(),H!==null)H.dispose();if(U!==null)U.dispose();G.dispose(),X.dispose()}}var p3=new n1,yJ=new h6(1,1),m3=new b9,l3=new o4,u3=new d9,z3=[],B3=[],C3=new Float32Array(16),P3=new Float32Array(9),I3=new Float32Array(4);function v8(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,W=z3[Z];if(W===void 0)W=new Float32Array(Z),z3[Z]=W;if(Q!==0){K.toArray(W,0);for(let Y=1,H=0;Y!==Q;++Y)H+=$,J[Y].toArray(W,H)}return W}function g1(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function p1(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function K2(J,Q){let $=B3[Q];if($===void 0)$=new Int32Array(Q),B3[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function gU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function pU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g1($,Q))return;J.uniform2fv(this.addr,Q),p1($,Q)}}function mU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(g1($,Q))return;J.uniform3fv(this.addr,Q),p1($,Q)}}function lU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g1($,Q))return;J.uniform4fv(this.addr,Q),p1($,Q)}}function uU(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(g1($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),p1($,Q)}else{if(g1($,K))return;I3.set(K),J.uniformMatrix2fv(this.addr,!1,I3),p1($,K)}}function dU(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(g1($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),p1($,Q)}else{if(g1($,K))return;P3.set(K),J.uniformMatrix3fv(this.addr,!1,P3),p1($,K)}}function cU(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(g1($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),p1($,Q)}else{if(g1($,K))return;C3.set(K),J.uniformMatrix4fv(this.addr,!1,C3),p1($,K)}}function sU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function nU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g1($,Q))return;J.uniform2iv(this.addr,Q),p1($,Q)}}function iU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(g1($,Q))return;J.uniform3iv(this.addr,Q),p1($,Q)}}function oU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g1($,Q))return;J.uniform4iv(this.addr,Q),p1($,Q)}}function aU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function rU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g1($,Q))return;J.uniform2uiv(this.addr,Q),p1($,Q)}}function tU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(g1($,Q))return;J.uniform3uiv(this.addr,Q),p1($,Q)}}function eU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g1($,Q))return;J.uniform4uiv(this.addr,Q),p1($,Q)}}function JX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let W;if(this.type===J.SAMPLER_2D_SHADOW)yJ.compareFunction=$.isReversedDepthBuffer()?v9:f9,W=yJ;else W=p3;$.setTexture2D(Q||W,Z)}function QX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||l3,Z)}function $X(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTextureCube(Q||u3,Z)}function KX(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||m3,Z)}function ZX(J){switch(J){case 5126:return gU;case 35664:return pU;case 35665:return mU;case 35666:return lU;case 35674:return uU;case 35675:return dU;case 35676:return cU;case 5124:case 35670:return sU;case 35667:case 35671:return nU;case 35668:case 35672:return iU;case 35669:case 35673:return oU;case 5125:return aU;case 36294:return rU;case 36295:return tU;case 36296:return eU;case 35678:case 36198:case 36298:case 36306:case 35682:return JX;case 35679:case 36299:case 36307:return QX;case 35680:case 36300:case 36308:case 36293:return $X;case 36289:case 36303:case 36311:case 36292:return KX}}function WX(J,Q){J.uniform1fv(this.addr,Q)}function YX(J,Q){let $=v8(Q,this.size,2);J.uniform2fv(this.addr,$)}function HX(J,Q){let $=v8(Q,this.size,3);J.uniform3fv(this.addr,$)}function UX(J,Q){let $=v8(Q,this.size,4);J.uniform4fv(this.addr,$)}function XX(J,Q){let $=v8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function GX(J,Q){let $=v8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function qX(J,Q){let $=v8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function FX(J,Q){J.uniform1iv(this.addr,Q)}function NX(J,Q){J.uniform2iv(this.addr,Q)}function DX(J,Q){J.uniform3iv(this.addr,Q)}function EX(J,Q){J.uniform4iv(this.addr,Q)}function RX(J,Q){J.uniform1uiv(this.addr,Q)}function MX(J,Q){J.uniform2uiv(this.addr,Q)}function VX(J,Q){J.uniform3uiv(this.addr,Q)}function LX(J,Q){J.uniform4uiv(this.addr,Q)}function OX(J,Q,$){let K=this.cache,Z=Q.length,W=K2($,Z);if(!g1(K,W))J.uniform1iv(this.addr,W),p1(K,W);let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=yJ;else Y=p3;for(let H=0;H!==Z;++H)$.setTexture2D(Q[H]||Y,W[H])}function zX(J,Q,$){let K=this.cache,Z=Q.length,W=K2($,Z);if(!g1(K,W))J.uniform1iv(this.addr,W),p1(K,W);for(let Y=0;Y!==Z;++Y)$.setTexture3D(Q[Y]||l3,W[Y])}function BX(J,Q,$){let K=this.cache,Z=Q.length,W=K2($,Z);if(!g1(K,W))J.uniform1iv(this.addr,W),p1(K,W);for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||u3,W[Y])}function CX(J,Q,$){let K=this.cache,Z=Q.length,W=K2($,Z);if(!g1(K,W))J.uniform1iv(this.addr,W),p1(K,W);for(let Y=0;Y!==Z;++Y)$.setTexture2DArray(Q[Y]||m3,W[Y])}function PX(J){switch(J){case 5126:return WX;case 35664:return YX;case 35665:return HX;case 35666:return UX;case 35674:return XX;case 35675:return GX;case 35676:return qX;case 5124:case 35670:return FX;case 35667:case 35671:return NX;case 35668:case 35672:return DX;case 35669:case 35673:return EX;case 5125:return RX;case 36294:return MX;case 36295:return VX;case 36296:return LX;case 35678:case 36198:case 36298:case 36306:case 35682:return OX;case 35679:case 36299:case 36307:return zX;case 35680:case 36300:case 36308:case 36293:return BX;case 36289:case 36303:case 36311:case 36292:return CX}}class d3{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=ZX(Q.type)}}class c3{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=PX(Q.type)}}class s3{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,W=K.length;Z!==W;++Z){let Y=K[Z];Y.setValue(J,Q[Y.id],$)}}}var SJ=/(\w+)(\])?(\[|\.)?/g;function A3(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function IX(J,Q,$){let K=J.name,Z=K.length;SJ.lastIndex=0;while(!0){let W=SJ.exec(K),Y=SJ.lastIndex,H=W[1],U=W[2]==="]",G=W[3];if(U)H=H|0;if(G===void 0||G==="["&&Y+2===Z){A3($,G===void 0?new d3(H,J,Q):new c3(H,J,Q));break}else{let N=$.map[H];if(N===void 0)N=new s3(H),A3($,N);$=N}}}class w5{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let Y=J.getActiveUniform(Q,W),H=J.getUniformLocation(Q,Y.name);IX(Y,H,this)}let K=[],Z=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(W);else Z.push(W);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,W=Q.length;Z!==W;++Z){let Y=Q[Z],H=$[Y.id];if(H.needsUpdate!==!1)Y.setValue(J,H.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let W=J[K];if(W.id in Q)$.push(W)}return $}}function _3(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var AX=37297,_X=0;function TX(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let Y=Z;Y<W;Y++){let H=Y+1;K.push(`${H===Q?">":" "} ${H}: ${$[Y]}`)}return K.join(`
`)}var T3=new r0;function kX(J){Y1._getMatrix(T3,Y1.workingColorSpace,J);let Q=`mat3( ${T3.elements.map(($)=>$.toFixed(4))} )`;switch(Y1.getTransfer(J)){case l4:return[Q,"LinearTransferOETF"];case _1:return[Q,"sRGBTransferOETF"];default:return s0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function k3(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(K&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let H=parseInt(Y[1]);return $.toUpperCase()+`

`+W+`

`+TX(J.getShaderSource(Q),H)}else return W}function SX(J,Q){let $=kX(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}var jX={[t2]:"Linear",[e2]:"Reinhard",[J4]:"Cineon",[U5]:"ACESFilmic",[$4]:"AgX",[K4]:"Neutral",[Q4]:"Custom"};function wX(J,Q){let $=jX[Q];if($===void 0)return s0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var Q2=new f;function yX(){Y1.getLuminanceCoefficients(Q2);let J=Q2.x.toFixed(4),Q=Q2.y.toFixed(4),$=Q2.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function fX(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(j5).join(`
`)}function vX(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function bX(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let W=J.getActiveAttrib(Q,Z),Y=W.name,H=1;if(W.type===J.FLOAT_MAT2)H=2;if(W.type===J.FLOAT_MAT3)H=3;if(W.type===J.FLOAT_MAT4)H=4;$[Y]={type:W.type,location:J.getAttribLocation(Q,Y),locationSize:H}}return $}function j5(J){return J!==""}function S3(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function j3(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var xX=/^[ \t]*#include +<([\w\d./]+)>/gm;function fJ(J){return J.replace(xX,gX)}var hX=new Map;function gX(J,Q){let $=K1[Q];if($===void 0){let K=hX.get(Q);if(K!==void 0)$=K1[K],s0('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,K);else throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">")}return fJ($)}var pX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w3(J){return J.replace(pX,mX)}function mX(J,Q,$,K){let Z="";for(let W=parseInt(Q);W<parseInt($);W++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return Z}function y3(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var lX={[Y5]:"SHADOWMAP_TYPE_PCF",[O8]:"SHADOWMAP_TYPE_VSM"};function uX(J){return lX[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dX={[C8]:"ENVMAP_TYPE_CUBE",[j6]:"ENVMAP_TYPE_CUBE",[X5]:"ENVMAP_TYPE_CUBE_UV"};function cX(J){if(J.envMap===!1)return"ENVMAP_TYPE_CUBE";return dX[J.envMapMode]||"ENVMAP_TYPE_CUBE"}var sX={[j6]:"ENVMAP_MODE_REFRACTION"};function nX(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return sX[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iX={[v$]:"ENVMAP_BLENDING_MULTIPLY",[b$]:"ENVMAP_BLENDING_MIX",[x$]:"ENVMAP_BLENDING_ADD"};function oX(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return iX[J.combine]||"ENVMAP_BLENDING_NONE"}function aX(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,K=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:K,maxMip:$}}function rX(J,Q,$,K){let Z=J.getContext(),W=$.defines,Y=$.vertexShader,H=$.fragmentShader,U=uX($),G=cX($),X=nX($),N=oX($),q=aX($),E=fX($),L=vX(W),B=Z.createProgram(),D,F,A=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L].filter(j5).join(`
`),D.length>0)D+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L].filter(j5).join(`
`),F.length>0)F+=`
`}else D=[y3($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(j5).join(`
`),F=[y3($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.envMap?"#define "+X:"",$.envMap?"#define "+N:"",q?"#define CUBEUV_TEXEL_WIDTH "+q.texelWidth:"",q?"#define CUBEUV_TEXEL_HEIGHT "+q.texelHeight:"",q?"#define CUBEUV_MAX_MIP "+q.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+U:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==I7?"#define TONE_MAPPING":"",$.toneMapping!==I7?K1.tonemapping_pars_fragment:"",$.toneMapping!==I7?wX("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",K1.colorspace_pars_fragment,SX("linearToOutputTexel",$.outputColorSpace),yX(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(j5).join(`
`);if(Y=fJ(Y),Y=S3(Y,$),Y=j3(Y,$),H=fJ(H),H=S3(H,$),H=j3(H,$),Y=w3(Y),H=w3(H),$.isRawShaderMaterial!==!0)A=`#version 300 es
`,D=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,F=["#define varying in",$.glslVersion===u4?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===u4?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let T=A+D+Y,z=A+F+H,_=_3(Z,Z.VERTEX_SHADER,T),S=_3(Z,Z.FRAGMENT_SHADER,z);if(Z.attachShader(B,_),Z.attachShader(B,S),$.index0AttributeName!==void 0)Z.bindAttribLocation(B,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(B,0,"position");Z.linkProgram(B);function k(x){if(J.debug.checkShaderErrors){let l=Z.getProgramInfoLog(B)||"",U0=Z.getShaderInfoLog(_)||"",m=Z.getShaderInfoLog(S)||"",Q0=l.trim(),X0=U0.trim(),J0=m.trim(),L0=!0,W0=!0;if(Z.getProgramParameter(B,Z.LINK_STATUS)===!1)if(L0=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,B,_,S);else{let r=k3(Z,_,"vertex"),N0=k3(Z,S,"fragment");i0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(B,Z.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+Q0+`
`+r+`
`+N0)}else if(Q0!=="")s0("WebGLProgram: Program Info Log:",Q0);else if(X0===""||J0==="")W0=!1;if(W0)x.diagnostics={runnable:L0,programLog:Q0,vertexShader:{log:X0,prefix:D},fragmentShader:{log:J0,prefix:F}}}Z.deleteShader(_),Z.deleteShader(S),O=new w5(Z,B),C=bX(Z,B)}let O;this.getUniforms=function(){if(O===void 0)k(this);return O};let C;this.getAttributes=function(){if(C===void 0)k(this);return C};let i=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(i===!1)i=Z.getProgramParameter(B,AX);return i},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(B),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=_X++,this.cacheKey=Q,this.usedTimes=1,this.program=B,this.vertexShader=_,this.fragmentShader=S,this}var tX=0;class n3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new i3(J),Q.set(J,$);return $}}class i3{constructor(J){this.id=tX++,this.code=J,this.usedTimes=0}}function eX(J){return J===v6||J===w9||J===y9}function JG(J,Q,$,K,Z,W){let Y=new x9,H=new n3,U=new Set,G=[],X=new Map,N=K.logarithmicDepthBuffer,q=K.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(O){if(U.add(O),O===0)return"uv";return`uv${O}`}function B(O,C,i,x,l,U0){let m=x.fog,Q0=l.geometry,X0=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?x.environment:null,J0=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,L0=Q.get(O.envMap||X0,J0),W0=!!L0&&L0.mapping===X5?L0.image.height:null,r=E[O.type];if(O.precision!==null){if(q=K.getMaxPrecision(O.precision),q!==O.precision)s0("WebGLProgram.getParameters:",O.precision,"not supported, using",q,"instead.")}let N0=Q0.morphAttributes.position||Q0.morphAttributes.normal||Q0.morphAttributes.color,P0=N0!==void 0?N0.length:0,y0=0;if(Q0.morphAttributes.position!==void 0)y0=1;if(Q0.morphAttributes.normal!==void 0)y0=2;if(Q0.morphAttributes.color!==void 0)y0=3;let Z1,d0,K0,F0;if(r){let h0=s7[r];Z1=h0.vertexShader,d0=h0.fragmentShader}else{Z1=O.vertexShader,d0=O.fragmentShader;let h0=H.getVertexShaderStage(O),m0=H.getFragmentShaderStage(O);H.update(O,h0,m0),K0=h0.id,F0=m0.id}let O0=J.getRenderTarget(),D0=J.state.buffers.depth.getReversed(),_0=l.isInstancedMesh===!0,z0=l.isBatchedMesh===!0,o0=!!O.map,q0=!!O.matcap,V=!!L0,w=!!O.aoMap,y=!!O.lightMap,v=!!O.bumpMap&&O.wireframe===!1,p=!!O.normalMap,b=!!O.displacementMap,h=!!O.emissiveMap,u=!!O.metalnessMap,I=!!O.roughnessMap,n=O.anisotropy>0,o=O.clearcoat>0,d=O.dispersion>0,M=O.retroreflectivity>0,R=O.iridescence>0,j=O.sheen>0,g=O.transmission>0,a=n&&!!O.anisotropyMap,H0=o&&!!O.clearcoatMap,E0=o&&!!O.clearcoatNormalMap,$0=o&&!!O.clearcoatRoughnessMap,Z0=R&&!!O.iridescenceMap,B0=R&&!!O.iridescenceThicknessMap,f0=j&&!!O.sheenColorMap,T0=j&&!!O.sheenRoughnessMap,C0=!!O.specularMap,l0=!!O.specularColorMap,c0=!!O.specularIntensityMap,U1=g&&!!O.transmissionMap,c=g&&!!O.thicknessMap,I0=!!O.gradientMap,G0=!!O.alphaMap,k0=O.alphaTest>0,v0=!!O.alphaHash,V0=!!O.extensions,A0=I7;if(O.toneMapped){if(O0===null||O0.isXRRenderTarget===!0)A0=J.toneMapping}let t0={shaderID:r,shaderType:O.type,shaderName:O.name,vertexShader:Z1,fragmentShader:d0,defines:O.defines,customVertexShaderID:K0,customFragmentShaderID:F0,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:q,batching:z0,batchingColor:z0&&l._colorsTexture!==null,instancing:_0,instancingColor:_0&&l.instanceColor!==null,instancingMorph:_0&&l.morphTexture!==null,outputColorSpace:O0===null?J.outputColorSpace:O0.isXRRenderTarget===!0?O0.texture.colorSpace:Y1.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:o0,matcap:q0,envMap:V,envMapMode:V&&L0.mapping,envMapCubeUVHeight:W0,aoMap:w,lightMap:y,bumpMap:v,normalMap:p,displacementMap:b,emissiveMap:h,normalMapObjectSpace:p&&O.normalMapType===n$,normalMapTangentSpace:p&&O.normalMapType===p4,packedNormalMap:p&&O.normalMapType===p4&&eX(O.normalMap.format),metalnessMap:u,roughnessMap:I,anisotropy:n,anisotropyMap:a,clearcoat:o,clearcoatMap:H0,clearcoatNormalMap:E0,clearcoatRoughnessMap:$0,dispersion:d,retroreflection:M,iridescence:R,iridescenceMap:Z0,iridescenceThicknessMap:B0,sheen:j,sheenColorMap:f0,sheenRoughnessMap:T0,specularMap:C0,specularColorMap:l0,specularIntensityMap:c0,transmission:g,transmissionMap:U1,thicknessMap:c,gradientMap:I0,opaque:O.transparent===!1&&O.blending===H5&&O.alphaToCoverage===!1,alphaMap:G0,alphaTest:k0,alphaHash:v0,combine:O.combine,mapUv:o0&&L(O.map.channel),aoMapUv:w&&L(O.aoMap.channel),lightMapUv:y&&L(O.lightMap.channel),bumpMapUv:v&&L(O.bumpMap.channel),normalMapUv:p&&L(O.normalMap.channel),displacementMapUv:b&&L(O.displacementMap.channel),emissiveMapUv:h&&L(O.emissiveMap.channel),metalnessMapUv:u&&L(O.metalnessMap.channel),roughnessMapUv:I&&L(O.roughnessMap.channel),anisotropyMapUv:a&&L(O.anisotropyMap.channel),clearcoatMapUv:H0&&L(O.clearcoatMap.channel),clearcoatNormalMapUv:E0&&L(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$0&&L(O.clearcoatRoughnessMap.channel),iridescenceMapUv:Z0&&L(O.iridescenceMap.channel),iridescenceThicknessMapUv:B0&&L(O.iridescenceThicknessMap.channel),sheenColorMapUv:f0&&L(O.sheenColorMap.channel),sheenRoughnessMapUv:T0&&L(O.sheenRoughnessMap.channel),specularMapUv:C0&&L(O.specularMap.channel),specularColorMapUv:l0&&L(O.specularColorMap.channel),specularIntensityMapUv:c0&&L(O.specularIntensityMap.channel),transmissionMapUv:U1&&L(O.transmissionMap.channel),thicknessMapUv:c&&L(O.thicknessMap.channel),alphaMapUv:G0&&L(O.alphaMap.channel),vertexTangents:!!Q0.attributes.tangent&&(p||n),vertexNormals:!!Q0.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!Q0.attributes.color&&Q0.attributes.color.itemSize===4,pointsUvs:l.isPoints===!0&&!!Q0.attributes.uv&&(o0||G0),fog:!!m,useFog:O.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||Q0.attributes.normal===void 0&&p===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:D0,skinning:l.isSkinnedMesh===!0,hasPositionAttribute:Q0.attributes.position!==void 0,morphTargets:Q0.morphAttributes.position!==void 0,morphNormals:Q0.morphAttributes.normal!==void 0,morphColors:Q0.morphAttributes.color!==void 0,morphTargetsCount:P0,morphTextureStride:y0,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:U0.length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:O.dithering,shadowMapEnabled:J.shadowMap.enabled&&i.length>0,shadowMapType:J.shadowMap.type,toneMapping:A0,decodeVideoTexture:o0&&O.map.isVideoTexture===!0&&Y1.getTransfer(O.map.colorSpace)===_1,decodeVideoTextureEmissive:h&&O.emissiveMap.isVideoTexture===!0&&Y1.getTransfer(O.emissiveMap.colorSpace)===_1,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===S1,flipSided:O.side===Z7,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:V0&&O.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V0&&O.extensions.multiDraw===!0||z0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return t0.vertexUv1s=U.has(1),t0.vertexUv2s=U.has(2),t0.vertexUv3s=U.has(3),U.clear(),t0}function D(O){let C=[];if(O.shaderID)C.push(O.shaderID);else C.push(O.customVertexShaderID),C.push(O.customFragmentShaderID);if(O.defines!==void 0)for(let i in O.defines)C.push(i),C.push(O.defines[i]);if(O.isRawShaderMaterial===!1)F(C,O),A(C,O),C.push(J.outputColorSpace);return C.push(O.customProgramCacheKey),C.join()}function F(O,C){O.push(C.precision),O.push(C.outputColorSpace),O.push(C.envMapMode),O.push(C.envMapCubeUVHeight),O.push(C.mapUv),O.push(C.alphaMapUv),O.push(C.lightMapUv),O.push(C.aoMapUv),O.push(C.bumpMapUv),O.push(C.normalMapUv),O.push(C.displacementMapUv),O.push(C.emissiveMapUv),O.push(C.metalnessMapUv),O.push(C.roughnessMapUv),O.push(C.anisotropyMapUv),O.push(C.clearcoatMapUv),O.push(C.clearcoatNormalMapUv),O.push(C.clearcoatRoughnessMapUv),O.push(C.iridescenceMapUv),O.push(C.iridescenceThicknessMapUv),O.push(C.sheenColorMapUv),O.push(C.sheenRoughnessMapUv),O.push(C.specularMapUv),O.push(C.specularColorMapUv),O.push(C.specularIntensityMapUv),O.push(C.transmissionMapUv),O.push(C.thicknessMapUv),O.push(C.combine),O.push(C.fogExp2),O.push(C.sizeAttenuation),O.push(C.morphTargetsCount),O.push(C.morphAttributeCount),O.push(C.numSunLights),O.push(C.numDirLights),O.push(C.numPointLights),O.push(C.numSpotLights),O.push(C.numSpotLightMaps),O.push(C.numHemiLights),O.push(C.numRectAreaLights),O.push(C.numSunLightShadows),O.push(C.numDirLightShadows),O.push(C.numPointLightShadows),O.push(C.numSpotLightShadows),O.push(C.numSpotLightShadowsWithMaps),O.push(C.numLightProbes),O.push(C.shadowMapType),O.push(C.toneMapping),O.push(C.numClippingPlanes),O.push(C.numClipIntersection),O.push(C.depthPacking)}function A(O,C){if(Y.disableAll(),C.instancing)Y.enable(0);if(C.instancingColor)Y.enable(1);if(C.instancingMorph)Y.enable(2);if(C.matcap)Y.enable(3);if(C.envMap)Y.enable(4);if(C.normalMapObjectSpace)Y.enable(5);if(C.normalMapTangentSpace)Y.enable(6);if(C.clearcoat)Y.enable(7);if(C.iridescence)Y.enable(8);if(C.alphaTest)Y.enable(9);if(C.vertexColors)Y.enable(10);if(C.vertexAlphas)Y.enable(11);if(C.vertexUv1s)Y.enable(12);if(C.vertexUv2s)Y.enable(13);if(C.vertexUv3s)Y.enable(14);if(C.vertexTangents)Y.enable(15);if(C.anisotropy)Y.enable(16);if(C.alphaHash)Y.enable(17);if(C.batching)Y.enable(18);if(C.dispersion)Y.enable(19);if(C.retroreflection)Y.enable(24);if(C.batchingColor)Y.enable(20);if(C.gradientMap)Y.enable(21);if(C.packedNormalMap)Y.enable(22);if(C.vertexNormals)Y.enable(23);if(O.push(Y.mask),Y.disableAll(),C.fog)Y.enable(0);if(C.useFog)Y.enable(1);if(C.flatShading)Y.enable(2);if(C.logarithmicDepthBuffer)Y.enable(3);if(C.reversedDepthBuffer)Y.enable(4);if(C.skinning)Y.enable(5);if(C.morphTargets)Y.enable(6);if(C.morphNormals)Y.enable(7);if(C.morphColors)Y.enable(8);if(C.premultipliedAlpha)Y.enable(9);if(C.shadowMapEnabled)Y.enable(10);if(C.doubleSided)Y.enable(11);if(C.flipSided)Y.enable(12);if(C.useDepthPacking)Y.enable(13);if(C.dithering)Y.enable(14);if(C.transmission)Y.enable(15);if(C.sheen)Y.enable(16);if(C.opaque)Y.enable(17);if(C.pointsUvs)Y.enable(18);if(C.decodeVideoTexture)Y.enable(19);if(C.decodeVideoTextureEmissive)Y.enable(20);if(C.alphaToCoverage)Y.enable(21);if(C.numLightProbeGrids>0)Y.enable(22);if(C.hasPositionAttribute)Y.enable(23);O.push(Y.mask)}function T(O){let C=E[O.type],i;if(C){let x=s7[C];i=q3.clone(x.uniforms)}else i=O.uniforms;return i}function z(O,C){let i=X.get(C);if(i!==void 0)++i.usedTimes;else i=new rX(J,C,O,Z),G.push(i),X.set(C,i);return i}function _(O){if(--O.usedTimes===0){let C=G.indexOf(O);G[C]=G[G.length-1],G.pop(),X.delete(O.cacheKey),O.destroy()}}function S(O){H.remove(O)}function k(){H.dispose()}return{getParameters:B,getProgramCacheKey:D,getUniforms:T,acquireProgram:z,releaseProgram:_,releaseShaderCache:S,programs:G,dispose:k}}function QG(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let H=J.get(Y);if(H===void 0)H={},J.set(Y,H);return H}function K(Y){J.delete(Y)}function Z(Y,H,U){J.get(Y)[H]=U}function W(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:W}}function $G(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function f3(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function v3(){let J=[],Q=0,$=[],K=[],Z=[];function W(){Q=0,$.length=0,K.length=0,Z.length=0}function Y(q){let E=0;if(q.isInstancedMesh)E+=2;if(q.isSkinnedMesh)E+=1;return E}function H(q,E,L,B,D,F){let A=J[Q];if(A===void 0)A={id:q.id,object:q,geometry:E,material:L,materialVariant:Y(q),groupOrder:B,renderOrder:q.renderOrder,z:D,group:F},J[Q]=A;else A.id=q.id,A.object=q,A.geometry=E,A.material=L,A.materialVariant=Y(q),A.groupOrder=B,A.renderOrder=q.renderOrder,A.z=D,A.group=F;return Q++,A}function U(q,E,L,B,D,F,A){if(A.reversedDepth===!0)D=-D;let T=H(q,E,L,B,D,F);if(L.transmission>0)K.push(T);else if(L.transparent===!0)Z.push(T);else $.push(T)}function G(q,E,L,B,D,F){let A=H(q,E,L,B,D,F);if(L.transmission>0)K.unshift(A);else if(L.transparent===!0)Z.unshift(A);else $.unshift(A)}function X(q,E){if($.length>1)$.sort(q||$G);if(K.length>1)K.sort(E||f3);if(Z.length>1)Z.sort(E||f3)}function N(){for(let q=Q,E=J.length;q<E;q++){let L=J[q];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:W,push:U,unshift:G,finish:N,sort:X}}function KG(){let J=new WeakMap;function Q(K,Z){let W=J.get(K),Y;if(W===void 0)Y=new v3,J.set(K,[Y]);else if(Z>=W.length)Y=new v3,W.push(Y);else Y=W[Z];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function ZG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new f,color:new n0};break;case"SpotLight":$={position:new f,direction:new f,color:new n0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new f,color:new n0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new f,skyColor:new n0,groundColor:new n0};break;case"RectAreaLight":$={color:new n0,position:new f,halfWidth:new f,halfHeight:new f};break}return J[Q.id]=$,$}}}function WG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var YG=0;function HG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function UG(J){let Q=new ZG,$=WG(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let G=0;G<9;G++)K.probe.push(new f);let Z=new f,W=new X1,Y=new X1;function H(G){let X=0,N=0,q=0;for(let l=0;l<9;l++)K.probe[l].set(0,0,0);let E=0,L=0,B=0,D=0,F=0,A=0,T=0,z=0,_=0,S=0,k=0,O=0,C=0,i=0;G.sort(HG);for(let l=0,U0=G.length;l<U0;l++){let m=G[l],Q0=m.color,X0=m.intensity,J0=m.distance,L0=null;if(m.shadow&&m.shadow.map)if(m.shadow.map.texture.format===v6)L0=m.shadow.map.texture;else L0=m.shadow.map.depthTexture||m.shadow.map.texture;if(m.isAmbientLight)X+=Q0.r*X0,N+=Q0.g*X0,q+=Q0.b*X0;else if(m.isLightProbe){for(let W0=0;W0<9;W0++)K.probe[W0].addScaledVector(m.sh.coefficients[W0],X0);i++}else if(m.isSunLight){let W0=Q.get(m);if(W0.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let r=m.shadow,N0=$.get(m);N0.shadowIntensity=r.intensity,N0.shadowBias=r.bias,N0.shadowNormalBias=r.normalBias,N0.shadowRadius=r.radius,N0.shadowMapSize.copy(r.mapSize).multiply(r.getFrameExtents()),K.sunShadow[L]=N0,K.sunShadowMap[L]=L0;let P0=r.getViewportCount();for(let y0=0;y0<P0;y0++)K.sunShadowMatrix[B+y0]=r.getMatrix(y0),K.sunShadowCascade[B+y0]=r._cascadeData[y0];B+=P0,L++}K.sun[E]=W0,E++}else if(m.isDirectionalLight){let W0=Q.get(m);if(W0.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let r=m.shadow,N0=$.get(m);N0.shadowIntensity=r.intensity,N0.shadowBias=r.bias,N0.shadowNormalBias=r.normalBias,N0.shadowRadius=r.radius,N0.shadowMapSize=r.mapSize,K.directionalShadow[D]=N0,K.directionalShadowMap[D]=L0,K.directionalShadowMatrix[D]=m.shadow.matrix,_++}K.directional[D]=W0,D++}else if(m.isSpotLight){let W0=Q.get(m);W0.position.setFromMatrixPosition(m.matrixWorld),W0.color.copy(Q0).multiplyScalar(X0),W0.distance=J0,W0.coneCos=Math.cos(m.angle),W0.penumbraCos=Math.cos(m.angle*(1-m.penumbra)),W0.decay=m.decay,K.spot[A]=W0;let r=m.shadow;if(m.map){if(K.spotLightMap[O]=m.map,O++,r.updateMatrices(m),m.castShadow)C++}if(K.spotLightMatrix[A]=r.matrix,m.castShadow){let N0=$.get(m);N0.shadowIntensity=r.intensity,N0.shadowBias=r.bias,N0.shadowNormalBias=r.normalBias,N0.shadowRadius=r.radius,N0.shadowMapSize=r.mapSize,K.spotShadow[A]=N0,K.spotShadowMap[A]=L0,k++}A++}else if(m.isRectAreaLight){let W0=Q.get(m);W0.color.copy(Q0).multiplyScalar(X0),W0.halfWidth.set(m.width*0.5,0,0),W0.halfHeight.set(0,m.height*0.5,0),K.rectArea[T]=W0,T++}else if(m.isPointLight){let W0=Q.get(m);if(W0.color.copy(m.color).multiplyScalar(m.intensity),W0.distance=m.distance,W0.decay=m.decay,m.castShadow){let r=m.shadow,N0=$.get(m);N0.shadowIntensity=r.intensity,N0.shadowBias=r.bias,N0.shadowNormalBias=r.normalBias,N0.shadowRadius=r.radius,N0.shadowMapSize=r.mapSize,N0.shadowCameraNear=r.camera.near,N0.shadowCameraFar=r.camera.far,K.pointShadow[F]=N0,K.pointShadowMap[F]=L0,K.pointShadowMatrix[F]=m.shadow.matrix,S++}K.point[F]=W0,F++}else if(m.isHemisphereLight){let W0=Q.get(m);W0.skyColor.copy(m.color).multiplyScalar(X0),W0.groundColor.copy(m.groundColor).multiplyScalar(X0),K.hemi[z]=W0,z++}}if(T>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=S0.LTC_FLOAT_1,K.rectAreaLTC2=S0.LTC_FLOAT_2;else K.rectAreaLTC1=S0.LTC_HALF_1,K.rectAreaLTC2=S0.LTC_HALF_2;K.ambient[0]=X,K.ambient[1]=N,K.ambient[2]=q;let x=K.hash;if(x.sunLength!==E||x.directionalLength!==D||x.pointLength!==F||x.spotLength!==A||x.rectAreaLength!==T||x.hemiLength!==z||x.numSunShadows!==L||x.numDirectionalShadows!==_||x.numPointShadows!==S||x.numSpotShadows!==k||x.numSpotMaps!==O||x.numLightProbes!==i)K.sun.length=E,K.directional.length=D,K.spot.length=A,K.rectArea.length=T,K.point.length=F,K.hemi.length=z,K.sunShadow.length=L,K.sunShadowMap.length=L,K.sunShadowMatrix.length=B,K.sunShadowCascade.length=B,K.directionalShadow.length=_,K.directionalShadowMap.length=_,K.directionalShadowMatrix.length=_,K.pointShadow.length=S,K.pointShadowMap.length=S,K.pointShadowMatrix.length=S,K.spotShadow.length=k,K.spotShadowMap.length=k,K.spotLightMatrix.length=k+O-C,K.spotLightMap.length=O,K.numSpotLightShadowsWithMaps=C,K.numLightProbes=i,x.sunLength=E,x.directionalLength=D,x.pointLength=F,x.spotLength=A,x.rectAreaLength=T,x.hemiLength=z,x.numSunShadows=L,x.numDirectionalShadows=_,x.numPointShadows=S,x.numSpotShadows=k,x.numSpotMaps=O,x.numLightProbes=i,K.version=YG++}function U(G,X){let N=0,q=0,E=0,L=0,B=0,D=0,F=X.matrixWorldInverse;for(let A=0,T=G.length;A<T;A++){let z=G[A];if(z.isSunLight){let _=K.sun[N];_.direction.setFromMatrixPosition(z.matrixWorld),_.direction.transformDirection(F),N++}else if(z.isDirectionalLight){let _=K.directional[q];_.direction.setFromMatrixPosition(z.matrixWorld),Z.setFromMatrixPosition(z.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(F),q++}else if(z.isSpotLight){let _=K.spot[L];_.position.setFromMatrixPosition(z.matrixWorld),_.position.applyMatrix4(F),_.direction.setFromMatrixPosition(z.matrixWorld),Z.setFromMatrixPosition(z.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(F),L++}else if(z.isRectAreaLight){let _=K.rectArea[B];_.position.setFromMatrixPosition(z.matrixWorld),_.position.applyMatrix4(F),Y.identity(),W.copy(z.matrixWorld),W.premultiply(F),Y.extractRotation(W),_.halfWidth.set(z.width*0.5,0,0),_.halfHeight.set(0,z.height*0.5,0),_.halfWidth.applyMatrix4(Y),_.halfHeight.applyMatrix4(Y),B++}else if(z.isPointLight){let _=K.point[E];_.position.setFromMatrixPosition(z.matrixWorld),_.position.applyMatrix4(F),E++}else if(z.isHemisphereLight){let _=K.hemi[D];_.direction.setFromMatrixPosition(z.matrixWorld),_.direction.transformDirection(F),D++}}}return{setup:H,setupView:U,state:K}}function b3(J){let Q=new UG(J),$=[],K=[],Z=[];function W(q){N.camera=q,$.length=0,K.length=0,Z.length=0}function Y(q){$.push(q)}function H(q){K.push(q)}function U(q){Z.push(q)}function G(){Q.setup($)}function X(q){Q.setupView($,q)}let N={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:N,setupLights:G,setupLightsView:X,pushLight:Y,pushShadow:H,pushLightProbeGrid:U}}function XG(J){let Q=new WeakMap;function $(Z,W=0){let Y=Q.get(Z),H;if(Y===void 0)H=new b3(J),Q.set(Z,[H]);else if(W>=Y.length)H=new b3(J),Y.push(H);else H=Y[W];return H}function K(){Q=new WeakMap}return{get:$,dispose:K}}var GG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qG=`uniform sampler2D shadow_pass;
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
}`,FG=[new f(1,0,0),new f(-1,0,0),new f(0,1,0),new f(0,-1,0),new f(0,0,1),new f(0,0,-1)],NG=[new f(0,-1,0),new f(0,-1,0),new f(0,0,1),new f(0,0,-1),new f(0,-1,0),new f(0,-1,0)],x3=new X1,S5=new f,jJ=new f;function DG(J,Q,$){let K=new M5,Z=new R0,W=new R0,Y=new y1,H=new UJ,U=new XJ,G={},X=$.maxTextureSize,N={[z8]:Z7,[Z7]:z8,[S1]:S1},q=new V7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R0},radius:{value:4}},vertexShader:GG,fragmentShader:qG}),E=q.clone();E.defines.HORIZONTAL_PASS=1;let L=new C1;L.setAttribute("position",new d1(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let B=new M0(L,q),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Y5;let F=this.type;this.render=function(S,k,O){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(S.length===0)return;if(this.type===H$)s0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Y5;let C=J.getRenderTarget(),i=J.getActiveCubeFace(),x=J.getActiveMipmapLevel(),l=J.state;if(l.setBlending(g7),l.buffers.depth.getReversed()===!0)l.buffers.color.setClear(0,0,0,0);else l.buffers.color.setClear(1,1,1,1);l.buffers.depth.setTest(!0),l.setScissorTest(!1);let U0=F!==this.type;if(U0)k.traverse(function(m){if(m.material)if(Array.isArray(m.material))m.material.forEach((Q0)=>Q0.needsUpdate=!0);else m.material.needsUpdate=!0});for(let m=0,Q0=S.length;m<Q0;m++){let X0=S[m],J0=X0.shadow;if(J0===void 0){s0("WebGLShadowMap:",X0,"has no shadow.");continue}if(J0.autoUpdate===!1&&J0.needsUpdate===!1)continue;Z.copy(J0.mapSize);let L0=J0.getFrameExtents();if(Z.multiply(L0),W.copy(J0.mapSize),Z.x>X||Z.y>X){if(Z.x>X)W.x=Math.floor(X/L0.x),Z.x=W.x*L0.x,J0.mapSize.x=W.x;if(Z.y>X)W.y=Math.floor(X/L0.y),Z.y=W.y*L0.y,J0.mapSize.y=W.y}let W0=J.state.buffers.depth.getReversed();if(J0.camera._reversedDepth=W0,J0.map===null||U0===!0){if(J0.map!==null){if(J0.map.depthTexture!==null)J0.map.depthTexture.dispose(),J0.map.depthTexture=null;J0.map.dispose()}if(this.type===O8){if(X0.isPointLight){s0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J0.map=new $7(Z.x,Z.y,{format:v6,type:p7,minFilter:W7,magFilter:W7,generateMipmaps:!1}),J0.map.texture.name=X0.name+".shadowMap",J0.map.depthTexture=new h6(Z.x,Z.y,$6),J0.map.depthTexture.name=X0.name+".shadowMapDepth",J0.map.depthTexture.format=y6,J0.map.depthTexture.compareFunction=null,J0.map.depthTexture.minFilter=M6,J0.map.depthTexture.magFilter=M6}else{if(X0.isPointLight)J0.map=new vJ(Z.x),J0.map.depthTexture=new t4(Z.x,V6);else J0.map=new $7(Z.x,Z.y),J0.map.depthTexture=new h6(Z.x,Z.y,V6);if(J0.map.depthTexture.name=X0.name+".shadowMap",J0.map.depthTexture.format=y6,this.type===Y5)J0.map.depthTexture.compareFunction=W0?v9:f9,J0.map.depthTexture.minFilter=W7,J0.map.depthTexture.magFilter=W7;else J0.map.depthTexture.compareFunction=null,J0.map.depthTexture.minFilter=M6,J0.map.depthTexture.magFilter=M6}J0.camera.updateProjectionMatrix()}if(J0.map.isWebGLCubeRenderTarget!==!0&&(J0.map.width!==Z.x||J0.map.height!==Z.y))J0.map.setSize(Z.x,Z.y);let r=J0.map.isWebGLCubeRenderTarget?6:J0.getViewportCount();if(X0.isPointLight!==!0)J0.updateMatrices(X0,O);for(let N0=0;N0<r;N0++){let P0=J0.getCamera(N0);if(X0.isPointLight){let{camera:y0,matrix:Z1}=J0,d0=X0.distance||y0.far;if(d0!==y0.far)y0.far=d0,y0.updateProjectionMatrix();S5.setFromMatrixPosition(X0.matrixWorld),y0.position.copy(S5),jJ.copy(y0.position),jJ.add(FG[N0]),y0.up.copy(NG[N0]),y0.lookAt(jJ),y0.updateMatrixWorld(),Z1.makeTranslation(-S5.x,-S5.y,-S5.z),x3.multiplyMatrices(y0.projectionMatrix,y0.matrixWorldInverse),J0._frustum.setFromProjectionMatrix(x3,y0.coordinateSystem,y0.reversedDepth)}if(J0.map.isWebGLCubeRenderTarget)J.setRenderTarget(J0.map,N0),J.clear();else{if(N0===0)J.setRenderTarget(J0.map),J.clear();let y0=J0.getViewport(N0);Y.set(W.x*y0.x,W.y*y0.y,W.x*y0.z,W.y*y0.w),l.viewport(Y)}K=J0.getFrustum(N0),z(k,O,P0,X0,this.type)}if(J0.isPointLightShadow!==!0&&this.type===O8)A(J0,O);J0.needsUpdate=!1}F=this.type,D.needsUpdate=!1,J.setRenderTarget(C,i,x)};function A(S,k){let O=Q.update(B);if(q.defines.VSM_SAMPLES!==S.blurSamples)q.defines.VSM_SAMPLES=S.blurSamples,E.defines.VSM_SAMPLES=S.blurSamples,q.needsUpdate=!0,E.needsUpdate=!0;if(S.mapPass===null)S.mapPass=new $7(Z.x,Z.y,{format:v6,type:p7});else if(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)S.mapPass.setSize(S.map.width,S.map.height);q.uniforms.shadow_pass.value=S.map.depthTexture,q.uniforms.resolution.value.set(S.map.width,S.map.height),q.uniforms.radius.value=S.radius,J.setRenderTarget(S.mapPass),J.clear(),J.renderBufferDirect(k,null,O,q,B,null),E.uniforms.shadow_pass.value=S.mapPass.texture,E.uniforms.resolution.value.set(S.map.width,S.map.height),E.uniforms.radius.value=S.radius,J.setRenderTarget(S.map),J.clear(),J.renderBufferDirect(k,null,O,E,B,null)}function T(S,k,O,C){let i=null,x=O.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(x!==void 0)i=x;else if(i=O.isPointLight===!0?U:H,J.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let l=i.uuid,U0=k.uuid,m=G[l];if(m===void 0)m={},G[l]=m;let Q0=m[U0];if(Q0===void 0)Q0=i.clone(),m[U0]=Q0,k.addEventListener("dispose",_);i=Q0}if(i.visible=k.visible,i.wireframe=k.wireframe,C===O8)i.side=k.shadowSide!==null?k.shadowSide:k.side;else i.side=k.shadowSide!==null?k.shadowSide:N[k.side];if(i.alphaMap=k.alphaMap,i.alphaTest=k.alphaToCoverage===!0?0.5:k.alphaTest,i.map=k.map,i.clipShadows=k.clipShadows,i.clippingPlanes=k.clippingPlanes,i.clipIntersection=k.clipIntersection,i.displacementMap=k.displacementMap,i.displacementScale=k.displacementScale,i.displacementBias=k.displacementBias,i.wireframeLinewidth=k.wireframeLinewidth,i.linewidth=k.linewidth,O.isPointLight===!0&&i.isMeshDistanceMaterial===!0){let l=J.properties.get(i);l.light=O}return i}function z(S,k,O,C,i){if(S.visible===!1)return;if(S.layers.test(k.layers)&&(S.isMesh||S.isLine||S.isPoints)){if((S.castShadow||S.receiveShadow&&i===O8)&&(!S.frustumCulled||S.intersectsFrustum(K))){S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld);let U0=Q.update(S),m=S.material;if(Array.isArray(m)){let Q0=U0.groups;for(let X0=0,J0=Q0.length;X0<J0;X0++){let L0=Q0[X0],W0=m[L0.materialIndex];if(W0&&W0.visible){let r=T(S,W0,C,i);S.onBeforeShadow(J,S,k,O,U0,r,L0),J.renderBufferDirect(O,null,U0,r,S,L0),S.onAfterShadow(J,S,k,O,U0,r,L0)}}}else if(m.visible){let Q0=T(S,m,C,i);S.onBeforeShadow(J,S,k,O,U0,Q0,null),J.renderBufferDirect(O,null,U0,Q0,S,null),S.onAfterShadow(J,S,k,O,U0,Q0,null)}}}let l=S.children;for(let U0=0,m=l.length;U0<m;U0++)z(l[U0],k,O,C,i)}function _(S){S.target.removeEventListener("dispose",_);for(let O in G){let C=G[O],i=S.target.uuid;if(i in C)C[i].dispose(),delete C[i]}}}function EG(J,Q){function $(){let c=!1,I0=new y1,G0=null,k0=new y1(0,0,0,0);return{setMask:function(v0){if(G0!==v0&&!c)J.colorMask(v0,v0,v0,v0),G0=v0},setLocked:function(v0){c=v0},setClear:function(v0,V0,A0,t0,h0){if(h0===!0)v0*=t0,V0*=t0,A0*=t0;if(I0.set(v0,V0,A0,t0),k0.equals(I0)===!1)J.clearColor(v0,V0,A0,t0),k0.copy(I0)},reset:function(){c=!1,G0=null,k0.set(-1,0,0,0)}}}function K(){let c=!1,I0=!1,G0=null,k0=null,v0=null;return{setReversed:function(V0){if(I0!==V0){let A0=Q.get("EXT_clip_control");if(V0)A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.ZERO_TO_ONE_EXT);else A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.NEGATIVE_ONE_TO_ONE_EXT);I0=V0;let t0=v0;v0=null,this.setClear(t0)}},getReversed:function(){return I0},setTest:function(V0){if(V0)O0(J.DEPTH_TEST);else D0(J.DEPTH_TEST)},setMask:function(V0){if(G0!==V0&&!c)J.depthMask(V0),G0=V0},setFunc:function(V0){if(I0)V0=K3[V0];if(k0!==V0){switch(V0){case T$:J.depthFunc(J.NEVER);break;case k$:J.depthFunc(J.ALWAYS);break;case S$:J.depthFunc(J.LESS);break;case r2:J.depthFunc(J.LEQUAL);break;case j$:J.depthFunc(J.EQUAL);break;case w$:J.depthFunc(J.GEQUAL);break;case y$:J.depthFunc(J.GREATER);break;case f$:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}k0=V0}},setLocked:function(V0){c=V0},setClear:function(V0){if(v0!==V0){if(v0=V0,I0)V0=1-V0;J.clearDepth(V0)}},reset:function(){c=!1,G0=null,k0=null,v0=null,I0=!1}}}function Z(){let c=!1,I0=null,G0=null,k0=null,v0=null,V0=null,A0=null,t0=null,h0=null;return{setTest:function(m0){if(!c)if(m0)O0(J.STENCIL_TEST);else D0(J.STENCIL_TEST)},setMask:function(m0){if(I0!==m0&&!c)J.stencilMask(m0),I0=m0},setFunc:function(m0,j1,T1){if(G0!==m0||k0!==j1||v0!==T1)J.stencilFunc(m0,j1,T1),G0=m0,k0=j1,v0=T1},setOp:function(m0,j1,T1){if(V0!==m0||A0!==j1||t0!==T1)J.stencilOp(m0,j1,T1),V0=m0,A0=j1,t0=T1},setLocked:function(m0){c=m0},setClear:function(m0){if(h0!==m0)J.clearStencil(m0),h0=m0},reset:function(){c=!1,I0=null,G0=null,k0=null,v0=null,V0=null,A0=null,t0=null,h0=null}}}let W=new $,Y=new K,H=new Z,U=new WeakMap,G=new WeakMap,X={},N={},q={},E=new WeakMap,L=[],B=null,D=!1,F=null,A=null,T=null,z=null,_=null,S=null,k=null,O=new n0(0,0,0),C=0,i=!1,x=null,l=null,U0=null,m=null,Q0=null,X0=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J0=!1,L0=0,W0=J.getParameter(J.VERSION);if(W0.indexOf("WebGL")!==-1)L0=parseFloat(/^WebGL (\d)/.exec(W0)[1]),J0=L0>=1;else if(W0.indexOf("OpenGL ES")!==-1)L0=parseFloat(/^OpenGL ES (\d)/.exec(W0)[1]),J0=L0>=2;let r=null,N0={},P0=J.getParameter(J.SCISSOR_BOX),y0=J.getParameter(J.VIEWPORT),Z1=new y1().fromArray(P0),d0=new y1().fromArray(y0);function K0(c,I0,G0,k0){let v0=new Uint8Array(4),V0=J.createTexture();J.bindTexture(c,V0),J.texParameteri(c,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(c,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let A0=0;A0<G0;A0++)if(c===J.TEXTURE_3D||c===J.TEXTURE_2D_ARRAY)J.texImage3D(I0,0,J.RGBA,1,1,k0,0,J.RGBA,J.UNSIGNED_BYTE,v0);else J.texImage2D(I0+A0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,v0);return V0}let F0={};F0[J.TEXTURE_2D]=K0(J.TEXTURE_2D,J.TEXTURE_2D,1),F0[J.TEXTURE_CUBE_MAP]=K0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),F0[J.TEXTURE_2D_ARRAY]=K0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),F0[J.TEXTURE_3D]=K0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),Y.setClear(1),H.setClear(0),O0(J.DEPTH_TEST),Y.setFunc(r2),v(!1),p(n2),O0(J.CULL_FACE),w(g7);function O0(c){if(X[c]!==!0)J.enable(c),X[c]=!0}function D0(c){if(X[c]!==!1)J.disable(c),X[c]=!1}function _0(c,I0){if(q[c]!==I0){if(J.bindFramebuffer(c,I0),q[c]=I0,c===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=I0;if(c===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=I0;return!0}return!1}function z0(c,I0){let G0=L,k0=!1;if(c){if(G0=E.get(I0),G0===void 0)G0=[],E.set(I0,G0);let v0=c.textures;if(G0.length!==v0.length||G0[0]!==J.COLOR_ATTACHMENT0){for(let V0=0,A0=v0.length;V0<A0;V0++)G0[V0]=J.COLOR_ATTACHMENT0+V0;G0.length=v0.length,k0=!0}}else if(G0[0]!==J.BACK)G0[0]=J.BACK,k0=!0;if(k0)J.drawBuffers(G0)}function o0(c){if(B!==c)return J.useProgram(c),B=c,!0;return!1}let q0={[B8]:J.FUNC_ADD,[X$]:J.FUNC_SUBTRACT,[G$]:J.FUNC_REVERSE_SUBTRACT};q0[q$]=J.MIN,q0[F$]=J.MAX;let V={[N$]:J.ZERO,[D$]:J.ONE,[E$]:J.SRC_COLOR,[M$]:J.SRC_ALPHA,[C$]:J.SRC_ALPHA_SATURATE,[z$]:J.DST_COLOR,[L$]:J.DST_ALPHA,[R$]:J.ONE_MINUS_SRC_COLOR,[V$]:J.ONE_MINUS_SRC_ALPHA,[B$]:J.ONE_MINUS_DST_COLOR,[O$]:J.ONE_MINUS_DST_ALPHA,[P$]:J.CONSTANT_COLOR,[I$]:J.ONE_MINUS_CONSTANT_COLOR,[A$]:J.CONSTANT_ALPHA,[_$]:J.ONE_MINUS_CONSTANT_ALPHA};function w(c,I0,G0,k0,v0,V0,A0,t0,h0,m0){if(c===g7){if(D===!0)D0(J.BLEND),D=!1;return}if(D===!1)O0(J.BLEND),D=!0;if(c!==U$){if(c!==F||m0!==i){if(A!==B8||_!==B8)J.blendEquation(J.FUNC_ADD),A=B8,_=B8;if(m0)switch(c){case H5:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case i2:J.blendFunc(J.ONE,J.ONE);break;case o2:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case a2:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:i0("WebGLState: Invalid blending: ",c);break}else switch(c){case H5:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case i2:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case o2:i0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a2:i0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:i0("WebGLState: Invalid blending: ",c);break}T=null,z=null,S=null,k=null,O.set(0,0,0),C=0,F=c,i=m0}return}if(v0=v0||I0,V0=V0||G0,A0=A0||k0,I0!==A||v0!==_)J.blendEquationSeparate(q0[I0],q0[v0]),A=I0,_=v0;if(G0!==T||k0!==z||V0!==S||A0!==k)J.blendFuncSeparate(V[G0],V[k0],V[V0],V[A0]),T=G0,z=k0,S=V0,k=A0;if(t0.equals(O)===!1||h0!==C)J.blendColor(t0.r,t0.g,t0.b,h0),O.copy(t0),C=h0;F=c,i=!1}function y(c,I0){c.side===S1?D0(J.CULL_FACE):O0(J.CULL_FACE);let G0=c.side===Z7;if(I0)G0=!G0;v(G0),c.blending===H5&&c.transparent===!1?w(g7):w(c.blending,c.blendEquation,c.blendSrc,c.blendDst,c.blendEquationAlpha,c.blendSrcAlpha,c.blendDstAlpha,c.blendColor,c.blendAlpha,c.premultipliedAlpha),Y.setFunc(c.depthFunc),Y.setTest(c.depthTest),Y.setMask(c.depthWrite),W.setMask(c.colorWrite);let k0=c.stencilWrite;if(H.setTest(k0),k0)H.setMask(c.stencilWriteMask),H.setFunc(c.stencilFunc,c.stencilRef,c.stencilFuncMask),H.setOp(c.stencilFail,c.stencilZFail,c.stencilZPass);h(c.polygonOffset,c.polygonOffsetFactor,c.polygonOffsetUnits),c.alphaToCoverage===!0?O0(J.SAMPLE_ALPHA_TO_COVERAGE):D0(J.SAMPLE_ALPHA_TO_COVERAGE)}function v(c){if(x!==c){if(c)J.frontFace(J.CW);else J.frontFace(J.CCW);x=c}}function p(c){if(c!==W$){if(O0(J.CULL_FACE),c!==l)if(c===n2)J.cullFace(J.BACK);else if(c===Y$)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else D0(J.CULL_FACE);l=c}function b(c){if(c!==U0){if(J0)J.lineWidth(c);U0=c}}function h(c,I0,G0){if(c){if(O0(J.POLYGON_OFFSET_FILL),m!==I0||Q0!==G0){if(m=I0,Q0=G0,Y.getReversed())I0=-I0;J.polygonOffset(I0,G0)}}else D0(J.POLYGON_OFFSET_FILL)}function u(c){if(c)O0(J.SCISSOR_TEST);else D0(J.SCISSOR_TEST)}function I(c){if(c===void 0)c=J.TEXTURE0+X0-1;if(r!==c)J.activeTexture(c),r=c}function n(c,I0,G0){if(G0===void 0)if(r===null)G0=J.TEXTURE0+X0-1;else G0=r;let k0=N0[G0];if(k0===void 0)k0={type:void 0,texture:void 0},N0[G0]=k0;if(k0.type!==c||k0.texture!==I0){if(r!==G0)J.activeTexture(G0),r=G0;J.bindTexture(c,I0||F0[c]),k0.type=c,k0.texture=I0}}function o(){let c=N0[r];if(c!==void 0&&c.type!==void 0)J.bindTexture(c.type,null),c.type=void 0,c.texture=void 0}function d(){try{J.compressedTexImage2D(...arguments)}catch(c){i0("WebGLState:",c)}}function M(){try{J.compressedTexImage3D(...arguments)}catch(c){i0("WebGLState:",c)}}function R(){try{J.texSubImage2D(...arguments)}catch(c){i0("WebGLState:",c)}}function j(){try{J.texSubImage3D(...arguments)}catch(c){i0("WebGLState:",c)}}function g(){try{J.compressedTexSubImage2D(...arguments)}catch(c){i0("WebGLState:",c)}}function a(){try{J.compressedTexSubImage3D(...arguments)}catch(c){i0("WebGLState:",c)}}function H0(){try{J.texStorage2D(...arguments)}catch(c){i0("WebGLState:",c)}}function E0(){try{J.texStorage3D(...arguments)}catch(c){i0("WebGLState:",c)}}function $0(){try{J.texImage2D(...arguments)}catch(c){i0("WebGLState:",c)}}function Z0(){try{J.texImage3D(...arguments)}catch(c){i0("WebGLState:",c)}}function B0(c){if(N[c]!==void 0)return N[c];else return J.getParameter(c)}function f0(c,I0){if(N[c]!==I0)J.pixelStorei(c,I0),N[c]=I0}function T0(c){if(Z1.equals(c)===!1)J.scissor(c.x,c.y,c.z,c.w),Z1.copy(c)}function C0(c){if(d0.equals(c)===!1)J.viewport(c.x,c.y,c.z,c.w),d0.copy(c)}function l0(c,I0){let G0=G.get(I0);if(G0===void 0)G0=new WeakMap,G.set(I0,G0);let k0=G0.get(c);if(k0===void 0)k0=J.getUniformBlockIndex(I0,c.name),G0.set(c,k0)}function c0(c,I0){let k0=G.get(I0).get(c);if(U.get(I0)!==k0)J.uniformBlockBinding(I0,k0,c.__bindingPointIndex),U.set(I0,k0)}function U1(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),X={},N={},r=null,N0={},q={},E=new WeakMap,L=[],B=null,D=!1,F=null,A=null,T=null,z=null,_=null,S=null,k=null,O=new n0(0,0,0),C=0,i=!1,x=null,l=null,U0=null,m=null,Q0=null,Z1.set(0,0,J.canvas.width,J.canvas.height),d0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),Y.reset(),H.reset()}return{buffers:{color:W,depth:Y,stencil:H},enable:O0,disable:D0,bindFramebuffer:_0,drawBuffers:z0,useProgram:o0,setBlending:w,setMaterial:y,setFlipSided:v,setCullFace:p,setLineWidth:b,setPolygonOffset:h,setScissorTest:u,activeTexture:I,bindTexture:n,unbindTexture:o,compressedTexImage2D:d,compressedTexImage3D:M,texImage2D:$0,texImage3D:Z0,pixelStorei:f0,getParameter:B0,updateUBOMapping:l0,uniformBlockBinding:c0,texStorage2D:H0,texStorage3D:E0,texSubImage2D:R,texSubImage3D:j,compressedTexSubImage2D:g,compressedTexSubImage3D:a,scissor:T0,viewport:C0,reset:U1}}function RG(J,Q,$,K,Z,W,Y){let H=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),G=new R0,X=new WeakMap,N=new Set,q,E=new WeakMap,L=!1;try{L=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function B(M,R){return L?new OffscreenCanvas(M,R):J5("canvas")}function D(M,R,j){let g=1,a=d(M);if(a.width>j||a.height>j)g=j/Math.max(a.width,a.height);if(g<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let H0=Math.floor(g*a.width),E0=Math.floor(g*a.height);if(q===void 0)q=B(H0,E0);let $0=R?B(H0,E0):q;return $0.width=H0,$0.height=E0,$0.getContext("2d").drawImage(M,0,0,H0,E0),s0("WebGLRenderer: Texture has been resized from ("+a.width+"x"+a.height+") to ("+H0+"x"+E0+")."),$0}else{if("data"in M)s0("WebGLRenderer: Image in DataTexture is too big ("+a.width+"x"+a.height+").");return M}return M}function F(M){return M.generateMipmaps}function A(M){J.generateMipmap(M)}function T(M){if(M.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(M.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function z(M,R,j,g,a,H0=!1){if(M!==null){if(J[M]!==void 0)return J[M];s0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let E0;if(g){if(E0=Q.get("EXT_texture_norm16"),!E0)s0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let $0=R;if(R===J.RED){if(j===J.FLOAT)$0=J.R32F;if(j===J.HALF_FLOAT)$0=J.R16F;if(j===J.UNSIGNED_BYTE)$0=J.R8;if(j===J.UNSIGNED_SHORT&&E0)$0=E0.R16_EXT;if(j===J.SHORT&&E0)$0=E0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(j===J.UNSIGNED_BYTE)$0=J.R8UI;if(j===J.UNSIGNED_SHORT)$0=J.R16UI;if(j===J.UNSIGNED_INT)$0=J.R32UI;if(j===J.BYTE)$0=J.R8I;if(j===J.SHORT)$0=J.R16I;if(j===J.INT)$0=J.R32I}if(R===J.RG){if(j===J.FLOAT)$0=J.RG32F;if(j===J.HALF_FLOAT)$0=J.RG16F;if(j===J.UNSIGNED_BYTE)$0=J.RG8;if(j===J.UNSIGNED_SHORT&&E0)$0=E0.RG16_EXT;if(j===J.SHORT&&E0)$0=E0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(j===J.UNSIGNED_BYTE)$0=J.RG8UI;if(j===J.UNSIGNED_SHORT)$0=J.RG16UI;if(j===J.UNSIGNED_INT)$0=J.RG32UI;if(j===J.BYTE)$0=J.RG8I;if(j===J.SHORT)$0=J.RG16I;if(j===J.INT)$0=J.RG32I}if(R===J.RGB_INTEGER){if(j===J.UNSIGNED_BYTE)$0=J.RGB8UI;if(j===J.UNSIGNED_SHORT)$0=J.RGB16UI;if(j===J.UNSIGNED_INT)$0=J.RGB32UI;if(j===J.BYTE)$0=J.RGB8I;if(j===J.SHORT)$0=J.RGB16I;if(j===J.INT)$0=J.RGB32I}if(R===J.RGBA_INTEGER){if(j===J.UNSIGNED_BYTE)$0=J.RGBA8UI;if(j===J.UNSIGNED_SHORT)$0=J.RGBA16UI;if(j===J.UNSIGNED_INT)$0=J.RGBA32UI;if(j===J.BYTE)$0=J.RGBA8I;if(j===J.SHORT)$0=J.RGBA16I;if(j===J.INT)$0=J.RGBA32I}if(R===J.RGB){if(j===J.UNSIGNED_SHORT&&E0)$0=E0.RGB16_EXT;if(j===J.SHORT&&E0)$0=E0.RGB16_SNORM_EXT;if(j===J.UNSIGNED_INT_5_9_9_9_REV)$0=J.RGB9_E5;if(j===J.UNSIGNED_INT_10F_11F_11F_REV)$0=J.R11F_G11F_B10F}if(R===J.RGBA){let Z0=H0?l4:Y1.getTransfer(a);if(j===J.FLOAT)$0=J.RGBA32F;if(j===J.HALF_FLOAT)$0=J.RGBA16F;if(j===J.UNSIGNED_BYTE)$0=Z0===_1?J.SRGB8_ALPHA8:J.RGBA8;if(j===J.UNSIGNED_SHORT&&E0)$0=E0.RGBA16_EXT;if(j===J.SHORT&&E0)$0=E0.RGBA16_SNORM_EXT;if(j===J.UNSIGNED_SHORT_4_4_4_4)$0=J.RGBA4;if(j===J.UNSIGNED_SHORT_5_5_5_1)$0=J.RGB5_A1}if($0===J.R16F||$0===J.R32F||$0===J.RG16F||$0===J.RG32F||$0===J.RGBA16F||$0===J.RGBA32F)Q.get("EXT_color_buffer_float");return $0}function _(M,R){let j;if(M){if(R===null||R===V6||R===I8)j=J.DEPTH24_STENCIL8;else if(R===$6)j=J.DEPTH32F_STENCIL8;else if(R===q5)j=J.DEPTH24_STENCIL8,s0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===V6||R===I8)j=J.DEPTH_COMPONENT24;else if(R===$6)j=J.DEPTH_COMPONENT32F;else if(R===q5)j=J.DEPTH_COMPONENT16;return j}function S(M,R){if(F(M)===!0||M.isFramebufferTexture&&M.minFilter!==M6&&M.minFilter!==W7)return Math.log2(Math.max(R.width,R.height))+1;else if(M.mipmaps!==void 0&&M.mipmaps.length>0)return M.mipmaps.length;else if(M.isCompressedTexture&&Array.isArray(M.image))return R.mipmaps.length;else return 1}function k(M){let R=M.target;if(R.removeEventListener("dispose",k),C(R),R.isVideoTexture)X.delete(R);if(R.isHTMLTexture)N.delete(R)}function O(M){let R=M.target;R.removeEventListener("dispose",O),x(R)}function C(M){let R=K.get(M);if(R.__webglInit===void 0)return;let j=M.source,g=E.get(j);if(g){let a=g[R.__cacheKey];if(a.usedTimes--,a.usedTimes===0)i(M);if(Object.keys(g).length===0)E.delete(j)}K.remove(M)}function i(M){let R=K.get(M);J.deleteTexture(R.__webglTexture);let j=M.source,g=E.get(j);delete g[R.__cacheKey],Y.memory.textures--}function x(M){let R=K.get(M);if(M.depthTexture)M.depthTexture.dispose(),K.remove(M.depthTexture);if(M.isWebGLCubeRenderTarget)for(let g=0;g<6;g++){if(Array.isArray(R.__webglFramebuffer[g]))for(let a=0;a<R.__webglFramebuffer[g].length;a++)J.deleteFramebuffer(R.__webglFramebuffer[g][a]);else J.deleteFramebuffer(R.__webglFramebuffer[g]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[g])}else{if(Array.isArray(R.__webglFramebuffer))for(let g=0;g<R.__webglFramebuffer.length;g++)J.deleteFramebuffer(R.__webglFramebuffer[g]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let g=0;g<R.__webglColorRenderbuffer.length;g++)if(R.__webglColorRenderbuffer[g])J.deleteRenderbuffer(R.__webglColorRenderbuffer[g])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=M.textures;for(let g=0,a=j.length;g<a;g++){let H0=K.get(j[g]);if(H0.__webglTexture)J.deleteTexture(H0.__webglTexture),Y.memory.textures--;K.remove(j[g])}K.remove(M)}let l=0;function U0(){l=0}function m(){return l}function Q0(M){l=M}function X0(){let M=l;if(M>=Z.maxTextures)s0("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+Z.maxTextures);return l+=1,M}function J0(M){let R=[];return R.push(M.wrapS),R.push(M.wrapT),R.push(M.wrapR||0),R.push(M.magFilter),R.push(M.minFilter),R.push(M.anisotropy),R.push(M.internalFormat),R.push(M.format),R.push(M.type),R.push(M.generateMipmaps),R.push(M.premultiplyAlpha),R.push(M.flipY),R.push(M.unpackAlignment),R.push(M.colorSpace),R.join()}function L0(M,R){let j=K.get(M);if(M.isVideoTexture)n(M);if(M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&j.__version!==M.version){let g=M.image;if(g===null)s0("WebGLRenderer: Texture marked for update but no image data found.");else if(g.complete===!1)s0("WebGLRenderer: Texture marked for update but image is incomplete");else{D0(j,M,R);return}}else if(M.isExternalTexture)j.__webglTexture=M.sourceTexture?M.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,j.__webglTexture,J.TEXTURE0+R)}function W0(M,R){let j=K.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&j.__version!==M.version){D0(j,M,R);return}else if(M.isExternalTexture)j.__webglTexture=M.sourceTexture?M.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,j.__webglTexture,J.TEXTURE0+R)}function r(M,R){let j=K.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&j.__version!==M.version){D0(j,M,R);return}$.bindTexture(J.TEXTURE_3D,j.__webglTexture,J.TEXTURE0+R)}function N0(M,R){let j=K.get(M);if(M.isCubeDepthTexture!==!0&&M.version>0&&j.__version!==M.version){_0(j,M,R);return}$.bindTexture(J.TEXTURE_CUBE_MAP,j.__webglTexture,J.TEXTURE0+R)}let P0={[A9]:J.REPEAT,[P8]:J.CLAMP_TO_EDGE,[h$]:J.MIRRORED_REPEAT},y0={[M6]:J.NEAREST,[g$]:J.NEAREST_MIPMAP_NEAREST,[G5]:J.NEAREST_MIPMAP_LINEAR,[W7]:J.LINEAR,[_9]:J.LINEAR_MIPMAP_NEAREST,[w6]:J.LINEAR_MIPMAP_LINEAR},Z1={[i$]:J.NEVER,[e$]:J.ALWAYS,[o$]:J.LESS,[f9]:J.LEQUAL,[a$]:J.EQUAL,[v9]:J.GEQUAL,[r$]:J.GREATER,[t$]:J.NOTEQUAL};function d0(M,R){if(R.type===$6&&Q.has("OES_texture_float_linear")===!1&&(R.magFilter===W7||R.magFilter===_9||R.magFilter===G5||R.magFilter===w6||R.minFilter===W7||R.minFilter===_9||R.minFilter===G5||R.minFilter===w6))s0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(M,J.TEXTURE_WRAP_S,P0[R.wrapS]),J.texParameteri(M,J.TEXTURE_WRAP_T,P0[R.wrapT]),M===J.TEXTURE_3D||M===J.TEXTURE_2D_ARRAY)J.texParameteri(M,J.TEXTURE_WRAP_R,P0[R.wrapR]);if(J.texParameteri(M,J.TEXTURE_MAG_FILTER,y0[R.magFilter]),J.texParameteri(M,J.TEXTURE_MIN_FILTER,y0[R.minFilter]),R.compareFunction)J.texParameteri(M,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(M,J.TEXTURE_COMPARE_FUNC,Z1[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===M6)return;if(R.minFilter!==G5&&R.minFilter!==w6)return;if(R.type===$6&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||K.get(R).__currentAnisotropy){let j=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(M,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,Z.getMaxAnisotropy())),K.get(R).__currentAnisotropy=R.anisotropy}}}function K0(M,R){let j=!1;if(M.__webglInit===void 0)M.__webglInit=!0,R.addEventListener("dispose",k);let g=R.source,a=E.get(g);if(a===void 0)a={},E.set(g,a);let H0=J0(R);if(H0!==M.__cacheKey){if(a[H0]===void 0)a[H0]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,j=!0;a[H0].usedTimes++;let E0=a[M.__cacheKey];if(E0!==void 0){if(a[M.__cacheKey].usedTimes--,E0.usedTimes===0)i(R)}M.__cacheKey=H0,M.__webglTexture=a[H0].texture}return j}function F0(M,R,j){return Math.floor(Math.floor(M/j)/R)}function O0(M,R,j,g){let H0=M.updateRanges;if(H0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,j,g,R.data);else{H0.sort((f0,T0)=>f0.start-T0.start);let E0=0;for(let f0=1;f0<H0.length;f0++){let T0=H0[E0],C0=H0[f0],l0=T0.start+T0.count,c0=F0(C0.start,R.width,4),U1=F0(T0.start,R.width,4);if(C0.start<=l0+1&&c0===U1&&F0(C0.start+C0.count-1,R.width,4)===c0)T0.count=Math.max(T0.count,C0.start+C0.count-T0.start);else++E0,H0[E0]=C0}H0.length=E0+1;let $0=$.getParameter(J.UNPACK_ROW_LENGTH),Z0=$.getParameter(J.UNPACK_SKIP_PIXELS),B0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let f0=0,T0=H0.length;f0<T0;f0++){let C0=H0[f0],l0=Math.floor(C0.start/4),c0=Math.ceil(C0.count/4),U1=l0%R.width,c=Math.floor(l0/R.width),I0=c0,G0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,U1),$.pixelStorei(J.UNPACK_SKIP_ROWS,c),$.texSubImage2D(J.TEXTURE_2D,0,U1,c,I0,1,j,g,R.data)}M.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,$0),$.pixelStorei(J.UNPACK_SKIP_PIXELS,Z0),$.pixelStorei(J.UNPACK_SKIP_ROWS,B0)}}function D0(M,R,j){let g=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)g=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)g=J.TEXTURE_3D;let a=K0(M,R),H0=R.source;$.bindTexture(g,M.__webglTexture,J.TEXTURE0+j);let E0=K.get(H0);if(H0.version!==E0.__version||a===!0){if($.activeTexture(J.TEXTURE0+j),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let G0=Y1.getPrimaries(Y1.workingColorSpace),k0=R.colorSpace===b6?null:Y1.getPrimaries(R.colorSpace),v0=R.colorSpace===b6||G0===k0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,v0)}$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let Z0=D(R.image,!1,Z.maxTextureSize);Z0=o(R,Z0);let B0=W.convert(R.format,R.colorSpace),f0=W.convert(R.type),T0=z(R.internalFormat,B0,f0,R.normalized,R.colorSpace,R.isVideoTexture);d0(g,R);let C0,l0=R.mipmaps,c0=R.isVideoTexture!==!0,U1=E0.__version===void 0||a===!0,c=H0.dataReady,I0=S(R,Z0);if(R.isDepthTexture){if(T0=_(R.format===f6,R.type),U1)if(c0)$.texStorage2D(J.TEXTURE_2D,1,T0,Z0.width,Z0.height);else $.texImage2D(J.TEXTURE_2D,0,T0,Z0.width,Z0.height,0,B0,f0,null)}else if(R.isDataTexture)if(l0.length>0){if(c0&&U1)$.texStorage2D(J.TEXTURE_2D,I0,T0,l0[0].width,l0[0].height);for(let G0=0,k0=l0.length;G0<k0;G0++)if(C0=l0[G0],c0){if(c)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,C0.width,C0.height,B0,f0,C0.data)}else $.texImage2D(J.TEXTURE_2D,G0,T0,C0.width,C0.height,0,B0,f0,C0.data);R.generateMipmaps=!1}else if(c0){if(U1)$.texStorage2D(J.TEXTURE_2D,I0,T0,Z0.width,Z0.height);if(c)O0(R,Z0,B0,f0)}else $.texImage2D(J.TEXTURE_2D,0,T0,Z0.width,Z0.height,0,B0,f0,Z0.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(c0&&U1)$.texStorage3D(J.TEXTURE_2D_ARRAY,I0,T0,l0[0].width,l0[0].height,Z0.depth);for(let G0=0,k0=l0.length;G0<k0;G0++)if(C0=l0[G0],R.format!==m7)if(B0!==null)if(c0){if(c)if(R.layerUpdates.size>0){let v0=IJ(C0.width,C0.height,R.format,R.type);for(let V0 of R.layerUpdates){let A0=C0.data.subarray(V0*v0/C0.data.BYTES_PER_ELEMENT,(V0+1)*v0/C0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,V0,C0.width,C0.height,1,B0,A0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,C0.width,C0.height,Z0.depth,B0,C0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,G0,T0,C0.width,C0.height,Z0.depth,0,C0.data,0,0);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(c0){if(c)$.texSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,C0.width,C0.height,Z0.depth,B0,f0,C0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,G0,T0,C0.width,C0.height,Z0.depth,0,B0,f0,C0.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(c0&&U1)$.texStorage2D(J.TEXTURE_2D,I0,T0,l0[0].width,l0[0].height);for(let G0=0,k0=l0.length;G0<k0;G0++)if(C0=l0[G0],R.format!==m7)if(B0!==null)if(c0){if(c)$.compressedTexSubImage2D(J.TEXTURE_2D,G0,0,0,C0.width,C0.height,B0,C0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,G0,T0,C0.width,C0.height,0,C0.data);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(c0){if(c)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,C0.width,C0.height,B0,f0,C0.data)}else $.texImage2D(J.TEXTURE_2D,G0,T0,C0.width,C0.height,0,B0,f0,C0.data)}else if(R.isDataArrayTexture)if(c0){if(U1)$.texStorage3D(J.TEXTURE_2D_ARRAY,I0,T0,Z0.width,Z0.height,Z0.depth);if(c)if(R.layerUpdates.size>0){let G0=IJ(Z0.width,Z0.height,R.format,R.type);for(let k0 of R.layerUpdates){let v0=Z0.data.subarray(k0*G0/Z0.data.BYTES_PER_ELEMENT,(k0+1)*G0/Z0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,k0,Z0.width,Z0.height,1,B0,f0,v0)}R.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,Z0.width,Z0.height,Z0.depth,B0,f0,Z0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,T0,Z0.width,Z0.height,Z0.depth,0,B0,f0,Z0.data);else if(R.isData3DTexture)if(c0){if(U1)$.texStorage3D(J.TEXTURE_3D,I0,T0,Z0.width,Z0.height,Z0.depth);if(c)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,Z0.width,Z0.height,Z0.depth,B0,f0,Z0.data)}else $.texImage3D(J.TEXTURE_3D,0,T0,Z0.width,Z0.height,Z0.depth,0,B0,f0,Z0.data);else if(R.isFramebufferTexture){if(U1)if(c0)$.texStorage2D(J.TEXTURE_2D,I0,T0,Z0.width,Z0.height);else{let{width:G0,height:k0}=Z0;for(let v0=0;v0<I0;v0++)$.texImage2D(J.TEXTURE_2D,v0,T0,G0,k0,0,B0,f0,null),G0>>=1,k0>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in J){let G0=J.canvas;if(!G0.hasAttribute("layoutsubtree"))G0.setAttribute("layoutsubtree","true");if(Z0.parentNode!==G0){G0.appendChild(Z0),N.add(R),G0.onpaint=(k0)=>{let v0=k0.changedElements;for(let V0 of N)if(v0.includes(V0.image))V0.needsUpdate=!0},G0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,Z0);else{let{RGBA:v0,RGBA:V0,UNSIGNED_BYTE:A0}=J;J.texElementImage2D(J.TEXTURE_2D,0,v0,V0,A0,Z0)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(l0.length>0){if(c0&&U1){let G0=d(l0[0]);$.texStorage2D(J.TEXTURE_2D,I0,T0,G0.width,G0.height)}for(let G0=0,k0=l0.length;G0<k0;G0++)if(C0=l0[G0],c0){if(c)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,B0,f0,C0)}else $.texImage2D(J.TEXTURE_2D,G0,T0,B0,f0,C0);R.generateMipmaps=!1}else if(c0){if(U1){let G0=d(Z0);$.texStorage2D(J.TEXTURE_2D,I0,T0,G0.width,G0.height)}if(c)$.texSubImage2D(J.TEXTURE_2D,0,0,0,B0,f0,Z0)}else $.texImage2D(J.TEXTURE_2D,0,T0,B0,f0,Z0);if(F(R))A(g);if(E0.__version=H0.version,R.onUpdate)R.onUpdate(R)}M.__version=R.version}function _0(M,R,j){if(R.image.length!==6)return;let g=K0(M,R),a=R.source;$.bindTexture(J.TEXTURE_CUBE_MAP,M.__webglTexture,J.TEXTURE0+j);let H0=K.get(a);if(a.version!==H0.__version||g===!0){$.activeTexture(J.TEXTURE0+j);let E0=Y1.getPrimaries(Y1.workingColorSpace),$0=R.colorSpace===b6?null:Y1.getPrimaries(R.colorSpace),Z0=R.colorSpace===b6||E0===$0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z0);let B0=R.isCompressedTexture||R.image[0].isCompressedTexture,f0=R.image[0]&&R.image[0].isDataTexture,T0=[];for(let V0=0;V0<6;V0++){if(!B0&&!f0)T0[V0]=D(R.image[V0],!0,Z.maxCubemapSize);else T0[V0]=f0?R.image[V0].image:R.image[V0];T0[V0]=o(R,T0[V0])}let C0=T0[0],l0=W.convert(R.format,R.colorSpace),c0=W.convert(R.type),U1=z(R.internalFormat,l0,c0,R.normalized,R.colorSpace),c=R.isVideoTexture!==!0,I0=H0.__version===void 0||g===!0,G0=a.dataReady,k0=S(R,C0);d0(J.TEXTURE_CUBE_MAP,R);let v0;if(B0){if(c&&I0)$.texStorage2D(J.TEXTURE_CUBE_MAP,k0,U1,C0.width,C0.height);for(let V0=0;V0<6;V0++){v0=T0[V0].mipmaps;for(let A0=0;A0<v0.length;A0++){let t0=v0[A0];if(R.format!==m7)if(l0!==null)if(c){if(G0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0,0,0,t0.width,t0.height,l0,t0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0,U1,t0.width,t0.height,0,t0.data);else s0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(c){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0,0,0,t0.width,t0.height,l0,c0,t0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0,U1,t0.width,t0.height,0,l0,c0,t0.data)}}}else{if(v0=R.mipmaps,c&&I0){if(v0.length>0)k0++;let V0=d(T0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,k0,U1,V0.width,V0.height)}for(let V0=0;V0<6;V0++)if(f0){if(c){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,T0[V0].width,T0[V0].height,l0,c0,T0[V0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,U1,T0[V0].width,T0[V0].height,0,l0,c0,T0[V0].data);for(let A0=0;A0<v0.length;A0++){let h0=v0[A0].image[V0].image;if(c){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0+1,0,0,h0.width,h0.height,l0,c0,h0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0+1,U1,h0.width,h0.height,0,l0,c0,h0.data)}}else{if(c){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,l0,c0,T0[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,U1,l0,c0,T0[V0]);for(let A0=0;A0<v0.length;A0++){let t0=v0[A0];if(c){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0+1,0,0,l0,c0,t0.image[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,A0+1,U1,l0,c0,t0.image[V0])}}}if(F(R))A(J.TEXTURE_CUBE_MAP);if(H0.__version=a.version,R.onUpdate)R.onUpdate(R)}M.__version=R.version}function z0(M,R,j,g,a,H0){let E0=W.convert(j.format,j.colorSpace),$0=W.convert(j.type),Z0=z(j.internalFormat,E0,$0,j.normalized,j.colorSpace),B0=K.get(R),f0=K.get(j);if(f0.__renderTarget=R,!B0.__hasExternalTextures){let T0=Math.max(1,R.width>>H0),C0=Math.max(1,R.height>>H0);if(a===J.TEXTURE_3D||a===J.TEXTURE_2D_ARRAY)$.texImage3D(a,H0,Z0,T0,C0,R.depth,0,E0,$0,null);else $.texImage2D(a,H0,Z0,T0,C0,0,E0,$0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,M),I(R))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,g,a,f0.__webglTexture,0,u(R));else if(a===J.TEXTURE_2D||a>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,g,a,f0.__webglTexture,H0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function o0(M,R,j){if(J.bindRenderbuffer(J.RENDERBUFFER,M),R.depthBuffer){let g=R.depthTexture,a=g&&g.isDepthTexture?g.type:null,H0=_(R.stencilBuffer,a),E0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I(R))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,u(R),H0,R.width,R.height);else if(j)J.renderbufferStorageMultisample(J.RENDERBUFFER,u(R),H0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,E0,J.RENDERBUFFER,M)}else{let g=R.textures;for(let a=0;a<g.length;a++){let H0=g[a],E0=W.convert(H0.format,H0.colorSpace),$0=W.convert(H0.type),Z0=z(H0.internalFormat,E0,$0,H0.normalized,H0.colorSpace);if(I(R))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,u(R),Z0,R.width,R.height);else if(j)J.renderbufferStorageMultisample(J.RENDERBUFFER,u(R),Z0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,Z0,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function q0(M,R,j){let g=R.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,M),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let a=K.get(R.depthTexture);if(a.__renderTarget=R,!a.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0;if(g){if(a.__webglInit===void 0)a.__webglInit=!0,R.depthTexture.addEventListener("dispose",k);if(a.__webglTexture===void 0){a.__webglTexture=J.createTexture(),$.bindTexture(J.TEXTURE_CUBE_MAP,a.__webglTexture),d0(J.TEXTURE_CUBE_MAP,R.depthTexture);let B0=W.convert(R.depthTexture.format),f0=W.convert(R.depthTexture.type),T0;if(R.depthTexture.format===y6)T0=J.DEPTH_COMPONENT24;else if(R.depthTexture.format===f6)T0=J.DEPTH24_STENCIL8;for(let C0=0;C0<6;C0++)J.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+C0,0,T0,R.width,R.height,0,B0,f0,null)}}else L0(R.depthTexture,0);let H0=a.__webglTexture,E0=u(R),$0=g?J.TEXTURE_CUBE_MAP_POSITIVE_X+j:J.TEXTURE_2D,Z0=R.depthTexture.format===f6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===y6)if(I(R))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,$0,H0,0,E0);else J.framebufferTexture2D(J.FRAMEBUFFER,Z0,$0,H0,0);else if(R.depthTexture.format===f6)if(I(R))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,$0,H0,0,E0);else J.framebufferTexture2D(J.FRAMEBUFFER,Z0,$0,H0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(M){let R=K.get(M),j=M.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==M.depthTexture){let g=M.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(g){let a=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,g.removeEventListener("dispose",a)};g.addEventListener("dispose",a),R.__depthDisposeCallback=a}R.__boundDepthTexture=g}if(M.depthTexture&&!R.__autoAllocateDepthBuffer)if(j)for(let g=0;g<6;g++)q0(R.__webglFramebuffer[g],M,g);else{let g=M.texture.mipmaps;if(g&&g.length>0)q0(R.__webglFramebuffer[0],M,0);else q0(R.__webglFramebuffer,M,0)}else if(j){R.__webglDepthbuffer=[];for(let g=0;g<6;g++)if($.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[g]),R.__webglDepthbuffer[g]===void 0)R.__webglDepthbuffer[g]=J.createRenderbuffer(),o0(R.__webglDepthbuffer[g],M,!1);else{let a=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=R.__webglDepthbuffer[g];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,a,J.RENDERBUFFER,H0)}}else{let g=M.texture.mipmaps;if(g&&g.length>0)$.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),o0(R.__webglDepthbuffer,M,!1);else{let a=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,a,J.RENDERBUFFER,H0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function w(M,R,j){let g=K.get(M);if(R!==void 0)z0(g.__webglFramebuffer,M,M.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(j!==void 0)V(M)}function y(M){let R=M.texture,j=K.get(M),g=K.get(R);M.addEventListener("dispose",O);let a=M.textures,H0=M.isWebGLCubeRenderTarget===!0,E0=a.length>1;if(!E0){if(g.__webglTexture===void 0)g.__webglTexture=J.createTexture();g.__version=R.version,Y.memory.textures++}if(H0){j.__webglFramebuffer=[];for(let $0=0;$0<6;$0++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[$0]=[];for(let Z0=0;Z0<R.mipmaps.length;Z0++)j.__webglFramebuffer[$0][Z0]=J.createFramebuffer()}else j.__webglFramebuffer[$0]=J.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let $0=0;$0<R.mipmaps.length;$0++)j.__webglFramebuffer[$0]=J.createFramebuffer()}else j.__webglFramebuffer=J.createFramebuffer();if(E0)for(let $0=0,Z0=a.length;$0<Z0;$0++){let B0=K.get(a[$0]);if(B0.__webglTexture===void 0)B0.__webglTexture=J.createTexture(),Y.memory.textures++}if(M.samples>0&&I(M)===!1){j.__webglMultisampledFramebuffer=J.createFramebuffer(),j.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let $0=0;$0<a.length;$0++){let Z0=a[$0];j.__webglColorRenderbuffer[$0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,j.__webglColorRenderbuffer[$0]);let B0=W.convert(Z0.format,Z0.colorSpace),f0=W.convert(Z0.type),T0=z(Z0.internalFormat,B0,f0,Z0.normalized,Z0.colorSpace,M.isXRRenderTarget===!0),C0=u(M);J.renderbufferStorageMultisample(J.RENDERBUFFER,C0,T0,M.width,M.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+$0,J.RENDERBUFFER,j.__webglColorRenderbuffer[$0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),M.depthBuffer)j.__webglDepthRenderbuffer=J.createRenderbuffer(),o0(j.__webglDepthRenderbuffer,M,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){$.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture),d0(J.TEXTURE_CUBE_MAP,R);for(let $0=0;$0<6;$0++)if(R.mipmaps&&R.mipmaps.length>0)for(let Z0=0;Z0<R.mipmaps.length;Z0++)z0(j.__webglFramebuffer[$0][Z0],M,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,Z0);else z0(j.__webglFramebuffer[$0],M,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0);if(F(R))A(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(E0){for(let $0=0,Z0=a.length;$0<Z0;$0++){let B0=a[$0],f0=K.get(B0),T0=J.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)T0=M.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(T0,f0.__webglTexture),d0(T0,B0),z0(j.__webglFramebuffer,M,B0,J.COLOR_ATTACHMENT0+$0,T0,0),F(B0))A(T0)}$.unbindTexture()}else{let $0=J.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)$0=M.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture($0,g.__webglTexture),d0($0,R),R.mipmaps&&R.mipmaps.length>0)for(let Z0=0;Z0<R.mipmaps.length;Z0++)z0(j.__webglFramebuffer[Z0],M,R,J.COLOR_ATTACHMENT0,$0,Z0);else z0(j.__webglFramebuffer,M,R,J.COLOR_ATTACHMENT0,$0,0);if(F(R))A($0);$.unbindTexture()}if(M.depthBuffer)V(M)}function v(M){let R=M.textures;for(let j=0,g=R.length;j<g;j++){let a=R[j];if(F(a)){let H0=T(M),E0=K.get(a).__webglTexture;$.bindTexture(H0,E0),A(H0),$.unbindTexture()}}}let p=[],b=[];function h(M){if(M.samples>0){if(I(M)===!1){let{textures:R,width:j,height:g}=M,a=J.COLOR_BUFFER_BIT,H0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=K.get(M),$0=R.length>1;if($0)for(let B0=0;B0<R.length;B0++)$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,E0.__webglMultisampledFramebuffer);let Z0=M.texture.mipmaps;if(Z0&&Z0.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer);for(let B0=0;B0<R.length;B0++){if(M.resolveDepthBuffer){if(M.depthBuffer)a|=J.DEPTH_BUFFER_BIT;if(M.stencilBuffer&&M.resolveStencilBuffer)a|=J.STENCIL_BUFFER_BIT}if($0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[B0]);let f0=K.get(R[B0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,f0,0)}if(J.blitFramebuffer(0,0,j,g,0,0,j,g,a,J.NEAREST),U===!0){if(p.length=0,b.length=0,p.push(J.COLOR_ATTACHMENT0+B0),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1)p.push(H0),b.push(H0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,b);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,p)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),$0)for(let B0=0;B0<R.length;B0++){$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[B0]);let f0=K.get(R[B0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,f0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&U){let R=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function u(M){return Math.min(Z.maxSamples,M.samples)}function I(M){let R=K.get(M);return M.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function n(M){let R=Y.render.frame;if(X.get(M)!==R)X.set(M,R),M.update()}function o(M,R){let{colorSpace:j,format:g,type:a}=M;if(M.isCompressedTexture===!0||M.isVideoTexture===!0)return R;if(j!==m4&&j!==b6)if(Y1.getTransfer(j)===_1){if(g!==m7||a!==A7)s0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else i0("WebGLTextures: Unsupported texture color space:",j);return R}function d(M){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement)G.width=M.naturalWidth||M.width,G.height=M.naturalHeight||M.height;else if(typeof VideoFrame<"u"&&M instanceof VideoFrame)G.width=M.displayWidth,G.height=M.displayHeight;else G.width=M.width,G.height=M.height;return G}this.allocateTextureUnit=X0,this.resetTextureUnits=U0,this.getTextureUnits=m,this.setTextureUnits=Q0,this.setTexture2D=L0,this.setTexture2DArray=W0,this.setTexture3D=r,this.setTextureCube=N0,this.rebindTextures=w,this.setupRenderTarget=y,this.updateRenderTargetMipmap=v,this.updateMultisampleRenderTarget=h,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=z0,this.useMultisampledRTT=I,this.isReversedDepthBuffer=function(){return $.buffers.depth.getReversed()}}function MG(J,Q){function $(K,Z=b6){let W,Y=Y1.getTransfer(Z);if(K===A7)return J.UNSIGNED_BYTE;if(K===W4)return J.UNSIGNED_SHORT_4_4_4_4;if(K===Y4)return J.UNSIGNED_SHORT_5_5_5_1;if(K===l$)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===u$)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===p$)return J.BYTE;if(K===m$)return J.SHORT;if(K===q5)return J.UNSIGNED_SHORT;if(K===Z4)return J.INT;if(K===V6)return J.UNSIGNED_INT;if(K===$6)return J.FLOAT;if(K===p7)return J.HALF_FLOAT;if(K===d$)return J.ALPHA;if(K===c$)return J.RGB;if(K===m7)return J.RGBA;if(K===y6)return J.DEPTH_COMPONENT;if(K===f6)return J.DEPTH_STENCIL;if(K===s$)return J.RED;if(K===H4)return J.RED_INTEGER;if(K===v6)return J.RG;if(K===U4)return J.RG_INTEGER;if(K===X4)return J.RGBA_INTEGER;if(K===T9||K===k9||K===S9||K===j9)if(Y===_1)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(K===T9)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===k9)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===S9)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===j9)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(K===T9)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===k9)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===S9)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===j9)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===G4||K===q4||K===F4||K===N4)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(K===G4)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===q4)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===F4)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===N4)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===D4||K===E4||K===R4||K===M4||K===V4||K===w9||K===L4)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(K===D4||K===E4)return Y===_1?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(K===R4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(K===M4)return W.COMPRESSED_R11_EAC;if(K===V4)return W.COMPRESSED_SIGNED_R11_EAC;if(K===w9)return W.COMPRESSED_RG11_EAC;if(K===L4)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===O4||K===z4||K===B4||K===C4||K===P4||K===I4||K===A4||K===_4||K===T4||K===k4||K===S4||K===j4||K===w4||K===y4)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(K===O4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===z4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===B4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===C4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===P4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===I4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===A4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===_4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===T4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===k4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===S4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===j4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===w4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===y4)return Y===_1?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===f4||K===v4||K===b4)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(K===f4)return Y===_1?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===v4)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===b4)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===x4||K===h4||K===y9||K===g4)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(K===x4)return W.COMPRESSED_RED_RGTC1_EXT;if(K===h4)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===y9)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===g4)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===I8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var VG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LG=`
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

}`;class o3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new c9(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new V7({vertexShader:VG,fragmentShader:LG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new M0(new M1(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a3 extends l7{constructor(J,Q){super();let $=this,K=null,Z=1,W=null,Y="local-floor",H=1,U=null,G=null,X=null,N=null,q=null,E=null,L=typeof XRWebGLBinding<"u",B=new o3,D={},F=Q.getContextAttributes(),A=null,T=null,z=[],_=[],S=new R0,k=null,O=null,C=new u1;C.viewport=new y1;let i=new u1;i.viewport=new y1;let x=[C,i],l=new zJ,U0=null,m=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K0){let F0=z[K0];if(F0===void 0)F0=new N5,z[K0]=F0;return F0.getTargetRaySpace()},this.getControllerGrip=function(K0){let F0=z[K0];if(F0===void 0)F0=new N5,z[K0]=F0;return F0.getGripSpace()},this.getHand=function(K0){let F0=z[K0];if(F0===void 0)F0=new N5,z[K0]=F0;return F0.getHandSpace()};function Q0(K0){let F0=_.indexOf(K0.inputSource);if(F0===-1)return;let O0=z[F0];if(O0!==void 0)O0.update(K0.inputSource,K0.frame,U||W),O0.dispatchEvent({type:K0.type,data:K0.inputSource})}function X0(){K.removeEventListener("select",Q0),K.removeEventListener("selectstart",Q0),K.removeEventListener("selectend",Q0),K.removeEventListener("squeeze",Q0),K.removeEventListener("squeezestart",Q0),K.removeEventListener("squeezeend",Q0),K.removeEventListener("end",X0),K.removeEventListener("inputsourceschange",J0);for(let K0=0;K0<z.length;K0++){let F0=_[K0];if(F0===null)continue;_[K0]=null,z[K0].disconnect(F0)}U0=null,m=null,B.reset();for(let K0 in D)delete D[K0];if(J.setRenderTarget(A),q=null,N=null,X=null,K=null,T=null,d0.stop(),$.isPresenting=!1,J.setPixelRatio(k),J.setSize(S.width,S.height,!1),O!==null){let K0=O.camera;K0.fov=O.fov,K0.zoom=O.zoom,K0.updateProjectionMatrix(),O=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K0){if(Z=K0,$.isPresenting===!0)s0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K0){if(Y=K0,$.isPresenting===!0)s0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||W},this.setReferenceSpace=function(K0){U=K0},this.getBaseLayer=function(){return N!==null?N:q},this.getBinding=function(){if(X===null&&L)X=new XRWebGLBinding(K,Q);return X},this.getFrame=function(){return E},this.getSession=function(){return K},this.setSession=async function(K0){if(K=K0,K!==null){if(A=J.getRenderTarget(),K.addEventListener("select",Q0),K.addEventListener("selectstart",Q0),K.addEventListener("selectend",Q0),K.addEventListener("squeeze",Q0),K.addEventListener("squeezestart",Q0),K.addEventListener("squeezeend",Q0),K.addEventListener("end",X0),K.addEventListener("inputsourceschange",J0),F.xrCompatible!==!0)await Q.makeXRCompatible();if(k=J.getPixelRatio(),J.getSize(S),!(L&&("createProjectionLayer"in XRWebGLBinding.prototype))){let O0={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:Z};q=new XRWebGLLayer(K,Q,O0),K.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),T=new $7(q.framebufferWidth,q.framebufferHeight,{format:m7,type:A7,colorSpace:J.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let O0=null,D0=null,_0=null;if(F.depth)_0=F.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,O0=F.stencil?f6:y6,D0=F.stencil?I8:V6;let z0={colorFormat:Q.RGBA8,depthFormat:_0,scaleFactor:Z};X=this.getBinding(),N=X.createProjectionLayer(z0),K.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),T=new $7(N.textureWidth,N.textureHeight,{format:m7,type:A7,depthTexture:new h6(N.textureWidth,N.textureHeight,D0,void 0,void 0,void 0,void 0,void 0,void 0,O0),stencilBuffer:F.stencil,colorSpace:J.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(H),U=null,W=await K.requestReferenceSpace(Y),d0.setContext(K),d0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return B.getDepthTexture()};function J0(K0){for(let F0=0;F0<K0.removed.length;F0++){let O0=K0.removed[F0],D0=_.indexOf(O0);if(D0>=0)_[D0]=null,z[D0].disconnect(O0)}for(let F0=0;F0<K0.added.length;F0++){let O0=K0.added[F0],D0=_.indexOf(O0);if(D0===-1){for(let z0=0;z0<z.length;z0++)if(z0>=_.length){_.push(O0),D0=z0;break}else if(_[z0]===null){_[z0]=O0,D0=z0;break}if(D0===-1)break}let _0=z[D0];if(_0)_0.connect(O0)}}let L0=new f,W0=new f;function r(K0,F0,O0){L0.setFromMatrixPosition(F0.matrixWorld),W0.setFromMatrixPosition(O0.matrixWorld);let D0=L0.distanceTo(W0),_0=F0.projectionMatrix.elements,z0=O0.projectionMatrix.elements,o0=_0[14]/(_0[10]-1),q0=_0[14]/(_0[10]+1),V=(_0[9]+1)/_0[5],w=(_0[9]-1)/_0[5],y=(_0[8]-1)/_0[0],v=(z0[8]+1)/z0[0],p=o0*y,b=o0*v,h=D0/(-y+v),u=h*-y;if(F0.matrixWorld.decompose(K0.position,K0.quaternion,K0.scale),K0.translateX(u),K0.translateZ(h),K0.matrixWorld.compose(K0.position,K0.quaternion,K0.scale),K0.matrixWorldInverse.copy(K0.matrixWorld).invert(),_0[10]===-1)K0.projectionMatrix.copy(F0.projectionMatrix),K0.projectionMatrixInverse.copy(F0.projectionMatrixInverse);else{let I=o0+h,n=q0+h,o=p-u,d=b+(D0-u),M=V*q0/n*I,R=w*q0/n*I;K0.projectionMatrix.makePerspective(o,d,M,R,I,n),K0.projectionMatrixInverse.copy(K0.projectionMatrix).invert()}}function N0(K0,F0){if(F0===null)K0.matrixWorld.copy(K0.matrix);else K0.matrixWorld.multiplyMatrices(F0.matrixWorld,K0.matrix);K0.matrixWorldInverse.copy(K0.matrixWorld).invert()}this.updateCamera=function(K0){if(K===null)return;let{near:F0,far:O0}=K0;if(B.texture!==null){if(B.depthNear>0)F0=B.depthNear;if(B.depthFar>0)O0=B.depthFar}if(l.near=i.near=C.near=F0,l.far=i.far=C.far=O0,U0!==l.near||m!==l.far)K.updateRenderState({depthNear:l.near,depthFar:l.far}),U0=l.near,m=l.far;l.layers.mask=K0.layers.mask|6,C.layers.mask=l.layers.mask&-5,i.layers.mask=l.layers.mask&-3;let D0=K0.parent,_0=l.cameras;N0(l,D0);for(let z0=0;z0<_0.length;z0++)N0(_0[z0],D0);if(_0.length===2)r(l,C,i);else l.projectionMatrix.copy(C.projectionMatrix);if(O===null&&K0.isPerspectiveCamera)O={camera:K0,fov:K0.fov,zoom:K0.zoom};P0(K0,l,D0)};function P0(K0,F0,O0){if(O0===null)K0.matrix.copy(F0.matrixWorld);else K0.matrix.copy(O0.matrixWorld),K0.matrix.invert(),K0.matrix.multiply(F0.matrixWorld);if(K0.matrix.decompose(K0.position,K0.quaternion,K0.scale),K0.updateMatrixWorld(!0),K0.projectionMatrix.copy(F0.projectionMatrix),K0.projectionMatrixInverse.copy(F0.projectionMatrixInverse),K0.isPerspectiveCamera)K0.fov=V8*2*Math.atan(1/K0.projectionMatrix.elements[5]),K0.zoom=1}this.getCamera=function(){return l},this.getFoveation=function(){if(N===null&&q===null)return;return H},this.setFoveation=function(K0){if(H=K0,N!==null)N.fixedFoveation=K0;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=K0},this.hasDepthSensing=function(){return B.texture!==null},this.getDepthSensingMesh=function(){return B.getMesh(l)},this.getCameraTexture=function(K0){return D[K0]};let y0=null;function Z1(K0,F0){if(G=F0.getViewerPose(U||W),E=F0,G!==null){let O0=G.views;if(q!==null)J.setRenderTargetFramebuffer(T,q.framebuffer),J.setRenderTarget(T);let D0=!1;if(O0.length!==l.cameras.length)l.cameras.length=0,D0=!0;for(let q0=0;q0<O0.length;q0++){let V=O0[q0],w=null;if(q!==null)w=q.getViewport(V);else{let v=X.getViewSubImage(N,V);if(w=v.viewport,q0===0)J.setRenderTargetTextures(T,v.colorTexture,v.depthStencilTexture),J.setRenderTarget(T)}let y=x[q0];if(y===void 0)y=new u1,y.layers.enable(q0),y.viewport=new y1,x[q0]=y;if(y.matrix.fromArray(V.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.projectionMatrix.fromArray(V.projectionMatrix),y.projectionMatrixInverse.copy(y.projectionMatrix).invert(),y.viewport.set(w.x,w.y,w.width,w.height),q0===0)l.matrix.copy(y.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale);if(D0===!0)l.cameras.push(y)}let _0=K.enabledFeatures;if(_0&&_0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&L){X=$.getBinding();let q0=X.getDepthInformation(O0[0]);if(q0&&q0.isValid&&q0.texture)B.init(q0,K.renderState)}if(_0&&_0.includes("camera-access")&&L){J.state.unbindTexture(),X=$.getBinding();for(let q0=0;q0<O0.length;q0++){let V=O0[q0].camera;if(V){let w=D[V];if(!w)w=new c9,D[V]=w;let y=X.getCameraImage(V);w.sourceTexture=y}}}}for(let O0=0;O0<z.length;O0++){let D0=_[O0],_0=z[O0];if(D0!==null&&_0!==void 0)_0.update(D0,F0,U||W)}if(y0)y0(K0,F0);if(F0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:F0});E=null}let d0=new h3;d0.setAnimationLoop(Z1),this.setAnimationLoop=function(K0){y0=K0},this.dispose=function(){}}}var OG=new X1,r3=new r0;r3.set(-1,0,0,0,1,0,0,0,1);function zG(J,Q){function $(D,F){if(D.matrixAutoUpdate===!0)D.updateMatrix();F.value.copy(D.matrix)}function K(D,F){if(F.color.getRGB(D.fogColor.value,YJ(J)),F.isFog)D.fogNear.value=F.near,D.fogFar.value=F.far;else if(F.isFogExp2)D.fogDensity.value=F.density}function Z(D,F,A,T,z){if(F.isNodeMaterial)F.uniformsNeedUpdate=!1;else if(F.isMeshBasicMaterial)W(D,F);else if(F.isMeshLambertMaterial){if(W(D,F),F.envMap)D.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshToonMaterial)W(D,F),N(D,F);else if(F.isMeshPhongMaterial){if(W(D,F),X(D,F),F.envMap)D.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshStandardMaterial){if(W(D,F),q(D,F),F.isMeshPhysicalMaterial)E(D,F,z)}else if(F.isMeshMatcapMaterial)W(D,F),L(D,F);else if(F.isMeshDepthMaterial)W(D,F);else if(F.isMeshDistanceMaterial)W(D,F),B(D,F);else if(F.isMeshNormalMaterial)W(D,F);else if(F.isLineBasicMaterial){if(Y(D,F),F.isLineDashedMaterial)H(D,F)}else if(F.isPointsMaterial)U(D,F,A,T);else if(F.isSpriteMaterial)G(D,F);else if(F.isShadowMaterial)D.color.value.copy(F.color),D.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function W(D,F){if(D.opacity.value=F.opacity,F.color)D.diffuse.value.copy(F.color);if(F.emissive)D.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)D.map.value=F.map,$(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.bumpMap){if(D.bumpMap.value=F.bumpMap,$(F.bumpMap,D.bumpMapTransform),D.bumpScale.value=F.bumpScale,F.side===Z7)D.bumpScale.value*=-1}if(F.normalMap){if(D.normalMap.value=F.normalMap,$(F.normalMap,D.normalMapTransform),D.normalScale.value.copy(F.normalScale),F.side===Z7)D.normalScale.value.negate()}if(F.displacementMap)D.displacementMap.value=F.displacementMap,$(F.displacementMap,D.displacementMapTransform),D.displacementScale.value=F.displacementScale,D.displacementBias.value=F.displacementBias;if(F.emissiveMap)D.emissiveMap.value=F.emissiveMap,$(F.emissiveMap,D.emissiveMapTransform);if(F.specularMap)D.specularMap.value=F.specularMap,$(F.specularMap,D.specularMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest;let A=Q.get(F),T=A.envMap,z=A.envMapRotation;if(T){if(D.envMap.value=T,D.envMapRotation.value.setFromMatrix4(OG.makeRotationFromEuler(z)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(r3);D.reflectivity.value=F.reflectivity,D.ior.value=F.ior,D.refractionRatio.value=F.refractionRatio}if(F.lightMap)D.lightMap.value=F.lightMap,D.lightMapIntensity.value=F.lightMapIntensity,$(F.lightMap,D.lightMapTransform);if(F.aoMap)D.aoMap.value=F.aoMap,D.aoMapIntensity.value=F.aoMapIntensity,$(F.aoMap,D.aoMapTransform)}function Y(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,F.map)D.map.value=F.map,$(F.map,D.mapTransform)}function H(D,F){D.dashSize.value=F.dashSize,D.totalSize.value=F.dashSize+F.gapSize,D.scale.value=F.scale}function U(D,F,A,T){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.size.value=F.size*A,D.scale.value=T*0.5,F.map)D.map.value=F.map,$(F.map,D.uvTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function G(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.rotation.value=F.rotation,F.map)D.map.value=F.map,$(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function X(D,F){D.specular.value.copy(F.specular),D.shininess.value=Math.max(F.shininess,0.0001)}function N(D,F){if(F.gradientMap)D.gradientMap.value=F.gradientMap}function q(D,F){if(D.metalness.value=F.metalness,F.metalnessMap)D.metalnessMap.value=F.metalnessMap,$(F.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=F.roughness,F.roughnessMap)D.roughnessMap.value=F.roughnessMap,$(F.roughnessMap,D.roughnessMapTransform);if(F.envMap)D.envMapIntensity.value=F.envMapIntensity}function E(D,F,A){if(D.ior.value=F.ior,F.sheen>0){if(D.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),D.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)D.sheenColorMap.value=F.sheenColorMap,$(F.sheenColorMap,D.sheenColorMapTransform);if(F.sheenRoughnessMap)D.sheenRoughnessMap.value=F.sheenRoughnessMap,$(F.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(D.clearcoat.value=F.clearcoat,D.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)D.clearcoatMap.value=F.clearcoatMap,$(F.clearcoatMap,D.clearcoatMapTransform);if(F.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,$(F.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(D.clearcoatNormalMap.value=F.clearcoatNormalMap,$(F.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===Z7)D.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)D.dispersion.value=F.dispersion;if(F.retroreflectivity>0)D.retroreflectivity.value=F.retroreflectivity;if(F.iridescence>0){if(D.iridescence.value=F.iridescence,D.iridescenceIOR.value=F.iridescenceIOR,D.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)D.iridescenceMap.value=F.iridescenceMap,$(F.iridescenceMap,D.iridescenceMapTransform);if(F.iridescenceThicknessMap)D.iridescenceThicknessMap.value=F.iridescenceThicknessMap,$(F.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(F.transmission>0){if(D.transmission.value=F.transmission,D.transmissionSamplerMap.value=A.texture,D.transmissionSamplerSize.value.set(A.width,A.height),F.transmissionMap)D.transmissionMap.value=F.transmissionMap,$(F.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=F.thickness,F.thicknessMap)D.thicknessMap.value=F.thicknessMap,$(F.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=F.attenuationDistance,D.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(D.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)D.anisotropyMap.value=F.anisotropyMap,$(F.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=F.specularIntensity,D.specularColor.value.copy(F.specularColor),F.specularColorMap)D.specularColorMap.value=F.specularColorMap,$(F.specularColorMap,D.specularColorMapTransform);if(F.specularIntensityMap)D.specularIntensityMap.value=F.specularIntensityMap,$(F.specularIntensityMap,D.specularIntensityMapTransform)}function L(D,F){if(F.matcap)D.matcap.value=F.matcap}function B(D,F){let A=Q.get(F).light;D.referencePosition.value.setFromMatrixPosition(A.matrixWorld),D.nearDistance.value=A.shadow.camera.near,D.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function BG(J,Q,$,K){let Z={},W={},Y=[],H=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function U(z,_){let S=_.program;K.uniformBlockBinding(z,S)}function G(z,_){let S=Z[z.id];if(S===void 0)D(z),S=X(z),Z[z.id]=S,z.addEventListener("dispose",A);let k=_.program;K.updateUBOMapping(z,k);let O=Q.render.frame;if(W[z.id]!==O)q(z),W[z.id]=O}function X(z){let _=N();z.__bindingPointIndex=_;let S=J.createBuffer(),k=z.__size,O=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,S),J.bufferData(J.UNIFORM_BUFFER,k,O),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,_,S),S}function N(){for(let z=0;z<H;z++)if(Y.indexOf(z)===-1)return Y.push(z),z;return i0("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function q(z){let _=Z[z.id],S=z.uniforms,k=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,_);for(let O=0,C=S.length;O<C;O++){let i=S[O];if(Array.isArray(i))for(let x=0,l=i.length;x<l;x++)E(i[x],O,x,k);else E(i,O,0,k)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(z,_,S,k){if(B(z,_,S,k)===!0){let{__offset:O,value:C}=z;if(Array.isArray(C)){let i=0;for(let x=0;x<C.length;x++){let l=C[x],U0=F(l);if(L(l,z.__data,i),typeof l!=="number"&&typeof l!=="boolean"&&!l.isMatrix3&&!ArrayBuffer.isView(l))i+=U0.storage/Float32Array.BYTES_PER_ELEMENT}}else L(C,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,O,z.__data)}}function L(z,_,S){if(typeof z==="number"||typeof z==="boolean")_[0]=z;else if(z.isMatrix3)_[0]=z.elements[0],_[1]=z.elements[1],_[2]=z.elements[2],_[3]=0,_[4]=z.elements[3],_[5]=z.elements[4],_[6]=z.elements[5],_[7]=0,_[8]=z.elements[6],_[9]=z.elements[7],_[10]=z.elements[8],_[11]=0;else if(ArrayBuffer.isView(z))_.set(new z.constructor(z.buffer,z.byteOffset,_.length));else z.toArray(_,S)}function B(z,_,S,k){let O=z.value,C=_+"_"+S;if(k[C]===void 0){if(typeof O==="number"||typeof O==="boolean")k[C]=O;else if(ArrayBuffer.isView(O))k[C]=O.slice();else k[C]=O.clone();return!0}else{let i=k[C];if(typeof O==="number"||typeof O==="boolean"){if(i!==O)return k[C]=O,!0}else if(ArrayBuffer.isView(O))return!0;else if(i.equals(O)===!1)return i.copy(O),!0}return!1}function D(z){let _=z.uniforms,S=0,k=16;for(let C=0,i=_.length;C<i;C++){let x=Array.isArray(_[C])?_[C]:[_[C]];for(let l=0,U0=x.length;l<U0;l++){let m=x[l],Q0=Array.isArray(m.value)?m.value:[m.value];for(let X0=0,J0=Q0.length;X0<J0;X0++){let L0=Q0[X0],W0=F(L0),r=S%k,N0=r%W0.boundary,P0=r+N0;if(S+=N0,P0!==0&&k-P0<W0.storage)S+=k-P0;m.__data=new Float32Array(W0.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=S,S+=W0.storage}}}let O=S%k;if(O>0)S+=k-O;return z.__size=S,z.__cache={},this}function F(z){let _={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")_.boundary=4,_.storage=4;else if(z.isVector2)_.boundary=8,_.storage=8;else if(z.isVector3||z.isColor)_.boundary=16,_.storage=12;else if(z.isVector4)_.boundary=16,_.storage=16;else if(z.isMatrix3)_.boundary=48,_.storage=48;else if(z.isMatrix4)_.boundary=64,_.storage=64;else if(z.isTexture)s0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))_.boundary=16,_.storage=z.byteLength;else s0("WebGLRenderer: Unsupported uniform value type.",z);return _}function A(z){let _=z.target;_.removeEventListener("dispose",A);let S=Y.indexOf(_.__bindingPointIndex);Y.splice(S,1),J.deleteBuffer(Z[_.id]),delete Z[_.id],delete W[_.id]}function T(){for(let z in Z)J.deleteBuffer(Z[z]);Y=[],Z={},W={}}return{bind:U,update:G,dispose:T}}var CG=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c7=null;function PG(){if(c7===null)c7=new m9(CG,16,16,v6,p7),c7.name="DFG_LUT",c7.minFilter=W7,c7.magFilter=W7,c7.wrapS=P8,c7.wrapT=P8,c7.generateMipmaps=!1,c7.needsUpdate=!0;return c7}class bJ{constructor(J={}){let{canvas:Q=J3(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:W=!1,antialias:Y=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:U=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:X=!1,reversedDepthBuffer:N=!1,outputBufferType:q=A7}=J;this.isWebGLRenderer=!0;let E;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=$.getContextAttributes().alpha}else E=W;let L=q,B=new Set([X4,U4,H4]),D=new Set([A7,V6,q5,I8,W4,Y4]),F=new Uint32Array(4),A=new Int32Array(4),T=new f,z=null,_=null,S=[],k=[],O=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=I7,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,i=!1,x=null,l=null,U0=null,m=null;this._outputColorSpace=K6;let Q0=0,X0=0,J0=null,L0=-1,W0=null,r=new y1,N0=new y1,P0=null,y0=new n0(0),Z1=0,d0=Q.width,K0=Q.height,F0=1,O0=null,D0=null,_0=new y1(0,0,d0,K0),z0=new y1(0,0,d0,K0),o0=!1,q0=new M5,V=!1,w=!1,y=new X1,v=new f,p=new y1,b={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},h=!1;function u(){return J0===null?F0:1}let I=$;function n(P,s){return Q.getContext(P,s)}let o,d,M,R,j,g,a,H0,E0,$0,Z0,B0,f0,T0,C0,l0,c0,U1,c,I0,G0,k0,v0;try{let P={alpha:!0,depth:K,stencil:Z,antialias:Y,premultipliedAlpha:H,preserveDrawingBuffer:U,powerPreference:G,failIfMajorPerformanceCaveat:X};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${Z$}`);if(Q.addEventListener("webglcontextlost",t0,!1),Q.addEventListener("webglcontextrestored",h0,!1),Q.addEventListener("webglcontextcreationerror",m0,!1),I===null){if(I=n("webgl2",P),I===null)if(n("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}V0()}catch(P){throw Q.removeEventListener("webglcontextlost",t0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",m0,!1),i0("WebGLRenderer: "+P.message),P}function V0(){if(o=new jU(I),o.init(),G0=new MG(I,o),d=new zU(I,o,J,G0),M=new EG(I,o),d.reversedDepthBuffer&&N)M.buffers.depth.setReversed(!0);l=I.createFramebuffer(),U0=I.createFramebuffer(),m=I.createFramebuffer(),R=new fU(I),j=new QG,g=new RG(I,o,M,j,d,G0,R),a=new SU(C),H0=new bW(I),k0=new LU(I,H0),E0=new wU(I,H0,R,k0),$0=new bU(I,E0,H0,k0,R),U1=new vU(I,d,g),C0=new BU(j),Z0=new JG(C,a,o,d,k0,C0),B0=new zG(C,j),f0=new KG,T0=new XG(o),c0=new VU(C,a,M,$0,E,H),l0=new DG(C,$0,d),v0=new BG(I,R,d,M),c=new OU(I,o,R),I0=new yU(I,o,R),R.programs=Z0.programs,C.capabilities=d,C.extensions=o,C.properties=j,C.renderLists=f0,C.shadowMap=l0,C.state=M,C.info=R}if(L!==A7)O=new hU(L,Q.width,Q.height,Y,K,Z);let A0=new a3(C,I);this.xr=A0,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=o.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=o.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return F0},this.setPixelRatio=function(P){if(P===void 0)return;F0=P,this.setSize(d0,K0,!1)},this.getSize=function(P){return P.set(d0,K0)},this.setSize=function(P,s,Y0=!0){if(A0.isPresenting){s0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(d0=P,K0=s,Q.width=Math.floor(P*F0),Q.height=Math.floor(s*F0),Y0===!0)Q.style.width=P+"px",Q.style.height=s+"px";if(O!==null)O.setSize(Q.width,Q.height);this.setViewport(0,0,P,s)},this.getDrawingBufferSize=function(P){return P.set(d0*F0,K0*F0).floor()},this.setDrawingBufferSize=function(P,s,Y0){d0=P,K0=s,F0=Y0,Q.width=Math.floor(P*Y0),Q.height=Math.floor(s*Y0),this.setViewport(0,0,P,s)},this.setEffects=function(P){if(L===A7){i0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let s=0;s<P.length;s++)if(P[s].isOutputPass===!0){s0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(r)},this.getViewport=function(P){return P.copy(_0)},this.setViewport=function(P,s,Y0,t){if(P.isVector4)_0.set(P.x,P.y,P.z,P.w);else _0.set(P,s,Y0,t);M.viewport(r.copy(_0).multiplyScalar(F0).round())},this.getScissor=function(P){return P.copy(z0)},this.setScissor=function(P,s,Y0,t){if(P.isVector4)z0.set(P.x,P.y,P.z,P.w);else z0.set(P,s,Y0,t);M.scissor(N0.copy(z0).multiplyScalar(F0).round())},this.getScissorTest=function(){return o0},this.setScissorTest=function(P){M.setScissorTest(o0=P)},this.setOpaqueSort=function(P){O0=P},this.setTransparentSort=function(P){D0=P},this.getClearColor=function(P){return P.copy(c0.getClearColor())},this.setClearColor=function(){c0.setClearColor(...arguments)},this.getClearAlpha=function(){return c0.getClearAlpha()},this.setClearAlpha=function(){c0.setClearAlpha(...arguments)},this.clear=function(P=!0,s=!0,Y0=!0){let t=0;if(P){let e=!1;if(J0!==null){let w0=J0.texture.format;e=B.has(w0)}if(e){let w0=J0.texture.type,x0=D.has(w0),j0=c0.getClearColor(),g0=c0.getClearAlpha(),u0=j0.r,$1=j0.g,W1=j0.b;if(x0)F[0]=u0,F[1]=$1,F[2]=W1,F[3]=g0,I.clearBufferuiv(I.COLOR,0,F);else A[0]=u0,A[1]=$1,A[2]=W1,A[3]=g0,I.clearBufferiv(I.COLOR,0,A)}else t|=I.COLOR_BUFFER_BIT}if(s)t|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y0)t|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(t!==0)I.clear(t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),x=P},this.dispose=function(){Q.removeEventListener("webglcontextlost",t0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",m0,!1),c0.dispose(),f0.dispose(),T0.dispose(),j.dispose(),a.dispose(),$0.dispose(),k0.dispose(),v0.dispose(),Z0.dispose(),A0.dispose(),A0.removeEventListener("sessionstart",y7),A0.removeEventListener("sessionend",f7),q7.stop()};function t0(P){P.preventDefault(),Q5("WebGLRenderer: Context Lost."),i=!0}function h0(){Q5("WebGLRenderer: Context Restored."),i=!1;let P=R.autoReset,s=l0.enabled,Y0=l0.autoUpdate,t=l0.needsUpdate,e=l0.type;V0(),R.autoReset=P,l0.enabled=s,l0.autoUpdate=Y0,l0.needsUpdate=t,l0.type=e}function m0(P){i0("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function j1(P){let s=P.target;s.removeEventListener("dispose",j1),T1(s)}function T1(P){j7(P),j.remove(P)}function j7(P){let s=j.get(P).programs;if(s!==void 0){if(s.forEach(function(Y0){Z0.releaseProgram(Y0)}),P.isShaderMaterial)Z0.releaseShaderCache(P)}}this.renderBufferDirect=function(P,s,Y0,t,e,w0){if(s===null)s=b;let x0=e.isMesh&&e.matrixWorld.determinantAffine()<0,j0=XZ(P,s,Y0,t,e);M.setMaterial(t,x0);let g0=Y0.index,u0=1;if(t.wireframe===!0){if(g0=E0.getWireframeAttribute(Y0),g0===void 0)return;u0=2}let $1=Y0.drawRange,W1=Y0.attributes.position,p0=$1.start*u0,D1=($1.start+$1.count)*u0;if(w0!==null)p0=Math.max(p0,w0.start*u0),D1=Math.min(D1,(w0.start+w0.count)*u0);if(g0!==null)p0=Math.max(p0,0),D1=Math.min(D1,g0.count);else if(W1!==void 0&&W1!==null)p0=Math.max(p0,0),D1=Math.min(D1,W1.count);let b1=D1-p0;if(b1<0||b1===1/0)return;k0.setup(e,t,j0,Y0,g0);let w1,A1=c;if(g0!==null)w1=H0.get(g0),A1=I0,A1.setIndex(w1);if(e.isMesh)if(t.wireframe===!0)M.setLineWidth(t.wireframeLinewidth*u()),A1.setMode(I.LINES);else A1.setMode(I.TRIANGLES);else if(e.isLine){let o1=t.linewidth;if(o1===void 0)o1=1;if(M.setLineWidth(o1*u()),e.isLineSegments)A1.setMode(I.LINES);else if(e.isLineLoop)A1.setMode(I.LINE_LOOP);else A1.setMode(I.LINE_STRIP)}else if(e.isPoints)A1.setMode(I.POINTS);else if(e.isSprite)A1.setMode(I.TRIANGLES);if(e.isBatchedMesh)if(!o.get("WEBGL_multi_draw")){let{_multiDrawStarts:o1,_multiDrawCounts:b0,_multiDrawCount:J7}=e,q1=g0?H0.get(g0).bytesPerElement:1,N7=j.get(t).currentProgram.getUniforms();for(let v7=0;v7<J7;v7++)N7.setValue(I,"_gl_DrawID",v7),A1.render(o1[v7]/q1,b0[v7])}else A1.renderMultiDraw(e._multiDrawStarts,e._multiDrawCounts,e._multiDrawCount);else if(e.isInstancedMesh)A1.renderInstances(p0,b1,e.count);else if(Y0.isInstancedBufferGeometry){let o1=Y0._maxInstanceCount!==void 0?Y0._maxInstanceCount:1/0,b0=Math.min(Y0.instanceCount,o1);A1.renderInstances(p0,b1,b0)}else A1.render(p0,b1)};function w7(P,s,Y0,t){if(x!==null&&P.isNodeMaterial)x.setObject(t,P);if(V===!0)C0.setState(P,Y0,!1);if(P.transparent===!0&&P.side===S1&&P.forceSinglePass===!1)P.side=Z7,P.needsUpdate=!0,c5(P,s,t),P.side=z8,P.needsUpdate=!0,c5(P,s,t),P.side=S1;else c5(P,s,t)}this.compile=function(P,s,Y0=null){if(Y0===null)Y0=P;if(x!==null)x.renderStart(P,s,Y0);if(_=T0.get(Y0),_.init(s),k.push(_),Y0.traverseVisible(function(e){if(e.isLight&&e.layers.test(s.layers)){if(_.pushLight(e),e.castShadow)_.pushShadow(e)}}),P!==Y0)P.traverseVisible(function(e){if(e.isLight&&e.layers.test(s.layers)){if(_.pushLight(e),e.castShadow)_.pushShadow(e)}});if(_.setupLights(),x!==null)x.updateLights(_.state.lightsArray);if(w=this.localClippingEnabled,V=C0.init(this.clippingPlanes,w),V===!0)C0.setGlobalState(this.clippingPlanes,s);if(x!==null)l0.render(_.state.shadowsArray,Y0,s);let t=new Set;if(P.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let w0=e.material;if(w0)if(Array.isArray(w0))for(let x0=0;x0<w0.length;x0++){let j0=w0[x0];w7(j0,Y0,s,e),t.add(j0)}else w7(w0,Y0,s,e),t.add(w0)}),_=k.pop(),x!==null)x.renderEnd();return t},this.compileAsync=function(P,s,Y0=null){let t=this.compile(P,s,Y0);return new Promise((e)=>{function w0(){if(t.forEach(function(x0){let g0=j.get(x0).currentProgram;if(g0===void 0||g0.isReady())t.delete(x0)}),t.size===0){e(P);return}setTimeout(w0,10)}if(o.get("KHR_parallel_shader_compile")!==null)w0();else setTimeout(w0,10)})};let s1=null;function i7(P){if(s1)s1(P)}function y7(){q7.stop()}function f7(){q7.start()}let q7=new h3;if(q7.setAnimationLoop(i7),typeof self<"u")q7.setContext(self);this.setAnimationLoop=function(P){s1=P,A0.setAnimationLoop(P),P===null?q7.stop():q7.start()},A0.addEventListener("sessionstart",y7),A0.addEventListener("sessionend",f7),this.render=function(P,s){if(s!==void 0&&s.isCamera!==!0){i0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(i===!0)return;if(x!==null)x.renderStart(P,s);let Y0=A0.enabled===!0&&A0.isPresenting===!0,t=O!==null&&(J0===null||Y0)&&O.begin(C,J0);if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(s.parent===null&&s.matrixWorldAutoUpdate===!0)s.updateMatrixWorld();if(A0.enabled===!0&&A0.isPresenting===!0&&(O===null||O.isCompositing()===!1)){if(A0.cameraAutoUpdate===!0)A0.updateCamera(s);s=A0.getCamera()}if(P.isScene===!0)P.onBeforeRender(C,P,s,J0);if(_=T0.get(P,k.length),_.init(s),_.state.textureUnits=g.getTextureUnits(),k.push(_),y.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),q0.setFromProjectionMatrix(y,d4,s.reversedDepth),w=this.localClippingEnabled,V=C0.init(this.clippingPlanes,w),z=f0.get(P,S.length),z.init(),S.push(z),A0.enabled===!0&&A0.isPresenting===!0){let x0=C.xr.getDepthSensingMesh();if(x0!==null)C6(x0,s,-1/0,C.sortObjects)}if(C6(P,s,0,C.sortObjects),z.finish(),x!==null)x.updateLights(_.state.lightsArray);if(C.sortObjects===!0)z.sort(O0,D0);if(h=A0.enabled===!1||A0.isPresenting===!1||A0.hasDepthSensing()===!1,h)c0.addToRenderList(z,P);if(this.info.render.frame++,this.info.autoReset===!0)this.info.reset();if(V===!0)C0.beginShadows();let e=_.state.shadowsArray;if(l0.render(e,P,s),V===!0)C0.endShadows();if((t&&O.hasRenderPass())===!1){let{opaque:x0,transmissive:j0}=z;if(_.setupLights(),s.isArrayCamera){let g0=s.cameras;if(j0.length>0)for(let u0=0,$1=g0.length;u0<$1;u0++){let W1=g0[u0];F7(x0,j0,P,W1)}if(h)c0.render(P);for(let u0=0,$1=g0.length;u0<$1;u0++){let W1=g0[u0];o6(z,P,W1,W1.viewport)}}else{if(j0.length>0)F7(x0,j0,P,s);if(h)c0.render(P);o6(z,P,s)}}if(J0!==null&&X0===0)g.updateMultisampleRenderTarget(J0),g.updateRenderTargetMipmap(J0);if(t)O.end(C);if(P.isScene===!0)P.onAfterRender(C,P,s);if(k0.resetDefaultState(),L0=-1,W0=null,k.pop(),k.length>0){if(_=k[k.length-1],g.setTextureUnits(_.state.textureUnits),V===!0)C0.setGlobalState(C.clippingPlanes,_.state.camera)}else _=null;if(S.pop(),S.length>0)z=S[S.length-1];else z=null;if(x!==null)x.renderEnd()};function C6(P,s,Y0,t){if(P.visible===!1)return;if(P.layers.test(s.layers)){if(P.isGroup)Y0=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(s)}else if(P.isLightProbeGrid)_.pushLightProbeGrid(P);else if(P.isLight){if(_.pushLight(P),P.castShadow)_.pushShadow(P)}else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(q0)){if(t)p.setFromMatrixPosition(P.matrixWorld).applyMatrix4(y);let x0=$0.update(P),j0=P.material;if(j0.visible)z.push(P,x0,j0,Y0,p.z,null,s)}}else if(P.isMesh||P.isLine||P.isPoints){if(!P.frustumCulled||P.intersectsFrustum(q0)){let x0=$0.update(P),j0=P.material;if(t){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();p.copy(P.boundingSphere.center)}else{if(x0.boundingSphere===null)x0.computeBoundingSphere();p.copy(x0.boundingSphere.center)}p.applyMatrix4(P.matrixWorld).applyMatrix4(y)}if(Array.isArray(j0)){let g0=x0.groups;for(let u0=0,$1=g0.length;u0<$1;u0++){let W1=g0[u0],p0=j0[W1.materialIndex];if(p0&&p0.visible)z.push(P,x0,p0,Y0,p.z,W1,s)}}else if(j0.visible)z.push(P,x0,j0,Y0,p.z,null,s)}}}let w0=P.children;for(let x0=0,j0=w0.length;x0<j0;x0++)C6(w0[x0],s,Y0,t)}function o6(P,s,Y0,t){let{opaque:e,transmissive:w0,transparent:x0}=P;if(_.setupLightsView(Y0),V===!0)C0.setGlobalState(C.clippingPlanes,Y0);if(t)M.viewport(r.copy(t));if(e.length>0)d5(e,s,Y0);if(w0.length>0)d5(w0,s,Y0);if(x0.length>0)d5(x0,s,Y0);M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function F7(P,s,Y0,t){if((Y0.isScene===!0?Y0.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[t.id]===void 0){let p0=o.has("EXT_color_buffer_half_float")||o.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[t.id]=new $7(1,1,{generateMipmaps:!0,type:p0?p7:A7,minFilter:w6,samples:Math.max(4,d.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Y1.workingColorSpace})}let w0=_.state.transmissionRenderTarget[t.id],x0=t.viewport||r;w0.setSize(x0.z*C.transmissionResolutionScale,x0.w*C.transmissionResolutionScale);let j0=C.getRenderTarget(),g0=C.getActiveCubeFace(),u0=C.getActiveMipmapLevel();if(C.setRenderTarget(w0),C.getClearColor(y0),Z1=C.getClearAlpha(),Z1<1)C.setClearColor(16777215,0.5);if(C.clear(),h)c0.render(Y0);let $1=C.toneMapping;C.toneMapping=I7;let W1=t.viewport;if(t.viewport!==void 0)t.viewport=void 0;if(_.setupLightsView(t),V===!0)C0.setGlobalState(C.clippingPlanes,t);if(d5(P,Y0,t),g.updateMultisampleRenderTarget(w0),g.updateRenderTargetMipmap(w0),o.has("WEBGL_multisampled_render_to_texture")===!1){let p0=!1;for(let D1=0,b1=s.length;D1<b1;D1++){let w1=s[D1],{object:A1,geometry:o1,material:b0,group:J7}=w1;if(b0.side===S1&&A1.layers.test(t.layers)){let q1=b0.side;b0.side=Z7,b0.needsUpdate=!0,NQ(A1,Y0,t,o1,b0,J7),b0.side=q1,b0.needsUpdate=!0,p0=!0}}if(p0===!0)g.updateMultisampleRenderTarget(w0),g.updateRenderTargetMipmap(w0)}if(C.setRenderTarget(j0,g0,u0),C.setClearColor(y0,Z1),W1!==void 0)t.viewport=W1;C.toneMapping=$1}function d5(P,s,Y0){let t=s.isScene===!0?s.overrideMaterial:null;for(let e=0,w0=P.length;e<w0;e++){let x0=P[e],{object:j0,geometry:g0,group:u0}=x0,$1=x0.material;if($1.allowOverride===!0&&t!==null)$1=t;if(j0.layers.test(Y0.layers))NQ(j0,s,Y0,g0,$1,u0)}}function NQ(P,s,Y0,t,e,w0){if(x!==null&&e.isNodeMaterial)x.setObject(P,e);if(P.onBeforeRender(C,s,Y0,t,e,w0),P.modelViewMatrix.multiplyMatrices(Y0.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),e.onBeforeRender(C,s,Y0,t,P,w0),e.transparent===!0&&e.side===S1&&e.forceSinglePass===!1)e.side=Z7,e.needsUpdate=!0,C.renderBufferDirect(Y0,s,t,e,P,w0),e.side=z8,e.needsUpdate=!0,C.renderBufferDirect(Y0,s,t,e,P,w0),e.side=S1;else C.renderBufferDirect(Y0,s,t,e,P,w0);P.onAfterRender(C,s,Y0,t,e,w0)}function c5(P,s,Y0){if(s.isScene!==!0)s=b;let t=j.get(P),e=_.state.lights,w0=_.state.shadowsArray,x0=e.state.version,j0=Z0.getParameters(P,e.state,w0,s,Y0,_.state.lightProbeGridArray),g0=Z0.getProgramCacheKey(j0),u0=t.programs;t.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?s.environment:null,t.fog=s.fog;let $1=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;if(t.envMap=a.get(P.envMap||t.environment,$1),t.envMapRotation=t.environment!==null&&P.envMap===null?s.environmentRotation:P.envMapRotation,u0===void 0)P.addEventListener("dispose",j1),u0=new Map,t.programs=u0;let W1=u0.get(g0);if(W1!==void 0){if(t.currentProgram===W1&&t.lightsStateVersion===x0)return EQ(P,j0),W1}else{if(j0.uniforms=Z0.getUniforms(P),x!==null&&P.isNodeMaterial)x.build(P,Y0,j0);P.onBeforeCompile(j0,C),W1=Z0.acquireProgram(j0,g0),u0.set(g0,W1),t.uniforms=j0.uniforms}let p0=t.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)p0.clippingPlanes=C0.uniform;if(EQ(P,j0),t.needsLights=qZ(P),t.lightsStateVersion=x0,t.needsLights)p0.ambientLightColor.value=e.state.ambient,p0.lightProbe.value=e.state.probe,p0.sunLights.value=e.state.sun,p0.sunLightShadows.value=e.state.sunShadow,p0.directionalLights.value=e.state.directional,p0.directionalLightShadows.value=e.state.directionalShadow,p0.spotLights.value=e.state.spot,p0.spotLightShadows.value=e.state.spotShadow,p0.rectAreaLights.value=e.state.rectArea,p0.ltc_1.value=e.state.rectAreaLTC1,p0.ltc_2.value=e.state.rectAreaLTC2,p0.pointLights.value=e.state.point,p0.pointLightShadows.value=e.state.pointShadow,p0.hemisphereLights.value=e.state.hemi,p0.sunShadowMatrix.value=e.state.sunShadowMatrix,p0.sunShadowCascade.value=e.state.sunShadowCascade,p0.directionalShadowMatrix.value=e.state.directionalShadowMatrix,p0.spotLightMatrix.value=e.state.spotLightMatrix,p0.spotLightMap.value=e.state.spotLightMap,p0.pointShadowMatrix.value=e.state.pointShadowMatrix;return t.lightProbeGrid=_.state.lightProbeGridArray.length>0,t.currentProgram=W1,t.uniformsList=null,W1}function DQ(P){if(P.uniformsList===null){let s=P.currentProgram.getUniforms();P.uniformsList=w5.seqWithValue(s.seq,P.uniforms)}return P.uniformsList}function EQ(P,s){let Y0=j.get(P);Y0.outputColorSpace=s.outputColorSpace,Y0.batching=s.batching,Y0.batchingColor=s.batchingColor,Y0.instancing=s.instancing,Y0.instancingColor=s.instancingColor,Y0.instancingMorph=s.instancingMorph,Y0.skinning=s.skinning,Y0.morphTargets=s.morphTargets,Y0.morphNormals=s.morphNormals,Y0.morphColors=s.morphColors,Y0.morphTargetsCount=s.morphTargetsCount,Y0.numClippingPlanes=s.numClippingPlanes,Y0.numIntersection=s.numClipIntersection,Y0.vertexAlphas=s.vertexAlphas,Y0.vertexTangents=s.vertexTangents,Y0.toneMapping=s.toneMapping}function UZ(P,s){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;T.setFromMatrixPosition(s.matrixWorld);for(let Y0=0,t=P.length;Y0<t;Y0++){let e=P[Y0];if(e.texture!==null&&e.boundingBox.containsPoint(T))return e}return null}function XZ(P,s,Y0,t,e){if(s.isScene!==!0)s=b;g.resetTextureUnits();let w0=s.fog,x0=t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial?s.environment:null,j0=J0===null?C.outputColorSpace:J0.isXRRenderTarget===!0?J0.texture.colorSpace:Y1.workingColorSpace,g0=t.isMeshStandardMaterial||t.isMeshLambertMaterial&&!t.envMap||t.isMeshPhongMaterial&&!t.envMap,u0=a.get(t.envMap||x0,g0),$1=t.vertexColors===!0&&!!Y0.attributes.color&&Y0.attributes.color.itemSize===4,W1=!!Y0.attributes.tangent&&(!!t.normalMap||t.anisotropy>0),p0=!!Y0.morphAttributes.position,D1=!!Y0.morphAttributes.normal,b1=!!Y0.morphAttributes.color,w1=I7;if(t.toneMapped){if(J0===null||J0.isXRRenderTarget===!0)w1=C.toneMapping}let A1=Y0.morphAttributes.position||Y0.morphAttributes.normal||Y0.morphAttributes.color,o1=A1!==void 0?A1.length:0,b0=j.get(t),J7=_.state.lights;if(V===!0){if(w===!0||P!==W0){let k1=P===W0&&t.id===L0;C0.setState(t,P,k1)}}let q1=!1;if(t.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==J7.state.version)q1=!0;else if(b0.outputColorSpace!==j0)q1=!0;else if(e.isBatchedMesh&&b0.batching===!1)q1=!0;else if(!e.isBatchedMesh&&b0.batching===!0)q1=!0;else if(e.isBatchedMesh&&b0.batchingColor===!0&&e._colorsTexture===null)q1=!0;else if(e.isBatchedMesh&&b0.batchingColor===!1&&e._colorsTexture!==null)q1=!0;else if(e.isInstancedMesh&&b0.instancing===!1)q1=!0;else if(!e.isInstancedMesh&&b0.instancing===!0)q1=!0;else if(e.isSkinnedMesh&&b0.skinning===!1)q1=!0;else if(!e.isSkinnedMesh&&b0.skinning===!0)q1=!0;else if(e.isInstancedMesh&&b0.instancingColor===!0&&e.instanceColor===null)q1=!0;else if(e.isInstancedMesh&&b0.instancingColor===!1&&e.instanceColor!==null)q1=!0;else if(e.isInstancedMesh&&b0.instancingMorph===!0&&e.morphTexture===null)q1=!0;else if(e.isInstancedMesh&&b0.instancingMorph===!1&&e.morphTexture!==null)q1=!0;else if(b0.envMap!==u0)q1=!0;else if(t.fog===!0&&b0.fog!==w0)q1=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==C0.numPlanes||b0.numIntersection!==C0.numIntersection))q1=!0;else if(b0.vertexAlphas!==$1)q1=!0;else if(b0.vertexTangents!==W1)q1=!0;else if(b0.morphTargets!==p0)q1=!0;else if(b0.morphNormals!==D1)q1=!0;else if(b0.morphColors!==b1)q1=!0;else if(b0.toneMapping!==w1)q1=!0;else if(b0.morphTargetsCount!==o1)q1=!0;else if(!!b0.lightProbeGrid!==_.state.lightProbeGridArray.length>0)q1=!0}else q1=!0,b0.__version=t.version;let N7=b0.currentProgram;if(q1===!0){if(N7=c5(t,s,e),x&&t.isNodeMaterial)x.onUpdateProgram(t,N7,b0)}let v7=!1,H6=!1,a6=!1,B1=N7.getUniforms(),v1=b0.uniforms;if(M.useProgram(N7.program))v7=!0,H6=!0,a6=!0;if(t.id!==L0)L0=t.id,H6=!0;if(b0.needsLights){let k1=UZ(_.state.lightProbeGridArray,e);if(b0.lightProbeGrid!==k1)b0.lightProbeGrid=k1,H6=!0}if(v7||W0!==P){if(M.buffers.depth.getReversed()&&P.reversedDepth!==!0)P._reversedDepth=!0,P.updateProjectionMatrix();B1.setValue(I,"projectionMatrix",P.projectionMatrix),B1.setValue(I,"viewMatrix",P.matrixWorldInverse);let X6=B1.map.cameraPosition;if(X6!==void 0)X6.setValue(I,v.setFromMatrixPosition(P.matrixWorld));if(d.logarithmicDepthBuffer)B1.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(t.isMeshPhongMaterial||t.isMeshToonMaterial||t.isMeshLambertMaterial||t.isMeshBasicMaterial||t.isMeshStandardMaterial||t.isShaderMaterial)B1.setValue(I,"isOrthographic",P.isOrthographicCamera===!0);if(W0!==P)W0=P,H6=!0,a6=!0}if(b0.needsLights){if(J7.state.sunShadowMap.length>0)B1.setValue(I,"sunShadowMap",J7.state.sunShadowMap,g);if(J7.state.directionalShadowMap.length>0)B1.setValue(I,"directionalShadowMap",J7.state.directionalShadowMap,g);if(J7.state.spotShadowMap.length>0)B1.setValue(I,"spotShadowMap",J7.state.spotShadowMap,g);if(J7.state.pointShadowMap.length>0)B1.setValue(I,"pointShadowMap",J7.state.pointShadowMap,g)}if(e.isSkinnedMesh){B1.setOptional(I,e,"bindMatrix"),B1.setOptional(I,e,"bindMatrixInverse");let k1=e.skeleton;if(k1){if(k1.boneTexture===null)k1.computeBoneTexture();B1.setValue(I,"boneTexture",k1.boneTexture,g)}}if(e.isBatchedMesh){if(B1.setOptional(I,e,"batchingTexture"),B1.setValue(I,"batchingTexture",e._matricesTexture,g),B1.setOptional(I,e,"batchingIdTexture"),B1.setValue(I,"batchingIdTexture",e._indirectTexture,g),B1.setOptional(I,e,"batchingColorTexture"),e._colorsTexture!==null)B1.setValue(I,"batchingColorTexture",e._colorsTexture,g)}let U6=Y0.morphAttributes;if(U6.position!==void 0||U6.normal!==void 0||U6.color!==void 0)U1.update(e,Y0,N7);if(H6||b0.receiveShadow!==e.receiveShadow)b0.receiveShadow=e.receiveShadow,B1.setValue(I,"receiveShadow",e.receiveShadow);if((t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial)&&t.envMap===null&&s.environment!==null)v1.envMapIntensity.value=s.environmentIntensity;if(v1.dfgLUT!==void 0)v1.dfgLUT.value=PG();if(H6){if(B1.setValue(I,"toneMappingExposure",C.toneMappingExposure),b0.needsLights)GZ(v1,a6);if(w0&&t.fog===!0)B0.refreshFogUniforms(v1,w0);if(B0.refreshMaterialUniforms(v1,t,F0,K0,_.state.transmissionRenderTarget[P.id]),b0.needsLights&&b0.lightProbeGrid){let k1=b0.lightProbeGrid;v1.probesSH.value=k1.texture,v1.probesMin.value.copy(k1.boundingBox.min),v1.probesMax.value.copy(k1.boundingBox.max),v1.probesResolution.value.copy(k1.resolution)}w5.upload(I,DQ(b0),v1,g)}if(t.isShaderMaterial&&t.uniformsNeedUpdate===!0)w5.upload(I,DQ(b0),v1,g),t.uniformsNeedUpdate=!1;if(t.isSpriteMaterial)B1.setValue(I,"center",e.center);if(B1.setValue(I,"modelViewMatrix",e.modelViewMatrix),B1.setValue(I,"normalMatrix",e.normalMatrix),B1.setValue(I,"modelMatrix",e.matrixWorld),t.uniformsGroups!==void 0){let k1=t.uniformsGroups;for(let X6=0,r6=k1.length;X6<r6;X6++){let MQ=k1[X6];v0.update(MQ,N7),v0.bind(MQ,N7)}}return N7}function GZ(P,s){P.ambientLightColor.needsUpdate=s,P.lightProbe.needsUpdate=s,P.sunLights.needsUpdate=s,P.sunLightShadows.needsUpdate=s,P.directionalLights.needsUpdate=s,P.directionalLightShadows.needsUpdate=s,P.pointLights.needsUpdate=s,P.pointLightShadows.needsUpdate=s,P.spotLights.needsUpdate=s,P.spotLightShadows.needsUpdate=s,P.rectAreaLights.needsUpdate=s,P.hemisphereLights.needsUpdate=s}function qZ(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Q0},this.getActiveMipmapLevel=function(){return X0},this.getRenderTarget=function(){return J0},this.setRenderTargetTextures=function(P,s,Y0){let t=j.get(P);if(t.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,t.__autoAllocateDepthBuffer===!1)t.__useRenderToTexture=!1;j.get(P.texture).__webglTexture=s,j.get(P.depthTexture).__webglTexture=t.__autoAllocateDepthBuffer?void 0:Y0,t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,s){let Y0=j.get(P);Y0.__webglFramebuffer=s,Y0.__useDefaultFramebuffer=s===void 0},this.setRenderTarget=function(P,s=0,Y0=0){J0=P,Q0=s,X0=Y0;let t=null,e=!1,w0=!1;if(P){let j0=j.get(P);if(j0.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(I.FRAMEBUFFER,j0.__webglFramebuffer),r.copy(P.viewport),N0.copy(P.scissor),P0=P.scissorTest,M.viewport(r),M.scissor(N0),M.setScissorTest(P0),L0=-1;return}else if(j0.__webglFramebuffer===void 0)g.setupRenderTarget(P);else if(j0.__hasExternalTextures)g.rebindTextures(P,j.get(P.texture).__webglTexture,j.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let $1=P.depthTexture;if(j0.__boundDepthTexture!==$1){if($1!==null&&j.has($1)&&(P.width!==$1.image.width||P.height!==$1.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(P)}}let g0=P.texture;if(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)w0=!0;let u0=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(u0[s]))t=u0[s][Y0];else t=u0[s];e=!0}else if(P.samples>0&&g.useMultisampledRTT(P)===!1)t=j.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(u0))t=u0[Y0];else t=u0;r.copy(P.viewport),N0.copy(P.scissor),P0=P.scissorTest}else r.copy(_0).multiplyScalar(F0).floor(),N0.copy(z0).multiplyScalar(F0).floor(),P0=o0;if(Y0!==0)t=l;if(M.bindFramebuffer(I.FRAMEBUFFER,t))M.drawBuffers(P,t);if(M.viewport(r),M.scissor(N0),M.setScissorTest(P0),e){let j0=j.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+s,j0.__webglTexture,Y0)}else if(w0){let j0=s;for(let g0=0;g0<P.textures.length;g0++){let u0=j.get(P.textures[g0]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+g0,u0.__webglTexture,Y0,j0)}}else if(P!==null&&Y0!==0){let j0=j.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,j0.__webglTexture,Y0)}L0=-1};function RQ(P){let s=j.get(P);if(s.__readFormat!==P.format||s.__readType!==P.type)s.__readFormat=P.format,s.__readType=P.type,s.__formatReadable=d.textureFormatReadable(P.format),s.__typeReadable=d.textureTypeReadable(P.type);return s}if(this.readRenderTargetPixels=function(P,s,Y0,t,e,w0,x0,j0=0){if(!(P&&P.isWebGLRenderTarget)){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let g0=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&x0!==void 0)g0=g0[x0];if(g0){M.bindFramebuffer(I.FRAMEBUFFER,g0);try{let u0=P.textures[j0],$1=u0.format,W1=u0.type;if(P.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+j0);let p0=RQ(u0);if(p0.__formatReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(p0.__typeReadable===!1){i0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(s>=0&&s<=P.width-t&&(Y0>=0&&Y0<=P.height-e))I.readPixels(s,Y0,t,e,G0.convert($1),G0.convert(W1),w0)}finally{let u0=J0!==null?j.get(J0).__webglFramebuffer:null;M.bindFramebuffer(I.FRAMEBUFFER,u0)}}},this.readRenderTargetPixelsAsync=async function(P,s,Y0,t,e,w0,x0,j0=0){if(!(P&&P.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let g0=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&x0!==void 0)g0=g0[x0];if(g0)if(s>=0&&s<=P.width-t&&(Y0>=0&&Y0<=P.height-e)){M.bindFramebuffer(I.FRAMEBUFFER,g0);let u0=P.textures[j0],$1=u0.format,W1=u0.type;if(P.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+j0);let p0=RQ(u0);if(p0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(p0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let D1=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,D1),I.bufferData(I.PIXEL_PACK_BUFFER,w0.byteLength,I.STREAM_READ),I.readPixels(s,Y0,t,e,G0.convert($1),G0.convert(W1),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let b1=J0!==null?j.get(J0).__webglFramebuffer:null;M.bindFramebuffer(I.FRAMEBUFFER,b1);let w1=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $3(I,w1,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,D1),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,w0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(D1),I.deleteSync(w1),w0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,s=null,Y0=0){let t=Math.pow(2,-Y0),e=Math.floor(P.image.width*t),w0=Math.floor(P.image.height*t),x0=s!==null?s.x:0,j0=s!==null?s.y:0;g.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y0,0,0,x0,j0,e,w0),M.unbindTexture()},this.copyTextureToTexture=function(P,s,Y0=null,t=null,e=0,w0=0){let x0,j0,g0,u0,$1,W1,p0,D1,b1,w1=P.isCompressedTexture?P.mipmaps[w0]:P.image;if(Y0!==null)x0=Y0.max.x-Y0.min.x,j0=Y0.max.y-Y0.min.y,g0=Y0.isBox3?Y0.max.z-Y0.min.z:1,u0=Y0.min.x,$1=Y0.min.y,W1=Y0.isBox3?Y0.min.z:0;else{let v1=Math.pow(2,-e);if(x0=Math.floor(w1.width*v1),j0=Math.floor(w1.height*v1),P.isDataArrayTexture)g0=w1.depth;else if(P.isData3DTexture)g0=Math.floor(w1.depth*v1);else g0=1;u0=0,$1=0,W1=0}if(t!==null)p0=t.x,D1=t.y,b1=t.z;else p0=0,D1=0,b1=0;let A1=G0.convert(s.format),o1=G0.convert(s.type),b0;if(s.isData3DTexture)g.setTexture3D(s,0),b0=I.TEXTURE_3D;else if(s.isDataArrayTexture||s.isCompressedArrayTexture)g.setTexture2DArray(s,0),b0=I.TEXTURE_2D_ARRAY;else g.setTexture2D(s,0),b0=I.TEXTURE_2D;M.activeTexture(I.TEXTURE0),M.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,s.flipY),M.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),M.pixelStorei(I.UNPACK_ALIGNMENT,s.unpackAlignment);let J7=M.getParameter(I.UNPACK_ROW_LENGTH),q1=M.getParameter(I.UNPACK_IMAGE_HEIGHT),N7=M.getParameter(I.UNPACK_SKIP_PIXELS),v7=M.getParameter(I.UNPACK_SKIP_ROWS),H6=M.getParameter(I.UNPACK_SKIP_IMAGES);M.pixelStorei(I.UNPACK_ROW_LENGTH,w1.width),M.pixelStorei(I.UNPACK_IMAGE_HEIGHT,w1.height),M.pixelStorei(I.UNPACK_SKIP_PIXELS,u0),M.pixelStorei(I.UNPACK_SKIP_ROWS,$1),M.pixelStorei(I.UNPACK_SKIP_IMAGES,W1);let a6=P.isDataArrayTexture||P.isData3DTexture,B1=s.isDataArrayTexture||s.isData3DTexture;if(P.isDepthTexture){let v1=j.get(P),U6=j.get(s),k1=j.get(v1.__renderTarget),X6=j.get(U6.__renderTarget);M.bindFramebuffer(I.READ_FRAMEBUFFER,k1.__webglFramebuffer),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,X6.__webglFramebuffer);for(let r6=0;r6<g0;r6++){if(a6)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,j.get(P).__webglTexture,e,W1+r6),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,j.get(s).__webglTexture,w0,b1+r6);I.blitFramebuffer(u0,$1,x0,j0,p0,D1,x0,j0,I.DEPTH_BUFFER_BIT,I.NEAREST)}M.bindFramebuffer(I.READ_FRAMEBUFFER,null),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(e!==0||P.isRenderTargetTexture||j.has(P)){let v1=j.get(P),U6=j.get(s);M.bindFramebuffer(I.READ_FRAMEBUFFER,U0),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,m);for(let k1=0;k1<g0;k1++){if(a6)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,v1.__webglTexture,e,W1+k1);else I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,v1.__webglTexture,e);if(B1)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,U6.__webglTexture,w0,b1+k1);else I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,U6.__webglTexture,w0);if(e!==0)I.blitFramebuffer(u0,$1,x0,j0,p0,D1,x0,j0,I.COLOR_BUFFER_BIT,I.NEAREST);else if(B1)I.copyTexSubImage3D(b0,w0,p0,D1,b1+k1,u0,$1,x0,j0);else I.copyTexSubImage2D(b0,w0,p0,D1,u0,$1,x0,j0)}M.bindFramebuffer(I.READ_FRAMEBUFFER,null),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B1)if(P.isDataTexture||P.isData3DTexture)I.texSubImage3D(b0,w0,p0,D1,b1,x0,j0,g0,A1,o1,w1.data);else if(s.isCompressedArrayTexture)I.compressedTexSubImage3D(b0,w0,p0,D1,b1,x0,j0,g0,A1,w1.data);else I.texSubImage3D(b0,w0,p0,D1,b1,x0,j0,g0,A1,o1,w1);else if(P.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,w0,p0,D1,x0,j0,A1,o1,w1.data);else if(P.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,w0,p0,D1,w1.width,w1.height,A1,w1.data);else I.texSubImage2D(I.TEXTURE_2D,w0,p0,D1,x0,j0,A1,o1,w1);if(M.pixelStorei(I.UNPACK_ROW_LENGTH,J7),M.pixelStorei(I.UNPACK_IMAGE_HEIGHT,q1),M.pixelStorei(I.UNPACK_SKIP_PIXELS,N7),M.pixelStorei(I.UNPACK_SKIP_ROWS,v7),M.pixelStorei(I.UNPACK_SKIP_IMAGES,H6),w0===0&&s.generateMipmaps)I.generateMipmap(b0);M.unbindTexture()},this.initRenderTarget=function(P){if(j.get(P).__webglFramebuffer===void 0)g.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)g.setTextureCube(P,0);else if(P.isData3DTexture)g.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)g.setTexture2DArray(P,0);else g.setTexture2D(P,0);M.unbindTexture()},this.resetState=function(){Q0=0,X0=0,J0=null,M.reset(),k0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return d4}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=Y1._getDrawingBufferColorSpace(J),Q.unpackColorSpace=Y1._getUnpackColorSpace()}}var W2=["warmth","wetness","loudness","brightness","life"],Z2={warmth:["warm","cold"],wetness:["wet","dry"],loudness:["loud","quiet"],brightness:["bright","dim"],life:["living","lifeless"]},e3=W2.flatMap((J)=>Z2[J]),IG={lantern:{brightness:0.9,warmth:0.65,life:-0.3},shell:{life:-0.85,wetness:-0.6,loudness:-0.3,warmth:-0.3},bell:{loudness:0.85,life:-0.8,warmth:-0.4,brightness:0.3},fern:{life:0.9,wetness:0.55,loudness:-0.3},stone:{life:-0.9,warmth:-0.85,loudness:-0.4,wetness:-0.4},feather:{loudness:-0.8,wetness:-0.75,warmth:0.3},pear:{wetness:0.8,life:0.7,loudness:-0.3},ribbon:{wetness:-0.8,brightness:0.7,life:-0.4,loudness:-0.4},key:{life:-0.9,warmth:-0.7,brightness:0.35},cup:{life:-0.8,wetness:0.75,warmth:-0.3},moth:{life:0.85,brightness:-0.65,loudness:-0.3,warmth:0.3},rose:{life:0.9,brightness:0.6,wetness:0.2},door:{life:-0.8,loudness:-0.75},hearth:{warmth:-0.6,brightness:-0.7,life:-0.3},fire:{warmth:0.95,brightness:0.8,loudness:0.3},glass:{brightness:-0.75,warmth:-0.6,life:-0.3},lamp:{brightness:0.9,warmth:0.6,life:-0.2},turntable:{loudness:-0.8,life:-0.75},music:{loudness:0.9,life:0.6,warmth:0.3},piano:{life:-0.8,loudness:-0.6,warmth:0.2},picture:{},pool:{wetness:1,warmth:-0.65,loudness:0.35,life:-0.2},hive:{loudness:0.85,warmth:0.7,life:0.45},glasshouse:{warmth:0.85,brightness:0.7,wetness:0.4},tree:{life:1,brightness:-0.6,wetness:0.2,loudness:-0.2}};function f5(J){let Q=2166136261;for(let $ of J)Q=Math.imul(Q^$.charCodeAt(0),16777619)>>>0;return(Q>>>8)/16777216}function Y2(J){let Q=IG[J.kind],$=(K)=>{let Z=Q?Q[K]??0:f5(`${J.kind}/${K}`)*2-1;return Math.round(Math.min(1,Math.max(-1,Z+(f5(`${J.id}/${K}`)-0.5)*0.2))*100)/100};return{warmth:$("warmth"),wetness:$("wetness"),loudness:$("loudness"),brightness:$("brightness"),life:$("life")}}var t3=0.35,JK=(J,Q)=>Q>=t3?Z2[J][0]:Q<=-t3?Z2[J][1]:null;function xJ(J){let Q=Y2(J),[$,K]=[...W2].sort((W,Y)=>Math.abs(Q[Y])-Math.abs(Q[W])),Z=(W)=>W?Z2[W][Q[W]>=0?0:1]:"quiet";return[Z($),Z(K)]}var AG={lantern:[0.5,0.3,0.55,1],shell:[0.12,0.4,0.8,1],bell:[0.45,0.4,0.8,1],fern:[0.72,0.5,0.18,0],stone:[0.18,0.4,0.72,0],feather:[0.78,0.1,0.2,0],pear:[0.4,0.35,0.9,0],ribbon:[0.3,0.5,0.45,0],key:[0.12,0.2,0.25,0],cup:[0.3,0.3,0.8,1],moth:[0.1,0.55,0.2,0],rose:[0.3,0.3,0.85,0],pool:[0.04,0.9,0.9,1],hive:[0.55,0.5,0.2,1],glasshouse:[0.8,0.9,0.1,1],tree:[0.95,0.8,0.72,0],door:[0.9,0.4,0.1,1],hearth:[0.55,0.8,0.15,1],fire:[0.55,0.8,0.15,1],glass:[0.42,0.14,0.85,1],lamp:[0.42,0.14,0.85,1],turntable:[0.35,0.5,0.2,0],music:[0.35,0.5,0.2,0],piano:[0.62,0.9,0.1,0],picture:[0.45,0.6,0.04,0]};function hJ(J){let Q=AG[J.kind],$=(K,Z)=>Math.round(Math.min(1,Math.max(0,(Q?Q[K]??0:f5(`${J.kind}/form/${Z}`))+(f5(`${J.id}/form/${Z}`)-0.5)*0.08))*100)/100;return{tall:$(0,"tall"),wide:$(1,"wide"),round:$(2,"round"),hollow:Q?Q[3]??0:Math.round(f5(`${J.kind}/form/hollow`))}}var QK={tall:(J)=>J.tall>=0.62,low:(J)=>J.tall<=0.22,wide:(J)=>J.wide>=0.62,slender:(J)=>J.wide<=0.22,round:(J)=>J.round>=0.62,angular:(J)=>J.round<=0.27,hollow:(J)=>J.hollow>=0.5};function $K(J){let[Q,$]=[Y2(J),hJ(J)];return[...W2.flatMap((K)=>{let Z=JK(K,Q[K]);return Z?[`is:${Z}`]:[]}),...Object.entries(QK).flatMap(([K,Z])=>Z($)?[`form:${K}`]:[]),`colour:${J.colour}`]}function KK(J,Q){if(Q===`colour:${J.colour}`||Q===`kind:${J.kind}`)return!0;if(Q.startsWith("form:"))return QK[Q.slice(5)]?.(hJ(J))??!1;if(!Q.startsWith("is:"))return!1;let $=Y2(J);return W2.some((K)=>JK(K,$[K])===Q.slice(3))}var U2=88;var gJ=68,HK={density:7850,youngs:200000000000},H2={density:8960,fill:0.9},_G=["A","A♯","B","C","C♯","D","D♯","E","F","F♯","G","G♯"],TG=(J)=>440*2**((J-49)/12),ZK=(J)=>`${_G[(J-1)%12]??"?"}${Math.floor((J+8)/12)}`;var UK=(J)=>Math.PI**3*HK.youngs*J.core**4/(64*J.tension*J.length**2),kG=(J)=>Math.sqrt(J.tension/J.weight)/(2*J.length),SG=(J,Q)=>Q*kG(J)*Math.sqrt(1+UK(J)*Q*Q);function jG(J){if(J<=20)return 2.01-(J-1)*0.5599999999999998/19;return 0.052*1.88**((88-J)/12)}function WK(J,Q,$,K){let Z=Q*(2*J*K)**2;for(let W=0;W<4;W++)Z=Q*(2*J*K)**2/(1+UK({core:$,tension:Z,length:J}));return Z}function X2(J){let Q=jG(J),$=TG(J),K=J<=50?0.125:0.125-(J-50)*0.045/38,Z=(X)=>HK.density*Math.PI*X*X/4;if(J>20){let X=(0.775+(88-J)*0.45/67)/1000,N=Z(X);return{key:J,name:ZK(J),length:Q,core:X,wrap:0,weight:N,tension:WK(Q,N,X,$),strike:K}}let W=(1+(20-J)*0.5/19)/1000,H=(950+(20-J)*350/19)/(2*Q*$)**2,U=Math.round(Math.sqrt(W*W+(H-Z(W))*4/(Math.PI*H2.density*H2.fill))*1e5)/1e5,G=Z(W)+H2.density*H2.fill*Math.PI*(U*U-W*W)/4;return{key:J,name:ZK(J),length:Q,core:W,wrap:U,weight:G,tension:WK(Q,G,W,$),strike:K}}var pJ=(J)=>J<=8?1:J<=20?2:3;function XK(J,Q,$){if(Q===0)return 0;let K=0.5+(J*7919+Q*104729)%1000/1000;return(Q===1?1:-1)*$*K}var GK=(J,Q)=>wG(J,2**(Q/600)-1),wG=(J,Q)=>({...J,tension:J.tension*(1+Q)}),YK={overtones:24,hertz:1e4};function v5(J){let Q=0.25*2**((J.key-49)/20),$=[];for(let K=1;K<=YK.overtones;K++){let Z=SG(J,K);if(Z>YK.hertz)break;$.push({n:K,hertz:Z,decay:Q+0.001*Z})}return $}function b8(J,Q,$){let K=(1200+6000*Math.min(1,Math.max(0,$)))*2**((J.key-49)/36),Z=Q.map((H)=>Math.abs(Math.sin(H.n*Math.PI*J.strike))/H.n/(1+(H.hertz/K)**2)),W=Math.max(...Z,0.000000001),Y=0.18+0.82*Math.min(1,Math.max(0,$));return Z.map((H)=>H/W*Y)}var mJ=(J)=>Math.round((J-1)/(U2-1)*100)/100;function qK(J){let Q=v5(X2(J))[0]?.decay??1;return{height:mJ(J),rings:Math.round(Math.min(30,Math.LN10/Q)*10)/10}}var lJ={dove:{low:320,high:640},first:{low:1800,high:4200},second:{low:3400,high:7200}};var G2=(J,Q)=>Math.round(lJ[J].low*(lJ[J].high/lJ[J].low)**NK(0,1,Q)*10)/10,FK=(J,Q,$)=>Math.round(G2(J,Q)*2**(NK(-1,1,$)*0.3333333333333333)*10)/10,NK=(J,Q,$)=>Math.min(Q,Math.max(J,$));var b5=["a","b"],DK=(J)=>J==="a"?"b":"a",c6={garden:{wide:16,long:48},music:{wide:21,long:16}},nJ={wide:16,long:48,stride:6,made:40};var uJ={after:3,most:12},VK=(J)=>Math.round(Math.min(1,Math.max(0,((J.fullFor??0)-uJ.after)/(uJ.most-uJ.after)))*100)/100,O7={rest:"pale",begins:2,holds:5,most:20,grows:0.2,cost:5,lasts:2};var fG={cost:1},EK={parts:4,lasts:4,gift:1},vG={begins:0.4,halves:8,faintest:0.06,seconds:3,most:8},sJ={notes:3,near:0.12,times:2,answers:2};function n7(J,Q){return J.length>0&&J.length===Q.length&&J.every(($,K)=>$.voice===Q[K]?.voice&&Math.abs($.pitch-(Q[K]?.pitch??9))<=sJ.near)}var bG=(J,Q,$)=>{let K=J?.[Q];return{...J,[Q]:K&&n7(K.phrase,$)?{phrase:K.phrase,times:K.times+1}:{phrase:$,times:1}}},O6=(J,Q)=>J.coined?.[Q]??[];function q2(J,Q){let $=b5.flatMap((Y)=>O6(J,Y).find((H)=>n7(H.phrase,Q))?.things??[]),K=J.things.filter((Y)=>$.includes(Y.id));if(K.length===0)return[];let[Z,...W]=K.map($K);return(Z??[]).filter((Y)=>W.every((H)=>H.includes(Y))&&!J.things.every((H)=>KK(H,Y))&&!J.words[Y]?.agreed)}var dJ=(J)=>J.live?sJ.answers*2:sJ.answers,i1=(J,Q,$)=>({...J,beings:{...J.beings,[Q]:{...J.beings[Q],...$}}}),xG=(J,Q,$)=>b5.reduce((K,Z)=>i1(K,Z,{names:{...K.beings[Z].names,[$]:Q[Z]}}),J),RK=(J,Q)=>({fullFor:0,energy:Math.max(0,J.energy-Q),holds:Math.round(Math.min(O7.most,J.holds+Q*O7.grows)*100)/100}),MK={colour:O7.rest,energy:O7.begins,glowLeft:0,holds:O7.holds,x:0,z:0,names:{},heard:[],news:[]},LK={number:0,seer:"a",truth:"",candidates:[]},iJ={turn:0,things:[],beings:{a:{...MK,x:-3},b:{...MK,x:3}},lamps:[],ambient:vG.begins,words:{},answering:{},houseOpen:!1,round:LK,blooms:0,misses:0,streak:0};function OK(J,Q){switch(Q.type){case"began":return b5.reduce(($,K)=>i1($,K,{names:Q.names[K]}),{...J,things:Q.things,round:Q.round??LK,lamps:Q.lamps??[]});case"glowed":return i1(J,Q.who,{colour:Q.colour,glowLeft:O7.lasts,...RK(J.beings[Q.who],O7.cost)});case"faded":return i1(J,Q.who,{colour:O7.rest,glowLeft:0});case"looked":return i1(J,Q.who,{did:{turn:J.turn,deed:"looked",x:Q.x,z:Q.z},looked:{turn:J.turn,x:Q.x,z:Q.z,shown:!1},...RK(J.beings[Q.who],fG.cost)});case"moved":return i1(J,Q.who,{x:Q.x,z:Q.z});case"sang":{let $=i1(i1(J,Q.who,{did:{turn:J.turn,deed:"sang"}}),DK(Q.who),{heard:[...J.beings[DK(Q.who)].heard,...Q.heard]});return Q.states?{...$,words:{...J.words,[Q.states]:bG(J.words[Q.states],Q.who,Q.phrase)}}:$}case"rang":{let $=J.lamps.map((Z)=>Z.id===Q.lamp?{...Z,litUntil:J.turn+EK.lasts,litBy:Q.first?[...Z.litBy,Q.who]:Z.litBy}:Z),K=J.beings[Q.who];return i1({...J,lamps:$},Q.who,Q.first?{energy:Math.min(K.holds,K.energy+EK.gift)}:{})}case"coined":{let $=O6(J,Q.who),K=$.findIndex((W)=>n7(W.phrase,Q.phrase)),Z=K<0?[...$,{phrase:Q.phrase,things:[Q.thing]}]:$.map((W,Y)=>Y===K&&!W.things.includes(Q.thing)?{...W,things:[...W.things,Q.thing]}:W);return{...J,coined:{a:O6(J,"a"),b:O6(J,"b"),[Q.who]:Z}}}case"defined":return{...J,words:{...J.words,[Q.key]:{...J.words[Q.key],agreed:Q.phrase}}};case"answered":return{...J,answering:{...J.answering,...Object.fromEntries(Q.things.map(($)=>[$,J.turn+dJ(J)]))}};case"made":case"bloomed":return xG({...J,things:[...J.things,Q.thing],blooms:J.blooms+(Q.type==="bloomed"?1:0)},Q.names,Q.thing.id);case"opened":return{...J,houseOpen:!0};case"furnished":return b5.reduce(($,K)=>i1($,K,{names:{...$.beings[K].names,...Q.names[K]}}),{...J,things:[...J.things,...Q.things]});case"entered":return i1(J,Q.who,{place:Q.place,x:Q.x,z:Q.z});case"changed":return{...J,things:J.things.map(($)=>$.id===Q.thing?{...$,kind:Q.kind}:$),answering:{...J.answering,[Q.thing]:J.turn+dJ(J)}};case"pressed":return b5.reduce(($,K)=>{let Z=Q.heard[K];return Z?i1($,K,{piano:[...$.beings[K].piano??[],Z]}):$},i1(J,Q.who,{did:{turn:J.turn,deed:"touched",thing:Q.thing,at:Q.keys.map(mJ)}}));case"resounded":{let $={by:"a sound near it",notes:Q.strings.map((K)=>({...qK(K.key),strength:K.strength}))};return Q.hearers.reduce((K,Z)=>i1(K,Z,{piano:[...K.beings[Z].piano??[],$]}),J)}case"grew":return i1(J,Q.who,{holds:Math.round(Math.min(O7.most,J.beings[Q.who].holds+Q.by)*100)/100,waysRewarded:Q.ways});case"mode":return{...J,live:Q.live};case"beat":return J;case"sensed":{let $=J.beings[Q.who];return i1(J,Q.who,{heard:[],news:[],...$.piano?{piano:[]}:{}})}case"record":return{...J,record:Q.name};case"resonated":return{...J,resonating:{...J.resonating,[Q.thing]:{strength:Q.strength,until:J.turn+dJ(J)}}};case"set":return{...J,ambient:Math.min(1,Math.max(0,Q.ambient))};case"told":return i1(J,Q.who,{news:[...J.beings[Q.who].news,Q.news]});case"turned":{let $=J.beings[Q.who],{looked:K,...Z}=$,W=K&&!K.shown?{looked:{...K,shown:!0}}:{};return{...J,turn:J.turn+1,beings:{...J.beings,[Q.who]:{...Z,...W,...J.live?{}:{heard:[],news:[],...$.piano?{piano:[]}:{}},energy:Math.min($.holds,$.energy+1),fullFor:$.energy+1>=$.holds?($.fullFor??0)+1:0,glowLeft:Math.max(0,$.glowLeft-1)}}}}case"touched":return Q.right?{...J,streak:J.streak+1}:{...J,misses:J.misses+1,streak:0};case"round":return{...J,round:Q.round}}}var NE=[...e3,"colour","kind","iam","you"];var Y6=(J)=>J.place??"garden";var cJ=[2637,2637,2794,3136,3136,2794,2637,2349,2093,2093,2349,2637,2637,2349,2349],hG={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2},gG=(J)=>{let[,Q="A",$="",K="4"]=/^([A-G])(#?)(\d)$/.exec(J)??[];return Math.round(440*2**(((hG[Q]??0)+($?1:0))/12+Number(K)-4)*10)/10},pG=[[["E5"],["D#5"],["E5"],["B4"],["D5"],["C5"]],[["A4","A2"],["E3"],["A3"],["C4"],["E4"],["A4"]],[["B4","E2"],["E3"],["G#3"],["E4"],["G#4"],["B4"]],[["C5","A2"],["E3"],["A3"],["E4"],["E5"],["D#5"]],[["E5"],["D#5"],["E5"],["B4"],["D5"],["C5"]],[["A4","A2"],["E3"],["A3"],["C4"],["E4"],["A4"]],[["B4","E2"],["E3"],["G#3"],["E4"],["C5"],["B4"]],[["A4","A2"],["E3"],["A3"],[],["E5"],["D#5"]]];function zK(J){if(!J.things.some(($)=>$.kind==="music"))return null;if((J.record??"ode")==="elise"){let $=Math.floor(J.turn/2)%2;return pG.slice($*4,$*4+4).flat().map((K)=>({hz:K.map(gG),seconds:0.25}))}let Q=J.turn*3%cJ.length;return Array.from({length:6},($,K)=>({hz:[cJ[(Q+K)%cJ.length]??2637],seconds:0.4}))}var{appendFile:VE}=(()=>({}));var x5="A voice from above the garden, kind and unhurried: ";var BK={type:"change"},aJ={type:"start"},PK={type:"end"},F2=new x6,CK=new E7,mG=Math.cos(70*s4.DEG2RAD),m1=new f,H7=2*Math.PI,z1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oJ=0.000001;class rJ extends e9{constructor(J,Q=null){super(J,Q);if(this.state=z1.NONE,this.target=new f,this.cursor=new f,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:E6.ROTATE,MIDDLE:E6.DOLLY,RIGHT:E6.PAN},this.touches={ONE:R6.ROTATE,TWO:R6.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new f,this._lastQuaternion=new Y7,this._lastTargetPosition=new f,this._quat=new Y7().setFromUnitVectors(J.up,new f(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new T5,this._sphericalDelta=new T5,this._scale=1,this._panOffset=new f,this._rotateStart=new R0,this._rotateEnd=new R0,this._rotateDelta=new R0,this._panStart=new R0,this._panEnd=new R0,this._panDelta=new R0,this._dollyStart=new R0,this._dollyEnd=new R0,this._dollyDelta=new R0,this._dollyDirection=new f,this._mouse=new R0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uG.bind(this),this._onPointerDown=lG.bind(this),this._onPointerUp=dG.bind(this),this._onContextMenu=rG.bind(this),this._onMouseWheel=nG.bind(this),this._onKeyDown=iG.bind(this),this._onTouchStart=oG.bind(this),this._onTouchMove=aG.bind(this),this._onMouseDown=cG.bind(this),this._onMouseMove=sG.bind(this),this._interceptControlDown=tG.bind(this),this._interceptControlUp=eG.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=z1.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let J=this.domElement.getRootNode();J.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),J.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(BK),this.update(),this.state=z1.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(m1.copy(Q).sub(this.target),m1.applyQuaternion(this._quat),this._spherical.setFromVector3(m1),this.autoRotate&&this.state===z1.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,K=this.maxAzimuthAngle;if(isFinite($)&&isFinite(K)){if($<-Math.PI)$+=H7;else if($>Math.PI)$-=H7;if(K<-Math.PI)K+=H7;else if(K>Math.PI)K-=H7;if($<=K)this._spherical.theta=Math.max($,Math.min(K,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+K)/2?Math.max($,this._spherical.theta):Math.min(K,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let Z=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let W=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),Z=W!=this._spherical.radius}if(m1.setFromSpherical(this._spherical),m1.applyQuaternion(this._quatInverse),Q.copy(this.target).add(m1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let W=null;if(this.object.isPerspectiveCamera){let Y=m1.length();W=this._clampDistance(Y*this._scale);let H=Y-W;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),Z=!!H}else if(this.object.isOrthographicCamera){let Y=new f(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),Z=H!==this.object.zoom;let U=new f(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(Y),this.object.updateMatrixWorld(),W=m1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(W!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(W).add(this.object.position);else if(F2.origin.copy(this.object.position),F2.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(F2.direction))<mG)this.object.lookAt(this.target);else CK.setFromNormalAndCoplanarPoint(this.object.up,this.target),F2.intersectPlane(CK,this.target)}else if(this.object.isOrthographicCamera){let W=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),W!==this.object.zoom)this.object.updateProjectionMatrix(),Z=!0}if(this._scale=1,this._performCursorZoom=!1,Z||this._lastPosition.distanceToSquared(this.object.position)>oJ||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oJ||this._lastTargetPosition.distanceToSquared(this.target)>oJ)return this.dispatchEvent(BK),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return H7/60*this.autoRotateSpeed*J;else return H7/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){m1.setFromMatrixColumn(Q,0),m1.multiplyScalar(-J),this._panOffset.add(m1)}_panUp(J,Q){if(this.screenSpacePanning===!0)m1.setFromMatrixColumn(Q,1);else m1.setFromMatrixColumn(Q,0),m1.crossVectors(this.object.up,m1);m1.multiplyScalar(J),this._panOffset.add(m1)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let K=this.object.position;m1.copy(K).sub(this.target);let Z=m1.length();Z*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*Z/$.clientHeight,this.object.matrix),this._panUp(2*Q*Z/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),K=J-$.left,Z=Q-$.top,W=$.width,Y=$.height;this._mouse.x=K/W*2-1,this._mouse.y=-(Z/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(H7*this._rotateDelta.x/Q.clientHeight),this._rotateUp(H7*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(H7*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-H7*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(H7*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-H7*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._rotateStart.set($,K)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panStart.set($,K)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyStart.set(0,Z)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),K=0.5*(J.pageX+$.x),Z=0.5*(J.pageY+$.y);this._rotateEnd.set(K,Z)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(H7*this._rotateDelta.x/Q.clientHeight),this._rotateUp(H7*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),K=0.5*(J.pageY+Q.y);this._panEnd.set($,K)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,K=J.pageY-Q.y,Z=Math.sqrt($*$+K*K);this._dollyEnd.set(0,Z),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let W=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(W,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new R0,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function lG(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function uG(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function dG(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(PK),this.state=z1.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function cG(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case E6.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=z1.DOLLY;break;case E6.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=z1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=z1.ROTATE}break;case E6.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=z1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=z1.PAN}break;default:this.state=z1.NONE}if(this.state!==z1.NONE)this.dispatchEvent(aJ)}function sG(J){switch(this.state){case z1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case z1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case z1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function nG(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==z1.NONE)return;J.preventDefault(),this.dispatchEvent(aJ),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(PK)}function iG(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function oG(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case R6.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=z1.TOUCH_ROTATE;break;case R6.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=z1.TOUCH_PAN;break;default:this.state=z1.NONE}break;case 2:switch(this.touches.TWO){case R6.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=z1.TOUCH_DOLLY_PAN;break;case R6.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=z1.TOUCH_DOLLY_ROTATE;break;default:this.state=z1.NONE}break;default:this.state=z1.NONE}if(this.state!==z1.NONE)this.dispatchEvent(aJ)}function aG(J){switch(this._trackPointer(J),this.state){case z1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case z1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case z1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case z1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=z1.NONE}}function rG(J){if(this.enabled===!1)return;J.preventDefault()}function tG(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function eG(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var IK={floors:[{id:"ground",storey:0}],rooms:[{id:"garden",floor:"ground",bay:-1,outdoor:!0,at:[0,0],size:[6,18],path:-1,cross:0.2,things:[{id:"potting-bench",kind:"potting",x:-3.6,z:-2.1,ry:1.5708},{id:"potato-bed",kind:"vegbed",x:0.7,z:-1.85},{id:"pool",kind:"pool",x:-1,z:0.2},{id:"anemones",kind:"anemones",x:-3.5,z:3.1,w:4,ry:1.5708},{id:"reading-bench",kind:"bench",x:0.85,z:2,ry:-1.5708,paper:"The Harvester",seat:{x:-0.3,turn:0.85,pitch:-0.62}},{id:"lavender",kind:"lavender",x:-1,z:3.7,w:4.4},{id:"magnolia",kind:"magnolia",x:-2.6,z:8.5},{id:"bamboo",kind:"bamboo",x:-3.35,z:6},{id:"rose-arch",kind:"rosearch",x:-1,z:6.5},{id:"glasshouse",kind:"glasshouse",x:-2.8,z:11.6},{id:"apple-tree",kind:"appletree",x:0.55,z:11.4},{id:"sundial",kind:"sundial",x:-1,z:12.9},{id:"meadow",kind:"meadow",x:0.57,z:13.75,w:1.7,d:2.2},{id:"beehive",kind:"beehive",x:-3.3,z:14.1,ry:0.6,visits:[[-1.85,5.2],[-0.15,3],[0.57,13.6],[-1.85,2.4],[0.4,14.3]]},{id:"bench",kind:"bench",x:-1,z:14.35,ry:3.1416,seat:{x:0,turn:0,pitch:-0.12}},{id:"daisies",kind:"daisies",x:0,z:0,decor:!0,n:300,patches:[[0.1,1.1,1.3,9.6],[-3.8,5.6,-1.75,9.4],[-3.8,-1.3,-1.7,-0.6],[-0.3,8.6,1.4,10],[-3.8,13.4,-2.1,14.8]]}]}]};var AK=8.25,e1=3.4;var N1=-4,V1=-3,S7=3;var N2=(J)=>J*5.95,tJ=(J=1)=>4+8.25*(J-1),_K=(J,Q)=>[J.at?.[0]??(J.bay-0.5)*8.25,N2(Q),J.at?.[1]??0];function eJ(J){if(J.outdoor){let[Q,$]=J.size??[6,8];return{x0:-4,x1:-4+Q,z0:-3,z1:-3+$,h:1.7}}return{x0:-4,x1:tJ(J.wide??1),z0:-3,z1:3,h:3.4}}var TK=(J,Q)=>[J.x+(Q.x0+Q.x1)/2,J.y+Math.max(Q.h,2)/2,J.z+(Q.z0+Q.z1)/2];var kK=(J)=>({x:J.x??0,z:J.z??0,ry:J.ry??0}),Qq=40,$q=60;function SK(J,Q,$){if(!Q||$<=0)return[0,0,0];let K=Qq*$*$;if(J.storey>Q.storey)return[0,K,0];if(J.storey<Q.storey)return[0,-K,0];return[Math.sign(J.bay-Q.bay)*K,0,0]}var jK=(J,Q)=>J&&Q>0?$q*Q*Q:0;var wK=(J)=>({w:J.w??6.4,h:J.h??2.4,y0:J.y??0.75}),JQ=0.09;function yK({w:J,h:Q,y0:$}){return{picture:[[-J/2,$+Q],[J/2,$+Q],[-J/2,$]],whole:[[-J/2-0.08,$+Q+0.08],[J/2+0.08,$+Q+0.08],[-J/2-0.08,$-0.36]]}}var Q1=0.3,h5=1.3,x8=0.85,D2=2.45,z6=0.3,Kq=7053255,Zq=3800852;function fK(J,{floors:Q,rooms:$},K={top:[]}){let Z=new Map,W=(V,w={})=>{let y=V+JSON.stringify(w);if(!Z.has(y))Z.set(y,new e0({color:V,roughness:0.8,...w}));return Z.get(y)},Y=(V)=>typeof V==="number"||typeof V==="string"?W(V):V,H=(V,w,y,v,p,b,h,u)=>{let I=new M0(new K7(w,y,v),Y(p));return I.position.set(b,h+y/2,u),I.castShadow=I.receiveShadow=!0,V.add(I),I},U=(V,w,y,v,p,b,h,u,I=16)=>{let n=new M0(new R1(w,y,v,I),Y(p));return n.position.set(b,h+v/2,u),n.castShadow=n.receiveShadow=!0,V.add(n),n},G=11,X=()=>(G=G*16807%2147483647)/2147483647,N=(V,w,y)=>{let v=document.createElement("canvas");v.width=V,v.height=w,y(v.getContext("2d"),V,w);let p=new W6(v);return p.colorSpace=K6,p.wrapS=p.wrapT=A9,p.anisotropy=4,p.userData.canvas=v,p},q=(V,w)=>N(256,256,(y,v,p)=>{y.fillStyle=w,y.fillRect(0,0,v,p);for(let b=0;b<16;b++)for(let h=-1;h<4;h++)y.fillStyle=V[Math.floor(X()*V.length)],y.fillRect(h*64+b%2*32+1.5,b*16+1.5,61,13)}),E=new e0({map:q(["#8c3b2a","#7d3425","#9a4530","#86402c","#a14b33","#73301f"],"#b9a58e"),roughness:0.92}),L=new e0({map:q(["#5d6358","#585e53","#61675c","#5a6056"],"#4d5249"),roughness:1}),B=W(13218954,{roughness:0.9}),D=W(2829873,{roughness:0.55,metalness:0.4}),F=W(7031343,{roughness:0.7}),A=W(4074011,{roughness:0.7}),T=N(256,256,(V,w,y)=>{for(let v=0;v<10;v++){let p=v*25.6,b=60+X()*30;V.fillStyle=`hsl(28, 38%, ${b/2.2}%)`,V.fillRect(0,p,w,25.6),V.fillStyle="rgba(30, 18, 10, .55)",V.fillRect(0,p,w,1.5);let h=X()*w;V.fillRect(h,p,1.5,25.6),V.fillStyle="rgba(255, 230, 200, .05)";for(let u=0;u<6;u++)V.fillRect(X()*w,p+4+X()*18,30+X()*60,1)}}),z=N(256,256,(V,w,y)=>{V.fillStyle="#6f675c",V.fillRect(0,0,w,y);for(let v=0;v<4;v++)for(let p=0;p<4;p++)V.fillStyle=`hsl(35, 8%, ${36+X()*10}%)`,V.fillRect(p*64+2,v*64+2,60,60)}),_=(V,w,y,v)=>{let p=V.clone();return p.repeat.set(w/v,y/v),p.needsUpdate=!0,new e0({map:p,roughness:0.7})},S='"IBM Plex Mono", ui-monospace, monospace',k='"Young Serif", Georgia, serif',O=(V,w,y)=>N(V,w,y),C=(V)=>new e0({map:V,emissive:16777215,emissiveMap:V,emissiveIntensity:0.75,roughness:0.5}),i=(V,w,y,v,p,b,h)=>{let u=[],I="";for(let n of String(w).split(/\s+/)){let o=I?`${I} ${n}`:n;if(V.measureText(o).width<=p||!I)I=o;else u.push(I),I=n}if(I)u.push(I);if(u.length>h)u.length=h,u[h-1]=u[h-1].replace(/\s*\S*$/,"…");u.forEach((n,o)=>V.fillText(n,y,v+o*b))};function x(V,w,y,v,p,b=[]){let h=new d7;h.moveTo(0,0),h.lineTo(w,0),h.lineTo(w,y),h.lineTo(0,y),h.lineTo(0,0);let u=(o,d,M=h5/2,R=x8,j=D2)=>{return d.moveTo(o-M,R),d.lineTo(o+M,R),d.lineTo(o+M,j),d.absarc(o,j,M,0,Math.PI,!1),d.lineTo(o-M,R),d};for(let o of v)h.holes.push(u(o,new k6));for(let o of b)h.holes.push(u(o.at,new k6,o.w/2,0.05,o.spring));let I=new M0(new g6(h,{depth:Q1,bevelEnabled:!1,curveSegments:14}),p);I.castShadow=I.receiveShadow=!0,V.add(I);let n=W(12177370,{roughness:0.15,metalness:0.1,emissive:6256260,emissiveIntensity:0.55});for(let o of v){let d=new M0(new S8(u(o,new d7),14),n);d.position.z=Q1*0.4,V.add(d),H(V,0.04,D2+h5/2-x8,0.04,D,o,x8,Q1*0.45);for(let M=1;M<=4;M++)H(V,h5,0.035,0.04,D,o,x8+M*(D2-x8)/4.5,Q1*0.45);H(V,h5+0.3,0.1,Q1+0.18,B,o,x8-0.1,Q1/2+0.04),H(V,0.22,0.26,0.06,B,o,D2+h5/2-0.08,Q1+0.01)}return I}let l=[7023397,3099243,4152122,9071151,5913182,2376255,10127978,3815994].map((V)=>W(V,{roughness:0.75})),U0=[],m=[],Q0={shelves(V,w){let y=w.w??2.4;H(V,y,2.5,0.03,A,0,0,-0.16499999999999998);for(let b of[-1,1])H(V,0.05,2.5,0.36,F,b*(y/2-0.025),0,0);for(let b=0;b<6;b++){let h=0.08+b*0.47;if(H(V,y-0.1,0.03,0.36,F,0,h,0),b===5)break;for(let u=-y/2+0.08;u<y/2-0.12;){let I=0.03+X()*0.04,n=0.24+X()*0.14;if(X()>0.06)H(V,I,n,0.27,l[Math.floor(X()*l.length)],u+I/2,h+0.03,0.02);u+=I+0.004}}},cabinet(V,w){let y=w.w??1.2,v=w.h??1.4,b=w.rows??4,h=w.cols??2,u=w.colour?W(w.colour,{roughness:0.55,metalness:0.25}):F;H(V,y,v,0.55,u,0,0,0);let I=w.colour?W(new n0(w.colour).offsetHSL(0,0,0.06).getHex(),{roughness:0.5,metalness:0.25}):W(8214584),n=W(13214282,{roughness:0.35,metalness:0.8}),o=(y-0.08)/h,d=(v-0.12)/b;for(let M=0;M<b;M++)for(let R=0;R<h;R++){let j=-y/2+0.04+o*(R+0.5),g=0.06+d*M;H(V,o-0.03,d-0.03,0.02,I,j,g+0.015,0.28500000000000003),H(V,0.1,0.025,0.03,n,j,g+d*0.62,0.30500000000000005)}if(w.sign){let M=O(512,96,(j,g,a)=>{j.fillStyle="#e9dfc6",j.fillRect(0,0,g,a),j.fillStyle="#2a2420",j.font=`500 46px ${S}`,j.textAlign="center",j.textBaseline="middle",j.fillText(w.sign,g/2,a/2+2)}),R=new M0(new M1(y*0.8,y*0.8*96/512),new e0({map:M,roughness:0.6}));R.position.set(0,v+0.14,0.05),V.add(R),H(V,y*0.84,y*0.8*96/512+0.04,0.03,A,0,v+0.14-(y*0.8*96/512+0.04)/2,0.03)}},desk(V,w){let y=w.w??1.6;H(V,y,0.05,0.8,F,0,0.72,0);for(let b of[-1,1])for(let h of[-1,1])H(V,0.06,0.72,0.06,A,b*(y/2-0.06),0,h*0.34);H(V,y-0.2,0.18,0.04,A,0,0.54,-0.32),H(V,0.48,0.05,0.46,A,0,0.44,0.68),H(V,0.48,0.5,0.05,A,0,0.49,0.9);for(let b of[-1,1])for(let h of[0.08,0.48])H(V,0.04,0.44,0.04,A,b*0.2,0,0.4+h);let p=w.on??[];if(p.includes("screen")){H(V,0.25,0.02,0.18,D,-0.1,0.77,-0.15),H(V,0.04,0.3,0.04,D,-0.1,0.77,-0.18);let b=O(320,180,(u,I,n)=>{u.fillStyle="#10141a",u.fillRect(0,0,I,n),u.fillStyle="#e2a24c",u.font=`500 22px ${S}`,u.fillText(w.name.toUpperCase().slice(0,20),16,34),u.fillStyle="#5f7a8c";for(let o=0;o<5;o++)u.fillRect(16,60+o*22,80+X()*200,8)});H(V,0.78,0.46,0.04,D,-0.1,0.95,-0.2);let h=new M0(new M1(0.72,0.4),C(b));h.position.set(-0.1,1.18,-0.177),V.add(h)}if(p.includes("lamp")){let b=y/2-0.25;U(V,0.09,0.1,0.03,D,b,0.77,-0.2),H(V,0.025,0.42,0.025,D,b,0.8,-0.2);let h=U(V,0.07,0.15,0.14,W(3099194,{roughness:0.45,metalness:0.3}),b,1.17,-0.15);h.rotation.x=0.35,U(V,0.05,0.05,0.02,W(16773328,{emissive:16765578,emissiveIntensity:1.2}),b,1.14,-0.13)}if(p.includes("paper"))H(V,0.56,0.012,0.4,W(15525072,{roughness:0.9}),-0.15,0.77,0.05),H(V,0.5,0.004,0.06,W(2763306),-0.15,0.782,-0.08);if(p.includes("book")){for(let b of[-1,1]){let h=H(V,0.24,0.02,0.32,W(15919832,{roughness:0.9}),b*0.125,0.77,0.05);h.rotation.z=b*-0.06}H(V,0.52,0.012,0.34,W(5909026),0,0.765,0.05)}},screen(V,w){let y=w.screens??[w.name],v=w.screens?1.25:w.w??1.8,p=w.screens?0.72:w.h??1.05,b=0.12;y.forEach((h,u)=>{let I=(u-(y.length-1)/2)*(v+0.12);H(V,v+0.08,p+0.08,0.06,D,I,1.21,0.03);let o=(R,j,g)=>{if(R.fillStyle="#0f1419",R.fillRect(0,0,j,g),h==="clock"){let a=new Date;R.fillStyle="#e2a24c",R.font=`500 120px ${S}`,R.textAlign="center",R.textBaseline="middle",R.fillText(a.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),j/2,g/2-18),R.fillStyle="#8fa3b3",R.font=`500 30px ${S}`,R.fillText(a.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),j/2,g/2+70);return}if(R.textAlign="left",R.textBaseline="alphabetic",R.fillStyle="#e2a24c",R.font=`500 40px ${S}`,R.fillText(h.toUpperCase(),32,64),h==="Top three jobs"){if(R.font=`400 28px ${S}`,!K.top.length)R.fillStyle="#8fa3b3",R.fillText("Nothing waiting.",32,130);K.top.forEach((a,H0)=>{R.fillStyle="#e2a24c",R.fillText(`${H0+1}`,32,130+H0*86),R.fillStyle="#c9d4dc",i(R,a.title,70,130+H0*86,j-100,34,2)})}else if(R.fillStyle="#c9d4dc",R.font=`400 30px ${S}`,(w.lines??[]).forEach((a,H0)=>R.fillText(`· ${a}`,32,130+H0*46)),R.fillStyle="#5f7a8c",!w.lines)for(let a=0;a<5;a++)R.fillRect(32,110+a*40,120+X()*320,12);R.fillStyle="#6f8592",R.font=`400 22px ${S}`,R.fillText(w.page?"CLICK TO OPEN":"BEING BUILT",32,g-28)},d=O(640,Math.round(640*p/v),o),M=new M0(new M1(v,p),C(d));if(M.position.set(I,1.25+p/2,0.065),V.add(M),h==="clock"||h==="Top three jobs")m.push({tex:d,draw:o})})},board(V,w){H(V,1.6,1.1,0.05,A,0,1.25,0.025);let p=(u,I,n)=>{u.fillStyle="#b38a5a",u.fillRect(0,0,I,n);for(let o=0;o<900;o++)u.fillStyle=`rgba(80, 50, 20, ${X()*0.25})`,u.fillRect(X()*I,X()*n,2,2);u.fillStyle="#2a1e14",u.font=`400 34px ${k}`,u.fillText("Top three",24,46);for(let o=0;o<3;o++){let d=24+o*190,R=K.top[o];if(u.fillStyle=["#f3ecd8","#f6e7b0","#dfeadb"][o],u.fillRect(d,80,170,280),u.fillStyle="#c0392b",u.beginPath(),u.arc(d+85,94,8,0,Math.PI*2),u.fill(),u.fillStyle="#2a2420",u.font=`500 44px ${S}`,u.fillText(String(o+1),d+14,152),u.font=`500 19px ${S}`,R)i(u,R.title,d+14,192,146,24,6);else u.fillStyle="#9a8e78",u.fillText("free",d+14,192)}},b=O(600,400,p);m.push({tex:b,draw:p});let h=new M0(new M1(1.5,1),new e0({map:b,roughness:0.85}));h.position.set(0,1.8,0.055),V.add(h)},clock(V){V.userData.live=!0;let w=U(V,0.36,0.36,0.05,W(15853778,{roughness:0.6}),0,0,0,40);w.rotation.x=Math.PI/2,w.position.set(0,2.25,0.04);let y=new M0(new M7(0.37,0.03,8,40),D);y.position.set(0,2.25,0.07),V.add(y);for(let h=0;h<12;h++){let u=h/12*Math.PI*2;H(V,0.02,h%3?0.04:0.07,0.01,D,Math.sin(u)*0.3,2.25+Math.cos(u)*0.3-0.02,0.07)}let v=(h,u)=>{let I=new F1;I.position.set(0,2.25,0.08);let n=new M0(new K7(u,h,0.01),D);return n.position.y=h/2-0.03,I.add(n),V.add(I),I};U0.push({hour:v(0.18,0.03),minute:v(0.27,0.02)});let p=O(320,80,(h,u,I)=>{h.fillStyle="#efe6cf",h.fillRect(0,0,u,I),h.fillStyle="#2a2420",h.font=`400 34px ${k}`,h.textAlign="center",h.textBaseline="middle",h.fillText(new Date().toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}),u/2,I/2+2)}),b=new M0(new M1(0.64,0.16),new e0({map:p}));b.position.set(0,1.7,0.03),V.add(b)},wave(V){H(V,0.6599999999999999,0.48,0.02,A,0,1.51,0.01);for(let M of[-1,1])H(V,0.03,0.48,0.14,A,M*0.315,1.51,0.07),H(V,0.6599999999999999,0.03,0.14,A,0,M<0?1.51:1.96,0.07);let b=512,h=360,u=(M,R)=>{let j=O(b,h,(a,H0,E0)=>{a.clearRect(0,0,H0,E0),R(a,H0,E0)});j.wrapS=j.wrapT=P8;let g=new M0(new M1(0.6,0.42),new e0({map:j,alphaTest:0.5,roughness:0.9,emissive:16777215,emissiveMap:j,emissiveIntensity:0.15}));g.position.set(0,1.75,M),g.receiveShadow=!0,V.add(g)},I=(M,R,j)=>{M.fillStyle="#f4efe2";for(let[g,a]of R)M.beginPath(),M.arc(g,a,j*(0.6+X()*0.6),0,Math.PI*2),M.fill()},n=(M,R,j,g,a)=>Array.from({length:a},(H0,E0)=>{let $0=E0/(a-1),Z0=1-$0;return[0,1].map((B0)=>Z0*Z0*Z0*M[B0]+3*Z0*Z0*$0*R[B0]+3*Z0*$0*$0*j[B0]+$0*$0*$0*g[B0])});u(0.025,(M,R,j)=>{let g=M.createLinearGradient(0,0,0,j);g.addColorStop(0,"#d9c7a0"),g.addColorStop(1,"#efe3c6"),M.fillStyle=g,M.fillRect(0,0,R,j),M.fillStyle="#4a5c78",M.beginPath(),M.moveTo(300,305),M.lineTo(352,258),M.lineTo(372,258),M.lineTo(430,305),M.fill(),M.fillStyle="#f4efe2",M.beginPath(),M.moveTo(340,269),M.lineTo(352,258),M.lineTo(372,258),M.lineTo(386,270),M.lineTo(372,266),M.lineTo(362,272),M.lineTo(352,266),M.fill(),M.fillStyle="#2f4f7f",M.fillRect(0,300,R,j-300)}),u(0.06,(M,R,j)=>{let g=[[0,250],[40,150],[110,60],[210,55]],a=[[210,55],[290,50],[335,95],[322,138]];M.fillStyle="#1d3d6e",M.beginPath(),M.moveTo(0,j),M.lineTo(...g[0]),M.bezierCurveTo(...g[1],...g[2],...g[3]),M.bezierCurveTo(...a[1],...a[2],...a[3]),M.bezierCurveTo(300,112,270,106,255,126),M.bezierCurveTo(236,160,250,232,330,300),M.bezierCurveTo(370,330,440,345,R,350),M.lineTo(R,j),M.closePath(),M.fill(),M.strokeStyle="#5b84b1",M.lineWidth=5;for(let H0=1;H0<=3;H0++)M.beginPath(),M.moveTo(18+H0*22,j),M.bezierCurveTo(30+H0*22,200,120+H0*10,90+H0*22,215+H0*4,80+H0*20),M.stroke();I(M,n(...g,30),9),I(M,n(...a,18),8),I(M,Array.from({length:14},()=>[300+X()*30,122+X()*30]),5)}),u(0.1,(M,R,j)=>{M.fillStyle="#e8dcc0",M.save(),M.translate(250,318),M.rotate(-0.25),M.fillRect(-95,-7,190,14),M.restore(),M.fillStyle="#26497a",M.beginPath(),M.moveTo(0,j),M.lineTo(0,335),M.bezierCurveTo(120,318,300,345,380,300),M.bezierCurveTo(410,270,440,262,470,280),M.bezierCurveTo(490,292,505,300,R,302),M.lineTo(R,j),M.closePath(),M.fill(),I(M,n([380,300],[410,268],[440,260],[470,280],10),6)});let o=O(320,60,(M,R,j)=>{M.fillStyle="#b8954a",M.fillRect(0,0,R,j),M.fillStyle="#2a2014",M.font=`400 30px ${k}`,M.textAlign="center",M.textBaseline="middle",M.fillText("The Great Wave",R/2,j/2+2)}),d=new M0(new M1(0.24,0.045),new e0({map:o,metalness:0.5,roughness:0.4}));d.position.set(0,1.45,0.01),V.add(d)},counter(V){H(V,2.6,1,0.6,F,0,0,0);for(let y=0;y<4;y++)H(V,0.55,0.7,0.02,W(8214584),-0.9750000000000001+y*2.6/4,0.14,0.31);H(V,2.72,0.06,0.72,B,0,1,0),H(V,0.3,0.02,0.22,W(15525072),0.6,1.06,0),U(V,0.05,0.06,0.05,W(13214282,{metalness:0.8,roughness:0.3}),-0.8,1.06,0.1)},lectern(V){U(V,0.2,0.25,0.05,D,0,0,0),H(V,0.08,1,0.08,D,0,0.05,0);let w=H(V,0.6,0.04,0.45,F,0,1.05,0);w.rotation.x=0.3;for(let y of[-1,1]){let v=H(V,0.27,0.025,0.36,W(15919832),y*0.14,1.09,0.01);v.rotation.x=0.3,v.rotation.z=y*-0.05}},door(V){let w=new d7;w.moveTo(-0.7,0),w.lineTo(0.7,0),w.lineTo(0.7,2),w.absarc(0,2,0.7,0,Math.PI,!1),w.lineTo(-0.7,0);let p=new M0(new g6(w,{depth:0.08,bevelEnabled:!1,curveSegments:14}),W(4152138,{roughness:0.6}));p.castShadow=!0,V.add(p);for(let h=-2;h<=2;h++)H(V,0.012,2.4,0.01,W(2900534),h*0.25,0.05,0.085);H(V,0.03,0.03,0.06,W(13214282,{metalness:0.8,roughness:0.3}),0.5,1.05,0.1);for(let h of[-1,1])H(V,0.18,2,0.14,B,h*0.7899999999999999,0,0.04);let b=new M0(new M7(0.7899999999999999,0.09,6,20,Math.PI),B);b.position.set(0,2,0.07),V.add(b)},jerry(V){let w=W(7027246,{roughness:0.6});H(V,0.85,0.42,0.8,w,0,0,0),H(V,0.85,0.6,0.18,w,0,0.42,-0.31);for(let p of[-1,1])H(V,0.15,0.25,0.8,w,p*0.42,0.42,0);let y=new M0(new G1(0.16,24,16),W(3900150,{emissive:3900150,emissiveIntensity:1.4,roughness:0.3}));y.position.set(0,0.95,0.05),V.add(y);let v=new k7(6003711,2.2,3,1.6);v.position.set(0,1,0.3),V.add(v),V.userData.live=!0,V.userData.orb=y,X0.push(y)},sofa(V,w){let y=W(w.colour??7221028,{roughness:0.55});H(V,2.2,0.42,0.9,y,0,0,0),H(V,2.2,0.5,0.2,y,0,0.42,-0.35);for(let p of[-1,1])H(V,0.2,0.25,0.9,y,p*1,0.42,0);for(let p of[-0.5,0.5])H(V,0.88,0.1,0.62,W(8206892,{roughness:0.55}),p*0.9,0.42,0.08);let v=new M0(new M1(2.8,1.8),W(5925726,{roughness:1}));v.rotation.x=-Math.PI/2,v.position.set(0,0.006,1.3),v.receiveShadow=!0,V.add(v)},diorama(V){let h=W(13214282,{roughness:0.35,metalness:0.8}),u=W(7031343,{roughness:0.95}),I=O(384,288,(d,M,R)=>{let j=R*0.5,g=d.createLinearGradient(0,0,0,j);g.addColorStop(0,"#0f2a4a"),g.addColorStop(1,"#3d6f94"),d.fillStyle=g,d.fillRect(0,0,M,j),d.fillStyle="#f2b23a",d.beginPath(),d.arc(M*0.78,j*0.32,22,0,Math.PI*2),d.fill(),d.fillStyle="#e9dfc6";for(let[H0,E0]of[[0.18,0.25],[0.42,0.18],[0.6,0.34]])d.beginPath(),d.ellipse(M*H0,j*E0,26,8,0,0,Math.PI*2),d.fill();let a=d.createLinearGradient(0,j,0,R);a.addColorStop(0,"#5a3a24"),a.addColorStop(0.35,"#2b1a14"),a.addColorStop(1,"#120b0a"),d.fillStyle=a,d.fillRect(0,j,M,R-j),d.strokeStyle="rgba(201, 162, 74, .35)",d.lineWidth=2;for(let H0=1;H0<5;H0++){d.beginPath(),d.moveTo(0,j+H0*20);for(let E0=0;E0<=M;E0+=32)d.lineTo(E0,j+H0*20+Math.sin(E0/40+H0)*4);d.stroke()}d.fillStyle="#2f6f8a",d.beginPath(),d.ellipse(M/2,R-22,M*0.42,14,0,0,Math.PI*2),d.fill()});H(V,0.76,0.56,0.01,new e0({map:I,emissive:16777215,emissiveMap:I,emissiveIntensity:0.35,roughness:0.8}),0,1.34,0.005),H(V,0.84,0.04,0.16,h,0,1.3,0.08),H(V,0.84,0.04,0.16,h,0,1.9,0.08);for(let d of[-1,1])H(V,0.04,0.56,0.16,h,d*0.7999999999999999/2,1.34,0.08);for(let d of[-1,1])H(V,0.76,0.02,0.01,W(3115642,{roughness:0.5}),0,d>0?1.88:1.34,0.155);let n=1.62;H(V,0.76,0.03,0.14,u,0,n-0.03,0.08),H(V,0.76,0.005,0.05,W(5214128,{roughness:0.2,metalness:0.1}),0,n,0.12),[[0.14,0.035],[0.105,0.03],[0.07,0.03]].reduce((d,[M,R])=>{return H(V,M,R,M,W(14207136,{roughness:0.85}),0.12,d,0.08),d+R},n),H(V,0.05,0.035,0.04,W(12072235),0.12,n+0.095,0.08);for(let[d,M,R]of[[-0.22,0.07,0.17],[-0.1,0.055,0.12]])U(V,0.012,M,R,W(5985616,{roughness:0.95}),d,n,0.075,10);let o=new M0(new G1(0.06,16,12),W(15260864,{roughness:0.7}));o.scale.set(1,0.9,0.7),o.position.set(0,1.4400000000000002,0.05),o.castShadow=!0,V.add(o);for(let d of[-1,1])H(V,0.022,0.018,0.01,W(16765546,{emissive:16756768,emissiveIntensity:1.4}),d*0.022,1.445,0.09)},watercooler(V){H(V,0.36,0.95,0.36,W(14605010,{roughness:0.5}),0,0,0),U(V,0.15,0.15,0.45,W(9421798,{roughness:0.1,metalness:0.1,emissive:2379886,emissiveIntensity:0.4}),0,0.95,0,20),H(V,0.05,0.05,0.06,W(3900150),-0.08,0.7,0.2),H(V,0.05,0.05,0.06,W(12597547),0.08,0.7,0.2);for(let w=0;w<3;w++)U(V,0.035,0.03,0.08,W(16052714),0.24,w*0.08,0.1,10)},coffee(V){H(V,1.4,0.85,0.5,F,0,0,0),H(V,0.45,0.5,0.38,W(12106944,{metalness:0.7,roughness:0.3}),-0.25,0.85,-0.02),H(V,0.2,0.05,0.1,W(2236962),-0.25,1.05,0.18);for(let w=0;w<4;w++)U(V,0.045,0.04,0.09,W([15262422,3099243,12597547,14852684][w]),0.25+w%2*0.13,0.85,-0.05+Math.floor(w/2)*0.14,12)},arcade(V){let w=W(2376255,{roughness:0.5});H(V,0.75,1,0.75,w,0,0,0),H(V,0.75,0.85,0.5,w,0,1,-0.12),H(V,0.75,0.25,0.6,w,0,1.85,-0.05);let y=O(480,400,(u,I,n)=>{u.fillStyle="#0b0f14",u.fillRect(0,0,I,n),u.fillStyle="#e2a24c",u.font=`500 46px ${S}`,u.textAlign="center",u.fillText("RISK TIERS",I/2,70),[["#c0392b","UNACCEPTABLE"],["#e2a24c","HIGH"],["#d8c35a","LIMITED"],["#9cc27a","MINIMAL"]].forEach(([o,d],M)=>{u.fillStyle=o,u.fillRect(60,110+M*62,I-120,46),u.fillStyle="#0b0f14",u.font=`500 26px ${S}`,u.fillText(d,I/2,142+M*62)}),u.fillStyle="#c9d4dc",u.font=`400 20px ${S}`,u.fillText("INSERT COIN",I/2,n-16)}),v=new M0(new M1(0.62,0.52),C(y));v.position.set(0,1.42,0.135),v.rotation.x=-0.12,V.add(v);let p=H(V,0.75,0.05,0.35,W(1777442),0,1,0.3);p.rotation.x=0.25,U(V,0.025,0.025,0.1,D,-0.15,1.04,0.3,8);for(let u=0;u<3;u++)U(V,0.035,0.035,0.03,W([12597547,14852684,3900150][u],{emissive:[12597547,14852684,3900150][u],emissiveIntensity:0.4}),0.05+u*0.1,1.05,0.3,12);let b=O(480,100,(u,I,n)=>{u.fillStyle="#e2a24c",u.fillRect(0,0,I,n),u.fillStyle="#24170c",u.font=`400 52px ${k}`,u.textAlign="center",u.textBaseline="middle",u.fillText("Arcade",I/2,n/2+3)}),h=new M0(new M1(0.7,0.18),C(b));h.position.set(0,1.97,0.252),V.add(h)},record(V){H(V,1.2,0.7,0.45,F,0,0,0),H(V,0.5,0.1,0.38,A,0,0.7,0),U(V,0.15,0.15,0.012,W(1118481,{roughness:0.3}),-0.04,0.8,0,32),H(V,0.02,0.02,0.2,W(12106944,{metalness:0.8}),0.17,0.82,0.02);for(let w=0;w<8;w++)H(V,0.02,0.32,0.32,W([3099243,14852684,7023397,15262422][w%4]),-0.5+w*0.035,0.32,0)},plant(V){U(V,0.22,0.17,0.4,W(10902074,{roughness:0.9}),0,0,0,14);let w=W(4156218,{roughness:0.8}),y=W(5603141,{roughness:0.8});for(let v=0;v<9;v++){let p=v/9*Math.PI*2,b=0.18+X()*0.12,h=new M0(new G1(0.2+X()*0.1,10,8),v%2?w:y);h.scale.set(1,0.6,1.4),h.position.set(Math.cos(p)*b,0.75+X()*0.6,Math.sin(p)*b),h.rotation.y=p,h.castShadow=!0,V.add(h)}},rack(V){H(V,0.65,2,0.8,W(1776928,{roughness:0.5,metalness:0.3}),0,0,0);for(let w=0;w<9;w++){H(V,0.56,0.16,0.02,W(2764081),0,0.15+w*0.2,0.41);for(let y=0;y<3;y++)H(V,0.025,0.025,0.01,W([3854442,8368383,16756768][(w+y)%3],{emissive:[3854442,8368383,16756768][(w+y)%3],emissiveIntensity:1.2}),-0.2+y*0.05,0.22+w*0.2,0.425)}},magnolia(V){let w=W(8025452,{roughness:0.9}),y=[],v=(n,o,d,M)=>{let R=new f().subVectors(o,n),j=R.length(),g=new M0(new R1(M,d,j,7),w);g.position.copy(n).addScaledVector(R,0.5),g.quaternion.setFromUnitVectors(new f(0,1,0),R.normalize()),g.castShadow=!0,V.add(g)};for(let n=0;n<4;n++){let o=n/4*Math.PI*2+0.4,d=new f(Math.cos(o)*0.35,1.3+X()*0.3,Math.sin(o)*0.35);v(new f(Math.cos(o)*0.05,0,Math.sin(o)*0.05),d,0.09,0.06);for(let M=0;M<4;M++){let R=o+(M-1.5)*0.45,j=1+X()*0.6,g=new f(Math.cos(R)*j,2.3+X()*1.1,Math.sin(R)*j);v(d,g,0.05,0.015),y.push(g)}}let p=new C5([[0,0],[0.035,0.008],[0.065,0.05],[0.08,0.11],[0.075,0.15]].map(([n,o])=>new R0(n,o)),8),b=new c1(p,new e0({color:16777215,roughness:0.6,side:S1,emissive:3809328,emissiveIntensity:0.3}),320),h=new E1,u=[16313586,16113898,15848417,15384788,14458301,13598376].map((n)=>new n0(n));for(let n=0;n<b.count;n++){let o=y[n%y.length],d=0.55+X()*0.25;h.position.set(o.x*(0.55+X()*0.5)+(X()-0.5)*d,o.y-X()*0.9,o.z*(0.55+X()*0.5)+(X()-0.5)*d),h.rotation.set((X()-0.5)*0.7,X()*6.3,(X()-0.5)*0.7),h.scale.setScalar(0.6+X()*0.35),h.updateMatrix(),b.setMatrixAt(n,h.matrix),b.setColorAt(n,u[Math.floor(X()*u.length)])}b.castShadow=!0,V.add(b);let I=new c1(new _8(0.035,6),W(15782623,{roughness:0.9,side:S1}),90);for(let n=0;n<I.count;n++){let o=X()*6.3,d=Math.sqrt(X())*0.95;h.position.set(Math.cos(o)*d,0.012,Math.sin(o)*d),h.rotation.set(-Math.PI/2,0,X()*6.3),h.scale.set(1,1.6,1),h.updateMatrix(),I.setMatrixAt(n,h.matrix)}V.add(I)},bamboo(V){let w=W(13806917,{roughness:0.45}),y=W(7309882,{roughness:0.6}),v=[];for(let I=0;I<15;I++){let n=X()*6.3,o=Math.sqrt(X())*0.45,d=3.2+X()*1.4,M=0.08+X()*0.1,R=new F1;R.position.set(Math.cos(n)*o,0,Math.sin(n)*o),R.rotation.set(Math.sin(n)*M,0,-Math.cos(n)*M),V.add(R);let j=0.025+X()*0.02;U(R,j*0.7,j,d,w,0,0,0,8);for(let g=0.35;g<d-0.2;g+=0.32+X()*0.1)U(R,j*1.15,j*1.15,0.025,y,0,g,0,8);R.updateMatrix(),v.push({c:R,h:d})}let p=new M1(0.035,0.24);p.translate(0,0.12,0);let b=new c1(p,W(6261301,{roughness:0.7,side:S1}),900),h=new E1,u=new f;for(let I=0;I<b.count;I++){let{c:n,h:o}=v[I%v.length];u.set((X()-0.5)*0.5,o*(0.45+X()*0.55),(X()-0.5)*0.5).applyMatrix4(n.matrix),h.position.copy(u),h.rotation.set(0.9+X()*0.9,X()*6.3,(X()-0.5)*0.6),h.updateMatrix(),b.setMatrixAt(I,h.matrix)}b.castShadow=!0,V.add(b)},anemones(V,w){let y=w.w??4.4;H(V,y,0.06,0.75,W(3877406,{roughness:1}),0,0,0);let v=W(3103274,{roughness:0.8});for(let n=-y/2+0.2;n<y/2;n+=0.32){let o=new M0(new G1(0.22,8,6),v);o.scale.set(1,0.55,0.9),o.position.set(n+(X()-0.5)*0.1,0.18,(X()-0.5)*0.25),o.castShadow=!0,V.add(o)}let p=Math.round(y*16),b=new E1,h=new c1(new R1(0.006,0.008,1,4).translate(0,0.5,0),W(5077562),p),u=new c1(new R1(0.05,0.035,0.018,7),W(16513008,{roughness:0.7,emissive:3157032,emissiveIntensity:0.4}),p),I=new c1(new G1(0.018,6,4),W(15253568,{roughness:0.6}),p);for(let n=0;n<p;n++){let o=(X()-0.5)*(y-0.2),d=(X()-0.5)*0.55,M=0.75+X()*0.35,R=(X()-0.5)*0.3;b.position.set(o,0.05,d),b.rotation.set(R,0,(X()-0.5)*0.3),b.scale.set(1,M,1),b.updateMatrix(),h.setMatrixAt(n,b.matrix),b.position.set(o+Math.sin(b.rotation.z)*-M,0.05+M,d+Math.sin(R)*M),b.rotation.set(R*0.5,0,0),b.scale.setScalar(1),b.updateMatrix(),u.setMatrixAt(n,b.matrix),b.position.y+=0.012,b.updateMatrix(),I.setMatrixAt(n,b.matrix)}V.add(h,u,I)},vegbed(V){let v=W(4864556,{roughness:0.95});H(V,1.2,0.36,0.12,v,0,0,-1.14),H(V,1.2,0.36,0.12,v,0,0,1.14),H(V,0.12,0.36,2.4,v,-0.54,0,0),H(V,0.12,0.36,2.4,v,0.54,0,0),H(V,0.96,0.3,2.16,W(3877406,{roughness:1}),0,0,0);let p=W(5208626,{roughness:0.8}),b=W(6261818,{roughness:0.8}),h=W(16051956),u=W(15253568);for(let I of[-0.25,0.25])for(let n=-0.85;n<=0.86;n+=0.567){H(V,0.34,0.06,0.4,W(4863012,{roughness:1}),I,0.3,n);for(let o=0;o<7;o++){let d=new M0(new G1(0.1+X()*0.05,7,5),o%2?p:b);d.scale.set(1,0.7,1),d.position.set(I+(X()-0.5)*0.24,0.42+X()*0.18,n+(X()-0.5)*0.24),d.castShadow=!0,V.add(d)}if(X()>0.35)for(let o=0;o<3;o++){let d=I+(X()-0.5)*0.16,M=0.64+X()*0.08,R=n+(X()-0.5)*0.16;U(V,0.025,0.02,0.01,h,d,M,R,5),U(V,0.008,0.008,0.02,u,d,M+0.005,R,4)}}},pool(V){let w=new M0(new R1(0.95,1,0.32,8),B);w.position.y=0.16,w.rotation.y=Math.PI/8,w.castShadow=w.receiveShadow=!0,V.add(w);let y=new M0(new R1(0.82,0.82,0.02,8),W(4157048,{roughness:0.08,metalness:0.35,emissive:860712,emissiveIntensity:0.6}));y.position.y=0.32,y.rotation.y=Math.PI/8,V.add(y),U(V,0.12,0.16,0.35,B,0,0.3,0,8),U(V,0.22,0.1,0.08,B,0,0.65,0,8);let v=new M0(new R1(0.008,0.03,0.42,6),new e0({color:14676725,transparent:!0,opacity:0.55,roughness:0.1}));v.position.y=0.94,V.add(v);for(let p=0;p<3;p++){let b=new M0(new _8(0.09,7),W(4160058,{side:S1}));b.rotation.x=-Math.PI/2,b.position.set(Math.cos(p*2.1)*0.5,0.335,Math.sin(p*2.1)*0.5),V.add(b)}},bench(V,w){for(let y of[-1,1])H(V,0.06,0.45,0.5,D,y*0.75,0,0),H(V,0.06,0.45,0.06,D,y*0.75,0.45,-0.22),H(V,0.06,0.06,0.45,D,y*0.75,0.65,0);for(let y=0;y<4;y++)H(V,1.6,0.03,0.09,F,0,0.45,-0.18+y*0.12);for(let y=0;y<3;y++)H(V,1.6,0.09,0.03,F,0,0.55+y*0.13,-0.25);if(w?.paper){let y=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),v=O(512,360,(h,u,I)=>{h.fillStyle="#f4ecd6",h.fillRect(0,0,u,I),h.fillStyle="#d4121e",h.fillRect(0,0,u,74),h.fillStyle="#fff",h.font="italic 700 48px Georgia, serif",h.textAlign="center",h.fillText(w.paper,u/2,54),h.fillStyle="#5f5643",h.font=`500 15px ${S}`,h.fillText(y.toUpperCase(),u/2,98),h.fillRect(20,108,u-40,2),h.fillStyle="#22201b",h.font="700 30px Georgia, serif",h.textAlign="left",h.fillText("Today in the garden",20,146),h.fillStyle="#8a8270";for(let n=0;n<3;n++)for(let o=0;o<9;o++)h.fillRect(20+n*160,166+o*20,120+(o%4===3?-50:X()*20),8)}),p=new F1;p.position.set(w.paperAt??0.2,0.485,0),p.rotation.y=0.18+Math.PI,V.add(p),H(p,0.62,0.012,0.43,W(15327432,{roughness:0.95}),0,0,0);let b=new M0(new M1(0.62,0.43),new e0({map:v,roughness:0.9,emissive:16777215,emissiveMap:v,emissiveIntensity:0.15}));b.rotation.x=-Math.PI/2,b.position.y=0.0135,p.add(b)}},potting(V){H(V,1.4,0.05,0.6,F,0,0.82,0);for(let b of[-1,1])for(let h of[-1,1])H(V,0.06,0.82,0.06,A,b*0.64,0,h*0.26);H(V,1.4,0.04,0.5,F,0,0.18,0),H(V,1.4,0.5,0.03,A,0,0.87,-0.29),H(V,1.4,0.03,0.22,F,0,1.18,-0.18);let w=W(11886650,{roughness:0.9}),y=W(7313982);for(let b=0;b<5;b++){let h=-0.55+b*0.17;U(V,0.06,0.045,0.1,w,h,0.87,0.12,10);let u=new M0(new G1(0.045,6,4),y);u.position.set(h,1,0.12),u.scale.y=0.7,V.add(u)}for(let b=0;b<4;b++)U(V,0.07,0.05,0.12,w,-0.5+b*0.2,1.21,-0.18,10);for(let b=0;b<3;b++)U(V,0.1,0.075,0.16,w,-0.4+b*0.25,0.22,0.05,10);let v=W(4156234,{roughness:0.5,metalness:0.3});U(V,0.09,0.09,0.2,v,0.45,0.87,0.05,14);let p=U(V,0.012,0.02,0.3,v,0.6,0.92,0.05,6);p.rotation.z=-0.9},livescreen(V,w){V.userData.live=!0;let y=wK(w),{w:v,y0:p}=y,b=y.h,h=yK(y),u=new F1;V.add(u),V.userData.hitFrom=u;let I=W(1382170,{roughness:0.4,metalness:0.3});H(u,v+0.16,b+0.16,0.08,I,0,p-0.08,0.04);for(let h0 of[-1,1])H(u,0.05,0.2,0.05,D,h0*(v/2-0.4),p+b+0.08,0.02);let n=(h0)=>(m0,j1,T1)=>{let j7=m0.createLinearGradient(0,0,0,T1);j7.addColorStop(0,"#d8b45a"),j7.addColorStop(1,"#9a7428"),m0.fillStyle=j7,m0.fillRect(0,0,j1,T1),m0.strokeStyle="#5a4218",m0.lineWidth=5,m0.strokeRect(5,5,j1-10,T1-10),m0.fillStyle="#2a1e0c",m0.textAlign="center",m0.textBaseline="middle",m0.font=`500 34px ${S}`,m0.fillText(`PLUMBLINE  ·  ${(h0||"asleep").toUpperCase()}`,j1/2,T1/2+2)},o="",d=O(1024,80,n("")),M=new M0(new M1(2.4,0.19),new e0({map:d,roughness:0.35,metalness:0.6}));M.position.set(0,p-0.26,0.03),u.add(M);let R=new A8;R.background=O(4,256,(h0,m0,j1)=>{let T1=h0.createLinearGradient(0,0,0,j1);T1.addColorStop(0,"#04081c"),T1.addColorStop(0.55,"#0b1a44"),T1.addColorStop(1,"#1a1040"),h0.fillStyle=T1,h0.fillRect(0,0,m0,j1)}),R.fog=new D5(660528,0.035),R.add(new j8(12571903,1708080,1.1));let j=new w8(16773336,1.6);j.position.set(4,6,8),R.add(j);let g=new C1,a=new Float32Array(4500);for(let h0=0;h0<1500;h0++)a.set([(X()-0.5)*60,(X()-0.5)*60,-X()*50+6],h0*3);g.setAttribute("position",new d1(a,3));let H0=new u9(g,new L5({color:13623551,size:0.06,sizeAttenuation:!0,fog:!1}));R.add(H0);let E0=new F1;R.add(E0);let $0=new u1(42,v/b,0.05,200);$0.position.set(0,0,8);let Z0=new $7(1024,Math.round(1024*b/v),{colorSpace:K6}),B0=new M0(new M1(v,b),new P1({map:Z0.texture,toneMapped:!1}));B0.position.set(0,p+b/2,0.085),V.add(B0);let f0=()=>h.picture.map(([h0,m0])=>V.localToWorld(new f(h0,m0,JQ))),T0=()=>h.whole.map(([h0,m0])=>V.localToWorld(new f(h0,m0,JQ))),l0=Object.fromEntries(Object.entries({new:6274938,modified:14852684,none:8227488}).map(([h0,m0])=>[h0,new e0({color:m0,roughness:0.75,emissive:m0,emissiveIntensity:h0==="none"?0.05:0.35})])),c0=new P1({color:16761962,wireframe:!0,transparent:!0,opacity:0.6}),U1=new P1({color:16730682,transparent:!0,opacity:0.25,depthWrite:!1}),c=new G1(1,20,14),I0=[],G0=[],k0="";function v0(h0){let m0=h0?`${h0.subject}|${h0.version}|${h0.nodes.length}`:"none";if(m0===k0)return;if(k0=m0,E0.clear(),I0=[],G0=[],!h0?.nodes?.length)return;let j1=[...h0.nodes].sort((s1,i7)=>s1.id.localeCompare(i7.id)),T1=new Map,j7=2.6/Math.sqrt(j1.length+1);j1.forEach((s1,i7)=>{let y7=j7*Math.sqrt(i7+0.5)*1.6,f7=i7*2.39996,q7=new f(Math.cos(f7)*y7*1.8,Math.sin(f7)*y7*0.62,(i7*7919%13/13-0.5)*1.6),C6=Math.min(0.55,0.1+0.07*Math.sqrt((s1.lines??0)/40)),o6=new M0(c,l0[s1.changed==="new"?"new":s1.changed?"modified":"none"]);if(o6.position.copy(q7),o6.scale.setScalar(C6),E0.add(o6),T1.set(s1.id,q7),s1.live){let F7=new M0(c,c0);F7.position.copy(q7),F7.scale.setScalar(C6*1.35),E0.add(F7),I0.push(F7)}if(s1.failing?.length){let F7=new M0(c,U1);F7.position.copy(q7),F7.scale.setScalar(C6*1.8),E0.add(F7),G0.push(F7)}});let w7=[];for(let[s1,i7]of h0.links??[]){let y7=T1.get(s1),f7=T1.get(i7);if(y7&&f7)w7.push(y7.x,y7.y,y7.z,f7.x,f7.y,f7.z)}if(w7.length){let s1=new C1;s1.setAttribute("position",new a0(w7,3)),E0.add(new l9(s1,new V5({color:5933784,transparent:!0,opacity:0.35})))}}function V0(h0){if(h0===o)return;o=h0;let m0=d.userData.canvas;n(h0)(m0.getContext("2d"),m0.width,m0.height),d.needsUpdate=!0}let A0=0;function t0(h0,m0,j1){E0.rotation.z=j1/1000*0.03,H0.rotation.z=j1/1000*0.006;for(let w7 of I0)w7.material.opacity=0.35+0.3*Math.sin(j1/300);for(let w7 of G0)w7.material.opacity=0.18+0.12*Math.sin(j1/420);let T1=new f;m0.getWorldDirection(T1);let j7=T1.applyQuaternion(V.getWorldQuaternion(new Y7).invert());$0.position.set(-j7.x*2.5*(1-A0),-j7.y*1.5*(1-A0),8-6.5*A0*A0),$0.lookAt(0,0,-2),h0.setRenderTarget(Z0),h0.render(R,$0),h0.setRenderTarget(null)}L0.push({id:w.id,group:V,door:B0,quad:f0,whole:T0,update:v0,setName:V0,render:t0,set surge(h0){A0=Math.max(0,Math.min(1,h0))},get surge(){return A0}})},lavender(V,w){let y=w.w??4,v=w.gap??0.85,p=Math.round(y*2.6),b=new E1,h=new c1(new G1(0.22,8,6),W(8228718,{roughness:0.9}),p*2),u=new c1(new R1(0.012,0.018,0.16,5).translate(0,0.08,0),W(8084134,{roughness:0.8,emissive:1839144,emissiveIntensity:0.5}),p*2*22),I=0,n=0;for(let o of[-1,1])for(let d=0;d<p;d++){let M=o*v,R=-y/2+(d+0.5)*y/p;b.position.set(M,0.12,R),b.rotation.set(0,0,0),b.scale.set(1.1,0.75,1),b.updateMatrix(),h.setMatrixAt(I++,b.matrix);for(let j=0;j<22;j++){let g=X()*6.3,a=Math.sqrt(X())*0.2;b.position.set(M+Math.cos(g)*a,0.22+X()*0.12,R+Math.sin(g)*a),b.rotation.set((X()-0.5)*0.5,0,(X()-0.5)*0.5),b.scale.setScalar(0.8+X()*0.5),b.updateMatrix(),u.setMatrixAt(n++,b.matrix)}}h.castShadow=!0,V.add(h,u)},rosearch(V){for(let n of[-0.3,0.3]){for(let d of[-1,1])U(V,0.02,0.02,1.85,D,d*0.85,0,n,6);let o=new M0(new M7(0.85,0.02,5,20,Math.PI),D);o.position.set(0,1.85,n),V.add(o)}for(let n=0;n<=8;n++){let o=n/8*Math.PI,d=H(V,0.02,0.02,0.6,D,Math.cos(o)*0.85,1.85+Math.sin(o)*0.85-0.01,0);d.castShadow=!1}let b=new E1,h=(n)=>n<0.3?[-0.85,n/0.3*1.85]:n>0.7?[0.85,(1-n)/0.3*1.85]:[-Math.cos((n-0.3)/0.4*Math.PI)*0.85,1.85+Math.sin((n-0.3)/0.4*Math.PI)*0.85],u=new c1(new G1(0.09,6,4),W(3366700,{roughness:0.85}),260),I=new c1(new G1(0.045,7,5),W(15035022,{roughness:0.6,emissive:3805216,emissiveIntensity:0.4}),110);for(let n=0;n<u.count;n++){let[o,d]=h(X());b.position.set(o+(X()-0.5)*0.18,d+(X()-0.5)*0.15,(X()-0.5)*0.75),b.scale.set(1,0.7,1),b.updateMatrix(),u.setMatrixAt(n,b.matrix)}for(let n=0;n<I.count;n++){let[o,d]=h(0.15+X()*0.7);b.position.set(o+(X()-0.5)*0.22,d+(X()-0.5)*0.15,(X()-0.5)*0.8),b.scale.setScalar(0.8+X()*0.5),b.updateMatrix(),I.setMatrixAt(n,b.matrix)}u.castShadow=!0,V.add(u,I)},glasshouse(V){let h=W(15658212,{roughness:0.5}),u=new e0({color:14281967,transparent:!0,opacity:0.22,roughness:0.05,metalness:0.1,depthWrite:!1,side:S1});for(let d of[-1,1])H(V,0.2,0.5,3,E,d*0.9500000000000001,0,0);H(V,2.1,0.5,0.2,E,0,0,-1.4),H(V,2.1,0.5,0.2,E,0,0,1.4);for(let d of[-1,1]){for(let a=-1.5;a<=1.51;a+=0.75)H(V,0.04,1.45,0.04,h,d*0.9500000000000001,0.5,a);H(V,0.05,0.05,3,h,d*0.9500000000000001,1.95,0);let M=new M0(new M1(3,1.45),u);M.rotation.y=Math.PI/2,M.position.set(d*0.9500000000000001,1.225,0),V.add(M);let R=Math.hypot(0.9500000000000001,0.7),j=Math.atan2(0.7,0.9500000000000001),g=new M0(new M1(R,3),u);g.rotateZ(-d*j),g.rotateX(-Math.PI/2),g.position.set(d*0.9500000000000001/2,2.3,0),V.add(g);for(let a=-1.5;a<=1.51;a+=0.75){let H0=H(V,R,0.04,0.04,h,d*0.9500000000000001/2,2.28,a);H0.rotation.z=-d*j}}H(V,0.06,0.06,3.1,h,0,2.65,0);for(let d of[-1.4,1.4]){let M=new M0(new M1(1.9000000000000001,1.45),u);M.position.set(0,1.225,d),V.add(M);let R=new d7;R.moveTo(-0.9500000000000001,0),R.lineTo(0.9500000000000001,0),R.lineTo(0,0.7),R.lineTo(-0.9500000000000001,0);let j=new M0(new S8(R),u);j.position.set(0,1.95,d),V.add(j)}H(V,0.5,0.05,2.5,F,-0.6000000000000001,0.75,0);let I=W(11886650,{roughness:0.9}),n=W(4157488,{roughness:0.8}),o=W(13777442,{roughness:0.4});for(let d=0;d<4;d++){let M=-0.9+d*0.6;U(V,0.1,0.08,0.16,I,-0.6000000000000001,0.8,M,10),U(V,0.008,0.008,0.9,F,-0.6000000000000001,0.95,M,4);for(let j=0;j<4;j++){let g=new M0(new G1(0.1,6,5),n);g.position.set(-0.6000000000000001+(X()-0.5)*0.12,1.05+j*0.18,M+(X()-0.5)*0.12),g.scale.y=0.8,V.add(g)}for(let j=0;j<5;j++){let g=new M0(new G1(0.035,7,5),o);g.position.set(-0.6000000000000001+(X()-0.5)*0.18,1+X()*0.6,M+0.08+(X()-0.5)*0.12),V.add(g)}}H(V,0.6,0.05,0.1,W(9079426,{roughness:0.6}),0.35,0,0)},appletree(V){let w=W(5916214,{roughness:0.95}),y=U(V,0.11,0.16,1.5,w,0,0,0,8);y.rotation.z=0.06;for(let I=0;I<4;I++){let n=I*1.6;U(V,0.05,0.08,0.9,w,Math.cos(n)*0.15,1.3,Math.sin(n)*0.15,6).rotation.set(Math.sin(n)*0.6,0,-Math.cos(n)*0.6)}let v=[W(4024878,{roughness:0.85}),W(4880949,{roughness:0.85}),W(3299878,{roughness:0.85})],p=[];for(let I=0;I<9;I++){let n=X()*6.3,o=0.3+X()*0.55,d=new f(Math.cos(n)*o,2.1+X()*0.7,Math.sin(n)*o),M=new M0(new G1(0.45+X()*0.2,9,7),v[I%3]);M.position.copy(d),M.castShadow=!0,V.add(M),p.push(d)}let b=new E1,h=new c1(new G1(0.045,8,6),W(16777215,{roughness:0.5}),70),u=[13120030,11872794,14178090,10465338].map((I)=>new n0(I));for(let I=0;I<h.count;I++){let n=I>=62,o=p[I%p.length],d=new f(X()-0.5,X()-0.6,X()-0.5).normalize();if(n){let M=X()*6.3,R=0.4+X()*0.8;b.position.set(Math.cos(M)*R,0.045,Math.sin(M)*R)}else b.position.copy(o).addScaledVector(d,0.5);b.updateMatrix(),h.setMatrixAt(I,b.matrix),h.setColorAt(I,u[Math.floor(X()*u.length)])}V.add(h)},sundial(V){U(V,0.38,0.42,0.1,B,0,0,0,8),U(V,0.12,0.17,0.8,B,0,0.1,0,8),U(V,0.18,0.12,0.12,B,0,0.9,0,8),U(V,0.3,0.3,0.05,B,0,1.02,0,16);let w=W(9071154,{roughness:0.4,metalness:0.7});U(V,0.27,0.27,0.008,w,0,1.07,0,24);let y=new d7;y.moveTo(0,0),y.lineTo(0.24,0),y.lineTo(0,0.17),y.lineTo(0,0);let v=new M0(new g6(y,{depth:0.012,bevelEnabled:!1}),w);v.rotation.y=Math.PI/2,v.position.set(-0.006,1.078,0.12),v.castShadow=!0,V.add(v);for(let p=0;p<12;p++){let b=p/12*Math.PI*2;H(V,0.012,0.004,0.04,W(3811860),Math.cos(b)*0.22,1.078,Math.sin(b)*0.22).rotation.y=-b}},meadow(V,w){let y=w.w??1.6,v=w.d??2,p=new E1,b=new M0(new M1(y,v),W(6126138,{roughness:1}));b.rotation.x=-Math.PI/2,b.position.y=0.006,V.add(b);let h=new c1(new M1(0.02,0.4).translate(0,0.2,0),W(8034885,{roughness:0.9,side:S1}),700);for(let I=0;I<h.count;I++)p.position.set((X()-0.5)*y,0,(X()-0.5)*v),p.rotation.set((X()-0.5)*0.5,X()*6.3,(X()-0.5)*0.5),p.scale.set(1,0.6+X()*0.8,1),p.updateMatrix(),h.setMatrixAt(I,p.matrix);let u=[[14165532,0.05],[3829464,0.035],[16316142,0.04]];for(let[I,n]of u){let o=new c1(new R1(n,n*0.6,0.02,7),W(I,{roughness:0.7,emissive:I,emissiveIntensity:0.12}),60);for(let d=0;d<o.count;d++)p.position.set((X()-0.5)*(y-0.1),0.35+X()*0.3,(X()-0.5)*(v-0.1)),p.rotation.set((X()-0.5)*0.4,0,(X()-0.5)*0.4),p.scale.setScalar(1),p.updateMatrix(),o.setMatrixAt(d,p.matrix);V.add(o)}V.add(h)},beehive(V,w){let y=W(15921126,{roughness:0.6});for(let d of[-1,1])for(let M of[-1,1])H(V,0.05,0.3,0.05,y,d*0.22,0,M*0.22);H(V,0.6,0.05,0.6,y,0,0.3,0),H(V,0.5,0.05,0.08,y,0,0.32,0.33);for(let d=0;d<3;d++)H(V,0.58-d*0.02,0.2,0.58-d*0.02,y,0,0.35+d*0.21,0);let v=new M0(new T7(0.46,0.22,4),y);v.rotation.y=Math.PI/4,v.position.y=1.1,v.castShadow=!0,V.add(v),H(V,0.14,0.015,0.02,W(2236962),0,0.37,0.3);let p=new F1;p.userData.live=!0,V.add(p);let b=new G1(0.045,8,6),h=W(15249440,{emissive:16760864,emissiveIntensity:0.8,roughness:0.5}),u=w.ry??0,I=new f(0,0.42,0.42),n=([d,M])=>new f(d-(w.x??0),0,M-(w.z??0)).applyAxisAngle(new f(0,1,0),-u),o=(w.visits??[]).map(n);for(let d=0;d<10;d++){let M=new M0(b,h);p.add(M),M.scale.set(1,1,1.7);let R=o.length&&d>=3?o[d%o.length].clone().add(new f(0,0.45,0)):null;J0.push({mesh:M,home:I,target:R,period:16+X()*10,phase:X(),seed:X()*100,last:new f})}},daisies(V,w){let y=w.n??160,v=new E1,p=new c1(new R1(0.022,0.022,0.006,8),W(16513780,{roughness:0.8,emissive:2500134,emissiveIntensity:0.4}),y),b=new c1(new R1(0.008,0.008,0.01,6),W(15777840),y),h=w.patches??[[-1,-1,1,1]];for(let u=0;u<y;u++){let[I,n,o,d]=h[u%h.length];v.position.set(I+X()*(o-I),0.03,n+X()*(d-n)),v.rotation.set(0,0,0),v.updateMatrix(),p.setMatrixAt(u,v.matrix),v.position.y+=0.005,v.updateMatrix(),b.setMatrixAt(u,v.matrix)}V.add(p,b)}},X0=[],J0=[],L0=[],W0=(V)=>V*V*(3-2*V);function r(V,w,y){let v=w*2.3+V.seed,p=(h,u)=>y.add(new f(Math.sin(v)*h+Math.sin(v*2.7)*h*0.4,Math.sin(v*1.9)*u,Math.cos(v*1.3)*h));if(!V.target)return y.copy(V.home),p(0.25,0.12);let b=(w/V.period+V.phase)%1;if(b<0.15)y.lerpVectors(V.home,V.target,W0(b/0.15)).setY(y.y+Math.sin(b/0.15*Math.PI)*0.6);else if(b<0.6)y.copy(V.target);else if(b<0.75)y.lerpVectors(V.target,V.home,W0((b-0.6)/0.15)).setY(y.y+Math.sin((b-0.6)/0.15*Math.PI)*0.6);else y.copy(V.home);return b>=0.15&&b<0.6?p(0.35,0.15):p(0.1,0.06)}let N0=N(256,256,(V,w,y)=>{V.fillStyle="#4c6a33",V.fillRect(0,0,w,y);for(let v=0;v<5000;v++)V.fillStyle=`hsl(${82+X()*28}, ${32+X()*22}%, ${20+X()*20}%)`,V.fillRect(X()*w,X()*y,1.5,3+X()*5)}),P0=N(256,256,(V,w,y)=>{V.fillStyle="#8f8574",V.fillRect(0,0,w,y);for(let v=0;v<4;v++)for(let p=-1;p<3;p++)V.fillStyle=`hsl(38, ${10+X()*8}%, ${55+X()*12}%)`,V.fillRect(p*96+v%2*48+3,v*64+3,90,58)});function y0(V,w){let y=eJ(w),{x1:v,z1:p}=y,b=v-N1,h=p-V1,u=w.path??N1+b/2,I=w.cross??V1+h*0.6;H(V,b+Q1+0.27,0.3,h+0.5,2499360,(N1+v-Q1)/2,-0.55,(V1+p)/2),H(V,b+Q1+0.27,0.25,h+0.02,3353895,(N1+v-Q1)/2,-0.25,(V1+p)/2);let n=new M0(new M1(b,h),_(N0,b,h,2));n.rotation.x=-Math.PI/2,n.position.set((N1+v)/2,0.001,(V1+p)/2),n.receiveShadow=!0,V.add(n);let o=_(P0,1.2,h,1.5);H(V,1.2,0.03,h,o,u,0,(V1+p)/2),H(V,b,0.03,1.2,_(P0,b,1.2,1.5),(N1+v)/2,0.002,I);let d=new F1;d.rotation.y=Math.PI/2,d.position.set(N1-Q1,0,p),V.add(d),x(d,h,1.7,[],E),H(V,Q1+0.12,0.1,h,B,N1-Q1/2,1.7,(V1+p)/2);let M=new F1;M.rotation.y=Math.PI,M.position.set(v,0,p+Q1),V.add(M),x(M,b+Q1,0.9,[],E),H(V,b+Q1,0.1,Q1+0.12,B,(N1+v-Q1)/2,0.9,p+Q1/2);let R=[W(3103274,{roughness:0.85}),W(4025136,{roughness:0.85}),W(2377759,{roughness:0.85})];for(let H0=0;H0<70;H0++){let E0=p-Math.pow(X(),1.6)*h,$0=0.1+X()*1.75,Z0=new M0(new G1(0.12+X()*0.14,7,5),R[H0%3]);Z0.scale.set(0.35,1,1.2),Z0.position.set(N1+0.02,$0,E0),V.add(Z0)}let j=W(3035688,{roughness:0.9});for(let[H0,E0]of[[V1+0.1,I-0.8],[I+0.8,p-0.1]]){H(V,0.45,0.62,E0-H0,j,v-0.25,0,(H0+E0)/2);for(let $0=H0+0.15;$0<E0;$0+=0.3){let Z0=new M0(new G1(0.17,7,5),j);Z0.scale.set(1.3,0.5,1),Z0.position.set(v-0.25+(X()-0.5)*0.05,0.62,$0),V.add(Z0)}}H(V,0.14,0.26,0.14,D,N1+0.1,1.95,V1+1.2);let g=new M0(new K7(0.09,0.16,0.09),W(16773328,{emissive:16763274,emissiveIntensity:1.5}));g.position.set(N1+0.1,2.08,V1+1.2),V.add(g);let a=new k7(16763274,4,7,1.5);return a.position.set(N1+0.5,2.1,V1+1.4),V.add(a),y}let Z1=Object.fromEntries(Q.map((V)=>[V.id,V.storey])),d0=Math.max(...Q.map((V)=>V.storey)),K0={};for(let V of $){let w=Z1[V.floor],y=V.wide??1,v=tJ(y),p=v-N1,b=new F1;b.userData.home=new f(..._K(V,w)),b.position.copy(b.userData.home),J.add(b);let h,u=[];if(V.outdoor)h=y0(b,V);else{let n=!!V.vaulted,o=n?L:E,d=w===d0?e1+0.9:e1;H(b,p+0.25+0.02,0.3,S7-V1+Q1+0.5,2499360,(N1+v-Q1)/2,-0.55,(V1+S7-Q1)/2),H(b,p+0.25+0.02,0.25,S7-V1+Q1,3353895,(N1+v-Q1)/2,-0.25,(V1+S7-Q1)/2);let M=new M0(new M1(p,S7-V1),n?_(z,p,6,4):_(T,p,6,2));M.rotation.x=-Math.PI/2,M.position.set((N1+v)/2,0.001,0),M.receiveShadow=!0,b.add(M);let R=new F1;if(R.position.set(N1-Q1,0,V1-Q1),b.add(R),x(R,p+Q1,d,(V.windows?.back??[]).map((g)=>g+Q1),o),V.bay===0){let g=new F1;g.rotation.y=Math.PI/2,g.position.set(N1-Q1,0,S7),b.add(g),x(g,S7-V1,d,V.windows?.left??[],o,V.doors?.left??[])}if(w===d0){if(H(b,p+Q1+0.1,0.12,Q1+0.14,B,(N1+v-Q1)/2,d,V1-Q1/2),V.bay===0)H(b,Q1+0.14,0.12,S7-V1+Q1,B,N1-Q1/2,d,(V1+S7-Q1)/2)}else H(b,p+Q1,0.14,0.06,B,(N1+v-Q1)/2,e1-0.14,V1+0.03);if(n){let a=Math.round(p/2.7),H0=W(Kq,{roughness:0.95}),E0=W(0,{emissive:Zq,emissiveIntensity:1}),$0=(Z0,B0)=>{for(let[f0,T0,C0]of[[Z0,0.12,H0],[Z0+0.12,0.02,E0],[Z0-0.12,0.02,E0]]){let l0=new M0(new M7(f0,T0,6,20,Math.PI),C0);B0(l0),b.add(l0)}};for(let Z0=0;Z0<=a;Z0++){let B0=N1+Z0*p/a;H(b,0.36,e1,0.16,H0,B0,0,V1+0.08);for(let f0 of[-0.18,0.18])H(b,0.035,e1,0.035,E0,B0+f0,0,V1+0.16)}for(let Z0=0;Z0<a;Z0++){let B0=p/a/2-0.18;$0(B0,(f0)=>f0.position.set(N1+(Z0+0.5)*p/a,e1-0.15-B0,V1+0.1))}if(V.bay===0)for(let Z0=0;Z0<3;Z0++){if((V.doors?.left??[]).some((f0)=>Math.abs(S7-f0.at-(V1+1+Z0*2))<1.2))continue;let B0=0.9;$0(B0,(f0)=>{f0.rotation.y=Math.PI/2,f0.position.set(N1+0.1,e1-0.15-B0,V1+1+Z0*2)})}}let j=n?0:Math.max(2,Math.round(p/4));for(let g=1;g<=j;g++){let a=N1+g*p/(j+1);H(b,0.3,0.1,0.3,D,a,0,z6),U(b,0.08,0.1,e1-0.57,D,a,0.1,z6,12),H(b,0.32,0.15,0.32,D,a,e1-0.47,z6)}if(!n)H(b,p,0.32,0.26,A,(N1+v)/2,e1-0.32,z6);for(let g=0;g<(y>1?4:2);g++){let a=N1+(g+0.5)*p/(y>1?4:2)+0.4;U(b,0.006,0.006,n?1.02:0.7,D,a,e1-1.02,z6,6);let H0=new M0(new T7(0.3,0.22,20,1,!0),W(3099194,{roughness:0.4,metalness:0.3,side:S1}));H0.position.set(a,e1-1.1,z6),b.add(H0);let E0=new M0(new G1(0.07,12,8),W(16773328,{emissive:16763274,emissiveIntensity:1.6}));E0.position.set(a,e1-1.22,z6),b.add(E0);let $0=new k7(16763274,n?9:7,9,1.4);$0.position.set(a,e1-1.35,z6+0.4),b.add($0),u.push($0)}h=eJ(V)}let I=[];for(let n of V.things??[]){let o=new F1,d=kK(n);o.position.set(d.x,0,d.z),o.rotation.y=d.ry,b.add(o),(Q0[n.kind]??Q0.cabinet)(o,n),I.push({def:n,group:o})}K0[V.id]={id:V.id,def:V,group:b,storey:w,bay:V.bay,wide:y,X1:v,bounds:h,things:I,lamps:u}}let F0=new F1;J.add(F0),F0.userData.home=new f(AK+1,0,-4.2),F0.position.copy(F0.userData.home);{let V=N2(Math.min(...Q.map((v)=>v.storey)))-0.8,w=N2(d0)+e1+9-V,y=new M0(new R1(0.75,1.1,w,4,1),E);y.rotation.y=Math.PI/4,y.position.y=V+w/2,y.castShadow=!0,F0.add(y),H(F0,1.75,0.5,1.75,B,0,V+w-0.3,0),H(F0,1.5,0.35,1.5,E,0,V+w+0.2,0)}for(let V of Object.values(K0)){V.group.updateMatrixWorld(!0);let w=V.group.matrixWorld.clone().invert();for(let y of V.things)y.box=new _7().setFromObject(y.group.userData.hitFrom??y.group).applyMatrix4(w);Wq(V.group),Yq(V.group,V.wide>1?3:2);for(let[y,v]of V.things.entries()){if(v.def.decor)continue;let p=v.box.getSize(new f),b=v.box.getCenter(new f),h=new M0(new K7(p.x+0.1,p.y+0.1,p.z+0.1),new P1({visible:!1}));h.position.copy(b),h.userData={room:V.id,thing:y},V.group.add(h),v.hit=h}}function O0(V,w){let y=K0[V];for(let v of Object.values(K0)){let[p,b,h]=SK(v,y,w);v.group.position.copy(v.group.userData.home).add(new f(p,b,h))}F0.position.copy(F0.userData.home),F0.position.y+=jK(y,w)}let D0=(V)=>new f(...TK(K0[V].group.userData.home,K0[V].bounds)),_0=()=>{for(let V of m){let w=V.tex.userData.canvas;V.draw(w.getContext("2d"),w.width,w.height),V.tex.needsUpdate=!0}},z0=-1;function o0(V){let w=new Date,y=w.getHours()*60+w.getMinutes();for(let v of U0)v.minute.rotation.z=-(w.getMinutes()+w.getSeconds()/60)/60*Math.PI*2,v.hour.rotation.z=-(w.getHours()%12+w.getMinutes()/60)/12*Math.PI*2;if(y!==z0)z0=y,_0();for(let v of X0)v.position.y=0.95+Math.sin(V/900)*0.04;for(let v of J0)if(v.last.copy(v.mesh.position),r(v,V/1000,v.mesh.position),v.mesh.position.distanceToSquared(v.last)>0.00000001)v.mesh.lookAt(v.mesh.parent.localToWorld(v.last.clone()).multiplyScalar(-1).add(v.mesh.parent.localToWorld(v.mesh.position.clone()).multiplyScalar(2)))}return{rooms:K0,part:O0,centre:D0,animate:o0,redraw:_0,beeScale:(V)=>{for(let w of J0)w.mesh.scale.set(V,V,V*1.7)},portals:L0,chimney:F0}}function Wq(J){J.updateMatrixWorld(!0);let Q=new X1().copy(J.matrixWorld).invert(),$=new Map,K=(Y,H)=>{if(H=H||Y.userData.live,!H&&Y.isMesh&&!Y.isInstancedMesh&&!Array.isArray(Y.material)&&Y.geometry.attributes.position&&Y.visible){let U=$.get(Y.material)??[];U.push(Y),$.set(Y.material,U)}for(let U of Y.children)K(U,H)};K(J,!1);let Z=new X1,W=new r0;for(let[Y,H]of $){if(H.length<2)continue;let U=0,G=H.map((A)=>{let T=A.geometry.index?A.geometry.toNonIndexed():A.geometry;return U+=T.attributes.position.count,{o:A,g:T}}),X=new Float32Array(U*3),N=new Float32Array(U*3),q=new Float32Array(U*2),E=0,L=!1,B=!1;for(let{o:A,g:T}of G){Z.multiplyMatrices(Q,A.matrixWorld),W.getNormalMatrix(Z);let z=T.attributes.position,_=T.attributes.normal,S=T.attributes.uv,k=new f;for(let O=0;O<z.count;O++,E++){if(k.fromBufferAttribute(z,O).applyMatrix4(Z),X.set([k.x,k.y,k.z],E*3),_)k.fromBufferAttribute(_,O).applyMatrix3(W).normalize(),N.set([k.x,k.y,k.z],E*3);if(S)q.set([S.getX(O),S.getY(O)],E*2)}if(L||=A.castShadow,B||=A.receiveShadow,T!==A.geometry)T.dispose();A.parent.remove(A)}let D=new C1;D.setAttribute("position",new d1(X,3)),D.setAttribute("normal",new d1(N,3)),D.setAttribute("uv",new d1(q,2)),D.computeBoundingSphere();let F=new M0(D,Y);F.castShadow=L,F.receiveShadow=B,J.add(F)}}function Yq(J,Q){let $=[];J.traverse((K)=>{if(K.isPointLight||K.isSpotLight)$.push(K)}),$.sort((K,Z)=>Z.intensity*(Z.distance||10)-K.intensity*(K.distance||10)),$.slice(Q).forEach((K)=>{K.visible=!1})}var s6=(J,Q=0.6)=>new e0({color:J,roughness:Q,metalness:0.05}),I1=(J,Q,$,K,Z=0,W=0,Y=0)=>{let H=new M0(new K7(J,Q,$),K);return H.position.set(Z,W,Y),H};function hK(J){let Q=new F1,[$,K,Z,W]=[c6.music.wide*J,c6.music.long*J,0.8,0.12],Y=new e0({color:9059124,roughness:0.85}),H=I1($,0.06,K,s6(7031340,0.5),0,0.03,0);H.receiveShadow=!0;let U=I1($*0.5,0.012,K*0.5,new e0({color:2051402,roughness:0.95}),0,0.066,0),G=I1($*0.5+0.16,0.008,K*0.5+0.16,new e0({color:13214298,roughness:0.9}),0,0.064,0),X=1.1;return Q.add(H,G,U,I1($+W*2,Z,W,Y,0,Z/2,-K/2-W/2),I1($+W*2,Z,W,Y,0,Z/2,K/2+W/2),I1(W,Z,K,Y,$/2+W/2,Z/2,0),I1(W,Z,(K-X)/2,Y,-$/2-W/2,Z/2,-(K+X)/4),I1(W,Z,(K-X)/2,Y,-$/2-W/2,Z/2,(K+X)/4)),Q}function Hq(){let J=new F1,Q=new e0({color:13071420,metalness:0.7,roughness:0.35,emissive:13071420,emissiveIntensity:0.25});J.add(I1(0.08,1.5,0.08,Q,0,0.75,-0.45),I1(0.08,1.5,0.08,Q,0,0.75,0.45),I1(0.08,0.08,0.98,Q,0,1.5,0));let $=new M0(new M1(0.82,1.42),new P1({color:16769712,transparent:!0,opacity:0.16,side:S1,depthWrite:!1}));return $.rotation.y=Math.PI/2,$.position.y=0.75,J.add($),J}function vK(J){let Q=new F1,$=new e0({color:9276034,roughness:0.9});Q.add(I1(0.4,1,0.3,$,0.1,0.5,-0.65),I1(0.4,1,0.3,$,0.1,0.5,0.65),I1(0.46,0.3,1.6,$,0.1,1.15,0),I1(0.5,0.06,1.3,$,-0.05,0.09,0)),Q.add(I1(0.1,0.9,1,new e0({color:1315087,roughness:1}),0.25,0.55,0));let K=new e0({color:3810324,roughness:0.8,emissive:16734746,emissiveIntensity:J?1.2:0});for(let Z of[-0.14,0.14]){let W=new M0(new R1(0.06,0.06,0.6,10),K);W.rotation.x=Math.PI/2,W.position.set(0,0.2,Z*0.4),W.rotation.y=Z*3,Q.add(W)}if(J){let Z=new P1({color:16753210,transparent:!0,opacity:0.9});for(let[Y,H]of[[-0.18,0.4],[0,0.6],[0.17,0.45]]){let U=new M0(new T7(0.11,H,8),Z);U.position.set(0,0.26+H/2,Y),Q.add(U)}let W=new k7(16742954,9,7,1.4);W.position.set(-0.4,0.6,0),Q.add(W)}return Q}function bK(J){let Q=new F1;Q.add(I1(0.5,0.05,0.5,s6(4861723),0,0.6,0));for(let[Z,W]of[[-0.2,-0.2],[0.2,-0.2],[-0.2,0.2],[0.2,0.2]])Q.add(I1(0.04,0.6,0.04,s6(4861723),Z,0.3,W));let $=new M0(new R1(0.07,0.1,0.1,16),new e0({color:11569738,metalness:0.8,roughness:0.3}));$.position.y=0.68;let K=new M0(new L6(0.08,0.22,6,16),new e0({color:J?14268159:2761779,emissive:12160255,emissiveIntensity:J?2.6:0,roughness:0.2,transparent:!0,opacity:J?0.95:0.7}));if(K.position.y=0.92,Q.add($,K),J){let Z=new k7(13215487,7,6,1.4);Z.position.y=1,Q.add(Z)}return Q}function xK(J){let Q=new F1;Q.add(I1(0.7,0.62,0.5,s6(5913122),0,0.31,0),I1(0.6,0.06,0.44,s6(15327952,0.4),0,0.65,0));let $=new M0(new R1(0.18,0.18,0.012,32),new e0({color:1118481,roughness:0.3,emissive:16765562,emissiveIntensity:J?0.5:0}));$.position.set(-0.06,0.69,0);let K=new M0(new R1(0.06,0.06,0.014,20),new e0({color:13191738}));if(K.position.copy($.position),Q.add($,K),J){let Z=new P1({color:16769162});for(let W=0;W<7;W++){let Y=new M0(new G1(0.035,10,8),Z);Y.position.set(-0.06+0.22*Math.cos(W*1.1),0.85+W*0.13,0.22*Math.sin(W*1.1)),Q.add(Y)}}return Q}function Uq(){let J=new F1,Q=new e0({color:1577999,roughness:0.25,metalness:0.1});J.add(I1(1.5,1.15,0.35,Q,0,0.58,0.2),I1(1.5,0.08,0.3,Q,0,0.72,-0.1),I1(1.4,0.03,0.2,new e0({color:16052194,roughness:0.4}),0,0.775,-0.12));for(let $=0;$<12;$++)J.add(I1(0.045,0.02,0.12,Q,-0.62+$*0.113,0.795,-0.08));return J.add(I1(0.5,0.06,0.3,s6(4861723),0,0.42,-0.55),I1(0.06,0.4,0.06,Q,-0.68,0.36,-0.2),I1(0.06,0.4,0.06,Q,0.68,0.36,-0.2)),J}function Xq(J){let Q=document.createElement("canvas");[Q.width,Q.height]=[320,230];let $=Q.getContext("2d");if(!$)return new W6(Q);let K=(W,Y,H,U)=>{let G=$.createRadialGradient(W,Y,0,W,Y,H);G.addColorStop(0,"#ffffff"),G.addColorStop(0.25,U),G.addColorStop(1,"rgba(0,0,0,0)"),$.fillStyle=G,$.fillRect(W-H,Y-H,H*2,H*2)};if(J==="beings")$.fillStyle="#2a1d1a",$.fillRect(0,0,320,230),$.fillStyle="#18140f",$.fillRect(70,60,180,80),$.fillStyle="#f4efe2",$.fillRect(80,128,160,10),$.fillStyle="#5a3a22",$.fillRect(0,170,320,60),K(115,150,62,"#ffc861"),K(205,150,62,"#7db8ff");else if(J==="garden"){$.fillStyle="#2d5a2a",$.fillRect(0,0,320,230),$.fillStyle="#6ea35a",$.fillRect(14,14,292,202),$.fillStyle="#3f8f96",$.beginPath(),$.ellipse(110,150,34,22,0,0,Math.PI*2),$.fill(),$.fillStyle="#2f6b33";for(let[W,Y,H]of[[80,70,24],[200,95,28]])$.beginPath(),$.arc(W,Y,H,0,Math.PI*2),$.fill();$.fillStyle="#e6dcc0",$.fillRect(238,40,44,30),$.fillStyle="#d9b25a",$.beginPath(),$.arc(250,150,12,0,Math.PI*2),$.fill(),$.fillStyle="#ffe9a8";for(let W=0;W<6;W++)$.fillRect(18,28+W*34,5,5),$.fillRect(297,28+W*34,5,5);$.fillStyle="#b5652f",$.fillRect(300,180,8,26)}else{$.fillStyle="#efe6d2",$.fillRect(0,0,320,230),$.fillStyle="rgba(190, 215, 235, 0.75)";for(let[W,Y]of[[128,-0.5],[192,0.5]])$.beginPath(),$.ellipse(W,78,26,52,Y,0,Math.PI*2),$.fill();$.save(),$.beginPath(),$.ellipse(160,132,48,62,0,0,Math.PI*2),$.clip();for(let W=0;W<7;W++)$.fillStyle=W%2?"#1c1712":"#e2a82c",$.fillRect(100,70+W*18,120,18);$.restore(),$.fillStyle="#1c1712",$.beginPath(),$.arc(160,62,20,0,Math.PI*2),$.fill()}let Z=new W6(Q);return Z.colorSpace=K6,Z}function Gq(J){let Q=new F1,$=I1(0.78,0.58,0.05,s6(8018474,0.45),0,0.5,0.05),K=new M0(new M1(0.66,0.46),new P1({map:Xq(J)}));return K.position.set(0,0.5,0.02),K.rotation.y=Math.PI,Q.add($,K),Q}function gK(J){switch(J.kind){case"door":return Hq();case"hearth":return vK(!1);case"fire":return vK(!0);case"glass":return bK(!1);case"lamp":return bK(!0);case"turntable":return xK(!1);case"music":return xK(!0);case"piano":return Uq();case"picture":return Gq(J.shows??"bee");default:return}}var QQ={wide:6,long:18},g5=QQ.wide/nJ.wide,mK=(J,Q)=>new f(N1+QQ.wide/2+J*g5,0,V1+QQ.long/2+Q*g5),$Q=mK(nJ.wide/2+3.2+c6.music.wide/2,-15.5),p5=(J,Q,$="garden")=>$==="garden"?mK(J,Q):new f($Q.x+J*g5,0.06,$Q.z+Q*g5),qq={amber:15903035,rose:15233421,jade:4173434,indigo:4938710,ivory:15919832,copper:13071420,violet:10118102,teal:2795431,white:16777215,[O7.rest]:15986396};function lK(J){let Q=qq[J];if(Q!==void 0)return new n0(Q);let $=J.replace(/[^a-z]/g,"");return typeof CSS<"u"&&$&&CSS.supports("color",$)?new n0().setStyle($):new n0(13619151)}function uK(J){let Q=new bJ({antialias:!0});Q.setPixelRatio(Math.min(1.25,window.devicePixelRatio)),Q.outputColorSpace=K6,Q.toneMapping=U5,Q.shadowMap.enabled=!0,Q.shadowMap.autoUpdate=!1,Q.shadowMap.needsUpdate=!0,J.append(Q.domElement);let $=new A8;$.background=new n0(1910579),$.fog=new E5(1910579,30,70),$.add(new j8(12571903,3814182,1.5));let K=new w8(16767400,2.2);K.position.set(-9,9,4),K.castShadow=!0,K.shadow.mapSize.set(1024,1024),Object.assign(K.shadow.camera,{left:-14,right:14,top:14,bottom:-14,far:40}),$.add(K);let Z=new F1,W=fK(Z,IK),Y=W.rooms.garden?.group;if(Y)$.add(Y);let H=hK(g5);H.position.copy($Q),$.add(H);let U=p5(0,0),G=new u1(34,1,0.1,200);G.position.set(U.x+5,8,U.z+2.5);let X=new rJ(G,Q.domElement);X.target.set(U.x,0.6,U.z),X.enableDamping=!0,X.maxPolarAngle=Math.PI/2-0.05,X.minDistance=2,X.maxDistance=40;let N=()=>{G.aspect=J.clientWidth/Math.max(1,J.clientHeight),G.updateProjectionMatrix(),Q.setSize(J.clientWidth,J.clientHeight)};return window.addEventListener("resize",N),N(),{renderer:Q,scene:$,camera:G,controls:X,tick:(E)=>W.animate(E),shadows:()=>{Q.shadowMap.needsUpdate=!0},frame:(E)=>{if(E.length===0)return;let L=E.reduce((T,z)=>T.add(z),new f).divideScalar(E.length).setY(0.5),B=Math.max(1.6,...E.map((T)=>T.distanceTo(L))),D=Math.min(18,Math.max(7.5,B*3.2)),F=G.position.clone().sub(X.target).normalize();if(F.y<0.72)F.setY(0.72).normalize();let A=F.multiplyScalar(D).add(L);X.target.lerp(L,0.08),G.position.lerp(A,0.08)}}}var Fq={lantern:()=>new R1(0.07,0.09,0.2,6),shell:()=>new G1(0.11,14,8,0,Math.PI*2,0,Math.PI/2),bell:()=>new T7(0.1,0.18,16,1,!0),fern:()=>new T7(0.11,0.26,5),stone:()=>new O5(0.1),feather:()=>new L6(0.025,0.24,3,8),pear:()=>new G1(0.09,14,10).scale(1,1.3,1),ribbon:()=>new I5(0.07,0.016,48,6),key:()=>new M7(0.06,0.018,8,18),cup:()=>new R1(0.09,0.055,0.14,16,1,!0),moth:()=>new P5(0.1).scale(1.5,0.25,0.9),rose:()=>new B5(0.1,1)};function Nq(J){let Q=new F1,$=lK(J.colour),K=new M0((Fq[J.kind]??(()=>new K7(0.14,0.14,0.14)))(),new e0({color:$,emissive:$,emissiveIntensity:0.25,roughness:0.45,metalness:0.2,side:S1,transparent:!0}));K.position.y=0.34,K.castShadow=!0;let Z=new M0(new R1(0.008,0.008,0.26,6),new e0({color:6969914}));Z.position.y=0.13,Z.name="stem";let W=new M0(new k8(0.2,0.26,40),new P1({color:16777215,transparent:!0,opacity:0,side:S1,depthWrite:!1}));return W.rotation.x=-Math.PI/2,W.position.y=0.012,W.name="ring",Q.add(K,Z,W),Q.position.copy(p5(J.x,J.z)),Q.scale.setScalar(1.7),Q.userData.body=K,Q}var m5={dove:13219583,first:16769162,second:10481872};function Dq(J){let Q=new F1,$=new M0(new R1(0.012,0.016,0.5,8),new e0({color:3881526,metalness:0.6,roughness:0.5}));$.position.y=0.25;let K=0.07+0.05*J.low*4,Z=new M0(new L6(0.04,K,4,10),new e0({color:2106410,emissive:m5[J.voice],emissiveIntensity:0,roughness:0.25,transparent:!0,opacity:0.9}));return Z.position.y=0.56+K/2,Z.name="glass",Q.add($,Z),Q.position.copy(p5(J.x,J.z)),Q}function Eq(J,Q){let $=document.createElement("canvas");$.width=256,$.height=64;let K=$.getContext("2d");if(K)K.font="34px Georgia, serif",K.textAlign="center",K.textBaseline="middle",K.fillStyle=`#${Q.toString(16).padStart(6,"0")}`,K.fillText(J,128,32);let Z=new p9(new R5({map:new W6($),transparent:!0,depthWrite:!1}));return Z.scale.set(1.1,0.275,1),Z}function pK(J,Q){let $=new F1,K=new M0(new G1(0.2,24,16),new P1({color:16777215})),Z=new M0(new G1(0.46,24,16),new P1({color:J,transparent:!0,opacity:0.22,depthWrite:!1})),W=new k7(J,2.5,6,1.6),Y=new M0(new M7(0.3,0.012,6,40),new P1({color:J}));Y.rotation.x=Math.PI/2;let H=new M0(new R1(0.02,0.05,2.6,10,1,!0),new P1({color:J,transparent:!0,opacity:0.18,depthWrite:!1,side:S1}));H.position.y=1.5;let U=Eq(Q,J);U.position.y=0.75;for(let G of[K,Z,Y,H,U])G.material.depthTest=!1,G.renderOrder=10;return $.add(K,Z,W,Y,H,U),{group:$,glow(G,X){K.material.color.copy(G).lerp(new n0(16777215),0.35),Z.material.color.copy(G),Z.material.opacity=0.2+0.25*X,W.color.copy(G),W.intensity=2+5*X}}}class n6{scene;lights={a:pK(16767392,"the first"),b:pK(11064575,"the second")};moments=[];tokens=new Map;lamps=new Map;motes=[];constructor(J){this.scene=J;for(let Q of Object.values(this.lights))J.add(Q.group)}static over(J,Q,$="garden"){return p5(J,Q,$).setY(0.62)}show(J,Q=!0){for(let $ of J.things){let K=this.tokens.get($.id);if(K&&K.userData.kind!==$.kind)this.scene.remove(K),K=void 0;if(!K){let Y=gK($);if(Y){if(Y.position.copy(p5($.x,$.z,Y6($))),Y6($)==="music"&&$.kind!=="door")Y.rotation.y=Math.abs($.x)/c6.music.wide>Math.abs($.z)/c6.music.long?$.x>0?0:Math.PI:$.z>0?0:Math.PI;if($.kind==="hearth"||$.kind==="fire")Y.rotation.y=0;if(Y6($)==="garden")Y.position.x+=0.25}K=Y??Nq($),K.userData.kind=$.kind,this.tokens.set($.id,K),this.scene.add(K)}let Z=K.userData.body;if(Z instanceof M0&&Z.material instanceof e0){let Y=xJ($).filter((U)=>J.words[`is:${U}`]?.agreed).length;Z.material.opacity=J.lamps.length===0?1:[0.38,0.68,1][Y]??1,Z.visible=!$.fixed;let H=K.getObjectByName("stem");if(H)H.visible=!$.fixed;Z.material.emissiveIntensity=(J.answering[$.id]??-1)>J.turn?1.6:Y===2?0.45:0.2}let W=K.getObjectByName("ring");if(W instanceof M0&&W.material instanceof P1){let Y=J.round.candidates.includes($.id);W.material.opacity=Y?0.85:0,W.material.color.set(Q&&$.id===J.round.truth?16763196:16777215)}}for(let $ of J.lamps){let K=this.lamps.get($.id);if(!K)K=Dq($),this.lamps.set($.id,K),this.scene.add(K);let Z=K.getObjectByName("glass");if(Z instanceof M0&&Z.material instanceof e0)Z.material.emissiveIntensity=$.litUntil>J.turn?3.2:$.litBy.length>0?0.3:0;K.scale.setScalar($.litUntil>J.turn?2.2:1.6)}for(let[$,K]of this.tokens){if(J.things.some((Z)=>Z.id===$))continue;this.scene.remove(K),this.tokens.delete($)}for(let $ of["a","b"]){let K=J.beings[$];this.lights[$].group.position.copy(n6.over(K.x,K.z,Y6(K))),this.lights[$].group.scale.setScalar(1+0.45*VK(K)),this.lights[$].glow(lK(K.colour),K.colour===O7.rest?0:1)}}moment(J,Q,$,K){J.visible=!1,this.scene.add(J),this.moments.push({thing:J,begins:Q,lasts:$,move:K})}pulse(J,Q,$){let K=new M0(new k8(0.9,1,48),new P1({color:Q,transparent:!0,side:S1,depthWrite:!1}));K.rotation.x=-Math.PI/2,K.position.copy(this.lights[J].group.position).setY(0.03),this.moment(K,$,1.1,(Z)=>{K.scale.setScalar(0.3+Z*2.2),K.material.opacity=0.8*(1-Z)})}reach(J,Q,$,K){let Z=this.tokens.get(Q);if(!Z)return;let[W,Y]=[this.lights[J].group.position.clone(),Z.position.clone().setY(0.5)],H=new M0(new R1(0.025,0.025,W.distanceTo(Y),8),new P1({color:$?8257418:16738906,transparent:!0,depthWrite:!1}));H.position.copy(W).add(Y).multiplyScalar(0.5),H.quaternion.setFromUnitVectors(new f(0,1,0),Y.clone().sub(W).normalize());let U=new M0(new G1(0.3,16,12),H.material);U.position.copy(Y).sub(H.position),H.add(U),this.moment(H,K,1.4,(G)=>{H.material.opacity=1-G,U.scale.setScalar(0.4+G*($?3:1))})}answer(J,Q){let $=J==="being:a"?this.lights.a.group.position:J==="being:b"?this.lights.b.group.position:this.tokens.get(J)?.position;if(!$)return;let K=new M0(new M7(0.34,0.03,8,40),new P1({color:16773828,transparent:!0,depthWrite:!1,depthTest:!1}));K.rotation.x=Math.PI/2,K.renderOrder=9,this.moment(K,Q,1.5,(Z)=>{K.position.copy($).setY(0.15+Z*1.1),K.scale.setScalar(1+Z*0.6),K.material.opacity=1-Z})}beacon(J,Q){let $=this.tokens.get(J)?.position;if(!$)return;let K=new M0(new R1(0.03,0.09,3.2,12,1,!0),new P1({color:16771504,transparent:!0,depthWrite:!1,depthTest:!1,side:S1}));K.renderOrder=12;let Z=new M0(new G1(0.16,16,12),K.material);Z.position.y=-1.25,K.add(Z),this.moment(K,Q,5,(W)=>{K.position.copy($).setY(1.6),K.material.opacity=0.75*(1-W*W)})}flare(J,Q){let $=this.lamps.get(J),K=$?.getObjectByName("glass");if(!$||!(K instanceof M0)||!(K.material instanceof e0))return;let Z=new M0(new G1(0.22,16,12),new P1({color:K.material.emissive,transparent:!0,depthWrite:!1}));Z.position.copy($.position).setY(0.65),this.moment(Z,Q,1.6,(W)=>{Z.scale.setScalar(0.5+W*2),Z.material.opacity=0.9*(1-W)})}lift(J,Q){let $=this.tokens.get(J)?.userData.body;if($ instanceof M0)$.position.y=0.34+0.3*Q,$.scale.setScalar(1+0.8*Q)}mote(J,Q,$,K,Z){let W=new M0(new G1(0.1,12,10),new P1({color:Q,transparent:!0,depthTest:!1}));W.renderOrder=11,W.visible=!1,this.scene.add(W);let Y=J==="a"?"b":"a";this.motes.push({mesh:W,from:this.lights[J].group.position.clone(),to:this.lights[Y].group.position.clone(),begins:$,lasts:K,lost:Z})}where(J){return this.tokens.get(J)?.position.clone()??null}places(J){return[this.lights.a.group.position,this.lights.b.group.position]}get busy(){return this.moments.length>0||this.motes.length>0}tick(J){for(let[Q,$]of Object.values(this.lights).entries())$.group.position.y=0.62+0.04*Math.sin(J*1.3+Q*2);for(let Q=this.moments.length-1;Q>=0;Q--){let $=this.moments[Q];if(!$)continue;let K=(J-$.begins)/$.lasts;if(K<0)continue;if(K>1){this.scene.remove($.thing),this.moments.splice(Q,1);continue}$.thing.visible=!0,$.move(K)}for(let Q=this.motes.length-1;Q>=0;Q--){let $=this.motes[Q];if(!$)continue;let K=(J-$.begins)/$.lasts;if(K<0)continue;if(K>1||$.lost&&K>0.5){this.scene.remove($.mesh),this.motes.splice(Q,1);continue}if($.mesh.visible=!0,$.mesh.position.lerpVectors($.from,$.to,K).setY(0.62+0.9*Math.sin(Math.PI*K)),$.mesh.material instanceof P1)$.mesh.material.opacity=$.lost?1-K*2:1}}}var B6=(J)=>J==="being:a"?"the first being’s name":J==="being:b"?"the second being’s name":J.startsWith("form:")?`${J.slice(5)} (found by them)`:J.replace(/^is:/,"").replace(":"," "),u5=(J)=>J.map((Q)=>`${Q.voice==="dove"?"dove":Q.voice==="first"?"1st":"2nd"} ${Math.round(Q.pitch*100)}`).join(" · ");function Rq(J,Q){let $=[];for(let[K,Z]of Object.entries(Q.words)){let W=Z.agreed;if(!W)continue;let Y=J.findIndex((H,U)=>n7(J.slice(U,U+W.length),W));if(Y>=0)$.push({at:Y,key:K})}return $.sort((K,Z)=>K.at-Z.at).map((K)=>K.key)}function cK(J,Q){let{phrase:$,states:K}=J;if(K){let W=Q.words[K]?.agreed;if(W&&n7($,W))return`(${B6(K)})`;if(!W)return`(trying a word for ${B6(K)})`;return`(meaning ${B6(K)}, but not sung as their word)`}let Z=Rq($,Q);if(Z.length>0)return`(${Z.map(B6).join(" · ")})`;if(O6(Q,J.who).some((W)=>n7(W.phrase,$))){let W=q2(Q,$).map(B6);return W.length===0?"(a sound of its own)":`(a sound of its own: perhaps ${W.join(" or ")})`}return"(not yet a word)"}var dK=(J)=>J==="a"?"first":"second";function sK(J){let Q=[],$=0,K=new Set,Z=(W,Y,H)=>{if(K.has(W))return;K.add(W),Q.push({turn:Y,label:H})};for(let[W,{events:Y}]of J.entries())for(let H of Y){if(H.type==="defined"){let U=H.key.startsWith("being:")?`A name for the ${dK(H.key==="being:a"?"a":"b")} being`:`${$===0?"The first word":"A word"}: ${B6(H.key)}`;$++,Q.push({turn:W,label:U})}if(H.type==="opened")Z("opened",W,"The house opens");if(H.type==="furnished")Z("furnished",W,"The music room is furnished");if(H.type==="entered"&&H.place==="music")Z(`entered:${H.who}`,W,`The ${dK(H.who)} being enters the music room`);if(H.type==="mode"&&H.live)Z("live",W,"Living without turns");if(H.type==="pressed")Z("pressed",W,"The piano first touched")}return Q}function Mq(J,Q){let $=J.map(([Z,W])=>[Math.max(0,Z),Math.min(Q-1,W)]).filter(([Z,W])=>Z<=W).sort((Z,W)=>Z[0]-W[0]),K=[];for(let[Z,W]of $){let Y=K[K.length-1];if(Y&&Z<=Y[1]+1)Y[1]=Math.max(Y[1],W);else K.push([Z,W])}return K}var l5={opening:6,before:3,after:4,aboveAfter:2,closing:6};function nK(J,Q){let $=J.length,K=[[0,l5.opening-1],[$-l5.closing,$-1]];for(let Z of Q)K.push([Z.turn-l5.before,Z.turn+l5.after]);for(let[Z,{events:W}]of J.entries())if(W.some((Y)=>Y.type==="told"&&Y.news.startsWith(x5)))K.push([Z-1,Z+l5.aboveAfter]);return Mq(K,$)}var KQ={fast:"the youngest (Haiku)",standard:"the middle one (Sonnet)",smart:"the eldest (Opus)",local:"a local model",plain:"a plain rule, no mind"};function H1(J,Q){let $=document.getElementById(J);if(!($ instanceof Q))throw Error(`the page has no ${J}`);return $}function iK(J,Q){let $=[],K=iJ,Z=iJ,W=[],Y;for(let[H,U]of J.entries()){if(K=OK(K,U),U.type==="beat")Y=U.n;if(U.type==="mode"&&!U.live)Y=void 0;if(U.type==="began"){Z=K;continue}if(W.push(U),U.type==="turned"&&J[H+1]?.type!=="faded"||U.type==="faded"){let G=W.find((X)=>X.type==="turned")?.who??"a";$.push({who:G,events:W,before:Z,after:K,thought:Q[$.length],...Y===void 0?{}:{beat:Y}}),Z=K,W=[]}}return $}var i6=(J)=>(J?.role??"").startsWith("listening");var Vq={shown:80};function ZQ(J,Q,$,K={}){let Z=H1("stream",HTMLDivElement),W=[];for(let U of K.gaps??[])if(U.after<=Q)W.push({after:U.after+0.25,kind:"gap",head:"",text:U.text,small:!0});for(let[U,G]of J.slice(0,Q).entries()){let X=G.thought;if(!X?.thought||K.keep&&!K.keep(U))continue;let N=i6(X)?", listening":X.role==="acting"?", its forebrain":"";W.push({after:U+1,kind:G.who,head:`${U+1} · the ${G.who==="a"?"first":"second"} · ${KQ[X.mind]?.replace(/ \(.*$/,"")??X.mind}${N}`,text:X.thought,small:i6(X)})}let Y=0;for(let U of $){if(U.type==="turned")Y++;if(U.type==="told"&&U.news.startsWith(x5)&&Y<=Q)W.push({after:Y+0.5,kind:"above",head:`from above, to the ${U.who==="a"?"first":"second"}`,text:U.news.slice(x5.length),small:!1})}W.sort((U,G)=>U.after-G.after);let H=Z.scrollHeight-Z.scrollTop-Z.clientHeight<60;if(Z.replaceChildren(...W.slice(-(K.shown??Vq.shown)).map((U)=>{let G=document.createElement("div");if(U.kind==="gap")return G.className="gap",G.textContent=U.text,G;G.className=`bubble ${U.kind}${U.small?" small-one":""}`;let X=document.createElement("span");X.textContent=U.head;let N=document.createElement("p");return N.textContent=U.text,G.append(X,N),G})),H)Z.scrollTop=Z.scrollHeight}function oK(J,Q){let $=H1("vocab-rows",HTMLTableSectionElement);$.replaceChildren();let K=Object.entries(J.words).sort(([,Y],[,H])=>Number(Boolean(H.agreed))-Number(Boolean(Y.agreed)));for(let[Y,H]of K){let U=$.insertRow();U.className=H.agreed?"agreed":"",U.insertCell().textContent=B6(Y);for(let G of["a","b"]){let X=U.insertCell(),N=H.agreed?{phrase:H.agreed,times:H[G]?.times??0}:H[G];if(!N){X.textContent="–";continue}let q=document.createElement("button");q.type="button",q.className="hear",q.textContent=u5(N.phrase),q.title=`Hear it${H.agreed?" (the word they agreed)":`: said ${N.times} ${N.times===1?"time":"times"}`}`,q.addEventListener("click",()=>{Q.wake(),Q.sing(N.phrase,G==="a"?-0.4:0.4)}),X.append(q)}}let Z=[];for(let Y of["a","b"])for(let H of O6(J,Y)){if(Object.values(J.words).some((G)=>G.agreed&&n7(G.agreed,H.phrase)))continue;let U=Z.find((G)=>n7(G.phrase,H.phrase));if(U)U.by[Y]=H.things.length;else Z.push({phrase:H.phrase,by:{[Y]:H.things.length}})}for(let Y of Z){let H=$.insertRow();H.className="made-up";let U=q2(J,Y.phrase).map((G)=>G.replace(/^(is|form):/,"").replace(":"," "));H.insertCell().textContent=U.length===0?"a sound of their own: nothing shared":`a sound of their own: ${U.join(" or ")}?`;for(let G of["a","b"]){let X=H.insertCell(),N=Y.by[G];if(N===void 0){X.textContent="–";continue}let q=document.createElement("button");q.type="button",q.className="hear",q.textContent=`${u5(Y.phrase)} ×${N}`,q.title=`Hear it: said beside ${N} ${N===1?"thing":"things"}`,q.addEventListener("click",()=>{Q.wake(),Q.sing(Y.phrase,G==="a"?-0.4:0.4)}),X.append(q)}}let W=K.filter(([,Y])=>Y.agreed).length;H1("vocab-said",HTMLElement).textContent=K.length===0?"Nothing has been stated yet.":`${W} agreed, ${K.length-W} still each their own${Z.length>0?`, ${Z.length} made up`:""}.`}function WQ(J,Q,$,K,Z,W=!0){let Y=[],H=[],U=1.2,G=W?zK(J.before):null;if(G){let X=0.1;for(let N of G)N.hz.forEach((q,E)=>$.piano([49+Math.round(12*Math.log2(q/440))],X,E===0?0.16:0.1,E===0?N.seconds*1.6:N.seconds*3.2)),X+=N.seconds;U=Math.max(U,X+0.6)}for(let X of J.events){if(X.type==="moved")Y.push({who:X.who,from:n6.over(J.before.beings[X.who].x,J.before.beings[X.who].z,Y6(J.before.beings[X.who])),to:n6.over(X.x,X.z,Y6(J.before.beings[X.who]))});if(X.type==="sang"){let N=Z?X.heard:X.phrase,q=$.sing(N,X.who==="a"?-0.45:0.45),E=new Set(Z?[]:X.lost??[]);for(let[L,B]of N.entries()){let[D,F]=[new n0(m5[B.voice]),K+(q.starts[L]??0)];Q.pulse(X.who,D,F),Q.mote(X.who,D,F,1.1,E.has(L))}U=Math.max(U,q.seconds+1.1)}if(X.type==="rang")Q.flare(X.lamp,K+0.4);if(X.type==="resonated"&&X.strength>=0.3)Q.answer(X.thing,K+Math.max(0.4,U-0.9));if(X.type==="pressed")$.piano(X.keys,Math.max(0.2,U-1)),Q.answer(X.thing,K+Math.max(0.2,U-1)),U+=3.2;if(X.type==="resounded")$.piano(X.strings.map((N)=>N.key),Math.max(0.3,U-1),0.12,2),Q.answer(X.thing,K+Math.max(0.3,U-1)),U+=1.5;if(X.type==="answered")for(let N of X.things)Q.answer(N,K+Math.max(0.4,U-0.9));if(X.type==="touched")H.push({id:X.thing,at:0.8}),Q.reach(X.who,X.thing,X.right,K+Math.max(0.2,U-1));if(X.type==="bloomed"||X.type==="made")H.push({id:X.thing.id,at:1})}return{turn:J,began:K,lasts:U+(H.length>0?0.8:0),moves:Y,lifts:H}}function aK(J,Q,$){let K=$-J.began;for(let Z of J.moves)Q.lights[Z.who].group.position.lerpVectors(Z.from,Z.to,Math.min(1,K/1)**0.7);for(let Z of J.lifts)Q.lift(Z.id,Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,(K-(J.lasts-1.2))/0.9))))*Z.at);return K>=J.lasts}var rK="http://www.w3.org/2000/svg",Lq=0.95,Oq=1500,zq=760;function Bq(J){let Q=document.createElementNS(rK,"svg"),$=J.map((W)=>Math.max(6,Math.round(W.length*16))),K=$.reduce((W,Y)=>W+Y+3,1);Q.setAttribute("width",String(K)),Q.setAttribute("height","22"),Q.setAttribute("viewBox",`0 0 ${K} 22`),Q.setAttribute("aria-hidden","true"),Q.classList.add("bub-score");let Z=1;for(let[W,Y]of J.entries()){let H=document.createElementNS(rK,"rect"),U=$[W]??6;H.setAttribute("x",String(Z)),H.setAttribute("y",(17-Y.pitch*14).toFixed(1)),H.setAttribute("width",String(U)),H.setAttribute("height","4"),H.setAttribute("rx","2"),H.setAttribute("fill",`#${m5[Y.voice].toString(16).padStart(6,"0")}`),Q.append(H),Z+=U+3}return Q}class YQ{camera;lights;layer=document.createElement("div");columns;at=new f;shown=!0;constructor(J,Q,$){this.camera=Q;this.lights=$;this.layer.className="bub-layer",this.layer.setAttribute("aria-hidden","true");let K=(Z)=>{let W=document.createElement("div");W.className=`bub ${Z} hidden`;let Y=document.createElement("div");Y.className="bub-col";let H=document.createElement("div");H.className="bub-thought";let U=document.createElement("span"),G=document.createElement("p");H.append(U,G);let X=document.createElement("div");X.className="bub-trail",X.append(document.createElement("i"),document.createElement("i"),document.createElement("i"));let N=document.createElement("div");return N.className="bub-speech gone",Y.append(H,X,N),W.append(Y),this.layer.append(W),{anchor:W,thought:H,head:U,text:G,trail:X,speech:N,until:0}};this.columns={a:K("a"),b:K("b")},J.append(this.layer)}set visible(J){this.shown=J,this.layer.classList.toggle("off",!J)}thought(J,Q,$,K){let Z=this.columns[J];if(Z.thought.classList.toggle("gone",!Q),Z.trail.classList.toggle("gone",!Q),Z.thought.classList.toggle("small-one",K),Z.head.textContent=$,Z.text.textContent=Q??"",Q)Z.thought.title=Q}speech(J,Q){let $=this.columns[J];if(!Q||Q.length===0){$.until=0,$.speech.classList.add("gone");return}$.until=1/0,$.speech.replaceChildren(...Q.map((K)=>{let Z=document.createElement("div");Z.className="bub-song";let W=document.createElement("span");W.className="bub-notes",W.textContent=u5(K.phrase);let Y=document.createElement("span");return Y.className="bub-meaning",Y.textContent=K.meaning,Z.append(Bq(K.phrase),W,Y),Z})),$.speech.classList.remove("gone","fading")}release(J,Q){let $=this.columns[J];if($.until===1/0)$.until=Q+Oq}order(J,Q){for(let $ of["a","b"]){let K=this.columns[$],Z=J===null||J===$;K.anchor.classList.toggle("front",J===$),K.anchor.classList.toggle("back",!Z&&!Q),K.anchor.classList.toggle("folded",!Z)}}place(J,Q,$){if(this.layer.classList.toggle("narrow",J<zq),!this.shown)return;for(let K of["a","b"]){let Z=this.columns[K];if(Z.until!==1/0&&Z.until>0)if($>=Z.until)Z.until=0,Z.speech.classList.add("gone"),Z.speech.classList.remove("fading");else Z.speech.classList.add("fading");let W=this.lights[K].group,Y=(this.at.copy(W.position).project(this.camera).x+1)/2*J;this.at.copy(W.position),this.at.y+=Lq*W.scale.y,this.at.project(this.camera);let H=(1-this.at.y)/2*Q,U=!W.visible||this.at.z>1||this.at.z<-1||Y<-40||Y>J+40||H<0||H>Q+40;if(Z.anchor.classList.toggle("hidden",U),!U)Z.anchor.style.transform=`translate3d(${Y.toFixed(1)}px, ${H.toFixed(1)}px, 0)`}}}function HQ(J,Q){let $=J[Q];if(!$)return[];let K=J[Q-1];return $.beat!==void 0&&K?.beat===$.beat?[K,$]:[$]}function UQ(J,Q,$,K,Z,W){let Y=Q.slice(0,$);for(let U of["a","b"]){let G=Y.findLastIndex((q)=>q.who===U&&Boolean(q.thought?.thought)),X=Y[G]?.thought;J.thought(U,X?.thought,G<0?"":`${G+1} · the ${U==="a"?"first":"second"}${i6(X)?", listening":""}`,i6(X));let N=K.flatMap((q)=>q.events.flatMap((E)=>E.type==="sang"&&E.who===U?[{phrase:E.phrase,meaning:cK(E,q.after)}]:[]));if(N.length>0)J.speech(U,N);else if(Z)J.release(U,W);else J.speech(U,null)}let H=new Set(K.map((U)=>U.who));J.order(K[K.length-1]?.who??null,H.size>1)}var tK="antiphon-piano",h8=4096,h1={sympathy:0.3,bridge:0.5,along:0.4,unstruck:5,stopped:0.00000001,whisper:0.000001,most:1000,board:0.5,direct:0.5,boardOut:0.6,shapedDirect:1,shapedBoard:0.15,dulledBelow:900,knock:0.012,damped:22,out:0.09};function eK(J,Q=120,$=3000){let[K,Z]=[1.4,1],[W,Y,H]=[470,600,265],U=(L,B)=>Math.sqrt(W*L**4/K**4+2*H*L*L*B*B/(K*K*Z*Z)+Y*B**4/Z**4),G=50/U(1,1),X=[];for(let L=1;L<=16;L++)for(let B=1;B<=16;B++)X.push({m:L,n:B,hertz:U(L,B)*G});let N=X.filter((L)=>L.hertz<$).sort((L,B)=>L.hertz-B.hertz).slice(0,Q),q=(L,B,D)=>Math.sin(L.m*Math.PI*B)*Math.sin(L.n*Math.PI*D),E=Array.from({length:J},(L,B)=>{let D=J>1?B/(J-1):0.5;return[0.12+0.76*D,0.62-0.3*D+0.12*Math.sin(Math.PI*D)]});return{hertz:N.map((L)=>L.hertz),decay:N.map((L)=>Math.PI*L.hertz/35),moves:N.map((L)=>E.map(([B,D])=>q(L,B,D))),heard:N.map((L)=>q(L,0.37,0.61))}}class Cq{rate;strings;first;count;used;place;re;im;cos;sin;keep;keepFree;keepDamped;hear;hearShaped;shaped=!1;held;free;awake;pedal=!1;modes;places;bRe;bIm;bCos;bSin;bGain;bMoves;bHeard;pull;shake;shakeNext;sinceRest=0;quiet=0;energyNow=new Float64Array(0);voice;past;pastAt=0;air=null;dull=0;constructor(J,Q,$){this.rate=J;this.strings=Q;let K=Q.length;this.places=$.moves[0]?.length??1,this.first=new Int32Array(K),this.count=new Int32Array(K),this.used=new Int32Array(K),this.place=new Int32Array(K);let Z=0;Q.forEach((W,Y)=>{this.first[Y]=Z,this.count[Y]=W.hertz.length,this.used[Y]=Math.min(h1.unstruck,W.hertz.length),this.place[Y]=Math.round(Y/Math.max(1,K-1)*(this.places-1)),Z+=W.hertz.length}),this.re=new Float64Array(Z),this.im=new Float64Array(Z),this.cos=new Float64Array(Z),this.sin=new Float64Array(Z),this.keep=new Float64Array(Z),this.keepFree=new Float64Array(Z),this.keepDamped=Math.exp(-h1.damped/J),this.energyNow=new Float64Array(K),this.hear=new Float64Array(Z).fill(1),this.hearShaped=new Float64Array(Z).fill(1),this.held=new Uint8Array(K),this.free=new Uint8Array(K),this.awake=new Uint8Array(K),Q.forEach((W,Y)=>{this.tune(Y,W.hertz),W.decay.forEach((H,U)=>{this.keepFree[(this.first[Y]??0)+U]=Math.exp(-H/J)}),(W.heard??[]).forEach((H,U)=>{this.hearShaped[(this.first[Y]??0)+U]=H}),this.dampers(Y)}),this.modes=$.hertz.length,this.bRe=new Float64Array(this.modes),this.bIm=new Float64Array(this.modes),this.bCos=new Float64Array(this.modes),this.bSin=new Float64Array(this.modes),this.bGain=new Float64Array(this.modes),this.bMoves=new Float64Array(this.modes*this.places),this.bHeard=Float64Array.from($.heard),$.hertz.forEach((W,Y)=>{let H=Math.exp(-($.decay[Y]??0)/J),U=2*Math.PI*W/J;this.bCos[Y]=H*Math.cos(U),this.bSin[Y]=H*Math.sin(U),this.bGain[Y]=1-H,($.moves[Y]??[]).forEach((G,X)=>{this.bMoves[Y*this.places+X]=G})}),this.pull=new Float64Array(this.places),this.shake=new Float64Array(this.places),this.shakeNext=new Float64Array(this.places),this.voice=new Float64Array(this.places),this.past=new Float64Array(this.places*h8)}tune(J,Q){let $=this.first[J]??0;for(let K=0;K<(this.count[J]??0);K++){let Z=2*Math.PI*(Q[K]??0)/this.rate;this.cos[$+K]=Math.cos(Z),this.sin[$+K]=Math.sin(Z)}}setShaped(J){if(this.shaped=J,J)this.hear.set(this.hearShaped);else this.hear.fill(1)}setAir(J){if(this.past.fill(0),this.dull=0,!J){this.air=null;return}let Q=J.flatMap(($,K)=>$.map((Z)=>({place:K,...Z}))).filter(($)=>$.place<this.places&&$.late>=0&&$.late<h8);this.air={place:Int32Array.from(Q.map(($)=>$.place)),late:Int32Array.from(Q.map(($)=>Math.round($.late))),strength:Float64Array.from(Q.map(($)=>$.strength)),dulled:Uint8Array.from(Q.map(($)=>$.dulled?1:0))}}dampers(J){let Q=(this.strings[J]?.key??0)>gJ||this.held[J]===1||this.pedal;if(this.free[J]=Q?1:0,Q&&this.strings[J]?.lead!==!1)this.awake[J]=1;let $=this.first[J]??0;for(let K=0;K<(this.count[J]??0);K++)this.keep[$+K]=Q?this.keepFree[$+K]??0:this.keepDamped}strike(J,Q){this.quiet=0,this.held[J]=1,this.used[J]=this.count[J]??0,this.dampers(J),this.awake[J]=1;let $=this.first[J]??0,K=0;for(let W=0;W<(this.count[J]??0);W++)this.im[$+W]=(this.im[$+W]??0)-(Q[W]??0),K=Math.max(K,Q[W]??0);let Z=this.place[J]??0;for(let W=0;W<this.modes;W++)this.bIm[W]=(this.bIm[W]??0)-h1.knock*K*(this.bMoves[W*this.places+Z]??0)}release(J){this.held[J]=0,this.dampers(J)}setPedal(J){this.pedal=J;for(let Q=0;Q<this.strings.length;Q++)this.dampers(Q)}levels(){let J=new Float32Array(this.strings.length);for(let Q=0;Q<J.length;Q++){let $=this.first[Q]??0,K=0;for(let Z=$;Z<$+(this.count[Q]??0);Z++)K+=(this.re[Z]??0)**2+(this.im[Z]??0)**2;J[Q]=Math.sqrt(K)}return J}rest(){let J=this.strings.length,Q=0,$=!1,K=this.energyNow;for(let Z=0;Z<J;Z++){if(K[Z]=-1,this.awake[Z]===0)continue;let W=this.first[Z]??0,Y=this.count[Z]??0,H=0;for(let X=W;X<W+Y;X++)H+=(this.re[X]??0)**2+(this.im[X]??0)**2;let U=Math.min(h1.unstruck,Y),G=this.free[Z]===1&&this.strings[Z]?.lead!==!1;if(!G&&H<h1.stopped){this.re.fill(0,W,W+Y),this.im.fill(0,W,W+Y),this.awake[Z]=0,this.used[Z]=U;continue}if(G&&this.held[Z]===0&&(this.used[Z]??0)>U&&H<h1.whisper)this.re.fill(0,W+U,W+Y),this.im.fill(0,W+U,W+Y),this.used[Z]=U;if(H>h1.stopped)$=!0;if(Q+=this.used[Z]??0,this.held[Z]===0)K[Z]=H}while(Q>h1.most){let Z=-1;for(let W=0;W<J;W++)if((K[W]??-1)>=0&&(Z<0||(K[W]??0)<(K[Z]??0)))Z=W;if(Z<0)break;K[Z]=-1;{let W=this.first[Z]??0,Y=this.count[Z]??0,H=Math.min(h1.unstruck,Y),U=this.free[Z]===1&&this.strings[Z]?.lead!==!1,G=U?H:0;if(Q-=(this.used[Z]??0)-G,this.re.fill(0,W+G,W+Y),this.im.fill(0,W+G,W+Y),this.used[Z]=H,!U)this.awake[Z]=0}}if(!$){for(let Z=0;Z<this.modes;Z++)if((this.bRe[Z]??0)**2+(this.bIm[Z]??0)**2>h1.stopped){$=!0;break}}this.quiet=$?0:this.quiet+1}process(J){if(this.quiet>6&&!this.pedal){J.fill(0);return}let[Q,$]=this.shaped?[h1.shapedDirect,h1.shapedBoard]:[h1.direct,h1.boardOut],{voice:K,past:Z,air:W}=this,Y=1-Math.exp(-2*Math.PI*h1.dulledBelow/this.rate),{re:H,im:U,cos:G,sin:X,keep:N,hear:q,first:E,used:L,place:B,awake:D,pull:F,shake:A,shakeNext:T,places:z,modes:_,bRe:S,bIm:k,bCos:O,bSin:C,bGain:i,bMoves:x,bHeard:l}=this,U0=z>>1,m=h1.sympathy/this.rate,Q0=this.strings.length;for(let X0=0;X0<J.length;X0++){F.fill(0);let J0=0;K.fill(0);for(let r=0;r<Q0;r++){if(D[r]===0)continue;let N0=B[r]??0,P0=-m*(A[N0]??0),y0=E[r]??0,Z1=y0+(L[r]??0),d0=0,K0=0;for(let F0=y0;F0<Z1;F0++){let O0=H[F0]??0,D0=U[F0]??0,_0=G[F0]??0,z0=X[F0]??0,o0=N[F0]??0,q0=o0*(O0*_0-D0*z0)+P0;H[F0]=q0,U[F0]=o0*(O0*z0+D0*_0),d0+=q0,K0+=(q[F0]??0)*q0}F[N0]=(F[N0]??0)+d0,K[N0]=(K[N0]??0)+Q*K0,J0+=d0}T.fill(0);let L0=0;for(let r=0;r<_;r++){let N0=r*z,P0=0;for(let K0=0;K0<z;K0++)P0+=(x[N0+K0]??0)*(F[K0]??0);let y0=S[r]??0,Z1=k[r]??0,d0=y0*(O[r]??0)-Z1*(C[r]??0)+(i[r]??0)*P0;S[r]=d0,k[r]=y0*(C[r]??0)+Z1*(O[r]??0);for(let K0=0;K0<z;K0++)T[K0]=(T[K0]??0)+(x[N0+K0]??0)*d0;L0+=(l[r]??0)*d0}for(let r=0;r<z;r++)A[r]=h1.board*(T[r]??0)+h1.bridge*((F[r]??0)+h1.along*J0);K[U0]=(K[U0]??0)+$*L0;let W0=0;if(!W)for(let r=0;r<z;r++)W0+=K[r]??0;else{let r=this.pastAt;for(let P0=0;P0<z;P0++)Z[P0*h8+r]=K[P0]??0;let N0=0;for(let P0=0;P0<W.late.length;P0++){let y0=(Z[(W.place[P0]??0)*h8+(r-(W.late[P0]??0)&h8-1)]??0)*(W.strength[P0]??0);if(W.dulled[P0]===1)N0+=y0;else W0+=y0}this.dull+=Y*(N0-this.dull),W0+=this.dull,this.pastAt=r+1&h8-1}J[X0]=Math.tanh(h1.out*W0)}if(this.sinceRest+=J.length,this.sinceRest>this.rate/20)this.sinceRest=0,this.rest()}}var XQ={credit:"Measured from the Salamander Grand Piano V3 (a Yamaha C5), recorded by Alexander Holm, CC-BY 3.0: https://github.com/sfzinstruments/SalamanderGrandPiano",layer:"v8",notes:[{name:"A0",key:1,hertz:26.964,stiffness:0.000261,loudest:0.1254,overtones:[{n:1,hertz:26.96,level:-40.6,early:0.453,late:0.28},{n:2,hertz:54.23,level:-26.4,early:0.104,late:null},{n:3,hertz:81.35,level:0,early:0.349,late:0.301},{n:4,hertz:108.68,level:-4.9,early:0.445,late:0.245},{n:5,hertz:136.22,level:-2.8,early:1.134,late:0.996},{n:6,hertz:163.54,level:-9.3,early:0.266,late:0.215},{n:7,hertz:190.98,level:-13.1,early:1.351,late:1.145},{n:8,hertz:219.02,level:-33,early:0.394,late:0.415},{n:9,hertz:246.77,level:-24.5,early:0.64,late:0.695},{n:10,hertz:275.1,level:-16.7,early:1.358,late:1.336},{n:11,hertz:303.65,level:-22.8,early:1.509,late:4.753},{n:12,hertz:332.17,level:-18.4,early:0.562,late:0.88},{n:13,hertz:361.11,level:-9.4,early:0.516,late:4.045},{n:14,hertz:390.17,level:-16.3,early:0.292,late:0.347},{n:15,hertz:419.56,level:-18.3,early:0.33,late:0.402},{n:16,hertz:448.84,level:-41.5,early:1.858,late:0.552},{n:17,hertz:478.42,level:-48.8,early:0.218,late:0.166},{n:18,hertz:509.34,level:-26.8,early:0.424,late:0.363},{n:19,hertz:539.61,level:-18.6,early:0.261,late:0.237},{n:20,hertz:570.41,level:-9.6,early:0.431,late:0.49},{n:21,hertz:601.48,level:-9.3,early:0.443,late:0.456},{n:22,hertz:632.92,level:-13.5,early:0.525,late:0.524},{n:23,hertz:664.69,level:-17.8,early:0.493,late:0.563},{n:24,hertz:696.84,level:-31.8,early:1.031,late:0.27}]},{name:"A1",key:13,hertz:54.718,stiffness:0.000095,loudest:0.1288,overtones:[{n:1,hertz:54.72,level:-31.3,early:0.082,late:null},{n:2,hertz:109.53,level:0,early:0.638,late:0.363},{n:3,hertz:164.52,level:-3.9,early:0.966,late:4.317},{n:4,hertz:219.52,level:-13.2,early:0.936,late:0.503},{n:5,hertz:274.37,level:-13.2,early:0.499,late:0.46},{n:6,hertz:329.2,level:-28.2,early:1.43,late:0.291},{n:7,hertz:384.21,level:-12.3,early:1.365,late:5.192},{n:8,hertz:439.44,level:-35,early:0.971,late:0.235},{n:9,hertz:494.6,level:-25,early:1.17,late:0.077},{n:10,hertz:549.76,level:-22.3,early:2.574,late:0.071},{n:11,hertz:605.54,level:-16.9,early:1.883,late:0.11},{n:12,hertz:661.37,level:-21.5,early:0.825,late:0.141},{n:13,hertz:717.22,level:-20.6,early:1.504,late:0.069},{n:14,hertz:773.8,level:-26.4,early:2.114,late:0.971},{n:15,hertz:829.93,level:-24.5,early:1.818,late:0.428},{n:16,hertz:886.73,level:-29.9,early:1.287,late:0.164},{n:17,hertz:943.81,level:-29.5,early:1.007,late:1.13},{n:18,hertz:1000.61,level:-25.3,early:1.842,late:0.267},{n:19,hertz:1058.51,level:-23,early:0.89,late:1.541},{n:20,hertz:1116.26,level:-28.6,early:1.111,late:0.235},{n:21,hertz:1174.2,level:-22.1,early:0.484,late:0.434},{n:22,hertz:1232.34,level:-30.1,early:0.882,late:0.23},{n:23,hertz:1290.67,level:-37.6,early:2.611,late:0.27},{n:24,hertz:1349.93,level:-41.9,early:1.581,late:0.691}]},{name:"A2",key:25,hertz:109.629,stiffness:0.0000812,loudest:0.1119,overtones:[{n:1,hertz:109.63,level:0,early:0.472,late:1.107},{n:2,hertz:220.17,level:-1.5,early:1.9,late:0.218},{n:3,hertz:329.83,level:-5.1,early:1.453,late:0.225},{n:4,hertz:439.85,level:-13.5,early:1.397,late:0.313},{n:5,hertz:549.97,level:-14.8,early:1.43,late:9.303},{n:6,hertz:660.35,level:-14.3,early:1.128,late:0.056},{n:7,hertz:770.7,level:-17.6,early:1.058,late:0.144},{n:8,hertz:881.43,level:-31.9,early:1.096,late:0.341},{n:9,hertz:992.29,level:-27.7,early:1.338,late:0.524},{n:10,hertz:1103.88,level:-21.5,early:4.201,late:0.966},{n:11,hertz:1214.72,level:-24.3,early:2.294,late:0.34},{n:12,hertz:1327.05,level:-27,early:4.184,late:2.059},{n:13,hertz:1439.17,level:-31.6,early:5.177,late:0.225},{n:14,hertz:1551.85,level:-20.5,early:1.229,late:0.583},{n:15,hertz:1664.31,level:-27.1,early:2.82,late:0.439},{n:16,hertz:1776.5,level:-37.1,early:0.767,late:0.415},{n:17,hertz:1891.4,level:-42.6,early:5.237,late:0.429},{n:18,hertz:2005.33,level:-33,early:0.424,late:0.51},{n:19,hertz:2118.85,level:-44.1,early:7.39,late:0.411},{n:20,hertz:2230.88,level:-59.5,early:6.809,late:0.875},{n:21,hertz:2349.78,level:-72.2,early:8.873,late:0.514},{n:22,hertz:2465.52,level:-45.4,early:7.357,late:1.01},{n:23,hertz:2580.16,level:-40.6,early:2.583,late:null},{n:24,hertz:2697.6,level:-50.2,early:8.826,late:0.801}]},{name:"A3",key:37,hertz:220.093,stiffness:0.0002175,loudest:0.0501,overtones:[{n:1,hertz:220.09,level:-0.1,early:0.793,late:0.592},{n:2,hertz:439.72,level:0,early:2.266,late:0.484},{n:3,hertz:660.49,level:-22.7,early:0.906,late:0.579},{n:4,hertz:880.91,level:-7.7,early:2.882,late:0.545},{n:5,hertz:1102.57,level:-14,early:8.836,late:0.991},{n:6,hertz:1324.69,level:-16.3,early:1.523,late:5.99},{n:7,hertz:1547.9,level:-20.4,early:1.156,late:0.683},{n:8,hertz:1771.76,level:-23.5,early:1.531,late:0.914},{n:9,hertz:1996.66,level:-17.8,early:2.044,late:0.988},{n:10,hertz:2223.08,level:-27.1,early:1.847,late:3.799},{n:11,hertz:2450.98,level:-38,early:1.372,late:0.579},{n:12,hertz:2679.24,level:-30.4,early:2.97,late:0.557},{n:13,hertz:2911.1,level:-42.2,early:2.208,late:0.764},{n:14,hertz:3145,level:-48,early:1.315,late:0.919},{n:15,hertz:3379.05,level:-44.5,early:2.939,late:1.535},{n:16,hertz:3617.59,level:-46.6,early:3.286,late:0.677},{n:17,hertz:3854.24,level:-85.7,early:3.808,late:2.548},{n:18,hertz:4097.24,level:-74.9,early:5.27,late:0.63},{n:19,hertz:4339.46,level:-65.2,early:5.498,late:2.841},{n:20,hertz:4585.53,level:-56.8,early:3.035,late:9.875},{n:21,hertz:4836.26,level:-78.6,early:1.615,late:13.699},{n:22,hertz:5086.98,level:-64.4,early:4.884,late:0.791},{n:23,hertz:5339.39,level:-66.3,early:3.594,late:1.398},{n:24,hertz:5598.45,level:-71.4,early:7.821,late:null}]},{name:"C4",key:40,hertz:261.402,stiffness:0.000291,loudest:0.1668,overtones:[{n:1,hertz:261.4,level:-3,early:2.84,late:4.921},{n:2,hertz:523.22,level:0,early:2.299,late:4.623},{n:3,hertz:785.94,level:-20.9,early:5.109,late:0.552},{n:4,hertz:1048.63,level:-19.4,early:3.121,late:1.016},{n:5,hertz:1311.45,level:-17.3,early:4.309,late:1.327},{n:6,hertz:1577.33,level:-24.9,early:2.71,late:0.167},{n:7,hertz:1843.32,level:-21.5,early:2.191,late:1.465},{n:8,hertz:2111.12,level:-41.7,early:1.518,late:0.698},{n:9,hertz:2382.11,level:-38.6,early:2.187,late:4.328},{n:10,hertz:2651.86,level:-33.8,early:4.788,late:2.366},{n:11,hertz:2926.7,level:-47.1,early:2.811,late:0.678},{n:12,hertz:3201.83,level:-43.7,early:1.159,late:0.735},{n:13,hertz:3480.94,level:-34.8,early:2.344,late:1.1},{n:14,hertz:3765.16,level:-46.8,early:2.953,late:5.164},{n:15,hertz:4049.33,level:-57.9,early:2.365,late:0.858},{n:16,hertz:4338.02,level:-73.6,early:2.843,late:0.683},{n:17,hertz:4628.77,level:-79.3,early:3.873,late:1.122},{n:18,hertz:4925.43,level:-75.2,early:1.971,late:0.848},{n:19,hertz:5223.24,level:-80.4,early:5.881,late:1.376},{n:20,hertz:5526.75,level:-67.6,early:5.696,late:1.141},{n:21,hertz:5832.65,level:-66.4,early:13.167,late:1.616},{n:22,hertz:6144.37,level:-73.6,early:5.986,late:1.677},{n:23,hertz:6458.97,level:-66.2,early:7.572,late:1.761},{n:24,hertz:6780.29,level:-82.5,early:13.385,late:2.775}]},{name:"A4",key:49,hertz:440.259,stiffness:0.0006397,loudest:0.1406,overtones:[{n:1,hertz:440.26,level:0,early:3.981,late:4.608},{n:2,hertz:881.46,level:-14,early:2.358,late:6.21},{n:3,hertz:1324.26,level:-22.7,early:1.69,late:0.742},{n:4,hertz:1769.42,level:-27.5,early:2.338,late:0.747},{n:5,hertz:2218.47,level:-31,early:5.046,late:0.9},{n:6,hertz:2673.29,level:-29.6,early:9.488,late:null},{n:7,hertz:3131.15,level:-29.8,early:6.104,late:1.203},{n:8,hertz:3595.3,level:-27.9,early:10.753,late:1.08},{n:9,hertz:4063.34,level:-48,early:5.375,late:0.896},{n:10,hertz:4539.75,level:-45.6,early:5.698,late:1.559},{n:11,hertz:5025.63,level:-61.7,early:3.109,late:4.367},{n:12,hertz:5514.96,level:-65.2,early:8.437,late:2.167},{n:13,hertz:6024.7,level:-62.9,early:7.61,late:3.395},{n:14,hertz:6542.91,level:-58.5,early:4.265,late:2.547},{n:15,hertz:7060.87,level:-59.9,early:13.079,late:1.525},{n:16,hertz:7616.22,level:-70.8,early:3.619,late:4.779},{n:17,hertz:8142.71,level:-82.7,early:12.243,late:3.438},{n:18,hertz:8709.24,level:-102,early:3.843,late:5.284},{n:19,hertz:9271.76,level:-101,early:13.69,late:5.487},{n:20,hertz:9865.98,level:-89.4,early:null,late:4.102}]},{name:"A5",key:61,hertz:883.705,stiffness:0.0016432,loudest:0.1109,overtones:[{n:1,hertz:883.71,level:0,early:2.405,late:2.255},{n:2,hertz:1772.05,level:-19.4,early:2.367,late:6.959},{n:3,hertz:2668.73,level:-41.1,early:3.216,late:2.308},{n:4,hertz:3575.86,level:-45,early:8.922,late:3.633},{n:5,hertz:4503.89,level:-46.1,early:3.464,late:11.546},{n:6,hertz:5474.65,level:-50.5,early:3.99,late:3.65},{n:7,hertz:6435.69,level:-66,early:7.784,late:6.149},{n:8,hertz:7447.09,level:-59.2,early:10.382,late:7.19},{n:9,hertz:8498.32,level:-68.9,early:6.571,late:5.874},{n:10,hertz:9487.02,level:-113.6,early:null,late:-0.383}]},{name:"A6",key:73,hertz:1775.259,stiffness:0.0054247,loudest:0.0482,overtones:[{n:1,hertz:1775.26,level:0,early:null,late:2.378},{n:2,hertz:3569.41,level:-31.5,early:10.931,late:4.143},{n:3,hertz:5385.55,level:-46.3,early:null,late:5.998},{n:4,hertz:7368.08,level:-55.8,early:11.761,late:21.18},{n:5,hertz:9412.04,level:-71.7,early:14.5,late:12.217}]},{name:"A7",key:85,hertz:3604.045,stiffness:0.0148014,loudest:0.0249,overtones:[{n:1,hertz:3604.04,level:0,early:16.484,late:5.528},{n:2,hertz:7362.84,level:-57.8,early:15.991,late:7.642}]},{name:"C8",key:88,hertz:4091.925,stiffness:0.0187648,loudest:0.0001,overtones:[{n:1,hertz:4091.92,level:0,early:14.337,late:4.64},{n:2,hertz:8551.75,level:-36.7,early:null,late:1.015}]}]};var QR=XQ.credit,JZ=XQ.notes.map((J)=>({key:J.key,levels:new Map(J.overtones.map((Q)=>[Q.n,Q.level??-90]))})).sort((J,Q)=>J.key-Q.key),E2=-70;function R2(J,Q){let $=J.levels.get(Q);if($!==void 0)return Math.max(E2,$);let K=Math.max(...J.levels.keys());return Q>K?Math.max(E2,(J.levels.get(K)??E2)-6*(Q-K)):E2}function Iq(J,Q){let $=[...JZ].reverse().find((W)=>W.key<=J),K=JZ.find((W)=>W.key>=J);if(!$||!K)return R2($??K??{key:J,levels:new Map},Q);if($.key===K.key)return R2($,Q);let Z=(J-$.key)/(K.key-$.key);return R2($,Q)*(1-Z)+R2(K,Q)*Z}var Aq=0.5;function QZ(J,Q){let $=b8(J,Q,0.8),K=Math.max(...$,0.000000001),Z=GQ(J,Q).map((H,U)=>H*($[U]??0)/K),W=Math.max(...Z,0.000000001),Y=2;return Q.forEach((H,U)=>{if((Z[U]??0)/W>=0.0033333333333333335||($[U]??0)/K>=0.05)Y=U}),Math.min(Q.length,Y+1)}function GQ(J,Q){let $=b8(J,Q,Aq),K=Math.max(...$,0.000000001);return Q.map((Z,W)=>{let Y=10**(Iq(J.key,Z.n)/20);return Math.min(10,Math.max(0.003,Y/Math.max(($[W]??0)/K,0.000001)))})}var _q=0.3,qQ=Array.from({length:U2},(J,Q)=>Array.from({length:pJ(Q+1)},($,K)=>({key:Q+1,which:K}))).flat(),$Z=(J,Q)=>GK(X2(J),XK(J,Q,_q));function KZ(){return{strings:qQ.map((Q)=>{let $=$Z(Q.key,Q.which),K=v5($),Z=K.slice(0,QZ($,K));return{key:Q.key,lead:Q.which===0,hertz:Z.map((W)=>W.hertz),decay:Z.map((W)=>W.decay),heard:GQ($,Z)}}),board:eK(8)}}function ZZ(J,Q){return qQ.flatMap(($,K)=>{if($.key!==J)return[];let Z=$Z(J,$.which);return[{type:"strike",index:K,levels:b8(Z,v5(Z),Q).map((W)=>W/pJ(J))}]})}var WZ=(J)=>qQ.flatMap((Q,$)=>Q.key===J?[{type:"release",index:$}]:[]);var Tq=0.06,kq=[["garden-1.ogg",0.5],["garden-2.ogg",0.5],["fountain.ogg",0.35],["hive.ogg",0.2]];class FQ{ctx=new AudioContext;out=this.ctx.createGain();garden=this.ctx.createGain();gardenBegun=!1;pianoNode=null;ear=this.ctx.createAnalyser();heard=new Float32Array(1024);constructor(){this.garden.gain.value=0.2,this.out.gain.value=0.5,this.ear.fftSize=1024,this.out.connect(this.ear),this.garden.connect(this.ear),this.ear.connect(this.ctx.destination)}state(){this.ear.getFloatTimeDomainData(this.heard);let J=0;for(let Q of this.heard)J+=Q*Q;return{awake:this.ctx.state==="running",level:Math.min(1,Math.sqrt(J/this.heard.length)*4)}}wake(){if(this.ctx.resume(),this.gardenBegun)return;this.gardenBegun=!0;for(let[J,Q]of kq)fetch(`sound/${J}`).then(($)=>$.arrayBuffer()).then(($)=>this.ctx.decodeAudioData($)).then(($)=>{let K=this.ctx.createBufferSource();K.buffer=$,K.loop=!0;let Z=this.ctx.createGain();Z.gain.value=Q,K.connect(Z).connect(this.garden),K.start()}).catch(()=>{return})}piano(J,Q,$=0.5,K=3){this.pianoNode??=this.ctx.audioWorklet.addModule("piano-engine.js").then(()=>{let Z=new AudioWorkletNode(this.ctx,tK,{numberOfInputs:0,outputChannelCount:[1],processorOptions:KZ()});return Z.port.postMessage({type:"shape",on:!0}),Z.connect(this.out),Z}).catch(()=>null),this.pianoNode.then((Z)=>{if(!Z)return;setTimeout(()=>{for(let W of J)for(let Y of ZZ(W,$))Z.port.postMessage(Y)},Q*1000),setTimeout(()=>{for(let W of J)for(let Y of WZ(W))Z.port.postMessage(Y)},(Q+K)*1000)})}sleep(){this.ctx.suspend()}gardenLoudness(J){this.garden.gain.value=Math.min(1,Math.max(0,J))}loudness(J){this.out.gain.value=Math.min(1,Math.max(0,J))}sing(J,Q){let $=this.ctx.createStereoPanner();$.pan.value=Q,$.connect(this.out);let K=[],Z=0.05;for(let W of J)K.push(Z),this.note(W,this.ctx.currentTime+Z,$),Z+=W.length+Tq;return{starts:K,seconds:Z}}note(J,Q,$){let K=J.voice==="dove",[Z,W]=[G2(J.voice,J.pitch),FK(J.voice,J.pitch,J.slide)],Y=this.ctx.createGain(),[H,U]=K?[0.09,0.14]:[0.015,0.05],G=K?0.5:0.22;Y.gain.setValueAtTime(0,Q),Y.gain.linearRampToValueAtTime(G,Q+Math.min(H,J.length/2)),Y.gain.setValueAtTime(G,Q+Math.max(H,J.length-U)),Y.gain.linearRampToValueAtTime(0,Q+J.length),Y.connect($);for(let[X,N,q]of K?[[1,1,"sine"],[2,0.18,"sine"],[3,0.05,"sine"]]:J.voice==="first"?[[1,1,"sine"],[2,0.06,"sine"]]:[[1,1,"sine"],[2,0.14,"triangle"]]){let E=this.ctx.createOscillator();E.type=q,E.frequency.setValueAtTime(Z*X,Q),E.frequency.exponentialRampToValueAtTime(Math.max(20,W*X),Q+J.length);let L=this.ctx.createGain();if(L.gain.value=N,K){let B=this.ctx.createOscillator();B.frequency.value=5.5;let D=this.ctx.createGain();D.gain.value=Z*X*0.006,B.connect(D).connect(E.frequency),B.start(Q),B.stop(Q+J.length+0.05)}E.connect(L).connect(Y),E.start(Q),E.stop(Q+J.length+0.05)}}}var YZ={unhurried:(J)=>Math.min(16,Math.max(4,J*0.06)),steady:()=>3.5,swift:()=>0};async function Sq(){let J=new URLSearchParams(location.search).get("run"),Q=await fetch(`run.json${J&&/^[a-z0-9][a-z0-9-]{0,40}$/.test(J)?`?run=${J}`:""}`);if(!Q.ok)throw Error("The run could not be loaded.");let $=await Q.json(),K=$.thoughts.map((Z,W)=>({turn:W,who:Z.who==="b"?"b":"a",mind:Z.mind,role:Z.role??"",thought:Z.thought,did:[]}));return{turns:iK($.events,K),events:$.events}}function HZ(J){let Q=/^#turn=(\d{1,6})$/.exec(location.hash),$=Q?Number(Q[1]):NaN;return Number.isInteger($)&&$>=0&&$<=J?$:null}function jq(J,Q){let $=(Y)=>{let H=new Map;for(let G of J)if(G.who===Y&&G.thought&&!i6(G.thought))H.set(G.thought.mind,(H.get(G.thought.mind)??0)+1);let U=[...H.entries()].sort((G,X)=>X[1]-G[1])[0]?.[0]??"";return KQ[U]??"a mind"};H1("intro-minds",HTMLElement).textContent=`Both are Claude, made by Anthropic: the first being (gold) thinks for most of its turns with ${$("a")}, the second (blue) with ${$("b")}, as the run’s own record has it.`;let K=Q.find((Y)=>Y.type==="began"),W=(K?.type==="began"?Object.values(K.names.a??{}):[]).find((Y)=>J.some((H)=>H.thought?.thought.includes(Y)));H1("intro-names",HTMLElement).textContent=`${W?`Words in their thoughts such as “${W}”`:"Made-up words in their thoughts"} are each being’s own private names for the things in the garden: the other never hears them, and they are not what is sung.`}function wq(J,Q,$){document.body.classList.add("no-webgl"),H1("intro",HTMLElement).hidden=!0;let K=document.createElement("p");K.className="no-scene",K.textContent=`${LQ(J)} The garden cannot be shown, but every thought of the run can be read.`,H1("scene",HTMLDivElement).append(K),ZQ(Q,Q.length,$,{shown:1/0})}async function yq(){let{turns:J,events:Q}=await Sq();if(J.length===0)throw Error("This run has no turns.");jq(J,Q);let $;try{$=uK(H1("scene",HTMLDivElement))}catch(D0){return wq(D0,J,Q)}let{renderer:K,scene:Z,camera:W,controls:Y,tick:H,shadows:U,frame:G}=$,X=new n6(Z),N=new FQ,q=new YQ(H1("scene",HTMLDivElement),W,X.lights),E=sK(J),L=nK(J,E),B=(D0)=>L.some(([_0,z0])=>D0>=_0&&D0<=z0),D=(D0)=>{let _0=L.find(([,z0])=>z0>=D0);return _0?Math.max(_0[0],D0):-1},F=L.slice(1).map(([D0],_0)=>{let z0=(L[_0]?.[1]??0)+1,o0=D0-z0;return{after:z0,text:`… ${o0} ${o0===1?"turn passes":"turns pass"} …`}}),[A,T,z,_,S,k,O]=[H1("follow",HTMLInputElement),H1("bubbles",HTMLInputElement),H1("scrub",HTMLInputElement),H1("play",HTMLButtonElement),H1("pace",HTMLSelectElement),H1("reading",HTMLSelectElement),H1("chapters",HTMLSelectElement)],[C,i]=[H1("intro",HTMLElement),H1("outro",HTMLElement)];Y.addEventListener("start",()=>{A.checked=!1}),T.addEventListener("change",()=>{q.visible=T.checked});for(let[D0,_0]of E.entries())O.add(new Option(`${_0.turn+1} · ${_0.label}`,String(D0)));let x=HZ(J.length)??0,l=null,U0=0,m=!1,Q0=0,X0=()=>k.value==="key",J0=J[0]?.before;if(!J0)throw Error("This run has no turns.");let L0=()=>J[x]?.before??J[J.length-1]?.after??J0,W0=(D0)=>{m=D0,_.textContent=D0?"Pause":"Play"},r=()=>{let D0=L0();if(!l)X.show(D0);let _0=l?l.turn.after:D0;oK(_0,N);let z0=Object.values(_0.words).filter((q0)=>q0.agreed).length;if(H1("blob-words-count",HTMLElement).textContent=String(z0),H1("words-label",HTMLElement).textContent=z0===1?"word":"words",ZQ(J,x,Q,X0()?{keep:(q0)=>B(q0)||q0===x-1,gaps:F}:{}),!l)UQ(q,J,x,HQ(J,x-1),!1,performance.now());z.max=String(J.length),z.value=String(x),H1("where",HTMLElement).textContent=`turn ${x} of ${J.length} · ${z0} ${z0===1?"word":"words"} agreed${_0.houseOpen?" · the house is open":""}`;let o0=E.findLastIndex((q0)=>q0.turn<x);O.value=o0<0?"":String(o0)},N0=()=>{if(W0(!1),x<J.length)return;let D0=J[J.length-1]?.after,_0=D0?Object.values(D0.words).filter((z0)=>z0.agreed).length:0;H1("outro-said",HTMLElement).textContent=`In ${J.length.toLocaleString("en-GB")} turns they agreed ${_0} ${_0===1?"word":"words"}${D0?.houseOpen?", opened the house and made music in it":""}. ${X0()?"You saw the key moments; every turn can be watched too.":""}`,i.hidden=!1},P0=()=>{if(l)return;if(X0()){let o0=D(x);x=o0<0?J.length:o0}let D0=J[x];if(!D0)return N0();X.show(D0.before),l=WQ(D0,X,N,performance.now()/1000,!1);let _0=D0.thought?.thought.length??0;x++;let z0=J[x];if(z0&&D0.beat!==void 0&&z0.beat===D0.beat){let o0=WQ(z0,X,N,performance.now()/1000,!1,!1);l={turn:z0,began:l.began,lasts:Math.max(l.lasts,o0.lasts),moves:[...l.moves,...o0.moves],lifts:[...l.lifts,...o0.lifts]},_0=Math.max(_0,z0.thought?.thought.length??0),x++}U0=(YZ[S.value]??YZ.steady??(()=>0))(_0),r(),UQ(q,J,x,HQ(J,x-1),!0,performance.now())},y0=()=>{N.wake(),C.hidden=!0,i.hidden=!0,W0(!0),P0()};if(H1("begin",HTMLButtonElement).addEventListener("click",y0),x>0)H1("begin",HTMLButtonElement).textContent=`Begin from turn ${x}`;_.addEventListener("click",()=>{if(N.wake(),C.hidden=!0,m)return W0(!1);if(x>=J.length)x=0;i.hidden=!0,W0(!0),P0()}),H1("step",HTMLButtonElement).addEventListener("click",()=>{N.wake(),C.hidden=!0,P0()}),z.addEventListener("input",()=>{l=null,W0(!1),x=z.valueAsNumber,i.hidden=!0,r()});let Z1=(D0)=>{N.wake(),C.hidden=!0,i.hidden=!0,l=null,x=D0,history.replaceState(null,"",`#turn=${D0+1}`),P0()};O.addEventListener("change",()=>{let D0=E[Number(O.value)];if(D0)Z1(D0.turn)}),window.addEventListener("hashchange",()=>{let D0=HZ(J.length);if(D0===null)return;l=null,W0(!1),x=D0,r()}),k.addEventListener("change",r),H1("again",HTMLButtonElement).addEventListener("click",()=>{x=0,y0()}),H1("every",HTMLButtonElement).addEventListener("click",()=>{k.value="every",x=0,y0()}),H1("loud",HTMLInputElement).addEventListener("input",(D0)=>{if(D0.target instanceof HTMLInputElement)N.loudness(D0.target.valueAsNumber)}),H1("garden-loud",HTMLInputElement).addEventListener("input",(D0)=>{if(N.wake(),D0.target instanceof HTMLInputElement)N.gardenLoudness(D0.target.valueAsNumber)});let d0=H1("words-sheet",HTMLDialogElement);H1("blob-words",HTMLButtonElement).addEventListener("click",()=>d0.showModal()),H1("words-close",HTMLButtonElement).addEventListener("click",()=>d0.close()),d0.addEventListener("click",(D0)=>{if(D0.target===d0)d0.close()});let K0=H1("narration-toggle",HTMLButtonElement);K0.addEventListener("click",()=>{let D0=document.body.classList.toggle("reading");K0.setAttribute("aria-expanded",String(D0)),K0.textContent=D0?"Hide thoughts":"Thoughts"});let F0=!1;if(document.addEventListener("visibilitychange",()=>{if(document.hidden){F0=m,W0(!1),N.sleep();return}if(C.hidden)N.wake();if(F0){if(F0=!1,W0(!0),!l)P0()}}),new URLSearchParams(location.search).has("check"))Object.assign(window,{antiphonCheck:{camera:W,lights:X.lights,state:()=>({at:x,playing:l!==null,running:m})}});r();let O0=0;Y.addEventListener("change",()=>{Q0=performance.now()}),K.setAnimationLoop(()=>{let D0=performance.now()-O0,_0=l!==null||X.busy||A.checked||performance.now()-Q0<400;if(document.hidden||D0<(_0?30:160))return;O0=performance.now();let z0=performance.now()/1000;if(l&&aK(l,X,z0)&&z0-l.began>=U0){let o0=l.turn;if(l=null,X.show(o0.after),U(),r(),m)P0()}if(X.tick(z0),A.checked)G(X.places(l?.turn.after??L0()));H(performance.now()),Y.update(),K.render(Z,W),q.place(K.domElement.clientWidth,K.domElement.clientHeight,performance.now())})}yq().catch((J)=>{H1("where",HTMLElement).textContent=J instanceof Error?J.message:String(J)});
