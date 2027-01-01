import{$ as e,A as t,At as n,B as r,C as i,Ct as a,D as o,E as s,En as c,F as l,Fn as u,It as d,Jn as f,Jr as p,L as m,Ln as h,M as g,Mn as _,Nn as v,Ot as y,P as b,Qn as x,R as S,Rn as C,S as w,Sn as T,Sr as E,St as D,T as O,Tn as k,Tt as A,Ut as ee,V as te,Wn as ne,Wt as j,Xn as re,Yn as ie,Yr as M,_ as N,_r as P,_t as ae,ar as F,at as I,b as L,bn as oe,br as se,cr as ce,ct as le,d as ue,dr as de,er as R,fr as fe,g as z,gr as pe,h as me,hr as he,ht as ge,ir as _e,it as ve,j as ye,jt as B,k as V,kt as be,l as xe,lr as Se,mr as H,mt as Ce,nr as we,o as Te,or as Ee,ot as De,p as Oe,pr as ke,pt as U,qn as Ae,rr as je,s as Me,st as Ne,tr as Pe,u as Fe,ur as Ie,v as W,vr as Le,vt as Re,w as ze,wn as Be,wt as Ve,xn as He,xr as Ue,xt as G,y as We,yr as K,zn as Ge,zt as Ke}from"./ball-spin-BqB1zsBS.js";function qe(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Je(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Ye={basic:{uniforms:K([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:K([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:K([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:K([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:K([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new z(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:K([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:K([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:K([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:K([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:K([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:K([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:K([J.common,J.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:K([J.lights,J.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Ye.physical={uniforms:K([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var Xe={r:0,b:0,g:0},Ze=new Ce,Qe=new U;Qe.set(-1,0,0,0,1,0,0,0,1);function $e(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(l===void 0&&(l=new ge(new xe(1,1,1),new u({name:`BackgroundCubeMaterial`,uniforms:de(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ze.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qe),l.material.toneMapped=N.getTransfer(i.colorSpace)!==v,(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ge(new B(2,2),new u({name:`BackgroundMaterial`,uniforms:de(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=N.getTransfer(i.colorSpace)!==v,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(Xe,P(e)),n.buffers.color.setClear(Xe.r,Xe.g,Xe.b,r,a)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:h,addToRenderList:g,dispose:y}}function et(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Ue(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Ue(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Ue(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rt(e){let t=this,r=null,i=0,a=!1,o=!1,s=new n,c=new U,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||i!==0||a;return a=t,i=e.length,n},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(e,t){r=d(e,t,0)},this.setState=function(t,n,s){let c=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!a||c===null||c.length===0||o&&!p)o?d(null):u();else{let e=o?0:i,t=e*4,a=m.clippingState||null;l.value=a,a=d(c,n,t,s);for(let e=0;e!==t;++e)a[e]=r[e];m.clippingState=a,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,o=null;if(a!==0){if(o=l.value,i!==!0||o===null){let t=r+a*4,i=n.matrixWorldInverse;c.getNormalMatrix(i),(o===null||o.length<t)&&(o=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)s.copy(e[t]).applyMatrix4(i,c),s.normal.toArray(o,n),o[n+3]=s.constant}l.value=o,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,o}}var it=class extends Se{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new L(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xe(5,5,5),i=new u({name:`CubemapFromEquirect`,uniforms:de(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ge(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ve),new W(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},at=256,ot=3,st=20,ct=256,lt=16,ut=3,dt=new F,ft=new z,pt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new W(1,10,null),this._boxMesh=new ge(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ft));let h=new W(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(at,he(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?at:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mt(e,!1,!1),n=Math.log2(e)-ot;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gt(),this._integrationMaterial=_t());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ut)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ct*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function mt(e,t,n){return new it(e,{minFilter:I,generateMipmaps:t,type:te,colorSpace:Ne,depthBuffer:n})}function ht(e,t,n){return new u({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gt(){return ht(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ct}u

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
	`)}function _t(){return ht(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lt}},`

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
	`)}function vt(){return ht(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${st}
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
	`)}function yt(){return ht(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bt(){return ht(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new it(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new pt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new pt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function St(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&E(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ct(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?f:Ae)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function p(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function m(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:p,dispose:m}}function wt(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Et(e,t,n){let r=new WeakMap,a=new Ee;function o(o,s,c){let u=o.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=d===void 0?0:d.length,p=r.get(s);if(p===void 0||p.count!==f){p!==void 0&&p.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],d=s.morphAttributes.color||[],m=0;e===!0&&(m=1),n===!0&&(m=2),o===!0&&(m=3);let h=s.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*f),v=new i(_,h,g,f);v.type=l,v.needsUpdate=!0;let y=m*4;for(let t=0;t<f;t++){let r=c[t],i=u[t],s=d[t],l=h*g*4*t;for(let t=0;t<r.count;t++){let c=t*y;e===!0&&(a.fromBufferAttribute(r,t),_[l+c+0]=a.x,_[l+c+1]=a.y,_[l+c+2]=a.z,_[l+c+3]=0),n===!0&&(a.fromBufferAttribute(i,t),_[l+c+4]=a.x,_[l+c+5]=a.y,_[l+c+6]=a.z,_[l+c+7]=0),o===!0&&(a.fromBufferAttribute(s,t),_[l+c+8]=a.x,_[l+c+9]=a.y,_[l+c+10]=a.z,_[l+c+11]=s.itemSize===4?a.w:1)}}p={count:f,texture:v,size:new _e(h,g)},r.set(s,p);function b(){v.dispose(),r.delete(s),s.removeEventListener(`dispose`,b)}s.addEventListener(`dispose`,b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,n);else{let t=0;for(let e=0;e<u.length;e++)t+=u[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,u)}c.getUniforms().setValue(e,`morphTargetsTexture`,p.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,p.size)}return{update:o}}function Dt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ot={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function kt(e,t,n,r,i,a){let c=new Se(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new ue;f.setAttribute(`position`,new b([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new b([0,2,0,0,2,0],2));let p=new T({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ge(f,p),h=new y(-1,1,1,-1,0,1),g=null,_=null,v=!1,S,C=null,w=[],E=!1;this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<w.length;n++){let r=w[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){w=e,E=w.length>0&&w[0].isRenderPass===!0;let t=c.width,n=c.height;w.length>0&&l===null&&(l=new Se(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}),u=new Se(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&w.some(e=>e.needsDepthTexture===!0);r!==(c.depthTexture!==null)&&(r===!0&&d===null&&(d=new o(t,n),a===!0&&(d.format=s,d.type=x)),c.dispose(),c.depthTexture=r?d:null,c.resolveDepthBuffer=r,c.storeMultisampledDepthBuffer=r);for(let e=0;e<w.length;e++){let i=w[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&w.length===0)return!1;if(C=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return E===!1&&e.setRenderTarget(c),S=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return E},this.end=function(e,t){e.toneMapping=S,v=!0;let n=c,r=l;for(let i=0;i<w.length;i++){let a=w[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===l?u:l))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},N.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Ot[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(C),e.render(m,h),C=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}var At=new ne,jt=new o(1,1),Mt=new We(1),Nt=new i,Pt=new w,Ft=new L,It=[],Lt=[],Rt=new Float32Array(16),zt=new Float32Array(9),Bt=new Float32Array(4);function Vt(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=It[i];if(a===void 0&&(a=new Float32Array(i),It[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ht(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ut(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wt(e,t){let n=Lt[t];n===void 0&&(n=new Int32Array(t),Lt[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gt(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ht(n,t))return;e.uniform2fv(this.addr,t),Ut(n,t)}}function qt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ht(n,t))return;e.uniform3fv(this.addr,t),Ut(n,t)}}function Jt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ht(n,t))return;e.uniform4fv(this.addr,t),Ut(n,t)}}function Yt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ht(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ut(n,t)}else{if(Ht(n,r))return;Bt.set(r),e.uniformMatrix2fv(this.addr,!1,Bt),Ut(n,r)}}function Xt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ht(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ut(n,t)}else{if(Ht(n,r))return;zt.set(r),e.uniformMatrix3fv(this.addr,!1,zt),Ut(n,r)}}function Zt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ht(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ut(n,t)}else{if(Ht(n,r))return;Rt.set(r),e.uniformMatrix4fv(this.addr,!1,Rt),Ut(n,r)}}function Qt(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $t(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ht(n,t))return;e.uniform2iv(this.addr,t),Ut(n,t)}}function en(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ht(n,t))return;e.uniform3iv(this.addr,t),Ut(n,t)}}function tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ht(n,t))return;e.uniform4iv(this.addr,t),Ut(n,t)}}function nn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ht(n,t))return;e.uniform2uiv(this.addr,t),Ut(n,t)}}function an(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ht(n,t))return;e.uniform3uiv(this.addr,t),Ut(n,t)}}function on(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ht(n,t))return;e.uniform4uiv(this.addr,t),Ut(n,t)}}function sn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?sn(jt):At,n.setTexture2D(t||a,i)}function ln(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pt,i)}function un(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?sn(Mt):Ft,n.setTextureCube(t||a,i)}function dn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nt,i)}function fn(e){switch(e){case 5126:return Gt;case 35664:return Kt;case 35665:return qt;case 35666:return Jt;case 35674:return Yt;case 35675:return Xt;case 35676:return Zt;case 5124:case 35670:return Qt;case 35667:case 35671:return $t;case 35668:case 35672:return en;case 35669:case 35673:return tn;case 5125:return nn;case 36294:return rn;case 36295:return an;case 36296:return on;case 35678:case 36198:case 36298:case 36306:case 35682:return cn;case 35679:case 36299:case 36307:return ln;case 35680:case 36300:case 36308:case 36293:return un;case 36289:case 36303:case 36311:case 36292:return dn}}function pn(e,t){e.uniform1fv(this.addr,t)}function mn(e,t){let n=Vt(t,this.size,2);e.uniform2fv(this.addr,n)}function hn(e,t){let n=Vt(t,this.size,3);e.uniform3fv(this.addr,n)}function gn(e,t){let n=Vt(t,this.size,4);e.uniform4fv(this.addr,n)}function _n(e,t){let n=Vt(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vn(e,t){let n=Vt(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yn(e,t){let n=Vt(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bn(e,t){e.uniform1iv(this.addr,t)}function xn(e,t){e.uniform2iv(this.addr,t)}function Sn(e,t){e.uniform3iv(this.addr,t)}function Cn(e,t){e.uniform4iv(this.addr,t)}function wn(e,t){e.uniform1uiv(this.addr,t)}function Tn(e,t){e.uniform2uiv(this.addr,t)}function En(e,t){e.uniform3uiv(this.addr,t)}function Dn(e,t){e.uniform4uiv(this.addr,t)}function On(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?sn(jt):At;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function kn(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pt,a[e])}function An(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?sn(Mt):Ft;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function jn(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nt,a[e])}function Mn(e){switch(e){case 5126:return pn;case 35664:return mn;case 35665:return hn;case 35666:return gn;case 35674:return _n;case 35675:return vn;case 35676:return yn;case 5124:case 35670:return bn;case 35667:case 35671:return xn;case 35668:case 35672:return Sn;case 35669:case 35673:return Cn;case 5125:return wn;case 36294:return Tn;case 36295:return En;case 36296:return Dn;case 35678:case 36198:case 36298:case 36306:case 35682:return On;case 35679:case 36299:case 36307:return kn;case 35680:case 36300:case 36308:case 36293:return An;case 36289:case 36303:case 36311:case 36292:return jn}}var Nn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fn(t.type)}},Pn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mn(t.type)}},Fn=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},In=/(\w+)(\])?(\[|\.)?/g;function Ln(e,t){e.seq.push(t),e.map[t.id]=t}function Rn(e,t,n){let r=e.name,i=r.length;for(In.lastIndex=0;;){let a=In.exec(r),o=In.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ln(n,l===void 0?new Nn(s,e,t):new Pn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Fn(s),Ln(n,e)),n=e}}}var zn=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Rn(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Bn(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Vn=37297,Hn=0;function Un(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Wn=new U;function Gn(e){N._getMatrix(Wn,N.workingColorSpace,e);let t=`mat3( ${Wn.elements.map(e=>e.toFixed(4))} )`;switch(N.getTransfer(e)){case le:return[t,`LinearTransferOETF`];case v:return[t,`sRGBTransferOETF`];default:return Ue(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Kn(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Un(e.getShaderSource(t),r)}return i}function qn(e,t){let n=Gn(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Jn={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Yn(e,t){let n=Jn[t];return n===void 0?(Ue(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Xn=new F;function Zn(){return N.getLuminanceCoefficients(Xn),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Xn.x.toFixed(4)}, ${Xn.y.toFixed(4)}, ${Xn.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Qn(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tr).join(`
`)}function $n(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function er(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function tr(e){return e!==``}function nr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ir=/^[ \t]*#include +<([\w\d./]+)>/gm;function ar(e){return e.replace(ir,or)}function or(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ar(n)}var sr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cr(e){return e.replace(sr,lr)}function lr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ur(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var dr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function fr(e){return dr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var pr={302:`ENVMAP_MODE_REFRACTION`};function mr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:pr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var hr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:hr[e.combine]||`ENVMAP_BLENDING_NONE`}function _r(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=fr(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=mr(n),d=gr(n),f=Qn(n),p=$n(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tr).join(`
`),g.length>0&&(g+=`
`)):(h=[ur(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tr).join(`
`),g=[ur(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:Yn(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,qn(`linearToOutputTexel`,n.outputColorSpace),Zn(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tr).join(`
`)),o=ar(o),o=nr(o,n),o=rr(o,n),s=ar(s),s=nr(s,n),s=rr(s,n),o=cr(o),s=cr(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Bn(i,i.VERTEX_SHADER,v),x=Bn(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Kn(i,b,`vertex`),n=Kn(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ue(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new zn(i,m),w=er(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Vn)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hn++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vr=0,yr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new br(e),t.set(e,n)),n}},br=class{constructor(e){this.id=vr++,this.code=e,this.usedTimes=0}};function xr(e){return e===1030||e===37490||e===36285}function Sr(t,n,r,i,a,o){let s=new e,c=new yr,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(e,a,s,u,d,h){let g=u.fog,_=d.geometry,v=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?u.environment:null,y=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap,b=n.get(e.envMap||v,y),x=p[e.type],S=i.precision;e.precision!==null&&(S=i.getMaxPrecision(e.precision),S!==e.precision&&Ue(`WebGLProgram.getParameters:`,e.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ye[x];E=e.vertexShader,D=e.fragmentShader}else{E=e.vertexShader,D=e.fragmentShader;let t=c.getVertexShaderStage(e),n=c.getFragmentShaderStage(e);c.update(e,t,n),O=t.id,k=n.id}let A=t.getRenderTarget(),ee=t.state.buffers.depth.getReversed(),te=d.isInstancedMesh===!0,ne=d.isBatchedMesh===!0,j=!!e.map,re=!!e.matcap,ie=!!b,M=ie&&b.isPMREMTexture===!0,P=!!e.aoMap,ae=!!e.lightMap,F=!!e.bumpMap&&e.wireframe===!1,I=!!e.normalMap,L=!!e.displacementMap,oe=!!e.emissiveMap,se=!!e.metalnessMap,ce=!!e.roughnessMap,le=e.anisotropy>0,ue=e.clearcoat>0,de=e.diffuseRoughness>0,R=e.dispersion>0,fe=e.retroreflectivity>0,z=e.iridescence>0,pe=e.sheen>0,me=e.transmission>0,he=le&&!!e.anisotropyMap,ge=ue&&!!e.clearcoatMap,_e=ue&&!!e.clearcoatNormalMap,ve=ue&&!!e.clearcoatRoughnessMap,ye=de&&!!e.diffuseRoughnessMap,B=z&&!!e.iridescenceMap,V=z&&!!e.iridescenceThicknessMap,be=pe&&!!e.sheenColorMap,xe=pe&&!!e.sheenRoughnessMap,Se=!!e.specularMap,H=!!e.specularColorMap,Ce=!!e.specularIntensityMap,we=me&&!!e.transmissionMap,Te=me&&!!e.thicknessMap,Ee=!!e.gradientMap,De=!!e.alphaMap,Oe=e.alphaTest>0,ke=!!e.alphaHash,U=!!e.extensions,Ae=0;e.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=t.toneMapping);let je=M?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Me={shaderID:x,shaderType:e.type,shaderName:e.name,vertexShader:E,fragmentShader:D,defines:e.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:e.isRawShaderMaterial===!0,glslVersion:e.glslVersion,precision:S,batching:ne,batchingColor:ne&&d._colorsTexture!==null,instancing:te,instancingColor:te&&d.instanceColor!==null,instancingMorph:te&&d.morphTexture!==null,outputColorSpace:A===null?t.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:N.workingColorSpace,alphaToCoverage:!!e.alphaToCoverage,map:j,matcap:re,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:M,envMapMaxLod:M?je.length-1:null,envMapSize:M?je[0].width:null,aoMap:P,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&e.normalMapType===1,normalMapTangentSpace:I&&e.normalMapType===0,packedNormalMap:I&&e.normalMapType===0&&xr(e.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:he,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:de,diffuseRoughnessMap:ye,dispersion:R,retroreflection:fe,iridescence:z,iridescenceMap:B,iridescenceThicknessMap:V,sheen:pe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:H,specularIntensityMap:Ce,transmission:me,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:e.transparent===!1&&e.blending===1&&e.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:e.combine,mapUv:j&&m(e.map.channel),aoMapUv:P&&m(e.aoMap.channel),lightMapUv:ae&&m(e.lightMap.channel),bumpMapUv:F&&m(e.bumpMap.channel),normalMapUv:I&&m(e.normalMap.channel),displacementMapUv:L&&m(e.displacementMap.channel),emissiveMapUv:oe&&m(e.emissiveMap.channel),metalnessMapUv:se&&m(e.metalnessMap.channel),roughnessMapUv:ce&&m(e.roughnessMap.channel),anisotropyMapUv:he&&m(e.anisotropyMap.channel),clearcoatMapUv:ge&&m(e.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(e.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(e.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(e.diffuseRoughnessMap.channel),iridescenceMapUv:B&&m(e.iridescenceMap.channel),iridescenceThicknessMapUv:V&&m(e.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(e.sheenColorMap.channel),sheenRoughnessMapUv:xe&&m(e.sheenRoughnessMap.channel),specularMapUv:Se&&m(e.specularMap.channel),specularColorMapUv:H&&m(e.specularColorMap.channel),specularIntensityMapUv:Ce&&m(e.specularIntensityMap.channel),transmissionMapUv:we&&m(e.transmissionMap.channel),thicknessMapUv:Te&&m(e.thicknessMap.channel),alphaMapUv:De&&m(e.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(I||le),vertexNormals:!!_.attributes.normal,vertexColors:e.vertexColors,vertexAlphas:e.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!_.attributes.uv&&(j||De),fog:!!g,useFog:e.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:e.wireframe===!1&&(e.flatShading===!0||_.attributes.normal===void 0&&I===!1&&(e.isMeshLambertMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isMeshPhysicalMaterial)),sizeAttenuation:e.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:e.dithering,shadowMapEnabled:t.shadowMap.enabled&&s.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ae,decodeVideoTexture:j&&e.map.isVideoTexture===!0&&N.getTransfer(e.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&e.emissiveMap.isVideoTexture===!0&&N.getTransfer(e.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:e.premultipliedAlpha,doubleSided:e.side===2,flipSided:e.side===1,useDepthPacking:e.depthPacking>=0,depthPacking:e.depthPacking||0,index0AttributeName:e.index0AttributeName,extensionClipCullDistance:U&&e.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(U&&e.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:e.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function g(e){let n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),e.defines!==void 0)for(let t in e.defines)n.push(t),n.push(e.defines[t]);return e.isRawShaderMaterial===!1&&(_(n,e),v(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=Ye[t];n=ie.clone(e.uniforms)}else n=e.uniforms;return n}function b(e,n){let r=d.get(n);return r===void 0?(r=new _r(t,n,e,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Cr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function wr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Er(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||wr),r.length>1&&r.sort(t||Tr),i.length>1&&i.sort(t||Tr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Dr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Er,e.set(t,[i])):n>=r.length?(i=new Er,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Or(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new z};break;case`SpotLight`:n={position:new F,direction:new F,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function kr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ar=0;function jr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Mr(e){let t=new Or,n=kr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new Ce,o=new Ce;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(jr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ar++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Nr(e){let t=new Mr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Pr(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Nr(e),t.set(n,[a])):r>=i.length?(a=new Nr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fr=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ir=`uniform sampler2D shadow_pass;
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
}`,Lr=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Rr=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zr=new Ce,Br=new F,Vr=new F;function Hr(e,t,n){let r=new m,i=new _e,s=new _e,c=new Ee,d=new ae,f=new Re,p={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new u({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Fr,fragmentShader:Ir}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new ue;y.setAttribute(`position`,new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ge(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,u){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Ue(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let g=S!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let d=0,f=t.length;d<f;d++){let f=t[d],p=f.shadow;if(p===void 0){Ue(`WebGLShadowMap:`,f,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let _=p.getFrameExtents();i.multiply(_),s.copy(p.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/_.x),i.x=s.x*_.x,p.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/_.y),i.y=s.y*_.y,p.mapSize.y=s.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(f.isPointLight){Ue(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Se(i.x,i.y,{format:oe,type:te,minFilter:ve,magFilter:ve,generateMipmaps:!1}),p.map.texture.name=f.name+`.shadowMap`,p.map.depthTexture=new o(i.x,i.y,l),p.map.depthTexture.name=f.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else f.isPointLight?(p.map=new it(i.x),p.map.depthTexture=new We(i.x,R)):(p.map=new Se(i.x,i.y),p.map.depthTexture=new o(i.x,i.y,R)),p.map.depthTexture.name=f.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=ve,p.map.depthTexture.magFilter=ve):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();f.isPointLight!==!0&&p.updateMatrices(f,u);let b=p.camera.layers.mask&0xfffffffe?p.camera.layers:u.layers;for(let t=0;t<y;t++){let i=p.getCamera(t);if(f.isPointLight){let e=p.camera,n=p.matrix,r=f.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Br.setFromMatrixPosition(f.matrixWorld),e.position.copy(Br),Vr.copy(e.position),Vr.add(Lr[t]),e.up.copy(Rr[t]),e.lookAt(Vr),e.updateMatrixWorld(),n.makeTranslation(-Br.x,-Br.y,-Br.z),zr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(zr,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,u,i,f,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,u),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(d,f,p)};function C(n,r){let a=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Se(i.x,i.y,{format:oe,type:te}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:d,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ur(e,t){function n(){let t=!1,n=new Ee,r=null,i=new Ee(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=c[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new z(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,re=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),j=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),j=re>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),F=new Ee().fromArray(P),I=new Ee().fromArray(ae);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),se(e.CULL_FACE),pe(0);function se(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function ce(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function le(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return g!==t&&(e.useProgram(t),g=t,!0)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(ce(e.BLEND),_=!1);else if(_===!1&&(se(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(R[n],R[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function me(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ge(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function _e(t){t!==A&&(j&&e.lineWidth(t),A=t)}function ve(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(ee!==n||te!==r)&&(ee=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ye(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function B(t){t===void 0&&(t=e.TEXTURE0+ne-1),M!==t&&(e.activeTexture(t),M=t)}function V(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ne-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function be(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function U(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(t){return f[t]===void 0?e.getParameter(t):f[t]}function Me(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Ne(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function Pe(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function Fe(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function W(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},M=null,N={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new z(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,te=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:B,bindTexture:V,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:U,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:De,scissor:Ne,viewport:Pe,reset:W}}function Wr(e,t,n,r,i,o,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new _e,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):ke(`canvas`)}function b(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ue(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ue(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Ue(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Ue(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?le:N.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Ue(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function te(e){j(e.target)}function ne(e){re(e.target)}function j(e){e.removeEventListener(`dispose`,te),ee(e),ie(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function re(e){e.removeEventListener(`dispose`,ne),ee(e),P(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],c.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function L(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Ue(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Ue(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[k]:e.REPEAT,[me]:e.CLAMP_TO_EDGE,[D]:e.MIRRORED_REPEAT},ce={[a]:e.NEAREST,[A]:e.NEAREST_MIPMAP_NEAREST,[Ve]:e.NEAREST_MIPMAP_LINEAR,[ve]:e.LINEAR,[De]:e.LINEAR_MIPMAP_NEAREST,[I]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Ue(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function R(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),O(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=F(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,a,c){let l=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(l=e.TEXTURE_3D);let u=R(t,a),d=a.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=N.getPrimaries(N.workingColorSpace),r=a.colorSpace===``?null:N.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let t=b(a.image,!1,i.maxTextureSize);t=Te(a,t);let r=o.convert(a.format,a.colorSpace),m=o.convert(a.type),h=w(a.internalFormat,r,m,a.normalized,a.colorSpace,a.isVideoTexture);de(l,a);let g,_=a.mipmaps,v=a.isVideoTexture!==!0,y=f.__version===void 0||u===!0,C=d.dataReady,D=E(a,t);if(a.isDepthTexture)h=T(a.format===s,a.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(a.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);a.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height),C&&z(a,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,t.depth);for(let i=0,o=_.length;i<o;i++)if(g=_[i],a.format!==1023){if(r!==null){if(v){if(C){if(a.layerUpdates.size>0){let t=pe(g.width,g.height,a.format,a.type);for(let o of a.layerUpdates){let a=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,g.width,g.height,1,r,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else Ue(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],a.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?Ue(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(a.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,t.width,t.height,t.depth),C){if(a.layerUpdates.size>0){let i=pe(t.width,t.height,a.format,a.type);for(let o of a.layerUpdates){let a=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,m,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(a.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,D,h,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(a.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<D;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(a.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(a),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ee(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);a.generateMipmaps=!1}else if(v){if(y){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);x(a)&&a.mipmapsAutoUpdate===!0&&S(l),f.__version=d.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function ge(t,a,c){if(a.image.length!==6)return;let l=R(t,a),u=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=N.getPrimaries(N.workingColorSpace),r=a.colorSpace===``?null:N.getPrimaries(a.colorSpace),f=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=b(a.image[e],!0,i.maxCubemapSize):h[e]=m?a.image[e].image:a.image[e],h[e]=Te(a,h[e]);let g=h[0],_=o.convert(a.format,a.colorSpace),v=o.convert(a.type),y=w(a.internalFormat,_,v,a.normalized,a.colorSpace),C=a.isVideoTexture!==!0,D=d.__version===void 0||l===!0,O=u.dataReady,k=E(a,g);de(e.TEXTURE_CUBE_MAP,a);let A;if(a.isDepthTexture){if(y=T(a.format===s,a.type),D){if(C)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){C&&D&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];a.format===1023?C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?Ue(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=a.mipmaps,C&&D){A.length>0&&k++;let t=Ee(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}x(a)&&a.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function ye(t,i,a,s,c,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=w(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,Se(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function B(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),c=o.convert(a.type),u=w(a.internalFormat,s,c,a.normalized,a.colorSpace);Ce(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function V(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):L(i.depthTexture,0);let u=s.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)V(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?V(i.__webglFramebuffer[0],t,0):V(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),B(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),B(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(N.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ue(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&Ue(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=L,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),s=r.get(i);t.addEventListener(`dispose`,ne),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&Ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=w(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),B(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),de(c,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),x(o)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):j(t))}g.clear(),p.clear()}}function Gr(e,t){function n(n,r=``){let i,a=N.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Kr=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qr=`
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

}`,Jr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new g(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new u({vertexShader:Kr,fragmentShader:qr,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new B(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yr=class extends ye{constructor(e,t){super();let n=this,r=null,i=1,a=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,m=null,h=null,_=typeof XRWebGLBinding<`u`,v=new Jr,y={},b=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new _e,D=null,k=null,A=new be;A.viewport=new Ee;let te=new be;te.viewport=new Ee;let ne=[A,te],j=new Te,ie=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new Ie,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new Ie,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new Ie,w[e]=t),t.getHandSpace()};function N(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}ie=null,M=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(S),m=null,p=null,f=null,r=null,C=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ue(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&Ue(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,c=null;b.depth&&(c=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?s:O,a=b.stencil?x:R);let l={colorFormat:t.RGBA8,depthFormat:c,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(l),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new Se(p.textureWidth,p.textureHeight,{format:ee,type:re,depthTexture:new o(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Se(m.framebufferWidth,m.framebufferHeight,{format:ee,type:re,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(c),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(ie!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ie=j.near,M=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;F(j,i);for(let e=0;e<a.length;e++)F(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),I(e,j,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ke*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(j)},this.getCameraTexture=function(e){return y[e]};let L=null;function oe(t,i){if(d=i.getViewerPose(u||a),h=i,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(C,m.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=ne[n];o===void 0&&(o=new be,o.layers.enable(n),o.viewport=new Ee,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&_){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new g,y[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let se=new qe;se.setAnimationLoop(oe),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},Xr=new Ce,Zr=new U;Zr.set(-1,0,0,0,1,0,0,0,1);function Qr(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,P(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Xr.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Zr),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function $r(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Ue(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Ue(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ei=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function ni(){return ti===null&&(ti=new ze(ei,16,16,oe,te),ti.name=`DFG_LUT`,ti.minFilter=ve,ti.magFilter=ve,ti.wrapS=me,ti.wrapT=me,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var ri=class{constructor(e={}){let{canvas:t=fe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=re}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let h=f,g=new Set([j,He,Be]),v=new Set([re,R,je,x,Pe,we]),y=new Uint32Array(4),b=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,ee=null,ne=null,ie=null,M=null;this._outputColorSpace=_;let P=0,ae=0,L=null,oe=-1,le=null,ue=new Ee,de=new Ee,pe=null,me=new z(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,B=null,V=new Ee(0,0,ge,_e),be=new Ee(0,0,ge,_e),xe=!1,Te=new m,De=new S,Oe=!1,ke=!1,U=new Ce,Ae=new F,Me=new Ee,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return L===null?ve:1}let W=n;function Re(e,n){return t.getContext(e,n)}let ze,Ve,G,We,K,Ge,Ke,q,J,Ye,Xe,Ze,Qe,it,at,ot,st,ct,lt,ut,dt,ft,pt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,gt,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),W===null){let t=`webgl2`;if(W=Re(t,e),W===null)throw Re(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mt()}catch(e){throw t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),H(`WebGLRenderer: `+e.message),e}function mt(){ze=new St(W),ze.init(),dt=new Gr(W,ze),Ve=new nt(W,ze,e,dt),G=new Ur(W,ze),Ve.reversedDepthBuffer&&d&&G.buffers.depth.setReversed(!0),ne=W.createFramebuffer(),ie=W.createFramebuffer(),M=W.createFramebuffer(),We=new Tt(W),K=new Cr,Ge=new Wr(W,ze,G,K,Ve,dt,We),Ke=new xt(k),q=new Je(W),ft=new et(W,q),J=new Ct(W,q,We,ft),Ye=new Dt(W,J,q,ft,We),ct=new Et(W,Ve,Ge),at=new rt(K),Xe=new Sr(k,Ke,ze,Ve,ft,at),Ze=new Qr(k,K),Qe=new Dr,it=new Pr(ze),st=new $e(k,Ke,G,Ye,p,s),ot=new Hr(k,Ye,Ve),pt=new $r(W,We,Ve,G),lt=new tt(W,ze,We),ut=new wt(W,ze,We),We.programs=Xe.programs,k.capabilities=Ve,k.extensions=ze,k.properties=K,k.renderLists=Qe,k.shadowMap=ot,k.state=G,k.info=We}h!==1009&&(O=new kt(h,t.width,t.height,o,r,i));let ht=new Yr(k,W);this.xr=ht,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ht.isPresenting?Ue(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ue(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(V)},this.setViewport=function(e,t,n,r){e.isVector4?V.set(e.x,e.y,e.z,e.w):V.set(e,t,n,r),G.viewport(ue.copy(V).multiplyScalar(Ie()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),G.scissor(de.copy(be).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){G.setScissorTest(xe=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){B=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=g.has(t)}if(e){let e=L.texture.type,t=v.has(e),n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,W.clearBufferuiv(W.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,W.clearBufferiv(W.COLOR,0,b))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ee=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),st.dispose(),Qe.dispose(),it.dispose(),Ge.dispose(),K.dispose(),Ke.dispose(),Ye.dispose(),J.dispose(),ft.dispose(),pt.dispose(),Xe.dispose(),ht.dispose(),ht.removeEventListener(`sessionstart`,Nt),ht.removeEventListener(`sessionend`,Pt),Ft.stop()};function gt(e){e.preventDefault(),Le(`WebGLRenderer: Context Lost.`),A=!0}function _t(){Le(`WebGLRenderer: Context Restored.`),A=!1;let e=We.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),We.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function vt(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),bt(t)}function bt(e){Ot(e),K.remove(e)}function Ot(e){let t=K.get(e).programs;t!==void 0&&(t.forEach(function(e){Xe.releaseProgram(e)}),e.isShaderMaterial&&Xe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Kt(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=J.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=q.get(c),g=ut,g.setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(W.LINES)):g.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(W.LINES):i.isLineLoop?g.setMode(W.LINE_LOOP):g.setMode(W.LINE_STRIP)}else i.isPoints?g.setMode(W.POINTS):i.isSprite&&g.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(ze.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?q.get(c).bytesPerElement:1,o=K.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function At(e,t,n,r){ee!==null&&e.isNodeMaterial&&ee.setObject(r,e),Oe===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ht(e,t,r),e.side=0,e.needsUpdate=!0,Ht(e,t,r),e.side=2):Ht(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ee!==null&&ee.renderStart(e,t,n),T=it.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),ee!==null&&ee.updateLights(T.state.lightsArray),ke=this.localClippingEnabled,Oe=at.init(this.clippingPlanes,ke),Oe===!0&&at.setGlobalState(this.clippingPlanes,t),ee!==null&&ot.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];At(o,n,t,e),r.add(o)}else At(i,n,t,e),r.add(i)}}),T=D.pop(),ee!==null&&ee.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=K.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ze.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let jt=null;function Mt(e){jt&&jt(e)}function Nt(){Ft.stop()}function Pt(){Ft.start()}let Ft=new qe;Ft.setAnimationLoop(Mt),typeof self<`u`&&Ft.setContext(self),this.setAnimationLoop=function(e){jt=e,ht.setAnimationLoop(e),e===null?Ft.stop():Ft.start()},ht.addEventListener(`sessionstart`,Nt),ht.addEventListener(`sessionend`,Pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;ee!==null&&ee.renderStart(e,t);let n=ht.enabled===!0&&ht.isPresenting===!0,r=O!==null&&(L===null||n)&&O.begin(k,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(t),t=ht.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,L),T=it.get(e,D.length),T.init(t),T.state.textureUnits=Ge.getTextureUnits(),D.push(T),U.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Te.setFromProjectionMatrix(U,ce,t.reversedDepth),ke=this.localClippingEnabled,Oe=at.init(this.clippingPlanes,ke),w=Qe.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&It(e,t,-1/0,k.sortObjects)}It(e,t,0,k.sortObjects),w.finish(),ee!==null&&ee.updateLights(T.state.lightsArray),k.sortObjects===!0&&w.sort(ye,B),Fe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Fe&&st.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&at.beginShadows();let i=T.state.shadowsArray;if(ot.render(i,e,t),Oe===!0&&at.endShadows(),(r&&O.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Rt(n,r,e,i[t]);Fe&&st.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Lt(w,e,n,n.viewport)}}else r.length>0&&Rt(n,r,e,t),Fe&&st.render(e),Lt(w,e,t)}L!==null&&ae===0&&(Ge.updateMultisampleRenderTarget(L),Ge.updateRenderTargetMipmap(L)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),ft.resetDefaultState(),oe=-1,le=null,D.pop(),D.length>0?(T=D[D.length-1],Ge.setTextureUnits(T.state.textureUnits),Oe===!0&&at.setGlobalState(k.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,ee!==null&&ee.renderEnd()};function It(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(U);let i=Ye.update(e),a=e.material;a.visible&&w.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ye.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(U)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,Me.z,s,t)}}else a.visible&&w.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)It(i[e],t,n,r)}function Lt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),Oe===!0&&at.setGlobalState(k.clippingPlanes,n),r&&G.viewport(ue.copy(r)),i.length>0&&zt(i,t,n),a.length>0&&zt(a,t,n),o.length>0&&zt(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Rt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=ze.has(`EXT_color_buffer_half_float`)||ze.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new Se(1,1,{generateMipmaps:!0,type:e?te:re,minFilter:I,samples:Math.max(4,Ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:N.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(me),he=k.getClearAlpha(),he<1&&k.setClearColor(0xffffff,.5),k.clear(),Fe&&st.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),Oe===!0&&at.setGlobalState(k.clippingPlanes,r),zt(e,n,r),Ge.updateMultisampleRenderTarget(a),Ge.updateRenderTargetMipmap(a),ze.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ge.updateMultisampleRenderTarget(a),Ge.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(me,he),d!==void 0&&(r.viewport=d),k.toneMapping=u}function zt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Bt(o,t,n,s,l,c)}}function Bt(e,t,n,r,i,a){ee!==null&&i.isNodeMaterial&&ee.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function Vt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ht(e,t,n){t.isScene!==!0&&(t=Ne);let r=K.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Xe.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Xe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Gt(e,s),d}else s.uniforms=Xe.getUniforms(e),ee!==null&&e.isNodeMaterial&&ee.build(e,n,s),e.onBeforeCompile(s,k),d=Xe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),Gt(e,s),r.needsLights=Jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Vt(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ut(e,t,n,r,i){let a=K.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ht(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=zn.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Gt(e,t){let n=K.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Kt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ge.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?k.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:N.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=K.get(r),y=T.state.lights;if(Oe===!0&&(ke===!0||e!==le)){let t=e===le&&r.id===oe;at.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Vt(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ut(r,t,i,s,h):Ht(r,t,i),ee&&r.isNodeMaterial&&ee.onUpdateProgram(r,S,v));let w=!1,E=!1,D=!1,O=S.getUniforms(),A=v.uniforms;if(G.useProgram(S.program)&&(w=!0,E=!0,D=!0),r.id!==oe&&(oe=r.id,E=!0),w||le!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(W,`projectionMatrix`,e.projectionMatrix),O.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(W,Ae.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&O.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(W,`sunShadowMap`,y.state.sunShadowMap,Ge),y.state.directionalShadowMap.length>0&&O.setValue(W,`directionalShadowMap`,y.state.directionalShadowMap,Ge),y.state.spotShadowMap.length>0&&O.setValue(W,`spotShadowMap`,y.state.spotShadowMap,Ge),y.state.pointShadowMap.length>0&&O.setValue(W,`pointShadowMap`,y.state.pointShadowMap,Ge)),i.isSkinnedMesh){O.setOptional(W,i,`bindMatrix`),O.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(W,`boneTexture`,e.boneTexture,Ge))}i.isBatchedMesh&&(O.setOptional(W,i,`batchingTexture`),O.setValue(W,`batchingTexture`,i._matricesTexture,Ge),O.setOptional(W,i,`batchingIdTexture`),O.setValue(W,`batchingIdTexture`,i._indirectTexture,Ge),O.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(W,`batchingColorTexture`,i._colorsTexture,Ge));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&ct.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=ni()),E){if(O.setValue(W,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&qt(A,D),a&&r.fog===!0&&Ze.refreshFogUniforms(A,a),Ze.refreshMaterialUniforms(A,r,ve,_e,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}zn.upload(W,Wt(v),A,Ge)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(zn.upload(W,Wt(v),A,Ge),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(W,`center`,i.center),O.setValue(W,`modelViewMatrix`,i.modelViewMatrix),O.setValue(W,`normalMatrix`,i.normalMatrix),O.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,S),pt.bind(n,S)}}return S}function qt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=K.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),K.get(e.texture).__webglTexture=t,K.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=K.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,P=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=K.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),pe=e.scissorTest,G.viewport(ue),G.scissor(de),G.setScissorTest(pe),oe=-1;return}if(o.__webglFramebuffer===void 0)Ge.setupRenderTarget(e);else if(o.__hasExternalTextures)Ge.rebindTextures(e,K.get(e.texture).__webglTexture,K.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&K.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ge.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=K.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ge.useMultisampledRTT(e)===!1?K.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),pe=e.scissorTest}else ue.copy(V).multiplyScalar(ve).floor(),de.copy(be).multiplyScalar(ve).floor(),pe=xe;if(n!==0&&(r=ne),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(ue),G.scissor(de),G.setScissorTest(pe),i){let r=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=K.get(e.textures[t]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function Yt(e){let t=K.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ve.textureFormatReadable(e.format),t.__typeReadable=Ve.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){G.bindFramebuffer(W.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=Yt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{let e=L===null?null:K.get(L).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(W.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let d=Yt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,dt.convert(l),dt.convert(u),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let p=L===null?null:K.get(L).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,p);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await se(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(f),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ge.setTexture2D(e,0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(Ge.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ge.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(Ge.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=K.get(e),r=K.get(t),h=K.get(n.__renderTarget),g=K.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||K.has(e)){let n=K.get(e),r=K.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,ie),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){K.get(e).__webglFramebuffer===void 0&&Ge.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ge.setTextureCube(e,0):e.isData3DTexture?Ge.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ge.setTexture2DArray(e,0):Ge.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){P=0,ae=0,L=null,G.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ce}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=N._getDrawingBufferColorSpace(e),t.unpackColorSpace=N._getUnpackColorSpace()}};function ii(e,t=!1){let n=new DataView(e);if(n.getUint32(0,!0)!==0x46546c67||n.getUint32(8,!0)!==e.byteLength)throw Error(`Incomplete shoe`);let r=n.getUint32(12,!0),i=r+28,a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,r))),o=a.meshes[0].primitives[0],s=o.attributes;function c(t,n){let r=a.bufferViews[t];return new n(e,i+(r.byteOffset||0),r.byteLength/n.BYTES_PER_ELEMENT)}let l=(e,t=Float32Array)=>c(a.accessors[e].bufferView,t),u=l(s.POSITION),d=l(s.NORMAL),f=l(s.TEXCOORD_0,Uint16Array),p=l(o.indices,Uint16Array),m=u.length/3;if(!Number.isInteger(m)||!m||d.length!==u.length||f.length!==m*2||!p.length||p.length%3||p.some(e=>e>=m))throw Error(`Unsupported shoe`);if(!t&&(m!==727||p.length!==4176))throw Error(`Invalid last`);return{pos:u,normal:d,uv:f,ids:p,webp:c(a.images[0].bufferView,Uint8Array)}}async function ai(e,t){let n=(t?`show-`:`fit-`)+e+`.glb`,r=new AbortController,i=setTimeout(()=>r.abort(),8e3),a;try{let e=await fetch(globalThis.rivalAsset?.(n)||`./venues/`+n,{signal:r.signal});if(!e.ok)throw Error(`Could not load `+n);a=ii(await e.arrayBuffer(),t)}finally{clearTimeout(i)}let o=new Blob([a.webp],{type:`image/webp`}),s=new Image,c=URL.createObjectURL(o);try{return s.src=c,await s.decode(),{...a,id:e,image:s}}finally{URL.revokeObjectURL(c)}}var oi=new Map,si=new Map;function ci(e,t,n=!1){let r=n?si:oi,i=p(t,e);if(!i?.source||i.local)return Promise.resolve(null);let a=r.get(e);return a||=ai(e,n).catch(t=>{throw r.get(e)===a&&r.delete(e),t}),r.delete(e),r.set(e,a),r.size>(n?3:9)&&r.delete(r.keys().next().value),a}var li=[`unc`,`blackcat`,`chicago`,`thunder`,`lightning`],ui=[`blue`,`scan`,`evo`];async function di(e,t,n=!1){let r=t?li:ui,i=new Map;return await Promise.all(e.map(async e=>{if(e.kit?.[5]===`OFFICIAL`||e.name===`Official`)return;let a=e.shoeId||r[(e.id+(e.team||0)*2)%r.length];try{let n=await ci(a,t);n&&i.set(e.id,n)}catch(t){if(n&&e.shoeId)throw t}})),i}var fi=[[-5,4,1,11,6,-2,-3,3,2,-5],[-14,6,0,18,12,0,-4,0,2,-2],[-17,6,1,26,14,0,-3,1,4,-4],[1,0,-3,33,4,-6,-6,4,0,-4],[23,8,-5,30,-27,4,-5,6,1,2],[12,-3,-3,22,-20,-3,-3,4,4,1],[-4,7,1,17,1,-1,-6,-6,-1,-9],[-20,16,1,-7,24,4,-7,-8,-4,-10],[-22,15,0,-2,24,4,-13,-7,-5,-13],[-26,2,-1,9,31,-7,-14,-6,-5,-10],[-27,12,6,3,32,-9,-7,1,0,-9],[-20,-50,2,-14,24,-43,-31,2,-3,2],[-41,-66,-11,-12,35,-59,-23,-6,2,-4]],pi=[[29,37.7],[32.7,39.8],[39.2,44.4],[46.4,50.2],[52,53],[51.1,52.7],[48.6,54.8],[53.1,58.4],[58.2,64.7],[59,68],[58.6,68.6],[62.9,68.8],[67.1,80.6]],mi=[[-17,-9,-1,6,16,-10,6,-1,0,3],[-16,-15,-10,14,12,-11,-2,-2,4,3],[-26,-7,-5,18,21,-5,3,-1,5,2],[-24,-8,-3,17,22,-6,0,0,4,4],[-30,-5,0,15,33,-4,1,0,4,4],[-33,-3,1,22,39,-6,-2,0,-1,5],[-28,-2,-4,28,34,-9,-5,1,1,3],[-32,-2,2,15,30,-8,0,6,6,5],[-38,6,6,11,34,3,3,5,6,0],[-36,7,5,-7,39,12,3,-2,-3,5],[-29,-14,0,-9,30,-5,-7,-3,-5,6],[-15,-27,0,-9,13,-24,-6,-4,-3,1],[3,-24,-1,-10,0,-25,-2,-3,-5,2]],hi=[[38.7,51.9],[42.9,56.2],[53.5,64.1],[61,70],[66.5,74.3],[64,75.8],[61.9,74.6],[61.3,72],[62.2,67.5],[63.8,69.4],[69.9,73.2],[80.1,83.1],[89.2,96.9]];function gi(e,t,n){e.globalAlpha=n,e.fillStyle=e.strokeStyle=t}function _i(e,t,n,r){e.strokeStyle=t,e.globalAlpha=n,e.lineWidth=r,e.stroke()}function vi(e,t,n){let[r,i,,a,,o,s]=t,c=s===`town`,l=c||o===`STAMFORD`,u=l?a:i;for(let t of[-1,1]){e.save(),e.scale(t,1),e.beginPath(),e.moveTo(70,0),e.bezierCurveTo(148,32,164,144,225,167),e.lineTo(225,0),e.closePath(),gi(e,r,.74),e.fill(),gi(e,`#020717`,n?.14:.18),e.fill(),e.save(),e.clip(),e.beginPath();for(let t=0;t<52;t++){let n=53+4*t;e.moveTo(n,0),e.lineTo(n+49,170)}_i(e,i,c?.14:.096,1.7),e.restore(),e.beginPath(),e.moveTo(70,0),e.bezierCurveTo(148,32,164,144,225,167),_i(e,r,1,10),_i(e,u,.94,l?5:3.5),_i(e,r,.71,1.2),e.beginPath(),e.moveTo(57,0),e.bezierCurveTo(143,39,156,152,225,174),e.setLineDash([2.25,3]),_i(e,i,.72,1.5),e.setLineDash([]),e.beginPath(),e.moveTo(224,174),e.quadraticCurveTo(166,250,201,390),e.lineTo(224,470),e.closePath(),gi(e,`#000817`,.15),e.fill(),_i(e,i,.23,1.5),e.clip(),e.beginPath();for(let t=188;t<=226;t+=5)e.moveTo(t,171+t%2*3),e.lineTo(t,464);e.setLineDash([2,4]),_i(e,i,.23,2),e.restore()}e.beginPath(),e.moveTo(-225,451),e.lineTo(225,451),_i(e,`#060b16`,.3,2),e.setLineDash([3,2]),e.beginPath(),e.moveTo(-225,448),e.lineTo(225,448),_i(e,i,.46,1.25),e.setLineDash([])}function yi(e,t,n){let[r,i,,a,,o]=t,s=o===`NORTHBANK`,c=e.createLinearGradient(0,0,0,459);c.addColorStop(0,i),c.addColorStop(.43,r),c.addColorStop(1,i),e.beginPath();for(let t=-6;t<=6;t++){let n=t*40;if(s){let n=233+t*43;e.moveTo(-226,n-98),e.lineTo(-68,n),e.lineTo(68,n),e.lineTo(226,n-98)}else e.moveTo(n,0),e.lineTo(n,490)}if(_i(e,c,n?.064:.116,s?18:16),_i(e,r,.43,2),!s){e.beginPath();for(let t=-3;t<=3;t++){let n=t*80;for(let t=22;t<=420;t+=34)e.moveTo(n-14,t),e.lineTo(n,t+12),e.lineTo(n+14,t)}_i(e,i,n?.05:.094,1.75)}n&&(gi(e,a,.96),e.fillRect(-12,13,24,48),gi(e,i,.95),e.fillRect(-8,13,16,44),gi(e,r,1),e.fillRect(-3,13,6,44),e.beginPath(),e.moveTo(-10,55),e.lineTo(10,55),e.setLineDash([2,2]),_i(e,a,.85,1.3),e.setLineDash([]))}function bi(e,t,n){let[r,i,a,o]=t,s=r===`#16161a`;e.beginPath();for(let t=0;t<16;t++){let n=12+t*17,r=438-t*9;e.moveTo(-n,476),e.lineTo(-n,r+47),e.lineTo(-n*.65,r),e.lineTo(n*.65,r),e.lineTo(n,r+47),e.lineTo(n,476)}_i(e,i,n?.1:.17,s?2.6:2.1),e.beginPath();for(let t=0;t<=8;t++){let n=149+t*9;for(let r of[-1,1])e.moveTo(n*r,363),e.lineTo(n*r,185-t*9),e.lineTo((n-61)*r,92-t*9)}_i(e,o,s?.32:.27,1.7),e.beginPath(),e.moveTo(-36,35),e.lineTo(0,66),e.lineTo(36,35),_i(e,a,.62,2)}function xi(e,t,n){let[r,i,,a]=t;e.save(),n&&e.scale(-1,1),e.beginPath(),n?(e.moveTo(-254,499),e.lineTo(245,-61)):(e.moveTo(-254,452),e.lineTo(-74,213),e.moveTo(6,179),e.lineTo(235,-78)),_i(e,i,n?.2:.92,99),_i(e,a,n?.23:1,90),_i(e,i,n?.18:1,79),e.setLineDash([1.6,6.8]),_i(e,r,n?.09:.12,71),e.setLineDash([]),e.restore(),n||(e.beginPath(),e.moveTo(-141,153),e.lineTo(159,153),e.lineTo(130,236),e.lineTo(-159,236),e.closePath(),gi(e,r,.98),e.fill(),e.beginPath(),e.moveTo(-67,156),e.lineTo(99,156),e.moveTo(-153,233),e.lineTo(-30,233),_i(e,i,.66,2))}function Si(e,t,n){let[,r,,i]=t;e.save(),n&&e.scale(-1,1),gi(e,r,n?.2:.45),e.fillRect(0,0,221,512),gi(e,i,.62),e.fillRect(-2,0,4,512);for(let t of[1,-1]){e.beginPath();for(let n=0;n<7;n++){let r=t*(86+21*n);e.moveTo(r,463),e.lineTo(r+51*t,294),e.lineTo(r+10*t,314),e.lineTo(r+82*t,118)}_i(e,t===1?i:r,n?.087:.15,10)}e.restore()}function Ci(e,t,n){let[r,i,a,o]=t;e.beginPath();for(let t=0;t<13;t++){let n=t*33;e.moveTo(-221,n+16),e.lineTo(-96,n-30),e.lineTo(96,n-30),e.lineTo(221,n+16)}if(_i(e,i,n?.075:.12,13),gi(e,i,n?.12:.98),e.fillRect(-221,139,442,105),gi(e,o,n?.2:.87),e.fillRect(-221,137,442,3),e.fillRect(-221,243,442,3),gi(e,a,n?.085:.98),e.fillRect(-221,131,442,3),e.fillRect(-221,249,442,3),!n)for(let t of[-225,146]){e.beginPath();for(let n=0;n<11;n++)e.moveTo(t+n*8,147),e.lineTo(t+n*8-10,234);_i(e,r,.18,2)}}function wi(e,t,n){e.beginPath();for(let t=-208;t<=208;t+=32)e.moveTo(t,0),e.lineTo(t,486);_i(e,t[1],n?.19:.57,4.5),_i(e,t[0],.84,1.6)}var Ti=new Map([[`town`,bi],[`sash`,xi],[`split`,Si],[`band`,Ci],[`pinstripe`,wi]]);function Ei(e,t,n){let[r,i,a,o,,,s]=t,c=(t,n,r,i,a,o=1)=>{gi(e,a,o),e.fillRect(t,n,r,i)},l=(t,n,r,...i)=>{e.beginPath(),e.moveTo(i[0],i[1]);for(let t=2;t<i.length;t+=2)e.lineTo(i[t],i[t+1]);_i(e,t,n,r)},u=()=>{n?(c(-152,76,304,310,r,.96),c(-151,386,302,2,o)):(c(-149,161,298,63,r,.95),c(-140,225,280,2,o))};if(s===`f-rio`||s===`f-porto`||s===`f-opera`){let t=s===`f-rio`,n=s===`f-porto`,a=t?68:n?107:88,d=t?32:n?51:43;if(n){let t=e.createLinearGradient(0,4,0,454);t.addColorStop(0,`#092b47`),t.addColorStop(.59,`#17487b`),t.addColorStop(1,`#2875ae`),c(-222,0,444,512,t)}for(let e=-3;e<=3;e++){let s=(e+.5)*a-d/2;if(c(s,0,d,512,i),n&&c(s+4,0,2.5,512,o,.75),t&&c(s-4,0,1.4,512,i,.8),!t&&!n){for(let e=4;e<466;e+=12)l(r,.25,1.8,s,e,s+d,e+18);c(s-5,0,2.6,512,i,.9)}}u()}else if(s===`f-retro`){for(let e=-13;e<=13;e++)c(e*17-3,0,6,466,o,.19);for(let[e,t]of[[35,o],[26,i],[16,r],[10,i]])l(t,1,e,-133,-18,0,n?40:82,133,-18);for(let e of[-1,1])l(i,.85,4,e*205,170,e*171,300,e*164,455)}else if(s===`f-colorado`){for(let e=-42;e<576;e+=42)for(let t=-240;t<246;t+=48){let n=t+(e/42%2?24:0);l(o,.38,7,n-19,e,n,e-17,n+19,e,n,e+17,n-19,e),l(a,.07,1.5,n-19,e-4,n,e-21,n+19,e-4)}for(let e of[-1,1])l(o,.8,17,e*196,93,e*143,408,e*180,474)}else if(s===`f-inter`||s===`f-inter-ice`){let e=s===`f-inter`;for(let t=0;t<18;t++){let n=t*28;l(e?o:i,e?.153:.055,10,-221,n+51,0,n,221,n-51)}for(let t of[-1,1]){let n=t*(e?174:134);l(i,.94,e?9:14,n,52,n,385,n*.88,451),l(o,.82,3,n-9*t,65,n-9*t,385,n*.88-9*t,451)}if(e)for(let e of[392,408])c(-215,e,430,8,i,.85);else for(let e of[36,49])l(i,.94,7,-208,e,208,e)}else if(s===`f-ember`){for(let t of[-1,1]){e.beginPath(),e.moveTo(t*195,108),e.lineTo(t*117,415),e.lineTo(t*225,479),e.lineTo(t*225,91),gi(e,i,1),e.fill();for(let e=0;e<35;e++){let n=166+e*8,i=t*(197-e*1.65);l(e<13?r:o,.72,2.3,i,n,i-t*(10+22*Math.sin(e*2.6)),n+26)}}c(-213,0,426,63,i),c(-183,65,366,3,o)}else if(s===`f-portico`){for(let t=0;t<17;t++){let n=t*32;e.beginPath(),e.moveTo(-215,n+21),e.bezierCurveTo(-75,n-58,75,n-58,215,n+21),_i(e,i,.075,9)}for(let e of[-1,1])l(i,.99,15,e*203,208,e*137,104,e*67,-8);c(-15,0,30,104,i);for(let e of[48,70,92])c(-3,e,6,6,o)}else if(s===`f-sienna`){for(let e=-9;e<13;e++){let t=e*47;l(o,.72,20,-221,t,0,t+126,221,t),l(i,.14,1.6,-221,t+12,0,t+138,221,t+12)}for(let e of[-1,1])l(i,.8,5,e*215,216,e*163,390,e*168,457)}else if(s===`f-bosphorus`){let e=n?-1:1;c(e>0?0:-222,0,222,512,i);for(let t=0;t<44;t++)c(e*(t%2?1:-1)*(t*17%14)-2,t*11,4,11,t%2?r:i);c(-2,0,4,512,o,.9),u()}else if(s===`f-harbour`){for(let e=0;e<470;e+=28)l(o,.19,11,-222,e,222,e),l(i,.12,1.5,-222,e+8,222,e+8);for(let e of[-1,1])l(i,.86,8,0,56,e*194,125),l(o,.9,5,0,68,e*198,139)}else if(s===`f-palm`){for(let t=-12;t<=12;t++)for(let n of[-1,1]){let r=245+t*28;e.beginPath(),e.moveTo(0,r),e.bezierCurveTo(74*n,r-74,84*n,r-98,191*n,r-123),_i(e,i,.16,10),_i(e,o,.4,3)}c(-4,0,8,463,o,.46)}}function Di(e,t){let n=/^f-/.test(t[6])?Ei:Ti.get(t[6])||yi;for(let r of[256,768])e.save(),e.translate(r,0),e.beginPath(),e.rect(-221,0,442,512),e.clip(),n(e,t,r===768),vi(e,t,r===768),e.restore()}var Oi=[180,178,169,162,159,155,152,151,153,158,166,175],ki=[127,122,119,117,116,115,114,113,113,118,121,121],Ai=[[0,0,1,2,3,3,2,1,0,0,0,1,2,3,3,2,1,0,0,0,1,1,2,3,3,3,2,1,2,3,3,3,2,1,1,0],[0,0,1,2,2,2,2,1,0,0,0,1,2,2,2,2,1,0,0,0,1,2,3,4,4,3,2,1,2,3,4,4,3,2,1,0],[0,0,1,1,2,1,1,1,0,0,0,1,1,1,2,1,1,0,0,1,1,2,3,4,4,3,1,1,1,3,4,4,3,2,1,1],[0,0,0,1,1,1,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,2,3,3,3,2,1,0,1,2,3,3,3,2,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,3,2,1,1,0,1,1,2,3,3,2,2,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,2,2,2,2,1,0,1,2,2,2,2,2,2,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,3,2,2,1,1,1,2,2,3,2,2,1,1],[0,0,0,1,1,1,0,0,0,0,0,0,0,1,1,1,0,0,0,0,1,2,2,3,3,3,1,1,1,3,3,3,2,2,1,0],[0,0,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,0,0,1,1,2,3,4,4,3,2,1,2,3,4,4,3,2,1,1],[0,0,0,1,1,2,2,2,1,0,1,2,2,2,1,1,0,0,0,1,2,4,5,5,5,4,2,1,2,4,5,5,5,4,2,1],[0,-1,0,0,2,3,4,3,2,1,2,3,4,3,2,0,0,-1,0,2,5,6,7,7,7,5,2,1,2,5,7,7,7,6,5,2],[0,-1,-1,0,2,4,5,4,2,1,2,4,5,4,2,0,-1,-1,0,4,7,7,7,7,7,5,2,1,2,5,7,7,7,7,7,4]],ji=[[0,1,3,5,4,2,0,0,0,1,2,1,0,-1,-2,-3,-3,-2,0,1,1,1,1,0],[0,2,4,5,4,1,0,0,-1,0,1,1,0,-1,-2,-3,-3,-2,0,2,2,2,2,1],[0,1,3,5,3,1,0,-1,-1,0,1,1,0,0,-1,-2,-3,-2,0,2,2,3,2,1],[0,1,3,4,2,0,0,1,3,4,3,1,0,0,1,3,5,5,0,3,3,2,1,0],[0,1,3,4,3,0,0,1,2,3,3,1,0,0,1,3,4,4,0,2,3,2,1,0]],Mi={"f-rio":[[-2,0,0,0,1,3,0,0,-1,-2,-1,3,3,-3,-3,0,2,-1,3,2,0,-1,-3,3,1,-4,0,4,1,-3,-1,3,2,-3,-3,3,-2,-2],[-3,0,0,0,0,3,1,-1,-1,-2,-1,3,3,-3,-3,1,1,-1,3,0,-1,-2,-2,3,-3,-3,3,3,0,-3,-1,3,3,-3,-3,3,1,-2],[-4,-1,-1,0,-2,1,4,-1,-1,-2,-2,3,2,-3,-2,1,-1,3,3,-2,-2,-1,3,-1,-4,1,3,3,-2,-3,-1,3,3,0,-4,-2,3,-1],[-4,-1,0,0,-1,-2,4,2,-2,-2,-2,2,1,-3,-1,0,-2,4,1,-3,-2,0,3,-3,-3,3,3,2,-2,-3,-2,3,3,2,-3,-3,3,2],[-5,-2,-2,-2,-1,-2,2,3,-2,-2,-2,2,0,-3,0,-1,0,4,-2,-4,-3,3,0,-4,-1,3,3,2,-3,-3,-2,3,3,2,-2,-4,-1,4],[-4,-2,0,-3,-1,-2,-1,4,0,-2,-1,1,-1,-3,0,-1,3,3,-3,-3,-1,4,-2,-4,2,3,3,2,-3,-3,-2,3,3,2,0,-4,-3,4],[-2,-2,3,-2,-2,0,0,2,3,0,-2,1,-1,-2,0,1,4,-2,-3,-2,2,4,-3,-3,3,3,3,3,-3,-3,-2,3,3,2,2,-3,-4,3],[-2,-2,3,-1,-2,-1,0,0,4,1,-2,0,-2,-1,0,3,3,-3,-3,-1,2,2,-4,-2,2,3,3,3,-3,-4,-2,3,3,1,2,0,-3,-1],[-2,-2,3,0,-2,-1,-1,0,3,2,-1,-2,-2,-1,0,4,-2,-2,-1,-1,2,-1,-4,0,2,2,3,2,-3,-4,-3,3,3,-1,0,1,-3,-3]],"f-porto":[[2,2,-1,-2,-1,0,0,-1,-2,-1,0,-1,-1,2,2,2,2,2,1,2,2,0,-1,-2,-2,-2,-2,-1,2,0,-2,1,3,2,0,0,2,0],[1,2,1,0,-2,-1,1,1,-1,-1,0,0,-2,0,1,1,-1,-2,1,0,-2,-1,-1,-2,-2,-1,-1,-1,-2,0,3,1,-1,0,3,1,0,0],[2,3,0,1,-2,-3,-2,0,1,-1,-2,-2,-1,1,2,1,1,1,2,3,1,0,0,0,0,0,-1,-2,-1,2,2,0,-2,2,4,1,-2,-1],[3,4,0,2,0,-2,-2,-1,1,2,2,0,-1,-1,0,2,1,2,2,0,-2,-2,1,1,-2,-2,-2,-1,2,1,-2,-2,1,3,3,1,-1,-1],[3,4,1,1,0,-2,-3,-2,0,2,3,0,-2,-2,-1,0,0,3,1,-1,-2,-3,1,2,-1,-3,-3,0,2,-2,-3,-2,3,3,0,-2,-1,0],[4,4,2,2,0,-2,-2,-2,0,2,3,1,-1,-1,-2,0,1,0,0,1,-1,-3,-1,3,1,-2,-3,0,2,-2,-3,2,4,3,-1,-2,-1,1],[4,4,1,3,1,-2,-3,-2,0,2,1,-1,0,2,0,-1,0,0,1,2,3,-2,-2,2,3,-1,-3,-1,2,-1,-3,3,4,1,-1,0,-2,-2],[4,4,-2,2,2,-2,-3,-2,0,1,-1,0,3,1,-2,-1,0,0,0,1,2,0,-2,1,3,0,-3,-2,2,-1,-3,3,3,-1,0,0,-1,-2],[5,4,-1,0,3,1,-3,-2,1,1,0,2,3,-1,-1,-1,-1,0,1,0,0,1,-1,0,2,-1,-3,-2,2,-2,-3,4,2,0,2,0,-1,-1]],"f-retro":[[4,2,0,0,-1,0,3,-2,-2,3,0,-2,-2,-1,3,-1,-2,0,1,0,0,1,-2,0,2,-1,-2,1,2,-1,2,1,-2,0,2,0,-2,1],[4,2,0,0,0,-1,1,1,-2,1,2,-1,-2,0,3,0,-2,-1,1,0,0,0,-1,1,0,-1,0,3,0,-2,0,3,0,-1,0,1,-1,0],[4,2,-1,0,1,-1,-1,2,1,-1,2,-1,-2,0,3,-1,-2,0,1,0,-1,0,2,-2,-1,1,3,-1,-1,-1,-1,-1,3,1,-1,-1,1,0],[4,2,-2,1,1,0,-2,-1,3,-1,0,0,-1,1,2,-1,-2,1,0,0,-1,-1,2,-2,-1,3,1,-2,-2,-2,-2,-1,1,3,-1,-2,1,-1],[4,2,-1,0,1,0,-2,-2,3,1,-1,0,-1,2,1,-2,-1,1,0,-1,-1,0,0,-1,3,2,1,0,-1,-1,-1,1,1,2,3,-2,1,0],[4,2,-1,-1,0,1,-1,-2,0,3,-1,-1,-1,2,0,-2,0,1,0,-1,-1,0,0,-1,3,1,0,2,-2,-3,-3,2,1,0,2,-1,0,0],[4,2,-1,-1,0,-1,1,-1,-1,3,-1,-2,-1,3,-1,-1,1,0,0,-1,-1,-1,0,1,2,1,1,2,-2,-3,-2,3,1,1,1,1,0,-1],[4,2,-1,0,-1,-1,0,0,0,2,-1,-2,-1,2,0,0,0,-1,0,-1,-1,-1,0,2,1,2,1,0,0,-3,-2,2,1,1,1,2,0,-1],[5,2,-1,-1,-1,-1,0,1,0,1,0,-1,0,1,0,1,0,-1,-1,-1,-1,-1,0,2,2,2,0,-1,1,-3,-3,1,1,2,1,2,0,-1]],"f-colorado":[[-1,0,-2,0,0,-2,1,3,1,-3,-2,-1,2,3,1,-2,-3,-1,2,0,-1,2,3,1,-3,-3,2,3,-1,-2,1,2,0,-3,-2,3,2,-1],[-1,0,-2,0,0,-2,0,3,1,-2,-2,-1,2,3,0,-3,-3,0,1,-1,-2,2,3,2,-3,-3,1,3,0,-2,2,2,-2,-3,0,3,2,-1],[0,0,-2,-1,1,-1,-1,3,2,-2,-2,-1,2,3,-2,-3,-1,2,0,-2,-1,2,3,3,-2,-4,-2,3,0,-2,2,2,-3,-4,3,3,1,-2],[0,0,-1,-1,0,0,-1,2,2,-1,-2,-2,2,3,-2,-3,1,1,-1,-2,-1,2,3,4,0,-4,-3,3,1,0,3,0,-4,-4,4,4,1,-2],[0,1,-1,-1,-1,1,-1,1,3,0,-2,-2,2,3,-3,-2,2,0,-1,-2,-2,2,3,4,0,-4,-3,3,2,1,2,-1,-4,-3,4,3,1,-2],[0,1,-2,-1,-1,0,0,1,3,1,-2,-2,2,2,-3,-1,2,-1,-1,-2,-2,1,3,4,2,-4,-3,2,2,2,2,-2,-4,-3,4,3,1,-1],[1,0,-1,-1,-1,-1,1,0,3,1,-2,-2,3,2,-3,1,2,-1,-2,-2,-1,1,2,3,3,-3,-4,-1,3,3,2,-3,-4,-1,4,2,-1,0],[0,0,0,-1,-2,-2,0,0,2,2,-2,-3,2,1,-2,3,3,0,-2,-2,1,2,1,3,4,-2,-4,-2,3,3,2,-3,-4,2,4,1,-1,1],[-2,0,-2,1,-1,-3,0,2,2,2,-1,-2,0,-1,-2,3,3,-2,-2,-3,-2,-1,2,3,4,-3,-4,-2,3,3,-1,-4,-4,4,3,1,1,-1]],"f-ember":[[-4,-4,-1,-1,1,0,0,1,-4,4,4,-3,-4,-1,2,0,-1,2,2,-1,-1,-1,0,0,1,1,0,-2,1,0,-2,0,0,2,2,0,-1,1],[-4,-4,-2,-2,0,1,-1,-1,-4,4,4,-4,-4,-1,1,0,-1,1,2,0,-1,-1,0,1,1,2,0,-2,0,0,-2,0,0,2,1,0,-1,0],[-4,-4,-1,-1,-1,2,1,0,-4,3,4,-4,-3,-1,0,1,1,0,1,-1,-2,-1,0,0,1,2,-1,-2,0,0,-1,-1,1,2,1,1,0,0],[-3,-4,-1,-1,-2,0,2,0,-4,4,4,-3,-2,-2,0,2,1,0,0,-1,-1,0,0,0,2,2,-1,-2,0,-1,-1,-1,1,2,0,0,0,0],[-4,-4,-1,-1,-1,-1,3,0,-3,4,3,-3,-2,-2,1,2,1,0,-1,-1,-1,0,0,0,2,3,-1,-2,-1,-1,0,-1,2,2,0,0,1,1],[-5,-4,-1,-2,-1,-2,3,0,-3,4,3,-3,-2,-2,2,2,0,-1,-2,-1,-1,1,0,0,1,3,-1,-3,-1,-1,-1,-1,2,1,-1,-1,1,2],[-6,-4,0,-2,-1,-3,3,1,-3,4,3,-3,-3,0,3,1,-1,-1,-2,-1,-2,1,2,-2,-1,3,0,-3,0,-1,-1,0,3,1,-1,-1,0,3],[-6,-4,0,-3,-1,-3,1,1,-3,3,3,-3,-3,2,3,0,-1,-2,-2,1,-2,0,3,0,-3,3,3,-3,-1,-1,-2,1,3,-1,-3,-2,0,3],[-5,-4,3,-1,-1,0,-2,3,-2,2,4,-3,-3,3,2,0,-1,-2,-2,2,0,-1,1,2,-2,2,3,-3,-1,-1,-1,3,2,-2,-1,-1,0,3]],"f-inter":[[1,1,0,0,0,0,0,1,1,0,0,-1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,-1,-1,0,0,1,1,0,0,0,0],[1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,-1,0,0,1,0,0,0,0,0],[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,-1,0,0,1,0,0,0,0,0],[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,-1,0,0,1,0,0,0,0,0],[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,-1,0,0,1,1,0,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,-1,0,0,1,1,0,0,0,0,0,0,0,0,0,1,1,0,0,-1,0,0,1,1,0,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,-1,0,0,1,1,0,0,0,0,0,0,0,0,0,1,1,0,0,-1,-1,0,1,1,0,0,0,0],[-1,0,0,0,0,0,0,1,1,0,-1,-1,-1,0,1,1,0,0,0,0,0,0,0,0,0,1,1,0,-1,-1,-1,0,1,1,0,0,0,0],[-1,0,0,0,0,0,0,1,1,0,-1,-1,-1,0,1,1,0,0,0,-1,-1,0,0,0,0,1,1,0,-1,-1,-1,0,1,1,0,0,0,-1]]},{sin:Ni,cos:Pi,abs:Fi,exp:Ii,sqrt:Li}=Math,Ri=[0,.32,.72,.96,1,1,.96,.92,.84,.64,.38,.18,.06,0,0,0],zi=[0,0,0,0,0,0,0,0,0,.08,.23,.49,.78,1,.86,.47],Bi=e=>Ii(-e*e),Vi=e=>(1-2*e*e)*Bi(e);function Hi(e,t,n,r,i,a,o=0){if(i<=0||i>=16)return;let s=(o+1)*2.39996323,c=Ni(s),l=Pi(s),u=i-4,d=Ri[i],f=zi[i],p=Fi(t),m=0;if(d>0){let i=.087*c+.036*u*l,o=t+i*n,s=n-i*t,f=n*n*((6.18+.8*l)*Vi((o+.07+.053*u+.17*n-.081*c)/.296)+(5.74-.9*c)*Vi((o-.56+.026*u+.07*n+.085*l)/.282)),p=t*t*((6.4+.7*t)*Vi((s-.424-.119*t+.051*u+.115*c)/.255)+(5.7-.6*t)*Vi((s+.38-.051*u-.123*c+.09*t)/.326)),h=u-1.61*t+.64*n+.48*c,g=u+1.32*t-2.62+.52*n-.37*l,_=(3.3-1.55*t)*Vi(h/1.29)+(2.25+1.82*t)*Vi(g/1.43);m=d*(a?1.31:1.24)*(f+p+_),e[1]+=.001*d*(2.3*Ni(2*r+.46*l+.27*u)+1.48*Pi(3*r-.34*u+c)-1.65*n*n)}if(f>0){let e=p-.74+.066*(i-12)+.035*t*c+.05*n;m+=f*(a?2.6:3.3)*Vi(e/.168)*(1-p**8)}let h=Bi((n+.035*t*l)/.115)*Math.min(1,(16-i)/3);m-=1.1*h;let g=m/Li(1+m*m/100);e[0]+=.001*t*g,e[2]+=.001*n*g,e[3]*=1+.0041*g-.068*h-.018*p**6}var Ui=e=>Math.max(0,Math.min(1,e)),Wi=[0,.09,.54,.96,1,1,1,.95,.78,.38,0,0],Gi=[0,.12,.34,.87,1,1,1,1,1,.96,.82,.68,.45,.27,.18,.06,0,0],Ki=[0,0,8,14,15,14,9,5,3,7,20,25],qi=[0,0,4,11,11,8,4,1,0,1,3,6],Ji=[0,0,.24,.4,.58,.78,.91,1,1,1,1,1,.84,.52,.21,.05,0,0];function Yi(e,t,n,r,i){let a=e[6]===`f-inter-ice`?`f-inter`:e[6],o=Object.hasOwn(Mi,a)?Mi[a]:Mi[t?`f-retro`:`f-inter`],s=1+i*.49+.024*n,c=(t?1.04:.86)+(a===`f-retro`||a===`b-civic`?.24:0),l=1+i*1.9-.17*r,u=1+i*.28+.031*r,d=Li(Math.max(.73,c));return(e,i,a,f,p,m,h)=>{if(f<1||f>15)return;let g=Math.max(0,a),_=Math.max(0,-a),v=Ai[Math.min(f,11)][p%36]*Ji[f],y=Fi(i),b=0,x=0;if(f<Oi.length){let t=o[Math.min(f,8)],i=Wi[f],a=i*t[2+p%36]*(.54+.28*y),s=i*c,l=Oi[f]+Ki[f]+(f>=9?(f-8)*1.18:0),u=ki[f]+qi[f],d=Gi[f];b=.74*d*(l-m*1e3),x=.55*d*(u-h*1e3),b+=s*(t[0]+3.5*n-1.7*r)+a,x+=s*(t[1]+3.6*r)+a,f>4&&(e[3]*=1+.022*a)}let S=Bi((f-11.95)/1.73),C=Bi((f-10.55)/1.39),w=Bi((y-.39)/.302)*g**1.46,T=Bi((y-.935)/.096)*Bi((f-11.72)/1.44),E=Bi((y-.67)/.35)*_,D=Bi((f-12.62)/1.85),O=Bi((f-2.84+.56*i-.26*n)/1.23),k=Bi((f-7.4)/2.04),A=(t?1:.7)*T;b+=.58*v+(2.8*d+1.75*r)*O-2.65*k+5.4*u*C-9*A,x+=.81*v+5.4*d*O-3.4*k+l*(8.35*w*S-2.9*g**4*Bi((f-10.4)/.65))+s*(7*E*D-2.65*_**7*k)-4.2*A,e[0]+=.001*b*i,e[2]+=.001*x*a;let ee=g*g*Bi((f-10.66-.87*y)/.65);e[1]+=.001*(3.7*S*w-5*A+4.2*O*i),f>4&&(e[3]*=1-.074*ee+.031*w*S-.084*A-.054*O)}}function Xi(e,t,n){let r=e.createLinearGradient(0,30,0,209);r.addColorStop(0,`#1a0a0400`),r.addColorStop(.64,`#1a0a041d`),r.addColorStop(1,`#19090574`);let[i,a,o,s,c,l,u,d]=n?[0,39,126,56,129,167,16,201]:[0,38,131,57,138,167,24,202];for(let n=0;n<=1024;n+=512)e.save(),e.translate(n,0),e.beginPath(),e.moveTo(-i,a),e.bezierCurveTo(-o,s,-c,l,-u,d),e.quadraticCurveTo(0,209,u,d),e.bezierCurveTo(c,l,o,s,i,a),e.closePath(),e.fillStyle=t,e.fill(),e.fillStyle=r,e.fill(),e.restore()}function Zi(e,t,n,r,i,a,o,s){let c=Ui((e[1]-i)/(.86-i)),l=Math.max(0,r*t),u=(Math.atan2(t*r,n)+Math.PI*.5)*12/Math.PI+24,d=Math.floor(u),f=ji[Math.round(c*2)],p=f[d%24]+(f[(d+1)%24]-f[d%24])*(u-d),m=(a?7:2.6)*(1-c)+o*36+2.9*s,h=Bi((c-.23)/.38),g=Bi((n-.39)/.235)*l,_=h*(4.4*(Bi((n+.18)/.31)*l)-5*g);e[0]+=.001*(t*(p*.55+_+m*(.32+.68*l))+r*(a?2:1)*h),e[2]+=.001*(n*(p*.77+_+2.7*h)+3.6*h),e[1]+=.001*(h*(4*l**3+3.1*n)-4.3*(1-l)*h),e[3]*=1+.013*_+.009*p}function Qi(e,t,n,r,i,a){if(r>7)return;let o=Math.round(12-Math.atan2(t,n)*12/Math.PI),s=ji[r<7?3:4],c=(s[o]+s[(36-o)%24])*.5,l=Bi((r-5.49)/1.51),u=l*Bi((n-.39)/.265)*Math.max(0,-t),d=Bi((r-5.2)/1.8)*n;e[0]+=.001*i*n*(c+d*(3.9+44*a)),e[2]+=.001*t*(c*l+7*u-4*l*t**6),e[3]*=1-.048*l*Fi(t)**9+.039*u}var $i=[[0,0,0,29,78,0],[6,21,0,24,93,0],[19,34,0,16,109,0],[40,43,0,14,104,0],[65,46,0,14,101,1],[85,46,0,15,103,3],[106,45,-1,17,107,6],[126,43,-2,19,111,8],[145,43,-3,18,103,6],[163,45,-4,15,93,4],[181,48,-4,13,84,1],[199,50,-3,12,76,0],[218,49,-1,12,69,0],[235,46,1,13,64,0],[250,41,3,15,59,0],[266,34,5,18,55,0],[278,24,7,23,51,0],[284,13,8,25,47,0],[286,0,8,26,43,0]],ea=[[0,1],[.32,.964],[.62,.854],[.862,.65],[1,.33],[.967,0]],ta=[[0,0],[.828,0],[1,5.2],[.967,8]],na=(e,t)=>e[3]+e[5]*Math.max(0,t)**2,ra=(e,t,n)=>e+(t-e)*n;function ia({foot:e,lx:t,loft:n,patch:r,outsole:i,midsole:a,dark:o,mark:s,model:c}){let l=c?$i.map(([e,t,n,r,i,a])=>{let o=(t,n)=>Math.max(0,1-Math.abs(e-t)/n),[s,l,u,,d]=c.fit,f=1+.46*(d/86-1)*o(126,48),p=.55*((s-101)*o(65,45)+(l-107)*o(106,40)+(u-103)*o(145,30));return[e,t*f,n,r,i+p,a]}):$i,u=t<0?1:-1,d=(e,n,r,i,a,o,s)=>[t+(n*e[1]+e[2]*u)*.001,r*.001,(e[0]-85)*.001,i,a,o,s];r(e,10,l.length-1,(e,t,n,r)=>{let i=l[r],a=Math.abs(n-5),o=ea[a][0]*Math.sign(5-n),s=ea[a][1],c=ra(na(i,o*u)+8,i[4],s);return d(i,o,c,`#ffffff`,1-.14*(1-s)**2,772+i[0]*.86,517+a*27)}),r(e,6,l.length-1,(e,t,n,r)=>{let o=l[r],s=Math.abs(n-3),c=ta[s][0]*Math.sign(n-3),f=na(o,c*u)+ta[s][1]-+(s===0&&o[1]===0);return d(o,c,f,s===2?a:i,s===2?.68:s===3?.65:1)});let f=c?.panel??(o?`#242631`:s),p=c?Math.max(-.004,Math.min(.014,(c.fit[6]-116)*69e-5)):0;n(e,t,[[.08,.044,.056,-.004,f],[.098,.046,.055,-.004,f],[.101,.043,.053,-.004,o?`#343640`:a],[.086,.037,.041,0,o?`#131826`:`#89919e`]],f,16,(e,t,n,r,i)=>{(i===1||i===2)&&(e[1]+=.017*n**2+.004*n-.003*t*u+p)},(e,t,n)=>[772+247*e,674+27*n]);function m(e,n,r,i,a){let o=6;for(;l[o+1][0]<e;)o++;let s=l[o],c=l[o+1],d=(e-s[0])/(c[0]-s[0]),f=n*ra(s[1],c[1],d)+u*ra(s[2],c[2],d),p=0;for(;ea[p+1][0]<Math.abs(n);)p++;let[m,h]=ea[p],[g,_]=ea[p+1],v=ra(h,_,(Math.abs(n)-m)/(g-m)),y=e=>ra(na(e,n*u)+8,e[4],v);return[t+f*.001,(ra(y(s),y(c),d)+r)*.001,(e-85)*.001,i,a]}let h=e=>-u*(.178-66e-5*(e-125)),g=c?.base??(o?`#111620`:`#b5bcc8`),_=c?.lace??(o?`#f1efe8`:s);r(e,4,5,(e,t,n,r)=>{let i=u>0?4-n:n,a=[-.724+.104*t,-.62+.065*t,-.32,0,.337-.02*t][i];return[...m(l[7+r][0],a*u,1.75+6*(1-t)**8,g,.67+.28*Math.abs(a)),774+120*e,675+81*t]});for(let t=0;t<5;t++)for(let n of[-1,1])r(e,4,2,(e,r)=>{let i=1-2*e,a=138+16*t+7.65*i*n*u+(r-.5)*3.8;return m(a,h(a)+i*(.476-.013*t),4.8+Number(n===(t%2?1:-1))*1.2+.84*Math.sin(Math.PI*r)-3.7*i**6,_,.64+.31*Math.sin(Math.PI*r)+.05*r)});for(let[r,a,s,l]of[[30,-19,6,9],[32,19,6,9],[65,-21,6,9],[67,21,6,9],[176,-33,6,9],[183,25,6,9],[210,-33,6,8],[218,28,6,8],[247,-23,6,8],[253,26,6,8],[201,-2,11,4]]){let d=(r-85)*.001,f=Math.sign(a)*u*(r<100?.29:-.35),p=c?.sole??(o?`#252932`:`#8192a6`),m=t+a*u*.001;n(e,m,[[.002,1e-4,1e-4,d,p],[.002,s*.001,l*.001,d,p],[.006,s*.00108,l*.00113,d,i],[.02,s*.00152,l*.00159,d,i]],i,r<100?5:4,(e,t,n)=>{e[0]=m+u*(e[0]-m+n*f*l*.001),e[2]=d+u*(e[2]-d),e[3]*=.79+.21*n*u})}for(let t of[-1,1])r(e,2,5,(e,n,r,o)=>{let s=l[4+o],c=t*(.03+.56*n*n)+(e-.5)*(.22-.07*n),f=na(s,c*u)+(r===1?-1.75*Math.sin(Math.PI*n):1);return d(s,c,f,r===1?a:i,.62)})}function aa(e,{mark:t,dark:n,line:r,knit:i}){let a=n?`#f2efdf`:t,o=n?`#ffffff5c`:`#16223752`,s=n?`#ffffff2b`:`#ffffffa0`,c=(t,n,r,i)=>{let a=new Path2D(t);i&&(e.fillStyle=i,e.fill(a)),e.lineWidth=r,e.strokeStyle=n,e.stroke(a)};c(`M-1 0 H95 Q82 31 103 61 Q114 86 86 101 Q59 117 100 150 H-1 Z`,o,2,t),c(`M0 24 Q33 69 74 66 Q97 68 76 92 Q39 131 35 148 H0 Z`,`#ffffff36`,1,`#0714216b`),c(`M0 32 Q43 79 82 74`,r,2.5),c(`M0 49 Q27 81 68 82`,s,1),c(`M50 146 C49 104 112 97 82 49`,o,1),c(`M54 147 C50 107 118 97 86 49`,s,1);for(let t=0;t<15;t++){let n=139+7*t,r=72+Math.sin(t*.34)*12;e.save(),e.translate(n,0),e.globalAlpha=.65,c(`M0 0 Q0 37 -9 `+r+` T-7 145`,o,.9),c(`M2 0 Q2 37 -7 `+r+` T-5 145`,s,1.5),e.restore()}c(`M50 143 Q123 84 181 85 Q139 85 110 73 Q109 104 50 143Z`,o,1,a),c(`M61 144 Q128 87 176 90 Q126 100 82 144Z`,o,1,t),c(`M72 144 Q99 119 133 104`,s,1.6),c(`M181 141 Q201 97 223 89 T254 71`,o,1.3),e.setLineDash([2,1.6]),c(`M185 141 Q204 99 224 92 T254 74`,s,1.5),e.setLineDash([]);for(let t=0;t<5;t++)for(let n=0;n<8;n++)e.fillStyle=o,e.fillRect(104+n*4-t,37+t*5,1.7,1.7),e.fillStyle=s,e.fillRect(104+n*4-t,39+t*5,1.7,.75);e.globalAlpha=.44,e.fillStyle=e.createPattern(i,`repeat`),e.fillRect(0,0,256,148)}var oa=[[0,0,0,15,47,84],[6,25,0,9,50,99],[21,40,0,4,48,122],[42,46,0,2,42,129],[66,49,0,2,36,126],[88,49,0,2,33,130],[106,48,-1,4,36,138],[125,48,-2,8,38,132],[145,49,-3,6,34,114],[164,52,-4,3,29,101],[182,55,-4,2,28,91],[199,57,-3,2,26,80],[218,55,-1,2,26,73],[235,51,1,4,29,67],[250,45,3,9,32,62],[266,37,5,16,36,59],[278,25,7,22,39,56],[284,13,8,26,41,51],[286,0,8,28,42,48]],sa=[[0,1],[.35,.96],[.65,.862],[.895,.672],[1,.38],[.95,0]],ca=[[0,0,144],[.77,0,124],[.949,.063,118],[1,.243,109],[.955,.38,102],[.99,.82,89],[.95,1,84]],la=(e,t,n)=>e+(t-e)*n,ua=e=>(e.slot??e.id)%5<2,da=e=>Math.max(0,1-(Math.abs(e-81)/78)**2);function fa({p:e,foot:t,lx:n,patch:r,loft:i,dark:a,kit:o,mark:s,shoe:c,model:l}){let u=n<0?1:-1,d=l?l.fit[0]<110:ua(e),f=!l&&o[6]===`town`,p=l?.panel??(a?`#202027`:f?`#ddcfb2`:`#e4e7e9`),m=f?`#cbab6e`:s,h=l?.lace??(a?f?`#c7af80`:`#e2e9ef`:f?`#6c5538`:s),g=oa.map(([e,t,n,r,i,a])=>{let o=da(e);if(l){let[s,c,u,f,p,m]=l.fit,h=(t,n)=>Math.max(0,1-Math.abs(e-t)/n),g=1+.55*((p/96-1)*h(125,67)+(m/114-1)*h(199,79)),_=.7*((s-126)*h(66,45)+(c-138)*h(106,39)+(u-114)*h(145,43)+(f-80)*h(199,68)),v=i+(d?-2:2)*o+(l.pattern===`woven`?3:0)*h(160,124);return[e,t*g,n,r,v,Math.max(v+5,a+_)]}return[e,t,n,r,i+(d?0:3*o),a+(d?0:10*o)]});function _(e,t,r,i,a){return[n+.001*(t*e[1]+u*e[2]),r*.001,(e[0]-85)*.001,`#ffffff`,i,772+e[0]*.86,512+a]}r(t,10,g.length-1,(e,t,n,r)=>{let i=g[r],a=Math.abs(n-5),[o,s]=sa[a];return _(i,o*Math.sign(5-n),la(i[4],i[5],s),1-.18*(1-s)**2,3+a*15)}),r(t,12,g.length-1,(e,t,n,r)=>{let i=g[r],a=Math.abs(n-6),[o,s,c]=ca[a],l=Math.max(0,1-((i[0]-123)/55)**2),d=Math.sign(n-6)*(o-(a===3||a===4?.054*l:0)),f=l*(.3+Math.max(0,d*u))*4;return _(i,d,la(i[3]+f,i[4],s)-+(a===0&&!i[1]),[.89,.95,.96,1,.74,1,.72][a],c)});let v=l?.fit?Math.max(106,Math.min(154,l.fit[0]*.72+l.fit[6]*.28-8))*.001:d?.13:.14,y=l&&[`leather`,`wrap`,`stripe`].includes(l.pattern)?p:c;i(t,n,[[.096,.047,.058,-.006,y],[Math.max(.098,v-.014),.05,.061,-.006,y],[v-.006,.049,.059,-.006,a?`#343335`:p],[v,.046,.055,-.005,p],[v-.008,.039,.047,-.004,a?`#131319`:`#9c978a`]],p,18,(e,t,n,r,i)=>{i&&(e[1]+=.013*n**2+.004*n-.003*t*u),i===1&&(e[3]*=.79)},(e,t,n)=>[773+246*e,674+20*n]);let b=[[-67,-24],[-73,-13],[-74,9],[-70,18],[-62,19],[-56,14],[-55,1]],x=[[9,0],[8,1.6],[0,1.7],[-8,1.6],[-9,0],[-8,-1.6],[0,-1.7],[8,-1.6]];(!l||[`woven`,`auto`,`fan`,`wrap`,`stripe`].includes(l.pattern))&&r(t,8,b.length-1,(e,t,r,i)=>{let[a,o]=b[i],[s,c]=x[r%8],l=b[Math.max(0,i-1)],u=b[Math.min(i+1,b.length-1)],d=u[0]-l[0],f=u[1]-l[1],h=c/Math.hypot(d,f),g=r%4==2?m:p;return[n+s*.001,v+(o+h*d)*.001,(a-h*f)*.001,g,.97,775+145*e,673+80*t]},!0);function S(e,t,r,i,a){let o=5;for(;g[o+1][0]<e;)o++;let s=g[o],c=g[o+1],l=(e-s[0])/(c[0]-s[0]),d=0;for(;sa[d+1][0]<Math.abs(t);)d++;let[f,p]=sa[d],[m,h]=sa[d+1],_=la(p,h,(Math.abs(t)-f)/(m-f)),v=e=>la(e[4],e[5],_);return[n+.001*(t*la(s[1],c[1],l)+u*la(s[2],c[2],l)),.001*(la(v(s),v(c),l)+r),.001*(e-85),i,a]}r(t,6,6,(e,t,n,r)=>{let i=g[r+6][0],a=[.65,.53,.35,0,-.35,-.53,-.65][n],o=l?Math.min(23,Math.max(7,l.fit[6]-g[6][5])):13;return[...S(i,a,r===6?-.7:2.3+o*(1-t)**9,n===0||n===6?c:p,.73+.26*Math.abs(a)),775+147*e,671+88*t]});for(let e of[-1,1])r(t,2,6,(t,n,r,i)=>S(g[i+6][0]+(i===0?10:0),e*(.588-.07*n)+(.5-t)*.21,i===6?-.8:r===1?5.9:1.1,r===1?m:c,r===1?.89:.71));if(l?.pattern!==`auto`)for(let e=0;e<6;e++)for(let n of[-1,1])r(t,4,2,(t,r)=>{let i=1-2*t;return S(129+14.95*e+6.99*n*i*u+(r-.5)*4.1,i*(.581-.011*e),5.4+.94*Math.sin(Math.PI*r)+1.5*Number(n===(e%2?1:-1))-2.8*i**6,h,.71+.28*Math.sin(Math.PI*r))})}function pa(e,{p:t,kit:n,shoe:r,dark:i,mark:a,knit:o}){let s=n[6]===`town`,c=ua(t),l=s?i?`#101115`:`#5e4830`:`#151f33`,u=s?i?`#454139`:`#e0dbd2`:i?`#e9edf1`:`#d9dee6`,d=s?i?`#d1aa65`:`#a57a43`:a,f=i?`#f1e9df57`:`#ffffffb3`,p=i?`#05050c8a`:`#171d2d68`,m=(t,n,r,i=1)=>{let a=new Path2D(t);n&&(e.fillStyle=n,e.fill(a)),r&&(e.strokeStyle=r,e.lineWidth=i,e.stroke(a))};e.save(),e.beginPath(),e.rect(0,0,256,81),e.clip(),e.fillStyle=r,e.fillRect(0,0,256,81),m(`M-2 0 H102 Q94 29 123 46 Q103 62 87 81 H-2Z`,i?`#ffffff12`:`#10182314`,p,2.5),m(`M0 14 Q32 47 73 42 Q94 40 111 52 Q93 59 81 82 H0Z`,i?`#101117`:`#fbf8f2`,f,1.5),m(`M0 15 Q33 45 74 40 T112 52`,null,d,3.2),m(`M0 28 Q33 58 72 52`,null,p,2),m(`M0 50 Q28 65 49 66 L72 82 H0Z`,d,p,1.5),m(`M0 61 L24 70 Q41 74 46 82 H0Z`,l,f),m(`M86 83 C100 58 116 41 119 16 Q157 38 180 25 Q161 53 167 84Z`,i?`#343436`:`#efede8`,p,2);for(let t=0;t<6;t++){let n=98+t*11;e.save(),e.translate(n,0),m(`M0 80 Q2 62 18 41`,null,p,1.6),m(`M2 80 Q4 62 20 41`,null,f,.85),e.restore()}m(`M83 82 Q123 55 165 72 L178 83Z`,d,f),m(`M95 82 Q127 62 155 73 L170 82`,null,p,1.3),c||m(`M8 55 Q47 68 80 57 L87 60 L72 78 H21Z`,r,d,1.6),m(`M167 82 C181 48 207 43 253 41 L256 81Z`,i?`#0709134b`:`#222f4514`,p,2),m(`M178 81 Q193 62 212 59 Q241 54 254 57`,null,f,1.1),e.setLineDash([2,2]),m(`M172 82 C184 51 209 47 255 45`,null,f,1.3),m(`M2 21 Q36 53 77 47 Q93 47 104 52`,null,f,1.2),e.setLineDash([]);for(let t=0;t<9;t++)for(let n=0;n<7;n++){let r=189+5*t+n%2*2,i=4+5*n;e.fillStyle=p,e.fillRect(r,i,2.3,2.2),e.fillStyle=f,e.fillRect(r,i+2,2,.7)}e.globalAlpha=c?.56:.29,e.fillStyle=e.createPattern(o,`repeat`),e.fillRect(0,0,256,81),e.restore(),e.fillStyle=u,e.fillRect(0,81,256,33),m(`M0 84 L72 93 Q97 94 125 87 T192 89 Q232 93 256 82`,null,f,2),m(`M0 82 Q28 85 61 91 T124 85 Q149 82 175 85 T254 83`,null,d,2.7);let h=c?[[17,65],[74,103],[132,168],[174,219]]:[[18,78],[134,210]];for(let[t,n]of h)e.save(),e.translate(t,0),e.scale((n-t)/48,1),m(`M1 94 H37 L46 99 L41 105 H11 L0 101Z`,l,p,1.4),m(`M5 96 H35 L41 99 L38 103 H13Z`,s?`#866137`:d,f,.8),m(`M7 97 H33`,null,`#fffce3ac`,1.2),e.restore();e.fillStyle=l,e.fillRect(0,109,256,39),m(`M0 109 H256`,null,p,2);for(let t=0;t<45;t++){let n=t*5.8;e.save(),e.translate(n,0),m(`M0 112 V116 L-4 121 L3 127 L-4 134 L3 140 L-4 147`,null,f,1.25),e.restore()}for(let t of[48,177]){e.beginPath(),e.arc(t,144,23,0,Math.PI*2),e.fillStyle=l,e.fill();for(let n=4;n<=22;n+=4)e.beginPath(),e.arc(t,144,n,0,Math.PI*2),e.lineWidth=n===20?2.2:1.4,e.strokeStyle=n===20?d:f,e.stroke()}}var ma=new Set([`town`,`pinstripe`,`band`,`sash`,`split`]),ha=e=>ma.has(e[6])||/^[bf]-/.test(e[6]),ga=e=>{let t=parseInt(e.slice(1),16);return((t>>16)*.2126+(t>>8&255)*.7152+(t&255)*.0722)/255},_a=e=>ga(e)>.53,va=(e,t,n,r)=>{e.beginPath();for(let n=0;n<t.length;n+=2)n?e.lineTo(t[n],t[n+1]):e.moveTo(t[n],t[n+1]);e.lineWidth=r,e.strokeStyle=n,e.stroke()},ya=(e,t,n,r,i,a,o,s,c=0)=>{e.font=`900 `+i+`px "Barlow Condensed",Impact,"Arial Black",sans-serif`,c&&(e.strokeStyle=s,e.lineWidth=c,e.strokeText(t,n,r,a)),e.fillStyle=o,e.fillText(t,n,r,a)};function ba(e,t,n,r,i,a,o,s,c){e.save(),e.font=`900 `+i+`px "Barlow Condensed",Impact,"Arial Black",sans-serif`;let l=Array.from(t),u=l.map(t=>e.measureText(t).width+i*.053),d=u.reduce((e,t)=>e+t,0);e.translate(n,r),e.scale(Math.min(1,a/d),1);let f=-d*.5;l.forEach((t,n)=>{let r=f+u[n]*.5;e.save(),e.translate(r,o*(2*r/d)**2),e.rotate(Math.atan(8*o*r/(d*d))),e.lineWidth=2.6,e.strokeStyle=c,e.strokeText(t,0,0),e.fillStyle=s,e.fillText(t,0,0),e.restore(),f+=u[n]}),e.restore()}function xa(e,t,n,r,i){let[a,o,s,c,,l,u]=i;e.save(),e.translate(t,n),e.scale(r,r),e.fillStyle=a,e.strokeStyle=o,e.lineWidth=3,e.beginPath(),e.moveTo(-22,-16),e.quadraticCurveTo(0,-24,22,-16),e.lineTo(21,1),e.quadraticCurveTo(19,17,0,25),e.quadraticCurveTo(-19,17,-21,1),e.closePath(),e.fill(),e.stroke(),u===`town`?(va(e,[-15,10,-15,-6,-8,-13,8,-13,15,-6,15,10],s,2.5),va(e,[-9,10,-9,-3,-4,-8,4,-8,9,-3,9,10],o,2),va(e,[-5,-3,5,-3],s,3),va(e,[0,-3,0,9],s,3),va(e,[-13,11,13,11],s,2.8),va(e,[-6,16,6,16],o,1.7)):ya(e,l[0]||`R`,0,1,33,23,s,c,1.4),e.restore()}function Sa(e,t,n,r){let[i,a,o,s,,c,l]=t,u=l===`town`,d=_a(i),f=c.toUpperCase(),p=String(r.number??1);e.save(),e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;for(let t of[0,512,1024]){e.fillStyle=i,e.fillRect(t-40,0,80,512);for(let r of[-1,1]){e.save(),e.translate(t,0),e.scale(r,1),e.fillStyle=s,e.fillRect(8,0,15,512),e.fillStyle=a,e.fillRect(12,0,8,512),e.fillStyle=o,e.fillRect(27,0,2,512);for(let t=8;t<512;t+=6)e.fillStyle=`#00000048`,e.fillRect(22,t,2,3);if(n){e.beginPath(),e.moveTo(0,32),e.bezierCurveTo(134,50,137,174,17,207);for(let[t,n]of[[i,24],[s,16],[a,9],[o,2]])e.strokeStyle=t,e.lineWidth=n,e.stroke()}e.restore()}}if(!n)Di(e,t);else for(let t of[256,768]){if(e.save(),e.translate(t,0),e.beginPath(),e.rect(-221,0,442,512),e.clip(),e.globalAlpha=t===768?.43:.74,e.fillStyle=a,u){e.globalAlpha=d?.14:.09;for(let t=0;t<22;t++){let n=16+t*12,r=509-t*9;va(e,[-n,515,-n,r+n*.22,-n*.55,r,n*.55,r,n,r+n*.22,n,515],a,1.9)}for(let t=-3;t<4;t++)va(e,[t*36,0,t*59,98+t**2*4],a,2)}else if(l===`b-civic`){for(let t=-210;t<=210;t+=30)va(e,[t,0,t,468],a,2.2);e.globalAlpha=.94;for(let t=0;t<3;t++)va(e,[-217,332+t*17,0,391+t*17,217,332+t*17],t===1?a:o,t===1?11:4)}else if(l===`b-lake`){e.globalAlpha=.95;for(let t of[-1,1])va(e,[t*200,179,t*148,288,t*177,479],s,49),va(e,[t*195,174,t*143,290,t*172,479],a,22),va(e,[t*177,180,t*125,289,t*154,479],o,4);for(let t=-9;t<=9;t++){let n=35+47*Math.abs(Math.sin(t*14));e.fillStyle=t%2?s:a,e.fillRect(14*t-6,455-n,12,n)}}else if(l===`b-tide`)for(let t=-3;t<24;t++){let n=24*t;e.beginPath(),e.moveTo(-221,n+92),e.bezierCurveTo(-70,n-51,137,n+95,221,n-42),e.globalAlpha=n>300?.89:.135,e.lineWidth=t%3?4:12,e.strokeStyle=t%3?a:s,e.stroke()}else if(l===`b-rail`)for(let t of[-1,1]){for(let[n,r]of[[45,s],[29,a],[22,s]])va(e,[t*214,43,t*135,342,t*141,485],r,n);for(let n=0;n<7;n++){let r=t*(137+n*7),i=370-n*29;va(e,[r-t*13,i-8,r+t*13,i+8],a,3.5)}}else if(l===`pinstripe`)for(let t=-212;t<=212;t+=28)va(e,[t,0,t,512],a,2.8);else if(l===`sash`)for(let[t,n]of[[s,105],[i,92],[a,80]])va(e,[-241,468,237,-75],t,n);else l===`band`?(e.fillRect(-221,139,442,97),e.fillRect(-221,129,442,4),e.fillRect(-221,242,442,4)):l===`split`&&(e.globalAlpha=t===256?.49:.19,e.fillRect(t===256?0:-221,0,221,512),e.fillStyle=s,e.fillRect(-3,0,6,512));e.restore()}let m=e.createLinearGradient(0,133,0,354);[a,o,`#ffedc7`,o,a].forEach((e,t)=>m.addColorStop(t/4,e));let h=u&&!d?m:o,g=u?a:s,_=l===`band`,v=_&&Math.abs(ga(o)-ga(a))<.3?i:h;n?(ba(e,f,256,_?182:169,f.length<9?64:54,268,17,v,_?a:i),ya(e,p,256,_?322:290,176,179,h,i,10),ya(e,p,256,_?322:290,176,179,h,g,2.2)):(ya(e,f,256,194,53,279,v,_?a:i,4),ya(e,p,256,306,113,147,h,i,[`f-rio`,`f-porto`,`f-opera`,`f-bosphorus`].includes(l)?10:5)),xa(e,343,n?101:112,1,t),xa(e,768,53,.49,t);for(let t=0;t<3;t++){let n=142+10*t;va(e,[n,111,n+7,102-t*3],o,6)}ba(e,(r.name||`RIVAL`).toUpperCase(),768,109,45,269,13,o,i),ya(e,p,768,257,259,258,h,i,14),ya(e,p,768,257,259,258,h,g,4),e.fillStyle=s,e.fillRect(302,414,75,26),e.fillStyle=i,e.fillRect(304,416,71,22),ya(e,`RIVAL`,330,428,12,43,o);for(let t=0;t<3;t++)e.fillStyle=a,e.fillRect(355+5*t,420,3,13);e.restore()}function Ca(e,t,n){if(n[6]===`town`){let t=_a(n[0])?e.id%4==1:e.id%3!=1;return{shoe:t?[`#18191d`,`#272528`,`#191b1d`][e.id%3]:`#e9e2d3`,dark:t,mark:t?`#d6b57b`:`#242329`}}return{shoe:(t?[`#f4f6fa`,`#202941`,`#ef582b`,`#faf9f4`,`#16b5ba`,`#f0bd35`]:[`#292c3c`,`#ff5738`,`#eee6d8`,`#f3ff5e`,`#171f2b`,`#5be1df`,`#f6faf2`,`#ea484c`,`#272938`,`#f8f7ee`,`#ffd143`])[e.id%(t?6:11)],dark:t?e.id%6==1:[0,4,8].includes(e.id%11),mark:t?n[0]:n[5]===`STAMFORD`?`#1744a2`:n[0]}}function wa(e,t,n,r,i){let[a,o,s,c,l]=t,{shoe:u,dark:d,mark:f}=Ca(r,n,t);e.save(),e.fillStyle=l,e.fillRect(500,512,266,256);for(let t of[505,633,761]){e.fillStyle=c,e.fillRect(t-6,512,12,256),e.fillStyle=o,e.fillRect(t-3,512,6,256),e.fillStyle=l,e.fillRect(t-1,512,2,256),e.fillStyle=`#00000045`;for(let n=0;n<80;n++)e.fillRect(t+7,514+n*3,1,2)}e.fillStyle=`#0a172121`;for(let t=0;t<5;t++)e.fillRect(501,518+t*4,264,2);let p=ha(t)?Math.abs(ga(l)-ga(s))<.32?_a(l)?`#1a1b20`:`#fbfaf4`:s:t[5]===`NORTHBANK`&&r.role!==`GK`?a:s;if(e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 41px "Barlow Condensed","Arial Black",sans-serif`,e.fillStyle=p,e.fillText(String(r.number??1),569,686,32),ha(t)){xa(e,596,697,.34,t),e.fillStyle=o,e.fillRect(500,525,264,3);for(let t of[505,633,761])for(let n of[-1,1])for(let r=0;r<3;r++){let i=703+9*r;va(e,[t+6*n,i-6,t+n*19,i,t+n*6,i+6],o,2)}}e.fillStyle=e.createPattern(i,`repeat`),e.fillRect(500,512,264,256),e.fillStyle=`#fcfdfe`,e.fillRect(768,662,256,106);for(let t=0;t<64;t++)e.fillStyle=`#191b3115`,e.fillRect(768+4*t,662,1,106),e.fillStyle=`#0000100c`,e.fillRect(768,662+2*t,256,1);e.beginPath(),e.rect(768,512,256,148),e.clip(),e.translate(768,512),e.fillStyle=u,e.fillRect(0,0,256,148),n?pa(e,{p:r,kit:t,shoe:u,dark:d,mark:f,knit:i}):aa(e,{mark:f,dark:d,line:o,knit:i}),e.restore()}function Ta({p:e,basket:t,kit:n,foot:r,lx:i,loft:a,patch:o}){let{shoe:s,dark:c,mark:l}=Ca(e,t,n);return t?fa({p:e,foot:r,lx:i,loft:a,patch:o,dark:c,kit:n,mark:l,shoe:s}):ia({foot:r,lx:i,loft:a,patch:o,outsole:n[6]===`town`?c?`#101115`:`#5e4830`:c?`#e4f145`:l,midsole:n[6]===`town`?c?`#454139`:`#e0dbd2`:c?`#e9edf1`:`#d9dee6`,dark:c,mark:l})}function Ea({p:e,skin:t,kit:n,wrist:r,grip:i,x:a,s:o,loft:s,patch:c}){let l=e.role===`GK`,u=l?`#f4f2e9`:t,[,d,,f]=n;s(r,a,[[.793,.035,.011,-.002,null,[i,.68]],[.8,.042,.018,0,null,[i,.37]],[.814,.044,.022],[.838,.043,.023],[.861,.038,.024],[.879,.032,.027],[.889,.0305,.0305,0,null,[r-1,.28]]],u,16,(e,t,n,r,i)=>{if(i<5){let a=.5+.5*Math.cos(13*t+Math.PI);i<2&&(e[1]+=.006*t*t+.004*t*o-.003*a),e[2]+=.0032*Math.abs(t)*Math.cos(3*r)+.002*a*Math.max(0,n)*(i===3?.35:1),e[3]*=.87+.13*a}e[3]*=1-.09*(1-n*n),l&&i>=4&&(e[4]=i===5?f:d)});for(let e=0;e<4;e++){let n=[.063,.078,.085,.079][e],p=l?.0118:[.0084,.0092,.0094,.0091][e],m=a+o*(1.5-e)*.0203,h=(1.5-e)*o*.009,g=.804-n;s(i,m,[[g,.002,.002,-.013],[g+.004,p*.86,p*.85,-.012],[g+.017,p*.9,p,-.0085],[g+.022,p*.87,p*.9,-.0075],[.804-n*.45,p*1.02,p*1.04,-.003],[.804-n*.42,p*.95,p,-.002],[.792,p*1.03,p*1.2,0,null,[r,.08]],[.804,p*1.16,p*1.31,0,null,[r,.52]],[.812,p*1.05,p*1.15,0,null,[r,.87]]],u,7,(e,t,r,i,a)=>{e[0]+=h*Math.max(0,(.804-e[1])/n),e[3]*=a===3||a===5?.82:.94+.08*r,l&&(a===2||a===5)&&(e[4]=a===2?f:d)}),l||c(i,4,3,(e,r)=>{let i=(e-.5)*.009*Math.sin(.48+r*2.2),a=.805-g-r*.009-.007;return[m+h*a/n+i,g+.007+r*.009,-.0113+.0027*r+p*Math.sqrt(1-(i/p)**2),t,1.14]}),l&&c(r,4,4,(e,t)=>{let n=m-a+.014*(e-.5)*Math.sin(.5+t*2.1);return[a+n,.813+.037*t,.028*Math.sqrt(1-(n/.045)**2)+.001,t===.5?d:`#bac9d4`,.96]})}s(r,a,[[.793,.003,.004,-.029],[.797,.01,.01,-.028,null,null,1,-o*.054],[.813,.012,.012,-.024,null,null,1,-o*.052],[.821,.011,.013,-.019,null,null,.89,-o*.05],[.836,.015,.018,-.011,null,null,1,-o*.042],[.854,.017,.02,-.006,null,null,1,-o*.028],[.867,.008,.01,-.006,null,null,1,-o*.019]],u,8,(e,t,n,r,i)=>{i||(e[0]-=o*.055)})}var Da=[`#291d19`,`#482e23`,`#1c161a`,`#241710`,`#251c19`,`#54382b`,`#1f1414`,`#2a1d18`],Oa=e=>Math.max(0,Math.min(1,e)),ka=(e,t)=>Math.exp(-(e*e)/(t*t)),Aa=(e,t,n)=>e+(t-e)*n;function ja(e,t){let n=e.id+13*(e.clubId||0)+(t?0:7),r=(t?[0,1,2,3,4,6,7,1,5,2]:[2,4,5,3,6,7,0,1,2,6,4,5,3,0,1,2,7,5,4,3,1,6])[(e.id+(e.clubId||0)*3)%(t?10:22)];return{seed:n,cut:r,hair:Da[r],band:t&&e.id%4==0,width:.958+n*7%11*.008,jaw:.906+n*5%9*.02,eye:31+n*3%7*.46,height:1722+n%4,bridge:.88+n*3%5*.045,brow:2.5+n*13%5*.43,lips:23+n%6,beard:[.57,0,.2,.74,.08,.35,.24,.04,.2,.7,.49][n%11]}}function Ma(e,t){let n=t.seed+191,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;e.save(),e.translate(0,512),e.fillStyle=`#fff`,e.fillRect(0,0,498,256),e.save(),e.beginPath(),e.rect(1,1,318,254),e.clip(),e.translate(160,1794.9),e.scale(1.89,-.965);let i=(t,n,r,i,a)=>{e.save(),e.translate(t,n),e.scale(r,i);let o=e.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,a),o.addColorStop(1,a.slice(0,7)+`00`),e.fillStyle=o,e.fillRect(-1,-1,2,2),e.restore()},a=(t,n,r,i,a,o,s,c,l,u)=>{e.beginPath(),e.moveTo(r,i),e.bezierCurveTo(a,o,s,c,l,u),e.strokeStyle=t,e.lineWidth=n,e.stroke()},o=t.lips;e.lineCap=`round`;for(let n of[-1,1]){e.save(),e.scale(n,1);let o=t.height;i(t.eye,o+2,29,19,`#42201b85`),i(t.eye,o-7,20,8,`#823d2144`),i(57,1690,28,20,`#f4431d2d`),i(14,1696,9,21,`#573a222c`),i(24,1674,8,15,`#9a463222`),i(10,1680,13,4,`#3e282457`),a(`#3622264b`,.94,17,o+3,23,o+11,40,o+10,47,o+3),a(`#7e452735`,1.3,19,o-4,24,o-8,34,o-10,41,o-7),a(`#71402742`,1.35,17,1680,25,1677,26,1666,31,1661),a(`#48292975`,1.4,3,1679,7,1677,17,1676,20,1682),i(11,1679,5.1,2.1,`#160e10dc`),i(3,1688,8,5,`#ffc3954d`),i(28,1711,14,5,`#ffe7c839`),e.fillStyle=`#2e2022d2`,e.beginPath(),e.moveTo(11,o+10),e.bezierCurveTo(23,o+10+t.brow,47,o+24,56,o+11),e.bezierCurveTo(39,o+18,23,o+7,11,o+10),e.fill();for(let e=0;e<80;e++){let e=r(),t=12+39*e,n=o+10.1+Math.sin(e*2.6)*4.85+r()*2;a(`#1f111473`,.65,t,n,t+1,n+1,t+2,n+3-5*e,t+4,n+3-4*e)}i(5,1665,2,6,`#763c2440`),e.restore()}i(0,1679,19,6,`#491f1d61`),i(0,1644,22,6,`#5c372957`);for(let t=0;t<5500;t++){let t=160*r()-80,n=1613+r()*181;e.fillStyle=r()<.72?`#7b3a2316`:`#fffdeb41`,e.fillRect(t,n,.4+r()*.75,.37+r()*.6)}if(t.beard>.15){e.save(),e.globalAlpha=t.beard*.52,i(0,1626,78,29,`#352423e3`),i(0,1669,33,9,`#392528a5`);for(let t=0;t<9e3;t++){let t=r()*150-75,n=1604+r()*110,i=Math.abs(t);if(n<1664&&i<o+1&&n>1647)continue;let a=1641+i*i/106+Math.max(0,i-58)*1.21+r()*4;!(i<o+3&&n<1674-i*.087+r()&&n>1664-i*.18&&i>1.2)&&(n>a||i>58+r()*10)||(e.fillStyle=r()>.38?`#251d20b5`:`#140e17d9`,e.fillRect(t,n,.38+r()*.6,.47+r()*.88))}e.restore()}e.fillStyle=`#842f32a6`,e.beginPath(),e.moveTo(-o,1656),e.bezierCurveTo(-13,1658,-8,1665,0,1661),e.bezierCurveTo(8,1665,13,1658,o,1656),e.bezierCurveTo(11,1645,-11,1645,-o,1656),e.fill(),i(0,1652,18,3.55,`#ffc3b286`),a(`#1c0e1889`,1.1,-o,1656,-14,1655,-6,1656,0,1655),a(`#1c0e1897`,1.1,o,1656,14,1655,6,1656,0,1655),e.restore(),e.fillStyle=`#af9074`,e.fillRect(321,0,169,79);let s=e.createRadialGradient(405,40,5,405,40,64);s.addColorStop(0,`#f5e5d0`),s.addColorStop(1,`#ad8878`),e.fillStyle=s,e.fillRect(321,0,169,79);let c=e.createRadialGradient(405,40,4,405,40,25);c.addColorStop(0,`#130d12`),c.addColorStop(.45,`#171215`),c.addColorStop(.51,`#3c2d24`),c.addColorStop(.71,t.seed%5==1?`#706348`:`#65412c`),c.addColorStop(.9,`#38251a`),c.addColorStop(.97,`#150f10`),c.addColorStop(1,`#37282200`),e.fillStyle=c,e.fillRect(379,12,52,56);let l=e.createRadialGradient(397,34,1.5,397,34,6);l.addColorStop(0,`#fff`),l.addColorStop(1,`#f9ffff00`),e.fillStyle=l,e.fillRect(391,28,12,12),e.fillStyle=`#e5ddd5`,e.fillRect(320,80,175,176);for(let t=0;t<5300;t++)e.fillStyle=r()>.5?`#3c302433`:`#20191a46`,e.fillRect(321+r()*172,81+r()*171,r()*1.5+.6,1+r()*2);e.restore()}var Na=e=>(1860-e)*.965;function Pa({f:e,skin:t,line:n,trim:r,loft:i,oval:a,piping:o,patch:s}){let{jaw:c,width:l,eye:u,height:d,hair:f,cut:p}=e,m=[[1608,11,94,34,0],[1610,32,102,20,0],[1617,49,108,4,0],[1628,57,111,-16,0],[1638,61,110,-26,0],[1644,63,109,-36,0],[1650,65,110,-41,0],[1654,66.3,110,-46,0],[1656,67,110,-48,0],[1660,68.2,110.6,-53,0],[1665,69.4,111,-57,0],[1672,71,110,-62,1],[1676,73,110,-65,4],[1679,74,110,-66,9],[1682,75,111,-68,15],[1687,76,112,-70,21],[1693,77,113,-73,20],[1700,78,113,-76,17],[1710,79,113,-79,12],[1716,79,112,-81,11],[d,79,112,-83,9],[d+6,79,113,-84,6],[d+12,80,116,-85,4],[1742,80,118,-86,2],[1750,80,119,-86,0],[1763,80,118,-86,0],[1778,79,115,-84,0],[1797,78,108,-77,0],[1814,73,99,-66,0],[1835,56,78,-47,0],[1849,34,49,-20,0],[1854,11,26,8,0],[1855,1,18,16,0]];function h(t,n,r,i){let a=Math.abs(t),o=ka(a-u,16)*ka(n-d,10.1),s=ka(a-44,19)*ka(n-1702,14),c=ka(a-32,19)*ka(n-1738,7),l=ka(a-13,5.3)*ka(n-1683,5.6),f=ka(t,23)*ka(n-1629,10),p=ka(t,e.lips*.88)*(2.4*ka(n-1652,3.23)+2.2*ka(n-1660,3.1));return r+ka(t,8.6+3.6*ka(n-1687,9))*i*e.bridge+l*10.2-4.8*o+4.4*s+3.7*c+f*2.4+p*1.42}function g(e,t){let n=0;for(;n<m.length-2&&m[n+1][0]<t;)n++;function r([t,n,r,i,a]){let o=e/(n*l),s=Math.sqrt(Math.max(0,1-o*o));return h(e,t,(r+i)/2+(r-i)/2*s**.78,a)}return Aa(r(m[n]),r(m[n+1]),Oa((t-m[n][0])/(m[n+1][0]-m[n][0])))}s(2,48,m.length-1,(e,n,r,i)=>{let[a,o,s,u,d]=m[i],f=r<=34?(r/34-.5)*Math.PI:Math.PI*(.5+(r-34)/14),p=Math.cos(f),g=Math.sin(f),_=o*g*l*Aa(c,1,Oa((a-1630)/62)),v=Math.max(0,-p),y=(s+u)/2+(s-u)/2*(p>0?p**.78:p),b=p>0?h(_,a,y,d):y,x=a+(Math.abs(_)/72)**2.8*14*Oa((1660-a)/48),S=(1-.125*g*g-.09*ka(a-1644,5)*p**4)*(.71+.29*Oa((a-1605)/35)),C=v*Oa((1698-a)/52),w=S*(1-.26*C-.12*ka(Math.abs(_)-69,9)*ka(a-1702,16));return[_*.001,x*.001,(b+5*C)*.001,t,w,r<=34?160+1.89*_:317,512+Na(a),C?[1,C*.28]:null]},!0);for(let e of[-1,1])s(2,12,2,(t,n,r,i)=>{let a=i+2,o=2*t-1,s=e*u+o*15.1,c=Math.max(1e-4,1-o*o)**.74,l=d+.85*o*e+(a===3?0:a===2?-3.6:3.83)*c,f=g(s,l)+1.3+c*(a===3?1.87:.52);return[s*.001,l*.001,f*.001,`#ffffff`,[.58,.86,.36][i],405+o*69,552-(l-d)*4.43]}),s(2,10,1,(t,n)=>{let r=t*2-1,i=e*u+r*15.3,a=d+.85*r*e+Math.max(1e-4,1-r*r)**.74*(3.26+n*1.15);return[i*.001,a*.001,(g(i,a)+2.48)*.001,f,.66]}),a(2,.0108*e,1.679,.1195,.0048,.00145,.0026,`#341d1c`,7,3,e*.19),s(2,14,6,(n,r,i,a)=>{let o=n*Math.PI*2*e,s=Math.cos(o),c=[.012,.24,.53,.65,.79,.93,1][a],u=1.707+Math.sin(o)*.0291*c,d=.015+s*.016*c+(u-1.707)*-.24;return[e*([.078,.079,.08,.084,.087,.082,.068][a]-.006*s*c+.002*Math.sin(o)-.004*Math.sin(o)**2)*l,u,d,t,[.32,.48,.64,.79,1.08,.89,.75][a]]},!0),a(2,.081*l*e,1.704,.022,.0038,.0063,.0038,t,6,4);let _=[.011,.014,.002,.004,.007,.013,.015,.017][p];if(i(2,0,[[1.739,.081,.101,.015],[1.761,.082,.106,.014],[1.783,.083,.106,.014],[1.795,.082,.103,.013],[1.813,.08,.096,.012],[1.826,.077,.087,.012],[1.842,.062,.071,.013],[1.852,.044,.051,.014],[1.858,.023,.028,.014],[1.859,5e-4,5e-4,.014]],f,44,(t,n,r,i,a)=>{let o=p===1||p===4?.012*n*r:p===3?-.006*Math.max(r,0)**8:0,s=ka(Math.abs(n)-.82,.134),c=.044*Math.max(r,0)**.78-.073*Math.max(0,-r)-.012*n*n+o+.009*s*Oa(r*5)-.009*ka(r-.24,.14)+.0016*Math.sin(13*i+e.seed),u=p===0||p===6||p===7,d=p===1||p===4?-1:1,f=u?.0021:95e-5,h=Math.cos((p===3?14:19)*i+a*(u?1.5:.5)*d),g=Oa((a-2)/5);if(t[1]+=c*Math.max(0,1-a*.235)+_*g,a<4){let e=t[1]*1e3,i=0;for(;i<m.length-2&&m[i+1][0]<e;)i++;let o=m[i],s=m[i+1],c=Oa((e-o[0])/(s[0]-o[0])),u=Aa(o[2],s[2],c),d=Aa(o[3],s[3],c),f=.0017+.0015*a;t[2]=((u+d)*.5+(u-d)*.5*(r>0?r**.78:r))*.001+f*r,t[0]=n*(Aa(o[1],s[1],c)*l*.001+f)}t[0]+=.016*d*g*(p===1||p===4),(p===1||p===4)&&(t[1]+=.013*g*Math.max(r,0)*Oa((9-a)/3)),a>0&&a<8&&(t[0]+=n*f*h,t[2]+=r*f*h,t[1]+=f*.68*Math.sin(a*2+i*18)),t[3]*=(1+.19*h)*(a<2?1.8:1.05),a===0&&(t[3]*=1.16)},(e,t,n)=>[323+e*165,763-n*17.7]),p===0||p===6||p===7){let e=p===6?33:27;for(let t=0;t<e;t++){let n=t*2.3999632,r=Math.sqrt((t+.4)/e),a=.071*r*Math.sin(n),o=.015+.084*r*Math.cos(n),s=1.852+_-.04*r*r,c=(p===6?.015:.011)+.003*Math.sin(6.9*t),l=.015-.004*Math.sin(3.6*t);i(2,a,[[s-.01,l,l,o],[s+.004,l*.99,l,o+.003],[s+c*.63,l*.74,l*.8,o+.008],[s+c,l*.32,l*.36,o+.012],[s+c+.001,6e-4,6e-4,o+.012]],f,6,(e,n,r,i,a)=>{e[0]+=.002*a*Math.sin(5.7*t),e[3]*=1.26+.33*Math.sin(i+a)})}}if(e.band){let e=(e,t,n)=>e[1]-=.013*(1-n);o(2,0,1.784,.015,.09,.113,.019,n,e,42);for(let t of[-.008,.008])o(2,0,1.784+t,.015,.0904,.1133,.002,r,e,42)}}var Fa=[[0,.99,0],[0,1.1,0],[0,1.6,.017]];for(let e of[-1,1])Fa.push([e*.219,1.511,0],[e*.219,1.18,0],[e*.219,.89,0],[e*.098,.99,0],[e*.098,.536,0],[e*.098,.092,0]);Fa.push([-.219,.804,0],[.219,.804,0]);var Ia=[`Pelvis`,`Spine`,`Head`,`UpperArm.R`,`Forearm.R`,`Hand.R`,`Thigh.R`,`Shin.R`,`Foot.R`,`UpperArm.L`,`Forearm.L`,`Hand.L`,`Thigh.L`,`Shin.L`,`Foot.L`,`Grip.R`,`Grip.L`],La=Math.PI,Ra=2*La,za=[`#93583b`,`#d5986f`,`#633824`,`#c47f55`,`#9c5637`,`#72402b`,`#b97953`,`#81452d`,`#e1ae88`,`#ba7755`,`#ac6645`],Ba=[[`#1448ae`,`#ffcb3b`,`#ffcf48`,`#eff6ff`,`#1448ae`,`GOLDEN BAY`],[`#fffaf3`,`#d42a41`,`#ad1f39`,`#182640`,`#fffaf3`,`LOS ANGELES`],[`#1849be`,`#f7fbff`,`#ffffff`,`#f2c760`,`#1849be`,`STAMFORD`],[`#c71f36`,`#ffffff`,`#ffffff`,`#7f122b`,`#fefbf9`,`NORTHBANK`],[`#ffcf00`,`#1849be`,`#132763`,`#f7faff`,`#ffc900`,`STAMFORD`],[`#13c3ce`,`#ffffff`,`#113344`,`#fff7e5`,`#1197b6`,`NORTHBANK`]],Va=e=>Math.max(0,Math.min(1,e));function Ha(e,t){let n=Ba[(t?0:e.role===`GK`?4:2)+ +(e.team===1)];return Array.isArray(e.kit)?Array.from({length:8},(t,r)=>e.kit[r]||n[r]):n}function Ua(e,t,n,r,i,a,o){if(typeof document>`u`&&typeof OffscreenCanvas>`u`)return null;let s=typeof OffscreenCanvas==`function`?new OffscreenCanvas(1024,768):document.createElement(`canvas`);s.width=1024,s.height=768;let c=s.getContext(`2d`);c.fillStyle=e[0],c.fillRect(0,0,1024,512);for(let e=0;e<1024;e+=18)c.fillStyle=`#ffffff0b`,c.fillRect(e,0,3,512);ha(e)?Sa(c,e,t,n):Wa(c,e,t,n);let l=typeof OffscreenCanvas==`function`?new OffscreenCanvas(6,10):document.createElement(`canvas`);l.width=6,l.height=10;let u=l.getContext(`2d`);u.fillStyle=`#ffffff12`,u.fillRect(1,2,2,2),u.fillRect(4,7,2,2),u.fillStyle=`#0b142244`,u.fillRect(1,1,2,2),u.fillRect(4,6,2,2),u.fillStyle=`#10182309`,u.fillRect(0,3,6,1),u.fillRect(0,8,6,1),c.fillStyle=c.createPattern(l,`repeat`),c.fillRect(0,0,1024,512),t&&e[5]!==`OFFICIAL`&&Xi(c,a,ha(e)),c.fillStyle=`#fff`,c.fillRect(6,6,10,10),Ma(c,r),wa(c,e,t,n,l),o?(c.imageSmoothingQuality=`high`,c.drawImage(o.image,768,512,256,148)):i&&M(c,i,t,l);let d=new Oe(s);return d.colorSpace=_,d.anisotropy=4,d}function Wa(e,t,n,r){let[i,a,o,s,,c]=t;for(let t=0;t<=1024;t+=512)if(e.fillStyle=s,e.fillRect(t-34,0,68,512),e.fillStyle=a,e.fillRect(t-26,0,52,512),e.fillStyle=i,e.fillRect(t-13,0,26,512),n)for(let n of[-1,1])e.save(),e.translate(t,0),e.scale(n,1),e.beginPath(),e.moveTo(0,32),e.bezierCurveTo(137,51,144,173,25,208),e.lineWidth=13,e.strokeStyle=s,e.stroke(),e.lineWidth=8,e.strokeStyle=a,e.stroke(),e.restore();n||Di(e,t),e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;function l(t,n,r,i,a,c=o,l=s,u=0){e.font=`900 `+i+`px "Arial Black", Impact, sans-serif`,u&&(e.lineWidth=u,e.strokeStyle=l,e.strokeText(t,n,r,a)),e.fillStyle=c,e.fillText(t,n,r,a)}let u=String(r.number??1);if(n){let t=c===`GOLDEN BAY`;if(l(t?`BAY`:c,256,178,t?67:46,270,o,s,t?3:1.5),l(u,256,284,155,172,o,s,6),t){for(let t of[149,363])e.fillStyle=a,e.fillRect(t-18,174,36,4),e.fillRect(t-9,183,18,3);l(c,768,71,17,136,o)}}else l(c,256,206,44,276,o),l(u,256,292,103,124,o,s,2.8);let d=c===`STAMFORD`;if(e.save(),e.translate(343,n?104:116),e.fillStyle=d?`#173ba3`:s,e.strokeStyle=d?`#f9cf5f`:a,e.lineWidth=3,e.beginPath(),e.moveTo(-21,-18),e.quadraticCurveTo(0,-23,21,-18),e.lineTo(20,0),e.quadraticCurveTo(20,14,0,24),e.quadraticCurveTo(-20,14,-20,0),e.closePath(),e.fill(),e.stroke(),l(d?`S`:c[0],0,1,30,25,d?`#fffdf6`:c===`GOLDEN BAY`?i:a),d){e.fillStyle=`#f9cf5f`;for(let t of[-10,0,10])e.save(),e.translate(t,t?-26:-29),e.rotate(La/4),e.fillRect(-2,-2,4,4),e.restore()}e.restore(),e.save(),e.translate(147,112),e.transform(1,0,-.35,1,0,0),e.fillStyle=o,e.fillRect(0,0,21,7),e.fillRect(25,0,9,7),e.fillRect(0,10,15,5),e.restore(),l((r.name||`RIVAL`).toUpperCase(),768,125,41,264),l(u,768,265,236,249,o,s,6),e.fillStyle=s,e.fillRect(320,427,58,21),e.fillStyle=a,e.fillRect(324,431,11,13),e.fillStyle=i,e.fillRect(339,431,33,3),e.fillRect(339,438,20,3)}function Ga(e){return e.map(e=>Array.from({length:16},(t,n)=>{let r=La*(n/8-.5),i=0;for(let t=0;t<5;t++)i+=e[2*t]*Math.cos((t+1)*r)+e[2*t+1]*Math.sin((t+1)*r);return .001*i/Math.sqrt(1+i*i/12544)}))}var Ka=Ga(mi),qa=Ga(fi),Ja=(e,t,n)=>e[(n<0?8-t:t)&15];function Ya(e,t,n,r,i){let a=e[t];return[n+(a[0]*.001-n)*i,r+(a[1]*.001-r)*i]}var Xa=(e,t,n,r)=>e.map(([e,i,a,...o],s)=>r[s-n]?[e,...Ya(t,s-n,i,a,r[s-n]),...o]:[e,i,a,...o]);function Za(e,t,n,r,i,a,o){let s=[],c=[],l=[],u=[],d=[],f=[],m=[],[h,g,_,v,y]=n,x=t?[.93,.96,1,1.038,1.072][(e.slot??e.id)%5]:e.role===`GK`||e.role===`CB`?1.028:e.role===`ST`?1:.95,S=(e.id??0)+11*(e.clubId||0),C=Math.sin(S*2.4),w=Math.cos(S*1.754+1.1),T=1+(x-1)*.64+.021*C,E=(t?-.013:.02)+(x-1)*.48+.033*w,D=.036*w+(x-1)*.3+(t?-.01:.004),O=(t?.017:-.017)+.036*Math.sin(S*1.78+1)+(x-1)*.73,k=(e,n)=>t?.042*Math.max(0,n)**1.2:.038*Math.max(0,n)**1.85*(1-.58*Math.abs(e)),A=(e,t)=>(n,r)=>[772+247*n,764-98*Va((r-e)/(t-e))],ee=new z,te=new Map;function ne(e){return te.has(e)||te.set(e,new z(e)),te.get(e)}function j(e,t,n,r,i,a,o,l=.011,p=.986){s.push(e,t,n),ee.copy(ne(a)).multiplyScalar(o),c.push(ee.r,ee.g,ee.b),u.push(r,i?i[0]:0,0,0),d.push(1-(i?i[1]:0),i?i[1]:0,0,0),f.push(l,p)}function re(e,t,n){for(let r=0;r<n-1;r++)for(let n=0;n<t;n++){let i=e+r*(t+1)+n,a=i+t+1;l.push(i,i+1,a,a,i+1,a+1)}}function ie(e,t,n,r,i=!1){let a=s.length/3;for(let a=0;a<=n;a++){i&&m.push([s.length/3,s.length/3+t]);for(let i=0;i<=t;i++){let[o,s,c,l,u=1,d=11,f=11,p]=r(i/t,a/n,i,a);j(o,s,c,e,p,l,u,d/1024,1-f/768)}}re(a,t,n+1)}function M(e,t,n,r,i=12,a,o=!1){let c=s.length/3;for(let c=0;c<n.length;c++){let[l,u,d,f=0,p=r,h,g=1,_=0]=n[c];m.push([s.length/3,s.length/3+i]);for(let n=0;n<=i;n++){let s=n/i*Ra-La/2,m=Math.sin(s),v=Math.cos(s),y=[t+_+u*m,l,f+d*v,g];a&&a(y,m,v,s,c,n);let b=typeof o==`function`?o(n/i,l,c,y):null,x=b?b[0]/1024:o?n/i:void 0,S=b?1-b[1]/768:o?(1+2*Va((l-.99)/.62))/3:void 0;j(y[0],y[1],y[2],e,y[5]||h,y[4]||p||r,y[3],x,S)}}re(c,i,n.length)}function N(e,t,n,r,i,a,o,c,l=8,u=5,d=0){let f=s.length/3;for(let f=0;f<=u;f++){let p=(f/u-.5)*La,h=Math.cos(p),g=Math.sin(p);m.push([s.length/3,s.length/3+l]);for(let s=0;s<=l;s++){let u=s*Ra/l,f=Math.sin(u)*h*i,p=g*a,m=Math.cos(u)*h*o;j(t+f*Math.cos(d)-p*Math.sin(d),n+p*Math.cos(d)+f*Math.sin(d),r+m,e,null,c,.94+.06*g)}}re(f,l,u+1)}function P(e,t,n,r,i,a,o,s,c,l=16){M(e,t,[[n-o*.5,i,a,r],[n+o*.5,i,a,r]],s,l,c)}let ae=[],I=[[1.004,.165,.112,0,null,[0,.96],.81],[1.025,.168,.115,0,null,[0,.86]],[1.062,.171,.119,0,null,[0,.67]],[1.095,.175,.123,.002,null,[0,.495],.98],[1.116,.174,.123,.004,null,[0,.394]],[1.139,.169,.12,.004,null,[0,.27],.97],[1.168,.165,.117,.005,null,[0,.13]],[1.195,.16,.115,.005,null,null,.99],[1.235,.16,.116,.003],[1.291,.17,.121,.001],[1.354,.19,.127,-.002],[1.405,.204,.134,-.002],[1.449,.212,.14,-.002],[1.49,.216,.134,-.002],[1.516,.218,.117,.001],[1.556,.201,.109,.002],[1.577,.144,.091,.004],[1.597,.079,.077,.01]],L=Yi(n,t,C,w,O);M(1,0,I,`#ffffff`,36,(n,r,i,a,o,s)=>{L(n,r,i,o,s,I[o][1],I[o][2]);let c=Math.max(0,1-Math.abs(12-o)/2.7),l=Math.max(0,i)**36,u=Math.max(0,-i),d=Math.max(0,i),f=Va(1-Math.abs(o-14)/3.5),p=Va(1-Math.abs(o-6)/6.4),m=u**2*Va(1-Math.abs(Math.abs(r)-.52)/.42)*f,h=Math.abs(r)**3*Va((o-10)/4)*(1-Va((o-15)/2));if(n[0]*=1+(T-1)*Va((o-7)/4)+D*p,n[2]*=1+(x-1)*Va((o-7)/5)*.81+D*.54*p,n[2]+=c*(.006*d-.009*l)-.011*m+.0045*u**14*f+.006*u**2*p-.003*d*f,n[1]-=.01*h+.003*u*f,n[3]*=1-.07*u**14*f-.048*h+.03*m,Hi(n,r,i,a,o,t,e.id),n[3]*=1-.075*c*l-.08*(o===11)*Math.max(i,0),o>12&&o<17&&Math.abs(r)>.56){let e=(t?.29:.43)*Va((o-12)/2)*Math.abs(r)**4*(o===16?.54:1);n[5]=[r<0?3:9,e]}o>=14&&(n[1]-=k(r,i)*[.31,.76,.95,1][o-14]),t&&o>=14&&o<=16&&(n[1]+=.008*(1-d**3)*Math.abs(r)**2)},!0),M(1,0,[[1.546,.088,.081,.004],[1.581,.075,.071,.009],[1.608,.064,.063,.012,null,[2,.09]],[1.638,.059,.062,.012,null,[2,.44]],[1.663,.058,.064,.012,null,[2,.78]],[1.69,.057,.059,.017,null,[2,.95]]],r,24,(e,t,n,r,i)=>{let a=Math.max(0,1-Math.abs(Math.abs(t)-.42-.12*i)*5)*Math.max(0,n);e[0]*=T,e[2]+=.006*a-.007*Math.max(0,-n)*Va(i/3),e[3]*=.96+.12*a-.26*Math.max(0,n)**2*Va(i/2)-.14*Va(i/3)}),M(1,0,[[1.577,.111,.084,.009,v],[1.589,.109,.086,.009,v],[1.59,.108,.086,.009,g],[1.599,.079,.079,.01,g],[1.601,.075,.076,.01,v]],v,32,(e,t,n)=>e[1]-=k(t,n)),Pa({f:i,skin:r,line:g,trim:v,loft:M,oval:N,piping:P,patch:ie});for(let i of[-1,1]){let c=i<0?3:9,f=c+1,_=c+2,b=c+3,x=c+4,S=c+5,w=i<0?15:16,k=t&&(e.id+i+7)%5==0,ee=t&&e.id%3==1,te=k?n[6]===`town`?h:`#f0f1f5`:r,ne=i*.219;M(f,ne,Xa([[.889,.0305,.0305,0,null,[_,.72]],[.906,.031,.033,0,null,[_,.34]],[.956,.033,.038],[1.022,.041,.044,0],[1.085,.049,.05,.004],[1.124,.051,.051,.003],[1.158,.046,.048,-.001,null,[c,.21]],[1.18,.044,.048,-.005,null,[c,.5]],[1.206,.046,.05,-.006,null,[c,.83]],[1.244,.052,.055,-.004,null,[c,1]],[1.304,.059,.066,0,null,[c,1]],[1.354,.06,.068,.002,null,[c,1]],[1.401,.059,.065,-.003,null,[c,1]],[1.456,.069,.08,-.004,null,[c,1]],[1.488,.073,.081,-.002,null,[c,1]],[1.518,.068,.073,0,null,[c,1],1,-i*.002],[1.541,.052,.056,0,null,[c,1],1,-i*.012],[1.56,3e-4,3e-4,0,null,[c,1],1,-i*.027]].slice(0,t?18:12),pi,1,[.19,.31,.69,.74,.83,.67,.61,.49,.48,.62,.61,.43,.56]),te,16,(e,t,n,r,a,o)=>{let s=Math.max(0,t*i),c=Math.max(0,-t*i),l=Math.max(0,n),u=Math.max(0,-n),d=[.14,.56,.97,1,.72,.31,0][a-11]||0,f=[.19,.8,1,.82,.38,.08][a-8]||0,p=[.12,.52,.89,1,.72,.48,.18][a-7]||0,m=[.11,.45,.77,1,.82,.39,.08][a-1]||0,h=[.43,1,.52][a-6]||0,g=a>=1&&a<=13?Ja(qa[a-1],o,i):0,_=s**6*(.7*f+.54*m),v=s**3*l**2*(.8*f+d*.55),y=l**3*f,b=s**3*l*m,x=1+O*Va((a-1)*.35)+g*.89;e[0]=ne+(e[0]-ne)*x+i*(.005*d-.005*_-.003*f+.004*m+.005*b),e[2]=e[2]*x+.008*y-.007*u**3*p-.004*u*m-.002*d*u-.003*h*u**6,e[3]*=1+.078*y+.054*d+.039*b-.11*c**3-.12*_-.25*v+.42*g-.054*h*l**3,e[1]-=.009*d*s**2},k?A(.876,1.577):!1),t||(M(c,ne,[[1.311,.062,.074,0,null,null,.8],[1.316,.07,.078],[1.331,.073,.08],[1.403,.074,.084],[1.432,.076,.088],[1.467,.08,.092,-.002],[1.499,.077,.092,-.003,null,[1,.09]],[1.527,.069,.086,-.003,null,[1,.22],1,-i*.007],[1.546,.058,.074,-.003,null,[1,.46],1,-i*.018],[1.557,.047,.061,0,null,[1,.67],1,-i*.032],[1.564,.025,.04,0,null,[1,.9],1,-i*.054],[1.562,.009,.013,0,null,[1,1],1,-i*.071]],h,20,(e,t,n,r,a)=>{let o=Va(1-Math.abs(7-a)*.26);if(e[1]-=o*(.015*Math.max(0,t*i)+.0035),e[0]+=t*(T-1)*.055*o,e[3]*=1-.061*Math.max(0,-t*i)**3,a>2&&a<9){let i=.0028*Math.sin(7*r+a*.84);e[0]+=t*i,e[2]+=n*i,e[3]*=1+i*19}},A(1.31,1.57)),P(c,ne,1.328,0,.074,.081,.017,g,void 0,20),P(c,ne,1.345,0,.075,.082,.006,v,void 0,20)),(ee||k||e.role===`GK`)&&M(f,ne,[[.909,.032,.034,0,null,[_,.3]],[.912,.035,.036,0,null,[_,.26]],[.952,.038,.041],[.955,.035,.038]],ee?g:v,16,void 0,A(.909,.955)),Ea({p:e,skin:r,kit:n,wrist:_,grip:w,x:ne,s:i,loft:M,patch:ie});let re=.098*i,N=n[7]||(t?`#f8f8fc`:e.kit||e.role===`GK`?y:e.team===0?`#fafcff`:h),F=t||e.kit||e.role===`GK`||e.team===1?g:h,I=t?.274:.489,L=Xa([[.186,.04,.045,-.006],[.258,.043,.052,-.007],[.333,.055,.064,-.014],[.375,.061,.07,-.016],[.432,.06,.068,-.012],[.485,.054,.056,-.003],[.505,.056,.062,.006,null,[b,.19]],[.536,.059,.069,.008,null,[b,.5]],[.563,.061,.067,.007,null,[b,.78]],[.59,.066,.073,.004,null,[b,.93]],[.64,.072,.081,0,null,[b,1]],[.708,.081,.099,.008,null,[b,1]],[.747,.083,.102,.005,null,[b,1]]],hi,0,[.22,.48,.59,.72,.59,.3,.35,.57,.61,.67,.43,.27,.19]);function oe(e){let t=0;for(;t<L.length-2&&L[t+1][0]<e;)t++;let n=L[t],r=L[t+1],i=Va((e-n[0])/(r[0]-n[0]));return[t,i,n[1]+(r[1]-n[1])*i,n[2]+(r[2]-n[2])*i,n[3]+(r[3]-n[3])*i]}let se=(e,t,n,r,a,o)=>{let s=e[1];if(s<.18)return;let[c,l]=oe(s),u=Ja(Ka[c],o,i)*(1-l)+Ja(Ka[c+1],o,i)*l,d=Math.max(0,i*t),f=Math.max(0,-i*t),p=Math.max(0,n),m=Math.max(0,-n),h=(e,t)=>{let n=Va(1-Math.abs(s-e)/t);return n*n*(3-2*n)},g=h(.382,.13),_=h(.365,.108)*f**2,v=h(.411,.104)*d**2,y=h(.676,.148),b=h(.604,.082)*f**2*p,x=h(.535,.051)*p**5,S=h(.359,.161)*p**10,C=1+u*.82+E*(.84*g+y);e[0]=re+(e[0]-re)*C+i*(.004*v-.005*_-.008*b+.004*d*y-.0019*g),e[2]=e[2]*C+.0035*x+.0023*S+.004*p**3*y+.005*b-.004*m*(.33*g+_+v),e[3]*=1+.34*u-.071*m**5*g-.072*d**7*y+.05*x+.06*S+.08*b-.076*h(.494,.028)*p};M(x,re,L.slice(t?0:4),e.id%4==0&&t&&i>0?n[6]===`town`?h:`#152131`:r,16,se);let ce=(e,t)=>{let[,,n,r,i]=oe(e);return[e,n+t,r+t,i]},le=o&&(o.id===`triples`||o.id===`vans`),ue=o?[[.057,le?.024:.031,.034,.002,null,[S,.97],.65],[.081,le?.031:.035,le?.036:.039,0,null,[S,.91],.79],[.104,.036,.041,0,null,[S,.74],.92],[.129,.038,.042,-.002,null,[S,.45],.97],[.16,.042,.046,-.004,null,[S,.08]],[.183,.046,.05,-.005],ce(.195,.004)]:[[.087,.041,.047,0,null,[S,.35]],[.128,.043,.047],[.162,.044,.047,-.004],[.183,.046,.05,-.005],ce(.195,.004)];if(!t)for(let e of[.258,.333,.375,.432])ue.push(ce(e,.004));ue.push(ce(I-.042,.004),ce(I-.006,.005),ce(I,.004)),M(x,re,ue,N,16,se,A(.087,I));for(let e of[.014,.031]){let t=I-e;M(x,re,[ce(t-.0045,.0064),ce(t+.0045,.0064)],F,16,se)}let de=t?.661+.012*C:.711+.009*C;function R(e,n,r,a,o){let s=Va(1-(e[1]-de)/.36),c=Math.max(0,n*i)**8,l=Math.sin(a*3+i*2.1+C+(e[1]-de)*7),u=Va((e[1]-de)/.09),d=u*r*r*Math.sin(10*a+2*l+u*1.3),f=.0023*Math.cos(7*a+i*l)+.003*l*s+.002*c+.0035*d;Zi(e,n,r,i,de,t,E,C),e[0]+=n*f+i*s*.004+n*(.005*E+.055*D)*(1-s),e[2]+=r*f-.009*Va(1-Math.abs(e[1]-.95)/.16)*Math.max(0,-r),e[1]+=s*(.011*r+.014*c+.003*l),e[3]+=f*13-.09*Math.max(0,-n*i)**7}let fe=s.length/3,z=[761,761,717,653,617,595,571,553,543,538,523,518,517],pe=[[.875,.204,.135,.14],[.915,.201,.14,.38],[.958,.194,.139,.65],[.99,.185,.132,.88],[1.008,.179,.13,.99],[1.015,.182,.132,1],[1.045,.181,.13,1],[1.05,.179,.129,1],[1.052,.162,.108,1]],me=[[de-.001,.079,.094],[de,.096,.113],[de+.043,.096,.115],[.799,.1,.121]];for(let e=0;e<4+pe.length;e++){let[t,n,r,a]=e<4?me[e]:pe[e-4],o=fe+e*25;(e<=4||i<0)&&m.push([o,o+24]);for(let s=0;s<=24;s++){let c=s*Ra/24-La/2,f=Math.sin(c),p=Math.cos(c),h=s/24,g=[re+n*f,t,r*p,e===0?.64:1],_=i<0?Math.abs(s-12):Math.min(s,24-s),v=_===0?0:Math.sign(p),y=null;if(e<4)R(g,f,p,c,e);else{let c=La*(12-Math.max(1,_))/22,l=_>1?Math.cos(c):0,u=v*Math.sin(c),d=Va(1-Math.abs(e-5)/3),p=Va((3-_)/2),h=Va((e-4)/4),b=.003*d*Math.cos(4*c+C+.68*e)*l;if(g[0]=i*l*(n*(1+D*(.23+.36*h))+b),g[1]=t-.008*d*(1-l*l)-.002*u,g[2]=u*(r*(1+.33*D)+b)-.009*d,e===4){let e=1-Va((_-1)/5);g[0]=g[0]*.67+.33*i*.103*(1+f*i),_<=1&&(g[0]=0),g[2]*=1-.52*e,g[1]-=.014*e}if(_===0&&(g[0]=g[2]=0,g[1]=.849),u<0&&(g[2]-=.008*d*(1-p)),Qi(g,u,l,e,i,E),g[3]*=1+b*8-.106*p*d,y=[0,a+(1-a)*p],e>=8&&(y=[0,1]),_===1){let t=e*2+ +(u<0);i<0?ae[t]=o+s:m.push([ae[t],o+s])}}let x=i<0?505+h*256:633+Math.abs(h-.5)*256,S=z[e];if(j(g[0],g[1],g[2],b,y,`#ffffff`,g[3],x/1024,1-S/768),e>=8){let e=Va((t-1.004)/.058)*.31;u[u.length-2]=1,d[d.length-3]=1-e,d[d.length-2]=e}if(e>0&&s<24){if(e>4&&(i<0?s===11||s===12:s===0||s===23))continue;let t=o+s;l.push(t-25,t-24,t,t,t-24,t+1)}}}let he=!ha(n)&&n[5]===`NORTHBANK`&&e.role!==`GK`?h:g;if(P(b,re,de+.017,0,.101,.117,.018,he,R,24),P(b,re,de+.035,0,.101,.117,.006,v,R,24),o){let e=s.length/3,n=re<0?-1:1;for(let e=0,t=0;e<o.pos.length;e+=3,t+=2){let r=o.pos[e+1];j(re+n*o.pos[e],r,o.pos[e+2],S,null,`#ffffff`,.86+.14*Va(r/.038),(769+254*o.uv[t]/65535)/1024,1-(513+146*o.uv[t+1]/65535)/768)}for(let t=0;t<29;t++)m.push([e+t*25,e+t*25+24]);for(let t=0;t<o.ids.length;t+=3){let r=e+o.ids[t],i=e+o.ids[t+1],a=e+o.ids[t+2];n<0?l.push(i,r,a):l.push(r,i,a)}if(!t)for(let e of[-.052,-.018,.068,.104,.134])for(let t of[-.021,.021])M(S,re+t,[[.002,0,0,e],[.003,.005,.006,e],[.025,.008,.009,e]],p(!1,o.id).sole,6)}else a?(t?fa:ia)({p:e,kit:n,foot:S,lx:re,loft:M,patch:ie,model:a,shoe:a.base,mark:a.accent,midsole:a.foam,outsole:a.sole}):Ta({p:e,basket:t,kit:n,foot:S,lx:re,loft:M,patch:ie})}let oe=new ue;oe.setAttribute(`position`,new b(s,3)),oe.setAttribute(`color`,new b(c,3)),oe.setAttribute(`uv`,new b(f,2)),oe.setAttribute(`skinIndex`,new Ae(u,4)),oe.setAttribute(`skinWeight`,new b(d,4)),oe.userData.fitId=o?.id,oe.setIndex(l),oe.computeVertexNormals();let se=oe.attributes.normal,ce=new F,le=new F;for(let[e,t]of m)ce.fromBufferAttribute(se,e).add(le.fromBufferAttribute(se,t)).normalize(),se.setXYZ(e,ce.x,ce.y,ce.z),se.setXYZ(t,ce.x,ce.y,ce.z);return oe}function Qa(e,t,n){let r=Ha(e,t);(r[5]===`OFFICIAL`||e.name===`Official`)&&(n=void 0);let i=r[5]===`OFFICIAL`||e.name===`Official`?void 0:p(t,e.shoeId),a=za[(e.id+(e.clubId||0)*3+(t?0:4))%za.length],o=ja(e,t),s=Ua(r,t,e,o,i,a,n),c;try{c=Za(e,t,r,a,o,i,n);let l=new G({map:s,bumpMap:s,bumpScale:45e-5,vertexColors:!0,roughness:.74});return{geometry:c,material:l,dispose(){s?.dispose(),c.dispose(),l.dispose()}}}catch(e){throw s?.dispose(),c?.dispose(),e}}function $a(e,t,n){let r=Qa(e,t,n),i=new C(r.geometry,r.material),a=Fa.map((e,t)=>{let n=new Me;return n.position.fromArray(e),n.name=Ia[t],i.add(n),n}),o=new h(a);return i.bind(o),i.castShadow=!0,i.receiveShadow=!0,i.boundingSphere=new Ge(new F(0,1,0),1.7),{mesh:i,bones:a,replaceOutfit(e){let t=r;r=e,i.geometry=e.geometry,i.material=e.material,t.dispose()},dispose(){o.dispose(),r.dispose()}}}var{sin:eo,cos:to,PI:no,sqrt:ro,max:Y,min:io}=Math,ao=2*no,oo=e=>Y(0,io(1,e)),so=e=>oo(e)**2*(3-2*oo(e)),X=(e,t,n)=>so((e-t)/(n-t)),Z=(e,t,n,r,i)=>X(e,t,n)*(1-X(e,r,i)),Q=(e,t,n)=>e+(t-e)*n,co=e=>Y(-1,io(1,e)),lo=e=>Math.atan2(eo(e),to(e)),uo=(e,t,n,r)=>Q(e,t,1-Math.exp(-n*r));function fo(e,t,n,r,i,a=0,o=0){let s=oo((e-t)/(n-t));return Q(r,i,s*s*(3-2*s))+(n-t)*s*(1-s)*((1-s)*a-s*o)}var po=e=>.092*to(e)+Y(.201*eo(e),-.085*eo(e));function mo(e,t,n){let r=.056,i=.8417,a=e+t*t;return ro(Y(1e-4,(.8977-(n&&a>i*i?n*r*Math.exp((i-ro(a))/r):0))**2-t*t))}var ho=e=>!e||e===`sprint`,go=()=>({planted:!1,landed:!1,wx:0,wz:0,rot:0,dx:0,dz:0,dr:0,release:0,pivot:0}),_o=[3,6,9,12],vo=F,yo=new vo,bo=new vo,xo=new vo,So=new Ce,Co=new vo,wo=new vo,To=new vo,$=new vo,Eo=new vo,Do=new vo,Oo=new vo(0,1,0),ko=new vo(1,0,0),Ao=new d,jo=new d,Mo=new t;function No(e,t,n,r){e.setFromEuler(Mo.set(t,n,r,`YXZ`))}var Po=[[0,-.026,0,.026],[-.021,-.054,0,.021],[.021,-.054,0,.021],[-.024,-.078,0,.018],[.024,-.078,0,.018],[0,-.074,0,.02],[-.047,-.064,-.016,.014],[-.053,-.086,-.026,.01]],Fo=[];for(let e=0;e<4;e++)for(let t of[.39,.88])Fo.push([(1.5-e)*(.0203+.009*t),-[.063,.078,.085,.079][e]*t,-.012*t,.0095]);var Io=new vo,Lo=new vo,Ro={blue:[[6.6,5.1,6.6],[3.8,6.4,7.5],[7.3,4,5.7],[2.6,.5,3.2]],evo:[[13,10.6,12.2],[9.8,9.3,9.6],[14.2,11.2,13.1],[1.7,-1,.5]],scan:[[-1.6,-2.2,.7],[4.2,3.7,3.6],[1,-.5,2.1],[3.7,2.8,5.6]]};function zo(e,t,n,r,i){let a=Ro[e]?.[n?1:r?2:i?3:0];if(!a)return 0;let o=t*1.86;return .001*(o<1.86?Q(a[0],a[1],oo((o-1.63)/.23)):Q(a[1],a[2],oo((o-1.86)/.16)))}function Bo(e){let{position:t,skinIndex:n}=e.geometry.attributes,r=[];for(let e=0;e<t.count;e++)n.getX(e)===8&&r.push(t.getX(e)+.098,t.getY(e)-.092,t.getZ(e));return new Float32Array(r)}var Vo=new Ce;function Ho(e,t,n,r,i,a,o){let s=t[n+2],c=s.position,l=c.x-r.x,u=c.y-r.y,d=c.z-r.z;if(d<-.333||d>.089||Math.abs(l)>.194||u>.312)return;let f=.0121,p=Vo.makeRotationFromQuaternion(s.quaternion).elements,m=0,h=n===6?1:-1;for(let t=0;t<e.length;t+=3){let n=h*e[t],r=e[t+1],s=e[t+2],c=(l+p[0]*n+p[4]*r+p[8]*s)*i;if(c*c>=f)continue;let g=(u+p[1]*n+p[5]*r+p[9]*s)*a,_=(d+p[2]*n+p[6]*r+p[10]*s)*a;if(c*c+g*g+_*_>=f)continue;let v=o?ro(f-c*c-_*_)-g:ro(f-c*c-g*g)+_;m=Y(m,v)}m<1e-4||($.copy(c),o?$.y+=io(.086,m/a):$.z-=io(.15,m/a),Eo.subVectors(t[n+1].position,t[n].position),Go(t,n,.454,.444,$,Eo))}function Uo(e,t,n,r,i,a){let o=t===3?-1:1,s=e[t+2],c=e[o<0?15:16];if(!(s.position.distanceToSquared(n)>.142))for(let l=0;l<2;l++){let l=1/0;for(let e=0;e<2;e++){let t=e?c:s,a=e?Fo:Po;for(let e=0;e<a.length;e++){let s=a[e];Io.set(o*s[0],s[1],s[2]).applyQuaternion(t.quaternion).add(t.position).sub(n);let c=Math.sqrt((Io.x*r)**2+(Io.y**2+Io.z**2)*i**2),u=c-.12-s[3]*i;u<l&&(l=u,Lo.copy(Io).multiplyScalar(1/Y(.008,c)))}}if(l>0&&(!a||l>.11)||Math.abs(l)<.001)break;$.copy(s.position).addScaledVector(Lo,l<0?-l:-io(.058,l)*a),Eo.subVectors(e[t+1].position,e[t].position),Go(e,t,.331,.29,$,Eo),c.position.set(0,-.086,0).applyQuaternion(s.quaternion).add(s.position)}}function Wo(e,t,n=0){yo.copy(t).normalize().negate(),bo.set(1,n,0).addScaledVector(yo,-yo.x-yo.y*n),bo.lengthSq()<.001&&bo.set(0,1,0).addScaledVector(yo,-yo.y),bo.normalize(),xo.crossVectors(bo,yo),e.setFromRotationMatrix(So.makeBasis(bo,yo,xo))}function Go(e,t,n,r,i,a){let o=e[t],s=e[t+1],c=e[t+2];Co.subVectors(i,o.position);let l=Co.length();l<1e-6?Co.set(0,-1,0):Co.multiplyScalar(1/l),l=Y(Math.abs(n-r)+.001,io(n+r-15e-5,l));let u=(n*n-r*r+l*l)/(2*l);wo.copy(a).addScaledVector(Co,-Co.dot(a)),wo.lengthSq()<1e-5&&(Math.abs(Co.y)<.9?wo.copy(Oo).addScaledVector(Co,-Co.y):wo.set(0,0,1).addScaledVector(Co,-Co.z)),wo.normalize(),s.position.copy(o.position).addScaledVector(Co,u).addScaledVector(wo,ro(Y(0,n*n-u*u))),c.position.copy(o.position).addScaledVector(Co,l),Wo(o.quaternion,To.subVectors(s.position,o.position)),Wo(s.quaternion,To.subVectors(c.position,s.position))}function Ko(e,t,n){let r=e.geometry,i=r.attributes,{position:a,skinIndex:o,skinWeight:s}=i,c=a.count,l=new Map,u=[],f=new Uint8Array(c);for(let e=0;e<c;e++){let t=o.getX(e),r=t>=9?1:-1,i=a.getX(e),c=a.getY(e),d=a.getZ(e),p=.219*r,m=.098*r,h=-1,g=0,_=0,v=0;if((t===4||t===10)&&Math.abs(c-1.18)<.074){if(!s.getY(e)&&Math.abs(c-1.18)<.046){f[e]=1;continue}h=t-1,_=1.18,v=p,g=X(c,1.112,1.25);let n=1-oo(Math.abs(c-_)/.069);a.setXYZ(e,p+(i-p)*(1+.066*n),c,d*(1+.05*n)-.003*n)}else if((t===7||t===13)&&c>.479&&c<.607){h=t-1,_=.536,v=m,g=X(c,.455,.619);let n=(1-oo(Math.abs(c-_)/.062))*Y(0,d/.082);a.setXYZ(e,m+(i-m)*(1+.042*n),c,d+.004*n)}else if((t===7||t===13)&&c<.165)h=t+1,_=.092,v=m,g=1-X(c,.048,.161),a.setXYZ(e,m+(i-m)*1.035,c<.09?c-.01:c,d*1.041);else if((t===4||t===10)&&c>1.439){let n=X(c,1.452,1.574),l=1-X((i-p)*r,-.066,.033),u=n*(.24+.65*l);a.setXYZ(e,i-r*n*(.009+.014*l),c+.012*n,d*(1+.105*n)),o.setXYZW(e,t,t-1,1,0),s.setXYZW(e,0,1-u,u,0)}else if((t===3||t===9)&&c>1.42){let n=X(c,1.421,1.57),l=1-X((i-p)*r,-.065,.042),u=Y(s.getY(e),n*(.15+.58*l));o.setXYZW(e,t,1,0,0),s.setXYZW(e,1-u,u,0,0),a.setXYZ(e,i-r*n*.012,c+.009*n,d)}else if(t===1&&c>1.402&&Math.abs(i)>.136&&c<1.58){let t=X(Math.abs(i),.136,.214),r=i<0?-1:1,l=t*X(c,1.417,1.531),u=Q(n?.22:.29,n?.475:.52,l)*l;o.setXYZW(e,1,r===1?9:3,0,0),s.setXYZW(e,1-u,u,0,0),a.setXYZ(e,i+.009*r*t,c+.011*l,d)}if(h<0){u.push(e);continue}let y=t*1e5+h*1e3+Math.round(c*1e3),b=l.get(y);b||(b={child:t,parent:h,share:g,cx:v,cy:_,indices:[]},l.set(y,b)),b.indices.push(e),o.setXYZW(e,t,0,0,0),s.setXYZW(e,1,0,0,0)}let p=Array.from(l.values()),m=[],h=[],g=new Map,_=[];for(let e=0;e<p.length;e++){let t=p[e],n=p[e+1],r=t.indices.length;if(m.push(t),!n||t.cy<.5||t.child!==n.child||t.cy!==n.cy||r!==n.indices.length||t.indices[0]+r!==n.indices[0])continue;let i=[];for(let e=0;e<r;e++){let a=t.indices[e],o=n.indices[e],s=c+_.length;e<r-1&&g.set(a,s),_.push([a,o]),i.push(s)}m.push({...t,share:.5*(t.share+n.share),indices:i})}let v=new Uint16Array(c+_.length);for(let e of m)e.start=h.length*3,h.push(...e.indices),e.end=h.length*3,delete e.indices;let y=h.length*3;for(let e of u)h.push(e);for(let e=0;e<h.length;e++)v[h[e]]=e;for(let[e,t]of Object.entries(i)){let{array:n,itemSize:i}=t,a=new n.constructor(i*h.length);for(let e=0;e<h.length;e++){let t=h[e],r=_[t-c];for(let o=0;o<i;o++)a[e*i+o]=r?.5*(n[r[0]*i+o]+n[r[1]*i+o]):n[t*i+o]}r.setAttribute(e,new Fe(a,i))}let b=r.index.array,x=[];for(let e=0;e<b.length;e+=3){if(f[b[e]]||f[b[e+1]]||f[b[e+2]])continue;let t=b[e],n=b[e+2],r=g.get(t);if(r!==void 0&&b[e+1]===t+1&&_[r-c][1]===n&&b[e+3]===n&&b[e+4]===t+1&&b[e+5]===n+1){for(let[e,i]of[[t,r],[r,n]])x.push(v[e],v[e+1],v[i],v[i],v[e+1],v[i+1]);e+=3}else x.push(v[t],v[b[e+1]],v[n])}r.setIndex(x);let S=i.position,C=i.normal,w=i.uv,T=[];for(let e=0;e<S.count;e++){let t=w.getX(e)*1024,n=(1-w.getY(e))*768;i.skinIndex.getX(e)===2&&t>330&&t<480&&n>528&&n<576&&T.push(e)}w.setUsage(V);let E=T.map(e=>[e,w.getX(e),w.getY(e)]),D=0,O=0;S.setUsage(V),C.setUsage(V);let k=S.array.slice(0,y),A=C.array.slice(0,y),ee=new d,te=new d,ne=new vo;return function(e,n){if(T.length&&(Math.abs(e-D)>.025||Math.abs(n-O)>.025)){for(let[t,r,i]of E)w.setXY(t,r-e*10/1024,i+n*8/768);w.clearUpdateRanges(),w.addUpdateRange(2*T[0],2*(T.at(-1)-T[0]+1)),w.needsUpdate=!0,D=e,O=n}for(let{child:e,parent:n,share:r,cx:i,cy:a,start:o,end:s}of m){ee.copy(t[e].quaternion).invert().multiply(t[n].quaternion),te.identity().slerp(ee,r);for(let e=o;e<s;e+=3)ne.set(k[e]-i,k[e+1]-a,k[e+2]).applyQuaternion(te),S.array[e]=i+ne.x,S.array[e+1]=a+ne.y,S.array[e+2]=ne.z,ne.fromArray(A,e).applyQuaternion(te).toArray(C.array,e)}for(let e of[S,C])e.clearUpdateRanges(),e.addUpdateRange(0,y),e.needsUpdate=!0}}function qo(e,t,n){let i=e===`basket`,a=t.role===`GK`,o=t.id,s=$a(t,i,n),{mesh:c,bones:l}=s,u=i?null:Bo(c),f=t.kit?.[5]===`OFFICIAL`?null:Ko(c,l,i),p=new r;p.name=(t.name||`Rival`)+` #`+t.number,p.add(c);let m=t.height||(a?1.93:i?1.99:1.76+o*7%13*.012),h=m/1.86,g=i?.974+o%5*.014:a||t.role===`CB`?.97:.943+o%3*.01;c.scale.set(h*g,h,h);let _=l[0],v=l[1],y=l[2],b=new vo,x=new vo,S=new vo,C=new vo,w=l.map(()=>({p:new vo,q:new d})),T=_o.map(()=>({p:new vo,q:new d})),E=0,D=``,O=0,k=!1,A=0,ee=0,te=0,ne=0,j=0,re=0,ie=0,M=0,N=0,P=0,ae=0,F=0,I=0,L=0,oe=0,se=1/0,ce=1,le=0,ue=[go(),go()],de=[new vo,new vo],R=new vo,fe=o*.572,z=eo(o*2.71+1.4),pe=to(o*1.958+.3),me=oo((m-1.76)/.36),he=1+.033*z-.047*me,ge=.117+.012*pe+.022*me,_e=1+.089*pe-.05*me,ve=.143+.019*z,ye=h*g;function B(e,t=0,n=0,r=null,s=null){let d=e.action||``,B=oo(e.phase||0),V=e.hand||1,be=e.diveDir||1,xe=e.variant||``,Se=e.receive??1,H=!i&&r&&xe===`catch`&&r.y>.52?0:Z(Se,0,.21,.425,.98),Ce=xe===`stepback`,we=xe===`pullup`,Te=xe===`inbound`&&d===`pass`,Ee=xe===`floater`,De=xe===`reverse`,Oe=e.yaw||0,ke=e.vx||0,U=e.vz||0,Ae=e.x||0,je=e.z||0,Me=!k||t<=0||t>.16||n<A-.001||Math.hypot(Ae-ee,je-te)>1.9,Ne=!Me&&e.stepCycle==null;ie=Ne?uo(ie,ke,22,t):ke,M=Ne?uo(M,U,22,t):U;let Pe=Math.hypot(ie,M),Fe=X(Pe,0,6.8),Ie=(ho(d)||d===`defend`)&&!e.hasBall,W=i&&d===`screen`;!i||!Ne||!ho(d)||e.hasBall?se=1/0:D===`screen`?(ce=((e.team?-12.75:12.75)-Ae)*to(re)+je*eo(re)>0?-1:1,E=ce<0?.35:.85,se=t):se<.53&&(se+=t);let Le=se<.21,Re=se<.53?Z(se,.065,.22,.31,.53)*(1-H):0,ze=Ne&&i&&Ie&&r&&xe===`catch`,Be=Oe;if(Ne&&W){let e=t*9;if(Be=re+e*co(lo(Oe-re)/e),D!==d)for(let e of ue)e.planted=!1,e.pivot=e.release=0}else if(Ne&&Ie){let e=lo(Math.atan2(ke,U)-Oe),n=a||i&&d===`defend`,o=X(Pe,n?a?1.72:2.81:.96,n?a?4.32:5.07:3.38),s=xe===`catch`&&Se<1?X(Se,0,.167):0,c=r?Math.hypot(Ae-r.x,je-r.z):1/0,l=i?(1-X(Pe,4.27,6.79))*(1-X(c,2.68,4.21)):r&&r.y>.55?X(r.y,.55,1.1)*(1-X(c,1.16,2.14)):0,u=lo(Oe+e*o*(1-Y(s,l))-re),f=t*(4.36+Fe*1.92+3.72*X(Math.abs(u),.3,1.17));Be=re+co(u*(1-Math.exp(-t*24))/f)*f,Be+=lo(Oe-Be)*Y(s,l);let p=t*(Le?4.6+9.8*X(se,0,.19):i?15:10);if(ze){let e=Math.abs(lo(Oe-re))-p;p+=io(7*t,Y(0,.58-p))*X(e,.125,.875)}Be=re+p*co(lo(Be-re)/p)}else if(Ne&&!i&&(d===`kick`||d===`pass`)&&B<.31&&Number.isFinite(e.kickYaw)){let n=lo(e.kickYaw-re)*oo(t/(Y(.03,.326-B)*(d===`pass`?.32:.4)));Be=re+n,Be+=lo(Oe-Be)*X(B,.22,.31)}let Ve=eo(Be),He=to(Be),Ue=Pe?(ie*He-M*Ve)/Pe:0,G=Pe?(M*He+ie*Ve)/Pe:1;if(Ne){for(let e=0;e<_o.length;e++){let t=l[_o[e]+2];T[e].p.copy(t.position),T[e].q.copy(t.quaternion)}let e=(ke-ne)/t,n=(U-j)/t,r=(e*Ve+n*He)/24,i=lo(Be-re)/t;N=uo(N,oo(r),r>0?19:10,t),P=uo(P,oo(-r),r<0?22:11,t),ae=uo(ae,co((e*He-n*Ve)/20),13,t),F=uo(F,co(i/6)*X(Pe,.1,3),13,t)}else{N=P=ae=F=0;for(let e of ue)e.planted=!1,e.landed=!1,e.release=0,e.pivot=0}if(ee=Ae,te=je,ne=ke,j=U,re=Be,A=n,!Me&&d!==D&&!(ho(D)&&ho(d))){for(let e=0;e<l.length;e++)w[e].p.copy(l[e].position),w[e].q.copy(l[e].quaternion);O=1}let We=io(2.19,(.806+.16*Pe)*he+N*.108+P*.077),K=!i&&d===`dribble`,Ge=oo(Pe/4)/.45,Ke=K?Y(.85,Ge):We;if(Me?(O=0,E=(n*Ke+fe)%1):E=(E+t*Ke)%1,K&&Pe>1.2){let e=lo(ao*(B-E))/ao;E=Me?B:(E+co(e*6)*t*io(.71,Ke*.38)+1)%1}let qe=D!==d;D=d,k=!0;let Je=i&&(d===`shoot`||d===`layup`||d===`dunk`),q=i&&d===`dunk`&&xe===`power`,J=i&&d===`dunk`&&xe===`tomahawk`,Ye=q||J,Xe=J?Z(B,.13,.386,.386,.58):0,Ze=W?.77+.23*Z(B,.015,.24,.76,.999):0,Qe=d===`dunk`||d===`layup`,$e=d===`pass`,et=d===`block`||d===`jump`,tt=d===`crossover`,nt=d===`dribble`||tt,rt=!i&&(d===`kick`||$e),it=rt&&(xe===`inside`||$e&&!xe),at=!i&&d===`chest`,ot=!i&&d===`ready`,st=!i&&tt&&xe===`pullback`,ct=at?Z(B,0,.153,.49,.87):0,lt=ot?eo(ao*B+.43*z):0,ut=xe===`loft`||xe===`chip`,dt=xe===`curl`,ft=rt&&!it&&!ut,pt=xe===`saveLow`,mt=xe===`saveHigh`,ht=d===`steal`,gt=d===`slide`,_t=d===`dive`,vt=d===`header`,yt=vt&&r&&(xe===`headShot`||xe===`headPass`),bt=yt?Z(B,.18,.461,.491,.743):0,xt=d===`pickup`,St=d===`place`,Ct=d===`carry`,wt=xt||St||Ct,Tt=xt?Z(B,0,.431,.457,.986):St?Z(B,0,.636,.661,1):0,Et=xt?X(B,.03,.404):St?1-X(B,.663,.991):+!!Ct,Dt=d===`defend`||a&&!e.hasBall&&!_t&&d!==`save`&&!wt&&!rt,Ot=d===`celebrate`,kt=(o+ +!i)%3,At=Z(B,.18,.48,.64,.95),jt=gt?Z(B,0,.24,.66,1):0,Mt=_t?Z(B,0,.34,.66,1):0,Nt=rt?Z(B,.02,.24,.61,.98):0,Pt=Dt?1-.94*X(Pe,a?1.57:i?2.25:.87,a?4.83:i?5.2:4.12):0,Ft=i&&Dt?(1-X(Pe,3,4.6))*Math.abs(Ue):0,It=i&&nt,Lt=X(Pe,.03,1.35),Rt=Ot&&Pe>.5,zt=!(ot||W||Je||et||rt||gt||_t||vt||Ot&&!Rt||xt||St),Bt=zt?Lt*(.31+.69*Fe)*(1-.84*ct):0,Vt=(e.stepCycle??E)%1,Ht=ao*Vt,Ut=zt?Math.abs(Ue)*Lt:0,Wt=Pe*Math.hypot(Ue/ye,G/h),Gt=(.437+.37*Fe)*(1-.305*Ut-.105*Ft)*(1+.046*me-.035*z),Kt=Y(.138,io(.568,Gt*Ke/Y(Wt,.1))),qt=io(Gt,Wt*Kt/Ke),Jt=Ht-no*Kt,Yt=-eo(Jt+.22),Xt=-eo(Jt-.15),Zt=1-oo(e.stamina??1),Qt=tt&&i?(B<.5?V:-V)*to(B*no):V,$t=eo(n*(2.6+.19*z)+fe),en=Je?Z(B,0,we?.138:.17,.2,.42)+.72*Z(B,.853,.965,.976,1.074):et?Z(B,0,.17,.2,.42)+.68*Z(B,.75,.93,.93,1):0,tn=e.y||0;if(yt&&!tn){if(Me||qe||B<=.481){let e=Y(0,.48-B)*.48;le=Y(-.29*h,io(.62,r.y+(r.vy||0)*e-4.905*e*e-1.702*h))}tn=Y(0,le)*Y(0,1-((B-.48)/.37)**2)}else vt&&!tn?tn=.39*Y(0,1-((B-.48)/.37)**2):(Je||et)&&e.y==null&&(tn=(Qe?.61:.46)*Y(0,1-((B-.575)/.355)**2));if(Ot&&!tn&&(tn=(kt===0?.246:kt===1?.052:.14)*Y(0,eo(B*ao*2))*(1-X(Pe,.03,.5))),p.position.set(Ae,tn,je),p.rotation.y=Be,r){let e=r.x-p.position.x,t=r.z-p.position.z;b.set((He*e-Ve*t)/g,r.y-tn,Ve*e+He*t).multiplyScalar(1/h)}else b.set(-V*.35,.95,.35);let nn=b.x,rn=b.z;if(ze){let e=Oe-Be,t=to(e),n=eo(e);nn=t*b.x-n*b.z/g,rn=n*b.x*g+t*b.z}let an=!i&&H&&r&&xe===`catch`&&!rt&&!wt?(1-X(b.y,.19,.44))*X(b.z,.04,.3):0,on=an*Z(Se,0,.22,.55,.96),sn=i&&r&&xe===`catch`&&!wt&&H?(1-X(b.y,.78,1.19))*H:0;oe=Ne&&oe>sn?uo(oe,sn,17,t):sn;let cn=.961-.074*Bt-.025*Bt*to(2*Jt)-(i?.111:.072)*Pt-.128*en+.004*$t;cn-=.047*N+.079*P+.027*Math.abs(ae)+.012*Zt+.029*H;let ln=.057+(.195+.035*z-.048*me)*Bt+.16*Pt+.235*en;ln+=.168*N-.186*P+.044*Zt+.017*H;let un=-.22*Bt*Xt*_e+.123*F,dn=.043*Bt*to(Jt)-.157*ae-.088*F,fn=-.029*Bt*to(Jt)+.034*ae,pn=.036*N-.062*P,mn=ve*Bt*Yt+.045*F;oe>.001&&(cn-=.163*oe,pn-=.044*oe,ln+=.617*oe,un*=1-.8*oe),on&&(cn-=.081*on,pn+=.065*on,fn+=V*.038*on,ln+=.095*on,mn+=V*.186*on,un-=V*.14*on);let hn=0;if(W)cn=.958-.145*Ze+.004*$t,ln=.129+.068*Ze+.006*$t,un=V*.037*Ze,mn=-V*.051,dn=.019*eo(fe+B*no),pn=-.064*Ze,fn=.014*z,hn=.018*Ze;else if(Le){let e=1-X(se,.035,.21);cn-=.061*e,fn+=ce*.046*e,un-=ce*.32*e}if(wt){let e=Et*(1-Tt);cn=Q(cn,.476+.012*z,Tt),pn=Q(pn,-.164,Tt),ln=Q(ln,1.306,Tt),un*=1-.74*Et,mn*=1-.68*Et,dn=dn*(1-.8*Et)+.026*V*Tt,ln-=e*(.026+.07*Bt)}if(It&&(cn-=.085+(tt?.073:.039)*(1-to(B*ao))*.5,ln+=.16,un+=.16*Qt,dn+=.076*Qt,tt)){fn-=.103*Qt;let e=eo(no*B)**2;xe===`between`?(cn-=.055*e,un+=.21*Qt*e,ln+=.075*e):xe===`behind`&&(dn+=.117*Qt,un-=.54*Qt*e,ln+=.103*e)}if(Je){let e=X(B,.13,.55),t=X(B,.69,.99),n=Ce?.105:we?.035:0,r=(we?.057:Ce?.046:.019)*Z(B,.015,.126,.159,.37);cn+=.021*At-.049*en,cn-=r,ln+=(Qe?.139:-.106-n)*At,ln+=r*1.29+.038*z*en,un+=V*((Qe?.297:.154)*Z(B,.02,.2,.26,.52)-(.15+(De?.28:0))*At),pn+=(Qe?.091:.025)*At-n*Z(B,0,.25,.48,.9)-r*.77,fn+=V*(.031*en-.037*At),mn+=V*(.108*en-.064*At),hn=(Qe?.062:.049)*e*(1-t),q?(cn-=.049*en,un*=.16,mn*=.17,fn*=.25,ln+=.081*en+.095*Z(B,.572,.7,.72,.927)-.15*Z(B,.079,.19,.295,.416),hn=.089*X(B,.189,.467)*(1-X(B,.643,.932))):J&&(un+=V*(.365*Xe+.274*Z(B,.41,.563,.602,.79)),dn-=V*(.099*Xe+.072*At),mn-=V*.169*Xe,ln-=.215*Xe,pn+=.038*At-.087*Xe,hn=.092*X(B,.128,.342)*(1-X(B,.654,.907)))}if(i&&!d&&!e.hasBall){let e=(1-Bt)*(1-H);fn+=e*.024*z,ln+=e*.018*$t,un+=e*.04*z,dn-=e*.013*z}if(ht){let e=i?Z(B,.09,.45,.54,.94):Z(B,.02,.37,.48,.98);cn-=.144*e,ln+=.28*e,un-=.24*V*e,i&&(pn+=.122*e,dn-=V*.112*e)}let gn=d===`disappointed`?Z(B,0,.3,.68,1):0;if(gn&&(ln+=gn*(o%2?.16:.083),cn-=.028*gn,hn-=.033*gn,dn+=.035*gn*V),Ot&&(un+=V*.246*eo(B*ao),dn+=.092*eo(B*ao*2),ln-=.155*Z(B,0,.27,.64,1)),rt){let e=X(B,.106,.53),t=X(B,.29,.68),n=it?.64:ut?.79:1;cn-=.074*Z(B,.026,.196,.34,.76),fn+=V*.098*Nt,pn+=.088*t*(1-X(B,.66,1)),ln+=Nt*((ut?-.23:-.081)+.28*t),mn+=V*n*(e-.38)*.69*Nt,un-=V*n*(t-.42)*.923*Nt,dn-=V*(.097+(dt?.14:.051))*Nt}if(!i&&tt){let e=Z(B,.07,.32,.43,.87);dn+=V*(st?.089:.143)*eo(ao*B),fn-=V*.057*e,un+=V*(st?.34:.176)*e,mn-=V*.097*e,cn-=.051*e,ln+=(st?-.091:.071)*e}if(at){let e=Z(B,.167,.368,.445,.8);cn=Q(cn,Y(.776,io(.955,b.y-.444)),ct*(1-X(B,.233,.42))),pn=Q(pn,.009+.139*(1/h-1)-.029*e,ct),ln=Q(ln,-.008-.183*e,ct)+.135*Z(B,.53,.782,.832,1),un*=1-.86*ct,dn*=1-.83*ct,hn=.039*ct}if(ot&&(fn=.037*lt,ln=.078+.014*$t,dn=-.018*lt,un=.084*lt,cn=.943+.005*$t),s){let{shift:e,bend:t,look:n,lane:r,offer:i}=s;fn+=.064*e,cn-=.044*t,ln+=.062*t+.131*r,dn-=.046*e,mn+=.075*e,un+=.154*n+.094*e,hn+=.027*i}if(d===`save`&&(cn-=(pt?.242:.083)*At,ln+=pt?.25*At:.06*At),vt){let e=xe===`headShot`?1.27:xe===`headPass`?.77:1;ln+=.42*e*(X(B,.21,.67)-.46)*At,cn-=.077*Z(B,0,.13,.15,.32),un+=V*.12*At*(e-1),bt&&(cn=Q(cn,.961+io(0,le/h),bt),ln=Q(ln,-.017,bt),fn*=1-bt,un*=1-bt,dn*=1-bt,pn=Q(pn,.235/h-.259,bt))}if(d===`throw`){let e=r&&B<.36?X(r.y,1.5,1.92):1,t=X(B,.355,.64);ln+=(-.166+.34*X(B,.16,.45))*(1-X(B,.51,1))*e,hn=(.066+.045*eo(no*oo(B/.36)))*e*(1-t),cn+=.019*e*(1-t)}gt&&(cn-=.756*jt,ln-=.83*jt,dn-=.28*jt*V),_t&&(cn-=Mt*((pt?.45:mt?-.108:.1)+(pt?.25:mt?.79:.64)*X(B,.41,.74)),dn-=(mt?.89:1.21)*Mt*be,fn+=.07*be*Mt);let _n=(zt&&!It&&!H?1-Fe:0)*$t;hn+=.0045*_n,ln-=.008*_n,_.position.set(fn,cn,pn),No(_.quaternion,ln*.26,mn,.044*Bt*to(Jt)+dn*.24),v.position.set(0,.11,0).applyQuaternion(_.quaternion).add(_.position),No(v.quaternion,ln,un,dn),y.position.set(0,.5,.017).applyQuaternion(v.quaternion).add(v.position);let vn=r&&!e.hasBall&&!Je&&!vt&&!wt,yn=vn?Y(-.53,io(.53,Math.atan2(b.x,Math.abs(b.z)+.3))):0,bn=vn?co((y.position.y+.12-b.y)/(.64+Math.hypot(b.x,b.z))):0;L=Ne?uo(L,bn,11,t):bn;let xn=yn+un*.17+.135*F+(W?.093*V*eo(no*B):0)+.293*lt,Sn=s?.look||0,Cn=Sn?Y(-.78,io(.78,xn*(1-.95*Math.abs(Sn))+Sn)):xn;I=Ne?uo(I,Cn,17,t):Cn;let wn=at?.41*Z(B,.16,.69,.823,1):vt?At*(.08+.29*X(B,.3,.6)):0;No(y.quaternion,ln*.18+.35*gn+.755*Tt+.29*L+.008*_n+wn+(Je?-.3*At:rt?.283*Nt:nt?.088:0),I,dn*.51);for(let o of[-1,1]){let u=o===-1?3:9,f=u+3,p=o===-V,y=oo(.5-o*Qt*.9),w=(Vt+(o>0?.5:0))%1,T=oo((w-Kt)/(1-Kt)),E=eo(no*T),D=w<Kt,O=oo(w/Kt),k=.117+((1-Kt)/(ao*Kt)-.117)*(1-E)**6,A=D?.5-O:-.5*to(no*T)-k*eo(ao*T),ee=zt?A*qt:0,te=ge+(i?.09:.052)*Pt+(It?.043:0)+.039*Ut-(Ie?.029*Fe:0)+.013*Ft,ne=oo((w-Kt*.7)/(Kt*.3)),j=(.238+.15*Fe)*Bt*(1-.67*Ut),re=-.071*Bt*(1-.76*Fe)*(1-Ut),ie=D?j*so(ne)+re*(1-X(O,0,.147)):Q(j,re,X(T,.02,.87));l[f].position.set(.098*o,0,0).applyQuaternion(_.quaternion).add(_.position);let M=o*te+ee*Ue/(g*Math.hypot(Ue/g,G)),P=.092+Bt*E**1.19*(.127+.218*Fe)*_e*(1+.428*to(no*T))*(1-.57*Ut),I=ee*G/Math.hypot(Ue/g,G)-.011,L=zt?ie+Bt*E*(.436+.51*to(no*T))*(1-.65*Ut):0,le=o*(.073+.031*z)+F*.24*E;if(Eo.set(o*(.112+(i?.242:.091)*Pt)+.099*ae,0,1),o*M<.068&&(M=o*.068),It&&(I+=Q(-.055,.087,y)),tt&&i){let e=Z(B,.05,.355,.64,.97);if(xe===`between`){let t=(B<.5?-V:V)*o;I=Q(I,t*.315,e),M=Q(M,o*.255,e),P=Q(P,.096+.042*(1-e),e),L*=1-e,le+=o*.183*e}else xe===`behind`&&(I=Q(I,.116,e))}if(ht&&i&&(I+=Z(B,.101,.442,.605,.985)*(p?.273:-.129),P+=p?.074*Z(B,.09,.2,.22,.392):0),K&&r){let e=(1-X(Math.min(w,1-w),0,.132))*Lt;I=Q(I,io(.415,Y(.12,b.z-.297/h)),e),M=Q(M,o*Y(.068,io(.207,b.x*o)),e),L+=e*.086,le+=o*.112*e}let de=p?on:0;if(!i&&H&&p&&!an&&(M=Q(M,o*.212,H),I=Q(I,.282-.125*Se,H),le+=o*.89*H,P+=.046*H),(xt||St)&&(M=o*(.162+.025*z),I=p?-.081:.057,Eo.set(o*(.248+.68*Tt),0,1),le+=o*.24*Tt),Je||et||vt||Ot&&!Rt){let e=Ot?oo(tn/.2):At;if(M=o*(.16-.059*e),I=(p?.068:-.068)+e*(p?.045:-.099)+.102*en,Ce&&(I+=(p?.16:-.08)*Z(B,0,.17,.23,.48)),we&&(I+=p?.085*en:-.066*en),L=.52*e,P+=.078*e,(Ce||we)&&B<.219){let e=p?Z(B,0,.048,.058,.107):Z(B,.044,.097,.113,.162);P+=e*(p?.082:.059),L+=.135*e,I+=(Ce?-.072:.094)*e}if(Qe&&p&&(I+=(Ee?.119:.17)*e,P+=(De?.234:Ee?.157:.302)*e,L+=.44*e),Qe&&!p&&(I-=.116*e,L+=.23*e),q)M=o*(.19-.066*e),I=.047*en-.217*e+.029*o,P=.092+(.148+.027*o)*e,L=.745*e;else if(J){I+=p?.104*Xe:-.123*At,M+=o*.055*At,P+=p?.089*Xe:.128*At,L+=p?-.14*Xe:.079*e;let t=p?Z(B,.125,.241,.26,.362):Z(B,.003,.054,.081,.145);p?(I+=.27*(1-X(B,.006,.13))-.141*t,P+=.155*t):(I+=.219*Z(B,.012,.128,.145,.219),P+=.107*t),L+=t*(p?.349:.138)}}if(W&&(M=o*(.23+.014*me),I=.049*o*V,P=.092,L=0,le=o*.214,Eo.set(o*.363,0,1)),rt||!i&&ht){let e=Z(B,0,.152,.157,.363),t=ht?.84:it?.58:ut?.79:1;if(p){let n=Z(B,.35,.574,.603,.94),r=-.346*t,i=(it?.53:.56)/h-(it?.1415:dt?.243:ut?.311:.271)+(it?.204:dt?.156:ut?.172:.092)*(h-1)+zo(c.geometry.userData.fitId,h,it,dt,ut),a=rt?Z(B,.239,.34,.381,.512):0;M=Q(M,o*(.1285+.022*me)*.943/g,a),le=Q(le,o*.1035,a);let s=it?2.63:ut?3.27:4.39;I=B<.15?fo(B,0,.15,-.012,r):B<.36?fo(B,.15,.36,r,i,0,s):B<.588?fo(B,.36,.588,i,.318+.346*t,s,0):fo(B,.588,.987,.318+.346*t,-.012),P+=t*((ut?.16:.226)*e+(ft?.474:.306)*n)+.034*Nt,le+=o*(it?.982:dt?.48:ut?.18:.091)*Nt,L+=.69*e+(ut?-.19:ft?.235:.095)*Nt-.151*n,M+=o*(it?.038:dt?-.011:.011)*Nt-o*(dt?.265:.147)*n,ht&&(P=.14,I=.536*Z(B,0,.33,.45,.97))}else M+=o*.047*Nt,I+=.132*Nt,L+=.214*Z(B,.47,.66,.71,.97)}if(!i&&tt&&p){let e=Z(B,0,.264,.423,.77),t=Z(B,.38,.61,.69,.934),n=st?.017:.084;M=Q(M,o*io(.271,Y(.067,b.x*o-n)),e),I=Q(I,Y(.04,io(.469,b.z-(st?.125:.28))),e)-.11*t,r&&B>.74&&(I=io(I,Y(.019,b.z-.243))),P=Q(P,st?.321:.132,e)+.081*t,L=Q(L,st?.09:.22,e),le+=o*(st?.38:.092)*e}if(at&&(Eo.x+=o*.06*X(1/h,1.016,1.09)*Z(B,.49,.69,.91,1),M=Q(M,o*.151,ct),I=Q(I,p?.08:-.092,ct),p)){let e=Z(B,.726,.942,.98,1.074);M=Q(M,o*.087,e),I=Q(I,.25+.378*(1/h-1),e),P=Q(P,.127,e),L=Q(L,.08,e),le=Q(le,-o*.152,e)}ot&&(M=o*.145,I=p?-.117:.105,P=.092,le=o*.17,L=0),gt&&(I+=jt*(p?.86:.26),M+=o*jt*(p?.05:.28),P+=.03*jt,L-=p?.77*jt:0,Eo.y=jt),_t&&(M-=.72*Mt*be,P+=Mt*(.44+o*be*.18),I+=o*.21*Mt,L+=.51*Mt);let R=ue[o<0?0:1],he=T>.89&&P<.101-.0055*Ft,ve=Ie||K,Oe=Le&&o===ce,Me=(i?.227:.205)+.063*Pt+.036*Ut+.124*Ft+(Oe?.21:0);if(ve&&!H&&(M=o*io(Me,Y(.071,o*M)),Ne&&!Le&&R.planted&&Pe>.46&&Ft<.4&&!ue[+(o<0)].pivot)){let e=o*((R.wx-Ae)*He-(R.wz-je)*Ve)/ye;(e<.052||e>Me+.033)&&(R.pivot=.139)}if(Ne&&!Le&&R.planted&&Pe<.52&&zt&&!ue[+(o<0)].pivot){let e=R.wx-Ae,t=R.wz-je;(o*(He*e-Ve*t)/ye<.065||Math.abs(lo(R.rot-Be-le))>.61||Math.hypot(e,t)>.47)&&(R.pivot=.147)}let We=J?p?B<.125:B>=.145&&B<.22:!Ot&&B<.215&&(!(we||Ce)||B>=(p?.107:.162)),Ge=i&&d===`shoot`&&B>.76&&tn<.015||R.landed&&zt&&Math.hypot(ke,U)<.22,Ke=Ne&&!(i&&tt&&xe===`between`&&B<.69)&&!(!i&&tt&&p)&&!ot&&!de&&!R.pivot&&!_t&&!gt&&tn<.015&&(W?B>.13&&Pe<1.45:Le?Oe&&se<.125:Ge||(zt?D||he||Pe<.03:rt?!p&&B>.1&&B<.65:xt||St||We));if(R.landed=Ke&&Ge,Ne&&!i&&ve&&!H&&!R.planted&&P<.25){let e=l[f].position,t=M-e.x,n=I-e.z,r=t*t+n*n,i=mo(r,e.y-Y(P,po(L)),1-X(P,.18,.25));if(r>i*i){let a=i/ro(r);M=e.x+t*a,I=e.z+n*a}}if(Ke&&!R.planted&&(R.wx=Ae+M*ye*He+I*h*Ve,R.wz=je-M*ye*Ve+I*h*He,R.rot=Be+le),Ke){let e=R.wx-Ae,t=R.wz-je;R.dx=(He*e-Ve*t)/ye-M,R.dz=(Ve*e+He*t)/h-I,R.dr=co(lo(R.rot-Be-le)/.69)*.69,R.release=1}else R.release=Y(0,R.release-t*(R.pivot?6.8:9.5));if(R.planted=Ke,R.pivot){R.pivot=Y(0,R.pivot-t);let e=eo(R.pivot*no/.147);P+=.061*e,L+=.205*e}if(R.release){let e=so(R.release);M+=R.dx*e,I+=R.dz*e,le+=R.dr*e}if(Oe){let e=X(se,.11,.21);P=Q(.092,P,e),L=L*e+.2*Z(se,.094,.143,.148,.21)}else if(Le){let e=Z(se,0,.079,.094,.163);P+=e*.125,L+=e*.09,le+=o*.33*e}ve&&!de&&(M=o*io(Me+.017,Y(.065,o*M))),s&&Pe<.31&&(L+=.134*Y(0,-o*s.shift)*(1-X(Pe,.06,.31)));let qe=.09*eo(L)+(L>0?.184:-.066)*(1-to(L));if(D&&zt)M+=eo(le)*qe,I+=to(le)*qe;else if(zt){let e=Q(.09*eo(j)+.184*(1-to(j)),.09*eo(re)-.066*(1-to(re)),X(T,0,1));M+=eo(le)*e*(1-E),I+=to(le)*e*(1-E)}if(de){let e=.84-.38*X(b.z,.52,.88),t=(.11+.041*h)*to(e)-.085*h*eo(e),n=(.11+.041*h)*eo(e)+.085*h*to(e),r=io(.559*Y(1,1/h),Y(.08,b.z-n/h));M=Q(M,o*io(.35,Y(.047,o*b.x+t/ye)),de),P=Q(P,Y(.119,b.y-.007),de),I=Q(I,r,de),le=Q(le,o*e,de),L=Q(L,-.053,de),Eo.x+=o*.58*de}P=Y(P,po(L)-tn/h);let nt=l[f].position;if(tn<.02&&!gt&&!_t&&P<.25){let e=Math.hypot(M-nt.x,I-nt.z),t=Ne?Ce&&Je?1-X(B,.14,.2):at?X(B,.58,.75):0:0,n=mo(e*e,nt.y-P,t);e>n&&(M=nt.x+(M-nt.x)*n/e,I=nt.z+(I-nt.z)*n/e)}$.set(M,P,I),Go(l,f,.454,.444,$,Eo),No(l[f+2].quaternion,L,le,_t?-be*1.12*Mt:0);let lt=Xt*o*Bt*(1-.52*Ut),yt=hn*(p||q?1:Qe?.18:.74),bt=et?At*.055:0;l[u].position.set(.219*o,.411+yt+bt+.015*lt,-.004).applyQuaternion(v.quaternion).add(v.position);let Ct=lt*_e;$.set(o*(.288-.077*Y(0,Ct)+.014*pe),cn-.017+Bt*.229+.202*Ct+.102*Ct**2,.107+Bt*.061+.362*Ct),$.z+=.014*$t+.038*N,Do.set(-o*.039,-1+Bt*(1.036+.55*Ct),.16+Bt*.94),Eo.set(o*(.34+.061*pe),-.41,-1);let Ht=o===ce?Re:0;if(W?($.set(o*.106,cn+.31+.022*o+.018*Ze,pn+.335-.015*o),Do.set(-o*.94,.064-.066*o,.336),Eo.set(o*.171,-.768,-.74)):Ht&&($.lerp(S.set(o*.448,cn+.383,.303),Ht),Do.lerp(S.set(o*.23,.45,1),Ht),Eo.lerp(S.set(o*.4,-.86,-.57),Ht)),Dt){let e=o*eo(n*(3.2+z*.54)+fe),t=Pt;if($.lerp(S.set(o*(a?.459:i?.66:.401)+.036*ae,cn+(a?.18:i?.283:.109)+.063*e+.09*lt,(a?.387:i?.298:.249)+.071*e),t),Do.lerp(S.set(o*.54,(i?.45:-.31)+.22*e,.54),t),Eo.lerp(S.set(o*.65,-.6,-.4),t),i&&r){let e=(1-X(Math.hypot(b.x,b.z),.8,2.5))*X(b.z,-.4,.4)*X(o*b.x,-.51,.16);S.set(o*.339,Y(.864,io(1.91,b.y+.187)),.654),$.lerp(S,e*t),Do.lerp(S.set(0,.33,1),e*t)}}if(s){let{wall:e,lane:t,offer:n}=s;e&&($.lerp(S.set(o*.072,cn+.047+(p?.073:0),.227),e),Do.lerp(S.set(-o*.29,-.85,.14),e)),t&&($.lerp(S.set(o*.225,cn-.068,.289),t),Do.lerp(S.set(-o*.08,-.82,.5),t)),n&&(i||p)&&($.lerp(S.set(o*(p?.445:.269),cn+(i?p?.56:.31:.846),i?.39:.305),n),Do.lerp(S.set(o*.16,.93,.23),n),Eo.lerp(S.set(o*.73,-.55,-.36),n))}if(at){let e=X(B,.205,.578);$.lerp(S.set(o*(.496+.08*e),cn+.23+.147*ct,.217-.367*e),ct),Do.lerp(S.set(o*.49,-.68,.38),ct),Eo.lerp(S.set(o*.56,-.45,-.84),ct)}if(ot&&p){let e=(xe===`kickoff`?.57:.88)*Z(B,.093,.371,.545,.86);$.lerp(S.set(o*.37,1.428,.563),e),Do.lerp(S.set(o*.34,.2,.92),e)}if(It){let e=oo((b.y-.21)/.54),t=eo(ao*B);if($.set(o*(.452+.088*lt+.027*pe),cn+.149+.114*lt+.039*z,.364+.186*lt),S.set(b.x+o*.021,Y(b.y+.156+.048*t,cn-.086)+.055*(1-e),b.z-.105-.053*(1-e)+.031*t),tt&&xe===`behind`){let e=Z(B,.06,.31,.69,.945);S.x+=o*.096*e,S.z+=.181*e,$.z-=.542*e}$.lerp(S,y),Do.set(o*.48,-.22,.83).lerp(S.set(-o*.27,-.064-.49*(1-e)-.256*t,1),y),Eo.set(o*.54,-.4,-1)}if(Ye){let e=X(B,.119,.443),t=X(B,.58,.695),n=X(B,.396,.57),i=X(B,.691,.98),a=X(B,.08,.356);if(r&&B<.58?$.copy(b):$.set(-V*(q?0:.044)/ye,2.1855,.54/h),q||p){let r=q?.187+.053*(h-1):Q(.141,.051,e)+.016*Xe+.123*n;$.x+=o*r/ye,$.y-=(.06+(q?.035:.032)*e-.093*n)/h,$.z-=(q?.099:.144+.027*Xe-.042*n)/h,Do.set(-o*(q?.345:.17+.153*n),Q(.313,.662,e)-.37*n,.857),Eo.set(o*(q?.889:.657+.259*Xe),-.694+.562*e,-.758+.957*e-.689*Xe),$.lerp(S.set(o*(q?.227:.238),1.972,.617),t),Do.lerp(S.set(-o*.124,-.824,.484),t)}else $.add(x.set(o*.181/ye,-.051,-.102)),$.lerp(S.set(o*(.455+.075*At),cn+.159-.122*Xe,-.061-.203*Xe),a),Do.set(-o*.218,.275,1).lerp(S.set(o*.378,-.751,-.45),a),Eo.set(o*.676,-.51,-.637);$.lerp(S.set(o*.289,cn+(p||q?.27:.114),.284),i),Do.lerp(S.set(-o*.046,-.838,.522),i),Eo.lerp(S.set(o*.42,-.453,-.827),i)}else if(Je){let e=d===`dunk`,t=X(B,.065,.498),n=X(B,.476,.664),i=X(B,p?.638:.582,1),a=(e?.044:De?.29:.14)/ye,s=(e?.54:De?.375:Ee?.45:Qe?.5:.38)/h,c=(e?1.175:De?1.15:Ee?1.11:Qe?1.15:1.07)*1.86;if($.set(-V*a,c,s),r&&B<.58&&$.lerp(b,1-X(B,.544,.58)),p){let r=(1-X(B,.075,.215))*(1-X($.y,.66,1.18)),i=X(B,.101,.466);$.x+=o*Q((.135+.03*r)/ye,.013,i),$.y+=Q((-.061+.153*r)/h,-.144,t),$.z-=Q(.138/h,.082,t*t),e&&($.y+=.175*t,$.z-=.023*t),Do.set(-o*.13,Q(.921-.968*r,.42,t),Q(.397+.65*r,1,t)),e&&Do.set(-o*.053,.124,1),S.set(o*(De?.273:.159),e?1.985:Qe?2.105:1.988,e?.625:De?.497:Qe?.585:.467),$.lerp(S,X(B,.533,.69)),e||($.y-=((Ee?.049:De?.018:Qe?.015:.022)+.087*(1.06-h))*Z(B,.36,.555,.593,.721)),Do.y=Q(Do.y,e?-.943:Ee?.224:-.529,n),Do.z=Q(Do.z,1,n),Eo.set(o*.277,-.839,Q(-.65,.572,t))}else{$.x+=o*.193/ye,$.y-=.063,$.z-=.097;let e=X(B,Qe?.086:.394,Qe?.456:.632);S.set(o*(Qe?.512:.308),Qe?cn+.215:1.782,Qe?.224:.431),$.lerp(S,e),Do.set(-o*.265,.698,.794),Qe&&Do.lerp(S.set(o*.58,-.342,.587),e),Eo.set(o*.38,-.754,Qe?-.477:Q(-.611,.377,t))}$.lerp(S.set(o*.298,p?1.265:1.126,.319),i),Do.lerp(S.set(0,-.844,.344),i),Eo.lerp(S.set(o*.453,-.557,-.754),i)}if($e&&i){let e=xe===`bounce`,t=Z(B,.35,.548,.597,.941);if($.set(0,1.86*(e?.54:.69),(e?.52:.46)/h),r&&B<.4&&$.lerp(b,1-X(B,.36,.4)),$.add(x.set(o*.122,-.033,-.087)),$.lerp(S.set(o*.203,e?.894:1.246,.731),t),$.x+=o*(.022+.133*(1.06-h))*Z(B,.19,.395,.405,.53),$.lerp(S.set(o*.312,cn+.051,.238),X(B,.594,.991)),Do.set(o*(t*.63-.1),.2-(e?.86:.62)*t,1),Eo.set(o*.87,-.57,-.75),Te){let e=1-X(B,.396,.54);r&&B<.4?S.copy(b):S.set(0,1.86*.69,.46/h),S.add(x.set(o*(.194+.101*(h-1))/ye,-.031/h,-.083/h)),$.lerp(S,e),Do.lerp(S.set(-o*.234,.212,1),e)}}if(et&&($.lerp(S.set(o*.212,p||d===`jump`?2.17:1.882,.215),At),Do.set(o*.23,1,.287),Eo.set(o*.61,-.35,.7)),Ot){let e=Z(B,0,.17,.827,1),t=eo(B*ao*2+o*.47);kt===0?S.set(o*(.395+.105*t),1.958+.12*t,.197):kt===1?S.set(o*.831,1.514+.116*t,.145*t):S.set(o*(p?.306:.418),p?1.817+.32*t:1.258,.236),$.lerp(S,e),Do.set(o*(kt===1?.83:.26),kt===1?.17:1,.13),Eo.set(o*.46,-.63,.312)}if(ht&&i){let e=Z(B,.11,.426,.566,.952);if(p){let t=X(B,.32,.68);$.lerp(S.set(o*(.54-.81*t),.84+.17*to(no*t),.957-.175*t),e),Eo.set(o*.49,-.08,-.7),Do.set(-o*.56,-.33,1)}else $.lerp(S.set(o*.765,1.135,-.194),e)}if(rt||vt){let e=vt?At:Nt,t=X(B,.19,.645),n=it?.76:1;S.set(o*(p?.415+.092*t:.66-.14*t),cn+(p?.148+.182*t:.476-.24*t),p?-.332+.824*t:.372-.58*t),vt&&S.set(o*(.565+.079*V*o),cn+.41-.246*t,.07-.255*t),$.lerp(S,e*n),Do.set(o*.64,-.565,p?-.44+.95*t:.335-.64*t),Eo.set(o*.58,-.57,-.76)}if(gt&&($.lerp(S.set(o*.521,.135,-.43),jt),Do.set(o*.7,-.3,-.6)),_t&&(S.set((pt?1.15:1.18)*be,cn+(mt?.76:pt?.18:.42)-o*.13*be,.244),r&&e.hasBall&&S.copy(b).add(x.set(o*.095,-.042,-.083)),$.lerp(S,Mt),Eo.set(o*.65,-.7,-.6),Do.set(be,.57,.24)),d===`save`&&($.set(o*.137,1.155/h+(mt?.565:pt?-.433:0)*At,.362),Do.set(-o*.46,.53,.64),r&&e.hasBall&&$.copy(b).add(x.set(o*.131,-.049,-.072)),Eo.set(o*.6,-.7,-.8)),d===`throw`){let t=X(B,.19,.425),n=X(B,.374,.746),i=.181+.09*(h-1);$.set(o*i/ye,1.896/h,(.42-.078)/h),r&&(e.hasBall||B<.36)&&$.copy(b).add(x.set(o*i/ye,-.024/h,-.078/h)),$.lerp(S.set(o*.237,1.631,.672),n),$.lerp(S.set(o*.32,cn+.15,.29),X(B,.624,.963)),Do.set(-o*.317,.417-.755*n,.912),Eo.set(o*.79,.19-.93*t,-.235-.32*t)}if(wt){let e=Tt;r?S.copy(b):S.set(0,Q(.62*m,i?.12:.11,e)/h,Q(.38,.4,e)/h),S.x+=o*((i?.194:.184)-.016*e+.101*(h-1)+.004*eo(no*e))/ye,S.y+=(-.031+.097*e)/h,S.z-=(.083-.029*e)/h,$.lerp(S,Et);let t=eo(no*Et)*X(e,0,.51);$.x-=o*.069*t,$.z+=.121*t,Do.lerp(S.set(-o*.234,.212-.865*e,1),Et),Eo.set(o*(.72-.966*e-.576*eo(no*e)*Et),-.56+.267*e,-.674-.12*e)}if(H&&i&&r&&!Je&&!$e&&!wt){S.copy(b),S.x=co(nn/.39)*.39*(ze?H:1)+o*.186/ye,S.y=io(1.776,Y(.733-.154*oe,S.y-.041+.037*oe));let e=ze?io(.596,.65/h):.596;S.z=io(e+.223*oe,Y(.241,rn-.091)),$.lerp(S,ze?fo(Se,0,.24,0,1,4):H),Do.lerp(S.set(-o*.236,.214,1),H),Eo.lerp(S.set(o*.673,-.651,-.71),H)}Go(l,u,.331,.29,$,Eo);let Wt=l[u+2],Gt=l[o<0?15:16],Jt=!W&&!Dt&&!It&&!Je&&!rt&&!vt&&!gt&&!_t&&!et&&!Ot&&!ht&&!$e&&!wt&&d!==`save`&&d!==`throw`;(Jt||rt||vt)&&Do.lerp(C.subVectors(Wt.position,l[u+1].position).normalize(),Jt?(.5+.23*Fe)*(1-H)*(1-Ht):.67),Wo(Wt.quaternion,Do);let Yt=W?.65:q?1.02:J&&p?.55:Jt?1.39:$e||d===`throw`||d===`save`||wt?1.08:rt||vt?.8:Je&&!p?.72:0;Wt.quaternion.multiply(Ao.setFromAxisAngle(Oo,o*Q(Yt,.927,H)));let Zt=W?.53:Jt?Q(.34+.49*Fe,.14,Ht):It?.147+.115*Math.abs(eo(ao*B)):$e?.22:Je?.16:Ot&&kt===2?1.14:.11;Gt.position.set(0,-.086,0).applyQuaternion(Wt.quaternion).add(Wt.position),Gt.quaternion.copy(Wt.quaternion).multiply(Ao.setFromAxisAngle(ko,Zt))}if(O>0){let e=qe&&i&&d===`shoot`&&(Ce||we)?io(t,.95*B+1/120):t;O=Y(0,O-e/(Te?.042:wt?.071:It&&H?.053:Je?.083:rt||$e||_t?.093:Ie?.198:.144));let n=so(O)*(1-bt);for(let e=0;e<l.length;e++){if(e===8&&(ue[0].landed||Ie&&ue[0].planted||Le&&ce<0)||e===14&&(ue[1].landed||Ie&&ue[1].planted||Le&&ce>0))continue;let t=on&&(V===1?e===8:e===14)?n*(1-on):st&&(V===1?e===8:e===14)?n*(1-X(B,0,.22)):n;l[e].position.lerp(w[e].p,t),l[e].quaternion.slerp(w[e].q,t)}for(let e of _o){let t=e===3||e===9;Eo.subVectors(l[e+1].position,l[e].position),$.copy(l[e+2].position),Go(l,e,t?.331:.454,t?.29:.444,$,Eo),t&&l[e===3?15:16].position.set(0,-.086,0).applyQuaternion(l[e+2].quaternion).add(l[e+2].position)}}if(i&&r&&(It||H||Je&&(B<.58||Ye&&B<.684)||$e&&B<.4&&!Te))for(let e of[3,9]){let t=e===3==(V===1),n=ze?0:Je?t||q?1:1-X(B,.295,.418):$e?1:Y(H,It&&t?X(b.y,.49,.752):0);Uo(l,e,b,ye,h,Ye&&B>.58?0:n)}if(Ne)for(let e=0;e<_o.length;e++){let n=_o[e],i=n===3||n===9,a=T[e],o=l[n+2],s=t*(i?d===`throw`?12.66:_t||$e?10.1:8.45:rt&&B>.21&&B<.45?15.6:11.94),c=a.p.distanceTo(o.position);if(c>s&&($.copy(a.p).lerp(o.position,s/c),Eo.subVectors(l[n+1].position,l[n].position),Go(l,n,i?.331:.454,i?.29:.444,$,Eo)),i){let e=a.q.angleTo(o.quaternion),i=t*27,u=l[n===3?15:16];e>i&&(jo.copy(o.quaternion).invert().multiply(u.quaternion),o.quaternion.slerp(a.q,1-i/e),u.quaternion.copy(o.quaternion).multiply(jo)),u.position.set(0,-.086,0).applyQuaternion(o.quaternion).add(o.position),Ye&&r&&B<.684&&(e>i||c>s)&&Uo(l,n,b,ye,h,0)}}let Tn=d===`shoot`?1-X(B,.18,.27):H;if(Ne&&i&&Tn)for(let e of[3,9]){let t=l[e].position,n=l[e+2].position,r=t.distanceTo(n);if(r<=.535)continue;let i=oo((r-.535)/.086);$.copy(n),Eo.subVectors(l[e+1].position,t).lerp(x.set(e===3?-.33:.33,-.84,-.68),.25*X(r,.535,.58)*Tn),t.lerp(n,.027*i*i*Tn/r),Go(l,e,.331,.29,$,Eo)}if(!i&&r&&(tt||K||at&&B>.85))for(let e of[6,12]){let t=e===6==(V===1);on&&t||Ho(u,l,e,b,ye,h,st&&B<.604&&t)}f?.(co(2.5*(yn+Sn)-I),co(bn+.35*L));for(let e=0;e<2;e++){let t=l[e?14:8],n=de[e];n.set(0,-.066,.064).applyQuaternion(t.quaternion).add(t.position);let r=n.x*ye,i=n.z*h;n.set(Ae+He*r+Ve*i,tn+n.y*h,je+He*i-Ve*r),R.set(0,0,1).applyQuaternion(t.quaternion),n.angle=Be+Math.atan2(R.x,R.z)}}B(t,0,0);function V(e,t,n){let r=Qa(e,i,n);try{let e=i?null:Bo(r),n=f?Ko(r,l,i):null;return t?.(r),{apply(){n?.(0,0),s.replaceOutfit(r),f=n,u=e},dispose:r.dispose}}catch(e){throw r.dispose(),e}}return{root:p,mesh:c,update:B,soles:de,prepareOutfit:V,get refreshSkin(){return f},dispose(){p.removeFromParent(),s.dispose()}}}export{pt as a,di as i,Ha as n,ri as o,ci as r,qo as t};