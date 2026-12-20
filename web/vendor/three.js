var GK="183",M8={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},V8={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qK=0,gZ=1,EK=2,sG=3,iG=0,z6=1,NK=2,b7=3,B8=0,uJ=1,E9=2,h9=0,C6=1,pZ=2,lZ=3,dZ=4,FK=5,oG=6,x7=100,OK=101,RK=102,kK=103,LK=104,DK=200,MK=201,VK=202,BK=203,zK=204,CK=205,wK=206,IK=207,_K=208,PK=209,AK=210,TK=211,SK=212,jK=213,yK=214,vK=0,fK=1,hK=2,uZ=3,bK=4,xK=5,gK=6,pK=7,lK=0,dK=1,uK=2,z9=0,mZ=1,cZ=2,nZ=3,sZ=4,iZ=5,oZ=6,aZ=7,aG="attached",rG="detached",tG=300,g7=301,a8=302,iQ=303,oQ=304,w6=306,p7=1000,l7=1001,aQ=1002,C9=1003,rQ=1004,eG=1004,r8=1005,J5=1005,fJ=1006,d7=1007,Q5=1007,b9=1008,$5=1008,w9=1009,mK=1010,cK=1011,I6=1012,rZ=1013,z8=1014,Q8=1015,$8=1016,tZ=1017,eZ=1018,u7=1020,nK=35902,sK=35899,iK=1021,oK=1022,x9=1023,t8=1026,e8=1027,aK=1028,JW=1029,m7=1030,QW=1031,Z5=1032,$W=1033,tQ=33776,eQ=33777,J$=33778,Q$=33779,ZW=35840,WW=35841,HW=35842,YW=35843,KW=36196,XW=37492,UW=37496,GW=37488,qW=37489,EW=37490,NW=37491,FW=37808,OW=37809,RW=37810,kW=37811,LW=37812,DW=37813,MW=37814,VW=37815,BW=37816,zW=37817,CW=37818,wW=37819,IW=37820,_W=37821,PW=36492,AW=36494,TW=36495,SW=36283,jW=36284,yW=36285,vW=36286,W5=2200,H5=2201,Y5=2202,fW=2300,$$=2301,K5=2302,X5=2303,U5=2400,G5=2401,q5=2402,E5=2500,N5=2501,hW=0,_6=1,c7=2,F5=3200,O5=3201,R5=3202,k5=3203,rK=0,tK=1,J7="",C8="srgb",sJ="srgb-linear",bW="linear",OJ="srgb",L5="",D5="rg",M5="ga",V5=0,B5=7680,z5=7681,C5=7682,w5=7683,I5=34055,_5=34056,P5=5386,A5=512,T5=513,S5=514,j5=515,y5=516,v5=517,f5=518,h5=519,eK=512,JX=513,QX=514,Z$=515,$X=516,ZX=517,W$=518,WX=519,b5=35044,x5=35048,g5=35040,p5=35045,l5=35049,d5=35041,u5=35046,m5=35050,c5=35042,n5="100",xW="300 es",gW=2000,s5=2001,i5={COMPUTE:"compute",RENDER:"render"},o5={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},a5={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},r5={TEXTURE_COMPARE:"depthTextureCompare"};function t5(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var e5={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function j7(J,Q){return new e5[J](Q)}function HX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function v7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function YX(){let J=v7("canvas");return J.style.display="block",J}var ZY={},L8=null;function Jq(J){L8=J}function Qq(){return L8}function k6(...J){let Q="THREE."+J.shift();if(L8)L8("log",Q,...J);else console.log(Q,...J)}function KX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function E0(...J){J=KX(J);let Q="THREE."+J.shift();if(L8)L8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function j0(...J){J=KX(J);let Q="THREE."+J.shift();if(L8)L8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function L6(...J){let Q=J.join(" ");if(Q in ZY)return;ZY[Q]=!0,E0(...J)}function XX(J,Q,$){return new Promise(function(Z,W){function H(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(H,$);break;default:Z()}}setTimeout(H,$)})}var UX={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};class I9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let W=Z.indexOf(Q);if(W!==-1)Z.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let W=0,H=Z.length;W<H;W++)Z[W].call(this,J);J.target=null}}}var pJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],WY=1234567,s8=Math.PI/180,i8=180/Math.PI;function W9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(pJ[J&255]+pJ[J>>8&255]+pJ[J>>16&255]+pJ[J>>24&255]+"-"+pJ[Q&255]+pJ[Q>>8&255]+"-"+pJ[Q>>16&15|64]+pJ[Q>>24&255]+"-"+pJ[$&63|128]+pJ[$>>8&255]+"-"+pJ[$>>16&255]+pJ[$>>24&255]+pJ[Z&255]+pJ[Z>>8&255]+pJ[Z>>16&255]+pJ[Z>>24&255]).toLowerCase()}function l0(J,Q,$){return Math.max(Q,Math.min($,J))}function pW(J,Q){return(J%Q+Q)%Q}function $q(J,Q,$,Z,W){return Z+(J-Q)*(W-Z)/($-Q)}function Zq(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function F6(J,Q,$){return(1-$)*J+$*Q}function Wq(J,Q,$,Z){return F6(J,Q,1-Math.exp(-$*Z))}function Hq(J,Q=1){return Q-Math.abs(pW(J,Q*2)-Q)}function Yq(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function Kq(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function Xq(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function Uq(J,Q){return J+Math.random()*(Q-J)}function Gq(J){return J*(0.5-Math.random())}function qq(J){if(J!==void 0)WY=J;let Q=WY+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function Eq(J){return J*s8}function Nq(J){return J*i8}function Fq(J){return(J&J-1)===0&&J!==0}function Oq(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function Rq(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function kq(J,Q,$,Z,W){let{cos:H,sin:Y}=Math,K=H($/2),X=Y($/2),U=H((Q+Z)/2),G=Y((Q+Z)/2),E=H((Q-Z)/2),q=Y((Q-Z)/2),N=H((Z-Q)/2),R=Y((Z-Q)/2);switch(W){case"XYX":J.set(K*G,X*E,X*q,K*U);break;case"YZY":J.set(X*q,K*G,X*E,K*U);break;case"ZXZ":J.set(X*E,X*q,K*G,K*U);break;case"XZX":J.set(K*G,X*R,X*N,K*U);break;case"YXY":J.set(X*N,K*G,X*R,K*U);break;case"ZYZ":J.set(X*R,X*N,K*G,K*U);break;default:E0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function nJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function o0(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var P6={DEG2RAD:s8,RAD2DEG:i8,generateUUID:W9,clamp:l0,euclideanModulo:pW,mapLinear:$q,inverseLerp:Zq,lerp:F6,damp:Wq,pingpong:Hq,smoothstep:Yq,smootherstep:Kq,randInt:Xq,randFloat:Uq,randFloatSpread:Gq,seededRandom:qq,degToRad:Eq,radToDeg:Nq,isPowerOfTwo:Fq,ceilPowerOfTwo:Oq,floorPowerOfTwo:Rq,setQuaternionFromProperEuler:kq,normalize:o0,denormalize:nJ};class s{constructor(J=0,Q=0){s.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=l0(this.x,J.x,Q.x),this.y=l0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=l0(this.x,J,Q),this.y=l0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(l0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(l0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=this.x-J.x,H=this.y-J.y;return this.x=W*$-H*Z+J.x,this.y=W*Z+H*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class VJ{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,W,H,Y){let K=$[Z+0],X=$[Z+1],U=$[Z+2],G=$[Z+3],E=W[H+0],q=W[H+1],N=W[H+2],R=W[H+3];if(G!==R||K!==E||X!==q||U!==N){let k=K*E+X*q+U*N+G*R;if(k<0)E=-E,q=-q,N=-N,R=-R,k=-k;let O=1-Y;if(k<0.9995){let F=Math.acos(k),D=Math.sin(F);O=Math.sin(O*F)/D,Y=Math.sin(Y*F)/D,K=K*O+E*Y,X=X*O+q*Y,U=U*O+N*Y,G=G*O+R*Y}else{K=K*O+E*Y,X=X*O+q*Y,U=U*O+N*Y,G=G*O+R*Y;let F=1/Math.sqrt(K*K+X*X+U*U+G*G);K*=F,X*=F,U*=F,G*=F}}J[Q]=K,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,Z,W,H){let Y=$[Z],K=$[Z+1],X=$[Z+2],U=$[Z+3],G=W[H],E=W[H+1],q=W[H+2],N=W[H+3];return J[Q]=Y*N+U*G+K*q-X*E,J[Q+1]=K*N+U*E+X*G-Y*q,J[Q+2]=X*N+U*q+Y*E-K*G,J[Q+3]=U*N-Y*G-K*E-X*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:W,_order:H}=J,Y=Math.cos,K=Math.sin,X=Y($/2),U=Y(Z/2),G=Y(W/2),E=K($/2),q=K(Z/2),N=K(W/2);switch(H){case"XYZ":this._x=E*U*G+X*q*N,this._y=X*q*G-E*U*N,this._z=X*U*N+E*q*G,this._w=X*U*G-E*q*N;break;case"YXZ":this._x=E*U*G+X*q*N,this._y=X*q*G-E*U*N,this._z=X*U*N-E*q*G,this._w=X*U*G+E*q*N;break;case"ZXY":this._x=E*U*G-X*q*N,this._y=X*q*G+E*U*N,this._z=X*U*N+E*q*G,this._w=X*U*G-E*q*N;break;case"ZYX":this._x=E*U*G-X*q*N,this._y=X*q*G+E*U*N,this._z=X*U*N-E*q*G,this._w=X*U*G+E*q*N;break;case"YZX":this._x=E*U*G+X*q*N,this._y=X*q*G+E*U*N,this._z=X*U*N-E*q*G,this._w=X*U*G-E*q*N;break;case"XZY":this._x=E*U*G-X*q*N,this._y=X*q*G-E*U*N,this._z=X*U*N+E*q*G,this._w=X*U*G+E*q*N;break;default:E0("Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],W=Q[8],H=Q[1],Y=Q[5],K=Q[9],X=Q[2],U=Q[6],G=Q[10],E=$+Y+G;if(E>0){let q=0.5/Math.sqrt(E+1);this._w=0.25/q,this._x=(U-K)*q,this._y=(W-X)*q,this._z=(H-Z)*q}else if($>Y&&$>G){let q=2*Math.sqrt(1+$-Y-G);this._w=(U-K)/q,this._x=0.25*q,this._y=(Z+H)/q,this._z=(W+X)/q}else if(Y>G){let q=2*Math.sqrt(1+Y-$-G);this._w=(W-X)/q,this._x=(Z+H)/q,this._y=0.25*q,this._z=(K+U)/q}else{let q=2*Math.sqrt(1+G-$-Y);this._w=(H-Z)/q,this._x=(W+X)/q,this._y=(K+U)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(l0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:W,_w:H}=J,Y=Q._x,K=Q._y,X=Q._z,U=Q._w;return this._x=$*U+H*Y+Z*X-W*K,this._y=Z*U+H*K+W*Y-$*X,this._z=W*U+H*X+$*K-Z*Y,this._w=H*U-$*Y-Z*K-W*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:W,_w:H}=J,Y=this.dot(J);if(Y<0)$=-$,Z=-Z,W=-W,H=-H,Y=-Y;let K=1-Q;if(Y<0.9995){let X=Math.acos(Y),U=Math.sin(X);K=Math.sin(K*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*K+$*Q,this._y=this._y*K+Z*Q,this._z=this._z*K+W*Q,this._w=this._w*K+H*Q,this._onChangeCallback()}else this._x=this._x*K+$*Q,this._y=this._y*K+Z*Q,this._z=this._z*K+W*Q,this._w=this._w*K+H*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),W=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(J=0,Q=0,$=0){P.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(HY.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(HY.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6]*Z,this.y=W[1]*Q+W[4]*$+W[7]*Z,this.z=W[2]*Q+W[5]*$+W[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements,H=1/(W[3]*Q+W[7]*$+W[11]*Z+W[15]);return this.x=(W[0]*Q+W[4]*$+W[8]*Z+W[12])*H,this.y=(W[1]*Q+W[5]*$+W[9]*Z+W[13])*H,this.z=(W[2]*Q+W[6]*$+W[10]*Z+W[14])*H,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,W=J.x,H=J.y,Y=J.z,K=J.w,X=2*(H*Z-Y*$),U=2*(Y*Q-W*Z),G=2*(W*$-H*Q);return this.x=Q+K*X+H*G-Y*U,this.y=$+K*U+Y*X-W*G,this.z=Z+K*G+W*U-H*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z,this.y=W[1]*Q+W[5]*$+W[9]*Z,this.z=W[2]*Q+W[6]*$+W[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=l0(this.x,J.x,Q.x),this.y=l0(this.y,J.y,Q.y),this.z=l0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=l0(this.x,J,Q),this.y=l0(this.y,J,Q),this.z=l0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(l0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:W}=J,H=Q.x,Y=Q.y,K=Q.z;return this.x=Z*K-W*Y,this.y=W*H-$*K,this.z=$*Y-Z*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return r$.copy(this).projectOnVector(J),this.sub(r$)}reflect(J){return this.sub(r$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(l0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var r$=new P,HY=new VJ;class n0{constructor(J,Q,$,Z,W,H,Y,K,X){if(n0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,H,Y,K,X)}set(J,Q,$,Z,W,H,Y,K,X){let U=this.elements;return U[0]=J,U[1]=Z,U[2]=Y,U[3]=Q,U[4]=W,U[5]=K,U[6]=$,U[7]=H,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,H=$[0],Y=$[3],K=$[6],X=$[1],U=$[4],G=$[7],E=$[2],q=$[5],N=$[8],R=Z[0],k=Z[3],O=Z[6],F=Z[1],D=Z[4],L=Z[7],V=Z[2],A=Z[5],w=Z[8];return W[0]=H*R+Y*F+K*V,W[3]=H*k+Y*D+K*A,W[6]=H*O+Y*L+K*w,W[1]=X*R+U*F+G*V,W[4]=X*k+U*D+G*A,W[7]=X*O+U*L+G*w,W[2]=E*R+q*F+N*V,W[5]=E*k+q*D+N*A,W[8]=E*O+q*L+N*w,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],H=J[4],Y=J[5],K=J[6],X=J[7],U=J[8];return Q*H*U-Q*Y*X-$*W*U+$*Y*K+Z*W*X-Z*H*K}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],H=J[4],Y=J[5],K=J[6],X=J[7],U=J[8],G=U*H-Y*X,E=Y*K-U*W,q=X*W-H*K,N=Q*G+$*E+Z*q;if(N===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/N;return J[0]=G*R,J[1]=(Z*X-U*$)*R,J[2]=(Y*$-Z*H)*R,J[3]=E*R,J[4]=(U*Q-Z*K)*R,J[5]=(Z*W-Y*Q)*R,J[6]=q*R,J[7]=($*K-X*Q)*R,J[8]=(H*Q-$*W)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,W,H,Y){let K=Math.cos(W),X=Math.sin(W);return this.set($*K,$*X,-$*(K*H+X*Y)+H+J,-Z*X,Z*K,-Z*(-X*H+K*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(t$.makeScale(J,Q)),this}rotate(J){return this.premultiply(t$.makeRotation(-J)),this}translate(J,Q){return this.premultiply(t$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var t$=new n0,YY=new n0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),KY=new n0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Lq(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,H,Y){if(this.enabled===!1||H===Y||!H||!Y)return W;if(this.spaces[H].transfer==="srgb")W.r=t9(W.r),W.g=t9(W.g),W.b=t9(W.b);if(this.spaces[H].primaries!==this.spaces[Y].primaries)W.applyMatrix3(this.spaces[H].toXYZ),W.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")W.r=y7(W.r),W.g=y7(W.g),W.b=y7(W.b);return W},workingToColorSpace:function(W,H){return this.convert(W,this.workingColorSpace,H)},colorSpaceToWorking:function(W,H){return this.convert(W,H,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,H=this.workingColorSpace){return W.fromArray(this.spaces[H].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,H,Y){return W.copy(this.spaces[H].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(W,H){return L6("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(W,H)},toWorkingColorSpace:function(W,H){return L6("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(W,H)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:YY,fromXYZ:KY,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:YY,fromXYZ:KY,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var e0=Lq();function t9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function y7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var E7;class lW{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(E7===void 0)E7=v7("canvas");E7.width=J.width,E7.height=J.height;let Z=E7.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=E7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=v7("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),W=Z.data;for(let H=0;H<W.length;H++)W[H]=t9(W[H]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(t9(Q[$]/255)*255);else Q[$]=t9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return E0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var Dq=0;class r9{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dq++}),this.uuid=W9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let W;if(Array.isArray(Z)){W=[];for(let H=0,Y=Z.length;H<Y;H++)if(Z[H].isDataTexture)W.push(e$(Z[H].image));else W.push(e$(Z[H]))}else W=e$(Z);$.url=W}if(!Q)J.images[this.uuid]=$;return $}}function e$(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return lW.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return E0("Texture: Unable to serialize Texture."),{}}var Mq=0,JZ=new P;class kJ extends I9{constructor(J=kJ.DEFAULT_IMAGE,Q=kJ.DEFAULT_MAPPING,$=1001,Z=1001,W=1006,H=1008,Y=1023,K=1009,X=kJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Mq++}),this.uuid=W9(),this.name="",this.source=new r9(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=W,this.minFilter=H,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=K,this.offset=new s(0,0),this.repeat=new s(1,1),this.center=new s(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new n0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(JZ).x}get height(){return this.source.getSize(JZ).y}get depth(){return this.source.getSize(JZ).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){E0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){E0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}kJ.DEFAULT_IMAGE=null;kJ.DEFAULT_MAPPING=300;kJ.DEFAULT_ANISOTROPY=1;class FJ{constructor(J=0,Q=0,$=0,Z=1){FJ.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*$+H[8]*Z+H[12]*W,this.y=H[1]*Q+H[5]*$+H[9]*Z+H[13]*W,this.z=H[2]*Q+H[6]*$+H[10]*Z+H[14]*W,this.w=H[3]*Q+H[7]*$+H[11]*Z+H[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,W,H=0.01,Y=0.1,K=J.elements,X=K[0],U=K[4],G=K[8],E=K[1],q=K[5],N=K[9],R=K[2],k=K[6],O=K[10];if(Math.abs(U-E)<0.01&&Math.abs(G-R)<0.01&&Math.abs(N-k)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+R)<0.1&&Math.abs(N+k)<0.1&&Math.abs(X+q+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let D=(X+1)/2,L=(q+1)/2,V=(O+1)/2,A=(U+E)/4,w=(G+R)/4,I=(N+k)/4;if(D>L&&D>V)if(D<0.01)$=0,Z=0.707106781,W=0.707106781;else $=Math.sqrt(D),Z=A/$,W=w/$;else if(L>V)if(L<0.01)$=0.707106781,Z=0,W=0.707106781;else Z=Math.sqrt(L),$=A/Z,W=I/Z;else if(V<0.01)$=0.707106781,Z=0.707106781,W=0;else W=Math.sqrt(V),$=w/W,Z=I/W;return this.set($,Z,W,Q),this}let F=Math.sqrt((k-N)*(k-N)+(G-R)*(G-R)+(E-U)*(E-U));if(Math.abs(F)<0.001)F=1;return this.x=(k-N)/F,this.y=(G-R)/F,this.z=(E-U)/F,this.w=Math.acos((X+q+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=l0(this.x,J.x,Q.x),this.y=l0(this.y,J.y,Q.y),this.z=l0(this.z,J.z,Q.z),this.w=l0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=l0(this.x,J,Q),this.y=l0(this.y,J,Q),this.z=l0(this.z,J,Q),this.w=l0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(l0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class H$ extends I9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new FJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new FJ(0,0,J,Q),this.textures=[];let Z={width:J,height:Q,depth:$.depth},W=new kJ(Z),H=$.count;for(let Y=0;Y<H;Y++)this.textures[Y]=W.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,W=this.textures.length;Z<W;Z++)if(this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$,this.textures[Z].isData3DTexture!==!0)this.textures[Z].isArrayTexture=this.textures[Z].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new r9(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tJ extends H${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class A6 extends kJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class GX extends tJ{constructor(J=1,Q=1,$=1,Z={}){super(J,Q,Z);this.isWebGLArrayRenderTarget=!0,this.depth=$,this.texture=new A6(null,J,Q,$),this._setTextureOptions(Z),this.texture.isRenderTargetTexture=!0}}class T6 extends kJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qX extends tJ{constructor(J=1,Q=1,$=1,Z={}){super(J,Q,Z);this.isWebGL3DRenderTarget=!0,this.depth=$,this.texture=new T6(null,J,Q,$),this._setTextureOptions(Z),this.texture.isRenderTargetTexture=!0}}class h0{constructor(J,Q,$,Z,W,H,Y,K,X,U,G,E,q,N,R,k){if(h0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,H,Y,K,X,U,G,E,q,N,R,k)}set(J,Q,$,Z,W,H,Y,K,X,U,G,E,q,N,R,k){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=Z,O[1]=W,O[5]=H,O[9]=Y,O[13]=K,O[2]=X,O[6]=U,O[10]=G,O[14]=E,O[3]=q,O[7]=N,O[11]=R,O[15]=k,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinant()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinant()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/N7.setFromMatrixColumn(J,0).length(),W=1/N7.setFromMatrixColumn(J,1).length(),H=1/N7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*W,Q[5]=$[5]*W,Q[6]=$[6]*W,Q[7]=0,Q[8]=$[8]*H,Q[9]=$[9]*H,Q[10]=$[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z,H=Math.cos($),Y=Math.sin($),K=Math.cos(Z),X=Math.sin(Z),U=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let E=H*U,q=H*G,N=Y*U,R=Y*G;Q[0]=K*U,Q[4]=-K*G,Q[8]=X,Q[1]=q+N*X,Q[5]=E-R*X,Q[9]=-Y*K,Q[2]=R-E*X,Q[6]=N+q*X,Q[10]=H*K}else if(J.order==="YXZ"){let E=K*U,q=K*G,N=X*U,R=X*G;Q[0]=E+R*Y,Q[4]=N*Y-q,Q[8]=H*X,Q[1]=H*G,Q[5]=H*U,Q[9]=-Y,Q[2]=q*Y-N,Q[6]=R+E*Y,Q[10]=H*K}else if(J.order==="ZXY"){let E=K*U,q=K*G,N=X*U,R=X*G;Q[0]=E-R*Y,Q[4]=-H*G,Q[8]=N+q*Y,Q[1]=q+N*Y,Q[5]=H*U,Q[9]=R-E*Y,Q[2]=-H*X,Q[6]=Y,Q[10]=H*K}else if(J.order==="ZYX"){let E=H*U,q=H*G,N=Y*U,R=Y*G;Q[0]=K*U,Q[4]=N*X-q,Q[8]=E*X+R,Q[1]=K*G,Q[5]=R*X+E,Q[9]=q*X-N,Q[2]=-X,Q[6]=Y*K,Q[10]=H*K}else if(J.order==="YZX"){let E=H*K,q=H*X,N=Y*K,R=Y*X;Q[0]=K*U,Q[4]=R-E*G,Q[8]=N*G+q,Q[1]=G,Q[5]=H*U,Q[9]=-Y*U,Q[2]=-X*U,Q[6]=q*G+N,Q[10]=E-R*G}else if(J.order==="XZY"){let E=H*K,q=H*X,N=Y*K,R=Y*X;Q[0]=K*U,Q[4]=-G,Q[8]=X*U,Q[1]=E*G+R,Q[5]=H*U,Q[9]=q*G-N,Q[2]=N*G-q,Q[6]=Y*U,Q[10]=R*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(Vq,J,Bq)}lookAt(J,Q,$){let Z=this.elements;if($9.subVectors(J,Q),$9.lengthSq()===0)$9.z=1;if($9.normalize(),G8.crossVectors($,$9),G8.lengthSq()===0){if(Math.abs($.z)===1)$9.x+=0.0001;else $9.z+=0.0001;$9.normalize(),G8.crossVectors($,$9)}return G8.normalize(),QQ.crossVectors($9,G8),Z[0]=G8.x,Z[4]=QQ.x,Z[8]=$9.x,Z[1]=G8.y,Z[5]=QQ.y,Z[9]=$9.y,Z[2]=G8.z,Z[6]=QQ.z,Z[10]=$9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,H=$[0],Y=$[4],K=$[8],X=$[12],U=$[1],G=$[5],E=$[9],q=$[13],N=$[2],R=$[6],k=$[10],O=$[14],F=$[3],D=$[7],L=$[11],V=$[15],A=Z[0],w=Z[4],I=Z[8],M=Z[12],_=Z[1],b=Z[5],S=Z[9],h=Z[13],u=Z[2],v=Z[6],c=Z[10],x=Z[14],l=Z[3],Q0=Z[7],$0=Z[11],U0=Z[15];return W[0]=H*A+Y*_+K*u+X*l,W[4]=H*w+Y*b+K*v+X*Q0,W[8]=H*I+Y*S+K*c+X*$0,W[12]=H*M+Y*h+K*x+X*U0,W[1]=U*A+G*_+E*u+q*l,W[5]=U*w+G*b+E*v+q*Q0,W[9]=U*I+G*S+E*c+q*$0,W[13]=U*M+G*h+E*x+q*U0,W[2]=N*A+R*_+k*u+O*l,W[6]=N*w+R*b+k*v+O*Q0,W[10]=N*I+R*S+k*c+O*$0,W[14]=N*M+R*h+k*x+O*U0,W[3]=F*A+D*_+L*u+V*l,W[7]=F*w+D*b+L*v+V*Q0,W[11]=F*I+D*S+L*c+V*$0,W[15]=F*M+D*h+L*x+V*U0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[12],H=J[1],Y=J[5],K=J[9],X=J[13],U=J[2],G=J[6],E=J[10],q=J[14],N=J[3],R=J[7],k=J[11],O=J[15],F=K*q-X*E,D=Y*q-X*G,L=Y*E-K*G,V=H*q-X*U,A=H*E-K*U,w=H*G-Y*U;return Q*(R*F-k*D+O*L)-$*(N*F-k*V+O*A)+Z*(N*D-R*V+O*w)-W*(N*L-R*A+k*w)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],H=J[4],Y=J[5],K=J[6],X=J[7],U=J[8],G=J[9],E=J[10],q=J[11],N=J[12],R=J[13],k=J[14],O=J[15],F=Q*Y-$*H,D=Q*K-Z*H,L=Q*X-W*H,V=$*K-Z*Y,A=$*X-W*Y,w=Z*X-W*K,I=U*R-G*N,M=U*k-E*N,_=U*O-q*N,b=G*k-E*R,S=G*O-q*R,h=E*O-q*k,u=F*h-D*S+L*b+V*_-A*M+w*I;if(u===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/u;return J[0]=(Y*h-K*S+X*b)*v,J[1]=(Z*S-$*h-W*b)*v,J[2]=(R*w-k*A+O*V)*v,J[3]=(E*A-G*w-q*V)*v,J[4]=(K*_-H*h-X*M)*v,J[5]=(Q*h-Z*_+W*M)*v,J[6]=(k*L-N*w-O*D)*v,J[7]=(U*w-E*L+q*D)*v,J[8]=(H*S-Y*_+X*I)*v,J[9]=($*_-Q*S-W*I)*v,J[10]=(N*A-R*L+O*F)*v,J[11]=(G*L-U*A-q*F)*v,J[12]=(Y*M-H*b-K*I)*v,J[13]=(Q*b-$*M+Z*I)*v,J[14]=(R*D-N*V-k*F)*v,J[15]=(U*V-G*D+E*F)*v,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=W,Q[1]*=$,Q[5]*=Z,Q[9]*=W,Q[2]*=$,Q[6]*=Z,Q[10]*=W,Q[3]*=$,Q[7]*=Z,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=1-$,H=J.x,Y=J.y,K=J.z,X=W*H,U=W*Y;return this.set(X*H+$,X*Y-Z*K,X*K+Z*Y,0,X*Y+Z*K,U*Y+$,U*K-Z*H,0,X*K-Z*Y,U*K+Z*H,W*K*K+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,W,H){return this.set(1,$,W,0,J,1,H,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,W=Q._x,H=Q._y,Y=Q._z,K=Q._w,X=W+W,U=H+H,G=Y+Y,E=W*X,q=W*U,N=W*G,R=H*U,k=H*G,O=Y*G,F=K*X,D=K*U,L=K*G,V=$.x,A=$.y,w=$.z;return Z[0]=(1-(R+O))*V,Z[1]=(q+L)*V,Z[2]=(N-D)*V,Z[3]=0,Z[4]=(q-L)*A,Z[5]=(1-(E+O))*A,Z[6]=(k+F)*A,Z[7]=0,Z[8]=(N+D)*w,Z[9]=(k-F)*w,Z[10]=(1-(E+R))*w,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let W=this.determinant();if(W===0)return $.set(1,1,1),Q.identity(),this;let H=N7.set(Z[0],Z[1],Z[2]).length(),Y=N7.set(Z[4],Z[5],Z[6]).length(),K=N7.set(Z[8],Z[9],Z[10]).length();if(W<0)H=-H;R9.copy(this);let X=1/H,U=1/Y,G=1/K;return R9.elements[0]*=X,R9.elements[1]*=X,R9.elements[2]*=X,R9.elements[4]*=U,R9.elements[5]*=U,R9.elements[6]*=U,R9.elements[8]*=G,R9.elements[9]*=G,R9.elements[10]*=G,Q.setFromRotationMatrix(R9),$.x=H,$.y=Y,$.z=K,this}makePerspective(J,Q,$,Z,W,H,Y=2000,K=!1){let X=this.elements,U=2*W/(Q-J),G=2*W/($-Z),E=(Q+J)/(Q-J),q=($+Z)/($-Z),N,R;if(K)N=W/(H-W),R=H*W/(H-W);else if(Y===2000)N=-(H+W)/(H-W),R=-2*H*W/(H-W);else if(Y===2001)N=-H/(H-W),R=-H*W/(H-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=G,X[9]=q,X[13]=0,X[2]=0,X[6]=0,X[10]=N,X[14]=R,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,W,H,Y=2000,K=!1){let X=this.elements,U=2/(Q-J),G=2/($-Z),E=-(Q+J)/(Q-J),q=-($+Z)/($-Z),N,R;if(K)N=1/(H-W),R=H/(H-W);else if(Y===2000)N=-2/(H-W),R=-(H+W)/(H-W);else if(Y===2001)N=-1/(H-W),R=-W/(H-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=G,X[9]=0,X[13]=q,X[2]=0,X[6]=0,X[10]=N,X[14]=R,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var N7=new P,R9=new h0,Vq=new P(0,0,0),Bq=new P(1,1,1),G8=new P,QQ=new P,$9=new P,XY=new h0,UY=new VJ;class H9{constructor(J=0,Q=0,$=0,Z=H9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,W=Z[0],H=Z[4],Y=Z[8],K=Z[1],X=Z[5],U=Z[9],G=Z[2],E=Z[6],q=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(l0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,q),this._z=Math.atan2(-H,W);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-l0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,q),this._z=Math.atan2(K,X);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(l0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,q),this._z=Math.atan2(-H,X);else this._y=0,this._z=Math.atan2(K,W);break;case"ZYX":if(this._y=Math.asin(-l0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,q),this._z=Math.atan2(K,W);else this._x=0,this._z=Math.atan2(-H,X);break;case"YZX":if(this._z=Math.asin(l0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(Y,q);break;case"XZY":if(this._z=Math.asin(-l0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(Y,W);else this._x=Math.atan2(-U,q),this._y=0;break;default:E0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return XY.makeRotationFromQuaternion(J),this.setFromRotationMatrix(XY,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return UY.setFromEuler(this),this.setFromQuaternion(UY,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}H9.DEFAULT_ORDER="XYZ";class S6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var zq=0,GY=new P,F7=new VJ,m9=new h0,$Q=new P,Q6=new P,Cq=new P,wq=new VJ,qY=new P(1,0,0),EY=new P(0,1,0),NY=new P(0,0,1),FY={type:"added"},Iq={type:"removed"},O7={type:"childadded",child:null},QZ={type:"childremoved",child:null};class JJ extends I9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:zq++}),this.uuid=W9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=JJ.DEFAULT_UP.clone();let J=new P,Q=new H9,$=new VJ,Z=new P(1,1,1);function W(){$.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(W),$._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new h0},normalMatrix:{value:new n0}}),this.matrix=new h0,this.matrixWorld=new h0,this.matrixAutoUpdate=JJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=JJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new S6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return F7.setFromAxisAngle(J,Q),this.quaternion.multiply(F7),this}rotateOnWorldAxis(J,Q){return F7.setFromAxisAngle(J,Q),this.quaternion.premultiply(F7),this}rotateX(J){return this.rotateOnAxis(qY,J)}rotateY(J){return this.rotateOnAxis(EY,J)}rotateZ(J){return this.rotateOnAxis(NY,J)}translateOnAxis(J,Q){return GY.copy(J).applyQuaternion(this.quaternion),this.position.add(GY.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(qY,J)}translateY(J){return this.translateOnAxis(EY,J)}translateZ(J){return this.translateOnAxis(NY,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(m9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)$Q.copy(J);else $Q.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),Q6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)m9.lookAt(Q6,$Q,this.up);else m9.lookAt($Q,Q6,this.up);if(this.quaternion.setFromRotationMatrix(m9),Z)m9.extractRotation(Z.matrixWorld),F7.setFromRotationMatrix(m9),this.quaternion.premultiply(F7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return j0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(FY),O7.child=J,this.dispatchEvent(O7),O7.child=null;else j0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(Iq),QZ.child=J,this.dispatchEvent(QZ),QZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),m9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),m9.multiply(J.parent.matrixWorld);return J.applyMatrix4(m9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(FY),O7.child=J,this.dispatchEvent(O7),O7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let H=this.children[$].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let W=0,H=Z.length;W<H;W++)Z[W].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Q6,J,Cq),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Q6,wq,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*$-W[8]*Z,W[13]+=$-W[1]*Q-W[5]*$-W[9]*Z,W[14]+=Z-W[2]*Q-W[6]*$-W[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let W=0,H=Z.length;W<H;W++)Z[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(this.static!==!1)Z.static=this.static;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function W(Y,K){if(Y[K.uuid]===void 0)Y[K.uuid]=K.toJSON(J);return K.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=W(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let K=Y.shapes;if(Array.isArray(K))for(let X=0,U=K.length;X<U;X++){let G=K[X];W(J.shapes,G)}else W(J.shapes,K)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let K=0,X=this.material.length;K<X;K++)Y.push(W(J.materials,this.material[K]));Z.material=Y}else Z.material=W(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let K=this.animations[Y];Z.animations.push(W(J.animations,K))}}if(Q){let Y=H(J.geometries),K=H(J.materials),X=H(J.textures),U=H(J.images),G=H(J.shapes),E=H(J.skeletons),q=H(J.animations),N=H(J.nodes);if(Y.length>0)$.geometries=Y;if(K.length>0)$.materials=K;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(q.length>0)$.animations=q;if(N.length>0)$.nodes=N}return $.object=Z,$;function H(Y){let K=[];for(let X in Y){let U=Y[X];delete U.metadata,K.push(U)}return K}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),J.pivot!==null)this.pivot=J.pivot.clone();if(this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}JJ.DEFAULT_UP=new P(0,1,0);JJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;JJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class M9 extends JJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var _q={type:"move"};class j6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new M9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new M9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new M9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,W=null,H=null,Y=this._targetRay,K=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){H=!0;for(let R of J.hand.values()){let k=Q.getJointPose(R,$),O=this._getHandJoint(X,R);if(k!==null)O.matrix.fromArray(k.transform.matrix),O.matrix.decompose(O.position,O.rotation,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=k.radius;O.visible=k!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],E=U.position.distanceTo(G.position),q=0.02,N=0.005;if(X.inputState.pinching&&E>q+N)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=q-N)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(K!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,$),W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&W!==null)Z=W;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(_q)}}}if(Y!==null)Y.visible=Z!==null;if(K!==null)K.visible=W!==null;if(X!==null)X.visible=H!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new M9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var EX={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},q8={h:0,s:0,l:0},ZQ={h:0,s:0,l:0};function $Z(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class F0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,e0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=e0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,e0.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=e0.workingColorSpace){if(J=pW(J,1),Q=l0(Q,0,1),$=l0($,0,1),Q===0)this.r=this.g=this.b=$;else{let W=$<=0.5?$*(1+Q):$+Q-$*Q,H=2*$-W;this.r=$Z(H,W,J+0.3333333333333333),this.g=$Z(H,W,J),this.b=$Z(H,W,J-0.3333333333333333)}return e0.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(W){if(W===void 0)return;if(parseFloat(W)<1)E0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,H=Z[1],Y=Z[2];switch(H){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:E0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Z[1],H=W.length;if(H===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt(W,16),Q);else E0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=EX[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else E0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=t9(J.r),this.g=t9(J.g),this.b=t9(J.b),this}copyLinearToSRGB(J){return this.r=y7(J.r),this.g=y7(J.g),this.b=y7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return e0.workingToColorSpace(lJ.copy(this),J),Math.round(l0(lJ.r*255,0,255))*65536+Math.round(l0(lJ.g*255,0,255))*256+Math.round(l0(lJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=e0.workingColorSpace){e0.workingToColorSpace(lJ.copy(this),Q);let{r:$,g:Z,b:W}=lJ,H=Math.max($,Z,W),Y=Math.min($,Z,W),K,X,U=(Y+H)/2;if(Y===H)K=0,X=0;else{let G=H-Y;switch(X=U<=0.5?G/(H+Y):G/(2-H-Y),H){case $:K=(Z-W)/G+(Z<W?6:0);break;case Z:K=(W-$)/G+2;break;case W:K=($-Z)/G+4;break}K/=6}return J.h=K,J.s=X,J.l=U,J}getRGB(J,Q=e0.workingColorSpace){return e0.workingToColorSpace(lJ.copy(this),Q),J.r=lJ.r,J.g=lJ.g,J.b=lJ.b,J}getStyle(J="srgb"){e0.workingToColorSpace(lJ.copy(this),J);let{r:Q,g:$,b:Z}=lJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(q8),this.setHSL(q8.h+J,q8.s+Q,q8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(q8),J.getHSL(ZQ);let $=F6(q8.h,ZQ.h,Q),Z=F6(q8.s,ZQ.s,Q),W=F6(q8.l,ZQ.l,Q);return this.setHSL($,Z,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*$+W[6]*Z,this.g=W[1]*Q+W[4]*$+W[7]*Z,this.b=W[2]*Q+W[5]*$+W[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var lJ=new F0;F0.NAMES=EX;class Y${constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new F0(J),this.density=Q}clone(){return new Y$(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class K${constructor(J,Q=1,$=1000){this.isFog=!0,this.name="",this.color=new F0(J),this.near=Q,this.far=$}clone(){return new K$(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class y6 extends JJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new H9,this.environmentIntensity=1,this.environmentRotation=new H9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var k9=new P,c9=new P,ZZ=new P,n9=new P,R7=new P,k7=new P,OY=new P,WZ=new P,HZ=new P,YZ=new P,KZ=new FJ,XZ=new FJ,UZ=new FJ;class rJ{constructor(J=new P,Q=new P,$=new P){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),k9.subVectors(J,Q),Z.cross(k9);let W=Z.lengthSq();if(W>0)return Z.multiplyScalar(1/Math.sqrt(W));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,W){k9.subVectors(Z,Q),c9.subVectors($,Q),ZZ.subVectors(J,Q);let H=k9.dot(k9),Y=k9.dot(c9),K=k9.dot(ZZ),X=c9.dot(c9),U=c9.dot(ZZ),G=H*X-Y*Y;if(G===0)return W.set(0,0,0),null;let E=1/G,q=(X*K-Y*U)*E,N=(H*U-Y*K)*E;return W.set(1-q-N,N,q)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,n9)===null)return!1;return n9.x>=0&&n9.y>=0&&n9.x+n9.y<=1}static getInterpolation(J,Q,$,Z,W,H,Y,K){if(this.getBarycoord(J,Q,$,Z,n9)===null){if(K.x=0,K.y=0,"z"in K)K.z=0;if("w"in K)K.w=0;return null}return K.setScalar(0),K.addScaledVector(W,n9.x),K.addScaledVector(H,n9.y),K.addScaledVector(Y,n9.z),K}static getInterpolatedAttribute(J,Q,$,Z,W,H){return KZ.setScalar(0),XZ.setScalar(0),UZ.setScalar(0),KZ.fromBufferAttribute(J,Q),XZ.fromBufferAttribute(J,$),UZ.fromBufferAttribute(J,Z),H.setScalar(0),H.addScaledVector(KZ,W.x),H.addScaledVector(XZ,W.y),H.addScaledVector(UZ,W.z),H}static isFrontFacing(J,Q,$,Z){return k9.subVectors($,Q),c9.subVectors(J,Q),k9.cross(c9).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return k9.subVectors(this.c,this.b),c9.subVectors(this.a,this.b),k9.cross(c9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return rJ.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return rJ.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,W){return rJ.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,W)}containsPoint(J){return rJ.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return rJ.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,W=this.c,H,Y;R7.subVectors(Z,$),k7.subVectors(W,$),WZ.subVectors(J,$);let K=R7.dot(WZ),X=k7.dot(WZ);if(K<=0&&X<=0)return Q.copy($);HZ.subVectors(J,Z);let U=R7.dot(HZ),G=k7.dot(HZ);if(U>=0&&G<=U)return Q.copy(Z);let E=K*G-U*X;if(E<=0&&K>=0&&U<=0)return H=K/(K-U),Q.copy($).addScaledVector(R7,H);YZ.subVectors(J,W);let q=R7.dot(YZ),N=k7.dot(YZ);if(N>=0&&q<=N)return Q.copy(W);let R=q*X-K*N;if(R<=0&&X>=0&&N<=0)return Y=X/(X-N),Q.copy($).addScaledVector(k7,Y);let k=U*N-q*G;if(k<=0&&G-U>=0&&q-N>=0)return OY.subVectors(W,Z),Y=(G-U)/(G-U+(q-N)),Q.copy(Z).addScaledVector(OY,Y);let O=1/(k+R+E);return H=R*O,Y=E*O,Q.copy($).addScaledVector(R7,H).addScaledVector(k7,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class AJ{constructor(J=new P(1/0,1/0,1/0),Q=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(L9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(L9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=L9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let W=$.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let H=0,Y=W.count;H<Y;H++){if(J.isMesh===!0)J.getVertexPosition(H,L9);else L9.fromBufferAttribute(W,H);L9.applyMatrix4(J.matrixWorld),this.expandByPoint(L9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();WQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();WQ.copy($.boundingBox)}WQ.applyMatrix4(J.matrixWorld),this.union(WQ)}}let Z=J.children;for(let W=0,H=Z.length;W<H;W++)this.expandByObject(Z[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,L9),L9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter($6),HQ.subVectors(this.max,$6),L7.subVectors(J.a,$6),D7.subVectors(J.b,$6),M7.subVectors(J.c,$6),E8.subVectors(D7,L7),N8.subVectors(M7,D7),v8.subVectors(L7,M7);let Q=[0,-E8.z,E8.y,0,-N8.z,N8.y,0,-v8.z,v8.y,E8.z,0,-E8.x,N8.z,0,-N8.x,v8.z,0,-v8.x,-E8.y,E8.x,0,-N8.y,N8.x,0,-v8.y,v8.x,0];if(!GZ(Q,L7,D7,M7,HQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!GZ(Q,L7,D7,M7,HQ))return!1;return YQ.crossVectors(E8,N8),Q=[YQ.x,YQ.y,YQ.z],GZ(Q,L7,D7,M7,HQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,L9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(L9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return s9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),s9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),s9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),s9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),s9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),s9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),s9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),s9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(s9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var s9=[new P,new P,new P,new P,new P,new P,new P,new P],L9=new P,WQ=new AJ,L7=new P,D7=new P,M7=new P,E8=new P,N8=new P,v8=new P,$6=new P,HQ=new P,YQ=new P,f8=new P;function GZ(J,Q,$,Z,W){for(let H=0,Y=J.length-3;H<=Y;H+=3){f8.fromArray(J,H);let K=W.x*Math.abs(f8.x)+W.y*Math.abs(f8.y)+W.z*Math.abs(f8.z),X=Q.dot(f8),U=$.dot(f8),G=Z.dot(f8);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>K)return!1}return!0}var a9=Pq();function Pq(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),Z=new Uint32Array(512),W=new Uint32Array(512);for(let X=0;X<256;++X){let U=X-127;if(U<-27)Z[X]=0,Z[X|256]=32768,W[X]=24,W[X|256]=24;else if(U<-14)Z[X]=1024>>-U-14,Z[X|256]=1024>>-U-14|32768,W[X]=-U-1,W[X|256]=-U-1;else if(U<=15)Z[X]=U+15<<10,Z[X|256]=U+15<<10|32768,W[X]=13,W[X|256]=13;else if(U<128)Z[X]=31744,Z[X|256]=64512,W[X]=24,W[X|256]=24;else Z[X]=31744,Z[X|256]=64512,W[X]=13,W[X|256]=13}let H=new Uint32Array(2048),Y=new Uint32Array(64),K=new Uint32Array(64);for(let X=1;X<1024;++X){let U=X<<13,G=0;while((U&8388608)===0)U<<=1,G-=8388608;U&=-8388609,G+=947912704,H[X]=U|G}for(let X=1024;X<2048;++X)H[X]=939524096+(X-1024<<13);for(let X=1;X<31;++X)Y[X]=X<<23;Y[31]=1199570944,Y[32]=2147483648;for(let X=33;X<63;++X)Y[X]=2147483648+(X-32<<23);Y[63]=3347054592;for(let X=1;X<64;++X)if(X!==32)K[X]=1024;return{floatView:Q,uint32View:$,baseTable:Z,shiftTable:W,mantissaTable:H,exponentTable:Y,offsetTable:K}}function aJ(J){if(Math.abs(J)>65504)E0("DataUtils.toHalfFloat(): Value out of range.");J=l0(J,-65504,65504),a9.floatView[0]=J;let Q=a9.uint32View[0],$=Q>>23&511;return a9.baseTable[$]+((Q&8388607)>>a9.shiftTable[$])}function E6(J){let Q=J>>10;return a9.uint32View[0]=a9.mantissaTable[a9.offsetTable[Q]+(J&1023)]+a9.exponentTable[Q],a9.floatView[0]}class NX{static toHalfFloat(J){return aJ(J)}static fromHalfFloat(J){return E6(J)}}var IJ=new P,KQ=new s,Aq=0;class WJ{constructor(J,Q,$=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Aq++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,W=this.itemSize;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)KQ.fromBufferAttribute(this,Q),KQ.applyMatrix3(J),this.setXY(Q,KQ.x,KQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)IJ.fromBufferAttribute(this,Q),IJ.applyMatrix3(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)IJ.fromBufferAttribute(this,Q),IJ.applyMatrix4(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)IJ.fromBufferAttribute(this,Q),IJ.applyNormalMatrix(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)IJ.fromBufferAttribute(this,Q),IJ.transformDirection(J),this.setXYZ(Q,IJ.x,IJ.y,IJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=nJ($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=o0($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=nJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=nJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=nJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=nJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=o0(Q,this.array),$=o0($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=o0(Q,this.array),$=o0($,this.array),Z=o0(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J*=this.itemSize,this.normalized)Q=o0(Q,this.array),$=o0($,this.array),Z=o0(Z,this.array),W=o0(W,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class FX extends WJ{constructor(J,Q,$){super(new Int8Array(J),Q,$)}}class OX extends WJ{constructor(J,Q,$){super(new Uint8Array(J),Q,$)}}class RX extends WJ{constructor(J,Q,$){super(new Uint8ClampedArray(J),Q,$)}}class kX extends WJ{constructor(J,Q,$){super(new Int16Array(J),Q,$)}}class X$ extends WJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class LX extends WJ{constructor(J,Q,$){super(new Int32Array(J),Q,$)}}class U$ extends WJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class DX extends WJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$);this.isFloat16BufferAttribute=!0}getX(J){let Q=E6(this.array[J*this.itemSize]);if(this.normalized)Q=nJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize]=aJ(Q),this}getY(J){let Q=E6(this.array[J*this.itemSize+1]);if(this.normalized)Q=nJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize+1]=aJ(Q),this}getZ(J){let Q=E6(this.array[J*this.itemSize+2]);if(this.normalized)Q=nJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize+2]=aJ(Q),this}getW(J){let Q=E6(this.array[J*this.itemSize+3]);if(this.normalized)Q=nJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.array[J*this.itemSize+3]=aJ(Q),this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=o0(Q,this.array),$=o0($,this.array);return this.array[J+0]=aJ(Q),this.array[J+1]=aJ($),this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=o0(Q,this.array),$=o0($,this.array),Z=o0(Z,this.array);return this.array[J+0]=aJ(Q),this.array[J+1]=aJ($),this.array[J+2]=aJ(Z),this}setXYZW(J,Q,$,Z,W){if(J*=this.itemSize,this.normalized)Q=o0(Q,this.array),$=o0($,this.array),Z=o0(Z,this.array),W=o0(W,this.array);return this.array[J+0]=aJ(Q),this.array[J+1]=aJ($),this.array[J+2]=aJ(Z),this.array[J+3]=aJ(W),this}}class V0 extends WJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var Tq=new AJ,Z6=new P,qZ=new P;class PJ{constructor(J=new P,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else Tq.setFromPoints(J).getCenter($);let Z=0;for(let W=0,H=J.length;W<H;W++)Z=Math.max(Z,$.distanceToSquared(J[W]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;Z6.subVectors(J,this.center);let Q=Z6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(Z6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else qZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(Z6.copy(J.center).add(qZ)),this.expandByPoint(Z6.copy(J.center).sub(qZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var Sq=0,G9=new h0,EZ=new JJ,V7=new P,Z9=new AJ,W6=new AJ,vJ=new P;class d0 extends I9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sq++}),this.uuid=W9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((t5(J))?U$:X$)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let W=new n0().getNormalMatrix(J);$.applyNormalMatrix(W),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return G9.makeRotationFromQuaternion(J),this.applyMatrix4(G9),this}rotateX(J){return G9.makeRotationX(J),this.applyMatrix4(G9),this}rotateY(J){return G9.makeRotationY(J),this.applyMatrix4(G9),this}rotateZ(J){return G9.makeRotationZ(J),this.applyMatrix4(G9),this}translate(J,Q,$){return G9.makeTranslation(J,Q,$),this.applyMatrix4(G9),this}scale(J,Q,$){return G9.makeScale(J,Q,$),this.applyMatrix4(G9),this}lookAt(J){return EZ.lookAt(J),EZ.updateMatrix(),this.applyMatrix4(EZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(V7).negate(),this.translate(V7.x,V7.y,V7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,W=J.length;Z<W;Z++){let H=J[Z];$.push(H.x,H.y,H.z||0)}this.setAttribute("position",new V0($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let W=J[Z];Q.setXYZ(Z,W.x,W.y,W.z||0)}if(J.length>Q.count)E0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new AJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){j0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(Z9.setFromBufferAttribute(W),this.morphTargetsRelative)vJ.addVectors(this.boundingBox.min,Z9.min),this.boundingBox.expandByPoint(vJ),vJ.addVectors(this.boundingBox.max,Z9.max),this.boundingBox.expandByPoint(vJ);else this.boundingBox.expandByPoint(Z9.min),this.boundingBox.expandByPoint(Z9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))j0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new PJ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){j0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(J){let $=this.boundingSphere.center;if(Z9.setFromBufferAttribute(J),Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W];if(W6.setFromBufferAttribute(Y),this.morphTargetsRelative)vJ.addVectors(Z9.min,W6.min),Z9.expandByPoint(vJ),vJ.addVectors(Z9.max,W6.max),Z9.expandByPoint(vJ);else Z9.expandByPoint(W6.min),Z9.expandByPoint(W6.max)}Z9.getCenter($);let Z=0;for(let W=0,H=J.count;W<H;W++)vJ.fromBufferAttribute(J,W),Z=Math.max(Z,$.distanceToSquared(vJ));if(Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W],K=this.morphTargetsRelative;for(let X=0,U=Y.count;X<U;X++){if(vJ.fromBufferAttribute(Y,X),K)V7.fromBufferAttribute(J,X),vJ.add(V7);Z=Math.max(Z,$.distanceToSquared(vJ))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))j0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){j0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:W}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new WJ(new Float32Array(4*$.count),4));let H=this.getAttribute("tangent"),Y=[],K=[];for(let I=0;I<$.count;I++)Y[I]=new P,K[I]=new P;let X=new P,U=new P,G=new P,E=new s,q=new s,N=new s,R=new P,k=new P;function O(I,M,_){X.fromBufferAttribute($,I),U.fromBufferAttribute($,M),G.fromBufferAttribute($,_),E.fromBufferAttribute(W,I),q.fromBufferAttribute(W,M),N.fromBufferAttribute(W,_),U.sub(X),G.sub(X),q.sub(E),N.sub(E);let b=1/(q.x*N.y-N.x*q.y);if(!isFinite(b))return;R.copy(U).multiplyScalar(N.y).addScaledVector(G,-q.y).multiplyScalar(b),k.copy(G).multiplyScalar(q.x).addScaledVector(U,-N.x).multiplyScalar(b),Y[I].add(R),Y[M].add(R),Y[_].add(R),K[I].add(k),K[M].add(k),K[_].add(k)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let I=0,M=F.length;I<M;++I){let _=F[I],b=_.start,S=_.count;for(let h=b,u=b+S;h<u;h+=3)O(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let D=new P,L=new P,V=new P,A=new P;function w(I){V.fromBufferAttribute(Z,I),A.copy(V);let M=Y[I];D.copy(M),D.sub(V.multiplyScalar(V.dot(M))).normalize(),L.crossVectors(A,M);let b=L.dot(K[I])<0?-1:1;H.setXYZW(I,D.x,D.y,D.z,b)}for(let I=0,M=F.length;I<M;++I){let _=F[I],b=_.start,S=_.count;for(let h=b,u=b+S;h<u;h+=3)w(J.getX(h+0)),w(J.getX(h+1)),w(J.getX(h+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new WJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,q=$.count;E<q;E++)$.setXYZ(E,0,0,0);let Z=new P,W=new P,H=new P,Y=new P,K=new P,X=new P,U=new P,G=new P;if(J)for(let E=0,q=J.count;E<q;E+=3){let N=J.getX(E+0),R=J.getX(E+1),k=J.getX(E+2);Z.fromBufferAttribute(Q,N),W.fromBufferAttribute(Q,R),H.fromBufferAttribute(Q,k),U.subVectors(H,W),G.subVectors(Z,W),U.cross(G),Y.fromBufferAttribute($,N),K.fromBufferAttribute($,R),X.fromBufferAttribute($,k),Y.add(U),K.add(U),X.add(U),$.setXYZ(N,Y.x,Y.y,Y.z),$.setXYZ(R,K.x,K.y,K.z),$.setXYZ(k,X.x,X.y,X.z)}else for(let E=0,q=Q.count;E<q;E+=3)Z.fromBufferAttribute(Q,E+0),W.fromBufferAttribute(Q,E+1),H.fromBufferAttribute(Q,E+2),U.subVectors(H,W),G.subVectors(Z,W),U.cross(G),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)vJ.fromBufferAttribute(J,Q),vJ.normalize(),J.setXYZ(Q,vJ.x,vJ.y,vJ.z)}toNonIndexed(){function J(Y,K){let{array:X,itemSize:U,normalized:G}=Y,E=new X.constructor(K.length*U),q=0,N=0;for(let R=0,k=K.length;R<k;R++){if(Y.isInterleavedBufferAttribute)q=K[R]*Y.data.stride+Y.offset;else q=K[R]*U;for(let O=0;O<U;O++)E[N++]=X[q++]}return new WJ(E,U,G)}if(this.index===null)return E0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new d0,$=this.index.array,Z=this.attributes;for(let Y in Z){let K=Z[Y],X=J(K,$);Q.setAttribute(Y,X)}let W=this.morphAttributes;for(let Y in W){let K=[],X=W[Y];for(let U=0,G=X.length;U<G;U++){let E=X[U],q=J(E,$);K.push(q)}Q.morphAttributes[Y]=K}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let Y=0,K=H.length;Y<K;Y++){let X=H[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let K=this.parameters;for(let X in K)if(K[X]!==void 0)J[X]=K[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let K in $){let X=$[K];J.data.attributes[K]=X.toJSON(J.data)}let Z={},W=!1;for(let K in this.morphAttributes){let X=this.morphAttributes[K],U=[];for(let G=0,E=X.length;G<E;G++){let q=X[G];U.push(q.toJSON(J.data))}if(U.length>0)Z[K]=U,W=!0}if(W)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let X in Z){let U=Z[X];this.setAttribute(X,U.clone(Q))}let W=J.morphAttributes;for(let X in W){let U=[],G=W[X];for(let E=0,q=G.length;E<q;E++)U.push(G[E].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let X=0,U=H.length;X<U;X++){let G=H[X];this.addGroup(G.start,G.count,G.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let K=J.boundingSphere;if(K!==null)this.boundingSphere=K.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class w8{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=W9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let Z=0,W=this.stride;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=W9();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Q=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),$=new this.constructor(Q,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=W9();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var cJ=new P;class y9{constructor(J,Q,$,Z=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=Z}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)cJ.fromBufferAttribute(this,Q),cJ.applyMatrix4(J),this.setXYZ(Q,cJ.x,cJ.y,cJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)cJ.fromBufferAttribute(this,Q),cJ.applyNormalMatrix(J),this.setXYZ(Q,cJ.x,cJ.y,cJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)cJ.fromBufferAttribute(this,Q),cJ.transformDirection(J),this.setXYZ(Q,cJ.x,cJ.y,cJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=nJ($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=o0($,this.array);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=o0(Q,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=nJ(Q,this.array);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=nJ(Q,this.array);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=nJ(Q,this.array);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=nJ(Q,this.array);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=o0(Q,this.array),$=o0($,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=o0(Q,this.array),$=o0($,this.array),Z=o0(Z,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=o0(Q,this.array),$=o0($,this.array),Z=o0(Z,this.array),W=o0(W,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=Z,this.data.array[J+3]=W,this}clone(J){if(J===void 0){k6("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[Z+W])}return new WJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new y9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){k6("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let Z=$*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[Z+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}var jq=0;class CJ extends I9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:jq++}),this.uuid=W9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new F0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){E0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){E0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.allowOverride===!1)$.allowOverride=!1;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(W){let H=[];for(let Y in W){let K=W[Y];delete K.metadata,H.push(K)}return H}if(Q){let W=Z(J.textures),H=Z(J.images);if(W.length>0)$.textures=W;if(H.length>0)$.images=H}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let W=0;W!==Z;++W)$[W]=Q[W].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class G$ extends CJ{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new F0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var B7,H6=new P,z7=new P,C7=new P,w7=new s,Y6=new s,MX=new h0,XQ=new P,K6=new P,UQ=new P,RY=new s,NZ=new s,kY=new s;class dW extends JJ{constructor(J=new G$){super();if(this.isSprite=!0,this.type="Sprite",B7===void 0){B7=new d0;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new w8(Q,5);B7.setIndex([0,1,2,0,2,3]),B7.setAttribute("position",new y9($,3,0,!1)),B7.setAttribute("uv",new y9($,2,3,!1))}this.geometry=B7,this.material=J,this.center=new s(0.5,0.5),this.count=1}raycast(J,Q){if(J.camera===null)j0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(z7.setFromMatrixScale(this.matrixWorld),MX.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),C7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)z7.multiplyScalar(-C7.z);let $=this.material.rotation,Z,W;if($!==0)W=Math.cos($),Z=Math.sin($);let H=this.center;GQ(XQ.set(-0.5,-0.5,0),C7,H,z7,Z,W),GQ(K6.set(0.5,-0.5,0),C7,H,z7,Z,W),GQ(UQ.set(0.5,0.5,0),C7,H,z7,Z,W),RY.set(0,0),NZ.set(1,0),kY.set(1,1);let Y=J.ray.intersectTriangle(XQ,K6,UQ,!1,H6);if(Y===null){if(GQ(K6.set(-0.5,0.5,0),C7,H,z7,Z,W),NZ.set(0,1),Y=J.ray.intersectTriangle(XQ,UQ,K6,!1,H6),Y===null)return}let K=J.ray.origin.distanceTo(H6);if(K<J.near||K>J.far)return;Q.push({distance:K,point:H6.clone(),uv:rJ.getInterpolation(H6,XQ,K6,UQ,RY,NZ,kY,new s),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function GQ(J,Q,$,Z,W,H){if(w7.subVectors(J,$).addScalar(0.5).multiply(Z),W!==void 0)Y6.x=H*w7.x-W*w7.y,Y6.y=W*w7.x+H*w7.y;else Y6.copy(w7);J.copy(Q),J.x+=Y6.x,J.y+=Y6.y,J.applyMatrix4(MX)}var qQ=new P,LY=new P;class uW extends JJ{constructor(){super();this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(J){super.copy(J,!1);let Q=J.levels;for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];this.addLevel(W.object.clone(),W.distance,W.hysteresis)}return this.autoUpdate=J.autoUpdate,this}addLevel(J,Q=0,$=0){Q=Math.abs(Q);let Z=this.levels,W;for(W=0;W<Z.length;W++)if(Q<Z[W].distance)break;return Z.splice(W,0,{distance:Q,hysteresis:$,object:J}),this.add(J),this}removeLevel(J){let Q=this.levels;for(let $=0;$<Q.length;$++)if(Q[$].distance===J){let Z=Q.splice($,1);return this.remove(Z[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(J){let Q=this.levels;if(Q.length>0){let $,Z;for($=1,Z=Q.length;$<Z;$++){let W=Q[$].distance;if(Q[$].object.visible)W-=W*Q[$].hysteresis;if(J<W)break}return Q[$-1].object}return null}raycast(J,Q){if(this.levels.length>0){qQ.setFromMatrixPosition(this.matrixWorld);let Z=J.ray.origin.distanceTo(qQ);this.getObjectForDistance(Z).raycast(J,Q)}}update(J){let Q=this.levels;if(Q.length>1){qQ.setFromMatrixPosition(J.matrixWorld),LY.setFromMatrixPosition(this.matrixWorld);let $=qQ.distanceTo(LY)/J.zoom;Q[0].object.visible=!0;let Z,W;for(Z=1,W=Q.length;Z<W;Z++){let H=Q[Z].distance;if(Q[Z].object.visible)H-=H*Q[Z].hysteresis;if($>=H)Q[Z-1].object.visible=!1,Q[Z].object.visible=!0;else break}this._currentLevel=Z-1;for(;Z<W;Z++)Q[Z].object.visible=!1}}toJSON(J){let Q=super.toJSON(J);if(this.autoUpdate===!1)Q.object.autoUpdate=!1;Q.object.levels=[];let $=this.levels;for(let Z=0,W=$.length;Z<W;Z++){let H=$[Z];Q.object.levels.push({object:H.object.uuid,distance:H.distance,hysteresis:H.hysteresis})}return Q}}var i9=new P,FZ=new P,EQ=new P,F8=new P,OZ=new P,NQ=new P,RZ=new P;class Z8{constructor(J=new P,Q=new P(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,i9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=i9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return i9.copy(this.origin).addScaledVector(this.direction,Q),i9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){FZ.copy(J).add(Q).multiplyScalar(0.5),EQ.copy(Q).sub(J).normalize(),F8.copy(this.origin).sub(FZ);let W=J.distanceTo(Q)*0.5,H=-this.direction.dot(EQ),Y=F8.dot(this.direction),K=-F8.dot(EQ),X=F8.lengthSq(),U=Math.abs(1-H*H),G,E,q,N;if(U>0)if(G=H*K-Y,E=H*Y-K,N=W*U,G>=0)if(E>=-N)if(E<=N){let R=1/U;G*=R,E*=R,q=G*(G+H*E+2*Y)+E*(H*G+E+2*K)+X}else E=W,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*K)+X;else E=-W,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*K)+X;else if(E<=-N)G=Math.max(0,-(-H*W+Y)),E=G>0?-W:Math.min(Math.max(-W,-K),W),q=-G*G+E*(E+2*K)+X;else if(E<=N)G=0,E=Math.min(Math.max(-W,-K),W),q=E*(E+2*K)+X;else G=Math.max(0,-(H*W+Y)),E=G>0?W:Math.min(Math.max(-W,-K),W),q=-G*G+E*(E+2*K)+X;else E=H>0?-W:W,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*K)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(Z)Z.copy(FZ).addScaledVector(EQ,E);return q}intersectSphere(J,Q){i9.subVectors(J.center,this.origin);let $=i9.dot(this.direction),Z=i9.dot(i9)-$*$,W=J.radius*J.radius;if(Z>W)return null;let H=Math.sqrt(W-Z),Y=$-H,K=$+H;if(K<0)return null;if(Y<0)return this.at(K,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,W,H,Y,K,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(X>=0)$=(J.min.x-E.x)*X,Z=(J.max.x-E.x)*X;else $=(J.max.x-E.x)*X,Z=(J.min.x-E.x)*X;if(U>=0)W=(J.min.y-E.y)*U,H=(J.max.y-E.y)*U;else W=(J.max.y-E.y)*U,H=(J.min.y-E.y)*U;if($>H||W>Z)return null;if(W>$||isNaN($))$=W;if(H<Z||isNaN(Z))Z=H;if(G>=0)Y=(J.min.z-E.z)*G,K=(J.max.z-E.z)*G;else Y=(J.max.z-E.z)*G,K=(J.min.z-E.z)*G;if($>K||Y>Z)return null;if(Y>$||$!==$)$=Y;if(K<Z||Z!==Z)Z=K;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,i9)!==null}intersectTriangle(J,Q,$,Z,W){OZ.subVectors(Q,J),NQ.subVectors($,J),RZ.crossVectors(OZ,NQ);let H=this.direction.dot(RZ),Y;if(H>0){if(Z)return null;Y=1}else if(H<0)Y=-1,H=-H;else return null;F8.subVectors(this.origin,J);let K=Y*this.direction.dot(NQ.crossVectors(F8,NQ));if(K<0)return null;let X=Y*this.direction.dot(OZ.cross(F8));if(X<0)return null;if(K+X>H)return null;let U=-Y*F8.dot(RZ);if(U<0)return null;return this.at(U/H,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class iJ extends CJ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new F0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new H9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var DY=new h0,h8=new Z8,FQ=new PJ,MY=new P,OQ=new P,RQ=new P,kQ=new P,kZ=new P,LQ=new P,VY=new P,DQ=new P;class KJ extends JJ{constructor(J=new d0,Q=new iJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,H=Z.length;W<H;W++){let Y=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,W=$.morphAttributes.position,H=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(W&&Y){LQ.set(0,0,0);for(let K=0,X=W.length;K<X;K++){let U=Y[K],G=W[K];if(U===0)continue;if(kZ.fromBufferAttribute(G,J),H)LQ.addScaledVector(kZ,U);else LQ.addScaledVector(kZ.sub(Q),U)}Q.add(LQ)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,W=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(FQ.copy($.boundingSphere),FQ.applyMatrix4(W),h8.copy(J.ray).recast(J.near),FQ.containsPoint(h8.origin)===!1){if(h8.intersectSphere(FQ,MY)===null)return;if(h8.origin.distanceToSquared(MY)>(J.far-J.near)**2)return}if(DY.copy(W).invert(),h8.copy(J.ray).applyMatrix4(DY),$.boundingBox!==null){if(h8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,h8)}_computeIntersections(J,Q,$){let Z,W=this.geometry,H=this.material,Y=W.index,K=W.attributes.position,X=W.attributes.uv,U=W.attributes.uv1,G=W.attributes.normal,E=W.groups,q=W.drawRange;if(Y!==null)if(Array.isArray(H))for(let N=0,R=E.length;N<R;N++){let k=E[N],O=H[k.materialIndex],F=Math.max(k.start,q.start),D=Math.min(Y.count,Math.min(k.start+k.count,q.start+q.count));for(let L=F,V=D;L<V;L+=3){let A=Y.getX(L),w=Y.getX(L+1),I=Y.getX(L+2);if(Z=MQ(this,O,J,$,X,U,G,A,w,I),Z)Z.faceIndex=Math.floor(L/3),Z.face.materialIndex=k.materialIndex,Q.push(Z)}}else{let N=Math.max(0,q.start),R=Math.min(Y.count,q.start+q.count);for(let k=N,O=R;k<O;k+=3){let F=Y.getX(k),D=Y.getX(k+1),L=Y.getX(k+2);if(Z=MQ(this,H,J,$,X,U,G,F,D,L),Z)Z.faceIndex=Math.floor(k/3),Q.push(Z)}}else if(K!==void 0)if(Array.isArray(H))for(let N=0,R=E.length;N<R;N++){let k=E[N],O=H[k.materialIndex],F=Math.max(k.start,q.start),D=Math.min(K.count,Math.min(k.start+k.count,q.start+q.count));for(let L=F,V=D;L<V;L+=3){let A=L,w=L+1,I=L+2;if(Z=MQ(this,O,J,$,X,U,G,A,w,I),Z)Z.faceIndex=Math.floor(L/3),Z.face.materialIndex=k.materialIndex,Q.push(Z)}}else{let N=Math.max(0,q.start),R=Math.min(K.count,q.start+q.count);for(let k=N,O=R;k<O;k+=3){let F=k,D=k+1,L=k+2;if(Z=MQ(this,H,J,$,X,U,G,F,D,L),Z)Z.faceIndex=Math.floor(k/3),Q.push(Z)}}}}function yq(J,Q,$,Z,W,H,Y,K){let X;if(Q.side===1)X=Z.intersectTriangle(Y,H,W,!0,K);else X=Z.intersectTriangle(W,H,Y,Q.side===0,K);if(X===null)return null;DQ.copy(K),DQ.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(DQ);if(U<$.near||U>$.far)return null;return{distance:U,point:DQ.clone(),object:J}}function MQ(J,Q,$,Z,W,H,Y,K,X,U){J.getVertexPosition(K,OQ),J.getVertexPosition(X,RQ),J.getVertexPosition(U,kQ);let G=yq(J,Q,$,Z,OQ,RQ,kQ,VY);if(G){let E=new P;if(rJ.getBarycoord(VY,OQ,RQ,kQ,E),W)G.uv=rJ.getInterpolatedAttribute(W,K,X,U,E,new s);if(H)G.uv1=rJ.getInterpolatedAttribute(H,K,X,U,E,new s);if(Y){if(G.normal=rJ.getInterpolatedAttribute(Y,K,X,U,E,new P),G.normal.dot(Z.direction)>0)G.normal.multiplyScalar(-1)}let q={a:K,b:X,c:U,normal:new P,materialIndex:0};rJ.getNormal(OQ,RQ,kQ,q.normal),G.face=q,G.barycoord=E}return G}var BY=new P,zY=new FJ,CY=new FJ,vq=new P,wY=new h0,VQ=new P,LZ=new PJ,IY=new h0,DZ=new Z8;class v6 extends KJ{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new h0,this.bindMatrixInverse=new h0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new AJ;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,VQ),this.boundingBox.expandByPoint(VQ)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new PJ;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,VQ),this.boundingSphere.expandByPoint(VQ)}copy(J,Q){if(super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}raycast(J,Q){let $=this.material,Z=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(LZ.copy(this.boundingSphere),LZ.applyMatrix4(Z),J.ray.intersectsSphere(LZ)===!1)return;if(IY.copy(Z).invert(),DZ.copy(J.ray).applyMatrix4(IY),this.boundingBox!==null){if(DZ.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,DZ)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new FJ,Q=this.geometry.attributes.skinWeight;for(let $=0,Z=Q.count;$<Z;$++){J.fromBufferAttribute(Q,$);let W=1/J.manhattanLength();if(W!==1/0)J.multiplyScalar(W);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else E0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,Z=this.geometry;zY.fromBufferAttribute(Z.attributes.skinIndex,J),CY.fromBufferAttribute(Z.attributes.skinWeight,J),BY.copy(Q).applyMatrix4(this.bindMatrix),Q.set(0,0,0);for(let W=0;W<4;W++){let H=CY.getComponent(W);if(H!==0){let Y=zY.getComponent(W);wY.multiplyMatrices($.bones[Y].matrixWorld,$.boneInverses[Y]),Q.addScaledVector(vq.copy(BY).applyMatrix4(wY),H)}}return Q.applyMatrix4(this.bindMatrixInverse)}}class n7 extends JJ{constructor(){super();this.isBone=!0,this.type="Bone"}}class q9 extends kJ{constructor(J=null,Q=1,$=1,Z,W,H,Y,K,X=1003,U=1003,G,E){super(null,H,Y,K,X,U,Z,W,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var _Y=new h0,fq=new h0;class s7{constructor(J=[],Q=[]){this.uuid=W9(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){E0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,Z=this.bones.length;$<Z;$++)this.boneInverses.push(new h0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new h0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,Z=this.boneTexture;for(let W=0,H=J.length;W<H;W++){let Y=J[W]?J[W].matrixWorld:fq;_Y.multiplyMatrices(Y,Q[W]),_Y.toArray($,W*16)}if(Z!==null)Z.needsUpdate=!0}clone(){return new s7(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new q9(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let Z=this.bones[Q];if(Z.name===J)return Z}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,Z=J.bones.length;$<Z;$++){let W=J.bones[$],H=Q[W];if(H===void 0)E0("Skeleton: No bone found with UUID:",W),H=new n7;this.bones.push(H),this.boneInverses.push(new h0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let Z=0,W=Q.length;Z<W;Z++){let H=Q[Z];J.bones.push(H.uuid);let Y=$[Z];J.boneInverses.push(Y.toArray())}return J}}class v9 extends WJ{constructor(J,Q,$,Z=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var I7=new h0,PY=new h0,BQ=[],AY=new AJ,hq=new h0,X6=new KJ,U6=new PJ;class Q7 extends KJ{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new v9(new Float32Array($*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<$;Z++)this.setMatrixAt(Z,hq)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new AJ;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,I7),AY.copy(J.boundingBox).applyMatrix4(I7),this.boundingBox.union(AY)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new PJ;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,I7),U6.copy(J.boundingSphere).applyMatrix4(I7),this.boundingSphere.union(U6)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.previousInstanceMatrix!==null)this.previousInstanceMatrix=J.previousInstanceMatrix.clone();if(J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,W=$.length+1,H=J*W+1;for(let Y=0;Y<$.length;Y++)$[Y]=Z[H+Y]}raycast(J,Q){let $=this.matrixWorld,Z=this.count;if(X6.geometry=this.geometry,X6.material=this.material,X6.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(U6.copy(this.boundingSphere),U6.applyMatrix4($),J.ray.intersectsSphere(U6)===!1)return;for(let W=0;W<Z;W++){this.getMatrixAt(W,I7),PY.multiplyMatrices($,I7),X6.matrixWorld=PY,X6.raycast(J,BQ);for(let H=0,Y=BQ.length;H<Y;H++){let K=BQ[H];K.instanceId=W,K.object=this,Q.push(K)}BQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new v9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let $=Q.morphTargetInfluences,Z=$.length+1;if(this.morphTexture===null)this.morphTexture=new q9(new Float32Array(Z*this.count),Z,this.count,1028,1015);let W=this.morphTexture.source.data.data,H=0;for(let X=0;X<$.length;X++)H+=$[X];let Y=this.geometry.morphTargetsRelative?1:1-H,K=Z*J;W[K]=Y,W.set($,K+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var MZ=new P,bq=new P,xq=new n0;class D9{constructor(J=new P(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=MZ.subVectors($,Q).cross(bq.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(MZ),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Z;if(W<0||W>1)return null;return Q.copy(J.start).addScaledVector($,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||xq.getNormalMatrix(J),Z=this.coplanarPoint(MZ).applyMatrix4(J),W=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var b8=new PJ,gq=new s(0.5,0.5),zQ=new P;class $7{constructor(J=new D9,Q=new D9,$=new D9,Z=new D9,W=new D9,H=new D9){this.planes=[J,Q,$,Z,W,H]}set(J,Q,$,Z,W,H){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(W),Y[5].copy(H),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,W=J.elements,H=W[0],Y=W[1],K=W[2],X=W[3],U=W[4],G=W[5],E=W[6],q=W[7],N=W[8],R=W[9],k=W[10],O=W[11],F=W[12],D=W[13],L=W[14],V=W[15];if(Z[0].setComponents(X-H,q-U,O-N,V-F).normalize(),Z[1].setComponents(X+H,q+U,O+N,V+F).normalize(),Z[2].setComponents(X+Y,q+G,O+R,V+D).normalize(),Z[3].setComponents(X-Y,q-G,O-R,V-D).normalize(),$)Z[4].setComponents(K,E,k,L).normalize(),Z[5].setComponents(X-K,q-E,O-k,V-L).normalize();else if(Z[4].setComponents(X-K,q-E,O-k,V-L).normalize(),Q===2000)Z[5].setComponents(X+K,q+E,O+k,V+L).normalize();else if(Q===2001)Z[5].setComponents(K,E,k,L).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();b8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();b8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(b8)}intersectsSprite(J){b8.center.set(0,0,0);let Q=gq.distanceTo(J.center);return b8.radius=0.7071067811865476+Q,b8.applyMatrix4(J.matrixWorld),this.intersectsSphere(b8)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(zQ.x=Z.normal.x>0?J.max.x:J.min.x,zQ.y=Z.normal.y>0?J.max.y:J.min.y,zQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(zQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var A9=new h0,T9=new $7;class q${constructor(){this.coordinateSystem=2000}intersectsObject(J,Q){if(!Q.isArrayCamera||Q.cameras.length===0)return!1;for(let $=0;$<Q.cameras.length;$++){let Z=Q.cameras[$];if(A9.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),T9.setFromProjectionMatrix(A9,Z.coordinateSystem,Z.reversedDepth),T9.intersectsObject(J))return!0}return!1}intersectsSprite(J,Q){if(!Q||!Q.cameras||Q.cameras.length===0)return!1;for(let $=0;$<Q.cameras.length;$++){let Z=Q.cameras[$];if(A9.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),T9.setFromProjectionMatrix(A9,Z.coordinateSystem,Z.reversedDepth),T9.intersectsSprite(J))return!0}return!1}intersectsSphere(J,Q){if(!Q||!Q.cameras||Q.cameras.length===0)return!1;for(let $=0;$<Q.cameras.length;$++){let Z=Q.cameras[$];if(A9.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),T9.setFromProjectionMatrix(A9,Z.coordinateSystem,Z.reversedDepth),T9.intersectsSphere(J))return!0}return!1}intersectsBox(J,Q){if(!Q||!Q.cameras||Q.cameras.length===0)return!1;for(let $=0;$<Q.cameras.length;$++){let Z=Q.cameras[$];if(A9.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),T9.setFromProjectionMatrix(A9,Z.coordinateSystem,Z.reversedDepth),T9.intersectsBox(J))return!0}return!1}containsPoint(J,Q){if(!Q||!Q.cameras||Q.cameras.length===0)return!1;for(let $=0;$<Q.cameras.length;$++){let Z=Q.cameras[$];if(A9.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),T9.setFromProjectionMatrix(A9,Z.coordinateSystem,Z.reversedDepth),T9.containsPoint(J))return!0}return!1}clone(){return new q$}}function VZ(J,Q){return J-Q}function pq(J,Q){return J.z-Q.z}function lq(J,Q){return Q.z-J.z}class VX{constructor(){this.index=0,this.pool=[],this.list=[]}push(J,Q,$,Z){let W=this.pool,H=this.list;if(this.index>=W.length)W.push({start:-1,count:-1,z:-1,index:-1});let Y=W[this.index];H.push(Y),this.index++,Y.start=J,Y.count=Q,Y.z=$,Y.index=Z}reset(){this.list.length=0,this.index=0}}var oJ=new h0,dq=new F0(1,1,1),TY=new $7,uq=new q$,CQ=new AJ,x8=new PJ,G6=new P,SY=new P,mq=new P,BZ=new VX,dJ=new KJ,wQ=[];function cq(J,Q,$=0){let Z=Q.itemSize;if(J.isInterleavedBufferAttribute||J.array.constructor!==Q.array.constructor){let W=J.count;for(let H=0;H<W;H++)for(let Y=0;Y<Z;Y++)Q.setComponent(H+$,Y,J.getComponent(H,Y))}else Q.array.set(J.array,$*Z);Q.needsUpdate=!0}function g8(J,Q){if(J.constructor!==Q.constructor){let $=Math.min(J.length,Q.length);for(let Z=0;Z<$;Z++)Q[Z]=J[Z]}else{let $=Math.min(J.length,Q.length);Q.set(new J.constructor(J.buffer,0,$))}}class mW extends KJ{constructor(J,Q,$=Q*2,Z){super(new d0,Z);this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=J,this._maxVertexCount=Q,this._maxIndexCount=$,this._multiDrawCounts=new Int32Array(J),this._multiDrawStarts=new Int32Array(J),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let J=Math.sqrt(this._maxInstanceCount*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4),$=new q9(Q,J,J,1023,1015);this._matricesTexture=$}_initIndirectTexture(){let J=Math.sqrt(this._maxInstanceCount);J=Math.ceil(J);let Q=new Uint32Array(J*J),$=new q9(Q,J,J,1029,1014);this._indirectTexture=$}_initColorsTexture(){let J=Math.sqrt(this._maxInstanceCount);J=Math.ceil(J);let Q=new Float32Array(J*J*4).fill(1),$=new q9(Q,J,J,1023,1015);$.colorSpace=e0.workingColorSpace,this._colorsTexture=$}_initializeGeometry(J){let Q=this.geometry,$=this._maxVertexCount,Z=this._maxIndexCount;if(this._geometryInitialized===!1){for(let W in J.attributes){let H=J.getAttribute(W),{array:Y,itemSize:K,normalized:X}=H,U=new Y.constructor($*K),G=new WJ(U,K,X);Q.setAttribute(W,G)}if(J.getIndex()!==null){let W=$>65535?new Uint32Array(Z):new Uint16Array(Z);Q.setIndex(new WJ(W,1))}this._geometryInitialized=!0}}_validateGeometry(J){let Q=this.geometry;if(Boolean(J.getIndex())!==Boolean(Q.getIndex()))throw Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let $ in Q.attributes){if(!J.hasAttribute($))throw Error(`THREE.BatchedMesh: Added geometry missing "${$}". All geometries must have consistent attributes.`);let Z=J.getAttribute($),W=Q.getAttribute($);if(Z.itemSize!==W.itemSize||Z.normalized!==W.normalized)throw Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(J){let Q=this._instanceInfo;if(J<0||J>=Q.length||Q[J].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${J}. Instance is either out of range or has been deleted.`)}validateGeometryId(J){let Q=this._geometryInfo;if(J<0||J>=Q.length||Q[J].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${J}. Geometry is either out of range or has been deleted.`)}setCustomSort(J){return this.customSort=J,this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new AJ;let J=this.boundingBox,Q=this._instanceInfo;J.makeEmpty();for(let $=0,Z=Q.length;$<Z;$++){if(Q[$].active===!1)continue;let W=Q[$].geometryIndex;this.getMatrixAt($,oJ),this.getBoundingBoxAt(W,CQ).applyMatrix4(oJ),J.union(CQ)}}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new PJ;let J=this.boundingSphere,Q=this._instanceInfo;J.makeEmpty();for(let $=0,Z=Q.length;$<Z;$++){if(Q[$].active===!1)continue;let W=Q[$].geometryIndex;this.getMatrixAt($,oJ),this.getBoundingSphereAt(W,x8).applyMatrix4(oJ),J.union(x8)}}addInstance(J){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error("THREE.BatchedMesh: Maximum item count reached.");let $={visible:!0,active:!0,geometryIndex:J},Z=null;if(this._availableInstanceIds.length>0)this._availableInstanceIds.sort(VZ),Z=this._availableInstanceIds.shift(),this._instanceInfo[Z]=$;else Z=this._instanceInfo.length,this._instanceInfo.push($);let W=this._matricesTexture;oJ.identity().toArray(W.image.data,Z*16),W.needsUpdate=!0;let H=this._colorsTexture;if(H)dq.toArray(H.image.data,Z*4),H.needsUpdate=!0;return this._visibilityChanged=!0,Z}addGeometry(J,Q=-1,$=-1){this._initializeGeometry(J),this._validateGeometry(J);let Z={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},W=this._geometryInfo;Z.vertexStart=this._nextVertexStart,Z.reservedVertexCount=Q===-1?J.getAttribute("position").count:Q;let H=J.getIndex();if(H!==null)Z.indexStart=this._nextIndexStart,Z.reservedIndexCount=$===-1?H.count:$;if(Z.indexStart!==-1&&Z.indexStart+Z.reservedIndexCount>this._maxIndexCount||Z.vertexStart+Z.reservedVertexCount>this._maxVertexCount)throw Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let K;if(this._availableGeometryIds.length>0)this._availableGeometryIds.sort(VZ),K=this._availableGeometryIds.shift(),W[K]=Z;else K=this._geometryCount,this._geometryCount++,W.push(Z);return this.setGeometryAt(K,J),this._nextIndexStart=Z.indexStart+Z.reservedIndexCount,this._nextVertexStart=Z.vertexStart+Z.reservedVertexCount,K}setGeometryAt(J,Q){if(J>=this._geometryCount)throw Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(Q);let $=this.geometry,Z=$.getIndex()!==null,W=$.getIndex(),H=Q.getIndex(),Y=this._geometryInfo[J];if(Z&&H.count>Y.reservedIndexCount||Q.attributes.position.count>Y.reservedVertexCount)throw Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let{vertexStart:K,reservedVertexCount:X}=Y;Y.vertexCount=Q.getAttribute("position").count;for(let U in $.attributes){let G=Q.getAttribute(U),E=$.getAttribute(U);cq(G,E,K);let q=G.itemSize;for(let N=G.count,R=X;N<R;N++){let k=K+N;for(let O=0;O<q;O++)E.setComponent(k,O,0)}E.needsUpdate=!0,E.addUpdateRange(K*q,X*q)}if(Z){let{indexStart:U,reservedIndexCount:G}=Y;Y.indexCount=Q.getIndex().count;for(let E=0;E<H.count;E++)W.setX(U+E,K+H.getX(E));for(let E=H.count,q=G;E<q;E++)W.setX(U+E,K);W.needsUpdate=!0,W.addUpdateRange(U,Y.reservedIndexCount)}if(Y.start=Z?Y.indexStart:Y.vertexStart,Y.count=Z?Y.indexCount:Y.vertexCount,Y.boundingBox=null,Q.boundingBox!==null)Y.boundingBox=Q.boundingBox.clone();if(Y.boundingSphere=null,Q.boundingSphere!==null)Y.boundingSphere=Q.boundingSphere.clone();return this._visibilityChanged=!0,J}deleteGeometry(J){let Q=this._geometryInfo;if(J>=Q.length||Q[J].active===!1)return this;let $=this._instanceInfo;for(let Z=0,W=$.length;Z<W;Z++)if($[Z].active&&$[Z].geometryIndex===J)this.deleteInstance(Z);return Q[J].active=!1,this._availableGeometryIds.push(J),this._visibilityChanged=!0,this}deleteInstance(J){return this.validateInstanceId(J),this._instanceInfo[J].active=!1,this._availableInstanceIds.push(J),this._visibilityChanged=!0,this}optimize(){let J=0,Q=0,$=this._geometryInfo,Z=$.map((H,Y)=>Y).sort((H,Y)=>{return $[H].vertexStart-$[Y].vertexStart}),W=this.geometry;for(let H=0,Y=$.length;H<Y;H++){let K=Z[H],X=$[K];if(X.active===!1)continue;if(W.index!==null){if(X.indexStart!==Q){let{indexStart:U,vertexStart:G,reservedIndexCount:E}=X,q=W.index,N=q.array,R=J-G;for(let k=U;k<U+E;k++)N[k]=N[k]+R;q.array.copyWithin(Q,U,U+E),q.addUpdateRange(Q,E),q.needsUpdate=!0,X.indexStart=Q}Q+=X.reservedIndexCount}if(X.vertexStart!==J){let{vertexStart:U,reservedVertexCount:G}=X,E=W.attributes;for(let q in E){let N=E[q],{array:R,itemSize:k}=N;R.copyWithin(J*k,U*k,(U+G)*k),N.addUpdateRange(J*k,G*k),N.needsUpdate=!0}X.vertexStart=J}J+=X.reservedVertexCount,X.start=W.index?X.indexStart:X.vertexStart}return this._nextIndexStart=Q,this._nextVertexStart=J,this._visibilityChanged=!0,this}getBoundingBoxAt(J,Q){if(J>=this._geometryCount)return null;let $=this.geometry,Z=this._geometryInfo[J];if(Z.boundingBox===null){let W=new AJ,H=$.index,Y=$.attributes.position;for(let K=Z.start,X=Z.start+Z.count;K<X;K++){let U=K;if(H)U=H.getX(U);W.expandByPoint(G6.fromBufferAttribute(Y,U))}Z.boundingBox=W}return Q.copy(Z.boundingBox),Q}getBoundingSphereAt(J,Q){if(J>=this._geometryCount)return null;let $=this.geometry,Z=this._geometryInfo[J];if(Z.boundingSphere===null){let W=new PJ;this.getBoundingBoxAt(J,CQ),CQ.getCenter(W.center);let H=$.index,Y=$.attributes.position,K=0;for(let X=Z.start,U=Z.start+Z.count;X<U;X++){let G=X;if(H)G=H.getX(G);G6.fromBufferAttribute(Y,G),K=Math.max(K,W.center.distanceToSquared(G6))}W.radius=Math.sqrt(K),Z.boundingSphere=W}return Q.copy(Z.boundingSphere),Q}setMatrixAt(J,Q){this.validateInstanceId(J);let $=this._matricesTexture,Z=this._matricesTexture.image.data;return Q.toArray(Z,J*16),$.needsUpdate=!0,this}getMatrixAt(J,Q){return this.validateInstanceId(J),Q.fromArray(this._matricesTexture.image.data,J*16)}setColorAt(J,Q){if(this.validateInstanceId(J),this._colorsTexture===null)this._initColorsTexture();return Q.toArray(this._colorsTexture.image.data,J*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(J,Q){return this.validateInstanceId(J),Q.fromArray(this._colorsTexture.image.data,J*4)}setVisibleAt(J,Q){if(this.validateInstanceId(J),this._instanceInfo[J].visible===Q)return this;return this._instanceInfo[J].visible=Q,this._visibilityChanged=!0,this}getVisibleAt(J){return this.validateInstanceId(J),this._instanceInfo[J].visible}setGeometryIdAt(J,Q){return this.validateInstanceId(J),this.validateGeometryId(Q),this._instanceInfo[J].geometryIndex=Q,this}getGeometryIdAt(J){return this.validateInstanceId(J),this._instanceInfo[J].geometryIndex}getGeometryRangeAt(J,Q={}){this.validateGeometryId(J);let $=this._geometryInfo[J];return Q.vertexStart=$.vertexStart,Q.vertexCount=$.vertexCount,Q.reservedVertexCount=$.reservedVertexCount,Q.indexStart=$.indexStart,Q.indexCount=$.indexCount,Q.reservedIndexCount=$.reservedIndexCount,Q.start=$.start,Q.count=$.count,Q}setInstanceCount(J){let Q=this._availableInstanceIds,$=this._instanceInfo;Q.sort(VZ);while(Q[Q.length-1]===$.length-1)$.pop(),Q.pop();if(J<$.length)throw Error(`BatchedMesh: Instance ids outside the range ${J} are being used. Cannot shrink instance count.`);let Z=new Int32Array(J),W=new Int32Array(J);g8(this._multiDrawCounts,Z),g8(this._multiDrawStarts,W),this._multiDrawCounts=Z,this._multiDrawStarts=W,this._maxInstanceCount=J;let H=this._indirectTexture,Y=this._matricesTexture,K=this._colorsTexture;if(H.dispose(),this._initIndirectTexture(),g8(H.image.data,this._indirectTexture.image.data),Y.dispose(),this._initMatricesTexture(),g8(Y.image.data,this._matricesTexture.image.data),K)K.dispose(),this._initColorsTexture(),g8(K.image.data,this._colorsTexture.image.data)}setGeometrySize(J,Q){let $=[...this._geometryInfo].filter((Y)=>Y.active);if(Math.max(...$.map((Y)=>Y.vertexStart+Y.reservedVertexCount))>J)throw Error(`BatchedMesh: Geometry vertex values are being used outside the range ${Q}. Cannot shrink further.`);if(this.geometry.index){if(Math.max(...$.map((K)=>K.indexStart+K.reservedIndexCount))>Q)throw Error(`BatchedMesh: Geometry index values are being used outside the range ${Q}. Cannot shrink further.`)}let W=this.geometry;if(W.dispose(),this._maxVertexCount=J,this._maxIndexCount=Q,this._geometryInitialized)this._geometryInitialized=!1,this.geometry=new d0,this._initializeGeometry(W);let H=this.geometry;if(W.index)g8(W.index.array,H.index.array);for(let Y in W.attributes)g8(W.attributes[Y].array,H.attributes[Y].array)}raycast(J,Q){let $=this._instanceInfo,Z=this._geometryInfo,W=this.matrixWorld,H=this.geometry;if(dJ.material=this.material,dJ.geometry.index=H.index,dJ.geometry.attributes=H.attributes,dJ.geometry.boundingBox===null)dJ.geometry.boundingBox=new AJ;if(dJ.geometry.boundingSphere===null)dJ.geometry.boundingSphere=new PJ;for(let Y=0,K=$.length;Y<K;Y++){if(!$[Y].visible||!$[Y].active)continue;let X=$[Y].geometryIndex,U=Z[X];dJ.geometry.setDrawRange(U.start,U.count),this.getMatrixAt(Y,dJ.matrixWorld).premultiply(W),this.getBoundingBoxAt(X,dJ.geometry.boundingBox),this.getBoundingSphereAt(X,dJ.geometry.boundingSphere),dJ.raycast(J,wQ);for(let G=0,E=wQ.length;G<E;G++){let q=wQ[G];q.object=this,q.batchId=Y,Q.push(q)}wQ.length=0}dJ.material=null,dJ.geometry.index=null,dJ.geometry.attributes={},dJ.geometry.setDrawRange(0,1/0)}copy(J){if(super.copy(J),this.geometry=J.geometry.clone(),this.perObjectFrustumCulled=J.perObjectFrustumCulled,this.sortObjects=J.sortObjects,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this._geometryInfo=J._geometryInfo.map((Q)=>({...Q,boundingBox:Q.boundingBox!==null?Q.boundingBox.clone():null,boundingSphere:Q.boundingSphere!==null?Q.boundingSphere.clone():null})),this._instanceInfo=J._instanceInfo.map((Q)=>({...Q})),this._availableInstanceIds=J._availableInstanceIds.slice(),this._availableGeometryIds=J._availableGeometryIds.slice(),this._nextIndexStart=J._nextIndexStart,this._nextVertexStart=J._nextVertexStart,this._geometryCount=J._geometryCount,this._maxInstanceCount=J._maxInstanceCount,this._maxVertexCount=J._maxVertexCount,this._maxIndexCount=J._maxIndexCount,this._geometryInitialized=J._geometryInitialized,this._multiDrawCounts=J._multiDrawCounts.slice(),this._multiDrawStarts=J._multiDrawStarts.slice(),this._indirectTexture=J._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=J._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null)this._colorsTexture=J._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice();return this}dispose(){if(this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null)this._colorsTexture.dispose(),this._colorsTexture=null}onBeforeRender(J,Q,$,Z,W){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let H=Z.getIndex(),Y=H===null?1:H.array.BYTES_PER_ELEMENT,K=1;if(W.wireframe)K=2,Y=Z.attributes.position.count>65535?4:2;let X=this._instanceInfo,U=this._multiDrawStarts,G=this._multiDrawCounts,E=this._geometryInfo,q=this.perObjectFrustumCulled,N=this._indirectTexture,R=N.image.data,k=$.isArrayCamera?uq:TY;if(q&&!$.isArrayCamera)oJ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse).multiply(this.matrixWorld),TY.setFromProjectionMatrix(oJ,$.coordinateSystem,$.reversedDepth);let O=0;if(this.sortObjects){oJ.copy(this.matrixWorld).invert(),G6.setFromMatrixPosition($.matrixWorld).applyMatrix4(oJ),SY.set(0,0,-1).transformDirection($.matrixWorld).transformDirection(oJ);for(let L=0,V=X.length;L<V;L++)if(X[L].visible&&X[L].active){let A=X[L].geometryIndex;this.getMatrixAt(L,oJ),this.getBoundingSphereAt(A,x8).applyMatrix4(oJ);let w=!1;if(q)w=!k.intersectsSphere(x8,$);if(!w){let I=E[A],M=mq.subVectors(x8.center,G6).dot(SY);BZ.push(I.start,I.count,M,L)}}let F=BZ.list,D=this.customSort;if(D===null)F.sort(W.transparent?lq:pq);else D.call(this,F,$);for(let L=0,V=F.length;L<V;L++){let A=F[L];U[O]=A.start*Y*K,G[O]=A.count*K,R[O]=A.index,O++}BZ.reset()}else for(let F=0,D=X.length;F<D;F++)if(X[F].visible&&X[F].active){let L=X[F].geometryIndex,V=!1;if(q)this.getMatrixAt(F,oJ),this.getBoundingSphereAt(L,x8).applyMatrix4(oJ),V=!k.intersectsSphere(x8,$);if(!V){let A=E[L];U[O]=A.start*Y*K,G[O]=A.count*K,R[O]=F,O++}}N.needsUpdate=!0,this._multiDrawCount=O,this._visibilityChanged=!1}onBeforeShadow(J,Q,$,Z,W,H){this.onBeforeRender(J,null,Z,W,H)}}class hJ extends CJ{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new F0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var cQ=new P,nQ=new P,jY=new h0,q6=new Z8,IQ=new PJ,zZ=new P,yY=new P;class B9 extends JJ{constructor(J=new d0,Q=new hJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let Z=1,W=Q.count;Z<W;Z++)cQ.fromBufferAttribute(Q,Z-1),nQ.fromBufferAttribute(Q,Z),$[Z]=$[Z-1],$[Z]+=cQ.distanceTo(nQ);J.setAttribute("lineDistance",new V0($,1))}else E0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Line.threshold,H=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(IQ.copy($.boundingSphere),IQ.applyMatrix4(Z),IQ.radius+=W,J.ray.intersectsSphere(IQ)===!1)return;jY.copy(Z).invert(),q6.copy(J.ray).applyMatrix4(jY);let Y=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=Y*Y,X=this.isLineSegments?2:1,U=$.index,E=$.attributes.position;if(U!==null){let q=Math.max(0,H.start),N=Math.min(U.count,H.start+H.count);for(let R=q,k=N-1;R<k;R+=X){let O=U.getX(R),F=U.getX(R+1),D=_Q(this,J,q6,K,O,F,R);if(D)Q.push(D)}if(this.isLineLoop){let R=U.getX(N-1),k=U.getX(q),O=_Q(this,J,q6,K,R,k,N-1);if(O)Q.push(O)}}else{let q=Math.max(0,H.start),N=Math.min(E.count,H.start+H.count);for(let R=q,k=N-1;R<k;R+=X){let O=_Q(this,J,q6,K,R,R+1,R);if(O)Q.push(O)}if(this.isLineLoop){let R=_Q(this,J,q6,K,N-1,q,N-1);if(R)Q.push(R)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,H=Z.length;W<H;W++){let Y=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}}function _Q(J,Q,$,Z,W,H,Y){let K=J.geometry.attributes.position;if(cQ.fromBufferAttribute(K,W),nQ.fromBufferAttribute(K,H),$.distanceSqToSegment(cQ,nQ,zZ,yY)>Z)return;zZ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(zZ);if(U<Q.near||U>Q.far)return;return{distance:U,point:yY.clone().applyMatrix4(J.matrixWorld),index:Y,face:null,faceIndex:null,barycoord:null,object:J}}var vY=new P,fY=new P;class K9 extends B9{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let Z=0,W=Q.count;Z<W;Z+=2)vY.fromBufferAttribute(Q,Z),fY.fromBufferAttribute(Q,Z+1),$[Z]=Z===0?0:$[Z-1],$[Z+1]=$[Z]+vY.distanceTo(fY);J.setAttribute("lineDistance",new V0($,1))}else E0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class f6 extends B9{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class i7 extends CJ{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new F0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var hY=new h0,vZ=new Z8,PQ=new PJ,AQ=new P;class h6 extends JJ{constructor(J=new d0,Q=new i7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Points.threshold,H=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(PQ.copy($.boundingSphere),PQ.applyMatrix4(Z),PQ.radius+=W,J.ray.intersectsSphere(PQ)===!1)return;hY.copy(Z).invert(),vZ.copy(J.ray).applyMatrix4(hY);let Y=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=Y*Y,X=$.index,G=$.attributes.position;if(X!==null){let E=Math.max(0,H.start),q=Math.min(X.count,H.start+H.count);for(let N=E,R=q;N<R;N++){let k=X.getX(N);AQ.fromBufferAttribute(G,k),bY(AQ,k,K,Z,J,Q,this)}}else{let E=Math.max(0,H.start),q=Math.min(G.count,H.start+H.count);for(let N=E,R=q;N<R;N++)AQ.fromBufferAttribute(G,N),bY(AQ,N,K,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,H=Z.length;W<H;W++){let Y=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}}function bY(J,Q,$,Z,W,H,Y){let K=vZ.distanceSqToPoint(J);if(K<$){let X=new P;vZ.closestPointToPoint(J,X),X.applyMatrix4(Z);let U=W.ray.origin.distanceTo(X);if(U<W.near||U>W.far)return;H.push({distance:U,distanceToRay:Math.sqrt(K),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class cW extends kJ{constructor(J,Q,$,Z,W=1006,H=1006,Y,K,X){super(J,Q,$,Z,W,H,Y,K,X);this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let U=this;function G(){U.needsUpdate=!0,U._requestVideoFrameCallbackId=J.requestVideoFrameCallback(G)}if("requestVideoFrameCallback"in J)this._requestVideoFrameCallbackId=J.requestVideoFrameCallback(G)}clone(){return new this.constructor(this.image).copy(this)}update(){let J=this.image;if("requestVideoFrameCallback"in J===!1&&J.readyState>=J.HAVE_CURRENT_DATA)this.needsUpdate=!0}dispose(){if(this._requestVideoFrameCallbackId!==0)this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0;super.dispose()}}class BX extends cW{constructor(J,Q,$,Z,W,H,Y,K){super({},J,Q,$,Z,W,H,Y,K);this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(J){this.image=J,this.needsUpdate=!0}}class zX extends kJ{constructor(J,Q){super({width:J,height:Q});this.isFramebufferTexture=!0,this.magFilter=1003,this.minFilter=1003,this.generateMipmaps=!1,this.needsUpdate=!0}}class b6 extends kJ{constructor(J,Q,$,Z,W,H,Y,K,X,U,G,E){super(null,H,Y,K,X,U,Z,W,G,E);this.isCompressedTexture=!0,this.image={width:Q,height:$},this.mipmaps=J,this.flipY=!1,this.generateMipmaps=!1}}class CX extends b6{constructor(J,Q,$,Z,W,H){super(J,Q,$,W,H);this.isCompressedArrayTexture=!0,this.image.depth=Z,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class wX extends b6{constructor(J,Q,$){super(void 0,J[0].width,J[0].height,Q,$,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=J}}class o7 extends kJ{constructor(J=[],Q=301,$,Z,W,H,Y,K,X,U){super(J,Q,$,Z,W,H,Y,K,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class IX extends kJ{constructor(J,Q,$,Z,W,H,Y,K,X){super(J,Q,$,Z,W,H,Y,K,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Z7 extends kJ{constructor(J,Q,$=1014,Z,W,H,Y=1003,K=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,Z,W,H,Y,K,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new r9(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class nW extends Z7{constructor(J,Q=1014,$=301,Z,W,H=1003,Y=1003,K,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,$,Z,W,H,Y,K,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class E$ extends kJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class W8 extends d0{constructor(J=1,Q=1,$=1,Z=1,W=1,H=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:W,depthSegments:H};let Y=this;Z=Math.floor(Z),W=Math.floor(W),H=Math.floor(H);let K=[],X=[],U=[],G=[],E=0,q=0;N("z","y","x",-1,-1,$,Q,J,H,W,0),N("z","y","x",1,-1,$,Q,-J,H,W,1),N("x","z","y",1,1,J,$,Q,Z,H,2),N("x","z","y",1,-1,J,$,-Q,Z,H,3),N("x","y","z",1,-1,J,Q,$,Z,W,4),N("x","y","z",-1,-1,J,Q,-$,Z,W,5),this.setIndex(K),this.setAttribute("position",new V0(X,3)),this.setAttribute("normal",new V0(U,3)),this.setAttribute("uv",new V0(G,2));function N(R,k,O,F,D,L,V,A,w,I,M){let _=L/w,b=V/I,S=L/2,h=V/2,u=A/2,v=w+1,c=I+1,x=0,l=0,Q0=new P;for(let $0=0;$0<c;$0++){let U0=$0*b-h;for(let P0=0;P0<v;P0++){let H0=P0*_-S;Q0[R]=H0*F,Q0[k]=U0*D,Q0[O]=u,X.push(Q0.x,Q0.y,Q0.z),Q0[R]=0,Q0[k]=0,Q0[O]=A>0?1:-1,U.push(Q0.x,Q0.y,Q0.z),G.push(P0/w),G.push(1-$0/I),x+=1}}for(let $0=0;$0<I;$0++)for(let U0=0;U0<w;U0++){let P0=E+U0+v*$0,H0=E+U0+v*($0+1),XJ=E+(U0+1)+v*($0+1),YJ=E+(U0+1)+v*$0;K.push(P0,H0,YJ),K.push(H0,XJ,YJ),l+=6}Y.addGroup(q,l,M),q+=l,E+=x}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class N$ extends d0{constructor(J=1,Q=1,$=4,Z=8,W=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:Z,heightSegments:W},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),Z=Math.max(3,Math.floor(Z)),W=Math.max(1,Math.floor(W));let H=[],Y=[],K=[],X=[],U=Q/2,G=Math.PI/2*J,E=Q,q=2*G+E,N=$*2+W,R=Z+1,k=new P,O=new P;for(let F=0;F<=N;F++){let D=0,L=0,V=0,A=0;if(F<=$){let M=F/$,_=M*Math.PI/2;L=-U-J*Math.cos(_),V=J*Math.sin(_),A=-J*Math.cos(_),D=M*G}else if(F<=$+W){let M=(F-$)/W;L=-U+M*Q,V=J,A=0,D=G+M*E}else{let M=(F-$-W)/$,_=M*Math.PI/2;L=U+J*Math.sin(_),V=J*Math.cos(_),A=J*Math.sin(_),D=G+E+M*G}let w=Math.max(0,Math.min(1,D/q)),I=0;if(F===0)I=0.5/Z;else if(F===N)I=-0.5/Z;for(let M=0;M<=Z;M++){let _=M/Z,b=_*Math.PI*2,S=Math.sin(b),h=Math.cos(b);O.x=-V*h,O.y=L,O.z=V*S,Y.push(O.x,O.y,O.z),k.set(-V*h,A,V*S),k.normalize(),K.push(k.x,k.y,k.z),X.push(_+I,w)}if(F>0){let M=(F-1)*R;for(let _=0;_<Z;_++){let b=M+_,S=M+_+1,h=F*R+_,u=F*R+_+1;H.push(b,S,h),H.push(S,u,h)}}}this.setIndex(H),this.setAttribute("position",new V0(Y,3)),this.setAttribute("normal",new V0(K,3)),this.setAttribute("uv",new V0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N$(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class F$ extends d0{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let W=[],H=[],Y=[],K=[],X=new P,U=new s;H.push(0,0,0),Y.push(0,0,1),K.push(0.5,0.5);for(let G=0,E=3;G<=Q;G++,E+=3){let q=$+G/Q*Z;X.x=J*Math.cos(q),X.y=J*Math.sin(q),H.push(X.x,X.y,X.z),Y.push(0,0,1),U.x=(H[E]/J+1)/2,U.y=(H[E+1]/J+1)/2,K.push(U.x,U.y)}for(let G=1;G<=Q;G++)W.push(G,G+1,0);this.setIndex(W),this.setAttribute("position",new V0(H,3)),this.setAttribute("normal",new V0(Y,3)),this.setAttribute("uv",new V0(K,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F$(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class x6 extends d0{constructor(J=1,Q=1,$=1,Z=32,W=1,H=!1,Y=0,K=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:W,openEnded:H,thetaStart:Y,thetaLength:K};let X=this;Z=Math.floor(Z),W=Math.floor(W);let U=[],G=[],E=[],q=[],N=0,R=[],k=$/2,O=0;if(F(),H===!1){if(J>0)D(!0);if(Q>0)D(!1)}this.setIndex(U),this.setAttribute("position",new V0(G,3)),this.setAttribute("normal",new V0(E,3)),this.setAttribute("uv",new V0(q,2));function F(){let L=new P,V=new P,A=0,w=(Q-J)/$;for(let I=0;I<=W;I++){let M=[],_=I/W,b=_*(Q-J)+J;for(let S=0;S<=Z;S++){let h=S/Z,u=h*K+Y,v=Math.sin(u),c=Math.cos(u);V.x=b*v,V.y=-_*$+k,V.z=b*c,G.push(V.x,V.y,V.z),L.set(v,w,c).normalize(),E.push(L.x,L.y,L.z),q.push(h,1-_),M.push(N++)}R.push(M)}for(let I=0;I<Z;I++)for(let M=0;M<W;M++){let _=R[M][I],b=R[M+1][I],S=R[M+1][I+1],h=R[M][I+1];if(J>0||M!==0)U.push(_,b,h),A+=3;if(Q>0||M!==W-1)U.push(b,S,h),A+=3}X.addGroup(O,A,0),O+=A}function D(L){let V=N,A=new s,w=new P,I=0,M=L===!0?J:Q,_=L===!0?1:-1;for(let S=1;S<=Z;S++)G.push(0,k*_,0),E.push(0,_,0),q.push(0.5,0.5),N++;let b=N;for(let S=0;S<=Z;S++){let u=S/Z*K+Y,v=Math.cos(u),c=Math.sin(u);w.x=M*c,w.y=k*_,w.z=M*v,G.push(w.x,w.y,w.z),E.push(0,_,0),A.x=v*0.5+0.5,A.y=c*0.5*_+0.5,q.push(A.x,A.y),N++}for(let S=0;S<Z;S++){let h=V+S,u=b+S;if(L===!0)U.push(u,u+1,h);else U.push(u+1,u,h);I+=3}X.addGroup(O,I,L===!0?1:2),O+=I}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class g6 extends x6{constructor(J=1,Q=1,$=32,Z=1,W=!1,H=0,Y=Math.PI*2){super(0,J,Q,$,Z,W,H,Y);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:Z,openEnded:W,thetaStart:H,thetaLength:Y}}static fromJSON(J){return new g6(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class I8 extends d0{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let W=[],H=[];if(Y(Z),X($),U(),this.setAttribute("position",new V0(W,3)),this.setAttribute("normal",new V0(W.slice(),3)),this.setAttribute("uv",new V0(H,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function Y(F){let D=new P,L=new P,V=new P;for(let A=0;A<Q.length;A+=3)q(Q[A+0],D),q(Q[A+1],L),q(Q[A+2],V),K(D,L,V,F)}function K(F,D,L,V){let A=V+1,w=[];for(let I=0;I<=A;I++){w[I]=[];let M=F.clone().lerp(L,I/A),_=D.clone().lerp(L,I/A),b=A-I;for(let S=0;S<=b;S++)if(S===0&&I===A)w[I][S]=M;else w[I][S]=M.clone().lerp(_,S/b)}for(let I=0;I<A;I++)for(let M=0;M<2*(A-I)-1;M++){let _=Math.floor(M/2);if(M%2===0)E(w[I][_+1]),E(w[I+1][_]),E(w[I][_]);else E(w[I][_+1]),E(w[I+1][_+1]),E(w[I+1][_])}}function X(F){let D=new P;for(let L=0;L<W.length;L+=3)D.x=W[L+0],D.y=W[L+1],D.z=W[L+2],D.normalize().multiplyScalar(F),W[L+0]=D.x,W[L+1]=D.y,W[L+2]=D.z}function U(){let F=new P;for(let D=0;D<W.length;D+=3){F.x=W[D+0],F.y=W[D+1],F.z=W[D+2];let L=k(F)/2/Math.PI+0.5,V=O(F)/Math.PI+0.5;H.push(L,1-V)}N(),G()}function G(){for(let F=0;F<H.length;F+=6){let D=H[F+0],L=H[F+2],V=H[F+4],A=Math.max(D,L,V),w=Math.min(D,L,V);if(A>0.9&&w<0.1){if(D<0.2)H[F+0]+=1;if(L<0.2)H[F+2]+=1;if(V<0.2)H[F+4]+=1}}}function E(F){W.push(F.x,F.y,F.z)}function q(F,D){let L=F*3;D.x=J[L+0],D.y=J[L+1],D.z=J[L+2]}function N(){let F=new P,D=new P,L=new P,V=new P,A=new s,w=new s,I=new s;for(let M=0,_=0;M<W.length;M+=9,_+=6){F.set(W[M+0],W[M+1],W[M+2]),D.set(W[M+3],W[M+4],W[M+5]),L.set(W[M+6],W[M+7],W[M+8]),A.set(H[_+0],H[_+1]),w.set(H[_+2],H[_+3]),I.set(H[_+4],H[_+5]),V.copy(F).add(D).add(L).divideScalar(3);let b=k(V);R(A,_+0,F,b),R(w,_+2,D,b),R(I,_+4,L,b)}}function R(F,D,L,V){if(V<0&&F.x===1)H[D]=F.x-1;if(L.x===0&&L.z===0)H[D]=V/2/Math.PI+0.5}function k(F){return Math.atan2(F.z,-F.x)}function O(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new I8(J.vertices,J.indices,J.radius,J.detail)}}class O$ extends I8{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=1/$,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,-Z,-$,0,-Z,$,0,Z,-$,0,Z,$,0,-$,0,-Z,$,0,-Z,-$,0,Z,$,0,Z],H=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,H,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new O$(J.radius,J.detail)}}var TQ=new P,SQ=new P,CZ=new P,jQ=new rJ;class sW extends d0{constructor(J=null,Q=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:J,thresholdAngle:Q},J!==null){let Z=Math.pow(10,4),W=Math.cos(s8*Q),H=J.getIndex(),Y=J.getAttribute("position"),K=H?H.count:Y.count,X=[0,0,0],U=["a","b","c"],G=[,,,],E={},q=[];for(let N=0;N<K;N+=3){if(H)X[0]=H.getX(N),X[1]=H.getX(N+1),X[2]=H.getX(N+2);else X[0]=N,X[1]=N+1,X[2]=N+2;let{a:R,b:k,c:O}=jQ;if(R.fromBufferAttribute(Y,X[0]),k.fromBufferAttribute(Y,X[1]),O.fromBufferAttribute(Y,X[2]),jQ.getNormal(CZ),G[0]=`${Math.round(R.x*Z)},${Math.round(R.y*Z)},${Math.round(R.z*Z)}`,G[1]=`${Math.round(k.x*Z)},${Math.round(k.y*Z)},${Math.round(k.z*Z)}`,G[2]=`${Math.round(O.x*Z)},${Math.round(O.y*Z)},${Math.round(O.z*Z)}`,G[0]===G[1]||G[1]===G[2]||G[2]===G[0])continue;for(let F=0;F<3;F++){let D=(F+1)%3,L=G[F],V=G[D],A=jQ[U[F]],w=jQ[U[D]],I=`${L}_${V}`,M=`${V}_${L}`;if(M in E&&E[M]){if(CZ.dot(E[M].normal)<=W)q.push(A.x,A.y,A.z),q.push(w.x,w.y,w.z);E[M]=null}else if(!(I in E))E[I]={index0:X[F],index1:X[D],normal:CZ.clone()}}}for(let N in E)if(E[N]){let{index0:R,index1:k}=E[N];TQ.fromBufferAttribute(Y,R),SQ.fromBufferAttribute(Y,k),q.push(TQ.x,TQ.y,TQ.z),q.push(SQ.x,SQ.y,SQ.z)}this.setAttribute("position",new V0(q,3))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}}class N9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){E0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),W=0;Q.push(0);for(let H=1;H<=J;H++)$=this.getPoint(H/J),W+=$.distanceTo(Z),Q.push(W),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,W=$.length,H;if(Q)H=Q;else H=J*$[W-1];let Y=0,K=W-1,X;while(Y<=K)if(Z=Math.floor(Y+(K-Y)/2),X=$[Z]-H,X<0)Y=Z+1;else if(X>0)K=Z-1;else{K=Z;break}if(Z=K,$[Z]===H)return Z/(W-1);let U=$[Z],E=$[Z+1]-U,q=(H-U)/E;return(Z+q)/(W-1)}getTangent(J,Q){let Z=J-0.0001,W=J+0.0001;if(Z<0)Z=0;if(W>1)W=1;let H=this.getPoint(Z),Y=this.getPoint(W),K=Q||(H.isVector2?new s:new P);return K.copy(Y).sub(H).normalize(),K}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new P,Z=[],W=[],H=[],Y=new P,K=new h0;for(let q=0;q<=J;q++){let N=q/J;Z[q]=this.getTangentAt(N,new P)}W[0]=new P,H[0]=new P;let X=Number.MAX_VALUE,U=Math.abs(Z[0].x),G=Math.abs(Z[0].y),E=Math.abs(Z[0].z);if(U<=X)X=U,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(E<=X)$.set(0,0,1);Y.crossVectors(Z[0],$).normalize(),W[0].crossVectors(Z[0],Y),H[0].crossVectors(Z[0],W[0]);for(let q=1;q<=J;q++){if(W[q]=W[q-1].clone(),H[q]=H[q-1].clone(),Y.crossVectors(Z[q-1],Z[q]),Y.length()>Number.EPSILON){Y.normalize();let N=Math.acos(l0(Z[q-1].dot(Z[q]),-1,1));W[q].applyMatrix4(K.makeRotationAxis(Y,N))}H[q].crossVectors(Z[q],W[q])}if(Q===!0){let q=Math.acos(l0(W[0].dot(W[J]),-1,1));if(q/=J,Z[0].dot(Y.crossVectors(W[0],W[J]))>0)q=-q;for(let N=1;N<=J;N++)W[N].applyMatrix4(K.makeRotationAxis(Z[N],q*N)),H[N].crossVectors(Z[N],W[N])}return{tangents:Z,normals:W,binormals:H}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class p6 extends N9{constructor(J=0,Q=0,$=1,Z=1,W=0,H=Math.PI*2,Y=!1,K=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=W,this.aEndAngle=H,this.aClockwise=Y,this.aRotation=K}getPoint(J,Q=new s){let $=Q,Z=Math.PI*2,W=this.aEndAngle-this.aStartAngle,H=Math.abs(W)<Number.EPSILON;while(W<0)W+=Z;while(W>Z)W-=Z;if(W<Number.EPSILON)if(H)W=0;else W=Z;if(this.aClockwise===!0&&!H)if(W===Z)W=-Z;else W=W-Z;let Y=this.aStartAngle+J*W,K=this.aX+this.xRadius*Math.cos(Y),X=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=K-this.aX,q=X-this.aY;K=E*U-q*G+this.aX,X=E*G+q*U+this.aY}return $.set(K,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class iW extends p6{constructor(J,Q,$,Z,W,H){super(J,Q,$,$,Z,W,H);this.isArcCurve=!0,this.type="ArcCurve"}}function oW(){let J=0,Q=0,$=0,Z=0;function W(H,Y,K,X){J=H,Q=K,$=-3*H+3*Y-2*K-X,Z=2*H-2*Y+K+X}return{initCatmullRom:function(H,Y,K,X,U){W(Y,K,U*(K-H),U*(X-Y))},initNonuniformCatmullRom:function(H,Y,K,X,U,G,E){let q=(Y-H)/U-(K-H)/(U+G)+(K-Y)/G,N=(K-Y)/G-(X-Y)/(G+E)+(X-K)/E;q*=G,N*=G,W(Y,K,q,N)},calc:function(H){let Y=H*H,K=Y*H;return J+Q*H+$*Y+Z*K}}}var yQ=new P,wZ=new oW,IZ=new oW,_Z=new oW;class aW extends N9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new P){let $=Q,Z=this.points,W=Z.length,H=(W-(this.closed?0:1))*J,Y=Math.floor(H),K=H-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/W)+1)*W;else if(K===0&&Y===W-1)Y=W-2,K=1;let X,U;if(this.closed||Y>0)X=Z[(Y-1)%W];else yQ.subVectors(Z[0],Z[1]).add(Z[0]),X=yQ;let G=Z[Y%W],E=Z[(Y+1)%W];if(this.closed||Y+2<W)U=Z[(Y+2)%W];else yQ.subVectors(Z[W-1],Z[W-2]).add(Z[W-1]),U=yQ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let q=this.curveType==="chordal"?0.5:0.25,N=Math.pow(X.distanceToSquared(G),q),R=Math.pow(G.distanceToSquared(E),q),k=Math.pow(E.distanceToSquared(U),q);if(R<0.0001)R=1;if(N<0.0001)N=R;if(k<0.0001)k=R;wZ.initNonuniformCatmullRom(X.x,G.x,E.x,U.x,N,R,k),IZ.initNonuniformCatmullRom(X.y,G.y,E.y,U.y,N,R,k),_Z.initNonuniformCatmullRom(X.z,G.z,E.z,U.z,N,R,k)}else if(this.curveType==="catmullrom")wZ.initCatmullRom(X.x,G.x,E.x,U.x,this.tension),IZ.initCatmullRom(X.y,G.y,E.y,U.y,this.tension),_Z.initCatmullRom(X.z,G.z,E.z,U.z,this.tension);return $.set(wZ.calc(K),IZ.calc(K),_Z.calc(K)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new P().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function xY(J,Q,$,Z,W){let H=(Z-Q)*0.5,Y=(W-$)*0.5,K=J*J,X=J*K;return(2*$-2*Z+H+Y)*X+(-3*$+3*Z-2*H-Y)*K+H*J+$}function nq(J,Q){let $=1-J;return $*$*Q}function sq(J,Q){return 2*(1-J)*J*Q}function iq(J,Q){return J*J*Q}function O6(J,Q,$,Z){return nq(J,Q)+sq(J,$)+iq(J,Z)}function oq(J,Q){let $=1-J;return $*$*$*Q}function aq(J,Q){let $=1-J;return 3*$*$*J*Q}function rq(J,Q){return 3*(1-J)*J*J*Q}function tq(J,Q){return J*J*J*Q}function R6(J,Q,$,Z,W){return oq(J,Q)+aq(J,$)+rq(J,Z)+tq(J,W)}class R$ extends N9{constructor(J=new s,Q=new s,$=new s,Z=new s){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new s){let $=Q,Z=this.v0,W=this.v1,H=this.v2,Y=this.v3;return $.set(R6(J,Z.x,W.x,H.x,Y.x),R6(J,Z.y,W.y,H.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class rW extends N9{constructor(J=new P,Q=new P,$=new P,Z=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new P){let $=Q,Z=this.v0,W=this.v1,H=this.v2,Y=this.v3;return $.set(R6(J,Z.x,W.x,H.x,Y.x),R6(J,Z.y,W.y,H.y,Y.y),R6(J,Z.z,W.z,H.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class k$ extends N9{constructor(J=new s,Q=new s){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new s){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new s){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class tW extends N9{constructor(J=new P,Q=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new P){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new P){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class L$ extends N9{constructor(J=new s,Q=new s,$=new s){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new s){let $=Q,Z=this.v0,W=this.v1,H=this.v2;return $.set(O6(J,Z.x,W.x,H.x),O6(J,Z.y,W.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class D$ extends N9{constructor(J=new P,Q=new P,$=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new P){let $=Q,Z=this.v0,W=this.v1,H=this.v2;return $.set(O6(J,Z.x,W.x,H.x),O6(J,Z.y,W.y,H.y),O6(J,Z.z,W.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class M$ extends N9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new s){let $=Q,Z=this.points,W=(Z.length-1)*J,H=Math.floor(W),Y=W-H,K=Z[H===0?H:H-1],X=Z[H],U=Z[H>Z.length-2?Z.length-1:H+1],G=Z[H>Z.length-3?Z.length-1:H+2];return $.set(xY(Y,K.x,X.x,U.x,G.x),xY(Y,K.y,X.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new s().fromArray(Z))}return this}}var sQ=Object.freeze({__proto__:null,ArcCurve:iW,CatmullRomCurve3:aW,CubicBezierCurve:R$,CubicBezierCurve3:rW,EllipseCurve:p6,LineCurve:k$,LineCurve3:tW,QuadraticBezierCurve:L$,QuadraticBezierCurve3:D$,SplineCurve:M$});class eW extends N9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sQ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),W=0;while(W<Z.length){if(Z[W]>=$){let H=Z[W]-$,Y=this.curves[W],K=Y.getLength(),X=K===0?0:1-H/K;return Y.getPointAt(X,Q)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,W=this.curves;Z<W.length;Z++){let H=W[Z],Y=H.isEllipseCurve?J*2:H.isLineCurve||H.isLineCurve3?1:H.isSplineCurve?J*H.points.length:J,K=H.getPoints(Y);for(let X=0;X<K.length;X++){let U=K[X];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new sQ[Z.type]().fromJSON(Z))}return this}}class D6 extends eW{constructor(J){super();if(this.type="Path",this.currentPoint=new s,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new k$(this.currentPoint.clone(),new s(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let W=new L$(this.currentPoint.clone(),new s(J,Q),new s($,Z));return this.curves.push(W),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,W,H){let Y=new R$(this.currentPoint.clone(),new s(J,Q),new s($,Z),new s(W,H));return this.curves.push(Y),this.currentPoint.set(W,H),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new M$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,W,H){let Y=this.currentPoint.x,K=this.currentPoint.y;return this.absarc(J+Y,Q+K,$,Z,W,H),this}absarc(J,Q,$,Z,W,H){return this.absellipse(J,Q,$,$,Z,W,H),this}ellipse(J,Q,$,Z,W,H,Y,K){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Q+U,$,Z,W,H,Y,K),this}absellipse(J,Q,$,Z,W,H,Y,K){let X=new p6(J,Q,$,Z,W,H,Y,K);if(this.curves.length>0){let G=X.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class k8 extends D6{constructor(J){super(J);this.uuid=W9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new D6().fromJSON(Z))}return this}}function eq(J,Q,$=2){let Z=Q&&Q.length,W=Z?Q[0]*$:J.length,H=_X(J,0,W,$,!0),Y=[];if(!H||H.next===H.prev)return Y;let K,X,U;if(Z)H=WE(J,Q,H,$);if(J.length>80*$){K=J[0],X=J[1];let G=K,E=X;for(let q=$;q<W;q+=$){let N=J[q],R=J[q+1];if(N<K)K=N;if(R<X)X=R;if(N>G)G=N;if(R>E)E=R}U=Math.max(G-K,E-X),U=U!==0?32767/U:0}return M6(H,Y,$,K,X,U,0),Y}function _X(J,Q,$,Z,W){let H;if(W===OE(J,Q,$,Z)>0)for(let Y=Q;Y<$;Y+=Z)H=gY(Y/Z|0,J[Y],J[Y+1],H);else for(let Y=$-Z;Y>=Q;Y-=Z)H=gY(Y/Z|0,J[Y],J[Y+1],H);if(H&&f7(H,H.next))B6(H),H=H.next;return H}function o8(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(f7($,$.next)||LJ($.prev,$,$.next)===0)){if(B6($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function M6(J,Q,$,Z,W,H,Y){if(!J)return;if(!Y&&H)UE(J,Z,W,H);let K=J;while(J.prev!==J.next){let{prev:X,next:U}=J;if(H?QE(J,Z,W,H):JE(J)){Q.push(X.i,J.i,U.i),B6(J),J=U.next,K=U.next;continue}if(J=U,J===K){if(!Y)M6(o8(J),Q,$,Z,W,H,1);else if(Y===1)J=$E(o8(J),Q),M6(J,Q,$,Z,W,H,2);else if(Y===2)ZE(J,Q,$,Z,W,H);break}}}function JE(J){let Q=J.prev,$=J,Z=J.next;if(LJ(Q,$,Z)>=0)return!1;let W=Q.x,H=$.x,Y=Z.x,K=Q.y,X=$.y,U=Z.y,G=Math.min(W,H,Y),E=Math.min(K,X,U),q=Math.max(W,H,Y),N=Math.max(K,X,U),R=Z.next;while(R!==Q){if(R.x>=G&&R.x<=q&&R.y>=E&&R.y<=N&&N6(W,K,H,X,Y,U,R.x,R.y)&&LJ(R.prev,R,R.next)>=0)return!1;R=R.next}return!0}function QE(J,Q,$,Z){let W=J.prev,H=J,Y=J.next;if(LJ(W,H,Y)>=0)return!1;let K=W.x,X=H.x,U=Y.x,G=W.y,E=H.y,q=Y.y,N=Math.min(K,X,U),R=Math.min(G,E,q),k=Math.max(K,X,U),O=Math.max(G,E,q),F=fZ(N,R,Q,$,Z),D=fZ(k,O,Q,$,Z),L=J.prevZ,V=J.nextZ;while(L&&L.z>=F&&V&&V.z<=D){if(L.x>=N&&L.x<=k&&L.y>=R&&L.y<=O&&L!==W&&L!==Y&&N6(K,G,X,E,U,q,L.x,L.y)&&LJ(L.prev,L,L.next)>=0)return!1;if(L=L.prevZ,V.x>=N&&V.x<=k&&V.y>=R&&V.y<=O&&V!==W&&V!==Y&&N6(K,G,X,E,U,q,V.x,V.y)&&LJ(V.prev,V,V.next)>=0)return!1;V=V.nextZ}while(L&&L.z>=F){if(L.x>=N&&L.x<=k&&L.y>=R&&L.y<=O&&L!==W&&L!==Y&&N6(K,G,X,E,U,q,L.x,L.y)&&LJ(L.prev,L,L.next)>=0)return!1;L=L.prevZ}while(V&&V.z<=D){if(V.x>=N&&V.x<=k&&V.y>=R&&V.y<=O&&V!==W&&V!==Y&&N6(K,G,X,E,U,q,V.x,V.y)&&LJ(V.prev,V,V.next)>=0)return!1;V=V.nextZ}return!0}function $E(J,Q){let $=J;do{let Z=$.prev,W=$.next.next;if(!f7(Z,W)&&AX(Z,$,$.next,W)&&V6(Z,W)&&V6(W,Z))Q.push(Z.i,$.i,W.i),B6($),B6($.next),$=J=W;$=$.next}while($!==J);return o8($)}function ZE(J,Q,$,Z,W,H){let Y=J;do{let K=Y.next.next;while(K!==Y.prev){if(Y.i!==K.i&&EE(Y,K)){let X=TX(Y,K);Y=o8(Y,Y.next),X=o8(X,X.next),M6(Y,Q,$,Z,W,H,0),M6(X,Q,$,Z,W,H,0);return}K=K.next}Y=Y.next}while(Y!==J)}function WE(J,Q,$,Z){let W=[];for(let H=0,Y=Q.length;H<Y;H++){let K=Q[H]*Z,X=H<Y-1?Q[H+1]*Z:J.length,U=_X(J,K,X,Z,!1);if(U===U.next)U.steiner=!0;W.push(qE(U))}W.sort(HE);for(let H=0;H<W.length;H++)$=YE(W[H],$);return $}function HE(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),W=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-W}}return $}function YE(J,Q){let $=KE(J,Q);if(!$)return Q;let Z=TX($,J);return o8(Z,Z.next),o8($,$.next)}function KE(J,Q){let $=Q,Z=J.x,W=J.y,H=-1/0,Y;if(f7(J,$))return $;do{if(f7(J,$.next))return $.next;else if(W<=$.y&&W>=$.next.y&&$.next.y!==$.y){let E=$.x+(W-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=Z&&E>H){if(H=E,Y=$.x<$.next.x?$:$.next,E===Z)return Y}}$=$.next}while($!==Q);if(!Y)return null;let K=Y,X=Y.x,U=Y.y,G=1/0;$=Y;do{if(Z>=$.x&&$.x>=X&&Z!==$.x&&PX(W<U?Z:H,W,X,U,W<U?H:Z,W,$.x,$.y)){let E=Math.abs(W-$.y)/(Z-$.x);if(V6($,J)&&(E<G||E===G&&($.x>Y.x||$.x===Y.x&&XE(Y,$))))Y=$,G=E}$=$.next}while($!==K);return Y}function XE(J,Q){return LJ(J.prev,J,Q.prev)<0&&LJ(Q.next,J,J.next)<0}function UE(J,Q,$,Z){let W=J;do{if(W.z===0)W.z=fZ(W.x,W.y,Q,$,Z);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,GE(W)}function GE(J){let Q,$=1;do{let Z=J,W;J=null;let H=null;Q=0;while(Z){Q++;let Y=Z,K=0;for(let U=0;U<$;U++)if(K++,Y=Y.nextZ,!Y)break;let X=$;while(K>0||X>0&&Y){if(K!==0&&(X===0||!Y||Z.z<=Y.z))W=Z,Z=Z.nextZ,K--;else W=Y,Y=Y.nextZ,X--;if(H)H.nextZ=W;else J=W;W.prevZ=H,H=W}Z=Y}H.nextZ=null,$*=2}while(Q>1);return J}function fZ(J,Q,$,Z,W){return J=(J-$)*W|0,Q=(Q-Z)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function qE(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function PX(J,Q,$,Z,W,H,Y,K){return(W-Y)*(Q-K)>=(J-Y)*(H-K)&&(J-Y)*(Z-K)>=($-Y)*(Q-K)&&($-Y)*(H-K)>=(W-Y)*(Z-K)}function N6(J,Q,$,Z,W,H,Y,K){return!(J===Y&&Q===K)&&PX(J,Q,$,Z,W,H,Y,K)}function EE(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!NE(J,Q)&&(V6(J,Q)&&V6(Q,J)&&FE(J,Q)&&(LJ(J.prev,J,Q.prev)||LJ(J,Q.prev,Q))||f7(J,Q)&&LJ(J.prev,J,J.next)>0&&LJ(Q.prev,Q,Q.next)>0)}function LJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function f7(J,Q){return J.x===Q.x&&J.y===Q.y}function AX(J,Q,$,Z){let W=fQ(LJ(J,Q,$)),H=fQ(LJ(J,Q,Z)),Y=fQ(LJ($,Z,J)),K=fQ(LJ($,Z,Q));if(W!==H&&Y!==K)return!0;if(W===0&&vQ(J,$,Q))return!0;if(H===0&&vQ(J,Z,Q))return!0;if(Y===0&&vQ($,J,Z))return!0;if(K===0&&vQ($,Q,Z))return!0;return!1}function vQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function fQ(J){return J>0?1:J<0?-1:0}function NE(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&AX($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function V6(J,Q){return LJ(J.prev,J,J.next)<0?LJ(J,Q,J.next)>=0&&LJ(J,J.prev,Q)>=0:LJ(J,Q,J.prev)<0||LJ(J,J.next,Q)<0}function FE(J,Q){let $=J,Z=!1,W=(J.x+Q.x)/2,H=(J.y+Q.y)/2;do{if($.y>H!==$.next.y>H&&$.next.y!==$.y&&W<($.next.x-$.x)*(H-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function TX(J,Q){let $=hZ(J.i,J.x,J.y),Z=hZ(Q.i,Q.x,Q.y),W=J.next,H=Q.prev;return J.next=Q,Q.prev=J,$.next=W,W.prev=$,Z.next=$,$.prev=Z,H.next=Z,Z.prev=H,Z}function gY(J,Q,$,Z){let W=hZ(J,Q,$);if(!Z)W.prev=W,W.next=W;else W.next=Z.next,W.prev=Z,Z.next.prev=W,Z.next=W;return W}function B6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function hZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function OE(J,Q,$,Z){let W=0;for(let H=Q,Y=$-Z;H<$;H+=Z)W+=(J[Y]-J[H])*(J[H+1]+J[Y+1]),Y=H;return W}class SX{static triangulate(J,Q,$=2){return eq(J,Q,$)}}class V9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,W=0;W<Q;Z=W++)$+=J[Z].x*J[W].y-J[W].x*J[Z].y;return $*0.5}static isClockWise(J){return V9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],W=[];pY(J),lY($,J);let H=J.length;Q.forEach(pY);for(let K=0;K<Q.length;K++)Z.push(H),H+=Q[K].length,lY($,Q[K]);let Y=SX.triangulate($,Z);for(let K=0;K<Y.length;K+=3)W.push(Y.slice(K,K+3));return W}}function pY(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function lY(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class V$ extends d0{constructor(J=new k8([new s(0.5,0.5),new s(-0.5,0.5),new s(-0.5,-0.5),new s(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],W=[];for(let Y=0,K=J.length;Y<K;Y++){let X=J[Y];H(X)}this.setAttribute("position",new V0(Z,3)),this.setAttribute("uv",new V0(W,2)),this.computeVertexNormals();function H(Y){let K=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,G=Q.depth!==void 0?Q.depth:1,E=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,q=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,N=Q.bevelSize!==void 0?Q.bevelSize:q-0.1,R=Q.bevelOffset!==void 0?Q.bevelOffset:0,k=Q.bevelSegments!==void 0?Q.bevelSegments:3,O=Q.extrudePath,F=Q.UVGenerator!==void 0?Q.UVGenerator:RE,D,L=!1,V,A,w,I;if(O){D=O.getSpacedPoints(U),L=!0,E=!1;let r=O.isCatmullRomCurve3?O.closed:!1;V=O.computeFrenetFrames(U,r),A=new P,w=new P,I=new P}if(!E)k=0,q=0,N=0,R=0;let M=Y.extractPoints(X),_=M.shape,b=M.holes;if(!V9.isClockWise(_)){_=_.reverse();for(let r=0,Z0=b.length;r<Z0;r++){let e=b[r];if(V9.isClockWise(e))b[r]=e.reverse()}}function h(r){let k0=r[0];for(let T=1;T<=r.length;T++){let x0=T%r.length,q0=r[x0],g0=q0.x-k0.x,Y0=q0.y-k0.y,u0=g0*g0+Y0*Y0,C=Math.max(Math.abs(q0.x),Math.abs(q0.y),Math.abs(k0.x),Math.abs(k0.y)),B=0.000000000000000000010000000000000001*C*C;if(u0<=B){r.splice(x0,1),T--;continue}k0=q0}}h(_),b.forEach(h);let u=b.length,v=_;for(let r=0;r<u;r++){let Z0=b[r];_=_.concat(Z0)}function c(r,Z0,e){if(!Z0)j0("ExtrudeGeometry: vec does not exist");return r.clone().addScaledVector(Z0,e)}let x=_.length;function l(r,Z0,e){let k0,T,x0,q0=r.x-Z0.x,g0=r.y-Z0.y,Y0=e.x-r.x,u0=e.y-r.y,C=q0*q0+g0*g0,B=q0*u0-g0*Y0;if(Math.abs(B)>Number.EPSILON){let f=Math.sqrt(C),n=Math.sqrt(Y0*Y0+u0*u0),t=Z0.x-g0/f,m=Z0.y+q0/f,z0=e.x-u0/n,O0=e.y+Y0/n,S0=((z0-t)*u0-(O0-m)*Y0)/(q0*u0-g0*Y0);k0=t+q0*S0-r.x,T=m+g0*S0-r.y;let b0=k0*k0+T*T;if(b0<=2)return new s(k0,T);else x0=Math.sqrt(b0/2)}else{let f=!1;if(q0>Number.EPSILON){if(Y0>Number.EPSILON)f=!0}else if(q0<-Number.EPSILON){if(Y0<-Number.EPSILON)f=!0}else if(Math.sign(g0)===Math.sign(u0))f=!0;if(f)k0=-g0,T=q0,x0=Math.sqrt(C);else k0=q0,T=g0,x0=Math.sqrt(C/2)}return new s(k0/x0,T/x0)}let Q0=[];for(let r=0,Z0=v.length,e=Z0-1,k0=r+1;r<Z0;r++,e++,k0++){if(e===Z0)e=0;if(k0===Z0)k0=0;Q0[r]=l(v[r],v[e],v[k0])}let $0=[],U0,P0=Q0.concat();for(let r=0,Z0=u;r<Z0;r++){let e=b[r];U0=[];for(let k0=0,T=e.length,x0=T-1,q0=k0+1;k0<T;k0++,x0++,q0++){if(x0===T)x0=0;if(q0===T)q0=0;U0[k0]=l(e[k0],e[x0],e[q0])}$0.push(U0),P0=P0.concat(U0)}let H0;if(k===0)H0=V9.triangulateShape(v,b);else{let r=[],Z0=[];for(let e=0;e<k;e++){let k0=e/k,T=q*Math.cos(k0*Math.PI/2),x0=N*Math.sin(k0*Math.PI/2)+R;for(let q0=0,g0=v.length;q0<g0;q0++){let Y0=c(v[q0],Q0[q0],x0);if(N0(Y0.x,Y0.y,-T),k0===0)r.push(Y0)}for(let q0=0,g0=u;q0<g0;q0++){let Y0=b[q0];U0=$0[q0];let u0=[];for(let C=0,B=Y0.length;C<B;C++){let f=c(Y0[C],U0[C],x0);if(N0(f.x,f.y,-T),k0===0)u0.push(f)}if(k0===0)Z0.push(u0)}}H0=V9.triangulateShape(r,Z0)}let XJ=H0.length,YJ=N+R;for(let r=0;r<x;r++){let Z0=E?c(_[r],P0[r],YJ):_[r];if(!L)N0(Z0.x,Z0.y,0);else w.copy(V.normals[0]).multiplyScalar(Z0.x),A.copy(V.binormals[0]).multiplyScalar(Z0.y),I.copy(D[0]).add(w).add(A),N0(I.x,I.y,I.z)}for(let r=1;r<=U;r++)for(let Z0=0;Z0<x;Z0++){let e=E?c(_[Z0],P0[Z0],YJ):_[Z0];if(!L)N0(e.x,e.y,G/U*r);else w.copy(V.normals[r]).multiplyScalar(e.x),A.copy(V.binormals[r]).multiplyScalar(e.y),I.copy(D[r]).add(w).add(A),N0(I.x,I.y,I.z)}for(let r=k-1;r>=0;r--){let Z0=r/k,e=q*Math.cos(Z0*Math.PI/2),k0=N*Math.sin(Z0*Math.PI/2)+R;for(let T=0,x0=v.length;T<x0;T++){let q0=c(v[T],Q0[T],k0);N0(q0.x,q0.y,G+e)}for(let T=0,x0=b.length;T<x0;T++){let q0=b[T];U0=$0[T];for(let g0=0,Y0=q0.length;g0<Y0;g0++){let u0=c(q0[g0],U0[g0],k0);if(!L)N0(u0.x,u0.y,G+e);else N0(u0.x,u0.y+D[U-1].y,D[U-1].x+e)}}}i(),G0();function i(){let r=Z.length/3;if(E){let Z0=0,e=x*Z0;for(let k0=0;k0<XJ;k0++){let T=H0[k0];f0(T[2]+e,T[1]+e,T[0]+e)}Z0=U+k*2,e=x*Z0;for(let k0=0;k0<XJ;k0++){let T=H0[k0];f0(T[0]+e,T[1]+e,T[2]+e)}}else{for(let Z0=0;Z0<XJ;Z0++){let e=H0[Z0];f0(e[2],e[1],e[0])}for(let Z0=0;Z0<XJ;Z0++){let e=H0[Z0];f0(e[0]+x*U,e[1]+x*U,e[2]+x*U)}}$.addGroup(r,Z.length/3-r,0)}function G0(){let r=Z.length/3,Z0=0;B0(v,Z0),Z0+=v.length;for(let e=0,k0=b.length;e<k0;e++){let T=b[e];B0(T,Z0),Z0+=T.length}$.addGroup(r,Z.length/3-r,1)}function B0(r,Z0){let e=r.length;while(--e>=0){let k0=e,T=e-1;if(T<0)T=r.length-1;for(let x0=0,q0=U+k*2;x0<q0;x0++){let g0=x*x0,Y0=x*(x0+1),u0=Z0+k0+g0,C=Z0+T+g0,B=Z0+T+Y0,f=Z0+k0+Y0;$J(u0,C,B,f)}}}function N0(r,Z0,e){K.push(r),K.push(Z0),K.push(e)}function f0(r,Z0,e){c0(r),c0(Z0),c0(e);let k0=Z.length/3,T=F.generateTopUV($,Z,k0-3,k0-2,k0-1);s0(T[0]),s0(T[1]),s0(T[2])}function $J(r,Z0,e,k0){c0(r),c0(Z0),c0(k0),c0(Z0),c0(e),c0(k0);let T=Z.length/3,x0=F.generateSideWallUV($,Z,T-6,T-3,T-2,T-1);s0(x0[0]),s0(x0[1]),s0(x0[3]),s0(x0[1]),s0(x0[2]),s0(x0[3])}function c0(r){Z.push(K[r*3+0]),Z.push(K[r*3+1]),Z.push(K[r*3+2])}function s0(r){W.push(r.x),W.push(r.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return kE(Q,$,J)}static fromJSON(J,Q){let $=[];for(let W=0,H=J.shapes.length;W<H;W++){let Y=Q[J.shapes[W]];$.push(Y)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new sQ[Z.type]().fromJSON(Z);return new V$($,J.options)}}var RE={generateTopUV:function(J,Q,$,Z,W){let H=Q[$*3],Y=Q[$*3+1],K=Q[Z*3],X=Q[Z*3+1],U=Q[W*3],G=Q[W*3+1];return[new s(H,Y),new s(K,X),new s(U,G)]},generateSideWallUV:function(J,Q,$,Z,W,H){let Y=Q[$*3],K=Q[$*3+1],X=Q[$*3+2],U=Q[Z*3],G=Q[Z*3+1],E=Q[Z*3+2],q=Q[W*3],N=Q[W*3+1],R=Q[W*3+2],k=Q[H*3],O=Q[H*3+1],F=Q[H*3+2];if(Math.abs(K-G)<Math.abs(Y-U))return[new s(Y,1-X),new s(U,1-E),new s(q,1-R),new s(k,1-F)];else return[new s(K,1-X),new s(G,1-E),new s(N,1-R),new s(O,1-F)]}};function kE(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,W=J.length;Z<W;Z++){let H=J[Z];$.shapes.push(H.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class B$ extends I8{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],W=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,W,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new B$(J.radius,J.detail)}}class z$ extends d0{constructor(J=[new s(0,-0.5),new s(0.5,0),new s(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=l0(Z,0,Math.PI*2);let W=[],H=[],Y=[],K=[],X=[],U=1/Q,G=new P,E=new s,q=new P,N=new P,R=new P,k=0,O=0;for(let F=0;F<=J.length-1;F++)switch(F){case 0:k=J[F+1].x-J[F].x,O=J[F+1].y-J[F].y,q.x=O*1,q.y=-k,q.z=O*0,R.copy(q),q.normalize(),K.push(q.x,q.y,q.z);break;case J.length-1:K.push(R.x,R.y,R.z);break;default:k=J[F+1].x-J[F].x,O=J[F+1].y-J[F].y,q.x=O*1,q.y=-k,q.z=O*0,N.copy(q),q.x+=R.x,q.y+=R.y,q.z+=R.z,q.normalize(),K.push(q.x,q.y,q.z),R.copy(N)}for(let F=0;F<=Q;F++){let D=$+F*U*Z,L=Math.sin(D),V=Math.cos(D);for(let A=0;A<=J.length-1;A++){G.x=J[A].x*L,G.y=J[A].y,G.z=J[A].x*V,H.push(G.x,G.y,G.z),E.x=F/Q,E.y=A/(J.length-1),Y.push(E.x,E.y);let w=K[3*A+0]*L,I=K[3*A+1],M=K[3*A+0]*V;X.push(w,I,M)}}for(let F=0;F<Q;F++)for(let D=0;D<J.length-1;D++){let L=D+F*J.length,V=L,A=L+J.length,w=L+J.length+1,I=L+1;W.push(V,A,I),W.push(w,I,A)}this.setIndex(W),this.setAttribute("position",new V0(H,3)),this.setAttribute("uv",new V0(Y,2)),this.setAttribute("normal",new V0(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new z$(J.points,J.segments,J.phiStart,J.phiLength)}}class l6 extends I8{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new l6(J.radius,J.detail)}}class a7 extends d0{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let W=J/2,H=Q/2,Y=Math.floor($),K=Math.floor(Z),X=Y+1,U=K+1,G=J/Y,E=Q/K,q=[],N=[],R=[],k=[];for(let O=0;O<U;O++){let F=O*E-H;for(let D=0;D<X;D++){let L=D*G-W;N.push(L,-F,0),R.push(0,0,1),k.push(D/Y),k.push(1-O/K)}}for(let O=0;O<K;O++)for(let F=0;F<Y;F++){let D=F+X*O,L=F+X*(O+1),V=F+1+X*(O+1),A=F+1+X*O;q.push(D,L,A),q.push(L,V,A)}this.setIndex(q),this.setAttribute("position",new V0(N,3)),this.setAttribute("normal",new V0(R,3)),this.setAttribute("uv",new V0(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a7(J.width,J.height,J.widthSegments,J.heightSegments)}}class C$ extends d0{constructor(J=0.5,Q=1,$=32,Z=1,W=0,H=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:W,thetaLength:H},$=Math.max(3,$),Z=Math.max(1,Z);let Y=[],K=[],X=[],U=[],G=J,E=(Q-J)/Z,q=new P,N=new s;for(let R=0;R<=Z;R++){for(let k=0;k<=$;k++){let O=W+k/$*H;q.x=G*Math.cos(O),q.y=G*Math.sin(O),K.push(q.x,q.y,q.z),X.push(0,0,1),N.x=(q.x/Q+1)/2,N.y=(q.y/Q+1)/2,U.push(N.x,N.y)}G+=E}for(let R=0;R<Z;R++){let k=R*($+1);for(let O=0;O<$;O++){let F=O+k,D=F,L=F+$+1,V=F+$+2,A=F+1;Y.push(D,L,A),Y.push(L,V,A)}}this.setIndex(Y),this.setAttribute("position",new V0(K,3)),this.setAttribute("normal",new V0(X,3)),this.setAttribute("uv",new V0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new C$(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class w$ extends d0{constructor(J=new k8([new s(0,0.5),new s(-0.5,-0.5),new s(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],W=[],H=[],Y=0,K=0;if(Array.isArray(J)===!1)X(J);else for(let U=0;U<J.length;U++)X(J[U]),this.addGroup(Y,K,U),Y+=K,K=0;this.setIndex($),this.setAttribute("position",new V0(Z,3)),this.setAttribute("normal",new V0(W,3)),this.setAttribute("uv",new V0(H,2));function X(U){let G=Z.length/3,E=U.extractPoints(Q),q=E.shape,N=E.holes;if(V9.isClockWise(q)===!1)q=q.reverse();for(let k=0,O=N.length;k<O;k++){let F=N[k];if(V9.isClockWise(F)===!0)N[k]=F.reverse()}let R=V9.triangulateShape(q,N);for(let k=0,O=N.length;k<O;k++){let F=N[k];q=q.concat(F)}for(let k=0,O=q.length;k<O;k++){let F=q[k];Z.push(F.x,F.y,0),W.push(0,0,1),H.push(F.x,F.y)}for(let k=0,O=R.length;k<O;k++){let F=R[k],D=F[0]+G,L=F[1]+G,V=F[2]+G;$.push(D,L,V),K+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return LE(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,W=J.shapes.length;Z<W;Z++){let H=Q[J.shapes[Z]];$.push(H)}return new w$($,J.curveSegments)}}function LE(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let W=J[$];Q.shapes.push(W.uuid)}else Q.shapes.push(J.uuid);return Q}class d6 extends d0{constructor(J=1,Q=32,$=16,Z=0,W=Math.PI*2,H=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:W,thetaStart:H,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let K=Math.min(H+Y,Math.PI),X=0,U=[],G=new P,E=new P,q=[],N=[],R=[],k=[];for(let O=0;O<=$;O++){let F=[],D=O/$,L=0;if(O===0&&H===0)L=0.5/Q;else if(O===$&&K===Math.PI)L=-0.5/Q;for(let V=0;V<=Q;V++){let A=V/Q;G.x=-J*Math.cos(Z+A*W)*Math.sin(H+D*Y),G.y=J*Math.cos(H+D*Y),G.z=J*Math.sin(Z+A*W)*Math.sin(H+D*Y),N.push(G.x,G.y,G.z),E.copy(G).normalize(),R.push(E.x,E.y,E.z),k.push(A+L,1-D),F.push(X++)}U.push(F)}for(let O=0;O<$;O++)for(let F=0;F<Q;F++){let D=U[O][F+1],L=U[O][F],V=U[O+1][F],A=U[O+1][F+1];if(O!==0||H>0)q.push(D,L,A);if(O!==$-1||K<Math.PI)q.push(L,V,A)}this.setIndex(q),this.setAttribute("position",new V0(N,3)),this.setAttribute("normal",new V0(R,3)),this.setAttribute("uv",new V0(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class I$ extends I8{constructor(J=1,Q=0){let $=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],Z=[2,1,0,0,3,2,1,3,0,2,3,1];super($,Z,J,Q);this.type="TetrahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new I$(J.radius,J.detail)}}class _$ extends d0{constructor(J=1,Q=0.4,$=12,Z=48,W=Math.PI*2,H=0,Y=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:W,thetaStart:H,thetaLength:Y},$=Math.floor($),Z=Math.floor(Z);let K=[],X=[],U=[],G=[],E=new P,q=new P,N=new P;for(let R=0;R<=$;R++){let k=H+R/$*Y;for(let O=0;O<=Z;O++){let F=O/Z*W;q.x=(J+Q*Math.cos(k))*Math.cos(F),q.y=(J+Q*Math.cos(k))*Math.sin(F),q.z=Q*Math.sin(k),X.push(q.x,q.y,q.z),E.x=J*Math.cos(F),E.y=J*Math.sin(F),N.subVectors(q,E).normalize(),U.push(N.x,N.y,N.z),G.push(O/Z),G.push(R/$)}}for(let R=1;R<=$;R++)for(let k=1;k<=Z;k++){let O=(Z+1)*R+k-1,F=(Z+1)*(R-1)+k-1,D=(Z+1)*(R-1)+k,L=(Z+1)*R+k;K.push(O,F,L),K.push(F,D,L)}this.setIndex(K),this.setAttribute("position",new V0(X,3)),this.setAttribute("normal",new V0(U,3)),this.setAttribute("uv",new V0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _$(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class P$ extends d0{constructor(J=1,Q=0.4,$=64,Z=8,W=2,H=3){super();this.type="TorusKnotGeometry",this.parameters={radius:J,tube:Q,tubularSegments:$,radialSegments:Z,p:W,q:H},$=Math.floor($),Z=Math.floor(Z);let Y=[],K=[],X=[],U=[],G=new P,E=new P,q=new P,N=new P,R=new P,k=new P,O=new P;for(let D=0;D<=$;++D){let L=D/$*W*Math.PI*2;F(L,W,H,J,q),F(L+0.01,W,H,J,N),k.subVectors(N,q),O.addVectors(N,q),R.crossVectors(k,O),O.crossVectors(R,k),R.normalize(),O.normalize();for(let V=0;V<=Z;++V){let A=V/Z*Math.PI*2,w=-Q*Math.cos(A),I=Q*Math.sin(A);G.x=q.x+(w*O.x+I*R.x),G.y=q.y+(w*O.y+I*R.y),G.z=q.z+(w*O.z+I*R.z),K.push(G.x,G.y,G.z),E.subVectors(G,q).normalize(),X.push(E.x,E.y,E.z),U.push(D/$),U.push(V/Z)}}for(let D=1;D<=$;D++)for(let L=1;L<=Z;L++){let V=(Z+1)*(D-1)+(L-1),A=(Z+1)*D+(L-1),w=(Z+1)*D+L,I=(Z+1)*(D-1)+L;Y.push(V,A,I),Y.push(A,w,I)}this.setIndex(Y),this.setAttribute("position",new V0(K,3)),this.setAttribute("normal",new V0(X,3)),this.setAttribute("uv",new V0(U,2));function F(D,L,V,A,w){let I=Math.cos(D),M=Math.sin(D),_=V/L*D,b=Math.cos(_);w.x=A*(2+b)*0.5*I,w.y=A*(2+b)*M*0.5,w.z=A*Math.sin(_)*0.5}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P$(J.radius,J.tube,J.tubularSegments,J.radialSegments,J.p,J.q)}}class A$ extends d0{constructor(J=new D$(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),Q=64,$=1,Z=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:W};let H=J.computeFrenetFrames(Q,W);this.tangents=H.tangents,this.normals=H.normals,this.binormals=H.binormals;let Y=new P,K=new P,X=new s,U=new P,G=[],E=[],q=[],N=[];R(),this.setIndex(N),this.setAttribute("position",new V0(G,3)),this.setAttribute("normal",new V0(E,3)),this.setAttribute("uv",new V0(q,2));function R(){for(let D=0;D<Q;D++)k(D);k(W===!1?Q:0),F(),O()}function k(D){U=J.getPointAt(D/Q,U);let L=H.normals[D],V=H.binormals[D];for(let A=0;A<=Z;A++){let w=A/Z*Math.PI*2,I=Math.sin(w),M=-Math.cos(w);K.x=M*L.x+I*V.x,K.y=M*L.y+I*V.y,K.z=M*L.z+I*V.z,K.normalize(),E.push(K.x,K.y,K.z),Y.x=U.x+$*K.x,Y.y=U.y+$*K.y,Y.z=U.z+$*K.z,G.push(Y.x,Y.y,Y.z)}}function O(){for(let D=1;D<=Q;D++)for(let L=1;L<=Z;L++){let V=(Z+1)*(D-1)+(L-1),A=(Z+1)*D+(L-1),w=(Z+1)*D+L,I=(Z+1)*(D-1)+L;N.push(V,A,I),N.push(A,w,I)}}function F(){for(let D=0;D<=Q;D++)for(let L=0;L<=Z;L++)X.x=D/Q,X.y=L/Z,q.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new A$(new sQ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class JH extends d0{constructor(J=null){super();if(this.type="WireframeGeometry",this.parameters={geometry:J},J!==null){let Q=[],$=new Set,Z=new P,W=new P;if(J.index!==null){let H=J.attributes.position,Y=J.index,K=J.groups;if(K.length===0)K=[{start:0,count:Y.count,materialIndex:0}];for(let X=0,U=K.length;X<U;++X){let G=K[X],E=G.start,q=G.count;for(let N=E,R=E+q;N<R;N+=3)for(let k=0;k<3;k++){let O=Y.getX(N+k),F=Y.getX(N+(k+1)%3);if(Z.fromBufferAttribute(H,O),W.fromBufferAttribute(H,F),dY(Z,W,$)===!0)Q.push(Z.x,Z.y,Z.z),Q.push(W.x,W.y,W.z)}}}else{let H=J.attributes.position;for(let Y=0,K=H.count/3;Y<K;Y++)for(let X=0;X<3;X++){let U=3*Y+X,G=3*Y+(X+1)%3;if(Z.fromBufferAttribute(H,U),W.fromBufferAttribute(H,G),dY(Z,W,$)===!0)Q.push(Z.x,Z.y,Z.z),Q.push(W.x,W.y,W.z)}}this.setAttribute("position",new V0(Q,3))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}}function dY(J,Q,$){let Z=`${J.x},${J.y},${J.z}-${Q.x},${Q.y},${Q.z}`,W=`${Q.x},${Q.y},${Q.z}-${J.x},${J.y},${J.z}`;if($.has(Z)===!0||$.has(W)===!0)return!1;else return $.add(Z),$.add(W),!0}var uY=Object.freeze({__proto__:null,BoxGeometry:W8,CapsuleGeometry:N$,CircleGeometry:F$,ConeGeometry:g6,CylinderGeometry:x6,DodecahedronGeometry:O$,EdgesGeometry:sW,ExtrudeGeometry:V$,IcosahedronGeometry:B$,LatheGeometry:z$,OctahedronGeometry:l6,PlaneGeometry:a7,PolyhedronGeometry:I8,RingGeometry:C$,ShapeGeometry:w$,SphereGeometry:d6,TetrahedronGeometry:I$,TorusGeometry:_$,TorusKnotGeometry:P$,TubeGeometry:A$,WireframeGeometry:JH});class QH extends CJ{constructor(J){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new F0(0),this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.fog=J.fog,this}}function W7(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let W=J[$][Z];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)E0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=W.clone();else if(Array.isArray(W))Q[$][Z]=W.slice();else Q[$][Z]=W}}return Q}function mJ(J){let Q={};for(let $=0;$<J.length;$++){let Z=W7(J[$]);for(let W in Z)Q[W]=Z[W]}return Q}function DE(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function $H(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return e0.workingColorSpace}var jX={clone:W7,merge:mJ},ME=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class X9 extends CJ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ME,this.fragmentShader=VE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=W7(J.uniforms),this.uniformsGroups=DE(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let H=this.uniforms[Z].value;if(H&&H.isTexture)Q.uniforms[Z]={type:"t",value:H.toJSON(J).uuid};else if(H&&H.isColor)Q.uniforms[Z]={type:"c",value:H.getHex()};else if(H&&H.isVector2)Q.uniforms[Z]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)Q.uniforms[Z]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)Q.uniforms[Z]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)Q.uniforms[Z]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)Q.uniforms[Z]={type:"m4",value:H.toArray()};else Q.uniforms[Z]={value:H}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class T$ extends X9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class g9 extends CJ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new F0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new H9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class eJ extends g9{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new s(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return l0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new F0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new F0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new F0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class ZH extends CJ{constructor(J){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new F0(16777215),this.specular=new F0(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new H9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.specular.copy(J.specular),this.shininess=J.shininess,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class WH extends CJ{constructor(J){super();this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new F0(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.gradientMap=J.gradientMap,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.alphaMap=J.alphaMap,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}class HH extends CJ{constructor(J){super();this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(J)}copy(J){return super.copy(J),this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.flatShading=J.flatShading,this}}class u6 extends CJ{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new F0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new H9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class S$ extends CJ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class j$ extends CJ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}class YH extends CJ{constructor(J){super();this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new F0(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={MATCAP:""},this.color.copy(J.color),this.matcap=J.matcap,this.map=J.map,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.alphaMap=J.alphaMap,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.flatShading=J.flatShading,this.fog=J.fog,this}}class KH extends hJ{constructor(J){super();this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(J)}copy(J){return super.copy(J),this.scale=J.scale,this.dashSize=J.dashSize,this.gapSize=J.gapSize,this}}function n8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function yX(J){function Q(W,H){return J[W]-J[H]}let $=J.length,Z=Array($);for(let W=0;W!==$;++W)Z[W]=W;return Z.sort(Q),Z}function bZ(J,Q,$){let Z=J.length,W=new J.constructor(Z);for(let H=0,Y=0;Y!==Z;++H){let K=$[H]*Q;for(let X=0;X!==Q;++X)W[Y++]=J[K+X]}return W}function XH(J,Q,$,Z){let W=1,H=J[0];while(H!==void 0&&H[Z]===void 0)H=J[W++];if(H===void 0)return;let Y=H[Z];if(Y===void 0)return;if(Array.isArray(Y))do{if(Y=H[Z],Y!==void 0)Q.push(H.time),$.push(...Y);H=J[W++]}while(H!==void 0);else if(Y.toArray!==void 0)do{if(Y=H[Z],Y!==void 0)Q.push(H.time),Y.toArray($,$.length);H=J[W++]}while(H!==void 0);else do{if(Y=H[Z],Y!==void 0)Q.push(H.time),$.push(Y);H=J[W++]}while(H!==void 0)}function BE(J,Q,$,Z,W=30){let H=J.clone();H.name=Q;let Y=[];for(let X=0;X<H.tracks.length;++X){let U=H.tracks[X],G=U.getValueSize(),E=[],q=[];for(let N=0;N<U.times.length;++N){let R=U.times[N]*W;if(R<$||R>=Z)continue;E.push(U.times[N]);for(let k=0;k<G;++k)q.push(U.values[N*G+k])}if(E.length===0)continue;U.times=n8(E,U.times.constructor),U.values=n8(q,U.values.constructor),Y.push(U)}H.tracks=Y;let K=1/0;for(let X=0;X<H.tracks.length;++X)if(K>H.tracks[X].times[0])K=H.tracks[X].times[0];for(let X=0;X<H.tracks.length;++X)H.tracks[X].shift(-1*K);return H.resetDuration(),H}function zE(J,Q=0,$=J,Z=30){if(Z<=0)Z=30;let W=$.tracks.length,H=Q/Z;for(let Y=0;Y<W;++Y){let K=$.tracks[Y],X=K.ValueTypeName;if(X==="bool"||X==="string")continue;let U=J.tracks.find(function(F){return F.name===K.name&&F.ValueTypeName===X});if(U===void 0)continue;let G=0,E=K.getValueSize();if(K.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)G=E/3;let q=0,N=U.getValueSize();if(U.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)q=N/3;let R=K.times.length-1,k;if(H<=K.times[0]){let F=G,D=E-G;k=K.values.slice(F,D)}else if(H>=K.times[R]){let F=R*E+G,D=F+E-G;k=K.values.slice(F,D)}else{let F=K.createInterpolant(),D=G,L=E-G;F.evaluate(H),k=F.resultBuffer.slice(D,L)}if(X==="quaternion")new VJ().fromArray(k).normalize().conjugate().toArray(k);let O=U.times.length;for(let F=0;F<O;++F){let D=F*N+q;if(X==="quaternion")VJ.multiplyQuaternionsFlat(U.values,D,k,0,U.values,D);else{let L=N-q*2;for(let V=0;V<L;++V)U.values[D+V]-=k[V]}}}return J.blendMode=2501,J}class vX{static convertArray(J,Q){return n8(J,Q)}static isTypedArray(J){return HX(J)}static getKeyframeOrder(J){return yX(J)}static sortedArray(J,Q,$){return bZ(J,Q,$)}static flattenJSON(J,Q,$,Z){XH(J,Q,$,Z)}static subclip(J,Q,$,Z,W=30){return BE(J,Q,$,Z,W)}static makeClipAdditive(J,Q=0,$=J,Z=30){return zE(J,Q,$,Z)}}class H8{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],W=Q[$-1];J:{Q:{let H;$:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<W)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(W=Z,Z=Q[++$],J<Z)break Q}H=Q.length;break $}if(!(J>=W)){let Y=Q[1];if(J<Y)$=2,W=Y;for(let K=$-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===K)break;if(Z=W,W=Q[--$-1],J>=W)break Q}H=$,$=0;break $}break J}while($<H){let Y=$+H>>>1;if(J<Q[Y])H=Y;else $=Y+1}if(Z=Q[$],W=Q[$-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,W,Z)}return this.interpolate_($,W,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,W=J*Z;for(let H=0;H!==Z;++H)Q[H]=$[W+H];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class UH extends H8{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,W=J-2,H=J+1,Y=Z[W],K=Z[H];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Y=2*Q-$;break;case 2402:W=Z.length-2,Y=Q+Z[W]-Z[W+1];break;default:W=J,Y=$}if(K===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,K=2*$-Q;break;case 2402:H=1,K=$+Z[1]-Z[0];break;default:H=J-1,K=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/(K-$),this._offsetPrev=W*U,this._offsetNext=H*U}interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=J*Y,X=K-Y,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,q=this._weightNext,N=($-Q)/(Z-Q),R=N*N,k=R*N,O=-E*k+2*E*R-E*N,F=(1+E)*k+(-1.5-2*E)*R+(-0.5+E)*N+1,D=(-1-q)*k+(1.5+q)*R+0.5*N,L=q*k-q*R;for(let V=0;V!==Y;++V)W[V]=O*H[U+V]+F*H[X+V]+D*H[K+V]+L*H[G+V];return W}}class y$ extends H8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=J*Y,X=K-Y,U=($-Q)/(Z-Q),G=1-U;for(let E=0;E!==Y;++E)W[E]=H[X+E]*G+H[K+E]*U;return W}}class GH extends H8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class qH extends H8{interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=J*Y,X=K-Y,U=this.settings||this.DefaultSettings_,G=U.inTangents,E=U.outTangents;if(!G||!E){let R=($-Q)/(Z-Q),k=1-R;for(let O=0;O!==Y;++O)W[O]=H[X+O]*k+H[K+O]*R;return W}let q=Y*2,N=J-1;for(let R=0;R!==Y;++R){let k=H[X+R],O=H[K+R],F=N*q+R*2,D=E[F],L=E[F+1],V=J*q+R*2,A=G[V],w=G[V+1],I=($-Q)/(Z-Q),M,_,b,S,h;for(let u=0;u<8;u++){M=I*I,_=M*I,b=1-I,S=b*b,h=S*b;let c=h*Q+3*S*I*D+3*b*M*A+_*Z-$;if(Math.abs(c)<0.0000000001)break;let x=3*S*(D-Q)+6*b*I*(A-D)+3*M*(Z-A);if(Math.abs(x)<0.0000000001)break;I=I-c/x,I=Math.max(0,Math.min(1,I))}W[R]=h*k+3*S*I*L+3*b*M*w+_*O}return W}}class U9{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=n8(Q,this.TimeBufferType),this.values=n8($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:n8(J.times,Array),values:n8(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new GH(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new y$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new UH(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new qH(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.settings=this.settings;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return E0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,W=0,H=Z-1;while(W!==Z&&$[W]<J)++W;while(H!==-1&&$[H]>Q)--H;if(++H,W!==0||H!==Z){if(W>=H)H=Math.max(H,1),W=H-1;let Y=this.getValueSize();this.times=$.slice(W,H),this.values=this.values.slice(W*Y,H*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)j0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,W=$.length;if(W===0)j0("KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let Y=0;Y!==W;Y++){let K=$[Y];if(typeof K==="number"&&isNaN(K)){j0("KeyframeTrack: Time is not a valid number.",this,Y,K),J=!1;break}if(H!==null&&H>K){j0("KeyframeTrack: Out of order keys.",this,Y,K,H),J=!1;break}H=K}if(Z!==void 0){if(HX(Z))for(let Y=0,K=Z.length;Y!==K;++Y){let X=Z[Y];if(isNaN(X)){j0("KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,W=J.length-1,H=1;for(let Y=1;Y<W;++Y){let K=!1,X=J[Y],U=J[Y+1];if(X!==U&&(Y!==1||X!==J[0]))if(!Z){let G=Y*$,E=G-$,q=G+$;for(let N=0;N!==$;++N){let R=Q[G+N];if(R!==Q[E+N]||R!==Q[q+N]){K=!0;break}}}else K=!0;if(K){if(Y!==H){J[H]=J[Y];let G=Y*$,E=H*$;for(let q=0;q!==$;++q)Q[E+q]=Q[G+q]}++H}}if(W>0){J[H]=J[W];for(let Y=W*$,K=H*$,X=0;X!==$;++X)Q[K+X]=Q[Y+X];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}U9.prototype.ValueTypeName="";U9.prototype.TimeBufferType=Float32Array;U9.prototype.ValueBufferType=Float32Array;U9.prototype.DefaultInterpolation=2301;class _8 extends U9{constructor(J,Q,$){super(J,Q,$)}}_8.prototype.ValueTypeName="bool";_8.prototype.ValueBufferType=Array;_8.prototype.DefaultInterpolation=2300;_8.prototype.InterpolantFactoryMethodLinear=void 0;_8.prototype.InterpolantFactoryMethodSmooth=void 0;class v$ extends U9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}v$.prototype.ValueTypeName="color";class e9 extends U9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}e9.prototype.ValueTypeName="number";class EH extends H8{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=($-Q)/(Z-Q),X=J*Y;for(let U=X+Y;X!==U;X+=4)VJ.slerpFlat(W,0,H,X-Y,H,X,K);return W}}class Y8 extends U9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new EH(this.times,this.values,this.getValueSize(),J)}}Y8.prototype.ValueTypeName="quaternion";Y8.prototype.InterpolantFactoryMethodSmooth=void 0;class P8 extends U9{constructor(J,Q,$){super(J,Q,$)}}P8.prototype.ValueTypeName="string";P8.prototype.ValueBufferType=Array;P8.prototype.DefaultInterpolation=2300;P8.prototype.InterpolantFactoryMethodLinear=void 0;P8.prototype.InterpolantFactoryMethodSmooth=void 0;class J8 extends U9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}J8.prototype.ValueTypeName="vector";class D8{constructor(J="",Q=-1,$=[],Z=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=Z,this.uuid=W9(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,Z=1/(J.fps||1);for(let H=0,Y=$.length;H!==Y;++H)Q.push(wE($[H]).scale(Z));let W=new this(J.name,J.duration,Q,J.blendMode);return W.uuid=J.uuid,W.userData=JSON.parse(J.userData||"{}"),W}static toJSON(J){let Q=[],$=J.tracks,Z={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let W=0,H=$.length;W!==H;++W)Q.push(U9.toJSON($[W]));return Z}static CreateFromMorphTargetSequence(J,Q,$,Z){let W=Q.length,H=[];for(let Y=0;Y<W;Y++){let K=[],X=[];K.push((Y+W-1)%W,Y,(Y+1)%W),X.push(0,1,0);let U=yX(K);if(K=bZ(K,1,U),X=bZ(X,1,U),!Z&&K[0]===0)K.push(W),X.push(X[0]);H.push(new e9(".morphTargetInfluences["+Q[Y].name+"]",K,X).scale(1/$))}return new this(J,-1,H)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let Z=J;$=Z.geometry&&Z.geometry.animations||Z.animations}for(let Z=0;Z<$.length;Z++)if($[Z].name===Q)return $[Z];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let Z={},W=/^([\w-]*?)([\d]+)$/;for(let Y=0,K=J.length;Y<K;Y++){let X=J[Y],U=X.name.match(W);if(U&&U.length>1){let G=U[1],E=Z[G];if(!E)Z[G]=E=[];E.push(X)}}let H=[];for(let Y in Z)H.push(this.CreateFromMorphTargetSequence(Y,Z[Y],Q,$));return H}static parseAnimation(J,Q){if(E0("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!J)return j0("AnimationClip: No animation in JSONLoader data."),null;let $=function(G,E,q,N,R){if(q.length!==0){let k=[],O=[];if(XH(q,k,O,N),k.length!==0)R.push(new G(E,k,O))}},Z=[],W=J.name||"default",H=J.fps||30,Y=J.blendMode,K=J.length||-1,X=J.hierarchy||[];for(let G=0;G<X.length;G++){let E=X[G].keys;if(!E||E.length===0)continue;if(E[0].morphTargets){let q={},N;for(N=0;N<E.length;N++)if(E[N].morphTargets)for(let R=0;R<E[N].morphTargets.length;R++)q[E[N].morphTargets[R]]=-1;for(let R in q){let k=[],O=[];for(let F=0;F!==E[N].morphTargets.length;++F){let D=E[N];k.push(D.time),O.push(D.morphTarget===R?1:0)}Z.push(new e9(".morphTargetInfluence["+R+"]",k,O))}K=q.length*H}else{let q=".bones["+Q[G].name+"]";$(J8,q+".position",E,"pos",Z),$(Y8,q+".quaternion",E,"rot",Z),$(J8,q+".scale",E,"scl",Z)}}if(Z.length===0)return null;return new this(W,K,Z,Y)}resetDuration(){let J=this.tracks,Q=0;for(let $=0,Z=J.length;$!==Z;++$){let W=this.tracks[$];Q=Math.max(Q,W.times[W.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function CE(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return e9;case"vector":case"vector2":case"vector3":case"vector4":return J8;case"color":return v$;case"quaternion":return Y8;case"bool":case"boolean":return _8;case"string":return P8}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function wE(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=CE(J.type);if(J.times===void 0){let $=[],Z=[];XH(J.keys,$,Z,"value"),J.times=$,J.values=Z}if(Q.parse!==void 0)return Q.parse(J);else return new Q(J.name,J.times,J.values,J.interpolation)}var j9={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(mY(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(mY(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function mY(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class f${constructor(J,Q,$){let Z=this,W=!1,H=0,Y=0,K=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(Y++,W===!1){if(Z.onStart!==void 0)Z.onStart(U,H,Y)}W=!0},this.itemEnd=function(U){if(H++,Z.onProgress!==void 0)Z.onProgress(U,H,Y);if(H===Y){if(W=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(U){if(Z.onError!==void 0)Z.onError(U)},this.resolveURL=function(U){if(K)return K(U);return U},this.setURLModifier=function(U){return K=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=X.length;G<E;G+=2){let q=X[G],N=X[G+1];if(q.global)q.lastIndex=0;if(q.test(U))return N}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var fX=new f$;class xJ{constructor(J){if(this.manager=J!==void 0?J:fX,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,W){$.load(J,Z,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}xJ.DEFAULT_MATERIAL_NAME="__DEFAULT";var o9={};class hX extends Error{constructor(J,Q){super(J);this.response=Q}}class Y9 extends xJ{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,Z){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=j9.get(`file:${J}`);if(W!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(W);this.manager.itemEnd(J)},0),W;if(o9[J]!==void 0){o9[J].push({onLoad:Q,onProgress:$,onError:Z});return}o9[J]=[],o9[J].push({onLoad:Q,onProgress:$,onError:Z});let H=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),Y=this.mimeType,K=this.responseType;fetch(H).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)E0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=o9[J],G=X.body.getReader(),E=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),q=E?parseInt(E):0,N=q!==0,R=0,k=new ReadableStream({start(O){F();function F(){G.read().then(({done:D,value:L})=>{if(D)O.close();else{R+=L.byteLength;let V=new ProgressEvent("progress",{lengthComputable:N,loaded:R,total:q});for(let A=0,w=U.length;A<w;A++){let I=U[A];if(I.onProgress)I.onProgress(V)}O.enqueue(L),F()}},(D)=>{O.error(D)})}}});return new Response(k)}else throw new hX(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(K){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,Y)});case"json":return X.json();default:if(Y==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(Y),E=G&&G[1]?G[1].toLowerCase():void 0,q=new TextDecoder(E);return X.arrayBuffer().then((N)=>q.decode(N))}}}).then((X)=>{j9.add(`file:${J}`,X);let U=o9[J];delete o9[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onLoad)q.onLoad(X)}}).catch((X)=>{let U=o9[J];if(U===void 0)throw this.manager.itemError(J),X;delete o9[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onError)q.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class bX extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,H=new Y9(this.manager);H.setPath(this.path),H.setRequestHeader(this.requestHeader),H.setWithCredentials(this.withCredentials),H.load(J,function(Y){try{Q(W.parse(JSON.parse(Y)))}catch(K){if(Z)Z(K);else j0(K);W.manager.itemError(J)}},$,Z)}parse(J){let Q=[];for(let $=0;$<J.length;$++){let Z=D8.parse(J[$]);Q.push(Z)}return Q}}class xX extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,H=[],Y=new b6,K=new Y9(this.manager);K.setPath(this.path),K.setResponseType("arraybuffer"),K.setRequestHeader(this.requestHeader),K.setWithCredentials(W.withCredentials);let X=0;function U(G){K.load(J[G],function(E){let q=W.parse(E,!0);if(H[G]={width:q.width,height:q.height,format:q.format,mipmaps:q.mipmaps},X+=1,X===6){if(q.mipmapCount===1)Y.minFilter=1006;if(Y.image=H,Y.format=q.format,Y.needsUpdate=!0,Q)Q(Y)}},$,Z)}if(Array.isArray(J))for(let G=0,E=J.length;G<E;++G)U(G);else K.load(J,function(G){let E=W.parse(G,!0);if(E.isCubemap){let q=E.mipmaps.length/E.mipmapCount;for(let N=0;N<q;N++){H[N]={mipmaps:[]};for(let R=0;R<E.mipmapCount;R++)H[N].mipmaps.push(E.mipmaps[N*E.mipmapCount+R]),H[N].format=E.format,H[N].width=E.width,H[N].height=E.height}Y.image=H}else Y.image.width=E.width,Y.image.height=E.height,Y.mipmaps=E.mipmaps;if(E.mipmapCount===1)Y.minFilter=1006;if(Y.format=E.format,Y.needsUpdate=!0,Q)Q(Y)},$,Z);return Y}}var _7=new WeakMap;class h7 extends xJ{constructor(J){super(J)}load(J,Q,$,Z){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,H=j9.get(`image:${J}`);if(H!==void 0){if(H.complete===!0)W.manager.itemStart(J),setTimeout(function(){if(Q)Q(H);W.manager.itemEnd(J)},0);else{let G=_7.get(H);if(G===void 0)G=[],_7.set(H,G);G.push({onLoad:Q,onError:Z})}return H}let Y=v7("img");function K(){if(U(),Q)Q(this);let G=_7.get(this)||[];for(let E=0;E<G.length;E++){let q=G[E];if(q.onLoad)q.onLoad(this)}_7.delete(this),W.manager.itemEnd(J)}function X(G){if(U(),Z)Z(G);j9.remove(`image:${J}`);let E=_7.get(this)||[];for(let q=0;q<E.length;q++){let N=E[q];if(N.onError)N.onError(G)}_7.delete(this),W.manager.itemError(J),W.manager.itemEnd(J)}function U(){Y.removeEventListener("load",K,!1),Y.removeEventListener("error",X,!1)}if(Y.addEventListener("load",K,!1),Y.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return j9.add(`image:${J}`,Y),W.manager.itemStart(J),Y.src=J,Y}}class gX extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=new o7;W.colorSpace="srgb";let H=new h7(this.manager);H.setCrossOrigin(this.crossOrigin),H.setPath(this.path);let Y=0;function K(X){H.load(J[X],function(U){if(W.images[X]=U,Y++,Y===6){if(W.needsUpdate=!0,Q)Q(W)}},void 0,Z)}for(let X=0;X<J.length;++X)K(X);return W}}class pX extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,H=new q9,Y=new Y9(this.manager);return Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setPath(this.path),Y.setWithCredentials(W.withCredentials),Y.load(J,function(K){let X;try{X=W.parse(K)}catch(U){if(Z!==void 0)Z(U);else{U(U);return}}if(X.image!==void 0)H.image=X.image;else if(X.data!==void 0)H.image.width=X.width,H.image.height=X.height,H.image.data=X.data;if(H.wrapS=X.wrapS!==void 0?X.wrapS:1001,H.wrapT=X.wrapT!==void 0?X.wrapT:1001,H.magFilter=X.magFilter!==void 0?X.magFilter:1006,H.minFilter=X.minFilter!==void 0?X.minFilter:1006,H.anisotropy=X.anisotropy!==void 0?X.anisotropy:1,X.colorSpace!==void 0)H.colorSpace=X.colorSpace;if(X.flipY!==void 0)H.flipY=X.flipY;if(X.format!==void 0)H.format=X.format;if(X.type!==void 0)H.type=X.type;if(X.mipmaps!==void 0)H.mipmaps=X.mipmaps,H.minFilter=1008;if(X.mipmapCount===1)H.minFilter=1006;if(X.generateMipmaps!==void 0)H.generateMipmaps=X.generateMipmaps;if(H.needsUpdate=!0,Q)Q(H,X)},$,Z),H}}class h$ extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=new kJ,H=new h7(this.manager);return H.setCrossOrigin(this.crossOrigin),H.setPath(this.path),H.load(J,function(Y){if(W.image=Y,W.needsUpdate=!0,Q!==void 0)Q(W)},$,Z),W}}class K8 extends JJ{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new F0(J),this.intensity=Q}dispose(){this.dispatchEvent({type:"dispose"})}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class NH extends K8{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(JJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new F0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var PZ=new h0,cY=new P,nY=new P;class b${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new s(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new h0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $7,this._frameExtents=new s(1,1),this._viewportCount=1,this._viewports=[new FJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;if(cY.setFromMatrixPosition(J.matrixWorld),Q.position.copy(cY),nY.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(nY),Q.updateMatrixWorld(),PZ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(PZ,Q.coordinateSystem,Q.reversedDepth),Q.coordinateSystem===2001||Q.reversedDepth)$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else $.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);$.multiply(PZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var hQ=new P,bQ=new VJ,S9=new P;class m6 extends JJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new h0,this.projectionMatrix=new h0,this.projectionMatrixInverse=new h0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(hQ,bQ,S9),S9.x===1&&S9.y===1&&S9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(hQ,bQ,S9.set(1,1,1)).invert()}updateWorldMatrix(J,Q){if(super.updateWorldMatrix(J,Q),this.matrixWorld.decompose(hQ,bQ,S9),S9.x===1&&S9.y===1&&S9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(hQ,bQ,S9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var O8=new P,sY=new s,iY=new s;class _J extends m6{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=i8*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(s8*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return i8*2*Math.atan(Math.tan(s8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){O8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(O8.x,O8.y).multiplyScalar(-J/O8.z),O8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(O8.x,O8.y).multiplyScalar(-J/O8.z)}getViewSize(J,Q){return this.getViewBounds(J,sY,iY),Q.subVectors(iY,sY)}setViewOffset(J,Q,$,Z,W,H){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(s8*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,W=-0.5*Z,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:K,fullHeight:X}=H;W+=H.offsetX*Z/K,Q-=H.offsetY*$/X,Z*=H.width/K,$*=H.height/X}let Y=this.filmOffset;if(Y!==0)W+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class lX extends b${constructor(){super(new _J(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=i8*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height*this.aspect,W=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||W!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=W,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class c6 extends K8{constructor(J,Q,$=0,Z=Math.PI/3,W=0,H=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(JJ.DEFAULT_UP),this.updateMatrix(),this.target=new JJ,this.distance=$,this.angle=Z,this.penumbra=W,this.decay=H,this.map=null,this.shadow=new lX}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class dX extends b${constructor(){super(new _J(90,1,0.5,500));this.isPointLightShadow=!0}}class H7 extends K8{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new dX}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class A8 extends m6{constructor(J=-1,Q=1,$=1,Z=-1,W=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=W,this.far=H,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,W,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,W=$-J,H=$+J,Y=Z+Q,K=Z-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=X*this.view.offsetX,H=W+X*this.view.width,Y-=U*this.view.offsetY,K=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(W,H,Y,K,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class uX extends b${constructor(){super(new A8(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class n6 extends K8{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(JJ.DEFAULT_UP),this.updateMatrix(),this.target=new JJ,this.shadow=new uX}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class FH extends K8{constructor(J,Q){super(J,Q);this.isAmbientLight=!0,this.type="AmbientLight"}}class OH extends K8{constructor(J,Q,$=10,Z=10){super(J,Q);this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=$,this.height=Z}get power(){return this.intensity*this.width*this.height*Math.PI}set power(J){this.intensity=J/(this.width*this.height*Math.PI)}copy(J){return super.copy(J),this.width=J.width,this.height=J.height,this}toJSON(J){let Q=super.toJSON(J);return Q.object.width=this.width,Q.object.height=this.height,Q}}class x${constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let J=0;J<9;J++)this.coefficients.push(new P)}set(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].copy(J[Q]);return this}zero(){for(let J=0;J<9;J++)this.coefficients[J].set(0,0,0);return this}getAt(J,Q){let{x:$,y:Z,z:W}=J,H=this.coefficients;return Q.copy(H[0]).multiplyScalar(0.282095),Q.addScaledVector(H[1],0.488603*Z),Q.addScaledVector(H[2],0.488603*W),Q.addScaledVector(H[3],0.488603*$),Q.addScaledVector(H[4],1.092548*($*Z)),Q.addScaledVector(H[5],1.092548*(Z*W)),Q.addScaledVector(H[6],0.315392*(3*W*W-1)),Q.addScaledVector(H[7],1.092548*($*W)),Q.addScaledVector(H[8],0.546274*($*$-Z*Z)),Q}getIrradianceAt(J,Q){let{x:$,y:Z,z:W}=J,H=this.coefficients;return Q.copy(H[0]).multiplyScalar(0.886227),Q.addScaledVector(H[1],1.023328*Z),Q.addScaledVector(H[2],1.023328*W),Q.addScaledVector(H[3],1.023328*$),Q.addScaledVector(H[4],0.858086*$*Z),Q.addScaledVector(H[5],0.858086*Z*W),Q.addScaledVector(H[6],0.743125*W*W-0.247708),Q.addScaledVector(H[7],0.858086*$*W),Q.addScaledVector(H[8],0.429043*($*$-Z*Z)),Q}add(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].add(J.coefficients[Q]);return this}addScaledSH(J,Q){for(let $=0;$<9;$++)this.coefficients[$].addScaledVector(J.coefficients[$],Q);return this}scale(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].multiplyScalar(J);return this}lerp(J,Q){for(let $=0;$<9;$++)this.coefficients[$].lerp(J.coefficients[$],Q);return this}equals(J){for(let Q=0;Q<9;Q++)if(!this.coefficients[Q].equals(J.coefficients[Q]))return!1;return!0}copy(J){return this.set(J.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(J,Q=0){let $=this.coefficients;for(let Z=0;Z<9;Z++)$[Z].fromArray(J,Q+Z*3);return this}toArray(J=[],Q=0){let $=this.coefficients;for(let Z=0;Z<9;Z++)$[Z].toArray(J,Q+Z*3);return J}static getBasisAt(J,Q){let{x:$,y:Z,z:W}=J;Q[0]=0.282095,Q[1]=0.488603*Z,Q[2]=0.488603*W,Q[3]=0.488603*$,Q[4]=1.092548*$*Z,Q[5]=1.092548*Z*W,Q[6]=0.315392*(3*W*W-1),Q[7]=1.092548*$*W,Q[8]=0.546274*($*$-Z*Z)}}class RH extends K8{constructor(J=new x$,Q=1){super(void 0,Q);this.isLightProbe=!0,this.sh=J}copy(J){return super.copy(J),this.sh.copy(J.sh),this}toJSON(J){let Q=super.toJSON(J);return Q.object.sh=this.sh.toArray(),Q}}class g$ extends xJ{constructor(J){super(J);this.textures={}}load(J,Q,$,Z){let W=this,H=new Y9(W.manager);H.setPath(W.path),H.setRequestHeader(W.requestHeader),H.setWithCredentials(W.withCredentials),H.load(J,function(Y){try{Q(W.parse(JSON.parse(Y)))}catch(K){if(Z)Z(K);else j0(K);W.manager.itemError(J)}},$,Z)}parse(J){let Q=this.textures;function $(W){if(Q[W]===void 0)E0("MaterialLoader: Undefined texture",W);return Q[W]}let Z=this.createMaterialFromType(J.type);if(J.uuid!==void 0)Z.uuid=J.uuid;if(J.name!==void 0)Z.name=J.name;if(J.color!==void 0&&Z.color!==void 0)Z.color.setHex(J.color);if(J.roughness!==void 0)Z.roughness=J.roughness;if(J.metalness!==void 0)Z.metalness=J.metalness;if(J.sheen!==void 0)Z.sheen=J.sheen;if(J.sheenColor!==void 0)Z.sheenColor=new F0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)Z.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&Z.emissive!==void 0)Z.emissive.setHex(J.emissive);if(J.specular!==void 0&&Z.specular!==void 0)Z.specular.setHex(J.specular);if(J.specularIntensity!==void 0)Z.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&Z.specularColor!==void 0)Z.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)Z.shininess=J.shininess;if(J.clearcoat!==void 0)Z.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)Z.clearcoatRoughness=J.clearcoatRoughness;if(J.dispersion!==void 0)Z.dispersion=J.dispersion;if(J.iridescence!==void 0)Z.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)Z.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=J.iridescenceThicknessRange;if(J.transmission!==void 0)Z.transmission=J.transmission;if(J.thickness!==void 0)Z.thickness=J.thickness;if(J.attenuationDistance!==void 0)Z.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&Z.attenuationColor!==void 0)Z.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)Z.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)Z.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)Z.fog=J.fog;if(J.flatShading!==void 0)Z.flatShading=J.flatShading;if(J.blending!==void 0)Z.blending=J.blending;if(J.combine!==void 0)Z.combine=J.combine;if(J.side!==void 0)Z.side=J.side;if(J.shadowSide!==void 0)Z.shadowSide=J.shadowSide;if(J.opacity!==void 0)Z.opacity=J.opacity;if(J.transparent!==void 0)Z.transparent=J.transparent;if(J.alphaTest!==void 0)Z.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)Z.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)Z.depthFunc=J.depthFunc;if(J.depthTest!==void 0)Z.depthTest=J.depthTest;if(J.depthWrite!==void 0)Z.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)Z.colorWrite=J.colorWrite;if(J.blendSrc!==void 0)Z.blendSrc=J.blendSrc;if(J.blendDst!==void 0)Z.blendDst=J.blendDst;if(J.blendEquation!==void 0)Z.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)Z.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)Z.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)Z.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&Z.blendColor!==void 0)Z.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)Z.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)Z.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)Z.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)Z.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)Z.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)Z.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)Z.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)Z.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)Z.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)Z.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)Z.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)Z.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)Z.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)Z.rotation=J.rotation;if(J.linewidth!==void 0)Z.linewidth=J.linewidth;if(J.dashSize!==void 0)Z.dashSize=J.dashSize;if(J.gapSize!==void 0)Z.gapSize=J.gapSize;if(J.scale!==void 0)Z.scale=J.scale;if(J.polygonOffset!==void 0)Z.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)Z.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)Z.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)Z.dithering=J.dithering;if(J.alphaToCoverage!==void 0)Z.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)Z.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)Z.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)Z.allowOverride=J.allowOverride;if(J.visible!==void 0)Z.visible=J.visible;if(J.toneMapped!==void 0)Z.toneMapped=J.toneMapped;if(J.userData!==void 0)Z.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")Z.vertexColors=J.vertexColors>0?!0:!1;else Z.vertexColors=J.vertexColors;if(J.uniforms!==void 0)for(let W in J.uniforms){let H=J.uniforms[W];switch(Z.uniforms[W]={},H.type){case"t":Z.uniforms[W].value=$(H.value);break;case"c":Z.uniforms[W].value=new F0().setHex(H.value);break;case"v2":Z.uniforms[W].value=new s().fromArray(H.value);break;case"v3":Z.uniforms[W].value=new P().fromArray(H.value);break;case"v4":Z.uniforms[W].value=new FJ().fromArray(H.value);break;case"m3":Z.uniforms[W].value=new n0().fromArray(H.value);break;case"m4":Z.uniforms[W].value=new h0().fromArray(H.value);break;default:Z.uniforms[W].value=H.value}}if(J.defines!==void 0)Z.defines=J.defines;if(J.vertexShader!==void 0)Z.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)Z.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)Z.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let W in J.extensions)Z.extensions[W]=J.extensions[W];if(J.lights!==void 0)Z.lights=J.lights;if(J.clipping!==void 0)Z.clipping=J.clipping;if(J.size!==void 0)Z.size=J.size;if(J.sizeAttenuation!==void 0)Z.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)Z.map=$(J.map);if(J.matcap!==void 0)Z.matcap=$(J.matcap);if(J.alphaMap!==void 0)Z.alphaMap=$(J.alphaMap);if(J.bumpMap!==void 0)Z.bumpMap=$(J.bumpMap);if(J.bumpScale!==void 0)Z.bumpScale=J.bumpScale;if(J.normalMap!==void 0)Z.normalMap=$(J.normalMap);if(J.normalMapType!==void 0)Z.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let W=J.normalScale;if(Array.isArray(W)===!1)W=[W,W];Z.normalScale=new s().fromArray(W)}if(J.displacementMap!==void 0)Z.displacementMap=$(J.displacementMap);if(J.displacementScale!==void 0)Z.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)Z.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)Z.roughnessMap=$(J.roughnessMap);if(J.metalnessMap!==void 0)Z.metalnessMap=$(J.metalnessMap);if(J.emissiveMap!==void 0)Z.emissiveMap=$(J.emissiveMap);if(J.emissiveIntensity!==void 0)Z.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)Z.specularMap=$(J.specularMap);if(J.specularIntensityMap!==void 0)Z.specularIntensityMap=$(J.specularIntensityMap);if(J.specularColorMap!==void 0)Z.specularColorMap=$(J.specularColorMap);if(J.envMap!==void 0)Z.envMap=$(J.envMap);if(J.envMapRotation!==void 0)Z.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)Z.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)Z.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)Z.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)Z.lightMap=$(J.lightMap);if(J.lightMapIntensity!==void 0)Z.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)Z.aoMap=$(J.aoMap);if(J.aoMapIntensity!==void 0)Z.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)Z.gradientMap=$(J.gradientMap);if(J.clearcoatMap!==void 0)Z.clearcoatMap=$(J.clearcoatMap);if(J.clearcoatRoughnessMap!==void 0)Z.clearcoatRoughnessMap=$(J.clearcoatRoughnessMap);if(J.clearcoatNormalMap!==void 0)Z.clearcoatNormalMap=$(J.clearcoatNormalMap);if(J.clearcoatNormalScale!==void 0)Z.clearcoatNormalScale=new s().fromArray(J.clearcoatNormalScale);if(J.iridescenceMap!==void 0)Z.iridescenceMap=$(J.iridescenceMap);if(J.iridescenceThicknessMap!==void 0)Z.iridescenceThicknessMap=$(J.iridescenceThicknessMap);if(J.transmissionMap!==void 0)Z.transmissionMap=$(J.transmissionMap);if(J.thicknessMap!==void 0)Z.thicknessMap=$(J.thicknessMap);if(J.anisotropyMap!==void 0)Z.anisotropyMap=$(J.anisotropyMap);if(J.sheenColorMap!==void 0)Z.sheenColorMap=$(J.sheenColorMap);if(J.sheenRoughnessMap!==void 0)Z.sheenRoughnessMap=$(J.sheenRoughnessMap);return Z}setTextures(J){return this.textures=J,this}createMaterialFromType(J){return g$.createMaterialFromType(J)}static createMaterialFromType(J){return new{ShadowMaterial:QH,SpriteMaterial:G$,RawShaderMaterial:T$,ShaderMaterial:X9,PointsMaterial:i7,MeshPhysicalMaterial:eJ,MeshStandardMaterial:g9,MeshPhongMaterial:ZH,MeshToonMaterial:WH,MeshNormalMaterial:HH,MeshLambertMaterial:u6,MeshDepthMaterial:S$,MeshDistanceMaterial:j$,MeshBasicMaterial:iJ,MeshMatcapMaterial:YH,LineDashedMaterial:KH,LineBasicMaterial:hJ,Material:CJ}[J]}}class f9{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}class kH extends d0{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(J){return super.copy(J),this.instanceCount=J.instanceCount,this}toJSON(){let J=super.toJSON();return J.instanceCount=this.instanceCount,J.isInstancedBufferGeometry=!0,J}}class LH extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,H=new Y9(W.manager);H.setPath(W.path),H.setRequestHeader(W.requestHeader),H.setWithCredentials(W.withCredentials),H.load(J,function(Y){try{Q(W.parse(JSON.parse(Y)))}catch(K){if(Z)Z(K);else j0(K);W.manager.itemError(J)}},$,Z)}parse(J){let Q={},$={};function Z(q,N){if(Q[N]!==void 0)return Q[N];let k=q.interleavedBuffers[N],O=W(q,k.buffer),F=j7(k.type,O),D=new w8(F,k.stride);return D.uuid=k.uuid,Q[N]=D,D}function W(q,N){if($[N]!==void 0)return $[N];let k=q.arrayBuffers[N],O=new Uint32Array(k).buffer;return $[N]=O,O}let H=J.isInstancedBufferGeometry?new kH:new d0,Y=J.data.index;if(Y!==void 0){let q=j7(Y.type,Y.array);H.setIndex(new WJ(q,1))}let K=J.data.attributes;for(let q in K){let N=K[q],R;if(N.isInterleavedBufferAttribute){let k=Z(J.data,N.data);R=new y9(k,N.itemSize,N.offset,N.normalized)}else{let k=j7(N.type,N.array);R=new(N.isInstancedBufferAttribute?v9:WJ)(k,N.itemSize,N.normalized)}if(N.name!==void 0)R.name=N.name;if(N.usage!==void 0)R.setUsage(N.usage);H.setAttribute(q,R)}let X=J.data.morphAttributes;if(X)for(let q in X){let N=X[q],R=[];for(let k=0,O=N.length;k<O;k++){let F=N[k],D;if(F.isInterleavedBufferAttribute){let L=Z(J.data,F.data);D=new y9(L,F.itemSize,F.offset,F.normalized)}else{let L=j7(F.type,F.array);D=new WJ(L,F.itemSize,F.normalized)}if(F.name!==void 0)D.name=F.name;R.push(D)}H.morphAttributes[q]=R}if(J.data.morphTargetsRelative)H.morphTargetsRelative=!0;let G=J.data.groups||J.data.drawcalls||J.data.offsets;if(G!==void 0)for(let q=0,N=G.length;q!==N;++q){let R=G[q];H.addGroup(R.start,R.count,R.materialIndex)}let E=J.data.boundingSphere;if(E!==void 0)H.boundingSphere=new PJ().fromJSON(E);if(J.name)H.name=J.name;if(J.userData)H.userData=J.userData;return H}}class mX extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,H=this.path===""?f9.extractUrlBase(J):this.path;this.resourcePath=this.resourcePath||H;let Y=new Y9(this.manager);Y.setPath(this.path),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(K){let X=null;try{X=JSON.parse(K)}catch(G){if(Z!==void 0)Z(G);G("ObjectLoader: Can't parse "+J+".",G.message);return}let U=X.metadata;if(U===void 0||U.type===void 0||U.type.toLowerCase()==="geometry"){if(Z!==void 0)Z(Error("THREE.ObjectLoader: Can't load "+J));j0("ObjectLoader: Can't load "+J);return}W.parse(X,Q)},$,Z)}async loadAsync(J,Q){let $=this,Z=this.path===""?f9.extractUrlBase(J):this.path;this.resourcePath=this.resourcePath||Z;let W=new Y9(this.manager);W.setPath(this.path),W.setRequestHeader(this.requestHeader),W.setWithCredentials(this.withCredentials);let H=await W.loadAsync(J,Q),Y;try{Y=JSON.parse(H)}catch(X){throw Error("ObjectLoader: Can't parse "+J+". "+X.message)}let K=Y.metadata;if(K===void 0||K.type===void 0||K.type.toLowerCase()==="geometry")throw Error("THREE.ObjectLoader: Can't load "+J);return await $.parseAsync(Y)}parse(J,Q){let $=this.parseAnimations(J.animations),Z=this.parseShapes(J.shapes),W=this.parseGeometries(J.geometries,Z),H=this.parseImages(J.images,function(){if(Q!==void 0)Q(X)}),Y=this.parseTextures(J.textures,H),K=this.parseMaterials(J.materials,Y),X=this.parseObject(J.object,W,K,Y,$),U=this.parseSkeletons(J.skeletons,X);if(this.bindSkeletons(X,U),this.bindLightTargets(X),Q!==void 0){let G=!1;for(let E in H)if(H[E].data instanceof HTMLImageElement){G=!0;break}if(G===!1)Q(X)}return X}async parseAsync(J){let Q=this.parseAnimations(J.animations),$=this.parseShapes(J.shapes),Z=this.parseGeometries(J.geometries,$),W=await this.parseImagesAsync(J.images),H=this.parseTextures(J.textures,W),Y=this.parseMaterials(J.materials,H),K=this.parseObject(J.object,Z,Y,H,Q),X=this.parseSkeletons(J.skeletons,K);return this.bindSkeletons(K,X),this.bindLightTargets(K),K}parseShapes(J){let Q={};if(J!==void 0)for(let $=0,Z=J.length;$<Z;$++){let W=new k8().fromJSON(J[$]);Q[W.uuid]=W}return Q}parseSkeletons(J,Q){let $={},Z={};if(Q.traverse(function(W){if(W.isBone)Z[W.uuid]=W}),J!==void 0)for(let W=0,H=J.length;W<H;W++){let Y=new s7().fromJSON(J[W],Z);$[Y.uuid]=Y}return $}parseGeometries(J,Q){let $={};if(J!==void 0){let Z=new LH;for(let W=0,H=J.length;W<H;W++){let Y,K=J[W];switch(K.type){case"BufferGeometry":case"InstancedBufferGeometry":Y=Z.parse(K);break;default:if(K.type in uY)Y=uY[K.type].fromJSON(K,Q);else E0(`ObjectLoader: Unsupported geometry type "${K.type}"`)}if(Y.uuid=K.uuid,K.name!==void 0)Y.name=K.name;if(K.userData!==void 0)Y.userData=K.userData;$[K.uuid]=Y}}return $}parseMaterials(J,Q){let $={},Z={};if(J!==void 0){let W=new g$;W.setTextures(Q);for(let H=0,Y=J.length;H<Y;H++){let K=J[H];if($[K.uuid]===void 0)$[K.uuid]=W.parse(K);Z[K.uuid]=$[K.uuid]}}return Z}parseAnimations(J){let Q={};if(J!==void 0)for(let $=0;$<J.length;$++){let Z=J[$],W=D8.parse(Z);Q[W.uuid]=W}return Q}parseImages(J,Q){let $=this,Z={},W;function H(K){return $.manager.itemStart(K),W.load(K,function(){$.manager.itemEnd(K)},void 0,function(){$.manager.itemError(K),$.manager.itemEnd(K)})}function Y(K){if(typeof K==="string"){let X=K,U=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(X)?X:$.resourcePath+X;return H(U)}else if(K.data)return{data:j7(K.type,K.data),width:K.width,height:K.height};else return null}if(J!==void 0&&J.length>0){let K=new f$(Q);W=new h7(K),W.setCrossOrigin(this.crossOrigin);for(let X=0,U=J.length;X<U;X++){let G=J[X],E=G.url;if(Array.isArray(E)){let q=[];for(let N=0,R=E.length;N<R;N++){let k=E[N],O=Y(k);if(O!==null)if(O instanceof HTMLImageElement)q.push(O);else q.push(new q9(O.data,O.width,O.height))}Z[G.uuid]=new r9(q)}else{let q=Y(G.url);Z[G.uuid]=new r9(q)}}}return Z}async parseImagesAsync(J){let Q=this,$={},Z;async function W(H){if(typeof H==="string"){let Y=H,K=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(Y)?Y:Q.resourcePath+Y;return await Z.loadAsync(K)}else if(H.data)return{data:j7(H.type,H.data),width:H.width,height:H.height};else return null}if(J!==void 0&&J.length>0){Z=new h7(this.manager),Z.setCrossOrigin(this.crossOrigin);for(let H=0,Y=J.length;H<Y;H++){let K=J[H],X=K.url;if(Array.isArray(X)){let U=[];for(let G=0,E=X.length;G<E;G++){let q=X[G],N=await W(q);if(N!==null)if(N instanceof HTMLImageElement)U.push(N);else U.push(new q9(N.data,N.width,N.height))}$[K.uuid]=new r9(U)}else{let U=await W(K.url);$[K.uuid]=new r9(U)}}}return $}parseTextures(J,Q){function $(W,H){if(typeof W==="number")return W;return E0("ObjectLoader.parseTexture: Constant should be in numeric form.",W),H[W]}let Z={};if(J!==void 0)for(let W=0,H=J.length;W<H;W++){let Y=J[W];if(Y.image===void 0)E0('ObjectLoader: No "image" specified for',Y.uuid);if(Q[Y.image]===void 0)E0("ObjectLoader: Undefined image",Y.image);let K=Q[Y.image],X=K.data,U;if(Array.isArray(X)){if(U=new o7,X.length===6)U.needsUpdate=!0}else{if(X&&X.data)U=new q9;else U=new kJ;if(X)U.needsUpdate=!0}if(U.source=K,U.uuid=Y.uuid,Y.name!==void 0)U.name=Y.name;if(Y.mapping!==void 0)U.mapping=$(Y.mapping,IE);if(Y.channel!==void 0)U.channel=Y.channel;if(Y.offset!==void 0)U.offset.fromArray(Y.offset);if(Y.repeat!==void 0)U.repeat.fromArray(Y.repeat);if(Y.center!==void 0)U.center.fromArray(Y.center);if(Y.rotation!==void 0)U.rotation=Y.rotation;if(Y.wrap!==void 0)U.wrapS=$(Y.wrap[0],oY),U.wrapT=$(Y.wrap[1],oY);if(Y.format!==void 0)U.format=Y.format;if(Y.internalFormat!==void 0)U.internalFormat=Y.internalFormat;if(Y.type!==void 0)U.type=Y.type;if(Y.colorSpace!==void 0)U.colorSpace=Y.colorSpace;if(Y.minFilter!==void 0)U.minFilter=$(Y.minFilter,aY);if(Y.magFilter!==void 0)U.magFilter=$(Y.magFilter,aY);if(Y.anisotropy!==void 0)U.anisotropy=Y.anisotropy;if(Y.flipY!==void 0)U.flipY=Y.flipY;if(Y.generateMipmaps!==void 0)U.generateMipmaps=Y.generateMipmaps;if(Y.premultiplyAlpha!==void 0)U.premultiplyAlpha=Y.premultiplyAlpha;if(Y.unpackAlignment!==void 0)U.unpackAlignment=Y.unpackAlignment;if(Y.compareFunction!==void 0)U.compareFunction=Y.compareFunction;if(Y.userData!==void 0)U.userData=Y.userData;Z[Y.uuid]=U}return Z}parseObject(J,Q,$,Z,W){let H;function Y(E){if(Q[E]===void 0)E0("ObjectLoader: Undefined geometry",E);return Q[E]}function K(E){if(E===void 0)return;if(Array.isArray(E)){let q=[];for(let N=0,R=E.length;N<R;N++){let k=E[N];if($[k]===void 0)E0("ObjectLoader: Undefined material",k);q.push($[k])}return q}if($[E]===void 0)E0("ObjectLoader: Undefined material",E);return $[E]}function X(E){if(Z[E]===void 0)E0("ObjectLoader: Undefined texture",E);return Z[E]}let U,G;switch(J.type){case"Scene":if(H=new y6,J.background!==void 0)if(Number.isInteger(J.background))H.background=new F0(J.background);else H.background=X(J.background);if(J.environment!==void 0)H.environment=X(J.environment);if(J.fog!==void 0){if(J.fog.type==="Fog")H.fog=new K$(J.fog.color,J.fog.near,J.fog.far);else if(J.fog.type==="FogExp2")H.fog=new Y$(J.fog.color,J.fog.density);if(J.fog.name!=="")H.fog.name=J.fog.name}if(J.backgroundBlurriness!==void 0)H.backgroundBlurriness=J.backgroundBlurriness;if(J.backgroundIntensity!==void 0)H.backgroundIntensity=J.backgroundIntensity;if(J.backgroundRotation!==void 0)H.backgroundRotation.fromArray(J.backgroundRotation);if(J.environmentIntensity!==void 0)H.environmentIntensity=J.environmentIntensity;if(J.environmentRotation!==void 0)H.environmentRotation.fromArray(J.environmentRotation);break;case"PerspectiveCamera":if(H=new _J(J.fov,J.aspect,J.near,J.far),J.focus!==void 0)H.focus=J.focus;if(J.zoom!==void 0)H.zoom=J.zoom;if(J.filmGauge!==void 0)H.filmGauge=J.filmGauge;if(J.filmOffset!==void 0)H.filmOffset=J.filmOffset;if(J.view!==void 0)H.view=Object.assign({},J.view);break;case"OrthographicCamera":if(H=new A8(J.left,J.right,J.top,J.bottom,J.near,J.far),J.zoom!==void 0)H.zoom=J.zoom;if(J.view!==void 0)H.view=Object.assign({},J.view);break;case"AmbientLight":H=new FH(J.color,J.intensity);break;case"DirectionalLight":H=new n6(J.color,J.intensity),H.target=J.target||"";break;case"PointLight":H=new H7(J.color,J.intensity,J.distance,J.decay);break;case"RectAreaLight":H=new OH(J.color,J.intensity,J.width,J.height);break;case"SpotLight":H=new c6(J.color,J.intensity,J.distance,J.angle,J.penumbra,J.decay),H.target=J.target||"";break;case"HemisphereLight":H=new NH(J.color,J.groundColor,J.intensity);break;case"LightProbe":let E=new x$().fromArray(J.sh);H=new RH(E,J.intensity);break;case"SkinnedMesh":if(U=Y(J.geometry),G=K(J.material),H=new v6(U,G),J.bindMode!==void 0)H.bindMode=J.bindMode;if(J.bindMatrix!==void 0)H.bindMatrix.fromArray(J.bindMatrix);if(J.skeleton!==void 0)H.skeleton=J.skeleton;break;case"Mesh":U=Y(J.geometry),G=K(J.material),H=new KJ(U,G);break;case"InstancedMesh":U=Y(J.geometry),G=K(J.material);let{count:q,instanceMatrix:N,instanceColor:R}=J;if(H=new Q7(U,G,q),H.instanceMatrix=new v9(new Float32Array(N.array),16),R!==void 0)H.instanceColor=new v9(new Float32Array(R.array),R.itemSize);break;case"BatchedMesh":if(U=Y(J.geometry),G=K(J.material),H=new mW(J.maxInstanceCount,J.maxVertexCount,J.maxIndexCount,G),H.geometry=U,H.perObjectFrustumCulled=J.perObjectFrustumCulled,H.sortObjects=J.sortObjects,H._drawRanges=J.drawRanges,H._reservedRanges=J.reservedRanges,H._geometryInfo=J.geometryInfo.map((k)=>{let O=null,F=null;if(k.boundingBox!==void 0)O=new AJ().fromJSON(k.boundingBox);if(k.boundingSphere!==void 0)F=new PJ().fromJSON(k.boundingSphere);return{...k,boundingBox:O,boundingSphere:F}}),H._instanceInfo=J.instanceInfo,H._availableInstanceIds=J._availableInstanceIds,H._availableGeometryIds=J._availableGeometryIds,H._nextIndexStart=J.nextIndexStart,H._nextVertexStart=J.nextVertexStart,H._geometryCount=J.geometryCount,H._maxInstanceCount=J.maxInstanceCount,H._maxVertexCount=J.maxVertexCount,H._maxIndexCount=J.maxIndexCount,H._geometryInitialized=J.geometryInitialized,H._matricesTexture=X(J.matricesTexture.uuid),H._indirectTexture=X(J.indirectTexture.uuid),J.colorsTexture!==void 0)H._colorsTexture=X(J.colorsTexture.uuid);if(J.boundingSphere!==void 0)H.boundingSphere=new PJ().fromJSON(J.boundingSphere);if(J.boundingBox!==void 0)H.boundingBox=new AJ().fromJSON(J.boundingBox);break;case"LOD":H=new uW;break;case"Line":H=new B9(Y(J.geometry),K(J.material));break;case"LineLoop":H=new f6(Y(J.geometry),K(J.material));break;case"LineSegments":H=new K9(Y(J.geometry),K(J.material));break;case"PointCloud":case"Points":H=new h6(Y(J.geometry),K(J.material));break;case"Sprite":H=new dW(K(J.material));break;case"Group":H=new M9;break;case"Bone":H=new n7;break;default:H=new JJ}if(H.uuid=J.uuid,J.name!==void 0)H.name=J.name;if(J.matrix!==void 0){if(H.matrix.fromArray(J.matrix),J.matrixAutoUpdate!==void 0)H.matrixAutoUpdate=J.matrixAutoUpdate;if(H.matrixAutoUpdate)H.matrix.decompose(H.position,H.quaternion,H.scale)}else{if(J.position!==void 0)H.position.fromArray(J.position);if(J.rotation!==void 0)H.rotation.fromArray(J.rotation);if(J.quaternion!==void 0)H.quaternion.fromArray(J.quaternion);if(J.scale!==void 0)H.scale.fromArray(J.scale)}if(J.up!==void 0)H.up.fromArray(J.up);if(J.pivot!==void 0)H.pivot=new P().fromArray(J.pivot);if(J.morphTargetDictionary!==void 0)H.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);if(J.morphTargetInfluences!==void 0)H.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.castShadow!==void 0)H.castShadow=J.castShadow;if(J.receiveShadow!==void 0)H.receiveShadow=J.receiveShadow;if(J.shadow){if(J.shadow.intensity!==void 0)H.shadow.intensity=J.shadow.intensity;if(J.shadow.bias!==void 0)H.shadow.bias=J.shadow.bias;if(J.shadow.normalBias!==void 0)H.shadow.normalBias=J.shadow.normalBias;if(J.shadow.radius!==void 0)H.shadow.radius=J.shadow.radius;if(J.shadow.mapSize!==void 0)H.shadow.mapSize.fromArray(J.shadow.mapSize);if(J.shadow.camera!==void 0)H.shadow.camera=this.parseObject(J.shadow.camera)}if(J.visible!==void 0)H.visible=J.visible;if(J.frustumCulled!==void 0)H.frustumCulled=J.frustumCulled;if(J.renderOrder!==void 0)H.renderOrder=J.renderOrder;if(J.static!==void 0)H.static=J.static;if(J.userData!==void 0)H.userData=J.userData;if(J.layers!==void 0)H.layers.mask=J.layers;if(J.children!==void 0){let E=J.children;for(let q=0;q<E.length;q++)H.add(this.parseObject(E[q],Q,$,Z,W))}if(J.animations!==void 0){let E=J.animations;for(let q=0;q<E.length;q++){let N=E[q];H.animations.push(W[N])}}if(J.type==="LOD"){if(J.autoUpdate!==void 0)H.autoUpdate=J.autoUpdate;let E=J.levels;for(let q=0;q<E.length;q++){let N=E[q],R=H.getObjectByProperty("uuid",N.object);if(R!==void 0)H.addLevel(R,N.distance,N.hysteresis)}}return H}bindSkeletons(J,Q){if(Object.keys(Q).length===0)return;J.traverse(function($){if($.isSkinnedMesh===!0&&$.skeleton!==void 0){let Z=Q[$.skeleton];if(Z===void 0)E0("ObjectLoader: No skeleton found with UUID:",$.skeleton);else $.bind(Z,$.bindMatrix)}})}bindLightTargets(J){J.traverse(function(Q){if(Q.isDirectionalLight||Q.isSpotLight){let $=Q.target,Z=J.getObjectByProperty("uuid",$);if(Z!==void 0)Q.target=Z;else Q.target=new JJ}})}}var IE={UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,CubeUVReflectionMapping:306},oY={RepeatWrapping:1000,ClampToEdgeWrapping:1001,MirroredRepeatWrapping:1002},aY={NearestFilter:1003,NearestMipmapNearestFilter:1004,NearestMipmapLinearFilter:1005,LinearFilter:1006,LinearMipmapNearestFilter:1007,LinearMipmapLinearFilter:1008},AZ=new WeakMap;class p$ extends xJ{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")E0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")E0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,Z){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,H=j9.get(`image-bitmap:${J}`);if(H!==void 0){if(W.manager.itemStart(J),H.then){H.then((X)=>{if(AZ.has(H)===!0){if(Z)Z(AZ.get(H));W.manager.itemError(J),W.manager.itemEnd(J)}else{if(Q)Q(X);return W.manager.itemEnd(J),X}});return}return setTimeout(function(){if(Q)Q(H);W.manager.itemEnd(J)},0),H}let Y={};Y.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",Y.headers=this.requestHeader,Y.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let K=fetch(J,Y).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign(W.options,{colorSpaceConversion:"none"}))}).then(function(X){if(j9.add(`image-bitmap:${J}`,X),Q)Q(X);return W.manager.itemEnd(J),X}).catch(function(X){if(Z)Z(X);AZ.set(K,X),j9.remove(`image-bitmap:${J}`),W.manager.itemError(J),W.manager.itemEnd(J)});j9.add(`image-bitmap:${J}`,K),W.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var xQ;class l${static getContext(){if(xQ===void 0)xQ=new(window.AudioContext||window.webkitAudioContext);return xQ}static setContext(J){xQ=J}}class cX extends xJ{constructor(J){super(J)}load(J,Q,$,Z){let W=this,H=new Y9(this.manager);H.setResponseType("arraybuffer"),H.setPath(this.path),H.setRequestHeader(this.requestHeader),H.setWithCredentials(this.withCredentials),H.load(J,function(K){try{let X=K.slice(0);l$.getContext().decodeAudioData(X,function(G){Q(G)}).catch(Y)}catch(X){Y(X)}},$,Z);function Y(K){if(Z)Z(K);else j0(K);W.manager.itemError(J)}}}var rY=new h0,tY=new h0,p8=new h0;class nX{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=0.064,this.cameraL=new _J,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new _J,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(J){let Q=this._cache;if(Q.focus!==J.focus||Q.fov!==J.fov||Q.aspect!==J.aspect*this.aspect||Q.near!==J.near||Q.far!==J.far||Q.zoom!==J.zoom||Q.eyeSep!==this.eyeSep){Q.focus=J.focus,Q.fov=J.fov,Q.aspect=J.aspect*this.aspect,Q.near=J.near,Q.far=J.far,Q.zoom=J.zoom,Q.eyeSep=this.eyeSep,p8.copy(J.projectionMatrix);let Z=Q.eyeSep/2,W=Z*Q.near/Q.focus,H=Q.near*Math.tan(s8*Q.fov*0.5)/Q.zoom,Y,K;tY.elements[12]=-Z,rY.elements[12]=Z,Y=-H*Q.aspect+W,K=H*Q.aspect+W,p8.elements[0]=2*Q.near/(K-Y),p8.elements[8]=(K+Y)/(K-Y),this.cameraL.projectionMatrix.copy(p8),Y=-H*Q.aspect-W,K=H*Q.aspect-W,p8.elements[0]=2*Q.near/(K-Y),p8.elements[8]=(K+Y)/(K-Y),this.cameraR.projectionMatrix.copy(p8)}this.cameraL.matrixWorld.copy(J.matrixWorld).multiply(tY),this.cameraR.matrixWorld.copy(J.matrixWorld).multiply(rY)}}var P7=-90,A7=1;class DH extends JJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new _J(P7,A7,J,Q);Z.layers=this.layers,this.add(Z);let W=new _J(P7,A7,J,Q);W.layers=this.layers,this.add(W);let H=new _J(P7,A7,J,Q);H.layers=this.layers,this.add(H);let Y=new _J(P7,A7,J,Q);Y.layers=this.layers,this.add(Y);let K=new _J(P7,A7,J,Q);K.layers=this.layers,this.add(K);let X=new _J(P7,A7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,W,H,Y,K]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),K.up.set(0,1,0),K.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),K.up.set(0,-1,0),K.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,H,Y,K,X,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),N=J.xr.enabled;J.xr.enabled=!1;let R=$.texture.generateMipmaps;$.texture.generateMipmaps=!1;let k=!1;if(J.isWebGLRenderer===!0)k=J.state.buffers.depth.getReversed();else k=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,1,Z),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,2,Z),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,3,Z),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,4,Z),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.generateMipmaps=R,J.setRenderTarget($,5,Z),k&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,E,q),J.xr.enabled=N,$.texture.needsPMREMUpdate=!0}}class MH extends _J{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}class VH{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(J){if(this._document=J,J.hidden!==void 0)this._pageVisibilityHandler=_E.bind(this),J.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(J){return this._timescale=J,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(J){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(J!==void 0?J:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function _E(){if(this._document.hidden===!1)this.reset()}var l8=new P,TZ=new VJ,PE=new P,d8=new P,u8=new P;class sX extends JJ{constructor(){super();this.type="AudioListener",this.context=l$.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new VH}getInput(){return this.gain}removeFilter(){if(this.filter!==null)this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null;return this}getFilter(){return this.filter}setFilter(J){if(this.filter!==null)this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination);else this.gain.disconnect(this.context.destination);return this.filter=J,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(J){return this.gain.gain.setTargetAtTime(J,this.context.currentTime,0.01),this}updateMatrixWorld(J){super.updateMatrixWorld(J),this._timer.update();let Q=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(l8,TZ,PE),d8.set(0,0,-1).applyQuaternion(TZ),u8.set(0,1,0).applyQuaternion(TZ),Q.positionX){let $=this.context.currentTime+this.timeDelta;Q.positionX.linearRampToValueAtTime(l8.x,$),Q.positionY.linearRampToValueAtTime(l8.y,$),Q.positionZ.linearRampToValueAtTime(l8.z,$),Q.forwardX.linearRampToValueAtTime(d8.x,$),Q.forwardY.linearRampToValueAtTime(d8.y,$),Q.forwardZ.linearRampToValueAtTime(d8.z,$),Q.upX.linearRampToValueAtTime(u8.x,$),Q.upY.linearRampToValueAtTime(u8.y,$),Q.upZ.linearRampToValueAtTime(u8.z,$)}else Q.setPosition(l8.x,l8.y,l8.z),Q.setOrientation(d8.x,d8.y,d8.z,u8.x,u8.y,u8.z)}}class BH extends JJ{constructor(J){super();this.type="Audio",this.listener=J,this.context=J.context,this.gain=this.context.createGain(),this.gain.connect(J.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(J){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=J,this.connect(),this}setMediaElementSource(J){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(J),this.connect(),this}setMediaStreamSource(J){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(J),this.connect(),this}setBuffer(J){if(this.buffer=J,this.sourceType="buffer",this.autoplay)this.play();return this}play(J=0){if(this.isPlaying===!0){E0("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){E0("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+J;let Q=this.context.createBufferSource();return Q.buffer=this.buffer,Q.loop=this.loop,Q.loopStart=this.loopStart,Q.loopEnd=this.loopEnd,Q.onended=this.onEnded.bind(this),Q.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=Q,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){E0("Audio: this Audio has no playback control.");return}if(this.isPlaying===!0){if(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0)this._progress=this._progress%(this.duration||this.buffer.duration);this.source.stop(),this.source.onended=null,this.isPlaying=!1}return this}stop(J=0){if(this.hasPlaybackControl===!1){E0("Audio: this Audio has no playback control.");return}if(this._progress=0,this.source!==null)this.source.stop(this.context.currentTime+J),this.source.onended=null;return this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let J=1,Q=this.filters.length;J<Q;J++)this.filters[J-1].connect(this.filters[J]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected===!1)return;if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let J=1,Q=this.filters.length;J<Q;J++)this.filters[J-1].disconnect(this.filters[J]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(J){if(!J)J=[];if(this._connected===!0)this.disconnect(),this.filters=J.slice(),this.connect();else this.filters=J.slice();return this}setDetune(J){if(this.detune=J,this.isPlaying===!0&&this.source.detune!==void 0)this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,0.01);return this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(J){return this.setFilters(J?[J]:[])}setPlaybackRate(J){if(this.hasPlaybackControl===!1){E0("Audio: this Audio has no playback control.");return}if(this.playbackRate=J,this.isPlaying===!0)this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,0.01);return this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){if(this.hasPlaybackControl===!1)return E0("Audio: this Audio has no playback control."),!1;return this.loop}setLoop(J){if(this.hasPlaybackControl===!1){E0("Audio: this Audio has no playback control.");return}if(this.loop=J,this.isPlaying===!0)this.source.loop=this.loop;return this}setLoopStart(J){return this.loopStart=J,this}setLoopEnd(J){return this.loopEnd=J,this}getVolume(){return this.gain.gain.value}setVolume(J){return this.gain.gain.setTargetAtTime(J,this.context.currentTime,0.01),this}copy(J,Q){if(super.copy(J,Q),J.sourceType!=="buffer")return E0("Audio: Audio source type cannot be copied."),this;return this.autoplay=J.autoplay,this.buffer=J.buffer,this.detune=J.detune,this.loop=J.loop,this.loopStart=J.loopStart,this.loopEnd=J.loopEnd,this.offset=J.offset,this.duration=J.duration,this.playbackRate=J.playbackRate,this.hasPlaybackControl=J.hasPlaybackControl,this.sourceType=J.sourceType,this.filters=J.filters.slice(),this}clone(J){return new this.constructor(this.listener).copy(this,J)}}var m8=new P,eY=new VJ,AE=new P,c8=new P;class iX extends BH{constructor(J){super(J);this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(J){return this.panner.refDistance=J,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(J){return this.panner.rolloffFactor=J,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(J){return this.panner.distanceModel=J,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(J){return this.panner.maxDistance=J,this}setDirectionalCone(J,Q,$){return this.panner.coneInnerAngle=J,this.panner.coneOuterAngle=Q,this.panner.coneOuterGain=$,this}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(m8,eY,AE),c8.set(0,0,1).applyQuaternion(eY);let Q=this.panner;if(Q.positionX){let $=this.context.currentTime+this.listener.timeDelta;Q.positionX.linearRampToValueAtTime(m8.x,$),Q.positionY.linearRampToValueAtTime(m8.y,$),Q.positionZ.linearRampToValueAtTime(m8.z,$),Q.orientationX.linearRampToValueAtTime(c8.x,$),Q.orientationY.linearRampToValueAtTime(c8.y,$),Q.orientationZ.linearRampToValueAtTime(c8.z,$)}else Q.setPosition(m8.x,m8.y,m8.z),Q.setOrientation(c8.x,c8.y,c8.z)}}class oX{constructor(J,Q=2048){this.analyser=J.context.createAnalyser(),this.analyser.fftSize=Q,this.data=new Uint8Array(this.analyser.frequencyBinCount),J.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let J=0,Q=this.getFrequencyData();for(let $=0;$<Q.length;$++)J+=Q[$];return J/Q.length}}class zH{constructor(J,Q,$){this.binding=J,this.valueSize=$;let Z,W,H;switch(Q){case"quaternion":Z=this._slerp,W=this._slerpAdditive,H=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array($*6),this._workIndex=5;break;case"string":case"bool":Z=this._select,W=this._select,H=this._setAdditiveIdentityOther,this.buffer=Array($*5);break;default:Z=this._lerp,W=this._lerpAdditive,H=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array($*5)}this._mixBufferRegion=Z,this._mixBufferRegionAdditive=W,this._setIdentity=H,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let $=this.buffer,Z=this.valueSize,W=J*Z+Z,H=this.cumulativeWeight;if(H===0){for(let Y=0;Y!==Z;++Y)$[W+Y]=$[Y];H=Q}else{H+=Q;let Y=Q/H;this._mixBufferRegion($,W,0,Y,Z)}this.cumulativeWeight=H}accumulateAdditive(J){let Q=this.buffer,$=this.valueSize,Z=$*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,Z,0,J,$),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,$=this.buffer,Z=J*Q+Q,W=this.cumulativeWeight,H=this.cumulativeWeightAdditive,Y=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,W<1){let K=Q*this._origIndex;this._mixBufferRegion($,Z,K,1-W,Q)}if(H>0)this._mixBufferRegionAdditive($,Z,this._addIndex*Q,1,Q);for(let K=Q,X=Q+Q;K!==X;++K)if($[K]!==$[K+Q]){Y.setValue($,Z);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,$=this.valueSize,Z=$*this._origIndex;J.getValue(Q,Z);for(let W=$,H=Z;W!==H;++W)Q[W]=Q[Z+W%$];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let $=J;$<Q;$++)this.buffer[$]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let $=0;$<this.valueSize;$++)this.buffer[Q+$]=this.buffer[J+$]}_select(J,Q,$,Z,W){if(Z>=0.5)for(let H=0;H!==W;++H)J[Q+H]=J[$+H]}_slerp(J,Q,$,Z){VJ.slerpFlat(J,Q,J,Q,J,$,Z)}_slerpAdditive(J,Q,$,Z,W){let H=this._workIndex*W;VJ.multiplyQuaternionsFlat(J,H,J,Q,J,$),VJ.slerpFlat(J,Q,J,Q,J,H,Z)}_lerp(J,Q,$,Z,W){let H=1-Z;for(let Y=0;Y!==W;++Y){let K=Q+Y;J[K]=J[K]*H+J[$+Y]*Z}}_lerpAdditive(J,Q,$,Z,W){for(let H=0;H!==W;++H){let Y=Q+H;J[Y]=J[Y]+J[$+H]*Z}}}var CH="\\[\\]\\.:\\/",TE=new RegExp("["+CH+"]","g"),wH="[^"+CH+"]",SE="[^"+CH.replace("\\.","")+"]",jE=/((?:WC+[\/:])*)/.source.replace("WC",wH),yE=/(WCOD+)?/.source.replace("WCOD",SE),vE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wH),fE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wH),hE=new RegExp("^"+jE+yE+vE+fE+"$"),bE=["material","materials","bones","map"];class aX{constructor(J,Q,$){let Z=$||ZJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,W=$.length;Z!==W;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class ZJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||ZJ.parseTrackName(Q),this.node=ZJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new ZJ(J,Q,$);else return new ZJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(TE,"")}static parseTrackName(J){let Q=hE.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let W=$.nodeName.substring(Z+1);if(bE.indexOf(W)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=W}if($.propertyName===null||$.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(W){for(let H=0;H<W.length;H++){let Y=W[H];if(Y.name===Q||Y.uuid===Q)return Y;let K=$(Y.children);if(K)return K}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,W=Q.propertyIndex;if(!J)J=ZJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){E0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){j0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){j0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){j0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){j0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){j0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){j0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){j0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let H=J[Z];if(H===void 0){let X=Q.nodeName;j0("PropertyBinding: Trying to update property for track: "+X+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let K=this.BindingType.Direct;if(W!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){j0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){j0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}K=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=W}else if(H.fromArray!==void 0&&H.toArray!==void 0)K=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))K=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=Z;this.getValue=this.GetterByBindingType[K],this.setValue=this.SetterByBindingTypeAndVersioning[K][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ZJ.Composite=aX;ZJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ZJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ZJ.prototype.GetterByBindingType=[ZJ.prototype._getValue_direct,ZJ.prototype._getValue_array,ZJ.prototype._getValue_arrayElement,ZJ.prototype._getValue_toArray];ZJ.prototype.SetterByBindingTypeAndVersioning=[[ZJ.prototype._setValue_direct,ZJ.prototype._setValue_direct_setNeedsUpdate,ZJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ZJ.prototype._setValue_array,ZJ.prototype._setValue_array_setNeedsUpdate,ZJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ZJ.prototype._setValue_arrayElement,ZJ.prototype._setValue_arrayElement_setNeedsUpdate,ZJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ZJ.prototype._setValue_fromArray,ZJ.prototype._setValue_fromArray_setNeedsUpdate,ZJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class rX{constructor(){this.isAnimationObjectGroup=!0,this.uuid=W9(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let J={};this._indicesByUUID=J;for(let $=0,Z=arguments.length;$!==Z;++$)J[arguments[$].uuid]=$;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let Q=this;this.stats={objects:{get total(){return Q._objects.length},get inUse(){return this.total-Q.nCachedObjects_}},get bindingsPerObject(){return Q._bindings.length}}}add(){let J=this._objects,Q=this._indicesByUUID,$=this._paths,Z=this._parsedPaths,W=this._bindings,H=W.length,Y=void 0,K=J.length,X=this.nCachedObjects_;for(let U=0,G=arguments.length;U!==G;++U){let E=arguments[U],q=E.uuid,N=Q[q];if(N===void 0){N=K++,Q[q]=N,J.push(E);for(let R=0,k=H;R!==k;++R)W[R].push(new ZJ(E,$[R],Z[R]))}else if(N<X){Y=J[N];let R=--X,k=J[R];Q[k.uuid]=N,J[N]=k,Q[q]=R,J[R]=E;for(let O=0,F=H;O!==F;++O){let D=W[O],L=D[R],V=D[N];if(D[N]=L,V===void 0)V=new ZJ(E,$[O],Z[O]);D[R]=V}}else if(J[N]!==Y)j0("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=X}remove(){let J=this._objects,Q=this._indicesByUUID,$=this._bindings,Z=$.length,W=this.nCachedObjects_;for(let H=0,Y=arguments.length;H!==Y;++H){let K=arguments[H],X=K.uuid,U=Q[X];if(U!==void 0&&U>=W){let G=W++,E=J[G];Q[E.uuid]=U,J[U]=E,Q[X]=G,J[G]=K;for(let q=0,N=Z;q!==N;++q){let R=$[q],k=R[G],O=R[U];R[U]=k,R[G]=O}}}this.nCachedObjects_=W}uncache(){let J=this._objects,Q=this._indicesByUUID,$=this._bindings,Z=$.length,W=this.nCachedObjects_,H=J.length;for(let Y=0,K=arguments.length;Y!==K;++Y){let X=arguments[Y],U=X.uuid,G=Q[U];if(G!==void 0)if(delete Q[U],G<W){let E=--W,q=J[E],N=--H,R=J[N];Q[q.uuid]=G,J[G]=q,Q[R.uuid]=E,J[E]=R,J.pop();for(let k=0,O=Z;k!==O;++k){let F=$[k],D=F[E],L=F[N];F[G]=D,F[E]=L,F.pop()}}else{let E=--H,q=J[E];if(E>0)Q[q.uuid]=G;J[G]=q,J.pop();for(let N=0,R=Z;N!==R;++N){let k=$[N];k[G]=k[E],k.pop()}}}this.nCachedObjects_=W}subscribe_(J,Q){let $=this._bindingsIndicesByPath,Z=$[J],W=this._bindings;if(Z!==void 0)return W[Z];let H=this._paths,Y=this._parsedPaths,K=this._objects,X=K.length,U=this.nCachedObjects_,G=Array(X);Z=W.length,$[J]=Z,H.push(J),Y.push(Q),W.push(G);for(let E=U,q=K.length;E!==q;++E){let N=K[E];G[E]=new ZJ(N,J,Q)}return G}unsubscribe_(J){let Q=this._bindingsIndicesByPath,$=Q[J];if($!==void 0){let Z=this._paths,W=this._parsedPaths,H=this._bindings,Y=H.length-1,K=H[Y],X=J[Y];Q[X]=$,H[$]=K,H.pop(),W[$]=W[Y],W.pop(),Z[$]=Z[Y],Z.pop()}}}class IH{constructor(J,Q,$=null,Z=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=$,this.blendMode=Z;let W=Q.tracks,H=W.length,Y=Array(H),K={endingStart:2400,endingEnd:2400};for(let X=0;X!==H;++X){let U=W[X].createInterpolant(null);Y[X]=U,U.settings=K}this._interpolantSettings=K,this._interpolants=Y,this._propertyBindings=Array(H),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,$=!1){if(J.fadeOut(Q),this.fadeIn(Q),$===!0){let Z=this._clip.duration,W=J._clip.duration,H=W/Z,Y=Z/W;J.warp(1,H,Q),this.warp(Y,1,Q)}return this}crossFadeTo(J,Q,$=!1){return J.crossFadeFrom(this,Q,$)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,$){let Z=this._mixer,W=Z.time,H=this.timeScale,Y=this._timeScaleInterpolant;if(Y===null)Y=Z._lendControlInterpolant(),this._timeScaleInterpolant=Y;let{parameterPositions:K,sampleValues:X}=Y;return K[0]=W,K[1]=W+$,X[0]=J/H,X[1]=Q/H,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,$,Z){if(!this.enabled){this._updateWeight(J);return}let W=this._startTime;if(W!==null){let K=(J-W)*$;if(K<0||$===0)Q=0;else this._startTime=null,Q=$*K}Q*=this._updateTimeScale(J);let H=this._updateTime(Q),Y=this._updateWeight(J);if(Y>0){let K=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=K.length;U!==G;++U)K[U].evaluate(H),X[U].accumulateAdditive(Y);break;case 2500:default:for(let U=0,G=K.length;U!==G;++U)K[U].evaluate(H),X[U].accumulate(Z,Y)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let $=this._weightInterpolant;if($!==null){let Z=$.evaluate(J)[0];if(Q*=Z,J>$.parameterPositions[1]){if(this.stopFading(),Z===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let $=this._timeScaleInterpolant;if($!==null){let Z=$.evaluate(J)[0];if(Q*=Z,J>$.parameterPositions[1])if(this.stopWarping(),Q===0)this.paused=!0;else this.timeScale=Q}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,$=this.loop,Z=this.time+J,W=this._loopCount,H=$===2202;if(J===0){if(W===-1)return Z;return H&&(W&1)===1?Q-Z:Z}if($===2200){if(W===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if(Z>=Q)Z=Q;else if(Z<0)Z=0;else{this.time=Z;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=Z,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(W===-1)if(J>=0)W=0,this._setEndings(!0,this.repetitions===0,H);else this._setEndings(this.repetitions===0,!0,H);if(Z>=Q||Z<0){let Y=Math.floor(Z/Q);Z-=Q*Y,W+=Math.abs(Y);let K=this.repetitions-W;if(K<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;Z=J>0?Q:0,this.time=Z,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(K===1){let X=J<0;this._setEndings(X,!X,H)}else this._setEndings(!1,!1,H);this._loopCount=W,this.time=Z,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:Y})}}else this.time=Z;if(H&&(W&1)===1)return Q-Z}return Z}_setEndings(J,Q,$){let Z=this._interpolantSettings;if($)Z.endingStart=2401,Z.endingEnd=2401;else{if(J)Z.endingStart=this.zeroSlopeAtStart?2401:2400;else Z.endingStart=2402;if(Q)Z.endingEnd=this.zeroSlopeAtEnd?2401:2400;else Z.endingEnd=2402}}_scheduleFading(J,Q,$){let Z=this._mixer,W=Z.time,H=this._weightInterpolant;if(H===null)H=Z._lendControlInterpolant(),this._weightInterpolant=H;let{parameterPositions:Y,sampleValues:K}=H;return Y[0]=W,K[0]=Q,Y[1]=W+J,K[1]=$,this}}var xE=new Float32Array(1);class tX extends I9{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let $=J._localRoot||this._root,Z=J._clip.tracks,W=Z.length,H=J._propertyBindings,Y=J._interpolants,K=$.uuid,X=this._bindingsByRootAndName,U=X[K];if(U===void 0)U={},X[K]=U;for(let G=0;G!==W;++G){let E=Z[G],q=E.name,N=U[q];if(N!==void 0)++N.referenceCount,H[G]=N;else{if(N=H[G],N!==void 0){if(N._cacheIndex===null)++N.referenceCount,this._addInactiveBinding(N,K,q);continue}let R=Q&&Q._propertyBindings[G].binding.parsedPath;N=new zH(ZJ.create($,q,R),E.ValueTypeName,E.getValueSize()),++N.referenceCount,this._addInactiveBinding(N,K,q),H[G]=N}Y[G].resultBuffer=N.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let $=(J._localRoot||this._root).uuid,Z=J._clip.uuid,W=this._actionsByClip[Z];this._bindAction(J,W&&W.knownActions[0]),this._addInactiveAction(J,Z,$)}let Q=J._propertyBindings;for(let $=0,Z=Q.length;$!==Z;++$){let W=Q[$];if(W.useCount++===0)this._lendBinding(W),W.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let $=0,Z=Q.length;$!==Z;++$){let W=Q[$];if(--W.useCount===0)W.restoreOriginalState(),this._takeBackBinding(W)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,$){let Z=this._actions,W=this._actionsByClip,H=W[Q];if(H===void 0)H={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,W[Q]=H;else{let Y=H.knownActions;J._byClipCacheIndex=Y.length,Y.push(J)}J._cacheIndex=Z.length,Z.push(J),H.actionByRoot[$]=J}_removeInactiveAction(J){let Q=this._actions,$=Q[Q.length-1],Z=J._cacheIndex;$._cacheIndex=Z,Q[Z]=$,Q.pop(),J._cacheIndex=null;let W=J._clip.uuid,H=this._actionsByClip,Y=H[W],K=Y.knownActions,X=K[K.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,K[U]=X,K.pop(),J._byClipCacheIndex=null;let G=Y.actionByRoot,E=(J._localRoot||this._root).uuid;if(delete G[E],K.length===0)delete H[W];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let $=0,Z=Q.length;$!==Z;++$){let W=Q[$];if(--W.referenceCount===0)this._removeInactiveBinding(W)}}_lendAction(J){let Q=this._actions,$=J._cacheIndex,Z=this._nActiveActions++,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_takeBackAction(J){let Q=this._actions,$=J._cacheIndex,Z=--this._nActiveActions,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_addInactiveBinding(J,Q,$){let Z=this._bindingsByRootAndName,W=this._bindings,H=Z[Q];if(H===void 0)H={},Z[Q]=H;H[$]=J,J._cacheIndex=W.length,W.push(J)}_removeInactiveBinding(J){let Q=this._bindings,$=J.binding,Z=$.rootNode.uuid,W=$.path,H=this._bindingsByRootAndName,Y=H[Z],K=Q[Q.length-1],X=J._cacheIndex;if(K._cacheIndex=X,Q[X]=K,Q.pop(),delete Y[W],Object.keys(Y).length===0)delete H[Z]}_lendBinding(J){let Q=this._bindings,$=J._cacheIndex,Z=this._nActiveBindings++,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_takeBackBinding(J){let Q=this._bindings,$=J._cacheIndex,Z=--this._nActiveBindings,W=Q[Z];J._cacheIndex=Z,Q[Z]=J,W._cacheIndex=$,Q[$]=W}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,$=J[Q];if($===void 0)$=new y$(new Float32Array(2),new Float32Array(2),1,xE),$.__cacheIndex=Q,J[Q]=$;return $}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,$=J.__cacheIndex,Z=--this._nActiveControlInterpolants,W=Q[Z];J.__cacheIndex=Z,Q[Z]=J,W.__cacheIndex=$,Q[$]=W}clipAction(J,Q,$){let Z=Q||this._root,W=Z.uuid,H=typeof J==="string"?D8.findByName(Z,J):J,Y=H!==null?H.uuid:J,K=this._actionsByClip[Y],X=null;if($===void 0)if(H!==null)$=H.blendMode;else $=2500;if(K!==void 0){let G=K.actionByRoot[W];if(G!==void 0&&G.blendMode===$)return G;if(X=K.knownActions[0],H===null)H=X._clip}if(H===null)return null;let U=new IH(this,H,Q,$);return this._bindAction(U,X),this._addInactiveAction(U,Y,W),U}existingAction(J,Q){let $=Q||this._root,Z=$.uuid,W=typeof J==="string"?D8.findByName($,J):J,H=W?W.uuid:J,Y=this._actionsByClip[H];if(Y!==void 0)return Y.actionByRoot[Z]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let $=Q-1;$>=0;--$)J[$].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,$=this._nActiveActions,Z=this.time+=J,W=Math.sign(J),H=this._accuIndex^=1;for(let X=0;X!==$;++X)Q[X]._update(Z,J,W,H);let Y=this._bindings,K=this._nActiveBindings;for(let X=0;X!==K;++X)Y[X].apply(H);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,$=J.uuid,Z=this._actionsByClip,W=Z[$];if(W!==void 0){let H=W.knownActions;for(let Y=0,K=H.length;Y!==K;++Y){let X=H[Y];this._deactivateAction(X);let U=X._cacheIndex,G=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(X)}delete Z[$]}}uncacheRoot(J){let Q=J.uuid,$=this._actionsByClip;for(let H in $){let Y=$[H].actionByRoot,K=Y[Q];if(K!==void 0)this._deactivateAction(K),this._removeInactiveAction(K)}let Z=this._bindingsByRootAndName,W=Z[Q];if(W!==void 0)for(let H in W){let Y=W[H];Y.restoreOriginalState(),this._removeInactiveBinding(Y)}}uncacheAction(J,Q){let $=this.existingAction(J,Q);if($!==null)this._deactivateAction($),this._removeInactiveAction($)}}class eX extends H${constructor(J=1,Q=1,$=1,Z={}){super(J,Q,Z);this.isRenderTarget3D=!0,this.depth=$,this.texture=new T6(null,J,Q,$),this._setTextureOptions(Z),this.texture.isRenderTargetTexture=!0}}class _H{constructor(J){this.value=J}clone(){return new _H(this.value.clone===void 0?this.value:this.value.clone())}}var gE=0;class JU extends I9{constructor(){super();this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:gE++}),this.name="",this.usage=35044,this.uniforms=[]}add(J){return this.uniforms.push(J),this}remove(J){let Q=this.uniforms.indexOf(J);if(Q!==-1)this.uniforms.splice(Q,1);return this}setName(J){return this.name=J,this}setUsage(J){return this.usage=J,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(J){this.name=J.name,this.usage=J.usage;let Q=J.uniforms;this.uniforms.length=0;for(let $=0,Z=Q.length;$<Z;$++){let W=Array.isArray(Q[$])?Q[$]:[Q[$]];for(let H=0;H<W.length;H++)this.uniforms.push(W[H].clone())}return this}clone(){return new this.constructor().copy(this)}}class QU extends w8{constructor(J,Q,$=1){super(J,Q);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}clone(J){let Q=super.clone(J);return Q.meshPerAttribute=this.meshPerAttribute,Q}toJSON(J){let Q=super.toJSON(J);return Q.isInstancedInterleavedBuffer=!0,Q.meshPerAttribute=this.meshPerAttribute,Q}}class $U{constructor(J,Q,$,Z,W,H=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=J,this.type=Q,this.itemSize=$,this.elementSize=Z,this.count=W,this.normalized=H,this.version=0}set needsUpdate(J){if(J===!0)this.version++}setBuffer(J){return this.buffer=J,this}setType(J,Q){return this.type=J,this.elementSize=Q,this}setItemSize(J){return this.itemSize=J,this}setCount(J){return this.count=J,this}}var JK=new h0;class ZU{constructor(J,Q,$=0,Z=1/0){this.ray=new Z8(J,Q),this.near=$,this.far=Z,this.camera=null,this.layers=new S6,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,(Q.near+Q.far)/(Q.near-Q.far)).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else j0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return JK.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(JK),this}intersectObject(J,Q=!0,$=[]){return xZ(J,this,$,Q),$.sort(QK),$}intersectObjects(J,Q=!0,$=[]){for(let Z=0,W=J.length;Z<W;Z++)xZ(J[Z],this,$,Q);return $.sort(QK),$}}function QK(J,Q){return J.distance-Q.distance}function xZ(J,Q,$,Z){let W=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)W=!1}if(W===!0&&Z===!0){let H=J.children;for(let Y=0,K=H.length;Y<K;Y++)xZ(H[Y],Q,$,!0)}}class WU{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,E0("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=performance.now();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}class s6{constructor(J=1,Q=0,$=0){this.radius=J,this.phi=Q,this.theta=$}set(J,Q,$){return this.radius=J,this.phi=Q,this.theta=$,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=l0(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){if(this.radius=Math.sqrt(J*J+Q*Q+$*$),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,$),this.phi=Math.acos(l0(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class HU{constructor(J=1,Q=0,$=0){this.radius=J,this.theta=Q,this.y=$}set(J,Q,$){return this.radius=J,this.theta=Q,this.y=$,this}copy(J){return this.radius=J.radius,this.theta=J.theta,this.y=J.y,this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,$){return this.radius=Math.sqrt(J*J+$*$),this.theta=Math.atan2(J,$),this.y=Q,this}clone(){return new this.constructor().copy(this)}}class PH{constructor(J,Q,$,Z){if(PH.prototype.isMatrix2=!0,this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=$,W[3]=Z,this}}var $K=new s;class YU{constructor(J=new s(1/0,1/0),Q=new s(-1/0,-1/0)){this.isBox2=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=$K.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(J){return this.isEmpty()?J.set(0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,$K).distanceTo(J)}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var ZK=new P,gQ=new P,T7=new P,S7=new P,SZ=new P,pE=new P,lE=new P;class KU{constructor(J=new P,Q=new P){this.start=J,this.end=Q}set(J,Q){return this.start.copy(J),this.end.copy(Q),this}copy(J){return this.start.copy(J.start),this.end.copy(J.end),this}getCenter(J){return J.addVectors(this.start,this.end).multiplyScalar(0.5)}delta(J){return J.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(J,Q){return this.delta(Q).multiplyScalar(J).add(this.start)}closestPointToPointParameter(J,Q){ZK.subVectors(J,this.start),gQ.subVectors(this.end,this.start);let $=gQ.dot(gQ),W=gQ.dot(ZK)/$;if(Q)W=l0(W,0,1);return W}closestPointToPoint(J,Q,$){let Z=this.closestPointToPointParameter(J,Q);return this.delta($).multiplyScalar(Z).add(this.start)}distanceSqToLine3(J,Q=pE,$=lE){let W,H,Y=this.start,K=J.start,X=this.end,U=J.end;T7.subVectors(X,Y),S7.subVectors(U,K),SZ.subVectors(Y,K);let G=T7.dot(T7),E=S7.dot(S7),q=S7.dot(SZ);if(G<=0.00000000000000010000000000000001&&E<=0.00000000000000010000000000000001)return Q.copy(Y),$.copy(K),Q.sub($),Q.dot(Q);if(G<=0.00000000000000010000000000000001)W=0,H=q/E,H=l0(H,0,1);else{let N=T7.dot(SZ);if(E<=0.00000000000000010000000000000001)H=0,W=l0(-N/G,0,1);else{let R=T7.dot(S7),k=G*E-R*R;if(k!==0)W=l0((R*q-N*E)/k,0,1);else W=0;if(H=(R*W+q)/E,H<0)H=0,W=l0(-N/G,0,1);else if(H>1)H=1,W=l0((R-N)/G,0,1)}}return Q.copy(Y).addScaledVector(T7,W),$.copy(K).addScaledVector(S7,H),Q.distanceToSquared($)}applyMatrix4(J){return this.start.applyMatrix4(J),this.end.applyMatrix4(J),this}equals(J){return J.start.equals(this.start)&&J.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}var WK=new P;class XU extends JJ{constructor(J,Q){super();this.light=J,this.matrixAutoUpdate=!1,this.color=Q,this.type="SpotLightHelper";let $=new d0,Z=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let H=0,Y=1,K=32;H<K;H++,Y++){let X=H/K*Math.PI*2,U=Y/K*Math.PI*2;Z.push(Math.cos(X),Math.sin(X),1,Math.cos(U),Math.sin(U),1)}$.setAttribute("position",new V0(Z,3));let W=new hJ({fog:!1,toneMapped:!1});this.cone=new K9($,W),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){if(this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent)this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld);else this.matrix.copy(this.light.matrixWorld);this.matrixWorld.copy(this.light.matrixWorld);let J=this.light.distance?this.light.distance:1000,Q=J*Math.tan(this.light.angle);if(this.cone.scale.set(Q,Q,J),WK.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(WK),this.color!==void 0)this.cone.material.color.set(this.color);else this.cone.material.color.copy(this.light.color)}}var R8=new P,pQ=new h0,jZ=new h0;class UU extends K9{constructor(J){let Q=GU(J),$=new d0,Z=[],W=[];for(let X=0;X<Q.length;X++){let U=Q[X];if(U.parent&&U.parent.isBone)Z.push(0,0,0),Z.push(0,0,0),W.push(0,0,0),W.push(0,0,0)}$.setAttribute("position",new V0(Z,3)),$.setAttribute("color",new V0(W,3));let H=new hJ({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super($,H);this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=J,this.bones=Q,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1;let Y=new F0(255),K=new F0(65280);this.setColors(Y,K)}updateMatrixWorld(J){let Q=this.bones,$=this.geometry,Z=$.getAttribute("position");jZ.copy(this.root.matrixWorld).invert();for(let W=0,H=0;W<Q.length;W++){let Y=Q[W];if(Y.parent&&Y.parent.isBone)pQ.multiplyMatrices(jZ,Y.matrixWorld),R8.setFromMatrixPosition(pQ),Z.setXYZ(H,R8.x,R8.y,R8.z),pQ.multiplyMatrices(jZ,Y.parent.matrixWorld),R8.setFromMatrixPosition(pQ),Z.setXYZ(H+1,R8.x,R8.y,R8.z),H+=2}$.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(J)}setColors(J,Q){let Z=this.geometry.getAttribute("color");for(let W=0;W<Z.count;W+=2)Z.setXYZ(W,J.r,J.g,J.b),Z.setXYZ(W+1,Q.r,Q.g,Q.b);return Z.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function GU(J){let Q=[];if(J.isBone===!0)Q.push(J);for(let $=0;$<J.children.length;$++)Q.push(...GU(J.children[$]));return Q}class qU extends KJ{constructor(J,Q,$){let Z=new d6(Q,4,2),W=new iJ({wireframe:!0,fog:!1,toneMapped:!1});super(Z,W);this.light=J,this.color=$,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){if(this.light.updateWorldMatrix(!0,!1),this.color!==void 0)this.material.color.set(this.color);else this.material.color.copy(this.light.color)}}var dE=new P,HK=new F0,YK=new F0;class EU extends JJ{constructor(J,Q,$){super();this.light=J,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.color=$,this.type="HemisphereLightHelper";let Z=new l6(Q);if(Z.rotateY(Math.PI*0.5),this.material=new iJ({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0)this.material.vertexColors=!0;let W=Z.getAttribute("position"),H=new Float32Array(W.count*3);Z.setAttribute("color",new WJ(H,3)),this.add(new KJ(Z,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let J=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let Q=J.geometry.getAttribute("color");HK.copy(this.light.color),YK.copy(this.light.groundColor);for(let $=0,Z=Q.count;$<Z;$++){let W=$<Z/2?HK:YK;Q.setXYZ($,W.r,W.g,W.b)}Q.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),J.lookAt(dE.setFromMatrixPosition(this.light.matrixWorld).negate())}}class NU extends K9{constructor(J=10,Q=10,$=4473924,Z=8947848){$=new F0($),Z=new F0(Z);let W=Q/2,H=J/Q,Y=J/2,K=[],X=[];for(let E=0,q=0,N=-Y;E<=Q;E++,N+=H){K.push(-Y,0,N,Y,0,N),K.push(N,0,-Y,N,0,Y);let R=E===W?$:Z;R.toArray(X,q),q+=3,R.toArray(X,q),q+=3,R.toArray(X,q),q+=3,R.toArray(X,q),q+=3}let U=new d0;U.setAttribute("position",new V0(K,3)),U.setAttribute("color",new V0(X,3));let G=new hJ({vertexColors:!0,toneMapped:!1});super(U,G);this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class FU extends K9{constructor(J=10,Q=16,$=8,Z=64,W=4473924,H=8947848){W=new F0(W),H=new F0(H);let Y=[],K=[];if(Q>1)for(let G=0;G<Q;G++){let E=G/Q*(Math.PI*2),q=Math.sin(E)*J,N=Math.cos(E)*J;Y.push(0,0,0),Y.push(q,0,N);let R=G&1?W:H;K.push(R.r,R.g,R.b),K.push(R.r,R.g,R.b)}for(let G=0;G<$;G++){let E=G&1?W:H,q=J-J/$*G;for(let N=0;N<Z;N++){let R=N/Z*(Math.PI*2),k=Math.sin(R)*q,O=Math.cos(R)*q;Y.push(k,0,O),K.push(E.r,E.g,E.b),R=(N+1)/Z*(Math.PI*2),k=Math.sin(R)*q,O=Math.cos(R)*q,Y.push(k,0,O),K.push(E.r,E.g,E.b)}}let X=new d0;X.setAttribute("position",new V0(Y,3)),X.setAttribute("color",new V0(K,3));let U=new hJ({vertexColors:!0,toneMapped:!1});super(X,U);this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}var KK=new P,lQ=new P,XK=new P;class OU extends JJ{constructor(J,Q,$){super();if(this.light=J,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.color=$,this.type="DirectionalLightHelper",Q===void 0)Q=1;let Z=new d0;Z.setAttribute("position",new V0([-Q,Q,0,Q,Q,0,Q,-Q,0,-Q,-Q,0,-Q,Q,0],3));let W=new hJ({fog:!1,toneMapped:!1});this.lightPlane=new B9(Z,W),this.add(this.lightPlane),Z=new d0,Z.setAttribute("position",new V0([0,0,0,0,0,1],3)),this.targetLine=new B9(Z,W),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){if(this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),KK.setFromMatrixPosition(this.light.matrixWorld),lQ.setFromMatrixPosition(this.light.target.matrixWorld),XK.subVectors(lQ,KK),this.lightPlane.lookAt(lQ),this.color!==void 0)this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color);else this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color);this.targetLine.lookAt(lQ),this.targetLine.scale.z=XK.length()}}var dQ=new P,MJ=new m6;class RU extends K9{constructor(J){let Q=new d0,$=new hJ({color:16777215,vertexColors:!0,toneMapped:!1}),Z=[],W=[],H={};Y("n1","n2"),Y("n2","n4"),Y("n4","n3"),Y("n3","n1"),Y("f1","f2"),Y("f2","f4"),Y("f4","f3"),Y("f3","f1"),Y("n1","f1"),Y("n2","f2"),Y("n3","f3"),Y("n4","f4"),Y("p","n1"),Y("p","n2"),Y("p","n3"),Y("p","n4"),Y("u1","u2"),Y("u2","u3"),Y("u3","u1"),Y("c","t"),Y("p","c"),Y("cn1","cn2"),Y("cn3","cn4"),Y("cf1","cf2"),Y("cf3","cf4");function Y(N,R){K(N),K(R)}function K(N){if(Z.push(0,0,0),W.push(0,0,0),H[N]===void 0)H[N]=[];H[N].push(Z.length/3-1)}Q.setAttribute("position",new V0(Z,3)),Q.setAttribute("color",new V0(W,3));super(Q,$);if(this.type="CameraHelper",this.camera=J,this.camera.updateProjectionMatrix)this.camera.updateProjectionMatrix();this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=H,this.update();let X=new F0(16755200),U=new F0(16711680),G=new F0(43775),E=new F0(16777215),q=new F0(3355443);this.setColors(X,U,G,E,q)}setColors(J,Q,$,Z,W){let Y=this.geometry.getAttribute("color");return Y.setXYZ(0,J.r,J.g,J.b),Y.setXYZ(1,J.r,J.g,J.b),Y.setXYZ(2,J.r,J.g,J.b),Y.setXYZ(3,J.r,J.g,J.b),Y.setXYZ(4,J.r,J.g,J.b),Y.setXYZ(5,J.r,J.g,J.b),Y.setXYZ(6,J.r,J.g,J.b),Y.setXYZ(7,J.r,J.g,J.b),Y.setXYZ(8,J.r,J.g,J.b),Y.setXYZ(9,J.r,J.g,J.b),Y.setXYZ(10,J.r,J.g,J.b),Y.setXYZ(11,J.r,J.g,J.b),Y.setXYZ(12,J.r,J.g,J.b),Y.setXYZ(13,J.r,J.g,J.b),Y.setXYZ(14,J.r,J.g,J.b),Y.setXYZ(15,J.r,J.g,J.b),Y.setXYZ(16,J.r,J.g,J.b),Y.setXYZ(17,J.r,J.g,J.b),Y.setXYZ(18,J.r,J.g,J.b),Y.setXYZ(19,J.r,J.g,J.b),Y.setXYZ(20,J.r,J.g,J.b),Y.setXYZ(21,J.r,J.g,J.b),Y.setXYZ(22,J.r,J.g,J.b),Y.setXYZ(23,J.r,J.g,J.b),Y.setXYZ(24,Q.r,Q.g,Q.b),Y.setXYZ(25,Q.r,Q.g,Q.b),Y.setXYZ(26,Q.r,Q.g,Q.b),Y.setXYZ(27,Q.r,Q.g,Q.b),Y.setXYZ(28,Q.r,Q.g,Q.b),Y.setXYZ(29,Q.r,Q.g,Q.b),Y.setXYZ(30,Q.r,Q.g,Q.b),Y.setXYZ(31,Q.r,Q.g,Q.b),Y.setXYZ(32,$.r,$.g,$.b),Y.setXYZ(33,$.r,$.g,$.b),Y.setXYZ(34,$.r,$.g,$.b),Y.setXYZ(35,$.r,$.g,$.b),Y.setXYZ(36,$.r,$.g,$.b),Y.setXYZ(37,$.r,$.g,$.b),Y.setXYZ(38,Z.r,Z.g,Z.b),Y.setXYZ(39,Z.r,Z.g,Z.b),Y.setXYZ(40,W.r,W.g,W.b),Y.setXYZ(41,W.r,W.g,W.b),Y.setXYZ(42,W.r,W.g,W.b),Y.setXYZ(43,W.r,W.g,W.b),Y.setXYZ(44,W.r,W.g,W.b),Y.setXYZ(45,W.r,W.g,W.b),Y.setXYZ(46,W.r,W.g,W.b),Y.setXYZ(47,W.r,W.g,W.b),Y.setXYZ(48,W.r,W.g,W.b),Y.setXYZ(49,W.r,W.g,W.b),Y.needsUpdate=!0,this}update(){let J=this.geometry,Q=this.pointMap,$=1,Z=1,W,H;if(MJ.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)W=1,H=0;else if(this.camera.coordinateSystem===2000)W=-1,H=1;else if(this.camera.coordinateSystem===2001)W=0,H=1;else throw Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);zJ("c",Q,J,MJ,0,0,W),zJ("t",Q,J,MJ,0,0,H),zJ("n1",Q,J,MJ,-1,-1,W),zJ("n2",Q,J,MJ,1,-1,W),zJ("n3",Q,J,MJ,-1,1,W),zJ("n4",Q,J,MJ,1,1,W),zJ("f1",Q,J,MJ,-1,-1,H),zJ("f2",Q,J,MJ,1,-1,H),zJ("f3",Q,J,MJ,-1,1,H),zJ("f4",Q,J,MJ,1,1,H),zJ("u1",Q,J,MJ,0.7,1.1,W),zJ("u2",Q,J,MJ,-0.7,1.1,W),zJ("u3",Q,J,MJ,0,2,W),zJ("cf1",Q,J,MJ,-1,0,H),zJ("cf2",Q,J,MJ,1,0,H),zJ("cf3",Q,J,MJ,0,-1,H),zJ("cf4",Q,J,MJ,0,1,H),zJ("cn1",Q,J,MJ,-1,0,W),zJ("cn2",Q,J,MJ,1,0,W),zJ("cn3",Q,J,MJ,0,-1,W),zJ("cn4",Q,J,MJ,0,1,W),J.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function zJ(J,Q,$,Z,W,H,Y){dQ.set(W,H,Y).unproject(Z);let K=Q[J];if(K!==void 0){let X=$.getAttribute("position");for(let U=0,G=K.length;U<G;U++)X.setXYZ(K[U],dQ.x,dQ.y,dQ.z)}}var uQ=new AJ;class kU extends K9{constructor(J,Q=16776960){let $=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Z=new Float32Array(24),W=new d0;W.setIndex(new WJ($,1)),W.setAttribute("position",new WJ(Z,3));super(W,new hJ({color:Q,toneMapped:!1}));this.object=J,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0)uQ.setFromObject(this.object);if(uQ.isEmpty())return;let{min:J,max:Q}=uQ,$=this.geometry.attributes.position,Z=$.array;Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=J.x,Z[4]=Q.y,Z[5]=Q.z,Z[6]=J.x,Z[7]=J.y,Z[8]=Q.z,Z[9]=Q.x,Z[10]=J.y,Z[11]=Q.z,Z[12]=Q.x,Z[13]=Q.y,Z[14]=J.z,Z[15]=J.x,Z[16]=Q.y,Z[17]=J.z,Z[18]=J.x,Z[19]=J.y,Z[20]=J.z,Z[21]=Q.x,Z[22]=J.y,Z[23]=J.z,$.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(J){return this.object=J,this.update(),this}copy(J,Q){return super.copy(J,Q),this.object=J.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class LU extends K9{constructor(J,Q=16776960){let $=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Z=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],W=new d0;W.setIndex(new WJ($,1)),W.setAttribute("position",new V0(Z,3));super(W,new hJ({color:Q,toneMapped:!1}));this.box=J,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(J){let Q=this.box;if(Q.isEmpty())return;Q.getCenter(this.position),Q.getSize(this.scale),this.scale.multiplyScalar(0.5),super.updateMatrixWorld(J)}dispose(){this.geometry.dispose(),this.material.dispose()}}class DU extends B9{constructor(J,Q=1,$=16776960){let Z=$,W=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],H=new d0;H.setAttribute("position",new V0(W,3)),H.computeBoundingSphere();super(H,new hJ({color:Z,toneMapped:!1}));this.type="PlaneHelper",this.plane=J,this.size=Q;let Y=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],K=new d0;K.setAttribute("position",new V0(Y,3)),K.computeBoundingSphere(),this.add(new KJ(K,new iJ({color:Z,opacity:0.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(J){this.position.set(0,0,0),this.scale.set(0.5*this.size,0.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(J)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}var UK=new P,mQ,yZ;class MU extends JJ{constructor(J=new P(0,0,1),Q=new P(0,0,0),$=1,Z=16776960,W=$*0.2,H=W*0.2){super();if(this.type="ArrowHelper",mQ===void 0)mQ=new d0,mQ.setAttribute("position",new V0([0,0,0,0,1,0],3)),yZ=new g6(0.5,1,5,1),yZ.translate(0,-0.5,0);this.position.copy(Q),this.line=new B9(mQ,new hJ({color:Z,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new KJ(yZ,new iJ({color:Z,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(J),this.setLength($,W,H)}setDirection(J){if(J.y>0.99999)this.quaternion.set(0,0,0,1);else if(J.y<-0.99999)this.quaternion.set(1,0,0,0);else{UK.set(J.z,0,-J.x).normalize();let Q=Math.acos(J.y);this.quaternion.setFromAxisAngle(UK,Q)}}setLength(J,Q=J*0.2,$=Q*0.2){this.line.scale.set(1,Math.max(0.0001,J-Q),1),this.line.updateMatrix(),this.cone.scale.set($,Q,$),this.cone.position.y=J,this.cone.updateMatrix()}setColor(J){this.line.material.color.set(J),this.cone.material.color.set(J)}copy(J){return super.copy(J,!1),this.line.copy(J.line),this.cone.copy(J.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class VU extends K9{constructor(J=1){let Q=[0,0,0,J,0,0,0,0,0,0,J,0,0,0,0,0,0,J],$=[1,0,0,1,0.6,0,0,1,0,0.6,1,0,0,0,1,0,0.6,1],Z=new d0;Z.setAttribute("position",new V0(Q,3)),Z.setAttribute("color",new V0($,3));let W=new hJ({vertexColors:!0,toneMapped:!1});super(Z,W);this.type="AxesHelper"}setColors(J,Q,$){let Z=new F0,W=this.geometry.attributes.color.array;return Z.set(J),Z.toArray(W,0),Z.toArray(W,3),Z.set(Q),Z.toArray(W,6),Z.toArray(W,9),Z.set($),Z.toArray(W,12),Z.toArray(W,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class BU{constructor(){this.type="ShapePath",this.color=new F0,this.subPaths=[],this.currentPath=null}moveTo(J,Q){return this.currentPath=new D6,this.subPaths.push(this.currentPath),this.currentPath.moveTo(J,Q),this}lineTo(J,Q){return this.currentPath.lineTo(J,Q),this}quadraticCurveTo(J,Q,$,Z){return this.currentPath.quadraticCurveTo(J,Q,$,Z),this}bezierCurveTo(J,Q,$,Z,W,H){return this.currentPath.bezierCurveTo(J,Q,$,Z,W,H),this}splineThru(J){return this.currentPath.splineThru(J),this}toShapes(J){function Q(O){let F=[];for(let D=0,L=O.length;D<L;D++){let V=O[D],A=new k8;A.curves=V.curves,F.push(A)}return F}function $(O,F){let D=F.length,L=!1;for(let V=D-1,A=0;A<D;V=A++){let w=F[V],I=F[A],M=I.x-w.x,_=I.y-w.y;if(Math.abs(_)>Number.EPSILON){if(_<0)w=F[A],M=-M,I=F[V],_=-_;if(O.y<w.y||O.y>I.y)continue;if(O.y===w.y){if(O.x===w.x)return!0}else{let b=_*(O.x-w.x)-M*(O.y-w.y);if(b===0)return!0;if(b<0)continue;L=!L}}else{if(O.y!==w.y)continue;if(I.x<=O.x&&O.x<=w.x||w.x<=O.x&&O.x<=I.x)return!0}}return L}let Z=V9.isClockWise,W=this.subPaths;if(W.length===0)return[];let H,Y,K,X=[];if(W.length===1)return Y=W[0],K=new k8,K.curves=Y.curves,X.push(K),X;let U=!Z(W[0].getPoints());U=J?!U:U;let G=[],E=[],q=[],N=0,R;E[N]=void 0,q[N]=[];for(let O=0,F=W.length;O<F;O++)if(Y=W[O],R=Y.getPoints(),H=Z(R),H=J?!H:H,H){if(!U&&E[N])N++;if(E[N]={s:new k8,p:R},E[N].s.curves=Y.curves,U)N++;q[N]=[]}else q[N].push({h:Y,p:R[0]});if(!E[0])return Q(W);if(E.length>1){let O=!1,F=0;for(let D=0,L=E.length;D<L;D++)G[D]=[];for(let D=0,L=E.length;D<L;D++){let V=q[D];for(let A=0;A<V.length;A++){let w=V[A],I=!0;for(let M=0;M<E.length;M++)if($(w.p,E[M].p)){if(D!==M)F++;if(I)I=!1,G[M].push(w);else O=!0}if(I)G[D].push(w)}}if(F>0&&O===!1)q=G}let k;for(let O=0,F=E.length;O<F;O++){K=E[O].s,X.push(K),k=q[O];for(let D=0,L=k.length;D<L;D++)K.holes.push(k[D].h)}return X}}class d$ extends I9{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(J===void 0){E0("Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function uE(J,Q){let $=J.image&&J.image.width?J.image.width/J.image.height:1;if($>Q)J.repeat.x=1,J.repeat.y=$/Q,J.offset.x=0,J.offset.y=(1-J.repeat.y)/2;else J.repeat.x=Q/$,J.repeat.y=1,J.offset.x=(1-J.repeat.x)/2,J.offset.y=0;return J}function mE(J,Q){let $=J.image&&J.image.width?J.image.width/J.image.height:1;if($>Q)J.repeat.x=Q/$,J.repeat.y=1,J.offset.x=(1-J.repeat.x)/2,J.offset.y=0;else J.repeat.x=1,J.repeat.y=$/Q,J.offset.x=0,J.offset.y=(1-J.repeat.y)/2;return J}function cE(J){return J.repeat.x=1,J.repeat.y=1,J.offset.x=0,J.offset.y=0,J}function u$(J,Q,$,Z){let W=nE(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function nE(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}class zU{static contain(J,Q){return uE(J,Q)}static cover(J,Q){return mE(J,Q)}static fill(J){return cE(J)}static getByteLength(J,Q,$,Z){return u$(J,Q,$,Z)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));if(typeof window<"u")if(window.__THREE__)E0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="183";function nU(){let J=null,Q=!1,$=null,Z=null;function W(H,Y){$(H,Y),Z=J.requestAnimationFrame(W)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(W),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(H){$=H},setContext:function(H){J=H}}}function sE(J){let Q=new WeakMap;function $(K,X){let{array:U,usage:G}=K,E=U.byteLength,q=J.createBuffer();J.bindBuffer(X,q),J.bufferData(X,U,G),K.onUploadCallback();let N;if(U instanceof Float32Array)N=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)N=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(K.isFloat16BufferAttribute)N=J.HALF_FLOAT;else N=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)N=J.SHORT;else if(U instanceof Uint32Array)N=J.UNSIGNED_INT;else if(U instanceof Int32Array)N=J.INT;else if(U instanceof Int8Array)N=J.BYTE;else if(U instanceof Uint8Array)N=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)N=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:q,type:N,bytesPerElement:U.BYTES_PER_ELEMENT,version:K.version,size:E}}function Z(K,X,U){let{array:G,updateRanges:E}=X;if(J.bindBuffer(U,K),E.length===0)J.bufferSubData(U,0,G);else{E.sort((N,R)=>N.start-R.start);let q=0;for(let N=1;N<E.length;N++){let R=E[q],k=E[N];if(k.start<=R.start+R.count+1)R.count=Math.max(R.count,k.start+k.count-R.start);else++q,E[q]=k}E.length=q+1;for(let N=0,R=E.length;N<R;N++){let k=E[N];J.bufferSubData(U,k.start*G.BYTES_PER_ELEMENT,G,k.start,k.count)}X.clearUpdateRanges()}X.onUploadCallback()}function W(K){if(K.isInterleavedBufferAttribute)K=K.data;return Q.get(K)}function H(K){if(K.isInterleavedBufferAttribute)K=K.data;let X=Q.get(K);if(X)J.deleteBuffer(X.buffer),Q.delete(K)}function Y(K,X){if(K.isInterleavedBufferAttribute)K=K.data;if(K.isGLBufferAttribute){let G=Q.get(K);if(!G||G.version<K.version)Q.set(K,{buffer:K.buffer,type:K.type,bytesPerElement:K.elementSize,version:K.version});return}let U=Q.get(K);if(U===void 0)Q.set(K,$(K,X));else if(U.version<K.version){if(U.size!==K.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(U.buffer,K,X),U.version=K.version}}return{get:W,remove:H,update:Y}}var iE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oE=`#ifdef USE_ALPHAHASH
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
#endif`,aE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JN=`#ifdef USE_AOMAP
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
#endif`,QN=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$N=`#ifdef USE_BATCHING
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
#endif`,ZN=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WN=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HN=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YN=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KN=`#ifdef USE_IRIDESCENCE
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
#endif`,XN=`#ifdef USE_BUMPMAP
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
#endif`,UN=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,GN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EN=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,FN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ON=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,RN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kN=`#define PI 3.141592653589793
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
} // validated`,LN=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,DN=`vec3 transformedNormal = objectNormal;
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
#endif`,MN=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VN=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CN="gl_FragColor = linearToOutputTexel( gl_FragColor );",wN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IN=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_N=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,PN=`#ifdef USE_ENVMAP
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
#endif`,AN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TN=`#ifdef USE_ENVMAP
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
#endif`,SN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fN=`#ifdef USE_GRADIENTMAP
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
}`,hN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gN=`uniform bool receiveShadow;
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
#endif`,pN=`#ifdef USE_ENVMAP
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
#endif`,lN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cN=`PhysicalMaterial material;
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
#endif`,nN=`uniform sampler2D dfgLUT;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
}`,sN=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,iN=`#if defined( RE_IndirectDiffuse )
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
#endif`,oN=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JF=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QF=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$F=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZF=`#if defined( USE_POINTS_UV )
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
#endif`,WF=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HF=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YF=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KF=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,XF=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UF=`#ifdef USE_MORPHTARGETS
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
#endif`,GF=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qF=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EF=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OF=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,RF=`#ifdef USE_NORMALMAP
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
#endif`,kF=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LF=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DF=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MF=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VF=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BF=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zF=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CF=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wF=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IF=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_F=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PF=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SF=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jF=`float getShadowMask() {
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
}`,yF=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vF=`#ifdef USE_SKINNING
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
#endif`,fF=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hF=`#ifdef USE_SKINNING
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
#endif`,bF=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xF=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gF=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pF=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lF=`#ifdef USE_TRANSMISSION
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
#endif`,dF=`#ifdef USE_TRANSMISSION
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
#endif`,uF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nF=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sF=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iF=`uniform sampler2D t2D;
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
}`,oF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aF=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tF=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eF=`#include <common>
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
}`,J1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,G1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,N1=`#define NORMAL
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
}`,F1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,M1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,a0={alphahash_fragment:iE,alphahash_pars_fragment:oE,alphamap_fragment:aE,alphamap_pars_fragment:rE,alphatest_fragment:tE,alphatest_pars_fragment:eE,aomap_fragment:JN,aomap_pars_fragment:QN,batching_pars_vertex:$N,batching_vertex:ZN,begin_vertex:WN,beginnormal_vertex:HN,bsdfs:YN,iridescence_fragment:KN,bumpmap_pars_fragment:XN,clipping_planes_fragment:UN,clipping_planes_pars_fragment:GN,clipping_planes_pars_vertex:qN,clipping_planes_vertex:EN,color_fragment:NN,color_pars_fragment:FN,color_pars_vertex:ON,color_vertex:RN,common:kN,cube_uv_reflection_fragment:LN,defaultnormal_vertex:DN,displacementmap_pars_vertex:MN,displacementmap_vertex:VN,emissivemap_fragment:BN,emissivemap_pars_fragment:zN,colorspace_fragment:CN,colorspace_pars_fragment:wN,envmap_fragment:IN,envmap_common_pars_fragment:_N,envmap_pars_fragment:PN,envmap_pars_vertex:AN,envmap_physical_pars_fragment:pN,envmap_vertex:TN,fog_vertex:SN,fog_pars_vertex:jN,fog_fragment:yN,fog_pars_fragment:vN,gradientmap_pars_fragment:fN,lightmap_pars_fragment:hN,lights_lambert_fragment:bN,lights_lambert_pars_fragment:xN,lights_pars_begin:gN,lights_toon_fragment:lN,lights_toon_pars_fragment:dN,lights_phong_fragment:uN,lights_phong_pars_fragment:mN,lights_physical_fragment:cN,lights_physical_pars_fragment:nN,lights_fragment_begin:sN,lights_fragment_maps:iN,lights_fragment_end:oN,logdepthbuf_fragment:aN,logdepthbuf_pars_fragment:rN,logdepthbuf_pars_vertex:tN,logdepthbuf_vertex:eN,map_fragment:JF,map_pars_fragment:QF,map_particle_fragment:$F,map_particle_pars_fragment:ZF,metalnessmap_fragment:WF,metalnessmap_pars_fragment:HF,morphinstance_vertex:YF,morphcolor_vertex:KF,morphnormal_vertex:XF,morphtarget_pars_vertex:UF,morphtarget_vertex:GF,normal_fragment_begin:qF,normal_fragment_maps:EF,normal_pars_fragment:NF,normal_pars_vertex:FF,normal_vertex:OF,normalmap_pars_fragment:RF,clearcoat_normal_fragment_begin:kF,clearcoat_normal_fragment_maps:LF,clearcoat_pars_fragment:DF,iridescence_pars_fragment:MF,opaque_fragment:VF,packing:BF,premultiplied_alpha_fragment:zF,project_vertex:CF,dithering_fragment:wF,dithering_pars_fragment:IF,roughnessmap_fragment:_F,roughnessmap_pars_fragment:PF,shadowmap_pars_fragment:AF,shadowmap_pars_vertex:TF,shadowmap_vertex:SF,shadowmask_pars_fragment:jF,skinbase_vertex:yF,skinning_pars_vertex:vF,skinning_vertex:fF,skinnormal_vertex:hF,specularmap_fragment:bF,specularmap_pars_fragment:xF,tonemapping_fragment:gF,tonemapping_pars_fragment:pF,transmission_fragment:lF,transmission_pars_fragment:dF,uv_pars_fragment:uF,uv_pars_vertex:mF,uv_vertex:cF,worldpos_vertex:nF,background_vert:sF,background_frag:iF,backgroundCube_vert:oF,backgroundCube_frag:aF,cube_vert:rF,cube_frag:tF,depth_vert:eF,depth_frag:J1,distance_vert:Q1,distance_frag:$1,equirect_vert:Z1,equirect_frag:W1,linedashed_vert:H1,linedashed_frag:Y1,meshbasic_vert:K1,meshbasic_frag:X1,meshlambert_vert:U1,meshlambert_frag:G1,meshmatcap_vert:q1,meshmatcap_frag:E1,meshnormal_vert:N1,meshnormal_frag:F1,meshphong_vert:O1,meshphong_frag:R1,meshphysical_vert:k1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:M1,points_vert:V1,points_frag:B1,shadow_vert:z1,shadow_frag:C1,sprite_vert:w1,sprite_frag:I1},R0={common:{diffuse:{value:new F0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new n0}},envmap:{envMap:{value:null},envMapRotation:{value:new n0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new n0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new n0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new n0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new n0},normalScale:{value:new s(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new n0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new n0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new n0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new n0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new F0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new F0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0},uvTransform:{value:new n0}},sprite:{diffuse:{value:new F0(16777215)},opacity:{value:1},center:{value:new s(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}}},l9={basic:{uniforms:mJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.fog]),vertexShader:a0.meshbasic_vert,fragmentShader:a0.meshbasic_frag},lambert:{uniforms:mJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new F0(0)},envMapIntensity:{value:1}}]),vertexShader:a0.meshlambert_vert,fragmentShader:a0.meshlambert_frag},phong:{uniforms:mJ([R0.common,R0.specularmap,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,R0.lights,{emissive:{value:new F0(0)},specular:{value:new F0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:a0.meshphong_vert,fragmentShader:a0.meshphong_frag},standard:{uniforms:mJ([R0.common,R0.envmap,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.roughnessmap,R0.metalnessmap,R0.fog,R0.lights,{emissive:{value:new F0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag},toon:{uniforms:mJ([R0.common,R0.aomap,R0.lightmap,R0.emissivemap,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.gradientmap,R0.fog,R0.lights,{emissive:{value:new F0(0)}}]),vertexShader:a0.meshtoon_vert,fragmentShader:a0.meshtoon_frag},matcap:{uniforms:mJ([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,R0.fog,{matcap:{value:null}}]),vertexShader:a0.meshmatcap_vert,fragmentShader:a0.meshmatcap_frag},points:{uniforms:mJ([R0.points,R0.fog]),vertexShader:a0.points_vert,fragmentShader:a0.points_frag},dashed:{uniforms:mJ([R0.common,R0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a0.linedashed_vert,fragmentShader:a0.linedashed_frag},depth:{uniforms:mJ([R0.common,R0.displacementmap]),vertexShader:a0.depth_vert,fragmentShader:a0.depth_frag},normal:{uniforms:mJ([R0.common,R0.bumpmap,R0.normalmap,R0.displacementmap,{opacity:{value:1}}]),vertexShader:a0.meshnormal_vert,fragmentShader:a0.meshnormal_frag},sprite:{uniforms:mJ([R0.sprite,R0.fog]),vertexShader:a0.sprite_vert,fragmentShader:a0.sprite_frag},background:{uniforms:{uvTransform:{value:new n0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a0.background_vert,fragmentShader:a0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new n0}},vertexShader:a0.backgroundCube_vert,fragmentShader:a0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a0.cube_vert,fragmentShader:a0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a0.equirect_vert,fragmentShader:a0.equirect_frag},distance:{uniforms:mJ([R0.common,R0.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:a0.distance_vert,fragmentShader:a0.distance_frag},shadow:{uniforms:mJ([R0.lights,R0.fog,{color:{value:new F0(0)},opacity:{value:1}}]),vertexShader:a0.shadow_vert,fragmentShader:a0.shadow_frag}};l9.physical={uniforms:mJ([l9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new n0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new n0},clearcoatNormalScale:{value:new s(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new n0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new n0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new n0},sheen:{value:0},sheenColor:{value:new F0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new n0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new n0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new n0},transmissionSamplerSize:{value:new s},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new n0},attenuationDistance:{value:0},attenuationColor:{value:new F0(0)},specularColor:{value:new F0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new n0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new n0},anisotropyVector:{value:new s},anisotropyMap:{value:null},anisotropyMapTransform:{value:new n0}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag};var m$={r:0,b:0,g:0},Y7=new H9,_1=new h0;function P1(J,Q,$,Z,W,H){let Y=new F0(0),K=W===!0?0:1,X,U,G=null,E=0,q=null;function N(D){let L=D.isScene===!0?D.background:null;if(L&&L.isTexture){let V=D.backgroundBlurriness>0;L=Q.get(L,V)}return L}function R(D){let L=!1,V=N(D);if(V===null)O(Y,K);else if(V&&V.isColor)O(V,1),L=!0;let A=J.xr.getEnvironmentBlendMode();if(A==="additive")$.buffers.color.setClear(0,0,0,1,H);else if(A==="alpha-blend")$.buffers.color.setClear(0,0,0,0,H);if(J.autoClear||L)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function k(D,L){let V=N(L);if(V&&(V.isCubeTexture||V.mapping===w6)){if(U===void 0)U=new KJ(new W8(1,1,1),new X9({name:"BackgroundCubeMaterial",uniforms:W7(l9.backgroundCube.uniforms),vertexShader:l9.backgroundCube.vertexShader,fragmentShader:l9.backgroundCube.fragmentShader,side:uJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(A,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(U);if(Y7.copy(L.backgroundRotation),Y7.x*=-1,Y7.y*=-1,Y7.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1)Y7.y*=-1,Y7.z*=-1;if(U.material.uniforms.envMap.value=V,U.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,U.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Y7)),U.material.toneMapped=e0.getTransfer(V.colorSpace)!==OJ,G!==V||E!==V.version||q!==J.toneMapping)U.material.needsUpdate=!0,G=V,E=V.version,q=J.toneMapping;U.layers.enableAll(),D.unshift(U,U.geometry,U.material,0,0,null)}else if(V&&V.isTexture){if(X===void 0)X=new KJ(new a7(2,2),new X9({name:"BackgroundMaterial",uniforms:W7(l9.background.uniforms),vertexShader:l9.background.vertexShader,fragmentShader:l9.background.fragmentShader,side:B8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(X);if(X.material.uniforms.t2D.value=V,X.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,X.material.toneMapped=e0.getTransfer(V.colorSpace)!==OJ,V.matrixAutoUpdate===!0)V.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(V.matrix),G!==V||E!==V.version||q!==J.toneMapping)X.material.needsUpdate=!0,G=V,E=V.version,q=J.toneMapping;X.layers.enableAll(),D.unshift(X,X.geometry,X.material,0,0,null)}}function O(D,L){D.getRGB(m$,$H(J)),$.buffers.color.setClear(m$.r,m$.g,m$.b,L,H)}function F(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return Y},setClearColor:function(D,L=1){Y.set(D),K=L,O(Y,K)},getClearAlpha:function(){return K},setClearAlpha:function(D){K=D,O(Y,K)},render:R,addToRenderList:k,dispose:F}}function A1(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},W=q(null),H=W,Y=!1;function K(S,h,u,v,c){let x=!1,l=E(S,v,u,h);if(H!==l)H=l,U(H.object);if(x=N(S,v,u,c),x)R(S,v,u,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(x||Y){if(Y=!1,V(S,h,u,v),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(S){return J.bindVertexArray(S)}function G(S){return J.deleteVertexArray(S)}function E(S,h,u,v){let c=v.wireframe===!0,x=Z[h.id];if(x===void 0)x={},Z[h.id]=x;let l=S.isInstancedMesh===!0?S.id:0,Q0=x[l];if(Q0===void 0)Q0={},x[l]=Q0;let $0=Q0[u.id];if($0===void 0)$0={},Q0[u.id]=$0;let U0=$0[c];if(U0===void 0)U0=q(X()),$0[c]=U0;return U0}function q(S){let h=[],u=[],v=[];for(let c=0;c<$;c++)h[c]=0,u[c]=0,v[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:u,attributeDivisors:v,object:S,attributes:{},index:null}}function N(S,h,u,v){let c=H.attributes,x=h.attributes,l=0,Q0=u.getAttributes();for(let $0 in Q0)if(Q0[$0].location>=0){let P0=c[$0],H0=x[$0];if(H0===void 0){if($0==="instanceMatrix"&&S.instanceMatrix)H0=S.instanceMatrix;if($0==="instanceColor"&&S.instanceColor)H0=S.instanceColor}if(P0===void 0)return!0;if(P0.attribute!==H0)return!0;if(H0&&P0.data!==H0.data)return!0;l++}if(H.attributesNum!==l)return!0;if(H.index!==v)return!0;return!1}function R(S,h,u,v){let c={},x=h.attributes,l=0,Q0=u.getAttributes();for(let $0 in Q0)if(Q0[$0].location>=0){let P0=x[$0];if(P0===void 0){if($0==="instanceMatrix"&&S.instanceMatrix)P0=S.instanceMatrix;if($0==="instanceColor"&&S.instanceColor)P0=S.instanceColor}let H0={};if(H0.attribute=P0,P0&&P0.data)H0.data=P0.data;c[$0]=H0,l++}H.attributes=c,H.attributesNum=l,H.index=v}function k(){let S=H.newAttributes;for(let h=0,u=S.length;h<u;h++)S[h]=0}function O(S){F(S,0)}function F(S,h){let{newAttributes:u,enabledAttributes:v,attributeDivisors:c}=H;if(u[S]=1,v[S]===0)J.enableVertexAttribArray(S),v[S]=1;if(c[S]!==h)J.vertexAttribDivisor(S,h),c[S]=h}function D(){let{newAttributes:S,enabledAttributes:h}=H;for(let u=0,v=h.length;u<v;u++)if(h[u]!==S[u])J.disableVertexAttribArray(u),h[u]=0}function L(S,h,u,v,c,x,l){if(l===!0)J.vertexAttribIPointer(S,h,u,c,x);else J.vertexAttribPointer(S,h,u,v,c,x)}function V(S,h,u,v){k();let c=v.attributes,x=u.getAttributes(),l=h.defaultAttributeValues;for(let Q0 in x){let $0=x[Q0];if($0.location>=0){let U0=c[Q0];if(U0===void 0){if(Q0==="instanceMatrix"&&S.instanceMatrix)U0=S.instanceMatrix;if(Q0==="instanceColor"&&S.instanceColor)U0=S.instanceColor}if(U0!==void 0){let{normalized:P0,itemSize:H0}=U0,XJ=Q.get(U0);if(XJ===void 0)continue;let{buffer:YJ,type:i,bytesPerElement:G0}=XJ,B0=i===J.INT||i===J.UNSIGNED_INT||U0.gpuType===rZ;if(U0.isInterleavedBufferAttribute){let N0=U0.data,f0=N0.stride,$J=U0.offset;if(N0.isInstancedInterleavedBuffer){for(let c0=0;c0<$0.locationSize;c0++)F($0.location+c0,N0.meshPerAttribute);if(S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=N0.meshPerAttribute*N0.count}else for(let c0=0;c0<$0.locationSize;c0++)O($0.location+c0);J.bindBuffer(J.ARRAY_BUFFER,YJ);for(let c0=0;c0<$0.locationSize;c0++)L($0.location+c0,H0/$0.locationSize,i,P0,f0*G0,($J+H0/$0.locationSize*c0)*G0,B0)}else{if(U0.isInstancedBufferAttribute){for(let N0=0;N0<$0.locationSize;N0++)F($0.location+N0,U0.meshPerAttribute);if(S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0)v._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let N0=0;N0<$0.locationSize;N0++)O($0.location+N0);J.bindBuffer(J.ARRAY_BUFFER,YJ);for(let N0=0;N0<$0.locationSize;N0++)L($0.location+N0,H0/$0.locationSize,i,P0,H0*G0,H0/$0.locationSize*N0*G0,B0)}}else if(l!==void 0){let P0=l[Q0];if(P0!==void 0)switch(P0.length){case 2:J.vertexAttrib2fv($0.location,P0);break;case 3:J.vertexAttrib3fv($0.location,P0);break;case 4:J.vertexAttrib4fv($0.location,P0);break;default:J.vertexAttrib1fv($0.location,P0)}}}}D()}function A(){_();for(let S in Z){let h=Z[S];for(let u in h){let v=h[u];for(let c in v){let x=v[c];for(let l in x)G(x[l].object),delete x[l];delete v[c]}}delete Z[S]}}function w(S){if(Z[S.id]===void 0)return;let h=Z[S.id];for(let u in h){let v=h[u];for(let c in v){let x=v[c];for(let l in x)G(x[l].object),delete x[l];delete v[c]}}delete Z[S.id]}function I(S){for(let h in Z){let u=Z[h];for(let v in u){let c=u[v];if(c[S.id]===void 0)continue;let x=c[S.id];for(let l in x)G(x[l].object),delete x[l];delete c[S.id]}}}function M(S){for(let h in Z){let u=Z[h],v=S.isInstancedMesh===!0?S.id:0,c=u[v];if(c===void 0)continue;for(let x in c){let l=c[x];for(let Q0 in l)G(l[Q0].object),delete l[Q0];delete c[x]}if(delete u[v],Object.keys(u).length===0)delete Z[h]}}function _(){if(b(),Y=!0,H===W)return;H=W,U(H.object)}function b(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:K,reset:_,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:k,enableAttribute:O,disableUnusedAttributes:D}}function T1(J,Q,$){let Z;function W(U){Z=U}function H(U,G){J.drawArrays(Z,U,G),$.update(G,Z,1)}function Y(U,G,E){if(E===0)return;J.drawArraysInstanced(Z,U,G,E),$.update(G,Z,E)}function K(U,G,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,G,0,E);let N=0;for(let R=0;R<E;R++)N+=G[R];$.update(N,Z,1)}function X(U,G,E,q){if(E===0)return;let N=Q.get("WEBGL_multi_draw");if(N===null)for(let R=0;R<U.length;R++)Y(U[R],G[R],q[R]);else{N.multiDrawArraysInstancedWEBGL(Z,U,0,G,0,q,0,E);let R=0;for(let k=0;k<E;k++)R+=G[k]*q[k];$.update(R,Z,1)}}this.setMode=W,this.render=H,this.renderInstances=Y,this.renderMultiDraw=K,this.renderMultiDrawInstances=X}function S1(J,Q,$,Z){let W;function H(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let I=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function Y(I){if(I!==x9&&Z.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function K(I){let M=I===$8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(I!==w9&&Z.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Q8&&!M)return!1;return!0}function X(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)E0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=$.logarithmicDepthBuffer===!0,q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),D=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),L=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=J.getParameter(J.MAX_SAMPLES),w=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:K,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:q,maxTextures:N,maxVertexTextures:R,maxTextureSize:k,maxCubemapSize:O,maxAttributes:F,maxVertexUniforms:D,maxVaryings:L,maxFragmentUniforms:V,maxSamples:A,samples:w}}function j1(J){let Q=this,$=null,Z=0,W=!1,H=!1,Y=new D9,K=new n0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,q){let N=E.length!==0||q||Z!==0||W;return W=q,Z=E.length,N},this.beginShadows=function(){H=!0,G(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(E,q){$=G(E,q,0)},this.setState=function(E,q,N){let{clippingPlanes:R,clipIntersection:k,clipShadows:O}=E,F=J.get(E);if(!W||R===null||R.length===0||H&&!O)if(H)G(null);else U();else{let D=H?0:Z,L=D*4,V=F.clippingState||null;X.value=V,V=G(R,q,L,N);for(let A=0;A!==L;++A)V[A]=$[A];F.clippingState=V,this.numIntersection=k?this.numPlanes:0,this.numPlanes+=D}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function G(E,q,N,R){let k=E!==null?E.length:0,O=null;if(k!==0){if(O=X.value,R!==!0||O===null){let F=N+k*4,D=q.matrixWorldInverse;if(K.getNormalMatrix(D),O===null||O.length<F)O=new Float32Array(F);for(let L=0,V=N;L!==k;++L,V+=4)Y.copy(E[L]).applyMatrix4(D,K),Y.normal.toArray(O,V),O[V+3]=Y.constant}X.value=O,X.needsUpdate=!0}return Q.numPlanes=k,Q.numIntersection=0,O}}var T8=4,CU=[0.125,0.215,0.35,0.446,0.526,0.582],X7=20,y1=256,i6=new A8,wU=new F0,AH=null,TH=0,SH=0,jH=!1,v1=new P;class fH{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,W={}){let{size:H=256,position:Y=v1}=W;AH=this._renderer.getRenderTarget(),TH=this._renderer.getActiveCubeFace(),SH=this._renderer.getActiveMipmapLevel(),jH=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(H);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,K,Y),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=PU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=_U(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._backgroundBox!==null)this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodMeshes.length;J++)this._lodMeshes[J].geometry.dispose()}_cleanup(J){this._renderer.setRenderTarget(AH,TH,SH),this._renderer.xr.enabled=jH,J.scissorTest=!1,r7(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===g7||J.mapping===a8)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);AH=this._renderer.getRenderTarget(),TH=this._renderer.getActiveCubeFace(),SH=this._renderer.getActiveMipmapLevel(),jH=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:fJ,minFilter:fJ,generateMipmaps:!1,type:$8,format:x9,colorSpace:sJ,depthBuffer:!1},Z=IU(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=IU(J,Q,$);let{_lodMax:W}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=f1(W)),this._blurMaterial=b1(W,J,Q),this._ggxMaterial=h1(W,J,Q)}return Z}_compileMaterial(J){let Q=new KJ(new d0,J);this._renderer.compile(Q,i6)}_sceneToCubeUV(J,Q,$,Z,W){let K=new _J(90,1,Q,$),X=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],G=this._renderer,E=G.autoClear,q=G.toneMapping;if(G.getClearColor(wU),G.toneMapping=z9,G.autoClear=!1,G.state.buffers.depth.getReversed())G.setRenderTarget(Z),G.clearDepth(),G.setRenderTarget(null);if(this._backgroundBox===null)this._backgroundBox=new KJ(new W8,new iJ({name:"PMREM.Background",side:uJ,depthWrite:!1,depthTest:!1}));let R=this._backgroundBox,k=R.material,O=!1,F=J.background;if(F){if(F.isColor)k.color.copy(F),J.background=null,O=!0}else k.color.copy(wU),O=!0;for(let D=0;D<6;D++){let L=D%3;if(L===0)K.up.set(0,X[D],0),K.position.set(W.x,W.y,W.z),K.lookAt(W.x+U[D],W.y,W.z);else if(L===1)K.up.set(0,0,X[D]),K.position.set(W.x,W.y,W.z),K.lookAt(W.x,W.y+U[D],W.z);else K.up.set(0,X[D],0),K.position.set(W.x,W.y,W.z),K.lookAt(W.x,W.y,W.z+U[D]);let V=this._cubeSize;if(r7(Z,L*V,D>2?V:0,V,V),G.setRenderTarget(Z),O)G.render(R,K);G.render(J,K)}G.toneMapping=q,G.autoClear=E,J.background=F}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===g7||J.mapping===a8;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=PU();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=_U();let W=Z?this._cubemapMaterial:this._equirectMaterial,H=this._lodMeshes[0];H.material=W;let Y=W.uniforms;Y.envMap.value=J;let K=this._cubeSize;r7(Q,0,0,3*K,2*K),$.setRenderTarget(Q),$.render(H,i6)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodMeshes.length;for(let W=1;W<Z;W++)this._applyGGXFilter(J,W-1,W);Q.autoClear=$}_applyGGXFilter(J,Q,$){let Z=this._renderer,W=this._pingPongRenderTarget,H=this._ggxMaterial,Y=this._lodMeshes[$];Y.material=H;let K=H.uniforms,X=$/(this._lodMeshes.length-1),U=Q/(this._lodMeshes.length-1),G=Math.sqrt(X*X-U*U),E=0+X*1.25,q=G*E,{_lodMax:N}=this,R=this._sizeLods[$],k=3*R*($>N-T8?$-N+T8:0),O=4*(this._cubeSize-R);K.envMap.value=J.texture,K.roughness.value=q,K.mipInt.value=N-Q,r7(W,k,O,3*R,2*R),Z.setRenderTarget(W),Z.render(Y,i6),K.envMap.value=W.texture,K.roughness.value=0,K.mipInt.value=N-$,r7(J,k,O,3*R,2*R),Z.setRenderTarget(J),Z.render(Y,i6)}_blur(J,Q,$,Z,W){let H=this._pingPongRenderTarget;this._halfBlur(J,H,Q,$,Z,"latitudinal",W),this._halfBlur(H,J,$,$,Z,"longitudinal",W)}_halfBlur(J,Q,$,Z,W,H,Y){let K=this._renderer,X=this._blurMaterial;if(H!=="latitudinal"&&H!=="longitudinal")j0("blur direction must be either latitudinal or longitudinal!");let U=3,G=this._lodMeshes[Z];G.material=X;let E=X.uniforms,q=this._sizeLods[$]-1,N=isFinite(W)?Math.PI/(2*q):2*Math.PI/(2*X7-1),R=W/N,k=isFinite(W)?1+Math.floor(U*R):X7;if(k>X7)E0(`sigmaRadians, ${W}, is too large and will clip, as it requested ${k} samples when the maximum is set to ${X7}`);let O=[],F=0;for(let w=0;w<X7;++w){let I=w/R,M=Math.exp(-I*I/2);if(O.push(M),w===0)F+=M;else if(w<k)F+=2*M}for(let w=0;w<O.length;w++)O[w]=O[w]/F;if(E.envMap.value=J.texture,E.samples.value=k,E.weights.value=O,E.latitudinal.value=H==="latitudinal",Y)E.poleAxis.value=Y;let{_lodMax:D}=this;E.dTheta.value=N,E.mipInt.value=D-$;let L=this._sizeLods[Z],V=3*L*(Z>D-T8?Z-D+T8:0),A=4*(this._cubeSize-L);r7(Q,V,A,3*L,2*L),K.setRenderTarget(Q),K.render(G,i6)}}function f1(J){let Q=[],$=[],Z=[],W=J,H=J-T8+1+CU.length;for(let Y=0;Y<H;Y++){let K=Math.pow(2,W);Q.push(K);let X=1/K;if(Y>J-T8)X=CU[Y-J+T8-1];else if(Y===0)X=0;$.push(X);let U=1/(K-2),G=-U,E=1+U,q=[G,G,E,G,E,E,G,G,E,E,G,E],N=6,R=6,k=3,O=2,F=1,D=new Float32Array(k*R*N),L=new Float32Array(O*R*N),V=new Float32Array(F*R*N);for(let w=0;w<N;w++){let I=w%3*2/3-1,M=w>2?0:-1,_=[I,M,0,I+0.6666666666666666,M,0,I+0.6666666666666666,M+1,0,I,M,0,I+0.6666666666666666,M+1,0,I,M+1,0];D.set(_,k*R*w),L.set(q,O*R*w);let b=[w,w,w,w,w,w];V.set(b,F*R*w)}let A=new d0;if(A.setAttribute("position",new WJ(D,k)),A.setAttribute("uv",new WJ(L,O)),A.setAttribute("faceIndex",new WJ(V,F)),Z.push(new KJ(A,null)),W>T8)W--}return{lodMeshes:Z,sizeLods:Q,sigmas:$}}function IU(J,Q,$){let Z=new tJ(J,Q,$);return Z.texture.mapping=w6,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function r7(J,Q,$,Z,W){J.viewport.set(Q,$,Z,W),J.scissor.set(Q,$,Z,W)}function h1(J,Q,$){return new X9({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:y1,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:n$(),fragmentShader:`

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
		`,blending:h9,depthTest:!1,depthWrite:!1})}function b1(J,Q,$){let Z=new Float32Array(X7),W=new P(0,1,0);return new X9({name:"SphericalGaussianBlur",defines:{n:X7,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:n$(),fragmentShader:`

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
		`,blending:h9,depthTest:!1,depthWrite:!1})}function _U(){return new X9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:n$(),fragmentShader:`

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
		`,blending:h9,depthTest:!1,depthWrite:!1})}function PU(){return new X9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:n$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:h9,depthTest:!1,depthWrite:!1})}function n$(){return`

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
	`}class xH extends tJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new o7(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new W8(5,5,5),W=new X9({name:"CubemapFromEquirect",uniforms:W7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:uJ,blending:h9});W.uniforms.tEquirect.value=Q;let H=new KJ(Z,W),Y=Q.minFilter;if(Q.minFilter===b9)Q.minFilter=fJ;return new DH(1,10,this).update(J,H),Q.minFilter=Y,H.geometry.dispose(),H.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let W=J.getRenderTarget();for(let H=0;H<6;H++)J.setRenderTarget(this,H),J.clear(Q,$,Z);J.setRenderTarget(W)}}function x1(J){let Q=new WeakMap,$=new WeakMap,Z=null;function W(q,N=!1){if(q===null||q===void 0)return null;if(N)return Y(q);return H(q)}function H(q){if(q&&q.isTexture){let N=q.mapping;if(N===iQ||N===oQ)if(Q.has(q)){let R=Q.get(q).texture;return K(R,q.mapping)}else{let R=q.image;if(R&&R.height>0){let k=new xH(R.height);return k.fromEquirectangularTexture(J,q),Q.set(q,k),q.addEventListener("dispose",U),K(k.texture,q.mapping)}else return null}}return q}function Y(q){if(q&&q.isTexture){let N=q.mapping,R=N===iQ||N===oQ,k=N===g7||N===a8;if(R||k){let O=$.get(q),F=O!==void 0?O.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==F){if(Z===null)Z=new fH(J);return O=R?Z.fromEquirectangular(q,O):Z.fromCubemap(q,O),O.texture.pmremVersion=q.pmremVersion,$.set(q,O),O.texture}else if(O!==void 0)return O.texture;else{let D=q.image;if(R&&D&&D.height>0||k&&D&&X(D)){if(Z===null)Z=new fH(J);return O=R?Z.fromEquirectangular(q):Z.fromCubemap(q),O.texture.pmremVersion=q.pmremVersion,$.set(q,O),q.addEventListener("dispose",G),O.texture}else return null}}}return q}function K(q,N){if(N===iQ)q.mapping=g7;else if(N===oQ)q.mapping=a8;return q}function X(q){let N=0,R=6;for(let k=0;k<R;k++)if(q[k]!==void 0)N++;return N===R}function U(q){let N=q.target;N.removeEventListener("dispose",U);let R=Q.get(N);if(R!==void 0)Q.delete(N),R.dispose()}function G(q){let N=q.target;N.removeEventListener("dispose",G);let R=$.get(N);if(R!==void 0)$.delete(N),R.dispose()}function E(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:E}}function g1(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let W=J.getExtension(Z);return Q[Z]=W,W}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let W=$(Z);if(W===null)L6("WebGLRenderer: "+Z+" extension not supported.");return W}}}function p1(J,Q,$,Z){let W={},H=new WeakMap;function Y(E){let q=E.target;if(q.index!==null)Q.remove(q.index);for(let R in q.attributes)Q.remove(q.attributes[R]);q.removeEventListener("dispose",Y),delete W[q.id];let N=H.get(q);if(N)Q.remove(N),H.delete(q);if(Z.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;$.memory.geometries--}function K(E,q){if(W[q.id]===!0)return q;return q.addEventListener("dispose",Y),W[q.id]=!0,$.memory.geometries++,q}function X(E){let q=E.attributes;for(let N in q)Q.update(q[N],J.ARRAY_BUFFER)}function U(E){let q=[],N=E.index,R=E.attributes.position,k=0;if(R===void 0)return;if(N!==null){let D=N.array;k=N.version;for(let L=0,V=D.length;L<V;L+=3){let A=D[L+0],w=D[L+1],I=D[L+2];q.push(A,w,w,I,I,A)}}else{let D=R.array;k=R.version;for(let L=0,V=D.length/3-1;L<V;L+=3){let A=L+0,w=L+1,I=L+2;q.push(A,w,w,I,I,A)}}let O=new(R.count>=65535?U$:X$)(q,1);O.version=k;let F=H.get(E);if(F)Q.remove(F);H.set(E,O)}function G(E){let q=H.get(E);if(q){let N=E.index;if(N!==null){if(q.version<N.version)U(E)}}else U(E);return H.get(E)}return{get:K,update:X,getWireframeAttribute:G}}function l1(J,Q,$){let Z;function W(q){Z=q}let H,Y;function K(q){H=q.type,Y=q.bytesPerElement}function X(q,N){J.drawElements(Z,N,H,q*Y),$.update(N,Z,1)}function U(q,N,R){if(R===0)return;J.drawElementsInstanced(Z,N,H,q*Y,R),$.update(N,Z,R)}function G(q,N,R){if(R===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,N,0,H,q,0,R);let O=0;for(let F=0;F<R;F++)O+=N[F];$.update(O,Z,1)}function E(q,N,R,k){if(R===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let F=0;F<q.length;F++)U(q[F]/Y,N[F],k[F]);else{O.multiDrawElementsInstancedWEBGL(Z,N,0,H,q,0,k,0,R);let F=0;for(let D=0;D<R;D++)F+=N[D]*k[D];$.update(F,Z,1)}}this.setMode=W,this.setIndex=K,this.render=X,this.renderInstances=U,this.renderMultiDraw=G,this.renderMultiDrawInstances=E}function d1(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(H,Y,K){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=K*(H/3);break;case J.LINES:$.lines+=K*(H/2);break;case J.LINE_STRIP:$.lines+=K*(H-1);break;case J.LINE_LOOP:$.lines+=K*H;break;case J.POINTS:$.points+=K*H;break;default:j0("WebGLInfo: Unknown draw mode:",Y);break}}function W(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:W,update:Z}}function u1(J,Q,$){let Z=new WeakMap,W=new FJ;function H(Y,K,X){let U=Y.morphTargetInfluences,G=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,E=G!==void 0?G.length:0,q=Z.get(K);if(q===void 0||q.count!==E){let _=function(){I.dispose(),Z.delete(K),K.removeEventListener("dispose",_)};if(q!==void 0)q.texture.dispose();let N=K.morphAttributes.position!==void 0,R=K.morphAttributes.normal!==void 0,k=K.morphAttributes.color!==void 0,O=K.morphAttributes.position||[],F=K.morphAttributes.normal||[],D=K.morphAttributes.color||[],L=0;if(N===!0)L=1;if(R===!0)L=2;if(k===!0)L=3;let V=K.attributes.position.count*L,A=1;if(V>Q.maxTextureSize)A=Math.ceil(V/Q.maxTextureSize),V=Q.maxTextureSize;let w=new Float32Array(V*A*4*E),I=new A6(w,V,A,E);I.type=Q8,I.needsUpdate=!0;let M=L*4;for(let b=0;b<E;b++){let S=O[b],h=F[b],u=D[b],v=V*A*4*b;for(let c=0;c<S.count;c++){let x=c*M;if(N===!0)W.fromBufferAttribute(S,c),w[v+x+0]=W.x,w[v+x+1]=W.y,w[v+x+2]=W.z,w[v+x+3]=0;if(R===!0)W.fromBufferAttribute(h,c),w[v+x+4]=W.x,w[v+x+5]=W.y,w[v+x+6]=W.z,w[v+x+7]=0;if(k===!0)W.fromBufferAttribute(u,c),w[v+x+8]=W.x,w[v+x+9]=W.y,w[v+x+10]=W.z,w[v+x+11]=u.itemSize===4?W.w:1}}q={count:E,texture:I,size:new s(V,A)},Z.set(K,q),K.addEventListener("dispose",_)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let N=0;for(let k=0;k<U.length;k++)N+=U[k];let R=K.morphTargetsRelative?1:1-N;X.getUniforms().setValue(J,"morphTargetBaseInfluence",R),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:H}}function m1(J,Q,$,Z,W){let H=new WeakMap;function Y(U){let G=W.render.frame,E=U.geometry,q=Q.get(U,E);if(H.get(q)!==G)Q.update(q),H.set(q,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(H.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);H.set(U,G)}}if(U.isSkinnedMesh){let N=U.skeleton;if(H.get(N)!==G)N.update(),H.set(N,G)}return q}function K(){H=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),Z.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:Y,dispose:K}}var c1={[mZ]:"LINEAR_TONE_MAPPING",[cZ]:"REINHARD_TONE_MAPPING",[nZ]:"CINEON_TONE_MAPPING",[sZ]:"ACES_FILMIC_TONE_MAPPING",[oZ]:"AGX_TONE_MAPPING",[aZ]:"NEUTRAL_TONE_MAPPING",[iZ]:"CUSTOM_TONE_MAPPING"};function n1(J,Q,$,Z,W){let H=new tJ(Q,$,{type:J,depthBuffer:Z,stencilBuffer:W}),Y=new tJ(Q,$,{type:$8,depthBuffer:!1,stencilBuffer:!1}),K=new d0;K.setAttribute("position",new V0([-1,3,0,-1,-1,0,3,-1,0],3)),K.setAttribute("uv",new V0([0,2,0,0,2,0],2));let X=new T$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),U=new KJ(K,X),G=new A8(-1,1,1,-1,0,1),E=null,q=null,N=!1,R,k=null,O=[],F=!1;this.setSize=function(D,L){H.setSize(D,L),Y.setSize(D,L);for(let V=0;V<O.length;V++){let A=O[V];if(A.setSize)A.setSize(D,L)}},this.setEffects=function(D){O=D,F=O.length>0&&O[0].isRenderPass===!0;let{width:L,height:V}=H;for(let A=0;A<O.length;A++){let w=O[A];if(w.setSize)w.setSize(L,V)}},this.begin=function(D,L){if(N)return!1;if(D.toneMapping===z9&&O.length===0)return!1;if(k=L,L!==null){let{width:V,height:A}=L;if(H.width!==V||H.height!==A)this.setSize(V,A)}if(F===!1)D.setRenderTarget(H);return R=D.toneMapping,D.toneMapping=z9,!0},this.hasRenderPass=function(){return F},this.end=function(D,L){D.toneMapping=R,N=!0;let V=H,A=Y;for(let w=0;w<O.length;w++){let I=O[w];if(I.enabled===!1)continue;if(I.render(D,A,V,L),I.needsSwap!==!1){let M=V;V=A,A=M}}if(E!==D.outputColorSpace||q!==D.toneMapping){if(E=D.outputColorSpace,q=D.toneMapping,X.defines={},e0.getTransfer(E)===OJ)X.defines.SRGB_TRANSFER="";let w=c1[q];if(w)X.defines[w]="";X.needsUpdate=!0}X.uniforms.tDiffuse.value=V.texture,D.setRenderTarget(k),D.render(U,G),k=null,N=!1},this.isCompositing=function(){return N},this.dispose=function(){H.dispose(),Y.dispose(),K.dispose(),X.dispose()}}var sU=new kJ,hH=new Z7(1,1),iU=new A6,oU=new T6,aU=new o7,AU=[],TU=[],SU=new Float32Array(16),jU=new Float32Array(9),yU=new Float32Array(4);function t7(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let W=Q*$,H=AU[W];if(H===void 0)H=new Float32Array(W),AU[W]=H;if(Q!==0){Z.toArray(H,0);for(let Y=1,K=0;Y!==Q;++Y)K+=$,J[Y].toArray(H,K)}return H}function TJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function SJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function s$(J,Q){let $=TU[Q];if($===void 0)$=new Int32Array(Q),TU[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function s1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function i1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(TJ($,Q))return;J.uniform2fv(this.addr,Q),SJ($,Q)}}function o1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(TJ($,Q))return;J.uniform3fv(this.addr,Q),SJ($,Q)}}function a1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(TJ($,Q))return;J.uniform4fv(this.addr,Q),SJ($,Q)}}function r1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(TJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),SJ($,Q)}else{if(TJ($,Z))return;yU.set(Z),J.uniformMatrix2fv(this.addr,!1,yU),SJ($,Z)}}function t1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(TJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),SJ($,Q)}else{if(TJ($,Z))return;jU.set(Z),J.uniformMatrix3fv(this.addr,!1,jU),SJ($,Z)}}function e1(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(TJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),SJ($,Q)}else{if(TJ($,Z))return;SU.set(Z),J.uniformMatrix4fv(this.addr,!1,SU),SJ($,Z)}}function JO(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function QO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(TJ($,Q))return;J.uniform2iv(this.addr,Q),SJ($,Q)}}function $O(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(TJ($,Q))return;J.uniform3iv(this.addr,Q),SJ($,Q)}}function ZO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(TJ($,Q))return;J.uniform4iv(this.addr,Q),SJ($,Q)}}function WO(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function HO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(TJ($,Q))return;J.uniform2uiv(this.addr,Q),SJ($,Q)}}function YO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(TJ($,Q))return;J.uniform3uiv(this.addr,Q),SJ($,Q)}}function KO(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(TJ($,Q))return;J.uniform4uiv(this.addr,Q),SJ($,Q)}}function XO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let H;if(this.type===J.SAMPLER_2D_SHADOW)hH.compareFunction=$.isReversedDepthBuffer()?W$:Z$,H=hH;else H=sU;$.setTexture2D(Q||H,W)}function UO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture3D(Q||oU,W)}function GO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTextureCube(Q||aU,W)}function qO(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture2DArray(Q||iU,W)}function EO(J){switch(J){case 5126:return s1;case 35664:return i1;case 35665:return o1;case 35666:return a1;case 35674:return r1;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return JO;case 35667:case 35671:return QO;case 35668:case 35672:return $O;case 35669:case 35673:return ZO;case 5125:return WO;case 36294:return HO;case 36295:return YO;case 36296:return KO;case 35678:case 36198:case 36298:case 36306:case 35682:return XO;case 35679:case 36299:case 36307:return UO;case 35680:case 36300:case 36308:case 36293:return GO;case 36289:case 36303:case 36311:case 36292:return qO}}function NO(J,Q){J.uniform1fv(this.addr,Q)}function FO(J,Q){let $=t7(Q,this.size,2);J.uniform2fv(this.addr,$)}function OO(J,Q){let $=t7(Q,this.size,3);J.uniform3fv(this.addr,$)}function RO(J,Q){let $=t7(Q,this.size,4);J.uniform4fv(this.addr,$)}function kO(J,Q){let $=t7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function LO(J,Q){let $=t7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function DO(J,Q){let $=t7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function MO(J,Q){J.uniform1iv(this.addr,Q)}function VO(J,Q){J.uniform2iv(this.addr,Q)}function BO(J,Q){J.uniform3iv(this.addr,Q)}function zO(J,Q){J.uniform4iv(this.addr,Q)}function CO(J,Q){J.uniform1uiv(this.addr,Q)}function wO(J,Q){J.uniform2uiv(this.addr,Q)}function IO(J,Q){J.uniform3uiv(this.addr,Q)}function _O(J,Q){J.uniform4uiv(this.addr,Q)}function PO(J,Q,$){let Z=this.cache,W=Q.length,H=s$($,W);if(!TJ(Z,H))J.uniform1iv(this.addr,H),SJ(Z,H);let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=hH;else Y=sU;for(let K=0;K!==W;++K)$.setTexture2D(Q[K]||Y,H[K])}function AO(J,Q,$){let Z=this.cache,W=Q.length,H=s$($,W);if(!TJ(Z,H))J.uniform1iv(this.addr,H),SJ(Z,H);for(let Y=0;Y!==W;++Y)$.setTexture3D(Q[Y]||oU,H[Y])}function TO(J,Q,$){let Z=this.cache,W=Q.length,H=s$($,W);if(!TJ(Z,H))J.uniform1iv(this.addr,H),SJ(Z,H);for(let Y=0;Y!==W;++Y)$.setTextureCube(Q[Y]||aU,H[Y])}function SO(J,Q,$){let Z=this.cache,W=Q.length,H=s$($,W);if(!TJ(Z,H))J.uniform1iv(this.addr,H),SJ(Z,H);for(let Y=0;Y!==W;++Y)$.setTexture2DArray(Q[Y]||iU,H[Y])}function jO(J){switch(J){case 5126:return NO;case 35664:return FO;case 35665:return OO;case 35666:return RO;case 35674:return kO;case 35675:return LO;case 35676:return DO;case 5124:case 35670:return MO;case 35667:case 35671:return VO;case 35668:case 35672:return BO;case 35669:case 35673:return zO;case 5125:return CO;case 36294:return wO;case 36295:return IO;case 36296:return _O;case 35678:case 36198:case 36298:case 36306:case 35682:return PO;case 35679:case 36299:case 36307:return AO;case 35680:case 36300:case 36308:case 36293:return TO;case 36289:case 36303:case 36311:case 36292:return SO}}class rU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=EO(Q.type)}}class tU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=jO(Q.type)}}class eU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let W=0,H=Z.length;W!==H;++W){let Y=Z[W];Y.setValue(J,Q[Y.id],$)}}}var yH=/(\w+)(\])?(\[|\.)?/g;function vU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function yO(J,Q,$){let Z=J.name,W=Z.length;yH.lastIndex=0;while(!0){let H=yH.exec(Z),Y=yH.lastIndex,K=H[1],X=H[2]==="]",U=H[3];if(X)K=K|0;if(U===void 0||U==="["&&Y+2===W){vU($,U===void 0?new rU(K,J,Q):new tU(K,J,Q));break}else{let E=$.map[K];if(E===void 0)E=new eU(K),vU($,E);$=E}}}class r6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let H=0;H<$;++H){let Y=J.getActiveUniform(Q,H),K=J.getUniformLocation(Q,Y.name);yO(Y,K,this)}let Z=[],W=[];for(let H of this.seq)if(H.type===J.SAMPLER_2D_SHADOW||H.type===J.SAMPLER_CUBE_SHADOW||H.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(H);else W.push(H);if(Z.length>0)this.seq=Z.concat(W)}setValue(J,Q,$,Z){let W=this.map[Q];if(W!==void 0)W.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let W=0,H=Q.length;W!==H;++W){let Y=Q[W],K=$[Y.id];if(K.needsUpdate!==!1)Y.setValue(J,K.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,W=J.length;Z!==W;++Z){let H=J[Z];if(H.id in Q)$.push(H)}return $}}function fU(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var vO=37297,fO=0;function hO(J,Q){let $=J.split(`
`),Z=[],W=Math.max(Q-6,0),H=Math.min(Q+6,$.length);for(let Y=W;Y<H;Y++){let K=Y+1;Z.push(`${K===Q?">":" "} ${K}: ${$[Y]}`)}return Z.join(`
`)}var hU=new n0;function bO(J){e0._getMatrix(hU,e0.workingColorSpace,J);let Q=`mat3( ${hU.elements.map(($)=>$.toFixed(4))} )`;switch(e0.getTransfer(J)){case bW:return[Q,"LinearTransferOETF"];case OJ:return[Q,"sRGBTransferOETF"];default:return E0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function bU(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),H=(J.getShaderInfoLog(Q)||"").trim();if(Z&&H==="")return"";let Y=/ERROR: 0:(\d+)/.exec(H);if(Y){let K=parseInt(Y[1]);return $.toUpperCase()+`

`+H+`

`+hO(J.getShaderSource(Q),K)}else return H}function xO(J,Q){let $=bO(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}var gO={[mZ]:"Linear",[cZ]:"Reinhard",[nZ]:"Cineon",[sZ]:"ACESFilmic",[oZ]:"AgX",[aZ]:"Neutral",[iZ]:"Custom"};function pO(J,Q){let $=gO[Q];if($===void 0)return E0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var c$=new P;function lO(){e0.getLuminanceCoefficients(c$);let J=c$.x.toFixed(4),Q=c$.y.toFixed(4),$=c$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function dO(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(a6).join(`
`)}function uO(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function mO(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<Z;W++){let H=J.getActiveAttrib(Q,W),Y=H.name,K=1;if(H.type===J.FLOAT_MAT2)K=2;if(H.type===J.FLOAT_MAT3)K=3;if(H.type===J.FLOAT_MAT4)K=4;$[Y]={type:H.type,location:J.getAttribLocation(Q,Y),locationSize:K}}return $}function a6(J){return J!==""}function xU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function gU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var cO=/^[ \t]*#include +<([\w\d./]+)>/gm;function bH(J){return J.replace(cO,sO)}var nO=new Map;function sO(J,Q){let $=a0[Q];if($===void 0){let Z=nO.get(Q);if(Z!==void 0)$=a0[Z],E0('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw Error("Can not resolve #include <"+Q+">")}return bH($)}var iO=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pU(J){return J.replace(iO,oO)}function oO(J,Q,$,Z){let W="";for(let H=parseInt(Q);H<parseInt($);H++)W+=Z.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return W}function lU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var aO={[z6]:"SHADOWMAP_TYPE_PCF",[b7]:"SHADOWMAP_TYPE_VSM"};function rO(J){return aO[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tO={[g7]:"ENVMAP_TYPE_CUBE",[a8]:"ENVMAP_TYPE_CUBE",[w6]:"ENVMAP_TYPE_CUBE_UV"};function eO(J){if(J.envMap===!1)return"ENVMAP_TYPE_CUBE";return tO[J.envMapMode]||"ENVMAP_TYPE_CUBE"}var JR={[a8]:"ENVMAP_MODE_REFRACTION"};function QR(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return JR[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $R={[lK]:"ENVMAP_BLENDING_MULTIPLY",[dK]:"ENVMAP_BLENDING_MIX",[uK]:"ENVMAP_BLENDING_ADD"};function ZR(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return $R[J.combine]||"ENVMAP_BLENDING_NONE"}function WR(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function HR(J,Q,$,Z){let W=J.getContext(),H=$.defines,Y=$.vertexShader,K=$.fragmentShader,X=rO($),U=eO($),G=QR($),E=ZR($),q=WR($),N=dO($),R=uO(H),k=W.createProgram(),O,F,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(a6).join(`
`),O.length>0)O+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(a6).join(`
`),F.length>0)F+=`
`}else O=[lU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(a6).join(`
`),F=[lU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",q?"#define CUBEUV_TEXEL_WIDTH "+q.texelWidth:"",q?"#define CUBEUV_TEXEL_HEIGHT "+q.texelHeight:"",q?"#define CUBEUV_MAX_MIP "+q.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==z9?"#define TONE_MAPPING":"",$.toneMapping!==z9?a0.tonemapping_pars_fragment:"",$.toneMapping!==z9?pO("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",a0.colorspace_pars_fragment,xO("linearToOutputTexel",$.outputColorSpace),lO(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(a6).join(`
`);if(Y=bH(Y),Y=xU(Y,$),Y=gU(Y,$),K=bH(K),K=xU(K,$),K=gU(K,$),Y=pU(Y),K=pU(K),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,O=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,F=["#define varying in",$.glslVersion===xW?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===xW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let L=D+O+Y,V=D+F+K,A=fU(W,W.VERTEX_SHADER,L),w=fU(W,W.FRAGMENT_SHADER,V);if(W.attachShader(k,A),W.attachShader(k,w),$.index0AttributeName!==void 0)W.bindAttribLocation(k,0,$.index0AttributeName);else if($.morphTargets===!0)W.bindAttribLocation(k,0,"position");W.linkProgram(k);function I(S){if(J.debug.checkShaderErrors){let h=W.getProgramInfoLog(k)||"",u=W.getShaderInfoLog(A)||"",v=W.getShaderInfoLog(w)||"",c=h.trim(),x=u.trim(),l=v.trim(),Q0=!0,$0=!0;if(W.getProgramParameter(k,W.LINK_STATUS)===!1)if(Q0=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,k,A,w);else{let U0=bU(W,A,"vertex"),P0=bU(W,w,"fragment");j0("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(k,W.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+c+`
`+U0+`
`+P0)}else if(c!=="")E0("WebGLProgram: Program Info Log:",c);else if(x===""||l==="")$0=!1;if($0)S.diagnostics={runnable:Q0,programLog:c,vertexShader:{log:x,prefix:O},fragmentShader:{log:l,prefix:F}}}W.deleteShader(A),W.deleteShader(w),M=new r6(W,k),_=mO(W,k)}let M;this.getUniforms=function(){if(M===void 0)I(this);return M};let _;this.getAttributes=function(){if(_===void 0)I(this);return _};let b=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=W.getProgramParameter(k,vO);return b},this.destroy=function(){Z.releaseStatesOfProgram(this),W.deleteProgram(k),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=fO++,this.cacheKey=Q,this.usedTimes=1,this.program=k,this.vertexShader=A,this.fragmentShader=w,this}var YR=0;class JG{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),W=this._getShaderStage($),H=this._getShaderCacheForMaterial(J);if(H.has(Z)===!1)H.add(Z),Z.usedTimes++;if(H.has(W)===!1)H.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new QG(J),Q.set(J,$);return $}}class QG{constructor(J){this.id=YR++,this.code=J,this.usedTimes=0}}function KR(J,Q,$,Z,W,H){let Y=new S6,K=new JG,X=new Set,U=[],G=new Map,E=Z.logarithmicDepthBuffer,q=Z.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(M){if(X.add(M),M===0)return"uv";return`uv${M}`}function k(M,_,b,S,h){let u=S.fog,v=h.geometry,c=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?S.environment:null,x=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,l=Q.get(M.envMap||c,x),Q0=!!l&&l.mapping===w6?l.image.height:null,$0=N[M.type];if(M.precision!==null){if(q=Z.getMaxPrecision(M.precision),q!==M.precision)E0("WebGLProgram.getParameters:",M.precision,"not supported, using",q,"instead.")}let U0=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,P0=U0!==void 0?U0.length:0,H0=0;if(v.morphAttributes.position!==void 0)H0=1;if(v.morphAttributes.normal!==void 0)H0=2;if(v.morphAttributes.color!==void 0)H0=3;let XJ,YJ,i,G0;if($0){let UJ=l9[$0];XJ=UJ.vertexShader,YJ=UJ.fragmentShader}else XJ=M.vertexShader,YJ=M.fragmentShader,K.update(M),i=K.getVertexShaderID(M),G0=K.getFragmentShaderID(M);let B0=J.getRenderTarget(),N0=J.state.buffers.depth.getReversed(),f0=h.isInstancedMesh===!0,$J=h.isBatchedMesh===!0,c0=!!M.map,s0=!!M.matcap,r=!!l,Z0=!!M.aoMap,e=!!M.lightMap,k0=!!M.bumpMap,T=!!M.normalMap,x0=!!M.displacementMap,q0=!!M.emissiveMap,g0=!!M.metalnessMap,Y0=!!M.roughnessMap,u0=M.anisotropy>0,C=M.clearcoat>0,B=M.dispersion>0,f=M.iridescence>0,n=M.sheen>0,t=M.transmission>0,m=u0&&!!M.anisotropyMap,z0=C&&!!M.clearcoatMap,O0=C&&!!M.clearcoatNormalMap,S0=C&&!!M.clearcoatRoughnessMap,b0=f&&!!M.iridescenceMap,J0=f&&!!M.iridescenceThicknessMap,W0=n&&!!M.sheenColorMap,I0=n&&!!M.sheenRoughnessMap,p0=!!M.specularMap,M0=!!M.specularColorMap,r0=!!M.specularIntensityMap,j=t&&!!M.transmissionMap,K0=t&&!!M.thicknessMap,X0=!!M.gradientMap,w0=!!M.alphaMap,o=M.alphaTest>0,a=!!M.alphaHash,_0=!!M.extensions,m0=z9;if(M.toneMapped){if(B0===null||B0.isXRRenderTarget===!0)m0=J.toneMapping}let RJ={shaderID:$0,shaderType:M.type,shaderName:M.name,vertexShader:XJ,fragmentShader:YJ,defines:M.defines,customVertexShaderID:i,customFragmentShaderID:G0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:q,batching:$J,batchingColor:$J&&h._colorsTexture!==null,instancing:f0,instancingColor:f0&&h.instanceColor!==null,instancingMorph:f0&&h.morphTexture!==null,outputColorSpace:B0===null?J.outputColorSpace:B0.isXRRenderTarget===!0?B0.texture.colorSpace:sJ,alphaToCoverage:!!M.alphaToCoverage,map:c0,matcap:s0,envMap:r,envMapMode:r&&l.mapping,envMapCubeUVHeight:Q0,aoMap:Z0,lightMap:e,bumpMap:k0,normalMap:T,displacementMap:x0,emissiveMap:q0,normalMapObjectSpace:T&&M.normalMapType===tK,normalMapTangentSpace:T&&M.normalMapType===rK,metalnessMap:g0,roughnessMap:Y0,anisotropy:u0,anisotropyMap:m,clearcoat:C,clearcoatMap:z0,clearcoatNormalMap:O0,clearcoatRoughnessMap:S0,dispersion:B,iridescence:f,iridescenceMap:b0,iridescenceThicknessMap:J0,sheen:n,sheenColorMap:W0,sheenRoughnessMap:I0,specularMap:p0,specularColorMap:M0,specularIntensityMap:r0,transmission:t,transmissionMap:j,thicknessMap:K0,gradientMap:X0,opaque:M.transparent===!1&&M.blending===C6&&M.alphaToCoverage===!1,alphaMap:w0,alphaTest:o,alphaHash:a,combine:M.combine,mapUv:c0&&R(M.map.channel),aoMapUv:Z0&&R(M.aoMap.channel),lightMapUv:e&&R(M.lightMap.channel),bumpMapUv:k0&&R(M.bumpMap.channel),normalMapUv:T&&R(M.normalMap.channel),displacementMapUv:x0&&R(M.displacementMap.channel),emissiveMapUv:q0&&R(M.emissiveMap.channel),metalnessMapUv:g0&&R(M.metalnessMap.channel),roughnessMapUv:Y0&&R(M.roughnessMap.channel),anisotropyMapUv:m&&R(M.anisotropyMap.channel),clearcoatMapUv:z0&&R(M.clearcoatMap.channel),clearcoatNormalMapUv:O0&&R(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:S0&&R(M.clearcoatRoughnessMap.channel),iridescenceMapUv:b0&&R(M.iridescenceMap.channel),iridescenceThicknessMapUv:J0&&R(M.iridescenceThicknessMap.channel),sheenColorMapUv:W0&&R(M.sheenColorMap.channel),sheenRoughnessMapUv:I0&&R(M.sheenRoughnessMap.channel),specularMapUv:p0&&R(M.specularMap.channel),specularColorMapUv:M0&&R(M.specularColorMap.channel),specularIntensityMapUv:r0&&R(M.specularIntensityMap.channel),transmissionMapUv:j&&R(M.transmissionMap.channel),thicknessMapUv:K0&&R(M.thicknessMap.channel),alphaMapUv:w0&&R(M.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(T||u0),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(c0||w0),fog:!!u,useFog:M.fog===!0,fogExp2:!!u&&u.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||v.attributes.normal===void 0&&T===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:N0,skinning:h.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:P0,morphTextureStride:H0,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:H.numPlanes,numClipIntersection:H.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&b.length>0,shadowMapType:J.shadowMap.type,toneMapping:m0,decodeVideoTexture:c0&&M.map.isVideoTexture===!0&&e0.getTransfer(M.map.colorSpace)===OJ,decodeVideoTextureEmissive:q0&&M.emissiveMap.isVideoTexture===!0&&e0.getTransfer(M.emissiveMap.colorSpace)===OJ,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===E9,flipSided:M.side===uJ,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:_0&&M.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_0&&M.extensions.multiDraw===!0||$J)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return RJ.vertexUv1s=X.has(1),RJ.vertexUv2s=X.has(2),RJ.vertexUv3s=X.has(3),X.clear(),RJ}function O(M){let _=[];if(M.shaderID)_.push(M.shaderID);else _.push(M.customVertexShaderID),_.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let b in M.defines)_.push(b),_.push(M.defines[b]);if(M.isRawShaderMaterial===!1)F(_,M),D(_,M),_.push(J.outputColorSpace);return _.push(M.customProgramCacheKey),_.join()}function F(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function D(M,_){if(Y.disableAll(),_.instancing)Y.enable(0);if(_.instancingColor)Y.enable(1);if(_.instancingMorph)Y.enable(2);if(_.matcap)Y.enable(3);if(_.envMap)Y.enable(4);if(_.normalMapObjectSpace)Y.enable(5);if(_.normalMapTangentSpace)Y.enable(6);if(_.clearcoat)Y.enable(7);if(_.iridescence)Y.enable(8);if(_.alphaTest)Y.enable(9);if(_.vertexColors)Y.enable(10);if(_.vertexAlphas)Y.enable(11);if(_.vertexUv1s)Y.enable(12);if(_.vertexUv2s)Y.enable(13);if(_.vertexUv3s)Y.enable(14);if(_.vertexTangents)Y.enable(15);if(_.anisotropy)Y.enable(16);if(_.alphaHash)Y.enable(17);if(_.batching)Y.enable(18);if(_.dispersion)Y.enable(19);if(_.batchingColor)Y.enable(20);if(_.gradientMap)Y.enable(21);if(M.push(Y.mask),Y.disableAll(),_.fog)Y.enable(0);if(_.useFog)Y.enable(1);if(_.flatShading)Y.enable(2);if(_.logarithmicDepthBuffer)Y.enable(3);if(_.reversedDepthBuffer)Y.enable(4);if(_.skinning)Y.enable(5);if(_.morphTargets)Y.enable(6);if(_.morphNormals)Y.enable(7);if(_.morphColors)Y.enable(8);if(_.premultipliedAlpha)Y.enable(9);if(_.shadowMapEnabled)Y.enable(10);if(_.doubleSided)Y.enable(11);if(_.flipSided)Y.enable(12);if(_.useDepthPacking)Y.enable(13);if(_.dithering)Y.enable(14);if(_.transmission)Y.enable(15);if(_.sheen)Y.enable(16);if(_.opaque)Y.enable(17);if(_.pointsUvs)Y.enable(18);if(_.decodeVideoTexture)Y.enable(19);if(_.decodeVideoTextureEmissive)Y.enable(20);if(_.alphaToCoverage)Y.enable(21);M.push(Y.mask)}function L(M){let _=N[M.type],b;if(_){let S=l9[_];b=jX.clone(S.uniforms)}else b=M.uniforms;return b}function V(M,_){let b=G.get(_);if(b!==void 0)++b.usedTimes;else b=new HR(J,_,M,W),U.push(b),G.set(_,b);return b}function A(M){if(--M.usedTimes===0){let _=U.indexOf(M);U[_]=U[U.length-1],U.pop(),G.delete(M.cacheKey),M.destroy()}}function w(M){K.remove(M)}function I(){K.dispose()}return{getParameters:k,getProgramCacheKey:O,getUniforms:L,acquireProgram:V,releaseProgram:A,releaseShaderCache:w,programs:U,dispose:I}}function XR(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let K=J.get(Y);if(K===void 0)K={},J.set(Y,K);return K}function Z(Y){J.delete(Y)}function W(Y,K,X){J.get(Y)[K]=X}function H(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:W,dispose:H}}function UR(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function dU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function uU(){let J=[],Q=0,$=[],Z=[],W=[];function H(){Q=0,$.length=0,Z.length=0,W.length=0}function Y(q){let N=0;if(q.isInstancedMesh)N+=2;if(q.isSkinnedMesh)N+=1;return N}function K(q,N,R,k,O,F){let D=J[Q];if(D===void 0)D={id:q.id,object:q,geometry:N,material:R,materialVariant:Y(q),groupOrder:k,renderOrder:q.renderOrder,z:O,group:F},J[Q]=D;else D.id=q.id,D.object=q,D.geometry=N,D.material=R,D.materialVariant=Y(q),D.groupOrder=k,D.renderOrder=q.renderOrder,D.z=O,D.group=F;return Q++,D}function X(q,N,R,k,O,F){let D=K(q,N,R,k,O,F);if(R.transmission>0)Z.push(D);else if(R.transparent===!0)W.push(D);else $.push(D)}function U(q,N,R,k,O,F){let D=K(q,N,R,k,O,F);if(R.transmission>0)Z.unshift(D);else if(R.transparent===!0)W.unshift(D);else $.unshift(D)}function G(q,N){if($.length>1)$.sort(q||UR);if(Z.length>1)Z.sort(N||dU);if(W.length>1)W.sort(N||dU)}function E(){for(let q=Q,N=J.length;q<N;q++){let R=J[q];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:$,transmissive:Z,transparent:W,init:H,push:X,unshift:U,finish:E,sort:G}}function GR(){let J=new WeakMap;function Q(Z,W){let H=J.get(Z),Y;if(H===void 0)Y=new uU,J.set(Z,[Y]);else if(W>=H.length)Y=new uU,H.push(Y);else Y=H[W];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function qR(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new P,color:new F0};break;case"SpotLight":$={position:new P,direction:new P,color:new F0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new P,color:new F0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new P,skyColor:new F0,groundColor:new F0};break;case"RectAreaLight":$={color:new F0,position:new P,halfWidth:new P,halfHeight:new P};break}return J[Q.id]=$,$}}}function ER(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var NR=0;function FR(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function OR(J){let Q=new qR,$=ER(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)Z.probe.push(new P);let W=new P,H=new h0,Y=new h0;function K(U){let G=0,E=0,q=0;for(let _=0;_<9;_++)Z.probe[_].set(0,0,0);let N=0,R=0,k=0,O=0,F=0,D=0,L=0,V=0,A=0,w=0,I=0;U.sort(FR);for(let _=0,b=U.length;_<b;_++){let S=U[_],h=S.color,u=S.intensity,v=S.distance,c=null;if(S.shadow&&S.shadow.map)if(S.shadow.map.texture.format===m7)c=S.shadow.map.texture;else c=S.shadow.map.depthTexture||S.shadow.map.texture;if(S.isAmbientLight)G+=h.r*u,E+=h.g*u,q+=h.b*u;else if(S.isLightProbe){for(let x=0;x<9;x++)Z.probe[x].addScaledVector(S.sh.coefficients[x],u);I++}else if(S.isDirectionalLight){let x=Q.get(S);if(x.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let l=S.shadow,Q0=$.get(S);Q0.shadowIntensity=l.intensity,Q0.shadowBias=l.bias,Q0.shadowNormalBias=l.normalBias,Q0.shadowRadius=l.radius,Q0.shadowMapSize=l.mapSize,Z.directionalShadow[N]=Q0,Z.directionalShadowMap[N]=c,Z.directionalShadowMatrix[N]=S.shadow.matrix,D++}Z.directional[N]=x,N++}else if(S.isSpotLight){let x=Q.get(S);x.position.setFromMatrixPosition(S.matrixWorld),x.color.copy(h).multiplyScalar(u),x.distance=v,x.coneCos=Math.cos(S.angle),x.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),x.decay=S.decay,Z.spot[k]=x;let l=S.shadow;if(S.map){if(Z.spotLightMap[A]=S.map,A++,l.updateMatrices(S),S.castShadow)w++}if(Z.spotLightMatrix[k]=l.matrix,S.castShadow){let Q0=$.get(S);Q0.shadowIntensity=l.intensity,Q0.shadowBias=l.bias,Q0.shadowNormalBias=l.normalBias,Q0.shadowRadius=l.radius,Q0.shadowMapSize=l.mapSize,Z.spotShadow[k]=Q0,Z.spotShadowMap[k]=c,V++}k++}else if(S.isRectAreaLight){let x=Q.get(S);x.color.copy(h).multiplyScalar(u),x.halfWidth.set(S.width*0.5,0,0),x.halfHeight.set(0,S.height*0.5,0),Z.rectArea[O]=x,O++}else if(S.isPointLight){let x=Q.get(S);if(x.color.copy(S.color).multiplyScalar(S.intensity),x.distance=S.distance,x.decay=S.decay,S.castShadow){let l=S.shadow,Q0=$.get(S);Q0.shadowIntensity=l.intensity,Q0.shadowBias=l.bias,Q0.shadowNormalBias=l.normalBias,Q0.shadowRadius=l.radius,Q0.shadowMapSize=l.mapSize,Q0.shadowCameraNear=l.camera.near,Q0.shadowCameraFar=l.camera.far,Z.pointShadow[R]=Q0,Z.pointShadowMap[R]=c,Z.pointShadowMatrix[R]=S.shadow.matrix,L++}Z.point[R]=x,R++}else if(S.isHemisphereLight){let x=Q.get(S);x.skyColor.copy(S.color).multiplyScalar(u),x.groundColor.copy(S.groundColor).multiplyScalar(u),Z.hemi[F]=x,F++}}if(O>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=R0.LTC_FLOAT_1,Z.rectAreaLTC2=R0.LTC_FLOAT_2;else Z.rectAreaLTC1=R0.LTC_HALF_1,Z.rectAreaLTC2=R0.LTC_HALF_2;Z.ambient[0]=G,Z.ambient[1]=E,Z.ambient[2]=q;let M=Z.hash;if(M.directionalLength!==N||M.pointLength!==R||M.spotLength!==k||M.rectAreaLength!==O||M.hemiLength!==F||M.numDirectionalShadows!==D||M.numPointShadows!==L||M.numSpotShadows!==V||M.numSpotMaps!==A||M.numLightProbes!==I)Z.directional.length=N,Z.spot.length=k,Z.rectArea.length=O,Z.point.length=R,Z.hemi.length=F,Z.directionalShadow.length=D,Z.directionalShadowMap.length=D,Z.pointShadow.length=L,Z.pointShadowMap.length=L,Z.spotShadow.length=V,Z.spotShadowMap.length=V,Z.directionalShadowMatrix.length=D,Z.pointShadowMatrix.length=L,Z.spotLightMatrix.length=V+A-w,Z.spotLightMap.length=A,Z.numSpotLightShadowsWithMaps=w,Z.numLightProbes=I,M.directionalLength=N,M.pointLength=R,M.spotLength=k,M.rectAreaLength=O,M.hemiLength=F,M.numDirectionalShadows=D,M.numPointShadows=L,M.numSpotShadows=V,M.numSpotMaps=A,M.numLightProbes=I,Z.version=NR++}function X(U,G){let E=0,q=0,N=0,R=0,k=0,O=G.matrixWorldInverse;for(let F=0,D=U.length;F<D;F++){let L=U[F];if(L.isDirectionalLight){let V=Z.directional[E];V.direction.setFromMatrixPosition(L.matrixWorld),W.setFromMatrixPosition(L.target.matrixWorld),V.direction.sub(W),V.direction.transformDirection(O),E++}else if(L.isSpotLight){let V=Z.spot[N];V.position.setFromMatrixPosition(L.matrixWorld),V.position.applyMatrix4(O),V.direction.setFromMatrixPosition(L.matrixWorld),W.setFromMatrixPosition(L.target.matrixWorld),V.direction.sub(W),V.direction.transformDirection(O),N++}else if(L.isRectAreaLight){let V=Z.rectArea[R];V.position.setFromMatrixPosition(L.matrixWorld),V.position.applyMatrix4(O),Y.identity(),H.copy(L.matrixWorld),H.premultiply(O),Y.extractRotation(H),V.halfWidth.set(L.width*0.5,0,0),V.halfHeight.set(0,L.height*0.5,0),V.halfWidth.applyMatrix4(Y),V.halfHeight.applyMatrix4(Y),R++}else if(L.isPointLight){let V=Z.point[q];V.position.setFromMatrixPosition(L.matrixWorld),V.position.applyMatrix4(O),q++}else if(L.isHemisphereLight){let V=Z.hemi[k];V.direction.setFromMatrixPosition(L.matrixWorld),V.direction.transformDirection(O),k++}}}return{setup:K,setupView:X,state:Z}}function mU(J){let Q=new OR(J),$=[],Z=[];function W(G){U.camera=G,$.length=0,Z.length=0}function H(G){$.push(G)}function Y(G){Z.push(G)}function K(){Q.setup($)}function X(G){Q.setupView($,G)}let U={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:W,state:U,setupLights:K,setupLightsView:X,pushLight:H,pushShadow:Y}}function RR(J){let Q=new WeakMap;function $(W,H=0){let Y=Q.get(W),K;if(Y===void 0)K=new mU(J),Q.set(W,[K]);else if(H>=Y.length)K=new mU(J),Y.push(K);else K=Y[H];return K}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var kR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LR=`uniform sampler2D shadow_pass;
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
}`,DR=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],MR=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],cU=new h0,o6=new P,vH=new P;function VR(J,Q,$){let Z=new $7,W=new s,H=new s,Y=new FJ,K=new S$,X=new j$,U={},G=$.maxTextureSize,E={[B8]:uJ,[uJ]:B8,[E9]:E9},q=new X9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new s},radius:{value:4}},vertexShader:kR,fragmentShader:LR}),N=q.clone();N.defines.HORIZONTAL_PASS=1;let R=new d0;R.setAttribute("position",new WJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let k=new KJ(R,q),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=z6;let F=this.type;this.render=function(w,I,M){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(w.length===0)return;if(this.type===NK)E0("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=z6;let _=J.getRenderTarget(),b=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),h=J.state;if(h.setBlending(h9),h.buffers.depth.getReversed()===!0)h.buffers.color.setClear(0,0,0,0);else h.buffers.color.setClear(1,1,1,1);h.buffers.depth.setTest(!0),h.setScissorTest(!1);let u=F!==this.type;if(u)I.traverse(function(v){if(v.material)if(Array.isArray(v.material))v.material.forEach((c)=>c.needsUpdate=!0);else v.material.needsUpdate=!0});for(let v=0,c=w.length;v<c;v++){let x=w[v],l=x.shadow;if(l===void 0){E0("WebGLShadowMap:",x,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;W.copy(l.mapSize);let Q0=l.getFrameExtents();if(W.multiply(Q0),H.copy(l.mapSize),W.x>G||W.y>G){if(W.x>G)H.x=Math.floor(G/Q0.x),W.x=H.x*Q0.x,l.mapSize.x=H.x;if(W.y>G)H.y=Math.floor(G/Q0.y),W.y=H.y*Q0.y,l.mapSize.y=H.y}let $0=J.state.buffers.depth.getReversed();if(l.camera._reversedDepth=$0,l.map===null||u===!0){if(l.map!==null){if(l.map.depthTexture!==null)l.map.depthTexture.dispose(),l.map.depthTexture=null;l.map.dispose()}if(this.type===b7){if(x.isPointLight){E0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}l.map=new tJ(W.x,W.y,{format:m7,type:$8,minFilter:fJ,magFilter:fJ,generateMipmaps:!1}),l.map.texture.name=x.name+".shadowMap",l.map.depthTexture=new Z7(W.x,W.y,Q8),l.map.depthTexture.name=x.name+".shadowMapDepth",l.map.depthTexture.format=t8,l.map.depthTexture.compareFunction=null,l.map.depthTexture.minFilter=C9,l.map.depthTexture.magFilter=C9}else{if(x.isPointLight)l.map=new xH(W.x),l.map.depthTexture=new nW(W.x,z8);else l.map=new tJ(W.x,W.y),l.map.depthTexture=new Z7(W.x,W.y,z8);if(l.map.depthTexture.name=x.name+".shadowMap",l.map.depthTexture.format=t8,this.type===z6)l.map.depthTexture.compareFunction=$0?W$:Z$,l.map.depthTexture.minFilter=fJ,l.map.depthTexture.magFilter=fJ;else l.map.depthTexture.compareFunction=null,l.map.depthTexture.minFilter=C9,l.map.depthTexture.magFilter=C9}l.camera.updateProjectionMatrix()}let U0=l.map.isWebGLCubeRenderTarget?6:1;for(let P0=0;P0<U0;P0++){if(l.map.isWebGLCubeRenderTarget)J.setRenderTarget(l.map,P0),J.clear();else{if(P0===0)J.setRenderTarget(l.map),J.clear();let H0=l.getViewport(P0);Y.set(H.x*H0.x,H.y*H0.y,H.x*H0.z,H.y*H0.w),h.viewport(Y)}if(x.isPointLight){let{camera:H0,matrix:XJ}=l,YJ=x.distance||H0.far;if(YJ!==H0.far)H0.far=YJ,H0.updateProjectionMatrix();o6.setFromMatrixPosition(x.matrixWorld),H0.position.copy(o6),vH.copy(H0.position),vH.add(DR[P0]),H0.up.copy(MR[P0]),H0.lookAt(vH),H0.updateMatrixWorld(),XJ.makeTranslation(-o6.x,-o6.y,-o6.z),cU.multiplyMatrices(H0.projectionMatrix,H0.matrixWorldInverse),l._frustum.setFromProjectionMatrix(cU,H0.coordinateSystem,H0.reversedDepth)}else l.updateMatrices(x);Z=l.getFrustum(),V(I,M,l.camera,x,this.type)}if(l.isPointLightShadow!==!0&&this.type===b7)D(l,M);l.needsUpdate=!1}F=this.type,O.needsUpdate=!1,J.setRenderTarget(_,b,S)};function D(w,I){let M=Q.update(k);if(q.defines.VSM_SAMPLES!==w.blurSamples)q.defines.VSM_SAMPLES=w.blurSamples,N.defines.VSM_SAMPLES=w.blurSamples,q.needsUpdate=!0,N.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new tJ(W.x,W.y,{format:m7,type:$8});q.uniforms.shadow_pass.value=w.map.depthTexture,q.uniforms.resolution.value=w.mapSize,q.uniforms.radius.value=w.radius,J.setRenderTarget(w.mapPass),J.clear(),J.renderBufferDirect(I,null,M,q,k,null),N.uniforms.shadow_pass.value=w.mapPass.texture,N.uniforms.resolution.value=w.mapSize,N.uniforms.radius.value=w.radius,J.setRenderTarget(w.map),J.clear(),J.renderBufferDirect(I,null,M,N,k,null)}function L(w,I,M,_){let b=null,S=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)b=S;else if(b=M.isPointLight===!0?X:K,J.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let h=b.uuid,u=I.uuid,v=U[h];if(v===void 0)v={},U[h]=v;let c=v[u];if(c===void 0)c=b.clone(),v[u]=c,I.addEventListener("dispose",A);b=c}if(b.visible=I.visible,b.wireframe=I.wireframe,_===b7)b.side=I.shadowSide!==null?I.shadowSide:I.side;else b.side=I.shadowSide!==null?I.shadowSide:E[I.side];if(b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let h=J.properties.get(b);h.light=M}return b}function V(w,I,M,_,b){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&b===b7)&&(!w.frustumCulled||Z.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let u=Q.update(w),v=w.material;if(Array.isArray(v)){let c=u.groups;for(let x=0,l=c.length;x<l;x++){let Q0=c[x],$0=v[Q0.materialIndex];if($0&&$0.visible){let U0=L(w,$0,_,b);w.onBeforeShadow(J,w,I,M,u,U0,Q0),J.renderBufferDirect(M,null,u,U0,w,Q0),w.onAfterShadow(J,w,I,M,u,U0,Q0)}}}else if(v.visible){let c=L(w,v,_,b);w.onBeforeShadow(J,w,I,M,u,c,null),J.renderBufferDirect(M,null,u,c,w,null),w.onAfterShadow(J,w,I,M,u,c,null)}}}let h=w.children;for(let u=0,v=h.length;u<v;u++)V(h[u],I,M,_,b)}function A(w){w.target.removeEventListener("dispose",A);for(let M in U){let _=U[M],b=w.target.uuid;if(b in _)_[b].dispose(),delete _[b]}}}function BR(J,Q){function $(){let j=!1,K0=new FJ,X0=null,w0=new FJ(0,0,0,0);return{setMask:function(o){if(X0!==o&&!j)J.colorMask(o,o,o,o),X0=o},setLocked:function(o){j=o},setClear:function(o,a,_0,m0,RJ){if(RJ===!0)o*=m0,a*=m0,_0*=m0;if(K0.set(o,a,_0,m0),w0.equals(K0)===!1)J.clearColor(o,a,_0,m0),w0.copy(K0)},reset:function(){j=!1,X0=null,w0.set(-1,0,0,0)}}}function Z(){let j=!1,K0=!1,X0=null,w0=null,o=null;return{setReversed:function(a){if(K0!==a){let _0=Q.get("EXT_clip_control");if(a)_0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.ZERO_TO_ONE_EXT);else _0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.NEGATIVE_ONE_TO_ONE_EXT);K0=a;let m0=o;o=null,this.setClear(m0)}},getReversed:function(){return K0},setTest:function(a){if(a)B0(J.DEPTH_TEST);else N0(J.DEPTH_TEST)},setMask:function(a){if(X0!==a&&!j)J.depthMask(a),X0=a},setFunc:function(a){if(K0)a=UX[a];if(w0!==a){switch(a){case vK:J.depthFunc(J.NEVER);break;case fK:J.depthFunc(J.ALWAYS);break;case hK:J.depthFunc(J.LESS);break;case uZ:J.depthFunc(J.LEQUAL);break;case bK:J.depthFunc(J.EQUAL);break;case xK:J.depthFunc(J.GEQUAL);break;case gK:J.depthFunc(J.GREATER);break;case pK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}w0=a}},setLocked:function(a){j=a},setClear:function(a){if(o!==a){if(o=a,K0)a=1-a;J.clearDepth(a)}},reset:function(){j=!1,X0=null,w0=null,o=null,K0=!1}}}function W(){let j=!1,K0=null,X0=null,w0=null,o=null,a=null,_0=null,m0=null,RJ=null;return{setTest:function(UJ){if(!j)if(UJ)B0(J.STENCIL_TEST);else N0(J.STENCIL_TEST)},setMask:function(UJ){if(K0!==UJ&&!j)J.stencilMask(UJ),K0=UJ},setFunc:function(UJ,u9,_9){if(X0!==UJ||w0!==u9||o!==_9)J.stencilFunc(UJ,u9,_9),X0=UJ,w0=u9,o=_9},setOp:function(UJ,u9,_9){if(a!==UJ||_0!==u9||m0!==_9)J.stencilOp(UJ,u9,_9),a=UJ,_0=u9,m0=_9},setLocked:function(UJ){j=UJ},setClear:function(UJ){if(RJ!==UJ)J.clearStencil(UJ),RJ=UJ},reset:function(){j=!1,K0=null,X0=null,w0=null,o=null,a=null,_0=null,m0=null,RJ=null}}}let H=new $,Y=new Z,K=new W,X=new WeakMap,U=new WeakMap,G={},E={},q=new WeakMap,N=[],R=null,k=!1,O=null,F=null,D=null,L=null,V=null,A=null,w=null,I=new F0(0,0,0),M=0,_=!1,b=null,S=null,h=null,u=null,v=null,c=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,l=0,Q0=J.getParameter(J.VERSION);if(Q0.indexOf("WebGL")!==-1)l=parseFloat(/^WebGL (\d)/.exec(Q0)[1]),x=l>=1;else if(Q0.indexOf("OpenGL ES")!==-1)l=parseFloat(/^OpenGL ES (\d)/.exec(Q0)[1]),x=l>=2;let $0=null,U0={},P0=J.getParameter(J.SCISSOR_BOX),H0=J.getParameter(J.VIEWPORT),XJ=new FJ().fromArray(P0),YJ=new FJ().fromArray(H0);function i(j,K0,X0,w0){let o=new Uint8Array(4),a=J.createTexture();J.bindTexture(j,a),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let _0=0;_0<X0;_0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(K0,0,J.RGBA,1,1,w0,0,J.RGBA,J.UNSIGNED_BYTE,o);else J.texImage2D(K0+_0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,o);return a}let G0={};G0[J.TEXTURE_2D]=i(J.TEXTURE_2D,J.TEXTURE_2D,1),G0[J.TEXTURE_CUBE_MAP]=i(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),G0[J.TEXTURE_2D_ARRAY]=i(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),G0[J.TEXTURE_3D]=i(J.TEXTURE_3D,J.TEXTURE_3D,1,1),H.setClear(0,0,0,1),Y.setClear(1),K.setClear(0),B0(J.DEPTH_TEST),Y.setFunc(uZ),k0(!1),T(gZ),B0(J.CULL_FACE),Z0(h9);function B0(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function N0(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function f0(j,K0){if(E[j]!==K0){if(J.bindFramebuffer(j,K0),E[j]=K0,j===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=K0;if(j===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=K0;return!0}return!1}function $J(j,K0){let X0=N,w0=!1;if(j){if(X0=q.get(K0),X0===void 0)X0=[],q.set(K0,X0);let o=j.textures;if(X0.length!==o.length||X0[0]!==J.COLOR_ATTACHMENT0){for(let a=0,_0=o.length;a<_0;a++)X0[a]=J.COLOR_ATTACHMENT0+a;X0.length=o.length,w0=!0}}else if(X0[0]!==J.BACK)X0[0]=J.BACK,w0=!0;if(w0)J.drawBuffers(X0)}function c0(j){if(R!==j)return J.useProgram(j),R=j,!0;return!1}let s0={[x7]:J.FUNC_ADD,[OK]:J.FUNC_SUBTRACT,[RK]:J.FUNC_REVERSE_SUBTRACT};s0[kK]=J.MIN,s0[LK]=J.MAX;let r={[DK]:J.ZERO,[MK]:J.ONE,[VK]:J.SRC_COLOR,[zK]:J.SRC_ALPHA,[AK]:J.SRC_ALPHA_SATURATE,[_K]:J.DST_COLOR,[wK]:J.DST_ALPHA,[BK]:J.ONE_MINUS_SRC_COLOR,[CK]:J.ONE_MINUS_SRC_ALPHA,[PK]:J.ONE_MINUS_DST_COLOR,[IK]:J.ONE_MINUS_DST_ALPHA,[TK]:J.CONSTANT_COLOR,[SK]:J.ONE_MINUS_CONSTANT_COLOR,[jK]:J.CONSTANT_ALPHA,[yK]:J.ONE_MINUS_CONSTANT_ALPHA};function Z0(j,K0,X0,w0,o,a,_0,m0,RJ,UJ){if(j===h9){if(k===!0)N0(J.BLEND),k=!1;return}if(k===!1)B0(J.BLEND),k=!0;if(j!==FK){if(j!==O||UJ!==_){if(F!==x7||V!==x7)J.blendEquation(J.FUNC_ADD),F=x7,V=x7;if(UJ)switch(j){case C6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case pZ:J.blendFunc(J.ONE,J.ONE);break;case lZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case dZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:j0("WebGLState: Invalid blending: ",j);break}else switch(j){case C6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case pZ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case lZ:j0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dZ:j0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:j0("WebGLState: Invalid blending: ",j);break}D=null,L=null,A=null,w=null,I.set(0,0,0),M=0,O=j,_=UJ}return}if(o=o||K0,a=a||X0,_0=_0||w0,K0!==F||o!==V)J.blendEquationSeparate(s0[K0],s0[o]),F=K0,V=o;if(X0!==D||w0!==L||a!==A||_0!==w)J.blendFuncSeparate(r[X0],r[w0],r[a],r[_0]),D=X0,L=w0,A=a,w=_0;if(m0.equals(I)===!1||RJ!==M)J.blendColor(m0.r,m0.g,m0.b,RJ),I.copy(m0),M=RJ;O=j,_=!1}function e(j,K0){j.side===E9?N0(J.CULL_FACE):B0(J.CULL_FACE);let X0=j.side===uJ;if(K0)X0=!X0;k0(X0),j.blending===C6&&j.transparent===!1?Z0(h9):Z0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),Y.setFunc(j.depthFunc),Y.setTest(j.depthTest),Y.setMask(j.depthWrite),H.setMask(j.colorWrite);let w0=j.stencilWrite;if(K.setTest(w0),w0)K.setMask(j.stencilWriteMask),K.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),K.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);q0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?B0(J.SAMPLE_ALPHA_TO_COVERAGE):N0(J.SAMPLE_ALPHA_TO_COVERAGE)}function k0(j){if(b!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);b=j}}function T(j){if(j!==qK){if(B0(J.CULL_FACE),j!==S)if(j===gZ)J.cullFace(J.BACK);else if(j===EK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else N0(J.CULL_FACE);S=j}function x0(j){if(j!==h){if(x)J.lineWidth(j);h=j}}function q0(j,K0,X0){if(j){if(B0(J.POLYGON_OFFSET_FILL),u!==K0||v!==X0){if(u=K0,v=X0,Y.getReversed())K0=-K0;J.polygonOffset(K0,X0)}}else N0(J.POLYGON_OFFSET_FILL)}function g0(j){if(j)B0(J.SCISSOR_TEST);else N0(J.SCISSOR_TEST)}function Y0(j){if(j===void 0)j=J.TEXTURE0+c-1;if($0!==j)J.activeTexture(j),$0=j}function u0(j,K0,X0){if(X0===void 0)if($0===null)X0=J.TEXTURE0+c-1;else X0=$0;let w0=U0[X0];if(w0===void 0)w0={type:void 0,texture:void 0},U0[X0]=w0;if(w0.type!==j||w0.texture!==K0){if($0!==X0)J.activeTexture(X0),$0=X0;J.bindTexture(j,K0||G0[j]),w0.type=j,w0.texture=K0}}function C(){let j=U0[$0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function B(){try{J.compressedTexImage2D(...arguments)}catch(j){j0("WebGLState:",j)}}function f(){try{J.compressedTexImage3D(...arguments)}catch(j){j0("WebGLState:",j)}}function n(){try{J.texSubImage2D(...arguments)}catch(j){j0("WebGLState:",j)}}function t(){try{J.texSubImage3D(...arguments)}catch(j){j0("WebGLState:",j)}}function m(){try{J.compressedTexSubImage2D(...arguments)}catch(j){j0("WebGLState:",j)}}function z0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){j0("WebGLState:",j)}}function O0(){try{J.texStorage2D(...arguments)}catch(j){j0("WebGLState:",j)}}function S0(){try{J.texStorage3D(...arguments)}catch(j){j0("WebGLState:",j)}}function b0(){try{J.texImage2D(...arguments)}catch(j){j0("WebGLState:",j)}}function J0(){try{J.texImage3D(...arguments)}catch(j){j0("WebGLState:",j)}}function W0(j){if(XJ.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),XJ.copy(j)}function I0(j){if(YJ.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),YJ.copy(j)}function p0(j,K0){let X0=U.get(K0);if(X0===void 0)X0=new WeakMap,U.set(K0,X0);let w0=X0.get(j);if(w0===void 0)w0=J.getUniformBlockIndex(K0,j.name),X0.set(j,w0)}function M0(j,K0){let w0=U.get(K0).get(j);if(X.get(K0)!==w0)J.uniformBlockBinding(K0,w0,j.__bindingPointIndex),X.set(K0,w0)}function r0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},$0=null,U0={},E={},q=new WeakMap,N=[],R=null,k=!1,O=null,F=null,D=null,L=null,V=null,A=null,w=null,I=new F0(0,0,0),M=0,_=!1,b=null,S=null,h=null,u=null,v=null,XJ.set(0,0,J.canvas.width,J.canvas.height),YJ.set(0,0,J.canvas.width,J.canvas.height),H.reset(),Y.reset(),K.reset()}return{buffers:{color:H,depth:Y,stencil:K},enable:B0,disable:N0,bindFramebuffer:f0,drawBuffers:$J,useProgram:c0,setBlending:Z0,setMaterial:e,setFlipSided:k0,setCullFace:T,setLineWidth:x0,setPolygonOffset:q0,setScissorTest:g0,activeTexture:Y0,bindTexture:u0,unbindTexture:C,compressedTexImage2D:B,compressedTexImage3D:f,texImage2D:b0,texImage3D:J0,updateUBOMapping:p0,uniformBlockBinding:M0,texStorage2D:O0,texStorage3D:S0,texSubImage2D:n,texSubImage3D:t,compressedTexSubImage2D:m,compressedTexSubImage3D:z0,scissor:W0,viewport:I0,reset:r0}}function zR(J,Q,$,Z,W,H,Y){let K=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new s,G=new WeakMap,E,q=new WeakMap,N=!1;try{N=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function R(C,B){return N?new OffscreenCanvas(C,B):v7("canvas")}function k(C,B,f){let n=1,t=u0(C);if(t.width>f||t.height>f)n=f/Math.max(t.width,t.height);if(n<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let m=Math.floor(n*t.width),z0=Math.floor(n*t.height);if(E===void 0)E=R(m,z0);let O0=B?R(m,z0):E;return O0.width=m,O0.height=z0,O0.getContext("2d").drawImage(C,0,0,m,z0),E0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+m+"x"+z0+")."),O0}else{if("data"in C)E0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return C}return C}function O(C){return C.generateMipmaps}function F(C){J.generateMipmap(C)}function D(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function L(C,B,f,n,t=!1){if(C!==null){if(J[C]!==void 0)return J[C];E0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let m=B;if(B===J.RED){if(f===J.FLOAT)m=J.R32F;if(f===J.HALF_FLOAT)m=J.R16F;if(f===J.UNSIGNED_BYTE)m=J.R8}if(B===J.RED_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.R8UI;if(f===J.UNSIGNED_SHORT)m=J.R16UI;if(f===J.UNSIGNED_INT)m=J.R32UI;if(f===J.BYTE)m=J.R8I;if(f===J.SHORT)m=J.R16I;if(f===J.INT)m=J.R32I}if(B===J.RG){if(f===J.FLOAT)m=J.RG32F;if(f===J.HALF_FLOAT)m=J.RG16F;if(f===J.UNSIGNED_BYTE)m=J.RG8}if(B===J.RG_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RG8UI;if(f===J.UNSIGNED_SHORT)m=J.RG16UI;if(f===J.UNSIGNED_INT)m=J.RG32UI;if(f===J.BYTE)m=J.RG8I;if(f===J.SHORT)m=J.RG16I;if(f===J.INT)m=J.RG32I}if(B===J.RGB_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RGB8UI;if(f===J.UNSIGNED_SHORT)m=J.RGB16UI;if(f===J.UNSIGNED_INT)m=J.RGB32UI;if(f===J.BYTE)m=J.RGB8I;if(f===J.SHORT)m=J.RGB16I;if(f===J.INT)m=J.RGB32I}if(B===J.RGBA_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(f===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(f===J.UNSIGNED_INT)m=J.RGBA32UI;if(f===J.BYTE)m=J.RGBA8I;if(f===J.SHORT)m=J.RGBA16I;if(f===J.INT)m=J.RGBA32I}if(B===J.RGB){if(f===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(f===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(B===J.RGBA){let z0=t?bW:e0.getTransfer(n);if(f===J.FLOAT)m=J.RGBA32F;if(f===J.HALF_FLOAT)m=J.RGBA16F;if(f===J.UNSIGNED_BYTE)m=z0===OJ?J.SRGB8_ALPHA8:J.RGBA8;if(f===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(f===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function V(C,B){let f;if(C){if(B===null||B===z8||B===u7)f=J.DEPTH24_STENCIL8;else if(B===Q8)f=J.DEPTH32F_STENCIL8;else if(B===I6)f=J.DEPTH24_STENCIL8,E0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===z8||B===u7)f=J.DEPTH_COMPONENT24;else if(B===Q8)f=J.DEPTH_COMPONENT32F;else if(B===I6)f=J.DEPTH_COMPONENT16;return f}function A(C,B){if(O(C)===!0||C.isFramebufferTexture&&C.minFilter!==C9&&C.minFilter!==fJ)return Math.log2(Math.max(B.width,B.height))+1;else if(C.mipmaps!==void 0&&C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return B.mipmaps.length;else return 1}function w(C){let B=C.target;if(B.removeEventListener("dispose",w),M(B),B.isVideoTexture)G.delete(B)}function I(C){let B=C.target;B.removeEventListener("dispose",I),b(B)}function M(C){let B=Z.get(C);if(B.__webglInit===void 0)return;let f=C.source,n=q.get(f);if(n){let t=n[B.__cacheKey];if(t.usedTimes--,t.usedTimes===0)_(C);if(Object.keys(n).length===0)q.delete(f)}Z.remove(C)}function _(C){let B=Z.get(C);J.deleteTexture(B.__webglTexture);let f=C.source,n=q.get(f);delete n[B.__cacheKey],Y.memory.textures--}function b(C){let B=Z.get(C);if(C.depthTexture)C.depthTexture.dispose(),Z.remove(C.depthTexture);if(C.isWebGLCubeRenderTarget)for(let n=0;n<6;n++){if(Array.isArray(B.__webglFramebuffer[n]))for(let t=0;t<B.__webglFramebuffer[n].length;t++)J.deleteFramebuffer(B.__webglFramebuffer[n][t]);else J.deleteFramebuffer(B.__webglFramebuffer[n]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[n])}else{if(Array.isArray(B.__webglFramebuffer))for(let n=0;n<B.__webglFramebuffer.length;n++)J.deleteFramebuffer(B.__webglFramebuffer[n]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let n=0;n<B.__webglColorRenderbuffer.length;n++)if(B.__webglColorRenderbuffer[n])J.deleteRenderbuffer(B.__webglColorRenderbuffer[n])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let f=C.textures;for(let n=0,t=f.length;n<t;n++){let m=Z.get(f[n]);if(m.__webglTexture)J.deleteTexture(m.__webglTexture),Y.memory.textures--;Z.remove(f[n])}Z.remove(C)}let S=0;function h(){S=0}function u(){let C=S;if(C>=W.maxTextures)E0("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+W.maxTextures);return S+=1,C}function v(C){let B=[];return B.push(C.wrapS),B.push(C.wrapT),B.push(C.wrapR||0),B.push(C.magFilter),B.push(C.minFilter),B.push(C.anisotropy),B.push(C.internalFormat),B.push(C.format),B.push(C.type),B.push(C.generateMipmaps),B.push(C.premultiplyAlpha),B.push(C.flipY),B.push(C.unpackAlignment),B.push(C.colorSpace),B.join()}function c(C,B){let f=Z.get(C);if(C.isVideoTexture)g0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&f.__version!==C.version){let n=C.image;if(n===null)E0("WebGLRenderer: Texture marked for update but no image data found.");else if(n.complete===!1)E0("WebGLRenderer: Texture marked for update but image is incomplete");else{G0(f,C,B);return}}else if(C.isExternalTexture)f.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,f.__webglTexture,J.TEXTURE0+B)}function x(C,B){let f=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&f.__version!==C.version){G0(f,C,B);return}else if(C.isExternalTexture)f.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,f.__webglTexture,J.TEXTURE0+B)}function l(C,B){let f=Z.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&f.__version!==C.version){G0(f,C,B);return}$.bindTexture(J.TEXTURE_3D,f.__webglTexture,J.TEXTURE0+B)}function Q0(C,B){let f=Z.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&f.__version!==C.version){B0(f,C,B);return}$.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+B)}let $0={[p7]:J.REPEAT,[l7]:J.CLAMP_TO_EDGE,[aQ]:J.MIRRORED_REPEAT},U0={[C9]:J.NEAREST,[rQ]:J.NEAREST_MIPMAP_NEAREST,[r8]:J.NEAREST_MIPMAP_LINEAR,[fJ]:J.LINEAR,[d7]:J.LINEAR_MIPMAP_NEAREST,[b9]:J.LINEAR_MIPMAP_LINEAR},P0={[eK]:J.NEVER,[WX]:J.ALWAYS,[JX]:J.LESS,[Z$]:J.LEQUAL,[QX]:J.EQUAL,[W$]:J.GEQUAL,[$X]:J.GREATER,[ZX]:J.NOTEQUAL};function H0(C,B){if(B.type===Q8&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===fJ||B.magFilter===d7||B.magFilter===r8||B.magFilter===b9||B.minFilter===fJ||B.minFilter===d7||B.minFilter===r8||B.minFilter===b9))E0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(C,J.TEXTURE_WRAP_S,$0[B.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,$0[B.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,$0[B.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,U0[B.magFilter]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,U0[B.minFilter]),B.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,P0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===C9)return;if(B.minFilter!==r8&&B.minFilter!==b9)return;if(B.type===Q8&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||Z.get(B).__currentAnisotropy){let f=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,W.getMaxAnisotropy())),Z.get(B).__currentAnisotropy=B.anisotropy}}}function XJ(C,B){let f=!1;if(C.__webglInit===void 0)C.__webglInit=!0,B.addEventListener("dispose",w);let n=B.source,t=q.get(n);if(t===void 0)t={},q.set(n,t);let m=v(B);if(m!==C.__cacheKey){if(t[m]===void 0)t[m]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,f=!0;t[m].usedTimes++;let z0=t[C.__cacheKey];if(z0!==void 0){if(t[C.__cacheKey].usedTimes--,z0.usedTimes===0)_(B)}C.__cacheKey=m,C.__webglTexture=t[m].texture}return f}function YJ(C,B,f){return Math.floor(Math.floor(C/f)/B)}function i(C,B,f,n){let m=C.updateRanges;if(m.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,B.width,B.height,f,n,B.data);else{m.sort((J0,W0)=>J0.start-W0.start);let z0=0;for(let J0=1;J0<m.length;J0++){let W0=m[z0],I0=m[J0],p0=W0.start+W0.count,M0=YJ(I0.start,B.width,4),r0=YJ(W0.start,B.width,4);if(I0.start<=p0+1&&M0===r0&&YJ(I0.start+I0.count-1,B.width,4)===M0)W0.count=Math.max(W0.count,I0.start+I0.count-W0.start);else++z0,m[z0]=I0}m.length=z0+1;let O0=J.getParameter(J.UNPACK_ROW_LENGTH),S0=J.getParameter(J.UNPACK_SKIP_PIXELS),b0=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,B.width);for(let J0=0,W0=m.length;J0<W0;J0++){let I0=m[J0],p0=Math.floor(I0.start/4),M0=Math.ceil(I0.count/4),r0=p0%B.width,j=Math.floor(p0/B.width),K0=M0,X0=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,r0),J.pixelStorei(J.UNPACK_SKIP_ROWS,j),$.texSubImage2D(J.TEXTURE_2D,0,r0,j,K0,1,f,n,B.data)}C.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,O0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,S0),J.pixelStorei(J.UNPACK_SKIP_ROWS,b0)}}function G0(C,B,f){let n=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)n=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)n=J.TEXTURE_3D;let t=XJ(C,B),m=B.source;$.bindTexture(n,C.__webglTexture,J.TEXTURE0+f);let z0=Z.get(m);if(m.version!==z0.__version||t===!0){$.activeTexture(J.TEXTURE0+f);let O0=e0.getPrimaries(e0.workingColorSpace),S0=B.colorSpace===J7?null:e0.getPrimaries(B.colorSpace),b0=B.colorSpace===J7||O0===S0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,b0);let J0=k(B.image,!1,W.maxTextureSize);J0=Y0(B,J0);let W0=H.convert(B.format,B.colorSpace),I0=H.convert(B.type),p0=L(B.internalFormat,W0,I0,B.colorSpace,B.isVideoTexture);H0(n,B);let M0,r0=B.mipmaps,j=B.isVideoTexture!==!0,K0=z0.__version===void 0||t===!0,X0=m.dataReady,w0=A(B,J0);if(B.isDepthTexture){if(p0=V(B.format===e8,B.type),K0)if(j)$.texStorage2D(J.TEXTURE_2D,1,p0,J0.width,J0.height);else $.texImage2D(J.TEXTURE_2D,0,p0,J0.width,J0.height,0,W0,I0,null)}else if(B.isDataTexture)if(r0.length>0){if(j&&K0)$.texStorage2D(J.TEXTURE_2D,w0,p0,r0[0].width,r0[0].height);for(let o=0,a=r0.length;o<a;o++)if(M0=r0[o],j){if(X0)$.texSubImage2D(J.TEXTURE_2D,o,0,0,M0.width,M0.height,W0,I0,M0.data)}else $.texImage2D(J.TEXTURE_2D,o,p0,M0.width,M0.height,0,W0,I0,M0.data);B.generateMipmaps=!1}else if(j){if(K0)$.texStorage2D(J.TEXTURE_2D,w0,p0,J0.width,J0.height);if(X0)i(B,J0,W0,I0)}else $.texImage2D(J.TEXTURE_2D,0,p0,J0.width,J0.height,0,W0,I0,J0.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(j&&K0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,p0,r0[0].width,r0[0].height,J0.depth);for(let o=0,a=r0.length;o<a;o++)if(M0=r0[o],B.format!==x9)if(W0!==null)if(j){if(X0)if(B.layerUpdates.size>0){let _0=u$(M0.width,M0.height,B.format,B.type);for(let m0 of B.layerUpdates){let RJ=M0.data.subarray(m0*_0/M0.data.BYTES_PER_ELEMENT,(m0+1)*_0/M0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,o,0,0,m0,M0.width,M0.height,1,W0,RJ)}B.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,o,0,0,0,M0.width,M0.height,J0.depth,W0,M0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,o,p0,M0.width,M0.height,J0.depth,0,M0.data,0,0);else E0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(X0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,o,0,0,0,M0.width,M0.height,J0.depth,W0,I0,M0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,o,p0,M0.width,M0.height,J0.depth,0,W0,I0,M0.data)}else{if(j&&K0)$.texStorage2D(J.TEXTURE_2D,w0,p0,r0[0].width,r0[0].height);for(let o=0,a=r0.length;o<a;o++)if(M0=r0[o],B.format!==x9)if(W0!==null)if(j){if(X0)$.compressedTexSubImage2D(J.TEXTURE_2D,o,0,0,M0.width,M0.height,W0,M0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,o,p0,M0.width,M0.height,0,M0.data);else E0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(X0)$.texSubImage2D(J.TEXTURE_2D,o,0,0,M0.width,M0.height,W0,I0,M0.data)}else $.texImage2D(J.TEXTURE_2D,o,p0,M0.width,M0.height,0,W0,I0,M0.data)}else if(B.isDataArrayTexture)if(j){if(K0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,p0,J0.width,J0.height,J0.depth);if(X0)if(B.layerUpdates.size>0){let o=u$(J0.width,J0.height,B.format,B.type);for(let a of B.layerUpdates){let _0=J0.data.subarray(a*o/J0.data.BYTES_PER_ELEMENT,(a+1)*o/J0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,a,J0.width,J0.height,1,W0,I0,_0)}B.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,J0.width,J0.height,J0.depth,W0,I0,J0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,p0,J0.width,J0.height,J0.depth,0,W0,I0,J0.data);else if(B.isData3DTexture)if(j){if(K0)$.texStorage3D(J.TEXTURE_3D,w0,p0,J0.width,J0.height,J0.depth);if(X0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,J0.width,J0.height,J0.depth,W0,I0,J0.data)}else $.texImage3D(J.TEXTURE_3D,0,p0,J0.width,J0.height,J0.depth,0,W0,I0,J0.data);else if(B.isFramebufferTexture){if(K0)if(j)$.texStorage2D(J.TEXTURE_2D,w0,p0,J0.width,J0.height);else{let{width:o,height:a}=J0;for(let _0=0;_0<w0;_0++)$.texImage2D(J.TEXTURE_2D,_0,p0,o,a,0,W0,I0,null),o>>=1,a>>=1}}else if(r0.length>0){if(j&&K0){let o=u0(r0[0]);$.texStorage2D(J.TEXTURE_2D,w0,p0,o.width,o.height)}for(let o=0,a=r0.length;o<a;o++)if(M0=r0[o],j){if(X0)$.texSubImage2D(J.TEXTURE_2D,o,0,0,W0,I0,M0)}else $.texImage2D(J.TEXTURE_2D,o,p0,W0,I0,M0);B.generateMipmaps=!1}else if(j){if(K0){let o=u0(J0);$.texStorage2D(J.TEXTURE_2D,w0,p0,o.width,o.height)}if(X0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,W0,I0,J0)}else $.texImage2D(J.TEXTURE_2D,0,p0,W0,I0,J0);if(O(B))F(n);if(z0.__version=m.version,B.onUpdate)B.onUpdate(B)}C.__version=B.version}function B0(C,B,f){if(B.image.length!==6)return;let n=XJ(C,B),t=B.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+f);let m=Z.get(t);if(t.version!==m.__version||n===!0){$.activeTexture(J.TEXTURE0+f);let z0=e0.getPrimaries(e0.workingColorSpace),O0=B.colorSpace===J7?null:e0.getPrimaries(B.colorSpace),S0=B.colorSpace===J7||z0===O0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,S0);let b0=B.isCompressedTexture||B.image[0].isCompressedTexture,J0=B.image[0]&&B.image[0].isDataTexture,W0=[];for(let a=0;a<6;a++){if(!b0&&!J0)W0[a]=k(B.image[a],!0,W.maxCubemapSize);else W0[a]=J0?B.image[a].image:B.image[a];W0[a]=Y0(B,W0[a])}let I0=W0[0],p0=H.convert(B.format,B.colorSpace),M0=H.convert(B.type),r0=L(B.internalFormat,p0,M0,B.colorSpace),j=B.isVideoTexture!==!0,K0=m.__version===void 0||n===!0,X0=t.dataReady,w0=A(B,I0);H0(J.TEXTURE_CUBE_MAP,B);let o;if(b0){if(j&&K0)$.texStorage2D(J.TEXTURE_CUBE_MAP,w0,r0,I0.width,I0.height);for(let a=0;a<6;a++){o=W0[a].mipmaps;for(let _0=0;_0<o.length;_0++){let m0=o[_0];if(B.format!==x9)if(p0!==null)if(j){if(X0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0,0,0,m0.width,m0.height,p0,m0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0,r0,m0.width,m0.height,0,m0.data);else E0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(j){if(X0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0,0,0,m0.width,m0.height,p0,M0,m0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0,r0,m0.width,m0.height,0,p0,M0,m0.data)}}}else{if(o=B.mipmaps,j&&K0){if(o.length>0)w0++;let a=u0(W0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,w0,r0,a.width,a.height)}for(let a=0;a<6;a++)if(J0){if(j){if(X0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,W0[a].width,W0[a].height,p0,M0,W0[a].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,r0,W0[a].width,W0[a].height,0,p0,M0,W0[a].data);for(let _0=0;_0<o.length;_0++){let RJ=o[_0].image[a].image;if(j){if(X0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0+1,0,0,RJ.width,RJ.height,p0,M0,RJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0+1,r0,RJ.width,RJ.height,0,p0,M0,RJ.data)}}else{if(j){if(X0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,p0,M0,W0[a])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,r0,p0,M0,W0[a]);for(let _0=0;_0<o.length;_0++){let m0=o[_0];if(j){if(X0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0+1,0,0,p0,M0,m0.image[a])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,_0+1,r0,p0,M0,m0.image[a])}}}if(O(B))F(J.TEXTURE_CUBE_MAP);if(m.__version=t.version,B.onUpdate)B.onUpdate(B)}C.__version=B.version}function N0(C,B,f,n,t,m){let z0=H.convert(f.format,f.colorSpace),O0=H.convert(f.type),S0=L(f.internalFormat,z0,O0,f.colorSpace),b0=Z.get(B),J0=Z.get(f);if(J0.__renderTarget=B,!b0.__hasExternalTextures){let W0=Math.max(1,B.width>>m),I0=Math.max(1,B.height>>m);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,m,S0,W0,I0,B.depth,0,z0,O0,null);else $.texImage2D(t,m,S0,W0,I0,0,z0,O0,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),q0(B))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,n,t,J0.__webglTexture,0,x0(B));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,n,t,J0.__webglTexture,m);$.bindFramebuffer(J.FRAMEBUFFER,null)}function f0(C,B,f){if(J.bindRenderbuffer(J.RENDERBUFFER,C),B.depthBuffer){let n=B.depthTexture,t=n&&n.isDepthTexture?n.type:null,m=V(B.stencilBuffer,t),z0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(q0(B))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,x0(B),m,B.width,B.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,x0(B),m,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,m,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,z0,J.RENDERBUFFER,C)}else{let n=B.textures;for(let t=0;t<n.length;t++){let m=n[t],z0=H.convert(m.format,m.colorSpace),O0=H.convert(m.type),S0=L(m.internalFormat,z0,O0,m.colorSpace);if(q0(B))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,x0(B),S0,B.width,B.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,x0(B),S0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,S0,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function $J(C,B,f){let n=B.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let t=Z.get(B.depthTexture);if(t.__renderTarget=B,!t.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0;if(n){if(t.__webglInit===void 0)t.__webglInit=!0,B.depthTexture.addEventListener("dispose",w);if(t.__webglTexture===void 0){t.__webglTexture=J.createTexture(),$.bindTexture(J.TEXTURE_CUBE_MAP,t.__webglTexture),H0(J.TEXTURE_CUBE_MAP,B.depthTexture);let b0=H.convert(B.depthTexture.format),J0=H.convert(B.depthTexture.type),W0;if(B.depthTexture.format===t8)W0=J.DEPTH_COMPONENT24;else if(B.depthTexture.format===e8)W0=J.DEPTH24_STENCIL8;for(let I0=0;I0<6;I0++)J.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,0,W0,B.width,B.height,0,b0,J0,null)}}else c(B.depthTexture,0);let m=t.__webglTexture,z0=x0(B),O0=n?J.TEXTURE_CUBE_MAP_POSITIVE_X+f:J.TEXTURE_2D,S0=B.depthTexture.format===e8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(B.depthTexture.format===t8)if(q0(B))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,S0,O0,m,0,z0);else J.framebufferTexture2D(J.FRAMEBUFFER,S0,O0,m,0);else if(B.depthTexture.format===e8)if(q0(B))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,S0,O0,m,0,z0);else J.framebufferTexture2D(J.FRAMEBUFFER,S0,O0,m,0);else throw Error("Unknown depthTexture format")}function c0(C){let B=Z.get(C),f=C.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==C.depthTexture){let n=C.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(n){let t=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,n.removeEventListener("dispose",t)};n.addEventListener("dispose",t),B.__depthDisposeCallback=t}B.__boundDepthTexture=n}if(C.depthTexture&&!B.__autoAllocateDepthBuffer)if(f)for(let n=0;n<6;n++)$J(B.__webglFramebuffer[n],C,n);else{let n=C.texture.mipmaps;if(n&&n.length>0)$J(B.__webglFramebuffer[0],C,0);else $J(B.__webglFramebuffer,C,0)}else if(f){B.__webglDepthbuffer=[];for(let n=0;n<6;n++)if($.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[n]),B.__webglDepthbuffer[n]===void 0)B.__webglDepthbuffer[n]=J.createRenderbuffer(),f0(B.__webglDepthbuffer[n],C,!1);else{let t=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,m=B.__webglDepthbuffer[n];J.bindRenderbuffer(J.RENDERBUFFER,m),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,m)}}else{let n=C.texture.mipmaps;if(n&&n.length>0)$.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer);if(B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),f0(B.__webglDepthbuffer,C,!1);else{let t=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,m=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,m),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,m)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function s0(C,B,f){let n=Z.get(C);if(B!==void 0)N0(n.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(f!==void 0)c0(C)}function r(C){let B=C.texture,f=Z.get(C),n=Z.get(B);C.addEventListener("dispose",I);let t=C.textures,m=C.isWebGLCubeRenderTarget===!0,z0=t.length>1;if(!z0){if(n.__webglTexture===void 0)n.__webglTexture=J.createTexture();n.__version=B.version,Y.memory.textures++}if(m){f.__webglFramebuffer=[];for(let O0=0;O0<6;O0++)if(B.mipmaps&&B.mipmaps.length>0){f.__webglFramebuffer[O0]=[];for(let S0=0;S0<B.mipmaps.length;S0++)f.__webglFramebuffer[O0][S0]=J.createFramebuffer()}else f.__webglFramebuffer[O0]=J.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){f.__webglFramebuffer=[];for(let O0=0;O0<B.mipmaps.length;O0++)f.__webglFramebuffer[O0]=J.createFramebuffer()}else f.__webglFramebuffer=J.createFramebuffer();if(z0)for(let O0=0,S0=t.length;O0<S0;O0++){let b0=Z.get(t[O0]);if(b0.__webglTexture===void 0)b0.__webglTexture=J.createTexture(),Y.memory.textures++}if(C.samples>0&&q0(C)===!1){f.__webglMultisampledFramebuffer=J.createFramebuffer(),f.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,f.__webglMultisampledFramebuffer);for(let O0=0;O0<t.length;O0++){let S0=t[O0];f.__webglColorRenderbuffer[O0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,f.__webglColorRenderbuffer[O0]);let b0=H.convert(S0.format,S0.colorSpace),J0=H.convert(S0.type),W0=L(S0.internalFormat,b0,J0,S0.colorSpace,C.isXRRenderTarget===!0),I0=x0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,I0,W0,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,f.__webglColorRenderbuffer[O0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)f.__webglDepthRenderbuffer=J.createRenderbuffer(),f0(f.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(m){$.bindTexture(J.TEXTURE_CUBE_MAP,n.__webglTexture),H0(J.TEXTURE_CUBE_MAP,B);for(let O0=0;O0<6;O0++)if(B.mipmaps&&B.mipmaps.length>0)for(let S0=0;S0<B.mipmaps.length;S0++)N0(f.__webglFramebuffer[O0][S0],C,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,S0);else N0(f.__webglFramebuffer[O0],C,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0);if(O(B))F(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(z0){for(let O0=0,S0=t.length;O0<S0;O0++){let b0=t[O0],J0=Z.get(b0),W0=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)W0=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(W0,J0.__webglTexture),H0(W0,b0),N0(f.__webglFramebuffer,C,b0,J.COLOR_ATTACHMENT0+O0,W0,0),O(b0))F(W0)}$.unbindTexture()}else{let O0=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)O0=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(O0,n.__webglTexture),H0(O0,B),B.mipmaps&&B.mipmaps.length>0)for(let S0=0;S0<B.mipmaps.length;S0++)N0(f.__webglFramebuffer[S0],C,B,J.COLOR_ATTACHMENT0,O0,S0);else N0(f.__webglFramebuffer,C,B,J.COLOR_ATTACHMENT0,O0,0);if(O(B))F(O0);$.unbindTexture()}if(C.depthBuffer)c0(C)}function Z0(C){let B=C.textures;for(let f=0,n=B.length;f<n;f++){let t=B[f];if(O(t)){let m=D(C),z0=Z.get(t).__webglTexture;$.bindTexture(m,z0),F(m),$.unbindTexture()}}}let e=[],k0=[];function T(C){if(C.samples>0){if(q0(C)===!1){let{textures:B,width:f,height:n}=C,t=J.COLOR_BUFFER_BIT,m=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,z0=Z.get(C),O0=B.length>1;if(O0)for(let b0=0;b0<B.length;b0++)$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,z0.__webglMultisampledFramebuffer);let S0=C.texture.mipmaps;if(S0&&S0.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglFramebuffer);for(let b0=0;b0<B.length;b0++){if(C.resolveDepthBuffer){if(C.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(O0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,z0.__webglColorRenderbuffer[b0]);let J0=Z.get(B[b0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,J0,0)}if(J.blitFramebuffer(0,0,f,n,0,0,f,n,t,J.NEAREST),X===!0){if(e.length=0,k0.length=0,e.push(J.COLOR_ATTACHMENT0+b0),C.depthBuffer&&C.resolveDepthBuffer===!1)e.push(m),k0.push(m),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,k0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,e)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),O0)for(let b0=0;b0<B.length;b0++){$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.RENDERBUFFER,z0.__webglColorRenderbuffer[b0]);let J0=Z.get(B[b0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,z0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.TEXTURE_2D,J0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,z0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&X){let B=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function x0(C){return Math.min(W.maxSamples,C.samples)}function q0(C){let B=Z.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function g0(C){let B=Y.render.frame;if(G.get(C)!==B)G.set(C,B),C.update()}function Y0(C,B){let{colorSpace:f,format:n,type:t}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return B;if(f!==sJ&&f!==J7)if(e0.getTransfer(f)===OJ){if(n!==x9||t!==w9)E0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else j0("WebGLTextures: Unsupported texture color space:",f);return B}function u0(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)U.width=C.naturalWidth||C.width,U.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)U.width=C.displayWidth,U.height=C.displayHeight;else U.width=C.width,U.height=C.height;return U}this.allocateTextureUnit=u,this.resetTextureUnits=h,this.setTexture2D=c,this.setTexture2DArray=x,this.setTexture3D=l,this.setTextureCube=Q0,this.rebindTextures=s0,this.setupRenderTarget=r,this.updateRenderTargetMipmap=Z0,this.updateMultisampleRenderTarget=T,this.setupDepthRenderbuffer=c0,this.setupFrameBufferTexture=N0,this.useMultisampledRTT=q0,this.isReversedDepthBuffer=function(){return $.buffers.depth.getReversed()}}function CR(J,Q){function $(Z,W=J7){let H,Y=e0.getTransfer(W);if(Z===w9)return J.UNSIGNED_BYTE;if(Z===tZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===eZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===nK)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===sK)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===mK)return J.BYTE;if(Z===cK)return J.SHORT;if(Z===I6)return J.UNSIGNED_SHORT;if(Z===rZ)return J.INT;if(Z===z8)return J.UNSIGNED_INT;if(Z===Q8)return J.FLOAT;if(Z===$8)return J.HALF_FLOAT;if(Z===iK)return J.ALPHA;if(Z===oK)return J.RGB;if(Z===x9)return J.RGBA;if(Z===t8)return J.DEPTH_COMPONENT;if(Z===e8)return J.DEPTH_STENCIL;if(Z===aK)return J.RED;if(Z===JW)return J.RED_INTEGER;if(Z===m7)return J.RG;if(Z===QW)return J.RG_INTEGER;if(Z===$W)return J.RGBA_INTEGER;if(Z===tQ||Z===eQ||Z===J$||Z===Q$)if(Y===OJ)if(H=Q.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(Z===tQ)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===eQ)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===J$)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===Q$)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=Q.get("WEBGL_compressed_texture_s3tc"),H!==null){if(Z===tQ)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===eQ)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===J$)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===Q$)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===ZW||Z===WW||Z===HW||Z===YW)if(H=Q.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(Z===ZW)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===WW)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===HW)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===YW)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===KW||Z===XW||Z===UW||Z===GW||Z===qW||Z===EW||Z===NW)if(H=Q.get("WEBGL_compressed_texture_etc"),H!==null){if(Z===KW||Z===XW)return Y===OJ?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(Z===UW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC;if(Z===GW)return H.COMPRESSED_R11_EAC;if(Z===qW)return H.COMPRESSED_SIGNED_R11_EAC;if(Z===EW)return H.COMPRESSED_RG11_EAC;if(Z===NW)return H.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===FW||Z===OW||Z===RW||Z===kW||Z===LW||Z===DW||Z===MW||Z===VW||Z===BW||Z===zW||Z===CW||Z===wW||Z===IW||Z===_W)if(H=Q.get("WEBGL_compressed_texture_astc"),H!==null){if(Z===FW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===OW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===RW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===kW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===LW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===DW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===MW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===VW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===BW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===zW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===CW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===wW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===IW)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===_W)return Y===OJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===PW||Z===AW||Z===TW)if(H=Q.get("EXT_texture_compression_bptc"),H!==null){if(Z===PW)return Y===OJ?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===AW)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===TW)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===SW||Z===jW||Z===yW||Z===vW)if(H=Q.get("EXT_texture_compression_rgtc"),H!==null){if(Z===SW)return H.COMPRESSED_RED_RGTC1_EXT;if(Z===jW)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===yW)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===vW)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===u7)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var wR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IR=`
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

}`;class $G{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new E$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new X9({vertexShader:wR,fragmentShader:IR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new KJ(new a7(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZG extends I9{constructor(J,Q){super();let $=this,Z=null,W=1,H=null,Y="local-floor",K=1,X=null,U=null,G=null,E=null,q=null,N=null,R=typeof XRWebGLBinding<"u",k=new $G,O={},F=Q.getContextAttributes(),D=null,L=null,V=[],A=[],w=new s,I=null,M=new _J;M.viewport=new FJ;let _=new _J;_.viewport=new FJ;let b=[M,_],S=new MH,h=null,u=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let G0=V[i];if(G0===void 0)G0=new j6,V[i]=G0;return G0.getTargetRaySpace()},this.getControllerGrip=function(i){let G0=V[i];if(G0===void 0)G0=new j6,V[i]=G0;return G0.getGripSpace()},this.getHand=function(i){let G0=V[i];if(G0===void 0)G0=new j6,V[i]=G0;return G0.getHandSpace()};function v(i){let G0=A.indexOf(i.inputSource);if(G0===-1)return;let B0=V[G0];if(B0!==void 0)B0.update(i.inputSource,i.frame,X||H),B0.dispatchEvent({type:i.type,data:i.inputSource})}function c(){Z.removeEventListener("select",v),Z.removeEventListener("selectstart",v),Z.removeEventListener("selectend",v),Z.removeEventListener("squeeze",v),Z.removeEventListener("squeezestart",v),Z.removeEventListener("squeezeend",v),Z.removeEventListener("end",c),Z.removeEventListener("inputsourceschange",x);for(let i=0;i<V.length;i++){let G0=A[i];if(G0===null)continue;A[i]=null,V[i].disconnect(G0)}h=null,u=null,k.reset();for(let i in O)delete O[i];J.setRenderTarget(D),q=null,E=null,G=null,Z=null,L=null,YJ.stop(),$.isPresenting=!1,J.setPixelRatio(I),J.setSize(w.width,w.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(W=i,$.isPresenting===!0)E0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(Y=i,$.isPresenting===!0)E0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||H},this.setReferenceSpace=function(i){X=i},this.getBaseLayer=function(){return E!==null?E:q},this.getBinding=function(){if(G===null&&R)G=new XRWebGLBinding(Z,Q);return G},this.getFrame=function(){return N},this.getSession=function(){return Z},this.setSession=async function(i){if(Z=i,Z!==null){if(D=J.getRenderTarget(),Z.addEventListener("select",v),Z.addEventListener("selectstart",v),Z.addEventListener("selectend",v),Z.addEventListener("squeeze",v),Z.addEventListener("squeezestart",v),Z.addEventListener("squeezeend",v),Z.addEventListener("end",c),Z.addEventListener("inputsourceschange",x),F.xrCompatible!==!0)await Q.makeXRCompatible();if(I=J.getPixelRatio(),J.getSize(w),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let B0={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:W};q=new XRWebGLLayer(Z,Q,B0),Z.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),L=new tJ(q.framebufferWidth,q.framebufferHeight,{format:x9,type:w9,colorSpace:J.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1})}else{let B0=null,N0=null,f0=null;if(F.depth)f0=F.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,B0=F.stencil?e8:t8,N0=F.stencil?u7:z8;let $J={colorFormat:Q.RGBA8,depthFormat:f0,scaleFactor:W};G=this.getBinding(),E=G.createProjectionLayer($J),Z.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),L=new tJ(E.textureWidth,E.textureHeight,{format:x9,type:w9,depthTexture:new Z7(E.textureWidth,E.textureHeight,N0,void 0,void 0,void 0,void 0,void 0,void 0,B0),stencilBuffer:F.stencil,colorSpace:J.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(K),X=null,H=await Z.requestReferenceSpace(Y),YJ.setContext(Z),YJ.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return k.getDepthTexture()};function x(i){for(let G0=0;G0<i.removed.length;G0++){let B0=i.removed[G0],N0=A.indexOf(B0);if(N0>=0)A[N0]=null,V[N0].disconnect(B0)}for(let G0=0;G0<i.added.length;G0++){let B0=i.added[G0],N0=A.indexOf(B0);if(N0===-1){for(let $J=0;$J<V.length;$J++)if($J>=A.length){A.push(B0),N0=$J;break}else if(A[$J]===null){A[$J]=B0,N0=$J;break}if(N0===-1)break}let f0=V[N0];if(f0)f0.connect(B0)}}let l=new P,Q0=new P;function $0(i,G0,B0){l.setFromMatrixPosition(G0.matrixWorld),Q0.setFromMatrixPosition(B0.matrixWorld);let N0=l.distanceTo(Q0),f0=G0.projectionMatrix.elements,$J=B0.projectionMatrix.elements,c0=f0[14]/(f0[10]-1),s0=f0[14]/(f0[10]+1),r=(f0[9]+1)/f0[5],Z0=(f0[9]-1)/f0[5],e=(f0[8]-1)/f0[0],k0=($J[8]+1)/$J[0],T=c0*e,x0=c0*k0,q0=N0/(-e+k0),g0=q0*-e;if(G0.matrixWorld.decompose(i.position,i.quaternion,i.scale),i.translateX(g0),i.translateZ(q0),i.matrixWorld.compose(i.position,i.quaternion,i.scale),i.matrixWorldInverse.copy(i.matrixWorld).invert(),f0[10]===-1)i.projectionMatrix.copy(G0.projectionMatrix),i.projectionMatrixInverse.copy(G0.projectionMatrixInverse);else{let Y0=c0+q0,u0=s0+q0,C=T-g0,B=x0+(N0-g0),f=r*s0/u0*Y0,n=Z0*s0/u0*Y0;i.projectionMatrix.makePerspective(C,B,f,n,Y0,u0),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}}function U0(i,G0){if(G0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(G0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if(Z===null)return;let{near:G0,far:B0}=i;if(k.texture!==null){if(k.depthNear>0)G0=k.depthNear;if(k.depthFar>0)B0=k.depthFar}if(S.near=_.near=M.near=G0,S.far=_.far=M.far=B0,h!==S.near||u!==S.far)Z.updateRenderState({depthNear:S.near,depthFar:S.far}),h=S.near,u=S.far;S.layers.mask=i.layers.mask|6,M.layers.mask=S.layers.mask&-5,_.layers.mask=S.layers.mask&-3;let N0=i.parent,f0=S.cameras;U0(S,N0);for(let $J=0;$J<f0.length;$J++)U0(f0[$J],N0);if(f0.length===2)$0(S,M,_);else S.projectionMatrix.copy(M.projectionMatrix);P0(i,S,N0)};function P0(i,G0,B0){if(B0===null)i.matrix.copy(G0.matrixWorld);else i.matrix.copy(B0.matrixWorld),i.matrix.invert(),i.matrix.multiply(G0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(G0.projectionMatrix),i.projectionMatrixInverse.copy(G0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=i8*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return S},this.getFoveation=function(){if(E===null&&q===null)return;return K},this.setFoveation=function(i){if(K=i,E!==null)E.fixedFoveation=i;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=i},this.hasDepthSensing=function(){return k.texture!==null},this.getDepthSensingMesh=function(){return k.getMesh(S)},this.getCameraTexture=function(i){return O[i]};let H0=null;function XJ(i,G0){if(U=G0.getViewerPose(X||H),N=G0,U!==null){let B0=U.views;if(q!==null)J.setRenderTargetFramebuffer(L,q.framebuffer),J.setRenderTarget(L);let N0=!1;if(B0.length!==S.cameras.length)S.cameras.length=0,N0=!0;for(let s0=0;s0<B0.length;s0++){let r=B0[s0],Z0=null;if(q!==null)Z0=q.getViewport(r);else{let k0=G.getViewSubImage(E,r);if(Z0=k0.viewport,s0===0)J.setRenderTargetTextures(L,k0.colorTexture,k0.depthStencilTexture),J.setRenderTarget(L)}let e=b[s0];if(e===void 0)e=new _J,e.layers.enable(s0),e.viewport=new FJ,b[s0]=e;if(e.matrix.fromArray(r.transform.matrix),e.matrix.decompose(e.position,e.quaternion,e.scale),e.projectionMatrix.fromArray(r.projectionMatrix),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.viewport.set(Z0.x,Z0.y,Z0.width,Z0.height),s0===0)S.matrix.copy(e.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale);if(N0===!0)S.cameras.push(e)}let f0=Z.enabledFeatures;if(f0&&f0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&R){G=$.getBinding();let s0=G.getDepthInformation(B0[0]);if(s0&&s0.isValid&&s0.texture)k.init(s0,Z.renderState)}if(f0&&f0.includes("camera-access")&&R){J.state.unbindTexture(),G=$.getBinding();for(let s0=0;s0<B0.length;s0++){let r=B0[s0].camera;if(r){let Z0=O[r];if(!Z0)Z0=new E$,O[r]=Z0;let e=G.getCameraImage(r);Z0.sourceTexture=e}}}}for(let B0=0;B0<V.length;B0++){let N0=A[B0],f0=V[B0];if(N0!==null&&f0!==void 0)f0.update(N0,G0,X||H)}if(H0)H0(i,G0);if(G0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:G0});N=null}let YJ=new nU;YJ.setAnimationLoop(XJ),this.setAnimationLoop=function(i){H0=i},this.dispose=function(){}}}var K7=new H9,_R=new h0;function PR(J,Q){function $(O,F){if(O.matrixAutoUpdate===!0)O.updateMatrix();F.value.copy(O.matrix)}function Z(O,F){if(F.color.getRGB(O.fogColor.value,$H(J)),F.isFog)O.fogNear.value=F.near,O.fogFar.value=F.far;else if(F.isFogExp2)O.fogDensity.value=F.density}function W(O,F,D,L,V){if(F.isMeshBasicMaterial)H(O,F);else if(F.isMeshLambertMaterial){if(H(O,F),F.envMap)O.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshToonMaterial)H(O,F),E(O,F);else if(F.isMeshPhongMaterial){if(H(O,F),G(O,F),F.envMap)O.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshStandardMaterial){if(H(O,F),q(O,F),F.isMeshPhysicalMaterial)N(O,F,V)}else if(F.isMeshMatcapMaterial)H(O,F),R(O,F);else if(F.isMeshDepthMaterial)H(O,F);else if(F.isMeshDistanceMaterial)H(O,F),k(O,F);else if(F.isMeshNormalMaterial)H(O,F);else if(F.isLineBasicMaterial){if(Y(O,F),F.isLineDashedMaterial)K(O,F)}else if(F.isPointsMaterial)X(O,F,D,L);else if(F.isSpriteMaterial)U(O,F);else if(F.isShadowMaterial)O.color.value.copy(F.color),O.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function H(O,F){if(O.opacity.value=F.opacity,F.color)O.diffuse.value.copy(F.color);if(F.emissive)O.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)O.map.value=F.map,$(F.map,O.mapTransform);if(F.alphaMap)O.alphaMap.value=F.alphaMap,$(F.alphaMap,O.alphaMapTransform);if(F.bumpMap){if(O.bumpMap.value=F.bumpMap,$(F.bumpMap,O.bumpMapTransform),O.bumpScale.value=F.bumpScale,F.side===uJ)O.bumpScale.value*=-1}if(F.normalMap){if(O.normalMap.value=F.normalMap,$(F.normalMap,O.normalMapTransform),O.normalScale.value.copy(F.normalScale),F.side===uJ)O.normalScale.value.negate()}if(F.displacementMap)O.displacementMap.value=F.displacementMap,$(F.displacementMap,O.displacementMapTransform),O.displacementScale.value=F.displacementScale,O.displacementBias.value=F.displacementBias;if(F.emissiveMap)O.emissiveMap.value=F.emissiveMap,$(F.emissiveMap,O.emissiveMapTransform);if(F.specularMap)O.specularMap.value=F.specularMap,$(F.specularMap,O.specularMapTransform);if(F.alphaTest>0)O.alphaTest.value=F.alphaTest;let D=Q.get(F),L=D.envMap,V=D.envMapRotation;if(L){if(O.envMap.value=L,K7.copy(V),K7.x*=-1,K7.y*=-1,K7.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)K7.y*=-1,K7.z*=-1;O.envMapRotation.value.setFromMatrix4(_R.makeRotationFromEuler(K7)),O.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,O.reflectivity.value=F.reflectivity,O.ior.value=F.ior,O.refractionRatio.value=F.refractionRatio}if(F.lightMap)O.lightMap.value=F.lightMap,O.lightMapIntensity.value=F.lightMapIntensity,$(F.lightMap,O.lightMapTransform);if(F.aoMap)O.aoMap.value=F.aoMap,O.aoMapIntensity.value=F.aoMapIntensity,$(F.aoMap,O.aoMapTransform)}function Y(O,F){if(O.diffuse.value.copy(F.color),O.opacity.value=F.opacity,F.map)O.map.value=F.map,$(F.map,O.mapTransform)}function K(O,F){O.dashSize.value=F.dashSize,O.totalSize.value=F.dashSize+F.gapSize,O.scale.value=F.scale}function X(O,F,D,L){if(O.diffuse.value.copy(F.color),O.opacity.value=F.opacity,O.size.value=F.size*D,O.scale.value=L*0.5,F.map)O.map.value=F.map,$(F.map,O.uvTransform);if(F.alphaMap)O.alphaMap.value=F.alphaMap,$(F.alphaMap,O.alphaMapTransform);if(F.alphaTest>0)O.alphaTest.value=F.alphaTest}function U(O,F){if(O.diffuse.value.copy(F.color),O.opacity.value=F.opacity,O.rotation.value=F.rotation,F.map)O.map.value=F.map,$(F.map,O.mapTransform);if(F.alphaMap)O.alphaMap.value=F.alphaMap,$(F.alphaMap,O.alphaMapTransform);if(F.alphaTest>0)O.alphaTest.value=F.alphaTest}function G(O,F){O.specular.value.copy(F.specular),O.shininess.value=Math.max(F.shininess,0.0001)}function E(O,F){if(F.gradientMap)O.gradientMap.value=F.gradientMap}function q(O,F){if(O.metalness.value=F.metalness,F.metalnessMap)O.metalnessMap.value=F.metalnessMap,$(F.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=F.roughness,F.roughnessMap)O.roughnessMap.value=F.roughnessMap,$(F.roughnessMap,O.roughnessMapTransform);if(F.envMap)O.envMapIntensity.value=F.envMapIntensity}function N(O,F,D){if(O.ior.value=F.ior,F.sheen>0){if(O.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),O.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)O.sheenColorMap.value=F.sheenColorMap,$(F.sheenColorMap,O.sheenColorMapTransform);if(F.sheenRoughnessMap)O.sheenRoughnessMap.value=F.sheenRoughnessMap,$(F.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(O.clearcoat.value=F.clearcoat,O.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)O.clearcoatMap.value=F.clearcoatMap,$(F.clearcoatMap,O.clearcoatMapTransform);if(F.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,$(F.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(O.clearcoatNormalMap.value=F.clearcoatNormalMap,$(F.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===uJ)O.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)O.dispersion.value=F.dispersion;if(F.iridescence>0){if(O.iridescence.value=F.iridescence,O.iridescenceIOR.value=F.iridescenceIOR,O.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],O.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)O.iridescenceMap.value=F.iridescenceMap,$(F.iridescenceMap,O.iridescenceMapTransform);if(F.iridescenceThicknessMap)O.iridescenceThicknessMap.value=F.iridescenceThicknessMap,$(F.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(F.transmission>0){if(O.transmission.value=F.transmission,O.transmissionSamplerMap.value=D.texture,O.transmissionSamplerSize.value.set(D.width,D.height),F.transmissionMap)O.transmissionMap.value=F.transmissionMap,$(F.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=F.thickness,F.thicknessMap)O.thicknessMap.value=F.thicknessMap,$(F.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=F.attenuationDistance,O.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(O.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)O.anisotropyMap.value=F.anisotropyMap,$(F.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=F.specularIntensity,O.specularColor.value.copy(F.specularColor),F.specularColorMap)O.specularColorMap.value=F.specularColorMap,$(F.specularColorMap,O.specularColorMapTransform);if(F.specularIntensityMap)O.specularIntensityMap.value=F.specularIntensityMap,$(F.specularIntensityMap,O.specularIntensityMapTransform)}function R(O,F){if(F.matcap)O.matcap.value=F.matcap}function k(O,F){let D=Q.get(F).light;O.referencePosition.value.setFromMatrixPosition(D.matrixWorld),O.nearDistance.value=D.shadow.camera.near,O.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:W}}function AR(J,Q,$,Z){let W={},H={},Y=[],K=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(D,L){let V=L.program;Z.uniformBlockBinding(D,V)}function U(D,L){let V=W[D.id];if(V===void 0)R(D),V=G(D),W[D.id]=V,D.addEventListener("dispose",O);let A=L.program;Z.updateUBOMapping(D,A);let w=Q.render.frame;if(H[D.id]!==w)q(D),H[D.id]=w}function G(D){let L=E();D.__bindingPointIndex=L;let V=J.createBuffer(),A=D.__size,w=D.usage;return J.bindBuffer(J.UNIFORM_BUFFER,V),J.bufferData(J.UNIFORM_BUFFER,A,w),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,L,V),V}function E(){for(let D=0;D<K;D++)if(Y.indexOf(D)===-1)return Y.push(D),D;return j0("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function q(D){let L=W[D.id],V=D.uniforms,A=D.__cache;J.bindBuffer(J.UNIFORM_BUFFER,L);for(let w=0,I=V.length;w<I;w++){let M=Array.isArray(V[w])?V[w]:[V[w]];for(let _=0,b=M.length;_<b;_++){let S=M[_];if(N(S,w,_,A)===!0){let h=S.__offset,u=Array.isArray(S.value)?S.value:[S.value],v=0;for(let c=0;c<u.length;c++){let x=u[c],l=k(x);if(typeof x==="number"||typeof x==="boolean")S.__data[0]=x,J.bufferSubData(J.UNIFORM_BUFFER,h+v,S.__data);else if(x.isMatrix3)S.__data[0]=x.elements[0],S.__data[1]=x.elements[1],S.__data[2]=x.elements[2],S.__data[3]=0,S.__data[4]=x.elements[3],S.__data[5]=x.elements[4],S.__data[6]=x.elements[5],S.__data[7]=0,S.__data[8]=x.elements[6],S.__data[9]=x.elements[7],S.__data[10]=x.elements[8],S.__data[11]=0;else x.toArray(S.__data,v),v+=l.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,h,S.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(D,L,V,A){let w=D.value,I=L+"_"+V;if(A[I]===void 0){if(typeof w==="number"||typeof w==="boolean")A[I]=w;else A[I]=w.clone();return!0}else{let M=A[I];if(typeof w==="number"||typeof w==="boolean"){if(M!==w)return A[I]=w,!0}else if(M.equals(w)===!1)return M.copy(w),!0}return!1}function R(D){let L=D.uniforms,V=0,A=16;for(let I=0,M=L.length;I<M;I++){let _=Array.isArray(L[I])?L[I]:[L[I]];for(let b=0,S=_.length;b<S;b++){let h=_[b],u=Array.isArray(h.value)?h.value:[h.value];for(let v=0,c=u.length;v<c;v++){let x=u[v],l=k(x),Q0=V%A,$0=Q0%l.boundary,U0=Q0+$0;if(V+=$0,U0!==0&&A-U0<l.storage)V+=A-U0;h.__data=new Float32Array(l.storage/Float32Array.BYTES_PER_ELEMENT),h.__offset=V,V+=l.storage}}}let w=V%A;if(w>0)V+=A-w;return D.__size=V,D.__cache={},this}function k(D){let L={boundary:0,storage:0};if(typeof D==="number"||typeof D==="boolean")L.boundary=4,L.storage=4;else if(D.isVector2)L.boundary=8,L.storage=8;else if(D.isVector3||D.isColor)L.boundary=16,L.storage=12;else if(D.isVector4)L.boundary=16,L.storage=16;else if(D.isMatrix3)L.boundary=48,L.storage=48;else if(D.isMatrix4)L.boundary=64,L.storage=64;else if(D.isTexture)E0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else E0("WebGLRenderer: Unsupported uniform value type.",D);return L}function O(D){let L=D.target;L.removeEventListener("dispose",O);let V=Y.indexOf(L.__bindingPointIndex);Y.splice(V,1),J.deleteBuffer(W[L.id]),delete W[L.id],delete H[L.id]}function F(){for(let D in W)J.deleteBuffer(W[D]);Y=[],W={},H={}}return{bind:X,update:U,dispose:F}}var TR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p9=null;function SR(){if(p9===null)p9=new q9(TR,16,16,m7,$8),p9.name="DFG_LUT",p9.minFilter=fJ,p9.magFilter=fJ,p9.wrapS=l7,p9.wrapT=l7,p9.generateMipmaps=!1,p9.needsUpdate=!0;return p9}class jR{constructor(J={}){let{canvas:Q=YX(),context:$=null,depth:Z=!0,stencil:W=!1,alpha:H=!1,antialias:Y=!1,premultipliedAlpha:K=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:q=w9}=J;this.isWebGLRenderer=!0;let N;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=$.getContextAttributes().alpha}else N=H;let R=q,k=new Set([$W,QW,JW]),O=new Set([w9,z8,I6,u7,tZ,eZ]),F=new Uint32Array(4),D=new Int32Array(4),L=null,V=null,A=[],w=[],I=null;this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=z9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,_=!1;this._outputColorSpace=C8;let b=0,S=0,h=null,u=-1,v=null,c=new FJ,x=new FJ,l=null,Q0=new F0(0),$0=0,U0=Q.width,P0=Q.height,H0=1,XJ=null,YJ=null,i=new FJ(0,0,U0,P0),G0=new FJ(0,0,U0,P0),B0=!1,N0=new $7,f0=!1,$J=!1,c0=new h0,s0=new P,r=new FJ,Z0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},e=!1;function k0(){return h===null?H0:1}let T=$;function x0(z,y){return Q.getContext(z,y)}try{let z={alpha:!0,depth:Z,stencil:W,antialias:Y,premultipliedAlpha:K,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${GK}`);if(Q.addEventListener("webglcontextlost",a,!1),Q.addEventListener("webglcontextrestored",_0,!1),Q.addEventListener("webglcontextcreationerror",m0,!1),T===null){if(T=x0("webgl2",z),T===null)if(x0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(z){throw j0("WebGLRenderer: "+z.message),z}let q0,g0,Y0,u0,C,B,f,n,t,m,z0,O0,S0,b0,J0,W0,I0,p0,M0,r0,j,K0,X0;function w0(){if(q0=new g1(T),q0.init(),j=new CR(T,q0),g0=new S1(T,q0,J,j),Y0=new BR(T,q0),g0.reversedDepthBuffer&&E)Y0.buffers.depth.setReversed(!0);u0=new d1(T),C=new XR,B=new zR(T,q0,Y0,C,g0,j,u0),f=new x1(M),n=new sE(T),K0=new A1(T,n),t=new p1(T,n,u0,K0),m=new m1(T,t,n,K0,u0),p0=new u1(T,g0,B),J0=new j1(C),z0=new KR(M,f,q0,g0,K0,J0),O0=new PR(M,C),S0=new GR,b0=new RR(q0),I0=new P1(M,f,Y0,m,N,K),W0=new VR(M,m,g0),X0=new AR(T,u0,g0,Y0),M0=new T1(T,q0,u0),r0=new l1(T,q0,u0),u0.programs=z0.programs,M.capabilities=g0,M.extensions=q0,M.properties=C,M.renderLists=S0,M.shadowMap=W0,M.state=Y0,M.info=u0}if(w0(),R!==w9)I=new n1(R,Q.width,Q.height,Z,W);let o=new ZG(M,T);this.xr=o,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let z=q0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=q0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return H0},this.setPixelRatio=function(z){if(z===void 0)return;H0=z,this.setSize(U0,P0,!1)},this.getSize=function(z){return z.set(U0,P0)},this.setSize=function(z,y,d=!0){if(o.isPresenting){E0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(U0=z,P0=y,Q.width=Math.floor(z*H0),Q.height=Math.floor(y*H0),d===!0)Q.style.width=z+"px",Q.style.height=y+"px";if(I!==null)I.setSize(Q.width,Q.height);this.setViewport(0,0,z,y)},this.getDrawingBufferSize=function(z){return z.set(U0*H0,P0*H0).floor()},this.setDrawingBufferSize=function(z,y,d){U0=z,P0=y,H0=d,Q.width=Math.floor(z*d),Q.height=Math.floor(y*d),this.setViewport(0,0,z,y)},this.setEffects=function(z){if(R===w9){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let y=0;y<z.length;y++)if(z[y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(c)},this.getViewport=function(z){return z.copy(i)},this.setViewport=function(z,y,d,p){if(z.isVector4)i.set(z.x,z.y,z.z,z.w);else i.set(z,y,d,p);Y0.viewport(c.copy(i).multiplyScalar(H0).round())},this.getScissor=function(z){return z.copy(G0)},this.setScissor=function(z,y,d,p){if(z.isVector4)G0.set(z.x,z.y,z.z,z.w);else G0.set(z,y,d,p);Y0.scissor(x.copy(G0).multiplyScalar(H0).round())},this.getScissorTest=function(){return B0},this.setScissorTest=function(z){Y0.setScissorTest(B0=z)},this.setOpaqueSort=function(z){XJ=z},this.setTransparentSort=function(z){YJ=z},this.getClearColor=function(z){return z.copy(I0.getClearColor())},this.setClearColor=function(){I0.setClearColor(...arguments)},this.getClearAlpha=function(){return I0.getClearAlpha()},this.setClearAlpha=function(){I0.setClearAlpha(...arguments)},this.clear=function(z=!0,y=!0,d=!0){let p=0;if(z){let g=!1;if(h!==null){let L0=h.texture.format;g=k.has(L0)}if(g){let L0=h.texture.type,C0=O.has(L0),D0=I0.getClearColor(),A0=I0.getClearAlpha(),y0=D0.r,i0=D0.g,t0=D0.b;if(C0)F[0]=y0,F[1]=i0,F[2]=t0,F[3]=A0,T.clearBufferuiv(T.COLOR,0,F);else D[0]=y0,D[1]=i0,D[2]=t0,D[3]=A0,T.clearBufferiv(T.COLOR,0,D)}else p|=T.COLOR_BUFFER_BIT}if(y)p|=T.DEPTH_BUFFER_BIT;if(d)p|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(p!==0)T.clear(p)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",a,!1),Q.removeEventListener("webglcontextrestored",_0,!1),Q.removeEventListener("webglcontextcreationerror",m0,!1),I0.dispose(),S0.dispose(),b0.dispose(),C.dispose(),f.dispose(),m.dispose(),K0.dispose(),X0.dispose(),z0.dispose(),o.dispose(),o.removeEventListener("sessionstart",oH),o.removeEventListener("sessionend",aH),j8.stop()};function a(z){z.preventDefault(),k6("WebGLRenderer: Context Lost."),_=!0}function _0(){k6("WebGLRenderer: Context Restored."),_=!1;let z=u0.autoReset,y=W0.enabled,d=W0.autoUpdate,p=W0.needsUpdate,g=W0.type;w0(),u0.autoReset=z,W0.enabled=y,W0.autoUpdate=d,W0.needsUpdate=p,W0.type=g}function m0(z){j0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function RJ(z){let y=z.target;y.removeEventListener("dispose",RJ),UJ(y)}function UJ(z){u9(z),C.remove(z)}function u9(z){let y=C.get(z).programs;if(y!==void 0){if(y.forEach(function(d){z0.releaseProgram(d)}),z.isShaderMaterial)z0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,y,d,p,g,L0){if(y===null)y=Z0;let C0=g.isMesh&&g.matrixWorld.determinant()<0,D0=lG(z,y,d,p,g);Y0.setMaterial(p,C0);let A0=d.index,y0=1;if(p.wireframe===!0){if(A0=t.getWireframeAttribute(d),A0===void 0)return;y0=2}let i0=d.drawRange,t0=d.attributes.position,v0=i0.start*y0,GJ=(i0.start+i0.count)*y0;if(L0!==null)v0=Math.max(v0,L0.start*y0),GJ=Math.min(GJ,(L0.start+L0.count)*y0);if(A0!==null)v0=Math.max(v0,0),GJ=Math.min(GJ,A0.count);else if(t0!==void 0&&t0!==null)v0=Math.max(v0,0),GJ=Math.min(GJ,t0.count);let BJ=GJ-v0;if(BJ<0||BJ===1/0)return;K0.setup(g,p,D0,d,A0);let DJ,qJ=M0;if(A0!==null)DJ=n.get(A0),qJ=r0,qJ.setIndex(DJ);if(g.isMesh)if(p.wireframe===!0)Y0.setLineWidth(p.wireframeLinewidth*k0()),qJ.setMode(T.LINES);else qJ.setMode(T.TRIANGLES);else if(g.isLine){let gJ=p.linewidth;if(gJ===void 0)gJ=1;if(Y0.setLineWidth(gJ*k0()),g.isLineSegments)qJ.setMode(T.LINES);else if(g.isLineLoop)qJ.setMode(T.LINE_LOOP);else qJ.setMode(T.LINE_STRIP)}else if(g.isPoints)qJ.setMode(T.POINTS);else if(g.isSprite)qJ.setMode(T.TRIANGLES);if(g.isBatchedMesh)if(g._multiDrawInstances!==null)L6("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qJ.renderMultiDrawInstances(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount,g._multiDrawInstances);else if(!q0.get("WEBGL_multi_draw")){let{_multiDrawStarts:gJ,_multiDrawCounts:T0,_multiDrawCount:Q9}=g,HJ=A0?n.get(A0).bytesPerElement:1,O9=C.get(p).currentProgram.getUniforms();for(let P9=0;P9<Q9;P9++)O9.setValue(T,"_gl_DrawID",P9),qJ.render(gJ[P9]/HJ,T0[P9])}else qJ.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else if(g.isInstancedMesh)qJ.renderInstances(v0,BJ,g.count);else if(d.isInstancedBufferGeometry){let gJ=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,T0=Math.min(d.instanceCount,gJ);qJ.renderInstances(v0,BJ,T0)}else qJ.render(v0,BJ)};function _9(z,y,d){if(z.transparent===!0&&z.side===E9&&z.forceSinglePass===!1)z.side=uJ,z.needsUpdate=!0,JQ(z,y,d),z.side=B8,z.needsUpdate=!0,JQ(z,y,d),z.side=E9;else JQ(z,y,d)}this.compile=function(z,y,d=null){if(d===null)d=z;if(V=b0.get(d),V.init(y),w.push(V),d.traverseVisible(function(g){if(g.isLight&&g.layers.test(y.layers)){if(V.pushLight(g),g.castShadow)V.pushShadow(g)}}),z!==d)z.traverseVisible(function(g){if(g.isLight&&g.layers.test(y.layers)){if(V.pushLight(g),g.castShadow)V.pushShadow(g)}});V.setupLights();let p=new Set;return z.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;let L0=g.material;if(L0)if(Array.isArray(L0))for(let C0=0;C0<L0.length;C0++){let D0=L0[C0];_9(D0,d,g),p.add(D0)}else _9(L0,d,g),p.add(L0)}),V=w.pop(),p},this.compileAsync=function(z,y,d=null){let p=this.compile(z,y,d);return new Promise((g)=>{function L0(){if(p.forEach(function(C0){if(C.get(C0).currentProgram.isReady())p.delete(C0)}),p.size===0){g(z);return}setTimeout(L0,10)}if(q0.get("KHR_parallel_shader_compile")!==null)L0();else setTimeout(L0,10)})};let o$=null;function pG(z){if(o$)o$(z)}function oH(){j8.stop()}function aH(){j8.start()}let j8=new nU;if(j8.setAnimationLoop(pG),typeof self<"u")j8.setContext(self);this.setAnimationLoop=function(z){o$=z,o.setAnimationLoop(z),z===null?j8.stop():j8.start()},o.addEventListener("sessionstart",oH),o.addEventListener("sessionend",aH),this.render=function(z,y){if(y!==void 0&&y.isCamera!==!0){j0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;let d=o.enabled===!0&&o.isPresenting===!0,p=I!==null&&(h===null||d)&&I.begin(M,h);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(o.enabled===!0&&o.isPresenting===!0&&(I===null||I.isCompositing()===!1)){if(o.cameraAutoUpdate===!0)o.updateCamera(y);y=o.getCamera()}if(z.isScene===!0)z.onBeforeRender(M,z,y,h);if(V=b0.get(z,w.length),V.init(y),w.push(V),c0.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),N0.setFromProjectionMatrix(c0,gW,y.reversedDepth),$J=this.localClippingEnabled,f0=J0.init(this.clippingPlanes,$J),L=S0.get(z,A.length),L.init(),A.push(L),o.enabled===!0&&o.isPresenting===!0){let C0=M.xr.getDepthSensingMesh();if(C0!==null)a$(C0,y,-1/0,M.sortObjects)}if(a$(z,y,0,M.sortObjects),L.finish(),M.sortObjects===!0)L.sort(XJ,YJ);if(e=o.enabled===!1||o.isPresenting===!1||o.hasDepthSensing()===!1,e)I0.addToRenderList(L,z);if(this.info.render.frame++,f0===!0)J0.beginShadows();let g=V.state.shadowsArray;if(W0.render(g,z,y),f0===!0)J0.endShadows();if(this.info.autoReset===!0)this.info.reset();if((p&&I.hasRenderPass())===!1){let{opaque:C0,transmissive:D0}=L;if(V.setupLights(),y.isArrayCamera){let A0=y.cameras;if(D0.length>0)for(let y0=0,i0=A0.length;y0<i0;y0++){let t0=A0[y0];tH(C0,D0,z,t0)}if(e)I0.render(z);for(let y0=0,i0=A0.length;y0<i0;y0++){let t0=A0[y0];rH(L,z,t0,t0.viewport)}}else{if(D0.length>0)tH(C0,D0,z,y);if(e)I0.render(z);rH(L,z,y)}}if(h!==null&&S===0)B.updateMultisampleRenderTarget(h),B.updateRenderTargetMipmap(h);if(p)I.end(M);if(z.isScene===!0)z.onAfterRender(M,z,y);if(K0.resetDefaultState(),u=-1,v=null,w.pop(),w.length>0){if(V=w[w.length-1],f0===!0)J0.setGlobalState(M.clippingPlanes,V.state.camera)}else V=null;if(A.pop(),A.length>0)L=A[A.length-1];else L=null};function a$(z,y,d,p){if(z.visible===!1)return;if(z.layers.test(y.layers)){if(z.isGroup)d=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(y)}else if(z.isLight){if(V.pushLight(z),z.castShadow)V.pushShadow(z)}else if(z.isSprite){if(!z.frustumCulled||N0.intersectsSprite(z)){if(p)r.setFromMatrixPosition(z.matrixWorld).applyMatrix4(c0);let C0=m.update(z),D0=z.material;if(D0.visible)L.push(z,C0,D0,d,r.z,null)}}else if(z.isMesh||z.isLine||z.isPoints){if(!z.frustumCulled||N0.intersectsObject(z)){let C0=m.update(z),D0=z.material;if(p){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();r.copy(z.boundingSphere.center)}else{if(C0.boundingSphere===null)C0.computeBoundingSphere();r.copy(C0.boundingSphere.center)}r.applyMatrix4(z.matrixWorld).applyMatrix4(c0)}if(Array.isArray(D0)){let A0=C0.groups;for(let y0=0,i0=A0.length;y0<i0;y0++){let t0=A0[y0],v0=D0[t0.materialIndex];if(v0&&v0.visible)L.push(z,C0,v0,d,r.z,t0)}}else if(D0.visible)L.push(z,C0,D0,d,r.z,null)}}}let L0=z.children;for(let C0=0,D0=L0.length;C0<D0;C0++)a$(L0[C0],y,d,p)}function rH(z,y,d,p){let{opaque:g,transmissive:L0,transparent:C0}=z;if(V.setupLightsView(d),f0===!0)J0.setGlobalState(M.clippingPlanes,d);if(p)Y0.viewport(c.copy(p));if(g.length>0)e6(g,y,d);if(L0.length>0)e6(L0,y,d);if(C0.length>0)e6(C0,y,d);Y0.buffers.depth.setTest(!0),Y0.buffers.depth.setMask(!0),Y0.buffers.color.setMask(!0),Y0.setPolygonOffset(!1)}function tH(z,y,d,p){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(V.state.transmissionRenderTarget[p.id]===void 0){let v0=q0.has("EXT_color_buffer_half_float")||q0.has("EXT_color_buffer_float");V.state.transmissionRenderTarget[p.id]=new tJ(1,1,{generateMipmaps:!0,type:v0?$8:w9,minFilter:b9,samples:Math.max(4,g0.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:e0.workingColorSpace})}let L0=V.state.transmissionRenderTarget[p.id],C0=p.viewport||c;L0.setSize(C0.z*M.transmissionResolutionScale,C0.w*M.transmissionResolutionScale);let D0=M.getRenderTarget(),A0=M.getActiveCubeFace(),y0=M.getActiveMipmapLevel();if(M.setRenderTarget(L0),M.getClearColor(Q0),$0=M.getClearAlpha(),$0<1)M.setClearColor(16777215,0.5);if(M.clear(),e)I0.render(d);let i0=M.toneMapping;M.toneMapping=z9;let t0=p.viewport;if(p.viewport!==void 0)p.viewport=void 0;if(V.setupLightsView(p),f0===!0)J0.setGlobalState(M.clippingPlanes,p);if(e6(z,d,p),B.updateMultisampleRenderTarget(L0),B.updateRenderTargetMipmap(L0),q0.has("WEBGL_multisampled_render_to_texture")===!1){let v0=!1;for(let GJ=0,BJ=y.length;GJ<BJ;GJ++){let DJ=y[GJ],{object:qJ,geometry:gJ,material:T0,group:Q9}=DJ;if(T0.side===E9&&qJ.layers.test(p.layers)){let HJ=T0.side;T0.side=uJ,T0.needsUpdate=!0,eH(qJ,d,p,gJ,T0,Q9),T0.side=HJ,T0.needsUpdate=!0,v0=!0}}if(v0===!0)B.updateMultisampleRenderTarget(L0),B.updateRenderTargetMipmap(L0)}if(M.setRenderTarget(D0,A0,y0),M.setClearColor(Q0,$0),t0!==void 0)p.viewport=t0;M.toneMapping=i0}function e6(z,y,d){let p=y.isScene===!0?y.overrideMaterial:null;for(let g=0,L0=z.length;g<L0;g++){let C0=z[g],{object:D0,geometry:A0,group:y0}=C0,i0=C0.material;if(i0.allowOverride===!0&&p!==null)i0=p;if(D0.layers.test(d.layers))eH(D0,y,d,A0,i0,y0)}}function eH(z,y,d,p,g,L0){if(z.onBeforeRender(M,y,d,p,g,L0),z.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),g.onBeforeRender(M,y,d,p,z,L0),g.transparent===!0&&g.side===E9&&g.forceSinglePass===!1)g.side=uJ,g.needsUpdate=!0,M.renderBufferDirect(d,y,p,g,z,L0),g.side=B8,g.needsUpdate=!0,M.renderBufferDirect(d,y,p,g,z,L0),g.side=E9;else M.renderBufferDirect(d,y,p,g,z,L0);z.onAfterRender(M,y,d,p,g,L0)}function JQ(z,y,d){if(y.isScene!==!0)y=Z0;let p=C.get(z),g=V.state.lights,L0=V.state.shadowsArray,C0=g.state.version,D0=z0.getParameters(z,g.state,L0,y,d),A0=z0.getProgramCacheKey(D0),y0=p.programs;p.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?y.environment:null,p.fog=y.fog;let i0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(p.envMap=f.get(z.envMap||p.environment,i0),p.envMapRotation=p.environment!==null&&z.envMap===null?y.environmentRotation:z.envMapRotation,y0===void 0)z.addEventListener("dispose",RJ),y0=new Map,p.programs=y0;let t0=y0.get(A0);if(t0!==void 0){if(p.currentProgram===t0&&p.lightsStateVersion===C0)return QY(z,D0),t0}else D0.uniforms=z0.getUniforms(z),z.onBeforeCompile(D0,M),t0=z0.acquireProgram(D0,A0),y0.set(A0,t0),p.uniforms=D0.uniforms;let v0=p.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)v0.clippingPlanes=J0.uniform;if(QY(z,D0),p.needsLights=uG(z),p.lightsStateVersion=C0,p.needsLights)v0.ambientLightColor.value=g.state.ambient,v0.lightProbe.value=g.state.probe,v0.directionalLights.value=g.state.directional,v0.directionalLightShadows.value=g.state.directionalShadow,v0.spotLights.value=g.state.spot,v0.spotLightShadows.value=g.state.spotShadow,v0.rectAreaLights.value=g.state.rectArea,v0.ltc_1.value=g.state.rectAreaLTC1,v0.ltc_2.value=g.state.rectAreaLTC2,v0.pointLights.value=g.state.point,v0.pointLightShadows.value=g.state.pointShadow,v0.hemisphereLights.value=g.state.hemi,v0.directionalShadowMatrix.value=g.state.directionalShadowMatrix,v0.spotLightMatrix.value=g.state.spotLightMatrix,v0.spotLightMap.value=g.state.spotLightMap,v0.pointShadowMatrix.value=g.state.pointShadowMatrix;return p.currentProgram=t0,p.uniformsList=null,t0}function JY(z){if(z.uniformsList===null){let y=z.currentProgram.getUniforms();z.uniformsList=r6.seqWithValue(y.seq,z.uniforms)}return z.uniformsList}function QY(z,y){let d=C.get(z);d.outputColorSpace=y.outputColorSpace,d.batching=y.batching,d.batchingColor=y.batchingColor,d.instancing=y.instancing,d.instancingColor=y.instancingColor,d.instancingMorph=y.instancingMorph,d.skinning=y.skinning,d.morphTargets=y.morphTargets,d.morphNormals=y.morphNormals,d.morphColors=y.morphColors,d.morphTargetsCount=y.morphTargetsCount,d.numClippingPlanes=y.numClippingPlanes,d.numIntersection=y.numClipIntersection,d.vertexAlphas=y.vertexAlphas,d.vertexTangents=y.vertexTangents,d.toneMapping=y.toneMapping}function lG(z,y,d,p,g){if(y.isScene!==!0)y=Z0;B.resetTextureUnits();let L0=y.fog,C0=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?y.environment:null,D0=h===null?M.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:sJ,A0=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,y0=f.get(p.envMap||C0,A0),i0=p.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,t0=!!d.attributes.tangent&&(!!p.normalMap||p.anisotropy>0),v0=!!d.morphAttributes.position,GJ=!!d.morphAttributes.normal,BJ=!!d.morphAttributes.color,DJ=z9;if(p.toneMapped){if(h===null||h.isXRRenderTarget===!0)DJ=M.toneMapping}let qJ=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,gJ=qJ!==void 0?qJ.length:0,T0=C.get(p),Q9=V.state.lights;if(f0===!0){if($J===!0||z!==v){let yJ=z===v&&p.id===u;J0.setState(p,z,yJ)}}let HJ=!1;if(p.version===T0.__version){if(T0.needsLights&&T0.lightsStateVersion!==Q9.state.version)HJ=!0;else if(T0.outputColorSpace!==D0)HJ=!0;else if(g.isBatchedMesh&&T0.batching===!1)HJ=!0;else if(!g.isBatchedMesh&&T0.batching===!0)HJ=!0;else if(g.isBatchedMesh&&T0.batchingColor===!0&&g.colorTexture===null)HJ=!0;else if(g.isBatchedMesh&&T0.batchingColor===!1&&g.colorTexture!==null)HJ=!0;else if(g.isInstancedMesh&&T0.instancing===!1)HJ=!0;else if(!g.isInstancedMesh&&T0.instancing===!0)HJ=!0;else if(g.isSkinnedMesh&&T0.skinning===!1)HJ=!0;else if(!g.isSkinnedMesh&&T0.skinning===!0)HJ=!0;else if(g.isInstancedMesh&&T0.instancingColor===!0&&g.instanceColor===null)HJ=!0;else if(g.isInstancedMesh&&T0.instancingColor===!1&&g.instanceColor!==null)HJ=!0;else if(g.isInstancedMesh&&T0.instancingMorph===!0&&g.morphTexture===null)HJ=!0;else if(g.isInstancedMesh&&T0.instancingMorph===!1&&g.morphTexture!==null)HJ=!0;else if(T0.envMap!==y0)HJ=!0;else if(p.fog===!0&&T0.fog!==L0)HJ=!0;else if(T0.numClippingPlanes!==void 0&&(T0.numClippingPlanes!==J0.numPlanes||T0.numIntersection!==J0.numIntersection))HJ=!0;else if(T0.vertexAlphas!==i0)HJ=!0;else if(T0.vertexTangents!==t0)HJ=!0;else if(T0.morphTargets!==v0)HJ=!0;else if(T0.morphNormals!==GJ)HJ=!0;else if(T0.morphColors!==BJ)HJ=!0;else if(T0.toneMapping!==DJ)HJ=!0;else if(T0.morphTargetsCount!==gJ)HJ=!0}else HJ=!0,T0.__version=p.version;let O9=T0.currentProgram;if(HJ===!0)O9=JQ(p,y,g);let P9=!1,y8=!1,G7=!1,NJ=O9.getUniforms(),bJ=T0.uniforms;if(Y0.useProgram(O9.program))P9=!0,y8=!0,G7=!0;if(p.id!==u)u=p.id,y8=!0;if(P9||v!==z){if(Y0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();NJ.setValue(T,"projectionMatrix",z.projectionMatrix),NJ.setValue(T,"viewMatrix",z.matrixWorldInverse);let U8=NJ.map.cameraPosition;if(U8!==void 0)U8.setValue(T,s0.setFromMatrixPosition(z.matrixWorld));if(g0.logarithmicDepthBuffer)NJ.setValue(T,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(p.isMeshPhongMaterial||p.isMeshToonMaterial||p.isMeshLambertMaterial||p.isMeshBasicMaterial||p.isMeshStandardMaterial||p.isShaderMaterial)NJ.setValue(T,"isOrthographic",z.isOrthographicCamera===!0);if(v!==z)v=z,y8=!0,G7=!0}if(T0.needsLights){if(Q9.state.directionalShadowMap.length>0)NJ.setValue(T,"directionalShadowMap",Q9.state.directionalShadowMap,B);if(Q9.state.spotShadowMap.length>0)NJ.setValue(T,"spotShadowMap",Q9.state.spotShadowMap,B);if(Q9.state.pointShadowMap.length>0)NJ.setValue(T,"pointShadowMap",Q9.state.pointShadowMap,B)}if(g.isSkinnedMesh){NJ.setOptional(T,g,"bindMatrix"),NJ.setOptional(T,g,"bindMatrixInverse");let yJ=g.skeleton;if(yJ){if(yJ.boneTexture===null)yJ.computeBoneTexture();NJ.setValue(T,"boneTexture",yJ.boneTexture,B)}}if(g.isBatchedMesh){if(NJ.setOptional(T,g,"batchingTexture"),NJ.setValue(T,"batchingTexture",g._matricesTexture,B),NJ.setOptional(T,g,"batchingIdTexture"),NJ.setValue(T,"batchingIdTexture",g._indirectTexture,B),NJ.setOptional(T,g,"batchingColorTexture"),g._colorsTexture!==null)NJ.setValue(T,"batchingColorTexture",g._colorsTexture,B)}let X8=d.morphAttributes;if(X8.position!==void 0||X8.normal!==void 0||X8.color!==void 0)p0.update(g,d,O9);if(y8||T0.receiveShadow!==g.receiveShadow)T0.receiveShadow=g.receiveShadow,NJ.setValue(T,"receiveShadow",g.receiveShadow);if((p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial)&&p.envMap===null&&y.environment!==null)bJ.envMapIntensity.value=y.environmentIntensity;if(bJ.dfgLUT!==void 0)bJ.dfgLUT.value=SR();if(y8){if(NJ.setValue(T,"toneMappingExposure",M.toneMappingExposure),T0.needsLights)dG(bJ,G7);if(L0&&p.fog===!0)O0.refreshFogUniforms(bJ,L0);O0.refreshMaterialUniforms(bJ,p,H0,P0,V.state.transmissionRenderTarget[z.id]),r6.upload(T,JY(T0),bJ,B)}if(p.isShaderMaterial&&p.uniformsNeedUpdate===!0)r6.upload(T,JY(T0),bJ,B),p.uniformsNeedUpdate=!1;if(p.isSpriteMaterial)NJ.setValue(T,"center",g.center);if(NJ.setValue(T,"modelViewMatrix",g.modelViewMatrix),NJ.setValue(T,"normalMatrix",g.normalMatrix),NJ.setValue(T,"modelMatrix",g.matrixWorld),p.isShaderMaterial||p.isRawShaderMaterial){let yJ=p.uniformsGroups;for(let U8=0,q7=yJ.length;U8<q7;U8++){let $Y=yJ[U8];X0.update($Y,O9),X0.bind($Y,O9)}}return O9}function dG(z,y){z.ambientLightColor.needsUpdate=y,z.lightProbe.needsUpdate=y,z.directionalLights.needsUpdate=y,z.directionalLightShadows.needsUpdate=y,z.pointLights.needsUpdate=y,z.pointLightShadows.needsUpdate=y,z.spotLights.needsUpdate=y,z.spotLightShadows.needsUpdate=y,z.rectAreaLights.needsUpdate=y,z.hemisphereLights.needsUpdate=y}function uG(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(z,y,d){let p=C.get(z);if(p.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,p.__autoAllocateDepthBuffer===!1)p.__useRenderToTexture=!1;C.get(z.texture).__webglTexture=y,C.get(z.depthTexture).__webglTexture=p.__autoAllocateDepthBuffer?void 0:d,p.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,y){let d=C.get(z);d.__webglFramebuffer=y,d.__useDefaultFramebuffer=y===void 0};let mG=T.createFramebuffer();this.setRenderTarget=function(z,y=0,d=0){h=z,b=y,S=d;let p=null,g=!1,L0=!1;if(z){let D0=C.get(z);if(D0.__useDefaultFramebuffer!==void 0){Y0.bindFramebuffer(T.FRAMEBUFFER,D0.__webglFramebuffer),c.copy(z.viewport),x.copy(z.scissor),l=z.scissorTest,Y0.viewport(c),Y0.scissor(x),Y0.setScissorTest(l),u=-1;return}else if(D0.__webglFramebuffer===void 0)B.setupRenderTarget(z);else if(D0.__hasExternalTextures)B.rebindTextures(z,C.get(z.texture).__webglTexture,C.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let i0=z.depthTexture;if(D0.__boundDepthTexture!==i0){if(i0!==null&&C.has(i0)&&(z.width!==i0.image.width||z.height!==i0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(z)}}let A0=z.texture;if(A0.isData3DTexture||A0.isDataArrayTexture||A0.isCompressedArrayTexture)L0=!0;let y0=C.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(y0[y]))p=y0[y][d];else p=y0[y];g=!0}else if(z.samples>0&&B.useMultisampledRTT(z)===!1)p=C.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(y0))p=y0[d];else p=y0;c.copy(z.viewport),x.copy(z.scissor),l=z.scissorTest}else c.copy(i).multiplyScalar(H0).floor(),x.copy(G0).multiplyScalar(H0).floor(),l=B0;if(d!==0)p=mG;if(Y0.bindFramebuffer(T.FRAMEBUFFER,p))Y0.drawBuffers(z,p);if(Y0.viewport(c),Y0.scissor(x),Y0.setScissorTest(l),g){let D0=C.get(z.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+y,D0.__webglTexture,d)}else if(L0){let D0=y;for(let A0=0;A0<z.textures.length;A0++){let y0=C.get(z.textures[A0]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+A0,y0.__webglTexture,d,D0)}}else if(z!==null&&d!==0){let D0=C.get(z.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,D0.__webglTexture,d)}u=-1},this.readRenderTargetPixels=function(z,y,d,p,g,L0,C0,D0=0){if(!(z&&z.isWebGLRenderTarget)){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let A0=C.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&C0!==void 0)A0=A0[C0];if(A0){Y0.bindFramebuffer(T.FRAMEBUFFER,A0);try{let y0=z.textures[D0],i0=y0.format,t0=y0.type;if(z.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+D0);if(!g0.textureFormatReadable(i0)){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!g0.textureTypeReadable(t0)){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=z.width-p&&(d>=0&&d<=z.height-g))T.readPixels(y,d,p,g,j.convert(i0),j.convert(t0),L0)}finally{let y0=h!==null?C.get(h).__webglFramebuffer:null;Y0.bindFramebuffer(T.FRAMEBUFFER,y0)}}},this.readRenderTargetPixelsAsync=async function(z,y,d,p,g,L0,C0,D0=0){if(!(z&&z.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let A0=C.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&C0!==void 0)A0=A0[C0];if(A0)if(y>=0&&y<=z.width-p&&(d>=0&&d<=z.height-g)){Y0.bindFramebuffer(T.FRAMEBUFFER,A0);let y0=z.textures[D0],i0=y0.format,t0=y0.type;if(z.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+D0);if(!g0.textureFormatReadable(i0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!g0.textureTypeReadable(t0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let v0=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,v0),T.bufferData(T.PIXEL_PACK_BUFFER,L0.byteLength,T.STREAM_READ),T.readPixels(y,d,p,g,j.convert(i0),j.convert(t0),0);let GJ=h!==null?C.get(h).__webglFramebuffer:null;Y0.bindFramebuffer(T.FRAMEBUFFER,GJ);let BJ=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await XX(T,BJ,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,v0),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,L0),T.deleteBuffer(v0),T.deleteSync(BJ),L0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,y=null,d=0){let p=Math.pow(2,-d),g=Math.floor(z.image.width*p),L0=Math.floor(z.image.height*p),C0=y!==null?y.x:0,D0=y!==null?y.y:0;B.setTexture2D(z,0),T.copyTexSubImage2D(T.TEXTURE_2D,d,0,0,C0,D0,g,L0),Y0.unbindTexture()};let cG=T.createFramebuffer(),nG=T.createFramebuffer();if(this.copyTextureToTexture=function(z,y,d=null,p=null,g=0,L0=0){let C0,D0,A0,y0,i0,t0,v0,GJ,BJ,DJ=z.isCompressedTexture?z.mipmaps[L0]:z.image;if(d!==null)C0=d.max.x-d.min.x,D0=d.max.y-d.min.y,A0=d.isBox3?d.max.z-d.min.z:1,y0=d.min.x,i0=d.min.y,t0=d.isBox3?d.min.z:0;else{let bJ=Math.pow(2,-g);if(C0=Math.floor(DJ.width*bJ),D0=Math.floor(DJ.height*bJ),z.isDataArrayTexture)A0=DJ.depth;else if(z.isData3DTexture)A0=Math.floor(DJ.depth*bJ);else A0=1;y0=0,i0=0,t0=0}if(p!==null)v0=p.x,GJ=p.y,BJ=p.z;else v0=0,GJ=0,BJ=0;let qJ=j.convert(y.format),gJ=j.convert(y.type),T0;if(y.isData3DTexture)B.setTexture3D(y,0),T0=T.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)B.setTexture2DArray(y,0),T0=T.TEXTURE_2D_ARRAY;else B.setTexture2D(y,0),T0=T.TEXTURE_2D;T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,y.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,y.unpackAlignment);let Q9=T.getParameter(T.UNPACK_ROW_LENGTH),HJ=T.getParameter(T.UNPACK_IMAGE_HEIGHT),O9=T.getParameter(T.UNPACK_SKIP_PIXELS),P9=T.getParameter(T.UNPACK_SKIP_ROWS),y8=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,DJ.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,DJ.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,y0),T.pixelStorei(T.UNPACK_SKIP_ROWS,i0),T.pixelStorei(T.UNPACK_SKIP_IMAGES,t0);let G7=z.isDataArrayTexture||z.isData3DTexture,NJ=y.isDataArrayTexture||y.isData3DTexture;if(z.isDepthTexture){let bJ=C.get(z),X8=C.get(y),yJ=C.get(bJ.__renderTarget),U8=C.get(X8.__renderTarget);Y0.bindFramebuffer(T.READ_FRAMEBUFFER,yJ.__webglFramebuffer),Y0.bindFramebuffer(T.DRAW_FRAMEBUFFER,U8.__webglFramebuffer);for(let q7=0;q7<A0;q7++){if(G7)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,C.get(z).__webglTexture,g,t0+q7),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,C.get(y).__webglTexture,L0,BJ+q7);T.blitFramebuffer(y0,i0,C0,D0,v0,GJ,C0,D0,T.DEPTH_BUFFER_BIT,T.NEAREST)}Y0.bindFramebuffer(T.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(g!==0||z.isRenderTargetTexture||C.has(z)){let bJ=C.get(z),X8=C.get(y);Y0.bindFramebuffer(T.READ_FRAMEBUFFER,cG),Y0.bindFramebuffer(T.DRAW_FRAMEBUFFER,nG);for(let yJ=0;yJ<A0;yJ++){if(G7)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,bJ.__webglTexture,g,t0+yJ);else T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,bJ.__webglTexture,g);if(NJ)T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,X8.__webglTexture,L0,BJ+yJ);else T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,X8.__webglTexture,L0);if(g!==0)T.blitFramebuffer(y0,i0,C0,D0,v0,GJ,C0,D0,T.COLOR_BUFFER_BIT,T.NEAREST);else if(NJ)T.copyTexSubImage3D(T0,L0,v0,GJ,BJ+yJ,y0,i0,C0,D0);else T.copyTexSubImage2D(T0,L0,v0,GJ,y0,i0,C0,D0)}Y0.bindFramebuffer(T.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(NJ)if(z.isDataTexture||z.isData3DTexture)T.texSubImage3D(T0,L0,v0,GJ,BJ,C0,D0,A0,qJ,gJ,DJ.data);else if(y.isCompressedArrayTexture)T.compressedTexSubImage3D(T0,L0,v0,GJ,BJ,C0,D0,A0,qJ,DJ.data);else T.texSubImage3D(T0,L0,v0,GJ,BJ,C0,D0,A0,qJ,gJ,DJ);else if(z.isDataTexture)T.texSubImage2D(T.TEXTURE_2D,L0,v0,GJ,C0,D0,qJ,gJ,DJ.data);else if(z.isCompressedTexture)T.compressedTexSubImage2D(T.TEXTURE_2D,L0,v0,GJ,DJ.width,DJ.height,qJ,DJ.data);else T.texSubImage2D(T.TEXTURE_2D,L0,v0,GJ,C0,D0,qJ,gJ,DJ);if(T.pixelStorei(T.UNPACK_ROW_LENGTH,Q9),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,HJ),T.pixelStorei(T.UNPACK_SKIP_PIXELS,O9),T.pixelStorei(T.UNPACK_SKIP_ROWS,P9),T.pixelStorei(T.UNPACK_SKIP_IMAGES,y8),L0===0&&y.generateMipmaps)T.generateMipmap(T0);Y0.unbindTexture()},this.initRenderTarget=function(z){if(C.get(z).__webglFramebuffer===void 0)B.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)B.setTextureCube(z,0);else if(z.isData3DTexture)B.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)B.setTexture2DArray(z,0);else B.setTexture2D(z,0);Y0.unbindTexture()},this.resetState=function(){b=0,S=0,h=null,Y0.reset(),K0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=e0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=e0._getUnpackColorSpace()}}var WG={type:"change"},pH={type:"start"},YG={type:"end"},i$=new Z8,HG=new D9,yR=Math.cos(70*P6.DEG2RAD),jJ=new P,J9=2*Math.PI,EJ={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gH=0.000001;class KG extends d${constructor(J,Q=null){super(J,Q);if(this.state=EJ.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:M8.ROTATE,MIDDLE:M8.DOLLY,RIGHT:M8.PAN},this.touches={ONE:V8.ROTATE,TWO:V8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new VJ,this._lastTargetPosition=new P,this._quat=new VJ().setFromUnitVectors(J.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new s6,this._sphericalDelta=new s6,this._scale=1,this._panOffset=new P,this._rotateStart=new s,this._rotateEnd=new s,this._rotateDelta=new s,this._panStart=new s,this._panEnd=new s,this._panDelta=new s,this._dollyStart=new s,this._dollyEnd=new s,this._dollyDelta=new s,this._dollyDirection=new P,this._mouse=new s,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fR.bind(this),this._onPointerDown=vR.bind(this),this._onPointerUp=hR.bind(this),this._onContextMenu=uR.bind(this),this._onMouseWheel=gR.bind(this),this._onKeyDown=pR.bind(this),this._onTouchStart=lR.bind(this),this._onTouchMove=dR.bind(this),this._onMouseDown=bR.bind(this),this._onMouseMove=xR.bind(this),this._interceptControlDown=mR.bind(this),this._interceptControlUp=cR.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(J){if(this._cursorStyle=J,J==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(WG),this.update(),this.state=EJ.NONE}pan(J,Q){this._pan(J,Q),this.update()}dollyIn(J){this._dollyIn(J),this.update()}dollyOut(J){this._dollyOut(J),this.update()}rotateLeft(J){this._rotateLeft(J),this.update()}rotateUp(J){this._rotateUp(J),this.update()}update(J=null){let Q=this.object.position;if(jJ.copy(Q).sub(this.target),jJ.applyQuaternion(this._quat),this._spherical.setFromVector3(jJ),this.autoRotate&&this.state===EJ.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let $=this.minAzimuthAngle,Z=this.maxAzimuthAngle;if(isFinite($)&&isFinite(Z)){if($<-Math.PI)$+=J9;else if($>Math.PI)$-=J9;if(Z<-Math.PI)Z+=J9;else if(Z>Math.PI)Z-=J9;if($<=Z)this._spherical.theta=Math.max($,Math.min(Z,this._spherical.theta));else this._spherical.theta=this._spherical.theta>($+Z)/2?Math.max($,this._spherical.theta):Math.min(Z,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let W=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let H=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),W=H!=this._spherical.radius}if(jJ.setFromSpherical(this._spherical),jJ.applyQuaternion(this._quatInverse),Q.copy(this.target).add(jJ),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let H=null;if(this.object.isPerspectiveCamera){let Y=jJ.length();H=this._clampDistance(Y*this._scale);let K=Y-H;this.object.position.addScaledVector(this._dollyDirection,K),this.object.updateMatrixWorld(),W=!!K}else if(this.object.isOrthographicCamera){let Y=new P(this._mouse.x,this._mouse.y,0);Y.unproject(this.object);let K=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),W=K!==this.object.zoom;let X=new P(this._mouse.x,this._mouse.y,0);X.unproject(this.object),this.object.position.sub(X).add(Y),this.object.updateMatrixWorld(),H=jJ.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(H!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(H).add(this.object.position);else if(i$.origin.copy(this.object.position),i$.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(i$.direction))<yR)this.object.lookAt(this.target);else HG.setFromNormalAndCoplanarPoint(this.object.up,this.target),i$.intersectPlane(HG,this.target)}else if(this.object.isOrthographicCamera){let H=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),H!==this.object.zoom)this.object.updateProjectionMatrix(),W=!0}if(this._scale=1,this._performCursorZoom=!1,W||this._lastPosition.distanceToSquared(this.object.position)>gH||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gH||this._lastTargetPosition.distanceToSquared(this.target)>gH)return this.dispatchEvent(WG),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return J9/60*this.autoRotateSpeed*J;else return J9/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){jJ.setFromMatrixColumn(Q,0),jJ.multiplyScalar(-J),this._panOffset.add(jJ)}_panUp(J,Q){if(this.screenSpacePanning===!0)jJ.setFromMatrixColumn(Q,1);else jJ.setFromMatrixColumn(Q,0),jJ.crossVectors(this.object.up,jJ);jJ.multiplyScalar(J),this._panOffset.add(jJ)}_pan(J,Q){let $=this.domElement;if(this.object.isPerspectiveCamera){let Z=this.object.position;jJ.copy(Z).sub(this.target);let W=jJ.length();W*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*W/$.clientHeight,this.object.matrix),this._panUp(2*Q*W/$.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/$.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/$.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let $=this.domElement.getBoundingClientRect(),Z=J-$.left,W=Q-$.top,H=$.width,Y=$.height;this._mouse.x=Z/H*2-1,this._mouse.y=-(W/Y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(J9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(J9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(J9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-J9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(J9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-J9*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._rotateStart.set($,Z)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panStart.set($,Z)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,W=Math.sqrt($*$+Z*Z);this._dollyStart.set(0,W)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let $=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+$.x),W=0.5*(J.pageY+$.y);this._rotateEnd.set(Z,W)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(J9*this._rotateDelta.x/Q.clientHeight),this._rotateUp(J9*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),$=0.5*(J.pageX+Q.x),Z=0.5*(J.pageY+Q.y);this._panEnd.set($,Z)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),$=J.pageX-Q.x,Z=J.pageY-Q.y,W=Math.sqrt($*$+Z*Z);this._dollyEnd.set(0,W),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let H=(J.pageX+Q.x)*0.5,Y=(J.pageY+Q.y)*0.5;this._updateZoomParameters(H,Y)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new s,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,$={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:$.deltaY*=16;break;case 2:$.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)$.deltaY*=10;return $}}function vR(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function fR(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function hR(J){switch(this._removePointer(J),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(J.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(YG),this.state=EJ.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let Q=this._pointers[0],$=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:$.x,pageY:$.y});break}}function bR(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case M8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=EJ.DOLLY;break;case M8.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=EJ.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=EJ.ROTATE}break;case M8.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=EJ.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=EJ.PAN}break;default:this.state=EJ.NONE}if(this.state!==EJ.NONE)this.dispatchEvent(pH)}function xR(J){switch(this.state){case EJ.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case EJ.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case EJ.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function gR(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==EJ.NONE)return;J.preventDefault(),this.dispatchEvent(pH),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(YG)}function pR(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function lR(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case V8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=EJ.TOUCH_ROTATE;break;case V8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=EJ.TOUCH_PAN;break;default:this.state=EJ.NONE}break;case 2:switch(this.touches.TWO){case V8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=EJ.TOUCH_DOLLY_PAN;break;case V8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=EJ.TOUCH_DOLLY_ROTATE;break;default:this.state=EJ.NONE}break;default:this.state=EJ.NONE}if(this.state!==EJ.NONE)this.dispatchEvent(pH)}function dR(J){switch(this._trackPointer(J),this.state){case EJ.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case EJ.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case EJ.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case EJ.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=EJ.NONE}}function uR(J){if(this.enabled===!1)return;J.preventDefault()}function mR(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function cR(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function lH(J,Q){if(Q===hW)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===c7||Q===_6){let $=J.getIndex();if($===null){let Y=[],K=J.getAttribute("position");if(K!==void 0){for(let X=0;X<K.count;X++)Y.push(X);J.setIndex(Y),$=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let Z=$.count-2,W=[];if(Q===c7)for(let Y=1;Y<=Z;Y++)W.push($.getX(0)),W.push($.getX(Y)),W.push($.getX(Y+1));else for(let Y=0;Y<Z;Y++)if(Y%2===0)W.push($.getX(Y)),W.push($.getX(Y+1)),W.push($.getX(Y+2));else W.push($.getX(Y+2)),W.push($.getX(Y+1)),W.push($.getX(Y));if(W.length/3!==Z)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let H=J.clone();return H.setIndex(W),H.clearGroups(),H}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}function XG(J){let Q=new Map,$=new Map,Z=J.clone();return UG(J,Z,function(W,H){Q.set(H,W),$.set(W,H)}),Z.traverse(function(W){if(!W.isSkinnedMesh)return;let H=W,Y=Q.get(W),K=Y.skeleton.bones;H.skeleton=Y.skeleton.clone(),H.bindMatrix.copy(Y.bindMatrix),H.skeleton.bones=K.map(function(X){return $.get(X)}),H.bind(H.skeleton,H.bindMatrix)}),Z}function UG(J,Q,$){$(J,Q);for(let Z=0;Z<J.children.length;Z++)UG(J.children[Z],Q.children[Z],$)}class FG extends xJ{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new LG(Q)}),this.register(function(Q){return new DG(Q)}),this.register(function(Q){return new PG(Q)}),this.register(function(Q){return new AG(Q)}),this.register(function(Q){return new TG(Q)}),this.register(function(Q){return new VG(Q)}),this.register(function(Q){return new BG(Q)}),this.register(function(Q){return new zG(Q)}),this.register(function(Q){return new CG(Q)}),this.register(function(Q){return new kG(Q)}),this.register(function(Q){return new wG(Q)}),this.register(function(Q){return new MG(Q)}),this.register(function(Q){return new _G(Q)}),this.register(function(Q){return new IG(Q)}),this.register(function(Q){return new OG(Q)}),this.register(function(Q){return new cH(Q,QJ.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new cH(Q,QJ.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new SG(Q)})}load(J,Q,$,Z){let W=this,H;if(this.resourcePath!=="")H=this.resourcePath;else if(this.path!==""){let X=f9.extractUrlBase(J);H=f9.resolveURL(X,this.path)}else H=f9.extractUrlBase(J);this.manager.itemStart(J);let Y=function(X){if(Z)Z(X);else console.error(X);W.manager.itemError(J),W.manager.itemEnd(J)},K=new Y9(this.manager);K.setPath(this.path),K.setResponseType("arraybuffer"),K.setRequestHeader(this.requestHeader),K.setWithCredentials(this.withCredentials),K.load(J,function(X){try{W.parse(X,H,function(U){Q(U),W.manager.itemEnd(J)},Y)}catch(U){Y(U)}},$,Y)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,$,Z){let W,H={},Y={},K=new TextDecoder;if(typeof J==="string")W=JSON.parse(J);else if(J instanceof ArrayBuffer)if(K.decode(new Uint8Array(J,0,4))===jG){try{H[QJ.KHR_BINARY_GLTF]=new yG(J)}catch(G){if(Z)Z(G);return}W=JSON.parse(H[QJ.KHR_BINARY_GLTF].content)}else W=JSON.parse(K.decode(J));else W=J;if(W.asset===void 0||W.asset.version[0]<2){if(Z)Z(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new xG(W,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");Y[G.name]=G,H[G.name]=!0}if(W.extensionsUsed)for(let U=0;U<W.extensionsUsed.length;++U){let G=W.extensionsUsed[U],E=W.extensionsRequired||[];switch(G){case QJ.KHR_MATERIALS_UNLIT:H[G]=new RG;break;case QJ.KHR_DRACO_MESH_COMPRESSION:H[G]=new vG(W,this.dracoLoader);break;case QJ.KHR_TEXTURE_TRANSFORM:H[G]=new fG;break;case QJ.KHR_MESH_QUANTIZATION:H[G]=new hG;break;default:if(E.indexOf(G)>=0&&Y[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(H),X.setPlugins(Y),X.parse($,Z)}parseAsync(J,Q){let $=this;return new Promise(function(Z,W){$.parse(J,Q,Z,W)})}}function nR(){let J={};return{get:function(Q){return J[Q]},add:function(Q,$){J[Q]=$},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function wJ(J,Q,$){let Z=J.json.materials[Q];if(Z.extensions&&Z.extensions[$])return Z.extensions[$];return null}var QJ={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class OG{constructor(J){this.parser=J,this.name=QJ.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(W.extensions&&W.extensions[this.name]&&W.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,W.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,$="light:"+J,Z=Q.cache.get($);if(Z)return Z;let W=Q.json,K=((W.extensions&&W.extensions[this.name]||{}).lights||[])[J],X,U=new F0(16777215);if(K.color!==void 0)U.setRGB(K.color[0],K.color[1],K.color[2],sJ);let G=K.range!==void 0?K.range:0;switch(K.type){case"directional":X=new n6(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new H7(U),X.distance=G;break;case"spot":X=new c6(U),X.distance=G,K.spot=K.spot||{},K.spot.innerConeAngle=K.spot.innerConeAngle!==void 0?K.spot.innerConeAngle:0,K.spot.outerConeAngle=K.spot.outerConeAngle!==void 0?K.spot.outerConeAngle:Math.PI/4,X.angle=K.spot.outerConeAngle,X.penumbra=1-K.spot.innerConeAngle/K.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+K.type)}if(X.position.set(0,0,0),d9(X,K),K.intensity!==void 0)X.intensity=K.intensity;return X.name=Q.createUniqueName(K.name||"light_"+J),Z=Promise.resolve(X),Q.cache.add($,Z),Z}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,$=this.parser,W=$.json.nodes[J],Y=(W.extensions&&W.extensions[this.name]||{}).light;if(Y===void 0)return null;return this._loadLight(Y).then(function(K){return $._getNodeRef(Q.cache,Y,K)})}}class RG{constructor(){this.name=QJ.KHR_MATERIALS_UNLIT}getMaterialType(){return iJ}extendParams(J,Q,$){let Z=[];J.color=new F0(1,1,1),J.opacity=1;let W=Q.pbrMetallicRoughness;if(W){if(Array.isArray(W.baseColorFactor)){let H=W.baseColorFactor;J.color.setRGB(H[0],H[1],H[2],sJ),J.opacity=H[3]}if(W.baseColorTexture!==void 0)Z.push($.assignTexture(J,"map",W.baseColorTexture,C8))}return Promise.all(Z)}}class kG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();if($.emissiveStrength!==void 0)Q.emissiveIntensity=$.emissiveStrength;return Promise.resolve()}}class LG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if($.clearcoatFactor!==void 0)Q.clearcoat=$.clearcoatFactor;if($.clearcoatTexture!==void 0)Z.push(this.parser.assignTexture(Q,"clearcoatMap",$.clearcoatTexture));if($.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=$.clearcoatRoughnessFactor;if($.clearcoatRoughnessTexture!==void 0)Z.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",$.clearcoatRoughnessTexture));if($.clearcoatNormalTexture!==void 0){if(Z.push(this.parser.assignTexture(Q,"clearcoatNormalMap",$.clearcoatNormalTexture)),$.clearcoatNormalTexture.scale!==void 0){let W=$.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new s(W,W)}}return Promise.all(Z)}}class DG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_DISPERSION}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();return Q.dispersion=$.dispersion!==void 0?$.dispersion:0,Promise.resolve()}}class MG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if($.iridescenceFactor!==void 0)Q.iridescence=$.iridescenceFactor;if($.iridescenceTexture!==void 0)Z.push(this.parser.assignTexture(Q,"iridescenceMap",$.iridescenceTexture));if($.iridescenceIor!==void 0)Q.iridescenceIOR=$.iridescenceIor;if(Q.iridescenceThicknessRange===void 0)Q.iridescenceThicknessRange=[100,400];if($.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessRange[0]=$.iridescenceThicknessMinimum;if($.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessRange[1]=$.iridescenceThicknessMaximum;if($.iridescenceThicknessTexture!==void 0)Z.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",$.iridescenceThicknessTexture));return Promise.all(Z)}}class VG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_SHEEN}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if(Q.sheenColor=new F0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,$.sheenColorFactor!==void 0){let W=$.sheenColorFactor;Q.sheenColor.setRGB(W[0],W[1],W[2],sJ)}if($.sheenRoughnessFactor!==void 0)Q.sheenRoughness=$.sheenRoughnessFactor;if($.sheenColorTexture!==void 0)Z.push(this.parser.assignTexture(Q,"sheenColorMap",$.sheenColorTexture,C8));if($.sheenRoughnessTexture!==void 0)Z.push(this.parser.assignTexture(Q,"sheenRoughnessMap",$.sheenRoughnessTexture));return Promise.all(Z)}}class BG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if($.transmissionFactor!==void 0)Q.transmission=$.transmissionFactor;if($.transmissionTexture!==void 0)Z.push(this.parser.assignTexture(Q,"transmissionMap",$.transmissionTexture));return Promise.all(Z)}}class zG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_VOLUME}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if(Q.thickness=$.thicknessFactor!==void 0?$.thicknessFactor:0,$.thicknessTexture!==void 0)Z.push(this.parser.assignTexture(Q,"thicknessMap",$.thicknessTexture));Q.attenuationDistance=$.attenuationDistance||1/0;let W=$.attenuationColor||[1,1,1];return Q.attenuationColor=new F0().setRGB(W[0],W[1],W[2],sJ),Promise.all(Z)}}class CG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_IOR}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();return Q.ior=$.ior!==void 0?$.ior:1.5,Promise.resolve()}}class wG{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_SPECULAR}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if(Q.specularIntensity=$.specularFactor!==void 0?$.specularFactor:1,$.specularTexture!==void 0)Z.push(this.parser.assignTexture(Q,"specularIntensityMap",$.specularTexture));let W=$.specularColorFactor||[1,1,1];if(Q.specularColor=new F0().setRGB(W[0],W[1],W[2],sJ),$.specularColorTexture!==void 0)Z.push(this.parser.assignTexture(Q,"specularColorMap",$.specularColorTexture,C8));return Promise.all(Z)}}class IG{constructor(J){this.parser=J,this.name=QJ.EXT_MATERIALS_BUMP}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if(Q.bumpScale=$.bumpFactor!==void 0?$.bumpFactor:1,$.bumpTexture!==void 0)Z.push(this.parser.assignTexture(Q,"bumpMap",$.bumpTexture));return Promise.all(Z)}}class _G{constructor(J){this.parser=J,this.name=QJ.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return wJ(this.parser,J,this.name)!==null?eJ:null}extendMaterialParams(J,Q){let $=wJ(this.parser,J,this.name);if($===null)return Promise.resolve();let Z=[];if($.anisotropyStrength!==void 0)Q.anisotropy=$.anisotropyStrength;if($.anisotropyRotation!==void 0)Q.anisotropyRotation=$.anisotropyRotation;if($.anisotropyTexture!==void 0)Z.push(this.parser.assignTexture(Q,"anisotropyMap",$.anisotropyTexture));return Promise.all(Z)}}class PG{constructor(J){this.parser=J,this.name=QJ.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,$=Q.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[this.name])return null;let W=Z.extensions[this.name],H=Q.options.ktx2Loader;if(!H)if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,W.source,H)}}class AG{constructor(J){this.parser=J,this.name=QJ.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,$=this.parser,Z=$.json,W=Z.textures[J];if(!W.extensions||!W.extensions[Q])return null;let H=W.extensions[Q],Y=Z.images[H.source],K=$.textureLoader;if(Y.uri){let X=$.options.manager.getHandler(Y.uri);if(X!==null)K=X}return $.loadTextureImage(J,H.source,K)}}class TG{constructor(J){this.parser=J,this.name=QJ.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,$=this.parser,Z=$.json,W=Z.textures[J];if(!W.extensions||!W.extensions[Q])return null;let H=W.extensions[Q],Y=Z.images[H.source],K=$.textureLoader;if(Y.uri){let X=$.options.manager.getHandler(Y.uri);if(X!==null)K=X}return $.loadTextureImage(J,H.source,K)}}class cH{constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,$=Q.bufferViews[J];if($.extensions&&$.extensions[this.name]){let Z=$.extensions[this.name],W=this.parser.getDependency("buffer",Z.buffer),H=this.parser.options.meshoptDecoder;if(!H||!H.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return W.then(function(Y){let K=Z.byteOffset||0,X=Z.byteLength||0,U=Z.count,G=Z.byteStride,E=new Uint8Array(Y,K,X);if(H.decodeGltfBufferAsync)return H.decodeGltfBufferAsync(U,G,E,Z.mode,Z.filter).then(function(q){return q.buffer});else return H.ready.then(function(){let q=new ArrayBuffer(U*G);return H.decodeGltfBuffer(new Uint8Array(q),U,G,E,Z.mode,Z.filter),q})})}else return null}}class SG{constructor(J){this.name=QJ.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,$=Q.nodes[J];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let Z=Q.meshes[$.mesh];for(let X of Z.primitives)if(X.mode!==F9.TRIANGLES&&X.mode!==F9.TRIANGLE_STRIP&&X.mode!==F9.TRIANGLE_FAN&&X.mode!==void 0)return null;let H=$.extensions[this.name].attributes,Y=[],K={};for(let X in H)Y.push(this.parser.getDependency("accessor",H[X]).then((U)=>{return K[X]=U,K[X]}));if(Y.length<1)return null;return Y.push(this.parser.createNodeMesh(J)),Promise.all(Y).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],E=X[0].count,q=[];for(let N of G){let R=new h0,k=new P,O=new VJ,F=new P(1,1,1),D=new Q7(N.geometry,N.material,E);for(let L=0;L<E;L++){if(K.TRANSLATION)k.fromBufferAttribute(K.TRANSLATION,L);if(K.ROTATION)O.fromBufferAttribute(K.ROTATION,L);if(K.SCALE)F.fromBufferAttribute(K.SCALE,L);D.setMatrixAt(L,R.compose(k,O,F))}for(let L in K)if(L==="_COLOR_0"){let V=K[L];D.instanceColor=new v9(V.array,V.itemSize,V.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE")N.geometry.setAttribute(L,K[L]);JJ.prototype.copy.call(D,N),this.parser.assignFinalMaterial(D),q.push(D)}if(U.isGroup)return U.clear(),U.add(...q),U;return q[0]})}}var jG="glTF",t6=12,GG={JSON:1313821514,BIN:5130562};class yG{constructor(J){this.name=QJ.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,t6),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==jG)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let Z=this.header.length-t6,W=new DataView(J,t6),H=0;while(H<Z){let Y=W.getUint32(H,!0);H+=4;let K=W.getUint32(H,!0);if(H+=4,K===GG.JSON){let X=new Uint8Array(J,t6+H,Y);this.content=$.decode(X)}else if(K===GG.BIN){let X=t6+H;this.body=J.slice(X,X+Y)}H+=Y}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class vG{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=QJ.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let $=this.json,Z=this.dracoLoader,W=J.extensions[this.name].bufferView,H=J.extensions[this.name].attributes,Y={},K={},X={};for(let U in H){let G=nH[U]||U.toLowerCase();Y[G]=H[U]}for(let U in J.attributes){let G=nH[U]||U.toLowerCase();if(H[U]!==void 0){let E=$.accessors[J.attributes[U]],q=e7[E.componentType];X[G]=q.name,K[G]=E.normalized===!0}}return Q.getDependency("bufferView",W).then(function(U){return new Promise(function(G,E){Z.decodeDracoFile(U,function(q){for(let N in q.attributes){let R=q.attributes[N],k=K[N];if(k!==void 0)R.normalized=k}G(q)},Y,X,sJ,E)})})}}class fG{constructor(){this.name=QJ.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);return J.needsUpdate=!0,J}}class hG{constructor(){this.name=QJ.KHR_MESH_QUANTIZATION}}class iH extends H8{constructor(J,Q,$,Z){super(J,Q,$,Z)}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,W=J*Z*3+Z;for(let H=0;H!==Z;H++)Q[H]=$[W+H];return Q}interpolate_(J,Q,$,Z){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=Y*2,X=Y*3,U=Z-Q,G=($-Q)/U,E=G*G,q=E*G,N=J*X,R=N-X,k=-2*q+3*E,O=q-E,F=1-k,D=O-E+G;for(let L=0;L!==Y;L++){let V=H[R+L+Y],A=H[R+L+K]*U,w=H[N+L+Y],I=H[N+L]*U;W[L]=F*V+D*A+k*w+O*I}return W}}var sR=new VJ;class bG extends iH{interpolate_(J,Q,$,Z){let W=super.interpolate_(J,Q,$,Z);return sR.fromArray(W).normalize().toArray(W),W}}var F9={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},e7={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qG={9728:C9,9729:fJ,9984:rQ,9985:d7,9986:r8,9987:b9},EG={33071:l7,33648:aQ,10497:p7},dH={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nH={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},S8={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iR={CUBICSPLINE:void 0,LINEAR:$$,STEP:fW},uH={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oR(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new g9({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:B8});return J.DefaultMaterial}function U7(J,Q,$){for(let Z in $.extensions)if(J[Z]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[Z]=$.extensions[Z]}function d9(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function aR(J,Q,$){let Z=!1,W=!1,H=!1;for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if(E.POSITION!==void 0)Z=!0;if(E.NORMAL!==void 0)W=!0;if(E.COLOR_0!==void 0)H=!0;if(Z&&W&&H)break}if(!Z&&!W&&!H)return Promise.resolve(J);let Y=[],K=[],X=[];for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if(Z){let q=E.POSITION!==void 0?$.getDependency("accessor",E.POSITION):J.attributes.position;Y.push(q)}if(W){let q=E.NORMAL!==void 0?$.getDependency("accessor",E.NORMAL):J.attributes.normal;K.push(q)}if(H){let q=E.COLOR_0!==void 0?$.getDependency("accessor",E.COLOR_0):J.attributes.color;X.push(q)}}return Promise.all([Promise.all(Y),Promise.all(K),Promise.all(X)]).then(function(U){let G=U[0],E=U[1],q=U[2];if(Z)J.morphAttributes.position=G;if(W)J.morphAttributes.normal=E;if(H)J.morphAttributes.color=q;return J.morphTargetsRelative=!0,J})}function rR(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let $=0,Z=Q.weights.length;$<Z;$++)J.morphTargetInfluences[$]=Q.weights[$];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let $=Q.extras.targetNames;if(J.morphTargetInfluences.length===$.length){J.morphTargetDictionary={};for(let Z=0,W=$.length;Z<W;Z++)J.morphTargetDictionary[$[Z]]=Z}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tR(J){let Q,$=J.extensions&&J.extensions[QJ.KHR_DRACO_MESH_COMPRESSION];if($)Q="draco:"+$.bufferView+":"+$.indices+":"+mH($.attributes);else Q=J.indices+":"+mH(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let Z=0,W=J.targets.length;Z<W;Z++)Q+=":"+mH(J.targets[Z]);return Q}function mH(J){let Q="",$=Object.keys(J).sort();for(let Z=0,W=$.length;Z<W;Z++)Q+=$[Z]+":"+J[$[Z]]+";";return Q}function sH(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eR(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Jk=new h0;class xG{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new nR,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,Z=-1,W=!1,H=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let Y=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(Y)===!0;let K=Y.match(/Version\/(\d+)/);Z=$&&K?parseInt(K[1],10):-1,W=Y.indexOf("Firefox")>-1,H=W?Y.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||$&&Z<17||W&&H<98)this.textureLoader=new h$(this.options.manager);else this.textureLoader=new p$(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Y9(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let $=this,Z=this.json,W=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(H){return H._markDefs&&H._markDefs()}),Promise.all(this._invokeAll(function(H){return H.beforeRoot&&H.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(H){let Y={scene:H[0][Z.scene||0],scenes:H[0],animations:H[1],cameras:H[2],asset:Z.asset,parser:$,userData:{}};return U7(W,Y,Z),d9(Y,Z),Promise.all($._invokeAll(function(K){return K.afterRoot&&K.afterRoot(Y)})).then(function(){for(let K of Y.scenes)K.updateMatrixWorld();J(Y)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],$=this.json.meshes||[];for(let Z=0,W=Q.length;Z<W;Z++){let H=Q[Z].joints;for(let Y=0,K=H.length;Y<K;Y++)J[H[Y]].isBone=!0}for(let Z=0,W=J.length;Z<W;Z++){let H=J[Z];if(H.mesh!==void 0){if(this._addNodeRef(this.meshCache,H.mesh),H.skin!==void 0)$[H.mesh].isSkinnedMesh=!0}if(H.camera!==void 0)this._addNodeRef(this.cameraCache,H.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,$){if(J.refs[Q]<=1)return $;let Z=$.clone(),W=(H,Y)=>{let K=this.associations.get(H);if(K!=null)this.associations.set(Y,K);for(let[X,U]of H.children.entries())W(U,Y.children[X])};return W($,Z),Z.name+="_instance_"+J.uses[Q]++,Z}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let $=0;$<Q.length;$++){let Z=J(Q[$]);if(Z)return Z}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let $=[];for(let Z=0;Z<Q.length;Z++){let W=J(Q[Z]);if(W)$.push(W)}return $}getDependency(J,Q){let $=J+":"+Q,Z=this.cache.get($);if(!Z){switch(J){case"scene":Z=this.loadScene(Q);break;case"node":Z=this._invokeOne(function(W){return W.loadNode&&W.loadNode(Q)});break;case"mesh":Z=this._invokeOne(function(W){return W.loadMesh&&W.loadMesh(Q)});break;case"accessor":Z=this.loadAccessor(Q);break;case"bufferView":Z=this._invokeOne(function(W){return W.loadBufferView&&W.loadBufferView(Q)});break;case"buffer":Z=this.loadBuffer(Q);break;case"material":Z=this._invokeOne(function(W){return W.loadMaterial&&W.loadMaterial(Q)});break;case"texture":Z=this._invokeOne(function(W){return W.loadTexture&&W.loadTexture(Q)});break;case"skin":Z=this.loadSkin(Q);break;case"animation":Z=this._invokeOne(function(W){return W.loadAnimation&&W.loadAnimation(Q)});break;case"camera":Z=this.loadCamera(Q);break;default:if(Z=this._invokeOne(function(W){return W!=this&&W.getDependency&&W.getDependency(J,Q)}),!Z)throw Error("Unknown type: "+J);break}this.cache.add($,Z)}return Z}getDependencies(J){let Q=this.cache.get(J);if(!Q){let $=this,Z=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(Z.map(function(W,H){return $.getDependency(J,H)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],$=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[QJ.KHR_BINARY_GLTF].body);let Z=this.options;return new Promise(function(W,H){$.load(f9.resolveURL(Q.uri,Z.path),W,void 0,function(){H(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function($){let Z=Q.byteLength||0,W=Q.byteOffset||0;return $.slice(W,W+Z)})}loadAccessor(J){let Q=this,$=this.json,Z=this.json.accessors[J];if(Z.bufferView===void 0&&Z.sparse===void 0){let H=dH[Z.type],Y=e7[Z.componentType],K=Z.normalized===!0,X=new Y(Z.count*H);return Promise.resolve(new WJ(X,H,K))}let W=[];if(Z.bufferView!==void 0)W.push(this.getDependency("bufferView",Z.bufferView));else W.push(null);if(Z.sparse!==void 0)W.push(this.getDependency("bufferView",Z.sparse.indices.bufferView)),W.push(this.getDependency("bufferView",Z.sparse.values.bufferView));return Promise.all(W).then(function(H){let Y=H[0],K=dH[Z.type],X=e7[Z.componentType],U=X.BYTES_PER_ELEMENT,G=U*K,E=Z.byteOffset||0,q=Z.bufferView!==void 0?$.bufferViews[Z.bufferView].byteStride:void 0,N=Z.normalized===!0,R,k;if(q&&q!==G){let O=Math.floor(E/q),F="InterleavedBuffer:"+Z.bufferView+":"+Z.componentType+":"+O+":"+Z.count,D=Q.cache.get(F);if(!D)R=new X(Y,O*q,Z.count*q/U),D=new w8(R,q/U),Q.cache.add(F,D);k=new y9(D,K,E%q/U,N)}else{if(Y===null)R=new X(Z.count*K);else R=new X(Y,E,Z.count*K);k=new WJ(R,K,N)}if(Z.sparse!==void 0){let O=dH.SCALAR,F=e7[Z.sparse.indices.componentType],D=Z.sparse.indices.byteOffset||0,L=Z.sparse.values.byteOffset||0,V=new F(H[1],D,Z.sparse.count*O),A=new X(H[2],L,Z.sparse.count*K);if(Y!==null)k=new WJ(k.array.slice(),k.itemSize,k.normalized);k.normalized=!1;for(let w=0,I=V.length;w<I;w++){let M=V[w];if(k.setX(M,A[w*K]),K>=2)k.setY(M,A[w*K+1]);if(K>=3)k.setZ(M,A[w*K+2]);if(K>=4)k.setW(M,A[w*K+3]);if(K>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}k.normalized=N}return k})}loadTexture(J){let Q=this.json,$=this.options,W=Q.textures[J].source,H=Q.images[W],Y=this.textureLoader;if(H.uri){let K=$.manager.getHandler(H.uri);if(K!==null)Y=K}return this.loadTextureImage(J,W,Y)}loadTextureImage(J,Q,$){let Z=this,W=this.json,H=W.textures[J],Y=W.images[Q],K=(Y.uri||Y.bufferView)+":"+H.sampler;if(this.textureCache[K])return this.textureCache[K];let X=this.loadImageSource(Q,$).then(function(U){if(U.flipY=!1,U.name=H.name||Y.name||"",U.name===""&&typeof Y.uri==="string"&&Y.uri.startsWith("data:image/")===!1)U.name=Y.uri;let E=(W.samplers||{})[H.sampler]||{};return U.magFilter=qG[E.magFilter]||fJ,U.minFilter=qG[E.minFilter]||b9,U.wrapS=EG[E.wrapS]||p7,U.wrapT=EG[E.wrapT]||p7,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==C9&&U.minFilter!==fJ,Z.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[K]=X,X}loadImageSource(J,Q){let $=this,Z=this.json,W=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((G)=>G.clone());let H=Z.images[J],Y=self.URL||self.webkitURL,K=H.uri||"",X=!1;if(H.bufferView!==void 0)K=$.getDependency("bufferView",H.bufferView).then(function(G){X=!0;let E=new Blob([G],{type:H.mimeType});return K=Y.createObjectURL(E),K});else if(H.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");let U=Promise.resolve(K).then(function(G){return new Promise(function(E,q){let N=E;if(Q.isImageBitmapLoader===!0)N=function(R){let k=new kJ(R);k.needsUpdate=!0,E(k)};Q.load(f9.resolveURL(G,W.path),N,void 0,q)})}).then(function(G){if(X===!0)Y.revokeObjectURL(K);return d9(G,H),G.userData.mimeType=H.mimeType||eR(H.uri),G}).catch(function(G){throw console.error("THREE.GLTFLoader: Couldn't load texture",K),G});return this.sourceCache[J]=U,U}assignTexture(J,Q,$,Z){let W=this;return this.getDependency("texture",$.index).then(function(H){if(!H)return null;if($.texCoord!==void 0&&$.texCoord>0)H=H.clone(),H.channel=$.texCoord;if(W.extensions[QJ.KHR_TEXTURE_TRANSFORM]){let Y=$.extensions!==void 0?$.extensions[QJ.KHR_TEXTURE_TRANSFORM]:void 0;if(Y){let K=W.associations.get(H);H=W.extensions[QJ.KHR_TEXTURE_TRANSFORM].extendTexture(H,Y),W.associations.set(H,K)}}if(Z!==void 0)H.colorSpace=Z;return J[Q]=H,H})}assignFinalMaterial(J){let{geometry:Q,material:$}=J,Z=Q.attributes.tangent===void 0,W=Q.attributes.color!==void 0,H=Q.attributes.normal===void 0;if(J.isPoints){let Y="PointsMaterial:"+$.uuid,K=this.cache.get(Y);if(!K)K=new i7,CJ.prototype.copy.call(K,$),K.color.copy($.color),K.map=$.map,K.sizeAttenuation=!1,this.cache.add(Y,K);$=K}else if(J.isLine){let Y="LineBasicMaterial:"+$.uuid,K=this.cache.get(Y);if(!K)K=new hJ,CJ.prototype.copy.call(K,$),K.color.copy($.color),K.map=$.map,this.cache.add(Y,K);$=K}if(Z||W||H){let Y="ClonedMaterial:"+$.uuid+":";if(Z)Y+="derivative-tangents:";if(W)Y+="vertex-colors:";if(H)Y+="flat-shading:";let K=this.cache.get(Y);if(!K){if(K=$.clone(),W)K.vertexColors=!0;if(H)K.flatShading=!0;if(Z){if(K.normalScale)K.normalScale.y*=-1;if(K.clearcoatNormalScale)K.clearcoatNormalScale.y*=-1}this.cache.add(Y,K),this.associations.set(K,this.associations.get($))}$=K}J.material=$}getMaterialType(){return g9}loadMaterial(J){let Q=this,$=this.json,Z=this.extensions,W=$.materials[J],H,Y={},K=W.extensions||{},X=[];if(K[QJ.KHR_MATERIALS_UNLIT]){let G=Z[QJ.KHR_MATERIALS_UNLIT];H=G.getMaterialType(),X.push(G.extendParams(Y,W,Q))}else{let G=W.pbrMetallicRoughness||{};if(Y.color=new F0(1,1,1),Y.opacity=1,Array.isArray(G.baseColorFactor)){let E=G.baseColorFactor;Y.color.setRGB(E[0],E[1],E[2],sJ),Y.opacity=E[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(Y,"map",G.baseColorTexture,C8));if(Y.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,Y.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(Y,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(Y,"roughnessMap",G.metallicRoughnessTexture));H=this._invokeOne(function(E){return E.getMaterialType&&E.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(E){return E.extendMaterialParams&&E.extendMaterialParams(J,Y)})))}if(W.doubleSided===!0)Y.side=E9;let U=W.alphaMode||uH.OPAQUE;if(U===uH.BLEND)Y.transparent=!0,Y.depthWrite=!1;else if(Y.transparent=!1,U===uH.MASK)Y.alphaTest=W.alphaCutoff!==void 0?W.alphaCutoff:0.5;if(W.normalTexture!==void 0&&H!==iJ){if(X.push(Q.assignTexture(Y,"normalMap",W.normalTexture)),Y.normalScale=new s(1,1),W.normalTexture.scale!==void 0){let G=W.normalTexture.scale;Y.normalScale.set(G,G)}}if(W.occlusionTexture!==void 0&&H!==iJ){if(X.push(Q.assignTexture(Y,"aoMap",W.occlusionTexture)),W.occlusionTexture.strength!==void 0)Y.aoMapIntensity=W.occlusionTexture.strength}if(W.emissiveFactor!==void 0&&H!==iJ){let G=W.emissiveFactor;Y.emissive=new F0().setRGB(G[0],G[1],G[2],sJ)}if(W.emissiveTexture!==void 0&&H!==iJ)X.push(Q.assignTexture(Y,"emissiveMap",W.emissiveTexture,C8));return Promise.all(X).then(function(){let G=new H(Y);if(W.name)G.name=W.name;if(d9(G,W),Q.associations.set(G,{materials:J}),W.extensions)U7(Z,G,W);return G})}createUniqueName(J){let Q=ZJ.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,$=this.extensions,Z=this.primitiveCache;function W(Y){return $[QJ.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(Y,Q).then(function(K){return NG(K,Y,Q)})}let H=[];for(let Y=0,K=J.length;Y<K;Y++){let X=J[Y],U=tR(X),G=Z[U];if(G)H.push(G.promise);else{let E;if(X.extensions&&X.extensions[QJ.KHR_DRACO_MESH_COMPRESSION])E=W(X);else E=NG(new d0,X,Q);Z[U]={primitive:X,promise:E},H.push(E)}}return Promise.all(H)}loadMesh(J){let Q=this,$=this.json,Z=this.extensions,W=$.meshes[J],H=W.primitives,Y=[];for(let K=0,X=H.length;K<X;K++){let U=H[K].material===void 0?oR(this.cache):this.getDependency("material",H[K].material);Y.push(U)}return Y.push(Q.loadGeometries(H)),Promise.all(Y).then(function(K){let X=K.slice(0,K.length-1),U=K[K.length-1],G=[];for(let q=0,N=U.length;q<N;q++){let R=U[q],k=H[q],O,F=X[q];if(k.mode===F9.TRIANGLES||k.mode===F9.TRIANGLE_STRIP||k.mode===F9.TRIANGLE_FAN||k.mode===void 0){if(O=W.isSkinnedMesh===!0?new v6(R,F):new KJ(R,F),O.isSkinnedMesh===!0)O.normalizeSkinWeights();if(k.mode===F9.TRIANGLE_STRIP)O.geometry=lH(O.geometry,_6);else if(k.mode===F9.TRIANGLE_FAN)O.geometry=lH(O.geometry,c7)}else if(k.mode===F9.LINES)O=new K9(R,F);else if(k.mode===F9.LINE_STRIP)O=new B9(R,F);else if(k.mode===F9.LINE_LOOP)O=new f6(R,F);else if(k.mode===F9.POINTS)O=new h6(R,F);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+k.mode);if(Object.keys(O.geometry.morphAttributes).length>0)rR(O,W);if(O.name=Q.createUniqueName(W.name||"mesh_"+J),d9(O,W),k.extensions)U7(Z,O,k);Q.assignFinalMaterial(O),G.push(O)}for(let q=0,N=G.length;q<N;q++)Q.associations.set(G[q],{meshes:J,primitives:q});if(G.length===1){if(W.extensions)U7(Z,G[0],W);return G[0]}let E=new M9;if(W.extensions)U7(Z,E,W);Q.associations.set(E,{meshes:J});for(let q=0,N=G.length;q<N;q++)E.add(G[q]);return E})}loadCamera(J){let Q,$=this.json.cameras[J],Z=$[$.type];if(!Z){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if($.type==="perspective")Q=new _J(P6.radToDeg(Z.yfov),Z.aspectRatio||1,Z.znear||1,Z.zfar||2000000);else if($.type==="orthographic")Q=new A8(-Z.xmag,Z.xmag,Z.ymag,-Z.ymag,Z.znear,Z.zfar);if($.name)Q.name=this.createUniqueName($.name);return d9(Q,$),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],$=[];for(let Z=0,W=Q.joints.length;Z<W;Z++)$.push(this._loadNodeShallow(Q.joints[Z]));if(Q.inverseBindMatrices!==void 0)$.push(this.getDependency("accessor",Q.inverseBindMatrices));else $.push(null);return Promise.all($).then(function(Z){let W=Z.pop(),H=Z,Y=[],K=[];for(let X=0,U=H.length;X<U;X++){let G=H[X];if(G){Y.push(G);let E=new h0;if(W!==null)E.fromArray(W.array,X*16);K.push(E)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new s7(Y,K)})}loadAnimation(J){let Q=this.json,$=this,Z=Q.animations[J],W=Z.name?Z.name:"animation_"+J,H=[],Y=[],K=[],X=[],U=[];for(let G=0,E=Z.channels.length;G<E;G++){let q=Z.channels[G],N=Z.samplers[q.sampler],R=q.target,k=R.node,O=Z.parameters!==void 0?Z.parameters[N.input]:N.input,F=Z.parameters!==void 0?Z.parameters[N.output]:N.output;if(R.node===void 0)continue;H.push(this.getDependency("node",k)),Y.push(this.getDependency("accessor",O)),K.push(this.getDependency("accessor",F)),X.push(N),U.push(R)}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(K),Promise.all(X),Promise.all(U)]).then(function(G){let E=G[0],q=G[1],N=G[2],R=G[3],k=G[4],O=[];for(let D=0,L=E.length;D<L;D++){let V=E[D],A=q[D],w=N[D],I=R[D],M=k[D];if(V===void 0)continue;if(V.updateMatrix)V.updateMatrix();let _=$._createAnimationTracks(V,A,w,I,M);if(_)for(let b=0;b<_.length;b++)O.push(_[b])}let F=new D8(W,void 0,O);return d9(F,Z),F})}createNodeMesh(J){let Q=this.json,$=this,Z=Q.nodes[J];if(Z.mesh===void 0)return null;return $.getDependency("mesh",Z.mesh).then(function(W){let H=$._getNodeRef($.meshCache,Z.mesh,W);if(Z.weights!==void 0)H.traverse(function(Y){if(!Y.isMesh)return;for(let K=0,X=Z.weights.length;K<X;K++)Y.morphTargetInfluences[K]=Z.weights[K]});return H})}loadNode(J){let Q=this.json,$=this,Z=Q.nodes[J],W=$._loadNodeShallow(J),H=[],Y=Z.children||[];for(let X=0,U=Y.length;X<U;X++)H.push($.getDependency("node",Y[X]));let K=Z.skin===void 0?Promise.resolve(null):$.getDependency("skin",Z.skin);return Promise.all([W,Promise.all(H),K]).then(function(X){let U=X[0],G=X[1],E=X[2];if(E!==null)U.traverse(function(q){if(!q.isSkinnedMesh)return;q.bind(E,Jk)});for(let q=0,N=G.length;q<N;q++)U.add(G[q]);if(U.userData.pivot!==void 0&&G.length>0){let q=U.userData.pivot,N=G[0];U.pivot=new P().fromArray(q),U.position.x-=q[0],U.position.y-=q[1],U.position.z-=q[2],N.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,$=this.extensions,Z=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let W=Q.nodes[J],H=W.name?Z.createUniqueName(W.name):"",Y=[],K=Z._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(K)Y.push(K);if(W.camera!==void 0)Y.push(Z.getDependency("camera",W.camera).then(function(X){return Z._getNodeRef(Z.cameraCache,W.camera,X)}));return Z._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){Y.push(X)}),this.nodeCache[J]=Promise.all(Y).then(function(X){let U;if(W.isBone===!0)U=new n7;else if(X.length>1)U=new M9;else if(X.length===1)U=X[0];else U=new JJ;if(U!==X[0])for(let G=0,E=X.length;G<E;G++)U.add(X[G]);if(W.name)U.userData.name=W.name,U.name=H;if(d9(U,W),W.extensions)U7($,U,W);if(W.matrix!==void 0){let G=new h0;G.fromArray(W.matrix),U.applyMatrix4(G)}else{if(W.translation!==void 0)U.position.fromArray(W.translation);if(W.rotation!==void 0)U.quaternion.fromArray(W.rotation);if(W.scale!==void 0)U.scale.fromArray(W.scale)}if(!Z.associations.has(U))Z.associations.set(U,{});else if(W.mesh!==void 0&&Z.meshCache.refs[W.mesh]>1){let G=Z.associations.get(U);Z.associations.set(U,{...G})}return Z.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,$=this.json.scenes[J],Z=this,W=new M9;if($.name)W.name=Z.createUniqueName($.name);if(d9(W,$),$.extensions)U7(Q,W,$);let H=$.nodes||[],Y=[];for(let K=0,X=H.length;K<X;K++)Y.push(Z.getDependency("node",H[K]));return Promise.all(Y).then(function(K){for(let U=0,G=K.length;U<G;U++){let E=K[U];if(E.parent!==null)W.add(XG(E));else W.add(E)}let X=(U)=>{let G=new Map;for(let[E,q]of Z.associations)if(E instanceof CJ||E instanceof kJ)G.set(E,q);return U.traverse((E)=>{let q=Z.associations.get(E);if(q!=null)G.set(E,q)}),G};return Z.associations=X(W),W})}_createAnimationTracks(J,Q,$,Z,W){let H=[],Y=J.name?J.name:J.uuid,K=[];if(S8[W.path]===S8.weights)J.traverse(function(E){if(E.morphTargetInfluences)K.push(E.name?E.name:E.uuid)});else K.push(Y);let X;switch(S8[W.path]){case S8.weights:X=e9;break;case S8.rotation:X=Y8;break;case S8.translation:case S8.scale:X=J8;break;default:switch($.itemSize){case 1:X=e9;break;case 2:case 3:default:X=J8;break}break}let U=Z.interpolation!==void 0?iR[Z.interpolation]:$$,G=this._getArrayFromAccessor($);for(let E=0,q=K.length;E<q;E++){let N=new X(K[E]+"."+S8[W.path],Q.array,G,U);if(Z.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(N);H.push(N)}return H}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let $=sH(Q.constructor),Z=new Float32Array(Q.length);for(let W=0,H=Q.length;W<H;W++)Z[W]=Q[W]*$;Q=Z}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function($){return new(this instanceof Y8?bG:iH)(this.times,this.values,this.getValueSize()/3,$)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Qk(J,Q,$){let Z=Q.attributes,W=new AJ;if(Z.POSITION!==void 0){let K=$.json.accessors[Z.POSITION],X=K.min,U=K.max;if(X!==void 0&&U!==void 0){if(W.set(new P(X[0],X[1],X[2]),new P(U[0],U[1],U[2])),K.normalized){let G=sH(e7[K.componentType]);W.min.multiplyScalar(G),W.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let H=Q.targets;if(H!==void 0){let K=new P,X=new P;for(let U=0,G=H.length;U<G;U++){let E=H[U];if(E.POSITION!==void 0){let q=$.json.accessors[E.POSITION],N=q.min,R=q.max;if(N!==void 0&&R!==void 0){if(X.setX(Math.max(Math.abs(N[0]),Math.abs(R[0]))),X.setY(Math.max(Math.abs(N[1]),Math.abs(R[1]))),X.setZ(Math.max(Math.abs(N[2]),Math.abs(R[2]))),q.normalized){let k=sH(e7[q.componentType]);X.multiplyScalar(k)}K.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}W.expandByVector(K)}J.boundingBox=W;let Y=new PJ;W.getCenter(Y.center),Y.radius=W.min.distanceTo(W.max)/2,J.boundingSphere=Y}function NG(J,Q,$){let Z=Q.attributes,W=[];function H(Y,K){return $.getDependency("accessor",Y).then(function(X){J.setAttribute(K,X)})}for(let Y in Z){let K=nH[Y]||Y.toLowerCase();if(K in J.attributes)continue;W.push(H(Z[Y],K))}if(Q.indices!==void 0&&!J.index){let Y=$.getDependency("accessor",Q.indices).then(function(K){J.setIndex(K)});W.push(Y)}if(e0.workingColorSpace!==sJ&&"COLOR_0"in Z)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${e0.workingColorSpace}" not supported.`);return d9(J,Q),Qk(J,Q,$),Promise.all(W).then(function(){return Q.targets!==void 0?aR(J,Q.targets,$):J})}class gG extends y6{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new W8;J.deleteAttribute("uv");let Q=new g9({side:uJ}),$=new g9,Z=new H7(16777215,900,28,2);Z.position.set(0.418,16.199,0.3),this.add(Z);let W=new KJ(J,Q);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let H=new Q7(J,$,6),Y=new JJ;Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),Y.updateMatrix(),H.setMatrixAt(0,Y.matrix),Y.position.set(-5.607,-0.754,-0.758),Y.rotation.set(0,0.994,0),Y.scale.set(1.97,1.534,3.955),Y.updateMatrix(),H.setMatrixAt(1,Y.matrix),Y.position.set(6.167,0.857,7.803),Y.rotation.set(0,0.561,0),Y.scale.set(3.927,6.285,3.687),Y.updateMatrix(),H.setMatrixAt(2,Y.matrix),Y.position.set(-2.017,0.018,6.124),Y.rotation.set(0,0.333,0),Y.scale.set(2.002,4.566,2.064),Y.updateMatrix(),H.setMatrixAt(3,Y.matrix),Y.position.set(2.291,-0.756,-2.621),Y.rotation.set(0,-0.286,0),Y.scale.set(1.546,1.552,1.496),Y.updateMatrix(),H.setMatrixAt(4,Y.matrix),Y.position.set(-2.193,-0.369,-5.547),Y.rotation.set(0,0.516,0),Y.scale.set(3.875,3.487,2.986),Y.updateMatrix(),H.setMatrixAt(5,Y.matrix),this.add(H);let K=new KJ(J,J6(50));K.position.set(-16.116,14.37,8.208),K.scale.set(0.1,2.428,2.739),this.add(K);let X=new KJ(J,J6(50));X.position.set(-16.109,18.021,-8.207),X.scale.set(0.1,2.425,2.751),this.add(X);let U=new KJ(J,J6(17));U.position.set(14.904,12.198,-1.832),U.scale.set(0.15,4.265,6.331),this.add(U);let G=new KJ(J,J6(43));G.position.set(-0.462,8.89,14.52),G.scale.set(4.38,5.441,0.088),this.add(G);let E=new KJ(J,J6(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,0.1),this.add(E);let q=new KJ(J,J6(100));q.position.set(0,20,0),q.scale.set(1,0.1,1),this.add(q)}dispose(){let J=new Set;this.traverse((Q)=>{if(Q.isMesh)J.add(Q.geometry),J.add(Q.material)});for(let Q of J)Q.dispose()}}function J6(J){return new u6({color:0,emissive:16777215,emissiveIntensity:J})}export{L6 as warnOnce,E0 as warn,Jq as setConsoleFunction,k6 as log,Qq as getConsoleFunction,j0 as error,YX as createCanvasElement,V5 as ZeroStencilOp,G5 as ZeroSlopeEnding,DK as ZeroFactor,U5 as ZeroCurvatureEnding,q5 as WrapAroundEnding,JH as WireframeGeometry,j6 as WebXRController,s5 as WebGPUCoordinateSystem,CR as WebGLUtils,jR as WebGLRenderer,tJ as WebGLRenderTarget,xH as WebGLCubeRenderTarget,gW as WebGLCoordinateSystem,GX as WebGLArrayRenderTarget,qX as WebGL3DRenderTarget,cW as VideoTexture,BX as VideoFrameTexture,J8 as VectorKeyframeTrack,FJ as Vector4,P as Vector3,s as Vector2,b7 as VSMShadowMap,I6 as UnsignedShortType,eZ as UnsignedShort5551Type,tZ as UnsignedShort4444Type,z8 as UnsignedIntType,nK as UnsignedInt5999Type,u7 as UnsignedInt248Type,sK as UnsignedInt101111Type,w9 as UnsignedByteType,jX as UniformsUtils,R0 as UniformsLib,JU as UniformsGroup,_H as Uniform,RX as Uint8ClampedBufferAttribute,OX as Uint8BufferAttribute,U$ as Uint32BufferAttribute,X$ as Uint16BufferAttribute,tG as UVMapping,A$ as TubeGeometry,hW as TrianglesDrawMode,_6 as TriangleStripDrawMode,c7 as TriangleFanDrawMode,rJ as Triangle,P$ as TorusKnotGeometry,_$ as TorusGeometry,i5 as TimestampQuery,VH as Timer,zU as TextureUtils,h$ as TextureLoader,kJ as Texture,I$ as TetrahedronGeometry,rK as TangentSpaceNormalMap,V8 as TOUCH,lZ as SubtractiveBlending,OK as SubtractEquation,P8 as StringKeyframeTrack,d5 as StreamReadUsage,g5 as StreamDrawUsage,c5 as StreamCopyUsage,nX as StereoCamera,p5 as StaticReadUsage,b5 as StaticDrawUsage,u5 as StaticCopyUsage,VK as SrcColorFactor,AK as SrcAlphaSaturateFactor,zK as SrcAlphaFactor,G$ as SpriteMaterial,dW as Sprite,XU as SpotLightHelper,c6 as SpotLight,M$ as SplineCurve,x$ as SphericalHarmonics3,s6 as Spherical,d6 as SphereGeometry,PJ as Sphere,r9 as Source,v6 as SkinnedMesh,UU as SkeletonHelper,s7 as Skeleton,cK as ShortType,V9 as ShapeUtils,BU as ShapePath,w$ as ShapeGeometry,k8 as Shape,QH as ShadowMaterial,X9 as ShaderMaterial,l9 as ShaderLib,a0 as ShaderChunk,y6 as Scene,OJ as SRGBTransfer,C8 as SRGBColorSpace,NW as SIGNED_RG11_EAC_Format,jW as SIGNED_RED_RGTC1_Format,vW as SIGNED_RED_GREEN_RGTC2_Format,qW as SIGNED_R11_EAC_Format,gG as RoomEnvironment,C$ as RingGeometry,RK as ReverseSubtractEquation,z5 as ReplaceStencilOp,p7 as RepeatWrapping,eX as RenderTarget3D,H$ as RenderTarget,cZ as ReinhardToneMapping,JW as RedIntegerFormat,aK as RedFormat,OH as RectAreaLight,ZU as Raycaster,Z8 as Ray,T$ as RawShaderMaterial,QW as RGIntegerFormat,m7 as RGFormat,k5 as RGDepthPacking,tQ as RGB_S3TC_DXT1_Format,ZW as RGB_PVRTC_4BPPV1_Format,WW as RGB_PVRTC_2BPPV1_Format,XW as RGB_ETC2_Format,KW as RGB_ETC1_Format,TW as RGB_BPTC_UNSIGNED_Format,AW as RGB_BPTC_SIGNED_Format,Z5 as RGBIntegerFormat,oK as RGBFormat,R5 as RGBDepthPacking,Q$ as RGBA_S3TC_DXT5_Format,J$ as RGBA_S3TC_DXT3_Format,eQ as RGBA_S3TC_DXT1_Format,HW as RGBA_PVRTC_4BPPV1_Format,YW as RGBA_PVRTC_2BPPV1_Format,UW as RGBA_ETC2_EAC_Format,PW as RGBA_BPTC_Format,VW as RGBA_ASTC_8x8_Format,MW as RGBA_ASTC_8x6_Format,DW as RGBA_ASTC_8x5_Format,LW as RGBA_ASTC_6x6_Format,kW as RGBA_ASTC_6x5_Format,RW as RGBA_ASTC_5x5_Format,OW as RGBA_ASTC_5x4_Format,FW as RGBA_ASTC_4x4_Format,_W as RGBA_ASTC_12x12_Format,IW as RGBA_ASTC_12x10_Format,CW as RGBA_ASTC_10x8_Format,zW as RGBA_ASTC_10x6_Format,BW as RGBA_ASTC_10x5_Format,wW as RGBA_ASTC_10x10_Format,$W as RGBAIntegerFormat,x9 as RGBAFormat,O5 as RGBADepthPacking,EW as RG11_EAC_Format,GK as REVISION,SW as RED_RGTC1_Format,yW as RED_GREEN_RGTC2_Format,GW as R11_EAC_Format,EH as QuaternionLinearInterpolant,Y8 as QuaternionKeyframeTrack,VJ as Quaternion,D$ as QuadraticBezierCurve3,L$ as QuadraticBezierCurve,zH as PropertyMixer,ZJ as PropertyBinding,iX as PositionalAudio,I8 as PolyhedronGeometry,FU as PolarGridHelper,i7 as PointsMaterial,h6 as Points,qU as PointLightHelper,H7 as PointLight,DU as PlaneHelper,a7 as PlaneGeometry,D9 as Plane,_J as PerspectiveCamera,D6 as Path,fH as PMREMGenerator,NK as PCFSoftShadowMap,z6 as PCFShadowMap,A8 as OrthographicCamera,KG as OrbitControls,BK as OneMinusSrcColorFactor,CK as OneMinusSrcAlphaFactor,PK as OneMinusDstColorFactor,IK as OneMinusDstAlphaFactor,SK as OneMinusConstantColorFactor,yK as OneMinusConstantAlphaFactor,MK as OneFactor,l6 as OctahedronGeometry,tK as ObjectSpaceNormalMap,mX as ObjectLoader,JJ as Object3D,e9 as NumberKeyframeTrack,v5 as NotEqualStencilFunc,pK as NotEqualDepth,ZX as NotEqualCompare,D5 as NormalRGPacking,M5 as NormalGAPacking,C6 as NormalBlending,E5 as NormalAnimationBlendMode,z9 as NoToneMapping,L5 as NoNormalPacking,J7 as NoColorSpace,h9 as NoBlending,A5 as NeverStencilFunc,vK as NeverDepth,eK as NeverCompare,aZ as NeutralToneMapping,rQ as NearestMipmapNearestFilter,r8 as NearestMipmapLinearFilter,eG as NearestMipMapNearestFilter,J5 as NearestMipMapLinearFilter,C9 as NearestFilter,lK as MultiplyOperation,dZ as MultiplyBlending,dK as MixOperation,aQ as MirroredRepeatWrapping,kK as MinEquation,WH as MeshToonMaterial,g9 as MeshStandardMaterial,eJ as MeshPhysicalMaterial,ZH as MeshPhongMaterial,HH as MeshNormalMaterial,YH as MeshMatcapMaterial,u6 as MeshLambertMaterial,j$ as MeshDistanceMaterial,S$ as MeshDepthMaterial,iJ as MeshBasicMaterial,KJ as Mesh,LK as MaxEquation,h0 as Matrix4,n0 as Matrix3,PH as Matrix2,P6 as MathUtils,g$ as MaterialLoader,oG as MaterialBlending,CJ as Material,M8 as MOUSE,H5 as LoopRepeat,Y5 as LoopPingPong,W5 as LoopOnce,f$ as LoadingManager,f9 as LoaderUtils,xJ as Loader,bW as LinearTransfer,mZ as LinearToneMapping,sJ as LinearSRGBColorSpace,d7 as LinearMipmapNearestFilter,b9 as LinearMipmapLinearFilter,Q5 as LinearMipMapNearestFilter,$5 as LinearMipMapLinearFilter,y$ as LinearInterpolant,fJ as LinearFilter,K9 as LineSegments,f6 as LineLoop,KH as LineDashedMaterial,tW as LineCurve3,k$ as LineCurve,hJ as LineBasicMaterial,KU as Line3,B9 as Line,RH as LightProbe,K8 as Light,T5 as LessStencilFunc,j5 as LessEqualStencilFunc,uZ as LessEqualDepth,Z$ as LessEqualCompare,hK as LessDepth,JX as LessCompare,S6 as Layers,z$ as LatheGeometry,uW as LOD,U9 as KeyframeTrack,B5 as KeepStencilOp,P5 as InvertStencilOp,o5 as InterpolationSamplingType,a5 as InterpolationSamplingMode,K5 as InterpolateSmooth,$$ as InterpolateLinear,fW as InterpolateDiscrete,X5 as InterpolateBezier,H8 as Interpolant,y9 as InterleavedBufferAttribute,w8 as InterleavedBuffer,rZ as IntType,FX as Int8BufferAttribute,LX as Int32BufferAttribute,kX as Int16BufferAttribute,Q7 as InstancedMesh,QU as InstancedInterleavedBuffer,kH as InstancedBufferGeometry,v9 as InstancedBufferAttribute,I5 as IncrementWrapStencilOp,C5 as IncrementStencilOp,lW as ImageUtils,h7 as ImageLoader,p$ as ImageBitmapLoader,B$ as IcosahedronGeometry,EU as HemisphereLightHelper,NH as HemisphereLight,$8 as HalfFloatType,M9 as Group,NU as GridHelper,y5 as GreaterStencilFunc,f5 as GreaterEqualStencilFunc,xK as GreaterEqualDepth,W$ as GreaterEqualCompare,gK as GreaterDepth,$X as GreaterCompare,FG as GLTFLoader,xW as GLSL3,n5 as GLSL1,$U as GLBufferAttribute,q$ as FrustumArray,$7 as Frustum,B8 as FrontSide,zX as FramebufferTexture,Y$ as FogExp2,K$ as Fog,Q8 as FloatType,V0 as Float32BufferAttribute,DX as Float16BufferAttribute,Y9 as FileLoader,V$ as ExtrudeGeometry,E$ as ExternalTexture,I9 as EventDispatcher,H9 as Euler,oQ as EquirectangularRefractionMapping,iQ as EquirectangularReflectionMapping,S5 as EqualStencilFunc,bK as EqualDepth,QX as EqualCompare,p6 as EllipseCurve,sW as EdgesGeometry,l5 as DynamicReadUsage,x5 as DynamicDrawUsage,m5 as DynamicCopyUsage,_K as DstColorFactor,wK as DstAlphaFactor,E9 as DoubleSide,O$ as DodecahedronGeometry,GH as DiscreteInterpolant,OU as DirectionalLightHelper,n6 as DirectionalLight,rG as DetachedBindMode,Z7 as DepthTexture,e8 as DepthStencilFormat,t8 as DepthFormat,fX as DefaultLoadingManager,_5 as DecrementWrapStencilOp,w5 as DecrementStencilOp,NX as DataUtils,pX as DataTextureLoader,q9 as DataTexture,A6 as DataArrayTexture,T6 as Data3DTexture,HU as Cylindrical,x6 as CylinderGeometry,iZ as CustomToneMapping,FK as CustomBlending,eW as CurvePath,N9 as Curve,qK as CullFaceNone,sG as CullFaceFrontBack,EK as CullFaceFront,gZ as CullFaceBack,UH as CubicInterpolant,rW as CubicBezierCurve3,R$ as CubicBezierCurve,w6 as CubeUVReflectionMapping,gX as CubeTextureLoader,o7 as CubeTexture,a8 as CubeRefractionMapping,g7 as CubeReflectionMapping,nW as CubeDepthTexture,DH as CubeCamera,d$ as Controls,TK as ConstantColorFactor,jK as ConstantAlphaFactor,g6 as ConeGeometry,xX as CompressedTextureLoader,b6 as CompressedTexture,wX as CompressedCubeTexture,CX as CompressedArrayTexture,r5 as Compatibility,e0 as ColorManagement,v$ as ColorKeyframeTrack,F0 as Color,WU as Clock,l7 as ClampToEdgeWrapping,F$ as CircleGeometry,nZ as CineonToneMapping,aW as CatmullRomCurve3,N$ as CapsuleGeometry,IX as CanvasTexture,RU as CameraHelper,m6 as Camera,j9 as Cache,mK as ByteType,LH as BufferGeometryLoader,d0 as BufferGeometry,WJ as BufferAttribute,kU as BoxHelper,W8 as BoxGeometry,LU as Box3Helper,AJ as Box3,YU as Box2,_8 as BooleanKeyframeTrack,n7 as Bone,qH as BezierInterpolant,mW as BatchedMesh,iG as BasicShadowMap,F5 as BasicDepthPacking,uJ as BackSide,VU as AxesHelper,cX as AudioLoader,sX as AudioListener,l$ as AudioContext,oX as AudioAnalyser,BH as Audio,aG as AttachedBindMode,MU as ArrowHelper,MH as ArrayCamera,iW as ArcCurve,vX as AnimationUtils,rX as AnimationObjectGroup,tX as AnimationMixer,bX as AnimationLoader,D8 as AnimationClip,IH as AnimationAction,FH as AmbientLight,h5 as AlwaysStencilFunc,fK as AlwaysDepth,WX as AlwaysCompare,iK as AlphaFormat,oZ as AgXToneMapping,pZ as AdditiveBlending,N5 as AdditiveAnimationBlendMode,uK as AddOperation,x7 as AddEquation,sZ as ACESFilmicToneMapping};
