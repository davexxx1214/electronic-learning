const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./katex-DAboHUdD.css","./balance-BVkYKMGq.js","./instruments-CtTYBAR1.js","./dom-DLcxRXhe.js","./kit-BuVWuc2R.js","./frequency-iyU6QKwn.js","./linalg-D1wS_VYo.js","./complex-D4eJcL2x.js","./pf-D-nzYoTR.js","./pu-Cheg3AiX.js","./towers-dYfHAevu.js","./ybus-CK5aTVKu.js","./ybus-CnOyqS1O.js","./drop-Ds5cc00_.js","./nr-C--4n8JL.js","./n1-BTsjMQdz.js","./uhv-D06y-4SQ.js","./freq-C7FJDqWR.js","./ed-DguP0QYU.js","./sc-Droyqe0e.js","./seq-Qt5EH7sk.js","./pv-CUPC-hTo.js","./eac-Bqpq3BcP.js","./feedback-CT-YoXxD.js","./extras-81Qw8KTF.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,At as r,B as i,Bt as a,Cn as o,Ct as s,D as c,Dt as l,E as u,En as d,Et as f,Fn as p,G as m,Gn as h,H as g,I as _,In as v,It as y,J as b,K as x,Kn as S,L as C,M as w,Mn as T,Mt as E,N as D,Nn as O,Nt as k,Ot as A,P as j,Pn as M,Pt as N,Q as ee,Qn as te,R as ne,Rn as re,St as P,T as ie,Tn as ae,Tt as oe,U as se,V as ce,Vn as le,Vt as ue,W as de,Wn as fe,X as pe,Y as me,Yn as he,Z as ge,Zn as _e,_n as ve,_r as F,_t as I,a as ye,ar as be,at as xe,bt as Se,cr as Ce,dr as we,dt as Te,er as Ee,et as De,fr as Oe,ft as ke,g as L,gr as Ae,gt as R,h as z,hr as je,ir as Me,it as Ne,j as Pe,jn as Fe,jt as Ie,k as Le,kt as B,lr as Re,lt as ze,m as V,mr as Be,mt as H,nr as U,nt as Ve,or as W,ot as G,p as He,pr as Ue,pt as We,qn as Ge,rr as Ke,sr as qe,st as Je,tr as Ye,tt as Xe,ur as Ze,ut as Qe,vn as $e,vr as et,vt as K,w as tt,wn as nt,wt as rt,x as q,xn as it,xt as at,yn as ot,yt as st,z as ct}from"./instruments-CtTYBAR1.js";import{t as lt}from"./towers-dYfHAevu.js";import{n as ut,r as dt,t as J}from"./dom-DLcxRXhe.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function ft(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new D(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new D(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new D(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new D(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},mt={basic:{uniforms:je([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:je([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new D(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:je([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new D(0)},specular:{value:new D(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:je([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new D(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:je([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new D(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:je([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:je([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:je([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:je([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:je([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:je([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:je([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:je([X.lights,X.fog,{color:{value:new D(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};mt.physical={uniforms:je([mt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new D(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new D(0)},specularColor:{value:new D(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var ht={r:0,b:0,g:0},gt=new I,_t=new R;_t.set(-1,0,0,0,1,0,0,0,1);function vt(e,t,n,r,i,a){let o=new D(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new ie(1,1,1),new M({name:`BackgroundCubeMaterial`,uniforms:qe(mt.backgroundCube.uniforms),vertexShader:mt.backgroundCube.vertexShader,fragmentShader:mt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_t),l.material.toneMapped=j.getTransfer(i.colorSpace)!==T,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new E(2,2),new M({name:`BackgroundMaterial`,uniforms:qe(mt.background.uniforms),vertexShader:mt.background.vertexShader,fragmentShader:mt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=j.getTransfer(i.colorSpace)!==T,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ht,Ue(e)),n.buffers.color.setClear(ht.r,ht.g,ht.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function yt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function bt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function xt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(F(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function St(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ie,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ct=class extends be{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ne(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ie(5,5,5),i=new M({name:`CubemapFromEquirect`,uniforms:qe(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Qe),new _(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wt=256,Tt=3,Et=20,Dt=256,Ot=16,kt=3,At=new U,jt=new D,Mt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _(1,10,null),this._boxMesh=new K(new ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=At}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(jt));let h=new _(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wt,we(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nt(e,!1,!1),n=Math.log2(e)-Tt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=zt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ft(),this._integrationMaterial=It());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ot);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-kt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Dt*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Nt(e,t,n){return new Ct(e,{minFilter:Te,generateMipmaps:t,type:xe,colorSpace:We,depthBuffer:n})}function Pt(e,t,n){return new M({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ft(){return Pt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dt}u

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
	`)}function It(){return Pt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ot}},`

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
	`)}function Lt(){return Pt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Et}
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
	`)}function Rt(){return Pt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function zt(){return Pt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ct(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Mt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Mt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Vt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ht(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?h:fe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ut(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Wt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ze(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Gt(t,n,r){let i=new WeakMap,a=new Ke;function o(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=i.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let t=s.morphAttributes.position!==void 0,r=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;t===!0&&(p=1),r===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>n.maxTextureSize&&(h=Math.ceil(m/n.maxTextureSize),m=n.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new ce(g,m,h,d);_.type=e,_.needsUpdate=!0;let v=p*4;for(let e=0;e<d;e++){let n=c[e],i=l[e],s=u[e],d=m*h*4*e;for(let e=0;e<n.count;e++){let c=e*v;t===!0&&(a.fromBufferAttribute(n,e),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),r===!0&&(a.fromBufferAttribute(i,e),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),o===!0&&(a.fromBufferAttribute(s,e),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}f={count:d,texture:_,size:new Ye(m,h)},i.set(s,f);function y(){_.dispose(),i.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,`morphTexture`,o.morphTexture,r);else{let e=0;for(let t=0;t<l.length;t++)e+=l[t];let n=s.morphTargetsRelative?1:1-e;c.getUniforms().setValue(t,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(t,`morphTargetInfluences`,l)}c.getUniforms().setValue(t,`morphTargetsTexture`,f.texture,r),c.getUniforms().setValue(t,`morphTargetsTextureSize`,f.size)}return{update:o}}function Kt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var qt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Jt(e,t,n,r,i,a){let o=new be(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=null,d=new c;d.setAttribute(`position`,new ee([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new ee([0,2,0,0,2,0],2));let f=new ot({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new K(d,f),h=new B(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new be(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}),l=new be(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new m(t,n),a===!0&&(u.format=de,u.type=he)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?l:s))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,f.defines={},j.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=qt[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var Yt=new le,Xt=new m(1,1),Zt=new C(1),Qt=new ce,$t=new i,en=new ne,tn=[],nn=[],rn=new Float32Array(16),an=new Float32Array(9),on=new Float32Array(4);function sn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=tn[i];if(a===void 0&&(a=new Float32Array(i),tn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ln(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function un(e,t){let n=nn[t];n===void 0&&(n=new Int32Array(t),nn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cn(n,t))return;e.uniform2fv(this.addr,t),ln(n,t)}}function pn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cn(n,t))return;e.uniform3fv(this.addr,t),ln(n,t)}}function mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cn(n,t))return;e.uniform4fv(this.addr,t),ln(n,t)}}function hn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ln(n,t)}else{if(cn(n,r))return;on.set(r),e.uniformMatrix2fv(this.addr,!1,on),ln(n,r)}}function gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ln(n,t)}else{if(cn(n,r))return;an.set(r),e.uniformMatrix3fv(this.addr,!1,an),ln(n,r)}}function _n(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ln(n,t)}else{if(cn(n,r))return;rn.set(r),e.uniformMatrix4fv(this.addr,!1,rn),ln(n,r)}}function vn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cn(n,t))return;e.uniform2iv(this.addr,t),ln(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cn(n,t))return;e.uniform3iv(this.addr,t),ln(n,t)}}function xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cn(n,t))return;e.uniform4iv(this.addr,t),ln(n,t)}}function Sn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cn(n,t))return;e.uniform2uiv(this.addr,t),ln(n,t)}}function wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cn(n,t))return;e.uniform3uiv(this.addr,t),ln(n,t)}}function Tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cn(n,t))return;e.uniform4uiv(this.addr,t),ln(n,t)}}function En(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Dn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?En(Xt):Yt,n.setTexture2D(t||a,i)}function On(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||$t,i)}function kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?En(Zt):en,n.setTextureCube(t||a,i)}function An(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Qt,i)}function jn(e){switch(e){case 5126:return dn;case 35664:return fn;case 35665:return pn;case 35666:return mn;case 35674:return hn;case 35675:return gn;case 35676:return _n;case 5124:case 35670:return vn;case 35667:case 35671:return yn;case 35668:case 35672:return bn;case 35669:case 35673:return xn;case 5125:return Sn;case 36294:return Cn;case 36295:return wn;case 36296:return Tn;case 35678:case 36198:case 36298:case 36306:case 35682:return Dn;case 35679:case 36299:case 36307:return On;case 35680:case 36300:case 36308:case 36293:return kn;case 36289:case 36303:case 36311:case 36292:return An}}function Mn(e,t){e.uniform1fv(this.addr,t)}function Nn(e,t){let n=sn(t,this.size,2);e.uniform2fv(this.addr,n)}function Pn(e,t){let n=sn(t,this.size,3);e.uniform3fv(this.addr,n)}function Fn(e,t){let n=sn(t,this.size,4);e.uniform4fv(this.addr,n)}function In(e,t){let n=sn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ln(e,t){let n=sn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Rn(e,t){let n=sn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zn(e,t){e.uniform1iv(this.addr,t)}function Bn(e,t){e.uniform2iv(this.addr,t)}function Vn(e,t){e.uniform3iv(this.addr,t)}function Hn(e,t){e.uniform4iv(this.addr,t)}function Un(e,t){e.uniform1uiv(this.addr,t)}function Wn(e,t){e.uniform2uiv(this.addr,t)}function Gn(e,t){e.uniform3uiv(this.addr,t)}function Kn(e,t){e.uniform4uiv(this.addr,t)}function qn(e,t,n){let r=this.cache,i=t.length,a=un(n,i);cn(r,a)||(e.uniform1iv(this.addr,a),ln(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?En(Xt):Yt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Jn(e,t,n){let r=this.cache,i=t.length,a=un(n,i);cn(r,a)||(e.uniform1iv(this.addr,a),ln(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||$t,a[e])}function Yn(e,t,n){let r=this.cache,i=t.length,a=un(n,i);cn(r,a)||(e.uniform1iv(this.addr,a),ln(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?En(Zt):en;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Xn(e,t,n){let r=this.cache,i=t.length,a=un(n,i);cn(r,a)||(e.uniform1iv(this.addr,a),ln(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Qt,a[e])}function Zn(e){switch(e){case 5126:return Mn;case 35664:return Nn;case 35665:return Pn;case 35666:return Fn;case 35674:return In;case 35675:return Ln;case 35676:return Rn;case 5124:case 35670:return zn;case 35667:case 35671:return Bn;case 35668:case 35672:return Vn;case 35669:case 35673:return Hn;case 5125:return Un;case 36294:return Wn;case 36295:return Gn;case 36296:return Kn;case 35678:case 36198:case 36298:case 36306:case 35682:return qn;case 35679:case 36299:case 36307:return Jn;case 35680:case 36300:case 36308:case 36293:return Yn;case 36289:case 36303:case 36311:case 36292:return Xn}}var Qn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jn(t.type)}},$n=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zn(t.type)}},er=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tr=/(\w+)(\])?(\[|\.)?/g;function nr(e,t){e.seq.push(t),e.map[t.id]=t}function rr(e,t,n){let r=e.name,i=r.length;for(tr.lastIndex=0;;){let a=tr.exec(r),o=tr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nr(n,l===void 0?new Qn(s,e,t):new $n(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new er(s),nr(n,e)),n=e}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ar(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var or=37297,sr=0;function cr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var lr=new R;function ur(e){j._getMatrix(lr,j.workingColorSpace,e);let t=`mat3( ${lr.elements.map(e=>e.toFixed(4))} )`;switch(j.getTransfer(e)){case H:return[t,`LinearTransferOETF`];case T:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function dr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+cr(e.getShaderSource(t),r)}return i}function fr(e,t){let n=ur(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var pr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function mr(e,t){let n=pr[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var hr=new U;function gr(){return j.getLuminanceCoefficients(hr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hr.x.toFixed(4)}, ${hr.y.toFixed(4)}, ${hr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function _r(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(br).join(`
`)}function vr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function yr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function br(e){return e!==``}function xr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cr=/^[ \t]*#include +<([\w\d./]+)>/gm;function wr(e){return e.replace(Cr,Tr)}function Tr(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return wr(n)}var Er=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dr(e){return e.replace(Er,Or)}function Or(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function kr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ar={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function jr(e){return Ar[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Mr={302:`ENVMAP_MODE_REFRACTION`};function Nr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Mr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Pr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Fr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Pr[e.combine]||`ENVMAP_BLENDING_NONE`}function Ir(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=jr(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Nr(n),d=Fr(n),f=_r(n),p=vr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(br).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(br).join(`
`),g.length>0&&(g+=`
`)):(h=[kr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(br).join(`
`),g=[kr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:mr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,fr(`linearToOutputTexel`,n.outputColorSpace),gr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(br).join(`
`)),o=wr(o),o=xr(o,n),o=Sr(o,n),s=wr(s),s=xr(s,n),s=Sr(s,n),o=Dr(o),s=Dr(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ar(i,i.VERTEX_SHADER,v),x=ar(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dr(i,b,`vertex`),n=dr(i,x,`fragment`);Ze(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ir(i,m),w=yr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,or)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Lr=0,Rr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zr(e),t.set(e,n)),n}},zr=class{constructor(e){this.id=Lr++,this.code=e,this.usedTimes=0}};function Br(e){return e===1030||e===37490||e===36285}function Vr(e,t,n,r,i,a){let o=new ze,s=new Rr,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=mt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,P=re&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,I=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,L=!!i.specularIntensityMap,Ae=I&&!!i.transmissionMap,R=I&&!!i.thicknessMap,z=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie=P?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:j.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:P,envMapMaxLod:P?Ie.length-1:null,envMapSize:P?Ie[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Br(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:L,transmission:I,transmissionMap:Ae,thicknessMap:R,gradientMap:z,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:R&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&j.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&j.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=mt[t];n=S.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ir(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:C}}function Hr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ur(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ur),r.length>1&&r.sort(t||Wr),i.length>1&&i.sort(t||Wr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Kr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Gr,e.set(t,[i])):n>=r.length?(i=new Gr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function qr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new D};break;case`SpotLight`:n={position:new U,direction:new U,color:new D,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new D,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new D,groundColor:new D};break;case`RectAreaLight`:n={color:new D,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Jr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Yr=0;function Xr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Zr(e){let t=new qr,n=Jr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new I,o=new I;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Xr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Yr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Qr(e){let t=new Zr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function $r(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Qr(e),t.set(n,[a])):r>=i.length?(a=new Qr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ei=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ti=`uniform sampler2D shadow_pass;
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
}`,ni=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ri=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ii=new I,ai=new U,oi=new U;function si(t,n,r){let i=new De,a=new Ye,o=new Ye,s=new Ke,l=new Se,d=new at,f={},p=r.maxTextureSize,h={0:1,1:0,2:2},g=new M({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:ei,fragmentShader:ti}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new c;v.setAttribute(`position`,new u(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new K(v,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(n,r,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||n.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let h=x!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=n.length;l<u;l++){let u=n[l],d=u.shadow;if(d===void 0){F(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let g=d.getFrameExtents();a.multiply(g),o.copy(d.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(o.x=Math.floor(p/g.x),a.x=o.x*g.x,d.mapSize.x=o.x),a.y>p&&(o.y=Math.floor(p/g.y),a.y=o.y*g.y,d.mapSize.y=o.y));let _=t.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||h===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new be(a.x,a.y,{format:ve,type:xe,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new m(a.x,a.y,e),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=se,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe}else u.isPointLight?(d.map=new Ct(a.x),d.map.depthTexture=new C(a.x,_e)):(d.map=new be(a.x,a.y),d.map.depthTexture=new m(a.x,a.y,_e)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=se,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=Qe,d.map.depthTexture.magFilter=Qe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,c);let y=d.camera.layers.mask&4294967294?d.camera.layers:c.layers;for(let e=0;e<v;e++){let n=d.getCamera(e);if(u.isPointLight){let t=d.camera,n=d.matrix,r=u.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),ai.setFromMatrixPosition(u.matrixWorld),t.position.copy(ai),oi.copy(t.position),oi.add(ni[e]),t.up.copy(ri[e]),t.lookAt(oi),t.updateMatrixWorld(),n.makeTranslation(-ai.x,-ai.y,-ai.z),ii.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ii,t.coordinateSystem,t.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)t.setRenderTarget(d.map,e),t.clear();else{e===0&&(t.setRenderTarget(d.map),t.clear());let n=d.getViewport(e);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),f.viewport(s)}i=d.getFrustum(e),T(r,c,n,u,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&S(d,c),d.needsUpdate=!1}x=this.type,b.needsUpdate=!1,t.setRenderTarget(l,u,d)};function S(e,r){let i=n.update(y);g.defines.VSM_SAMPLES!==e.blurSamples&&(g.defines.VSM_SAMPLES=e.blurSamples,_.defines.VSM_SAMPLES=e.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),e.mapPass===null?e.mapPass=new be(a.x,a.y,{format:ve,type:xe}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),g.uniforms.shadow_pass.value=e.map.depthTexture,g.uniforms.resolution.value.set(e.map.width,e.map.height),g.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,g,y,null),_.uniforms.shadow_pass.value=e.mapPass.texture,_.uniforms.resolution.value.set(e.map.width,e.map.height),_.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,_,y,null)}function w(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:l,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function T(e,r,a,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(i))){e.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,e.matrixWorld);let i=n.update(e),s=e.material;if(Array.isArray(s)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=w(e,d,o,c);e.onBeforeShadow(t,e,r,a,i,n,u),t.renderBufferDirect(a,null,i,n,e,u),e.onAfterShadow(t,e,r,a,i,n,u)}}}else if(s.visible){let n=w(e,s,o,c);e.onBeforeShadow(t,e,r,a,i,n,null),t.renderBufferDirect(a,null,i,n,e,null),e.onAfterShadow(t,e,r,a,i,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)T(l[e],r,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ci(e,t){function n(){let t=!1,n=new Ke,r=null,i=new Ke(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ae[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new D(0,0,0),T=0,E=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ee=te>=1);let re=null,P={},ie=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Ke().fromArray(ie),ce=new Ke().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),I(!1),ye(1),de(e.CULL_FACE),ve(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ze(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ze(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ze(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function F(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),I(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function I(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ye(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function be(t){t!==A&&(ee&&e.lineWidth(t),A=t)}function xe(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function Se(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+N-1),re!==t&&(e.activeTexture(t),re=t)}function we(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+N-1:re);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Te(){let t=P[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function R(){try{e.texStorage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function z(){try{e.texStorage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){Ze(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function B(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,P={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new D(0,0,0),T=0,E=!1,O=null,k=null,A=null,j=null,M=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:F,setFlipSided:I,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:B,texStorage2D:R,texStorage3D:z,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:L,compressedTexSubImage3D:Ae,scissor:Fe,viewport:Ie,reset:Re}}function li(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,d=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):Re(`canvas`)}function b(e,t,n){let r=1,i=Le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?H:j.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function A(e){N(e.target)}function M(e){ee(e.target)}function N(e){e.removeEventListener(`dispose`,A),k(e),ne(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&p.delete(e)}function ee(e){e.removeEventListener(`dispose`,M),k(e),P(e)}function te(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):N(t))}g.clear(),p.clear()}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&N(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function ae(){ie=0}function se(){return ie}function ce(e){ie=e}function le(){let e=ie;return e>=i.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e}function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&Fe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function me(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function he(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ge={[nt]:e.REPEAT,[w]:e.CLAMP_TO_EDGE,[rt]:e.MIRRORED_REPEAT},_e={[oe]:e.NEAREST,[l]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[Qe]:e.LINEAR,[ke]:e.LINEAR_MIPMAP_NEAREST,[Te]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&F(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ge[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ge[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ge[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,_e[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,_e[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ve[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ye(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=j.getPrimaries(j.workingColorSpace),r=o.colorSpace===``?null:j.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=b(o.image,!1,i.maxTextureSize);t=Ie(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),m=T(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,C=D(o,t);if(o.isDepthTexture)m=E(o.format===de,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height),y&&xe(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=Oe(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,f,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,f,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data):r===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=Oe(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,C,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<C;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Le(g[0]);n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,h):n.texImage2D(e.TEXTURE_2D,t,m,r,f,h);o.generateMipmaps=!1}else if(_){if(v){let r=Le(t);n.texStorage2D(e.TEXTURE_2D,C,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,f,t);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,o,s){if(o.image.length!==6)return;let c=ye(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=j.getPrimaries(j.workingColorSpace),r=o.colorSpace===``?null:j.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ie(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=T(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,w=l.dataReady,O=D(o,h);I(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(v=E(o.format===de,o.type),C){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,y&&C){k.length>0&&O++;let t=Le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ne(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);Pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?he(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=Ne(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function L(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(i.__webglFramebuffer[0],t,0):De(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&L(t)}function R(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,M),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ne(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),we(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&L(t)}function z(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let je=[];function Me(t){if(t.samples>0){if(Pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(je.length=0,je.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&je.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ne(e){return Math.min(i.maxSamples,e.samples)}function Pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Fe(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Ie(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(j.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ze(`WebGLTextures: Unsupported texture color space:`,n)),t}function Le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=le,this.resetTextureUnits=ae,this.getTextureUnits=se,this.setTextureUnits=ce,this.setTexture2D=fe,this.setTexture2DArray=pe,this.setTexture3D=me,this.setTextureCube=he,this.rebindTextures=Ae,this.setupRenderTarget=R,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Pe,this.dispose=te}function ui(e,t){function n(n,r=``){let i,a=j.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var di=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fi=`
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

}`,pi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pe(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new M({vertexShader:di,fragmentShader:fi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new E(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mi=class extends me{constructor(e,t){super();let n=this,i=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new pi,b={},x=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new Ye,D=null,O=null,k=new r;k.viewport=new Ke;let A=new r;A.viewport=new Ke;let j=[k,A],M=new tt,N=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new W,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new W,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new W,w[e]=t),t.getHandSpace()};function te(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){i.removeEventListener(`select`,te),i.removeEventListener(`selectstart`,te),i.removeEventListener(`selectend`,te),i.removeEventListener(`squeeze`,te),i.removeEventListener(`squeezestart`,te),i.removeEventListener(`squeezeend`,te),i.removeEventListener(`end`,ne),i.removeEventListener(`inputsourceschange`,re);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}N=null,ee=null,v.reset();for(let e in b)delete b[e];if(e.setRenderTarget(S),h=null,p=null,f=null,i=null,C=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?h:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,te),i.addEventListener(`selectstart`,te),i.addEventListener(`selectend`,te),i.addEventListener(`squeeze`,te),i.addEventListener(`squeezestart`,te),i.addEventListener(`squeezeend`,te),i.addEventListener(`end`,ne),i.addEventListener(`inputsourceschange`,re),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,s=null;x.depth&&(s=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?de:se,r=x.stencil?he:_e);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(c),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new be(p.textureWidth,p.textureHeight,{format:a,type:Ge,depthTexture:new m(p.textureWidth,p.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new be(h.framebufferWidth,h.framebufferHeight,{format:a,type:Ge,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await i.requestReferenceSpace(c),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(N!==M.near||ee!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ee=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;P(M,r);for(let e=0;e<a.length;e++)P(a[e],r);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,M,r)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=y*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||h!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)},this.getCameraTexture=function(e){return b[e]};let ae=null;function oe(t,a){if(d=a.getViewerPose(u||s),g=a,d!==null){let t=d.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let a=!1;t.length!==M.cameras.length&&(M.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let i=t[n],o=null;if(h!==null)o=h.getViewport(i);else{let t=f.getViewSubImage(p,i);o=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let s=j[n];s===void 0&&(s=new r,s.layers.enable(n),s.viewport=new Ke,j[n]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),n===0&&(M.matrix.copy(s.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),a===!0&&M.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&_){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new pe,b[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,a,u||s)}ae&&ae(t,a),a.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:a}),g=null}let ce=new ft;ce.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},hi=new I,gi=new R;gi.set(-1,0,0,0,1,0,0,0,1);function _i(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ue(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function vi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var yi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function xi(){return bi===null&&(bi=new g(yi,16,16,ve,xe),bi.name=`DFG_LUT`,bi.minFilter=Qe,bi.magFilter=Qe,bi.wrapS=w,bi.wrapT=w,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Si=class{constructor(e={}){let{canvas:n=Ce(),context:r=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Ge}=e;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=s;let g=m,_=new Set([ue,$e,o]),v=new Set([Ge,_e,Ee,he,te,t]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,C=null,w=[],T=[],E=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,M=null,N=null,ee=null;this._outputColorSpace=Fe;let ne=0,re=0,P=null,ie=-1,ae=null,oe=new Ke,se=new Ke,ce=null,le=new D(0),de=0,fe=n.width,pe=n.height,me=1,ge=null,ve=null,ye=new Ke(0,0,fe,pe),Se=new Ke(0,0,fe,pe),we=!1,Oe=new De,ke=new Xe,L=!1,R=!1,z=new I,je=new U,Ne=new Ke,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Le(){return P===null?me:1}let B=r;function Re(e,t){return n.getContext(e,t)}let ze,V,H,Ve,W,G,He,Ue,We,qe,Je,Ye,Qe,et,K,tt,nt,rt,q,it,at,ot,st;try{let e={alpha:!0,depth:i,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,ut,!1),n.addEventListener(`webglcontextrestored`,dt,!1),n.addEventListener(`webglcontextcreationerror`,J,!1),B===null){let t=`webgl2`;if(B=Re(t,e),B===null)throw Re(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw n.removeEventListener(`webglcontextlost`,ut,!1),n.removeEventListener(`webglcontextrestored`,dt,!1),n.removeEventListener(`webglcontextcreationerror`,J,!1),Ze(`WebGLRenderer: `+e.message),e}function ct(){ze=new Vt(B),ze.init(),at=new ui(B,ze),V=new xt(B,ze,e,at),H=new ci(B,ze),V.reversedDepthBuffer&&p&&H.buffers.depth.setReversed(!0),M=B.createFramebuffer(),N=B.createFramebuffer(),ee=B.createFramebuffer(),Ve=new Wt(B),W=new Hr,G=new li(B,ze,H,W,V,at,Ve),He=new Bt(O),Ue=new pt(B),ot=new yt(B,Ue),We=new Ht(B,Ue,Ve,ot),qe=new Kt(B,We,Ue,ot,Ve),rt=new Gt(B,V,G),K=new St(W),Je=new Vr(O,He,ze,V,ot,K),Ye=new _i(O,W),Qe=new Kr,et=new $r(ze),nt=new vt(O,He,H,qe,h,l),tt=new si(O,qe,V),st=new vi(B,Ve,V,H),q=new bt(B,ze,Ve),it=new Ut(B,ze,Ve),Ve.programs=Je.programs,O.capabilities=V,O.extensions=ze,O.properties=W,O.renderLists=Qe,O.shadowMap=tt,O.state=H,O.info=Ve}g!==1009&&(E=new Jt(g,n.width,n.height,c,i,a));let lt=new mi(O,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,t,r=!0){lt.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=t,n.width=Math.floor(e*me),n.height=Math.floor(t*me),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),E!==null&&E.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,t,r){fe=e,pe=t,me=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(g===1009)Ze(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),H.viewport(oe.copy(ye).multiplyScalar(Le()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),H.scissor(se.copy(Se).multiplyScalar(Le()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){H.setScissorTest(we=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=_.has(t)}if(e){let e=P.texture.type,t=v.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,B.clearBufferiv(B.COLOR,0,b))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,ut,!1),n.removeEventListener(`webglcontextrestored`,dt,!1),n.removeEventListener(`webglcontextcreationerror`,J,!1),nt.dispose(),Qe.dispose(),et.dispose(),G.dispose(),W.dispose(),He.dispose(),qe.dispose(),We.dispose(),ot.dispose(),st.dispose(),Je.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,Ct),lt.removeEventListener(`sessionend`,wt),Tt.stop()};function ut(e){e.preventDefault(),Be(`WebGLRenderer: Context Lost.`),k=!0}function dt(){Be(`WebGLRenderer: Context Restored.`),k=!1;let e=Ve.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;ct(),Ve.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function J(e){Ze(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Y(e){let t=e.target;t.removeEventListener(`dispose`,Y),X(t)}function X(e){mt(e),W.remove(e)}function mt(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Je.releaseProgram(e)}),e.isShaderMaterial&&Je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=It(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=q;if(c!==null&&(h=Ue.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*Le()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Le()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ze.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),L===!0&&K.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),C=et.get(n),C.init(t),T.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),A!==null&&A.updateLights(C.state.lightsArray),R=this.localClippingEnabled,L=K.init(this.clippingPlanes,R),L===!0&&K.setGlobalState(this.clippingPlanes,t),A!==null&&tt.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),C=T.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ze.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new ft;Tt.setAnimationLoop(_t),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){gt=e,lt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},lt.addEventListener(`sessionstart`,Ct),lt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ze(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=E!==null&&(P===null||n)&&E.begin(O,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,P),C=et.get(e,T.length),C.init(t),C.state.textureUnits=G.getTextureUnits(),T.push(C),z.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ke.setFromArrayCamera(t):Oe.setFromProjectionMatrix(z,Me,t.reversedDepth),R=this.localClippingEnabled,L=K.init(this.clippingPlanes,R),S=Qe.get(e,w.length),S.init(),w.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,O.sortObjects)}Et(e,t,0,O.sortObjects),S.finish(),A!==null&&A.updateLights(C.state.lightsArray),O.sortObjects===!0&&S.sort(ge,ve),Ie=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ie&&nt.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),L===!0&&K.beginShadows();let i=C.state.shadowsArray;if(tt.render(i,e,t),L===!0&&K.endShadows(),(r&&E.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ot(n,r,e,a)}Ie&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(S,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),Ie&&nt.render(e),Dt(S,e,t)}P!==null&&re===0&&(G.updateMultisampleRenderTarget(P),G.updateRenderTargetMipmap(P)),r&&E.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),ot.resetDefaultState(),ie=-1,ae=null,T.pop(),T.length>0?(C=T[T.length-1],G.setTextureUnits(C.state.textureUnits),L===!0&&K.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,w.pop(),S=w.length>0?w[w.length-1]:null,A!==null&&A.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ke:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(z);let i=qe.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Ne.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ke:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(z)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&S.push(e,i,a,n,Ne.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),L===!0&&K.setGlobalState(O.clippingPlanes,n),r&&H.viewport(oe.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=ze.has(`EXT_color_buffer_half_float`)||ze.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new be(1,1,{generateMipmaps:!0,type:e?xe:Ge,minFilter:Te,samples:Math.max(4,V.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:j.workingColorSpace})}let i=C.state.transmissionRenderTarget[r.id],o=r.viewport||oe;i.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(i),O.getClearColor(le),de=O.getClearAlpha(),de<1&&O.setClearColor(16777215,.5),O.clear(),Ie&&nt.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),L===!0&&K.setGlobalState(O.clippingPlanes,r),kt(e,n,r),G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i),ze.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i))}O.setRenderTarget(s,c,l),O.setClearColor(le,de),d!==void 0&&(r.viewport=d),O.toneMapping=u}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function jt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Mt(e,t,n){t.isScene!==!0&&(t=Pe);let r=W.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=Je.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=Je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Y),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ft(e,s),d}else s.uniforms=Je.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=Je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=K.uniform),Ft(e,s),r.needsLights=Rt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=jt(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Nt(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Mt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Pt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ir.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ft(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function It(e,t,n,r,i){t.isScene!==!0&&(t=Pe),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?O.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:j.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=C.state.lights;if(L===!0&&(R===!0||e!==ae)){let t=e===ae&&r.id===ie;K.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==K.numPlanes||v.numIntersection!==K.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===jt(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let w=v.currentProgram;(b===!0||S===!0)&&(w=S===!0?Nt(r,t,i,s,h):Mt(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,k=w.getUniforms(),M=v.uniforms;if(H.useProgram(w.program)&&(T=!0,E=!0,D=!0),r.id!==ie&&(ie=r.id,E=!0),T||ae!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,je.setFromMatrixPosition(e.matrixWorld)),V.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,y.state.sunShadowMap,G),y.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,G),y.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,y.state.spotShadowMap,G),y.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,y.state.pointShadowMap,G)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,G),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,G),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,G));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&rt.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=xi()),E){if(k.setValue(B,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&Lt(M,D),a&&r.fog===!0&&Ye.refreshFogUniforms(M,a),Ye.refreshMaterialUniforms(M,r,me,pe,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution}ir.upload(B,Pt(v),M,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ir.upload(B,Pt(v),M,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,w),st.bind(n,w)}}return w}function Lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,H.viewport(oe),H.scissor(se),H.setScissorTest(ce),ie=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(ye).multiplyScalar(me).floor(),se.copy(Se).multiplyScalar(me).floor(),ce=we;if(n!==0&&(r=M),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(oe),H.scissor(se),H.setScissorTest(ce),i){let r=W.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function zt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=V.textureFormatReadable(e.format),t.__typeReadable=V.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=zt(o);if(u.__formatReadable===!1){Ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=P===null?null:W.get(P).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=zt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=P===null?null:W.get(P).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ae(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,N),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){ne=0,re=0,P=null,H.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Me}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=j._getDrawingBufferColorSpace(e),t.unpackColorSpace=j._getUnpackColorSpace()}},Ci=class extends O{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ie;e.deleteAttribute(`uv`);let t=new s({side:1}),n=new s,r=new k(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new K(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Je(e,n,6),o=new A;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new K(e,wi(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new K(e,wi(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new K(e,wi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new K(e,wi(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new K(e,wi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new K(e,wi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wi(e){return new P({color:0,emissive:16777215,emissiveIntensity:e})}var Ti=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Ei=`
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tAO;
uniform vec2 uTexel;      // 1 / half-res size
uniform float uNear;
uniform float uFar;
uniform float uFocus;     // view-space distance in focus
uniform float uRange;     // distance band that stays sharp around the focus
uniform float uScale;     // blur growth per unit of relative defocus, in half-res pixels
uniform float uMaxBlur;   // half-res pixels
uniform float uTaps;

float viewDist(vec2 uv) {
  float d = texture(tDepth, uv).r;
  float z = (uNear * uFar) / ((uFar - uNear) * d - uFar); // perspectiveDepthToViewZ
  return -z;
}
float blurSize(float dist) {
  float off = max(0.0, abs(dist - uFocus) - uRange);
  return clamp(off / dist * uScale, 0.0, uMaxBlur);
}
void main() {
  float centerDist = viewDist(vUv);
  float centerSize = blurSize(centerDist);
  vec3 color = texture(tColor, vUv).rgb * texture(tAO, vUv).r;
  float tot = 1.0;
  float radius = 0.6;
  float ang = 0.0;
  for (int i = 0; i < 96; i++) {
    if (float(i) >= uTaps || radius > uMaxBlur) break;
    vec2 tc = vUv + vec2(cos(ang), sin(ang)) * uTexel * radius;
    vec3 sampleColor = texture(tColor, tc).rgb * texture(tAO, tc).r;
    float sampleDist = viewDist(tc);
    float sampleSize = blurSize(sampleDist);
    if (sampleDist > centerDist) sampleSize = clamp(sampleSize, 0.0, centerSize * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, sampleSize);
    color += mix(color / tot, sampleColor, m);
    tot += 1.0;
    radius += 0.6 / radius;
    ang += 2.39996323;
  }
  outColor = vec4(color / tot, centerSize / max(uMaxBlur, 1e-3));
}`,Di=`
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D tColor;
uniform float uThreshold;
uniform float uKnee;
void main() {
  vec3 c = texture(tColor, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  float soft = clamp(l - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float k = max(soft, l - uThreshold) / max(l, 1e-4);
  outColor = vec4(c * k, 1.0);
}`,Oi=`
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D tColor;
uniform vec2 uTexel;
void main() {
  vec2 t = uTexel;
  vec3 a = texture(tColor, vUv + t * vec2(-2.0, 2.0)).rgb;
  vec3 b = texture(tColor, vUv + t * vec2(0.0, 2.0)).rgb;
  vec3 c = texture(tColor, vUv + t * vec2(2.0, 2.0)).rgb;
  vec3 d = texture(tColor, vUv + t * vec2(-2.0, 0.0)).rgb;
  vec3 e = texture(tColor, vUv).rgb;
  vec3 f = texture(tColor, vUv + t * vec2(2.0, 0.0)).rgb;
  vec3 g = texture(tColor, vUv + t * vec2(-2.0, -2.0)).rgb;
  vec3 h = texture(tColor, vUv + t * vec2(0.0, -2.0)).rgb;
  vec3 i = texture(tColor, vUv + t * vec2(2.0, -2.0)).rgb;
  vec3 j = texture(tColor, vUv + t * vec2(-1.0, 1.0)).rgb;
  vec3 k = texture(tColor, vUv + t * vec2(1.0, 1.0)).rgb;
  vec3 l = texture(tColor, vUv + t * vec2(-1.0, -1.0)).rgb;
  vec3 m = texture(tColor, vUv + t * vec2(1.0, -1.0)).rgb;
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  outColor = vec4(col, 1.0);
}`,ki=`
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D tColor;   // smaller level
uniform sampler2D tBase;    // this level
uniform vec2 uTexel;
uniform float uRadius;
void main() {
  vec2 t = uTexel * uRadius;
  vec3 s = texture(tColor, vUv).rgb * 4.0;
  s += (texture(tColor, vUv + vec2(t.x, 0.0)).rgb + texture(tColor, vUv - vec2(t.x, 0.0)).rgb +
        texture(tColor, vUv + vec2(0.0, t.y)).rgb + texture(tColor, vUv - vec2(0.0, t.y)).rgb) * 2.0;
  s += texture(tColor, vUv + t).rgb + texture(tColor, vUv - t).rgb +
       texture(tColor, vUv + vec2(t.x, -t.y)).rgb + texture(tColor, vUv + vec2(-t.x, t.y)).rgb;
  outColor = vec4(texture(tBase, vUv).rgb + s / 16.0, 1.0);
}`,Ai=`
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D tDepth;
uniform float uNear;
uniform float uFar;
uniform vec2 uProj;       // tan(fov/2) * (aspect, 1)
uniform float uRadius;    // world units
uniform float uIntensity;
uniform vec2 uTexel;      // one texel of the depth buffer
float viewDist(vec2 uv) {
  float d = texture(tDepth, uv).r;
  return (uNear * uFar) / (uFar - (uFar - uNear) * d);
}
vec3 viewPos(vec2 uv) {
  float z = viewDist(uv);
  return vec3((uv * 2.0 - 1.0) * uProj * z, -z);
}
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
void main() {
  vec3 P = viewPos(vUv);
  if (-P.z > uFar * 0.6) { outColor = vec4(1.0); return; }
  // normal from the nearer of the two neighbours on each axis: screen-space derivatives of a half-resolution
  // pass put stripes on flat ground
  vec3 Pr = viewPos(vUv + vec2(uTexel.x, 0.0));
  vec3 Pl = viewPos(vUv - vec2(uTexel.x, 0.0));
  vec3 Pu = viewPos(vUv + vec2(0.0, uTexel.y));
  vec3 Pd = viewPos(vUv - vec2(0.0, uTexel.y));
  vec3 dx = abs(Pr.z - P.z) < abs(P.z - Pl.z) ? Pr - P : P - Pl;
  vec3 dy = abs(Pu.z - P.z) < abs(P.z - Pd.z) ? Pu - P : P - Pd;
  vec3 N = normalize(cross(dx, dy));
  float rUv = uRadius / (-P.z * 2.0 * uProj.y);
  float rot = ign(gl_FragCoord.xy) * 6.2831853;
  float occ = 0.0;
  const int TAPS = 14;
  for (int i = 0; i < TAPS; i++) {
    float f = (float(i) + 0.5) / float(TAPS);
    float a = rot + float(i) * 2.39996323;
    vec2 uv = vUv + vec2(cos(a), sin(a)) * rUv * sqrt(f) * vec2(uProj.y / uProj.x, 1.0);
    vec3 v = viewPos(uv) - P;
    float d2 = dot(v, v);
    float fall = max(0.0, 1.0 - d2 / (uRadius * uRadius * 4.0));
    occ += max(0.0, dot(N, v) - 0.0022 * -P.z - 0.06 * sqrt(d2)) / (d2 + 0.02) * fall;
  }
  float ao = clamp(1.0 - uIntensity * occ * (2.0 * uRadius / float(TAPS)), 0.0, 1.0);
  outColor = vec4(vec3(ao), 1.0);
}`,ji=`
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D tSharp;
uniform sampler2D tDof;
uniform sampler2D tBloom;
uniform sampler2D tLens;
uniform sampler2D tAO;
uniform vec2 uAoTexel;
uniform float uContrast;
uniform float uDof;        // 0 = off
uniform float uBloom;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;
uniform float uTime;
uniform vec3 uTint;        // multiplied into the mid-tones
uniform vec4 uLens;        // centre xy (uv), radius (in uv of height), on/off
uniform float uAspect;
uniform float uSaturation;

vec3 aces(vec3 x) {
  // Narkowicz fit of the ACES filmic curve
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  float ao = 0.25 * (texture(tAO, vUv + uAoTexel * vec2(0.5, 0.5)).r + texture(tAO, vUv + uAoTexel * vec2(-0.5, 0.5)).r + texture(tAO, vUv + uAoTexel * vec2(0.5, -0.5)).r + texture(tAO, vUv - uAoTexel * vec2(0.5, 0.5)).r);
  vec3 sharp = texture(tSharp, vUv).rgb * ao;
  vec3 col = sharp;
  if (uDof > 0.0) {
    vec4 d = texture(tDof, vUv);
    col = mix(sharp, d.rgb, smoothstep(0.04, 0.45, d.a) * uDof);
  }
  // the lens shows another reading of the same view inside a circle
  float lensMix = 0.0;
  if (uLens.w > 0.0) {
    vec2 p = (vUv - uLens.xy) * vec2(uAspect, 1.0);
    float r = length(p);
    float inside = 1.0 - smoothstep(uLens.z - 0.0015, uLens.z + 0.0015, r);
    vec3 lens = texture(tLens, vUv).rgb;
    lensMix = inside * uLens.w;
    col = mix(col, lens, lensMix);
  }
  col += texture(tBloom, vUv).rgb * uBloom * (1.0 - lensMix);
  col *= uExposure;
  // filmic curve: mostly on luminance (keeps painted colours calm), partly per channel (soft highlight roll-off)
  float lin = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 byLuma = col * (aces(vec3(lin)).r / max(lin, 1e-4));
  col = clamp(mix(byLuma, aces(col), 0.4), 0.0, 1.0);
  col = mix(col, col * col * (3.0 - 2.0 * col), uContrast);
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma), col, uSaturation);
  col *= mix(vec3(1.0), uTint, 4.0 * luma * (1.0 - luma));
  vec2 q = vUv - 0.5;
  float vig = smoothstep(0.95, 0.25, length(q * vec2(1.0, 1.15)));
  col *= mix(1.0, vig, uVignette);
  col = toSRGB(col);
  col += (hash(vUv * 1024.0 + uTime) - 0.5) * uGrain;
  outColor = vec4(col, 1.0);
}`;function Mi(e,t){return new ot({glslVersion:Ve,vertexShader:`in vec3 position; in vec2 uv;\n${Ti}`,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})}var Ni=class{renderer;settings;sceneRT;lensRT;dofRT;aoRT;aoMat;white;bloomRTs=[];bloomUp=[];quad;cam=new B(-1,1,1,-1,0,1);scene=new O;dofMat;brightMat;downMat;upMat;gradeMat;w=2;h=2;focus=300;range=20;blurScale=60;lensOn=0;lensCentre=new Ye(.5,.5);lensRadius=.2;constructor(e,t){this.renderer=e,this.settings=t;let n=new m(2,2);n.type=_e,this.sceneRT=new be(2,2,{type:xe,samples:t.msaa,depthTexture:n,depthBuffer:!0}),this.lensRT=new be(2,2,{type:xe,samples:Math.min(4,t.msaa)});let r=()=>new be(2,2,{type:xe,depthBuffer:!1,minFilter:Qe,magFilter:Qe});this.dofRT=r(),this.aoRT=new be(2,2,{depthBuffer:!1,minFilter:Qe,magFilter:Qe}),this.white=new g(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0,this.aoMat=Mi(Ai,{tDepth:{value:null},uNear:{value:1},uFar:{value:1e3},uProj:{value:new Ye(1,1)},uRadius:{value:1.7},uIntensity:{value:1},uTexel:{value:new Ye}});for(let e=0;e<6;e++)this.bloomRTs.push(r()),this.bloomUp.push(r());this.dofMat=Mi(Ei,{tColor:{value:null},tDepth:{value:null},tAO:{value:null},uTexel:{value:new Ye},uNear:{value:1},uFar:{value:1e3},uFocus:{value:300},uRange:{value:20},uScale:{value:60},uMaxBlur:{value:12},uTaps:{value:t.dofTaps}}),this.brightMat=Mi(Di,{tColor:{value:null},uThreshold:{value:1},uKnee:{value:.5}}),this.downMat=Mi(Oi,{tColor:{value:null},uTexel:{value:new Ye}}),this.upMat=Mi(ki,{tColor:{value:null},tBase:{value:null},uTexel:{value:new Ye},uRadius:{value:1}}),this.gradeMat=Mi(ji,{tSharp:{value:null},tDof:{value:null},tBloom:{value:null},tLens:{value:null},tAO:{value:null},uAoTexel:{value:new Ye},uContrast:{value:.3},uDof:{value:1},uBloom:{value:.55},uExposure:{value:1},uVignette:{value:.38},uGrain:{value:.018},uTime:{value:0},uTint:{value:new D(1,1,1)},uLens:{value:new Ke(.5,.5,.2,0)},uAspect:{value:1},uSaturation:{value:.94}}),this.quad=new K(new E(2,2),this.gradeMat),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setMsaa(e){this.sceneRT.samples!==e&&(this.sceneRT.samples=e,this.lensRT.samples=Math.min(4,e),this.sceneRT.dispose(),this.lensRT.dispose(),this.settings.msaa=e)}setSize(e,t){this.w=Math.max(2,Math.floor(e)),this.h=Math.max(2,Math.floor(t)),this.sceneRT.setSize(this.w,this.h),this.lensRT.setSize(this.w,this.h),this.dofRT.setSize(Math.ceil(this.w/2),Math.ceil(this.h/2)),this.aoRT.setSize(Math.ceil(this.w/2),Math.ceil(this.h/2));let n=Math.ceil(this.w/2),r=Math.ceil(this.h/2);for(let e=0;e<this.bloomRTs.length;e++)this.bloomRTs[e].setSize(n,r),this.bloomUp[e].setSize(n,r),n=Math.max(2,Math.ceil(n/2)),r=Math.max(2,Math.ceil(r/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.cam)}render(e,t,n,r,i=null){let a=this.renderer;a.setRenderTarget(this.sceneRT),n();let o=this.gradeMat.uniforms;this.lensOn>0&&r&&(a.setRenderTarget(this.lensRT),r(),o.tLens.value=this.lensRT.texture);let s=this.settings.ao!==!1&&this.settings.dof;if(s){let t=this.aoMat.uniforms;t.tDepth.value=this.sceneRT.depthTexture,t.uNear.value=e.near,t.uFar.value=e.far;let n=Math.tan(e.fov*Math.PI/360);t.uProj.value.set(n*e.aspect,n),t.uTexel.value.set(1/this.sceneRT.width,1/this.sceneRT.height),this.pass(this.aoMat,this.aoRT)}let c=s?this.aoRT.texture:this.white;if(o.tAO.value=c,o.uAoTexel.value.set(1/this.aoRT.width,1/this.aoRT.height),this.settings.dof){let t=this.dofMat.uniforms;t.tAO.value=c,t.tColor.value=this.sceneRT.texture,t.tDepth.value=this.sceneRT.depthTexture,t.uTexel.value.set(1/this.dofRT.width,1/this.dofRT.height),t.uNear.value=e.near,t.uFar.value=e.far,t.uFocus.value=this.focus,t.uRange.value=this.range,t.uScale.value=this.blurScale*(this.h/1080),t.uMaxBlur.value=11*(this.h/1080),t.uTaps.value=this.settings.dofTaps,this.pass(this.dofMat,this.dofRT)}if(this.settings.bloom){this.brightMat.uniforms.tColor.value=this.sceneRT.texture,this.pass(this.brightMat,this.bloomRTs[0]);for(let e=1;e<this.bloomRTs.length;e++){let t=this.bloomRTs[e-1];this.downMat.uniforms.tColor.value=t.texture,this.downMat.uniforms.uTexel.value.set(1/t.width,1/t.height),this.pass(this.downMat,this.bloomRTs[e])}let e=this.bloomRTs[this.bloomRTs.length-1];for(let t=this.bloomRTs.length-2;t>=0;t--)this.upMat.uniforms.tColor.value=e.texture,this.upMat.uniforms.tBase.value=this.bloomRTs[t].texture,this.upMat.uniforms.uTexel.value.set(1/e.width,1/e.height),this.pass(this.upMat,this.bloomUp[t]),e=this.bloomUp[t];o.tBloom.value=e.texture}o.tSharp.value=this.sceneRT.texture,o.tDof.value=this.dofRT.texture,o.uDof.value=+!!this.settings.dof,this.settings.bloom||(o.uBloom.value=0),o.uTime.value=t%64,o.uAspect.value=this.w/this.h,o.uLens.value.set(this.lensCentre.x,this.lensCentre.y,this.lensRadius,this.lensOn),this.pass(this.gradeMat,i)}dispose(){this.sceneRT.dispose(),this.lensRT.dispose(),this.dofRT.dispose(),this.aoRT.dispose(),[...this.bloomRTs,...this.bloomUp].forEach(e=>e.dispose())}},Pi={low:{dof:!1,dofTaps:0,bloom:!1,msaa:0,scale:.75,shadow:0,maxDpr:1},medium:{dof:!0,dofTaps:28,bloom:!0,msaa:4,scale:1,shadow:2048,maxDpr:1.5},high:{dof:!0,dofTaps:64,bloom:!0,msaa:4,scale:1,shadow:4096,maxDpr:2}},Fi=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,Ii=(e,t,n)=>e+(t-e)*n,Li=390/1920,Ri=class{host;renderer;scene=new O;lensScene=new O;camera=new r(21,16/9,20,1400);post;key;fill;rim;tier;view={target:[0,0,0],dist:420,az:.25,el:.62};from=null;to=null;flyT=0;flyDur=1;flyDone=null;orbit={az:0,el:0,zoom:1,panX:0,panZ:0};safeLeft=0;fitK=0;fitDx=0;cssW=1920;cssH=1080;orbitGoal={az:0,el:0,zoom:1,panX:0,panZ:0};parallax=new Ye;limits={az:.9,elMin:-.25,elMax:.5,zoomMin:.45,zoomMax:1.25,pan:90};updaters=new Set;picks=[];raycaster=new it;hovered=null;dragging=null;downAt=null;orbiting=!1;time=0;mood=.5;moodGoal=.5;reducedMotion=!1;allowOrbit=!0;blurGain=1;frameHook=null;running=!1;last=0;fpsAcc=0;fpsN=0;fps=60;drawCalls=0;triangles=0;backdrop;uiHidden=!1;constructor(e,t){this.host=e,this.tier=t;let n=document.createElement(`canvas`);n.className=`stage-canvas`,e.appendChild(n),this.renderer=new Si({canvas:n,antialias:!1,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),this.renderer.outputColorSpace=We,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=Pi[t].shadow>0,this.renderer.shadowMap.type=1,this.renderer.info.autoReset=!1,this.post=new Ni(this.renderer,{...Pi[t]});let r=new Mt(this.renderer);this.scene.environment=r.fromScene(new Ci,.04).texture,this.scene.environmentIntensity=.28,r.dispose();let i=new K(new re(900,32,16),new M({side:1,depthWrite:!1,fog:!1,uniforms:{uDeep:{value:new D(q.backdropDeep)},uWarm:{value:new D(q.backdropWarm)},uGlow:{value:1}},vertexShader:`varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vDir; uniform vec3 uDeep; uniform vec3 uWarm; uniform float uGlow;
          void main(){
            float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
            float pool = exp(-pow((vDir.y + 0.02) * 3.2, 2.0)) * (0.55 + 0.45 * max(0.0, -vDir.z));
            vec3 c = mix(uDeep, uWarm, pool * uGlow);
            c *= mix(0.55, 1.0, smoothstep(0.0, 0.5, h));
            gl_FragColor = vec4(c, 1.0);
          }`}));i.renderOrder=-10,this.backdrop=i,this.scene.add(i),this.key=new x(16773596,3.2),this.key.position.set(-210,190,150),this.key.castShadow=Pi[t].shadow>0;let a=this.key.shadow;a.mapSize.set(Pi[t].shadow||512,Pi[t].shadow||512),a.camera.near=60,a.camera.far=700,a.bias=-4e-4,a.normalBias=.35,a.radius=3.5,this.fitShadow(new U(0,0,0),175),this.scene.add(this.key,this.key.target),this.fill=new G(11124970,5916212,.62),this.scene.add(this.fill),this.rim=new x(10469631,.7),this.rim.position.set(180,120,-220),this.scene.add(this.rim),this.lensScene.background=new D(1323594),this.bindPointer(n),this.resize(),new ResizeObserver(()=>this.resize()).observe(e)}fitShadow(e,t){let n=this.key.shadow.camera;this.key.target.position.copy(e);let r=new U(-210,190,150).normalize();this.key.position.copy(e).addScaledVector(r,340),n.left=-t,n.right=t,n.top=t,n.bottom=-t,n.updateProjectionMatrix(),this.key.shadow.needsUpdate=!0}setTier(e){this.tier=e;let t=Pi[e];Object.assign(this.post.settings,{dof:t.dof,dofTaps:t.dofTaps,bloom:t.bloom,scale:t.scale}),this.post.setMsaa(t.msaa),this.renderer.shadowMap.enabled=t.shadow>0,this.key.castShadow=t.shadow>0,t.shadow>0&&(this.key.shadow.mapSize.set(t.shadow,t.shadow),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.scene.traverse(e=>{let t=e.material;t&&(t.needsUpdate=!0)}),this.resize(),this.tierHooks.forEach(t=>t(e))}tierHooks=[];onTier(e){this.tierHooks.push(e),e(this.tier)}resize(){let e=this.host.clientWidth||window.innerWidth,t=this.host.clientHeight||window.innerHeight;this.cssW=e,this.cssH=t;let n=Pi[this.tier],r=Math.min(window.devicePixelRatio||1,n.maxDpr)*this.post.settings.scale;this.renderer.setPixelRatio(1),this.renderer.setSize(Math.round(e*r),Math.round(t*r),!1),this.renderer.domElement.style.width=`${e}px`,this.renderer.domElement.style.height=`${t}px`,this.post.setSize(Math.round(e*r),Math.round(t*r)),this.camera.aspect=e/t;let i=e/t;this.camera.fov=i>=1.6?21:2*Math.atan(Math.tan(21*Math.PI/360)*1.6/i)*180/Math.PI,this.camera.updateProjectionMatrix()}onUpdate(e){return this.updaters.add(e),()=>this.updaters.delete(e)}getView(){return{...this.view,target:[...this.view.target]}}flyTo(e,t=1.8,n){this.reducedMotion&&(t=Math.min(t,.01)),this.from=this.getView(),this.from.az+=this.orbit.az,this.from.el+=this.orbit.el,this.from.dist*=this.orbit.zoom,this.from.target=[this.from.target[0]+this.orbit.panX,this.from.target[1],this.from.target[2]+this.orbit.panZ],this.orbit={az:0,el:0,zoom:1,panX:0,panZ:0},this.orbitGoal={az:0,el:0,zoom:1,panX:0,panZ:0};let r=e.az-this.from.az;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;this.to={...e,az:this.from.az+r},this.flyT=0,this.flyDur=Math.max(t,.001),this.flyDone=n??null}setView(e){this.view={...e,target:[...e.target]},this.from=this.to=null,this.orbit={az:0,el:0,zoom:1,panX:0,panZ:0},this.orbitGoal={az:0,el:0,zoom:1,panX:0,panZ:0}}get flying(){return this.to!==null}setMood(e,t=!1){this.moodGoal=e,t&&(this.mood=e)}get moodNow(){return this.mood}applyCamera(e){if(this.to&&this.from){this.flyT=Math.min(1,this.flyT+e/this.flyDur);let t=Fi(this.flyT),n=this.from,r=this.to,i=Math.hypot(n.target[0]-r.target[0],n.target[2]-r.target[2]),a=Math.sin(Math.PI*t)*Math.min(.35,i/500);if(this.view={target:[Ii(n.target[0],r.target[0],t),Ii(n.target[1],r.target[1],t),Ii(n.target[2],r.target[2],t)],dist:Ii(n.dist,r.dist,t)*(1+a),az:Ii(n.az,r.az,t),el:Ii(n.el,r.el,t),focusRange:Ii(n.focusRange??22,r.focusRange??22,t),blur:Ii(n.blur??60,r.blur??60,t)},this.flyT>=1){this.view={...r,target:[...r.target]},this.from=this.to=null;let e=this.flyDone;this.flyDone=null,e?.()}}let t=1-Math.exp(-e*7),n=this.orbit,r=this.orbitGoal;n.az+=(r.az-n.az)*t,n.el+=(r.el-n.el)*t,n.zoom+=(r.zoom-n.zoom)*t,n.panX+=(r.panX-n.panX)*t,n.panZ+=(r.panZ-n.panZ)*t;let i=this.view,a=this.reducedMotion?0:this.parallax.x,o=this.reducedMotion?0:this.parallax.y,s=i.az+n.az+a*.02,c=Math.min(1.45,Math.max(.12,i.el+n.el-o*.012));{let t=this.cssW,n=this.cssH,r=this.safeLeft>0&&this.safeLeft<.45*t?this.safeLeft:0,i=t/n>=1.6?n*16/9:16/9*t/1.6,a=r?Math.min(1,(t-r)/(.796875*i)):1,o=r?r/2-Li/2*a*i:0,s=this.fitK===0?1:1-Math.exp(-e*5);this.fitK+=(a-this.fitK)*s,this.fitDx+=(o-this.fitDx)*s}let l=i.dist*n.zoom/this.fitK,u=this.cssH/2/(l*Math.tan(this.camera.fov*Math.PI/360)),d=this.fitDx/u,f=i.target[0]+n.panX-d*Math.cos(s),p=i.target[1],m=i.target[2]+n.panZ+d*Math.sin(s);this.camera.position.set(f+l*Math.cos(c)*Math.sin(s),p+l*Math.sin(c),m+l*Math.cos(c)*Math.cos(s)),this.camera.lookAt(f,p,m),this.camera.updateMatrixWorld(),this.post.focus=l,this.post.range=(i.focusRange??22)*Math.max(.6,n.zoom),this.post.blurScale=(i.blur??60)*this.blurGain}applyMood(e){this.mood+=(this.moodGoal-this.mood)*(1-Math.exp(-e*1.2));let t=this.mood,n=new D,r=[[0,16768184,3],[.5,16773340,3.7],[.85,16760704,2.9],[1,9215456,.78]],i=0;for(;i<r.length-2&&t>r[i+1][0];)i++;let a=r[i],o=r[i+1],s=Math.min(1,Math.max(0,(t-a[0])/(o[0]-a[0])));n.set(a[1]).lerp(new D(o[1]),s),this.key.color.copy(n),this.key.intensity=Ii(a[2],o[2],s);let c=Math.min(1,Math.max(0,(t-.85)/.15));this.fill.intensity=Ii(.62,.5,c),this.fill.color.set(11124970).lerp(new D(6254520),c),this.rim.intensity=Ii(.7,.35,c),this.scene.environmentIntensity=Ii(.28,.17,c),this.backdrop.material.uniforms.uGlow.value=Ii(1,.45,c);let l=this.post.gradeMat.uniforms;l.uExposure.value=Ii(1,1.2,c),l.uTint.value.setRGB(Ii(1.02,.96,c),1,Ii(.97,1.06,c)),l.uBloom.value=Ii(.42,.8,c)}get night(){return Math.min(1,Math.max(0,(this.mood-.8)/.2))}pick(e){return this.picks.push(e),()=>{let t=this.picks.indexOf(e);t>=0&&this.picks.splice(t,1),this.hovered===e&&(this.hovered=null),this.dragging===e&&(this.dragging=null)}}rayFrom(e){let t=this.renderer.domElement.getBoundingClientRect(),n=new Ye((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);return this.raycaster.setFromCamera(n,this.camera),this.raycaster.ray}hitTest(e){this.rayFrom(e);let t=null;for(let e of this.picks){if(!e.object.visible||!e.object.parent)continue;let n=this.raycaster.intersectObject(e.object,!0)[0];n&&(!t||n.distance<t.hit.distance)&&(t={pick:e,hit:n})}return t}project(e){let t=e.clone().project(this.camera),n=this.renderer.domElement.getBoundingClientRect();return{x:(t.x*.5+.5)*n.width,y:(-t.y*.5+.5)*n.height,behind:t.z>1}}clickAt(e){let t=this.project(e),n=this.renderer.domElement.getBoundingClientRect(),r=this.hitTest({clientX:n.left+t.x,clientY:n.top+t.y});return r?(r.pick.onClick?.(r.hit),!0):!1}bindPointer(e){e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();if(this.parallax.set((t.clientX-n.left)/n.width*2-1,(t.clientY-n.top)/n.height*2-1),this.dragging){this.dragging.onDrag?.(this.rayFrom(t).clone(),t);return}if(this.orbiting&&this.downAt){let e=t.movementX,n=t.movementY;if(t.shiftKey||t.buttons===2){let t=this.view.dist*this.orbit.zoom/900,r=this.view.az+this.orbit.az;this.orbitGoal.panX=zi(this.orbitGoal.panX-(e*Math.cos(r)+n*Math.sin(r))*t,this.limits.pan),this.orbitGoal.panZ=zi(this.orbitGoal.panZ-(-e*Math.sin(r)+n*Math.cos(r))*t,this.limits.pan)}else this.orbitGoal.az=zi(this.orbitGoal.az-e*.004,this.limits.az),this.orbitGoal.el=Math.min(this.limits.elMax,Math.max(this.limits.elMin,this.orbitGoal.el+n*.003));return}if(this.downAt?.pick?.onDragStart&&Math.hypot(t.clientX-this.downAt.x,t.clientY-this.downAt.y)>4){let n=this.downAt.pick;n.onDragStart(this.downAt.hit)!==!1&&(this.dragging=n,e.setPointerCapture(t.pointerId),n.onDrag?.(this.rayFrom(t).clone(),t));return}if(this.downAt&&!this.downAt.pick&&this.allowOrbit){Math.hypot(t.clientX-this.downAt.x,t.clientY-this.downAt.y)>4&&(this.orbiting=!0,e.setPointerCapture(t.pointerId));return}let r=this.hitTest(t)?.pick??null;r!==this.hovered&&(this.hovered?.onHover?.(!1),this.hovered=r,r?.onHover?.(!0),e.style.cursor=r?r.cursor??`pointer`:this.allowOrbit?`grab`:`default`)}),e.addEventListener(`pointerdown`,e=>{let t=this.hitTest(e);this.downAt={x:e.clientX,y:e.clientY,t:performance.now(),pick:t?.pick??null,hit:t?.hit??null}});let t=t=>{this.dragging?(this.dragging.onDragEnd?.(),this.dragging=null):this.downAt&&!this.orbiting&&Math.hypot(t.clientX-this.downAt.x,t.clientY-this.downAt.y)<5&&this.downAt.pick&&this.downAt.hit&&this.downAt.pick.onClick?.(this.downAt.hit),this.orbiting=!1,this.downAt=null,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=Math.exp((e.ctrlKey?e.deltaY*.01:e.deltaY*.0012)*1);this.orbitGoal.zoom=Math.min(this.limits.zoomMax,Math.max(this.limits.zoomMin,this.orbitGoal.zoom*t))},{passive:!1})}nudgeOrbit(e,t,n=1){this.orbitGoal.az=zi(this.orbitGoal.az+e,this.limits.az),this.orbitGoal.el=Math.min(this.limits.elMax,Math.max(this.limits.elMin,this.orbitGoal.el+t)),this.orbitGoal.zoom=Math.min(this.limits.zoomMax,Math.max(this.limits.zoomMin,this.orbitGoal.zoom*n))}start(){if(this.running)return;this.running=!0,this.last=performance.now();let e=t=>{if(!this.running)return;requestAnimationFrame(e);let n=Math.min(.05,(t-this.last)/1e3);this.last=t,this.frame(n),this.fpsAcc+=n,this.fpsN++,this.fpsAcc>=.5&&(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0)};requestAnimationFrame(e)}stop(){this.running=!1}frame(e,t=null){this.time+=e;for(let t of this.updaters)t(e,this.time);this.applyCamera(e),this.applyMood(e),this.frameHook?.(),this.renderer.info.reset(),this.post.render(this.camera,this.reducedMotion?0:this.time,()=>{this.renderer.clear(),this.renderer.render(this.scene,this.camera)},()=>{this.renderer.clear(),this.renderer.render(this.lensScene,this.camera)},t),this.drawCalls=this.renderer.info.render.calls,this.triangles=this.renderer.info.render.triangles}capture(e,t,n){let r=n?{view:this.view,orbit:{...this.orbit},from:this.from,to:this.to}:null;n&&(this.view={...n,target:[...n.target]},this.orbit={az:0,el:0,zoom:1,panX:0,panZ:0},this.from=this.to=null);let i=this.renderer.domElement.width,a=this.renderer.domElement.height,o=this.camera.aspect,s=this.camera.fov,c=new be(e,t,{type:Ge});this.renderer.setSize(e,t,!1),this.post.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.frame(0,c);let l=new Uint8Array(e*t*4);this.renderer.readRenderTargetPixels(c,0,0,e,t,l),c.dispose(),r&&(this.view=r.view,this.orbit=r.orbit,this.from=r.from,this.to=r.to),this.renderer.setSize(i,a,!1),this.post.setSize(i,a),this.camera.aspect=o,this.camera.fov=s,this.camera.updateProjectionMatrix();let u=document.createElement(`canvas`);u.width=e,u.height=t;let d=u.getContext(`2d`),f=d.createImageData(e,t);for(let n=0;n<t;n++){let r=(t-1-n)*e*4;f.data.set(l.subarray(r,r+e*4),n*e*4)}return d.putImageData(f,0,0),u}get hidden(){return this.uiHidden}};function zi(e,t){return Math.min(t,Math.max(-t,e))}var Bi={x0:-120,x1:120,z0:-75,z1:75},Z={plant:[-92,34],plantYard:[-73,29],townSub:[-40,40],town:[-19,57],factory:[17,58],s1:[-50,-34],s2:[-18,-42],s3:[14,-30],s4:[-6,-10],s5:[-40,-8],dam:[-104,-28],base:[-58,-58],wind:[-96,-52],recv:[96,-54],hall:[94,8],hallYard:[86,-8],dispatch:[52,-28],console:[40,-4],flywheel:[65,-1],v1:[20,-12],v2:[27,6],v3:[35,24],weakSub:[44,43],weakTown:[49,57],yard:[87,50],hamlet:[108,31],turbo:[-88,46],machine:[89,19]},Vi=[{at:Z.plant,r:17,y:.4,kind:`concrete`},{at:Z.plantYard,r:6,y:.4,kind:`gravel`},{at:Z.townSub,r:6.5,y:.3,kind:`gravel`},{at:Z.town,r:15,y:.3,kind:`paving`},{at:Z.factory,r:11,y:.3,kind:`concrete`},{at:Z.s1,r:6.5,y:1,kind:`gravel`},{at:Z.s2,r:6.5,y:1.2,kind:`gravel`},{at:Z.s3,r:6.5,y:.8,kind:`gravel`},{at:Z.s4,r:6.5,y:.5,kind:`gravel`},{at:Z.s5,r:6.5,y:.6,kind:`gravel`},{at:Z.base,r:11,y:3.2,kind:`gravel`},{at:Z.recv,r:11,y:.8,kind:`gravel`},{at:Z.hall,r:13,y:.4,kind:`concrete`},{at:Z.hallYard,r:6,y:.4,kind:`gravel`},{at:Z.dispatch,r:8,y:6.5,kind:`paving`,blend:12},{at:Z.console,r:9,y:.4,kind:`grass`},{at:Z.flywheel,r:10,y:.3,kind:`grass`},{at:Z.v1,r:5,y:.5,kind:`paving`},{at:Z.v2,r:5,y:.4,kind:`paving`},{at:Z.v3,r:5,y:.4,kind:`paving`},{at:Z.weakSub,r:5,y:.3,kind:`gravel`},{at:Z.weakTown,r:12,y:.3,kind:`paving`},{at:Z.yard,r:13,y:.3,kind:`concrete`},{at:[54.6,39.8],r:5.6,y:.3,kind:`gravel`},{at:[62.6,39.8],r:5.6,y:.3,kind:`gravel`},{at:[71.6,64.8],r:12,y:.3,kind:`grass`},{at:[46.6,70.8],r:12.5,y:.3,kind:`grass`}],Hi=[[-116,-40],[-110,-34],[-104,-28],[-91,-13],[-72,-1],[-62,16],[-63,36],[-56,56],[-52,76]];function Ui(e,t,n,r=0){let i=[e],a=-(t[1]-e[1]),o=t[0]-e[0],s=Math.hypot(a,o)||1;for(let c=1;c<=n;c++){let l=c/(n+1),u=r*4*l*(1-l);i.push([e[0]+(t[0]-e[0])*l+a/s*u,e[1]+(t[1]-e[1])*l+o/s*u])}return i.push(t),i}var Q=(e,t,n)=>[e[0]+t,e[1]+n],Wi=[{id:`plant-town`,kind:`k220`,kv:220,zone:`balance`,path:Ui(Q(Z.plantYard,3,1),Q(Z.townSub,-4,-1),3,2)},{id:`plant-s5`,kind:`k220`,kv:220,zone:`pu`,path:Ui(Q(Z.plantYard,2,-4),Q(Z.s5,-4,3),3,-3)},{id:`dam-s1`,kind:`k220`,kv:220,zone:`nr`,path:Ui(Q(Z.dam,7,2),Q(Z.s1,-5,0),3,-2)},{id:`s1-s2`,kind:`k220`,kv:220,zone:`ybus`,path:Ui(Q(Z.s1,4,-1),Q(Z.s2,-4,1),2,-1.5)},{id:`s2-s3`,kind:`k220`,kv:220,zone:`ybus`,path:Ui(Q(Z.s2,4,1),Q(Z.s3,-4,-1),2,-1.5)},{id:`s3-s4`,kind:`k220`,kv:220,zone:`ybus`,path:Ui(Q(Z.s3,-3,3),Q(Z.s4,3,-3),2,1)},{id:`s4-s5`,kind:`k220`,kv:220,zone:`ybus`,path:Ui(Q(Z.s4,-4,0),Q(Z.s5,4,0),2,1.5)},{id:`s5-s1`,kind:`k220`,kv:220,zone:`ybus`,path:Ui(Q(Z.s5,-2,-4),Q(Z.s1,2,4),2,-1)},{id:`s5-town`,kind:`k110`,kv:110,zone:`balance`,path:Ui(Q(Z.s5,0,4),Q(Z.townSub,0,-4),5,2)},{id:`feeder`,kind:`k110`,kv:110,zone:`drop`,path:[...Ui(Q(Z.s3,2,4),Q(Z.v1,0,0),2).slice(0,-1),...Ui(Z.v1,Z.v2,2).slice(0,-1),...Ui(Z.v2,Z.v3,2).slice(0,-1),...Ui(Z.v3,Q(Z.weakSub,-1,-3),2)]},{id:`town-factory`,kind:`pole10`,kv:10,zone:`pf`,endHeight:2.4,path:Ui(Q(Z.townSub,4,3),Q(Z.factory,-9,0),8,5)},{id:`uhv`,kind:`k1000`,kv:1e3,zone:`uhv`,path:Ui(Q(Z.base,8,-2),Q(Z.recv,-8,-3),6,-3)},{id:`hall-recv`,kind:`k220d`,kv:500,zone:`eac`,path:Ui(Q(Z.hallYard,1,-4),Q(Z.recv,0,8),2,2)},{id:`recv-s3`,kind:`k500`,kv:500,zone:`nr`,path:Ui(Q(Z.recv,-8,3),Q(Z.s3,5,-2),4,-4)},{id:`base-s1`,kind:`k220`,kv:220,zone:`uhv`,path:Ui(Q(Z.base,2,8),Q(Z.s1,-1,-5),1,1)}],Gi=[[[-120,50],[-104,47],[-82,48],[-66,46],[-58,44],[-46,47],[-30,50],[-6,50],[10,49],[30,47],[42,49],[62,47],[80,42],[100,40],[120,42]],[[-30,50],[-28,30],[-22,8],[-14,-8],[-6,-20],[0,-36],[4,-52],[2,-75]],[[-14,-8],[4,-4],[22,2],[36,8],[52,6],[74,10],[84,14]],[[36,8],[44,-8],[48,-18],[47,-24]]],Ki=[[60,23,6.5],[67,23,7],[74,23,6.5],[81,27,5.5],[99,25,5.5],[Z.machine[0],Z.machine[1],8.5],[74,63,6],[80.5,63.5,6],[87,62,6],[94,62,6],[100,60,7],[106.5,59.5,7],[112,60,5],[99.5,52,5],[106,52,5],[99.5,45,4.5],[75,52,4.5],[87,69,6],[78,69,5],[96,68,5],[103,68,6],[109,66,5],[71,51,7.5],[66,54,5],[72,57,5],[41.6,24.3,3],[43.6,32.1,3],[-78,64.5,11],[-40.2,66.6,8.5],[-38.5,55,9.5],[-74.5,36.5,2.5],[-66.3,34.4,2.5],[-47.3,42.8,2.5],[-32.6,41.2,2.5],[Z.turbo[0],Z.turbo[1],7],[4.8,46.2,8.5],[21.2,45,8.5],[17,71.5,13.5],[35,70,6],[3.2,62.4,3.5],[30.4,63.6,3.5],[-13,22,9.5],[0,23,10],[13,22,9.5],[-11,31,9],[11,31,9],[-36,-25,10],[-26,-25,10],[-16,-25,10],[-2.8,19.4,11.5],[-4.1,.5,4.5],[14.6,30.1,5],[12.5,-24.5,3],[16.5,-10.5,3],[23.5,7.5,3],[31.5,25.5,3],[-52.5,-13,5],[-44,-54.5,6],[19,-53.5,6],[31,-53.5,5],[82,-52,6],[-6,-26,11],[54,-7,5],[57,-11,5],[62,-14,5],[68,-14,5],[73,-11,5],[77,-7,5.5],[80.5,-2.5,4.5],[50,24,7],[57,24,7],[64,24,7],[70,18,6.5],[77,18,6.5],[82,19,5],[70.5,23.5,5],[80.5,23.5,5],[71,27.5,5],[79.5,27.5,5],[48,30.5,4],[55,30.5,4],[62.5,30.5,4],[72.5,-16,3],[76.5,-19,3],[79,-13.5,3],[44,33,4],[49,33,5],[56,33,5],[62,33,5],[66.5,35.5,4.5],[56,39.5,4.5],[72,35,5.5],[79,35,5.5],[85,36,4.5],[50,39,4],[62,39.5,4],[70,41,4],[79,41.5,4]];function qi(e,t){let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Ji(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=qi(n,r),l=qi(n+1,r),u=qi(n,r+1),d=qi(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function Yi(e,t,n=4){let r=0,i=.5,a=1;for(let o=0;o<n;o++)r+=i*Ji(e*a,t*a),i*=.5,a*=2.03;return r}var Xi=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Zi(e,t,n){let r=1/0,i=0,a=0;for(let o=0;o<n.length-1;o++){let[s,c]=n[o],[l,u]=n[o+1],d=l-s,f=u-c,p=Math.min(1,Math.max(0,((e-s)*d+(t-c)*f)/(d*d+f*f))),m=Math.hypot(e-s-d*p,t-c-f*p);m<r&&(r=m,i=(o+p)/(n.length-1),a=o)}return{d:r,t:i,seg:a}}var Qi=[[-103,-66,27,24],[-84,-72,19,18],[-118,-54,20,17],[-90,-40,10,11],[-118,-20,12,14],[-72,-74,9,12],[-40,-76,4,14],[30,-78,5,20],[112,-22,5,16],[118,24,3.5,12]],$i=-.55,ea=4.6,ta=2/(Hi.length-1);function na(e,t){let n=.5+1.5*(Yi(e*.035+11,t*.035+7)-.45);n+=.5*(Yi(e*.11,t*.11,3)-.45);let r=0;for(let[n,i,a,o]of Qi){let s=Math.hypot(e-n,t-i)/o;s<1.6&&(r+=a*Math.exp(-s*s*2.2))}if(r>.2){let n=1-Math.abs(2*Yi(e*.07+3,t*.07+5,4)-.94);r*=.72+.42*n}n+=r;let i=Zi(e,t,Hi),a=i.t<ta,o=a?5.5:2.6+3.2*Xi(ta,1,i.t),s=Xi(o*4.5,o*1.2,i.d);n+=(Math.min(n,(a?1.6:.25)+.6)-n)*s*(a?.9:.8);let c=Xi(o*1.15,o*.45,i.d);return n+=((a?1.2:-1.4500000000000002)-n)*c,n}function ra(e,t){let n=na(e,t);for(let r of Vi){let i=Math.hypot(e-r.at[0],t-r.at[1]),a=r.blend??7;if(i<r.r+a){let e=r.y??na(r.at[0],r.at[1]);n+=(e-n)*Xi(r.r+a,r.r,i)}}return n}var ia=[{at:[-8,20],w:16,d:11,yaw:.25,a:13483404,b:12628095},{at:[8,30],w:14,d:10,yaw:-.2,a:10398584,b:9609068},{at:[-12,34],w:12,d:9,yaw:.1,a:14076316,b:13286798},{at:[4,12],w:11,d:8,yaw:.55,a:9412720,b:8688998},{at:[56,26],w:15,d:11,yaw:-.3,a:13483404,b:12628095},{at:[68,32],w:10,d:12,yaw:.2,a:10398584,b:9609068},{at:[-28,18],w:9,d:13,yaw:-.4,a:11055232,b:10265716},{at:[70,-30],w:13,d:9,yaw:.3,a:13483404,b:12628095},{at:[-86,8],w:11,d:9,yaw:.6,a:10398584,b:9609068},{at:[22,-52],w:14,d:9,yaw:-.1,a:13286798,b:12431490},{at:[108,62],w:12,d:10,yaw:.15,a:11055232,b:10265716}];function aa(e,t,n=0){for(let r of ia){let i=e-r.at[0],a=t-r.at[1],o=Math.cos(r.yaw),s=Math.sin(r.yaw);if(Math.abs(i*o+a*s)<r.w/2+n&&Math.abs(-i*s+a*o)<r.d/2+n)return!0}return!1}var oa=e=>new D(e).convertSRGBToLinear(),sa=oa(q.grass),ca=oa(q.meadow),la=oa(q.forest),ua=oa(q.rock),da=oa(12894131),fa=oa(q.sand),pa=oa(6121050),ma=oa(q.gravel),ha=oa(q.paving),ga=oa(11842990);function _a(e,t,n,r,i){let a=Yi(e*.09+40,t*.09+17,3);i.copy(sa).lerp(ca,Xi(.3,.62,a)),i.lerp(la,Xi(3,9,n)*.6);for(let n of ia){let r=e-n.at[0],a=t-n.at[1],o=Math.cos(n.yaw),s=Math.sin(n.yaw),c=r*o+a*s,l=-r*s+a*o;if(Math.abs(c)<n.w/2&&Math.abs(l)<n.d/2){let e=Math.min(n.w/2-Math.abs(c),n.d/2-Math.abs(l)),t=Math.sin(l*3.2)>0?n.a:n.b;i.lerp(oa(t),Xi(0,.6,e)*.92)}}let o=Zi(e,t,Hi),s=o.t<ta?5.5:2.6+3.2*Xi(ta,1,o.t);i.lerp(fa,Xi(s*1.7,s*1.1,o.d)*.85),i.lerp(pa,Xi(s*1,s*.6,o.d)),i.lerp(ua,Xi(.55,.95,r)),i.lerp(da,Xi(15,23,n)*.8);for(let n of Vi){if(n.kind===`grass`)continue;let r=e-n.at[0],a=t-n.at[1],o=(Yi(e*.35+3,t*.35+8,2)-.45)*(n.kind===`paving`?3.2:.8),s=(n.kind===`paving`?Math.hypot(r,a):(Math.abs(r)**5+Math.abs(a)**5)**.2*1.08)+o;if(s<n.r+1.5){let e=n.kind===`gravel`?ma:n.kind===`paving`?ha:ga;i.lerp(e,Xi(n.r+.8,n.r-1.2,s)*(n.kind===`gravel`?.9:n.kind===`paving`?.62:.8))}}let c=.94+.12*qi(Math.round(e*3),Math.round(t*3));return i.multiplyScalar(c),i}var va=[-112,-37],ya=17;function ba(e,t,n,r){let i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=t*o[0]+n*o[1]-r,l=t*s[0]+n*s[1]-r;if(c<=0&&i.push(o),c<0!=l<0&&c!==l){let e=c/(c-l);i.push([o[0]+(s[0]-o[0])*e,o[1]+(s[1]-o[1])*e])}}return i}function xa(e,t){let n=Hi[2];return e+t<n[0]+n[1]-.6?Math.hypot(e-va[0],t-va[1])<ya?ea:-1/0:Zi(e,t,Hi).d<7?$i:-1/0}var Sa=class e{group=new Ne;ground;cloud={value:new U(0,0,0)};hole={value:new U(0,0,0)};static BASE_Y=-5;static TABLE_Y=-7.2;height=ra;constructor(t=.5){let{x0:n,x1:r,z0:i,z1:a}=Bi,o=Math.round((r-n)/t),l=Math.round((a-i)/t),d=new Float32Array((o+1)*(l+1)*3),f=new Float32Array((o+1)*(l+1)*3),p=new Float32Array((o+1)*(l+1));for(let e=0;e<=l;e++)for(let r=0;r<=o;r++){let a=n+r*t,s=i+e*t,c=e*(o+1)+r,l=ra(a,s);p[c]=l,d[c*3]=a,d[c*3+1]=l,d[c*3+2]=s}let m=new D;for(let e=0;e<=l;e++)for(let r=0;r<=o;r++){let a=e*(o+1)+r,s=p[e*(o+1)+Math.min(o,r+1)]-p[e*(o+1)+Math.max(0,r-1)],c=p[Math.min(l,e+1)*(o+1)+r]-p[Math.max(0,e-1)*(o+1)+r],u=Math.hypot(s,c)/(2*t);_a(n+r*t,i+e*t,p[a],u,m),f[a*3]=m.r,f[a*3+1]=m.g,f[a*3+2]=m.b}let h=[];for(let e=0;e<l;e++)for(let t=0;t<o;t++){let n=e*(o+1)+t,r=n+1,i=n+o+1,a=i+1;h.push(n,i,r,r,i,a)}let g=new c;g.setAttribute(`position`,new u(d,3)),g.setAttribute(`color`,new u(f,3)),g.setIndex(h),g.computeVertexNormals();let _=new s({vertexColors:!0,roughness:.92,metalness:0}),v=this.cloud,y=this.hole;_.onBeforeCompile=e=>{e.uniforms.uCloud=v,e.uniforms.uHole=y,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorldP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWorldP = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
           varying vec3 vWorldP; uniform vec3 uCloud; uniform vec3 uHole;
           float cHash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
           float cNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
             return mix(mix(cHash(i), cHash(i+vec2(1,0)), f.x), mix(cHash(i+vec2(0,1)), cHash(i+vec2(1,1)), f.x), f.y); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
           if (uHole.z > 0.0 && distance(vWorldP.xz, uHole.xy) < uHole.z) discard;
           { vec2 q = (vWorldP.xz + uCloud.xy) * 0.016;
             float c = cNoise(q) * 0.6 + cNoise(q * 2.1 + 3.7) * 0.4;
             diffuseColor.rgb *= 1.0 - uCloud.z * smoothstep(0.52, 0.78, c);
             // flock: fine speckle so the ground reads as scattered material, not flat paint
             // each octave fades out before it would alias (its cell must stay larger than about two pixels)
             float px = max(fwidth(vWorldP.x), fwidth(vWorldP.z));
             float fl = (cNoise(vWorldP.xz * 5.5) - 0.5) * 0.6 * clamp(1.0 - px * 5.5 * 2.2, 0.0, 1.0)
                      + (cNoise(vWorldP.xz * 13.0) - 0.5) * 0.4 * clamp(1.0 - px * 13.0 * 2.2, 0.0, 1.0);
             diffuseColor.rgb *= 1.0 + 0.22 * fl; }`)},this.ground=new K(g,_),this.ground.receiveShadow=!0,this.ground.castShadow=!1,this.group.add(this.ground);let b=[],x=[],S=[],C=[oa(9402974),oa(8021584),oa(10521194),oa(6641222),oa(9073752)],w=(t,n,r,i,a,o)=>{let s=ra(t,n),c=ra(r,i),l=(t,n,r,i)=>t+(e.BASE_Y-t)*n/5+(n>0&&n<5?.35*Math.sin((r+i)*.11+n*1.7):0);for(let e=0;e<5;e++){let u=l(s,e,t,n),d=l(s,e+1,t,n),f=l(c,e,r,i),p=l(c,e+1,r,i),m=C[e%C.length],h=r-t,g=(i-n)*a-h*o>0?[t,u,n,r,f,i,t,d,n,r,f,i,r,p,i,t,d,n]:[t,u,n,t,d,n,r,f,i,r,f,i,t,d,n,r,p,i];b.push(...g);for(let e=0;e<6;e++)x.push(m.r,m.g,m.b),S.push(a,0,o)}},T=t;for(let e=n;e<r-1e-6;e+=T)w(e+T,a,e,a,0,1),w(e,i,e+T,i,0,-1);for(let e=i;e<a-1e-6;e+=T)w(n,e+T,n,e,-1,0),w(r,e,r,e+T,1,0);let E=new c;E.setAttribute(`position`,new ee(b,3)),E.setAttribute(`color`,new ee(x,3)),E.setAttribute(`normal`,new ee(S,3));let O=new K(E,new s({vertexColors:!0,roughness:.95}));O.receiveShadow=!0,this.group.add(O);let k=new V,A=r-n,j=a-i;k.box(A+3.2,1,j+3.2,0,e.BASE_Y-1,0,q.walnut),k.box(A+6.5,1.2,j+6.5,0,e.TABLE_Y,0,q.walnutDark);for(let t of[-1,1])for(let n of[-1,1])k.box(2.2,1.12,2.2,t*(A/2+.9),e.BASE_Y-1.06,n*(j/2+.9),q.brass);let M=k.mesh(L.satin);this.group.add(M);let N=2048,te=document.createElement(`canvas`);te.width=te.height=N;let ne=te.getContext(`2d`);ne.fillStyle=`#4a3220`,ne.fillRect(0,0,N,N);let re=He(77);for(let e=0;e<N;e+=30){let t=.82+re()*.36;ne.fillStyle=`rgb(${Math.round(78*t)}, ${Math.round(52*t)}, ${Math.round(33*t)})`,ne.fillRect(0,e,N,29);for(let t=0;t<9;t++){let n=e+2+re()*25;ne.strokeStyle=`rgba(${re()<.5?`24, 14, 8`:`118, 84, 54`}, ${.1+re()*.16})`,ne.lineWidth=.6+re()*1.2,ne.beginPath(),ne.moveTo(0,n);for(let r=0;r<=N;r+=96)ne.lineTo(r,n+Math.sin(r*.007+t+e)*1.8);ne.stroke()}ne.fillStyle=`rgba(12, 8, 5, 0.75)`,ne.fillRect(0,e+30-1,N,1);for(let t=0;t<2;t++)ne.fillRect(Math.round(re()*N),e,1,29)}let P=ne.createRadialGradient(N/2,N/2,N*.1,N/2,N/2,N/2);P.addColorStop(0,`rgba(4, 3, 3, 0)`),P.addColorStop(.24,`rgba(4, 3, 3, 0.18)`),P.addColorStop(.38,`rgba(4, 3, 3, 0.62)`),P.addColorStop(.52,`rgba(4, 3, 3, 0.94)`),P.addColorStop(.64,`rgba(4, 3, 3, 1)`),P.addColorStop(1,`rgba(4, 3, 3, 1)`),ne.fillStyle=P,ne.fillRect(0,0,N,N);let ie=new Le(te);ie.colorSpace=Fe,ie.anisotropy=8;let ae=new K(new Pe(520,64),new s({map:ie,roughness:.42,metalness:0}));ae.rotation.x=-Math.PI/2,ae.position.y=e.TABLE_Y,ae.receiveShadow=!0,this.group.add(ae),this.group.add(this.buildWater())}buildWater(){let e=new Ne,t=[],n=[],r=[],i=Hi.length-1;for(let e=16;e<=i*8;e++){let t=e/8,n=Math.min(i-1,Math.floor(t)),a=t-n,o=Hi[Math.max(0,n-1)],s=Hi[n],c=Hi[n+1],l=Hi[Math.min(i,n+2)],u=(e,t,n,r)=>.5*(2*t+(n-e)*a+(2*e-5*t+4*n-r)*a*a+(3*t-e-3*n+r)*a*a*a);r.push([u(o[0],s[0],c[0],l[0]),u(o[1],s[1],c[1],l[1])])}for(let e=0;e<r.length;e++){let i=r[Math.max(0,e-1)],a=r[Math.min(r.length-1,e+1)],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s)||1,l=7.5,[u,d]=r[e],f=Math.min(Bi.z1,d),p=o/c*l*(d>Bi.z1?0:1);if(t.push(u-s/c*l,$i,Math.min(Bi.z1,f+p),u+s/c*l,$i,Math.min(Bi.z1,f-p)),e>0){let t=(e-1)*2;n.push(t,t+2,t+1,t+1,t+2,t+3)}}let a=new c;a.setAttribute(`position`,new ee(t,3)),a.setIndex(n),a.computeVertexNormals();let o=new K(a,L.water);o.receiveShadow=!0,e.add(o);let l=Hi[2],u=[];for(let e=0;e<40;e++)u.push([va[0]+ya*Math.cos(e/40*Math.PI*2),va[1]+ya*Math.sin(e/40*Math.PI*2)]);u=ba(u,1,1,l[0]+l[1]-.6),u=ba(u,-1,0,-Bi.x0);let d=new p(u.map(([e,t])=>new Ye(e,-t))),f=new K(new v(d),L.water);f.rotation.x=-Math.PI/2,f.position.y=ea,f.receiveShadow=!0,e.add(f);let m=[],h=.75,g=(e,t,n,r)=>{let i=xa(e,t),a=xa(n,r),o=ra(e,t),s=ra(n,r);i>o+.02&&a>s+.02&&m.push(e,i,t,e,o,t,n,a,r,n,a,r,e,o,t,n,s,r)};for(let e=Bi.x0;e<Bi.x1-1e-6;e+=h)g(e+h,Bi.z1+.02,e,Bi.z1+.02);for(let e=Bi.z0;e<Bi.z1-1e-6;e+=h)g(Bi.x0-.02,e+h,Bi.x0-.02,e);if(m.length){let t=new c;t.setAttribute(`position`,new ee(m,3)),t.computeVertexNormals(),e.add(new K(t,new s({color:q.waterDeep,roughness:.15,metalness:0,side:2})))}return e}},Ca=`
  attribute float aU;
  attribute float aSag;
  attribute float aSide;
  uniform float uSagExtra;
  uniform vec2 uSide;      // energy of the left (x < 0) and right (x > 0) circuit of a double-circuit line
  varying float vU;
  varying float vOn;
  varying vec3 vN;
  void main() {
    vU = aU;
    vOn = aSide < -0.5 ? uSide.x : aSide > 0.5 ? uSide.y : 1.0;
    vN = normalize(mat3(modelMatrix) * normal);
    vec3 p = position;
    p.y -= aSag * uSagExtra;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`,wa=`
  uniform float uTime;
  uniform float uEnergy;   // 0 dead … 1 energised
  uniform float uLoad;     // loading as a fraction of the rating
  uniform float uFlow;     // signed bead speed (units/s); 0 hides the beads
  uniform float uBead;     // bead strength
  uniform float uLight;    // scene light level
  uniform vec3 uColor;     // flow colour
  varying float vU;
  varying float vOn;
  varying vec3 vN;
  void main() {
    float lit = 0.35 + 0.65 * clamp(dot(normalize(vN), normalize(vec3(-0.45, 0.75, 0.4))), 0.0, 1.0);
    vec3 metal = vec3(0.10, 0.105, 0.11) * lit * uLight;
    // heating: cool below 60 %, amber near the rating, glowing red above it
    float hot = smoothstep(0.6, 1.0, uLoad);
    float over = smoothstep(1.0, 1.35, uLoad);
    vec3 heat = mix(vec3(1.0, 0.55, 0.12), vec3(1.0, 0.12, 0.04), over) * (0.5 * hot + 2.6 * over);
    float bead = 0.0;
    if (uFlow != 0.0) {
      float ph = fract(vU / 5.0 - uTime * uFlow / 5.0);
      bead = smoothstep(0.0, 0.08, ph) * smoothstep(0.34, 0.1, ph);
    }
    vec3 c = metal + uEnergy * vOn * (uColor * (0.10 + uBead * 2.4 * bead) + heat);
    gl_FragColor = vec4(c, 1.0);
  }`;function Ta(e){return new M({vertexShader:Ca,fragmentShader:wa,uniforms:{uTime:{value:0},uEnergy:{value:0},uLoad:{value:0},uFlow:{value:0},uBead:{value:1},uLight:{value:1},uSagExtra:{value:0},uSide:{value:new Ye(1,1)},uColor:{value:new D(e).convertSRGBToLinear()}}})}function Ea(e,t,n,r,i,a,o=12,s=5,c=0){let l=t.distanceTo(n),u=l*i,d=n.clone().sub(t),f=new U(d.z,0,-d.x).normalize(),p=e.pos.length/3;for(let i=0;i<=o;i++){let p=i/o,m=4*p*(1-p),h=t.clone().lerp(n,p);h.y-=u*m;let g=d.clone();g.y-=u*4*(1-2*p),g.normalize();let _=new U().crossVectors(f,g).normalize();for(let t=0;t<s;t++){let n=t/s*Math.PI*2,i=f.clone().multiplyScalar(Math.cos(n)).addScaledVector(_,Math.sin(n));e.pos.push(h.x+i.x*r,h.y+i.y*r,h.z+i.z*r),e.nor.push(i.x,i.y,i.z),e.u.push(a+l*p),e.sag.push(m),e.side?.push(c)}}for(let t=0;t<o;t++)for(let n=0;n<s;n++){let r=p+t*s+n,i=p+t*s+(n+1)%s,a=r+s,o=i+s;e.idx.push(r,a,i,i,a,o)}return l}function Da(e){let t=new c;return t.setAttribute(`position`,new ee(e.pos,3)),t.setAttribute(`normal`,new ee(e.nor,3)),t.setAttribute(`aU`,new ee(e.u,1)),t.setAttribute(`aSag`,new ee(e.sag,1)),e.side&&t.setAttribute(`aSide`,new ee(e.side,1)),t.setIndex(e.idx),t.computeBoundingSphere(),t}var Oa=class{opts;group=new Ne;material;wires;towers=null;spine=[];length;energised=0;goal={energy:0,load:0,flow:0};constructor(e){this.opts=e;let t=lt(e.kind),{path:n,ground:r}=e,i=n.length,a=e.endHeight??t.height*.42,o=e.sag??.04;this.material=Ta(e.color??16765562);let s=Math.max(0,i-2),c=new A;s>0&&(this.towers=new Je(t.geometry,L.metal,s),this.towers.castShadow=!0,this.towers.receiveShadow=!0);let l=[],u=[];for(let o=0;o<i;o++){let[s,d]=n[o],f=n[Math.max(0,o-1)],p=n[Math.min(i-1,o+1)],m=Math.atan2(p[0]-f[0],p[1]-f[1]),h=r(s,d),g=new I().compose(new U(s,h,d),new N().setFromAxisAngle(new U(0,1,0),m),new U(1,1,1));if(o===0||o===i-1){let n=t.attach.map(e=>e.x),r=Math.max(...n.map(Math.abs),.001),i=e.endSpread??r*.6;l.push(t.attach.map(e=>new U(e.x/r*i,a,0).applyMatrix4(g))),u.push(t.ground.map(e=>new U(e.x/r*i*.5,a+1.1,0).applyMatrix4(g)))}else c.position.set(s,h,d),c.rotation.set(0,m,0),c.updateMatrix(),this.towers.setMatrixAt(o-1,c.matrix),l.push(t.attach.map(e=>e.clone().applyMatrix4(g))),u.push(t.ground.map(e=>e.clone().applyMatrix4(g)));let _=l[o].reduce((e,t)=>e.add(t),new U).multiplyScalar(1/l[o].length);this.spine.push(_)}let d={pos:[],nor:[],u:[],sag:[],idx:[],side:[]},f=e.kind===`k220d`,p={pos:[],nor:[],u:[],sag:[],idx:[]},m=0;for(let e=0;e<i-1;e++){let n=0;for(let r=0;r<t.attach.length;r++)n=Ea(d,l[e][r],l[e+1][r],t.wire,o,m,12,5,f?Math.sign(t.attach[r].x):0);for(let n=0;n<t.ground.length;n++)Ea(p,u[e][n],u[e+1][n],t.wire*.55,o*.7,m,8,4);m+=n}if(this.length=m,this.wires=new K(Da(d),this.material),this.wires.frustumCulled=!1,this.group.add(this.wires),p.pos.length){let e=new K(Da(p),ka);e.frustumCulled=!1,this.group.add(e)}this.towers&&(this.towers.instanceMatrix.needsUpdate=!0,this.towers.computeBoundingSphere(),this.group.add(this.towers))}set(e,t=0,n=0){this.goal.energy=e,this.goal.load=t,this.goal.flow=n}update(e,t,n=1){let r=this.material.uniforms,i=1-Math.exp(-e*6);r.uEnergy.value+=(this.goal.energy-r.uEnergy.value)*i,r.uLoad.value+=(this.goal.load-r.uLoad.value)*i,r.uFlow.value=this.goal.flow,r.uTime.value=t,r.uLight.value=n;let a=r.uLoad.value;r.uSagExtra.value=Math.min(1.6,.55*a*a)*(this.opts.sag??.04)*12,this.energised=r.uEnergy.value}circuits(e,t){this.material.uniforms.uSide.value.set(e,t)}onCircuit(e,t,n=1.6){let r=this.at(e),i=this.at(Math.min(1,e+.01)).sub(this.at(Math.max(0,e-.01))),a=new U(i.z,0,-i.x).normalize();return r.addScaledVector(a,t*n)}at(e){let t=this.spine.length-1,n=Math.min(t-1e-6,Math.max(0,e*t)),r=Math.floor(n);return this.spine[r].clone().lerp(this.spine[r+1],n-r)}},ka=new s({color:3159098,roughness:.6,metalness:.6});function Aa(e,t=7){let n=new Ne,r=He(t),i=new V;i.cyl(.07,.1,.5,0,0,0,7031344,5),i.cone(.62,1,0,.35,0,16777215,7),i.cone(.48,.9,0,.9,0,16777215,7),i.cone(.3,.8,0,1.45,0,16777215,7);let a=new V;a.cyl(.08,.11,.6,0,0,0,7031344,5),a.sphere(.62,0,1.05,0,16777215,.95,7),a.sphere(.42,.34,.85,.18,16777215,.9,6),a.sphere(.4,-.3,.9,-.2,16777215,.9,6);let o=[[4876104,4152384,5665616,4481610],[7112272,8228952,6257228,9411166,7638100,10130008]],s=new A,c=new D;return[i,a].forEach((t,i)=>{let a=e.filter(e=>e.kind===i);if(!a.length)return;let l=new Je(t.geometry(),L.paint,a.length);a.forEach((e,t)=>{s.position.set(e.x,e.y-.05,e.z),s.rotation.set(0,r()*6.28,0);let n=e.s*(.8+r()*.5);s.scale.set(n,n*(.9+r()*.35),n),s.updateMatrix(),l.setMatrixAt(t,s.matrix);let a=o[i];c.set(a[Math.floor(r()*a.length)]).convertSRGBToLinear(),c.multiplyScalar(.85+r()*.3),l.setColorAt(t,c)}),l.castShadow=!0,l.receiveShadow=!0,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere(),n.add(l)}),n}var ja=[q.wall1,q.wall2,q.wall3,15919832,14931648],Ma=[q.roofTerracotta,q.roofTerracotta,10245184,q.roofSlate,q.roofSlate,q.roofOchre,9064254],Na=(e,t)=>t[Math.floor(e()*t.length)],Pa=class{sectors;sectorOf;bs;materials;level;goal;flicker=0;transform=null;constructor(e=1,t=null){this.sectors=e,this.sectorOf=t,this.bs=Array.from({length:e},()=>new V),this.materials=Array.from({length:e},()=>new st({vertexColors:!0})),this.level=Array(e).fill(0),this.goal=Array(e).fill(0)}add(e,t,n,r,i,a,o){let s=o()<.72?.55+o()*.45:.12,c=new E(r,i),l=new I().compose(new U(e,t,n),new N().setFromAxisAngle(new U(0,1,0),a),new U(1,1,1)),u=new D().setScalar(s).convertLinearToSRGB().getHex(),d=this.sectorOf?Math.min(this.sectors-1,Math.max(0,this.sectorOf(e,n))):0;this.bs[d].add(c,u,l)}mesh(){let e=new Ne;return this.bs.forEach((t,n)=>e.add(new K(t.geometry(),this.materials[n]))),this.apply(0),e}set(e,t){t===void 0?this.goal.fill(e):this.goal[t]=e}apply(e){let t=this.flicker>0?1-this.flicker*(.5+.5*Math.sin(e*31)*Math.sin(e*7.3)):1;this.materials.forEach((e,n)=>{let r=Math.max(0,this.level[n]*t);e.color.setRGB(.05+3.4*r,.07+2.3*r,.1+1*r)})}update(e,t){let n=1-Math.exp(-e*5);for(let e=0;e<this.sectors;e++)this.level[e]+=(this.goal[e]-this.level[e])*n;this.apply(t)}};function Fa(e,t,n,r,i,a,o,s=1){let c=(2+o()*1.4)*s,l=(1.5+o()*.6)*s,u=(1.15+o()*.5)*s*(o()<.25?1.7:1),d=Na(o,ja);if(e.box(c,u,l,n,r-.15,i,d,a),e.roof(c,.55*l,l,n,r-.15+u,i,Na(o,Ma),a,.14*s),o()<.5){let t=n+Math.cos(a)*c*.25,o=i-Math.sin(a)*c*.25;e.box(.22*s,.5*s,.22*s,t,r+u+.1*l,o,9067076,a)}let f=u>1.9*s?2:1,p=Math.max(2,Math.round(c/(.7*s))),m=Math.cos(a),h=Math.sin(a);for(let e of[1,-1])for(let u=0;u<f;u++)for(let d=0;d<p;d++){let f=((d+.5)/p-.5)*c*.84,g=e*(l/2+.012);t.add(n+f*m+g*h,r+.55*s+u*.85*s,i-f*h+g*m,.26*s,.34*s,a+(e>0?0:Math.PI),o)}}function Ia(e,t,n,r,i,a,o,s,c,l,u=Na(l,ja),d={}){e.box(a,o,s,n,r-.15,i,u,c),e.box(a+.16,.12,s+.16,n,r-.15+o,i,9341568,c);let f=d.rows??Math.max(1,Math.floor(o/.85)),p=Math.cos(c),m=Math.sin(c),h=d.winW??.3,g=d.winH??.42,_=[[0,a,s/2],[Math.PI,a,s/2],[Math.PI/2,s,a/2],[-Math.PI/2,s,a/2]];for(let[e,a,s]of _){let u=Math.max(1,Math.floor(a/.75));for(let d=0;d<f;d++)for(let _=0;_<u;_++){let v=((_+.5)/u-.5)*a*.88,y=v*Math.cos(e)+(s+.012)*Math.sin(e),b=-v*Math.sin(e)+(s+.012)*Math.cos(e);t.add(n+y*p+b*m,r+.2+(d+.5)/f*(o-.45),i-y*m+b*p,h,g,c+e,l)}}}function La(e,t,n,r,i,a,o,s,c=()=>!1){let l=[],u=0;for(;l.length<a&&u++<a*30;){let a=s()*Math.PI*2,u=Math.sqrt(s())*i,d=n+Math.cos(a)*u,f=r+Math.sin(a)*u;if(c(d,f)||l.some(([e,t])=>Math.hypot(e-d,t-f)<3.3))continue;l.push([d,f]);let p=Math.round((a+s()*.5)/(Math.PI/2))*(Math.PI/2)+(s()-.5)*.25;Fa(e,t,d,o(d,f),f,p,s)}}function Ra(e,t,r=1.5){let i=new n(e.map(([e,t])=>new U(e,0,t))),a=Math.round(i.getLength()/1.2),o=[],s=[],l=[],u=new D(q.road).convertSRGBToLinear();for(let e=0;e<=a;e++){let n=i.getPointAt(e/a),c=i.getTangentAt(e/a),d=-c.z,f=c.x;for(let e of[-1,1]){let i=n.x+d*e*r*.5,a=n.z+f*e*r*.5;o.push(i,Math.max(t(i,a),t(n.x,n.z))+.07,a),s.push(u.r,u.g,u.b)}if(e>0){let t=(e-1)*2;l.push(t,t+1,t+2,t+1,t+3,t+2)}}let d=new c;d.setAttribute(`position`,new ee(o,3)),d.setAttribute(`color`,new ee(s,3)),d.setIndex(l),d.computeVertexNormals();let f=new K(d,L.paint);return f.receiveShadow=!0,f.userData.curve=i,f}var za=class{ground;mesh;cars=[];dummy=new A;constructor(e,t,n,r=3){this.ground=n;let i=He(r),a=new V;a.box(.5,.26,1,0,.08,0,16777215),a.box(.44,.2,.5,0,.34,-.05,14540253);for(let n of e){let e=n.getLength();for(let r=0;r<t;r++)this.cars.push({curve:n,u:i(),v:(i()<.5?-1:1)*(2.2+i()*1.6),len:e})}this.mesh=new Je(a.geometry(),L.satin,this.cars.length);let o=[13715243,15986660,3108733,14725690,5333099,15986660],s=new D;this.cars.forEach((e,t)=>this.mesh.setColorAt(t,s.set(o[Math.floor(i()*o.length)]).convertSRGBToLinear())),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.update(0)}update(e){let t=new U,n=new U;this.cars.forEach((r,i)=>{r.u=(r.u+r.v*e/r.len+1)%1,r.curve.getPointAt(r.u,t),r.curve.getTangentAt(r.u,n);let a=r.v>0?.36:-.36,o=t.x-n.z*a,s=t.z+n.x*a;this.dummy.position.set(o,this.ground(o,s)+.08,s),this.dummy.rotation.set(0,Math.atan2(n.x,n.z)+(r.v>0?0:Math.PI),0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}},Ba={1e3:6.4,500:5,220:3.6,110:2.8,35:2.2,10:1.8};function Va(e,t,n,r,i=1,a=q.steelBlue){e.box(1.9*i,1.5*i,1.2*i,t,n+.12*i,r,a),e.box(2.2*i,.12*i,1.5*i,t,n,r,7829103);for(let a of[-1,1])for(let o=0;o<5;o++)e.box(.07*i,1.15*i,.9*i,t+a*(1.05+o*.11)*i,n+.3*i,r,8885920);e.rod(z(t-.7*i,n+2.05*i,r-.35*i),z(t+.7*i,n+2.05*i,r-.35*i),.2*i,9675435,10),e.box(.08*i,.4*i,.08*i,t,n+1.62*i,r-.35*i,7109251);for(let a=-1;a<=1;a++)e.cyl(.06*i,.11*i,.95*i,t+a*.55*i,n+1.62*i,r+.3*i,q.insulator,8),e.cyl(.04*i,.07*i,.4*i,t+a*.4*i,n+1.62*i,r-.02*i,12169891,6)}function Ha(e,t){let n=Ba[t.kv]??3,r=t.w??10,i=t.d??8,a=t.bays??3,o=q.steel;if(t.fence!==!1){let t=(t,n)=>e.box(.07,.75,.07,t,0,n,7304303);for(let e=-r/2;e<=r/2+1e-6;e+=r/Math.round(r/1.1))t(e,-i/2),t(e,i/2);for(let e=-i/2;e<=i/2+1e-6;e+=i/Math.round(i/1.1))t(-r/2,e),t(r/2,e);for(let t of[.35,.68])e.box(r,.035,.035,0,t,-i/2,9146507),e.box(r,.035,.035,0,t,i/2,9146507),e.box(.035,.035,i,-r/2,t,0,9146507),e.box(.035,.035,i,r/2,t,0,9146507)}let s=.09+n*.012;for(let t of[-i*.3,i*.08]){let i=r*.78;for(let r of[-1,1]){let a=i/2*r;e.beam(z(a-.28,0,t),z(a,n,t),s,o),e.beam(z(a+.28,0,t),z(a,n,t),s,o),e.beam(z(a-.14,n*.5,t),z(a+.14,n*.5,t),s*.7,o)}e.beam(z(-i/2,n,t),z(i/2,n,t),s*1.2,o),e.beam(z(-i/2,n+.28,t),z(i/2,n+.28,t),s*.7,o);for(let r=0;r<=6;r++){let a=-i/2+i*r/6;e.beam(z(a,n,t),z(a+(r<6?i/12:0),n+.28,t),s*.5,o)}}let c=-i*.11,l=[q.phaseA,q.phaseB,q.phaseC];for(let t=0;t<3;t++){let i=c+(t-1)*.42,a=n*.52;e.rod(z(-r*.36,a,i),z(r*.36,a,i),.05,13225424,6),e.rod(z(-r*.36,a,i),z(-r*.33,a,i),.062,l[t],6),e.rod(z(r*.33,a,i),z(r*.36,a,i),.062,l[t],6);for(let t=0;t<4;t++){let n=-r*.33+r*.66*t/3;e.cyl(.05,.08,a-.35,n,.35,i,q.insulator,6),e.box(.16,.35,.16,n,0,i,10132631)}}for(let t=0;t<a;t++){let o=(t-(a-1)/2)*(r*.7)/Math.max(1,a-1||1);for(let t=-1;t<=1;t++)e.box(.16,.3,.16,o+t*.36,0,-i*.36,9277836),e.cyl(.07,.09,n*.34,o+t*.36,.3,-i*.36,q.insulator,7),e.cyl(.1,.1,.22,o+t*.36,.3+n*.34,-i*.36,11120048,8)}let u=t.trafos??1;for(let t=0;t<u;t++)Va(e,(t-(u-1)/2)*3.4,0,i*.3,.55+n*.085);t.house!==!1&&(e.box(1.9,1,1.3,r*.34,0,i*.32,q.wall1),e.box(2.05,.1,1.45,r*.34,1,i*.32,q.roofSlate),e.box(.3,.55,.02,r*.34-.5,0,i*.32+.66,5069670))}function Ua(e,t,n,r,i=9,a=3.3){let o=[];for(let e=0;e<=14;e++){let t=e/14,n=a*(.6+.4*(Math.abs(t-.72)/.72)**1.7*(t<.72?1:.35));o.push([n,t*i])}e.lathe(o,t,n,r,14210248,36);let s=.12;e.lathe(o.map(([e,t])=>[e-s,t]).reverse(),t,n,r,12170407,36),e.cyl(o[0][0]-s,o[0][0]-s,.05,t,n+.01,r,4608335,36),e.ring(o[14][0]-s/2,.09,t,n+i,r,12433578);for(let i=0;i<16;i++){let o=i/16*Math.PI*2;e.rod(z(t+Math.cos(o)*a*1,n,r+Math.sin(o)*a*1),z(t+Math.cos(o+.18)*a*.985,n+.7,r+Math.sin(o+.18)*a*.985),.06,10262668,5)}}function Wa(e,t,n){return new ct(e,e,t,Math.round(10+e*3),1,!1,0,Math.PI).applyMatrix4(new I().makeRotationZ(Math.PI/2).multiply(new I().makeScale(n,1,1)))}function Ga(e,t,n){e.box(7.5,9.5,6.5,-3,0,-3,13620952),e.box(7.7,.5,6.7,-3,9.5,-3,9412776);for(let t=0;t<4;t++)e.box(7.6,.14,6.6,-3,2+t*2,-3,11188156);for(let t of[-1,1])for(let n of[-1,1])e.box(.3,9.9,.3,-3+t*3.75,0,-3+n*3.25,8162194);Ia(e,t,6.5,0,-3.4,12,4.4,5.6,0,n,15130575,{rows:2,winW:.5,winH:.9}),e.add(Wa(2.9,12.2,1),8359059,new I().setPosition(6.5,4.1,-3.4));let r=-9.5;e.cyl(.62,.95,13,r,0,-6,14275783,18);for(let t=0;t<4;t++)e.cyl(.6-t*.02,.63-t*.02,1,r,13+t,-6,t%2?15854816:q.vermilion,18);e.cyl(.6,.56,.2,r,17,-6,5592405,18),Ua(e,-11,0,6.5),Ua(e,-3.4,0,8.6),e.cone(2.6,1.7,9.5,0,6.5,2828840,9),e.cone(1.9,1.3,12.6,0,8.2,3354926,9),e.beam(z(9.5,1.5,5.8),z(-1,8.2,-1.2),.42,9080716);for(let t=0;t<4;t++){let n=(t+.5)/4;e.box(.14,1.5+n*6.4-.2,.14,9.5-10.5*n,0,5.8-7*n,7764856)}return Ia(e,t,13.5,0,4.5,3.4,2.4,2.2,.15,n,q.wall1),e.cyl(1.1,1.1,1.8,1.5,0,4.2,14605266,18),e.cone(1.12,.3,1.5,1.8,4.2,12565682,18),{steam:[z(-11,9.2,6.5),z(-3.4,9.2,8.6)],smoke:z(r,17.3,-6)}}function Ka(e,t,n){for(let[r,i,a]of[[-3.5,-2.5,4],[4.2,1.5,3]]){let o=a*2.6;Ia(e,t,r,0,i,o,2.6,5,0,n,14537663,{rows:1,winW:.5,winH:.9});for(let t=0;t<a;t++){let n=r-o/2+t*2.6,a=new c;a.setAttribute(`position`,new ee([0,0,2.5,2.6,0,2.5,0,1.1,2.5,0,0,-2.5,0,1.1,-2.5,2.6,0,-2.5,0,1.1,2.5,2.6,0,2.5,2.6,0,-2.5,0,1.1,2.5,2.6,0,-2.5,0,1.1,-2.5,0,0,2.5,0,1.1,2.5,0,1.1,-2.5,0,0,2.5,0,1.1,-2.5,0,0,-2.5],3)),a.computeVertexNormals(),e.add(a,q.roofSlate,new I().makeTranslation(n,2.45,i))}}e.cyl(.32,.45,6.5,-8.2,0,2.8,12019532,12),e.cyl(.36,.33,.25,-8.2,6.5,2.8,7159857,12);for(let t=0;t<3;t++)e.cyl(.75,.75,2.1,-6.3+t*1.8,0,5.6,14473679,14),e.sphere(.75,-6.3+t*1.8,2.1,5.6,13223612,.35,14);Ia(e,t,7.5,0,-4.3,3.2,1.9,2,0,n,q.wall1)}function qa(e,t=17,n=7.4){let r=new p;r.moveTo(-1,0),r.lineTo(4.4,0),r.lineTo(1,n*.9),r.lineTo(1,n),r.lineTo(-.6,n),r.lineTo(-1,0);let i=new ge(r,{depth:t,bevelEnabled:!1});e.add(i,13223869,new I().makeRotationY(Math.PI/2).setPosition(-t/2,-1.2,0).multiply(new I().makeScale(-1,1,1)));for(let t=-2;t<=2;t++)e.box(1.5,1.5,.3,t*2.3,n-2.9,-.2,4938339),e.box(.34,2.4,1.6,t*2.3+1.15,n-3.1,.4,11908008);e.box(t,.16,1.9,0,n-1.25,.2,10328978),e.box(6.5,2.2,2.6,-3.6,-1,5.6,q.wall2),e.box(6.8,.14,2.9,-3.6,1.2,5.6,q.roofSlate)}function Ja(e,t,n,r){let i=2.4,a=t.map(([e,n],r)=>{let[i,a]=t[Math.max(0,r-1)],[o,s]=t[Math.min(t.length-1,r+1)],c=Math.hypot(o-i,s-a)||1;return{x:e,z:n,tx:(o-i)/c,tz:(s-a)/c,nx:-(s-a)/c,nz:(o-i)/c,s:0}});for(let e=1;e<a.length;e++)a[e].s=a[e-1].s+Math.hypot(a[e].x-a[e-1].x,a[e].z-a[e-1].z);let o=(t,r,i,o,s)=>{let l=[],u=(e,t,r)=>[e.x+e.nx*t,n(e.s)+r,e.z+e.nz*t],d=(e,t,n,r)=>{l.push(...e,...t,...n,...e,...n,...r)};for(let e=0;e+1<a.length;e++){let n=a[e],s=a[e+1];d(u(n,t,o),u(n,r,o),u(s,r,o),u(s,t,o)),d(u(n,t,i),u(s,t,i),u(s,r,i),u(n,r,i)),d(u(n,r,i),u(s,r,i),u(s,r,o),u(n,r,o)),d(u(n,t,i),u(n,t,o),u(s,t,o),u(s,t,i))}let f=a[0],p=a[a.length-1];d(u(f,t,i),u(f,r,i),u(f,r,o),u(f,t,o)),d(u(p,t,i),u(p,t,o),u(p,r,o),u(p,r,i));let m=new c;m.setAttribute(`position`,new ee(l,3)),e.add(m,s)};o(-2.4/2,i/2,-.34,0,11842990),o(-2.4/2,-2.4/2+.13,0,.3,13816006),o(i/2-.13,i/2,0,.3,13816006);let s=a[a.length-1].s;for(let t of[1/3,2/3]){let i=a.reduce((e,n)=>Math.abs(n.s-t*s)<Math.abs(e.s-t*s)?n:e),o=r(i.x,i.z)-.3,c=n(i.s)-.34-o,l=Math.atan2(-i.tz,i.tx),u=1.7/2;e.box(.5,c,2*u,i.x,o,i.z,10328978,l);for(let t of[-1,1])e.cyl(.25,.25,c,i.x+i.nx*u*t,o,i.z+i.nz*u*t,10328978,12)}}function Ya(e=1){let t=new V,n=7.5*e;t.cyl(.11*e,.22*e,n,0,0,0,15790316,12),t.box(.42*e,.42*e,1.15*e,0,n-.05,.1*e,16053488);let r=new V;r.sphere(.24*e,0,0,0,16053488,1,10);for(let t=0;t<3;t++){let n=new ie(.26*e,3.5*e,.05*e),i=n.getAttribute(`position`);for(let t=0;t<i.count;t++)i.getY(t)>0&&i.setX(t,i.getX(t)*.3+.03*e);n.translate(0,1.85*e,0),r.add(n,16250867,new I().makeRotationZ(t*2*Math.PI/3))}let i=r.mesh(L.satin);return i.position.set(0,n+.16*e,.78*e),{fixed:t,rotor:i}}function Xa(e,t,n,r,i,a){for(let o=0;o<t;o++)for(let s=0;s<n;s++){let c=r+(s-(n-1)/2)*2.3,l=a+(o-(t-1)/2)*1.5,u=i(c,l),d=new I().compose(z(c,u+.5,l),new N().setFromEuler(new b(.5,0,0)),z(1,1,1));e.add(new ie(2,.05,1),1912912,d),e.box(.06,.5,.06,c-.7,u,l,9277836),e.box(.06,.5,.06,c+.7,u,l,9277836)}}function Za(e,t,n){Ia(e,t,0,0,-1,7.5,2.6,4,0,n,15525592,{rows:2,winW:.42,winH:.6}),Ia(e,t,-1.2,2.6,-1.2,4.2,1.5,3,0,n,14867661,{rows:1,winW:.5,winH:.7}),e.cyl(2.1,2.1,2.6,3.1,0,.6,10335677,22),e.cyl(2.25,2.25,.16,3.1,2.6,.6,9341568,22);let r=-4.2,i=-2.4;for(let t=0;t<5;t++){let n=t*1.5,a=.75-t*.11,o=.75-(t+1)*.11;for(let[s,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.beam(z(r+s*a,n,i+c*a),z(r+s*o,n+1.5,i+c*o),.07,q.vermilion),e.beam(z(r+s*a,n,i+c*a),z(r-c*o,n+1.5,i+s*o),.045,t%2?15986660:q.vermilion)}e.cyl(.03,.03,1.6,r,7.5,i,6710886,5);for(let[t,n]of[[.6,5.2],[2.4,6.1],[4.2,4.3]]){let a=new I().compose(z(r+Math.sin(t)*.55,n,i+Math.cos(t)*.55),new N().setFromEuler(new b(Math.PI/2,0,-t,`YXZ`)),z(1,1,1));e.add(new re(.42,12,6,0,Math.PI*2,0,1),15986660,a)}}function Qa(e,t,n){Ia(e,t,0,0,0,16,4.6,8,0,n,14998731,{rows:2,winW:.6,winH:1.1}),e.add(Wa(4.25,16.2,.5),7635594,new I().setPosition(0,4.3,0));for(let t=-3;t<=3;t++)e.box(.3,4.9,8.3,t*2.6,0,0,13616819);Ia(e,t,10.6,0,1.2,4.4,2.8,5,0,n,q.wall1),Va(e,-10.5,0,-2.5,.95),Va(e,-10.5,0,1.6,.95)}function $a(e=1){let t=new Ne,n=e,r=9*n,i=new V;i.box(r+1.6*n,.5*n,3*n,0,0,0,q.walnutDark),i.box(r+1*n,.14*n,2.5*n,0,.5*n,0,2830129);let a=1.75*n;for(let e of[-r/2+.3*n,-.9*n,.5*n,r/2-.3*n])i.box(.45*n,a-.6*n,1*n,e,.6*n,0,6120552),i.cyl(.36*n,.36*n,.5*n,e,a-.25*n,0,8094600,14);let o=(e,t,n,r)=>i.add(new ct(n,n,t,26,1,!0,Math.PI/2,Math.PI),r,new I().makeRotationZ(Math.PI/2).setPosition(e,a,0));o(-r*.36,1.5*n,.85*n,8886433),o(-r*.17,2*n,1.15*n,9675949);let c=new ct(1.25*n,1.25*n,3.3*n,36,1,!0,-Math.PI*.72,Math.PI*1.44);i.add(c,4743278,new I().makeRotationZ(Math.PI/2).premultiply(new I().makeRotationX(Math.PI)).setPosition(r*.22,a,0));for(let e of[-1,1])i.add(new d(.62*n,1.25*n,36,1,-Math.PI*.72+Math.PI/2,Math.PI*1.44),4019297,new I().makeRotationY(e*Math.PI/2).setPosition(r*.22+e*1.65*n,a,0));i.box(3.5*n,a-1.5*n,2*n,r*.22,.6*n,0,3885651),i.box(.9*n,.9*n,.9*n,r/2-.9*n,a-.45*n-0,0,7176074);let l=i.mesh(L.satin);l.material.side=0,t.add(l);let u=new K(l.geometry,new s({vertexColors:!0,roughness:.6,metalness:.2,side:1}));t.add(u);let f=new Ne,p=new V;p.rod(z(-r/2+.1*n,0,0),z(r/2-.5*n,0,0),.2*n,13094096,14);let m=(e,t,r)=>{p.rod(z(e-.07*n,0,0),z(e+.07*n,0,0),t*.55,11186871,18);for(let i=0;i<r;i++){let a=i/r*Math.PI*2,o=new I().compose(z(e,Math.cos(a)*t*.78,Math.sin(a)*t*.78),new N().setFromEuler(new b(a,.5,0)),z(1,1,1));p.add(new ie(.035*n,t*.5,.2*n),14278370,o)}};for(let e=0;e<3;e++)m(-r*.42+e*.5*n,(.5+e*.1)*n,16);for(let e=0;e<4;e++)m(-r*.26+e*.52*n,(.72+(e<2?e:3-e)*.14)*n,20);p.rod(z(r*.22-1.55*n,0,0),z(r*.22+1.55*n,0,0),.56*n,12088115,24);for(let e=0;e<7;e++)p.rod(z(r*.22-1.4*n+e*.45*n,0,0),z(r*.22-1.3*n+e*.45*n,0,0),.58*n,9067051,24);p.add(new ie(3*n,.07*n,.34*n),15986660,new I().makeTranslation(r*.22,.56*n,0)),p.add(new ie(3*n,.07*n,.34*n),q.vermilion,new I().makeTranslation(r*.22,-.56*n,0));let h=p.mesh(L.metal);return f.add(h),f.position.set(0,a,0),t.add(f),t.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0}),{group:t,rotor:f,length:r}}function eo(e,t,n,r){e.box(1.3,5.2,1.3,t,n,r,q.wall1),e.box(1.5,.16,1.5,t,n+5.2,r,9341568),e.cone(1.05,1.5,t,n+5.36,r,q.roofTerracotta,4);for(let[i,a,o]of[[0,.66,0],[.66,0,Math.PI/2],[0,-.66,Math.PI],[-.66,0,-Math.PI/2]])e.add(new Pe(.42,16),16513004,new I().makeRotationY(o).setPosition(t+i,n+4.3,r+a))}function to(e,t,n,r){for(let[i,a]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])e.beam(z(t+i*1.4,n,r+a*1.4),z(t+i,n+3.6,r+a),.09,9277836);e.cyl(1,.85,1.4,t,n+3.5,r,14275783,14),e.cone(1.05,.5,t,n+4.9,r,q.roofSlate,14)}var no={plant:`balance`,town:`balance`,factory:`pf`,v1:`drop`,v2:`drop`,v3:`drop`,weak:`pv`,hall:`eac`,hamlet:`eac`,dispatch:`freq`};function ro(e,t){let r=new n(e.map(([e,t])=>new U(e,0,t))),i=Math.round(r.getLength()/.5),a=new U,o=e=>(r.getPointAt(e/i,a),t(a.x,a.z)<$i+.6),s=[];for(let e=0;e<=i;e++){if(!o(e))continue;let n=e;for(;n<i&&o(n+1);)n++;let c=Math.max(0,e-4),l=Math.min(i,n+4),u=[];for(let e=c;e<=l;e++)r.getPointAt(e/i,a),u.push([a.x,a.z]);let d=(l-c)*(r.getLength()/i),f=t(...u[0]),p=t(...u[u.length-1]);s.push({pts:u,len:d,top:e=>f+(p-f)*e/d+.55*Math.sin(Math.PI*e/d)}),e=n}return s}var io=(e,t,n,r=0)=>new I().compose(new U(e,t,n),new N().setFromAxisAngle(new U(0,1,0),r),new U(1,1,1)),ao=class{mesh;puffs=[];dummy=new A;amount=1;constructor(e){let t=He(21);for(let n of e)for(let e=0;e<n.n;e++)this.puffs.push({src:n.p,age:t()*7,life:6+t()*2,drift:t()*6.28,size:n.size*(.8+t()*.5)});let n=new s({color:16777215,roughness:1,transparent:!0,opacity:.22,depthWrite:!1});this.mesh=new Je(new re(1,10,8),n,this.puffs.length),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}update(e){this.puffs.forEach((t,n)=>{t.age+=e,t.age>t.life&&(t.age-=t.life);let r=t.age/t.life,i=t.size*(.45+1.9*r)*Math.sin(Math.PI*Math.min(1,r*1.15))*this.amount;this.dummy.position.set(t.src.x+r*r*5.5+Math.sin(t.drift+r*3)*.5,t.src.y+r*7.5,t.src.z+Math.cos(t.drift+r*2)*.5-r*1.2),this.dummy.scale.setScalar(Math.max(.001,i)),this.dummy.updateMatrix(),this.mesh.setMatrixAt(n,this.dummy.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}},oo=class{stage;root=new Ne;terrain;lines=new Map;windows={};held=new Set;alive=new Set;turbo;machine;flywheel=new Ne;wheel=new Ne;wellLight;yardRest;wellGain=1;wellNow=1;rimMat;wheelMat;wellGlass;windRotors=[];steam;traffic;freq=50;wind=1;ground=ra;constructor(e){this.stage=e;let t=He(20261129);this.terrain=new Sa,this.root.add(this.terrain.group);let n=new V,r=ra,i=e=>this.windows[e]=new Pa,a=(e,t,i=0,a=0)=>{n.merge(e,io(t[0],r(t[0],t[1])+a,t[1],i))};{let e=new V,n=new Pa,i=Ga(e,n,t);a(e,Z.plant);let o=r(...Z.plant),s=io(Z.plant[0],o,Z.plant[1]);this.windows.plant=n,n.transform=s,this.steam=new ao([...i.steam.map(e=>({p:e.applyMatrix4(s),n:9,size:1.7})),{p:i.smoke.applyMatrix4(s),n:6,size:.55}]),this.root.add(this.steam.mesh);let c=new V;Ha(c,{kv:220,w:8.5,d:8,bays:2,trafos:2}),a(c,Z.plantYard,Math.PI/2)}this.turbo=$a(1),this.turbo.group.position.set(Z.turbo[0],r(...Z.turbo),Z.turbo[1]),this.root.add(this.turbo.group);let o=(e,t)=>Gi.some(n=>Zi(e,t,n).d<1.8)||this.nearLine(e,t,2.2);{let[e,i]=Z.town,a=this.windows.town=new Pa(4,(t,n)=>(t<e?0:1)+(n<i?0:2));La(n,a,e,i,13,30,r,t,(t,n)=>o(t,n)||Math.hypot(t-e,n-i)<3.5),eo(n,e,r(e,i),i),Ia(n,a,e-5,r(e,i),i-5.5,4.5,3.4,2.2,.1,t),Ia(n,a,e+6,r(e,i),i-4.5,2.4,4.6,2.4,-.15,t),Ia(n,a,e+5.5,r(e,i),i+6,5,2.4,2.4,.05,t,15326406)}{let e=i(`weak`),[a,s]=Z.weakTown;La(n,e,a,s,10.5,20,r,t,(e,t)=>o(e,t)||Math.hypot(e-a,t-s)<3),to(n,a,r(a,s),s),Ia(n,e,a-5.5,r(a,s),s+4,4,2.9,2.2,.2,t),Ia(n,e,a+4.5,r(a,s),s-5,2.4,3.8,2.4,0,t)}for(let e of[`v1`,`v2`,`v3`]){let[s,c]=Z[e];La(n,i(e),s+4.5,c+2.5,4.2,6,r,t,o);let l=new V;Ha(l,{kv:35,w:3.6,d:3.2,bays:1,house:!1}),a(l,[s-.5,c],0)}La(n,i(`hamlet`),Z.hamlet[0],Z.hamlet[1],6.5,9,r,t,o);{let e=new V,n=new Pa;Ka(e,n,t),a(e,Z.factory),n.transform=io(Z.factory[0],r(...Z.factory),Z.factory[1]),this.windows.factory=n}for(let e of[`s1`,`s2`,`s3`,`s4`,`s5`]){let t=new V;Ha(t,{kv:220,w:10,d:8.5,bays:3}),a(t,Z[e])}{let e=new V;Ha(e,{kv:220,w:9.5,d:8,bays:3,trafos:2}),a(e,Z.townSub);let t=new V;Ha(t,{kv:110,w:7.5,d:6.5,bays:2}),a(t,Z.weakSub);let n=new V;Ha(n,{kv:1e3,w:17,d:13,bays:3,trafos:2}),a(n,Z.base);let r=new V;Ha(r,{kv:1e3,w:17,d:14,bays:4,trafos:3}),a(r,Z.recv);let i=new V;Ha(i,{kv:500,w:9,d:8,bays:2,trafos:0,house:!1}),a(i,Z.hallYard)}{let e=new V;qa(e),n.merge(e,io(Z.dam[0],0,Z.dam[1],Math.PI/4));for(let[e,i]of[[-113,-50],[-106,-55],[-98,-50],[-90,-57],[-83,-50],[-77,-60],[-71,-52]]){let a=Ya(.95+t()*.2),o=.35+(t()-.5)*.3,s=r(e,i)-.2;n.merge(a.fixed,io(e,s,i,o));let c=new Ne;c.position.set(e,s,i),c.rotation.y=o,c.add(a.rotor),a.rotor.rotation.z=t()*6.28,a.rotor.castShadow=!0,this.windRotors.push(a.rotor),this.root.add(c)}Xa(n,4,6,-42,r,-62)}{let e=new V,n=new Pa;Za(e,n,t),a(e,Z.dispatch,-.25),n.transform=io(Z.dispatch[0],r(...Z.dispatch),Z.dispatch[1],-.25),this.windows.dispatch=n;let i=new V,o=new Pa;Qa(i,o,t),a(i,Z.hall),o.transform=io(Z.hall[0],r(...Z.hall),Z.hall[1]),this.windows.hall=o}this.machine=$a(1.3),this.machine.group.position.set(Z.machine[0],r(...Z.machine),Z.machine[1]),this.root.add(this.machine.group);{let e=new V;for(let t=-10;t<=10.000001;t+=1.25)for(let n of[-15/2,15/2])e.box(.08,.9,.08,t,0,n,7304303);for(let t=-15/2;t<=7.500001;t+=1.25)for(let n of[-10,10])e.box(.08,.9,.08,n,0,t,7304303);for(let t of[.4,.82])e.box(20,.04,.04,0,t,-15/2,9146507),e.box(20,.04,.04,0,t,15/2,9146507),e.box(.04,.04,15,-10,t,0,9146507),e.box(.04,.04,15,10,t,0,9146507);a(e,Z.yard);let t=new V;t.box(3,.2,2.4,-7.4,0,-1.2,9211014),t.box(2.3,1.7,1.7,-7.4,.2,-1.2,5333099),t.box(2.5,.12,1.9,-7.4,1.9,-1.2,4148309);for(let e=0;e<3;e++)t.cyl(.11,.14,.8,-8+e*.6,2,-1.2,8010534,8),t.cyl(.05,.05,.16,-8+e*.6,2.8,-1.2,q.copper,6);[14265899,3116882,12729134].forEach((e,n)=>{let r=-1.5+n*1.5;t.box(11.5,.13,.13,1.2,1.55,r,e);for(let e of[-4.2,-.6,3,6.6])t.cyl(.07,.09,1.2,e,.3,r,8010534,8),t.box(.36,.3,.36,e,0,r,9079944)}),t.box(1.9,.14,1.5,7.6,0,4.4,9211014),t.box(1.6,1.8,1.2,7.6,.14,4.4,14672863),t.box(1.7,.1,1.3,7.6,1.94,4.4,9279387),t.box(.5,.9,.03,7.3,.7,5.01,7176074),this.yardRest=t.mesh(L.satin),this.yardRest.position.set(Z.yard[0],r(...Z.yard),Z.yard[1]),this.yardRest.castShadow=!0,this.root.add(this.yardRest)}{let[e,t]=Z.flywheel,n=r(e,t),i=6.2;this.terrain.hole.value.set(e,t,6.15);let a=new V;a.add(new ct(i,i,4.2,48,1,!0),2761760,new I().makeTranslation(0,-2.1,0)),a.add(new Pe(i,48),1841173,new I().makeRotationX(-Math.PI/2).setPosition(0,-4.2,0));let o=new K(a.geometry(),new s({vertexColors:!0,roughness:.8,side:1})),c=new V;c.ring(6.45,.42,0,.08,0,q.brass,Math.PI/2,0,64);for(let e=0;e<12;e++)c.cyl(.14,.14,.2,Math.cos(e/12*6.283)*6.45,.38,Math.sin(e/12*6.283)*6.45,9071146,8);let l=L.brass.clone();l.roughness=.55,l.envMapIntensity=.4,this.rimMat=l;let u=c.mesh(l),d=new V;d.ring(4.7,.62,0,0,0,q.brass,Math.PI/2,0,64),d.cyl(.95,.95,.9,0,-.45,0,9071146,24);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;d.rod(z(0,0,0),z(Math.cos(t)*4.5,0,Math.sin(t)*4.5),.26,q.brass,8,.2)}d.box(.9,.3,.9,4.7,.35,0,q.vermilion);let f=d.mesh(L.brass,!1);this.wheelMat=new s({vertexColors:!0,roughness:.3,metalness:.9}),f.material=this.wheelMat,this.wheel.add(f),this.wheel.position.y=-1.7;let p=new K(new ct(.4,.4,3.4,16),L.iron);p.position.y=-2.5,this.wellGlass=L.glass.clone();let m=new K(new Pe(i,48),this.wellGlass);m.rotation.x=-Math.PI/2,m.position.y=.1,this.wellLight=new k(16763274,60,16,1.6),this.wellLight.position.set(1.5,-.4,1.5),this.flywheel.add(o,u,this.wheel,p,m,this.wellLight),this.flywheel.position.set(e,n,t),this.root.add(this.flywheel)}let c=Gi.flatMap(e=>ro(e,r));for(let e of c)Ja(n,e.pts,e.top,r);this.root.add(n.mesh(L.paint));for(let[e,t]of Object.entries(this.windows)){let n=t.mesh();t.transform&&n.applyMatrix4(t.transform),n.userData.district=e,this.root.add(n)}let l=(e,t)=>{for(let n of c){let r=Zi(e,t,n.pts);if(r.d<1.35&&r.t>0&&r.t<1)return n.top(r.t*n.len)}return r(e,t)},u=[];for(let e of Gi){let t=Ra(e,l);u.push(t.userData.curve),this.root.add(t)}this.traffic=new za(u.slice(0,3),5,l),this.root.add(this.traffic.mesh);for(let e of Wi){let t=new Oa({kind:e.kind,path:e.path,ground:r,endHeight:e.endHeight,color:q.live});t.group.userData.def=e,this.lines.set(e.id,t),this.root.add(t.group)}{let t=[],n=He(99);for(let e=0;e<16e3&&t.length<3e3;e++){let e=Bi.x0+1.5+n()*(Bi.x1-Bi.x0-3),i=Bi.z0+1.5+n()*(Bi.z1-Bi.z0-3),a=r(e,i);if(a>19||a<.05)continue;let o=Yi(e*.05+5,i*.05+9,3),s=.04+.95*Math.max(0,Math.min(1,(o-.42)/.14));a>2.5&&(s=Math.max(s,.75)),n()>s||Vi.some(t=>Math.hypot(e-t.at[0],i-t.at[1])<t.r+1.3)||Zi(e,i,Hi).d<8.5&&a<.6||Ki.some(t=>Math.hypot(e-t[0],i-t[1])<t[2])||aa(e,i,.8)||Gi.some(t=>Zi(e,i,t).d<1.7)||this.nearLine(e,i,2.6)||Math.abs(r(e+.6,i)-a)+Math.abs(r(e,i+.6)-a)>1.1||t.push({x:e,y:a,z:i,s:.9+n()*.5,kind:a>4.5||n()<.22?0:1})}let i=Aa(t);this.root.add(i);let a=i.children.map(e=>e.count);e.onTier(e=>i.children.forEach((t,n)=>t.count=Math.ceil(a[n]*(e===`low`?.45:1))))}e.scene.add(this.root),e.onUpdate((e,t)=>this.update(e,t))}nearLine(e,t,n){return Wi.some(r=>Zi(e,t,r.path).d<n)}on(e,t=0){return new U(e[0],ra(e[0],e[1])+t,e[1])}setAlive(e){this.alive.clear();for(let t of e)this.alive.add(t)}hold(...e){return e.forEach(e=>this.held.add(e)),()=>e.forEach(e=>this.held.delete(e))}update(e,t){let n=this.stage.night,r=1-.75*n;for(let[i,a]of this.lines){if(!this.held.has(i)){let e=a.group.userData.def,t=+!!this.alive.has(e.zone);a.set(t,.35*t,t*2.2),a.material.uniforms.uBead.value=.35+.65*n}a.update(e,t,r)}for(let[r,i]of Object.entries(this.windows))this.held.has(r)||i.set(n*(this.alive.has(no[r])?1:.1)),i.update(e,t);let i=+!this.stage.reducedMotion;this.yardRest.visible=!this.held.has(`yard`),this.held.has(`turbo`)||(this.turbo.rotor.rotation.x+=e*2*Math.PI*.4*(this.freq/50)*i),this.held.has(`machine`)||(this.machine.rotor.rotation.x+=e*2*Math.PI*.4*(this.freq/50)*i),this.held.has(`flywheel`)||(this.wheel.rotation.y-=e*2*Math.PI*.12*(this.freq/50)*i),this.wellNow+=(this.wellGain-this.wellNow)*(1-Math.exp(-e*3)),this.wellLight.intensity=(40+60*n)*this.wellNow;let a=Math.min(1,Math.max(0,(this.wellNow-.1)/.9));this.rimMat.color.setHex(q.brass).multiplyScalar(.3+.7*a),this.rimMat.envMapIntensity=.4*a,this.wheelMat.color.setScalar(.2+.8*a),this.wheelMat.envMapIntensity=a,this.wellGlass.color.setHex(15267058).multiplyScalar(.12+.88*a),this.wellGlass.opacity=.22+.5*(1-a),this.wellGlass.clearcoat=.1+.9*a,this.wellGlass.roughness=.05+.5*(1-a);for(let t of this.windRotors)t.rotation.z-=e*1.5*this.wind*i;i&&(this.steam.update(e),this.traffic.update(e),this.terrain.cloud.value.x+=e*2.2,this.terrain.cloud.value.y+=e*.7),this.terrain.cloud.value.z=.2*(1-n)}},so={target:[0,-2,14],dist:432,az:.2,el:.4,focusRange:48,blur:62},co={balance:{pin:[-62,40],lift:12,view:{target:[-51.5,2,47],dist:150,az:.1,el:.5,focusRange:32,blur:36}},pf:{pin:[17,58],lift:10,view:{target:[17.5,3,56],dist:94,az:0,el:.5,focusRange:24,blur:40}},pu:{pin:[0,21],lift:12,view:{target:[0,4,25.5],dist:78,az:0,el:.44,focusRange:22,blur:40}},ybus:{pin:[-26,-25],lift:12,view:{target:[-18,2,-27.5],dist:124,az:-.04,el:.62,focusRange:26,blur:34}},drop:{pin:[27,6],lift:11,view:{target:[18.06,2.5,-2.87],dist:120,az:-1.18,el:.4,focusRange:32,blur:30}},nr:{pin:[-8,-30],lift:12,view:{target:[-20.6,2,-27.5],dist:124,az:.04,el:.62,focusRange:26,blur:34}},n1:{pin:[-44,-24],lift:12,view:{target:[-25.6,2,-23.5],dist:128,az:0,el:.7,focusRange:30,blur:34}},uhv:{pin:[20,-62],lift:17,view:{target:[6,22.5,-48],dist:300,az:0,el:.42,focusRange:70,blur:14}},freq:{pin:[65,-1],lift:9,view:{target:[53.2,2,5],dist:110,az:0,el:.55,focusRange:30,blur:30}},ed:{pin:[56,33],lift:12,view:{target:[57.2,4.2,36.2],dist:91,az:.14,el:.42,focusRange:30,blur:30}},sc:{pin:[78,53],lift:8,view:{target:[89.9,2.6,53.8],dist:76,az:.04,el:.42,focusRange:30,blur:30}},seq:{pin:[98,45],lift:15,view:{target:[90.6,2.2,58.3],dist:60,az:.02,el:.6,focusRange:30,blur:30}},eac:{pin:[89,19],lift:11,view:{target:[74,8.5,18.3],dist:106,az:-.1,el:.34,focusRange:26,blur:40}},pv:{pin:[49,57],lift:10,view:{target:[58,1.5,58],dist:84,az:.03,el:.64,focusRange:36,blur:28}}},$={name:`桌上电网`,tagline:`电力系统分析 · 互动实验台`,lead:`课本上的公式，这回看得见、摸得着。`,brand:`频谱之外`,brandHome:`频谱之外主页`,notice:`模型与参数为教学用典型值，实际工程以相关规程和计算为准。`,start:`开始第一个实验`,resume:`继续实验`,browse:`看看沙盘`,loading:`正在布置沙盘…`,back:`回到沙盘`,tierNames:[`点亮`,`进阶`,`实战`],sealMarks:[`壹`,`贰`,`叁`],tierWord:`挑战`,task:`任务`,hint:`提示`,hintMore:`再给一点提示`,hintNone:`提示已全部给出`,retry:`重来`,retryTitle:`这一关从头再来（已看过的提示保留）`,retried:`「{0}」从头再来`,numbers:`读数`,principle:`原理`,deeper:`再深一步`,revealMore:`代入我的数`,revealSealed:`盖章时的数`,sandbox:`自由实验`,sandboxOn:`自由实验：所有旋钮已解锁，这里不记印章。`,sandboxOff:`回到挑战`,hideUi:`隐藏界面（H）`,taskFold:`收起任务卡`,taskUnfold:`展开任务卡`,consoleFold:`收起控制台`,consoleUnfold:`展开控制台`,consoleName:`控制台`,sound:`声音`,soundOn:`声音已打开`,soundOff:`声音已关闭`,photo:`拍照模式`,photoHint:`拖动环视 · 滚轮缩放 · 空格拍照 · Esc 退出`,photoSave:`保存 PNG`,photoSize:`尺寸`,photoBlur:`虚化`,share:`生成记录卡`,shareLab:`本实验记录卡`,shareTitle:`保存与分享`,shareHint:`一张 PNG 图片，存在你自己的设备上。`,shareAll:`实验记录`,shareSave:`保存图片`,shareNote:`频谱之外 互动实验台记录 · 非证书`,shareMine:`我的结果`,shareAllLine:`十四个实验全部点亮`,next:`下一个实验`,tierUp:`继续「{0}」`,again:`再做一次`,sealGot:`获得印章`,symbols:`符号`,simplified:`简化模型`,sketch:`示意`,typical:`典型值`,chapterView:`章节`,progress:`进度`,done:`已完成`,settings:`设置`,quality:`画质`,qualityAuto:`自动`,qualityLow:`流畅`,qualityMed:`均衡`,qualityHigh:`精细`,motion:`减弱动效`,credits:`关于与致谢`,close:`关闭`,reset:`重置`,resetProgress:`清除本机进度`,resetConfirm:`确定清除保存在本机的全部印章和记录吗？`,copyLink:`复制链接`,copied:`链接已复制`,phoneTitle:`手机上也能打开`,phoneLead:`电脑上屏幕更大，操作也更方便，可以复制链接到电脑上打开。`,phoneLeadHere:`电脑上屏幕更大，操作也更方便，可以到电脑上打开这个作品。`,phoneEnter:`进入沙盘`,finaleTitle:`全网点亮`,finaleLead:`十四个实验全部点亮。暮色落在沙盘上，你解开的每一段电网依次亮起。`,finaleWatch:`看全网点亮`,finaleEnd:`十四个实验，由你亲手接通。`,finaleAgain:`再看一次`,finaleLocked:`点亮全部十四个实验，沙盘会迎来黄昏。`,classMode:`课堂模式`,classHint:`← → 翻页 · H 隐藏界面`,attractSkip:`点击任意处，开始动手`,unsupported:`当前浏览器无法启用 WebGL 2，沙盘无法显示。请换用新版 Chrome、Edge 或 Firefox。`,exact:`精确读数`,lens:`单线图透镜`,keys:`快捷键`,watermark:`频谱之外`,recordOf:`互动实验台记录`,madeBy:`频谱之外 出品`,seals:`印章`,of:`／`,slowmo:`慢放`,run:`运行`,pause:`暂停`,stable:`稳定`,unstable:`失稳`,on:`开`,off:`关`,loadFailed:`这个实验没能载入，请刷新页面再试。`,finaleReady:`十四个实验都已点亮：回到沙盘，看全网亮起来。`,keysHelp:`H 隐藏界面 · N 精确读数 · P 拍照模式 · M 声音 · 拖动环视 · 滚轮缩放 · Shift 拖动平移`,report:`报告问题`,reportLead:`遇到问题或有建议`},lo={title:`报告问题`,lead:`算错的数字、点不动的按钮、显示不对的画面，或者任何建议，都可以写在这里。`,placeholder:`例如：★3 进阶，拖动滑块后读数不变。`,contact:`联系方式（选填，便于我们回复你）`,attached:`随附的环境信息`,attachedNote:`只发送你写的内容和下面这些信息，用来复现问题。`,send:`发送`,compose:`生成报告文字`,manual:`这里不能直接发送。复制下面的内容，在 B 站私信「频谱之外」即可。`,cancel:`取消`,sending:`正在发送…`,empty:`先写下遇到的问题。`,sent:`已收到，谢谢！我们会尽快查看。`,busy:`发送得太频繁了，请过几分钟再试；也可以复制下面的内容，在 B 站私信「频谱之外」。`,failed:`没能直接发出去。可以复制下面的内容，在 B 站私信「频谱之外」。`,copy:`复制`,copied:`已复制`,heading:`【桌上电网 问题报告】`,contactLine:`联系方式：`,hub:`沙盘总览`,sandbox:`自由实验`,classMode:`课堂模式`,ctx:{v:`版本`,page:`页面`,lab:`实验`,tier:`关卡`,quality:`画质`,gpu:`显卡`,ua:`浏览器`,screen:`屏幕`,view:`窗口`,lang:`语言`}},uo=[{n:1,title:`概论与计算基础`,district:`电厂与城镇`},{n:2,title:`元件与网络建模`,district:`输电河谷`},{n:3,title:`电力传输与潮流计算`,district:`河谷与特高压走廊`},{n:4,title:`电压调整、频率控制与经济运行`,district:`调度山`},{n:5,title:`短路电流与不对称故障分析`,district:`故障试验场`},{n:6,title:`电力系统稳定性`,district:`机组大厅`}],fo={title:`关于这张沙盘`,body:[`「桌上电网」是频谱之外制作的互动课件，配合《电力系统分析》课程使用：十四个实验，对应六章里最值得亲手试一试的概念。`,`沙盘上的每一个数字都来自可复核的计算模型；模型经过解析解、独立数值程序和经典算例三重校验。`,`模型与参数为教学用典型值，实际工程以相关规程和计算为准。`],made:`制作`,madeLines:[`策划、模型、美术与程序：频谱之外`,`三维场景与图形：程序化生成（three.js），未使用任何人工智能图像、音频或三维生成工具`],licenses:`开源组件与字体的许可证`,privacy:`本页不需要登录，不收集任何个人信息；进度只保存在你这台设备的浏览器里。`,privacyStats:`本页不需要登录。为了改进课件，会匿名记下打开了哪些实验、通过了哪几关：只用一个随机编号区分设备，不记录姓名、账号或 IP 地址。进度只保存在你这台设备的浏览器里。`},po=`modulepreload`,mo=function(e,t){return new URL(e,t).href},ho={},go=function(e){return e.pathname.endsWith(`.css`)},_o=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},vo=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=mo(t,n);let r=s(t),i=go(r);return _o(ho,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:po,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},yo=null;function bo(e,t,n=!1){yo??=Promise.all([vo(()=>import(`./katex-BYLiqMcl.js`),[],import.meta.url),vo(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url)]).then(([e])=>e),e.textContent=``,yo.then(r=>{try{r.default.render(t,e,{displayMode:n,throwOnError:!1,strict:`ignore`,output:`html`})}catch{e.textContent=t}})}function xo(e,t){let n=document;if(typeof n.caretPositionFromPoint==`function`){let r=n.caretPositionFromPoint(e,t);return r?[r.offsetNode,r.offset]:null}let r=n.caretRangeFromPoint?.(e,t);return r?[r.startContainer,r.startOffset]:null}function So(e,t){let n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:e=>e.textContent?.trim()&&!e.parentElement?.closest(`button`)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),r=n.nextNode();if(t)for(let e=r;e;e=n.nextNode())r=e;return r?[r,t?r.textContent?.length??0:0]:null}function Co(e){let t=J(`p`);return e.split(/(\$[^$]+\$)/g).forEach(e=>{if(e.startsWith(`$`)&&e.endsWith(`$`)&&e.length>2){let n=J(`span`,{class:`tex-inline`});bo(n,e.slice(1,-1)),t.append(n)}else e&&t.append(e)}),t}var wo=class{host;stage;el=J(`div`,{id:`hud`});pins=J(`div`,{class:`pins`});top=J(`header`,{class:`topbar`});taskCard=J(`section`,{class:`card task`,"data-testid":`task`});console=J(`section`,{class:`console`,"data-testid":`console`});controls=J(`div`,{class:`console-row`});revealCard=J(`section`,{class:`card reveal`,hidden:!0,"data-testid":`reveal`});drawer=J(`aside`,{class:`drawer`,hidden:!0,"data-testid":`drawer`});numbers=J(`section`,{class:`card numbers`,hidden:!0,"data-testid":`numbers`});toastEl=J(`div`,{class:`toast`,role:`status`,"aria-live":`polite`});title=J(`div`,{class:`plate`});sealRow=J(`div`,{class:`seals`});tabs=[];goal=J(`p`,{class:`goal`});statusEl=J(`p`,{class:`status`,"data-testid":`status`});hintEl=J(`div`,{class:`hints`});hintBtn;retryBtn;doneRow=J(`div`,{class:`done-row`,hidden:!0});nextFirst;tierUp;foldBtn;folded=!1;consoleFoldBtn;consoleFolded=!1;sandboxBtn;soundBtn;principleBtn;tags=new Set;copy=null;tierIdx=0;hintLevel=0;done=[!1,!1,!1];numbersFn=null;revealFn=null;revealFull=!1;sealed=null;revealSealed=!1;sandbox=!1;classMode=!1;hidden=!1;handlers;toastTimer=0;constructor(e,t){this.host=e,this.stage=t,e.append(this.el),this.hintBtn=J(`button`,{class:`btn plain small`,type:`button`,"data-testid":`hint`,onclick:()=>this.moreHint()},ut(`hint`,16),$.hint),this.retryBtn=J(`button`,{class:`btn plain small`,type:`button`,"data-testid":`retry`,title:$.retryTitle,onclick:()=>this.retry()},ut(`reset`,16),$.retry),this.nextFirst=J(`button`,{class:`btn plain small`,type:`button`,hidden:!0,"data-testid":`next-first`,onclick:()=>this.handlers.next()},$.next,ut(`next`,16)),this.tierUp=J(`button`,{class:`btn primary small`,type:`button`,hidden:!0,"data-testid":`tier-up`,onclick:()=>{let e=this.upTier();e!==null&&this.handlers.tier(e)}},J(`span`,{}),ut(`next`,16)),this.foldBtn=J(`button`,{class:`task-fold`,type:`button`,"data-testid":`task-fold`,title:$.taskFold,"aria-label":$.taskFold,"aria-expanded":`true`,onclick:()=>this.setFolded(!this.folded)},ut(`fold`,18)),this.consoleFoldBtn=J(`button`,{class:`console-fold`,type:`button`,"data-testid":`console-fold`,title:$.consoleFold,"aria-label":$.consoleFold,"aria-expanded":`true`,onclick:()=>this.setConsoleFolded(!this.consoleFolded)},ut(`fold`,18),J(`span`,{},$.consoleName)),this.sandboxBtn=dt(`sandbox`,`sandbox`,$.sandbox,()=>this.setSandbox(!this.sandbox,!0)),this.soundBtn=dt(`sound`,`mute`,$.sound,()=>this.handlers.sound()),this.principleBtn=dt(`principle`,`book`,$.principle,()=>this.toggleReveal());let n=J(`div`,{class:`tier-tabs`,role:`tablist`});$.tierNames.forEach((e,t)=>{let r=J(`button`,{type:`button`,class:`tier-tab`,role:`tab`,"data-testid":`tier-${t}`,onclick:()=>this.handlers.tier(t)},J(`span`,{class:`seal-dot`}),e);this.tabs.push(r),n.append(r)}),this.taskCard.append(J(`div`,{class:`task-head`},n,this.foldBtn),this.goal,this.statusEl,this.hintEl,J(`div`,{class:`task-foot`},this.tierUp,this.nextFirst,J(`span`,{class:`task-foot-end`},this.retryBtn,this.hintBtn)),this.doneRow),this.console.append(this.consoleFoldBtn,this.controls),this.top.append(J(`div`,{class:`top-left`},dt(`back`,`back`,$.back,()=>this.handlers.back()),this.title),J(`div`,{class:`top-right`},this.sealRow,dt(`numbers-btn`,`numbers`,`${$.exact}（N）`,()=>this.toggleNumbers()),this.principleBtn,this.sandboxBtn,dt(`photo`,`camera`,$.photo,()=>this.handlers.photo()),this.soundBtn,dt(`settings`,`gear`,$.settings,()=>this.handlers.settings()),dt(`hide`,`eye`,$.hideUi,()=>this.setHidden(!0)))),this.el.append(this.pins,this.top,this.taskCard,this.console,this.revealCard,this.numbers,this.drawer,this.toastEl),this.leaveLab(),t.onUpdate(()=>this.frame()),this.scopeSelection()}scopeSelection(){let e=null,t=!1,n=()=>{if(!e){t=!1;return}let{panel:r,x:i,y:a}=e,o=r.getBoundingClientRect(),s=window.getSelection();if((i<o.left||i>o.right||a<o.top||a>o.bottom)&&s?.anchorNode&&r.contains(s.anchorNode)){let e=a>o.bottom?So(r,!0):a<o.top?So(r,!1):xo(Math.min(Math.max(i,o.left+2),o.right-2),a);e&&r.contains(e[0])&&(s.focusNode!==e[0]||s.focusOffset!==e[1])&&s.extend(...e)}e.up&&(e=null),requestAnimationFrame(n)},r=t=>{e&&(e.x=t.clientX,e.y=t.clientY,t.type!==`pointermove`&&(e.up=!0))};window.addEventListener(`pointerdown`,r=>{let i=r.target instanceof Element?r.target.closest(`.card, .drawer`):null;for(let e of this.el.querySelectorAll(`[data-sel]`))e!==i&&(delete e.dataset.sel,window.getSelection()?.removeAllRanges());e=null,i&&this.el.contains(i)&&(i.dataset.sel=``,r.pointerType===`mouse`&&r.button===0&&(e={panel:i,x:r.clientX,y:r.clientY,up:!1},t||(t=!0,requestAnimationFrame(n))))},!0),window.addEventListener(`pointermove`,r,!0),window.addEventListener(`pointerup`,r,!0),window.addEventListener(`pointercancel`,r,!0)}bind(e){this.handlers=e}enterLab(e,t){this.copy=e,this.el.dataset.mode=`lab`,this.title.innerHTML=``,this.title.append(J(`span`,{class:`plate-n`},`★${e.n}`),J(`span`,{class:`plate-t`},e.title)),this.controls.innerHTML=``,this.revealCard.hidden=!0,this.drawer.hidden=!0,this.numbers.hidden=!0,this.numbersFn=null,this.revealFn=null,this.sealed=null,this.revealSealed=!1,this.setSandbox(!1),this.setFolded(!1),this.setConsoleFolded(!1),this.setDone(t),this.status(e.verb)}leaveLab(){this.copy=null,this.el.dataset.mode=`hub`,this.controls.innerHTML=``,this.revealCard.hidden=!0,this.drawer.hidden=!0,this.numbers.hidden=!0;for(let e of[...this.tags])e.remove()}setDone(e){this.done=[...e],this.sealRow.innerHTML=``,e.forEach((e,t)=>{this.tabs[t].classList.toggle(`done`,e),this.sealRow.append(J(`span`,{class:`seal${e?` got`:``}`,title:$.tierNames[t],"data-testid":`seal-${t}`,"data-got":e?`1`:`0`},$.sealMarks[t]))}),this.principleBtn.disabled=!(e[0]||this.classMode||this.sandbox);let t=e.every(Boolean);this.nextFirst.hidden=!e[0]||t,this.doneRow.hidden=!t,this.wayOn(),!this.doneRow.hidden&&!this.doneRow.childElementCount&&this.doneRow.append(J(`button`,{class:`btn primary small`,type:`button`,"data-testid":`share`,onclick:()=>this.handlers.share()},ut(`share`,16),$.shareLab),J(`button`,{class:`btn plain small`,type:`button`,"data-testid":`next`,onclick:()=>this.handlers.next()},$.next,ut(`next`,16)))}setFolded(e){this.folded=e,this.taskCard.classList.toggle(`folded`,e);let t=e?$.taskUnfold:$.taskFold;this.foldBtn.title=t,this.foldBtn.setAttribute(`aria-label`,t),this.foldBtn.setAttribute(`aria-expanded`,String(!e))}setConsoleFolded(e){this.consoleFolded=e,this.console.classList.toggle(`folded`,e);let t=e?$.consoleUnfold:$.consoleFold;this.consoleFoldBtn.title=t,this.consoleFoldBtn.setAttribute(`aria-label`,t),this.consoleFoldBtn.setAttribute(`aria-expanded`,String(!e))}setTier(e){e!==this.tierIdx&&(this.revealCard.hidden=!0,this.setFolded(!1)),this.tierIdx=e,this.hintLevel=0,this.hintEl.innerHTML=``,this.hintBtn.disabled=!1,this.hintBtn.lastChild.textContent=$.hint,this.tabs.forEach((t,n)=>{t.classList.toggle(`on`,n===e),t.setAttribute(`aria-selected`,String(n===e))}),this.copy&&(this.goal.textContent=this.copy.tiers[e].goal),this.wayOn()}upTier(){if(!this.done[this.tierIdx])return null;let e=this.done.findIndex((e,t)=>!e&&t>this.tierIdx);if(e>=0)return e;let t=this.done.indexOf(!1);return t>=0?t:null}wayOn(){let e=this.upTier();this.tierUp.hidden=e===null,e!==null&&(this.tierUp.firstChild.textContent=$.tierUp.replace(`{0}`,$.tierNames[e]))}status(e,t=``){this.statusEl.innerHTML!==e&&(this.statusEl.innerHTML=e),this.statusEl.dataset.state=t}moreHint(){if(!this.copy)return;let e=this.copy.tiers[this.tierIdx].hints;this.hintLevel>=e.length||(this.hintEl.append(J(`p`,{class:`hint`,"data-testid":`hint-${this.hintLevel}`},J(`b`,{},`${this.hintLevel+1}`),e[this.hintLevel])),this.hintLevel++,this.hintBtn.lastChild.textContent=this.hintLevel>=e.length?$.hintNone:$.hintMore,this.hintBtn.disabled=this.hintLevel>=e.length)}retry(){if(this.sandbox)return;let e=this.tierIdx,t=this.hintLevel;this.handlers.tier(e);for(let e=0;e<t;e++)this.moreHint();this.toast($.retried.replace(`{0}`,$.tierNames[e]))}setSandbox(e,t=!1){this.sandbox=e,this.retryBtn.hidden=e,this.sandboxBtn.classList.toggle(`on`,e),this.el.dataset.sandbox=e?`1`:`0`,this.principleBtn.disabled=!(this.done[0]||this.classMode||e),t&&(this.toast(e?$.sandboxOn:$.sandboxOff),this.handlers.sandbox(e))}setSound(e){this.soundBtn.innerHTML=``,this.soundBtn.append(ut(e?`sound`:`mute`)),this.soundBtn.classList.toggle(`on`,e)}stamp(e){this.setFolded(!1);let t=J(`div`,{class:`stamp`,"data-testid":`stamp`},J(`span`,{},$.tierNames[e]));this.el.append(t),window.setTimeout(()=>t.remove(),2400),this.toast(`${$.sealGot}「${$.tierNames[e]}」`)}toast(e,t=2600){this.toastEl.textContent=e,this.toastEl.classList.add(`show`),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove(`show`),t)}setReveal(e){this.revealFn=e}keepReveal(e,t){this.sealed={tier:e,...t}}showReveal(e=!0,t=!1){if(!this.copy||!this.revealFn)return;let n=this.revealCard,r=t?this.sealed:null;if(this.revealFull=e,this.revealSealed=!!r,n.innerHTML=``,n.classList.toggle(`brief`,!e),n.append(J(`button`,{class:`x`,type:`button`,"aria-label":$.close,"data-testid":`reveal-close`,onclick:()=>n.hidden=!0},ut(`close`,16)),J(`h3`,{},$.principle),J(`p`,{class:`principle`},this.copy.principle)),e){let e=r??this.revealFn();if(e.tex){let t=J(`div`,{class:`relation`,"data-testid":`relation`});bo(t,e.tex,!0),n.append(t)}let t=J(`p`,{class:`yours`,html:e.note});r&&t.prepend(J(`span`,{class:`when`,"data-testid":`reveal-sealed`},`「${$.tierNames[r.tier]}」${$.revealSealed}`)),n.append(t,J(`p`,{class:`model-note`},J(`b`,{},$.simplified),this.copy.model))}let i=J(`div`,{class:`reveal-foot`});e||i.append(J(`button`,{class:`btn small`,type:`button`,"data-testid":`reveal-more`,onclick:()=>this.showReveal(!0,this.revealSealed)},$.revealMore)),i.append(J(`button`,{class:`btn plain small`,type:`button`,"data-testid":`deeper`,onclick:()=>this.openDrawer()},$.deeper,ut(`next`,16))),n.append(i),n.hidden=!1}toggleReveal(){this.revealCard.hidden?this.showReveal(!0):this.revealFull?this.revealCard.hidden=!0:this.showReveal(!0,this.revealSealed)}step(e){e>0?this.revealCard.hidden&&this.drawer.hidden?this.showReveal():this.drawer.hidden&&this.openDrawer():this.drawer.hidden?this.revealCard.hidden=!0:this.drawer.hidden=!0}openDrawer(){if(!this.copy)return;let e=this.drawer;e.innerHTML=``,e.append(J(`button`,{class:`x`,type:`button`,"aria-label":$.close,"data-testid":`drawer-close`,onclick:()=>e.hidden=!0},ut(`close`,16)),J(`h3`,{},`${$.deeper} · ${this.copy.title}`));for(let t of this.copy.drawer){e.append(J(`h4`,{},t.title));for(let n of t.body)if(n.startsWith(`$$`)){let t=J(`div`,{class:`formula`});bo(t,n.slice(2).replace(/\$\$\s*$/,``),!0),e.append(t)}else e.append(Co(n))}if(this.copy.symbols.length){e.append(J(`h4`,{},$.symbols));let t=J(`dl`,{class:`symbols`});for(let[e,n]of this.copy.symbols){let r=J(`dt`);bo(r,e);let i=J(`dd`);i.append(...Array.from(Co(n).childNodes)),t.append(r,i)}e.append(t)}e.append(J(`p`,{class:`model-note`},J(`b`,{},$.simplified),this.copy.model),J(`p`,{class:`notice`},$.notice)),e.hidden=!1,e.scrollTop=0}setNumbers(e){this.numbersFn=e}toggleNumbers(e){this.numbers.hidden=e===void 0?!this.numbers.hidden:!e}tag(e,t,n=``){let r=J(`div`,{class:`tag ${n}`,html:e});this.pins.append(r);let i={el:r,pos:t,remove:()=>{r.remove(),this.tags.delete(i)}};return this.tags.add(i),i}setHidden(e){this.hidden=e,this.el.classList.toggle(`hidden-ui`,e),e&&this.toast($.hideUi,1800)}lastNumbers=``;frame(){let e=[],t=this.host.getBoundingClientRect();if(this.el.dataset.mode===`lab`&&!this.hidden){let n=this.toastEl.classList.contains(`show`)?[this.toastEl]:[];for(let r of[this.taskCard,this.title,...n]){let n=r.getBoundingClientRect();n.width>0&&e.push({l:n.left-t.left-8,r:n.right-t.left+8,b:n.bottom-t.top+8})}}this.stage.safeLeft=e.length?e[0].r-8:0;let n=new Map;if(e.length)for(let e of this.tags)e.at&&n.set(e,e.el.getBoundingClientRect());for(let r of this.tags){let i=this.stage.project(r.pos),a=i.behind||i.x<-80||i.y<-40||i.x>this.host.clientWidth+80||i.y>this.host.clientHeight+40;if(r.el.style.display=a?`none`:``,a){r.at=void 0;continue}let{x:o,y:s}=i,c=!1,l=n.get(r);if(l&&l.width>0&&r.at){let n=l.left-t.left-r.at[0],i=l.top-t.top-r.at[1];for(let r of e){let e=o+n,a=s+i;if(e>=r.r||e+l.width<=r.l||a>=r.b)continue;let u=r.l<t.width/2?r.r-e:r.l-(e+l.width);Math.abs(u)<=r.b-a?o+=u:s+=r.b-a,c=!0}}let u=c?1:10;o=Math.round(o*u)/u,s=Math.round(s*u)/u,r.at=[o,s],r.el.style.transform=`translate(${o}px, ${s}px)`}if(!this.numbers.hidden&&this.numbersFn){let e=this.numbersFn(),t=e.map(e=>e.join(`=`)).join(`|`);if(t!==this.lastNumbers){this.lastNumbers=t,this.numbers.innerHTML=``,this.numbers.append(J(`h3`,{},$.exact));let n=J(`dl`);for(let[t,r]of e)n.append(J(`div`,{},J(`dt`,{html:t}),J(`dd`,{class:`num`},r)));this.numbers.append(n)}}}},To=class{o;el;input;out;constructor(e){this.o=e,this.input=J(`input`,{type:`range`,min:e.min,max:e.max,step:e.step,value:e.value,"data-testid":e.id,"aria-label":e.label.replace(/<[^>]+>/g,``)}),this.out=J(`output`,{class:`num`}),this.el=J(`label`,{class:`ctl slider${e.wide?` wide`:``}`},J(`span`,{class:`ctl-top`},J(`span`,{class:`ctl-label`,html:e.label}),this.out),this.input),e.color&&this.el.style.setProperty(`--accent`,e.color),this.input.addEventListener(`input`,()=>{this.paint(),e.onInput(this.value)}),this.paint()}get value(){return Number(this.input.value)}paint(){let e=this.value,t=Number(this.input.min),n=Number(this.input.max);this.el.style.setProperty(`--fill`,`${(e-t)/(n-t||1)*100}%`),this.out.textContent=`${(this.o.fmt??String)(e)}${this.o.unit?` `+this.o.unit:``}`}set(e,t=!1){this.input.value=String(e),this.paint(),t&&this.o.onInput(this.value)}range(e,t){this.input.min=String(e),this.input.max=String(t),this.paint()}disable(e){this.input.disabled=e,this.el.classList.toggle(`off`,e)}};function Eo(e,t,n,r=`plain`){return J(`button`,{class:`btn ${r}`,type:`button`,"data-testid":e,onclick:n,html:t})}function Do(e,t,n,r,i=`danger`){let a=J(`button`,{class:`btn ${i} hold`,type:`button`,"data-testid":e,html:t}),o=!1,s=()=>{o||(o=!0,a.classList.add(`down`),n())},c=()=>{o&&(o=!1,a.classList.remove(`down`),r())};return a.addEventListener(`pointerdown`,e=>{a.setPointerCapture(e.pointerId),s()}),a.addEventListener(`pointerup`,c),a.addEventListener(`pointercancel`,c),a.addEventListener(`keydown`,e=>{e.key!==` `&&e.key!==`Enter`||e.repeat||s()}),a.addEventListener(`keyup`,e=>{(e.key===` `||e.key===`Enter`)&&c()}),a}var Oo=class{onChange;el;buttons=new Map;value;constructor(e,t,n,r,i){this.onChange=i,this.value=r;let a=J(`span`,{class:`seg-row`,role:`radiogroup`,"aria-label":t.replace(/<[^>]+>/g,``)});for(let[t,r]of n){let n=J(`button`,{type:`button`,class:`seg`,role:`radio`,"data-testid":`${e}-${t}`,html:r,onclick:()=>this.set(t,!0)});this.buttons.set(t,n),a.append(n)}this.el=J(`div`,{class:`ctl`},t?J(`span`,{class:`ctl-top`},J(`span`,{class:`ctl-label`,html:t})):null,a),this.set(r)}set(e,t=!1){this.value=e;for(let[t,n]of this.buttons)n.classList.toggle(`on`,t===e),n.setAttribute(`aria-checked`,String(t===e));t&&this.onChange(e)}disable(e,t){let n=this.buttons.get(e);n&&(n.disabled=t)}},ko=class{onChange;el;on;constructor(e,t,n,r){this.onChange=r,this.on=n,this.el=J(`button`,{class:`btn toggle`,type:`button`,role:`switch`,"data-testid":e,html:t,onclick:()=>this.set(!this.on,!0)}),this.set(n)}set(e,t=!1){this.on=e,this.el.classList.toggle(`on`,e),this.el.setAttribute(`aria-checked`,String(e)),t&&this.onChange(e)}};function Ao(e,...t){let n=J(`div`,{class:`ctl-group`});e&&n.append(J(`span`,{class:`ctl-group-label`,html:e}));let r=J(`div`,{class:`ctl-row`});for(let e of t)e&&r.append(e);return n.append(r),n}var jo=class{el;num;constructor(e,t,n=``){this.num=J(`span`,{class:`ro-num num`,"data-testid":e}),this.el=J(`div`,{class:`ctl readout`},J(`span`,{class:`ctl-label`,html:t}),J(`span`,{class:`ro-line`},this.num,n?J(`span`,{class:`ro-unit`},n):null))}set(e,t=``){this.num.textContent!==e&&(this.num.textContent=e),this.el.dataset.state=t}},Mo=[{slug:`balance`,n:1,chapter:1,title:`实时平衡与单线图`,short:`发电即用电`},{slug:`pf`,n:2,chapter:1,title:`复功率与功率因数`,short:`功率因数`},{slug:`pu`,n:3,chapter:1,title:`标幺值`,short:`标幺值`},{slug:`ybus`,n:4,chapter:2,title:`节点导纳矩阵`,short:`导纳矩阵`},{slug:`drop`,n:5,chapter:3,title:`电压降落与功率传输`,short:`电压降落`},{slug:`nr`,n:6,chapter:3,title:`潮流方程与牛顿–拉夫逊法`,short:`牛顿法潮流`},{slug:`n1`,n:7,chapter:3,title:`N−1 静态安全校核`,short:`N−1 校核`},{slug:`uhv`,n:8,chapter:3,title:`长线路、自然功率与特高压`,short:`特高压`},{slug:`freq`,n:9,chapter:4,title:`频率：惯量、一次调频与二次调频`,short:`调频`},{slug:`ed`,n:10,chapter:4,title:`经济调度与等微增率准则`,short:`经济调度`},{slug:`sc`,n:11,chapter:5,title:`三相短路的暂态过程`,short:`三相短路`},{slug:`seq`,n:12,chapter:5,title:`对称分量与故障序网连接`,short:`对称分量`},{slug:`eac`,n:13,chapter:6,title:`等面积定则与极限切除角`,short:`等面积定则`},{slug:`pv`,n:14,chapter:6,title:`电压稳定与 P–V 曲线`,short:`电压稳定`}],No=e=>Mo.find(t=>t.slug===e),Po=`power-lab.v1`,Fo=`power-lab.phone`;function Io(){try{return window.localStorage.getItem(Fo)===`1`}catch{return!1}}function Lo(){try{return window.localStorage.setItem(Fo,`1`),window.localStorage.getItem(Fo)===`1`}catch{return!1}}var Ro=()=>({v:1,labs:{},sound:!1,quality:`auto`,calm:!1,intro:!1,finale:!1});function zo(){let e=new Uint8Array(16);return crypto.getRandomValues(e),[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``)}var Bo=[`balance`,`pf`,`pu`,`ybus`,`drop`,`nr`,`n1`,`uhv`,`freq`,`ed`,`sc`,`seq`,`eac`,`pv`],Vo=class{data=Ro();listeners=new Set;constructor(){try{let e=window.localStorage.getItem(Po);if(e){let t=JSON.parse(e);t&&t.v===1&&typeof t.labs==`object`&&(this.data={...Ro(),...t})}}catch{}}save(e=!0){try{window.localStorage.setItem(Po,JSON.stringify(this.data))}catch{}e&&this.listeners.forEach(e=>e())}deviceId(){return this.data.id&&/^[0-9a-f]{32}$/.test(this.data.id)||(this.data.id=zo(),this.save(!1)),this.data.id}onChange(e){this.listeners.add(e)}tiers(e){return this.data.labs[e]?.t??[!1,!1,!1]}earn(e,t,n){let r=this.tiers(e);if(r[t])return!1;let i=[...r];return i[t]=!0,this.data.labs[e]={t:i,note:n??this.data.labs[e]?.note},this.save(),!0}done(e){return this.tiers(e)[0]}doneSlugs(){return Bo.filter(e=>this.done(e))}seals(){return Bo.reduce((e,t)=>e+this.tiers(t).filter(Boolean).length,0)}allDone(){return Bo.every(e=>this.done(e))}reset(){let e={sound:this.data.sound,quality:this.data.quality,calm:this.data.calm};this.data={...Ro(),...e},this.save()}},Ho=`d69d9fc`,Uo=[`pinpuzhiwai.com`,`www.pinpuzhiwai.com`];function Wo(){return window.location.protocol===`https:`&&Uo.includes(window.location.hostname)}function Go(){let e=window.__labApi;return typeof e==`string`?e:Wo()?`/api/`:null}function Ko(e,t,n){let r=Go();return r?fetch(r+e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t),credentials:`omit`,cache:`no-store`,keepalive:n}):null}async function qo(e,t,n,r){try{let i=await Ko(`feedback`,{text:e,contact:t,ctx:n,website:r},!1);return i?i.ok?`ok`:i.status===429?`busy`:`failed`:`failed`}catch{return`failed`}}var Jo=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},Yo=class{store;mode;sent=new Set;started=new Map;constructor(e,t){this.store=e,this.mode=t}get available(){return Go()!==null}send(e,t){if(!this.available)return;if(t){if(this.sent.has(t))return;this.sent.add(t)}let n={id:this.store.deviceId(),v:Ho,...e,...this.mode.classMode?{c:1}:{}};this.mode.phone&&Object.assign(n,{ph:1});try{Ko(`event`,n,!0)?.catch(()=>{})}catch{}}visit(){let e=Jo();this.available&&this.store.data.seen!==e&&(this.store.data.seen=e,this.store.save(!1),this.send({e:`visit`}))}lab(e){this.send({e:`lab`,s:e},`lab:${e}`)}tier(e,t){let n=`${e}:${t}`;this.started.has(n)||this.started.set(n,performance.now()),this.send({e:`try`,s:e,t},`try:${n}`)}pass(e,t){let n=this.started.get(`${e}:${t}`),r=n===void 0?void 0:Math.max(0,Math.round((performance.now()-n)/1e3));this.send({e:`pass`,s:e,t,...r===void 0?{}:{sec:r}},`pass:${e}:${t}`)}},Xo=[[1,.55],[2,.36],[3,.18],[4,.08]],Zo=class{on=!1;ctx=null;master=null;humGain=null;humOsc=[];noiseBuf=null;amb=null;nextCall=0;nextChirp=[0,0];seed=361;enable(e){this.on=e,e&&!this.ctx&&this.init(),this.ctx&&this.master&&(e&&!document.hidden&&this.ctx.resume(),this.master.gain.setTargetAtTime(e?.6:0,this.ctx.currentTime,.06))}init(){try{let e=new(window.AudioContext??window.webkitAudioContext);this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=4,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination);let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=760,n.Q.value=.5;let r=e.createGain();this.lfo(.17,.12,r.gain),this.humGain=e.createGain(),this.humGain.gain.value=0,this.humGain.connect(r).connect(n).connect(this.master);for(let[t,n]of Xo)for(let r of[1,1.0035]){let i=e.createOscillator();i.frequency.value=100*t*r;let a=e.createGain();a.gain.value=n/2,i.connect(a).connect(this.humGain),i.start(),this.humOsc.push({o:i,k:t*r})}this.noiseBuf=this.noise(e,1,22695477),document.addEventListener(`visibilitychange`,()=>{document.hidden?e.suspend():this.on&&e.resume()})}catch{this.ctx=null}}noise(e,t,n){let r=e.createBuffer(1,Math.round(e.sampleRate*t),e.sampleRate),i=r.getChannelData(0),a=n;for(let e=0;e<i.length;e++)a=Math.imul(a,1664525)+1013904223|0,i[e]=(a>>>8)/8388608-1;return r}rnd(){return this.seed=Math.imul(this.seed,1664525)+1013904223|0,(this.seed>>>8)/16777216}lfo(e,t,n){let r=this.ctx,i=r.createOscillator();i.frequency.value=e;let a=r.createGain();a.gain.value=t,i.connect(a).connect(n),i.start()}hum(e=50,t=.12){if(!this.ctx||!this.humGain)return;let n=this.ctx.currentTime;for(let{o:t,k:r}of this.humOsc)t.frequency.setTargetAtTime(Math.max(1,e)*2*r,n,.05);this.humGain.gain.setTargetAtTime(this.on?t:0,n,.08)}ambient(e){let t=this.ctx;if(!t||!this.master)return;let n=this.amb??=this.buildAmbience(t,this.master),r=t.currentTime,i=(e,t)=>void e.gain.setTargetAtTime(t,r,.5),a=(1-e.dusk)*(.35+.65*e.near),o=e.dusk*(.5+.5*e.near);if(i(n.bus,e.level),i(n.wind,.13+.12*(1-e.near)),i(n.water,.2*e.river*(.35+.65*e.near)),i(n.birds,.06*a),i(n.crickets,.02*o),!this.on||e.level<.01)return;let s=r+.3;if(a>.02)for(this.nextCall<r&&(this.nextCall=r+.2+this.rnd()*1.5);this.nextCall<s;)this.birdCall(this.nextCall),this.nextCall+=1.4+this.rnd()*4.2;o>.02&&n.cricket.forEach((e,t)=>{for(this.nextChirp[t]<r&&(this.nextChirp[t]=r+this.rnd()*.6);this.nextChirp[t]<s;){let n=this.nextChirp[t];for(let t=0;t<3;t++){let r=n+t*.034;e.gain.setValueAtTime(0,r),e.gain.linearRampToValueAtTime(1,r+.005),e.gain.setValueAtTime(1,r+.017),e.gain.linearRampToValueAtTime(0,r+.022)}this.nextChirp[t]=n+(t?.71:.58)+this.rnd()*.05}})}buildAmbience(e,t){let n=t=>{let n=e.createGain();return n.gain.value=t,n},r=(t,n,r)=>{let i=e.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i},i=(t,n=1)=>{let r=e.createBufferSource();return r.buffer=t,r.loop=!0,r.playbackRate.value=n,r.start(),r},a=n(0);a.connect(t);let o=this.noise(e,4.3,7177),s=r(`lowpass`,420,.4);this.lfo(.061,160,s.frequency),this.lfo(.023,110,s.frequency);let c=n(1);this.lfo(.083,.3,c.gain),this.lfo(.031,.22,c.gain);let l=n(0);i(o).connect(r(`highpass`,80,.7)).connect(s).connect(c).connect(l).connect(a);let u=n(.55);i(this.contour(e,5.3)).connect(n(.45)).connect(u.gain);let d=n(0);i(o,.87).connect(r(`bandpass`,1100,.6)).connect(u).connect(d).connect(a);let f=n(0);f.connect(a);let p=n(0);return p.connect(a),{bus:a,wind:l,water:d,birds:f,crickets:p,cricket:[4350,4720].map((t,r)=>{let i=e.createOscillator();i.frequency.value=t;let a=n(0),o=e.createStereoPanner();return o.pan.value=r?.45:-.5,i.connect(a).connect(o).connect(p),i.start(),a})}}contour(e,t){let n=Math.round(e.sampleRate*t),r=e.createBuffer(1,n,e.sampleRate),i=r.getChannelData(0),a=0,o=0;for(;a<n;){let t=Math.round(e.sampleRate*(.05+this.rnd()*.1)),r=this.rnd()*2-1;a+t>=n&&(t=n-a,r=0);for(let e=0;e<t;e++,a++)i[a]=o+(r-o)*(.5-.5*Math.cos(Math.PI*e/t));o=r}return r}birdCall(e){let t=.86+this.rnd()*.28,n=.35+this.rnd()*.65,r=this.rnd()*1.6-.8,i=Math.floor(this.rnd()*4),a=(i,a,o,s,c=0)=>this.chirp(e+i,a*t,o*t,s,n,r,c);if(i===0)for(let e=0;e<3;e++)a(e*.13,2900,4100,.07);else if(i===1)a(0,5200,3600,.16),a(.19,3600,3300,.12);else if(i===2){let e=7+Math.floor(this.rnd()*4);for(let t=0;t<e;t++)a(t*.046,3900,3700,.026,250)}else{let e=2+Math.floor(this.rnd()*2);for(let t=0;t<e;t++)a(t*.34,3400,3300,.12,90),a(t*.34+.15,2600,2500,.1,90)}}chirp(e,t,n,r,i,a,o){let s=this.ctx,c=s.createOscillator();if(c.frequency.setValueAtTime(t,e),c.frequency.exponentialRampToValueAtTime(n,e+r),o){let t=s.createOscillator();t.frequency.value=55;let n=s.createGain();n.gain.value=o,t.connect(n).connect(c.frequency),t.start(e),t.stop(e+r+.02)}let l=s.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(i,e+Math.min(.012,r/3)),l.gain.exponentialRampToValueAtTime(1e-4,e+r);let u=s.createStereoPanner();u.pan.value=a,c.connect(l).connect(u).connect(this.amb.birds),c.start(e),c.stop(e+r+.02)}tone(e,t,n,r,i=0,a=0){if(!this.on||!this.ctx||!this.master)return;let o=this.ctx.currentTime+a,s=this.ctx.createOscillator();s.type=n,s.frequency.setValueAtTime(e,o),i&&s.frequency.exponentialRampToValueAtTime(Math.max(20,e+i),o+t);let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c).connect(this.master),s.start(o),s.stop(o+t+.05)}burst(e,t,n,r=1,i=0,a=`bandpass`){if(!this.on||!this.ctx||!this.master||!this.noiseBuf)return;let o=this.ctx.currentTime+i,s=this.ctx.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;let c=this.ctx.createBiquadFilter();c.type=a,c.frequency.value=n,c.Q.value=r;let l=this.ctx.createGain();l.gain.setValueAtTime(t,o),l.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(c).connect(l).connect(this.master),s.start(o,o*.37%.5),s.stop(o+e+.05)}tick(){this.tone(1400,.035,`sine`,.08)}clack(){this.burst(.055,.2,1700,.9),this.tone(140,.1,`triangle`,.18,-70)}trip(){this.clack(),this.tone(520,.45,`sawtooth`,.08,-380,.03)}stamp(){this.burst(.14,.24,240,.7,0,`lowpass`),this.tone(90,.22,`sine`,.24,-40),this.tone(660,.5,`sine`,.1,0,.12),this.tone(990,.7,`sine`,.08,0,.2)}ok(){this.tone(660,.14,`sine`,.14),this.tone(880,.22,`sine`,.14,0,.09)}miss(){this.tone(300,.2,`triangle`,.14,-80)}arc(e=.5){this.burst(e,.16,2800,.6),this.burst(e,.16,220,1.8)}alarm(){this.tone(880,.16,`square`,.07),this.tone(660,.2,`square`,.07,0,.18)}bell(e,t=0){let n=261.63*2**(e/12),r=.14/(1+Math.max(0,e)*.025);this.tone(n,2.4,`sine`,r,0,t),this.tone(n*2.01,1.4,`sine`,r*.28,0,t),this.tone(n*3,.7,`sine`,r*.14,0,t)}whoosh(){this.burst(.6,.1,500,.5)}},Qo=class{deps;slug;copy;group=new Ne;rng;stage;world;hud;sound;tier=0;sandbox=!1;lab;undo=[];t0;alive=!0;constructor(e,t,n){this.deps=e,this.slug=t,this.copy=n,this.stage=e.stage,this.world=e.world,this.hud=e.hud,this.sound=e.sound,this.rng=He(1009+n.n*7919),this.group.name=`lab-${t}`,this.stage.scene.add(this.group),this.t0=this.stage.time}start(e,t){this.lab=e(this),this.hud.setReveal(()=>this.lab.reveal()),this.hud.setNumbers(()=>this.lab.numbers()),this.setTier(t)}t(e){return this.copy.t[e]??e}earned(e){return this.deps.earned(this.slug,e)}every(e){this.undo.push(this.stage.onUpdate(t=>this.alive&&e(t,this.stage.time-this.t0)))}pick(e){let t=this.stage.pick(e);return this.undo.push(t),t}hold(...e){this.undo.push(this.world.hold(...e))}add(...e){for(let t of e)t&&this.hud.controls.append(t)}tag(e,t,n=``){let r=this.hud.tag(e,t,n);return this.undo.push(()=>r.remove()),r}pass(e,t){this.alive&&!this.sandbox&&e===this.tier&&this.deps.onPass(this.slug,e,t)}status(e,t=``){this.hud.status(e,t)}onDispose(e){this.undo.push(e)}view(e,t=1.6){this.stage.flyTo(e,this.stage.reducedMotion?.01:t)}setTier(e){this.tier=e,this.hud.setTier(e),this.status(this.copy.verb),this.lab.setTier(e),this.deps.onTier?.(this.slug,e)}setSandbox(e){this.sandbox=e,this.lab.setSandbox?.(e),e||this.setTier(this.tier)}dispose(){this.alive=!1;for(let e of this.undo.reverse())try{e()}catch{}this.undo=[],this.stage.scene.remove(this.group);let e=new Set;this.group.traverse(t=>{let n=t;n.geometry&&!n.userData.shared&&n.geometry.dispose();let r=Array.isArray(n.material)?n.material:n.material?[n.material]:[];for(let t of r){if(t.userData.shared)continue;let n=t.map;n&&!e.has(n)&&(e.add(n),n.dispose()),t.dispose()}}),this.group.clear()}},$o={balance:()=>vo(()=>import(`./balance-BVkYKMGq.js`),__vite__mapDeps([1,2,3,4,5,6,7]),import.meta.url),pf:()=>vo(()=>import(`./pf-D-nzYoTR.js`),__vite__mapDeps([8,2,4,7]),import.meta.url),pu:()=>vo(()=>import(`./pu-Cheg3AiX.js`),__vite__mapDeps([9,2,10,4]),import.meta.url),ybus:()=>vo(()=>import(`./ybus-CK5aTVKu.js`),__vite__mapDeps([11,2,4,12,7,6]),import.meta.url),drop:()=>vo(()=>import(`./drop-Ds5cc00_.js`),__vite__mapDeps([13,2,4]),import.meta.url),nr:()=>vo(()=>import(`./nr-C--4n8JL.js`),__vite__mapDeps([14,2,4,12,7,6]),import.meta.url),n1:()=>vo(()=>import(`./n1-BTsjMQdz.js`),__vite__mapDeps([15,2,4,6,7]),import.meta.url),uhv:()=>vo(()=>import(`./uhv-D06y-4SQ.js`),__vite__mapDeps([16,2,4,7]),import.meta.url),freq:()=>vo(()=>import(`./freq-C7FJDqWR.js`),__vite__mapDeps([17,2,4,5,6,7]),import.meta.url),ed:()=>vo(()=>import(`./ed-DguP0QYU.js`),__vite__mapDeps([18,2,4]),import.meta.url),sc:()=>vo(()=>import(`./sc-Droyqe0e.js`),__vite__mapDeps([19,2,4,6,7]),import.meta.url),seq:()=>vo(()=>import(`./seq-Qt5EH7sk.js`),__vite__mapDeps([20,2,4,7]),import.meta.url),pv:()=>vo(()=>import(`./pv-CUPC-hTo.js`),__vite__mapDeps([21,2,4]),import.meta.url),eac:()=>vo(()=>import(`./eac-Bqpq3BcP.js`),__vite__mapDeps([22,2,3,4,6,7]),import.meta.url)},es=[Z.plantYard,Z.townSub,Z.s1,Z.s2,Z.s3,Z.s4,Z.s5,Z.recv,Z.hallYard,Z.weakSub,Z.yard],ts=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ns=new U;function rs(){return Wo()?J(`a`,{class:`wm`,href:`/`,title:$.brandHome,"data-testid":`brand-home`},$.brand):J(`span`,{class:`wm`},$.brand)}function is(e){let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)).toLowerCase();return/swiftshader|llvmpipe|softpipe|software/.test(r)?`low`:/intel|uhd|iris|mali|adreno|powervr|apple gpu|radeon\(tm\) graphics|vega [0-9]+ graphics/.test(r)?`medium`:/rtx|gtx|radeon rx|radeon pro|arc\(tm\) a[5-7]|quadro|m[1-4] (pro|max|ultra)/.test(r)?`high`:`medium`}var as=class{host;flags;stage;world;hud;store=new Vo;stats;sound=new Zo;session=null;slug=null;busy=!1;root;pins=new Map;hubTitle=J(`div`,{class:`hub-title`,"data-testid":`hub-title`});hubFoot=J(`div`,{class:`hub-foot`});modal=null;slow=0;autoTier=!0;extras={};lastInput=0;constructor(e,t){this.host=e,this.flags=t;let n=document.querySelector(`meta[name="lab-root"]`);this.root=new URL(n?.content??`./`,window.location.href),this.stats=new Yo(this.store,t);let r=this.store.data.quality;this.stage=new Ri(e,`high`);let i=is(this.stage.renderer);this.autoTier=!t.quality&&r===`auto`,this.stage.setTier(t.quality??(r===`auto`?i:r)),ye(this.stage.renderer.capabilities.getMaxAnisotropy()),this.stage.reducedMotion=this.store.data.calm||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,document.documentElement.classList.toggle(`calm`,this.stage.reducedMotion),document.documentElement.classList.toggle(`class-mode`,t.classMode),this.world=new oo(this.stage),this.hud=new wo(e,this.stage),this.hud.classMode=t.classMode,this.hud.bind({back:()=>this.go(null),tier:e=>this.session?.setTier(e),sandbox:e=>this.session?.setSandbox(e),sound:()=>this.toggleSound(),photo:()=>this.extras.photo?.(),share:()=>this.extras.share?.(this.slug),next:()=>this.go(this.nextSlug()),settings:()=>this.openSettings()}),this.buildHub(),this.world.setAlive(this.store.doneSlugs()),this.stage.setView(so),this.stage.setMood(this.hubMood(),!0),this.store.onChange(()=>this.refreshHub()),this.stage.onUpdate(e=>this.frame(e)),window.addEventListener(`keydown`,e=>this.key(e)),window.addEventListener(`popstate`,()=>void this.route(!1));for(let e of[`pointerdown`,`pointermove`,`keydown`,`wheel`])window.addEventListener(e,()=>this.lastInput=performance.now(),{passive:!0});this.sound.enable(!1),this.hud.setSound(!1),this.stats.visit()}urlOf(e){let t=new URL(e?`lab/${e}/`:`./`,this.root);return t.search=window.location.search,t.href}slugFromLocation(){let e=window.location.pathname.slice(this.root.pathname.length),t=/^lab\/([a-z0-9]+)(\/|$)/.exec(e)?.[1];return t&&Bo.includes(t)?t:null}async route(e){let t=this.slugFromLocation();await this.go(t,!1,e)}nextSlug(){return this.slug?Bo[Bo.indexOf(this.slug)+1]??null:this.store.allDone()?null:Bo.find(e=>!this.store.done(e))??null}async go(e,t=!0,n=!1){if(this.busy||(this.flags.phone&&(e=null),e===this.slug&&(e===null||this.session)))return;this.closeModal();try{t?window.history.pushState({slug:e},``,this.urlOf(e)):n&&window.history.replaceState({slug:e},``,window.location.href)}catch{}this.leaveLab(),this.slug=e,this.extras.nav?.(e);let r=n||this.stage.reducedMotion||this.flags.shot?.01:2.1;if(!e){document.title=`${$.name} · ${$.tagline}`,this.hud.leaveLab(),this.refreshHub(),this.world.setAlive(this.store.doneSlugs()),this.world.wellGain=1,this.stage.allowOrbit=!0,this.stage.setMood(this.hubMood()),this.stage.flyTo(so,r),n||this.sound.whoosh();return}let i=$o[e],a=No(e);if(document.title=`★${a.n} ${a.title} · ${$.name}`,!i)this.hud.toast(`★${a.n} ${a.title}`),this.slug=null;else{this.busy=!0,this.host.dataset.loading=`1`,this.stage.setMood(.42),this.world.wellGain=e===`freq`?1:.1,this.stage.flyTo(co[e].view,r),n||this.sound.whoosh();try{let t=await i();if(this.slug!==e)return;this.hud.enterLab(t.copy,this.store.tiers(e));let n=new Qo({stage:this.stage,world:this.world,hud:this.hud,sound:this.sound,onPass:(e,t,n)=>this.onPass(e,t,n),earned:(e,t)=>this.store.tiers(e)[t]===!0,onTier:(e,t)=>this.stats.tier(e,t)},e,t.copy);this.session=n,this.stats.lab(e);let r=this.store.tiers(e).findIndex(e=>!e);n.start(t.default,r<0?0:r),this.flags.shot||this.hud.toast(t.copy.scene,5200),this.flags.classMode&&this.hud.toast(`${t.copy.scene}　${$.classHint}`,6e3)}catch(e){console.error(e),this.hud.toast($.loadFailed),this.slug=null,this.hud.leaveLab(),this.stage.flyTo(so,r)}finally{this.busy=!1,delete this.host.dataset.loading}}}leaveLab(){this.session&&=(this.session.dispose(),null),this.sound.hum(50,0)}onPass(e,t,n){let r=this.store.earn(e,t,n);if(this.hud.setDone(this.store.tiers(e)),r){if(this.stats.pass(e,t),this.hud.stamp(t),this.sound.stamp(),this.host.dataset.passed=`${e}-${t}`,t===0){this.world.setAlive(this.store.doneSlugs());let n=this.session;queueMicrotask(()=>{n&&this.session===n&&this.hud.keepReveal(t,n.lab.reveal())}),window.setTimeout(()=>{this.slug===e&&this.hud.showReveal(this.flags.classMode,!0)},1500)}this.store.allDone()&&!this.store.data.finale&&window.setTimeout(()=>this.hud.toast($.finaleReady,6e3),2800)}}hubMood(){return .5+.32*(this.store.doneSlugs().length/Bo.length)}buildHub(){this.hud.el.append(this.hubTitle,this.hubFoot);for(let e of Mo){let t=co[e.slug],n=new U(t.pin[0],this.world.ground(t.pin[0],t.pin[1])+t.lift,t.pin[1]),r=J(`button`,{class:`pin`,type:`button`,"data-testid":`pin-${e.slug}`,title:`★${e.n} ${e.title}`,onclick:()=>void this.go(e.slug)},J(`span`,{class:`head`},J(`b`,{},String(e.n)),e.short),J(`span`,{class:`stem`}));this.hud.pins.append(r),this.pins.set(e.slug,{el:r,pos:n})}this.refreshHub()}refreshHub(){let e=this.store.doneSlugs().length,t=this.nextSlugFromHub();this.hubTitle.innerHTML=``;let n=J(`div`,{class:`cta`});this.store.allDone()?(n.append(J(`button`,{class:`btn primary`,type:`button`,"data-testid":`finale`,onclick:()=>this.extras.finale?.()},ut(`star`,18),$.finaleWatch)),n.append(J(`button`,{class:`btn`,type:`button`,"data-testid":`share-all`,onclick:()=>this.extras.share?.(null)},ut(`share`,18),$.shareAll))):t&&n.append(J(`button`,{class:`btn primary`,type:`button`,"data-testid":`start`,onclick:()=>void this.go(t)},e?$.resume:$.start,ut(`next`,18))),this.hubTitle.append(J(`h1`,{},$.name),J(`p`,{class:`tagline`},$.tagline),J(`p`,{class:`lead`},this.store.allDone()?$.finaleLead:$.lead),n),this.hubFoot.innerHTML=``;let r=J(`nav`,{class:`chapters`,"aria-label":$.chapterView});r.addEventListener(`click`,e=>{e.target.closest(`h4`)&&r.classList.toggle(`open`)});for(let e of uo){let t=J(`div`,{class:`labs`}),n=Mo.filter(t=>t.chapter===e.n);for(let e of n){let n=this.store.tiers(e.slug);t.append(J(`button`,{class:`lab-link`,type:`button`,"data-testid":`link-${e.slug}`,onclick:()=>void this.go(e.slug)},J(`span`,{class:`n`},String(e.n)),J(`span`,{class:`t`},e.title),J(`span`,{class:`dots`},...n.map(e=>J(`i`,{class:e?`got`:``})))))}r.append(J(`section`,{class:`chapter`},J(`h4`,{},J(`b`,{},String(e.n)),J(`span`,{class:`t`},e.title),J(`span`,{class:`marks`},...n.map(e=>J(`i`,{class:this.store.done(e.slug)?`got`:``})))),t))}this.hubFoot.append(r,J(`div`,{class:`hub-note`},J(`span`,{},$.notice),J(`button`,{class:`link`,type:`button`,"data-testid":`feedback-hub`,onclick:()=>this.openFeedback()},$.report),J(`span`,{class:`num`,"data-testid":`progress`},`${$.seals} ${this.store.seals()} ${$.of} ${Bo.length*3}`),rs()));for(let[e,n]of this.pins)n.el.classList.toggle(`done`,this.store.done(e)),n.el.classList.toggle(`next`,e===t)}nextSlugFromHub(){return Bo.find(e=>!this.store.done(e))??null}frame(e){let t=!this.slug;for(let e of this.pins.values()){if(!t){e.el.style.display=`none`;continue}let n=this.stage.project(e.pos);e.el.style.display=n.behind?`none`:``,e.el.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`}if(this.extras.idle?.(e,t&&!this.modal&&performance.now()-this.lastInput<1e3),this.ambience(t),this.autoTier&&!this.flags.shot&&!this.stage.hidden&&(this.stage.fps<40?this.slow+=e:this.slow=Math.max(0,this.slow-e*2),this.slow>4)){this.slow=0;let e=this.stage.tier;e!==`low`&&this.stage.setTier(e===`high`?`medium`:`low`)}}ambience(e){let t=this.stage.camera;t.getWorldDirection(ns);let n=t.position,r=ns.y<-.05?-n.y/ns.y:1e3,i=n.x+ns.x*r,a=n.z+ns.z*r,o=ts(380,130,r),s=e&&!this.flags.classMode?1:0,c=ts(40,9,Zi(i,a,Hi).d);if(this.sound.ambient({level:s,dusk:ts(.72,1,this.stage.moodNow),near:o,river:c}),!e)return;let l=1/0;for(let[e,t]of es)l=Math.min(l,Math.hypot(i-e,a-t));this.sound.hum(50,.06*s*o*ts(30,6,l))}get idleFor(){return(performance.now()-this.lastInput)/1e3}key(e){let t=e.target,n=t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`);if(e.key===`Escape`){if(this.extras.escape?.())return;this.modal?this.closeModal():this.hud.drawer.hidden?this.hud.revealCard.hidden?!n&&this.session?.lab.key?.(e)?e.preventDefault():this.hud.hidden&&this.hud.setHidden(!1):this.hud.revealCard.hidden=!0:this.hud.drawer.hidden=!0;return}if(e.ctrlKey||e.metaKey||e.altKey||this.modal)return;let r=e.key===`ArrowRight`||e.key===`PageDown`?1:e.key===`ArrowLeft`||e.key===`PageUp`?-1:0;if(this.flags.classMode&&this.slug&&r&&!n){e.preventDefault(),this.hud.step(r);return}if(this.session?.lab.key?.(e)){e.preventDefault();return}if(n&&(e.key===`ArrowLeft`||e.key===`ArrowRight`||e.key===` `))return;let i=e.key.toLowerCase();i===`h`?this.hud.setHidden(!this.hud.hidden):i===`n`&&this.slug?this.hud.toggleNumbers():i===`p`?this.extras.photo?.():i===`m`&&this.toggleSound()}toggleSound(){let e=!this.sound.on;this.sound.enable(e),this.hud.setSound(e),this.hud.toast(e?$.soundOn:$.soundOff,1600),e&&this.sound.ok()}openModal(e,t){this.closeModal();let n=J(`button`,{class:`x`,type:`button`,"aria-label":$.close,"data-testid":`modal-close`,onclick:()=>this.closeModal()},ut(`close`,16)),r=J(`div`,{class:`card modal`,role:`dialog`,"aria-modal":`true`,"data-testid":t},n,e),i=J(`div`,{class:`modal-back`,onclick:e=>{e.target===i&&this.closeModal()}},r);return this.host.append(i),this.modal=i,n.focus(),r}closeModal(){this.modal?.remove(),this.modal=null}openFeedback(){vo(()=>import(`./feedback-CT-YoXxD.js`).then(e=>e.openFeedback(this)),__vite__mapDeps([23,3]),import.meta.url)}openSettings(){let e=new Oo(`quality`,``,[[`auto`,$.qualityAuto],[`low`,$.qualityLow],[`medium`,$.qualityMed],[`high`,$.qualityHigh]],this.flags.quality??this.store.data.quality,e=>{this.store.data.quality=e,this.store.save(),this.autoTier=e===`auto`,this.stage.setTier(e===`auto`?is(this.stage.renderer):e)}),t=new Oo(`calm`,``,[[`off`,$.off],[`on`,$.on]],this.stage.reducedMotion?`on`:`off`,e=>{this.store.data.calm=e===`on`,this.store.save(),this.stage.reducedMotion=e===`on`,document.documentElement.classList.toggle(`calm`,e===`on`)}),n=new Oo(`class`,``,[[`off`,$.off],[`on`,$.on]],this.flags.classMode?`on`:`off`,e=>{let t=new URL(window.location.href);e===`on`?t.searchParams.set(`class`,`1`):t.searchParams.delete(`class`),window.location.assign(t.href)}),r=J(`div`,{},J(`h3`,{},$.settings),J(`div`,{class:`row`},J(`span`,{},$.quality),e.el),J(`div`,{class:`row`},J(`span`,{},$.motion),t.el),J(`div`,{class:`row`},J(`span`,{},$.classMode),n.el),J(`div`,{class:`row`},J(`span`,{},$.reportLead),J(`button`,{class:`btn plain small`,type:`button`,"data-testid":`feedback-open`,onclick:()=>this.openFeedback()},$.report)),J(`div`,{class:`row`},J(`span`,{},$.resetProgress),J(`button`,{class:`btn plain small`,type:`button`,"data-testid":`reset-progress`,onclick:()=>{window.confirm($.resetConfirm)&&(this.store.reset(),this.world.setAlive([]),this.closeModal(),this.go(null))}},$.reset)),J(`h4`,{},$.keys),J(`p`,{},$.keysHelp),J(`h4`,{},fo.title),...fo.body.map(e=>J(`p`,{},e)),J(`h4`,{},fo.made),J(`ul`,{},...fo.madeLines.map(e=>J(`li`,{},e))),J(`p`,{},J(`a`,{href:new URL(`licenses/LICENSES.txt`,this.root).href,target:`_blank`,rel:`noopener`,"data-testid":`licenses`},fo.licenses)),J(`p`,{class:`notice`,"data-testid":`privacy`},this.stats.available?fo.privacyStats:fo.privacy));this.openModal(r,`settings-modal`)}viewOf(e){return co[e].view}};async function os(){let e=document.getElementById(`app`),t=document.getElementById(`boot`),n=new URLSearchParams(window.location.search),r=n.get(`q`),i=!1;try{i=window.matchMedia(`(pointer: coarse)`).matches}catch{}let a=n.has(`phone`)||!n.has(`desktop`)&&!Io()&&i&&Math.min(window.innerWidth,window.innerHeight)<600,o={classMode:n.has(`class`),shot:n.has(`shot`),phone:a,quality:r===`low`||r===`medium`||r===`high`?r:null};try{await Promise.race([Promise.all([document.fonts.load(`400 16px "Lab Sans"`,$.name),document.fonts.load(`600 16px "Lab Sans"`,$.name),document.fonts.load(`600 16px "Lab Serif"`,$.name),document.fonts.load(`400 16px "Lab Mono"`,`0123`),document.fonts.load(`600 16px "Lab Mono"`,`0123`)]),new Promise(e=>setTimeout(e,4e3))])}catch{}let s;try{s=new as(e,o)}catch(e){console.error(e),t&&(t.firstElementChild.textContent=$.unsupported);return}window.__lab=s,s.stage.start();let{installExtras:c}=await vo(async()=>{let{installExtras:e}=await import(`./extras-81Qw8KTF.js`);return{installExtras:e}},__vite__mapDeps([24,2,3]),import.meta.url);c(s),await s.route(!0),e.dataset.ready=`1`,t&&(t.style.opacity=`0`,window.setTimeout(()=>t.remove(),700))}os();export{Wi as C,Ui as E,Oa as S,Z as T,$ as _,Bo as a,$a as b,No as c,To as d,ko as f,lo as g,Do as h,qo as i,jo as l,Ao as m,Ho as n,Lo as o,Eo as p,Go as r,Mo as s,rs as t,Oo as u,so as v,Hi as w,Ya as x,Va as y};