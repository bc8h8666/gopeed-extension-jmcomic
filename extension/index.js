// Built from src/ by tools/build.mjs. Do not edit this generated file.
/* blueimp JavaScript-MD5 v2.19.0 — https://github.com/blueimp/JavaScript-MD5
MIT License

Copyright © 2011 Sebastian Tschan, https://blueimp.net

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
!function(n){"use strict";function d(n,t){var r=(65535&n)+(65535&t);return(n>>16)+(t>>16)+(r>>16)<<16|65535&r}function f(n,t,r,e,o,u){return d((u=d(d(t,n),d(e,u)))<<o|u>>>32-o,r)}function l(n,t,r,e,o,u,c){return f(t&r|~t&e,n,t,o,u,c)}function g(n,t,r,e,o,u,c){return f(t&e|r&~e,n,t,o,u,c)}function v(n,t,r,e,o,u,c){return f(t^r^e,n,t,o,u,c)}function m(n,t,r,e,o,u,c){return f(r^(t|~e),n,t,o,u,c)}function c(n,t){var r,e,o,u;n[t>>5]|=128<<t%32,n[14+(t+64>>>9<<4)]=t;for(var c=1732584193,f=-271733879,i=-1732584194,a=271733878,h=0;h<n.length;h+=16)c=l(r=c,e=f,o=i,u=a,n[h],7,-680876936),a=l(a,c,f,i,n[h+1],12,-389564586),i=l(i,a,c,f,n[h+2],17,606105819),f=l(f,i,a,c,n[h+3],22,-1044525330),c=l(c,f,i,a,n[h+4],7,-176418897),a=l(a,c,f,i,n[h+5],12,1200080426),i=l(i,a,c,f,n[h+6],17,-1473231341),f=l(f,i,a,c,n[h+7],22,-45705983),c=l(c,f,i,a,n[h+8],7,1770035416),a=l(a,c,f,i,n[h+9],12,-1958414417),i=l(i,a,c,f,n[h+10],17,-42063),f=l(f,i,a,c,n[h+11],22,-1990404162),c=l(c,f,i,a,n[h+12],7,1804603682),a=l(a,c,f,i,n[h+13],12,-40341101),i=l(i,a,c,f,n[h+14],17,-1502002290),c=g(c,f=l(f,i,a,c,n[h+15],22,1236535329),i,a,n[h+1],5,-165796510),a=g(a,c,f,i,n[h+6],9,-1069501632),i=g(i,a,c,f,n[h+11],14,643717713),f=g(f,i,a,c,n[h],20,-373897302),c=g(c,f,i,a,n[h+5],5,-701558691),a=g(a,c,f,i,n[h+10],9,38016083),i=g(i,a,c,f,n[h+15],14,-660478335),f=g(f,i,a,c,n[h+4],20,-405537848),c=g(c,f,i,a,n[h+9],5,568446438),a=g(a,c,f,i,n[h+14],9,-1019803690),i=g(i,a,c,f,n[h+3],14,-187363961),f=g(f,i,a,c,n[h+8],20,1163531501),c=g(c,f,i,a,n[h+13],5,-1444681467),a=g(a,c,f,i,n[h+2],9,-51403784),i=g(i,a,c,f,n[h+7],14,1735328473),c=v(c,f=g(f,i,a,c,n[h+12],20,-1926607734),i,a,n[h+5],4,-378558),a=v(a,c,f,i,n[h+8],11,-2022574463),i=v(i,a,c,f,n[h+11],16,1839030562),f=v(f,i,a,c,n[h+14],23,-35309556),c=v(c,f,i,a,n[h+1],4,-1530992060),a=v(a,c,f,i,n[h+4],11,1272893353),i=v(i,a,c,f,n[h+7],16,-155497632),f=v(f,i,a,c,n[h+10],23,-1094730640),c=v(c,f,i,a,n[h+13],4,681279174),a=v(a,c,f,i,n[h],11,-358537222),i=v(i,a,c,f,n[h+3],16,-722521979),f=v(f,i,a,c,n[h+6],23,76029189),c=v(c,f,i,a,n[h+9],4,-640364487),a=v(a,c,f,i,n[h+12],11,-421815835),i=v(i,a,c,f,n[h+15],16,530742520),c=m(c,f=v(f,i,a,c,n[h+2],23,-995338651),i,a,n[h],6,-198630844),a=m(a,c,f,i,n[h+7],10,1126891415),i=m(i,a,c,f,n[h+14],15,-1416354905),f=m(f,i,a,c,n[h+5],21,-57434055),c=m(c,f,i,a,n[h+12],6,1700485571),a=m(a,c,f,i,n[h+3],10,-1894986606),i=m(i,a,c,f,n[h+10],15,-1051523),f=m(f,i,a,c,n[h+1],21,-2054922799),c=m(c,f,i,a,n[h+8],6,1873313359),a=m(a,c,f,i,n[h+15],10,-30611744),i=m(i,a,c,f,n[h+6],15,-1560198380),f=m(f,i,a,c,n[h+13],21,1309151649),c=m(c,f,i,a,n[h+4],6,-145523070),a=m(a,c,f,i,n[h+11],10,-1120210379),i=m(i,a,c,f,n[h+2],15,718787259),f=m(f,i,a,c,n[h+9],21,-343485551),c=d(c,r),f=d(f,e),i=d(i,o),a=d(a,u);return[c,f,i,a]}function i(n){for(var t="",r=32*n.length,e=0;e<r;e+=8)t+=String.fromCharCode(n[e>>5]>>>e%32&255);return t}function a(n){var t=[];for(t[(n.length>>2)-1]=void 0,e=0;e<t.length;e+=1)t[e]=0;for(var r=8*n.length,e=0;e<r;e+=8)t[e>>5]|=(255&n.charCodeAt(e/8))<<e%32;return t}function e(n){for(var t,r="0123456789abcdef",e="",o=0;o<n.length;o+=1)t=n.charCodeAt(o),e+=r.charAt(t>>>4&15)+r.charAt(15&t);return e}function r(n){return unescape(encodeURIComponent(n))}function o(n){return i(c(a(n=r(n)),8*n.length))}function u(n,t){return function(n,t){var r,e=a(n),o=[],u=[];for(o[15]=u[15]=void 0,16<e.length&&(e=c(e,8*n.length)),r=0;r<16;r+=1)o[r]=909522486^e[r],u[r]=1549556828^e[r];return t=c(o.concat(a(t)),512+8*t.length),i(c(u.concat(t),640))}(r(n),r(t))}function t(n,t,r){return t?r?u(t,n):e(u(t,n)):r?o(n):e(o(n))}"function"==typeof define&&define.amd?define(function(){return t}):"object"==typeof module&&module.exports?module.exports=t:n.md5=t}(this);

/*
jmcomic-sdk-pwa 0.2.26
This is free and unencumbered software released into the public domain.

Anyone is free to copy, modify, publish, use, compile, sell, or
distribute this software, either in source code form or as a compiled
binary, for any purpose, commercial or non-commercial, and by any
means.

In jurisdictions that recognize copyright laws, the author or authors
of this software dedicate any and all copyright interest in the
software to the public domain. We make this dedication for the benefit
of the public at large and to the detriment of our heirs and
successors. We intend this dedication to be an overt act of
relinquishment in perpetuity of all present and future rights to this
software under copyright law.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS BE LIABLE FOR ANY CLAIM, DAMAGES OR
OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.

For more information, please refer to http://unlicense.org
crypto-js 4.2.0
# License

[The MIT License (MIT)](http://opensource.org/licenses/MIT)

Copyright (c) 2009-2013 Jeff Mott  
Copyright (c) 2013-2016 Evan Vosberg

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
var JmSdk=(()=>{var px=Object.create;var D0=Object.defineProperty,Dx=Object.defineProperties,Fx=Object.getOwnPropertyDescriptor,bx=Object.getOwnPropertyDescriptors,_x=Object.getOwnPropertyNames,Te=Object.getOwnPropertySymbols,yx=Object.getPrototypeOf,We=Object.prototype.hasOwnProperty,gx=Object.prototype.propertyIsEnumerable;var Ee=(x,e,o)=>e in x?D0(x,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):x[e]=o,Ue=(x,e)=>{for(var o in e||(e={}))We.call(e,o)&&Ee(x,o,e[o]);if(Te)for(var o of Te(e))gx.call(e,o)&&Ee(x,o,e[o]);return x},Oe=(x,e)=>Dx(x,bx(e));var je=(x=>typeof require!="undefined"?require:typeof Proxy!="undefined"?new Proxy(x,{get:(e,o)=>(typeof require!="undefined"?require:e)[o]}):x)(function(x){if(typeof require!="undefined")return require.apply(this,arguments);throw Error('Dynamic require of "'+x+'" is not supported')});var mx=(x,e,o)=>()=>{if(o)throw o[0];try{return x&&(e=x(x=0)),e}catch(h){throw o=[h],h}};var U=(x,e)=>()=>{try{return e||x((e={exports:{}}).exports,e),e.exports}catch(o){throw e=0,o}},wx=(x,e)=>{for(var o in e)D0(x,o,{get:e[o],enumerable:!0})},$e=(x,e,o,h)=>{if(e&&typeof e=="object"||typeof e=="function")for(let B of _x(e))!We.call(x,B)&&B!==o&&D0(x,B,{get:()=>e[B],enumerable:!(h=Fx(e,B))||h.enumerable});return x};var kx=(x,e,o)=>(o=x!=null?px(yx(x)):{},$e(e||!x||!x.__esModule?D0(o,"default",{value:x,enumerable:!0}):o,x)),Sx=x=>$e(D0({},"__esModule",{value:!0}),x);var G=(x,e,o)=>Ee(x,typeof e!="symbol"?e+"":e,o);var N,H=mx(()=>{N=class{constructor(e,o){let h=o===void 0?new globalThis.URL(e):new globalThis.URL(e,o);this.origin=h.origin,this.username=h.username,this.password=h.password,this.protocol=h.protocol,this.pathname=h.pathname,this.hash=h.hash||"",this.searchParams=new URLSearchParams(h.search||"")}get href(){let e=this.searchParams.toString();return this.origin+this.pathname+(e?"?"+e:"")+this.hash}}});var Ge=U(()=>{H()});var j=U((w0,Me)=>{H();(function(x,e){typeof w0=="object"?Me.exports=w0=e():typeof define=="function"&&define.amd?define([],e):x.CryptoJS=e()})(w0,function(){var x=x||(function(e,o){var h;if(typeof window!="undefined"&&window.crypto&&(h=window.crypto),typeof self!="undefined"&&self.crypto&&(h=self.crypto),typeof globalThis!="undefined"&&globalThis.crypto&&(h=globalThis.crypto),!h&&typeof window!="undefined"&&window.msCrypto&&(h=window.msCrypto),!h&&typeof global!="undefined"&&global.crypto&&(h=global.crypto),!h&&typeof je=="function")try{h=Ge()}catch(a){}var B=function(){if(h){if(typeof h.getRandomValues=="function")try{return h.getRandomValues(new Uint32Array(1))[0]}catch(a){}if(typeof h.randomBytes=="function")try{return h.randomBytes(4).readInt32LE()}catch(a){}}throw new Error("Native crypto module could not be used to get secure random number.")},d=Object.create||(function(){function a(){}return function(s){var A;return a.prototype=s,A=new a,a.prototype=null,A}})(),l={},r=l.lib={},i=r.Base=(function(){return{extend:function(a){var s=d(this);return a&&s.mixIn(a),(!s.hasOwnProperty("init")||this.init===s.init)&&(s.init=function(){s.$super.init.apply(this,arguments)}),s.init.prototype=s,s.$super=this,s},create:function(){var a=this.extend();return a.init.apply(a,arguments),a},init:function(){},mixIn:function(a){for(var s in a)a.hasOwnProperty(s)&&(this[s]=a[s]);a.hasOwnProperty("toString")&&(this.toString=a.toString)},clone:function(){return this.init.prototype.extend(this)}}})(),u=r.WordArray=i.extend({init:function(a,s){a=this.words=a||[],s!=o?this.sigBytes=s:this.sigBytes=a.length*4},toString:function(a){return(a||c).stringify(this)},concat:function(a){var s=this.words,A=a.words,C=this.sigBytes,D=a.sigBytes;if(this.clamp(),C%4)for(var F=0;F<D;F++){var q=A[F>>>2]>>>24-F%4*8&255;s[C+F>>>2]|=q<<24-(C+F)%4*8}else for(var k=0;k<D;k+=4)s[C+k>>>2]=A[k>>>2];return this.sigBytes+=D,this},clamp:function(){var a=this.words,s=this.sigBytes;a[s>>>2]&=4294967295<<32-s%4*8,a.length=e.ceil(s/4)},clone:function(){var a=i.clone.call(this);return a.words=this.words.slice(0),a},random:function(a){for(var s=[],A=0;A<a;A+=4)s.push(B());return new u.init(s,a)}}),t=l.enc={},c=t.Hex={stringify:function(a){for(var s=a.words,A=a.sigBytes,C=[],D=0;D<A;D++){var F=s[D>>>2]>>>24-D%4*8&255;C.push((F>>>4).toString(16)),C.push((F&15).toString(16))}return C.join("")},parse:function(a){for(var s=a.length,A=[],C=0;C<s;C+=2)A[C>>>3]|=parseInt(a.substr(C,2),16)<<24-C%8*4;return new u.init(A,s/2)}},n=t.Latin1={stringify:function(a){for(var s=a.words,A=a.sigBytes,C=[],D=0;D<A;D++){var F=s[D>>>2]>>>24-D%4*8&255;C.push(String.fromCharCode(F))}return C.join("")},parse:function(a){for(var s=a.length,A=[],C=0;C<s;C++)A[C>>>2]|=(a.charCodeAt(C)&255)<<24-C%4*8;return new u.init(A,s)}},v=t.Utf8={stringify:function(a){try{return decodeURIComponent(escape(n.stringify(a)))}catch(s){throw new Error("Malformed UTF-8 data")}},parse:function(a){return n.parse(unescape(encodeURIComponent(a)))}},f=r.BufferedBlockAlgorithm=i.extend({reset:function(){this._data=new u.init,this._nDataBytes=0},_append:function(a){typeof a=="string"&&(a=v.parse(a)),this._data.concat(a),this._nDataBytes+=a.sigBytes},_process:function(a){var s,A=this._data,C=A.words,D=A.sigBytes,F=this.blockSize,q=F*4,k=D/q;a?k=e.ceil(k):k=e.max((k|0)-this._minBufferSize,0);var z=k*F,P=e.min(z*4,D);if(z){for(var b=0;b<z;b+=F)this._doProcessBlock(C,b);s=C.splice(0,z),A.sigBytes-=P}return new u.init(s,P)},clone:function(){var a=i.clone.call(this);return a._data=this._data.clone(),a},_minBufferSize:0}),E=r.Hasher=f.extend({cfg:i.extend(),init:function(a){this.cfg=this.cfg.extend(a),this.reset()},reset:function(){f.reset.call(this),this._doReset()},update:function(a){return this._append(a),this._process(),this},finalize:function(a){a&&this._append(a);var s=this._doFinalize();return s},blockSize:512/32,_createHelper:function(a){return function(s,A){return new a.init(A).finalize(s)}},_createHmacHelper:function(a){return function(s,A){return new p.HMAC.init(a,A).finalize(s)}}}),p=l.algo={};return l})(Math);return x})});var F0=U((k0,Ve)=>{H();(function(x,e){typeof k0=="object"?Ve.exports=k0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(k0,function(x){return(function(e){var o=x,h=o.lib,B=h.Base,d=h.WordArray,l=o.x64={},r=l.Word=B.extend({init:function(u,t){this.high=u,this.low=t}}),i=l.WordArray=B.extend({init:function(u,t){u=this.words=u||[],t!=e?this.sigBytes=t:this.sigBytes=u.length*8},toX32:function(){for(var u=this.words,t=u.length,c=[],n=0;n<t;n++){var v=u[n];c.push(v.high),c.push(v.low)}return d.create(c,this.sigBytes)},clone:function(){for(var u=B.clone.call(this),t=u.words=this.words.slice(0),c=t.length,n=0;n<c;n++)t[n]=t[n].clone();return u}})})(),x})});var Je=U((S0,Ze)=>{H();(function(x,e){typeof S0=="object"?Ze.exports=S0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(S0,function(x){return(function(){if(typeof ArrayBuffer=="function"){var e=x,o=e.lib,h=o.WordArray,B=h.init,d=h.init=function(l){if(l instanceof ArrayBuffer&&(l=new Uint8Array(l)),(l instanceof Int8Array||typeof Uint8ClampedArray!="undefined"&&l instanceof Uint8ClampedArray||l instanceof Int16Array||l instanceof Uint16Array||l instanceof Int32Array||l instanceof Uint32Array||l instanceof Float32Array||l instanceof Float64Array)&&(l=new Uint8Array(l.buffer,l.byteOffset,l.byteLength)),l instanceof Uint8Array){for(var r=l.byteLength,i=[],u=0;u<r;u++)i[u>>>2]|=l[u]<<24-u%4*8;B.call(this,i,r)}else B.apply(this,arguments)};d.prototype=h}})(),x.lib.WordArray})});var Ye=U((H0,Qe)=>{H();(function(x,e){typeof H0=="object"?Qe.exports=H0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(H0,function(x){return(function(){var e=x,o=e.lib,h=o.WordArray,B=e.enc,d=B.Utf16=B.Utf16BE={stringify:function(r){for(var i=r.words,u=r.sigBytes,t=[],c=0;c<u;c+=2){var n=i[c>>>2]>>>16-c%4*8&65535;t.push(String.fromCharCode(n))}return t.join("")},parse:function(r){for(var i=r.length,u=[],t=0;t<i;t++)u[t>>>1]|=r.charCodeAt(t)<<16-t%2*16;return h.create(u,i*2)}};B.Utf16LE={stringify:function(r){for(var i=r.words,u=r.sigBytes,t=[],c=0;c<u;c+=2){var n=l(i[c>>>2]>>>16-c%4*8&65535);t.push(String.fromCharCode(n))}return t.join("")},parse:function(r){for(var i=r.length,u=[],t=0;t<i;t++)u[t>>>1]|=l(r.charCodeAt(t)<<16-t%2*16);return h.create(u,i*2)}};function l(r){return r<<8&4278255360|r>>>8&16711935}})(),x.enc.Utf16})});var n0=U((q0,er)=>{H();(function(x,e){typeof q0=="object"?er.exports=q0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(q0,function(x){return(function(){var e=x,o=e.lib,h=o.WordArray,B=e.enc,d=B.Base64={stringify:function(r){var i=r.words,u=r.sigBytes,t=this._map;r.clamp();for(var c=[],n=0;n<u;n+=3)for(var v=i[n>>>2]>>>24-n%4*8&255,f=i[n+1>>>2]>>>24-(n+1)%4*8&255,E=i[n+2>>>2]>>>24-(n+2)%4*8&255,p=v<<16|f<<8|E,a=0;a<4&&n+a*.75<u;a++)c.push(t.charAt(p>>>6*(3-a)&63));var s=t.charAt(64);if(s)for(;c.length%4;)c.push(s);return c.join("")},parse:function(r){var i=r.length,u=this._map,t=this._reverseMap;if(!t){t=this._reverseMap=[];for(var c=0;c<u.length;c++)t[u.charCodeAt(c)]=c}var n=u.charAt(64);if(n){var v=r.indexOf(n);v!==-1&&(i=v)}return l(r,i,t)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="};function l(r,i,u){for(var t=[],c=0,n=0;n<i;n++)if(n%4){var v=u[r.charCodeAt(n-1)]<<n%4*2,f=u[r.charCodeAt(n)]>>>6-n%4*2,E=v|f;t[c>>>2]|=E<<24-c%4*8,c++}return h.create(t,c)}})(),x.enc.Base64})});var xr=U((z0,rr)=>{H();(function(x,e){typeof z0=="object"?rr.exports=z0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(z0,function(x){return(function(){var e=x,o=e.lib,h=o.WordArray,B=e.enc,d=B.Base64url={stringify:function(r,i){i===void 0&&(i=!0);var u=r.words,t=r.sigBytes,c=i?this._safe_map:this._map;r.clamp();for(var n=[],v=0;v<t;v+=3)for(var f=u[v>>>2]>>>24-v%4*8&255,E=u[v+1>>>2]>>>24-(v+1)%4*8&255,p=u[v+2>>>2]>>>24-(v+2)%4*8&255,a=f<<16|E<<8|p,s=0;s<4&&v+s*.75<t;s++)n.push(c.charAt(a>>>6*(3-s)&63));var A=c.charAt(64);if(A)for(;n.length%4;)n.push(A);return n.join("")},parse:function(r,i){i===void 0&&(i=!0);var u=r.length,t=i?this._safe_map:this._map,c=this._reverseMap;if(!c){c=this._reverseMap=[];for(var n=0;n<t.length;n++)c[t.charCodeAt(n)]=n}var v=t.charAt(64);if(v){var f=r.indexOf(v);f!==-1&&(u=f)}return l(r,u,c)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",_safe_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"};function l(r,i,u){for(var t=[],c=0,n=0;n<i;n++)if(n%4){var v=u[r.charCodeAt(n-1)]<<n%4*2,f=u[r.charCodeAt(n)]>>>6-n%4*2,E=v|f;t[c>>>2]|=E<<24-c%4*8,c++}return h.create(t,c)}})(),x.enc.Base64url})});var a0=U((R0,tr)=>{H();(function(x,e){typeof R0=="object"?tr.exports=R0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(R0,function(x){return(function(e){var o=x,h=o.lib,B=h.WordArray,d=h.Hasher,l=o.algo,r=[];(function(){for(var v=0;v<64;v++)r[v]=e.abs(e.sin(v+1))*4294967296|0})();var i=l.MD5=d.extend({_doReset:function(){this._hash=new B.init([1732584193,4023233417,2562383102,271733878])},_doProcessBlock:function(v,f){for(var E=0;E<16;E++){var p=f+E,a=v[p];v[p]=(a<<8|a>>>24)&16711935|(a<<24|a>>>8)&4278255360}var s=this._hash.words,A=v[f+0],C=v[f+1],D=v[f+2],F=v[f+3],q=v[f+4],k=v[f+5],z=v[f+6],P=v[f+7],b=v[f+8],S=v[f+9],R=v[f+10],m=v[f+11],L=v[f+12],I=v[f+13],T=v[f+14],$=v[f+15],_=s[0],g=s[1],w=s[2],y=s[3];_=u(_,g,w,y,A,7,r[0]),y=u(y,_,g,w,C,12,r[1]),w=u(w,y,_,g,D,17,r[2]),g=u(g,w,y,_,F,22,r[3]),_=u(_,g,w,y,q,7,r[4]),y=u(y,_,g,w,k,12,r[5]),w=u(w,y,_,g,z,17,r[6]),g=u(g,w,y,_,P,22,r[7]),_=u(_,g,w,y,b,7,r[8]),y=u(y,_,g,w,S,12,r[9]),w=u(w,y,_,g,R,17,r[10]),g=u(g,w,y,_,m,22,r[11]),_=u(_,g,w,y,L,7,r[12]),y=u(y,_,g,w,I,12,r[13]),w=u(w,y,_,g,T,17,r[14]),g=u(g,w,y,_,$,22,r[15]),_=t(_,g,w,y,C,5,r[16]),y=t(y,_,g,w,z,9,r[17]),w=t(w,y,_,g,m,14,r[18]),g=t(g,w,y,_,A,20,r[19]),_=t(_,g,w,y,k,5,r[20]),y=t(y,_,g,w,R,9,r[21]),w=t(w,y,_,g,$,14,r[22]),g=t(g,w,y,_,q,20,r[23]),_=t(_,g,w,y,S,5,r[24]),y=t(y,_,g,w,T,9,r[25]),w=t(w,y,_,g,F,14,r[26]),g=t(g,w,y,_,b,20,r[27]),_=t(_,g,w,y,I,5,r[28]),y=t(y,_,g,w,D,9,r[29]),w=t(w,y,_,g,P,14,r[30]),g=t(g,w,y,_,L,20,r[31]),_=c(_,g,w,y,k,4,r[32]),y=c(y,_,g,w,b,11,r[33]),w=c(w,y,_,g,m,16,r[34]),g=c(g,w,y,_,T,23,r[35]),_=c(_,g,w,y,C,4,r[36]),y=c(y,_,g,w,q,11,r[37]),w=c(w,y,_,g,P,16,r[38]),g=c(g,w,y,_,R,23,r[39]),_=c(_,g,w,y,I,4,r[40]),y=c(y,_,g,w,A,11,r[41]),w=c(w,y,_,g,F,16,r[42]),g=c(g,w,y,_,z,23,r[43]),_=c(_,g,w,y,S,4,r[44]),y=c(y,_,g,w,L,11,r[45]),w=c(w,y,_,g,$,16,r[46]),g=c(g,w,y,_,D,23,r[47]),_=n(_,g,w,y,A,6,r[48]),y=n(y,_,g,w,P,10,r[49]),w=n(w,y,_,g,T,15,r[50]),g=n(g,w,y,_,k,21,r[51]),_=n(_,g,w,y,L,6,r[52]),y=n(y,_,g,w,F,10,r[53]),w=n(w,y,_,g,R,15,r[54]),g=n(g,w,y,_,C,21,r[55]),_=n(_,g,w,y,b,6,r[56]),y=n(y,_,g,w,$,10,r[57]),w=n(w,y,_,g,z,15,r[58]),g=n(g,w,y,_,I,21,r[59]),_=n(_,g,w,y,q,6,r[60]),y=n(y,_,g,w,m,10,r[61]),w=n(w,y,_,g,D,15,r[62]),g=n(g,w,y,_,S,21,r[63]),s[0]=s[0]+_|0,s[1]=s[1]+g|0,s[2]=s[2]+w|0,s[3]=s[3]+y|0},_doFinalize:function(){var v=this._data,f=v.words,E=this._nDataBytes*8,p=v.sigBytes*8;f[p>>>5]|=128<<24-p%32;var a=e.floor(E/4294967296),s=E;f[(p+64>>>9<<4)+15]=(a<<8|a>>>24)&16711935|(a<<24|a>>>8)&4278255360,f[(p+64>>>9<<4)+14]=(s<<8|s>>>24)&16711935|(s<<24|s>>>8)&4278255360,v.sigBytes=(f.length+1)*4,this._process();for(var A=this._hash,C=A.words,D=0;D<4;D++){var F=C[D];C[D]=(F<<8|F>>>24)&16711935|(F<<24|F>>>8)&4278255360}return A},clone:function(){var v=d.clone.call(this);return v._hash=this._hash.clone(),v}});function u(v,f,E,p,a,s,A){var C=v+(f&E|~f&p)+a+A;return(C<<s|C>>>32-s)+f}function t(v,f,E,p,a,s,A){var C=v+(f&p|E&~p)+a+A;return(C<<s|C>>>32-s)+f}function c(v,f,E,p,a,s,A){var C=v+(f^E^p)+a+A;return(C<<s|C>>>32-s)+f}function n(v,f,E,p,a,s,A){var C=v+(E^(f|~p))+a+A;return(C<<s|C>>>32-s)+f}o.MD5=d._createHelper(i),o.HmacMD5=d._createHmacHelper(i)})(Math),x.MD5})});var Ae=U((P0,ir)=>{H();(function(x,e){typeof P0=="object"?ir.exports=P0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(P0,function(x){return(function(){var e=x,o=e.lib,h=o.WordArray,B=o.Hasher,d=e.algo,l=[],r=d.SHA1=B.extend({_doReset:function(){this._hash=new h.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(i,u){for(var t=this._hash.words,c=t[0],n=t[1],v=t[2],f=t[3],E=t[4],p=0;p<80;p++){if(p<16)l[p]=i[u+p]|0;else{var a=l[p-3]^l[p-8]^l[p-14]^l[p-16];l[p]=a<<1|a>>>31}var s=(c<<5|c>>>27)+E+l[p];p<20?s+=(n&v|~n&f)+1518500249:p<40?s+=(n^v^f)+1859775393:p<60?s+=(n&v|n&f|v&f)-1894007588:s+=(n^v^f)-899497514,E=f,f=v,v=n<<30|n>>>2,n=c,c=s}t[0]=t[0]+c|0,t[1]=t[1]+n|0,t[2]=t[2]+v|0,t[3]=t[3]+f|0,t[4]=t[4]+E|0},_doFinalize:function(){var i=this._data,u=i.words,t=this._nDataBytes*8,c=i.sigBytes*8;return u[c>>>5]|=128<<24-c%32,u[(c+64>>>9<<4)+14]=Math.floor(t/4294967296),u[(c+64>>>9<<4)+15]=t,i.sigBytes=u.length*4,this._process(),this._hash},clone:function(){var i=B.clone.call(this);return i._hash=this._hash.clone(),i}});e.SHA1=B._createHelper(r),e.HmacSHA1=B._createHmacHelper(r)})(),x.SHA1})});var N0=U((I0,nr)=>{H();(function(x,e){typeof I0=="object"?nr.exports=I0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(I0,function(x){return(function(e){var o=x,h=o.lib,B=h.WordArray,d=h.Hasher,l=o.algo,r=[],i=[];(function(){function c(E){for(var p=e.sqrt(E),a=2;a<=p;a++)if(!(E%a))return!1;return!0}function n(E){return(E-(E|0))*4294967296|0}for(var v=2,f=0;f<64;)c(v)&&(f<8&&(r[f]=n(e.pow(v,1/2))),i[f]=n(e.pow(v,1/3)),f++),v++})();var u=[],t=l.SHA256=d.extend({_doReset:function(){this._hash=new B.init(r.slice(0))},_doProcessBlock:function(c,n){for(var v=this._hash.words,f=v[0],E=v[1],p=v[2],a=v[3],s=v[4],A=v[5],C=v[6],D=v[7],F=0;F<64;F++){if(F<16)u[F]=c[n+F]|0;else{var q=u[F-15],k=(q<<25|q>>>7)^(q<<14|q>>>18)^q>>>3,z=u[F-2],P=(z<<15|z>>>17)^(z<<13|z>>>19)^z>>>10;u[F]=k+u[F-7]+P+u[F-16]}var b=s&A^~s&C,S=f&E^f&p^E&p,R=(f<<30|f>>>2)^(f<<19|f>>>13)^(f<<10|f>>>22),m=(s<<26|s>>>6)^(s<<21|s>>>11)^(s<<7|s>>>25),L=D+m+b+i[F]+u[F],I=R+S;D=C,C=A,A=s,s=a+L|0,a=p,p=E,E=f,f=L+I|0}v[0]=v[0]+f|0,v[1]=v[1]+E|0,v[2]=v[2]+p|0,v[3]=v[3]+a|0,v[4]=v[4]+s|0,v[5]=v[5]+A|0,v[6]=v[6]+C|0,v[7]=v[7]+D|0},_doFinalize:function(){var c=this._data,n=c.words,v=this._nDataBytes*8,f=c.sigBytes*8;return n[f>>>5]|=128<<24-f%32,n[(f+64>>>9<<4)+14]=e.floor(v/4294967296),n[(f+64>>>9<<4)+15]=v,c.sigBytes=n.length*4,this._process(),this._hash},clone:function(){var c=d.clone.call(this);return c._hash=this._hash.clone(),c}});o.SHA256=d._createHelper(t),o.HmacSHA256=d._createHmacHelper(t)})(Math),x.SHA256})});var or=U((L0,ar)=>{H();(function(x,e,o){typeof L0=="object"?ar.exports=L0=e(j(),N0()):typeof define=="function"&&define.amd?define(["./core","./sha256"],e):e(x.CryptoJS)})(L0,function(x){return(function(){var e=x,o=e.lib,h=o.WordArray,B=e.algo,d=B.SHA256,l=B.SHA224=d.extend({_doReset:function(){this._hash=new h.init([3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428])},_doFinalize:function(){var r=d._doFinalize.call(this);return r.sigBytes-=4,r}});e.SHA224=d._createHelper(l),e.HmacSHA224=d._createHmacHelper(l)})(),x.SHA224})});var pe=U((T0,sr)=>{H();(function(x,e,o){typeof T0=="object"?sr.exports=T0=e(j(),F0()):typeof define=="function"&&define.amd?define(["./core","./x64-core"],e):e(x.CryptoJS)})(T0,function(x){return(function(){var e=x,o=e.lib,h=o.Hasher,B=e.x64,d=B.Word,l=B.WordArray,r=e.algo;function i(){return d.create.apply(d,arguments)}var u=[i(1116352408,3609767458),i(1899447441,602891725),i(3049323471,3964484399),i(3921009573,2173295548),i(961987163,4081628472),i(1508970993,3053834265),i(2453635748,2937671579),i(2870763221,3664609560),i(3624381080,2734883394),i(310598401,1164996542),i(607225278,1323610764),i(1426881987,3590304994),i(1925078388,4068182383),i(2162078206,991336113),i(2614888103,633803317),i(3248222580,3479774868),i(3835390401,2666613458),i(4022224774,944711139),i(264347078,2341262773),i(604807628,2007800933),i(770255983,1495990901),i(1249150122,1856431235),i(1555081692,3175218132),i(1996064986,2198950837),i(2554220882,3999719339),i(2821834349,766784016),i(2952996808,2566594879),i(3210313671,3203337956),i(3336571891,1034457026),i(3584528711,2466948901),i(113926993,3758326383),i(338241895,168717936),i(666307205,1188179964),i(773529912,1546045734),i(1294757372,1522805485),i(1396182291,2643833823),i(1695183700,2343527390),i(1986661051,1014477480),i(2177026350,1206759142),i(2456956037,344077627),i(2730485921,1290863460),i(2820302411,3158454273),i(3259730800,3505952657),i(3345764771,106217008),i(3516065817,3606008344),i(3600352804,1432725776),i(4094571909,1467031594),i(275423344,851169720),i(430227734,3100823752),i(506948616,1363258195),i(659060556,3750685593),i(883997877,3785050280),i(958139571,3318307427),i(1322822218,3812723403),i(1537002063,2003034995),i(1747873779,3602036899),i(1955562222,1575990012),i(2024104815,1125592928),i(2227730452,2716904306),i(2361852424,442776044),i(2428436474,593698344),i(2756734187,3733110249),i(3204031479,2999351573),i(3329325298,3815920427),i(3391569614,3928383900),i(3515267271,566280711),i(3940187606,3454069534),i(4118630271,4000239992),i(116418474,1914138554),i(174292421,2731055270),i(289380356,3203993006),i(460393269,320620315),i(685471733,587496836),i(852142971,1086792851),i(1017036298,365543100),i(1126000580,2618297676),i(1288033470,3409855158),i(1501505948,4234509866),i(1607167915,987167468),i(1816402316,1246189591)],t=[];(function(){for(var n=0;n<80;n++)t[n]=i()})();var c=r.SHA512=h.extend({_doReset:function(){this._hash=new l.init([new d.init(1779033703,4089235720),new d.init(3144134277,2227873595),new d.init(1013904242,4271175723),new d.init(2773480762,1595750129),new d.init(1359893119,2917565137),new d.init(2600822924,725511199),new d.init(528734635,4215389547),new d.init(1541459225,327033209)])},_doProcessBlock:function(n,v){for(var f=this._hash.words,E=f[0],p=f[1],a=f[2],s=f[3],A=f[4],C=f[5],D=f[6],F=f[7],q=E.high,k=E.low,z=p.high,P=p.low,b=a.high,S=a.low,R=s.high,m=s.low,L=A.high,I=A.low,T=C.high,$=C.low,_=D.high,g=D.low,w=F.high,y=F.low,K=q,X=k,Z=z,W=P,u0=b,o0=S,Be=R,l0=m,e0=L,J=I,y0=T,B0=$,g0=_,C0=g,Ce=w,E0=y,r0=0;r0<80;r0++){var Y,t0,m0=t[r0];if(r0<16)t0=m0.high=n[v+r0*2]|0,Y=m0.low=n[v+r0*2+1]|0;else{var me=t[r0-15],s0=me.high,A0=me.low,ox=(s0>>>1|A0<<31)^(s0>>>8|A0<<24)^s0>>>7,we=(A0>>>1|s0<<31)^(A0>>>8|s0<<24)^(A0>>>7|s0<<25),ke=t[r0-2],f0=ke.high,p0=ke.low,sx=(f0>>>19|p0<<13)^(f0<<3|p0>>>29)^f0>>>6,Se=(p0>>>19|f0<<13)^(p0<<3|f0>>>29)^(p0>>>6|f0<<26),He=t[r0-7],fx=He.high,cx=He.low,qe=t[r0-16],dx=qe.high,ze=qe.low;Y=we+cx,t0=ox+fx+(Y>>>0<we>>>0?1:0),Y=Y+Se,t0=t0+sx+(Y>>>0<Se>>>0?1:0),Y=Y+ze,t0=t0+dx+(Y>>>0<ze>>>0?1:0),m0.high=t0,m0.low=Y}var vx=e0&y0^~e0&g0,Re=J&B0^~J&C0,hx=K&Z^K&u0^Z&u0,ux=X&W^X&o0^W&o0,lx=(K>>>28|X<<4)^(K<<30|X>>>2)^(K<<25|X>>>7),Pe=(X>>>28|K<<4)^(X<<30|K>>>2)^(X<<25|K>>>7),Bx=(e0>>>14|J<<18)^(e0>>>18|J<<14)^(e0<<23|J>>>9),Cx=(J>>>14|e0<<18)^(J>>>18|e0<<14)^(J<<23|e0>>>9),Ie=u[r0],Ex=Ie.high,Ne=Ie.low,Q=E0+Cx,i0=Ce+Bx+(Q>>>0<E0>>>0?1:0),Q=Q+Re,i0=i0+vx+(Q>>>0<Re>>>0?1:0),Q=Q+Ne,i0=i0+Ex+(Q>>>0<Ne>>>0?1:0),Q=Q+Y,i0=i0+t0+(Q>>>0<Y>>>0?1:0),Le=Pe+ux,Ax=lx+hx+(Le>>>0<Pe>>>0?1:0);Ce=g0,E0=C0,g0=y0,C0=B0,y0=e0,B0=J,J=l0+Q|0,e0=Be+i0+(J>>>0<l0>>>0?1:0)|0,Be=u0,l0=o0,u0=Z,o0=W,Z=K,W=X,X=Q+Le|0,K=i0+Ax+(X>>>0<Q>>>0?1:0)|0}k=E.low=k+X,E.high=q+K+(k>>>0<X>>>0?1:0),P=p.low=P+W,p.high=z+Z+(P>>>0<W>>>0?1:0),S=a.low=S+o0,a.high=b+u0+(S>>>0<o0>>>0?1:0),m=s.low=m+l0,s.high=R+Be+(m>>>0<l0>>>0?1:0),I=A.low=I+J,A.high=L+e0+(I>>>0<J>>>0?1:0),$=C.low=$+B0,C.high=T+y0+($>>>0<B0>>>0?1:0),g=D.low=g+C0,D.high=_+g0+(g>>>0<C0>>>0?1:0),y=F.low=y+E0,F.high=w+Ce+(y>>>0<E0>>>0?1:0)},_doFinalize:function(){var n=this._data,v=n.words,f=this._nDataBytes*8,E=n.sigBytes*8;v[E>>>5]|=128<<24-E%32,v[(E+128>>>10<<5)+30]=Math.floor(f/4294967296),v[(E+128>>>10<<5)+31]=f,n.sigBytes=v.length*4,this._process();var p=this._hash.toX32();return p},clone:function(){var n=h.clone.call(this);return n._hash=this._hash.clone(),n},blockSize:1024/32});e.SHA512=h._createHelper(c),e.HmacSHA512=h._createHmacHelper(c)})(),x.SHA512})});var cr=U((W0,fr)=>{H();(function(x,e,o){typeof W0=="object"?fr.exports=W0=e(j(),F0(),pe()):typeof define=="function"&&define.amd?define(["./core","./x64-core","./sha512"],e):e(x.CryptoJS)})(W0,function(x){return(function(){var e=x,o=e.x64,h=o.Word,B=o.WordArray,d=e.algo,l=d.SHA512,r=d.SHA384=l.extend({_doReset:function(){this._hash=new B.init([new h.init(3418070365,3238371032),new h.init(1654270250,914150663),new h.init(2438529370,812702999),new h.init(355462360,4144912697),new h.init(1731405415,4290775857),new h.init(2394180231,1750603025),new h.init(3675008525,1694076839),new h.init(1203062813,3204075428)])},_doFinalize:function(){var i=l._doFinalize.call(this);return i.sigBytes-=16,i}});e.SHA384=l._createHelper(r),e.HmacSHA384=l._createHmacHelper(r)})(),x.SHA384})});var vr=U((U0,dr)=>{H();(function(x,e,o){typeof U0=="object"?dr.exports=U0=e(j(),F0()):typeof define=="function"&&define.amd?define(["./core","./x64-core"],e):e(x.CryptoJS)})(U0,function(x){return(function(e){var o=x,h=o.lib,B=h.WordArray,d=h.Hasher,l=o.x64,r=l.Word,i=o.algo,u=[],t=[],c=[];(function(){for(var f=1,E=0,p=0;p<24;p++){u[f+5*E]=(p+1)*(p+2)/2%64;var a=E%5,s=(2*f+3*E)%5;f=a,E=s}for(var f=0;f<5;f++)for(var E=0;E<5;E++)t[f+5*E]=E+(2*f+3*E)%5*5;for(var A=1,C=0;C<24;C++){for(var D=0,F=0,q=0;q<7;q++){if(A&1){var k=(1<<q)-1;k<32?F^=1<<k:D^=1<<k-32}A&128?A=A<<1^113:A<<=1}c[C]=r.create(D,F)}})();var n=[];(function(){for(var f=0;f<25;f++)n[f]=r.create()})();var v=i.SHA3=d.extend({cfg:d.cfg.extend({outputLength:512}),_doReset:function(){for(var f=this._state=[],E=0;E<25;E++)f[E]=new r.init;this.blockSize=(1600-2*this.cfg.outputLength)/32},_doProcessBlock:function(f,E){for(var p=this._state,a=this.blockSize/2,s=0;s<a;s++){var A=f[E+2*s],C=f[E+2*s+1];A=(A<<8|A>>>24)&16711935|(A<<24|A>>>8)&4278255360,C=(C<<8|C>>>24)&16711935|(C<<24|C>>>8)&4278255360;var D=p[s];D.high^=C,D.low^=A}for(var F=0;F<24;F++){for(var q=0;q<5;q++){for(var k=0,z=0,P=0;P<5;P++){var D=p[q+5*P];k^=D.high,z^=D.low}var b=n[q];b.high=k,b.low=z}for(var q=0;q<5;q++)for(var S=n[(q+4)%5],R=n[(q+1)%5],m=R.high,L=R.low,k=S.high^(m<<1|L>>>31),z=S.low^(L<<1|m>>>31),P=0;P<5;P++){var D=p[q+5*P];D.high^=k,D.low^=z}for(var I=1;I<25;I++){var k,z,D=p[I],T=D.high,$=D.low,_=u[I];_<32?(k=T<<_|$>>>32-_,z=$<<_|T>>>32-_):(k=$<<_-32|T>>>64-_,z=T<<_-32|$>>>64-_);var g=n[t[I]];g.high=k,g.low=z}var w=n[0],y=p[0];w.high=y.high,w.low=y.low;for(var q=0;q<5;q++)for(var P=0;P<5;P++){var I=q+5*P,D=p[I],K=n[I],X=n[(q+1)%5+5*P],Z=n[(q+2)%5+5*P];D.high=K.high^~X.high&Z.high,D.low=K.low^~X.low&Z.low}var D=p[0],W=c[F];D.high^=W.high,D.low^=W.low}},_doFinalize:function(){var f=this._data,E=f.words,p=this._nDataBytes*8,a=f.sigBytes*8,s=this.blockSize*32;E[a>>>5]|=1<<24-a%32,E[(e.ceil((a+1)/s)*s>>>5)-1]|=128,f.sigBytes=E.length*4,this._process();for(var A=this._state,C=this.cfg.outputLength/8,D=C/8,F=[],q=0;q<D;q++){var k=A[q],z=k.high,P=k.low;z=(z<<8|z>>>24)&16711935|(z<<24|z>>>8)&4278255360,P=(P<<8|P>>>24)&16711935|(P<<24|P>>>8)&4278255360,F.push(P),F.push(z)}return new B.init(F,C)},clone:function(){for(var f=d.clone.call(this),E=f._state=this._state.slice(0),p=0;p<25;p++)E[p]=E[p].clone();return f}});o.SHA3=d._createHelper(v),o.HmacSHA3=d._createHmacHelper(v)})(Math),x.SHA3})});var ur=U((O0,hr)=>{H();(function(x,e){typeof O0=="object"?hr.exports=O0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(O0,function(x){/** @preserve
	(c) 2012 by Cédric Mesnil. All rights reserved.

	Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

	    - Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
	    - Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
	*/return(function(e){var o=x,h=o.lib,B=h.WordArray,d=h.Hasher,l=o.algo,r=B.create([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8,3,10,14,4,9,15,8,1,2,7,0,6,13,11,5,12,1,9,11,10,0,8,12,4,13,3,7,15,14,5,6,2,4,0,5,9,7,12,2,10,14,1,3,8,11,6,15,13]),i=B.create([5,14,7,0,9,2,11,4,13,6,15,8,1,10,3,12,6,11,3,7,0,13,5,10,14,15,8,12,4,9,1,2,15,5,1,3,7,14,6,9,11,8,12,2,10,0,4,13,8,6,4,1,3,11,15,0,5,12,2,13,9,7,10,14,12,15,10,4,1,5,8,7,6,2,13,14,0,3,9,11]),u=B.create([11,14,15,12,5,8,7,9,11,13,14,15,6,7,9,8,7,6,8,13,11,9,7,15,7,12,15,9,11,7,13,12,11,13,6,7,14,9,13,15,14,8,13,6,5,12,7,5,11,12,14,15,14,15,9,8,9,14,5,6,8,6,5,12,9,15,5,11,6,8,13,12,5,12,13,14,11,8,5,6]),t=B.create([8,9,9,11,13,15,15,5,7,7,8,11,14,14,12,6,9,13,15,7,12,8,9,11,7,7,12,7,6,15,13,11,9,7,15,11,8,6,6,14,12,13,5,14,13,13,7,5,15,5,8,11,14,14,6,14,6,9,12,9,12,5,15,8,8,5,12,9,12,5,14,6,8,13,6,5,15,13,11,11]),c=B.create([0,1518500249,1859775393,2400959708,2840853838]),n=B.create([1352829926,1548603684,1836072691,2053994217,0]),v=l.RIPEMD160=d.extend({_doReset:function(){this._hash=B.create([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(C,D){for(var F=0;F<16;F++){var q=D+F,k=C[q];C[q]=(k<<8|k>>>24)&16711935|(k<<24|k>>>8)&4278255360}var z=this._hash.words,P=c.words,b=n.words,S=r.words,R=i.words,m=u.words,L=t.words,I,T,$,_,g,w,y,K,X,Z;w=I=z[0],y=T=z[1],K=$=z[2],X=_=z[3],Z=g=z[4];for(var W,F=0;F<80;F+=1)W=I+C[D+S[F]]|0,F<16?W+=f(T,$,_)+P[0]:F<32?W+=E(T,$,_)+P[1]:F<48?W+=p(T,$,_)+P[2]:F<64?W+=a(T,$,_)+P[3]:W+=s(T,$,_)+P[4],W=W|0,W=A(W,m[F]),W=W+g|0,I=g,g=_,_=A($,10),$=T,T=W,W=w+C[D+R[F]]|0,F<16?W+=s(y,K,X)+b[0]:F<32?W+=a(y,K,X)+b[1]:F<48?W+=p(y,K,X)+b[2]:F<64?W+=E(y,K,X)+b[3]:W+=f(y,K,X)+b[4],W=W|0,W=A(W,L[F]),W=W+Z|0,w=Z,Z=X,X=A(K,10),K=y,y=W;W=z[1]+$+X|0,z[1]=z[2]+_+Z|0,z[2]=z[3]+g+w|0,z[3]=z[4]+I+y|0,z[4]=z[0]+T+K|0,z[0]=W},_doFinalize:function(){var C=this._data,D=C.words,F=this._nDataBytes*8,q=C.sigBytes*8;D[q>>>5]|=128<<24-q%32,D[(q+64>>>9<<4)+14]=(F<<8|F>>>24)&16711935|(F<<24|F>>>8)&4278255360,C.sigBytes=(D.length+1)*4,this._process();for(var k=this._hash,z=k.words,P=0;P<5;P++){var b=z[P];z[P]=(b<<8|b>>>24)&16711935|(b<<24|b>>>8)&4278255360}return k},clone:function(){var C=d.clone.call(this);return C._hash=this._hash.clone(),C}});function f(C,D,F){return C^D^F}function E(C,D,F){return C&D|~C&F}function p(C,D,F){return(C|~D)^F}function a(C,D,F){return C&F|D&~F}function s(C,D,F){return C^(D|~F)}function A(C,D){return C<<D|C>>>32-D}o.RIPEMD160=d._createHelper(v),o.HmacRIPEMD160=d._createHmacHelper(v)})(Math),x.RIPEMD160})});var $0=U((j0,lr)=>{H();(function(x,e){typeof j0=="object"?lr.exports=j0=e(j()):typeof define=="function"&&define.amd?define(["./core"],e):e(x.CryptoJS)})(j0,function(x){(function(){var e=x,o=e.lib,h=o.Base,B=e.enc,d=B.Utf8,l=e.algo,r=l.HMAC=h.extend({init:function(i,u){i=this._hasher=new i.init,typeof u=="string"&&(u=d.parse(u));var t=i.blockSize,c=t*4;u.sigBytes>c&&(u=i.finalize(u)),u.clamp();for(var n=this._oKey=u.clone(),v=this._iKey=u.clone(),f=n.words,E=v.words,p=0;p<t;p++)f[p]^=1549556828,E[p]^=909522486;n.sigBytes=v.sigBytes=c,this.reset()},reset:function(){var i=this._hasher;i.reset(),i.update(this._iKey)},update:function(i){return this._hasher.update(i),this},finalize:function(i){var u=this._hasher,t=u.finalize(i);u.reset();var c=u.finalize(this._oKey.clone().concat(t));return c}})})()})});var Cr=U((X0,Br)=>{H();(function(x,e,o){typeof X0=="object"?Br.exports=X0=e(j(),N0(),$0()):typeof define=="function"&&define.amd?define(["./core","./sha256","./hmac"],e):e(x.CryptoJS)})(X0,function(x){return(function(){var e=x,o=e.lib,h=o.Base,B=o.WordArray,d=e.algo,l=d.SHA256,r=d.HMAC,i=d.PBKDF2=h.extend({cfg:h.extend({keySize:128/32,hasher:l,iterations:25e4}),init:function(u){this.cfg=this.cfg.extend(u)},compute:function(u,t){for(var c=this.cfg,n=r.create(c.hasher,u),v=B.create(),f=B.create([1]),E=v.words,p=f.words,a=c.keySize,s=c.iterations;E.length<a;){var A=n.update(t).finalize(f);n.reset();for(var C=A.words,D=C.length,F=A,q=1;q<s;q++){F=n.finalize(F),n.reset();for(var k=F.words,z=0;z<D;z++)C[z]^=k[z]}v.concat(A),p[0]++}return v.sigBytes=a*4,v}});e.PBKDF2=function(u,t,c){return i.create(c).compute(u,t)}})(),x.PBKDF2})});var x0=U((K0,Er)=>{H();(function(x,e,o){typeof K0=="object"?Er.exports=K0=e(j(),Ae(),$0()):typeof define=="function"&&define.amd?define(["./core","./sha1","./hmac"],e):e(x.CryptoJS)})(K0,function(x){return(function(){var e=x,o=e.lib,h=o.Base,B=o.WordArray,d=e.algo,l=d.MD5,r=d.EvpKDF=h.extend({cfg:h.extend({keySize:128/32,hasher:l,iterations:1}),init:function(i){this.cfg=this.cfg.extend(i)},compute:function(i,u){for(var t,c=this.cfg,n=c.hasher.create(),v=B.create(),f=v.words,E=c.keySize,p=c.iterations;f.length<E;){t&&n.update(t),t=n.update(i).finalize(u),n.reset();for(var a=1;a<p;a++)t=n.finalize(t),n.reset();v.concat(t)}return v.sigBytes=E*4,v}});e.EvpKDF=function(i,u,t){return r.create(t).compute(i,u)}})(),x.EvpKDF})});var M=U((G0,Ar)=>{H();(function(x,e,o){typeof G0=="object"?Ar.exports=G0=e(j(),x0()):typeof define=="function"&&define.amd?define(["./core","./evpkdf"],e):e(x.CryptoJS)})(G0,function(x){x.lib.Cipher||(function(e){var o=x,h=o.lib,B=h.Base,d=h.WordArray,l=h.BufferedBlockAlgorithm,r=o.enc,i=r.Utf8,u=r.Base64,t=o.algo,c=t.EvpKDF,n=h.Cipher=l.extend({cfg:B.extend(),createEncryptor:function(b,S){return this.create(this._ENC_XFORM_MODE,b,S)},createDecryptor:function(b,S){return this.create(this._DEC_XFORM_MODE,b,S)},init:function(b,S,R){this.cfg=this.cfg.extend(R),this._xformMode=b,this._key=S,this.reset()},reset:function(){l.reset.call(this),this._doReset()},process:function(b){return this._append(b),this._process()},finalize:function(b){b&&this._append(b);var S=this._doFinalize();return S},keySize:128/32,ivSize:128/32,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:(function(){function b(S){return typeof S=="string"?P:q}return function(S){return{encrypt:function(R,m,L){return b(m).encrypt(S,R,m,L)},decrypt:function(R,m,L){return b(m).decrypt(S,R,m,L)}}}})()}),v=h.StreamCipher=n.extend({_doFinalize:function(){var b=this._process(!0);return b},blockSize:1}),f=o.mode={},E=h.BlockCipherMode=B.extend({createEncryptor:function(b,S){return this.Encryptor.create(b,S)},createDecryptor:function(b,S){return this.Decryptor.create(b,S)},init:function(b,S){this._cipher=b,this._iv=S}}),p=f.CBC=(function(){var b=E.extend();b.Encryptor=b.extend({processBlock:function(R,m){var L=this._cipher,I=L.blockSize;S.call(this,R,m,I),L.encryptBlock(R,m),this._prevBlock=R.slice(m,m+I)}}),b.Decryptor=b.extend({processBlock:function(R,m){var L=this._cipher,I=L.blockSize,T=R.slice(m,m+I);L.decryptBlock(R,m),S.call(this,R,m,I),this._prevBlock=T}});function S(R,m,L){var I,T=this._iv;T?(I=T,this._iv=e):I=this._prevBlock;for(var $=0;$<L;$++)R[m+$]^=I[$]}return b})(),a=o.pad={},s=a.Pkcs7={pad:function(b,S){for(var R=S*4,m=R-b.sigBytes%R,L=m<<24|m<<16|m<<8|m,I=[],T=0;T<m;T+=4)I.push(L);var $=d.create(I,m);b.concat($)},unpad:function(b){var S=b.words[b.sigBytes-1>>>2]&255;b.sigBytes-=S}},A=h.BlockCipher=n.extend({cfg:n.cfg.extend({mode:p,padding:s}),reset:function(){var b;n.reset.call(this);var S=this.cfg,R=S.iv,m=S.mode;this._xformMode==this._ENC_XFORM_MODE?b=m.createEncryptor:(b=m.createDecryptor,this._minBufferSize=1),this._mode&&this._mode.__creator==b?this._mode.init(this,R&&R.words):(this._mode=b.call(m,this,R&&R.words),this._mode.__creator=b)},_doProcessBlock:function(b,S){this._mode.processBlock(b,S)},_doFinalize:function(){var b,S=this.cfg.padding;return this._xformMode==this._ENC_XFORM_MODE?(S.pad(this._data,this.blockSize),b=this._process(!0)):(b=this._process(!0),S.unpad(b)),b},blockSize:128/32}),C=h.CipherParams=B.extend({init:function(b){this.mixIn(b)},toString:function(b){return(b||this.formatter).stringify(this)}}),D=o.format={},F=D.OpenSSL={stringify:function(b){var S,R=b.ciphertext,m=b.salt;return m?S=d.create([1398893684,1701076831]).concat(m).concat(R):S=R,S.toString(u)},parse:function(b){var S,R=u.parse(b),m=R.words;return m[0]==1398893684&&m[1]==1701076831&&(S=d.create(m.slice(2,4)),m.splice(0,4),R.sigBytes-=16),C.create({ciphertext:R,salt:S})}},q=h.SerializableCipher=B.extend({cfg:B.extend({format:F}),encrypt:function(b,S,R,m){m=this.cfg.extend(m);var L=b.createEncryptor(R,m),I=L.finalize(S),T=L.cfg;return C.create({ciphertext:I,key:R,iv:T.iv,algorithm:b,mode:T.mode,padding:T.padding,blockSize:b.blockSize,formatter:m.format})},decrypt:function(b,S,R,m){m=this.cfg.extend(m),S=this._parse(S,m.format);var L=b.createDecryptor(R,m).finalize(S.ciphertext);return L},_parse:function(b,S){return typeof b=="string"?S.parse(b,this):b}}),k=o.kdf={},z=k.OpenSSL={execute:function(b,S,R,m,L){if(m||(m=d.random(64/8)),L)var I=c.create({keySize:S+R,hasher:L}).compute(b,m);else var I=c.create({keySize:S+R}).compute(b,m);var T=d.create(I.words.slice(S),R*4);return I.sigBytes=S*4,C.create({key:I,iv:T,salt:m})}},P=h.PasswordBasedCipher=q.extend({cfg:q.cfg.extend({kdf:z}),encrypt:function(b,S,R,m){m=this.cfg.extend(m);var L=m.kdf.execute(R,b.keySize,b.ivSize,m.salt,m.hasher);m.iv=L.iv;var I=q.encrypt.call(this,b,S,L.key,m);return I.mixIn(L),I},decrypt:function(b,S,R,m){m=this.cfg.extend(m),S=this._parse(S,m.format);var L=m.kdf.execute(R,b.keySize,b.ivSize,S.salt,m.hasher);m.iv=L.iv;var I=q.decrypt.call(this,b,S,L.key,m);return I}})})()})});var Dr=U((M0,pr)=>{H();(function(x,e,o){typeof M0=="object"?pr.exports=M0=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(M0,function(x){return x.mode.CFB=(function(){var e=x.lib.BlockCipherMode.extend();e.Encryptor=e.extend({processBlock:function(h,B){var d=this._cipher,l=d.blockSize;o.call(this,h,B,l,d),this._prevBlock=h.slice(B,B+l)}}),e.Decryptor=e.extend({processBlock:function(h,B){var d=this._cipher,l=d.blockSize,r=h.slice(B,B+l);o.call(this,h,B,l,d),this._prevBlock=r}});function o(h,B,d,l){var r,i=this._iv;i?(r=i.slice(0),this._iv=void 0):r=this._prevBlock,l.encryptBlock(r,0);for(var u=0;u<d;u++)h[B+u]^=r[u]}return e})(),x.mode.CFB})});var br=U((V0,Fr)=>{H();(function(x,e,o){typeof V0=="object"?Fr.exports=V0=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(V0,function(x){return x.mode.CTR=(function(){var e=x.lib.BlockCipherMode.extend(),o=e.Encryptor=e.extend({processBlock:function(h,B){var d=this._cipher,l=d.blockSize,r=this._iv,i=this._counter;r&&(i=this._counter=r.slice(0),this._iv=void 0);var u=i.slice(0);d.encryptBlock(u,0),i[l-1]=i[l-1]+1|0;for(var t=0;t<l;t++)h[B+t]^=u[t]}});return e.Decryptor=o,e})(),x.mode.CTR})});var yr=U((Z0,_r)=>{H();(function(x,e,o){typeof Z0=="object"?_r.exports=Z0=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(Z0,function(x){/** @preserve
 * Counter block mode compatible with  Dr Brian Gladman fileenc.c
 * derived from CryptoJS.mode.CTR
 * Jan Hruby jhruby.web@gmail.com
 */return x.mode.CTRGladman=(function(){var e=x.lib.BlockCipherMode.extend();function o(d){if((d>>24&255)===255){var l=d>>16&255,r=d>>8&255,i=d&255;l===255?(l=0,r===255?(r=0,i===255?i=0:++i):++r):++l,d=0,d+=l<<16,d+=r<<8,d+=i}else d+=1<<24;return d}function h(d){return(d[0]=o(d[0]))===0&&(d[1]=o(d[1])),d}var B=e.Encryptor=e.extend({processBlock:function(d,l){var r=this._cipher,i=r.blockSize,u=this._iv,t=this._counter;u&&(t=this._counter=u.slice(0),this._iv=void 0),h(t);var c=t.slice(0);r.encryptBlock(c,0);for(var n=0;n<i;n++)d[l+n]^=c[n]}});return e.Decryptor=B,e})(),x.mode.CTRGladman})});var mr=U((J0,gr)=>{H();(function(x,e,o){typeof J0=="object"?gr.exports=J0=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(J0,function(x){return x.mode.OFB=(function(){var e=x.lib.BlockCipherMode.extend(),o=e.Encryptor=e.extend({processBlock:function(h,B){var d=this._cipher,l=d.blockSize,r=this._iv,i=this._keystream;r&&(i=this._keystream=r.slice(0),this._iv=void 0),d.encryptBlock(i,0);for(var u=0;u<l;u++)h[B+u]^=i[u]}});return e.Decryptor=o,e})(),x.mode.OFB})});var kr=U((Q0,wr)=>{H();(function(x,e,o){typeof Q0=="object"?wr.exports=Q0=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(Q0,function(x){return x.mode.ECB=(function(){var e=x.lib.BlockCipherMode.extend();return e.Encryptor=e.extend({processBlock:function(o,h){this._cipher.encryptBlock(o,h)}}),e.Decryptor=e.extend({processBlock:function(o,h){this._cipher.decryptBlock(o,h)}}),e})(),x.mode.ECB})});var Hr=U((Y0,Sr)=>{H();(function(x,e,o){typeof Y0=="object"?Sr.exports=Y0=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(Y0,function(x){return x.pad.AnsiX923={pad:function(e,o){var h=e.sigBytes,B=o*4,d=B-h%B,l=h+d-1;e.clamp(),e.words[l>>>2]|=d<<24-l%4*8,e.sigBytes+=d},unpad:function(e){var o=e.words[e.sigBytes-1>>>2]&255;e.sigBytes-=o}},x.pad.Ansix923})});var zr=U((ee,qr)=>{H();(function(x,e,o){typeof ee=="object"?qr.exports=ee=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(ee,function(x){return x.pad.Iso10126={pad:function(e,o){var h=o*4,B=h-e.sigBytes%h;e.concat(x.lib.WordArray.random(B-1)).concat(x.lib.WordArray.create([B<<24],1))},unpad:function(e){var o=e.words[e.sigBytes-1>>>2]&255;e.sigBytes-=o}},x.pad.Iso10126})});var Pr=U((re,Rr)=>{H();(function(x,e,o){typeof re=="object"?Rr.exports=re=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(re,function(x){return x.pad.Iso97971={pad:function(e,o){e.concat(x.lib.WordArray.create([2147483648],1)),x.pad.ZeroPadding.pad(e,o)},unpad:function(e){x.pad.ZeroPadding.unpad(e),e.sigBytes--}},x.pad.Iso97971})});var Nr=U((xe,Ir)=>{H();(function(x,e,o){typeof xe=="object"?Ir.exports=xe=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(xe,function(x){return x.pad.ZeroPadding={pad:function(e,o){var h=o*4;e.clamp(),e.sigBytes+=h-(e.sigBytes%h||h)},unpad:function(e){for(var o=e.words,h=e.sigBytes-1,h=e.sigBytes-1;h>=0;h--)if(o[h>>>2]>>>24-h%4*8&255){e.sigBytes=h+1;break}}},x.pad.ZeroPadding})});var Tr=U((te,Lr)=>{H();(function(x,e,o){typeof te=="object"?Lr.exports=te=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(te,function(x){return x.pad.NoPadding={pad:function(){},unpad:function(){}},x.pad.NoPadding})});var Ur=U((ie,Wr)=>{H();(function(x,e,o){typeof ie=="object"?Wr.exports=ie=e(j(),M()):typeof define=="function"&&define.amd?define(["./core","./cipher-core"],e):e(x.CryptoJS)})(ie,function(x){return(function(e){var o=x,h=o.lib,B=h.CipherParams,d=o.enc,l=d.Hex,r=o.format,i=r.Hex={stringify:function(u){return u.ciphertext.toString(l)},parse:function(u){var t=l.parse(u);return B.create({ciphertext:t})}}})(),x.format.Hex})});var jr=U((ne,Or)=>{H();(function(x,e,o){typeof ne=="object"?Or.exports=ne=e(j(),n0(),a0(),x0(),M()):typeof define=="function"&&define.amd?define(["./core","./enc-base64","./md5","./evpkdf","./cipher-core"],e):e(x.CryptoJS)})(ne,function(x){return(function(){var e=x,o=e.lib,h=o.BlockCipher,B=e.algo,d=[],l=[],r=[],i=[],u=[],t=[],c=[],n=[],v=[],f=[];(function(){for(var a=[],s=0;s<256;s++)s<128?a[s]=s<<1:a[s]=s<<1^283;for(var A=0,C=0,s=0;s<256;s++){var D=C^C<<1^C<<2^C<<3^C<<4;D=D>>>8^D&255^99,d[A]=D,l[D]=A;var F=a[A],q=a[F],k=a[q],z=a[D]*257^D*16843008;r[A]=z<<24|z>>>8,i[A]=z<<16|z>>>16,u[A]=z<<8|z>>>24,t[A]=z;var z=k*16843009^q*65537^F*257^A*16843008;c[D]=z<<24|z>>>8,n[D]=z<<16|z>>>16,v[D]=z<<8|z>>>24,f[D]=z,A?(A=F^a[a[a[k^F]]],C^=a[a[C]]):A=C=1}})();var E=[0,1,2,4,8,16,32,64,128,27,54],p=B.AES=h.extend({_doReset:function(){var a;if(!(this._nRounds&&this._keyPriorReset===this._key)){for(var s=this._keyPriorReset=this._key,A=s.words,C=s.sigBytes/4,D=this._nRounds=C+6,F=(D+1)*4,q=this._keySchedule=[],k=0;k<F;k++)k<C?q[k]=A[k]:(a=q[k-1],k%C?C>6&&k%C==4&&(a=d[a>>>24]<<24|d[a>>>16&255]<<16|d[a>>>8&255]<<8|d[a&255]):(a=a<<8|a>>>24,a=d[a>>>24]<<24|d[a>>>16&255]<<16|d[a>>>8&255]<<8|d[a&255],a^=E[k/C|0]<<24),q[k]=q[k-C]^a);for(var z=this._invKeySchedule=[],P=0;P<F;P++){var k=F-P;if(P%4)var a=q[k];else var a=q[k-4];P<4||k<=4?z[P]=a:z[P]=c[d[a>>>24]]^n[d[a>>>16&255]]^v[d[a>>>8&255]]^f[d[a&255]]}}},encryptBlock:function(a,s){this._doCryptBlock(a,s,this._keySchedule,r,i,u,t,d)},decryptBlock:function(a,s){var A=a[s+1];a[s+1]=a[s+3],a[s+3]=A,this._doCryptBlock(a,s,this._invKeySchedule,c,n,v,f,l);var A=a[s+1];a[s+1]=a[s+3],a[s+3]=A},_doCryptBlock:function(a,s,A,C,D,F,q,k){for(var z=this._nRounds,P=a[s]^A[0],b=a[s+1]^A[1],S=a[s+2]^A[2],R=a[s+3]^A[3],m=4,L=1;L<z;L++){var I=C[P>>>24]^D[b>>>16&255]^F[S>>>8&255]^q[R&255]^A[m++],T=C[b>>>24]^D[S>>>16&255]^F[R>>>8&255]^q[P&255]^A[m++],$=C[S>>>24]^D[R>>>16&255]^F[P>>>8&255]^q[b&255]^A[m++],_=C[R>>>24]^D[P>>>16&255]^F[b>>>8&255]^q[S&255]^A[m++];P=I,b=T,S=$,R=_}var I=(k[P>>>24]<<24|k[b>>>16&255]<<16|k[S>>>8&255]<<8|k[R&255])^A[m++],T=(k[b>>>24]<<24|k[S>>>16&255]<<16|k[R>>>8&255]<<8|k[P&255])^A[m++],$=(k[S>>>24]<<24|k[R>>>16&255]<<16|k[P>>>8&255]<<8|k[b&255])^A[m++],_=(k[R>>>24]<<24|k[P>>>16&255]<<16|k[b>>>8&255]<<8|k[S&255])^A[m++];a[s]=I,a[s+1]=T,a[s+2]=$,a[s+3]=_},keySize:256/32});e.AES=h._createHelper(p)})(),x.AES})});var Xr=U((ae,$r)=>{H();(function(x,e,o){typeof ae=="object"?$r.exports=ae=e(j(),n0(),a0(),x0(),M()):typeof define=="function"&&define.amd?define(["./core","./enc-base64","./md5","./evpkdf","./cipher-core"],e):e(x.CryptoJS)})(ae,function(x){return(function(){var e=x,o=e.lib,h=o.WordArray,B=o.BlockCipher,d=e.algo,l=[57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4],r=[14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32],i=[1,2,4,6,8,10,12,14,15,17,19,21,23,25,27,28],u=[{0:8421888,268435456:32768,536870912:8421378,805306368:2,1073741824:512,1342177280:8421890,1610612736:8389122,1879048192:8388608,2147483648:514,2415919104:8389120,2684354560:33280,2952790016:8421376,3221225472:32770,3489660928:8388610,3758096384:0,4026531840:33282,134217728:0,402653184:8421890,671088640:33282,939524096:32768,1207959552:8421888,1476395008:512,1744830464:8421378,2013265920:2,2281701376:8389120,2550136832:33280,2818572288:8421376,3087007744:8389122,3355443200:8388610,3623878656:32770,3892314112:514,4160749568:8388608,1:32768,268435457:2,536870913:8421888,805306369:8388608,1073741825:8421378,1342177281:33280,1610612737:512,1879048193:8389122,2147483649:8421890,2415919105:8421376,2684354561:8388610,2952790017:33282,3221225473:514,3489660929:8389120,3758096385:32770,4026531841:0,134217729:8421890,402653185:8421376,671088641:8388608,939524097:512,1207959553:32768,1476395009:8388610,1744830465:2,2013265921:33282,2281701377:32770,2550136833:8389122,2818572289:514,3087007745:8421888,3355443201:8389120,3623878657:0,3892314113:33280,4160749569:8421378},{0:1074282512,16777216:16384,33554432:524288,50331648:1074266128,67108864:1073741840,83886080:1074282496,100663296:1073758208,117440512:16,134217728:540672,150994944:1073758224,167772160:1073741824,184549376:540688,201326592:524304,218103808:0,234881024:16400,251658240:1074266112,8388608:1073758208,25165824:540688,41943040:16,58720256:1073758224,75497472:1074282512,92274688:1073741824,109051904:524288,125829120:1074266128,142606336:524304,159383552:0,176160768:16384,192937984:1074266112,209715200:1073741840,226492416:540672,243269632:1074282496,260046848:16400,268435456:0,285212672:1074266128,301989888:1073758224,318767104:1074282496,335544320:1074266112,352321536:16,369098752:540688,385875968:16384,402653184:16400,419430400:524288,436207616:524304,452984832:1073741840,469762048:540672,486539264:1073758208,503316480:1073741824,520093696:1074282512,276824064:540688,293601280:524288,310378496:1074266112,327155712:16384,343932928:1073758208,360710144:1074282512,377487360:16,394264576:1073741824,411041792:1074282496,427819008:1073741840,444596224:1073758224,461373440:524304,478150656:0,494927872:16400,511705088:1074266128,528482304:540672},{0:260,1048576:0,2097152:67109120,3145728:65796,4194304:65540,5242880:67108868,6291456:67174660,7340032:67174400,8388608:67108864,9437184:67174656,10485760:65792,11534336:67174404,12582912:67109124,13631488:65536,14680064:4,15728640:256,524288:67174656,1572864:67174404,2621440:0,3670016:67109120,4718592:67108868,5767168:65536,6815744:65540,7864320:260,8912896:4,9961472:256,11010048:67174400,12058624:65796,13107200:65792,14155776:67109124,15204352:67174660,16252928:67108864,16777216:67174656,17825792:65540,18874368:65536,19922944:67109120,20971520:256,22020096:67174660,23068672:67108868,24117248:0,25165824:67109124,26214400:67108864,27262976:4,28311552:65792,29360128:67174400,30408704:260,31457280:65796,32505856:67174404,17301504:67108864,18350080:260,19398656:67174656,20447232:0,21495808:65540,22544384:67109120,23592960:256,24641536:67174404,25690112:65536,26738688:67174660,27787264:65796,28835840:67108868,29884416:67109124,30932992:67174400,31981568:4,33030144:65792},{0:2151682048,65536:2147487808,131072:4198464,196608:2151677952,262144:0,327680:4198400,393216:2147483712,458752:4194368,524288:2147483648,589824:4194304,655360:64,720896:2147487744,786432:2151678016,851968:4160,917504:4096,983040:2151682112,32768:2147487808,98304:64,163840:2151678016,229376:2147487744,294912:4198400,360448:2151682112,425984:0,491520:2151677952,557056:4096,622592:2151682048,688128:4194304,753664:4160,819200:2147483648,884736:4194368,950272:4198464,1015808:2147483712,1048576:4194368,1114112:4198400,1179648:2147483712,1245184:0,1310720:4160,1376256:2151678016,1441792:2151682048,1507328:2147487808,1572864:2151682112,1638400:2147483648,1703936:2151677952,1769472:4198464,1835008:2147487744,1900544:4194304,1966080:64,2031616:4096,1081344:2151677952,1146880:2151682112,1212416:0,1277952:4198400,1343488:4194368,1409024:2147483648,1474560:2147487808,1540096:64,1605632:2147483712,1671168:4096,1736704:2147487744,1802240:2151678016,1867776:4160,1933312:2151682048,1998848:4194304,2064384:4198464},{0:128,4096:17039360,8192:262144,12288:536870912,16384:537133184,20480:16777344,24576:553648256,28672:262272,32768:16777216,36864:537133056,40960:536871040,45056:553910400,49152:553910272,53248:0,57344:17039488,61440:553648128,2048:17039488,6144:553648256,10240:128,14336:17039360,18432:262144,22528:537133184,26624:553910272,30720:536870912,34816:537133056,38912:0,43008:553910400,47104:16777344,51200:536871040,55296:553648128,59392:16777216,63488:262272,65536:262144,69632:128,73728:536870912,77824:553648256,81920:16777344,86016:553910272,90112:537133184,94208:16777216,98304:553910400,102400:553648128,106496:17039360,110592:537133056,114688:262272,118784:536871040,122880:0,126976:17039488,67584:553648256,71680:16777216,75776:17039360,79872:537133184,83968:536870912,88064:17039488,92160:128,96256:553910272,100352:262272,104448:553910400,108544:0,112640:553648128,116736:16777344,120832:262144,124928:537133056,129024:536871040},{0:268435464,256:8192,512:270532608,768:270540808,1024:268443648,1280:2097152,1536:2097160,1792:268435456,2048:0,2304:268443656,2560:2105344,2816:8,3072:270532616,3328:2105352,3584:8200,3840:270540800,128:270532608,384:270540808,640:8,896:2097152,1152:2105352,1408:268435464,1664:268443648,1920:8200,2176:2097160,2432:8192,2688:268443656,2944:270532616,3200:0,3456:270540800,3712:2105344,3968:268435456,4096:268443648,4352:270532616,4608:270540808,4864:8200,5120:2097152,5376:268435456,5632:268435464,5888:2105344,6144:2105352,6400:0,6656:8,6912:270532608,7168:8192,7424:268443656,7680:270540800,7936:2097160,4224:8,4480:2105344,4736:2097152,4992:268435464,5248:268443648,5504:8200,5760:270540808,6016:270532608,6272:270540800,6528:270532616,6784:8192,7040:2105352,7296:2097160,7552:0,7808:268435456,8064:268443656},{0:1048576,16:33555457,32:1024,48:1049601,64:34604033,80:0,96:1,112:34603009,128:33555456,144:1048577,160:33554433,176:34604032,192:34603008,208:1025,224:1049600,240:33554432,8:34603009,24:0,40:33555457,56:34604032,72:1048576,88:33554433,104:33554432,120:1025,136:1049601,152:33555456,168:34603008,184:1048577,200:1024,216:34604033,232:1,248:1049600,256:33554432,272:1048576,288:33555457,304:34603009,320:1048577,336:33555456,352:34604032,368:1049601,384:1025,400:34604033,416:1049600,432:1,448:0,464:34603008,480:33554433,496:1024,264:1049600,280:33555457,296:34603009,312:1,328:33554432,344:1048576,360:1025,376:34604032,392:33554433,408:34603008,424:0,440:34604033,456:1049601,472:1024,488:33555456,504:1048577},{0:134219808,1:131072,2:134217728,3:32,4:131104,5:134350880,6:134350848,7:2048,8:134348800,9:134219776,10:133120,11:134348832,12:2080,13:0,14:134217760,15:133152,2147483648:2048,2147483649:134350880,2147483650:134219808,2147483651:134217728,2147483652:134348800,2147483653:133120,2147483654:133152,2147483655:32,2147483656:134217760,2147483657:2080,2147483658:131104,2147483659:134350848,2147483660:0,2147483661:134348832,2147483662:134219776,2147483663:131072,16:133152,17:134350848,18:32,19:2048,20:134219776,21:134217760,22:134348832,23:131072,24:0,25:131104,26:134348800,27:134219808,28:134350880,29:133120,30:2080,31:134217728,2147483664:131072,2147483665:2048,2147483666:134348832,2147483667:133152,2147483668:32,2147483669:134348800,2147483670:134217728,2147483671:134219808,2147483672:134350880,2147483673:134217760,2147483674:134219776,2147483675:0,2147483676:133120,2147483677:2080,2147483678:131104,2147483679:134350848}],t=[4160749569,528482304,33030144,2064384,129024,8064,504,2147483679],c=d.DES=B.extend({_doReset:function(){for(var E=this._key,p=E.words,a=[],s=0;s<56;s++){var A=l[s]-1;a[s]=p[A>>>5]>>>31-A%32&1}for(var C=this._subKeys=[],D=0;D<16;D++){for(var F=C[D]=[],q=i[D],s=0;s<24;s++)F[s/6|0]|=a[(r[s]-1+q)%28]<<31-s%6,F[4+(s/6|0)]|=a[28+(r[s+24]-1+q)%28]<<31-s%6;F[0]=F[0]<<1|F[0]>>>31;for(var s=1;s<7;s++)F[s]=F[s]>>>(s-1)*4+3;F[7]=F[7]<<5|F[7]>>>27}for(var k=this._invSubKeys=[],s=0;s<16;s++)k[s]=C[15-s]},encryptBlock:function(E,p){this._doCryptBlock(E,p,this._subKeys)},decryptBlock:function(E,p){this._doCryptBlock(E,p,this._invSubKeys)},_doCryptBlock:function(E,p,a){this._lBlock=E[p],this._rBlock=E[p+1],n.call(this,4,252645135),n.call(this,16,65535),v.call(this,2,858993459),v.call(this,8,16711935),n.call(this,1,1431655765);for(var s=0;s<16;s++){for(var A=a[s],C=this._lBlock,D=this._rBlock,F=0,q=0;q<8;q++)F|=u[q][((D^A[q])&t[q])>>>0];this._lBlock=D,this._rBlock=C^F}var k=this._lBlock;this._lBlock=this._rBlock,this._rBlock=k,n.call(this,1,1431655765),v.call(this,8,16711935),v.call(this,2,858993459),n.call(this,16,65535),n.call(this,4,252645135),E[p]=this._lBlock,E[p+1]=this._rBlock},keySize:64/32,ivSize:64/32,blockSize:64/32});function n(E,p){var a=(this._lBlock>>>E^this._rBlock)&p;this._rBlock^=a,this._lBlock^=a<<E}function v(E,p){var a=(this._rBlock>>>E^this._lBlock)&p;this._lBlock^=a,this._rBlock^=a<<E}e.DES=B._createHelper(c);var f=d.TripleDES=B.extend({_doReset:function(){var E=this._key,p=E.words;if(p.length!==2&&p.length!==4&&p.length<6)throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");var a=p.slice(0,2),s=p.length<4?p.slice(0,2):p.slice(2,4),A=p.length<6?p.slice(0,2):p.slice(4,6);this._des1=c.createEncryptor(h.create(a)),this._des2=c.createEncryptor(h.create(s)),this._des3=c.createEncryptor(h.create(A))},encryptBlock:function(E,p){this._des1.encryptBlock(E,p),this._des2.decryptBlock(E,p),this._des3.encryptBlock(E,p)},decryptBlock:function(E,p){this._des3.decryptBlock(E,p),this._des2.encryptBlock(E,p),this._des1.decryptBlock(E,p)},keySize:192/32,ivSize:64/32,blockSize:64/32});e.TripleDES=B._createHelper(f)})(),x.TripleDES})});var Gr=U((oe,Kr)=>{H();(function(x,e,o){typeof oe=="object"?Kr.exports=oe=e(j(),n0(),a0(),x0(),M()):typeof define=="function"&&define.amd?define(["./core","./enc-base64","./md5","./evpkdf","./cipher-core"],e):e(x.CryptoJS)})(oe,function(x){return(function(){var e=x,o=e.lib,h=o.StreamCipher,B=e.algo,d=B.RC4=h.extend({_doReset:function(){for(var i=this._key,u=i.words,t=i.sigBytes,c=this._S=[],n=0;n<256;n++)c[n]=n;for(var n=0,v=0;n<256;n++){var f=n%t,E=u[f>>>2]>>>24-f%4*8&255;v=(v+c[n]+E)%256;var p=c[n];c[n]=c[v],c[v]=p}this._i=this._j=0},_doProcessBlock:function(i,u){i[u]^=l.call(this)},keySize:256/32,ivSize:0});function l(){for(var i=this._S,u=this._i,t=this._j,c=0,n=0;n<4;n++){u=(u+1)%256,t=(t+i[u])%256;var v=i[u];i[u]=i[t],i[t]=v,c|=i[(i[u]+i[t])%256]<<24-n*8}return this._i=u,this._j=t,c}e.RC4=h._createHelper(d);var r=B.RC4Drop=d.extend({cfg:d.cfg.extend({drop:192}),_doReset:function(){d._doReset.call(this);for(var i=this.cfg.drop;i>0;i--)l.call(this)}});e.RC4Drop=h._createHelper(r)})(),x.RC4})});var Vr=U((se,Mr)=>{H();(function(x,e,o){typeof se=="object"?Mr.exports=se=e(j(),n0(),a0(),x0(),M()):typeof define=="function"&&define.amd?define(["./core","./enc-base64","./md5","./evpkdf","./cipher-core"],e):e(x.CryptoJS)})(se,function(x){return(function(){var e=x,o=e.lib,h=o.StreamCipher,B=e.algo,d=[],l=[],r=[],i=B.Rabbit=h.extend({_doReset:function(){for(var t=this._key.words,c=this.cfg.iv,n=0;n<4;n++)t[n]=(t[n]<<8|t[n]>>>24)&16711935|(t[n]<<24|t[n]>>>8)&4278255360;var v=this._X=[t[0],t[3]<<16|t[2]>>>16,t[1],t[0]<<16|t[3]>>>16,t[2],t[1]<<16|t[0]>>>16,t[3],t[2]<<16|t[1]>>>16],f=this._C=[t[2]<<16|t[2]>>>16,t[0]&4294901760|t[1]&65535,t[3]<<16|t[3]>>>16,t[1]&4294901760|t[2]&65535,t[0]<<16|t[0]>>>16,t[2]&4294901760|t[3]&65535,t[1]<<16|t[1]>>>16,t[3]&4294901760|t[0]&65535];this._b=0;for(var n=0;n<4;n++)u.call(this);for(var n=0;n<8;n++)f[n]^=v[n+4&7];if(c){var E=c.words,p=E[0],a=E[1],s=(p<<8|p>>>24)&16711935|(p<<24|p>>>8)&4278255360,A=(a<<8|a>>>24)&16711935|(a<<24|a>>>8)&4278255360,C=s>>>16|A&4294901760,D=A<<16|s&65535;f[0]^=s,f[1]^=C,f[2]^=A,f[3]^=D,f[4]^=s,f[5]^=C,f[6]^=A,f[7]^=D;for(var n=0;n<4;n++)u.call(this)}},_doProcessBlock:function(t,c){var n=this._X;u.call(this),d[0]=n[0]^n[5]>>>16^n[3]<<16,d[1]=n[2]^n[7]>>>16^n[5]<<16,d[2]=n[4]^n[1]>>>16^n[7]<<16,d[3]=n[6]^n[3]>>>16^n[1]<<16;for(var v=0;v<4;v++)d[v]=(d[v]<<8|d[v]>>>24)&16711935|(d[v]<<24|d[v]>>>8)&4278255360,t[c+v]^=d[v]},blockSize:128/32,ivSize:64/32});function u(){for(var t=this._X,c=this._C,n=0;n<8;n++)l[n]=c[n];c[0]=c[0]+1295307597+this._b|0,c[1]=c[1]+3545052371+(c[0]>>>0<l[0]>>>0?1:0)|0,c[2]=c[2]+886263092+(c[1]>>>0<l[1]>>>0?1:0)|0,c[3]=c[3]+1295307597+(c[2]>>>0<l[2]>>>0?1:0)|0,c[4]=c[4]+3545052371+(c[3]>>>0<l[3]>>>0?1:0)|0,c[5]=c[5]+886263092+(c[4]>>>0<l[4]>>>0?1:0)|0,c[6]=c[6]+1295307597+(c[5]>>>0<l[5]>>>0?1:0)|0,c[7]=c[7]+3545052371+(c[6]>>>0<l[6]>>>0?1:0)|0,this._b=c[7]>>>0<l[7]>>>0?1:0;for(var n=0;n<8;n++){var v=t[n]+c[n],f=v&65535,E=v>>>16,p=((f*f>>>17)+f*E>>>15)+E*E,a=((v&4294901760)*v|0)+((v&65535)*v|0);r[n]=p^a}t[0]=r[0]+(r[7]<<16|r[7]>>>16)+(r[6]<<16|r[6]>>>16)|0,t[1]=r[1]+(r[0]<<8|r[0]>>>24)+r[7]|0,t[2]=r[2]+(r[1]<<16|r[1]>>>16)+(r[0]<<16|r[0]>>>16)|0,t[3]=r[3]+(r[2]<<8|r[2]>>>24)+r[1]|0,t[4]=r[4]+(r[3]<<16|r[3]>>>16)+(r[2]<<16|r[2]>>>16)|0,t[5]=r[5]+(r[4]<<8|r[4]>>>24)+r[3]|0,t[6]=r[6]+(r[5]<<16|r[5]>>>16)+(r[4]<<16|r[4]>>>16)|0,t[7]=r[7]+(r[6]<<8|r[6]>>>24)+r[5]|0}e.Rabbit=h._createHelper(i)})(),x.Rabbit})});var Jr=U((fe,Zr)=>{H();(function(x,e,o){typeof fe=="object"?Zr.exports=fe=e(j(),n0(),a0(),x0(),M()):typeof define=="function"&&define.amd?define(["./core","./enc-base64","./md5","./evpkdf","./cipher-core"],e):e(x.CryptoJS)})(fe,function(x){return(function(){var e=x,o=e.lib,h=o.StreamCipher,B=e.algo,d=[],l=[],r=[],i=B.RabbitLegacy=h.extend({_doReset:function(){var t=this._key.words,c=this.cfg.iv,n=this._X=[t[0],t[3]<<16|t[2]>>>16,t[1],t[0]<<16|t[3]>>>16,t[2],t[1]<<16|t[0]>>>16,t[3],t[2]<<16|t[1]>>>16],v=this._C=[t[2]<<16|t[2]>>>16,t[0]&4294901760|t[1]&65535,t[3]<<16|t[3]>>>16,t[1]&4294901760|t[2]&65535,t[0]<<16|t[0]>>>16,t[2]&4294901760|t[3]&65535,t[1]<<16|t[1]>>>16,t[3]&4294901760|t[0]&65535];this._b=0;for(var f=0;f<4;f++)u.call(this);for(var f=0;f<8;f++)v[f]^=n[f+4&7];if(c){var E=c.words,p=E[0],a=E[1],s=(p<<8|p>>>24)&16711935|(p<<24|p>>>8)&4278255360,A=(a<<8|a>>>24)&16711935|(a<<24|a>>>8)&4278255360,C=s>>>16|A&4294901760,D=A<<16|s&65535;v[0]^=s,v[1]^=C,v[2]^=A,v[3]^=D,v[4]^=s,v[5]^=C,v[6]^=A,v[7]^=D;for(var f=0;f<4;f++)u.call(this)}},_doProcessBlock:function(t,c){var n=this._X;u.call(this),d[0]=n[0]^n[5]>>>16^n[3]<<16,d[1]=n[2]^n[7]>>>16^n[5]<<16,d[2]=n[4]^n[1]>>>16^n[7]<<16,d[3]=n[6]^n[3]>>>16^n[1]<<16;for(var v=0;v<4;v++)d[v]=(d[v]<<8|d[v]>>>24)&16711935|(d[v]<<24|d[v]>>>8)&4278255360,t[c+v]^=d[v]},blockSize:128/32,ivSize:64/32});function u(){for(var t=this._X,c=this._C,n=0;n<8;n++)l[n]=c[n];c[0]=c[0]+1295307597+this._b|0,c[1]=c[1]+3545052371+(c[0]>>>0<l[0]>>>0?1:0)|0,c[2]=c[2]+886263092+(c[1]>>>0<l[1]>>>0?1:0)|0,c[3]=c[3]+1295307597+(c[2]>>>0<l[2]>>>0?1:0)|0,c[4]=c[4]+3545052371+(c[3]>>>0<l[3]>>>0?1:0)|0,c[5]=c[5]+886263092+(c[4]>>>0<l[4]>>>0?1:0)|0,c[6]=c[6]+1295307597+(c[5]>>>0<l[5]>>>0?1:0)|0,c[7]=c[7]+3545052371+(c[6]>>>0<l[6]>>>0?1:0)|0,this._b=c[7]>>>0<l[7]>>>0?1:0;for(var n=0;n<8;n++){var v=t[n]+c[n],f=v&65535,E=v>>>16,p=((f*f>>>17)+f*E>>>15)+E*E,a=((v&4294901760)*v|0)+((v&65535)*v|0);r[n]=p^a}t[0]=r[0]+(r[7]<<16|r[7]>>>16)+(r[6]<<16|r[6]>>>16)|0,t[1]=r[1]+(r[0]<<8|r[0]>>>24)+r[7]|0,t[2]=r[2]+(r[1]<<16|r[1]>>>16)+(r[0]<<16|r[0]>>>16)|0,t[3]=r[3]+(r[2]<<8|r[2]>>>24)+r[1]|0,t[4]=r[4]+(r[3]<<16|r[3]>>>16)+(r[2]<<16|r[2]>>>16)|0,t[5]=r[5]+(r[4]<<8|r[4]>>>24)+r[3]|0,t[6]=r[6]+(r[5]<<16|r[5]>>>16)+(r[4]<<16|r[4]>>>16)|0,t[7]=r[7]+(r[6]<<8|r[6]>>>24)+r[5]|0}e.RabbitLegacy=h._createHelper(i)})(),x.RabbitLegacy})});var Yr=U((ce,Qr)=>{H();(function(x,e,o){typeof ce=="object"?Qr.exports=ce=e(j(),n0(),a0(),x0(),M()):typeof define=="function"&&define.amd?define(["./core","./enc-base64","./md5","./evpkdf","./cipher-core"],e):e(x.CryptoJS)})(ce,function(x){return(function(){var e=x,o=e.lib,h=o.BlockCipher,B=e.algo;let d=16,l=[608135816,2242054355,320440878,57701188,2752067618,698298832,137296536,3964562569,1160258022,953160567,3193202383,887688300,3232508343,3380367581,1065670069,3041331479,2450970073,2306472731],r=[[3509652390,2564797868,805139163,3491422135,3101798381,1780907670,3128725573,4046225305,614570311,3012652279,134345442,2240740374,1667834072,1901547113,2757295779,4103290238,227898511,1921955416,1904987480,2182433518,2069144605,3260701109,2620446009,720527379,3318853667,677414384,3393288472,3101374703,2390351024,1614419982,1822297739,2954791486,3608508353,3174124327,2024746970,1432378464,3864339955,2857741204,1464375394,1676153920,1439316330,715854006,3033291828,289532110,2706671279,2087905683,3018724369,1668267050,732546397,1947742710,3462151702,2609353502,2950085171,1814351708,2050118529,680887927,999245976,1800124847,3300911131,1713906067,1641548236,4213287313,1216130144,1575780402,4018429277,3917837745,3693486850,3949271944,596196993,3549867205,258830323,2213823033,772490370,2760122372,1774776394,2652871518,566650946,4142492826,1728879713,2882767088,1783734482,3629395816,2517608232,2874225571,1861159788,326777828,3124490320,2130389656,2716951837,967770486,1724537150,2185432712,2364442137,1164943284,2105845187,998989502,3765401048,2244026483,1075463327,1455516326,1322494562,910128902,469688178,1117454909,936433444,3490320968,3675253459,1240580251,122909385,2157517691,634681816,4142456567,3825094682,3061402683,2540495037,79693498,3249098678,1084186820,1583128258,426386531,1761308591,1047286709,322548459,995290223,1845252383,2603652396,3431023940,2942221577,3202600964,3727903485,1712269319,422464435,3234572375,1170764815,3523960633,3117677531,1434042557,442511882,3600875718,1076654713,1738483198,4213154764,2393238008,3677496056,1014306527,4251020053,793779912,2902807211,842905082,4246964064,1395751752,1040244610,2656851899,3396308128,445077038,3742853595,3577915638,679411651,2892444358,2354009459,1767581616,3150600392,3791627101,3102740896,284835224,4246832056,1258075500,768725851,2589189241,3069724005,3532540348,1274779536,3789419226,2764799539,1660621633,3471099624,4011903706,913787905,3497959166,737222580,2514213453,2928710040,3937242737,1804850592,3499020752,2949064160,2386320175,2390070455,2415321851,4061277028,2290661394,2416832540,1336762016,1754252060,3520065937,3014181293,791618072,3188594551,3933548030,2332172193,3852520463,3043980520,413987798,3465142937,3030929376,4245938359,2093235073,3534596313,375366246,2157278981,2479649556,555357303,3870105701,2008414854,3344188149,4221384143,3956125452,2067696032,3594591187,2921233993,2428461,544322398,577241275,1471733935,610547355,4027169054,1432588573,1507829418,2025931657,3646575487,545086370,48609733,2200306550,1653985193,298326376,1316178497,3007786442,2064951626,458293330,2589141269,3591329599,3164325604,727753846,2179363840,146436021,1461446943,4069977195,705550613,3059967265,3887724982,4281599278,3313849956,1404054877,2845806497,146425753,1854211946],[1266315497,3048417604,3681880366,3289982499,290971e4,1235738493,2632868024,2414719590,3970600049,1771706367,1449415276,3266420449,422970021,1963543593,2690192192,3826793022,1062508698,1531092325,1804592342,2583117782,2714934279,4024971509,1294809318,4028980673,1289560198,2221992742,1669523910,35572830,157838143,1052438473,1016535060,1802137761,1753167236,1386275462,3080475397,2857371447,1040679964,2145300060,2390574316,1461121720,2956646967,4031777805,4028374788,33600511,2920084762,1018524850,629373528,3691585981,3515945977,2091462646,2486323059,586499841,988145025,935516892,3367335476,2599673255,2839830854,265290510,3972581182,2759138881,3795373465,1005194799,847297441,406762289,1314163512,1332590856,1866599683,4127851711,750260880,613907577,1450815602,3165620655,3734664991,3650291728,3012275730,3704569646,1427272223,778793252,1343938022,2676280711,2052605720,1946737175,3164576444,3914038668,3967478842,3682934266,1661551462,3294938066,4011595847,840292616,3712170807,616741398,312560963,711312465,1351876610,322626781,1910503582,271666773,2175563734,1594956187,70604529,3617834859,1007753275,1495573769,4069517037,2549218298,2663038764,504708206,2263041392,3941167025,2249088522,1514023603,1998579484,1312622330,694541497,2582060303,2151582166,1382467621,776784248,2618340202,3323268794,2497899128,2784771155,503983604,4076293799,907881277,423175695,432175456,1378068232,4145222326,3954048622,3938656102,3820766613,2793130115,2977904593,26017576,3274890735,3194772133,1700274565,1756076034,4006520079,3677328699,720338349,1533947780,354530856,688349552,3973924725,1637815568,332179504,3949051286,53804574,2852348879,3044236432,1282449977,3583942155,3416972820,4006381244,1617046695,2628476075,3002303598,1686838959,431878346,2686675385,1700445008,1080580658,1009431731,832498133,3223435511,2605976345,2271191193,2516031870,1648197032,4164389018,2548247927,300782431,375919233,238389289,3353747414,2531188641,2019080857,1475708069,455242339,2609103871,448939670,3451063019,1395535956,2413381860,1841049896,1491858159,885456874,4264095073,4001119347,1565136089,3898914787,1108368660,540939232,1173283510,2745871338,3681308437,4207628240,3343053890,4016749493,1699691293,1103962373,3625875870,2256883143,3830138730,1031889488,3479347698,1535977030,4236805024,3251091107,2132092099,1774941330,1199868427,1452454533,157007616,2904115357,342012276,595725824,1480756522,206960106,497939518,591360097,863170706,2375253569,3596610801,1814182875,2094937945,3421402208,1082520231,3463918190,2785509508,435703966,3908032597,1641649973,2842273706,3305899714,1510255612,2148256476,2655287854,3276092548,4258621189,236887753,3681803219,274041037,1734335097,3815195456,3317970021,1899903192,1026095262,4050517792,356393447,2410691914,3873677099,3682840055],[3913112168,2491498743,4132185628,2489919796,1091903735,1979897079,3170134830,3567386728,3557303409,857797738,1136121015,1342202287,507115054,2535736646,337727348,3213592640,1301675037,2528481711,1895095763,1721773893,3216771564,62756741,2142006736,835421444,2531993523,1442658625,3659876326,2882144922,676362277,1392781812,170690266,3921047035,1759253602,3611846912,1745797284,664899054,1329594018,3901205900,3045908486,2062866102,2865634940,3543621612,3464012697,1080764994,553557557,3656615353,3996768171,991055499,499776247,1265440854,648242737,3940784050,980351604,3713745714,1749149687,3396870395,4211799374,3640570775,1161844396,3125318951,1431517754,545492359,4268468663,3499529547,1437099964,2702547544,3433638243,2581715763,2787789398,1060185593,1593081372,2418618748,4260947970,69676912,2159744348,86519011,2512459080,3838209314,1220612927,3339683548,133810670,1090789135,1078426020,1569222167,845107691,3583754449,4072456591,1091646820,628848692,1613405280,3757631651,526609435,236106946,48312990,2942717905,3402727701,1797494240,859738849,992217954,4005476642,2243076622,3870952857,3732016268,765654824,3490871365,2511836413,1685915746,3888969200,1414112111,2273134842,3281911079,4080962846,172450625,2569994100,980381355,4109958455,2819808352,2716589560,2568741196,3681446669,3329971472,1835478071,660984891,3704678404,4045999559,3422617507,3040415634,1762651403,1719377915,3470491036,2693910283,3642056355,3138596744,1364962596,2073328063,1983633131,926494387,3423689081,2150032023,4096667949,1749200295,3328846651,309677260,2016342300,1779581495,3079819751,111262694,1274766160,443224088,298511866,1025883608,3806446537,1145181785,168956806,3641502830,3584813610,1689216846,3666258015,3200248200,1692713982,2646376535,4042768518,1618508792,1610833997,3523052358,4130873264,2001055236,3610705100,2202168115,4028541809,2961195399,1006657119,2006996926,3186142756,1430667929,3210227297,1314452623,4074634658,4101304120,2273951170,1399257539,3367210612,3027628629,1190975929,2062231137,2333990788,2221543033,2438960610,1181637006,548689776,2362791313,3372408396,3104550113,3145860560,296247880,1970579870,3078560182,3769228297,1714227617,3291629107,3898220290,166772364,1251581989,493813264,448347421,195405023,2709975567,677966185,3703036547,1463355134,2715995803,1338867538,1343315457,2802222074,2684532164,233230375,2599980071,2000651841,3277868038,1638401717,4028070440,3237316320,6314154,819756386,300326615,590932579,1405279636,3267499572,3150704214,2428286686,3959192993,3461946742,1862657033,1266418056,963775037,2089974820,2263052895,1917689273,448879540,3550394620,3981727096,150775221,3627908307,1303187396,508620638,2975983352,2726630617,1817252668,1876281319,1457606340,908771278,3720792119,3617206836,2455994898,1729034894,1080033504],[976866871,3556439503,2881648439,1522871579,1555064734,1336096578,3548522304,2579274686,3574697629,3205460757,3593280638,3338716283,3079412587,564236357,2993598910,1781952180,1464380207,3163844217,3332601554,1699332808,1393555694,1183702653,3581086237,1288719814,691649499,2847557200,2895455976,3193889540,2717570544,1781354906,1676643554,2592534050,3230253752,1126444790,2770207658,2633158820,2210423226,2615765581,2414155088,3127139286,673620729,2805611233,1269405062,4015350505,3341807571,4149409754,1057255273,2012875353,2162469141,2276492801,2601117357,993977747,3918593370,2654263191,753973209,36408145,2530585658,25011837,3520020182,2088578344,530523599,2918365339,1524020338,1518925132,3760827505,3759777254,1202760957,3985898139,3906192525,674977740,4174734889,2031300136,2019492241,3983892565,4153806404,3822280332,352677332,2297720250,60907813,90501309,3286998549,1016092578,2535922412,2839152426,457141659,509813237,4120667899,652014361,1966332200,2975202805,55981186,2327461051,676427537,3255491064,2882294119,3433927263,1307055953,942726286,933058658,2468411793,3933900994,4215176142,1361170020,2001714738,2830558078,3274259782,1222529897,1679025792,2729314320,3714953764,1770335741,151462246,3013232138,1682292957,1483529935,471910574,1539241949,458788160,3436315007,1807016891,3718408830,978976581,1043663428,3165965781,1927990952,4200891579,2372276910,3208408903,3533431907,1412390302,2931980059,4132332400,1947078029,3881505623,4168226417,2941484381,1077988104,1320477388,886195818,18198404,3786409e3,2509781533,112762804,3463356488,1866414978,891333506,18488651,661792760,1628790961,3885187036,3141171499,876946877,2693282273,1372485963,791857591,2686433993,3759982718,3167212022,3472953795,2716379847,445679433,3561995674,3504004811,3574258232,54117162,3331405415,2381918588,3769707343,4154350007,1140177722,4074052095,668550556,3214352940,367459370,261225585,2610173221,4209349473,3468074219,3265815641,314222801,3066103646,3808782860,282218597,3406013506,3773591054,379116347,1285071038,846784868,2669647154,3771962079,3550491691,2305946142,453669953,1268987020,3317592352,3279303384,3744833421,2610507566,3859509063,266596637,3847019092,517658769,3462560207,3443424879,370717030,4247526661,2224018117,4143653529,4112773975,2788324899,2477274417,1456262402,2901442914,1517677493,1846949527,2295493580,3734397586,2176403920,1280348187,1908823572,3871786941,846861322,1172426758,3287448474,3383383037,1655181056,3139813346,901632758,1897031941,2986607138,3066810236,3447102507,1393639104,373351379,950779232,625454576,3124240540,4148612726,2007998917,544563296,2244738638,2330496472,2058025392,1291430526,424198748,50039436,29584100,3605783033,2429876329,2791104160,1057563949,3255363231,3075367218,3463963227,1469046755,985887462]];var i={pbox:[],sbox:[]};function u(f,E){let p=E>>24&255,a=E>>16&255,s=E>>8&255,A=E&255,C=f.sbox[0][p]+f.sbox[1][a];return C=C^f.sbox[2][s],C=C+f.sbox[3][A],C}function t(f,E,p){let a=E,s=p,A;for(let C=0;C<d;++C)a=a^f.pbox[C],s=u(f,a)^s,A=a,a=s,s=A;return A=a,a=s,s=A,s=s^f.pbox[d],a=a^f.pbox[d+1],{left:a,right:s}}function c(f,E,p){let a=E,s=p,A;for(let C=d+1;C>1;--C)a=a^f.pbox[C],s=u(f,a)^s,A=a,a=s,s=A;return A=a,a=s,s=A,s=s^f.pbox[1],a=a^f.pbox[0],{left:a,right:s}}function n(f,E,p){for(let D=0;D<4;D++){f.sbox[D]=[];for(let F=0;F<256;F++)f.sbox[D][F]=r[D][F]}let a=0;for(let D=0;D<d+2;D++)f.pbox[D]=l[D]^E[a],a++,a>=p&&(a=0);let s=0,A=0,C=0;for(let D=0;D<d+2;D+=2)C=t(f,s,A),s=C.left,A=C.right,f.pbox[D]=s,f.pbox[D+1]=A;for(let D=0;D<4;D++)for(let F=0;F<256;F+=2)C=t(f,s,A),s=C.left,A=C.right,f.sbox[D][F]=s,f.sbox[D][F+1]=A;return!0}var v=B.Blowfish=h.extend({_doReset:function(){if(this._keyPriorReset!==this._key){var f=this._keyPriorReset=this._key,E=f.words,p=f.sigBytes/4;n(i,E,p)}},encryptBlock:function(f,E){var p=t(i,f[E],f[E+1]);f[E]=p.left,f[E+1]=p.right},decryptBlock:function(f,E){var p=c(i,f[E],f[E+1]);f[E]=p.left,f[E+1]=p.right},blockSize:64/32,keySize:128/32,ivSize:64/32});e.Blowfish=h._createHelper(v)})(),x.Blowfish})});var rx=U((de,ex)=>{H();(function(x,e,o){typeof de=="object"?ex.exports=de=e(j(),F0(),Je(),Ye(),n0(),xr(),a0(),Ae(),N0(),or(),pe(),cr(),vr(),ur(),$0(),Cr(),x0(),M(),Dr(),br(),yr(),mr(),kr(),Hr(),zr(),Pr(),Nr(),Tr(),Ur(),jr(),Xr(),Gr(),Vr(),Jr(),Yr()):typeof define=="function"&&define.amd?define(["./core","./x64-core","./lib-typedarrays","./enc-utf16","./enc-base64","./enc-base64url","./md5","./sha1","./sha256","./sha224","./sha512","./sha384","./sha3","./ripemd160","./hmac","./pbkdf2","./evpkdf","./cipher-core","./mode-cfb","./mode-ctr","./mode-ctr-gladman","./mode-ofb","./mode-ecb","./pad-ansix923","./pad-iso10126","./pad-iso97971","./pad-zeropadding","./pad-nopadding","./format-hex","./aes","./tripledes","./rc4","./rabbit","./rabbit-legacy","./blowfish"],e):x.CryptoJS=e(x.CryptoJS)})(de,function(x){return x})});var zx={};wx(zx,{createUpstreamClient:()=>ax});H();H();H();var O=class extends Error{constructor(o,h,B=!1,d,l){super(h,l);G(this,"code");G(this,"retryable");G(this,"requestId");G(this,"name","JmError");G(this,"operation");this.code=o,this.retryable=B,this.requestId=d}};function c0(){return new O("ABORTED","Request cancelled")}function V(x){if(x!=null&&x.aborted)throw c0()}function Xe(x){return x instanceof O?x:x instanceof Error&&x.name==="AbortError"?c0():new O("INTERNAL","Operation failed",!1,void 0,{cause:x})}function Ke(x){if(!/^\d{1,16}$/.test(x)||!Number.isSafeInteger(Number(x)))throw new O("INVALID_ARGUMENT","Expected a safe numeric ID");return x}H();var d0=kx(rx(),1);var ve="2.0.16",Hx="2.1.9",xx="185Hcomic3PAPP7R",tx="Mozilla/5.0 (Linux; Android 9) AppleWebKit/537.36 Chrome/91.0.4472.114 Mobile Safari/537.36",De=["https://rup4a04-c01.tos-ap-southeast-1.bytepluses.com/newsvr-2025.txt","https://rup4a04-c02.tos-cn-hongkong.bytepluses.com/newsvr-2025.txt"],b0=x=>d0.default.MD5(x).toString();function Fe(x,e){var o;try{let h=d0.default.AES.decrypt(x,d0.default.enc.Utf8.parse(e),{mode:d0.default.mode.ECB,padding:d0.default.pad.NoPadding}),B=h.sigBytes,d=new Uint8Array(B);for(let i=0;i<B;i++)d[i]=h.words[i>>>2]>>>24-i%4*8&255;let l=(o=d[B-1])!=null?o:0,r=l>0&&l<=16&&d.subarray(B-l).every(i=>i===l);return new TextDecoder("utf-8",{fatal:!0}).decode(r?d.subarray(0,B-l):d).replace(/\0+$/,"")}catch(h){throw new O("INVALID_RESPONSE","Invalid encrypted upstream response",!0,void 0,{cause:h})}}function _0(x){if(x===null||typeof x!="object"||Array.isArray(x))throw new O("INVALID_RESPONSE","Expected an upstream object",!0);return x}function v0(x){try{return JSON.parse(x)}catch(e){throw new O("INVALID_RESPONSE","Invalid upstream JSON",!0)}}function qx(x){var o;let e=(o=x.errorMsg)!=null?o:x.message;return typeof e=="string"?e.trim().slice(0,200):""}function be(x,e){let o=v0(x);typeof o=="string"&&(o=v0(o));let h=_0(o);if(h.code!==void 0&&![0,200].includes(Number(h.code))){let d=qx(h);throw new O(Number(h.code)===401?"UNAUTHORIZED":"UPSTREAM",d?`Upstream rejected the request: ${d}`:"Upstream rejected the request",!1)}let B=h.data;if(typeof B=="string"){let d=B.trim();if(!d)return null;B=v0(/^[[{]/.test(d)?d:Fe(B,b0(`${e}${xx}`))),typeof B=="string"&&(B=v0(B))}return B}function _e(x,e){return _0(be(x,e))}function he(x,e,o=!1){return new Headers({token:b0(`${x}${o?"18comicAPPContent":"18comicAPP"}`),tokenparam:`${x},${e}`,"user-agent":tx})}function ix(x){return new Headers({token:b0(`${x}${xx}`),tokenparam:`${x},${Hx}`,"user-agent":tx})}H();var ue=class{constructor(){G(this,"active",new Map);G(this,"disposed",!1)}run(e,o,h){if(V(o),this.disposed)return Promise.reject(new O("DISPOSED","Client is disposed"));let B=this.active.get(e);if(!B){let l=new AbortController;B={controller:l,users:0,promise:Promise.resolve().then(()=>(V(l.signal),h(l.signal)))};let r=B;this.active.set(e,r),r.promise.finally(()=>{this.active.get(e)===r&&this.active.delete(e)}).catch(()=>{})}let d=B;return d.users++,new Promise((l,r)=>{let i=!1,u=()=>i?!1:(i=!0,o==null||o.removeEventListener("abort",t),--d.users===0&&(this.active.get(e)===d&&this.active.delete(e),d.controller.abort()),!0),t=()=>{u()&&r(c0())};o==null||o.addEventListener("abort",t,{once:!0}),d.promise.then(c=>{u()&&l(c)},c=>{u()&&r(c)})})}dispose(){this.disposed=!0;for(let e of this.active.values())e.controller.abort();this.active.clear()}};async function nx(x,e){V(e),await new Promise((o,h)=>{let B=()=>{clearTimeout(d),h(c0())},d=setTimeout(()=>{e==null||e.removeEventListener("abort",B),o()},x);e==null||e.addEventListener("abort",B,{once:!0})})}var le=class{constructor(e,o=32){G(this,"limit");G(this,"maxQueue");G(this,"active",0);G(this,"queue",[]);this.limit=e,this.maxQueue=o}async run(e,o){if(V(e),this.active>=this.limit){if(this.queue.length>=this.maxQueue)throw new O("BUSY","Processing queue is full",!0);await new Promise((h,B)=>{let d={start:()=>{e==null||e.removeEventListener("abort",d.cancel),h()},cancel:()=>{this.queue=this.queue.filter(l=>l!==d),B(c0())}};this.queue.push(d),e==null||e.addEventListener("abort",d.cancel,{once:!0})})}else this.active++;try{return V(e),await o()}finally{let h=this.queue.shift();h?h.start():this.active--}}};async function h0(x,e){var r;if(Number(x.headers.get("content-length"))>e)throw await((r=x.body)==null?void 0:r.cancel()),new O("IMAGE_LIMIT","Response exceeds byte limit");if(!x.body)return new Uint8Array;let o=x.body.getReader(),h=[],B=0;try{for(;;){let{value:i,done:u}=await o.read();if(u)break;if(B+=i.byteLength,B>e)throw new O("IMAGE_LIMIT","Response exceeds byte limit");h.push(i)}}catch(i){throw await o.cancel().catch(()=>{}),i}finally{o.releaseLock()}let d=new Uint8Array(B),l=0;for(let i of h)d.set(i,l),l+=i.byteLength;return d}function ye(x){try{let e=new N(x.includes("://")?x:`https://${x}`);if(!["https:","http:"].includes(e.protocol)||e.username||e.password)throw new Error;return e.origin}catch(e){throw new O("INVALID_RESPONSE","Invalid upstream origin",!0)}}var ge=class{constructor(e){G(this,"options");G(this,"transport");G(this,"session");G(this,"candidates");G(this,"flights",new ue);G(this,"gate",new le(4));G(this,"bad",new Map);G(this,"timeout");G(this,"retries");var o,h,B;if(this.options=e,this.transport=(o=e.fetch)!=null?o:globalThis.fetch.bind(globalThis),this.timeout=(h=e.timeoutMs)!=null?h:12e3,this.retries=(B=e.retries)!=null?B:2,!(this.timeout>0)||!Number.isInteger(this.retries)||this.retries<0||this.retries>5)throw new O("INVALID_ARGUMENT","Invalid timeout or retry limit");e.domains&&(this.candidates=e.domains.map(ye))}log(e){var o,h;try{(h=(o=this.options).logger)==null||h.call(o,e)}catch(B){}}async request(e,o,h,B,d={}){var i,u;let l=(i=o.signal)!=null?i:void 0,r=(u=d.retries)!=null?u:this.retries;return this.gate.run(l,async()=>{var t,c;for(let n=0;;n++){V(l);let v=new AbortController,f=()=>v.abort();l==null||l.addEventListener("abort",f,{once:!0});let E=!1,p=setTimeout(()=>{E=!0,v.abort()},this.timeout),a=Date.now(),s=Math.min(2e3,300*2**n);try{let A=await this.transport(e,Oe(Ue({},o),{signal:v.signal,redirect:"manual"}));if(!A.ok&&!((t=d.acceptStatus)!=null&&t.call(d,A.status))){let D=Number(A.headers.get("retry-after"));throw Number.isFinite(D)&&D>0&&(s=Math.min(5e3,D*1e3)),await((c=A.body)==null?void 0:c.cancel()),A.status===404?new O("NOT_FOUND","Upstream resource not found"):A.status===401?new O("UNAUTHORIZED","Upstream session is not authorized"):new O("UPSTREAM",`Upstream HTTP ${A.status}`,[408,425,429].includes(A.status)||A.status>=500)}let C=await B(A);return V(l),this.log({event:"request",operation:h,durationMs:Date.now()-a}),C}catch(A){V(l);let C=E?new O("TIMEOUT","Upstream request timed out",!0):A instanceof O?A:new O("UPSTREAM","Upstream transport failed",!0,void 0,{cause:A});if(!C.retryable||n>=r)throw this.log({event:"error",operation:h,code:C.code,durationMs:Date.now()-a}),C;this.log({event:"retry",operation:h,attempt:n+1,code:C.code})}finally{clearTimeout(p),l==null||l.removeEventListener("abort",f)}await nx(s,l)}})}async discover(e){var h,B;if((h=this.candidates)!=null&&h.length)return this.candidates;let o;for(let d of(B=this.options.discoveryUrls)!=null?B:De)try{let l=await this.request(d,{signal:e},"discovery",async r=>{let i=new TextDecoder().decode(await h0(r,1048576)),u=_0(v0(Fe(i.trim(),b0("diosfjckwpqpdfjkvnqQjsik"))));if(!Array.isArray(u.Server)||!u.Server.length)throw new O("INVALID_RESPONSE","Empty domain discovery",!0);return u.Server.filter(t=>typeof t=="string").map(ye)});if(!l.length)throw new O("INVALID_RESPONSE","Empty domain discovery",!0);return this.candidates=[...new Set(l)],this.candidates}catch(l){V(e),o=l}throw o!=null?o:new O("UPSTREAM","No discovery sources configured")}cookies(e,o){var h,B,d;for(let l of(d=(B=(h=e.headers).getSetCookie)==null?void 0:B.call(h))!=null?d:[]){let r=l.split(";")[0],i=r.indexOf("=");i>0&&o.cookies.set(r.slice(0,i),r.slice(i+1))}}async initialize(e){return this.session&&this.session.expires>Date.now()?this.session:this.flights.run("initialize",e,async o=>{let B=[...await this.discover(o)].sort((r,i)=>{var u,t;return((u=this.bad.get(r))!=null?u:0)-((t=this.bad.get(i))!=null?t:0)}),d=new AbortController,l=()=>d.abort();o.addEventListener("abort",l,{once:!0});try{let r=await Promise.any(B.slice(0,4).map(async i=>{let u=Math.floor(Date.now()/1e3),t={base:i,imageBase:"",version:ve,cookies:new Map,expires:Date.now()+3e5},c=await this.request(`${i}/setting`,{signal:d.signal,headers:he(u,ve)},"setting",async n=>(this.cookies(n,t),_e(new TextDecoder().decode(await h0(n,2*1024*1024)),u)));if(typeof c.version!="string"||!c.version||typeof c.img_host!="string"||!c.img_host)throw new O("INVALID_RESPONSE","Upstream settings lack version or image host",!0);return t.version=c.version,t.imageBase=ye(c.img_host),t}));return V(o),this.session=r,r}catch(r){throw V(o),this.options.domains||(this.candidates=void 0),new O("UPSTREAM","No valid upstream settings endpoint available",!0,void 0,{cause:r})}finally{d.abort(),o.removeEventListener("abort",l)}})}async connectionInfo(e){V(e);let o=await this.initialize(e);return{baseUrl:o.base,imageBaseUrl:o.imageBase,version:o.version}}async api(e,o,h,B=!1){for(let d=0;;d++){let l=await this.initialize(h),r=Math.floor(Date.now()/1e3),i=new N(e,l.base);Object.entries(o).forEach(([t,c])=>i.searchParams.set(t,c)),B&&i.searchParams.set("v",String(r));let u=he(r,l.version,B);l.cookies.size&&u.set("cookie",[...l.cookies].map(([t,c])=>`${t}=${c}`).join("; "));try{return await this.request(i.href,{headers:u,signal:h},e,async t=>{this.cookies(t,l);let c=new TextDecoder().decode(await h0(t,4*1024*1024));if(B){if(!/\bscramble_id\s*=\s*['"]?\d+['"]?\s*;/.test(c))throw new O("INVALID_RESPONSE","Chapter template lacks scramble ID",!0);return c}return _e(c,r)})}catch(t){if(V(h),!(t instanceof O)||!t.retryable||d>=1)throw t;this.bad.set(l.base,Date.now()),this.session===l&&(this.session=void 0),this.log({event:"failover",operation:e,code:t.code})}}}async call(e,o,h){var d,l;let B=(d=o.method)!=null?d:"GET";for(let r=0;;r++){let i=await this.initialize(h),u=Math.floor(Date.now()/1e3),t=new N(e,i.base);Object.entries((l=o.query)!=null?l:{}).forEach(([f,E])=>t.searchParams.set(f,E)),B==="GET"&&!t.searchParams.has("lang")&&t.searchParams.set("lang","TW");let c=ix(u),n=new Map(i.cookies);o.account&&(c.set("authorization",`Bearer ${o.account.jwt}`),o.account.avs&&n.set("AVS",o.account.avs)),n.size&&c.set("cookie",[...n].map(([f,E])=>`${f}=${E}`).join("; "));let v;if(o.json!==void 0)c.set("content-type","application/json"),v=JSON.stringify(o.json);else if(o.form){let f=new FormData;Object.entries(o.form).forEach(([E,p])=>f.append(E,p)),v=f}try{return await this.request(t.href,{method:B,headers:c,body:v,signal:h},e,async f=>(o.account||this.cookies(f,i),be(new TextDecoder().decode(await h0(f,4*1024*1024)),u)),{retries:o.write?0:void 0,acceptStatus:f=>f===400})}catch(f){if(V(h),o.write&&f instanceof O&&(f.code==="TIMEOUT"||f.code==="UPSTREAM"&&f.retryable))throw new O("WRITE_UNCERTAIN","Upstream write result is unknown; re-read before retrying",!1,void 0,{cause:f});if(o.write||!(f instanceof O)||!f.retryable||r>=1)throw f;this.bad.set(i.base,Date.now()),this.session===i&&(this.session=void 0),this.log({event:"failover",operation:e,code:f.code})}}}async imageUrl(e,o,h){let B=await this.initialize(h);return new N(`/media/photos/${e}/${encodeURIComponent(o)}`,B.imageBase).href}async image(e,o,h){return this.request(e,{signal:o,headers:{"user-agent":he(0,ve).get("user-agent")}},"image",B=>h0(B,h))}dispose(){this.flights.dispose()}};function ax(x={}){let e=new ge(x),o=new AbortController;async function h(B,d,l){var i;if(o.signal.aborted)throw new O("DISPOSED","Client is disposed");let r=d.signal?AbortSignal.any([d.signal,o.signal]):o.signal;try{return V(r),await l(r)}catch(u){let t=Xe(u);throw(i=t.operation)!=null||(t.operation=B),t}}return{initialize:(B={})=>h("initialize",B,d=>e.connectionInfo(d)),request:(B,d,l={})=>h(B.slice(1),l,async r=>{if(!["/search","/album","/chapter"].includes(B))throw new O("INVALID_ARGUMENT","Unsupported metadata endpoint");return _0(await e.api(B,d,r))}),getChapterTemplate:(B,d={})=>h("chapter-template",d,async l=>(Ke(B),String(await e.api("/chapter_view_template",{id:B,mode:"vertical",page:"0",app_img_shunt:"1",express:"off"},l,!0)))),dispose(){o.abort(),e.dispose()}}}return Sx(zx);})();

const webDomains = ["18comic.vip","18comic.org","18comic.com","18comic.me","jmcomic.me","jmcomic1.me","jmcomic2.me","jm-comic2.cc","jm-88.cc","jm-uu.cc","comic18j-bubu.com","comic18j-momo.com","comic18j-lulu.com"];
// src/image.js
// Runs in a local, blank WebView2 page. Keep this function self-contained.
// No remote HTML or executable content is loaded into the image processor.
async function renderRows(encoded, count) {
    if (typeof encoded !== "string") throw new Error("Expected a Base64 image from the WebView bridge");
    const data = Uint8Array.fromBase64 ? Uint8Array.fromBase64(encoded)
        : Uint8Array.from(atob(encoded), function (c) { return c.charCodeAt(0); });
    const bitmap = await createImageBitmap(new Blob([data]));
    const w = bitmap.width;
    const h = bitmap.height;
    const canvas = document.createElement("canvas");
    try {
        if (!Number.isInteger(count) || count < 2 || count > 20 || h < count)
            throw new Error("Invalid row count");
        if (w > 16384 || h > 32767 || w * h > 32000000)
            throw new Error("Image exceeds canvas limits");
        canvas.width = w;
        canvas.height = h;
        const g = canvas.getContext("2d", {alpha:true});
        if (!g) throw new Error("Canvas unavailable");
        g.imageSmoothingEnabled = false;
        const regular = Math.floor(h / count);
        // In the stored image the bottom strip contains all remainder rows.
        let src = h;
        for (let i = 0; i < count; i++) {
            const rows = regular + (i === 0 ? h % count : 0);
            src -= rows;
            g.drawImage(bitmap, 0, src, w, rows, 0, h - src - rows, w, rows);
        }
        const url = canvas.toDataURL("image/png");
        if (url.indexOf("data:image/png;base64,") !== 0) throw new Error("PNG encoding failed");
        return url.slice(22);
    } finally {
        bitmap.close();
        canvas.width = canvas.height = 0;
    }
}

// Goja has no atob. Convert the ASCII response without an intermediate binary string.
const value64 = new Uint8Array(128);
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (let i = 0; i < alphabet.length; i++) value64[alphabet.charCodeAt(i)] = i;
function pngBytes(str) {
    if (typeof str !== "string" || str.slice(0,8) !== "iVBORw0K" || str.length % 4)
        throw new Error("Invalid PNG returned by WebView");
    return decode64(str);
}
function decode64(str) {
    const n = str.length;
    const out = new Uint8Array(n / 4 * 3 - (str.endsWith("==") ? 2 : str.endsWith("=") ? 1 : 0));
    for (let i = 0, j = 0; i < n; i += 4) {
        const x = (value64[str.charCodeAt(i)] << 18) | (value64[str.charCodeAt(i+1)] << 12) |
            (value64[str.charCodeAt(i+2)] << 6) | value64[str.charCodeAt(i+3)];
        out[j++] = x >>> 16;
        if (j < out.length) out[j++] = x >>> 8;
        if (j < out.length) out[j++] = x;
    }
    return out;
}

// Bound both declared and chunked responses, including after decompression.
async function readBounded(response, limit) {
    if (!response.body) throw new Error("Empty response");
    const reader = response.body.getReader();
    const chunks = [];
    let length = 0;
    try {
        if (Number(response.headers.get("content-length")) > limit) throw new Error("Response too large");
        for (;;) {
            const part = await reader.read();
            if (part.done) break;
            length += part.value.byteLength;
            if (length > limit) throw new Error("Response too large");
            chunks.push(part.value);
        }
    } catch (e) {
        try { await reader.cancel(); } catch (_) {}
        throw e;
    } finally {
        reader.releaseLock();
    }
    if (chunks.length === 1) return chunks[0];
    const result = new Uint8Array(length);
    let pos = 0;
    for (const chunk of chunks) {
        result.set(chunk,pos);
        pos += chunk.byteLength;
    }
    return result;
}

function checkImage(data) {
    if (data.length < 12) throw new Error("Empty or truncated image");
    const header = String.fromCharCode.apply(null, data.subarray(0,12));
    const end = data.length;
    if (header.slice(0,4) === "RIFF" && header.slice(8) === "WEBP") {
        const size = new DataView(data.buffer,data.byteOffset,12).getUint32(4,true);
        if (size >= 12 && size+8 <= end) return;
    }
    if ((header.slice(0,6) === "GIF89a" || header.slice(0,6) === "GIF87a") && data[end-1] === 59) return;
    if (header.slice(0,8) === "\x89PNG\r\n\x1a\n" && end > 32 &&
        String.fromCharCode.apply(null,data.subarray(end-8,end-4)) === "IEND") return;
    if (data[0] === 255 && data[1] === 216 && data[2] === 255 &&
        data[end-2] === 255 && data[end-1] === 217) return;
    throw new Error("Response is not a supported image");
}

function sleepMs(ms) {
    return new Promise(function(resolve) { setTimeout(resolve,ms); });
}
function retryAfterMs(value) {
    if (!value) return 0;
    const n = Number(value);
    const ms = Number.isFinite(n) ? n * 1000 : Date.parse(value)-Date.now();
    return Number.isFinite(ms) && ms > 0 ? ms : 0;
}

function makeImageSource() {
    let page;
    let preferred = "";
    let renderTail = Promise.resolve();
    let active = 0;
    const queue = [];
    // Limit simultaneous transfers. Keep a single blank canvas page per resource.
    async function requestImage(url,job) {
        const abort = new AbortController();
        const timeout = setTimeout(function () { abort.abort(); }, 13500);
        try {
            const response = await fetch(url, {headers:job.headers || {}, redirect:"error", signal:abort.signal});
            if (response.status !== 200) {
                const err = new Error("图片 HTTP " + response.status);
                err.status = response.status;
                err.delay = retryAfterMs(response.headers.get("retry-after"));
                abort.abort();
                throw err;
            }
            const input = await readBounded(response,32*1024*1024);
            checkImage(input);
            return input;
        } finally {
            clearTimeout(timeout);
        }
    }
    async function attemptImage(job, urls, attempt) {
        const url = urls[attempt % urls.length];
        try {
            const input = await requestImage(url,job);
            preferred = url.slice(0,url.indexOf("/",8)+1);
            return input;
        } catch(e) {
            if (attempt >= 2 || e.message === "Response too large" || e.status === 401 || e.status === 403 ||
                (e.status === 404 && urls.length === 1) || e.delay > 10000)
                throw e;
            await sleepMs(Math.max(e.delay || 0,250*(attempt+1)));
            return attemptImage(job,urls,attempt+1);
        }
    }
    async function render(input, rows) {
        if (!page) page = await gopeed.runtime.webview.open({headless:true});
        // Gopeed's Go JSON bridge serializes Uint8Array arguments as Base64.
        const result = await page.execute(renderRows, input, rows);
        return pngBytes(result);
    }
    function acquire() {
        if (active >= 3) return new Promise(function(resolve){queue.push(resolve);});
        active++;
        return Promise.resolve();
    }
    function release() {
        if (queue.length) queue.shift()();
        else active--;
    }
    async function load(job) {
        const urls = Array.from(new Set([job.url].concat(job.alternatives || [])));
        if (preferred) urls.sort(function(a,b) {
            return Number(b.indexOf(preferred) === 0) - Number(a.indexOf(preferred) === 0);
        });
        const input = await attemptImage(job,urls,0);
        if (!job.rows) return input;
        // Use a separate render function instead of capturing an async try-block local.
        const scheduled = renderTail.then(render.bind(null,input,job.rows));
        renderTail = scheduled.then(function(){},function(){});
        return scheduled;
    }
    return async function (job) {
        const opener = async function () {
            await acquire();
            const bytes = await load(job).finally(release);
            return new ReadableStream({
                start: function (controller) {
                    controller.enqueue(bytes);
                    controller.close();
                }
            });
        };
        return gopeed.runtime.blob.createObjectURL(opener, {contentType:job.mime});
    };
}

// src/parser.js
// Public page metadata only. Treat HTML as text, never execute page scripts.
// webDomains is injected by tools/build.mjs from the manifest's host list.
function webHost(site) {
    const host = String(site || "18comic.vip").trim().toLowerCase().replace(/^https:\/\//, "").replace(/\/$/, "");
    if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(host) ||
        /\.(?:localhost|local|internal|home|lan|test|invalid)$/.test(host) || host.length > 253)
        throw new Error("请在扩展设置中填写有效的 JM 网页域名。");
    return host;
}
function supportedHost(host, site) {
    const plain = host.toLowerCase().replace(/^(?:www|m)\./,"");
    return webDomains.indexOf(plain) >= 0 || plain === site.replace(/^(?:www|m)\./,"");
}
function parseItem(item, site) {
    const text = item.replace(/^(?:jmcomic|jm)\s*[:：]\s*/i,"").replace(/^\/\//,"");
    const bare = /^(?:(?:jm|jmcomic)[-_]?)?([1-9]\d{0,11})\/?$/i.exec(text);
    if (bare) return {kind:"album",id:bare[1],root:"https://"+site};
    const parts = /^(?:(?:https?:\/\/)?([a-z0-9.-]+)\/|\/)?(albums?|photos?)(?:\/([1-9]\d{0,11})(?=\/|[?#]|$)|\/?(?=\?))([^ \t]*)$/i.exec(text);
    if (!parts) throw new Error("请输入 jm:作品编号，可用逗号分隔多个编号。输入 jm:test 可离线自测。");
    const host = parts[1] ? parts[1].toLowerCase() : site;
    if (!supportedHost(host,site)) throw new Error("该链接的主机未列入 JM 网页域名，请使用 jm:作品编号。");
    const tail = parts[4].split("#",1)[0];
    const queryAt = tail.indexOf("?");
    let id = parts[3];
    if (queryAt !== -1) {
        for (const pair of tail.slice(queryAt+1).split("&")) {
            const split = pair.indexOf("=");
            const key = split === -1 ? pair : pair.slice(0,split);
            if (decodeURIComponent(key).toLowerCase() !== "id") continue;
            const value = split === -1 ? "" : decodeURIComponent(pair.slice(split+1));
            if (!/^[1-9]\d{0,11}$/.test(value) || (id && id !== value))
                throw new Error("链接中的编号缺失或相互矛盾。");
            id = value;
        }
    }
    if (!id) throw new Error("链接中没有有效编号。");
    return {kind:/^photo/i.test(parts[2]) ? "photo" : "album",id:id,root:"https://"+host};
}
function targetsFromText(text, site) {
    const input = text.trim();
    if (/^jm(?:comic)?:test$/i.test(input)) return [{kind:"test"}];
    const host = webHost(site);
    const first = input.replace(/^jm(?:comic)?:\s*/i,"");
    // A browser URL may contain punctuation in its title or tracking parameters.
    // Do not treat a standalone URL's title/query as a list of IDs.
    const items = /^https?:\/\//i.test(first) ? [first] :
        first.replace(/(jm(?:comic)?[:：]?)\s+(?=\d)/gi,"$1").split(/[\s,，、;；|]+/).filter(Boolean);
    if (!items.length) throw new Error("请输入 jm:作品编号。");
    const seen = new Set(), targets = [];
    for (const item of items) {
        const target = parseItem(item,host);
        const key = target.kind + "/" + target.id;
        if (!seen.has(key)) targets.push(target);
        seen.add(key);
    }
    return targets;
}

function unescapeText(text) {
    const named = {amp:"&", gt:">", lt:"<", quot:'"', apos:"'", nbsp:" "};
    return text.replace(/&(#x[0-9a-f]+|#\d+|amp|gt|lt|quot|apos|nbsp);/gi, function (s,k) {
        k = k.toLowerCase();
        if (k[0] !== "#") return named[k];
        const value = k[1] === "x" ? parseInt(k.slice(2),16) : Number(k.slice(1));
        return value >= 32 && value <= 1114111 ? String.fromCodePoint(value) : " ";
    });
}
function safeTitle(text) {
    const title = unescapeText(text.replace(/<[^>]*>/g," ")).replace(/[\\/:*?"<>|%\x00-\x1f\u202a-\u202e\u2066-\u2069]/g," ")
        .replace(/\s+/g," ").trim();
    return Array.from(title).slice(0, 72).join("").replace(/[. ]+$/, "");
}

function albumInfo(html, id) {
    const title = /\bid\s*=\s*["']book-name["'][^>]*>([\s\S]{1,2048}?)<\//i.exec(html);
    if (!title) throw new Error("未读到作品信息。请检查编号、站点可用性或网页是否要求验证。");
    const actual = /class\s*=\s*["']number["'][^>]*>[^<]*?JM(\d+)/i.exec(html);
    if (actual && actual[1] !== id) throw new Error("返回的作品编号不符，已停止。");
    const chapters = [];
    const seen = new Set();
    const tags = /\bdata-album\s*=\s*["']([1-9]\d{0,11})["']/gi;
    let m;
    while ((m = tags.exec(html))) {
        const label = html.slice(tags.lastIndex, tags.lastIndex + 1200).split(/\bdata-album\s*=/i,1)[0];
        const order = /第\s*(\d{1,6})\s*[話话]/.exec(label);
        if (order && !seen.has(m[1])) {
            chapters.push({id:m[1], order:Number(order[1])});
            seen.add(m[1]);
        }
    }
    if (!chapters.length) chapters.push({id:id,order:1});
    chapters.sort(function (a,b) { return a.order - b.order; });
    return {title:safeTitle(title[1]), chapters:chapters};
}

// The public reader uses the final hex character of this standard digest as
// a layout selector. Use the chapter id and the original filename stem.
function stripCount(chapter, threshold, filename) {
    const n = Number(chapter);
    if (/\.gif$/i.test(filename) || n < threshold) return 0;
    if (n < 268850) return 10;
    const stem = filename.slice(0,filename.lastIndexOf("."));
    const digest = md5(String(chapter) + stem);
    return 2 + 2 * (digest.charCodeAt(31) % (n < 421926 ? 10 : 8));
}

function photoInfo(html, chapter, root) {
    const pageId = /<meta\b[^>]*\bproperty=["']og:url["'][^>]*\bcontent=["'][^"']*\/photo\/(\d+)/i.exec(html);
    if (pageId && pageId[1] !== chapter) throw new Error("返回的章节编号不符。");
    const split = /\bscramble_id\s*=\s*["']?(\d+)\b/.exec(html);
    const list = /\bpage_arr\s*=\s*(\[[^\]]*\])/.exec(html);
    if (!split || !list) throw new Error("章节元数据不完整，请检查站点或网页验证。");
    let names;
    try { names = JSON.parse(list[1]); }
    catch (_) { throw new Error("章节图片列表格式有变化。"); }
    if (!Array.isArray(names) || !names.length || names.length > 5000)
        throw new Error("章节图片数量异常。");
    const tags = /\bdata-original\s*=\s*["'](https:\/\/[a-z0-9.-]+\/media\/photos\/(\d+)\/([^"'?#/]+)(?:\?[^"']*)?)["']/gi;
    const original = Object.create(null);
    let cdn;
    let m;
    while ((m = tags.exec(html))) {
        if (m[2] !== chapter) continue;
        original[m[3]] = unescapeText(m[1]);
        if (!cdn) cdn = m[1].split("/")[2];
    }
    if (!cdn) {
        const img = /\bsrc\s*=\s*["']https:\/\/([a-z0-9.-]+)\/media\/albums\/blank/i.exec(html);
        if (img) cdn = img[1];
    }
    if (!cdn) throw new Error("未找到章节图片主机。");
    const title = /<title[^>]*>([^|<]*)/i.exec(html);
    const jobs = names.map(function (filename) {
        if (typeof filename !== "string" || !/^[\w-]{1,96}\.(webp|jpe?g|png|gif)$/i.test(filename))
            throw new Error("章节包含未支持的图片格式。");
        const url = original[filename] || ("https://" + cdn + "/media/photos/" + chapter + "/" + filename);
        const host = url.split("/")[2].toLowerCase();
        if (!isImageHost(host)
            && host.replace(/^cdn-msp\d*\./, "") !== root.slice(8).replace(/^www\./,""))
            throw new Error("未识别的图片主机。");
        return imageJob(chapter,Number(split[1]),filename,url,root,false);
    });
    return {title:title ? safeTitle(title[1]) : "", jobs:jobs};
}

// src/network.js
// Only anonymous read operations are used. The SDK runs in Goja and uses the
// host's fetch, so no Node process, web page, user cookie store or daemon is needed.
const backupImageHosts = ["cdn-msp.jmapinodeudzn.net","cdn-msp.jmapiproxy1.cc",
    "cdn-msp2.jmapiproxy2.cc","cdn-msp.jmdanjonproxy.vip","cdn-msp3.jmapinodeudzn.net"];
function isImageHost(host) {
    return /^cdn-msp\d*\.(?:18comic\.(?:vip|org)|jmdanjonproxy\.(?:vip|xyz)|jmapiproxy[1-3]\.cc|jmapinodeudzn\.net)$/.test(host);
}
function imageJob(cid, threshold, filename, url, root, fromApi) {
    if (typeof filename !== "string" || !/^[\w-]{1,96}\.(webp|jpe?g|png|gif)$/i.test(filename))
        throw new Error("章节包含未支持的图片格式。");
    const rows = stripCount(cid, threshold, filename);
    const ext = rows ? "png" : filename.split(".").pop().toLowerCase();
    const path = "/media/photos/" + cid + "/" + filename;
    const alt = fromApi ? backupImageHosts.map(function (h) { return "https://" + h + path; }) : [];
    return {url:url, alternatives:alt, rows:rows,ext:ext,mime:"image/" + (ext === "jpg" ? "jpeg" : ext),
        headers:fromApi ? {Accept:"image/*"} :
            {Referer:root + "/photo/" + cid, Accept:"image/webp,image/png,image/jpeg,image/gif"}};
}
async function mapLimited(list, count, fn) {
    const result = new Array(list.length);
    let next = 0, stopped = false;
    async function worker() {
        while (!stopped && next < list.length) {
            const index = next++;
            try { result[index] = await fn(list[index],index); }
            catch(e) { stopped = true; throw e; }
        }
    }
    await Promise.all(Array.from({length:Math.min(count,list.length)},worker));
    return result;
}
function newMetadataClient(deadline) {
    let client, pending;
    let closed = false;
    function start(domains) {
        return JmSdk.createUpstreamClient({
            domains:domains, timeoutMs:5200,retries:0,
            fetch:function(url,opts) {
                if (closed || Date.now() >= deadline) throw new Error("解析超时");
                if (!/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,24}(?:\/|$)/i.test(String(url)))
                    throw new Error("接口地址不受支持");
                return fetch(url,opts);
            }
        });
    }
    async function init() {
        client = start();
        try { await client.initialize(); }
        catch (e) {
            client.dispose();
            if (closed || Date.now() >= deadline) throw e;
            // Fallback if the discovery service itself is unavailable.
            client = start(["www.cdnbtd.net","www.cdnplaystation6.vip","www.cdnaspa.vip"]);
            await client.initialize();
        }
        return client;
    }
    return {
        get:function () { if (!pending) pending = init(); return pending; },
        closed:function () { return closed; },
        close:function () { closed = true; if (client) client.dispose(); }
    };
}
function normalizedChapters(list, defaultID) {
    if (list !== undefined && !Array.isArray(list)) throw new Error("章节列表格式异常");
    const unique = new Map();
    for (const row of list || []) {
        const id = String(row.id);
        if (!/^[1-9]\d{0,11}$/.test(id)) throw new Error("章节编号异常");
        const n = Number(row.sort);
        if (!unique.has(id)) unique.set(id,{id:id,order:Number.isSafeInteger(n) && n > 0 ? n : unique.size+1});
    }
    if (!unique.size) return [{id:defaultID,order:1}];
    return Array.from(unique.values()).sort(function(a,b){return a.order-b.order;});
}
async function apiPages(target, session) {
    const client = await session.get();
    let title = "";
    let chapters = [{id:target.id,order:1}];
    if (target.kind === "album") {
        const book = await client.request("/album",{id:target.id});
        if (String(book.id) !== target.id || typeof book.name !== "string") throw new Error("返回作品编号不符");
        title = safeTitle(book.name);
        chapters = normalizedChapters(book.series,target.id);
    }
    const parts = await mapLimited(chapters,2,async function(ch) {
        const photo = await client.request("/chapter",{id:ch.id});
        if (photo.id != null && String(photo.id) !== ch.id) throw new Error("返回章节编号不符");
        if (!Array.isArray(photo.images) || !photo.images.length || photo.images.length > 5000)
            throw new Error("章节未返回有效页数");
        const template = await client.getChapterTemplate(ch.id);
        const layout = /\bscramble_id\s*=\s*["']?(\d+)\b/.exec(template);
        if (!layout) throw new Error("章节布局信息缺失");
        const info = await client.initialize();
        const host = String(info.imageBaseUrl).replace(/^https:\/\//,"").replace(/\/$/,"").toLowerCase();
        const base = "https://" + (isImageHost(host) ? host : backupImageHosts[0]);
        const jobs = photo.images.map(function(filename) {
            return imageJob(ch.id,Number(layout[1]),filename,base+"/media/photos/"+ch.id+"/"+filename,"",true);
        });
        return {title:safeTitle(String(photo.name || "")), jobs:jobs};
    });
    return {title:title || parts[0].title || "JMComic",chapters:chapters,parts:parts};
}

// src/demo.js
// Offline capability check. Generate the input in a blank WebView and use the
// same renderer as the page downloader. The odd height tests remainder handling.
function drawSample() {
    const width = 540, height = 807;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext("2d");
    const colors = ["#0b2841","#103454","#164568","#1a5475","#1b6580",
                    "#1b7785","#11878a","#10958c","#17a589","#26b386"];
    let y = 0;
    for (let i = 0; i < 10; i++) {
        const height = i ? 80 : 87;
        g.fillStyle = colors[i];
        g.fillRect(0,y,width,height);
        g.fillStyle = "#f5fffa";
        g.font = "bold 34px Segoe UI, sans-serif";
        g.fillText(String(i+1).padStart(2,"0"),30,y+height/2+12);
        g.font = "bold 14px Segoe UI, sans-serif";
        g.fillText("JM   /   GOPEED",108,y+height/2+5);
        g.fillStyle = "#ecfae6";
        g.fillRect(286,y+height/2-2,16*(i+1),4);
        y += height;
    }
    g.strokeStyle = "#fed690";
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(500,0);
    g.bezierCurveTo(346,241,548,489,452,807);
    g.stroke();
    const stored = document.createElement("canvas");
    stored.width = width;
    stored.height = height;
    const context = stored.getContext("2d");
    for (let i = 0; i < 9; i++)
        context.drawImage(canvas, 0, 727 - 80*i, width, 80, 0, i*80, width, 80);
    context.drawImage(canvas, 0, 0, width, 87, 0, 720, width, 87);
    return stored.toDataURL("image/png").slice(22);
}
async function demoResource() {
    const page = await gopeed.runtime.webview.open({headless:true});
    try {
        const input = pngBytes(await page.execute(drawSample));
        const output = pngBytes(await page.execute(renderRows,input,10));
        const files = [];
        for (const pair of [["01-input.png",input],["02-restored.png",output]]) {
            const blob = new Blob([pair[1].buffer],{type:"image/png"});
            const url = await gopeed.runtime.blob.createObjectURL(blob);
            files.push({name:pair[0],size:pair[1].length,req:{url:url}});
        }
        return {name:"JM - Gopeed 自测",files:files};
    } finally {
        await page.close();
    }
}

// src/main.js
// The HTML fallback only follows canonical locations for the requested resource.
// Never forward a browser URL's tracking query or a server-provided redirect to an unrelated host.
function nextLocation(url, value, site) {
    let dest;
    try { dest = new URL(value,url); } catch (_) { throw new Error("网页重定向地址无效。"); }
    if (dest.pathname.indexOf("/error/album_missing") === 0) throw new Error("网页端未收录该作品。");
    if (!value || dest.protocol !== "https:" || dest.username || dest.password || dest.port ||
        !supportedHost(dest.hostname,site)) throw new Error("网页重定向的主机不受支持。");
    const id = /\/(album|photo)\/(\d+)(?:\/|$)/.exec(new URL(url).pathname);
    const next = /\/(album|photo)\/(\d+)(?:\/|$)/.exec(dest.pathname);
    if (!id || !next || id[1] !== next[1] || id[2] !== next[2])
        throw new Error("重定向后网页没有保留原编号。");
    return dest.origin + dest.pathname;
}
async function readHTML(url, deadline) {
    const left = deadline - Date.now();
    if (left <= 0) throw new Error("章节解析超时，请分章节添加。");
    const abort = new AbortController();
    const timer = setTimeout(function () { abort.abort(); }, Math.min(left,7000));
    try {
        const response = await fetch(url, {
            signal:abort.signal, redirect:"manual",
            headers:{Referer:new URL(url).origin + "/", Accept:"text/html", "Accept-Language":"zh-CN,zh;q=0.9"}
        });
        if (response.status !== 200) {
            const status = response.status;
            const location = response.headers.get("location");
            const pause = retryAfterMs(response.headers.get("retry-after"));
            abort.abort();
            return {status:status,location:location,pause:pause};
        }
        const html = new TextDecoder().decode(await readBounded(response,6*1024*1024));
        const embedded = /\bhtml\s*=\s*base64DecodeUtf8\(["']([A-Za-z0-9+/=]+)["']\)/.exec(html);
        if (!embedded) return {status:200,html:html};
        const text = embedded[1];
        return {status:200,html:new TextDecoder().decode(decode64(text + "=".repeat((4-text.length%4)%4)))};
    } catch (e) {
        if (e.message === "Response too large") throw new Error("网页内容过大。");
        return {status:0,reason:abort.signal.aborted ? "连接超时" : "网络请求失败"};
    } finally {
        clearTimeout(timer);
    }
}
async function getPage(url, site, deadline, redirects, attempts) {
    const reply = await readHTML(url,deadline);
    if (reply.status === 200) return {html:reply.html,root:new URL(url).origin};
    if ([301,302,303,307,308].indexOf(reply.status) >= 0) {
        if (redirects >= 2) throw new Error("网页重定向次数过多。");
        return getPage(nextLocation(url,reply.location,site),site,deadline,redirects+1,attempts);
    }
    const transient = !reply.status || reply.status >= 500 || reply.status === 408 || reply.status === 429;
    const pause = Math.max(reply.pause || 0,450);
    if (transient && attempts < 1 && pause <= 8000 && Date.now()+pause+1000 < deadline) {
        await sleepMs(pause);
        return getPage(url,site,deadline,redirects,attempts+1);
    }
    throw new Error((reply.reason || ("HTTP " + reply.status)) + "（" + new URL(url).hostname + "）。");
}
async function htmlPages(target, deadline) {
    const host = target.root.slice(8);
    let root = target.root;
    let album = {title:"",chapters:[{id:target.id,order:1}]};
    if (target.kind === "album") {
        const page = await getPage(root+"/album/"+target.id,host,deadline,0,0);
        root = page.root;
        album = albumInfo(page.html,target.id);
    }
    const parts = await mapLimited(album.chapters,2,async function(ch) {
        const page = await getPage(root+"/photo/"+ch.id,host,deadline,0,0);
        return photoInfo(page.html,ch.id,page.root);
    });
    return {title:album.title || parts[0].title || "JMComic",chapters:album.chapters,parts:parts};
}
async function fetchBook(target, session, deadline, webOnly) {
    if (webOnly) return htmlPages(target,deadline);
    try { return await apiPages(target,session); }
    catch (err) {
        if (session.closed() || Date.now() >= deadline) throw new Error("解析超时，请分行添加。");
        const reason = err.code || err.message || "未返回目录";
        try { return await htmlPages(target,deadline); }
        catch (fallback) { throw new Error("客户端 " + reason + "，网页 " + fallback.message); }
    }
}
async function resolveBooks(targets,webOnly) {
    const deadline = Date.now() + 48000;
    const session = newMetadataClient(deadline);
    let timer;
    const books = targets.map(function(target) {
        return {target:target,failure:"解析超时。可换用每行一个 jm:编号 分开解析。"};
    });
    try {
        const work = mapLimited(targets,2,async function(target,index) {
            if (session.closed() || Date.now() >= deadline) return;
            try {
                const data = await fetchBook(target,session,deadline,webOnly);
                data.label = "[JM" + target.id + "] " + data.title;
                data.target = target;
                if (!session.closed()) books[index] = data;
            } catch(e) {
                if (!session.closed()) books[index] = {target:target,failure:e.message || "未能解析作品"};
            }
        });
        const limit = new Promise(function(resolve) {
            timer = setTimeout(resolve,51000);
        });
        await Promise.race([work,limit]);
    } finally {
        clearTimeout(timer);
        session.close();
    }
    const good = books.filter(function(b){return !b.failure;});
    const errors = books.filter(function(b){return b.failure;});
    if (!good.length) throw new Error(errors[0].failure);
    const make = makeImageSource();
    const files = [];
    for (const book of good) {
        const chapters = book.chapters;
        const root = books.length > 1 ? (book.target.kind === "photo" ? "单章 " : "") + book.label : "";
        for (let i = 0; i < chapters.length; i++) {
            const dir = chapters.length === 1 ? "" :
                "第" + String(chapters[i].order).padStart(3,"0") + "话 [" + chapters[i].id + "]";
            const folder = [root,dir].filter(Boolean).join("/");
            const jobs = book.parts[i].jobs;
            for (let j = 0; j < jobs.length; j++) {
                const job = jobs[j];
                const name = String(j+1).padStart(Math.max(3,String(jobs.length).length),"0") + "." + job.ext;
                files.push({name:name, path:folder, req:{url:await make(job)}});
            }
        }
    }
    let name = books.length === 1 ? good[0].label : "JM 合集 " + good.length + " 本";
    if (errors.length) {
        name += "（失败 " + errors.length + " 项 " + errors.slice(0,5).map(function(b){return b.target.id;}).join(",") + "）";
    }
    return {name:name,range:false,files:files};
}

gopeed.events.onResolve(async function (ctx) {
    try {
        const options = gopeed.settings || {};
        const text = ctx.req.rawUrl || ctx.req.url;
        const targets = targetsFromText(text, options.site);
        if (!gopeed.runtime.blob || !gopeed.runtime.webview || !gopeed.runtime.webview.isAvailable())
            throw new Error("需要支持 WebView 和 Blob 的 Gopeed 2.0 桌面版。");
        ctx.res = targets[0].kind === "test" ? await demoResource() : await resolveBooks(targets,options.webOnly === true);
    } catch (e) {
        throw new MessageError("JMComic · " + (e.message || "解析失败"));
    }
});
